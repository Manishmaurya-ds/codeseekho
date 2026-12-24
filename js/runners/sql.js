// SQL runs in the browser with sql.js (SQLite). Every run starts from a fresh copy of the practice database.
import { CONFIG } from '../config.js';
import { loadScript } from '../ui.js';
import { SEED } from './sql-seed.js';
import { addSqlFunctions } from './sql-extras.js';
import { t } from '../i18n.js';

const MAX_ROWS = 20000; // a recursive query without an end would fill the memory and freeze the page

let SQL = null;
let loading = null;

async function engine() {
  if (SQL) return SQL;
  loading ||= (async () => {
    await loadScript(`${CONFIG.sqljsBase}sql-wasm.js`);
    SQL = await window.initSqlJs({ locateFile: (f) => `${CONFIG.sqljsBase}${f}` });
    return SQL;
  })().catch((e) => { loading = null; throw e; });
  return loading;
}

export const sqlReady = () => !!SQL;

/** Like db.exec, but a SELECT that returns no rows still gives a (0-row) result with its column names. */
function execAll(db, code) {
  const out = [];
  for (const st of db.iterateStatements(code)) {
    try {
      const columns = st.getColumnNames();
      const values = [];
      while (st.step()) {
        values.push(st.get());
        if (values.length > MAX_ROWS) throw new Error(t('tooManyRows'));
      }
      if (columns.length) out.push({ columns, values });
    } finally { st.free(); }
  }
  return out;
}

function freshDb(S) {
  const db = new S.Database();
  addSqlFunctions(db);
  db.run(SEED);
  return db;
}

/** Returns { results: [{columns, values}], changed, error }. */
export async function runSql(code, { expect = null } = {}) {
  const S = await engine();
  const db = freshDb(S);
  const out = { results: [], changed: 0, error: null, testOk: undefined };
  const changes = () => db.exec('SELECT total_changes()')[0].values[0][0];
  const before = changes(); // the practice data itself was inserted too
  try {
    out.results = execAll(db, code);
    out.changed = changes() - before;
  } catch (e) {
    out.error = String(e.message || e);
  }
  if (expect && !out.error) {
    const ref = freshDb(S);
    try {
      const want = execAll(ref, expect);
      out.testOk = sameResult(out.results.at(-1), want.at(-1), !/order\s+by/i.test(expect));
    } catch {
      out.testOk = false;
    }
    ref.close();
  } else if (expect) {
    out.testOk = false;
  }
  db.close();
  return out;
}

/** Same rows and values. When the reference query has no ORDER BY, row order doesn't matter. */
function sameResult(a, b, anyOrder) {
  if (!a && !b) return true;
  if (!a || !b) return false;
  const rows = (r) => r.values.map((v) => JSON.stringify(v));
  const x = rows(a);
  const y = rows(b);
  if (anyOrder) { x.sort(); y.sort(); }
  return JSON.stringify(x) === JSON.stringify(y);
}
