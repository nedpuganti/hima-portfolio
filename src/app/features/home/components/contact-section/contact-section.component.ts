import { Component, signal } from '@angular/core';

import { LINKS } from '../../../../core/data/hima.data';
import { prefersDataSaver } from '../../../../core/utils/data-saver';
import { MagneticDirective } from '../../../../shared/directives/magnetic.directive';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { SilkSceneComponent } from '../silk-scene/silk-scene.component';

@Component({
  selector: 'hm-contact-section',
  imports: [RevealDirective, SilkSceneComponent, MagneticDirective],
  template: `
    <section class="contact" id="contact">
      <div class="wrap">
        <div class="card" hmReveal="zoom" data-cursor-light>
          @if (show3d) {
            @defer (on viewport) {
              <hm-silk-scene variant="petals" />
            } @placeholder {
              <div></div>
            }
          }
          <div class="card__body">
            <span class="script">let's work together</span>
            <h2>Let's create something <em>beautiful</em></h2>
            <p>For brand consulting, interior commissions, marketing projects or collaborations, I'd love to hear from you.</p>
            <div class="actions">
              <a [href]="'mailto:' + links.email" class="btn btn-white" hmMagnetic>Say hello <span class="arr">→</span></a>
              <button type="button" class="copy" (click)="copyEmail()" [attr.aria-label]="'Copy email address ' + links.email">
                <span>{{ links.email }}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>
              </button>
            </div>
            <div class="socials">
              <a [href]="links.instagram" target="_blank" rel="noopener" aria-label="Instagram">
                <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" class="fill" /></svg>
              </a>
              <a [href]="links.youtube" target="_blank" rel="noopener" aria-label="YouTube">
                <svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="M10 9l5 3-5 3z" class="fill" /></svg>
              </a>
              @if (links.linkedin) {
                <a [href]="links.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7.5 10v6.5M7.5 7.3v.2M11 16.5V10m0 3.2c0-1.8 1-3.2 2.7-3.2 1.6 0 2.3 1.1 2.3 3v3.5" /></svg>
                </a>
              }
              <a [href]="'mailto:' + links.email" aria-label="Email">
                <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6l8.5 7 8.5-7" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    <div class="toast" [class.is-on]="copied()" role="status" aria-live="polite">{{ copied() ? 'Email copied ✓' : '' }}</div>
  `,
  styles: `
    .contact {
      padding: 0 0 clamp(80px, 10vw, 120px);
    }
    .card {
      position: relative;
      border-radius: 40px;
      background:
        radial-gradient(70% 90% at 80% 0%, #a3283a 0%, transparent 60%),
        var(--rouge);
      overflow: hidden;
      color: #fff;
      text-align: center;
    }
    .card__body {
      position: relative;
      z-index: 1;
      padding: clamp(80px, 10vw, 120px) clamp(22px, 5vw, 40px);
    }
    .script {
      display: block;
      color: var(--petal);
      font-size: clamp(2.4rem, 5vw, 3.4rem);
    }
    h2 {
      margin: 8px 0 22px;
      color: #fff;
      font-size: clamp(2.3rem, 5.4vw, 4.4rem);
    }
    h2 em {
      color: var(--petal);
    }
    p {
      margin: 0 auto 40px;
      max-width: 520px;
      color: rgba(255, 255, 255, 0.92);
    }
    .btn-white {
      border-color: #fff;
      background: #fff;
      color: var(--rouge);
    }
    .btn-white:hover {
      transform: translateY(-2px);
      background: var(--petal);
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 14px;
    }
    .copy {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      transition: background 0.35s, border-color 0.35s;
      cursor: pointer;
      border: 1px solid rgba(255, 255, 255, 0.45);
      border-radius: 999px;
      background: transparent;
      padding: 15px 22px;
      color: #fff;
      font: 500 0.92rem var(--sans);
    }
    .copy:hover {
      border-color: #fff;
      background: rgba(255, 255, 255, 0.12);
    }
    .copy:focus-visible {
      outline: 2px solid var(--gold);
      outline-offset: 3px;
    }
    .copy svg {
      width: 17px;
      height: 17px;
    }
    .socials {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 14px;
      margin-top: 44px;
    }
    .socials a {
      display: grid;
      place-items: center;
      transition: background 0.35s, color 0.35s, transform 0.35s var(--ease);
      border: 1px solid rgba(255, 255, 255, 0.45);
      border-radius: 50%;
      width: 48px;
      height: 48px;
    }
    .socials a:hover {
      transform: translateY(-3px);
      background: #fff;
      color: var(--rouge);
    }
    svg {
      width: 19px;
      height: 19px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
    }
    .fill {
      fill: currentColor;
    }
    @media (max-width: 620px) {
      .card {
        border-radius: 28px;
      }
    }
  `
})
export class ContactSectionComponent {
  readonly links = LINKS;
  /** Skip the 3D petals (and their download) when the visitor has Data Saver on. */
  readonly show3d = !prefersDataSaver();
  readonly copied = signal(false);
  private timer = 0;

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.links.email);
    } catch {
      // Clipboard blocked (old browser, insecure context): fall back to the mail app.
      location.href = 'mailto:' + this.links.email;
      return;
    }
    this.copied.set(true);
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.copied.set(false), 2200);
  }
}
