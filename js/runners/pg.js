// Page side of PostgreSQL: one shared worker, started again when a query is stopped.
import { CONFIG } from '../config.js';

let worker = null;
let seq = 0;
let ready = false;
const jobs = new Map();

function boot() {
  worker = new Worker(new URL('./pg-worker.js', import.meta.url), { type: 'module' });
  worker.addEventListener('message', (e) => {
    const m = e.data;
    if (m.type === 'ready') { ready = true; return; }
    const job = jobs.get(m.id);
    jobs.delete(m.id);
    if (m.type === 'done') job?.resolve(m.out);
    else job?.reject(new Error(m.text));
  });
  worker.addEventListener('error', () => { stopPg(new Error('PostgreSQL could not start in this browser.')); });
}

export const pgReady = () => ready;

/** Returns { results: [{ columns, values }], tags, notices, error, testOk, note }. */
export function runPg(sql, { db = 'practice', expect = null, probe = null } = {}) {
  if (!worker) boot();
  seq += 1;
  const id = seq;
  return new Promise((resolve, reject) => {
    jobs.set(id, { resolve, reject });
    worker.postMessage({ id, sql, db, expect, probe, base: CONFIG.pgliteBase });
  });
}

export function stopPg(err = new Error('Stopped.')) {
  worker?.terminate();
  worker = null;
  ready = false;
  for (const [, job] of jobs) job.reject(err);
  jobs.clear();
}
