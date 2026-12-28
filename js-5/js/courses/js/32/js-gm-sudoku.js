export default {
  id: 'js-gm-sudoku',
  title: { en: 'Number grid (Sudoku) with a solver', hi: 'Number grid (Sudoku) solver ke saath' },
  blocks: [
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `seen(i)`: the 20 other fields in the same row, column or 3 × 3 block (ascending). `can(cells, i)`: the digits that are still possible at place `i`, ascending.', hi: '**Step 1.** `seen(i)`: same row, column ya 3 × 3 block ke baaki 20 fields (chhote se bade). `can(cells, i)`: jagah `i` par abhi possible digits, chhote se bade.' }, html: `<style data-cs>
@layer base {
  html { background: #eef1f6; } body { max-width: 360px; margin: auto; padding: 14px; color: #1d2536; font-family: system-ui, sans-serif; text-align: center; } #grid { display: grid; grid-template-columns: repeat(9, 1fr); border: 3px solid #1d2536; border-radius: 8px; overflow: hidden; } #grid button { aspect-ratio: 1; padding: 0; border: 1px solid #c4cbd9; background: white; color: #2b5fd9; font: 600 18px system-ui; } #grid button:nth-child(3n):not(:nth-child(9n)) { border-right: 2.5px solid #1d2536; } #grid button:nth-child(n+19):nth-child(-n+27), #grid button:nth-child(n+46):nth-child(-n+54) { border-bottom: 2.5px solid #1d2536; } #grid .fix { color: #1d2536; } #grid .on { background: #d9e5ff; } #grid .bad { background: #ffd9d9; } #pad { display: flex; gap: 4px; margin: 14px 0; } #pad button { flex: 1; height: 44px; border: 0; border-radius: 10px; background: white; font: 600 19px system-ui; } #solve { padding: 12px 24px; border: 0; border-radius: 12px; background: #1d2536; color: white; font: inherit; }
}
</style>
<div id="grid"></div><div id="pad"></div><p id="info"></p><button id="solve">Solve it</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const START =
  '53..7....6..195....98....6.8...6...34..8.3..17...2...6.6....28....419..5....8..79';
let cells = [...START].map((c) => (c === '.' ? 0 : Number(c)));
let at = -1;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const START =
  '53..7....6..195....98....6.8...6...34..8.3..17...2...6.6....28....419..5....8..79';
let cells = [...START].map((c) => (c === '.' ? 0 : Number(c)));
let at = -1;

const SEEN = Array.from({ length: 81 }, (_, i) =>
  Array.from({ length: 81 }, (__, k) => k).filter((k) => {
    if (k === i) return false;
    const [x, y, a, b] = [
      i % 9,
      Math.floor(i / 9),
      k % 9,
      Math.floor(k / 9),
    ];
    return (
      x === a ||
      y === b ||
      (Math.floor(x / 3) === Math.floor(a / 3) &&
        Math.floor(y / 3) === Math.floor(b / 3))
    );
  }),
);
const seen = (i) => SEEN[i];
function can(list, i) {
  const used = new Set(seen(i).map((k) => list[k]));
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !used.has(n));
}`, test: 'return jsx({"do":[["x","[seen(0).length, seen(40).slice(0, 4), can(cells, 2), can(cells, 40)]"]]},["[20, [4, 13, 22, 30], [1, 2, 4], [5]]"]);' } },
    { exercise: { task: { en: '**Step 2.** `solve(cells)`: a new solved list, or `null` if there is no solution: take the empty field with the fewest possible digits, try each one, go on (backtracking).', hi: '**Step 2.** `solve(cells)`: nayi solved list, ya solution na ho toh `null`: sabse kam possible digits wala khaali field lo, har ek try karo, aage badho (backtracking).' }, html: `<style data-cs>
@layer base {
  html { background: #eef1f6; } body { max-width: 360px; margin: auto; padding: 14px; color: #1d2536; font-family: system-ui, sans-serif; text-align: center; } #grid { display: grid; grid-template-columns: repeat(9, 1fr); border: 3px solid #1d2536; border-radius: 8px; overflow: hidden; } #grid button { aspect-ratio: 1; padding: 0; border: 1px solid #c4cbd9; background: white; color: #2b5fd9; font: 600 18px system-ui; } #grid button:nth-child(3n):not(:nth-child(9n)) { border-right: 2.5px solid #1d2536; } #grid button:nth-child(n+19):nth-child(-n+27), #grid button:nth-child(n+46):nth-child(-n+54) { border-bottom: 2.5px solid #1d2536; } #grid .fix { color: #1d2536; } #grid .on { background: #d9e5ff; } #grid .bad { background: #ffd9d9; } #pad { display: flex; gap: 4px; margin: 14px 0; } #pad button { flex: 1; height: 44px; border: 0; border-radius: 10px; background: white; font: 600 19px system-ui; } #solve { padding: 12px 24px; border: 0; border-radius: 12px; background: #1d2536; color: white; font: inherit; }
}
</style>
<div id="grid"></div><div id="pad"></div><p id="info"></p><button id="solve">Solve it</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const START =
  '53..7....6..195....98....6.8...6...34..8.3..17...2...6.6....28....419..5....8..79';
let cells = [...START].map((c) => (c === '.' ? 0 : Number(c)));
let at = -1;

const SEEN = Array.from({ length: 81 }, (_, i) =>
  Array.from({ length: 81 }, (__, k) => k).filter((k) => {
    if (k === i) return false;
    const [x, y, a, b] = [
      i % 9,
      Math.floor(i / 9),
      k % 9,
      Math.floor(k / 9),
    ];
    return (
      x === a ||
      y === b ||
      (Math.floor(x / 3) === Math.floor(a / 3) &&
        Math.floor(y / 3) === Math.floor(b / 3))
    );
  }),
);
const seen = (i) => SEEN[i];
function can(list, i) {
  const used = new Set(seen(i).map((k) => list[k]));
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !used.has(n));
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const START =
  '53..7....6..195....98....6.8...6...34..8.3..17...2...6.6....28....419..5....8..79';
let cells = [...START].map((c) => (c === '.' ? 0 : Number(c)));
let at = -1;

const SEEN = Array.from({ length: 81 }, (_, i) =>
  Array.from({ length: 81 }, (__, k) => k).filter((k) => {
    if (k === i) return false;
    const [x, y, a, b] = [
      i % 9,
      Math.floor(i / 9),
      k % 9,
      Math.floor(k / 9),
    ];
    return (
      x === a ||
      y === b ||
      (Math.floor(x / 3) === Math.floor(a / 3) &&
        Math.floor(y / 3) === Math.floor(b / 3))
    );
  }),
);
const seen = (i) => SEEN[i];
function can(list, i) {
  const used = new Set(seen(i).map((k) => list[k]));
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !used.has(n));
}

function solve(list) {
  let best = -1;
  let digits = [];
  for (let i = 0; i < 81; i++) {
    if (list[i]) continue;
    const now = can(list, i);
    if (best < 0 || now.length < digits.length) [best, digits] = [i, now];
  }
  if (best < 0) return list;
  for (const n of digits) {
    const done = solve(list.with(best, n));
    if (done) return done;
  }
  return null;
}`, test: `return jsx({"do":[["x","[solve(cells).join(''), solve(cells.with(2, 5)), cells[2]]"]]},["[\\"534678912672195348198342567859761423426853791713924856961537284287419635345286179\\", null, 0]"]);` } },
    { exercise: { task: { en: '**Step 3.** The page: 81 buttons (given digits with class `fix`), `#pad` with `1` … `9` and `✕`. A click chooses a field (`on`), a digit of the pad or the keyboard (`1`–`9`, `Backspace`) fills it, never a given one. Fields that contradict each other have the class `bad`. Full and no contradiction: `#info` `Solved!`. `#solve` fills everything.', hi: '**Step 3.** Page: 81 buttons (diye digits class `fix`), `#pad` mein `1` … `9` aur `✕`. Click field chune (`on`), pad ya keyboard (`1`–`9`, `Backspace`) ka digit bhare, diye hue kabhi nahi. Takraane wale fields class `bad`. Bhara aur koi takraav nahi: `#info` `Solved!`. `#solve` sab bhare.' }, html: `<style data-cs>
@layer base {
  html { background: #eef1f6; } body { max-width: 360px; margin: auto; padding: 14px; color: #1d2536; font-family: system-ui, sans-serif; text-align: center; } #grid { display: grid; grid-template-columns: repeat(9, 1fr); border: 3px solid #1d2536; border-radius: 8px; overflow: hidden; } #grid button { aspect-ratio: 1; padding: 0; border: 1px solid #c4cbd9; background: white; color: #2b5fd9; font: 600 18px system-ui; } #grid button:nth-child(3n):not(:nth-child(9n)) { border-right: 2.5px solid #1d2536; } #grid button:nth-child(n+19):nth-child(-n+27), #grid button:nth-child(n+46):nth-child(-n+54) { border-bottom: 2.5px solid #1d2536; } #grid .fix { color: #1d2536; } #grid .on { background: #d9e5ff; } #grid .bad { background: #ffd9d9; } #pad { display: flex; gap: 4px; margin: 14px 0; } #pad button { flex: 1; height: 44px; border: 0; border-radius: 10px; background: white; font: 600 19px system-ui; } #solve { padding: 12px 24px; border: 0; border-radius: 12px; background: #1d2536; color: white; font: inherit; }
}
</style>
<div id="grid"></div><div id="pad"></div><p id="info"></p><button id="solve">Solve it</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const START =
  '53..7....6..195....98....6.8...6...34..8.3..17...2...6.6....28....419..5....8..79';
let cells = [...START].map((c) => (c === '.' ? 0 : Number(c)));
let at = -1;

const SEEN = Array.from({ length: 81 }, (_, i) =>
  Array.from({ length: 81 }, (__, k) => k).filter((k) => {
    if (k === i) return false;
    const [x, y, a, b] = [
      i % 9,
      Math.floor(i / 9),
      k % 9,
      Math.floor(k / 9),
    ];
    return (
      x === a ||
      y === b ||
      (Math.floor(x / 3) === Math.floor(a / 3) &&
        Math.floor(y / 3) === Math.floor(b / 3))
    );
  }),
);
const seen = (i) => SEEN[i];
function can(list, i) {
  const used = new Set(seen(i).map((k) => list[k]));
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !used.has(n));
}

function solve(list) {
  let best = -1;
  let digits = [];
  for (let i = 0; i < 81; i++) {
    if (list[i]) continue;
    const now = can(list, i);
    if (best < 0 || now.length < digits.length) [best, digits] = [i, now];
  }
  if (best < 0) return list;
  for (const n of digits) {
    const done = solve(list.with(best, n));
    if (done) return done;
  }
  return null;
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const START =
  '53..7....6..195....98....6.8...6...34..8.3..17...2...6.6....28....419..5....8..79';
let cells = [...START].map((c) => (c === '.' ? 0 : Number(c)));
let at = -1;

const SEEN = Array.from({ length: 81 }, (_, i) =>
  Array.from({ length: 81 }, (__, k) => k).filter((k) => {
    if (k === i) return false;
    const [x, y, a, b] = [
      i % 9,
      Math.floor(i / 9),
      k % 9,
      Math.floor(k / 9),
    ];
    return (
      x === a ||
      y === b ||
      (Math.floor(x / 3) === Math.floor(a / 3) &&
        Math.floor(y / 3) === Math.floor(b / 3))
    );
  }),
);
const seen = (i) => SEEN[i];
function can(list, i) {
  const used = new Set(seen(i).map((k) => list[k]));
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !used.has(n));
}

function solve(list) {
  let best = -1;
  let digits = [];
  for (let i = 0; i < 81; i++) {
    if (list[i]) continue;
    const now = can(list, i);
    if (best < 0 || now.length < digits.length) [best, digits] = [i, now];
  }
  if (best < 0) return list;
  for (const n of digits) {
    const done = solve(list.with(best, n));
    if (done) return done;
  }
  return null;
}

function render() {
  $('#grid').innerHTML = cells
    .map((n, i) => {
      const bad = n && seen(i).some((k) => cells[k] === n);
      return \`<button class="\${START[i] !== '.' ? 'fix' : ''} \${i === at ? 'on' : ''} \${bad ? 'bad' : ''}">\${n || ''}</button>\`;
    })
    .join('');
  $('#info').textContent =
    !cells.includes(0) && !document.querySelector('.bad') ? 'Solved!' : '';
}
$('#pad').innerHTML = '123456789✕'
  .split('')
  .map((c) => \`<button>\${c}</button>\`)
  .join('');
$('#grid').addEventListener('click', (event) => {
  at = [...$('#grid').children].indexOf(event.target);
  render();
});
function fill(n) {
  if (at < 0 || START[at] !== '.') return;
  cells[at] = n;
  render();
}
$('#pad').addEventListener('click', (event) =>
  fill(Number(event.target.textContent) || 0),
);
document.addEventListener('keydown', (event) => {
  if (/^[1-9]$/.test(event.key)) fill(Number(event.key));
  if (event.key === 'Backspace') fill(0);
});
$('#solve').addEventListener('click', () => {
  cells =
    solve([...START].map((c) => (c === '.' ? 0 : Number(c)))) ?? cells;
  render();
});
render();`, test: `return jsx({"do":[["x","[document.querySelectorAll('.fix').length, document.querySelectorAll('#pad button').length]"],["click","#grid button:nth-child(1)"],["key","page","9"],["x","cells[0]"],["click","#grid button:nth-child(3)"],["click","#pad button:nth-child(5)"],["x","[cells[2], document.querySelectorAll('.bad').length]"],["key","page","Backspace"],["x","[cells[2], document.querySelectorAll('.bad').length, see('#info')]"],["click","#solve"],["x","[see('#info'), cells.slice(0, 9)]"]]},["[30, 10]","5","[5, 2]","[0, 0, \\"\\"]","[\\"Solved!\\", [5, 3, 4, 6, 7, 8, 9, 1, 2]]"]);` } },
  ],
};
