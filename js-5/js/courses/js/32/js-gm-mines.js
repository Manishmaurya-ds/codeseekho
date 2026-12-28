export default {
  id: 'js-gm-mines',
  title: { en: 'Hidden mines', hi: 'Chhupi mines' },
  blocks: [
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** Fields are numbers (`y × 8 + x`). `around(i)`: the neighbours (up to 8, inside of the field, ascending). `count(i)`: the mines among them. `lay(n, safe)`: puts `n` mines on random different fields, never on `safe` or its neighbours.', hi: '**Step 1.** Fields numbers hain (`y × 8 + x`). `around(i)`: padosi (8 tak, field ke andar, chhote se bade). `count(i)`: unme mines. `lay(n, safe)`: `n` mines random alag fields par, `safe` ya uske padosiyon par kabhi nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #22301f; } body { padding: 18px; color: #e7f0e1; font-family: system-ui, sans-serif; text-align: center; } #field { display: inline-grid; grid-template-columns: repeat(8, 36px); gap: 3px; user-select: none; touch-action: manipulation; } #field button { height: 36px; padding: 0; border: 0; border-radius: 8px; background: #5b7d4e; font-weight: 800; font-size: 16px; } #field .open { background: #d8e5cf; color: #31502a; } #field .n1 { color: #1d4ed8; } #field .n2 { color: #15803d; } #field .n3 { color: #b91c1c; } #field .boom { background: #dc2626; } #again { padding: 11px 22px; margin-top: 16px; border: 0; border-radius: 12px; background: #e7f0e1; font: inherit; }
}
</style>
<p id="info"></p><div id="field"></div><button id="again">New field</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const W = 8;
const H = 8;
let mines = new Set();
let open = new Set();
let flags = new Set();
let over = false;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const W = 8;
const H = 8;
let mines = new Set();
let open = new Set();
let flags = new Set();
let over = false;

function around(i) {
  const [x, y] = [i % W, Math.floor(i / W)];
  const out = [];
  for (let b = y - 1; b <= y + 1; b++) {
    for (let a = x - 1; a <= x + 1; a++) {
      if (a >= 0 && a < W && b >= 0 && b < H && (a !== x || b !== y))
        out.push(b * W + a);
    }
  }
  return out;
}
const count = (i) => around(i).filter((n) => mines.has(n)).length;
function lay(n, safe) {
  const no = new Set([safe, ...around(safe)]);
  mines = new Set();
  while (mines.size < n) {
    const i = Math.floor(Math.random() * W * H);
    if (!no.has(i)) mines.add(i);
  }
}`, test: 'return jsx({"do":[["x","[around(0), around(9).length, around(63), around(15)]"],["x","(() => { lay(10, 0); const ok = [mines.size, [0, 1, 8, 9].some((i) => mines.has(i))]; mines = new Set([1, 8, 20]); return [...ok, count(0), count(9), count(63)]; })()"]]},["[[1, 8, 9], 8, [54, 55, 62], [6, 7, 14, 22, 23]]","[10, false, 2, 2, 0]"]);' } },
    { exercise: { task: { en: '**Step 2.** `reveal(i)`: opens a field; if no mine is around it, all neighbours are opened, too, and so on (**without** recursion that can overflow: a list to work off). Flags and open fields are left out. A mine: `over = true`.', hi: '**Step 2.** `reveal(i)`: field khole; aas-paas mine nahi toh saare padosi bhi, aur aage (**bina** overflow wali recursion: kaam ki list). Flags aur khule chhodo. Mine: `over = true`.' }, html: `<style data-cs>
@layer base {
  html { background: #22301f; } body { padding: 18px; color: #e7f0e1; font-family: system-ui, sans-serif; text-align: center; } #field { display: inline-grid; grid-template-columns: repeat(8, 36px); gap: 3px; user-select: none; touch-action: manipulation; } #field button { height: 36px; padding: 0; border: 0; border-radius: 8px; background: #5b7d4e; font-weight: 800; font-size: 16px; } #field .open { background: #d8e5cf; color: #31502a; } #field .n1 { color: #1d4ed8; } #field .n2 { color: #15803d; } #field .n3 { color: #b91c1c; } #field .boom { background: #dc2626; } #again { padding: 11px 22px; margin-top: 16px; border: 0; border-radius: 12px; background: #e7f0e1; font: inherit; }
}
</style>
<p id="info"></p><div id="field"></div><button id="again">New field</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const W = 8;
const H = 8;
let mines = new Set();
let open = new Set();
let flags = new Set();
let over = false;

function around(i) {
  const [x, y] = [i % W, Math.floor(i / W)];
  const out = [];
  for (let b = y - 1; b <= y + 1; b++) {
    for (let a = x - 1; a <= x + 1; a++) {
      if (a >= 0 && a < W && b >= 0 && b < H && (a !== x || b !== y))
        out.push(b * W + a);
    }
  }
  return out;
}
const count = (i) => around(i).filter((n) => mines.has(n)).length;
function lay(n, safe) {
  const no = new Set([safe, ...around(safe)]);
  mines = new Set();
  while (mines.size < n) {
    const i = Math.floor(Math.random() * W * H);
    if (!no.has(i)) mines.add(i);
  }
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const W = 8;
const H = 8;
let mines = new Set();
let open = new Set();
let flags = new Set();
let over = false;

function around(i) {
  const [x, y] = [i % W, Math.floor(i / W)];
  const out = [];
  for (let b = y - 1; b <= y + 1; b++) {
    for (let a = x - 1; a <= x + 1; a++) {
      if (a >= 0 && a < W && b >= 0 && b < H && (a !== x || b !== y))
        out.push(b * W + a);
    }
  }
  return out;
}
const count = (i) => around(i).filter((n) => mines.has(n)).length;
function lay(n, safe) {
  const no = new Set([safe, ...around(safe)]);
  mines = new Set();
  while (mines.size < n) {
    const i = Math.floor(Math.random() * W * H);
    if (!no.has(i)) mines.add(i);
  }
}

function reveal(i) {
  if (mines.has(i)) {
    over = true;
    open.add(i);
    return;
  }
  const todo = [i];
  while (todo.length) {
    const n = todo.pop();
    if (open.has(n) || flags.has(n)) continue;
    open.add(n);
    if (count(n) === 0) todo.push(...around(n));
  }
}`, test: 'return jsx({"do":[["x","(() => { mines = new Set([16, 17, 18, 19, 20, 21, 22, 23]); open = new Set(); flags = new Set([7]); over = false; reveal(0); return [open.size, open.has(7), open.has(24), over]; })()"],["x","(() => { open = new Set(); reveal(16); const r = over; over = false; return [r, open.size]; })()"]]},["[15, false, false, false]","[true, 1]"]);' } },
    { exercise: { task: { en: '**Step 3.** The page: 64 buttons; a click opens (the **first** click lays 10 mines around it), a right click (`contextmenu`) sets or removes `⚑`. Open: class `open`, number (`n1`, `n2` …) or empty; at the end all mines as `✹` with class `boom`. `#info`: `10 mines` (minus flags), `You win!` when only mines are closed, `Boom!`. `#again` starts anew.', hi: '**Step 3.** Page: 64 buttons; click khole (**pehla** click 10 mines uske gird bichhaye), right click (`contextmenu`) `⚑` lagaye/hataye. Khula: class `open`, number (`n1`, `n2` …) ya khaali; ant mein saari mines `✹` class `boom`. `#info`: `10 mines` (flags ghata ke), sirf mines band ho toh `You win!`, `Boom!`. `#again` naya.' }, html: `<style data-cs>
@layer base {
  html { background: #22301f; } body { padding: 18px; color: #e7f0e1; font-family: system-ui, sans-serif; text-align: center; } #field { display: inline-grid; grid-template-columns: repeat(8, 36px); gap: 3px; user-select: none; touch-action: manipulation; } #field button { height: 36px; padding: 0; border: 0; border-radius: 8px; background: #5b7d4e; font-weight: 800; font-size: 16px; } #field .open { background: #d8e5cf; color: #31502a; } #field .n1 { color: #1d4ed8; } #field .n2 { color: #15803d; } #field .n3 { color: #b91c1c; } #field .boom { background: #dc2626; } #again { padding: 11px 22px; margin-top: 16px; border: 0; border-radius: 12px; background: #e7f0e1; font: inherit; }
}
</style>
<p id="info"></p><div id="field"></div><button id="again">New field</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const W = 8;
const H = 8;
let mines = new Set();
let open = new Set();
let flags = new Set();
let over = false;

function around(i) {
  const [x, y] = [i % W, Math.floor(i / W)];
  const out = [];
  for (let b = y - 1; b <= y + 1; b++) {
    for (let a = x - 1; a <= x + 1; a++) {
      if (a >= 0 && a < W && b >= 0 && b < H && (a !== x || b !== y))
        out.push(b * W + a);
    }
  }
  return out;
}
const count = (i) => around(i).filter((n) => mines.has(n)).length;
function lay(n, safe) {
  const no = new Set([safe, ...around(safe)]);
  mines = new Set();
  while (mines.size < n) {
    const i = Math.floor(Math.random() * W * H);
    if (!no.has(i)) mines.add(i);
  }
}

function reveal(i) {
  if (mines.has(i)) {
    over = true;
    open.add(i);
    return;
  }
  const todo = [i];
  while (todo.length) {
    const n = todo.pop();
    if (open.has(n) || flags.has(n)) continue;
    open.add(n);
    if (count(n) === 0) todo.push(...around(n));
  }
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const W = 8;
const H = 8;
let mines = new Set();
let open = new Set();
let flags = new Set();
let over = false;

function around(i) {
  const [x, y] = [i % W, Math.floor(i / W)];
  const out = [];
  for (let b = y - 1; b <= y + 1; b++) {
    for (let a = x - 1; a <= x + 1; a++) {
      if (a >= 0 && a < W && b >= 0 && b < H && (a !== x || b !== y))
        out.push(b * W + a);
    }
  }
  return out;
}
const count = (i) => around(i).filter((n) => mines.has(n)).length;
function lay(n, safe) {
  const no = new Set([safe, ...around(safe)]);
  mines = new Set();
  while (mines.size < n) {
    const i = Math.floor(Math.random() * W * H);
    if (!no.has(i)) mines.add(i);
  }
}

function reveal(i) {
  if (mines.has(i)) {
    over = true;
    open.add(i);
    return;
  }
  const todo = [i];
  while (todo.length) {
    const n = todo.pop();
    if (open.has(n) || flags.has(n)) continue;
    open.add(n);
    if (count(n) === 0) todo.push(...around(n));
  }
}

function render() {
  const won = !over && mines.size && open.size === W * H - mines.size;
  $('#field').innerHTML = Array.from({ length: W * H }, (_, i) => {
    if (over && mines.has(i)) return '<button class="boom">✹</button>';
    if (flags.has(i)) return '<button>⚑</button>';
    if (!open.has(i)) return '<button></button>';
    return \`<button class="open n\${count(i)}">\${count(i) || ''}</button>\`;
  }).join('');
  $('#info').textContent = over
    ? 'Boom!'
    : won
      ? 'You win!'
      : \`\${10 - flags.size} mines\`;
}
$('#field').addEventListener('click', (event) => {
  const i = [...$('#field').children].indexOf(event.target);
  if (i < 0 || over || flags.has(i)) return;
  if (!mines.size) lay(10, i);
  reveal(i);
  render();
});
$('#field').addEventListener('contextmenu', (event) => {
  event.preventDefault();
  const i = [...$('#field').children].indexOf(event.target);
  if (i < 0 || over || open.has(i)) return;
  if (!flags.delete(i)) flags.add(i);
  render();
});
$('#again').addEventListener('click', () => {
  mines = new Set();
  open = new Set();
  flags = new Set();
  over = false;
  render();
});
render();`, test: `return jsx({"do":[["click","#field button:nth-child(28)"],["x","[mines.size, open.size >= 9, over, see('#info')]"],["click","#again"],["x","(() => { mines = new Set([0, 9]); render(); return true; })()"],["fire","#field button:nth-child(1)","contextmenu"],["x","[see('#info'), document.querySelector('#field button').textContent]"],["click","#field button:nth-child(1)"],["x","over"],["click","#field button:nth-child(64)"],["x","[open.size, document.querySelector('#field button:nth-child(2)').className]"],["click","#field button:nth-child(2)"],["click","#field button:nth-child(9)"],["see","#info"],["click","#field button:nth-child(10)"],["x","[see('#info'), document.querySelectorAll('.boom').length]"]]},["[10, true, false, \\"10 mines\\"]","true","[\\"9 mines\\", \\"⚑\\"]","false","[60, \\"\\"]","\\"You win!\\"","[\\"Boom!\\", 2]"]);` } },
  ],
};
