// PostgreSQL for the SQL lessons, in a worker of its own so that a slow query never freezes the page.
import { startPg, pgFresh, pgExec } from './pg-core.js';
import { pgAnswer } from './pg-show.js';
import { ordered, resultDiff, stateDiff, probeDiff } from './sql-compare.js';

/** All tables and views with their rows, and the names of the indexes: for commands that give no table. */
function stateOf() {
  const ask = (q) => pgAnswer(pgExec(q), q).results.at(-1);
  const out = {};
  for (const [n] of ask("SELECT relname::text FROM pg_class WHERE relnamespace = 'public'::regnamespace AND relkind IN ('r', 'v', 'm', 'p') AND NOT relispartition ORDER BY 1").values) {
    const r = ask(`SELECT * FROM public."${n.replace(/"/g, '""')}"`);
    out[n] = r || { columns: [], values: [] };
  }
  const idx = ask("SELECT indexname || ' on ' || tablename FROM pg_indexes WHERE schemaname = 'public' ORDER BY 1");
  if (idx?.values.length) out.index = idx;
  return out;
}
const tries = (probes) => probes.map((q) => { const r = pgAnswer(pgExec(q), q); return r.error ? { error: r.error } : { result: r.results.at(-1) }; });

/** Runs the learner's commands; with `expect` (the solution) it also says whether the answer is right, and if not, why. */
export async function pgWork(m) {
  await pgFresh(m.db);
  const out = pgAnswer(pgExec(m.sql), m.sql);
  if (!m.expect) return out;
  out.testOk = false;
  if (out.error) return out;
  const open = pgExec('SELECT 1').status !== 'I';
  if (open) pgExec('COMMIT');
  const has = out.results.length;
  const mine = { state: null, tries: null };
  if (m.probe) mine.tries = tries(m.probe); else if (!has || !/^\s*(select|with|values|table|explain)\b/i.test(m.expect)) mine.state = stateOf();
  await pgFresh(m.db);
  const want = pgAnswer(pgExec(m.expect), m.expect);
  if (want.error) { out.note = { en: want.error, hi: want.error }; return out; }
  if (pgExec('SELECT 1').status !== 'I') pgExec('COMMIT');
  if (want.results.length) out.note = resultDiff(out.results.at(-1), want.results.at(-1), ordered(m.expect));
  else if (!m.probe) out.note = stateDiff(mine.state || {}, stateOf());
  if (!out.note && m.probe) out.note = probeDiff(mine.tries, tries(m.probe), m.probe);
  out.testOk = !out.note;
  return out;
}

if (typeof self !== 'undefined' && typeof window === 'undefined' && self.postMessage) {
  let queue = Promise.resolve();
  const work = async (m) => {
    try {
      await startPg(m.base, `${m.sql}\n${m.expect || ''}\n${(m.probe || []).join('\n')}`);
      self.postMessage({ id: m.id, type: 'ready' });
      self.postMessage({ id: m.id, type: 'done', out: await pgWork(m) });
    } catch (err) {
      self.postMessage({ id: m.id, type: 'fail', text: String(err?.message || err) });
    }
  };
  self.onmessage = (ev) => { queue = queue.then(() => work(ev.data)); };
}
