// Checks every SQL block with the engines and the comparison of the site: sql.js (SQLite) and PGlite (PostgreSQL).
//   npm install sql.js@1.12.0 @electric-sql/pglite@0.5.17
//   node tests/check_sql.mjs [lesson | les* ...]
// Examples must run (and match `rows` when given), an answer must be accepted, the text in the editor at the beginning must not,
// quiz answers marked out: 'rows' / 'value' must be right.
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
// What the SQL runner expects from a browser.
const init = createRequire(import.meta.url)(process.env.SQLJS || 'sql.js');
globalThis.window = { initSqlJs: () => init() };
globalThis.document = { createElement: () => ({}), head: { append: (s) => setTimeout(() => s.onload(), 0) }, documentElement: {} };
globalThis.localStorage = { getItem: () => null, setItem: () => {} };
const { runSql } = await import('../js/runners/sql.js');
await runSql('SELECT 1'); // sql.js is loaded now; PGlite would take a page without an address for a browser
delete globalThis.window;
const { startPg } = await import('../js/runners/pg-core.js');
const { pgWork } = await import('../js/runners/pg-worker.js');
const pgBase = process.env.PGLITE ? pathToFileURL(path.join(process.env.PGLITE, '/')).href : new URL('.', import.meta.resolve('@electric-sql/pglite')).href;

const wish = process.argv.slice(2);
const hit = (b) => !wish.length || wish.some((w) => (w.endsWith('*') ? b.lesson.startsWith(w.slice(0, -1)) : b.lesson === w));
const blocks = JSON.parse(execFileSync('node', [path.join(root, 'tests/dump_courses.mjs')], { cwd: root, maxBuffer: 1 << 30 })).filter((b) => b.lang === 'sql' && hit(b));
async function run(b, sql, check) {
  const m = { db: b.db || 'practice', expect: check ? b.expect : null, probe: check ? b.probe || null : null };
  if (!b.pg) return runSql(sql, m);
  await startPg(pgBase, `${sql}\n${b.expect || ''}\n${(b.probe || []).join('\n')}`);
  return pgWork({ sql, ...m });
}
let fails = 0;
const bad = (b, ...text) => { fails += 1; console.log(`${b.course}/${b.lesson}#${b.i}`, ...text); };
for (const b of blocks) {
  const r = await run(b, b.code, b.kind === 'exercise');
  const rows = r.results?.at(-1)?.values;
  if (b.kind === 'sqlquiz') {
    if (r.error || !rows || (b.mode === 'rows' ? rows.length !== Number(b.expect) : String(rows[0]?.[0]) !== b.expect)) bad(b, 'QUIZ ANSWER', r.error || JSON.stringify(rows), 'should be', b.expect);
  } else if (b.kind === 'example') {
    if (r.error && !b.error && !/gives an error/.test(b.code)) bad(b, 'EXAMPLE', r.error);
    else if (b.rows != null && rows?.length !== b.rows) bad(b, `EXAMPLE has ${rows?.length} rows, the text says ${b.rows}`);
  } else {
    if (r.error || !r.testOk) bad(b, 'ANSWER', r.error || r.note?.en);
    if ((b.starter || '').trim()) { const s = await run(b, b.starter, true); if (!s.error && s.testOk) bad(b, 'STARTER PASSES'); }
  }
}
console.log(`${blocks.length} SQL blocks, ${fails} problems`);
process.exit(fails ? 1 : 0);
