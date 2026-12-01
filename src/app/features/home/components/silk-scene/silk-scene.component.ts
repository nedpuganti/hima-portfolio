import { Component, DestroyRef, ElementRef, afterNextRender, inject, input, signal, viewChild } from '@angular/core';

import { SilkSceneRenderer, SilkVariant } from './silk-scene.renderer';

/**
 * three.js layer behind a section. Loaded with `@defer`, so neither this component nor
 * three.js is in the initial bundle. Without WebGL the section keeps its CSS background.
 */
@Component({
  selector: 'hm-silk-scene',
  template: '<canvas #canvas aria-hidden="true"></canvas>',
  styles: `
    :host {
      position: absolute;
      inset: 0;
      pointer-events: none;
      opacity: 0;
      transition: opacity 1.6s ease;
    }
    :host(.ready) {
      opacity: 1;
    }
    /* Hero: fade the scene out under the menu and behind the words, so the silk never covers text. */
    :host(.silk--hero) {
      -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 170px), linear-gradient(to right, transparent 34%, #000 56%);
      mask-image: linear-gradient(to bottom, transparent 0, #000 170px), linear-gradient(to right, transparent 34%, #000 56%);
      -webkit-mask-composite: source-in;
      mask-composite: intersect;
    }
    @media (max-width: 1020px) {
      :host(.silk--hero) {
        -webkit-mask-image: linear-gradient(to bottom, transparent 0 42%, #000 56%);
        mask-image: linear-gradient(to bottom, transparent 0 42%, #000 56%);
      }
    }
    canvas {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
  host: { '[class.ready]': 'ready()', '[class.silk--hero]': 'variant() === "hero"' }
})
export class SilkSceneComponent {
  readonly variant = input<SilkVariant>('hero');
  readonly ready = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private renderer?: SilkSceneRenderer;

  constructor() {
    afterNextRender(() => {
      try {
        this.renderer = new SilkSceneRenderer({
          canvas: this.canvas().nativeElement,
          container: this.host.nativeElement,
          variant: this.variant(),
          reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
          lite: matchMedia('(max-width: 760px), (pointer: coarse)').matches
        });
        this.ready.set(true);
      } catch {
        // No WebGL: leave the CSS background.
      }
    });
    inject(DestroyRef).onDestroy(() => this.renderer?.dispose());
  }
}
