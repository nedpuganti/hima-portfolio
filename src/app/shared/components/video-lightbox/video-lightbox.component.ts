import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import { SmoothScrollService } from '../../../core/services/smooth-scroll.service';

export interface LightboxVideo {
  id: string;
  title: string;
}

/**
 * Plays a YouTube film on the page in a native <dialog> (focus trap, Esc to close, backdrop
 * click to close). Uses the privacy-enhanced youtube-nocookie.com player, and only loads it
 * once opened, so the page itself sets no YouTube cookies.
 */
@Component({
  selector: 'hm-video-lightbox',
  template: `
    <dialog #dialog class="lb" data-lenis-prevent (close)="onClose()" (click)="backdrop($event)" [attr.aria-label]="video()?.title ?? 'Video'">
      @if (video(); as v) {
        <div class="lb__frame">
          <iframe
            [src]="src()"
            [title]="v.title"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowfullscreen
            referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>
        <div class="lb__bar">
          <p class="lb__title">{{ v.title }}</p>
          <a class="lb__yt" [href]="'https://www.youtube.com/watch?v=' + v.id" target="_blank" rel="noopener">Open on YouTube ↗</a>
        </div>
        <button type="button" class="lb__close" (click)="close()" aria-label="Close video">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      }
    </dialog>
  `,
  styles: `
    .lb {
      margin: auto;
      border: 0;
      background: transparent;
      padding: 0;
      width: min(1100px, 92vw);
      max-width: none;
      overflow: visible;
    }
    .lb::backdrop {
      -webkit-backdrop-filter: blur(6px);
      backdrop-filter: blur(6px);
      background: rgba(31, 18, 20, 0.82);
    }
    .lb[open] {
      animation: lb-in 0.5s var(--ease);
    }
    @keyframes lb-in {
      from {
        transform: translateY(24px) scale(0.97);
        opacity: 0;
      }
    }
    .lb__frame {
      box-shadow: 0 50px 100px -40px rgba(0, 0, 0, 0.7);
      border-radius: 22px;
      background: #000;
      aspect-ratio: 16 / 9;
      overflow: hidden;
    }
    iframe {
      display: block;
      border: 0;
      width: 100%;
      height: 100%;
    }
    .lb__bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      margin-top: 16px;
      color: #fff;
    }
    .lb__title {
      font-size: clamp(1rem, 2vw, 1.3rem);
      font-family: var(--display);
    }
    .lb__yt {
      flex: none;
      color: var(--petal);
      font-weight: 500;
      font-size: 0.85rem;
    }
    .lb__yt:hover {
      color: #fff;
    }
    .lb__close {
      display: grid;
      position: absolute;
      top: -18px;
      right: -18px;
      place-items: center;
      transition: transform 0.35s var(--ease);
      cursor: pointer;
      box-shadow: 0 10px 24px -10px rgba(0, 0, 0, 0.6);
      border: 0;
      border-radius: 50%;
      background: var(--rouge);
      width: 46px;
      height: 46px;
      color: #fff;
    }
    .lb__close:hover {
      transform: rotate(90deg);
    }
    .lb__close:focus-visible {
      outline: 2px solid var(--gold);
      outline-offset: 3px;
    }
    .lb__close svg {
      width: 18px;
      height: 18px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
    }
    @media (max-width: 620px) {
      .lb__close {
        top: -58px;
        right: 0;
      }
      .lb__bar {
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .lb[open] {
        animation: none;
      }
    }
  `
})
export class VideoLightboxComponent {
  readonly video = signal<LightboxVideo | null>(null);
  readonly src = computed<SafeResourceUrl | null>(() => {
    const v = this.video();
    // Fixed host and an 11-character YouTube id only, so nothing else can be embedded here.
    if (!v || !/^[\w-]{11}$/.test(v.id)) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
    );
  });

  private readonly sanitizer = inject(DomSanitizer);
  private readonly smooth = inject(SmoothScrollService);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open(video: LightboxVideo): void {
    this.video.set(video);
    this.smooth.stop();
    this.dialog().nativeElement.showModal();
  }

  onClose(): void {
    this.video.set(null);
    this.smooth.start();
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  /** Clicks on the dimmed backdrop land on the <dialog> element itself. */
  backdrop(e: MouseEvent): void {
    if (e.target === this.dialog().nativeElement) this.close();
  }
}
