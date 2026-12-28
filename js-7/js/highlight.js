// A small, dependency-free syntax highlighter for the languages we teach.
import { esc } from './ui.js';

const KW = {
  python: 'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case',
  js: 'const let var function return if else for while do break continue new class extends super this typeof instanceof in of switch case default try catch finally throw async await import export from null undefined true false yield delete void',
  sql: 'select from where and or not insert into values update set delete create table drop alter add primary key foreign references join inner left right full outer on group by order having limit offset as distinct count sum avg min max case when then else end union all in between like is null exists with over partition row_number rank dense_rank lag lead asc desc unique default check index view integer int text real varchar date if replace cross natural',
};
const BUILTIN = {
  python: 'print input len range int str float list dict set tuple type sorted sum min max abs round enumerate zip map filter open isinstance bool any all reversed help self',
  js: 'console document window Math JSON Array Object String Number Date Promise setTimeout setInterval fetch localStorage alert prompt parseInt parseFloat',
};

KW.ts = `${KW.js} type interface enum implements private public protected readonly abstract declare namespace keyof infer is as satisfies asserts any unknown never string number boolean object symbol bigint`;
KW.jsx = KW.js;
BUILTIN.ts = `${BUILTIN.js} Record Partial Required Readonly Pick Omit Exclude Extract ReturnType Parameters Awaited NonNullable`;
BUILTIN.jsx = BUILTIN.js;

const KWS = Object.fromEntries(Object.entries(KW).map(([k, v]) => [k, new Set(v.split(' '))]));
const BIS = Object.fromEntries(Object.entries(BUILTIN).map(([k, v]) => [k, new Set(v.split(' '))]));

function tokenize(code, lang) {
  const rules = {
    python: [
      ['cm', /#.*/y],
      ['st', /("""[\s\S]*?"""|'''[\s\S]*?'''|[rbfu]{0,2}"(?:\\.|[^"\\\n])*"|[rbfu]{0,2}'(?:\\.|[^'\\\n])*')/y],
      ['nu', /\b\d[\d_]*(\.\d+)?([eE][+-]?\d+)?j?\b/y],
      ['dc', /@[\w.]+/y],
      ['id', /[A-Za-z_]\w*/y],
    ],
    js: [
      ['cm', /\/\/.*|\/\*[\s\S]*?\*\//y],
      ['st', /`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/y],
      ['nu', /\b\d+(\.\d+)?\b/y],
      ['id', /[A-Za-z_$][\w$]*/y],
    ],
    sql: [
      ['cm', /--.*|\/\*[\s\S]*?\*\//y],
      ['st', /'(?:''|[^'])*'/y],
      ['nu', /\b\d+(\.\d+)?\b/y],
      ['id', /[A-Za-z_]\w*/y],
    ],
    css: [
      ['cm', /\/\*[\s\S]*?\*\//y],
      ['st', /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/y],
      ['at', /@[\w-]+/y],
      ['pr', /[\w-]+(?=\s*:(?!:))/y],
      ['nu', /#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(px|rem|em|%|vh|vw|s|ms|deg|fr)?\b/y],
      ['sel', /[.#]?[\w-]+/y],
    ],
  };
  rules.ts = rules.js;
  rules.jsx = [['tg', /<\/?[A-Za-z][\w.]*|<\/?>|\/>/y], ...rules.js.map(([c, re]) => (c === 'st' ? [c, /`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"|(?<![A-Za-z])'(?:\\.|[^'\\\n])*'/y] : [c, re]))];
  const rs = rules[lang];
  const out = [];
  let i = 0;
  let plain = '';
  while (i < code.length) {
    let hit = null;
    for (const [cls, re] of rs) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m[0].length) { hit = [cls, m[0]]; break; }
    }
    if (!hit) { plain += code[i]; i += 1; continue; }
    if (plain) { out.push(['', plain]); plain = ''; }
    let [cls, text] = hit;
    if (cls === 'id') {
      if (KWS[lang]?.has(lang === 'sql' ? text.toLowerCase() : text)) cls = 'kw';
      else if (BIS[lang]?.has(text)) cls = 'bi';
      else if (/^\s*\(/.test(code.slice(i + text.length))) cls = 'fn';
      else cls = '';
    }
    out.push([cls, text]);
    i += text.length;
  }
  if (plain) out.push(['', plain]);
  return out;
}

function highlightHtml(code) {
  // Tags, attributes and strings; <style> and <script> contents get CSS/JS colouring.
  let out = '';
  const re = /(<!--[\s\S]*?-->)|(<\/?)([a-zA-Z][\w-]*)([^>]*)(>)|(&\w+;)/g;
  let last = 0;
  let m;
  let inner = null;
  while ((m = re.exec(code))) {
    const text = code.slice(last, m.index);
    out += inner ? highlight(text, inner) : esc(text);
    if (m[1]) out += `<span class="t-cm">${esc(m[1])}</span>`;
    else if (m[6]) out += `<span class="t-nu">${esc(m[6])}</span>`;
    else {
      const attrs = m[4].replace(/([\w-:@]+)(=)?("[^"]*"|'[^']*')?/g, (a, name, eq, val) =>
        `<span class="t-at">${esc(name)}</span>${eq ? '=' : ''}${val ? `<span class="t-st">${esc(val)}</span>` : ''}`);
      out += `<span class="t-tg">${esc(m[2])}${esc(m[3])}</span>${attrs}<span class="t-tg">${m[5] === '>' ? '&gt;' : ''}</span>`;
      const tag = m[3].toLowerCase();
      if (m[2] === '<' && (tag === 'style' || tag === 'script')) inner = tag === 'style' ? 'css' : 'js';
      if (m[2] === '</') inner = null;
    }
    last = re.lastIndex;
  }
  const rest = code.slice(last);
  out += inner ? highlight(rest, inner) : esc(rest);
  return out;
}

export function highlight(code, lang) {
  if (lang === 'html') return highlightHtml(code);
  const l = lang === 'javascript' ? 'js' : lang;
  if (!['python', 'js', 'ts', 'jsx', 'sql', 'css'].includes(l)) return esc(code);
  return tokenize(code, l).map(([c, s]) => (c ? `<span class="t-${c}">${esc(s)}</span>` : esc(s))).join('');
}
