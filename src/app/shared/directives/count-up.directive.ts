import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

import { formatFigure, parseFigure } from '../../core/utils/figure';

/**
 * Counts a figure up from zero the first time it scrolls into view, keeping any prefix and
 * suffix: "+296%", "+86.6%", "18.3K", "30". Text without a number is left as it is.
 * The final text is always in the DOM, so screen readers and no-JS visitors see it.
 */
@Directive({ selector: '[hmCountUp]' })
export class CountUpDirective {
  readonly value = input.required<string>({ alias: 'hmCountUp' });
  readonly duration = input(1600);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const text = this.value();
      this.el.textContent = text;
      const figure = parseFigure(text);
      if (!figure || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Screen readers get the final figure; the animated digits are hidden from them,
      // so nobody hears "+147%" halfway through the count.
      const spoken = document.createElement('span');
      spoken.className = 'sr-only';
      spoken.textContent = text;
      const shown = document.createElement('span');
      shown.setAttribute('aria-hidden', 'true');
      shown.textContent = text;
      this.el.replaceChildren(spoken, shown);

      const target = figure.value;
      const render = (v: number) => (shown.textContent = formatFigure(figure, v));
      let frame = 0;

      const run = () => {
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / this.duration(), 1);
          render(target * (1 - Math.pow(1 - t, 3))); // ease-out cubic
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      };

      // Start from zero only if it's still below the fold; if already visible, just show it.
      if (this.el.getBoundingClientRect().top < innerHeight) return;
      render(0);
      // A scroll check rather than IntersectionObserver: jumping past the figure (menu links,
      // fast flicks) must still finish it, or it would sit at 0.
      const check = () => {
        const r = this.el.getBoundingClientRect();
        if (r.top > innerHeight * 0.92) return;
        removeEventListener('scroll', check);
        if (r.bottom < 0) render(target); // skipped past it: just show the final figure
        else run();
      };
      addEventListener('scroll', check, { passive: true });
      destroyRef.onDestroy(() => {
        removeEventListener('scroll', check);
        cancelAnimationFrame(frame);
      });
    });
  }
}
