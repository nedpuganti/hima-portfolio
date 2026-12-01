import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  InstancedMesh,
  Mesh,
  MeshLambertMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  Vector2,
  WebGLRenderer
} from 'three';

export type SilkVariant = 'hero' | 'petals';

export interface SilkSceneOptions {
  canvas: HTMLCanvasElement;
  container: HTMLElement;
  variant: SilkVariant;
  reducedMotion: boolean;
  /** Phones and touch screens: fewer petals, lower pixel ratio. */
  lite: boolean;
}

const ROUGE = '#8c1c2b';
const ROUGE_DEEP = '#6a1220';
const PETAL_COLOURS = ['#f6dcdb', '#efc2c4', '#e4a3ab', '#f9e7e4', '#c0606f'];

/* Silk ribbon: a long strip waved and twisted in the vertex shader, lit with a soft sheen. */
const silkVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  uniform float uAmp;
  varying vec2 vUv;
  varying vec3 vPos;

  void main() {
    vUv = uv;
    vec3 p = position;
    float t = uTime * 0.32 + uPhase;
    float u = p.x;

    // Twist the ribbon about its length, more in the middle than at the ends.
    float twist = sin(u * 0.34 + t) * 1.35 + cos(u * 0.17 - t * 0.6) * 0.6;
    float c = cos(twist), s = sin(twist);
    p.yz = vec2(p.y * c - p.z * s, p.y * s + p.z * c);

    // Let it float: slow vertical and depth waves.
    p.y += (sin(u * 0.42 + t * 1.25) * 0.85 + cos(u * 0.2 - t) * 0.45) * uAmp;
    p.z += cos(u * 0.36 + t) * 0.9 * uAmp;

    vec4 world = modelMatrix * vec4(p, 1.0);
    vPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const silkFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uDeep;
  uniform vec3 uSheen;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vPos;

  void main() {
    vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
    vec3 v = normalize(cameraPosition - vPos);
    if (dot(n, v) < 0.0) n = -n;
    vec3 l = normalize(vec3(-0.4, 0.8, 0.6));

    float diffuse = max(dot(n, l), 0.0);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.5);
    float spec = pow(max(dot(reflect(-l, n), v), 0.0), 28.0);
    // Fine woven lines along the ribbon catch the light like satin.
    float weave = 0.5 + 0.5 * sin(vUv.y * 140.0);

    vec3 col = mix(uDeep, uColor, 0.35 + diffuse * 0.75);
    col += uSheen * fresnel * 0.55;
    col += vec3(1.0, 0.92, 0.9) * spec * (0.35 + weave * 0.15);

    float ends = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
    gl_FragColor = vec4(col, uOpacity * ends);
  }
`;

const sparkleVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aSeed;
  varying float vTwinkle;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.4 + aSeed * 12.0) * 0.18;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vTwinkle = pow(0.5 + 0.5 * sin(uTime * (1.2 + aSeed) + aSeed * 30.0), 3.0);
    gl_PointSize = (18.0 + aSeed * 22.0) * uPixelRatio / -mv.z;
  }
`;

const sparkleFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vTwinkle;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    // Four-point star: bright core plus thin cross rays.
    float core = smoothstep(0.22, 0.0, length(c));
    float rays = smoothstep(0.05, 0.0, abs(c.x)) * smoothstep(0.5, 0.0, abs(c.y))
               + smoothstep(0.05, 0.0, abs(c.y)) * smoothstep(0.5, 0.0, abs(c.x));
    float a = (core + rays * 0.6) * (0.25 + vTwinkle * 0.75);
    gl_FragColor = vec4(uColor, a);
  }
