// Runs Python with Pyodide in a Web Worker, so a long or endless loop never freezes the page.
let pyodide = null;
let ready = null;
const HERE = new URL('.', self.location.href).href;
// Packages that import scanning can't spot: OpenSSL hashes (pbkdf2_hmac, scrypt), and SciPy behind other libraries.
const EXTRA_PACKAGES = [
  [/\b(hashlib|hmac|secrets)\b/, 'hashlib'],
  [/\b(pagerank|hits|to_scipy_sparse_array|adjacency_matrix|laplacian_matrix|spectral_layout|kamada_kawai_layout)\s*\(|kind\s*=\s*['"](kde|density)['"]|\.plot\.(kde|density)\(|\.interpolate\(\s*['"m]/, 'scipy'],
];
const loadedExtra = new Set();

// Passes output on exactly as it is printed, also text without a line break at the end: print(x, end=' ').
function sink(post, type) {
  const decoder = new TextDecoder();
  let muted = false;
  return {
    write(bytes) {
      const text = decoder.decode(bytes, { stream: true });
      if (/^(Stack \(most recent call first\)|Fatal Python error)/.test(text)) muted = true; // a crash dump helps nobody
      if (text && !muted) post(type, { text });
      return bytes.length;
    },
  };
}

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
    pyodide.setStdout(sink(post, 'out'));
    pyodide.setStderr(sink(post, 'err'));
    try {
      await pyodide.loadPackagesFromImports(`${m.code}\n${m.test || ''}`, {
        messageCallback: (text) => post('status', { text }),
        errorCallback: (text) => post('status', { text }),
      });
    } catch (err) {
      post('status', { text: String(err) });
    }
    for (const [re, pkg] of EXTRA_PACKAGES) {
      if (loadedExtra.has(pkg) || !(re.test(m.code) || (m.test && re.test(m.test)))) continue;
      try {
        await pyodide.loadPackage(pkg, { messageCallback: (text) => post('status', { text }), errorCallback: () => {} });
        loadedExtra.add(pkg);
        // An earlier program may have imported hashlib without OpenSSL: read it again, now with everything.
        if (pkg === 'hashlib') pyodide.runPython('import sys, importlib\nfor _n in ("hashlib", "hmac"):\n    if _n in sys.modules: importlib.reload(sys.modules[_n])');
      } catch { /* optional */ }
    }
    const run = pyodide.runPython('cs_runtime.run');
    const res = run(m.code, m.stdin || '', m.test || null);
    const result = res.toJs({ dict_converter: Object.fromEntries, create_pyproxies: false });
    res.destroy();
    run.destroy();
    post('done', { result });
  } catch (err) {
    // Python itself broke down (for example: calls nested deeper than the browser's memory for calls).
    // This worker can't go on, so python.js starts a new one for the next run.
    const text = String(err && err.message ? err.message : err);
    post('done', { result: { ok: false, crashed: true, tooDeep: /call stack|recursion/i.test(text), error: text, images: [] } });
  }
};
