import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';

import { EXPERIENCE, WorkItem } from '../../../core/data/hima.data';
import { SmoothScrollService } from '../../../core/services/smooth-scroll.service';

/**
 * Side panel with the full story behind a Selected Work card: role, years, what she did,
 * the results and recognition. A native <dialog>, so focus is trapped, Esc closes it, and
 * focus returns to the card. Content comes from her resume (EXPERIENCE) or the card's own story.
 */
@Component({
  selector: 'hm-case-study',
  template: `
    <dialog
      #dialog
      class="cs"
      data-lenis-prevent
      (close)="onClose()"
      (click)="backdrop($event)"
      [attr.aria-labelledby]="'cs-title'">
      @if (item(); as w) {
        <div class="cs__pic">
          <img [src]="w.image" [alt]="w.alt" />
          <span class="cs__num">{{ w.num }}</span>
        </div>
        <div class="cs__body">
          <p class="cs__house">{{ w.house }}</p>
          <h2 id="cs-title">{{ w.title }}</h2>
          @if (story(); as s) {
            <p class="cs__role">{{ s.title }} <span>· {{ s.years }}</span></p>
          }
          <p class="cs__lead">{{ w.body }}</p>

          <dl class="cs__metrics">
            @for (m of w.metrics; track m.label) {
              <div>
                <dt>{{ m.label }}</dt>
                <dd>{{ m.value }}</dd>
              </div>
            }
          </dl>

          @if (story(); as s) {
            <h3>What she did</h3>
            <ul class="cs__points">
              @for (p of s.points; track p) {
                <li>{{ p }}</li>
              }
            </ul>
            @if (s.highlight) {
              <p class="cs__highlight"><span aria-hidden="true">✦</span> {{ s.highlight }}</p>
            }
          }

          <a href="#contact" class="btn btn-fill cs__cta" (click)="close()">Work with Hima <span class="arr">→</span></a>
        </div>
        <button type="button" class="cs__close" (click)="close()" aria-label="Close case study">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      }
    </dialog>
  `,
  styles: `
    .cs {
      margin: 0 0 0 auto;
      border: 0;
      background: var(--porcelain);
      padding: 0;
      width: min(560px, 100vw);
      max-width: none;
      height: 100dvh;
      max-height: none;
      overflow-y: auto;
      overscroll-behavior: contain;
      color: var(--body);
    }
    .cs::backdrop {
      -webkit-backdrop-filter: blur(4px);
      backdrop-filter: blur(4px);
      background: rgba(31, 18, 20, 0.55);
    }
    .cs[open] {
      animation: cs-in 0.6s var(--ease);
    }
    @keyframes cs-in {
      from {
        transform: translateX(60px);
        opacity: 0;
      }
    }
    .cs__pic {
      position: relative;
      aspect-ratio: 16 / 10;
      overflow: hidden;
    }
    .cs__pic img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 50% 30%;
    }
    .cs__num {
      position: absolute;
      bottom: 16px;
      left: 20px;
      border-radius: 999px;
      background: rgba(255, 250, 248, 0.92);
      padding: 4px 12px;
      color: var(--rouge);
      font-family: var(--display);
    }
    .cs__body {
      padding: 32px clamp(22px, 5vw, 44px) 48px;
    }
    .cs__house {
      color: var(--rouge);
      font-weight: 600;
      font-size: 0.74rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
    }
    h2 {
      margin: 10px 0 8px;
      font-size: clamp(2rem, 5vw, 2.6rem);
    }
    .cs__role {
      color: var(--ink);
      font-weight: 500;
    }
    .cs__role span {
      color: var(--muted);
      font-weight: 400;
    }
    .cs__lead {
      margin-top: 16px;
      font-size: 1.06rem;
    }
    .cs__metrics {
      display: flex;
      flex-wrap: wrap;
      gap: 28px;
      margin: 26px 0 8px;
      border-block: 1px solid var(--line);
      padding: 20px 0;
    }
    .cs__metrics div {
      display: flex;
      flex-direction: column-reverse;
    }
    .cs__metrics dd {
      color: var(--rouge);
      font-size: 2rem;
      font-family: var(--display);
      line-height: 1.15;
    }
    .cs__metrics dt {
      color: var(--muted);
      font-weight: 600;
      font-size: 0.66rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
    h3 {
      margin: 26px 0 12px;
      color: var(--rouge);
      font-weight: 600;
      font-size: 0.74rem;
      font-family: var(--sans);
      letter-spacing: 0.2em;
      text-transform: uppercase;
    }
    .cs__points {
      display: grid;
      gap: 10px;
      padding-left: 18px;
    }
    .cs__points li::marker {
      color: var(--rose);
    }
    .cs__highlight {
      margin-top: 20px;
      border-radius: 14px;
      background: var(--blush);
      padding: 12px 16px;
      color: var(--rouge);
      font-weight: 500;
    }
    .cs__highlight span {
      color: var(--gold);
    }
    .cs__cta {
      margin-top: 30px;
    }
    .cs__close {
      display: grid;
      position: absolute;
      top: 16px;
      right: 16px;
      place-items: center;
      transition: transform 0.35s var(--ease);
      cursor: pointer;
      box-shadow: 0 10px 24px -10px rgba(0, 0, 0, 0.5);
      border: 0;
      border-radius: 50%;
      background: var(--porcelain);
      width: 44px;
      height: 44px;
      color: var(--rouge);
    }
    .cs__close:hover {
      transform: rotate(90deg);
    }
    .cs__close svg {
      width: 18px;
      height: 18px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
    }
    @media (prefers-reduced-motion: reduce) {
      .cs[open] {
        animation: none;
      }
    }
  `
})
export class CaseStudyComponent {
  readonly item = signal<WorkItem | null>(null);
  /** Her resume role for this card, or the card's own story. */
  readonly story = computed(() => {
    const w = this.item();
    if (!w) return null;
    return w.story ?? EXPERIENCE.find((r) => r.company === w.house) ?? null;
  });

  private readonly smooth = inject(SmoothScrollService);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open(w: WorkItem): void {
    this.item.set(w);
    this.smooth.stop();
    this.dialog().nativeElement.showModal();
    this.dialog().nativeElement.scrollTop = 0;
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  onClose(): void {
    this.smooth.start();
  }

  backdrop(e: MouseEvent): void {
    if (e.target === this.dialog().nativeElement) this.close();
  }
}
