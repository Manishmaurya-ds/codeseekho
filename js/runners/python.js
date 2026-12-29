// Main-thread side of the Python runner: one shared worker, restarted when the learner presses Stop.
import { CONFIG } from '../config.js';
import { getLang } from '../i18n.js';

let worker = null;
let readyPromise = null;
let seq = 0;
let rejectBoot = null;
let runs = 0; // counts started programs, so that the window of an older program knows it is out of date
const pending = new Map();

function boot() {
  worker = new Worker(new URL('./py-worker.js', import.meta.url), { type: 'module' });
  readyPromise = new Promise((resolve, reject) => {
    rejectBoot = reject;
    const onMsg = (e) => {
      if (e.data.type === 'ready') { worker.removeEventListener('message', onMsg); resolve(); }
      if (e.data.type === 'fatal') { worker.removeEventListener('message', onMsg); readyPromise = null; reject(new Error(e.data.text)); }
    };
    worker.addEventListener('message', onMsg);
    worker.addEventListener('error', () => { readyPromise = null; reject(new Error('Python could not start in this browser. Please update the browser.')); });
  });
  worker.addEventListener('message', (e) => {
    const m = e.data;
    const job = pending.get(m.id);
    if (!job) return;
    if (m.type === 'out') job.out.write(m.text);
    else if (m.type === 'err') job.out.write(m.text, 'err');
    else if (m.type === 'rich') job.out.rich?.(m);
    else if (m.type === 'status') job.out.status(m.text);
    else if (m.type === 'done') {
      pending.delete(m.id);
      if (m.result.crashed) { worker?.terminate(); worker = null; readyPromise = null; } // the next run gets a fresh Python
      job.resolve(m.result);
    }
  });
  worker.postMessage({ type: 'init', indexURL: CONFIG.pyodideBase, oldURL: CONFIG.pyodideOld, pgBase: CONFIG.pgliteBase });
}

export const isReady = () => !!worker && !!readyPromise;

async function send(message, out) {
  if (!worker) boot();
  try {
    await readyPromise;
  } catch (err) {
    worker?.terminate();
    worker = null;
    throw err;
  }
  seq += 1;
  const id = seq;
  return new Promise((resolve) => {
    pending.set(id, { out, resolve });
    worker.postMessage({ ...message, id });
  });
}

/**
 * Run Python. `out` receives write(text, cls), rich({html}) and status(text). Resolves with the runtime result.
 * more: { stdin, test, sol: the model answer for checks, files: {name: text}, argv: [...], db, keep }
 */
export async function runPython(code, { stdin = '', test = null, sol = null, files = null, argv = null, db = null, keep = false } = {}, out) {
  runs += 1;
  return send({ type: 'run', code, stdin, test, sol, files, argv, db, keep, lang: getLang() }, out);
}
export const currentRun = () => runs;

/** Ask the program that ran last: a request to its web app, a click in its window. args and the answer are plain data. */
export const callPython = (module, name, args, out) => send({ type: 'call', module, name, args }, out);

/** Stop a running program by restarting the worker (Python reloads from the browser cache). */
export function stopPython() {
  if (!worker) return;
  worker.terminate();
  worker = null;
  rejectBoot?.(new Error('Stopped.'));
  readyPromise = null;
  for (const [, job] of pending) job.resolve({ ok: false, error: 'Stopped.', stopped: true, images: [] });
  pending.clear();
}
