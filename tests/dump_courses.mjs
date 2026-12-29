// Writes every runnable block and exercise of every course to JSON, for the language-specific checkers.
import { COURSES } from '../js/courses/full.js';
const out = [];
for (const c of COURSES) for (const l of c.lessons) l.blocks.forEach((b, i) => {
  if (b.code !== undefined && b.run !== false) out.push({ course: c.id, lesson: l.id, i, kind: 'example', lang: b.lang || c.runner, code: b.code, stdin: b.stdin || '', html: b.html || '', rows: b.rows ?? null, noresult: !!b.noresult, error: !!b.error, files: b.files, argv: b.argv, db: b.db, pg: b.pg });
  if (b.exercise) {
    const x = b.exercise;
    out.push({ course: c.id, lesson: l.id, i, kind: 'exercise', lang: x.lang || c.runner, code: x.solution, starter: x.starter || '', stdin: x.stdin || '', expect: x.expect ?? ((x.lang || c.runner) === 'sql' ? x.solution : null), test: x.test ?? null, types: x.types, html: x.html || '', files: x.files, argv: x.argv, db: x.db, pg: x.pg, probe: x.probe });
  }
  for (const k of ['en', 'hi']) if (typeof b === 'object' && b[k] && typeof b[k] !== 'string') throw new Error(`${l.key} block ${i}: ${k} not a string`);
  const both = (v, what) => { if (v !== undefined && (typeof v?.en !== 'string' || typeof v?.hi !== 'string')) throw new Error(`${l.key} block ${i}: ${what} needs en and hi`); };
  both(b.h, 'h'); both(b.how, 'how'); both(b.title, 'title');
  if (b.exercise) both(b.exercise.task, 'task');
  if (b.quiz) b.quiz.forEach((q, j) => {
    both(q.q, `quiz ${j} q`); both(q.why, `quiz ${j} why`);
    if (q.options) {
      const ans = Array.isArray(q.answer) ? q.answer : [q.answer];
      if (!ans.every((a) => Number.isInteger(a) && a >= 0 && a < q.options.length)) throw new Error(`${l.key} quiz ${j}: bad answer index`);
      q.options.forEach((o) => { if (typeof o !== 'string') both(o, `quiz ${j} option`); });
    } else if (q.answer === undefined) throw new Error(`${l.key} quiz ${j}: no answer`);
    // "What does this print?" questions are run, so their answers are always right.
    if (q.out) {
      const want = q.options ? q.options[q.answer] : (Array.isArray(q.answer) ? q.answer[0] : q.answer);
      const lang = q.lang || c.runner;
      // SQL: out: 'rows' means the answer is the number of rows; out: 'value' means it is the single value returned.
      if (lang === 'sql') out.push({ course: c.id, lesson: l.id, i, kind: 'sqlquiz', lang, mode: q.out, code: q.code, expect: String(want), db: q.db, pg: q.pg });
      else out.push({ course: c.id, lesson: l.id, i, kind: 'exercise', lang, code: q.code, starter: '', stdin: '', expect: String(want), test: null, html: '', quiz: true });
    }
  });
});
process.stdout.write(JSON.stringify(out));
