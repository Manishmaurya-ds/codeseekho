export default {
  id: 'js-pj-dash-1',
  title: { en: 'Dashboards: shop, hospital, school', hi: 'Dashboards: dukaan, hospital, school' },
  blocks: [
    { en: 'The first page a boss opens in the morning. Tiles with **three numbers that matter**, a chart, a table. The art is not the drawing but the question: which number tells the truth?', hi: 'Boss subah sabse pehle yahi page kholta hai. **Teen zaroori numbers** ki tiles, chart, table. Kala draw karne mein nahi, sawaal mein: kaunsa number sach bataata hai?' },
    { h: { en: 'Shop sales', hi: 'Dukaan ki bikri' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Sales` = sum of pieces × price as `₹2,535`; `Pieces`; `Best` = the product with the highest sales. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Sales` = pieces × price ka jod `₹2,535`; `Pieces`; `Best` = sabse zyada sales wala product. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; } .tiles div { padding: 13px 12px; border-radius: 14px; background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 20px; } .tiles div:first-child { background: var(--accent); } .tiles div:first-child * { color: var(--on); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 16px; border-radius: 99px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Shop sales</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', product: 'Tea', pieces: 12, price: 20 },
  { day: 'Mon', product: 'Cake', pieces: 5, price: 60 },
  { day: 'Tue', product: 'Tea', pieces: 20, price: 20 },
  { day: 'Tue', product: 'Juice', pieces: 8, price: 45 },
  { day: 'Wed', product: 'Cake', pieces: 9, price: 60 },
  { day: 'Wed', product: 'Tea', pieces: 6, price: 20 },
  { day: 'Thu', product: 'Juice', pieces: 15, price: 45 },
  { day: 'Thu', product: 'Tea', pieces: 18, price: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', product: 'Tea', pieces: 12, price: 20 },
  { day: 'Mon', product: 'Cake', pieces: 5, price: 60 },
  { day: 'Tue', product: 'Tea', pieces: 20, price: 20 },
  { day: 'Tue', product: 'Juice', pieces: 8, price: 45 },
  { day: 'Wed', product: 'Cake', pieces: 9, price: 60 },
  { day: 'Wed', product: 'Tea', pieces: 6, price: 20 },
  { day: 'Thu', product: 'Juice', pieces: 15, price: 45 },
  { day: 'Thu', product: 'Tea', pieces: 18, price: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = rows.reduce((s, r) => s + r.pieces * r.price, 0);
  const by = {};
  for (const r of rows)
    by[r.product] = (by[r.product] ?? 0) + r.pieces * r.price;
  return [
    ['Sales', \`₹\${sum.toLocaleString('en-IN')}\`],
    ['Pieces', String(rows.reduce((s, r) => s + r.pieces, 0))],
    ['Best', Object.entries(by).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '–'],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.day === 'Tue'))"],["x","numbers([]).length"]]},["[[\\"Sales\\", \\"₹2,995\\"], [\\"Pieces\\", \\"93\\"], [\\"Best\\", \\"Tea\\"]]","[[\\"Sales\\", \\"₹760\\"], [\\"Pieces\\", \\"28\\"], [\\"Best\\", \\"Tea\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `day` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `product` the sum of `pieces × price`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `day` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `product` ka `pieces × price` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; } .tiles div { padding: 13px 12px; border-radius: 14px; background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 20px; } .tiles div:first-child { background: var(--accent); } .tiles div:first-child * { color: var(--on); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 16px; border-radius: 99px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Shop sales</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', product: 'Tea', pieces: 12, price: 20 },
  { day: 'Mon', product: 'Cake', pieces: 5, price: 60 },
  { day: 'Tue', product: 'Tea', pieces: 20, price: 20 },
  { day: 'Tue', product: 'Juice', pieces: 8, price: 45 },
  { day: 'Wed', product: 'Cake', pieces: 9, price: 60 },
  { day: 'Wed', product: 'Tea', pieces: 6, price: 20 },
  { day: 'Thu', product: 'Juice', pieces: 15, price: 45 },
  { day: 'Thu', product: 'Tea', pieces: 18, price: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = rows.reduce((s, r) => s + r.pieces * r.price, 0);
  const by = {};
  for (const r of rows)
    by[r.product] = (by[r.product] ?? 0) + r.pieces * r.price;
  return [
    ['Sales', \`₹\${sum.toLocaleString('en-IN')}\`],
    ['Pieces', String(rows.reduce((s, r) => s + r.pieces, 0))],
    ['Best', Object.entries(by).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '–'],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', product: 'Tea', pieces: 12, price: 20 },
  { day: 'Mon', product: 'Cake', pieces: 5, price: 60 },
  { day: 'Tue', product: 'Tea', pieces: 20, price: 20 },
  { day: 'Tue', product: 'Juice', pieces: 8, price: 45 },
  { day: 'Wed', product: 'Cake', pieces: 9, price: 60 },
  { day: 'Wed', product: 'Tea', pieces: 6, price: 20 },
  { day: 'Thu', product: 'Juice', pieces: 15, price: 45 },
  { day: 'Thu', product: 'Tea', pieces: 18, price: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = rows.reduce((s, r) => s + r.pieces * r.price, 0);
  const by = {};
  for (const r of rows)
    by[r.product] = (by[r.product] ?? 0) + r.pieces * r.price;
  return [
    ['Sales', \`₹\${sum.toLocaleString('en-IN')}\`],
    ['Pieces', String(rows.reduce((s, r) => s + r.pieces, 0))],
    ['Best', Object.entries(by).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '–'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.day))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.day) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.product}\`] =
      (sums[\` \${r.product}\`] ?? 0) + r.pieces * r.price;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","Tue"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"Mon\\", \\"Tue\\", \\"Wed\\", \\"Thu\\"], [\\"₹2,995\\", \\"93\\", \\"Tea\\"], [\\"Tea\\", \\"Juice\\", \\"Cake\\"], [\\"1120\\", \\"1035\\", \\"840\\"]]","[\\"100%\\", \\"92%\\", \\"75%\\"]","[[\\"₹760\\", \\"28\\", \\"Tea\\"], [\\"400\\", \\"360\\"]]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>day</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>day</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; } .tiles div { padding: 13px 12px; border-radius: 14px; background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 20px; } .tiles div:first-child { background: var(--accent); } .tiles div:first-child * { color: var(--on); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 16px; border-radius: 99px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Shop sales</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', product: 'Tea', pieces: 12, price: 20 },
  { day: 'Mon', product: 'Cake', pieces: 5, price: 60 },
  { day: 'Tue', product: 'Tea', pieces: 20, price: 20 },
  { day: 'Tue', product: 'Juice', pieces: 8, price: 45 },
  { day: 'Wed', product: 'Cake', pieces: 9, price: 60 },
  { day: 'Wed', product: 'Tea', pieces: 6, price: 20 },
  { day: 'Thu', product: 'Juice', pieces: 15, price: 45 },
  { day: 'Thu', product: 'Tea', pieces: 18, price: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = rows.reduce((s, r) => s + r.pieces * r.price, 0);
  const by = {};
  for (const r of rows)
    by[r.product] = (by[r.product] ?? 0) + r.pieces * r.price;
  return [
    ['Sales', \`₹\${sum.toLocaleString('en-IN')}\`],
    ['Pieces', String(rows.reduce((s, r) => s + r.pieces, 0))],
    ['Best', Object.entries(by).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '–'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.day))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.day) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.product}\`] =
      (sums[\` \${r.product}\`] ?? 0) + r.pieces * r.price;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', product: 'Tea', pieces: 12, price: 20 },
  { day: 'Mon', product: 'Cake', pieces: 5, price: 60 },
  { day: 'Tue', product: 'Tea', pieces: 20, price: 20 },
  { day: 'Tue', product: 'Juice', pieces: 8, price: 45 },
  { day: 'Wed', product: 'Cake', pieces: 9, price: 60 },
  { day: 'Wed', product: 'Tea', pieces: 6, price: 20 },
  { day: 'Thu', product: 'Juice', pieces: 15, price: 45 },
  { day: 'Thu', product: 'Tea', pieces: 18, price: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = rows.reduce((s, r) => s + r.pieces * r.price, 0);
  const by = {};
  for (const r of rows)
    by[r.product] = (by[r.product] ?? 0) + r.pieces * r.price;
  return [
    ['Sales', \`₹\${sum.toLocaleString('en-IN')}\`],
    ['Pieces', String(rows.reduce((s, r) => s + r.pieces, 0))],
    ['Best', Object.entries(by).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '–'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.day))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.day) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.product}\`] =
      (sums[\` \${r.product}\`] ?? 0) + r.pieces * r.price;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

const COLUMNS = Object.keys(ROWS[0]);
function table() {
  const { by, down } = sort;
  $('thead tr').innerHTML = COLUMNS.map(
    (c) =>
      \`<th\${c === by ? \` aria-sort="\${down ? 'descending' : 'ascending'}"\` : ''}><button>\${c}</button></th>\`,
  ).join('');
  const rows = chosen();
  if (by)
    rows.sort(
      (a, b) =>
        (typeof a[by] === 'number'
          ? a[by] - b[by]
          : a[by].localeCompare(b[by])) * (down ? -1 : 1),
    );
  $('tbody').innerHTML = rows
    .map(
      (r) => \`<tr>\${COLUMNS.map((c) => \`<td>\${r[c]}</td>\`).join('')}</tr>\`,
    )
    .join('');
}
$('thead').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const by = event.target.textContent;
  sort = { by, down: sort.by === by && !sort.down };
  table();
});
$('#filter').addEventListener('change', table);
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(3) button"],["x","[see('tbody td:nth-child(3)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(3) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","Tue"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"day\\", \\"product\\", \\"pieces\\", \\"price\\"], [\\"Mon\\", \\"Tea\\", \\"12\\", \\"20\\"], 8]","[[\\"5\\", \\"6\\", \\"8\\", \\"9\\", \\"12\\", \\"15\\", \\"18\\", \\"20\\"], \\"ascending\\"]","[[\\"Tue\\", \\"Thu\\", \\"Thu\\", \\"Mon\\", \\"Wed\\", \\"Tue\\", \\"Wed\\", \\"Mon\\"], \\"descending\\"]","2"]);` } },
    { h: { en: 'Hospital day', hi: 'Hospital ka din' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Average wait` in minutes (rounded, `32 min`); `Over 30 min` as percent of the patients (rounded, `38%`); `Longest stay` `8 days`. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Average wait` minutes (round, `32 min`); `Over 30 min` patients ka percent (round, `38%`); `Longest stay` `8 days`. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: flex; justify-content: space-between; padding: 16px 18px; border-radius: 6px; border-left: 6px solid var(--accent); background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 21px; }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 10px; border-radius: 2px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Hospital day</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { ward: 'A', patient: 1, wait: 10, stay: 2 },
  { ward: 'A', patient: 2, wait: 35, stay: 5 },
  { ward: 'B', patient: 3, wait: 55, stay: 1 },
  { ward: 'B', patient: 4, wait: 20, stay: 8 },
  { ward: 'C', patient: 5, wait: 5, stay: 3 },
  { ward: 'C', patient: 6, wait: 90, stay: 2 },
  { ward: 'A', patient: 7, wait: 25, stay: 4 },
  { ward: 'B', patient: 8, wait: 15, stay: 6 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { ward: 'A', patient: 1, wait: 10, stay: 2 },
  { ward: 'A', patient: 2, wait: 35, stay: 5 },
  { ward: 'B', patient: 3, wait: 55, stay: 1 },
  { ward: 'B', patient: 4, wait: 20, stay: 8 },
  { ward: 'C', patient: 5, wait: 5, stay: 3 },
  { ward: 'C', patient: 6, wait: 90, stay: 2 },
  { ward: 'A', patient: 7, wait: 25, stay: 4 },
  { ward: 'B', patient: 8, wait: 15, stay: 6 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const n = rows.length || 1;
  return [
    [
      'Average wait',
      \`\${Math.round(rows.reduce((s, r) => s + r.wait, 0) / n)} min\`,
    ],
    [
      'Over 30 min',
      \`\${Math.round((rows.filter((r) => r.wait > 30).length / n) * 100)}%\`,
    ],
    ['Longest stay', \`\${Math.max(0, ...rows.map((r) => r.stay))} days\`],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.ward === 'B'))"],["x","numbers([]).length"]]},["[[\\"Average wait\\", \\"32 min\\"], [\\"Over 30 min\\", \\"38%\\"], [\\"Longest stay\\", \\"8 days\\"]]","[[\\"Average wait\\", \\"30 min\\"], [\\"Over 30 min\\", \\"33%\\"], [\\"Longest stay\\", \\"8 days\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `ward` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `ward` the sum of `wait`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `ward` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `ward` ka `wait` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: flex; justify-content: space-between; padding: 16px 18px; border-radius: 6px; border-left: 6px solid var(--accent); background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 21px; }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 10px; border-radius: 2px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Hospital day</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { ward: 'A', patient: 1, wait: 10, stay: 2 },
  { ward: 'A', patient: 2, wait: 35, stay: 5 },
  { ward: 'B', patient: 3, wait: 55, stay: 1 },
  { ward: 'B', patient: 4, wait: 20, stay: 8 },
  { ward: 'C', patient: 5, wait: 5, stay: 3 },
  { ward: 'C', patient: 6, wait: 90, stay: 2 },
  { ward: 'A', patient: 7, wait: 25, stay: 4 },
  { ward: 'B', patient: 8, wait: 15, stay: 6 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const n = rows.length || 1;
  return [
    [
      'Average wait',
      \`\${Math.round(rows.reduce((s, r) => s + r.wait, 0) / n)} min\`,
    ],
    [
      'Over 30 min',
      \`\${Math.round((rows.filter((r) => r.wait > 30).length / n) * 100)}%\`,
    ],
    ['Longest stay', \`\${Math.max(0, ...rows.map((r) => r.stay))} days\`],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { ward: 'A', patient: 1, wait: 10, stay: 2 },
  { ward: 'A', patient: 2, wait: 35, stay: 5 },
  { ward: 'B', patient: 3, wait: 55, stay: 1 },
  { ward: 'B', patient: 4, wait: 20, stay: 8 },
  { ward: 'C', patient: 5, wait: 5, stay: 3 },
  { ward: 'C', patient: 6, wait: 90, stay: 2 },
  { ward: 'A', patient: 7, wait: 25, stay: 4 },
  { ward: 'B', patient: 8, wait: 15, stay: 6 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const n = rows.length || 1;
  return [
    [
      'Average wait',
      \`\${Math.round(rows.reduce((s, r) => s + r.wait, 0) / n)} min\`,
    ],
    [
      'Over 30 min',
      \`\${Math.round((rows.filter((r) => r.wait > 30).length / n) * 100)}%\`,
    ],
    ['Longest stay', \`\${Math.max(0, ...rows.map((r) => r.stay))} days\`],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.ward))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.ward) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.ward}\`] = (sums[\` \${r.ward}\`] ?? 0) + r.wait;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","B"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"A\\", \\"B\\", \\"C\\"], [\\"32 min\\", \\"38%\\", \\"8 days\\"], [\\"C\\", \\"B\\", \\"A\\"], [\\"95\\", \\"90\\", \\"70\\"]]","[\\"100%\\", \\"95%\\", \\"74%\\"]","[[\\"30 min\\", \\"33%\\", \\"8 days\\"], \\"90\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>ward</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>ward</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: flex; justify-content: space-between; padding: 16px 18px; border-radius: 6px; border-left: 6px solid var(--accent); background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 21px; }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 10px; border-radius: 2px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Hospital day</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { ward: 'A', patient: 1, wait: 10, stay: 2 },
  { ward: 'A', patient: 2, wait: 35, stay: 5 },
  { ward: 'B', patient: 3, wait: 55, stay: 1 },
  { ward: 'B', patient: 4, wait: 20, stay: 8 },
  { ward: 'C', patient: 5, wait: 5, stay: 3 },
  { ward: 'C', patient: 6, wait: 90, stay: 2 },
  { ward: 'A', patient: 7, wait: 25, stay: 4 },
  { ward: 'B', patient: 8, wait: 15, stay: 6 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const n = rows.length || 1;
  return [
    [
      'Average wait',
      \`\${Math.round(rows.reduce((s, r) => s + r.wait, 0) / n)} min\`,
    ],
    [
      'Over 30 min',
      \`\${Math.round((rows.filter((r) => r.wait > 30).length / n) * 100)}%\`,
    ],
    ['Longest stay', \`\${Math.max(0, ...rows.map((r) => r.stay))} days\`],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.ward))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.ward) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.ward}\`] = (sums[\` \${r.ward}\`] ?? 0) + r.wait;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { ward: 'A', patient: 1, wait: 10, stay: 2 },
  { ward: 'A', patient: 2, wait: 35, stay: 5 },
  { ward: 'B', patient: 3, wait: 55, stay: 1 },
  { ward: 'B', patient: 4, wait: 20, stay: 8 },
  { ward: 'C', patient: 5, wait: 5, stay: 3 },
  { ward: 'C', patient: 6, wait: 90, stay: 2 },
  { ward: 'A', patient: 7, wait: 25, stay: 4 },
  { ward: 'B', patient: 8, wait: 15, stay: 6 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const n = rows.length || 1;
  return [
    [
      'Average wait',
      \`\${Math.round(rows.reduce((s, r) => s + r.wait, 0) / n)} min\`,
    ],
    [
      'Over 30 min',
      \`\${Math.round((rows.filter((r) => r.wait > 30).length / n) * 100)}%\`,
    ],
    ['Longest stay', \`\${Math.max(0, ...rows.map((r) => r.stay))} days\`],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.ward))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.ward) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.ward}\`] = (sums[\` \${r.ward}\`] ?? 0) + r.wait;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

const COLUMNS = Object.keys(ROWS[0]);
function table() {
  const { by, down } = sort;
  $('thead tr').innerHTML = COLUMNS.map(
    (c) =>
      \`<th\${c === by ? \` aria-sort="\${down ? 'descending' : 'ascending'}"\` : ''}><button>\${c}</button></th>\`,
  ).join('');
  const rows = chosen();
  if (by)
    rows.sort(
      (a, b) =>
        (typeof a[by] === 'number'
          ? a[by] - b[by]
          : a[by].localeCompare(b[by])) * (down ? -1 : 1),
    );
  $('tbody').innerHTML = rows
    .map(
      (r) => \`<tr>\${COLUMNS.map((c) => \`<td>\${r[c]}</td>\`).join('')}</tr>\`,
    )
    .join('');
}
$('thead').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const by = event.target.textContent;
  sort = { by, down: sort.by === by && !sort.down };
  table();
});
$('#filter').addEventListener('change', table);
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","B"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"ward\\", \\"patient\\", \\"wait\\", \\"stay\\"], [\\"A\\", \\"1\\", \\"10\\", \\"2\\"], 8]","[[\\"1\\", \\"2\\", \\"3\\", \\"4\\", \\"5\\", \\"6\\", \\"7\\", \\"8\\"], \\"ascending\\"]","[[\\"B\\", \\"A\\", \\"C\\", \\"C\\", \\"B\\", \\"B\\", \\"A\\", \\"A\\"], \\"descending\\"]","3"]);` } },
    { h: { en: 'Class results', hi: 'Class ke results' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Average` of the percentages (marks / max), one digit `58.6%`; `Passed` = share of results from 40 % on; `Top` = name of the best single result. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Average` percentages (marks / max) ka, ek digit `58.6%`; `Passed` = 40 % se upar results ka hissa; `Top` = sabse achhe ek result ka naam. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; gap: 1px; border-radius: 18px; background: var(--line); overflow: hidden; } .tiles div { display: flex; justify-content: space-between; align-items: baseline; padding: 11px 16px; background: var(--card); } .tiles small { color: var(--soft); font-size: 15px; } .tiles b { font-size: 21px; color: var(--accent); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 22px; border-radius: 6px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Class results</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { name: 'Asha', subject: 'Maths', marks: 82, max: 100 },
  { name: 'Dev', subject: 'Maths', marks: 41, max: 100 },
  { name: 'Mia', subject: 'Maths', marks: 67, max: 100 },
  { name: 'Asha', subject: 'Physics', marks: 35, max: 50 },
  { name: 'Dev', subject: 'Physics', marks: 22, max: 50 },
  { name: 'Mia', subject: 'Physics', marks: 48, max: 50 },
  { name: 'Ravi', subject: 'Maths', marks: 30, max: 100 },
  { name: 'Ravi', subject: 'Physics', marks: 12, max: 50 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { name: 'Asha', subject: 'Maths', marks: 82, max: 100 },
  { name: 'Dev', subject: 'Maths', marks: 41, max: 100 },
  { name: 'Mia', subject: 'Maths', marks: 67, max: 100 },
  { name: 'Asha', subject: 'Physics', marks: 35, max: 50 },
  { name: 'Dev', subject: 'Physics', marks: 22, max: 50 },
  { name: 'Mia', subject: 'Physics', marks: 48, max: 50 },
  { name: 'Ravi', subject: 'Maths', marks: 30, max: 100 },
  { name: 'Ravi', subject: 'Physics', marks: 12, max: 50 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const p = rows.map((r) => (r.marks / r.max) * 100);
  const n = rows.length || 1;
  const best = rows.toSorted(
    (a, b) => b.marks / b.max - a.marks / a.max,
  )[0];
  return [
    ['Average', \`\${(p.reduce((a, x) => a + x, 0) / n).toFixed(1)}%\`],
    [
      'Passed',
      \`\${Math.round((p.filter((x) => x >= 40).length / n) * 100)}%\`,
    ],
    ['Top', best?.name ?? '–'],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.subject === 'Physics'))"],["x","numbers([]).length"]]},["[[\\"Average\\", \\"56.8%\\"], [\\"Passed\\", \\"75%\\"], [\\"Top\\", \\"Mia\\"]]","[[\\"Average\\", \\"58.5%\\"], [\\"Passed\\", \\"75%\\"], [\\"Top\\", \\"Mia\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `subject` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `name` the sum of `marks / max × 100`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `subject` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `name` ka `marks / max × 100` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; gap: 1px; border-radius: 18px; background: var(--line); overflow: hidden; } .tiles div { display: flex; justify-content: space-between; align-items: baseline; padding: 11px 16px; background: var(--card); } .tiles small { color: var(--soft); font-size: 15px; } .tiles b { font-size: 21px; color: var(--accent); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 22px; border-radius: 6px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Class results</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { name: 'Asha', subject: 'Maths', marks: 82, max: 100 },
  { name: 'Dev', subject: 'Maths', marks: 41, max: 100 },
  { name: 'Mia', subject: 'Maths', marks: 67, max: 100 },
  { name: 'Asha', subject: 'Physics', marks: 35, max: 50 },
  { name: 'Dev', subject: 'Physics', marks: 22, max: 50 },
  { name: 'Mia', subject: 'Physics', marks: 48, max: 50 },
  { name: 'Ravi', subject: 'Maths', marks: 30, max: 100 },
  { name: 'Ravi', subject: 'Physics', marks: 12, max: 50 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const p = rows.map((r) => (r.marks / r.max) * 100);
  const n = rows.length || 1;
  const best = rows.toSorted(
    (a, b) => b.marks / b.max - a.marks / a.max,
  )[0];
  return [
    ['Average', \`\${(p.reduce((a, x) => a + x, 0) / n).toFixed(1)}%\`],
    [
      'Passed',
      \`\${Math.round((p.filter((x) => x >= 40).length / n) * 100)}%\`,
    ],
    ['Top', best?.name ?? '–'],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { name: 'Asha', subject: 'Maths', marks: 82, max: 100 },
  { name: 'Dev', subject: 'Maths', marks: 41, max: 100 },
  { name: 'Mia', subject: 'Maths', marks: 67, max: 100 },
  { name: 'Asha', subject: 'Physics', marks: 35, max: 50 },
  { name: 'Dev', subject: 'Physics', marks: 22, max: 50 },
  { name: 'Mia', subject: 'Physics', marks: 48, max: 50 },
  { name: 'Ravi', subject: 'Maths', marks: 30, max: 100 },
  { name: 'Ravi', subject: 'Physics', marks: 12, max: 50 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const p = rows.map((r) => (r.marks / r.max) * 100);
  const n = rows.length || 1;
  const best = rows.toSorted(
    (a, b) => b.marks / b.max - a.marks / a.max,
  )[0];
  return [
    ['Average', \`\${(p.reduce((a, x) => a + x, 0) / n).toFixed(1)}%\`],
    [
      'Passed',
      \`\${Math.round((p.filter((x) => x >= 40).length / n) * 100)}%\`,
    ],
    ['Top', best?.name ?? '–'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.subject))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.subject) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.name}\`] =
      (sums[\` \${r.name}\`] ?? 0) + (r.marks / r.max) * 100;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","Physics"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"Maths\\", \\"Physics\\"], [\\"56.8%\\", \\"75%\\", \\"Mia\\"], [\\"Mia\\", \\"Asha\\", \\"Dev\\", \\"Ravi\\"], [\\"163\\", \\"152\\", \\"85\\", \\"54\\"]]","[\\"100%\\", \\"93%\\", \\"52%\\", \\"33%\\"]","[[\\"58.5%\\", \\"75%\\", \\"Mia\\"], [\\"96\\", \\"70\\", \\"44\\", \\"24\\"]]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>name</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>name</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; gap: 1px; border-radius: 18px; background: var(--line); overflow: hidden; } .tiles div { display: flex; justify-content: space-between; align-items: baseline; padding: 11px 16px; background: var(--card); } .tiles small { color: var(--soft); font-size: 15px; } .tiles b { font-size: 21px; color: var(--accent); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 22px; border-radius: 6px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Class results</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { name: 'Asha', subject: 'Maths', marks: 82, max: 100 },
  { name: 'Dev', subject: 'Maths', marks: 41, max: 100 },
  { name: 'Mia', subject: 'Maths', marks: 67, max: 100 },
  { name: 'Asha', subject: 'Physics', marks: 35, max: 50 },
  { name: 'Dev', subject: 'Physics', marks: 22, max: 50 },
  { name: 'Mia', subject: 'Physics', marks: 48, max: 50 },
  { name: 'Ravi', subject: 'Maths', marks: 30, max: 100 },
  { name: 'Ravi', subject: 'Physics', marks: 12, max: 50 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const p = rows.map((r) => (r.marks / r.max) * 100);
  const n = rows.length || 1;
  const best = rows.toSorted(
    (a, b) => b.marks / b.max - a.marks / a.max,
  )[0];
  return [
    ['Average', \`\${(p.reduce((a, x) => a + x, 0) / n).toFixed(1)}%\`],
    [
      'Passed',
      \`\${Math.round((p.filter((x) => x >= 40).length / n) * 100)}%\`,
    ],
    ['Top', best?.name ?? '–'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.subject))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.subject) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.name}\`] =
      (sums[\` \${r.name}\`] ?? 0) + (r.marks / r.max) * 100;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { name: 'Asha', subject: 'Maths', marks: 82, max: 100 },
  { name: 'Dev', subject: 'Maths', marks: 41, max: 100 },
  { name: 'Mia', subject: 'Maths', marks: 67, max: 100 },
  { name: 'Asha', subject: 'Physics', marks: 35, max: 50 },
  { name: 'Dev', subject: 'Physics', marks: 22, max: 50 },
  { name: 'Mia', subject: 'Physics', marks: 48, max: 50 },
  { name: 'Ravi', subject: 'Maths', marks: 30, max: 100 },
  { name: 'Ravi', subject: 'Physics', marks: 12, max: 50 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const p = rows.map((r) => (r.marks / r.max) * 100);
  const n = rows.length || 1;
  const best = rows.toSorted(
    (a, b) => b.marks / b.max - a.marks / a.max,
  )[0];
  return [
    ['Average', \`\${(p.reduce((a, x) => a + x, 0) / n).toFixed(1)}%\`],
    [
      'Passed',
      \`\${Math.round((p.filter((x) => x >= 40).length / n) * 100)}%\`,
    ],
    ['Top', best?.name ?? '–'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.subject))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.subject) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.name}\`] =
      (sums[\` \${r.name}\`] ?? 0) + (r.marks / r.max) * 100;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

const COLUMNS = Object.keys(ROWS[0]);
function table() {
  const { by, down } = sort;
  $('thead tr').innerHTML = COLUMNS.map(
    (c) =>
      \`<th\${c === by ? \` aria-sort="\${down ? 'descending' : 'ascending'}"\` : ''}><button>\${c}</button></th>\`,
  ).join('');
  const rows = chosen();
  if (by)
    rows.sort(
      (a, b) =>
        (typeof a[by] === 'number'
          ? a[by] - b[by]
          : a[by].localeCompare(b[by])) * (down ? -1 : 1),
    );
  $('tbody').innerHTML = rows
    .map(
      (r) => \`<tr>\${COLUMNS.map((c) => \`<td>\${r[c]}</td>\`).join('')}</tr>\`,
    )
    .join('');
}
$('thead').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const by = event.target.textContent;
  sort = { by, down: sort.by === by && !sort.down };
  table();
});
$('#filter').addEventListener('change', table);
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(3) button"],["x","[see('tbody td:nth-child(3)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(3) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","Physics"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"name\\", \\"subject\\", \\"marks\\", \\"max\\"], [\\"Asha\\", \\"Maths\\", \\"82\\", \\"100\\"], 8]","[[\\"12\\", \\"22\\", \\"30\\", \\"35\\", \\"41\\", \\"48\\", \\"67\\", \\"82\\"], \\"ascending\\"]","[[\\"Asha\\", \\"Mia\\", \\"Mia\\", \\"Dev\\", \\"Asha\\", \\"Ravi\\", \\"Dev\\", \\"Ravi\\"], \\"descending\\"]","4"]);` } },
    { h: { en: 'Delivery fleet', hi: 'Delivery fleet' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Parcels`; `On time` in percent, one digit; `km per parcel`, two digits. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Parcels`; `On time` percent, ek digit; `km per parcel`, do digits. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; } .tiles div { padding: 13px 12px; border-radius: 14px; background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 20px; } .tiles div:first-child { background: var(--accent); } .tiles div:first-child * { color: var(--on); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 16px; border-radius: 99px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Delivery fleet</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { driver: 'Ravi', parcels: 42, late: 2, km: 61 },
  { driver: 'Zoya', parcels: 38, late: 0, km: 55 },
  { driver: 'Om', parcels: 51, late: 9, km: 80 },
  { driver: 'Lina', parcels: 29, late: 1, km: 33 },
  { driver: 'Imran', parcels: 44, late: 4, km: 72 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { driver: 'Ravi', parcels: 42, late: 2, km: 61 },
  { driver: 'Zoya', parcels: 38, late: 0, km: 55 },
  { driver: 'Om', parcels: 51, late: 9, km: 80 },
  { driver: 'Lina', parcels: 29, late: 1, km: 33 },
  { driver: 'Imran', parcels: 44, late: 4, km: 72 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    ['Parcels', String(sum('parcels'))],
    [
      'On time',
      \`\${((1 - sum('late') / (sum('parcels') || 1)) * 100).toFixed(1)}%\`,
    ],
    ['km per parcel', (sum('km') / (sum('parcels') || 1)).toFixed(2)],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.driver === 'Zoya'))"],["x","numbers([]).length"]]},["[[\\"Parcels\\", \\"204\\"], [\\"On time\\", \\"92.2%\\"], [\\"km per parcel\\", \\"1.48\\"]]","[[\\"Parcels\\", \\"38\\"], [\\"On time\\", \\"100.0%\\"], [\\"km per parcel\\", \\"1.45\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `driver` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `driver` the sum of `parcels`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `driver` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `driver` ka `parcels` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; } .tiles div { padding: 13px 12px; border-radius: 14px; background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 20px; } .tiles div:first-child { background: var(--accent); } .tiles div:first-child * { color: var(--on); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 16px; border-radius: 99px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Delivery fleet</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { driver: 'Ravi', parcels: 42, late: 2, km: 61 },
  { driver: 'Zoya', parcels: 38, late: 0, km: 55 },
  { driver: 'Om', parcels: 51, late: 9, km: 80 },
  { driver: 'Lina', parcels: 29, late: 1, km: 33 },
  { driver: 'Imran', parcels: 44, late: 4, km: 72 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    ['Parcels', String(sum('parcels'))],
    [
      'On time',
      \`\${((1 - sum('late') / (sum('parcels') || 1)) * 100).toFixed(1)}%\`,
    ],
    ['km per parcel', (sum('km') / (sum('parcels') || 1)).toFixed(2)],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { driver: 'Ravi', parcels: 42, late: 2, km: 61 },
  { driver: 'Zoya', parcels: 38, late: 0, km: 55 },
  { driver: 'Om', parcels: 51, late: 9, km: 80 },
  { driver: 'Lina', parcels: 29, late: 1, km: 33 },
  { driver: 'Imran', parcels: 44, late: 4, km: 72 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    ['Parcels', String(sum('parcels'))],
    [
      'On time',
      \`\${((1 - sum('late') / (sum('parcels') || 1)) * 100).toFixed(1)}%\`,
    ],
    ['km per parcel', (sum('km') / (sum('parcels') || 1)).toFixed(2)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.driver))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.driver) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.driver}\`] = (sums[\` \${r.driver}\`] ?? 0) + r.parcels;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","Zoya"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"Ravi\\", \\"Zoya\\", \\"Om\\", \\"Lina\\", \\"Imran\\"], [\\"204\\", \\"92.2%\\", \\"1.48\\"], [\\"Om\\", \\"Imran\\", \\"Ravi\\", \\"Zoya\\", \\"Lina\\"], [\\"51\\", \\"44\\", \\"42\\", \\"38\\", \\"29\\"]]","[\\"100%\\", \\"86%\\", \\"82%\\", \\"75%\\", \\"57%\\"]","[[\\"38\\", \\"100.0%\\", \\"1.45\\"], \\"38\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>driver</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>driver</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; } .tiles div { padding: 13px 12px; border-radius: 14px; background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 20px; } .tiles div:first-child { background: var(--accent); } .tiles div:first-child * { color: var(--on); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 16px; border-radius: 99px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Delivery fleet</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { driver: 'Ravi', parcels: 42, late: 2, km: 61 },
  { driver: 'Zoya', parcels: 38, late: 0, km: 55 },
  { driver: 'Om', parcels: 51, late: 9, km: 80 },
  { driver: 'Lina', parcels: 29, late: 1, km: 33 },
  { driver: 'Imran', parcels: 44, late: 4, km: 72 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    ['Parcels', String(sum('parcels'))],
    [
      'On time',
      \`\${((1 - sum('late') / (sum('parcels') || 1)) * 100).toFixed(1)}%\`,
    ],
    ['km per parcel', (sum('km') / (sum('parcels') || 1)).toFixed(2)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.driver))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.driver) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.driver}\`] = (sums[\` \${r.driver}\`] ?? 0) + r.parcels;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { driver: 'Ravi', parcels: 42, late: 2, km: 61 },
  { driver: 'Zoya', parcels: 38, late: 0, km: 55 },
  { driver: 'Om', parcels: 51, late: 9, km: 80 },
  { driver: 'Lina', parcels: 29, late: 1, km: 33 },
  { driver: 'Imran', parcels: 44, late: 4, km: 72 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    ['Parcels', String(sum('parcels'))],
    [
      'On time',
      \`\${((1 - sum('late') / (sum('parcels') || 1)) * 100).toFixed(1)}%\`,
    ],
    ['km per parcel', (sum('km') / (sum('parcels') || 1)).toFixed(2)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.driver))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.driver) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.driver}\`] = (sums[\` \${r.driver}\`] ?? 0) + r.parcels;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

const COLUMNS = Object.keys(ROWS[0]);
function table() {
  const { by, down } = sort;
  $('thead tr').innerHTML = COLUMNS.map(
    (c) =>
      \`<th\${c === by ? \` aria-sort="\${down ? 'descending' : 'ascending'}"\` : ''}><button>\${c}</button></th>\`,
  ).join('');
  const rows = chosen();
  if (by)
    rows.sort(
      (a, b) =>
        (typeof a[by] === 'number'
          ? a[by] - b[by]
          : a[by].localeCompare(b[by])) * (down ? -1 : 1),
    );
  $('tbody').innerHTML = rows
    .map(
      (r) => \`<tr>\${COLUMNS.map((c) => \`<td>\${r[c]}</td>\`).join('')}</tr>\`,
    )
    .join('');
}
$('thead').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const by = event.target.textContent;
  sort = { by, down: sort.by === by && !sort.down };
  table();
});
$('#filter').addEventListener('change', table);
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","Zoya"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"driver\\", \\"parcels\\", \\"late\\", \\"km\\"], [\\"Ravi\\", \\"42\\", \\"2\\", \\"61\\"], 5]","[[\\"29\\", \\"38\\", \\"42\\", \\"44\\", \\"51\\"], \\"ascending\\"]","[[\\"Om\\", \\"Imran\\", \\"Ravi\\", \\"Zoya\\", \\"Lina\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'Website visitors', hi: 'Website ke visitors' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Visitors` with `en-IN` grouping; `Average time` weighted by visitors as `1:14`; `Bounce` = left / visitors, whole percent. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Visitors` `en-IN` grouping; `Average time` visitors se weighted `1:14`; `Bounce` = left / visitors, poora percent. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: flex; justify-content: space-between; padding: 16px 18px; border-radius: 6px; border-left: 6px solid var(--accent); background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 21px; }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 10px; border-radius: 2px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Website visitors</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { page: 'home', visitors: 820, seconds: 40, left: 310 },
  { page: 'shop', visitors: 430, seconds: 95, left: 120 },
  { page: 'blog', visitors: 260, seconds: 180, left: 200 },
  { page: 'help', visitors: 90, seconds: 130, left: 30 },
  { page: 'about', visitors: 60, seconds: 25, left: 48 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { page: 'home', visitors: 820, seconds: 40, left: 310 },
  { page: 'shop', visitors: 430, seconds: 95, left: 120 },
  { page: 'blog', visitors: 260, seconds: 180, left: 200 },
  { page: 'help', visitors: 90, seconds: 130, left: 30 },
  { page: 'about', visitors: 60, seconds: 25, left: 48 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const v = rows.reduce((s, r) => s + r.visitors, 0) || 1;
  const t = Math.round(
    rows.reduce((s, r) => s + r.visitors * r.seconds, 0) / v,
  );
  return [
    ['Visitors', v.toLocaleString('en-IN')],
    [
      'Average time',
      \`\${Math.floor(t / 60)}:\${String(t % 60).padStart(2, '0')}\`,
    ],
    [
      'Bounce',
      \`\${Math.round((rows.reduce((s, r) => s + r.left, 0) / v) * 100)}%\`,
    ],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.page === 'shop'))"],["x","numbers([]).length"]]},["[[\\"Visitors\\", \\"1,660\\"], [\\"Average time\\", \\"1:21\\"], [\\"Bounce\\", \\"43%\\"]]","[[\\"Visitors\\", \\"430\\"], [\\"Average time\\", \\"1:35\\"], [\\"Bounce\\", \\"28%\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `page` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `page` the sum of `visitors`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `page` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `page` ka `visitors` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: flex; justify-content: space-between; padding: 16px 18px; border-radius: 6px; border-left: 6px solid var(--accent); background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 21px; }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 10px; border-radius: 2px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Website visitors</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { page: 'home', visitors: 820, seconds: 40, left: 310 },
  { page: 'shop', visitors: 430, seconds: 95, left: 120 },
  { page: 'blog', visitors: 260, seconds: 180, left: 200 },
  { page: 'help', visitors: 90, seconds: 130, left: 30 },
  { page: 'about', visitors: 60, seconds: 25, left: 48 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const v = rows.reduce((s, r) => s + r.visitors, 0) || 1;
  const t = Math.round(
    rows.reduce((s, r) => s + r.visitors * r.seconds, 0) / v,
  );
  return [
    ['Visitors', v.toLocaleString('en-IN')],
    [
      'Average time',
      \`\${Math.floor(t / 60)}:\${String(t % 60).padStart(2, '0')}\`,
    ],
    [
      'Bounce',
      \`\${Math.round((rows.reduce((s, r) => s + r.left, 0) / v) * 100)}%\`,
    ],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { page: 'home', visitors: 820, seconds: 40, left: 310 },
  { page: 'shop', visitors: 430, seconds: 95, left: 120 },
  { page: 'blog', visitors: 260, seconds: 180, left: 200 },
  { page: 'help', visitors: 90, seconds: 130, left: 30 },
  { page: 'about', visitors: 60, seconds: 25, left: 48 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const v = rows.reduce((s, r) => s + r.visitors, 0) || 1;
  const t = Math.round(
    rows.reduce((s, r) => s + r.visitors * r.seconds, 0) / v,
  );
  return [
    ['Visitors', v.toLocaleString('en-IN')],
    [
      'Average time',
      \`\${Math.floor(t / 60)}:\${String(t % 60).padStart(2, '0')}\`,
    ],
    [
      'Bounce',
      \`\${Math.round((rows.reduce((s, r) => s + r.left, 0) / v) * 100)}%\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.page))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.page) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.page}\`] = (sums[\` \${r.page}\`] ?? 0) + r.visitors;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","shop"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"home\\", \\"shop\\", \\"blog\\", \\"help\\", \\"about\\"], [\\"1,660\\", \\"1:21\\", \\"43%\\"], [\\"home\\", \\"shop\\", \\"blog\\", \\"help\\", \\"about\\"], [\\"820\\", \\"430\\", \\"260\\", \\"90\\", \\"60\\"]]","[\\"100%\\", \\"52%\\", \\"32%\\", \\"11%\\", \\"7%\\"]","[[\\"430\\", \\"1:35\\", \\"28%\\"], \\"430\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>page</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>page</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: flex; justify-content: space-between; padding: 16px 18px; border-radius: 6px; border-left: 6px solid var(--accent); background: var(--card); } .tiles small { display: block; color: var(--soft); font-size: 13px; } .tiles b { font-size: 21px; }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 10px; border-radius: 2px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Website visitors</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { page: 'home', visitors: 820, seconds: 40, left: 310 },
  { page: 'shop', visitors: 430, seconds: 95, left: 120 },
  { page: 'blog', visitors: 260, seconds: 180, left: 200 },
  { page: 'help', visitors: 90, seconds: 130, left: 30 },
  { page: 'about', visitors: 60, seconds: 25, left: 48 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const v = rows.reduce((s, r) => s + r.visitors, 0) || 1;
  const t = Math.round(
    rows.reduce((s, r) => s + r.visitors * r.seconds, 0) / v,
  );
  return [
    ['Visitors', v.toLocaleString('en-IN')],
    [
      'Average time',
      \`\${Math.floor(t / 60)}:\${String(t % 60).padStart(2, '0')}\`,
    ],
    [
      'Bounce',
      \`\${Math.round((rows.reduce((s, r) => s + r.left, 0) / v) * 100)}%\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.page))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.page) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.page}\`] = (sums[\` \${r.page}\`] ?? 0) + r.visitors;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { page: 'home', visitors: 820, seconds: 40, left: 310 },
  { page: 'shop', visitors: 430, seconds: 95, left: 120 },
  { page: 'blog', visitors: 260, seconds: 180, left: 200 },
  { page: 'help', visitors: 90, seconds: 130, left: 30 },
  { page: 'about', visitors: 60, seconds: 25, left: 48 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const v = rows.reduce((s, r) => s + r.visitors, 0) || 1;
  const t = Math.round(
    rows.reduce((s, r) => s + r.visitors * r.seconds, 0) / v,
  );
  return [
    ['Visitors', v.toLocaleString('en-IN')],
    [
      'Average time',
      \`\${Math.floor(t / 60)}:\${String(t % 60).padStart(2, '0')}\`,
    ],
    [
      'Bounce',
      \`\${Math.round((rows.reduce((s, r) => s + r.left, 0) / v) * 100)}%\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.page))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.page) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.page}\`] = (sums[\` \${r.page}\`] ?? 0) + r.visitors;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

const COLUMNS = Object.keys(ROWS[0]);
function table() {
  const { by, down } = sort;
  $('thead tr').innerHTML = COLUMNS.map(
    (c) =>
      \`<th\${c === by ? \` aria-sort="\${down ? 'descending' : 'ascending'}"\` : ''}><button>\${c}</button></th>\`,
  ).join('');
  const rows = chosen();
  if (by)
    rows.sort(
      (a, b) =>
        (typeof a[by] === 'number'
          ? a[by] - b[by]
          : a[by].localeCompare(b[by])) * (down ? -1 : 1),
    );
  $('tbody').innerHTML = rows
    .map(
      (r) => \`<tr>\${COLUMNS.map((c) => \`<td>\${r[c]}</td>\`).join('')}</tr>\`,
    )
    .join('');
}
$('thead').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const by = event.target.textContent;
  sort = { by, down: sort.by === by && !sort.down };
  table();
});
$('#filter').addEventListener('change', table);
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","shop"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"page\\", \\"visitors\\", \\"seconds\\", \\"left\\"], [\\"home\\", \\"820\\", \\"40\\", \\"310\\"], 5]","[[\\"60\\", \\"90\\", \\"260\\", \\"430\\", \\"820\\"], \\"ascending\\"]","[[\\"home\\", \\"shop\\", \\"blog\\", \\"help\\", \\"about\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'Factory shift', hi: 'Factory shift' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Good` = made − bad; `Scrap` in percent, one digit; `Running` = average share of 480 minutes, whole percent. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Good` = made − bad; `Scrap` percent, ek digit; `Running` = 480 minute ka average hissa, poora percent. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; gap: 1px; border-radius: 18px; background: var(--line); overflow: hidden; } .tiles div { display: flex; justify-content: space-between; align-items: baseline; padding: 11px 16px; background: var(--card); } .tiles small { color: var(--soft); font-size: 15px; } .tiles b { font-size: 21px; color: var(--accent); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 22px; border-radius: 6px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Factory shift</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { machine: 'M1', made: 480, bad: 12, minutes: 455 },
  { machine: 'M2', made: 510, bad: 6, minutes: 470 },
  { machine: 'M3', made: 300, bad: 30, minutes: 310 },
  { machine: 'M4', made: 495, bad: 4, minutes: 480 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { machine: 'M1', made: 480, bad: 12, minutes: 455 },
  { machine: 'M2', made: 510, bad: 6, minutes: 470 },
  { machine: 'M3', made: 300, bad: 30, minutes: 310 },
  { machine: 'M4', made: 495, bad: 4, minutes: 480 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    ['Good', String(sum('made') - sum('bad'))],
    ['Scrap', \`\${((sum('bad') / (sum('made') || 1)) * 100).toFixed(1)}%\`],
    [
      'Running',
      \`\${Math.round((sum('minutes') / (480 * (rows.length || 1))) * 100)}%\`,
    ],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.machine === 'M2'))"],["x","numbers([]).length"]]},["[[\\"Good\\", \\"1733\\"], [\\"Scrap\\", \\"2.9%\\"], [\\"Running\\", \\"89%\\"]]","[[\\"Good\\", \\"504\\"], [\\"Scrap\\", \\"1.2%\\"], [\\"Running\\", \\"98%\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `machine` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `machine` the sum of `made`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `machine` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `machine` ka `made` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; gap: 1px; border-radius: 18px; background: var(--line); overflow: hidden; } .tiles div { display: flex; justify-content: space-between; align-items: baseline; padding: 11px 16px; background: var(--card); } .tiles small { color: var(--soft); font-size: 15px; } .tiles b { font-size: 21px; color: var(--accent); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 22px; border-radius: 6px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Factory shift</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { machine: 'M1', made: 480, bad: 12, minutes: 455 },
  { machine: 'M2', made: 510, bad: 6, minutes: 470 },
  { machine: 'M3', made: 300, bad: 30, minutes: 310 },
  { machine: 'M4', made: 495, bad: 4, minutes: 480 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    ['Good', String(sum('made') - sum('bad'))],
    ['Scrap', \`\${((sum('bad') / (sum('made') || 1)) * 100).toFixed(1)}%\`],
    [
      'Running',
      \`\${Math.round((sum('minutes') / (480 * (rows.length || 1))) * 100)}%\`,
    ],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { machine: 'M1', made: 480, bad: 12, minutes: 455 },
  { machine: 'M2', made: 510, bad: 6, minutes: 470 },
  { machine: 'M3', made: 300, bad: 30, minutes: 310 },
  { machine: 'M4', made: 495, bad: 4, minutes: 480 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    ['Good', String(sum('made') - sum('bad'))],
    ['Scrap', \`\${((sum('bad') / (sum('made') || 1)) * 100).toFixed(1)}%\`],
    [
      'Running',
      \`\${Math.round((sum('minutes') / (480 * (rows.length || 1))) * 100)}%\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.machine))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.machine) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.machine}\`] = (sums[\` \${r.machine}\`] ?? 0) + r.made;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","M2"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"M1\\", \\"M2\\", \\"M3\\", \\"M4\\"], [\\"1733\\", \\"2.9%\\", \\"89%\\"], [\\"M2\\", \\"M4\\", \\"M1\\", \\"M3\\"], [\\"510\\", \\"495\\", \\"480\\", \\"300\\"]]","[\\"100%\\", \\"97%\\", \\"94%\\", \\"59%\\"]","[[\\"504\\", \\"1.2%\\", \\"98%\\"], \\"510\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>machine</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>machine</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  h2 { margin: 0; font-size: 23px; }
  #filter { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); color: var(--ink); }
  .tiles { display: grid; gap: 1px; border-radius: 18px; background: var(--line); overflow: hidden; } .tiles div { display: flex; justify-content: space-between; align-items: baseline; padding: 11px 16px; background: var(--card); } .tiles small { color: var(--soft); font-size: 15px; } .tiles b { font-size: 21px; color: var(--accent); }
  #bars { display: grid; gap: 8px; margin: 18px 0; }
  #bars div { display: grid; grid-template-columns: 86px 1fr 52px; gap: 10px; align-items: center; font-size: 14px; }
  #bars i { height: 22px; border-radius: 6px; background: linear-gradient(90deg, var(--accent) var(--w), var(--line) 0); }
  #bars b { text-align: right; font-variant-numeric: tabular-nums; }
  .wide { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; }
  th, td { padding: 9px 8px; border-bottom: 1px solid var(--line); text-align: left; font-variant-numeric: tabular-nums; }
  th button { padding: 0; border: 0; background: none; color: var(--soft); font-weight: 600; }
  th[aria-sort] button { color: var(--accent); }
}
</style>
<header><h2>Factory shift</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { machine: 'M1', made: 480, bad: 12, minutes: 455 },
  { machine: 'M2', made: 510, bad: 6, minutes: 470 },
  { machine: 'M3', made: 300, bad: 30, minutes: 310 },
  { machine: 'M4', made: 495, bad: 4, minutes: 480 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    ['Good', String(sum('made') - sum('bad'))],
    ['Scrap', \`\${((sum('bad') / (sum('made') || 1)) * 100).toFixed(1)}%\`],
    [
      'Running',
      \`\${Math.round((sum('minutes') / (480 * (rows.length || 1))) * 100)}%\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.machine))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.machine) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.machine}\`] = (sums[\` \${r.machine}\`] ?? 0) + r.made;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { machine: 'M1', made: 480, bad: 12, minutes: 455 },
  { machine: 'M2', made: 510, bad: 6, minutes: 470 },
  { machine: 'M3', made: 300, bad: 30, minutes: 310 },
  { machine: 'M4', made: 495, bad: 4, minutes: 480 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    ['Good', String(sum('made') - sum('bad'))],
    ['Scrap', \`\${((sum('bad') / (sum('made') || 1)) * 100).toFixed(1)}%\`],
    [
      'Running',
      \`\${Math.round((sum('minutes') / (480 * (rows.length || 1))) * 100)}%\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.machine))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.machine) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.machine}\`] = (sums[\` \${r.machine}\`] ?? 0) + r.made;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.round((x / list[0][1]) * 100)}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();

const COLUMNS = Object.keys(ROWS[0]);
function table() {
  const { by, down } = sort;
  $('thead tr').innerHTML = COLUMNS.map(
    (c) =>
      \`<th\${c === by ? \` aria-sort="\${down ? 'descending' : 'ascending'}"\` : ''}><button>\${c}</button></th>\`,
  ).join('');
  const rows = chosen();
  if (by)
    rows.sort(
      (a, b) =>
        (typeof a[by] === 'number'
          ? a[by] - b[by]
          : a[by].localeCompare(b[by])) * (down ? -1 : 1),
    );
  $('tbody').innerHTML = rows
    .map(
      (r) => \`<tr>\${COLUMNS.map((c) => \`<td>\${r[c]}</td>\`).join('')}</tr>\`,
    )
    .join('');
}
$('thead').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const by = event.target.textContent;
  sort = { by, down: sort.by === by && !sort.down };
  table();
});
$('#filter').addEventListener('change', table);
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","M2"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"machine\\", \\"made\\", \\"bad\\", \\"minutes\\"], [\\"M1\\", \\"480\\", \\"12\\", \\"455\\"], 4]","[[\\"300\\", \\"480\\", \\"495\\", \\"510\\"], \\"ascending\\"]","[[\\"M2\\", \\"M4\\", \\"M1\\", \\"M3\\"], \\"descending\\"]","1"]);` } },
  ],
};
