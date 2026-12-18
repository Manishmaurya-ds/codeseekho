// Checks every SQL block with sql.js, the same engine the browser uses.
//   node tests/check_sql.mjs            (needs `npm install sql.js@1.12.0`; set SQLJS=/path/to/node_modules/sql.js)
//   ONLY=lesson-id,lesson-id node tests/check_sql.mjs
// Examples must run (and match `rows` when given); exercise solutions must give the same result as `expect`
// (row order matters only when expect has ORDER BY); the starter must NOT already pass; quiz answers marked
// out: 'rows' / 'value' must be right.
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
import { SEED } from '../js/runners/sql-seed.js';
import { addSqlFunctions } from '../js/runners/sql-extras.js';
const require = createRequire(import.meta.url);
const initSqlJs = require(process.env.SQLJS || 'sql.js');
const S = await initSqlJs();
const only = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
const blocks = JSON.parse(execFileSync('node', ['tests/dump_courses.mjs'], { maxBuffer: 1 << 28 }))
  .filter((b) => b.lang === 'sql' && (!only || only.has(b.lesson)));
function run(sql) {
  const db = new S.Database(); addSqlFunctions(db); db.run(SEED);
  // Like db.exec, but a SELECT that returns no rows still counts as a (empty) result.
  let last = null;
  try {
    for (const st of db.iterateStatements(sql)) {
      const rows = [];
      while (st.step()) rows.push(st.get());
      if (st.getColumnNames().length) last = rows;
      st.free();
    }
    return last;
  } finally { db.close(); }
}
const key = (rows, anyOrder) => { const x = rows.map((r) => JSON.stringify(r)); if (anyOrder) x.sort(); return JSON.stringify(x); };
let fails = 0, ex = 0;
const bad = (where, msg) => { fails++; console.log(where, msg); };
for (const b of blocks) {
  const where = `${b.course}/${b.lesson}#${b.i} ${b.kind}`;
  let got;
  try { got = run(b.code); } catch (e) { bad(where, 'FAILED ' + e.message); continue; }
  if (b.kind === 'sqlquiz') {
    const ok = got && (b.mode === 'rows' ? got.length === Number(b.expect) : got.length > 0 && String(got[0][0]) === b.expect);
    if (!ok) bad(where, `QUIZ ANSWER WRONG got ${JSON.stringify(got)} want ${b.expect}`);
    continue;
  }
  if (b.kind === 'example') {
    if (!got && /\bselect\b/i.test(b.code) && !b.noresult) bad(where, 'NO RESULT');
    if (b.rows != null && (!got || got.length !== b.rows)) bad(where, `ROWS ${got ? got.length : 'none'} but text says ${b.rows}`);
    continue;
  }
  ex++;
  let want;
  try { want = run(b.expect); } catch (e) { bad(where, 'EXPECT FAILED ' + e.message); continue; }
  if (!want) { bad(where, 'EXPECT GIVES NO RESULT'); continue; }
  if (!want.length) bad(where, 'EXPECT IS EMPTY (0 rows)');
  const anyOrder = !/order\s+by/i.test(b.expect);
  if (!got || key(got, anyOrder) !== key(want, anyOrder)) bad(where, `MISMATCH got ${JSON.stringify(got)?.slice(0, 300)} want ${JSON.stringify(want).slice(0, 300)}`);
  let st = null;
  try { st = b.starter.trim() ? run(b.starter) : null; } catch { st = null; }
  if (st && key(st, anyOrder) === key(want, anyOrder)) bad(where, 'STARTER PASSES');
}
console.log(`${blocks.length} sql blocks checked (${ex} exercises), ${fails} problems`);
process.exit(fails ? 1 : 0);
