// Runs Python with Pyodide in a Web Worker, so a long or endless loop never freezes the page.
let pyodide = null;
let ready = null;
const HERE = new URL('.', self.location.href).href;
const EXTRA_PACKAGES = [[/\bhashlib\b/, 'hashlib']];

async function init(indexURL) {
  importScripts(`${indexURL}pyodide.js`);
  pyodide = await self.loadPyodide({ indexURL });
  const [rt, tt] = await Promise.all([
    fetch(`${HERE}cs_runtime.py`).then((r) => r.text()),
    fetch(`${HERE}turtle.py`).then((r) => r.text()),
  ]);
  pyodide.FS.writeFile('/home/pyodide/cs_runtime.py', rt);
  pyodide.FS.writeFile('/home/pyodide/turtle.py', tt);
  pyodide.runPython('import sys\nsys.path.insert(0, "/home/pyodide")\nimport cs_runtime');
}

self.onmessage = async (e) => {
  const m = e.data;
  if (m.type === 'init') {
    ready = ready || init(m.indexURL);
    try {
      await ready;
      self.postMessage({ type: 'ready' });
    } catch (err) {
      ready = null;
      self.postMessage({ type: 'fatal', text: String(err && err.message ? err.message : err) });
    }
    return;
  }
  if (m.type !== 'run') return;
  const post = (type, extra) => self.postMessage({ id: m.id, type, ...extra });
  try {
    await ready;
    pyodide.setStdout({ batched: (s) => post('out', { text: `${s}\n` }) });
    pyodide.setStderr({ batched: (s) => post('err', { text: `${s}\n` }) });
    try {
      await pyodide.loadPackagesFromImports(`${m.code}\n${m.test || ''}`, {
        messageCallback: (text) => post('status', { text }),
        errorCallback: (text) => post('status', { text }),
      });
    } catch (err) {
      post('status', { text: String(err) });
    }
    // Stdlib pieces Pyodide ships separately and that import scanning can't spot (OpenSSL hashes such as pbkdf2_hmac).
    for (const [re, pkg] of EXTRA_PACKAGES) {
      if (re.test(m.code) || (m.test && re.test(m.test))) {
        try { await pyodide.loadPackage(pkg, { messageCallback: () => {}, errorCallback: () => {} }); } catch { /* optional */ }
      }
    }
    const run = pyodide.runPython('cs_runtime.run');
    const res = run(m.code, m.stdin || '', m.test || null);
    const result = res.toJs({ dict_converter: Object.fromEntries, create_pyproxies: false });
    res.destroy();
    run.destroy();
    post('done', { result });
  } catch (err) {
    post('done', { result: { ok: false, error: String(err && err.message ? err.message : err), images: [] } });
  }
};
