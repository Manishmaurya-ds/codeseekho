// Progress, XP, streaks and badges, kept in this browser (localStorage). No account needed.
const KEY = 'codeseekho:progress:v1';
const XP_LESSON = 10;
const XP_EXERCISE = 20;
const XP_QUIZ = 5;

const blank = () => ({ xp: 0, done: {}, ex: {}, quiz: {}, days: [], badges: {}, runs: 0, name: '', last: null });
let state = blank();
try { state = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* ignore */ }

/** Three SQL lessons got new addresses: this gives the new one, so old progress and old links keep working. */
export const newKey = (k) => String(k).replace(/^sql\/(?!interview-)\w+-sql-(\d)/, 'sql/interview-sql-$1');
for (const part of ['done', 'ex', 'quiz']) {
  state[part] = Object.fromEntries(Object.entries(state[part] || {}).map(([k, v]) => [newKey(k), v]));
}
if (state.last) state.last = newKey(state.last);
const listeners = new Set();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
  listeners.forEach((f) => f(state));
}
export const onChange = (f) => listeners.add(f);
export const get = () => state;

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function markDay() {
  const d = today();
  if (!state.days.includes(d)) state.days = [...state.days, d].slice(-400);
}

/** Days in a row (ending today or yesterday) on which something was learned. */
export function streak() {
  const set = new Set(state.days);
  const d = new Date();
  if (!set.has(today())) d.setDate(d.getDate() - 1);
  let n = 0;
  for (;;) {
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (!set.has(k)) break;
    n += 1;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export const LEVELS = [
  { at: 0, en: 'Beginner', hi: 'Shuruaati' },
  { at: 100, en: 'Explorer', hi: 'Explorer' },
  { at: 300, en: 'Builder', hi: 'Builder' },
  { at: 700, en: 'Problem solver', hi: 'Problem solver' },
  { at: 1500, en: 'Code ninja', hi: 'Code ninja' },
  { at: 3000, en: 'Master', hi: 'Ustaad' },
];
export function level(xp = state.xp) {
  let i = 0;
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].at) i += 1;
  const cur = LEVELS[i];
  const nxt = LEVELS[i + 1];
  return { n: i + 1, ...cur, next: nxt?.at ?? null, pct: nxt ? (xp - cur.at) / (nxt.at - cur.at) : 1 };
}

export const BADGES = [
  { id: 'first-run', icon: 'player-play', en: 'First run', hi: 'Pehla run', d: { en: 'Ran your first program', hi: 'Pehla program chalaya' } },
  { id: 'first-lesson', icon: 'book-2', en: 'First lesson', hi: 'Pehla lesson', d: { en: 'Finished a lesson', hi: 'Ek lesson poora kiya' } },
  { id: 'first-ex', icon: 'target', en: 'Bullseye', hi: 'Nishana', d: { en: 'Solved your first exercise', hi: 'Pehla exercise solve kiya' } },
  { id: 'streak-3', icon: 'flame', en: 'On fire', hi: 'Aag laga di', d: { en: '3-day streak', hi: '3 din ki streak' } },
  { id: 'streak-7', icon: 'flame', en: 'Week warrior', hi: 'Hafte ka yodha', d: { en: '7-day streak', hi: '7 din ki streak' } },
  { id: 'xp-100', icon: 'bolt', en: '100 XP', hi: '100 XP', d: { en: 'Earned 100 XP', hi: '100 XP kamaye' } },
  { id: 'xp-500', icon: 'star', en: '500 XP', hi: '500 XP', d: { en: 'Earned 500 XP', hi: '500 XP kamaye' } },
  { id: 'runs-50', icon: 'terminal-2', en: 'Tinkerer', hi: 'Jugaadu', d: { en: 'Ran code 50 times', hi: '50 baar code chalaya' } },
  { id: 'turtle', icon: 'pencil', en: 'Artist', hi: 'Kalakaar', d: { en: 'Drew with Python turtle', hi: 'Turtle se drawing banayi' } },
  { id: 'track', icon: 'crown', en: 'Track complete', hi: 'Course poora', d: { en: 'Finished every lesson of a course', hi: 'Ek course ke saare lessons poore kiye' } },
];

function award(id, fresh) {
  if (state.badges[id]) return;
  state.badges[id] = Date.now();
  fresh.push(BADGES.find((b) => b.id === id));
}

function checkBadges(extra = []) {
  const fresh = [];
  if (state.runs >= 1) award('first-run', fresh);
  if (Object.keys(state.done).length >= 1) award('first-lesson', fresh);
  if (Object.keys(state.ex).length >= 1) award('first-ex', fresh);
  const s = streak();
  if (s >= 3) award('streak-3', fresh);
  if (s >= 7) award('streak-7', fresh);
  if (state.xp >= 100) award('xp-100', fresh);
  if (state.xp >= 500) award('xp-500', fresh);
  if (state.runs >= 50) award('runs-50', fresh);
  extra.forEach((id) => award(id, fresh));
  return fresh.filter(Boolean);
}

/** Returns { xp, badges } that were newly earned, so the UI can celebrate them. */
export function completeLesson(key) {
  if (state.done[key]) return { xp: 0, badges: [] };
  state.done[key] = Date.now();
  state.xp += XP_LESSON;
  state.last = key;
  markDay();
  const badges = checkBadges();
  save();
  return { xp: XP_LESSON, badges };
}

export function solveExercise(key) {
  if (state.ex[key]) return { xp: 0, badges: [] };
  state.ex[key] = Date.now();
  state.xp += XP_EXERCISE;
  markDay();
  const badges = checkBadges();
  save();
  return { xp: XP_EXERCISE, badges };
}

/** A quick-check question answered correctly for the first time. */
export function answerQuiz(key) {
  if (state.quiz[key]) return { xp: 0, badges: [] };
  state.quiz[key] = Date.now();
  state.xp += XP_QUIZ;
  markDay();
  const badges = checkBadges();
  save();
  return { xp: XP_QUIZ, badges };
}

export function countRun(kind) {
  state.runs += 1;
  markDay();
  const badges = checkBadges(kind === 'turtle' ? ['turtle'] : []);
  save();
  return badges;
}

export function trackFinished() {
  const fresh = checkBadges(['track']);
  save();
  return fresh;
}

export function visit(key) {
  state.last = key;
  save();
}

export function setName(name) {
  state.name = name.slice(0, 60);
  save();
}

export function resetAll() {
  state = blank();
  save();
}
