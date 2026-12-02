import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { LINKS } from './core/data/hima.data';
import { SmoothScrollService } from './core/services/smooth-scroll.service';
import { SiteFooterComponent } from './layout/site-footer/site-footer.component';
import { CursorComponent } from './shared/components/cursor/cursor.component';
import { IntroComponent } from './shared/components/intro/intro.component';
import { MagneticDirective } from './shared/directives/magnetic.directive';

@Component({
  selector: 'hm-root',
  imports: [RouterOutlet, IntroComponent, CursorComponent, SiteFooterComponent, MagneticDirective],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly links = LINKS;
  readonly nav = [
    { href: '#about', label: 'About' },
    { href: '#work', label: 'Work' },
    { href: '#expertise', label: 'Expertise' },
    { href: '#journal', label: 'Journal' },
    { href: '#journey', label: 'Journey' }
  ];

  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly progress = signal(0);
  /** Section currently in view, for highlighting its menu link. */
  readonly active = signal('');
  /** True once the routed page has rendered; gates the footer and the boot loader. */
  readonly pageReady = signal(false);
  /** Phones: the floating "Let's talk" pill shows past the hero, and hides near the contact card. */
  readonly showPill = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    const smooth = inject(SmoothScrollService);
    // Smooth scrolling starts once the boot loader has lifted (it locks scrolling until then).
    const startSmooth = () => smooth.init();
    addEventListener('hm:ready', startSmooth, { once: true });
    destroyRef.onDestroy(() => removeEventListener('hm:ready', startSmooth));
    afterNextRender(() => {
      let frame = 0;
      const update = () => {
        frame = 0;
        const y = scrollY;
        const max = document.documentElement.scrollHeight - innerHeight;
        this.scrolled.set(y > 24);
        this.progress.set(max > 0 ? y / max : 0);
        // The last section whose top has passed 40% of the screen is the one being read.
        let current = '';
        for (const { href } of this.nav) {
          const el = document.getElementById(href.slice(1));
          if (el && el.getBoundingClientRect().top < innerHeight * 0.4) current = href;
        }
        this.active.set(current);
        const contact = document.getElementById('contact');
        const nearContact = !!contact && contact.getBoundingClientRect().top < innerHeight;
        this.showPill.set(y > innerHeight * 0.8 && !nearContact && !this.menuOpen());
      };

      // A photo or thumbnail that fails to load fades out over its blush frame,
      // instead of showing the browser's broken-image icon. (Image errors don't bubble,
      // so listen in the capture phase.)
      const onImgError = (e: Event) => {
        if (e.target instanceof HTMLImageElement) e.target.classList.add('img-failed');
      };
      addEventListener('error', onImgError, true);
      destroyRef.onDestroy(() => removeEventListener('error', onImgError, true));

      // Away-tab title: a small "come back" note while the tab is in the background.
      const title = document.title;
      const onVisibility = () => (document.title = document.hidden ? 'Come back soon ♡ Hima Manne' : title);
      document.addEventListener('visibilitychange', onVisibility);
      destroyRef.onDestroy(() => document.removeEventListener('visibilitychange', onVisibility));
      const onScroll = () => (frame ||= requestAnimationFrame(update));
      addEventListener('scroll', onScroll, { passive: true });
      update();
      destroyRef.onDestroy(() => removeEventListener('scroll', onScroll));
    });
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
    document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    document.body.style.overflow = '';
  }
}
