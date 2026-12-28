export default {
  id: 'js-gm-2048',
  title: { en: 'Slide and double', hi: 'Khiskao aur double karo' },
  blocks: [
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `slide(row)`: everything to the left; equal neighbours join **once** per move: `[2, 2, 2, 2]` → `[4, 4, 0, 0]`. Give `{ row, won }` (`won` = sum of the new joined numbers).', hi: '**Step 1.** `slide(row)`: sab baayein; barabar padosi har move mein **ek baar** judein: `[2, 2, 2, 2]` → `[4, 4, 0, 0]`. `{ row, won }` do (`won` = naye jude numbers ka jod).' }, html: `<style data-cs>
@layer base {
  html { background: #faf3e8; } body { max-width: 330px; margin: auto; padding: 18px; color: #4b3b2a; font-family: ui-rounded, system-ui, sans-serif; } .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; } #points { font-size: 32px; } #again { padding: 10px 20px; border: 0; border-radius: 12px; background: #4b3b2a; color: white; font: inherit; } #grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 8px; border-radius: 18px; background: #dccbb4; touch-action: none; } #grid div { display: grid; place-items: center; aspect-ratio: 1; border-radius: 12px; background: hsl(calc(40 - var(--n) * 4) 85% calc(92% - var(--n) * 4.5%)); font-size: 26px; font-weight: 800; } #grid div:empty { background: #ffffff55; } #grid .dark { color: white; }
}
</style>
<div class="top"><b id="points">0</b><button id="again">New</button></div><div id="grid"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let grid = [
  [0, 0, 0, 0],
  [0, 2, 0, 0],
  [0, 0, 2, 0],
  [0, 0, 0, 0],
];
let points = 0;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let grid = [
  [0, 0, 0, 0],
  [0, 2, 0, 0],
  [0, 0, 2, 0],
  [0, 0, 0, 0],
];
let points = 0;

function slide(row) {
  const list = row.filter(Boolean);
  const out = [];
  let won = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i] === list[i + 1]) {
      out.push(list[i] * 2);
      won += list[i] * 2;
      i++;
    } else out.push(list[i]);
  }
  while (out.length < row.length) out.push(0);
  return { row: out, won };
}`, test: 'return jsx({"do":[["x","[[2, 2, 2, 2], [0, 4, 0, 4], [2, 2, 4, 0], [2, 4, 2, 4]].map(slide)"]]},["[{ row: [4, 4, 0, 0], won: 8 }, { row: [8, 0, 0, 0], won: 8 }, { row: [4, 4, 0, 0], won: 4 }, { row: [2, 4, 2, 4], won: 0 }]"]);' } },
    { exercise: { task: { en: '**Step 2.** `move(grid, side)` with `left`, `right`, `up`, `down`: turn the grid so that you can use `slide`, and turn it back: `{ grid, won, changed }` (`changed` false if nothing moved). The old grid stays.', hi: '**Step 2.** `move(grid, side)`, `left`, `right`, `up`, `down`: grid ghumao ki `slide` chale, phir wapas: `{ grid, won, changed }` (kuch na hile toh `changed` false). Purana grid wahi.' }, html: `<style data-cs>
@layer base {
  html { background: #faf3e8; } body { max-width: 330px; margin: auto; padding: 18px; color: #4b3b2a; font-family: ui-rounded, system-ui, sans-serif; } .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; } #points { font-size: 32px; } #again { padding: 10px 20px; border: 0; border-radius: 12px; background: #4b3b2a; color: white; font: inherit; } #grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 8px; border-radius: 18px; background: #dccbb4; touch-action: none; } #grid div { display: grid; place-items: center; aspect-ratio: 1; border-radius: 12px; background: hsl(calc(40 - var(--n) * 4) 85% calc(92% - var(--n) * 4.5%)); font-size: 26px; font-weight: 800; } #grid div:empty { background: #ffffff55; } #grid .dark { color: white; }
}
</style>
<div class="top"><b id="points">0</b><button id="again">New</button></div><div id="grid"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let grid = [
  [0, 0, 0, 0],
  [0, 2, 0, 0],
  [0, 0, 2, 0],
  [0, 0, 0, 0],
];
let points = 0;

function slide(row) {
  const list = row.filter(Boolean);
  const out = [];
  let won = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i] === list[i + 1]) {
      out.push(list[i] * 2);
      won += list[i] * 2;
      i++;
    } else out.push(list[i]);
  }
  while (out.length < row.length) out.push(0);
  return { row: out, won };
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let grid = [
  [0, 0, 0, 0],
  [0, 2, 0, 0],
  [0, 0, 2, 0],
  [0, 0, 0, 0],
];
let points = 0;

