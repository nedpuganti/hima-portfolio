import { formatFigure, parseFigure } from './figure';

describe('parseFigure', () => {
  it.each([
    ['+296%', { prefix: '+', value: 296, decimals: 0, suffix: '%' }],
    ['+86.6%', { prefix: '+', value: 86.6, decimals: 1, suffix: '%' }],
    ['18.3K', { prefix: '', value: 18.3, decimals: 1, suffix: 'K' }],
    ['30', { prefix: '', value: 30, decimals: 0, suffix: '' }]
  ])('splits %s', (text, expected) => {
    expect(parseFigure(text)).toEqual(expected);
  });

  it('returns null for words, so they are shown as they are', () => {
    expect(parseFigure('Nominee')).toBeNull();
    expect(parseFigure('ATL')).toBeNull();
  });
});

describe('formatFigure', () => {
  it('keeps prefix, suffix and decimals while counting', () => {
    const f = parseFigure('+86.6%')!;
    expect(formatFigure(f, 0)).toBe('+0.0%');
    expect(formatFigure(f, 40.04)).toBe('+40.0%');
    expect(formatFigure(f, f.value)).toBe('+86.6%');
  });

  it('round-trips every figure used on the site', () => {
    for (const text of ['+296%', '+86.6%', '18.3K', '30', '4']) {
      const f = parseFigure(text)!;
      expect(formatFigure(f, f.value)).toBe(text);
    }
  });
});
