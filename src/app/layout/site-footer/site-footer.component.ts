import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';

import { LINKS } from '../../core/data/hima.data';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';

/**
 * Rouge footer band: a closing invitation with the email, three tidy columns, a base row
 * with back-to-top, and the signature as an oversized wordmark across the bottom.
 */
@Component({
  selector: 'hm-site-footer',
  imports: [MagneticDirective],
  template: `
    <footer class="footer" data-cursor-light>
      <div class="wrap">
        <div class="lead">
          <p class="lead__kicker">say hello</p>
          <a class="lead__mail" [href]="'mailto:' + links.email">
            {{ links.email }}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
          </a>
        </div>

        <div class="cols">
          <div class="col">
            <h2 class="label">Studio</h2>
            <p class="big">Atlanta, Georgia</p>
            <p class="time">
              <span class="pulse" aria-hidden="true"></span>
              {{ time() }} local time
            </p>
          </div>
          <nav class="col" aria-label="Footer">
            <h2 class="label">Explore</h2>
            <a href="#about">About</a>
            <a href="#work">Selected work</a>
            <a href="#journal">Journal</a>
            <a href="#journey">Journey</a>
            <a href="Hima-Manne-CV.pdf" download>Download CV <span aria-hidden="true">↓</span></a>
          </nav>
          <div class="col">
            <h2 class="label">Elsewhere</h2>
            <a [href]="links.instagram" target="_blank" rel="noopener">Instagram <span aria-hidden="true">↗</span></a>
            <a [href]="links.youtube" target="_blank" rel="noopener">YouTube <span aria-hidden="true">↗</span></a>
            <a [href]="links.linkedin" target="_blank" rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div class="base">
          <span>© {{ year }} Hima Manne</span>
          <span class="base__mid">Luxury · Interiors · Marketing</span>
          <a href="#top" class="top" hmMagnetic aria-label="Back to top">
            <span>Back to top</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          </a>
        </div>
      </div>

      <p class="mark script" aria-hidden="true">with love, Hima</p>
    </footer>
  `,
  styles: `
    .footer {
      position: relative;
      background:
        radial-gradient(70% 60% at 85% 0%, #a3283a 0%, transparent 60%),
        radial-gradient(60% 50% at 0% 100%, #6a1220 0%, transparent 70%),
        var(--rouge);
      padding: clamp(72px, 9vw, 110px) 0 0;
      overflow: hidden;
      color: rgba(255, 255, 255, 0.86);
    }
    .lead {
      border-bottom: 1px solid rgba(255, 255, 255, 0.16);
      padding-bottom: clamp(40px, 6vw, 64px);
    }
    .lead__kicker {
      color: var(--petal);
      font-size: clamp(2rem, 4vw, 2.8rem);
      font-family: var(--script);
      line-height: 1;
    }
    .lead__mail {
      display: inline-flex;
      align-items: center;
      gap: 0.3em;
      margin-top: 14px;
      color: #fff;
      font-size: clamp(1.6rem, 5vw, 3.6rem);
      font-family: var(--display);
      line-height: 1.15;
      word-break: break-word;
    }
    .lead__mail svg {
      flex: none;
      transition: transform 0.45s var(--ease);
      width: 0.7em;
      height: 0.7em;
      fill: none;
      stroke: var(--petal);
      stroke-width: 1.5;
    }
    .lead__mail:hover svg {
      transform: translate(4px, -4px);
    }
    .cols {
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr;
      gap: 40px;
      padding: clamp(40px, 6vw, 60px) 0;
    }
    .label {
      margin: 0 0 16px;
      color: #e3c38f;
      font-weight: 600;
      font-size: 0.72rem;
      font-family: var(--sans);
      letter-spacing: 0.24em;
      text-transform: uppercase;
    }
    .big {
      color: #fff;
      font-size: 1.6rem;
      font-family: var(--display);
    }
    .time {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 8px;
      font-variant-numeric: tabular-nums;
    }
    .pulse {
      border-radius: 50%;
      background: #e3c38f;
      width: 7px;
      height: 7px;
      animation: pulse 2s ease-in-out infinite;
    }
    @keyframes pulse {
      50% {
        opacity: 0.35;
      }
    }
    .col a {
      display: block;
      transition: color 0.3s, transform 0.3s var(--ease);
      padding: 5px 0;
      width: fit-content;
      color: rgba(255, 255, 255, 0.86);
    }
    .col a span {
      color: var(--petal);
      font-size: 0.85em;
    }
    .col a:hover {
      transform: translateX(4px);
      color: #fff;
    }
    .base {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      border-top: 1px solid rgba(255, 255, 255, 0.16);
      padding: 22px 0;
      color: rgba(255, 255, 255, 0.7);
      font-weight: 500;
      font-size: 0.72rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
    .top {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      color: #fff;
    }
    .top svg {
      box-sizing: content-box;
      transition: background 0.35s, color 0.35s;
      border: 1px solid rgba(255, 255, 255, 0.45);
      border-radius: 50%;
      padding: 10px;
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.6;
    }
    .top:hover svg {
      background: #fff;
      color: var(--rouge);
    }
    /* Oversized signature, cropped by the bottom edge like a printed wordmark. */
    .mark {
      margin: 0 0 -0.22em;
      color: rgba(255, 255, 255, 0.1);
      font-size: clamp(3.4rem, 14vw, 15rem);
      line-height: 1;
      text-align: center;
      white-space: nowrap;
      pointer-events: none;
      user-select: none;
    }
    @media (max-width: 860px) {
      .cols {
        grid-template-columns: 1fr 1fr;
      }
      .cols > .col:first-child {
        grid-column: 1 / -1;
      }
      .base__mid {
        display: none;
      }
    }
    @media (max-width: 520px) {
      .lead__mail {
        font-size: clamp(1.25rem, 6.4vw, 1.6rem);
      }
      .mark {
        font-size: 15vw;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .pulse {
        animation: none;
      }
    }
  `
})
export class SiteFooterComponent {
  readonly links = LINKS;
  readonly year = new Date().getFullYear();
  readonly time = signal('');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const fmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' });
      const tick = () => this.time.set(fmt.format(new Date()));
      tick();
      const id = setInterval(tick, 15000);
      destroyRef.onDestroy(() => clearInterval(id));
    });
  }
}
