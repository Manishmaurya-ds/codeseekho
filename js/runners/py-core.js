// Python (Pyodide) with everything that programs of the site can need. The worker (py-worker.js) and our tests use it.
// env: { loadPyodide(), text(file), bytes(file), pg() -> pg-core module, pgBase, dbs }
const LIB = '/lib/cs';

// Packages that the search for imports can't spot, because another library or a method needs them.
const EXTRA_PACKAGES = [
  [/\bscrypt\b|\bFernet\b|\b(generate|check)_password_hash\b/, 'cryptography'],
  [/\b(pagerank|hits|to_scipy_sparse_array|adjacency_matrix|laplacian_matrix|spectral_layout|kamada_kawai_layout)\s*\(|kind\s*=\s*['"](kde|density)['"]|\.plot\.(kde|density)\(|\.interpolate\(\s*['"m]|\bseaborn\b/, 'scipy'],
  [/\b(lowess|robust|logistic)\s*=\s*True/, 'statsmodels'],
  [/read_html\(/, 'lxml'],
  [/to_parquet\(|read_parquet\(|to_feather\(|read_feather\(/, 'pyarrow'],
  [/\.style\b|Styler/, 'jinja2'],
];
// Libraries that Pyodide does not have. The site brings them along (js/vendor/py).
const WHEELS = [
  { test: /^\s*(?:import|from)\s+seaborn\b/m, needs: ['numpy', 'pandas', 'matplotlib'], files: ['seaborn-0.13.2-py3-none-any.whl'] },
  { test: /^\s*(?:import|from)\s+(?:flask|werkzeug|itsdangerous|blinker)\b/m, needs: ['jinja2', 'click', 'markupsafe'], files: ['blinker-1.9.0-py3-none-any.whl', 'itsdangerous-2.2.0-py3-none-any.whl', 'werkzeug-3.1.9-py3-none-any.whl', 'flask-3.1.3-py3-none-any.whl'] },
  { test: /^\s*(?:import|from)\s+openpyxl\b|\bto_excel\(|\bread_excel\(|\bExcelWriter\(/m, needs: [], files: ['et_xmlfile-2.0.0-py3-none-any.whl', 'openpyxl-3.1.5-py2.py3-none-any.whl'] },
  { test: /\bfpdf\b|\bpypdf\b/, needs: [], files: ['pypdf-7.4.2-py3-none-any.whl'] },
  { test: /\bfpdf\b/, needs: ['fonttools', 'pillow'], files: ['defusedxml-0.7.1-py2.py3-none-any.whl', 'fpdf2-2.9.0-py3-none-any.whl'] },
  { test: /^\s*(?:import|from)\s+docx\b/m, needs: ['lxml', 'typing-extensions'], files: ['python_docx-1.2.0-py3-none-any.whl'] },
  { test: /\bqrcode\b/, needs: ['pillow'], files: ['qrcode-8.3.1-py3-none-any.whl'] },
  { test: /^\s*(?:import|from)\s+markdown\b/m, needs: [], files: ['markdown-3.11.5-py3-none-any.whl'] },
  { test: /^\s*(?:import|from)\s+django\b/m, needs: ['tzdata'], files: ['asgiref-3.14.0-py3-none-any.whl', 'sqlparse-0.6.1-py3-none-any.whl', 'django-lite.whl'] },
];
// Small modules of our own that are only fetched when a program (or its check) needs them.
const HELPERS = [
  { test: /^\s*auto\(/, files: ['cs_checks.py'], inTest: true },
  { test: /\bplot\s*=\s*\d/, files: ['cs_plots.py'], inTest: true },
  { test: /\bdraw\s*=\s*\d/, files: ['cs_draw.py'], inTest: true },
  { test: /\bmysql\b|\bpymysql\b|\bMySQLdb\b/, files: ['cs_mysql.py'] },
  { test: /\b(flask|fastapi|django|starlette|wsgiref|wsgi|asgi)\b|http\.server/i, files: ['cs_web.py'] },
  { test: /\btkinter\b/, files: ['cs_gui.py'] },
];

export async function createPython(env) {
  const py = await env.loadPyodide();
  const loaded = new Set();
  const once = async (key, job) => { if (loaded.has(key)) return; await job(); loaded.add(key); };
  const put = async (file) => { py.FS.writeFile(`${LIB}/${file}`, await env.text(`js/runners/${file}`)); };
  py.FS.mkdirTree(LIB);
  await Promise.all([put('cs_runtime.py'), put('turtle.py')]);
  py.runPython(`import sys\nsys.path.insert(0, "${LIB}")\nimport cs_runtime`);
  const site = py.runPython('import site; site.getsitepackages()[0]');
  const again = () => py.runPython('import importlib; importlib.invalidate_caches()');
  const helper = (f) => once(f, async () => { await put(f); again(); });
  let pg = null;

  /** Everything that a program and its check need: packages, wheels, helpers, databases, data files. */
  async function prepare(m, post) {
    const test = m.test || '';
    const code = `${m.code}\n${m.sol || ''}`;
    const both = `${code}\n${test}`;
    const note = (t) => { if (!/^No new packages|^Loaded |already loaded/i.test(t)) post('status', { text: t }); };
    const quiet = { messageCallback: note, errorCallback: note };
    const load = async (list) => { try { await py.loadPackage(list, quiet); } catch (err) { note(String(err)); } };
    for (const text of [m.code, m.sol, test]) if (text) { try { await py.loadPackagesFromImports(text, quiet); } catch { /* code with a mistake: Python will say what is wrong */ } }
    for (const w of WHEELS) {
      if (!w.test.test(both)) continue;
      await once(w.files.at(-1), async () => {
        note(`Loading ${w.files.at(-1).split('-')[0]}`);
        if (w.needs.length) await load(w.needs);
        for (const f of w.files) py.unpackArchive(await env.bytes(`js/vendor/py/${f}`), 'wheel', { extractDir: site });
        again();
      });
    }
    for (const [re, pkg] of EXTRA_PACKAGES) if (re.test(both)) await once(pkg, () => load([pkg]));
    if (/\bload_dataset\(/.test(both)) {
      const names = (await env.text('data/seaborn/names.txt')).split('\n').filter(Boolean);
      py.FS.mkdirTree('/lib/seaborn-data');
      for (const n of names) if (new RegExp(`["']${n}["']`).test(both)) await once(`data:${n}`, async () => { py.FS.writeFile(`/lib/seaborn-data/${n}.csv`, await env.text(`data/seaborn/${n}.csv`)); });
    }
    for (const x of HELPERS) if (x.test.test(x.inTest ? test : both)) for (const f of x.files) await helper(f);
    if (/\bpsycopg2?\b/.test(both)) await database(m, both, note);
    if (/\bmysql\b|\bpymysql\b|\bMySQLdb\b/.test(both)) await mysql(m, both, load);
    // Files that the program finds in its folder: { name: text } or { name: { data: 'sales.csv' } } or { name: { db: 'league' } }.
    const files = {};
    for (const [name, x] of Object.entries(m.files || {})) {
      if (typeof x === 'string') files[name] = x;
      else if (x.data) files[name] = await env.text(`data/${x.data}`);
      else if (x.db) files[name] = { sqlite: (await env.dbs[x.db]()).default.seed };
      else files[name] = x;
    }
    return files;
  }

  /** Names of databases in a program: 'flisdb', dbname=flisdb. (Some names are also normal words, so only in these places.) */
  function namedIn(m, both, names) {
    const all = `${both} ${(m.argv || []).map((a) => `"${a}"`).join(' ')}`;
    const place = (n) => all.search(new RegExp(`["'=/]${n}(?=["'\\s?&]|$)`));
    return names.filter((n) => place(n) >= 0).sort((a, b) => place(a) - place(b));
  }

  /** The stand-in for a MySQL server (cs_mysql.py) reads the texts of its databases from files. */
  async function mysql(m, both, load) {
    try { py.runPython('import sqlite3'); } catch { await load(['sqlite3']); } // older versions keep it in a package of its own
    py.FS.mkdirTree(`${LIB}/mysql`);
    for (const n of new Set([...(m.db ? [m.db] : []), ...namedIn(m, both, Object.keys(env.dbs))])) await once(`mysql:${n}`, async () => { py.FS.writeFile(`${LIB}/mysql/${n}.sql`, (await env.dbs[n]()).default.seed); });
  }

  async function database(m, both, note) {
    if (!pg) {
      note('Loading PostgreSQL');
      pg = await env.pg();
      py.registerJsModule('cs_bridge', { exec: (sql) => JSON.stringify(pg.pgExec(sql)), names: () => pg.pgNames().join(' '), current: () => pg.pgCurrent(), use: (name) => pg.pgUse(name) });
    }
    await pg.startPg(env.pgBase, both);
    const named = namedIn(m, both, pg.pgNames());
    const first = m.db || (m.argv || []).find((a) => pg.pgNames().includes(a)) || named[0] || 'practice';
    await pg.pgLoad([first, ...named]); // Python cannot wait for a download later
    pg.pgUse(first);
    await helper('cs_pg.py');
  }

  return {
    py,
    async run(m, post = () => {}) {
      const given = await prepare(m, post);
      const run = py.runPython('cs_runtime.run');
      const files = Object.keys(given).length ? py.toPy(given) : null;
      const argv = m.argv ? py.toPy(m.argv) : null;
      const res = run(m.code, m.stdin || '', m.test || null, m.sol || null, files, argv, !!m.keep, m.lang || 'en');
      const result = res.toJs({ dict_converter: Object.fromEntries, create_pyproxies: false });
      [res, run, files, argv].forEach((x) => x?.destroy());
      return result;
    },
    /** A question to the program that ran last: a request to its web app, a click in its window. */
    call(module, name, args) {
      const f = py.runPython(`import ${module}\n${module}.${name}`);
      const text = f(JSON.stringify(args));
      f.destroy();
      return JSON.parse(text);
    },
  };
}

// Passes output on exactly as it is printed, also text without a line break at the end: print(x, end=' ').
// Between two \x1e signs there is no text but something to show: {"html": "<table>..."} from display().
const MARK = '\x1e';
export function sink(post, type) {
  const decoder = new TextDecoder();
  let muted = false;
  let rich = null;
  return {
    write(bytes) {
      let text = decoder.decode(bytes, { stream: true });
      if (/^(Stack \(most recent call first\)|Fatal Python error)/.test(text)) muted = true; // a crash dump helps nobody
      if (muted) return bytes.length;
      while (text) {
        const i = text.indexOf(MARK);
        if (rich === null) {
          if (i < 0) { post(type, { text }); break; }
          if (i) post(type, { text: text.slice(0, i) });
          rich = '';
          text = text.slice(i + 1);
        } else if (i < 0) { rich += text; break; } else {
          try { post('rich', JSON.parse(rich + text.slice(0, i))); } catch { /* not ours */ }
          rich = null;
          text = text.slice(i + 1).replace(/^\n/, '');
        }
      }
      return bytes.length;
    },
  };
}