function slide(row) {
  const list = row.filter(Boolean);
  const out = [];
  let won = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i] === list[i + 1]) {
      out.push(list[i] * 2);
      won += list[i] * 2;
      i++;
    } else out.push(list[i]);
  }
  while (out.length < row.length) out.push(0);
  return { row: out, won };
}

const flip = (g) => g.map((r) => r.toReversed());
const swap = (g) => g[0].map((_, x) => g.map((r) => r[x]));
function move(old, side) {
  const there = {
    left: (g) => g,
    right: flip,
    up: swap,
    down: (g) => flip(swap(g)),
  }[side];
  const back = {
    left: (g) => g,
    right: flip,
    up: swap,
    down: (g) => swap(flip(g)),
  }[side];
  const rows = there(old).map(slide);
  const next = back(rows.map((r) => r.row));
  return {
    grid: next,
    won: rows.reduce((s, r) => s + r.won, 0),
    changed: String(next) !== String(old),
  };
}`, test: `return jsx({"do":[["x","(() => { const g = [[2, 0, 0, 2], [0, 4, 0, 0], [2, 0, 0, 0], [0, 0, 0, 0]]; return [move(g, 'left'), move(g, 'right').grid[0], move(g, 'up').grid[0], move(g, 'down').grid[3], move([[2, 0], [4, 0]], 'left').changed, g[0]]; })()"]]},[["[{ grid: [[4, 0, 0, 0], [4, 0, 0, 0], [2, 0, 0, 0], [0, 0, 0, 0]], won: 4, changed: true }, [0, 0, 0, 4], [4, 4, 0, 2], [4, 4, 0, 2], false, [2, 0, 0, 2]]","[{ changed: true, grid: [[4, 0, 0, 0], [4, 0, 0, 0], [2, 0, 0, 0], [0, 0, 0, 0]], won: 4 }, [0, 0, 0, 4], [4, 4, 0, 2], [4, 4, 0, 2], false, [2, 0, 0, 2]]"]]);` } },
    { exercise: { task: { en: '**Step 3.** `render()`: 16 `<div style="--n: 1">2</div>` (`--n` = the power of two, 2 → 1; class `dark` from 64 on; 0 = empty), `#points`. The arrow keys and swiping (`pointerdown`/`pointerup`, at least 30 px, the longer direction) move; after a real move a 2 comes on a random free place. No move possible: `#info` says `Game over`. `#again` begins with two 2s.', hi: '**Step 3.** `render()`: 16 `<div style="--n: 1">2</div>` (`--n` = 2 ki power, 2 → 1; 64 se class `dark`; 0 = khaali), `#points`. Arrow keys aur swipe (`pointerdown`/`pointerup`, kam se kam 30 px, lambi direction) chalayein; asli move ke baad random khaali jagah par 2. Koi move nahi: `#info` `Game over`. `#again` do 2 se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #faf3e8; } body { max-width: 330px; margin: auto; padding: 18px; color: #4b3b2a; font-family: ui-rounded, system-ui, sans-serif; } .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; } #points { font-size: 32px; } #again { padding: 10px 20px; border: 0; border-radius: 12px; background: #4b3b2a; color: white; font: inherit; } #grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 8px; border-radius: 18px; background: #dccbb4; touch-action: none; } #grid div { display: grid; place-items: center; aspect-ratio: 1; border-radius: 12px; background: hsl(calc(40 - var(--n) * 4) 85% calc(92% - var(--n) * 4.5%)); font-size: 26px; font-weight: 800; } #grid div:empty { background: #ffffff55; } #grid .dark { color: white; }
}
</style>
<div class="top"><b id="points">0</b><button id="again">New</button></div><div id="grid"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
let grid = [
  [0, 0, 0, 0],
  [0, 2, 0, 0],
  [0, 0, 2, 0],
  [0, 0, 0, 0],
];
let points = 0;

function slide(row) {
  const list = row.filter(Boolean);
  const out = [];
  let won = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i] === list[i + 1]) {
      out.push(list[i] * 2);
      won += list[i] * 2;
      i++;
    } else out.push(list[i]);
  }
  while (out.length < row.length) out.push(0);
  return { row: out, won };
}

