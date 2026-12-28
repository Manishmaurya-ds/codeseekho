export default {
  id: 'js-big-sheet',
  title: { en: 'A spreadsheet (like Excel, Google Sheets)', hi: 'Spreadsheet (Excel, Google Sheets jaisa)' },
  blocks: [
    { en: 'A spreadsheet is a small programming language: each cell is a variable, and a formula may use other cells. If one changes, all that depend on it must be calculated again.', hi: 'Spreadsheet chhoti programming language hai: har cell variable, formula doosre cells use kare. Ek badle toh usse jude sab dobara calculate.' },
    { exercise: { task: { en: `Write the function \`columnName\`. 0 → \`A\`, 25 → \`Z\`, 26 → \`AA\`, 701 → \`ZZ\`, 702 → \`AAA\`.

- \`columnName(0)\` → \`"A"\`
- \`columnName(25)\` → \`"Z"\``, hi: `Function \`columnName\` likho. 0 → \`A\`, 25 → \`Z\`, 26 → \`AA\`, 701 → \`ZZ\`, 702 → \`AAA\`.

- \`columnName(0)\` → \`"A"\`
- \`columnName(25)\` → \`"Z"\`` }, starter: `function columnName(n) {
  
}`, solution: `function columnName(n) {
  let out = '';
  for (let i = n + 1; i > 0; i = Math.floor((i - 1) / 26))
    out = String.fromCharCode(65 + ((i - 1) % 26)) + out;
  return out;
}`, test: 'return jsx({"f":"columnName","args":["0","25","26","701","702"]},["\\"A\\"","\\"Z\\"","\\"AA\\"","\\"ZZ\\"","\\"AAA\\""]);' } },
    { exercise: { task: { en: `Write the function \`cellsOf\`. A range \`'B2:C4'\` → all cells row by row: \`['B2', 'C2', 'B3', …]\` (columns with one letter, the corners may be exchanged).

- \`cellsOf('B2:C3')\` → \`["B2", "C2", "B3", "C3"]\`
- \`cellsOf('A3:A1')\` → \`["A1", "A2", "A3"]\``, hi: `Function \`cellsOf\` likho. Range \`'B2:C4'\` → saare cells row by row: \`['B2', 'C2', 'B3', …]\` (ek letter ke columns, kone ulte ho sakte hain).

- \`cellsOf('B2:C3')\` → \`["B2", "C2", "B3", "C3"]\`
- \`cellsOf('A3:A1')\` → \`["A1", "A2", "A3"]\`` }, starter: `function cellsOf(range) {
  
}`, solution: `function cellsOf(range) {
  const [a, b] = range.split(':');
  const [c1, c2] = [a.charCodeAt(0), b.charCodeAt(0)].sort((x, y) => x - y);
  const [r1, r2] = [Number(a.slice(1)), Number(b.slice(1))].sort(
    (x, y) => x - y,
  );
  const out = [];
  for (let r = r1; r <= r2; r++)
    for (let c = c1; c <= c2; c++) out.push(String.fromCharCode(c) + r);
  return out;
}`, test: `return jsx({"f":"cellsOf","args":["'B2:C3'","'A3:A1'","'D7:D7'"]},["[\\"B2\\", \\"C2\\", \\"B3\\", \\"C3\\"]","[\\"A1\\", \\"A2\\", \\"A3\\"]","[\\"D7\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`recalcOrder\`. \`deps\` = \`{ B1: ['A1'], C1: ['B1', 'A1'], D1: [] }\` (cell → cells that its formula uses). A1 changes: in which order must the others be calculated? Only the affected ones, a cell only after all affected cells it uses; free choice: alphabetically.

- \`recalcOrder({ B1: ['A1'], C1: ['B1', 'A1'], D1: [], A2: ['C1'] }, 'A1')\` → \`["B1", "C1", "A2"]\`
- \`recalcOrder({ B1: ['X1'] }, 'A1')\` → \`[]\``, hi: `Function \`recalcOrder\` likho. \`deps\` = \`{ B1: ['A1'], C1: ['B1', 'A1'], D1: [] }\` (cell → jo cells formula use kare). A1 badla: baaki kis order mein calculate? Sirf jinpar asar, cell apne asar wale cells ke baad hi; free ho toh alphabetically.

- \`recalcOrder({ B1: ['A1'], C1: ['B1', 'A1'], D1: [], A2: ['C1'] }, 'A1')\` → \`["B1", "C1", "A2"]\`
- \`recalcOrder({ B1: ['X1'] }, 'A1')\` → \`[]\`` }, starter: `function recalcOrder(deps, changed) {
  
}`, solution: `function recalcOrder(deps, changed) {
  const hit = new Set();
  const mark = (cell) => {
    for (const [c, uses] of Object.entries(deps))
      if (uses.includes(cell) && !hit.has(c)) {
        hit.add(c);
        mark(c);
      }
  };
  mark(changed);
  const out = [];
  while (out.length < hit.size)
    out.push(
      [...hit]
        .filter(
          (c) =>
            !out.includes(c) &&
            deps[c].every((u) => !hit.has(u) || out.includes(u)),
        )
        .sort()[0],
    );
  return out;
}`, test: `return jsx({"f":"recalcOrder","args":["{ B1: ['A1'], C1: ['B1', 'A1'], D1: [], A2: ['C1'] }, 'A1'","{ B1: ['X1'] }, 'A1'"]},["[\\"B1\\", \\"C1\\", \\"A2\\"]","[]"]);` } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** **Read a formula.** `toJs(formula)` changes the text into JavaScript: `=SUM(D1:D2)+B1*2` → `sum("D1","D2")+num("B1")*2`: `SUM` gets all cells of the range, a cell `B1` becomes `num("B1")`. Besides that only digits, `+ - * / ( ) .` and spaces are allowed, otherwise the result is `null`. That is the safety check.', hi: '**Step 1.** **Formula padho.** `toJs(formula)` text ko JavaScript banaye: `=SUM(D1:D2)+B1*2` → `sum("D1","D2")+num("B1")*2` (range ke saare cells), cell `B1` → `num("B1")`. Iske alawa sirf digits, `+ - * / ( ) .` aur spaces ho sakte hain, warna `null`. Yahi safety check hai.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f7f4; } body { margin: 0; padding: 12px; color: #14261b; font-family: system-ui, sans-serif; } .line { display: flex; gap: 8px; align-items: center; margin-bottom: 10px; } .line b { width: 44px; text-align: center; } #formula { flex: 1; min-width: 0; padding: 11px; border: 1px solid #bcd0c2; border-radius: 9px; font: 15px ui-monospace, Menlo, monospace; } table { border-collapse: collapse; width: 100%; table-layout: fixed; background: white; } th, td { height: 38px; padding: 0 7px; border: 1px solid #d5e1d8; font-size: 15px; overflow: hidden; white-space: nowrap; } th { background: #e3ede6; color: #55705f; font-weight: 500; } th:first-child { width: 28px; } td { text-align: right; } td.text { text-align: left; } td.on { outline: 3px solid #15803d; outline-offset: -3px; } td.bad { color: #c1121f; }
}
</style>
<div class="line"><b id="name">A1</b><input id="formula" aria-label="Formula"></div><table id="grid"></table>`, starter: `const $ = (selector) => document.querySelector(selector);
const cells = {
  A1: 'Tea',
  B1: '20',
  C1: '3',
  D1: '=B1*C1',
  A2: 'Milk',
  B2: '55',
  C2: '1',
  D2: '=B2*C2',
  A3: 'Sum',
  D3: '=SUM(D1:D2)',
};
let at = 'A1';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const cells = {
  A1: 'Tea',
  B1: '20',
  C1: '3',
  D1: '=B1*C1',
  A2: 'Milk',
  B2: '55',
  C2: '1',
  D2: '=B2*C2',
  A3: 'Sum',
  D3: '=SUM(D1:D2)',
};
let at = 'A1';

function range(a, b) {
  const out = [];
  for (let r = Number(a.slice(1)); r <= Number(b.slice(1)); r++) {
    for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++)
      out.push(String.fromCharCode(c) + r);
  }
  return out;
}
function toJs(formula) {
  const text = formula.slice(1).toUpperCase();
  const rest = text.replace(/SUM\\([A-Z]\\d+:[A-Z]\\d+\\)|[A-Z]\\d+/g, '');
  if (/[^\\d+\\-*/(). ]/.test(rest)) return null;
  return text.replace(
    /SUM\\(([A-Z]\\d+):([A-Z]\\d+)\\)|([A-Z]\\d+)/g,
    (_, a, b, one) =>
      one
        ? \`num("\${one}")\`
        : \`sum(\${range(a, b)
            .map((c) => \`"\${c}"\`)
            .join(',')})\`,
  );
}`, test: `return jsx({"do":[["x","[toJs('=SUM(D1:D2)+B1*2'), toJs('=(a1+3)/2'), toJs('=alert(1)'), toJs('=SUM(A1:B2)')]"]]},["[\\"sum(\\\\\\"D1\\\\\\",\\\\\\"D2\\\\\\")+num(\\\\\\"B1\\\\\\")*2\\", \\"(num(\\\\\\"A1\\\\\\")+3)/2\\", null, \\"sum(\\\\\\"A1\\\\\\",\\\\\\"B1\\\\\\",\\\\\\"A2\\\\\\",\\\\\\"B2\\\\\\")\\"]"]);` } },
    { exercise: { task: { en: `**Step 2.** **Calculate.** \`value(cell)\`: empty \`''\`, a number text as number, other text as it is, a formula its result; unknown words \`#ERROR\`; a circle (\`A1\` uses \`A1\`) \`#CIRCLE\`. In formulas texts and empty cells count 0; an error in a used cell is passed on.`, hi: `**Step 2.** **Calculate.** \`value(cell)\`: khaali \`''\`, number wala text number, baaki text waisa, formula ka result; anjaan words \`#ERROR\`; chakkar (\`A1\` \`A1\` use kare) \`#CIRCLE\`. Formulas mein text aur khaali 0; use hue cell ka error aage jaaye.` }, html: `<style data-cs>
@layer base {
  html { background: #f3f7f4; } body { margin: 0; padding: 12px; color: #14261b; font-family: system-ui, sans-serif; } .line { display: flex; gap: 8px; align-items: center; margin-bottom: 10px; } .line b { width: 44px; text-align: center; } #formula { flex: 1; min-width: 0; padding: 11px; border: 1px solid #bcd0c2; border-radius: 9px; font: 15px ui-monospace, Menlo, monospace; } table { border-collapse: collapse; width: 100%; table-layout: fixed; background: white; } th, td { height: 38px; padding: 0 7px; border: 1px solid #d5e1d8; font-size: 15px; overflow: hidden; white-space: nowrap; } th { background: #e3ede6; color: #55705f; font-weight: 500; } th:first-child { width: 28px; } td { text-align: right; } td.text { text-align: left; } td.on { outline: 3px solid #15803d; outline-offset: -3px; } td.bad { color: #c1121f; }
}
</style>
<div class="line"><b id="name">A1</b><input id="formula" aria-label="Formula"></div><table id="grid"></table>`, starter: `const $ = (selector) => document.querySelector(selector);
const cells = {
  A1: 'Tea',
  B1: '20',
  C1: '3',
  D1: '=B1*C1',
  A2: 'Milk',
  B2: '55',
  C2: '1',
  D2: '=B2*C2',
  A3: 'Sum',
  D3: '=SUM(D1:D2)',
};
let at = 'A1';

function range(a, b) {
  const out = [];
  for (let r = Number(a.slice(1)); r <= Number(b.slice(1)); r++) {
    for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++)
      out.push(String.fromCharCode(c) + r);
  }
  return out;
}
function toJs(formula) {
  const text = formula.slice(1).toUpperCase();
  const rest = text.replace(/SUM\\([A-Z]\\d+:[A-Z]\\d+\\)|[A-Z]\\d+/g, '');
  if (/[^\\d+\\-*/(). ]/.test(rest)) return null;
  return text.replace(
    /SUM\\(([A-Z]\\d+):([A-Z]\\d+)\\)|([A-Z]\\d+)/g,
    (_, a, b, one) =>
      one
        ? \`num("\${one}")\`
        : \`sum(\${range(a, b)
            .map((c) => \`"\${c}"\`)
            .join(',')})\`,
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const cells = {
  A1: 'Tea',
  B1: '20',
  C1: '3',
  D1: '=B1*C1',
  A2: 'Milk',
  B2: '55',
  C2: '1',
  D2: '=B2*C2',
  A3: 'Sum',
  D3: '=SUM(D1:D2)',
};
let at = 'A1';

function range(a, b) {
  const out = [];
  for (let r = Number(a.slice(1)); r <= Number(b.slice(1)); r++) {
    for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++)
      out.push(String.fromCharCode(c) + r);
  }
  return out;
}
function toJs(formula) {
  const text = formula.slice(1).toUpperCase();
  const rest = text.replace(/SUM\\([A-Z]\\d+:[A-Z]\\d+\\)|[A-Z]\\d+/g, '');
  if (/[^\\d+\\-*/(). ]/.test(rest)) return null;
  return text.replace(
    /SUM\\(([A-Z]\\d+):([A-Z]\\d+)\\)|([A-Z]\\d+)/g,
    (_, a, b, one) =>
      one
        ? \`num("\${one}")\`
        : \`sum(\${range(a, b)
            .map((c) => \`"\${c}"\`)
            .join(',')})\`,
  );
}

function value(cell, path = []) {
  const text = cells[cell] ?? '';
  if (path.includes(cell)) return '#CIRCLE';
  if (!text.startsWith('='))
    return text !== '' && !Number.isNaN(Number(text)) ? Number(text) : text;
  const js = toJs(text);
  if (js === null) return '#ERROR';
  const num = (c) => {
    const v = value(c, [...path, cell]);
    if (String(v).startsWith('#')) throw v;
    return typeof v === 'number' ? v : 0;
  };
  const sum = (...list) => list.reduce((s, c) => s + num(c), 0);
  try {
    return new Function('num', 'sum', \`return \${js}\`)(num, sum);
  } catch (e) {
    return typeof e === 'string' ? e : '#ERROR';
  }
}`, test: `return jsx({"do":[["x","[value('D1'), value('D3'), value('A1'), value('Z9')]"],["x","(() => { Object.assign(cells, { E1: '=E2', E2: '=E1+1', E3: '=oops', E4: '=1+', E5: '=A1+1', E6: '=E3*2' }); return ['E1', 'E3', 'E4', 'E5', 'E6'].map((c) => value(c)); })()"]]},["[60, 115, \\"Tea\\", \\"\\"]","[\\"#CIRCLE\\", \\"#ERROR\\", \\"#ERROR\\", 1, \\"#ERROR\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** **The table.** `render()`: head row (empty, `A`–`D`), rows 1–5, cells `<td data-c="B1">20</td>`: class `text` for texts, `bad` for errors, `on` for the chosen one. A click chooses a cell: `#name` shows it, `#formula` its text. With each `input` of `#formula` the text goes into the cell, and **everything** is calculated again.', hi: '**Step 3.** **Table.** `render()`: head row (khaali, `A`–`D`), rows 1–5, cells `<td data-c="B1">20</td>`: text par class `text`, errors par `bad`, chune par `on`. Click cell chune: `#name` naam, `#formula` uska text. `#formula` ke har `input` par text cell mein aur **sab** dobara calculate.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f7f4; } body { margin: 0; padding: 12px; color: #14261b; font-family: system-ui, sans-serif; } .line { display: flex; gap: 8px; align-items: center; margin-bottom: 10px; } .line b { width: 44px; text-align: center; } #formula { flex: 1; min-width: 0; padding: 11px; border: 1px solid #bcd0c2; border-radius: 9px; font: 15px ui-monospace, Menlo, monospace; } table { border-collapse: collapse; width: 100%; table-layout: fixed; background: white; } th, td { height: 38px; padding: 0 7px; border: 1px solid #d5e1d8; font-size: 15px; overflow: hidden; white-space: nowrap; } th { background: #e3ede6; color: #55705f; font-weight: 500; } th:first-child { width: 28px; } td { text-align: right; } td.text { text-align: left; } td.on { outline: 3px solid #15803d; outline-offset: -3px; } td.bad { color: #c1121f; }
}
</style>
<div class="line"><b id="name">A1</b><input id="formula" aria-label="Formula"></div><table id="grid"></table>`, starter: `const $ = (selector) => document.querySelector(selector);
const cells = {
  A1: 'Tea',
  B1: '20',
  C1: '3',
  D1: '=B1*C1',
  A2: 'Milk',
  B2: '55',
  C2: '1',
  D2: '=B2*C2',
  A3: 'Sum',
  D3: '=SUM(D1:D2)',
};
let at = 'A1';

function range(a, b) {
  const out = [];
  for (let r = Number(a.slice(1)); r <= Number(b.slice(1)); r++) {
    for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++)
      out.push(String.fromCharCode(c) + r);
  }
  return out;
}
function toJs(formula) {
  const text = formula.slice(1).toUpperCase();
  const rest = text.replace(/SUM\\([A-Z]\\d+:[A-Z]\\d+\\)|[A-Z]\\d+/g, '');
  if (/[^\\d+\\-*/(). ]/.test(rest)) return null;
  return text.replace(
    /SUM\\(([A-Z]\\d+):([A-Z]\\d+)\\)|([A-Z]\\d+)/g,
    (_, a, b, one) =>
      one
        ? \`num("\${one}")\`
        : \`sum(\${range(a, b)
            .map((c) => \`"\${c}"\`)
            .join(',')})\`,
  );
}

function value(cell, path = []) {
  const text = cells[cell] ?? '';
  if (path.includes(cell)) return '#CIRCLE';
  if (!text.startsWith('='))
    return text !== '' && !Number.isNaN(Number(text)) ? Number(text) : text;
  const js = toJs(text);
  if (js === null) return '#ERROR';
  const num = (c) => {
    const v = value(c, [...path, cell]);
    if (String(v).startsWith('#')) throw v;
    return typeof v === 'number' ? v : 0;
  };
  const sum = (...list) => list.reduce((s, c) => s + num(c), 0);
  try {
    return new Function('num', 'sum', \`return \${js}\`)(num, sum);
  } catch (e) {
    return typeof e === 'string' ? e : '#ERROR';
  }
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const cells = {
  A1: 'Tea',
  B1: '20',
  C1: '3',
  D1: '=B1*C1',
  A2: 'Milk',
  B2: '55',
  C2: '1',
  D2: '=B2*C2',
  A3: 'Sum',
  D3: '=SUM(D1:D2)',
};
let at = 'A1';

function range(a, b) {
  const out = [];
  for (let r = Number(a.slice(1)); r <= Number(b.slice(1)); r++) {
    for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++)
      out.push(String.fromCharCode(c) + r);
  }
  return out;
}
function toJs(formula) {
  const text = formula.slice(1).toUpperCase();
  const rest = text.replace(/SUM\\([A-Z]\\d+:[A-Z]\\d+\\)|[A-Z]\\d+/g, '');
  if (/[^\\d+\\-*/(). ]/.test(rest)) return null;
  return text.replace(
    /SUM\\(([A-Z]\\d+):([A-Z]\\d+)\\)|([A-Z]\\d+)/g,
    (_, a, b, one) =>
      one
        ? \`num("\${one}")\`
        : \`sum(\${range(a, b)
            .map((c) => \`"\${c}"\`)
            .join(',')})\`,
  );
}

function value(cell, path = []) {
  const text = cells[cell] ?? '';
  if (path.includes(cell)) return '#CIRCLE';
  if (!text.startsWith('='))
    return text !== '' && !Number.isNaN(Number(text)) ? Number(text) : text;
  const js = toJs(text);
  if (js === null) return '#ERROR';
  const num = (c) => {
    const v = value(c, [...path, cell]);
    if (String(v).startsWith('#')) throw v;
    return typeof v === 'number' ? v : 0;
  };
  const sum = (...list) => list.reduce((s, c) => s + num(c), 0);
  try {
    return new Function('num', 'sum', \`return \${js}\`)(num, sum);
  } catch (e) {
    return typeof e === 'string' ? e : '#ERROR';
  }
}

function render() {
  const cols = ['A', 'B', 'C', 'D'];
  const head = \`<tr><th></th>\${cols.map((c) => \`<th>\${c}</th>\`).join('')}</tr>\`;
  const rows = [1, 2, 3, 4, 5].map(
    (r) =>
      \`<tr><th>\${r}</th>\${cols
        .map((c) => {
          const v = value(c + r);
          const kind = String(v).startsWith('#')
            ? 'bad'
            : typeof v === 'string'
              ? 'text'
              : '';
          return \`<td data-c="\${c + r}" class="\${kind}\${c + r === at ? ' on' : ''}">\${String(v).replaceAll('<', '&lt;')}</td>\`;
        })
        .join('')}</tr>\`,
  );
  $('#grid').innerHTML = head + rows.join('');
  $('#name').textContent = at;
}
$('#grid').addEventListener('click', (event) => {
  if (!event.target.dataset.c) return;
  at = event.target.dataset.c;
  $('#formula').value = cells[at] ?? '';
  render();
});
$('#formula').addEventListener('input', () => {
  cells[at] = $('#formula').value;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('[data-c=\\"D3\\"]'), document.querySelectorAll('td').length, document.querySelectorAll('td.text').length]"],["click","[data-c=\\"B1\\"]"],["x","[see('#name'), document.querySelector('#formula').value]"],["input","#formula","30"],["x","[see('[data-c=\\"D1\\"]'), see('[data-c=\\"D3\\"]')]"],["input","#formula","=D3"],["x","[see('[data-c=\\"D3\\"]'), document.querySelectorAll('.bad').length > 0]"],["click","[data-c=\\"C4\\"]"],["input","#formula","=(B2+5)/4"],["see","[data-c=\\"C4\\"]"]]},["[\\"115\\", 20, 13]","[\\"B1\\", \\"20\\"]","[\\"90\\", \\"145\\"]","[\\"#CIRCLE\\", true]","\\"15\\""]);` } },
    { tip: { en: '`new Function` runs text as code. That is only allowed here because `toJs` lets nothing through but numbers, signs and our own two functions.', hi: '`new Function` text ko code ki tarah chalata hai. Yahan sirf isliye theek hai kyunki `toJs` numbers, signs aur apne do functions ke alawa kuch nahi jaane deta.' } },
  ],
};
