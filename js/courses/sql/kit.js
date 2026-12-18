// Small helpers for writing SQL lessons. Every string has English (en) and Hinglish (hi).
// ex() is a solved example: the checker runs it, and `rows` (when given) must equal the number of rows it returns.
// task() is a practice query: the learner's result must equal the solution's result.
export const c = String.raw;
const two = (en, hi) => ({ en, hi });
const opt = (o) => (Array.isArray(o) ? two(o[0], o[1]) : o);

export const p = (en, hi) => ({ en, hi });
export const h = (en, hi) => ({ h: two(en, hi) });
export const tip = (en, hi) => ({ tip: two(en, hi) });
export const warn = (en, hi) => ({ warn: two(en, hi) });

/** Solved example: a titled query, then a line-by-line explanation. */
export const ex = (titleEn, titleHi, code, rows, howEn, howHi) => [
  { title: two(titleEn, titleHi), code, ...(rows != null ? { rows } : {}) },
  ...(howEn ? [{ how: two(howEn, howHi) }] : []),
];
/** Code for another database (MySQL, PostgreSQL…) that can't run here. */
export const other = (titleEn, titleHi, code, howEn, howHi) => [
  { title: two(titleEn, titleHi), code, run: false },
  ...(howEn ? [{ how: two(howEn, howHi) }] : []),
];

export const quiz = (...qs) => ({ quiz: qs });
/** Multiple choice. options: strings, or [en, hi] pairs. answer: index (or array of indexes). */
export const mcq = (qEn, qHi, options, answer, whyEn, whyHi, code) => ({ q: two(qEn, qHi), ...(code ? { code } : {}), options: options.map(opt), answer, why: two(whyEn, whyHi) });
/** "How many rows does this return?" — checked by running the query. */
export const rowsq = (qEn, qHi, code, n, whyEn, whyHi) => ({ q: two(qEn, qHi), code, answer: String(n), out: 'rows', why: two(whyEn, whyHi) });
/** "What value does this return?" (first column of the first row) — checked by running the query. */
export const valq = (qEn, qHi, code, v, whyEn, whyHi) => ({ q: two(qEn, qHi), code, answer: String(v), out: 'value', why: two(whyEn, whyHi) });

/** Practice query. hint: [en, hi]. */
export const task = (en, hi, solution, starter = '', hint) => ({
  exercise: { task: two(en, hi), starter, expect: solution, solution, ...(hint ? { hint: two(hint[0], hint[1]) } : {}) },
});

export const lesson = (id, titleEn, titleHi, ...parts) => ({ id, title: two(titleEn, titleHi), blocks: parts.flat() });