const flip = (g) => g.map((r) => r.toReversed());
const swap = (g) => g[0].map((_, x) => g.map((r) => r[x]));
function move(old, side) {
  const there = {
    left: (g) => g,
    right: flip,
    up: swap,
    down: (g) => flip(swap(g)),
  }[side];
  const back = {
    left: (g) => g,
    right: flip,
    up: swap,
    down: (g) => swap(flip(g)),
  }[side];
  const rows = there(old).map(slide);
  const next = back(rows.map((r) => r.row));
  return {
    grid: next,
    won: rows.reduce((s, r) => s + r.won, 0),
    changed: String(next) !== String(old),
  };
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let grid = [
  [0, 0, 0, 0],
  [0, 2, 0, 0],
  [0, 0, 2, 0],
  [0, 0, 0, 0],
];
let points = 0;

function slide(row) {
  const list = row.filter(Boolean);
  const out = [];
  let won = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i] === list[i + 1]) {
      out.push(list[i] * 2);
      won += list[i] * 2;
      i++;
    } else out.push(list[i]);
  }
  while (out.length < row.length) out.push(0);
  return { row: out, won };
}

const flip = (g) => g.map((r) => r.toReversed());
const swap = (g) => g[0].map((_, x) => g.map((r) => r[x]));
function move(old, side) {
  const there = {
    left: (g) => g,
    right: flip,
    up: swap,
    down: (g) => flip(swap(g)),
  }[side];
  const back = {
    left: (g) => g,
    right: flip,
    up: swap,
    down: (g) => swap(flip(g)),
  }[side];
  const rows = there(old).map(slide);
  const next = back(rows.map((r) => r.row));
  return {
    grid: next,
    won: rows.reduce((s, r) => s + r.won, 0),
    changed: String(next) !== String(old),
  };
}

function render() {
  $('#grid').innerHTML = grid
    .flat()
    .map((n) =>
      n
        ? \`<div style="--n: \${Math.log2(n)}" class="\${n >= 64 ? 'dark' : ''}">\${n}</div>\`
        : '<div></div>',
    )
    .join('');
  $('#points').textContent = points;
  const stuck = ['left', 'right', 'up', 'down'].every(
    (s) => !move(grid, s).changed,
  );
  $('#info').textContent = stuck ? 'Game over' : '';
}
function drop() {
  const free = grid.flatMap((r, y) =>
    r.flatMap((n, x) => (n ? [] : [[x, y]])),
  );
  const [x, y] = free[Math.floor(Math.random() * free.length)];
  grid[y][x] = 2;
}
function go(side) {
  const next = move(grid, side);
  if (!next.changed) return;
  grid = next.grid;
  points += next.won;
  drop();
  render();
}
document.addEventListener('keydown', (event) => {
  if (!event.key.startsWith('Arrow')) return;
  event.preventDefault();
  go(event.key.slice(5).toLowerCase());
});
let start;
$('#grid').addEventListener('pointerdown', (event) => {
  start = [event.clientX, event.clientY];
});
document.addEventListener('pointerup', (event) => {
  if (!start) return;
  const [dx, dy] = [event.clientX - start[0], event.clientY - start[1]];
  start = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 30) return;
  go(
    Math.abs(dx) > Math.abs(dy)
      ? dx > 0
        ? 'right'
        : 'left'
      : dy > 0
        ? 'down'
        : 'up',
  );
});
$('#again').addEventListener('click', () => {
  grid = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
  points = 0;
  drop();
  drop();
  render();
});
render();`, test: `return jsx({"do":[["x","(() => { grid = [[2, 2, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 64]]; render(); return [document.querySelectorAll('.dark').length, document.querySelector('#grid div').style.getPropertyValue('--n')]; })()"],["key","page","ArrowLeft"],["x","[grid[0][0], see('#points'), grid.flat().filter(Boolean).length]"],["drag","#grid","90,10"],["x","[grid.flat().reduce((a, n) => a + n, 0), grid[0][3] >= 4]"],["x","(() => { grid = [[2, 4, 2, 4], [4, 2, 4, 2], [2, 4, 2, 4], [4, 2, 4, 2]]; render(); return see('#info'); })()"],["click","#again"],["x","[grid.flat().filter(Boolean).length, see('#points'), see('#info')]"]]},["[1, \\"1\\"]","[4, \\"4\\", 3]","[72, true]","\\"Game over\\"","[2, \\"0\\", \\"\\"]"]);` } },
  ],
};
