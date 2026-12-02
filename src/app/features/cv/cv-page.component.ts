import { Component, afterNextRender } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EDUCATION, EXPERIENCE, LINKS, SKILLS } from '../../core/data/hima.data';

/**
 * One-page CV built from the same data as the site, so the two never drift apart.
 * Prints cleanly to A4/Letter; share/build-cv.sh renders it to public/Hima-Manne-CV.pdf.
 * Deliberately has no phone number.
 */
@Component({
  selector: 'hm-cv-page',
  imports: [RouterLink],
  template: `
    <div class="page">
      <div class="actions no-print">
        <a routerLink="/" class="back">← Back to the portfolio</a>
        <span class="actions__right">
          <a class="btn btn-line" href="Hima-Manne-CV.pdf" download>Download PDF</a>
          <button type="button" class="btn btn-fill" (click)="print()">Print</button>
        </span>
      </div>

      <article class="cv" aria-label="Curriculum vitae">
        <header class="cv__head">
          <div>
            <h1>Hima <em>Manne</em></h1>
            <p class="cv__role">Luxury Brand Management · Interiors · Marketing</p>
          </div>
          <ul class="cv__contact">
            <li>Atlanta, Georgia</li>
            <li><a [href]="'mailto:' + links.email">{{ links.email }}</a></li>
            <li><a href="https://himamanne.com">himamanne.com</a></li>
            <li><a [href]="links.linkedin">linkedin.com/in/himabindumanne</a></li>
          </ul>
        </header>

        <section>
          <h2>Profile</h2>
          <p>
            Luxury brand specialist trained as an architect and in Luxury &amp; Brand Management at SCAD. I build and support luxury
            brands through strategic marketing, refined client service and meticulous operations, bringing both creative vision and
            disciplined execution, rooted in a deep appreciation for craftsmanship and heritage.
          </p>
        </section>

        <section>
          <h2>Experience</h2>
          @for (r of experience; track r.company) {
            <div class="item">
              <div class="item__head">
                <h3>{{ r.title }} <span>· {{ r.company }}</span></h3>
                <span class="item__years">{{ r.years }}</span>
              </div>
              <ul>
                @for (p of r.points; track p) {
                  <li>{{ p }}</li>
                }
              </ul>
              @if (r.highlight) {
                <p class="item__win">✦ {{ r.highlight }}</p>
              }
            </div>
          }
          <div class="item">
            <div class="item__head">
              <h3>Creator <span>· With Love, Hima (YouTube &amp; Instagram)</span></h3>
              <span class="item__years">Ongoing</span>
            </div>
            <ul>
              <li>Plans, shoots and edits lifestyle films on intentional luxury, fashion, interiors and travel.</li>
            </ul>
            <p class="item__win">✦ 18.3K subscribers · 30 films</p>
          </div>
        </section>

        <div class="cv__cols">
          <section>
            <h2>Education</h2>
            @for (d of education; track d.degree) {
              <div class="item">
                <div class="item__head">
                  <h3>{{ d.degree }}</h3>
                  <span class="item__years">{{ d.years }}</span>
                </div>
                <p class="muted">{{ d.school }}</p>
              </div>
            }
          </section>
          <section>
            <h2>Skills</h2>
            <ul class="skills">
              @for (s of skills; track s) {
                <li>{{ s }}</li>
              }
            </ul>
          </section>
        </div>
      </article>
    </div>
  `,
  styles: `
    .page {
      padding: 110px var(--gutter) 80px;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      margin: 0 auto 26px;
      max-width: 860px;
    }
    .actions__right {
      display: flex;
      gap: 10px;
    }
    .actions .btn {
      padding: 12px 22px;
    }
    .back {
      color: var(--rouge);
      font-weight: 500;
    }
    .cv {
      margin: 0 auto;
      box-shadow: 0 30px 70px -45px rgba(106, 18, 32, 0.5);
      border-radius: 20px;
      background: #fff;
      padding: clamp(28px, 6vw, 56px);
      max-width: 860px;
      color: var(--body);
      font-size: 0.95rem;
      line-height: 1.6;
    }
    .cv__head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 20px;
      border-bottom: 2px solid var(--rouge);
      padding-bottom: 22px;
    }
    h1 {
      font-size: clamp(2.4rem, 6vw, 3.2rem);
      line-height: 1;
    }
    h1 em {
      color: var(--rouge);
      font-style: italic;
    }
    .cv__role {
      margin-top: 10px;
      color: var(--rouge);
      font-weight: 600;
      font-size: 0.72rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
    }
    .cv__contact {
      list-style: none;
      font-size: 0.88rem;
      text-align: right;
    }
    .cv__contact a {
      color: var(--body);
    }
    section {
      margin-top: 26px;
    }
    h2 {
      margin: 0 0 12px;
      color: var(--rouge);
      font-weight: 600;
      font-size: 0.74rem;
      font-family: var(--sans);
      letter-spacing: 0.22em;
      text-transform: uppercase;
    }
    .item + .item {
      margin-top: 16px;
    }
    .item__head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: 4px 16px;
    }
    h3 {
      font-size: 1.15rem;
    }
    h3 span {
      color: var(--muted);
      font-weight: 400;
      font-size: 0.95rem;
      font-family: var(--sans);
    }
    .item__years {
      color: var(--muted);
      font-weight: 600;
      font-size: 0.78rem;
      white-space: nowrap;
    }
    .item ul {
      margin-top: 6px;
      padding-left: 18px;
    }
    .item li::marker {
      color: var(--rose);
    }
    .item__win {
      margin-top: 6px;
      color: var(--rouge);
      font-weight: 500;
    }
    .cv__cols {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 32px;
    }
    .skills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      list-style: none;
    }
    .skills li {
      border: 1px solid rgba(140, 28, 43, 0.25);
      border-radius: 999px;
      padding: 5px 12px;
      color: var(--rouge);
      font-size: 0.82rem;
    }
    @media (max-width: 620px) {
      .cv__contact {
        text-align: left;
      }
      .cv__cols {
        grid-template-columns: 1fr;
      }
    }
    @media print {
      .page {
        padding: 0;
      }
      .no-print {
        display: none !important;
      }
      .cv {
        box-shadow: none;
        border-radius: 0;
        padding: 0;
        max-width: none;
        font-size: 10pt;
      }
      .item {
        break-inside: avoid;
      }
      /* Tighter rhythm on paper so the whole CV fits one page. */
      .cv {
        font-size: 9.4pt;
        line-height: 1.45;
      }
      .cv__head {
        padding-bottom: 14px;
      }
      h1 {
        font-size: 2.3rem;
      }
      section {
        margin-top: 16px;
      }
      h2 {
        margin-bottom: 8px;
      }
      .item + .item {
        margin-top: 10px;
      }
      .item ul {
        margin-top: 3px;
      }
      .item__win {
        margin-top: 3px;
      }
      .cv__cols {
        gap: 24px;
      }
    }
  `
})
export class CvPageComponent {
  readonly experience = EXPERIENCE;
  readonly education = EDUCATION;
  readonly skills = SKILLS;
  readonly links = LINKS;

  constructor() {
    afterNextRender(() => scrollTo({ top: 0, behavior: 'instant' }));
  }

  print(): void {
    window.print();
  }
}
