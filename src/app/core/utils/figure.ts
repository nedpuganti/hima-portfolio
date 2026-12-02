export interface Figure {
  prefix: string;
  value: number;
  decimals: number;
  suffix: string;
}

/**
 * Splits a display figure like "+86.6%", "18.3K" or "30" into its parts, so it can be
 * counted up and re-formatted identically. Returns null for text without a number ("Nominee").
 */
export function parseFigure(text: string): Figure | null {
  const match = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(text);
  if (!match) return null;
  const [, prefix, num, suffix] = match;
  return { prefix, value: parseFloat(num), decimals: num.includes('.') ? num.split('.')[1].length : 0, suffix };
}

/** Formats a value back into the figure's shape: formatFigure(parseFigure('+86.6%'), 40) → "+40.0%". */
export function formatFigure(f: Figure, value: number): string {
  return `${f.prefix}${value.toFixed(f.decimals)}${f.suffix}`;
}
