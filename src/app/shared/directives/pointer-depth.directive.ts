import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/**
 * Drifts the element with the mouse to give a layered, 3D feel: higher `hmDepth` moves
 * further (negative moves the opposite way). Uses the CSS `translate` property, so it
 * stacks with any `transform` (parallax, entrance animations) instead of replacing it.
 * Mouse only; off for reduced motion.
 */
@Directive({ selector: '[hmDepth]' })
export class PointerDepthDirective {
  readonly depth = input(12, { alias: 'hmDepth', transform: (v: number | string) => (v === '' ? 12 : Number(v)) });
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const target = { x: 0, y: 0 };
      const pos = { x: 0, y: 0 };
      let frame = 0;
      const loop = () => {
        pos.x += (target.x - pos.x) * 0.08;
        pos.y += (target.y - pos.y) * 0.08;
        this.el.style.translate = `${pos.x.toFixed(2)}px ${pos.y.toFixed(2)}px`;
        frame = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.05 ? requestAnimationFrame(loop) : 0;
      };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        target.x = (e.clientX / innerWidth - 0.5) * this.depth();
        target.y = (e.clientY / innerHeight - 0.5) * this.depth();
        frame ||= requestAnimationFrame(loop);
      };
      addEventListener('pointermove', onMove, { passive: true });
      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        removeEventListener('pointermove', onMove);
      });
    });
  }
}
