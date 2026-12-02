import { Component, DestroyRef, afterNextRender, inject, input } from '@angular/core';

const SEEN_KEY = 'hm-intro-seen';
/** First visit in a session: hold the loader at least this long so the moment registers. */
const MIN_FIRST_MS = 2400;
/** Later page loads in the same session: just long enough to cover loading. */
const MIN_REPEAT_MS = 900;
/** Never longer than this, even on a slow connection. */
const MAX_MS = 6000;

/**
 * Drives the boot loader that index.html paints before any JavaScript runs (#boot), so the
 * loader is always the first thing visitors see. It counts to 100 once the fonts, the hero
 * photo and the page content (`pageReady`) are all in, then lifts the curtain and removes it.
 */
@Component({
  selector: 'hm-intro',
  template: ''
})
export class IntroComponent {
  /** Set by the app shell once the routed page has rendered. */
  readonly pageReady = input(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const boot = document.getElementById('boot');
      const root = document.documentElement;
      if (!boot) {
        root.classList.remove('booting');
        dispatchEvent(new Event('hm:ready'));
        return;
      }

      let seen = false;
      try {
        seen = sessionStorage.getItem(SEEN_KEY) === '1';
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        // Private mode or blocked storage: treat as a first visit.
      }
      const minMs = seen ? MIN_REPEAT_MS : MIN_FIRST_MS;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

      const fill = boot.querySelector<HTMLElement>('.fill');
      const count = boot.querySelector<HTMLElement>('.count');
      const start = performance.now();
      // Pick up from where the CSS creep left off, then take over.
      let progress = 30;
      boot.classList.add('driven');

      let assetsReady = false;
      const hero = new Image();
      hero.src = 'images/polka.webp';
      document.fonts.ready.then(() => boot.classList.add('fonts'));
      Promise.all([document.fonts.ready, hero.decode().catch(() => undefined)]).then(() => (assetsReady = true));

      const render = () => {
        fill?.style.setProperty('--p', String(progress / 100));
        if (count) count.textContent = String(Math.round(progress));
      };
      render();

      let finished = false;
      const finish = () => {
        boot.remove();
        root.classList.remove('booting');
        if (!finished) {
          finished = true;
          // Lets the app start things that must wait for the curtain (smooth scrolling).
          dispatchEvent(new Event('hm:ready'));
        }
      };
      const lift = () => {
        root.classList.remove('booting');
        if (reduced) {
          finish();
          return;
        }
        boot.classList.add('lift');
        boot.addEventListener('animationend', finish, { once: true });
        setTimeout(finish, 1600); // in case animationend never fires (throttled tab)
      };

      let last = start;
      const id = setInterval(() => {
        const now = performance.now();
        const elapsed = now - start;
        // Time-based easing, so the count moves at the same pace even when the browser
        // throttles timers (background tabs tick only about once a second).
        const ease = 1 - Math.exp(-(now - last) / 160);
        last = now;
        const ready = assetsReady && this.pageReady();
        const canFinish = (ready && elapsed >= minMs) || elapsed >= MAX_MS;
        // Track toward 90 in step with the minimum time while loading; run to 100 once everything is in.
        const goal = canFinish ? 100 : Math.max(progress, Math.min(90, 30 + (elapsed / minMs) * 60));
        progress += (goal - progress) * ease;
        if (canFinish && progress > 99.5) progress = 100;
        render();
        if (progress >= 100) {
          clearInterval(id);
          setTimeout(lift, 250);
        }
      }, 50);

      const safety = setTimeout(finish, MAX_MS + 3000);
      destroyRef.onDestroy(() => {
        clearInterval(id);
        clearTimeout(safety);
        finish();
      });
    });
  }
}
