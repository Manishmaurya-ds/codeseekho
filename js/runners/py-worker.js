// Runs Python in a Web Worker (a module worker), so a long or endless loop never freezes the page.
import { createPython, sink } from './py-core.js';
import { DBS } from './dbs.js';

const ROOT = new URL('../../', import.meta.url).href;
const get = async (file) => { const r = await fetch(ROOT + file); if (!r.ok) throw new Error(`${file}: ${r.status}`); return r; };
let python = null;
let ready = null;

async function init(m) {
  const env = {
    async loadPyodide() {
      let first;
      for (const base of [m.indexURL, m.oldURL].filter(Boolean)) { // an old browser gets the older version
        try {
          const { loadPyodide } = await import(`${base}pyodide.mjs`);
          return await loadPyodide({ indexURL: base });
        } catch (err) { first ||= err; }
      }
      throw first;
    },
    text: (file) => get(file).then((r) => r.text()),
    bytes: (file) => get(file).then((r) => r.arrayBuffer()),
    pg: () => import('./pg-core.js'),
    pgBase: m.pgBase,
    dbs: DBS,
  };
  python = await createPython(env);
}

self.onmessage = async (e) => {
  const m = e.data;
  if (m.type === 'init') {
    ready = ready || init(m);
    try {
      await ready;
      self.postMessage({ type: 'ready' });
    } catch (err) {
      ready = null;
      self.postMessage({ type: 'fatal', text: String(err && err.message ? err.message : err) });
    }
    return;
  }
  const post = (type, extra) => self.postMessage({ id: m.id, type, ...extra });
  try {
    await ready;
    python.py.setStdout(sink(post, 'out'));
    python.py.setStderr(sink(post, 'err'));
    const result = m.type === 'call' ? python.call(m.module, m.name, m.args) : await python.run(m, post);
    post('done', { result });
  } catch (err) {
    // Python itself broke down (for example: calls nested deeper than the browser's memory for calls).
    // This worker can't go on, so python.js starts a new one for the next run.
    const say = String(err && err.message ? err.message : err);
    post('done', { result: { ok: false, crashed: true, tooDeep: /call stack|recursion/i.test(say), error: say, images: [] } });
  }
};
