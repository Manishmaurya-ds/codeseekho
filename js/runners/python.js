// Main-thread side of the Python runner: one shared worker, restarted when the learner presses Stop.
import { CONFIG } from '../config.js';

let worker = null;
let readyPromise = null;
let seq = 0;
let rejectBoot = null;
const pending = new Map();

function boot() {
  worker = new Worker(new URL('./py-worker.js', import.meta.url));
  readyPromise = new Promise((resolve, reject) => {
    rejectBoot = reject;
    const onMsg = (e) => {
      if (e.data.type === 'ready') { worker.removeEventListener('message', onMsg); resolve(); }
      if (e.data.type === 'fatal') { worker.removeEventListener('message', onMsg); readyPromise = null; reject(new Error(e.data.text)); }
    };
    worker.addEventListener('message', onMsg);
  });
  worker.addEventListener('message', (e) => {
    const m = e.data;
    const job = pending.get(m.id);
    if (!job) return;
    if (m.type === 'out') job.out.write(m.text);
    else if (m.type === 'err') job.out.write(m.text, 'err');
    else if (m.type === 'status') job.out.status(m.text);
    else if (m.type === 'done') {
      pending.delete(m.id);
      if (m.result.crashed) { worker?.terminate(); worker = null; readyPromise = null; } // the next run gets a fresh Python
      job.resolve(m.result);
    }
  });
  worker.postMessage({ type: 'init', indexURL: CONFIG.pyodideBase });
}

export const isReady = () => !!worker && !!readyPromise;

/** Run Python. `out` receives write(text, cls) and status(text). Resolves with the runtime result. */
export async function runPython(code, { stdin = '', test = null } = {}, out) {
  if (!worker) boot();
  try {
    await readyPromise;
  } catch (err) {
    worker?.terminate();
    worker = null;
    throw err;
  }
  const id = ++seq;
  return new Promise((resolve) => {
    pending.set(id, { out, resolve });
    worker.postMessage({ type: 'run', id, code, stdin, test });
  });
}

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
