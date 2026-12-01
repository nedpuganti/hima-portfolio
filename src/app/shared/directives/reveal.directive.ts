import { Directive, ElementRef, afterNextRender, inject, input, DestroyRef } from '@angular/core';

export type RevealVariant = 'up' | 'fade' | 'arch' | 'left' | 'right' | 'zoom' | 'line' | 'mask';

/**
 * Adds `is-in` once the element scrolls into view, so the CSS in styles.scss can animate it.
 * Uses IntersectionObserver, with a scroll check as a fallback for browsers or embedded
 * views that throttle observers.
 */
@Directive({
  selector: '[hmReveal]',
  host: {
    'class': 'reveal',
    '[attr.data-reveal]': 'hmReveal() || "up"',
    '[style.--reveal-delay]': 'delay() + "ms"'
  }
})
export class RevealDirective {
  readonly hmReveal = input<RevealVariant | ''>('up');
  readonly delay = input(0);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const show = () => {
        this.el.classList.add('is-in');
        observer?.disconnect();
        removeEventListener('scroll', check);
      };
      const check = () => {
        if (this.el.getBoundingClientRect().top < innerHeight * 0.9) show();
      };
      const observer =
        'IntersectionObserver' in window
          ? new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && show(), {
              rootMargin: '0px 0px -8% 0px'
            })
          : undefined;
      observer?.observe(this.el);
      addEventListener('scroll', check, { passive: true });
      check();
      destroyRef.onDestroy(() => {
        observer?.disconnect();
        removeEventListener('scroll', check);
      });
    });
  }
}
