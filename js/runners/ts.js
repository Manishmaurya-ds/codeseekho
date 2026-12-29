// TypeScript, JSX and Vue in lessons. Sucrase takes the types and the JSX out, so that the browser can run the rest;
// every line stays in its place. The real compiler (ts-worker.js) looks for mistakes in the types.
import { transform } from '../vendor/sucrase.min.js';

const GLOBALS = { react: 'React', 'react-dom': 'ReactDOM', 'react-dom/client': 'ReactDOM', vue: 'Vue' };
const LINE = /^import\s+(?:([\w$]+)\s*,?\s*)?(?:\*\s*as\s+([\w$]+)|\{([^}]*)\})?\s*from\s*(['"])(react|react-dom|react-dom\/client|vue)\4\s*;?/gm;

/** `import { useState } from 'react'` becomes `const { useState } = window.React`, in the same line. */
const fromGlobals = (code) => code.replace(LINE, (_, def, star, named, q, name) => {
  const g = `window.${GLOBALS[name]}`;
  return [def || star ? `const ${def || star} = ${g};` : '', named !== undefined ? `const {${named.replace(/([\w$]+)\s+as\s+([\w$]+)/g, '$1: $2')}} = ${g};` : ''].join(' ');
});

/** Types and JSX out, imports of React and Vue replaced. Throws a SyntaxError with the line. */
export function toJs(code, lang) {
  let js;
  try {
    js = transform(code, { transforms: lang === 'ts' ? ['typescript'] : ['typescript', 'jsx'], jsxRuntime: 'classic', production: true, disableESTransforms: true, keepUnusedImports: false }).code;
  } catch (e) {
    const m = String(e.message).replace(/^Error transforming [^:]*: /, '');
    throw new SyntaxError(m.replace(/ ?\((\d+):\d+\)$/, ' (line $1)'));
  }
  if (lang === 'ts') return js.replace(/^export\s*\{\s*\};?$/m, '');
  js = fromGlobals(js).replace(/^export default (?=(?:async\s+)?function\s*[\w$]|class\s+[\w$])/gm, '').replace(/^export default ([\w$]+);?$/gm, '').replace(/^export (?=(?:async\s+)?function|class|const|let)/gm, '');
  return js;
}

/** What a page with React or Vue needs besides the program: the library, a place for the app, and the first drawing. */
const loaded = {};
export async function pageParts(code, js, html) {
  const vue = /from\s*['"]vue['"]/.test(code) || /\bVue\./.test(code);
  const file = vue ? 'vue' : 'react';
  loaded[file] ??= fetch(new URL(`../vendor/${file}.min.js`, import.meta.url)).then((r) => { if (!r.ok) throw new Error('A part of the lesson could not be loaded.'); return r.text(); }).catch((e) => { delete loaded[file]; throw e; });
  const lib = `<script data-cs>${(await loaded[file]).replace(/<\/script/g, '<\\/script')}\n${vue ? '' : 'window.React=React;'}</script>`;
  const id = vue ? 'app' : 'root';
  const place = new RegExp(`id=["']${id}["']`).test(html) ? html : `<div id="${id}"></div>${html}`;
  const starts = vue ? /\.mount\(/.test(js) : /\.render\(|createPortal\(document/.test(js);
  const app = js.match(/^\s*(?:async\s+)?(?:function|const|class)\s+App\b/m);
  const start = starts || !app ? '' : vue ? "\n;Vue.createApp(App).mount('#app');" : "\n;ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));";
  return { extra: lib, html: place, js: js + start };
}

// ---------- the types
let worker; let n = 0; const waiting = new Map();
function ask(message) {
  if (!worker) {
    worker = new Worker(new URL('./ts-worker.js', import.meta.url));
    worker.onmessage = ({ data }) => { waiting.get(data.id)?.(data); waiting.delete(data.id); };
    worker.onerror = (e) => { for (const f of waiting.values()) f({ failed: e.message || 'TypeScript could not be started' }); waiting.clear(); worker = null; };
  }
  n += 1; const id = n;
  return new Promise((ok) => { waiting.set(id, ok); worker.postMessage({ id, ...message }); });
}
const DOM = /\b(document|window|HTML\w*|\w*Event|Element|Node|fetch|Response|Request|localStorage|URL|URLSearchParams|AbortController|navigator|crypto|FormData|Blob|File|CSSStyleDeclaration|requestAnimationFrame|performance|TextEncoder)\b/;
/** The mistakes of the program: { errors: [{ line, text }], answers: [...], failed? } */
export const typeCheck = (code, types = []) => ask({ code, types: types.map(([k, t]) => [k, t]), dom: DOM.test(code) });
