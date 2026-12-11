// SQL runs in the browser with sql.js (SQLite). Every run starts from a fresh copy of the practice database.
import { CONFIG } from '../config.js';
import { loadScript } from '../ui.js';
import { SEED } from './sql-seed.js';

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

function freshDb(S) {
  const db = new S.Database();
  db.run(SEED);
  return db;
}

/** Returns { results: [{columns, values}], changed, error }. */
export async function runSql(code, { expect = null } = {}) {
  const S = await engine();
  const db = freshDb(S);
  const out = { results: [], changed: 0, error: null, testOk: undefined };
  try {
    out.results = db.exec(code);
    out.changed = db.getRowsModified();
  } catch (e) {
    out.error = String(e.message || e);
  }
  if (expect && !out.error) {
    const ref = freshDb(S);
    try {
      const want = ref.exec(expect);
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
