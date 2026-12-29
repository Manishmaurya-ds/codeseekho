// Runs every Python example and every exercise answer (also of the DSA and SQL courses) in the engine of the site: Pyodide.
//   npm install pyodide@314.0.8 @electric-sql/pglite@0.5.17        (packages like NumPy are fetched from the internet once)
//   node tests/check_python.mjs [course | course/lesson | course/les* ...]
// An answer must pass its check, the text that stands in the editor at the beginning must not.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { createPython, sink } = await import('../js/runners/py-core.js');
const { DBS } = await import('../js/runners/dbs.js');
const home = (name, file) => (process.env[name] ? pathToFileURL(path.join(process.env[name], file)).href : null);
const { loadPyodide } = await import(home('PYODIDE', 'pyodide.mjs') || 'pyodide');
const pgBase = home('PGLITE', '/') || new URL('.', import.meta.resolve('@electric-sql/pglite')).href;

async function make() {
  const python = await createPython({
    loadPyodide: () => loadPyodide(process.env.PYODIDE ? { indexURL: `${process.env.PYODIDE}/` } : {}),
    text: async (f) => fs.readFileSync(path.join(root, f), 'utf8'),
    bytes: async (f) => { const b = fs.readFileSync(path.join(root, f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); },
    pg: () => import('../js/runners/pg-core.js'), pgBase, dbs: DBS,
  });
  return async (m) => {
    let out = '';
    const post = (type, x) => { if (type === 'out') out += x.text; };
    python.py.setStdout(sink(post, 'out'));
    python.py.setStderr(sink(post, 'err'));
    return { ...(await python.run(m, post)), out };
  };
}

const wish = process.argv.slice(2);
const hit = (b) => !wish.length || wish.some((w) => (w.endsWith('*') ? `${b.course}/${b.lesson}`.startsWith(w.slice(0, -1)) : [b.course, `${b.course}/${b.lesson}`].includes(w)));
const blocks = JSON.parse(execFileSync('node', [path.join(root, 'tests/dump_courses.mjs')], { cwd: root, maxBuffer: 1 << 30 })).filter((b) => b.lang === 'python' && hit(b));
const norm = (s) => s.replace(/\r/g, '').split('\n').map((l) => l.trimEnd()).join('\n').replace(/\n+$/, '');
let run = await make();
let fails = 0;
const safe = async (m) => { try { return await run(m); } catch (e) { run = await make(); return { ok: false, error: String(e.message || e).slice(-300), out: '' }; } };
const line = (s) => s.split(/\s+/).filter(Boolean).join(' ');
const right = (b, r) => r.ok && (b.quiz ? line(r.out) === line(b.expect) : b.expect != null ? norm(r.out) === norm(b.expect) : b.test ? r.test_ok : true);

for (const b of blocks) {
  const where = `${b.course}/${b.lesson}#${b.i}`;
  const base = { stdin: b.stdin, files: b.files, argv: b.argv, db: b.db, sol: b.code, test: b.test };
  const r = await safe({ ...base, code: b.code });
  if (b.kind === 'example') {
    if (!r.ok && !/int\(age\)/.test(b.code)) { fails += 1; console.log('EXAMPLE', where, (r.error || '').slice(-400)); } // one lesson shows an error on purpose
    continue;
  }
  if (!right(b, r)) { fails += 1; console.log('ANSWER', where, (r.error || r.test_error || r.out).slice(-400)); }
  if (!b.quiz && (b.expect != null || b.test)) { if (right(b, await safe({ ...base, code: b.starter }))) { fails += 1; console.log('STARTER PASSES', where); } }
}
console.log(`${blocks.length} Python programs, ${fails} problems`);
process.exit(fails ? 1 : 0);
