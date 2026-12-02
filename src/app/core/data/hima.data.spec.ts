import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { parseFigure } from '../utils/figure';
import { EDUCATION, EXPERIENCE, INSTAGRAM_TILES, LINKS, SERVICES, STATS, VIDEOS, WORK } from './hima.data';

const root = join(__dirname, '../../../..');

/** Every text file the site ships or renders from. */
function siteFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) siteFiles(path, out);
    else if (/\.(ts|html|scss|json|webmanifest|txt)$/.test(name) && !name.endsWith('.spec.ts')) out.push(path);
  }
  return out;
}

describe('privacy', () => {
  it('never publishes a phone number anywhere in the site', () => {
    const phone = /\(?\b\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/;
    const offenders = [...siteFiles(join(root, 'src')), ...siteFiles(join(root, 'public'))].filter((f) =>
      phone.test(readFileSync(f, 'utf8'))
    );
    expect(offenders).toEqual([]);
  });
});

describe('links', () => {
  it('uses https for every profile link and a valid email', () => {
    expect(LINKS.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i);
    for (const url of [LINKS.youtube, LINKS.instagram, LINKS.linkedin]) {
      expect(url).toMatch(/^https:\/\/(www\.)?(youtube|instagram|linkedin)\.com\//);
    }
  });

  it('only embeds well-formed YouTube video ids', () => {
    for (const v of VIDEOS) expect(v.id).toMatch(/^[\w-]{11}$/);
  });
});

describe('content', () => {
  it('gives every Selected Work card a story for its case-study panel', () => {
    for (const w of WORK) {
      const story = w.story ?? EXPERIENCE.find((r) => r.company === w.house);
      expect({ card: w.house, hasStory: !!story && story.points.length > 0 }).toEqual({ card: w.house, hasStory: true });
    }
  });

  it('only uses images that exist in public/', () => {
    const images = [...WORK.map((w) => w.image), ...SERVICES.map((s) => s.image), ...INSTAGRAM_TILES.map((t) => t.src)];
    const missing = images.filter((src) => !existsSync(join(root, 'public', src)));
    expect(missing).toEqual([]);
  });

  it('formats every headline figure so the counters can animate it (or shows words as-is)', () => {
    const figures = [...STATS, ...WORK.flatMap((w) => w.metrics)].map((m) => m.value);
    for (const text of figures) {
      const f = parseFigure(text);
      if (f) expect(Number.isFinite(f.value)).toBe(true);
      else expect(text).toMatch(/^[A-Za-z ]+$/);
    }
  });

  it('lists roles newest first and has both degrees', () => {
    const startYears = EXPERIENCE.map((r) => parseInt(r.years, 10));
    expect([...startYears].sort((a, b) => b - a)).toEqual(startYears);
    expect(EDUCATION.map((d) => d.school)).toEqual(['Savannah College of Art and Design', 'CSIIT']);
  });
});
