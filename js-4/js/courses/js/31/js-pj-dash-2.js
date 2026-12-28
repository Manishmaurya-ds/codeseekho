export default {
  id: 'js-pj-dash-2',
  title: { en: 'Dashboards: work and money', hi: 'Dashboards: kaam aur paisa' },
  blocks: [
    { h: { en: 'Help desk', hi: 'Help desk' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Open`; `Median` of the minutes (mean of the two middle ones, `38 min`, rounded); `Stars` average with one digit. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Open`; minutes ka `Median` (beech ke do ka average, `38 min`, round); `Stars` average ek digit. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<header><h2>Help desk</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { kind: 'login', minutes: 12, stars: 5, open: 'no' },
  { kind: 'payment', minutes: 140, stars: 2, open: 'no' },
  { kind: 'login', minutes: 30, stars: 4, open: 'yes' },
  { kind: 'delivery', minutes: 75, stars: 3, open: 'no' },
  { kind: 'delivery', minutes: 20, stars: 5, open: 'no' },
  { kind: 'bug', minutes: 300, stars: 1, open: 'yes' },
  { kind: 'bug', minutes: 45, stars: 4, open: 'no' },
  { kind: 'login', minutes: 8, stars: 5, open: 'no' },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { kind: 'login', minutes: 12, stars: 5, open: 'no' },
  { kind: 'payment', minutes: 140, stars: 2, open: 'no' },
  { kind: 'login', minutes: 30, stars: 4, open: 'yes' },
  { kind: 'delivery', minutes: 75, stars: 3, open: 'no' },
  { kind: 'delivery', minutes: 20, stars: 5, open: 'no' },
  { kind: 'bug', minutes: 300, stars: 1, open: 'yes' },
  { kind: 'bug', minutes: 45, stars: 4, open: 'no' },
  { kind: 'login', minutes: 8, stars: 5, open: 'no' },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const m = rows.map((r) => r.minutes).sort((a, b) => a - b);
  const k = m.length / 2;
  const median = m.length
    ? (m[Math.ceil(k) - 1] + m[Math.floor(k)]) / 2
    : 0;
  return [
    ['Open', String(rows.filter((r) => r.open === 'yes').length)],
    ['Median', \`\${Math.round(median)} min\`],
    [
      'Stars',
      (rows.reduce((s, r) => s + r.stars, 0) / (rows.length || 1)).toFixed(
        1,
      ),
    ],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.kind === 'payment'))"],["x","numbers([]).length"]]},["[[\\"Open\\", \\"2\\"], [\\"Median\\", \\"38 min\\"], [\\"Stars\\", \\"3.6\\"]]","[[\\"Open\\", \\"0\\"], [\\"Median\\", \\"140 min\\"], [\\"Stars\\", \\"2.0\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `kind` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `kind` the sum of `minutes`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `kind` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `kind` ka `minutes` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<header><h2>Help desk</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { kind: 'login', minutes: 12, stars: 5, open: 'no' },
  { kind: 'payment', minutes: 140, stars: 2, open: 'no' },
  { kind: 'login', minutes: 30, stars: 4, open: 'yes' },
  { kind: 'delivery', minutes: 75, stars: 3, open: 'no' },
  { kind: 'delivery', minutes: 20, stars: 5, open: 'no' },
  { kind: 'bug', minutes: 300, stars: 1, open: 'yes' },
  { kind: 'bug', minutes: 45, stars: 4, open: 'no' },
  { kind: 'login', minutes: 8, stars: 5, open: 'no' },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const m = rows.map((r) => r.minutes).sort((a, b) => a - b);
  const k = m.length / 2;
  const median = m.length
    ? (m[Math.ceil(k) - 1] + m[Math.floor(k)]) / 2
    : 0;
  return [
    ['Open', String(rows.filter((r) => r.open === 'yes').length)],
    ['Median', \`\${Math.round(median)} min\`],
    [
      'Stars',
      (rows.reduce((s, r) => s + r.stars, 0) / (rows.length || 1)).toFixed(
        1,
      ),
    ],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { kind: 'login', minutes: 12, stars: 5, open: 'no' },
  { kind: 'payment', minutes: 140, stars: 2, open: 'no' },
  { kind: 'login', minutes: 30, stars: 4, open: 'yes' },
  { kind: 'delivery', minutes: 75, stars: 3, open: 'no' },
  { kind: 'delivery', minutes: 20, stars: 5, open: 'no' },
  { kind: 'bug', minutes: 300, stars: 1, open: 'yes' },
  { kind: 'bug', minutes: 45, stars: 4, open: 'no' },
  { kind: 'login', minutes: 8, stars: 5, open: 'no' },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const m = rows.map((r) => r.minutes).sort((a, b) => a - b);
  const k = m.length / 2;
  const median = m.length
    ? (m[Math.ceil(k) - 1] + m[Math.floor(k)]) / 2
    : 0;
  return [
    ['Open', String(rows.filter((r) => r.open === 'yes').length)],
    ['Median', \`\${Math.round(median)} min\`],
    [
      'Stars',
      (rows.reduce((s, r) => s + r.stars, 0) / (rows.length || 1)).toFixed(
        1,
      ),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.kind))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.kind) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.kind}\`] = (sums[\` \${r.kind}\`] ?? 0) + r.minutes;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","payment"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"login\\", \\"payment\\", \\"delivery\\", \\"bug\\"], [\\"2\\", \\"38 min\\", \\"3.6\\"], [\\"bug\\", \\"payment\\", \\"delivery\\", \\"login\\"], [\\"345\\", \\"140\\", \\"95\\", \\"50\\"]]","[\\"100%\\", \\"41%\\", \\"28%\\", \\"14%\\"]","[[\\"0\\", \\"140 min\\", \\"2.0\\"], \\"140\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>kind</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>kind</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<header><h2>Help desk</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { kind: 'login', minutes: 12, stars: 5, open: 'no' },
  { kind: 'payment', minutes: 140, stars: 2, open: 'no' },
  { kind: 'login', minutes: 30, stars: 4, open: 'yes' },
  { kind: 'delivery', minutes: 75, stars: 3, open: 'no' },
  { kind: 'delivery', minutes: 20, stars: 5, open: 'no' },
  { kind: 'bug', minutes: 300, stars: 1, open: 'yes' },
  { kind: 'bug', minutes: 45, stars: 4, open: 'no' },
  { kind: 'login', minutes: 8, stars: 5, open: 'no' },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const m = rows.map((r) => r.minutes).sort((a, b) => a - b);
  const k = m.length / 2;
  const median = m.length
    ? (m[Math.ceil(k) - 1] + m[Math.floor(k)]) / 2
    : 0;
  return [
    ['Open', String(rows.filter((r) => r.open === 'yes').length)],
    ['Median', \`\${Math.round(median)} min\`],
    [
      'Stars',
      (rows.reduce((s, r) => s + r.stars, 0) / (rows.length || 1)).toFixed(
        1,
      ),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.kind))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.kind) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.kind}\`] = (sums[\` \${r.kind}\`] ?? 0) + r.minutes;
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
  { kind: 'login', minutes: 12, stars: 5, open: 'no' },
  { kind: 'payment', minutes: 140, stars: 2, open: 'no' },
  { kind: 'login', minutes: 30, stars: 4, open: 'yes' },
  { kind: 'delivery', minutes: 75, stars: 3, open: 'no' },
  { kind: 'delivery', minutes: 20, stars: 5, open: 'no' },
  { kind: 'bug', minutes: 300, stars: 1, open: 'yes' },
  { kind: 'bug', minutes: 45, stars: 4, open: 'no' },
  { kind: 'login', minutes: 8, stars: 5, open: 'no' },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const m = rows.map((r) => r.minutes).sort((a, b) => a - b);
  const k = m.length / 2;
  const median = m.length
    ? (m[Math.ceil(k) - 1] + m[Math.floor(k)]) / 2
    : 0;
  return [
    ['Open', String(rows.filter((r) => r.open === 'yes').length)],
    ['Median', \`\${Math.round(median)} min\`],
    [
      'Stars',
      (rows.reduce((s, r) => s + r.stars, 0) / (rows.length || 1)).toFixed(
        1,
      ),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.kind))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.kind) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.kind}\`] = (sums[\` \${r.kind}\`] ?? 0) + r.minutes;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","payment"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"kind\\", \\"minutes\\", \\"stars\\", \\"open\\"], [\\"login\\", \\"12\\", \\"5\\", \\"no\\"], 8]","[[\\"8\\", \\"12\\", \\"20\\", \\"30\\", \\"45\\", \\"75\\", \\"140\\", \\"300\\"], \\"ascending\\"]","[[\\"bug\\", \\"payment\\", \\"delivery\\", \\"bug\\", \\"login\\", \\"delivery\\", \\"login\\", \\"login\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'Household budget', hi: 'Ghar ka budget' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Left` = plan − spent (may be negative: `−₹500` with the sign U+2212); `Used` in percent of the plan; `Over plan` = number of entries. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Left` = plan − spent (negative ho sakta hai: `−₹500`, sign U+2212); `Used` plan ka percent; `Over plan` = entries ki ginti. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<header><h2>Household budget</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { kind: 'home', item: 'rent', plan: 12000, spent: 12000 },
  { kind: 'food', item: 'market', plan: 6000, spent: 7150 },
  { kind: 'food', item: 'eating out', plan: 1500, spent: 2300 },
  { kind: 'fun', item: 'cinema', plan: 800, spent: 300 },
  { kind: 'home', item: 'power', plan: 1400, spent: 1250 },
  { kind: 'travel', item: 'train', plan: 900, spent: 900 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { kind: 'home', item: 'rent', plan: 12000, spent: 12000 },
  { kind: 'food', item: 'market', plan: 6000, spent: 7150 },
  { kind: 'food', item: 'eating out', plan: 1500, spent: 2300 },
  { kind: 'fun', item: 'cinema', plan: 800, spent: 300 },
  { kind: 'home', item: 'power', plan: 1400, spent: 1250 },
  { kind: 'travel', item: 'train', plan: 900, spent: 900 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const plan = rows.reduce((s, r) => s + r.plan, 0);
  const spent = rows.reduce((s, r) => s + r.spent, 0);
  const left = plan - spent;
  return [
    [
      'Left',
      \`\${left < 0 ? '−' : ''}₹\${Math.abs(left).toLocaleString('en-IN')}\`,
    ],
    ['Used', \`\${Math.round((spent / (plan || 1)) * 100)}%\`],
    ['Over plan', String(rows.filter((r) => r.spent > r.plan).length)],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.kind === 'food'))"],["x","numbers([]).length"]]},["[[\\"Left\\", \\"−₹1,300\\"], [\\"Used\\", \\"106%\\"], [\\"Over plan\\", \\"2\\"]]","[[\\"Left\\", \\"−₹1,950\\"], [\\"Used\\", \\"126%\\"], [\\"Over plan\\", \\"2\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `kind` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `kind` the sum of `spent`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `kind` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `kind` ka `spent` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<header><h2>Household budget</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { kind: 'home', item: 'rent', plan: 12000, spent: 12000 },
  { kind: 'food', item: 'market', plan: 6000, spent: 7150 },
  { kind: 'food', item: 'eating out', plan: 1500, spent: 2300 },
  { kind: 'fun', item: 'cinema', plan: 800, spent: 300 },
  { kind: 'home', item: 'power', plan: 1400, spent: 1250 },
  { kind: 'travel', item: 'train', plan: 900, spent: 900 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const plan = rows.reduce((s, r) => s + r.plan, 0);
  const spent = rows.reduce((s, r) => s + r.spent, 0);
  const left = plan - spent;
  return [
    [
      'Left',
      \`\${left < 0 ? '−' : ''}₹\${Math.abs(left).toLocaleString('en-IN')}\`,
    ],
    ['Used', \`\${Math.round((spent / (plan || 1)) * 100)}%\`],
    ['Over plan', String(rows.filter((r) => r.spent > r.plan).length)],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { kind: 'home', item: 'rent', plan: 12000, spent: 12000 },
  { kind: 'food', item: 'market', plan: 6000, spent: 7150 },
  { kind: 'food', item: 'eating out', plan: 1500, spent: 2300 },
  { kind: 'fun', item: 'cinema', plan: 800, spent: 300 },
  { kind: 'home', item: 'power', plan: 1400, spent: 1250 },
  { kind: 'travel', item: 'train', plan: 900, spent: 900 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const plan = rows.reduce((s, r) => s + r.plan, 0);
  const spent = rows.reduce((s, r) => s + r.spent, 0);
  const left = plan - spent;
  return [
    [
      'Left',
      \`\${left < 0 ? '−' : ''}₹\${Math.abs(left).toLocaleString('en-IN')}\`,
    ],
    ['Used', \`\${Math.round((spent / (plan || 1)) * 100)}%\`],
    ['Over plan', String(rows.filter((r) => r.spent > r.plan).length)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.kind))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.kind) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.kind}\`] = (sums[\` \${r.kind}\`] ?? 0) + r.spent;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","food"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"home\\", \\"food\\", \\"fun\\", \\"travel\\"], [\\"−₹1,300\\", \\"106%\\", \\"2\\"], [\\"home\\", \\"food\\", \\"travel\\", \\"fun\\"], [\\"13250\\", \\"9450\\", \\"900\\", \\"300\\"]]","[\\"100%\\", \\"71%\\", \\"7%\\", \\"2%\\"]","[[\\"−₹1,950\\", \\"126%\\", \\"2\\"], \\"9450\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>kind</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>kind</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<header><h2>Household budget</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { kind: 'home', item: 'rent', plan: 12000, spent: 12000 },
  { kind: 'food', item: 'market', plan: 6000, spent: 7150 },
  { kind: 'food', item: 'eating out', plan: 1500, spent: 2300 },
  { kind: 'fun', item: 'cinema', plan: 800, spent: 300 },
  { kind: 'home', item: 'power', plan: 1400, spent: 1250 },
  { kind: 'travel', item: 'train', plan: 900, spent: 900 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const plan = rows.reduce((s, r) => s + r.plan, 0);
  const spent = rows.reduce((s, r) => s + r.spent, 0);
  const left = plan - spent;
  return [
    [
      'Left',
      \`\${left < 0 ? '−' : ''}₹\${Math.abs(left).toLocaleString('en-IN')}\`,
    ],
    ['Used', \`\${Math.round((spent / (plan || 1)) * 100)}%\`],
    ['Over plan', String(rows.filter((r) => r.spent > r.plan).length)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.kind))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.kind) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.kind}\`] = (sums[\` \${r.kind}\`] ?? 0) + r.spent;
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
  { kind: 'home', item: 'rent', plan: 12000, spent: 12000 },
  { kind: 'food', item: 'market', plan: 6000, spent: 7150 },
  { kind: 'food', item: 'eating out', plan: 1500, spent: 2300 },
  { kind: 'fun', item: 'cinema', plan: 800, spent: 300 },
  { kind: 'home', item: 'power', plan: 1400, spent: 1250 },
  { kind: 'travel', item: 'train', plan: 900, spent: 900 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const plan = rows.reduce((s, r) => s + r.plan, 0);
  const spent = rows.reduce((s, r) => s + r.spent, 0);
  const left = plan - spent;
  return [
    [
      'Left',
      \`\${left < 0 ? '−' : ''}₹\${Math.abs(left).toLocaleString('en-IN')}\`,
    ],
    ['Used', \`\${Math.round((spent / (plan || 1)) * 100)}%\`],
    ['Over plan', String(rows.filter((r) => r.spent > r.plan).length)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.kind))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.kind) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.kind}\`] = (sums[\` \${r.kind}\`] ?? 0) + r.spent;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(3) button"],["x","[see('tbody td:nth-child(3)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(3) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","food"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"kind\\", \\"item\\", \\"plan\\", \\"spent\\"], [\\"home\\", \\"rent\\", \\"12000\\", \\"12000\\"], 6]","[[\\"800\\", \\"900\\", \\"1400\\", \\"1500\\", \\"6000\\", \\"12000\\"], \\"ascending\\"]","[[\\"home\\", \\"food\\", \\"food\\", \\"home\\", \\"travel\\", \\"fun\\"], \\"descending\\"]","2"]);` } },
    { h: { en: 'Weather station', hi: 'Mausam station' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Warmest` = day with the highest max; `Rain` = sum in mm; `Swing` = the largest difference between max and min in °C. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Warmest` = sabse zyada max wala din; `Rain` = jod mm; `Swing` = max aur min ka sabse bada farq °C. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>Weather station</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', min: 18, max: 29, rain: 0 },
  { day: 'Tue', min: 19, max: 31, rain: 0 },
  { day: 'Wed', min: 20, max: 27, rain: 12 },
  { day: 'Thu', min: 19, max: 25, rain: 34 },
  { day: 'Fri', min: 18, max: 26, rain: 8 },
  { day: 'Sat', min: 17, max: 28, rain: 0 },
  { day: 'Sun', min: 18, max: 30, rain: 0 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', min: 18, max: 29, rain: 0 },
  { day: 'Tue', min: 19, max: 31, rain: 0 },
  { day: 'Wed', min: 20, max: 27, rain: 12 },
  { day: 'Thu', min: 19, max: 25, rain: 34 },
  { day: 'Fri', min: 18, max: 26, rain: 8 },
  { day: 'Sat', min: 17, max: 28, rain: 0 },
  { day: 'Sun', min: 18, max: 30, rain: 0 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const hot = rows.toSorted((a, b) => b.max - a.max)[0];
  return [
    ['Warmest', hot?.day ?? '–'],
    ['Rain', \`\${rows.reduce((s, r) => s + r.rain, 0)} mm\`],
    ['Swing', \`\${Math.max(0, ...rows.map((r) => r.max - r.min))} °C\`],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.day === 'Tue'))"],["x","numbers([]).length"]]},["[[\\"Warmest\\", \\"Tue\\"], [\\"Rain\\", \\"54 mm\\"], [\\"Swing\\", \\"12 °C\\"]]","[[\\"Warmest\\", \\"Tue\\"], [\\"Rain\\", \\"0 mm\\"], [\\"Swing\\", \\"12 °C\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `day` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `day` the sum of `rain`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `day` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `day` ka `rain` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>Weather station</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', min: 18, max: 29, rain: 0 },
  { day: 'Tue', min: 19, max: 31, rain: 0 },
  { day: 'Wed', min: 20, max: 27, rain: 12 },
  { day: 'Thu', min: 19, max: 25, rain: 34 },
  { day: 'Fri', min: 18, max: 26, rain: 8 },
  { day: 'Sat', min: 17, max: 28, rain: 0 },
  { day: 'Sun', min: 18, max: 30, rain: 0 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const hot = rows.toSorted((a, b) => b.max - a.max)[0];
  return [
    ['Warmest', hot?.day ?? '–'],
    ['Rain', \`\${rows.reduce((s, r) => s + r.rain, 0)} mm\`],
    ['Swing', \`\${Math.max(0, ...rows.map((r) => r.max - r.min))} °C\`],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', min: 18, max: 29, rain: 0 },
  { day: 'Tue', min: 19, max: 31, rain: 0 },
  { day: 'Wed', min: 20, max: 27, rain: 12 },
  { day: 'Thu', min: 19, max: 25, rain: 34 },
  { day: 'Fri', min: 18, max: 26, rain: 8 },
  { day: 'Sat', min: 17, max: 28, rain: 0 },
  { day: 'Sun', min: 18, max: 30, rain: 0 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const hot = rows.toSorted((a, b) => b.max - a.max)[0];
  return [
    ['Warmest', hot?.day ?? '–'],
    ['Rain', \`\${rows.reduce((s, r) => s + r.rain, 0)} mm\`],
    ['Swing', \`\${Math.max(0, ...rows.map((r) => r.max - r.min))} °C\`],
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
    sums[\` \${r.day}\`] = (sums[\` \${r.day}\`] ?? 0) + r.rain;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","Tue"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"Mon\\", \\"Tue\\", \\"Wed\\", \\"Thu\\", \\"Fri\\", \\"Sat\\", \\"Sun\\"], [\\"Tue\\", \\"54 mm\\", \\"12 °C\\"], [\\"Thu\\", \\"Wed\\", \\"Fri\\", \\"Mon\\", \\"Tue\\", \\"Sat\\", \\"Sun\\"], [\\"34\\", \\"12\\", \\"8\\", \\"0\\", \\"0\\", \\"0\\", \\"0\\"]]","[\\"100%\\", \\"35%\\", \\"24%\\", \\"0%\\", \\"0%\\", \\"0%\\", \\"0%\\"]","[[\\"Tue\\", \\"0 mm\\", \\"12 °C\\"], \\"0\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>day</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>day</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>Weather station</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', min: 18, max: 29, rain: 0 },
  { day: 'Tue', min: 19, max: 31, rain: 0 },
  { day: 'Wed', min: 20, max: 27, rain: 12 },
  { day: 'Thu', min: 19, max: 25, rain: 34 },
  { day: 'Fri', min: 18, max: 26, rain: 8 },
  { day: 'Sat', min: 17, max: 28, rain: 0 },
  { day: 'Sun', min: 18, max: 30, rain: 0 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const hot = rows.toSorted((a, b) => b.max - a.max)[0];
  return [
    ['Warmest', hot?.day ?? '–'],
    ['Rain', \`\${rows.reduce((s, r) => s + r.rain, 0)} mm\`],
    ['Swing', \`\${Math.max(0, ...rows.map((r) => r.max - r.min))} °C\`],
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
    sums[\` \${r.day}\`] = (sums[\` \${r.day}\`] ?? 0) + r.rain;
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
  { day: 'Mon', min: 18, max: 29, rain: 0 },
  { day: 'Tue', min: 19, max: 31, rain: 0 },
  { day: 'Wed', min: 20, max: 27, rain: 12 },
  { day: 'Thu', min: 19, max: 25, rain: 34 },
  { day: 'Fri', min: 18, max: 26, rain: 8 },
  { day: 'Sat', min: 17, max: 28, rain: 0 },
  { day: 'Sun', min: 18, max: 30, rain: 0 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const hot = rows.toSorted((a, b) => b.max - a.max)[0];
  return [
    ['Warmest', hot?.day ?? '–'],
    ['Rain', \`\${rows.reduce((s, r) => s + r.rain, 0)} mm\`],
    ['Swing', \`\${Math.max(0, ...rows.map((r) => r.max - r.min))} °C\`],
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
    sums[\` \${r.day}\`] = (sums[\` \${r.day}\`] ?? 0) + r.rain;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","Tue"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"day\\", \\"min\\", \\"max\\", \\"rain\\"], [\\"Mon\\", \\"18\\", \\"29\\", \\"0\\"], 7]","[[\\"17\\", \\"18\\", \\"18\\", \\"18\\", \\"19\\", \\"19\\", \\"20\\"], \\"ascending\\"]","[[\\"Wed\\", \\"Tue\\", \\"Thu\\", \\"Mon\\", \\"Fri\\", \\"Sun\\", \\"Sat\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'Football league', hi: 'Football league' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: a win counts 3 points, a draw 1: `Leader` = team with the most points; `Goals per game` with two digits (goals / all games, each team counts its own games); `Unbeaten` = number of teams with at most 1 lost game. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: jeet 3 points, draw 1: `Leader` = sabse zyada points; `Goals per game` do digits (goals / saare games, har team apne games gine); `Unbeaten` = max 1 haar wali teams. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Football league</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { team: 'Pune', won: 8, drawn: 2, lost: 2, goals: 24 },
  { team: 'Goa', won: 7, drawn: 4, lost: 1, goals: 20 },
  { team: 'Kochi', won: 5, drawn: 3, lost: 4, goals: 17 },
  { team: 'Delhi', won: 3, drawn: 3, lost: 6, goals: 11 },
  { team: 'Agra', won: 1, drawn: 2, lost: 9, goals: 8 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { team: 'Pune', won: 8, drawn: 2, lost: 2, goals: 24 },
  { team: 'Goa', won: 7, drawn: 4, lost: 1, goals: 20 },
  { team: 'Kochi', won: 5, drawn: 3, lost: 4, goals: 17 },
  { team: 'Delhi', won: 3, drawn: 3, lost: 6, goals: 11 },
  { team: 'Agra', won: 1, drawn: 2, lost: 9, goals: 8 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const points = (r) => 3 * r.won + r.drawn;
  const games = rows.reduce((s, r) => s + r.won + r.drawn + r.lost, 0) || 1;
  return [
    [
      'Leader',
      rows.toSorted((a, b) => points(b) - points(a))[0]?.team ?? '–',
    ],
    [
      'Goals per game',
      (rows.reduce((s, r) => s + r.goals, 0) / games).toFixed(2),
    ],
    ['Unbeaten', String(rows.filter((r) => r.lost <= 1).length)],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.team === 'Goa'))"],["x","numbers([]).length"]]},["[[\\"Leader\\", \\"Pune\\"], [\\"Goals per game\\", \\"1.33\\"], [\\"Unbeaten\\", \\"1\\"]]","[[\\"Leader\\", \\"Goa\\"], [\\"Goals per game\\", \\"1.67\\"], [\\"Unbeaten\\", \\"1\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `team` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `team` the sum of `won × 3 + drawn`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `team` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `team` ka `won × 3 + drawn` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Football league</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { team: 'Pune', won: 8, drawn: 2, lost: 2, goals: 24 },
  { team: 'Goa', won: 7, drawn: 4, lost: 1, goals: 20 },
  { team: 'Kochi', won: 5, drawn: 3, lost: 4, goals: 17 },
  { team: 'Delhi', won: 3, drawn: 3, lost: 6, goals: 11 },
  { team: 'Agra', won: 1, drawn: 2, lost: 9, goals: 8 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const points = (r) => 3 * r.won + r.drawn;
  const games = rows.reduce((s, r) => s + r.won + r.drawn + r.lost, 0) || 1;
  return [
    [
      'Leader',
      rows.toSorted((a, b) => points(b) - points(a))[0]?.team ?? '–',
    ],
    [
      'Goals per game',
      (rows.reduce((s, r) => s + r.goals, 0) / games).toFixed(2),
    ],
    ['Unbeaten', String(rows.filter((r) => r.lost <= 1).length)],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { team: 'Pune', won: 8, drawn: 2, lost: 2, goals: 24 },
  { team: 'Goa', won: 7, drawn: 4, lost: 1, goals: 20 },
  { team: 'Kochi', won: 5, drawn: 3, lost: 4, goals: 17 },
  { team: 'Delhi', won: 3, drawn: 3, lost: 6, goals: 11 },
  { team: 'Agra', won: 1, drawn: 2, lost: 9, goals: 8 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const points = (r) => 3 * r.won + r.drawn;
  const games = rows.reduce((s, r) => s + r.won + r.drawn + r.lost, 0) || 1;
  return [
    [
      'Leader',
      rows.toSorted((a, b) => points(b) - points(a))[0]?.team ?? '–',
    ],
    [
      'Goals per game',
      (rows.reduce((s, r) => s + r.goals, 0) / games).toFixed(2),
    ],
    ['Unbeaten', String(rows.filter((r) => r.lost <= 1).length)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.team))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.team) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.team}\`] = (sums[\` \${r.team}\`] ?? 0) + r.won * 3 + r.drawn;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","Goa"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"Pune\\", \\"Goa\\", \\"Kochi\\", \\"Delhi\\", \\"Agra\\"], [\\"Pune\\", \\"1.33\\", \\"1\\"], [\\"Pune\\", \\"Goa\\", \\"Kochi\\", \\"Delhi\\", \\"Agra\\"], [\\"26\\", \\"25\\", \\"18\\", \\"12\\", \\"5\\"]]","[\\"100%\\", \\"96%\\", \\"69%\\", \\"46%\\", \\"19%\\"]","[[\\"Goa\\", \\"1.67\\", \\"1\\"], \\"25\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>team</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>team</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Football league</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { team: 'Pune', won: 8, drawn: 2, lost: 2, goals: 24 },
  { team: 'Goa', won: 7, drawn: 4, lost: 1, goals: 20 },
  { team: 'Kochi', won: 5, drawn: 3, lost: 4, goals: 17 },
  { team: 'Delhi', won: 3, drawn: 3, lost: 6, goals: 11 },
  { team: 'Agra', won: 1, drawn: 2, lost: 9, goals: 8 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const points = (r) => 3 * r.won + r.drawn;
  const games = rows.reduce((s, r) => s + r.won + r.drawn + r.lost, 0) || 1;
  return [
    [
      'Leader',
      rows.toSorted((a, b) => points(b) - points(a))[0]?.team ?? '–',
    ],
    [
      'Goals per game',
      (rows.reduce((s, r) => s + r.goals, 0) / games).toFixed(2),
    ],
    ['Unbeaten', String(rows.filter((r) => r.lost <= 1).length)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.team))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.team) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.team}\`] = (sums[\` \${r.team}\`] ?? 0) + r.won * 3 + r.drawn;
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
  { team: 'Pune', won: 8, drawn: 2, lost: 2, goals: 24 },
  { team: 'Goa', won: 7, drawn: 4, lost: 1, goals: 20 },
  { team: 'Kochi', won: 5, drawn: 3, lost: 4, goals: 17 },
  { team: 'Delhi', won: 3, drawn: 3, lost: 6, goals: 11 },
  { team: 'Agra', won: 1, drawn: 2, lost: 9, goals: 8 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const points = (r) => 3 * r.won + r.drawn;
  const games = rows.reduce((s, r) => s + r.won + r.drawn + r.lost, 0) || 1;
  return [
    [
      'Leader',
      rows.toSorted((a, b) => points(b) - points(a))[0]?.team ?? '–',
    ],
    [
      'Goals per game',
      (rows.reduce((s, r) => s + r.goals, 0) / games).toFixed(2),
    ],
    ['Unbeaten', String(rows.filter((r) => r.lost <= 1).length)],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.team))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.team) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.team}\`] = (sums[\` \${r.team}\`] ?? 0) + r.won * 3 + r.drawn;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","Goa"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"team\\", \\"won\\", \\"drawn\\", \\"lost\\", \\"goals\\"], [\\"Pune\\", \\"8\\", \\"2\\", \\"2\\", \\"24\\"], 5]","[[\\"1\\", \\"3\\", \\"5\\", \\"7\\", \\"8\\"], \\"ascending\\"]","[[\\"Pune\\", \\"Goa\\", \\"Kochi\\", \\"Delhi\\", \\"Agra\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'Library', hi: 'Library' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Lent` in percent of the books; `Overdue` = more than 21 days; `Fee` = 2 rupees for each day above 21. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Lent` kitaabon ka percent; `Overdue` = 21 din se zyada; `Fee` = 21 se upar har din 2 rupees. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>Library</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { shelf: 'history', title: 'Forts of India', lent: 'yes', days: 12 },
  { shelf: 'history', title: 'Trade routes', lent: 'no', days: 0 },
  { shelf: 'science', title: 'Stars', lent: 'yes', days: 31 },
  { shelf: 'science', title: 'Plants', lent: 'yes', days: 4 },
  { shelf: 'novel', title: 'Low tide', lent: 'no', days: 0 },
  { shelf: 'novel', title: 'The last bus', lent: 'yes', days: 25 },
  { shelf: 'novel', title: 'Rain', lent: 'yes', days: 2 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { shelf: 'history', title: 'Forts of India', lent: 'yes', days: 12 },
  { shelf: 'history', title: 'Trade routes', lent: 'no', days: 0 },
  { shelf: 'science', title: 'Stars', lent: 'yes', days: 31 },
  { shelf: 'science', title: 'Plants', lent: 'yes', days: 4 },
  { shelf: 'novel', title: 'Low tide', lent: 'no', days: 0 },
  { shelf: 'novel', title: 'The last bus', lent: 'yes', days: 25 },
  { shelf: 'novel', title: 'Rain', lent: 'yes', days: 2 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const late = rows.filter((r) => r.days > 21);
  return [
    [
      'Lent',
      \`\${Math.round((rows.filter((r) => r.lent === 'yes').length / (rows.length || 1)) * 100)}%\`,
    ],
    ['Overdue', String(late.length)],
    ['Fee', \`₹\${late.reduce((s, r) => s + (r.days - 21) * 2, 0)}\`],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.shelf === 'science'))"],["x","numbers([]).length"]]},["[[\\"Lent\\", \\"71%\\"], [\\"Overdue\\", \\"2\\"], [\\"Fee\\", \\"₹28\\"]]","[[\\"Lent\\", \\"100%\\"], [\\"Overdue\\", \\"1\\"], [\\"Fee\\", \\"₹20\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `shelf` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `shelf` the sum of `days`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `shelf` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `shelf` ka `days` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>Library</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { shelf: 'history', title: 'Forts of India', lent: 'yes', days: 12 },
  { shelf: 'history', title: 'Trade routes', lent: 'no', days: 0 },
  { shelf: 'science', title: 'Stars', lent: 'yes', days: 31 },
  { shelf: 'science', title: 'Plants', lent: 'yes', days: 4 },
  { shelf: 'novel', title: 'Low tide', lent: 'no', days: 0 },
  { shelf: 'novel', title: 'The last bus', lent: 'yes', days: 25 },
  { shelf: 'novel', title: 'Rain', lent: 'yes', days: 2 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const late = rows.filter((r) => r.days > 21);
  return [
    [
      'Lent',
      \`\${Math.round((rows.filter((r) => r.lent === 'yes').length / (rows.length || 1)) * 100)}%\`,
    ],
    ['Overdue', String(late.length)],
    ['Fee', \`₹\${late.reduce((s, r) => s + (r.days - 21) * 2, 0)}\`],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { shelf: 'history', title: 'Forts of India', lent: 'yes', days: 12 },
  { shelf: 'history', title: 'Trade routes', lent: 'no', days: 0 },
  { shelf: 'science', title: 'Stars', lent: 'yes', days: 31 },
  { shelf: 'science', title: 'Plants', lent: 'yes', days: 4 },
  { shelf: 'novel', title: 'Low tide', lent: 'no', days: 0 },
  { shelf: 'novel', title: 'The last bus', lent: 'yes', days: 25 },
  { shelf: 'novel', title: 'Rain', lent: 'yes', days: 2 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const late = rows.filter((r) => r.days > 21);
  return [
    [
      'Lent',
      \`\${Math.round((rows.filter((r) => r.lent === 'yes').length / (rows.length || 1)) * 100)}%\`,
    ],
    ['Overdue', String(late.length)],
    ['Fee', \`₹\${late.reduce((s, r) => s + (r.days - 21) * 2, 0)}\`],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.shelf))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.shelf) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.shelf}\`] = (sums[\` \${r.shelf}\`] ?? 0) + r.days;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","science"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"history\\", \\"science\\", \\"novel\\"], [\\"71%\\", \\"2\\", \\"₹28\\"], [\\"science\\", \\"novel\\", \\"history\\"], [\\"35\\", \\"27\\", \\"12\\"]]","[\\"100%\\", \\"77%\\", \\"34%\\"]","[[\\"100%\\", \\"1\\", \\"₹20\\"], \\"35\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>shelf</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>shelf</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>Library</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { shelf: 'history', title: 'Forts of India', lent: 'yes', days: 12 },
  { shelf: 'history', title: 'Trade routes', lent: 'no', days: 0 },
  { shelf: 'science', title: 'Stars', lent: 'yes', days: 31 },
  { shelf: 'science', title: 'Plants', lent: 'yes', days: 4 },
  { shelf: 'novel', title: 'Low tide', lent: 'no', days: 0 },
  { shelf: 'novel', title: 'The last bus', lent: 'yes', days: 25 },
  { shelf: 'novel', title: 'Rain', lent: 'yes', days: 2 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const late = rows.filter((r) => r.days > 21);
  return [
    [
      'Lent',
      \`\${Math.round((rows.filter((r) => r.lent === 'yes').length / (rows.length || 1)) * 100)}%\`,
    ],
    ['Overdue', String(late.length)],
    ['Fee', \`₹\${late.reduce((s, r) => s + (r.days - 21) * 2, 0)}\`],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.shelf))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.shelf) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.shelf}\`] = (sums[\` \${r.shelf}\`] ?? 0) + r.days;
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
  { shelf: 'history', title: 'Forts of India', lent: 'yes', days: 12 },
  { shelf: 'history', title: 'Trade routes', lent: 'no', days: 0 },
  { shelf: 'science', title: 'Stars', lent: 'yes', days: 31 },
  { shelf: 'science', title: 'Plants', lent: 'yes', days: 4 },
  { shelf: 'novel', title: 'Low tide', lent: 'no', days: 0 },
  { shelf: 'novel', title: 'The last bus', lent: 'yes', days: 25 },
  { shelf: 'novel', title: 'Rain', lent: 'yes', days: 2 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const late = rows.filter((r) => r.days > 21);
  return [
    [
      'Lent',
      \`\${Math.round((rows.filter((r) => r.lent === 'yes').length / (rows.length || 1)) * 100)}%\`,
    ],
    ['Overdue', String(late.length)],
    ['Fee', \`₹\${late.reduce((s, r) => s + (r.days - 21) * 2, 0)}\`],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.shelf))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.shelf) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.shelf}\`] = (sums[\` \${r.shelf}\`] ?? 0) + r.days;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(4) button"],["x","[see('tbody td:nth-child(4)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(4) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","science"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"shelf\\", \\"title\\", \\"lent\\", \\"days\\"], [\\"history\\", \\"Forts of India\\", \\"yes\\", \\"12\\"], 7]","[[\\"0\\", \\"0\\", \\"2\\", \\"4\\", \\"12\\", \\"25\\", \\"31\\"], \\"ascending\\"]","[[\\"science\\", \\"novel\\", \\"history\\", \\"science\\", \\"novel\\", \\"history\\", \\"novel\\"], \\"descending\\"]","2"]);` } },
    { h: { en: 'Solar plant', hi: 'Solar plant' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Made` kWh with one digit; `Sold` = what is more than used in each hour, summed; `Own share` = used directly (the smaller one of both per hour) / used, whole percent. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Made` kWh ek digit; `Sold` = har ghante use se zyada, jod; `Own share` = seedha use (har ghante dono mein chhota) / used, poora percent. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Solar plant</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { hour: 8, kwh: 1.2, used: 2 },
  { hour: 10, kwh: 3.6, used: 1.5 },
  { hour: 12, kwh: 5.1, used: 2.2 },
  { hour: 14, kwh: 4.8, used: 3 },
  { hour: 16, kwh: 2.7, used: 3.9 },
  { hour: 18, kwh: 0.4, used: 4.4 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { hour: 8, kwh: 1.2, used: 2 },
  { hour: 10, kwh: 3.6, used: 1.5 },
  { hour: 12, kwh: 5.1, used: 2.2 },
  { hour: 14, kwh: 4.8, used: 3 },
  { hour: 16, kwh: 2.7, used: 3.9 },
  { hour: 18, kwh: 0.4, used: 4.4 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const made = rows.reduce((s, r) => s + r.kwh, 0);
  const sold = rows.reduce((s, r) => s + Math.max(0, r.kwh - r.used), 0);
  const used = rows.reduce((s, r) => s + r.used, 0) || 1;
  return [
    ['Made', \`\${made.toFixed(1)} kWh\`],
    ['Sold', \`\${sold.toFixed(1)} kWh\`],
    [
      'Own share',
      \`\${Math.round((rows.reduce((s, r) => s + Math.min(r.kwh, r.used), 0) / used) * 100)}%\`,
    ],
  ];
}`, test: 'return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.hour === 10))"],["x","numbers([]).length"]]},["[[\\"Made\\", \\"17.8 kWh\\"], [\\"Sold\\", \\"6.8 kWh\\"], [\\"Own share\\", \\"65%\\"]]","[[\\"Made\\", \\"3.6 kWh\\"], [\\"Sold\\", \\"2.1 kWh\\"], [\\"Own share\\", \\"100%\\"]]","3"]);' } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `hour` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `hour` the sum of `kwh`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `hour` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `hour` ka `kwh` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Solar plant</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { hour: 8, kwh: 1.2, used: 2 },
  { hour: 10, kwh: 3.6, used: 1.5 },
  { hour: 12, kwh: 5.1, used: 2.2 },
  { hour: 14, kwh: 4.8, used: 3 },
  { hour: 16, kwh: 2.7, used: 3.9 },
  { hour: 18, kwh: 0.4, used: 4.4 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const made = rows.reduce((s, r) => s + r.kwh, 0);
  const sold = rows.reduce((s, r) => s + Math.max(0, r.kwh - r.used), 0);
  const used = rows.reduce((s, r) => s + r.used, 0) || 1;
  return [
    ['Made', \`\${made.toFixed(1)} kWh\`],
    ['Sold', \`\${sold.toFixed(1)} kWh\`],
    [
      'Own share',
      \`\${Math.round((rows.reduce((s, r) => s + Math.min(r.kwh, r.used), 0) / used) * 100)}%\`,
    ],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { hour: 8, kwh: 1.2, used: 2 },
  { hour: 10, kwh: 3.6, used: 1.5 },
  { hour: 12, kwh: 5.1, used: 2.2 },
  { hour: 14, kwh: 4.8, used: 3 },
  { hour: 16, kwh: 2.7, used: 3.9 },
  { hour: 18, kwh: 0.4, used: 4.4 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const made = rows.reduce((s, r) => s + r.kwh, 0);
  const sold = rows.reduce((s, r) => s + Math.max(0, r.kwh - r.used), 0);
  const used = rows.reduce((s, r) => s + r.used, 0) || 1;
  return [
    ['Made', \`\${made.toFixed(1)} kWh\`],
    ['Sold', \`\${sold.toFixed(1)} kWh\`],
    [
      'Own share',
      \`\${Math.round((rows.reduce((s, r) => s + Math.min(r.kwh, r.used), 0) / used) * 100)}%\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.hour))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.hour) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.hour}\`] = (sums[\` \${r.hour}\`] ?? 0) + r.kwh;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","10"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"8\\", \\"10\\", \\"12\\", \\"14\\", \\"16\\", \\"18\\"], [\\"17.8 kWh\\", \\"6.8 kWh\\", \\"65%\\"], [\\"12\\", \\"14\\", \\"10\\", \\"16\\", \\"8\\", \\"18\\"], [\\"5\\", \\"5\\", \\"4\\", \\"3\\", \\"1\\", \\"0\\"]]","[\\"100%\\", \\"94%\\", \\"71%\\", \\"53%\\", \\"24%\\", \\"8%\\"]","[[\\"3.6 kWh\\", \\"2.1 kWh\\", \\"100%\\"], \\"4\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>hour</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>hour</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Solar plant</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { hour: 8, kwh: 1.2, used: 2 },
  { hour: 10, kwh: 3.6, used: 1.5 },
  { hour: 12, kwh: 5.1, used: 2.2 },
  { hour: 14, kwh: 4.8, used: 3 },
  { hour: 16, kwh: 2.7, used: 3.9 },
  { hour: 18, kwh: 0.4, used: 4.4 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const made = rows.reduce((s, r) => s + r.kwh, 0);
  const sold = rows.reduce((s, r) => s + Math.max(0, r.kwh - r.used), 0);
  const used = rows.reduce((s, r) => s + r.used, 0) || 1;
  return [
    ['Made', \`\${made.toFixed(1)} kWh\`],
    ['Sold', \`\${sold.toFixed(1)} kWh\`],
    [
      'Own share',
      \`\${Math.round((rows.reduce((s, r) => s + Math.min(r.kwh, r.used), 0) / used) * 100)}%\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.hour))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.hour) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.hour}\`] = (sums[\` \${r.hour}\`] ?? 0) + r.kwh;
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
  { hour: 8, kwh: 1.2, used: 2 },
  { hour: 10, kwh: 3.6, used: 1.5 },
  { hour: 12, kwh: 5.1, used: 2.2 },
  { hour: 14, kwh: 4.8, used: 3 },
  { hour: 16, kwh: 2.7, used: 3.9 },
  { hour: 18, kwh: 0.4, used: 4.4 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const made = rows.reduce((s, r) => s + r.kwh, 0);
  const sold = rows.reduce((s, r) => s + Math.max(0, r.kwh - r.used), 0);
  const used = rows.reduce((s, r) => s + r.used, 0) || 1;
  return [
    ['Made', \`\${made.toFixed(1)} kWh\`],
    ['Sold', \`\${sold.toFixed(1)} kWh\`],
    [
      'Own share',
      \`\${Math.round((rows.reduce((s, r) => s + Math.min(r.kwh, r.used), 0) / used) * 100)}%\`,
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.hour))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.hour) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.hour}\`] = (sums[\` \${r.hour}\`] ?? 0) + r.kwh;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","10"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"hour\\", \\"kwh\\", \\"used\\"], [\\"8\\", \\"1.2\\", \\"2\\"], 6]","[[\\"0.4\\", \\"1.2\\", \\"2.7\\", \\"3.6\\", \\"4.8\\", \\"5.1\\"], \\"ascending\\"]","[[\\"12\\", \\"14\\", \\"10\\", \\"16\\", \\"8\\", \\"18\\"], \\"descending\\"]","1"]);` } },
  ],
};
