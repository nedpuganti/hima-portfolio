import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * Sets `--fill` (0 → 1) on the element as it travels up through the viewport, from the
 * moment its top enters the lower part of the screen until it reaches the middle. CSS uses
 * it to light text up word by word. Reduced motion: stays fully filled.
 */
@Directive({ selector: '[hmScrollFill]' })
export class ScrollFillDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.el.style.setProperty('--fill', '1');
        return;
      }
      let frame = 0;
      const update = () => {
        frame = 0;
        const r = this.el.getBoundingClientRect();
        const start = innerHeight * 0.85; // top of the quote at 85% of the screen → 0
        const end = innerHeight * 0.35 - r.height / 2; // centre of the quote a bit above middle → 1
        const p = Math.min(Math.max((start - r.top) / (start - end), 0), 1);
        this.el.style.setProperty('--fill', p.toFixed(3));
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
