// Writes every runnable block and exercise of every course to JSON, for the language-specific checkers.
import { COURSES } from '../js/courses/index.js';
const out = [];
for (const c of COURSES) for (const l of c.lessons) l.blocks.forEach((b, i) => {
  if (b.code !== undefined && b.run !== false) out.push({ course: c.id, lesson: l.id, i, kind: 'example', lang: b.lang || c.runner, code: b.code, stdin: b.stdin || '', html: b.html || '' });
  if (b.exercise) {
    const x = b.exercise;
    out.push({ course: c.id, lesson: l.id, i, kind: 'exercise', lang: x.lang || c.runner, code: x.solution, starter: x.starter || '', stdin: x.stdin || '', expect: x.expect ?? null, test: x.test ?? null, html: x.html || '' });
  }
  for (const k of ['en', 'hi']) if (typeof b === 'object' && b[k] && typeof b[k] !== 'string') throw new Error(`${l.key} block ${i}: ${k} not a string`);
});
process.stdout.write(JSON.stringify(out));
