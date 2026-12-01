import { Directive, DestroyRef, ElementRef, afterNextRender, inject, input } from '@angular/core';

/**
 * Moves the element up or down as the page scrolls, relative to where it sits in the
 * viewport. `speed` is pixels per pixel scrolled (0.1 = gentle). Off for reduced motion.
 */
@Directive({ selector: '[hmParallax]' })
export class ParallaxDirective {
  readonly speed = input(0.08, { alias: 'hmParallax' });

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let frame = 0;
      const update = () => {
        frame = 0;
        const r = this.el.getBoundingClientRect();
        const offset = r.top + r.height / 2 - innerHeight / 2;
        this.el.style.transform = `translate3d(0, ${(-offset * this.speed()).toFixed(1)}px, 0)`;
      };
      const onScroll = () => (frame ||= requestAnimationFrame(update));
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
      update();
      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onScroll);
      });
    });
  }
}
