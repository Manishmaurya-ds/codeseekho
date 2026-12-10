import python from './python.js';
import dsa from './dsa.js';
import html from './html.js';
import css from './css.js';
import js from './js.js';
import sql from './sql.js';

export const COURSES = [python, dsa, sql, html, css, js];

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
