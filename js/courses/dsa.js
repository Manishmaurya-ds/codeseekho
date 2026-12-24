// DSA in Python. All explanations, code and problems are written for CodeSeekho.
// Every example runs and every problem is checked by tests/check_python.py (check_fn / check_cls / check_io).
import { oldDsa } from './dsa-old.js';
import { dsaSections } from './dsa/index.js';

const course = {
  ...oldDsa,
  blurb: { en: 'Data structures and algorithms from zero to interview level, with thousands of problems that check themselves.', hi: 'Zero se interview level tak data structures aur algorithms, hazaaron khud check hone wale problems ke saath.' },
};
// New detailed sections first; an old short lesson stays only until a detailed lesson with the same id replaces it.
const taken = new Set(dsaSections.flatMap((s) => s.lessons.map((l) => l.id)));
const rest = oldDsa.sections
  .map((s) => ({ ...s, lessons: s.lessons.filter((l) => !taken.has(l.id)) }))
  .filter((s) => s.lessons.length);
course.sections = [...dsaSections, ...rest];
export default course;
