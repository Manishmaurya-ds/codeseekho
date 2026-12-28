export default {
  id: 'js-pj-dash-3',
  title: { en: 'Dashboards: town and country', hi: 'Dashboards: shehar aur gaon' },
  blocks: [
    { h: { en: 'Restaurant evening', hi: 'Restaurant ki shaam' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Per guest` = bills / guests, rounded; `Turnover` = bills; `Per hour` = bills / hours of all tables, rounded. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Per guest` = bills / guests, round; `Turnover` = bills; `Per hour` = bills / saari tables ke ghante, round. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>Restaurant evening</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { table: 1, guests: 2, bill: 840, minutes: 55 },
  { table: 2, guests: 4, bill: 2150, minutes: 90 },
  { table: 3, guests: 2, bill: 620, minutes: 40 },
  { table: 4, guests: 6, bill: 3900, minutes: 120 },
  { table: 5, guests: 3, bill: 1380, minutes: 70 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { table: 1, guests: 2, bill: 840, minutes: 55 },
  { table: 2, guests: 4, bill: 2150, minutes: 90 },
  { table: 3, guests: 2, bill: 620, minutes: 40 },
  { table: 4, guests: 6, bill: 3900, minutes: 120 },
  { table: 5, guests: 3, bill: 1380, minutes: 70 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  const money = (n) => \`₹\${Math.round(n).toLocaleString('en-IN')}\`;
  return [
    ['Per guest', money(sum('bill') / (sum('guests') || 1))],
    ['Turnover', money(sum('bill'))],
    ['Per hour', money(sum('bill') / (sum('minutes') / 60 || 1))],
  ];
}`, test: 'return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.table === 2))"],["x","numbers([]).length"]]},["[[\\"Per guest\\", \\"₹523\\"], [\\"Turnover\\", \\"₹8,890\\"], [\\"Per hour\\", \\"₹1,422\\"]]","[[\\"Per guest\\", \\"₹538\\"], [\\"Turnover\\", \\"₹2,150\\"], [\\"Per hour\\", \\"₹1,433\\"]]","3"]);' } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `table` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `table` the sum of `bill`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `table` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `table` ka `bill` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>Restaurant evening</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { table: 1, guests: 2, bill: 840, minutes: 55 },
  { table: 2, guests: 4, bill: 2150, minutes: 90 },
  { table: 3, guests: 2, bill: 620, minutes: 40 },
  { table: 4, guests: 6, bill: 3900, minutes: 120 },
  { table: 5, guests: 3, bill: 1380, minutes: 70 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  const money = (n) => \`₹\${Math.round(n).toLocaleString('en-IN')}\`;
  return [
    ['Per guest', money(sum('bill') / (sum('guests') || 1))],
    ['Turnover', money(sum('bill'))],
    ['Per hour', money(sum('bill') / (sum('minutes') / 60 || 1))],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { table: 1, guests: 2, bill: 840, minutes: 55 },
  { table: 2, guests: 4, bill: 2150, minutes: 90 },
  { table: 3, guests: 2, bill: 620, minutes: 40 },
  { table: 4, guests: 6, bill: 3900, minutes: 120 },
  { table: 5, guests: 3, bill: 1380, minutes: 70 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  const money = (n) => \`₹\${Math.round(n).toLocaleString('en-IN')}\`;
  return [
    ['Per guest', money(sum('bill') / (sum('guests') || 1))],
    ['Turnover', money(sum('bill'))],
    ['Per hour', money(sum('bill') / (sum('minutes') / 60 || 1))],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.table))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.table) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.table}\`] = (sums[\` \${r.table}\`] ?? 0) + r.bill;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","2"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"1\\", \\"2\\", \\"3\\", \\"4\\", \\"5\\"], [\\"₹523\\", \\"₹8,890\\", \\"₹1,422\\"], [\\"4\\", \\"2\\", \\"5\\", \\"1\\", \\"3\\"], [\\"3900\\", \\"2150\\", \\"1380\\", \\"840\\", \\"620\\"]]","[\\"100%\\", \\"55%\\", \\"35%\\", \\"22%\\", \\"16%\\"]","[[\\"₹538\\", \\"₹2,150\\", \\"₹1,433\\"], \\"2150\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>table</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>table</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>Restaurant evening</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { table: 1, guests: 2, bill: 840, minutes: 55 },
  { table: 2, guests: 4, bill: 2150, minutes: 90 },
  { table: 3, guests: 2, bill: 620, minutes: 40 },
  { table: 4, guests: 6, bill: 3900, minutes: 120 },
  { table: 5, guests: 3, bill: 1380, minutes: 70 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  const money = (n) => \`₹\${Math.round(n).toLocaleString('en-IN')}\`;
  return [
    ['Per guest', money(sum('bill') / (sum('guests') || 1))],
    ['Turnover', money(sum('bill'))],
    ['Per hour', money(sum('bill') / (sum('minutes') / 60 || 1))],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.table))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.table) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.table}\`] = (sums[\` \${r.table}\`] ?? 0) + r.bill;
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
  { table: 1, guests: 2, bill: 840, minutes: 55 },
  { table: 2, guests: 4, bill: 2150, minutes: 90 },
  { table: 3, guests: 2, bill: 620, minutes: 40 },
  { table: 4, guests: 6, bill: 3900, minutes: 120 },
  { table: 5, guests: 3, bill: 1380, minutes: 70 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  const money = (n) => \`₹\${Math.round(n).toLocaleString('en-IN')}\`;
  return [
    ['Per guest', money(sum('bill') / (sum('guests') || 1))],
    ['Turnover', money(sum('bill'))],
    ['Per hour', money(sum('bill') / (sum('minutes') / 60 || 1))],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.table))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.table) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.table}\`] = (sums[\` \${r.table}\`] ?? 0) + r.bill;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","2"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"table\\", \\"guests\\", \\"bill\\", \\"minutes\\"], [\\"1\\", \\"2\\", \\"840\\", \\"55\\"], 5]","[[\\"2\\", \\"2\\", \\"3\\", \\"4\\", \\"6\\"], \\"ascending\\"]","[[\\"4\\", \\"2\\", \\"5\\", \\"1\\", \\"3\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'Social media', hi: 'Social media' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Reach` = seen as `15.7K` (one digit, rounded); `Reaction` = (likes + comments) / seen in percent, one digit; `Most talked` = the post with the most comments per 1000 views. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Reach` = seen `15.7K` (ek digit, round); `Reaction` = (likes + comments) / seen percent, ek digit; `Most talked` = 1000 views par sabse zyada comments wala post. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<header><h2>Social media</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { post: 'cat', likes: 420, comments: 38, seen: 3100 },
  { post: 'trip', likes: 260, comments: 51, seen: 2800 },
  { post: 'recipe', likes: 130, comments: 12, seen: 900 },
  { post: 'joke', likes: 610, comments: 20, seen: 7400 },
  { post: 'news', likes: 40, comments: 33, seen: 1500 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { post: 'cat', likes: 420, comments: 38, seen: 3100 },
  { post: 'trip', likes: 260, comments: 51, seen: 2800 },
  { post: 'recipe', likes: 130, comments: 12, seen: 900 },
  { post: 'joke', likes: 610, comments: 20, seen: 7400 },
  { post: 'news', likes: 40, comments: 33, seen: 1500 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const seen = rows.reduce((s, r) => s + r.seen, 0) || 1;
  const talk = rows.toSorted(
    (a, b) => b.comments / b.seen - a.comments / a.seen,
  )[0];
  return [
    ['Reach', \`\${(seen / 1000).toFixed(1)}K\`],
    [
      'Reaction',
      \`\${((rows.reduce((s, r) => s + r.likes + r.comments, 0) / seen) * 100).toFixed(1)}%\`,
    ],
    ['Most talked', talk?.post ?? '–'],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.post === 'trip'))"],["x","numbers([]).length"]]},["[[\\"Reach\\", \\"15.7K\\"], [\\"Reaction\\", \\"10.3%\\"], [\\"Most talked\\", \\"news\\"]]","[[\\"Reach\\", \\"2.8K\\"], [\\"Reaction\\", \\"11.1%\\"], [\\"Most talked\\", \\"trip\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `post` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `post` the sum of `likes`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `post` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `post` ka `likes` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<header><h2>Social media</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { post: 'cat', likes: 420, comments: 38, seen: 3100 },
  { post: 'trip', likes: 260, comments: 51, seen: 2800 },
  { post: 'recipe', likes: 130, comments: 12, seen: 900 },
  { post: 'joke', likes: 610, comments: 20, seen: 7400 },
  { post: 'news', likes: 40, comments: 33, seen: 1500 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const seen = rows.reduce((s, r) => s + r.seen, 0) || 1;
  const talk = rows.toSorted(
    (a, b) => b.comments / b.seen - a.comments / a.seen,
  )[0];
  return [
    ['Reach', \`\${(seen / 1000).toFixed(1)}K\`],
    [
      'Reaction',
      \`\${((rows.reduce((s, r) => s + r.likes + r.comments, 0) / seen) * 100).toFixed(1)}%\`,
    ],
    ['Most talked', talk?.post ?? '–'],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { post: 'cat', likes: 420, comments: 38, seen: 3100 },
  { post: 'trip', likes: 260, comments: 51, seen: 2800 },
  { post: 'recipe', likes: 130, comments: 12, seen: 900 },
  { post: 'joke', likes: 610, comments: 20, seen: 7400 },
  { post: 'news', likes: 40, comments: 33, seen: 1500 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const seen = rows.reduce((s, r) => s + r.seen, 0) || 1;
  const talk = rows.toSorted(
    (a, b) => b.comments / b.seen - a.comments / a.seen,
  )[0];
  return [
    ['Reach', \`\${(seen / 1000).toFixed(1)}K\`],
    [
      'Reaction',
      \`\${((rows.reduce((s, r) => s + r.likes + r.comments, 0) / seen) * 100).toFixed(1)}%\`,
    ],
    ['Most talked', talk?.post ?? '–'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.post))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.post) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.post}\`] = (sums[\` \${r.post}\`] ?? 0) + r.likes;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","trip"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"cat\\", \\"trip\\", \\"recipe\\", \\"joke\\", \\"news\\"], [\\"15.7K\\", \\"10.3%\\", \\"news\\"], [\\"joke\\", \\"cat\\", \\"trip\\", \\"recipe\\", \\"news\\"], [\\"610\\", \\"420\\", \\"260\\", \\"130\\", \\"40\\"]]","[\\"100%\\", \\"69%\\", \\"43%\\", \\"21%\\", \\"7%\\"]","[[\\"2.8K\\", \\"11.1%\\", \\"trip\\"], \\"260\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>post</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>post</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<header><h2>Social media</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { post: 'cat', likes: 420, comments: 38, seen: 3100 },
  { post: 'trip', likes: 260, comments: 51, seen: 2800 },
  { post: 'recipe', likes: 130, comments: 12, seen: 900 },
  { post: 'joke', likes: 610, comments: 20, seen: 7400 },
  { post: 'news', likes: 40, comments: 33, seen: 1500 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const seen = rows.reduce((s, r) => s + r.seen, 0) || 1;
  const talk = rows.toSorted(
    (a, b) => b.comments / b.seen - a.comments / a.seen,
  )[0];
  return [
    ['Reach', \`\${(seen / 1000).toFixed(1)}K\`],
    [
      'Reaction',
      \`\${((rows.reduce((s, r) => s + r.likes + r.comments, 0) / seen) * 100).toFixed(1)}%\`,
    ],
    ['Most talked', talk?.post ?? '–'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.post))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.post) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.post}\`] = (sums[\` \${r.post}\`] ?? 0) + r.likes;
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
  { post: 'cat', likes: 420, comments: 38, seen: 3100 },
  { post: 'trip', likes: 260, comments: 51, seen: 2800 },
  { post: 'recipe', likes: 130, comments: 12, seen: 900 },
  { post: 'joke', likes: 610, comments: 20, seen: 7400 },
  { post: 'news', likes: 40, comments: 33, seen: 1500 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const seen = rows.reduce((s, r) => s + r.seen, 0) || 1;
  const talk = rows.toSorted(
    (a, b) => b.comments / b.seen - a.comments / a.seen,
  )[0];
  return [
    ['Reach', \`\${(seen / 1000).toFixed(1)}K\`],
    [
      'Reaction',
      \`\${((rows.reduce((s, r) => s + r.likes + r.comments, 0) / seen) * 100).toFixed(1)}%\`,
    ],
    ['Most talked', talk?.post ?? '–'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.post))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.post) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.post}\`] = (sums[\` \${r.post}\`] ?? 0) + r.likes;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","trip"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"post\\", \\"likes\\", \\"comments\\", \\"seen\\"], [\\"cat\\", \\"420\\", \\"38\\", \\"3100\\"], 5]","[[\\"40\\", \\"130\\", \\"260\\", \\"420\\", \\"610\\"], \\"ascending\\"]","[[\\"joke\\", \\"cat\\", \\"trip\\", \\"recipe\\", \\"news\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'Stock room', hi: 'Stock room' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `To order` = items with stock at or below min; `Next empty` = item whose stock / perday is smallest; `Days left` = these days, rounded down. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `To order` = min par ya neeche stock; `Next empty` = jiska stock / perday sabse kam; `Days left` = wo din, neeche round. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>Stock room</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { item: 'Rice', stock: 120, min: 50, perday: 8 },
  { item: 'Tea', stock: 14, min: 20, perday: 3 },
  { item: 'Sugar', stock: 60, min: 40, perday: 12 },
  { item: 'Oil', stock: 9, min: 15, perday: 2 },
  { item: 'Salt', stock: 80, min: 10, perday: 1 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { item: 'Rice', stock: 120, min: 50, perday: 8 },
  { item: 'Tea', stock: 14, min: 20, perday: 3 },
  { item: 'Sugar', stock: 60, min: 40, perday: 12 },
  { item: 'Oil', stock: 9, min: 15, perday: 2 },
  { item: 'Salt', stock: 80, min: 10, perday: 1 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const first = rows.toSorted(
    (a, b) => a.stock / a.perday - b.stock / b.perday,
  )[0];
  return [
    ['To order', String(rows.filter((r) => r.stock <= r.min).length)],
    ['Next empty', first?.item ?? '–'],
    [
      'Days left',
      String(first ? Math.floor(first.stock / first.perday) : 0),
    ],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.item === 'Tea'))"],["x","numbers([]).length"]]},["[[\\"To order\\", \\"2\\"], [\\"Next empty\\", \\"Oil\\"], [\\"Days left\\", \\"4\\"]]","[[\\"To order\\", \\"1\\"], [\\"Next empty\\", \\"Tea\\"], [\\"Days left\\", \\"4\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `item` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `item` the sum of `stock`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `item` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `item` ka `stock` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>Stock room</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { item: 'Rice', stock: 120, min: 50, perday: 8 },
  { item: 'Tea', stock: 14, min: 20, perday: 3 },
  { item: 'Sugar', stock: 60, min: 40, perday: 12 },
  { item: 'Oil', stock: 9, min: 15, perday: 2 },
  { item: 'Salt', stock: 80, min: 10, perday: 1 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const first = rows.toSorted(
    (a, b) => a.stock / a.perday - b.stock / b.perday,
  )[0];
  return [
    ['To order', String(rows.filter((r) => r.stock <= r.min).length)],
    ['Next empty', first?.item ?? '–'],
    [
      'Days left',
      String(first ? Math.floor(first.stock / first.perday) : 0),
    ],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { item: 'Rice', stock: 120, min: 50, perday: 8 },
  { item: 'Tea', stock: 14, min: 20, perday: 3 },
  { item: 'Sugar', stock: 60, min: 40, perday: 12 },
  { item: 'Oil', stock: 9, min: 15, perday: 2 },
  { item: 'Salt', stock: 80, min: 10, perday: 1 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const first = rows.toSorted(
    (a, b) => a.stock / a.perday - b.stock / b.perday,
  )[0];
  return [
    ['To order', String(rows.filter((r) => r.stock <= r.min).length)],
    ['Next empty', first?.item ?? '–'],
    [
      'Days left',
      String(first ? Math.floor(first.stock / first.perday) : 0),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.item))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.item) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.item}\`] = (sums[\` \${r.item}\`] ?? 0) + r.stock;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","Tea"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"Rice\\", \\"Tea\\", \\"Sugar\\", \\"Oil\\", \\"Salt\\"], [\\"2\\", \\"Oil\\", \\"4\\"], [\\"Rice\\", \\"Salt\\", \\"Sugar\\", \\"Tea\\", \\"Oil\\"], [\\"120\\", \\"80\\", \\"60\\", \\"14\\", \\"9\\"]]","[\\"100%\\", \\"67%\\", \\"50%\\", \\"12%\\", \\"8%\\"]","[[\\"1\\", \\"Tea\\", \\"4\\"], \\"14\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>item</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>item</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>Stock room</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { item: 'Rice', stock: 120, min: 50, perday: 8 },
  { item: 'Tea', stock: 14, min: 20, perday: 3 },
  { item: 'Sugar', stock: 60, min: 40, perday: 12 },
  { item: 'Oil', stock: 9, min: 15, perday: 2 },
  { item: 'Salt', stock: 80, min: 10, perday: 1 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const first = rows.toSorted(
    (a, b) => a.stock / a.perday - b.stock / b.perday,
  )[0];
  return [
    ['To order', String(rows.filter((r) => r.stock <= r.min).length)],
    ['Next empty', first?.item ?? '–'],
    [
      'Days left',
      String(first ? Math.floor(first.stock / first.perday) : 0),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.item))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.item) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.item}\`] = (sums[\` \${r.item}\`] ?? 0) + r.stock;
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
  { item: 'Rice', stock: 120, min: 50, perday: 8 },
  { item: 'Tea', stock: 14, min: 20, perday: 3 },
  { item: 'Sugar', stock: 60, min: 40, perday: 12 },
  { item: 'Oil', stock: 9, min: 15, perday: 2 },
  { item: 'Salt', stock: 80, min: 10, perday: 1 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const first = rows.toSorted(
    (a, b) => a.stock / a.perday - b.stock / b.perday,
  )[0];
  return [
    ['To order', String(rows.filter((r) => r.stock <= r.min).length)],
    ['Next empty', first?.item ?? '–'],
    [
      'Days left',
      String(first ? Math.floor(first.stock / first.perday) : 0),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.item))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.item) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.item}\`] = (sums[\` \${r.item}\`] ?? 0) + r.stock;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","Tea"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"item\\", \\"stock\\", \\"min\\", \\"perday\\"], [\\"Rice\\", \\"120\\", \\"50\\", \\"8\\"], 5]","[[\\"9\\", \\"14\\", \\"60\\", \\"80\\", \\"120\\"], \\"ascending\\"]","[[\\"Rice\\", \\"Salt\\", \\"Sugar\\", \\"Tea\\", \\"Oil\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'Project plan', hi: 'Project plan' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Progress` = done weighted by days, whole percent; `Work left` = days × (1 − done / 100), one digit; `Finished` = `1 of 5`. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Progress` = days se weighted done, poora percent; `Work left` = days × (1 − done / 100), ek digit; `Finished` = `1 of 5`. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<header><h2>Project plan</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { task: 'Design', who: 'Asha', days: 5, done: 100 },
  { task: 'Pages', who: 'Dev', days: 8, done: 60 },
  { task: 'Server', who: 'Mia', days: 10, done: 30 },
  { task: 'Tests', who: 'Dev', days: 4, done: 0 },
  { task: 'Texts', who: 'Asha', days: 3, done: 90 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { task: 'Design', who: 'Asha', days: 5, done: 100 },
  { task: 'Pages', who: 'Dev', days: 8, done: 60 },
  { task: 'Server', who: 'Mia', days: 10, done: 30 },
  { task: 'Tests', who: 'Dev', days: 4, done: 0 },
  { task: 'Texts', who: 'Asha', days: 3, done: 90 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const days = rows.reduce((s, r) => s + r.days, 0) || 1;
  const made = rows.reduce((s, r) => s + (r.days * r.done) / 100, 0);
  return [
    ['Progress', \`\${Math.round((made / days) * 100)}%\`],
    ['Work left', \`\${(days - made).toFixed(1)} days\`],
    [
      'Finished',
      \`\${rows.filter((r) => r.done === 100).length} of \${rows.length}\`,
    ],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.who === 'Dev'))"],["x","numbers([]).length"]]},["[[\\"Progress\\", \\"52%\\"], [\\"Work left\\", \\"14.5 days\\"], [\\"Finished\\", \\"1 of 5\\"]]","[[\\"Progress\\", \\"40%\\"], [\\"Work left\\", \\"7.2 days\\"], [\\"Finished\\", \\"0 of 2\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `who` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `who` the sum of `days`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `who` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `who` ka `days` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<header><h2>Project plan</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { task: 'Design', who: 'Asha', days: 5, done: 100 },
  { task: 'Pages', who: 'Dev', days: 8, done: 60 },
  { task: 'Server', who: 'Mia', days: 10, done: 30 },
  { task: 'Tests', who: 'Dev', days: 4, done: 0 },
  { task: 'Texts', who: 'Asha', days: 3, done: 90 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const days = rows.reduce((s, r) => s + r.days, 0) || 1;
  const made = rows.reduce((s, r) => s + (r.days * r.done) / 100, 0);
  return [
    ['Progress', \`\${Math.round((made / days) * 100)}%\`],
    ['Work left', \`\${(days - made).toFixed(1)} days\`],
    [
      'Finished',
      \`\${rows.filter((r) => r.done === 100).length} of \${rows.length}\`,
    ],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { task: 'Design', who: 'Asha', days: 5, done: 100 },
  { task: 'Pages', who: 'Dev', days: 8, done: 60 },
  { task: 'Server', who: 'Mia', days: 10, done: 30 },
  { task: 'Tests', who: 'Dev', days: 4, done: 0 },
  { task: 'Texts', who: 'Asha', days: 3, done: 90 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const days = rows.reduce((s, r) => s + r.days, 0) || 1;
  const made = rows.reduce((s, r) => s + (r.days * r.done) / 100, 0);
  return [
    ['Progress', \`\${Math.round((made / days) * 100)}%\`],
    ['Work left', \`\${(days - made).toFixed(1)} days\`],
    [
      'Finished',
      \`\${rows.filter((r) => r.done === 100).length} of \${rows.length}\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.who))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.who) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.who}\`] = (sums[\` \${r.who}\`] ?? 0) + r.days;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","Dev"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"Asha\\", \\"Dev\\", \\"Mia\\"], [\\"52%\\", \\"14.5 days\\", \\"1 of 5\\"], [\\"Dev\\", \\"Mia\\", \\"Asha\\"], [\\"12\\", \\"10\\", \\"8\\"]]","[\\"100%\\", \\"83%\\", \\"67%\\"]","[[\\"40%\\", \\"7.2 days\\", \\"0 of 2\\"], \\"12\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>task</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>task</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<header><h2>Project plan</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { task: 'Design', who: 'Asha', days: 5, done: 100 },
  { task: 'Pages', who: 'Dev', days: 8, done: 60 },
  { task: 'Server', who: 'Mia', days: 10, done: 30 },
  { task: 'Tests', who: 'Dev', days: 4, done: 0 },
  { task: 'Texts', who: 'Asha', days: 3, done: 90 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const days = rows.reduce((s, r) => s + r.days, 0) || 1;
  const made = rows.reduce((s, r) => s + (r.days * r.done) / 100, 0);
  return [
    ['Progress', \`\${Math.round((made / days) * 100)}%\`],
    ['Work left', \`\${(days - made).toFixed(1)} days\`],
    [
      'Finished',
      \`\${rows.filter((r) => r.done === 100).length} of \${rows.length}\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.who))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.who) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.who}\`] = (sums[\` \${r.who}\`] ?? 0) + r.days;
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
  { task: 'Design', who: 'Asha', days: 5, done: 100 },
  { task: 'Pages', who: 'Dev', days: 8, done: 60 },
  { task: 'Server', who: 'Mia', days: 10, done: 30 },
  { task: 'Tests', who: 'Dev', days: 4, done: 0 },
  { task: 'Texts', who: 'Asha', days: 3, done: 90 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const days = rows.reduce((s, r) => s + r.days, 0) || 1;
  const made = rows.reduce((s, r) => s + (r.days * r.done) / 100, 0);
  return [
    ['Progress', \`\${Math.round((made / days) * 100)}%\`],
    ['Work left', \`\${(days - made).toFixed(1)} days\`],
    [
      'Finished',
      \`\${rows.filter((r) => r.done === 100).length} of \${rows.length}\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.who))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.who) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.who}\`] = (sums[\` \${r.who}\`] ?? 0) + r.days;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(3) button"],["x","[see('tbody td:nth-child(3)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(3) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","Dev"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"task\\", \\"who\\", \\"days\\", \\"done\\"], [\\"Design\\", \\"Asha\\", \\"5\\", \\"100\\"], 5]","[[\\"3\\", \\"4\\", \\"5\\", \\"8\\", \\"10\\"], \\"ascending\\"]","[[\\"Server\\", \\"Pages\\", \\"Design\\", \\"Tests\\", \\"Texts\\"], \\"descending\\"]","2"]);` } },
    { h: { en: 'Farm harvest', hi: 'Khet ki fasal' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Harvest` in quintal; `Per acre` with one digit; `Best field` = highest quintal per acre. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Harvest` quintal; `Per acre` ek digit; `Best field` = sabse zyada quintal per acre. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<header><h2>Farm harvest</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { field: 'North', crop: 'wheat', acres: 4, quintal: 72 },
  { field: 'South', crop: 'rice', acres: 3, quintal: 66 },
  { field: 'East', crop: 'wheat', acres: 2, quintal: 31 },
  { field: 'West', crop: 'cotton', acres: 5, quintal: 40 },
  { field: 'Hill', crop: 'rice', acres: 1.5, quintal: 27 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { field: 'North', crop: 'wheat', acres: 4, quintal: 72 },
  { field: 'South', crop: 'rice', acres: 3, quintal: 66 },
  { field: 'East', crop: 'wheat', acres: 2, quintal: 31 },
  { field: 'West', crop: 'cotton', acres: 5, quintal: 40 },
  { field: 'Hill', crop: 'rice', acres: 1.5, quintal: 27 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const q = rows.reduce((s, r) => s + r.quintal, 0);
  return [
    ['Harvest', \`\${q} q\`],
    [
      'Per acre',
      (q / (rows.reduce((s, r) => s + r.acres, 0) || 1)).toFixed(1),
    ],
    [
      'Best field',
      rows.toSorted((a, b) => b.quintal / b.acres - a.quintal / a.acres)[0]
        ?.field ?? '–',
    ],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.crop === 'rice'))"],["x","numbers([]).length"]]},["[[\\"Harvest\\", \\"236 q\\"], [\\"Per acre\\", \\"15.2\\"], [\\"Best field\\", \\"South\\"]]","[[\\"Harvest\\", \\"93 q\\"], [\\"Per acre\\", \\"20.7\\"], [\\"Best field\\", \\"South\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `crop` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `crop` the sum of `quintal`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `crop` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `crop` ka `quintal` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<header><h2>Farm harvest</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { field: 'North', crop: 'wheat', acres: 4, quintal: 72 },
  { field: 'South', crop: 'rice', acres: 3, quintal: 66 },
  { field: 'East', crop: 'wheat', acres: 2, quintal: 31 },
  { field: 'West', crop: 'cotton', acres: 5, quintal: 40 },
  { field: 'Hill', crop: 'rice', acres: 1.5, quintal: 27 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const q = rows.reduce((s, r) => s + r.quintal, 0);
  return [
    ['Harvest', \`\${q} q\`],
    [
      'Per acre',
      (q / (rows.reduce((s, r) => s + r.acres, 0) || 1)).toFixed(1),
    ],
    [
      'Best field',
      rows.toSorted((a, b) => b.quintal / b.acres - a.quintal / a.acres)[0]
        ?.field ?? '–',
    ],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { field: 'North', crop: 'wheat', acres: 4, quintal: 72 },
  { field: 'South', crop: 'rice', acres: 3, quintal: 66 },
  { field: 'East', crop: 'wheat', acres: 2, quintal: 31 },
  { field: 'West', crop: 'cotton', acres: 5, quintal: 40 },
  { field: 'Hill', crop: 'rice', acres: 1.5, quintal: 27 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const q = rows.reduce((s, r) => s + r.quintal, 0);
  return [
    ['Harvest', \`\${q} q\`],
    [
      'Per acre',
      (q / (rows.reduce((s, r) => s + r.acres, 0) || 1)).toFixed(1),
    ],
    [
      'Best field',
      rows.toSorted((a, b) => b.quintal / b.acres - a.quintal / a.acres)[0]
        ?.field ?? '–',
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.crop))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.crop) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.crop}\`] = (sums[\` \${r.crop}\`] ?? 0) + r.quintal;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","rice"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"wheat\\", \\"rice\\", \\"cotton\\"], [\\"236 q\\", \\"15.2\\", \\"South\\"], [\\"wheat\\", \\"rice\\", \\"cotton\\"], [\\"103\\", \\"93\\", \\"40\\"]]","[\\"100%\\", \\"90%\\", \\"39%\\"]","[[\\"93 q\\", \\"20.7\\", \\"South\\"], \\"93\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>field</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>field</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<header><h2>Farm harvest</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { field: 'North', crop: 'wheat', acres: 4, quintal: 72 },
  { field: 'South', crop: 'rice', acres: 3, quintal: 66 },
  { field: 'East', crop: 'wheat', acres: 2, quintal: 31 },
  { field: 'West', crop: 'cotton', acres: 5, quintal: 40 },
  { field: 'Hill', crop: 'rice', acres: 1.5, quintal: 27 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const q = rows.reduce((s, r) => s + r.quintal, 0);
  return [
    ['Harvest', \`\${q} q\`],
    [
      'Per acre',
      (q / (rows.reduce((s, r) => s + r.acres, 0) || 1)).toFixed(1),
    ],
    [
      'Best field',
      rows.toSorted((a, b) => b.quintal / b.acres - a.quintal / a.acres)[0]
        ?.field ?? '–',
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.crop))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.crop) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.crop}\`] = (sums[\` \${r.crop}\`] ?? 0) + r.quintal;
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
  { field: 'North', crop: 'wheat', acres: 4, quintal: 72 },
  { field: 'South', crop: 'rice', acres: 3, quintal: 66 },
  { field: 'East', crop: 'wheat', acres: 2, quintal: 31 },
  { field: 'West', crop: 'cotton', acres: 5, quintal: 40 },
  { field: 'Hill', crop: 'rice', acres: 1.5, quintal: 27 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const q = rows.reduce((s, r) => s + r.quintal, 0);
  return [
    ['Harvest', \`\${q} q\`],
    [
      'Per acre',
      (q / (rows.reduce((s, r) => s + r.acres, 0) || 1)).toFixed(1),
    ],
    [
      'Best field',
      rows.toSorted((a, b) => b.quintal / b.acres - a.quintal / a.acres)[0]
        ?.field ?? '–',
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.crop))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.crop) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.crop}\`] = (sums[\` \${r.crop}\`] ?? 0) + r.quintal;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(3) button"],["x","[see('tbody td:nth-child(3)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(3) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","rice"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"field\\", \\"crop\\", \\"acres\\", \\"quintal\\"], [\\"North\\", \\"wheat\\", \\"4\\", \\"72\\"], 5]","[[\\"1.5\\", \\"2\\", \\"3\\", \\"4\\", \\"5\\"], \\"ascending\\"]","[[\\"West\\", \\"North\\", \\"South\\", \\"East\\", \\"Hill\\"], \\"descending\\"]","2"]);` } },
    { h: { en: 'Train punctuality', hi: 'Trains ka time' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `On time` in percent of all trips, one digit; `Worst delay` = `1 h 35 min` (below 60 only minutes); `Trouble` = trains with more than 10 % late trips. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `On time` saare trips ka percent, ek digit; `Worst delay` = `1 h 35 min` (60 se kam sirf minutes); `Trouble` = 10 % se zyada late trips wali trains. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>Train punctuality</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { train: 11007, trips: 30, late: 4, worst: 38 },
  { train: 12124, trips: 30, late: 1, worst: 12 },
  { train: 12951, trips: 28, late: 0, worst: 0 },
  { train: 17031, trips: 30, late: 11, worst: 95 },
  { train: 22105, trips: 26, late: 3, worst: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { train: 11007, trips: 30, late: 4, worst: 38 },
  { train: 12124, trips: 30, late: 1, worst: 12 },
  { train: 12951, trips: 28, late: 0, worst: 0 },
  { train: 17031, trips: 30, late: 11, worst: 95 },
  { train: 22105, trips: 26, late: 3, worst: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const trips = rows.reduce((s, r) => s + r.trips, 0) || 1;
  const w = Math.max(0, ...rows.map((r) => r.worst));
  return [
    [
      'On time',
      \`\${((1 - rows.reduce((s, r) => s + r.late, 0) / trips) * 100).toFixed(1)}%\`,
    ],
    [
      'Worst delay',
      w >= 60 ? \`\${Math.floor(w / 60)} h \${w % 60} min\` : \`\${w} min\`,
    ],
    ['Trouble', String(rows.filter((r) => r.late / r.trips > 0.1).length)],
  ];
}`, test: 'return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.train === 12124))"],["x","numbers([]).length"]]},["[[\\"On time\\", \\"86.8%\\"], [\\"Worst delay\\", \\"1 h 35 min\\"], [\\"Trouble\\", \\"3\\"]]","[[\\"On time\\", \\"96.7%\\"], [\\"Worst delay\\", \\"12 min\\"], [\\"Trouble\\", \\"0\\"]]","3"]);' } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `train` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `train` the sum of `late`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `train` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `train` ka `late` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>Train punctuality</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { train: 11007, trips: 30, late: 4, worst: 38 },
  { train: 12124, trips: 30, late: 1, worst: 12 },
  { train: 12951, trips: 28, late: 0, worst: 0 },
  { train: 17031, trips: 30, late: 11, worst: 95 },
  { train: 22105, trips: 26, late: 3, worst: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const trips = rows.reduce((s, r) => s + r.trips, 0) || 1;
  const w = Math.max(0, ...rows.map((r) => r.worst));
  return [
    [
      'On time',
      \`\${((1 - rows.reduce((s, r) => s + r.late, 0) / trips) * 100).toFixed(1)}%\`,
    ],
    [
      'Worst delay',
      w >= 60 ? \`\${Math.floor(w / 60)} h \${w % 60} min\` : \`\${w} min\`,
    ],
    ['Trouble', String(rows.filter((r) => r.late / r.trips > 0.1).length)],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { train: 11007, trips: 30, late: 4, worst: 38 },
  { train: 12124, trips: 30, late: 1, worst: 12 },
  { train: 12951, trips: 28, late: 0, worst: 0 },
  { train: 17031, trips: 30, late: 11, worst: 95 },
  { train: 22105, trips: 26, late: 3, worst: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const trips = rows.reduce((s, r) => s + r.trips, 0) || 1;
  const w = Math.max(0, ...rows.map((r) => r.worst));
  return [
    [
      'On time',
      \`\${((1 - rows.reduce((s, r) => s + r.late, 0) / trips) * 100).toFixed(1)}%\`,
    ],
    [
      'Worst delay',
      w >= 60 ? \`\${Math.floor(w / 60)} h \${w % 60} min\` : \`\${w} min\`,
    ],
    ['Trouble', String(rows.filter((r) => r.late / r.trips > 0.1).length)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.train))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.train) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.train}\`] = (sums[\` \${r.train}\`] ?? 0) + r.late;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","12124"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"11007\\", \\"12124\\", \\"12951\\", \\"17031\\", \\"22105\\"], [\\"86.8%\\", \\"1 h 35 min\\", \\"3\\"], [\\"17031\\", \\"11007\\", \\"22105\\", \\"12124\\", \\"12951\\"], [\\"11\\", \\"4\\", \\"3\\", \\"1\\", \\"0\\"]]","[\\"100%\\", \\"36%\\", \\"27%\\", \\"9%\\", \\"0%\\"]","[[\\"96.7%\\", \\"12 min\\", \\"0\\"], \\"1\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>train</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>train</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>Train punctuality</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { train: 11007, trips: 30, late: 4, worst: 38 },
  { train: 12124, trips: 30, late: 1, worst: 12 },
  { train: 12951, trips: 28, late: 0, worst: 0 },
  { train: 17031, trips: 30, late: 11, worst: 95 },
  { train: 22105, trips: 26, late: 3, worst: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const trips = rows.reduce((s, r) => s + r.trips, 0) || 1;
  const w = Math.max(0, ...rows.map((r) => r.worst));
  return [
    [
      'On time',
      \`\${((1 - rows.reduce((s, r) => s + r.late, 0) / trips) * 100).toFixed(1)}%\`,
    ],
    [
      'Worst delay',
      w >= 60 ? \`\${Math.floor(w / 60)} h \${w % 60} min\` : \`\${w} min\`,
    ],
    ['Trouble', String(rows.filter((r) => r.late / r.trips > 0.1).length)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.train))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.train) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.train}\`] = (sums[\` \${r.train}\`] ?? 0) + r.late;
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
  { train: 11007, trips: 30, late: 4, worst: 38 },
  { train: 12124, trips: 30, late: 1, worst: 12 },
  { train: 12951, trips: 28, late: 0, worst: 0 },
  { train: 17031, trips: 30, late: 11, worst: 95 },
  { train: 22105, trips: 26, late: 3, worst: 20 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const trips = rows.reduce((s, r) => s + r.trips, 0) || 1;
  const w = Math.max(0, ...rows.map((r) => r.worst));
  return [
    [
      'On time',
      \`\${((1 - rows.reduce((s, r) => s + r.late, 0) / trips) * 100).toFixed(1)}%\`,
    ],
    [
      'Worst delay',
      w >= 60 ? \`\${Math.floor(w / 60)} h \${w % 60} min\` : \`\${w} min\`,
    ],
    ['Trouble', String(rows.filter((r) => r.late / r.trips > 0.1).length)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.train))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.train) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.train}\`] = (sums[\` \${r.train}\`] ?? 0) + r.late;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","12124"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"train\\", \\"trips\\", \\"late\\", \\"worst\\"], [\\"11007\\", \\"30\\", \\"4\\", \\"38\\"], 5]","[[\\"26\\", \\"28\\", \\"30\\", \\"30\\", \\"30\\"], \\"ascending\\"]","[[\\"11007\\", \\"12124\\", \\"17031\\", \\"12951\\", \\"22105\\"], \\"descending\\"]","1"]);` } },
  ],
};
