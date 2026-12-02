import { Injectable, OnDestroy } from '@angular/core';
import Lenis from 'lenis';

/**
 * Inertial smooth scrolling (Lenis) for mouse wheels and trackpads. Touch screens keep native
 * scrolling, and reduced-motion visitors get none. Lenis moves the real page scroll, so every
 * scroll listener on the site (reveals, the pinned gallery, counters) keeps working.
 */
@Injectable({ providedIn: 'root' })
export class SmoothScrollService implements OnDestroy {
  private lenis?: Lenis;

  /** Start once the boot loader has gone, so it doesn't fight the scroll lock. */
  init(): void {
    if (this.lenis) return;

    // A deep link (himamanne.com/#journey) lands on its section instantly; otherwise start at the top.
    const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    if (target) {
      scrollTo({ top: target.getBoundingClientRect().top + scrollY - 10, behavior: 'instant' });
    } else {
      scrollTo({ top: 0, behavior: 'instant' });
    }

    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;

    this.lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 0.95,
      // Menu and in-page links (href="#work" etc.) glide instead of jumping.
      anchors: { offset: -10, duration: 1.4 },
      // Let anything marked data-lenis-prevent (the video dialog) scroll on its own.
      prevent: (node) => node.closest('[data-lenis-prevent]') !== null
    });
  }

  /** Pause while a modal is open, so the page behind it stays put. */
  stop(): void {
    this.lenis?.stop();
  }

  start(): void {
    this.lenis?.start();
  }

  ngOnDestroy(): void {
    this.lenis?.destroy();
  }
}
