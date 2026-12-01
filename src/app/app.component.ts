import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { LINKS } from './core/data/hima.data';

@Component({
  selector: 'hm-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly links = LINKS;
  readonly year = new Date().getFullYear();
  readonly nav = [
    { href: '#about', label: 'About' },
    { href: '#expertise', label: 'Expertise' },
    { href: '#journal', label: 'Journal' },
    { href: '#journey', label: 'Journey' }
  ];

  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly progress = signal(0);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      let frame = 0;
      const update = () => {
        frame = 0;
        const y = scrollY;
        const max = document.documentElement.scrollHeight - innerHeight;
        this.scrolled.set(y > 24);
        this.progress.set(max > 0 ? y / max : 0);
      };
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
