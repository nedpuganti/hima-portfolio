import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EDUCATION, EXPERIENCE, SKILLS } from '../../../../core/data/hima.data';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'hm-journey-section',
  imports: [RevealDirective, RouterLink],
  template: `
    <section class="section journey" id="journey">
      <div class="wrap grid">
        <aside class="stick">
          <p class="eyebrow" hmReveal>My journey</p>
          <h2 hmReveal="mask" [delay]="80">Experience &amp; <em>education</em></h2>

          <div class="block" hmReveal [delay]="160">
            <h3 class="label">Education</h3>
            @for (d of education; track d.degree) {
              <div class="degree">
                <span class="years">{{ d.years }}</span>
                <p class="degree__name">{{ d.degree }}</p>
                <p class="muted">{{ d.school }}</p>
              </div>
            }
          </div>

          <div class="block" hmReveal [delay]="240">
            <h3 class="label">Skills</h3>
            <ul class="skills">
              @for (s of skills; track s) {
                <li>{{ s }}</li>
              }
            </ul>
          </div>

          <div class="cv-links" hmReveal [delay]="300">
            <a href="Hima-Manne-CV.pdf" class="btn btn-fill" download>Download CV <span class="arr">↓</span></a>
            <a routerLink="/cv" class="btn btn-line">View online</a>
          </div>
        </aside>

        <div class="tl-wrap" #tl [style.--p]="progress()">
        <span class="rail" aria-hidden="true"><span class="rail__fill"></span></span>
        <ol class="tl">
          @for (r of experience; track r.company; let i = $index) {
            <li hmReveal="right" [delay]="i * 120" [class.reached]="reached() > i">
              <span class="n script">{{ numerals[i] }}</span>
              <div>
                <div class="meta">
                  <p class="company">{{ r.company }}</p>
                  <span class="years">{{ r.years }}</span>
                </div>
                <h3>{{ r.title }}</h3>
                <ul class="points">
                  @for (p of r.points; track p) {
                    <li>{{ p }}</li>
                  }
                </ul>
                @if (r.highlight) {
                  <p class="highlight"><span aria-hidden="true">✦</span> {{ r.highlight }}</p>
                }
              </div>
            </li>
          }
        </ol>
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: 0.85fr 1.15fr;
      gap: clamp(48px, 8vw, 100px);
    }
    .stick {
      position: sticky;
      top: 110px;
      align-self: start;
    }
    .cv-links {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .block {
      margin: 8px 0 34px;
    }
    .label {
      margin-bottom: 14px;
      color: var(--rouge);
      font-weight: 600;
      font-size: 0.72rem;
      font-family: var(--sans);
      letter-spacing: 0.22em;
      text-transform: uppercase;
    }
    .degree {
      border-left: 1px solid var(--gold);
      padding: 2px 0 2px 18px;
    }
    .degree + .degree {
      margin-top: 18px;
    }
    .degree__name {
      color: var(--ink);
      font-size: 1.22rem;
      font-family: var(--display);
      line-height: 1.3;
    }
    .years {
      color: var(--muted);
      font-weight: 600;
      font-size: 0.7rem;
      letter-spacing: 0.14em;
      white-space: nowrap;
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
      background: #fff;
      padding: 7px 14px;
      color: var(--rouge);
      font-weight: 500;
      font-size: 0.74rem;
    }
    /* A rouge line draws down the timeline as you scroll; each role's marker fills when reached. */
    .tl-wrap {
      position: relative;
      padding-left: 34px;
    }
    .rail {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 6px;
      background: var(--line);
      width: 1px;
    }
    .rail__fill {
      display: block;
      transform: scaleY(var(--p, 1));
      transform-origin: top;
      background: linear-gradient(var(--rose), var(--rouge));
      height: 100%;
    }
    .tl {
      list-style: none;
    }
    .tl > li {
      position: relative;
    }
    .tl > li::before {
      position: absolute;
      top: 44px;
      left: -33px;
      transition: background 0.5s, transform 0.5s var(--ease), box-shadow 0.5s;
      box-shadow: 0 0 0 4px var(--porcelain);
      border: 1.5px solid var(--rouge);
      border-radius: 50%;
      background: var(--porcelain);
      width: 11px;
      height: 11px;
      content: '';
    }
    .tl > li.reached::before {
      transform: scale(1.15);
      box-shadow: 0 0 0 4px var(--porcelain), 0 0 0 9px rgba(140, 28, 43, 0.12);
      background: var(--rouge);
    }
    .tl > li {
      display: grid;
      grid-template-columns: 64px 1fr;
      gap: 22px;
      border-bottom: 1px solid var(--line);
      padding: 34px 0;
    }
    .tl > li:first-child {
      border-top: 1px solid var(--line);
    }
    .n {
      font-size: 2.6rem;
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: 4px 16px;
    }
    .company {
      color: var(--rouge);
      font-weight: 600;
      font-size: 0.76rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }
    h3 {
      margin: 6px 0 14px;
      font-size: 1.65rem;
    }
    .points {
      display: grid;
      gap: 8px;
      padding-left: 18px;
      color: var(--body);
      font-size: 0.98rem;
    }
    .points li::marker {
      color: var(--rose);
    }
    .highlight {
      display: inline-block;
      margin-top: 16px;
      border-radius: 14px;
      background: var(--blush);
      padding: 10px 16px;
      color: var(--rouge);
      font-weight: 500;
      font-size: 0.92rem;
    }
    .highlight span {
      color: var(--gold);
    }
    @media (max-width: 1020px) {
      .grid {
        grid-template-columns: 1fr;
      }
      .stick {
        position: static;
      }
    }
    @media (max-width: 620px) {
      .tl > li {
        grid-template-columns: 1fr;
        gap: 4px;
      }
      .n {
        font-size: 2.2rem;
      }
      h3 {
        font-size: 1.45rem;
      }
    }
  `
})
export class JourneySectionComponent {
  readonly experience = EXPERIENCE;
  readonly education = EDUCATION;
  readonly skills = SKILLS;
  readonly numerals = ['i.', 'ii.', 'iii.', 'iv.', 'v.', 'vi.'];

  /** 0 → 1 as the timeline passes the reading line (60% down the screen). */
  readonly progress = signal(1);
  /** How many roles the line has reached. */
  readonly reached = signal(this.experience.length);

  private readonly tl = viewChild.required<ElementRef<HTMLElement>>('tl');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const wrap = this.tl().nativeElement;
      let frame = 0;
      const update = () => {
        frame = 0;
        const line = innerHeight * 0.6;
        const r = wrap.getBoundingClientRect();
        this.progress.set(Math.min(Math.max((line - r.top) / r.height, 0), 1));
        const items = wrap.querySelectorAll<HTMLElement>('.tl > li');
        this.reached.set([...items].filter((li) => li.getBoundingClientRect().top + 44 < line).length);
      };
      const onScroll = () => (frame ||= requestAnimationFrame(update));
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
      update();
      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onScroll);
      });
    });
  }
}