`;

interface Petal {
  x: number;
  y: number;
  z: number;
  speed: number;
  sway: number;
  phase: number;
  spin: Vector2;
  scale: number;
}

/**
 * The hero's 3D layer: rouge silk ribbons drifting through soft space, blush petals
 * falling and turning, and gold sparkles that twinkle. Follows the pointer gently.
 * The `petals` variant (used in the contact card) drops the ribbons.
 */
export class SilkSceneRenderer {
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(35, 1, 0.1, 100);
  private readonly silkMaterials: ShaderMaterial[] = [];
  private readonly ribbons: Array<{ mesh: Mesh; x: number; y: number }> = [];
  private readonly sparkleMaterial?: ShaderMaterial;
  private readonly petalMesh: InstancedMesh;
  private readonly petals: Petal[] = [];
  private readonly dummy = new Object3D();
  private readonly disposables: Array<{ dispose(): void }> = [];
  private readonly pointer = new Vector2();
  private readonly eased = new Vector2();
  private readonly resizeObserver: ResizeObserver;
  private readonly intersectionObserver: IntersectionObserver;

  private time = 0;
  private last = 0;
  private frameId = 0;
  private resizeFrame = 0;
  private onScreen = true;
  private disposed = false;
  private width = 1;
  private height = 1;

  constructor(private readonly options: SilkSceneOptions) {
    const { canvas, container, variant, lite } = options;

    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !lite, powerPreference: 'low-power' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, lite ? 1.5 : 2));
    this.renderer.setClearColor(0x000000, 0);
    this.camera.position.set(0, 0, 12);

    if (variant === 'hero') {
      // Both ribbons sit right of centre so they flow behind the photos, not the words.
      this.addRibbon({ width: 2.2, color: ROUGE, deep: ROUGE_DEEP, sheen: '#f3b8bf', opacity: 0.95, phase: 0, amp: 0.85, x: 7, y: -2.2, z: -1, tilt: -0.5 });
      this.addRibbon({ width: 1.1, color: '#e7a9b1', deep: '#c27782', sheen: '#ffffff', opacity: 0.6, phase: 2.2, amp: 0.8, x: 7, y: 2.6, z: -3.5, tilt: -0.3 });
    }

    // Petals: a teardrop shape, instanced, lit softly so they read as 3D as they turn.
    const shape = new Shape();
    shape.moveTo(0, -0.5);
    shape.bezierCurveTo(0.42, -0.3, 0.42, 0.25, 0, 0.5);
    shape.bezierCurveTo(-0.42, 0.25, -0.42, -0.3, 0, -0.5);
    const petalGeometry = new ShapeGeometry(shape, 10);
    const petalMaterial = new MeshLambertMaterial({ side: DoubleSide, transparent: true, opacity: 0.92 });
    const count = variant === 'hero' ? (lite ? 26 : 48) : lite ? 16 : 28;
    this.petalMesh = new InstancedMesh(petalGeometry, petalMaterial, count);
    const colour = new Color();
    for (let i = 0; i < count; i++) {
      this.petals.push({
        x: (Math.random() - 0.5) * 22,
        y: (Math.random() - 0.5) * 14,
        z: -5 + Math.random() * 7,
        speed: 0.35 + Math.random() * 0.55,
        sway: 0.4 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        spin: new Vector2(0.3 + Math.random() * 0.9, 0.2 + Math.random() * 0.7),
        scale: 0.28 + Math.random() * 0.34
      });
      this.petalMesh.setColorAt(i, colour.set(PETAL_COLOURS[i % PETAL_COLOURS.length]));
    }
    this.scene.add(this.petalMesh);
    this.disposables.push(petalGeometry, petalMaterial);

    this.scene.add(new AmbientLight('#fff4f2', 2.2));
    const sun = new DirectionalLight('#ffffff', 1.6);
    sun.position.set(-3, 5, 6);
    this.scene.add(sun);

    // Gold sparkles.
    const sparkleCount = lite ? 40 : 80;
    const positions = new Float32Array(sparkleCount * 3);
    const seeds = new Float32Array(sparkleCount);
    for (let i = 0; i < sparkleCount; i++) {
      positions.set([(Math.random() - 0.5) * 22, (Math.random() - 0.5) * 13, -4 + Math.random() * 6], i * 3);
      seeds[i] = Math.random();
    }
    const sparkleGeometry = new BufferGeometry();
    sparkleGeometry.setAttribute('position', new BufferAttribute(positions, 3));
    sparkleGeometry.setAttribute('aSeed', new BufferAttribute(seeds, 1));
    this.sparkleMaterial = new ShaderMaterial({
      vertexShader: sparkleVertex,
      fragmentShader: sparkleFragment,
      transparent: true,
      depthWrite: false,
      blending: variant === 'petals' ? AdditiveBlending : undefined,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: this.renderer.getPixelRatio() },
        uColor: { value: new Color(variant === 'petals' ? '#ffe2c2' : '#c49a5e') }
      }
    });
    this.scene.add(new Points(sparkleGeometry, this.sparkleMaterial));
    this.disposables.push(sparkleGeometry, this.sparkleMaterial);

    // Resize on the next frame, outside the observer callback, so resizing the canvas can't
    // trigger "ResizeObserver loop completed with undelivered notifications".
    this.resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(this.resizeFrame);
      this.resizeFrame = requestAnimationFrame(() => this.resize());
    });
    this.resizeObserver.observe(container);
    this.intersectionObserver = new IntersectionObserver(([entry]) => {
      this.onScreen = entry.isIntersecting;
      if (this.onScreen) this.start();
    });
    this.intersectionObserver.observe(container);
    window.addEventListener('pointermove', this.onPointer, { passive: true });
    document.addEventListener('visibilitychange', this.onVisibility);

    this.resize();
    if (options.reducedMotion) {
      this.time = 6;
      this.step(0);
      this.render();
    } else {
      this.start();
    }
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    cancelAnimationFrame(this.resizeFrame);
    this.resizeObserver.disconnect();
    this.intersectionObserver.disconnect();
    window.removeEventListener('pointermove', this.onPointer);
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.disposables.forEach((d) => d.dispose());
    this.petalMesh.dispose();
    this.renderer.dispose();
  }

  private addRibbon(o: {
    width: number;
    color: string;
    deep: string;
    sheen: string;
    opacity: number;
    phase: number;
    amp: number;
    x: number;
    y: number;
    z: number;
    tilt: number;
  }): void {
    const geometry = new PlaneGeometry(26, o.width, this.options.lite ? 160 : 260, 18);
    const material = new ShaderMaterial({
      vertexShader: silkVertex,
      fragmentShader: silkFragment,
      side: DoubleSide,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uPhase: { value: o.phase },
        uAmp: { value: o.amp },
        uColor: { value: new Color(o.color) },
        uDeep: { value: new Color(o.deep) },
        uSheen: { value: new Color(o.sheen) },
        uOpacity: { value: o.opacity }
      }
    });
    const ribbon = new Mesh(geometry, material);
    ribbon.position.set(o.x, o.y, o.z);
    ribbon.rotation.z = o.tilt;
    ribbon.renderOrder = -1;
    this.scene.add(ribbon);
    this.ribbons.push({ mesh: ribbon, x: o.x, y: o.y });
    this.silkMaterials.push(material);
    this.disposables.push(geometry, material);
  }

  private readonly onPointer = (e: PointerEvent) => {
    this.pointer.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
  };

  private readonly onVisibility = () => {
    if (!document.hidden) this.start();
  };

  private start(): void {
    if (this.frameId || this.disposed || this.options.reducedMotion) return;
    this.last = performance.now();
    const loop = (now: number) => {
      this.frameId = 0;
      if (this.disposed || !this.onScreen || document.hidden) return;
      const dt = Math.min((now - this.last) / 1000, 0.05);
      this.last = now;
      this.step(dt);
      this.render();
      this.frameId = requestAnimationFrame(loop);
    };
    this.frameId = requestAnimationFrame(loop);
  }

  private step(dt: number): void {
    this.time += dt;
    const t = this.time;
    this.silkMaterials.forEach((m) => (m.uniforms['uTime'].value = t));
    if (this.sparkleMaterial) this.sparkleMaterial.uniforms['uTime'].value = t;

    // Ease the camera toward the pointer for a gentle parallax.
    this.eased.lerp(this.pointer, Math.min(dt * 2.2, 1));
    this.camera.position.x = this.eased.x * 0.7;
    this.camera.position.y = -this.eased.y * 0.45;
    this.camera.lookAt(0, 0, 0);

    const halfH = 8;
    this.petals.forEach((p, i) => {
      p.y -= p.speed * dt;
      if (p.y < -halfH) {
        p.y = halfH;
        p.x = (Math.random() - 0.5) * 22;
      }
      this.dummy.position.set(p.x + Math.sin(t * p.sway + p.phase) * 0.9, p.y, p.z);
      this.dummy.rotation.set(t * p.spin.x + p.phase, t * p.spin.y, Math.sin(t * 0.7 + p.phase) * 0.8);
      this.dummy.scale.setScalar(p.scale);
      this.dummy.updateMatrix();
      this.petalMesh.setMatrixAt(i, this.dummy.matrix);
    });
    this.petalMesh.instanceMatrix.needsUpdate = true;
  }

  private render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  private resize(): void {
    const { clientWidth, clientHeight } = this.options.container;
    if (!clientWidth || !clientHeight) return;
    this.width = clientWidth;
    this.height = clientHeight;
    this.renderer.setSize(this.width, this.height, false);
    this.camera.aspect = this.width / this.height;
    // Narrow screens: pull back so the ribbon still crosses the whole view.
    const narrow = this.camera.aspect < 0.8;
    this.camera.position.z = narrow ? 17 : 12;
    // Stacked layout (photos under the text): sweep the silk across the lower half instead.
    this.ribbons.forEach((r) => r.mesh.position.set(narrow ? r.x * 0.15 : r.x, narrow ? r.y - 5.2 : r.y, r.mesh.position.z));
    this.camera.updateProjectionMatrix();
    if (this.options.reducedMotion) this.render();
  }
}
