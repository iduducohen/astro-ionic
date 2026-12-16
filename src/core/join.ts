import type { Lang } from './astro';

/** "א וב" בעברית (עם מקף לפני מילה שאינה עברית), "A & B" באנגלית */
export function joinAnd(x: string, y: string, lang: Lang): string {
  if (lang === 'en') return `${x} & ${y}`;
  return /^[\u05D0-\u05EA]/.test(y) ? `${x} ו${y}` : `${x} ו־${y}`;
}
