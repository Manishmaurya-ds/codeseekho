// SQL runs in the browser with sql.js (SQLite). Every run starts from a fresh copy of the practice database.
import { CONFIG } from '../config.js';
import { loadScript } from '../ui.js';
import { SEED } from './sql-seed.js';
import { DBS } from './dbs.js';
import { addSqlFunctions } from './sql-extras.js';
import { ordered, resultDiff, stateDiff, probeDiff } from './sql-compare.js';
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

function freshDb(S, seed) {
  const db = new S.Database();
  addSqlFunctions(db);
  db.run(seed);
  return db;
}

/** All tables and views with their rows, and the names of the indexes: for commands that give no table. */
function stateOf(db) {
  const out = {};
  const names = db.exec("SELECT name FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' ORDER BY name")[0]?.values || [];
  for (const [n] of names) {
    const q = `"${n.replace(/"/g, '""')}"`;
    out[n] = { columns: db.exec(`SELECT name FROM pragma_table_info('${n.replace(/'/g, "''")}')`)[0]?.values.map((r) => r[0]) || [], values: db.exec(`SELECT * FROM ${q}`)[0]?.values || [] };
  }
  const idx = db.exec("SELECT name || ' on ' || tbl_name FROM sqlite_master WHERE type = 'index' AND name NOT LIKE 'sqlite_%' ORDER BY 1")[0]?.values || [];
  if (idx.length) out.index = { columns: ['name'], values: idx };
  return out;
}
const tries = (db, probes) => probes.map((q) => { try { return { result: execAll(db, q).at(-1) }; } catch (e) { return { error: String(e.message || e) }; } });

/**
 * db: name of the practice database. expect: the solution. probe: commands that try what the learner made.
 * Returns { results: [{columns, values}], changed, error, testOk, note }.
 */
export async function runSql(code, { expect = null, probe = null, db: name = 'practice' } = {}) {
  const S = await engine();
  const seed = name === 'practice' ? SEED : (await DBS[name]()).default.seed;
  const db = freshDb(S, seed);
  const out = { results: [], changed: 0, error: null, testOk: undefined, note: null };
  const changes = () => db.exec('SELECT total_changes()')[0].values[0][0];
  const before = changes(); // the practice data itself was inserted too
  try {
    out.results = execAll(db, code);
    out.changed = changes() - before;
  } catch (e) {
    out.error = String(e.message || e);
  }
  if (expect) {
    out.testOk = false;
    if (!out.error) {
      const ref = freshDb(S, seed);
      try {
        const want = execAll(ref, expect);
        if (want.length) out.note = resultDiff(out.results.at(-1), want.at(-1), ordered(expect));
        else if (!probe) out.note = stateDiff(stateOf(db), stateOf(ref));
        if (!out.note && probe) out.note = probeDiff(tries(db, probe), tries(ref, probe), probe);
        out.testOk = !out.note;
      } catch (e) {
        out.note = { en: String(e.message || e), hi: String(e.message || e) };
      }
      ref.close();
    }
  }
  db.close();
  return out;
}
