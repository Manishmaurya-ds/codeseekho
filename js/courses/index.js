// The list of courses. Lesson texts are big, so only titles are loaded here (outline.js);
// loadLesson() fetches the text of one lesson when it is opened.
import OUTLINE from './outline.js';
import { lessonsIn } from './find.js';

export const COURSES = OUTLINE;

for (const c of COURSES) {
  let n = 0;
  c.lessons = [];
  for (const s of c.sections) {
    for (const l of s.lessons) {
      l.course = c;
      l.section = s;
      l.index = n;
      l.key = `${c.id}/${l.id}`;
      n += 1;
      c.lessons.push(l);
    }
  }
}

export const getCourse = (id) => COURSES.find((c) => c.id === id);
export const findLesson = (cid, lid) => getCourse(cid)?.lessons.find((l) => l.id === lid);

/** Fills lesson.blocks. The file with the lesson may hold more lessons of the same course: keep them all. */
export async function loadLesson(l) {
  if (l.blocks) return l;
  const found = lessonsIn(await import(l.src || l.course.src));
  for (const x of found) {
    const mine = l.course.lessons.find((y) => y.id === x.id);
    if (mine && !mine.blocks && (mine.src || mine.course.src) === (l.src || l.course.src)) mine.blocks = x.blocks;
  }
  if (!l.blocks) throw new Error(`${l.key} not found`);
  return l;
}
