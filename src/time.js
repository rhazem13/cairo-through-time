// Slider position p (0..1) <-> year. Every chapter gets the same length of slider.
import { CHAPTERS, POPULATION } from './data/history.js';
export const N = CHAPTERS.length;
const edges = [...CHAPTERS.map(c => c.from), CHAPTERS[N - 1].to];
export const FIRST = edges[0], LAST = edges[N];

export function yearOf(p) {
  const s = Math.min(Math.max(p, 0), 1) * N, i = Math.min(Math.floor(s), N - 1);
  return edges[i] + (edges[i + 1] - edges[i]) * (s - i);
}
/** Years before the story starts map to -1 (always there), years after it to 2 (never). */
export function pOf(year) {
  if (year < FIRST) return -1;
  if (year > LAST) return 2;
  let i = 0;
  while (i < N - 1 && year >= edges[i + 1]) i++;
  return (i + (year - edges[i]) / (edges[i + 1] - edges[i])) / N;
}
export const chapterIndex = p => Math.min(N - 1, Math.max(0, Math.floor(p * N + 1e-9)));
export const restP = CHAPTERS.map(c => pOf(c.year));

/** Does this item stand in that year? `from` is the year it was finished, `to` the year it went. */
export const stands = (item, year) => item.from <= year && (item.to == null || year < item.to);

/** Population, interpolated on a log scale between the sourced points and rounded so it never looks exact. */
export function populationAt(year) {
  const P = POPULATION;
  if (year <= P[0].year) return round(P[0].value);
  for (let i = 1; i < P.length; i++) if (year <= P[i].year) {
    const t = (year - P[i - 1].year) / (P[i].year - P[i - 1].year);
    return round(Math.exp(Math.log(P[i - 1].value) * (1 - t) + Math.log(P[i].value) * t));
  }
  return round(P[P.length - 1].value);
}
const round = v => { const m = v >= 1e7 ? 5e5 : v >= 1e6 ? 1e5 : v >= 1e5 ? 1e4 : v >= 3e4 ? 5e3 : 1e3; return Math.round(v / m) * m; };
