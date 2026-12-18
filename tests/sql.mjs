// Quick look: node tests/sql.mjs "SELECT ..."   prints the result of the last statement.
import { createRequire } from 'module';
import { SEED } from '../js/runners/sql-seed.js';
import { addSqlFunctions } from '../js/runners/sql-extras.js';
const initSqlJs = createRequire(import.meta.url)(process.env.SQLJS || 'sql.js');
const S = await initSqlJs();
for (const q of process.argv.slice(2)) {
  const db = new S.Database(); addSqlFunctions(db); db.run(SEED);
  try { const r = db.exec(q).at(-1); console.log('>', q.replace(/\s+/g, ' ').slice(0, 120)); if (!r) { console.log('(no rows)'); continue; }
    console.log(r.columns.join(' | ')); for (const v of r.values) console.log(v.map((x) => x === null ? 'NULL' : x).join(' | ')); console.log(`(${r.values.length} rows)`);
  } catch (e) { console.log('ERROR', e.message); }
}
