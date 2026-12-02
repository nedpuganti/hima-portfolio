import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';

import { MAISONS, WORK } from '../../../../core/data/hima.data';
import { CaseStudyComponent } from '../../../../shared/components/case-study/case-study.component';
import { CountUpDirective } from '../../../../shared/directives/count-up.directive';
import { MagneticDirective } from '../../../../shared/directives/magnetic.directive';
import { VelocityMarqueeDirective } from '../../../../shared/directives/velocity-marquee.directive';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

/**
 * Selected Work. Desktop: the section pins and vertical scroll drives the cards sideways
 * (a lookbook-style horizontal gallery). Phones, tablets and reduced motion: a native
 * horizontal swipe with snap points. Followed by the maisons strip.
 */
@Component({
  selector: 'hm-work-section',
  imports: [RevealDirective, CountUpDirective, MagneticDirective, VelocityMarqueeDirective, CaseStudyComponent],
  templateUrl: './work-section.component.html',
  styleUrl: './work-section.component.scss',
  host: { '[class.pinned]': 'pinned()' }
})
export class WorkSectionComponent {
  readonly work = WORK;
  readonly maisons = [...MAISONS, ...MAISONS];
  /** True when the scroll-driven horizontal gallery is active (wide screens, motion allowed). */
  readonly pinned = signal(false);
  readonly progress = signal(0);

  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const query = matchMedia('(min-width: 1021px) and (prefers-reduced-motion: no-preference)');
      const section = this.section().nativeElement;
      const track = this.track().nativeElement;
      let frame = 0;
      let distance = 0;

      const measure = () => {
        this.pinned.set(query.matches);
        if (!query.matches) {
          section.style.height = '';
          track.style.transform = '';
          return;
        }
        distance = Math.max(0, track.scrollWidth - innerWidth);
        // Section height = one screen + the sideways distance, so the pin lasts exactly that long.
        section.style.height = `${innerHeight + distance}px`;
        update();
      };

      const update = () => {
        frame = 0;
        if (!this.pinned()) return;
        const top = section.getBoundingClientRect().top;
        const p = Math.min(Math.max(-top / Math.max(distance, 1), 0), 1);
        this.progress.set(p);
        track.style.transform = `translate3d(${(-p * distance).toFixed(1)}px, 0, 0)`;
      };

      const onScroll = () => (frame ||= requestAnimationFrame(update));

      // Keyboard users: the pinned track moves by scroll position, so focusing a card that's
      // off to the side would leave it out of view. Scroll to the point that shows it.
      const onFocus = (e: FocusEvent) => {
        if (!this.pinned()) return;
        const card = (e.target as HTMLElement).closest<HTMLElement>('.track > *');
        if (!card) return;
        const p = Math.min(Math.max((card.offsetLeft - innerWidth * 0.2) / Math.max(distance, 1), 0), 1);
        scrollTo({ top: section.getBoundingClientRect().top + scrollY + p * distance, behavior: 'instant' });
      };
      track.addEventListener('focusin', onFocus);
      destroyRef.onDestroy(() => track.removeEventListener('focusin', onFocus));

      const ro = new ResizeObserver(() => requestAnimationFrame(measure));
      ro.observe(track);
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', measure);
      query.addEventListener('change', measure);
      measure();

      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        ro.disconnect();
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', measure);
        query.removeEventListener('change', measure);
      });
    });
  }
}
