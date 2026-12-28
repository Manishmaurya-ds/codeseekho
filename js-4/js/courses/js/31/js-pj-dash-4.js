export default {
  id: 'js-pj-dash-4',
  title: { en: 'Dashboards: web and people', hi: 'Dashboards: web aur log' },
  blocks: [
    { h: { en: 'Fitness week', hi: 'Fitness hafta' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Steps` = average per day, rounded, `en-IN`; `Goal days` = days with at least 10000; `Sleep` = average as `7 h 21 min`. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Steps` = roz ka average, round, `en-IN`; `Goal days` = kam se kam 10000 wale din; `Sleep` = average `7 h 21 min`. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<header><h2>Fitness week</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', steps: 8200, sleep: 7.5, water: 6 },
  { day: 'Tue', steps: 11200, sleep: 6, water: 8 },
  { day: 'Wed', steps: 4300, sleep: 8, water: 5 },
  { day: 'Thu', steps: 10050, sleep: 7, water: 9 },
  { day: 'Fri', steps: 6900, sleep: 5.5, water: 7 },
  { day: 'Sat', steps: 15400, sleep: 9, water: 8 },
  { day: 'Sun', steps: 3100, sleep: 8.5, water: 4 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', steps: 8200, sleep: 7.5, water: 6 },
  { day: 'Tue', steps: 11200, sleep: 6, water: 8 },
  { day: 'Wed', steps: 4300, sleep: 8, water: 5 },
  { day: 'Thu', steps: 10050, sleep: 7, water: 9 },
  { day: 'Fri', steps: 6900, sleep: 5.5, water: 7 },
  { day: 'Sat', steps: 15400, sleep: 9, water: 8 },
  { day: 'Sun', steps: 3100, sleep: 8.5, water: 4 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const n = rows.length || 1;
  const sleep = Math.round(
    (rows.reduce((s, r) => s + r.sleep, 0) / n) * 60,
  );
  return [
    [
      'Steps',
      Math.round(rows.reduce((s, r) => s + r.steps, 0) / n).toLocaleString(
        'en-IN',
      ),
    ],
    ['Goal days', String(rows.filter((r) => r.steps >= 10000).length)],
    ['Sleep', \`\${Math.floor(sleep / 60)} h \${sleep % 60} min\`],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.day === 'Tue'))"],["x","numbers([]).length"]]},["[[\\"Steps\\", \\"8,450\\"], [\\"Goal days\\", \\"3\\"], [\\"Sleep\\", \\"7 h 21 min\\"]]","[[\\"Steps\\", \\"11,200\\"], [\\"Goal days\\", \\"1\\"], [\\"Sleep\\", \\"6 h 0 min\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `day` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `day` the sum of `steps`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `day` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `day` ka `steps` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<header><h2>Fitness week</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', steps: 8200, sleep: 7.5, water: 6 },
  { day: 'Tue', steps: 11200, sleep: 6, water: 8 },
  { day: 'Wed', steps: 4300, sleep: 8, water: 5 },
  { day: 'Thu', steps: 10050, sleep: 7, water: 9 },
  { day: 'Fri', steps: 6900, sleep: 5.5, water: 7 },
  { day: 'Sat', steps: 15400, sleep: 9, water: 8 },
  { day: 'Sun', steps: 3100, sleep: 8.5, water: 4 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const n = rows.length || 1;
  const sleep = Math.round(
    (rows.reduce((s, r) => s + r.sleep, 0) / n) * 60,
  );
  return [
    [
      'Steps',
      Math.round(rows.reduce((s, r) => s + r.steps, 0) / n).toLocaleString(
        'en-IN',
      ),
    ],
    ['Goal days', String(rows.filter((r) => r.steps >= 10000).length)],
    ['Sleep', \`\${Math.floor(sleep / 60)} h \${sleep % 60} min\`],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', steps: 8200, sleep: 7.5, water: 6 },
  { day: 'Tue', steps: 11200, sleep: 6, water: 8 },
  { day: 'Wed', steps: 4300, sleep: 8, water: 5 },
  { day: 'Thu', steps: 10050, sleep: 7, water: 9 },
  { day: 'Fri', steps: 6900, sleep: 5.5, water: 7 },
  { day: 'Sat', steps: 15400, sleep: 9, water: 8 },
  { day: 'Sun', steps: 3100, sleep: 8.5, water: 4 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const n = rows.length || 1;
  const sleep = Math.round(
    (rows.reduce((s, r) => s + r.sleep, 0) / n) * 60,
  );
  return [
    [
      'Steps',
      Math.round(rows.reduce((s, r) => s + r.steps, 0) / n).toLocaleString(
        'en-IN',
      ),
    ],
    ['Goal days', String(rows.filter((r) => r.steps >= 10000).length)],
    ['Sleep', \`\${Math.floor(sleep / 60)} h \${sleep % 60} min\`],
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
    sums[\` \${r.day}\`] = (sums[\` \${r.day}\`] ?? 0) + r.steps;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","Tue"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"Mon\\", \\"Tue\\", \\"Wed\\", \\"Thu\\", \\"Fri\\", \\"Sat\\", \\"Sun\\"], [\\"8,450\\", \\"3\\", \\"7 h 21 min\\"], [\\"Sat\\", \\"Tue\\", \\"Thu\\", \\"Mon\\", \\"Fri\\", \\"Wed\\", \\"Sun\\"], [\\"15400\\", \\"11200\\", \\"10050\\", \\"8200\\", \\"6900\\", \\"4300\\", \\"3100\\"]]","[\\"100%\\", \\"73%\\", \\"65%\\", \\"53%\\", \\"45%\\", \\"28%\\", \\"20%\\"]","[[\\"11,200\\", \\"1\\", \\"6 h 0 min\\"], \\"11200\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>day</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>day</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<header><h2>Fitness week</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { day: 'Mon', steps: 8200, sleep: 7.5, water: 6 },
  { day: 'Tue', steps: 11200, sleep: 6, water: 8 },
  { day: 'Wed', steps: 4300, sleep: 8, water: 5 },
  { day: 'Thu', steps: 10050, sleep: 7, water: 9 },
  { day: 'Fri', steps: 6900, sleep: 5.5, water: 7 },
  { day: 'Sat', steps: 15400, sleep: 9, water: 8 },
  { day: 'Sun', steps: 3100, sleep: 8.5, water: 4 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const n = rows.length || 1;
  const sleep = Math.round(
    (rows.reduce((s, r) => s + r.sleep, 0) / n) * 60,
  );
  return [
    [
      'Steps',
      Math.round(rows.reduce((s, r) => s + r.steps, 0) / n).toLocaleString(
        'en-IN',
      ),
    ],
    ['Goal days', String(rows.filter((r) => r.steps >= 10000).length)],
    ['Sleep', \`\${Math.floor(sleep / 60)} h \${sleep % 60} min\`],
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
    sums[\` \${r.day}\`] = (sums[\` \${r.day}\`] ?? 0) + r.steps;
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
  { day: 'Mon', steps: 8200, sleep: 7.5, water: 6 },
  { day: 'Tue', steps: 11200, sleep: 6, water: 8 },
  { day: 'Wed', steps: 4300, sleep: 8, water: 5 },
  { day: 'Thu', steps: 10050, sleep: 7, water: 9 },
  { day: 'Fri', steps: 6900, sleep: 5.5, water: 7 },
  { day: 'Sat', steps: 15400, sleep: 9, water: 8 },
  { day: 'Sun', steps: 3100, sleep: 8.5, water: 4 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const n = rows.length || 1;
  const sleep = Math.round(
    (rows.reduce((s, r) => s + r.sleep, 0) / n) * 60,
  );
  return [
    [
      'Steps',
      Math.round(rows.reduce((s, r) => s + r.steps, 0) / n).toLocaleString(
        'en-IN',
      ),
    ],
    ['Goal days', String(rows.filter((r) => r.steps >= 10000).length)],
    ['Sleep', \`\${Math.floor(sleep / 60)} h \${sleep % 60} min\`],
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
    sums[\` \${r.day}\`] = (sums[\` \${r.day}\`] ?? 0) + r.steps;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","Tue"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"day\\", \\"steps\\", \\"sleep\\", \\"water\\"], [\\"Mon\\", \\"8200\\", \\"7.5\\", \\"6\\"], 7]","[[\\"3100\\", \\"4300\\", \\"6900\\", \\"8200\\", \\"10050\\", \\"11200\\", \\"15400\\"], \\"ascending\\"]","[[\\"Sat\\", \\"Tue\\", \\"Thu\\", \\"Mon\\", \\"Fri\\", \\"Wed\\", \\"Sun\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'App errors', hi: 'App ke errors' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Error rate` with two digits; `Slowest hour`; `Budget` = allowed are 0.5 % of the requests: `left` or `used up`. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Error rate` do digits; `Slowest hour`; `Budget` = requests ka 0.5 % allowed: `left` ya `used up`. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>App errors</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { hour: 9, requests: 1200, errors: 6, ms: 120 },
  { hour: 10, requests: 2400, errors: 10, ms: 140 },
  { hour: 11, requests: 2600, errors: 91, ms: 480 },
  { hour: 12, requests: 2100, errors: 12, ms: 150 },
  { hour: 13, requests: 1900, errors: 5, ms: 135 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { hour: 9, requests: 1200, errors: 6, ms: 120 },
  { hour: 10, requests: 2400, errors: 10, ms: 140 },
  { hour: 11, requests: 2600, errors: 91, ms: 480 },
  { hour: 12, requests: 2100, errors: 12, ms: 150 },
  { hour: 13, requests: 1900, errors: 5, ms: 135 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const all = rows.reduce((s, r) => s + r.requests, 0) || 1;
  const bad = rows.reduce((s, r) => s + r.errors, 0);
  return [
    ['Error rate', \`\${((bad / all) * 100).toFixed(2)}%\`],
    [
      'Slowest hour',
      String(rows.toSorted((a, b) => b.ms - a.ms)[0]?.hour ?? '–'),
    ],
    ['Budget', bad <= all * 0.005 ? 'left' : 'used up'],
  ];
}`, test: 'return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.hour === 10))"],["x","numbers([]).length"]]},["[[\\"Error rate\\", \\"1.22%\\"], [\\"Slowest hour\\", \\"11\\"], [\\"Budget\\", \\"used up\\"]]","[[\\"Error rate\\", \\"0.42%\\"], [\\"Slowest hour\\", \\"10\\"], [\\"Budget\\", \\"left\\"]]","3"]);' } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `hour` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `hour` the sum of `errors`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `hour` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `hour` ka `errors` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>App errors</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { hour: 9, requests: 1200, errors: 6, ms: 120 },
  { hour: 10, requests: 2400, errors: 10, ms: 140 },
  { hour: 11, requests: 2600, errors: 91, ms: 480 },
  { hour: 12, requests: 2100, errors: 12, ms: 150 },
  { hour: 13, requests: 1900, errors: 5, ms: 135 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const all = rows.reduce((s, r) => s + r.requests, 0) || 1;
  const bad = rows.reduce((s, r) => s + r.errors, 0);
  return [
    ['Error rate', \`\${((bad / all) * 100).toFixed(2)}%\`],
    [
      'Slowest hour',
      String(rows.toSorted((a, b) => b.ms - a.ms)[0]?.hour ?? '–'),
    ],
    ['Budget', bad <= all * 0.005 ? 'left' : 'used up'],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { hour: 9, requests: 1200, errors: 6, ms: 120 },
  { hour: 10, requests: 2400, errors: 10, ms: 140 },
  { hour: 11, requests: 2600, errors: 91, ms: 480 },
  { hour: 12, requests: 2100, errors: 12, ms: 150 },
  { hour: 13, requests: 1900, errors: 5, ms: 135 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const all = rows.reduce((s, r) => s + r.requests, 0) || 1;
  const bad = rows.reduce((s, r) => s + r.errors, 0);
  return [
    ['Error rate', \`\${((bad / all) * 100).toFixed(2)}%\`],
    [
      'Slowest hour',
      String(rows.toSorted((a, b) => b.ms - a.ms)[0]?.hour ?? '–'),
    ],
    ['Budget', bad <= all * 0.005 ? 'left' : 'used up'],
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
    sums[\` \${r.hour}\`] = (sums[\` \${r.hour}\`] ?? 0) + r.errors;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","10"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"9\\", \\"10\\", \\"11\\", \\"12\\", \\"13\\"], [\\"1.22%\\", \\"11\\", \\"used up\\"], [\\"11\\", \\"12\\", \\"10\\", \\"9\\", \\"13\\"], [\\"91\\", \\"12\\", \\"10\\", \\"6\\", \\"5\\"]]","[\\"100%\\", \\"13%\\", \\"11%\\", \\"7%\\", \\"5%\\"]","[[\\"0.42%\\", \\"10\\", \\"left\\"], \\"10\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>hour</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>hour</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<header><h2>App errors</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { hour: 9, requests: 1200, errors: 6, ms: 120 },
  { hour: 10, requests: 2400, errors: 10, ms: 140 },
  { hour: 11, requests: 2600, errors: 91, ms: 480 },
  { hour: 12, requests: 2100, errors: 12, ms: 150 },
  { hour: 13, requests: 1900, errors: 5, ms: 135 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const all = rows.reduce((s, r) => s + r.requests, 0) || 1;
  const bad = rows.reduce((s, r) => s + r.errors, 0);
  return [
    ['Error rate', \`\${((bad / all) * 100).toFixed(2)}%\`],
    [
      'Slowest hour',
      String(rows.toSorted((a, b) => b.ms - a.ms)[0]?.hour ?? '–'),
    ],
    ['Budget', bad <= all * 0.005 ? 'left' : 'used up'],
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
    sums[\` \${r.hour}\`] = (sums[\` \${r.hour}\`] ?? 0) + r.errors;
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
  { hour: 9, requests: 1200, errors: 6, ms: 120 },
  { hour: 10, requests: 2400, errors: 10, ms: 140 },
  { hour: 11, requests: 2600, errors: 91, ms: 480 },
  { hour: 12, requests: 2100, errors: 12, ms: 150 },
  { hour: 13, requests: 1900, errors: 5, ms: 135 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const all = rows.reduce((s, r) => s + r.requests, 0) || 1;
  const bad = rows.reduce((s, r) => s + r.errors, 0);
  return [
    ['Error rate', \`\${((bad / all) * 100).toFixed(2)}%\`],
    [
      'Slowest hour',
      String(rows.toSorted((a, b) => b.ms - a.ms)[0]?.hour ?? '–'),
    ],
    ['Budget', bad <= all * 0.005 ? 'left' : 'used up'],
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
    sums[\` \${r.hour}\`] = (sums[\` \${r.hour}\`] ?? 0) + r.errors;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","10"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"hour\\", \\"requests\\", \\"errors\\", \\"ms\\"], [\\"9\\", \\"1200\\", \\"6\\", \\"120\\"], 5]","[[\\"1200\\", \\"1900\\", \\"2100\\", \\"2400\\", \\"2600\\"], \\"ascending\\"]","[[\\"11\\", \\"10\\", \\"12\\", \\"13\\", \\"9\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'Newsletter', hi: 'Newsletter' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Opened` in percent; `Click rate` = clicked / opened, one digit; `Best subject` = highest share of opened mails. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Opened` percent; `Click rate` = clicked / opened, ek digit; `Best subject` = opened ka sabse bada hissa. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Newsletter</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { mail: 'Hello', sent: 500, opened: 310, clicked: 90 },
  { mail: 'Offer', sent: 520, opened: 180, clicked: 75 },
  { mail: 'News', sent: 540, opened: 250, clicked: 20 },
  { mail: 'Survey', sent: 530, opened: 120, clicked: 66 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { mail: 'Hello', sent: 500, opened: 310, clicked: 90 },
  { mail: 'Offer', sent: 520, opened: 180, clicked: 75 },
  { mail: 'News', sent: 540, opened: 250, clicked: 20 },
  { mail: 'Survey', sent: 530, opened: 120, clicked: 66 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    [
      'Opened',
      \`\${Math.round((sum('opened') / (sum('sent') || 1)) * 100)}%\`,
    ],
    [
      'Click rate',
      \`\${((sum('clicked') / (sum('opened') || 1)) * 100).toFixed(1)}%\`,
    ],
    [
      'Best subject',
      rows.toSorted((a, b) => b.opened / b.sent - a.opened / a.sent)[0]
        ?.mail ?? '–',
    ],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.mail === 'Offer'))"],["x","numbers([]).length"]]},["[[\\"Opened\\", \\"41%\\"], [\\"Click rate\\", \\"29.2%\\"], [\\"Best subject\\", \\"Hello\\"]]","[[\\"Opened\\", \\"35%\\"], [\\"Click rate\\", \\"41.7%\\"], [\\"Best subject\\", \\"Offer\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `mail` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `mail` the sum of `opened`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `mail` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `mail` ka `opened` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Newsletter</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { mail: 'Hello', sent: 500, opened: 310, clicked: 90 },
  { mail: 'Offer', sent: 520, opened: 180, clicked: 75 },
  { mail: 'News', sent: 540, opened: 250, clicked: 20 },
  { mail: 'Survey', sent: 530, opened: 120, clicked: 66 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    [
      'Opened',
      \`\${Math.round((sum('opened') / (sum('sent') || 1)) * 100)}%\`,
    ],
    [
      'Click rate',
      \`\${((sum('clicked') / (sum('opened') || 1)) * 100).toFixed(1)}%\`,
    ],
    [
      'Best subject',
      rows.toSorted((a, b) => b.opened / b.sent - a.opened / a.sent)[0]
        ?.mail ?? '–',
    ],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { mail: 'Hello', sent: 500, opened: 310, clicked: 90 },
  { mail: 'Offer', sent: 520, opened: 180, clicked: 75 },
  { mail: 'News', sent: 540, opened: 250, clicked: 20 },
  { mail: 'Survey', sent: 530, opened: 120, clicked: 66 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    [
      'Opened',
      \`\${Math.round((sum('opened') / (sum('sent') || 1)) * 100)}%\`,
    ],
    [
      'Click rate',
      \`\${((sum('clicked') / (sum('opened') || 1)) * 100).toFixed(1)}%\`,
    ],
    [
      'Best subject',
      rows.toSorted((a, b) => b.opened / b.sent - a.opened / a.sent)[0]
        ?.mail ?? '–',
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.mail))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.mail) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.mail}\`] = (sums[\` \${r.mail}\`] ?? 0) + r.opened;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","Offer"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"Hello\\", \\"Offer\\", \\"News\\", \\"Survey\\"], [\\"41%\\", \\"29.2%\\", \\"Hello\\"], [\\"Hello\\", \\"News\\", \\"Offer\\", \\"Survey\\"], [\\"310\\", \\"250\\", \\"180\\", \\"120\\"]]","[\\"100%\\", \\"81%\\", \\"58%\\", \\"39%\\"]","[[\\"35%\\", \\"41.7%\\", \\"Offer\\"], \\"180\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>mail</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>mail</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Newsletter</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { mail: 'Hello', sent: 500, opened: 310, clicked: 90 },
  { mail: 'Offer', sent: 520, opened: 180, clicked: 75 },
  { mail: 'News', sent: 540, opened: 250, clicked: 20 },
  { mail: 'Survey', sent: 530, opened: 120, clicked: 66 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    [
      'Opened',
      \`\${Math.round((sum('opened') / (sum('sent') || 1)) * 100)}%\`,
    ],
    [
      'Click rate',
      \`\${((sum('clicked') / (sum('opened') || 1)) * 100).toFixed(1)}%\`,
    ],
    [
      'Best subject',
      rows.toSorted((a, b) => b.opened / b.sent - a.opened / a.sent)[0]
        ?.mail ?? '–',
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.mail))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.mail) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.mail}\`] = (sums[\` \${r.mail}\`] ?? 0) + r.opened;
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
  { mail: 'Hello', sent: 500, opened: 310, clicked: 90 },
  { mail: 'Offer', sent: 520, opened: 180, clicked: 75 },
  { mail: 'News', sent: 540, opened: 250, clicked: 20 },
  { mail: 'Survey', sent: 530, opened: 120, clicked: 66 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const sum = (k) => rows.reduce((s, r) => s + r[k], 0);
  return [
    [
      'Opened',
      \`\${Math.round((sum('opened') / (sum('sent') || 1)) * 100)}%\`,
    ],
    [
      'Click rate',
      \`\${((sum('clicked') / (sum('opened') || 1)) * 100).toFixed(1)}%\`,
    ],
    [
      'Best subject',
      rows.toSorted((a, b) => b.opened / b.sent - a.opened / a.sent)[0]
        ?.mail ?? '–',
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.mail))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.mail) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.mail}\`] = (sums[\` \${r.mail}\`] ?? 0) + r.opened;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","Offer"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"mail\\", \\"sent\\", \\"opened\\", \\"clicked\\"], [\\"Hello\\", \\"500\\", \\"310\\", \\"90\\"], 4]","[[\\"500\\", \\"520\\", \\"530\\", \\"540\\"], \\"ascending\\"]","[[\\"News\\", \\"Survey\\", \\"Offer\\", \\"Hello\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'City traffic', hi: 'Shehar ka traffic' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Cars` with `en-IN`; `Flow` = average of speed / limit, whole percent; `Jam` = the road with the lowest share, but only if it is below 50 %, otherwise `none`. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Cars` `en-IN`; `Flow` = speed / limit ka average, poora percent; `Jam` = sabse kam hisse wali sadak, sirf 50 % se kam ho toh, warna `none`. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>City traffic</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { road: 'Ring road', cars: 4200, speed: 38, limit: 60 },
  { road: 'MG Road', cars: 2600, speed: 14, limit: 40 },
  { road: 'Bridge', cars: 3100, speed: 22, limit: 50 },
  { road: 'Station Road', cars: 1800, speed: 31, limit: 40 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { road: 'Ring road', cars: 4200, speed: 38, limit: 60 },
  { road: 'MG Road', cars: 2600, speed: 14, limit: 40 },
  { road: 'Bridge', cars: 3100, speed: 22, limit: 50 },
  { road: 'Station Road', cars: 1800, speed: 31, limit: 40 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const flow = (r) => r.speed / r.limit;
  const slow = rows.toSorted((a, b) => flow(a) - flow(b))[0];
  return [
    ['Cars', rows.reduce((s, r) => s + r.cars, 0).toLocaleString('en-IN')],
    [
      'Flow',
      \`\${Math.round((rows.reduce((s, r) => s + flow(r), 0) / (rows.length || 1)) * 100)}%\`,
    ],
    ['Jam', slow && flow(slow) < 0.5 ? slow.road : 'none'],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.road === 'MG Road'))"],["x","numbers([]).length"]]},["[[\\"Cars\\", \\"11,700\\"], [\\"Flow\\", \\"55%\\"], [\\"Jam\\", \\"MG Road\\"]]","[[\\"Cars\\", \\"2,600\\"], [\\"Flow\\", \\"35%\\"], [\\"Jam\\", \\"MG Road\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `road` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `road` the sum of `cars`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `road` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `road` ka `cars` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>City traffic</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { road: 'Ring road', cars: 4200, speed: 38, limit: 60 },
  { road: 'MG Road', cars: 2600, speed: 14, limit: 40 },
  { road: 'Bridge', cars: 3100, speed: 22, limit: 50 },
  { road: 'Station Road', cars: 1800, speed: 31, limit: 40 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const flow = (r) => r.speed / r.limit;
  const slow = rows.toSorted((a, b) => flow(a) - flow(b))[0];
  return [
    ['Cars', rows.reduce((s, r) => s + r.cars, 0).toLocaleString('en-IN')],
    [
      'Flow',
      \`\${Math.round((rows.reduce((s, r) => s + flow(r), 0) / (rows.length || 1)) * 100)}%\`,
    ],
    ['Jam', slow && flow(slow) < 0.5 ? slow.road : 'none'],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { road: 'Ring road', cars: 4200, speed: 38, limit: 60 },
  { road: 'MG Road', cars: 2600, speed: 14, limit: 40 },
  { road: 'Bridge', cars: 3100, speed: 22, limit: 50 },
  { road: 'Station Road', cars: 1800, speed: 31, limit: 40 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const flow = (r) => r.speed / r.limit;
  const slow = rows.toSorted((a, b) => flow(a) - flow(b))[0];
  return [
    ['Cars', rows.reduce((s, r) => s + r.cars, 0).toLocaleString('en-IN')],
    [
      'Flow',
      \`\${Math.round((rows.reduce((s, r) => s + flow(r), 0) / (rows.length || 1)) * 100)}%\`,
    ],
    ['Jam', slow && flow(slow) < 0.5 ? slow.road : 'none'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.road))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.road) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.road}\`] = (sums[\` \${r.road}\`] ?? 0) + r.cars;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","MG Road"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"Ring road\\", \\"MG Road\\", \\"Bridge\\", \\"Station Road\\"], [\\"11,700\\", \\"55%\\", \\"MG Road\\"], [\\"Ring road\\", \\"Bridge\\", \\"MG Road\\", \\"Station Road\\"], [\\"4200\\", \\"3100\\", \\"2600\\", \\"1800\\"]]","[\\"100%\\", \\"74%\\", \\"62%\\", \\"43%\\"]","[[\\"2,600\\", \\"35%\\", \\"MG Road\\"], \\"2600\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>road</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>road</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>City traffic</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { road: 'Ring road', cars: 4200, speed: 38, limit: 60 },
  { road: 'MG Road', cars: 2600, speed: 14, limit: 40 },
  { road: 'Bridge', cars: 3100, speed: 22, limit: 50 },
  { road: 'Station Road', cars: 1800, speed: 31, limit: 40 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const flow = (r) => r.speed / r.limit;
  const slow = rows.toSorted((a, b) => flow(a) - flow(b))[0];
  return [
    ['Cars', rows.reduce((s, r) => s + r.cars, 0).toLocaleString('en-IN')],
    [
      'Flow',
      \`\${Math.round((rows.reduce((s, r) => s + flow(r), 0) / (rows.length || 1)) * 100)}%\`,
    ],
    ['Jam', slow && flow(slow) < 0.5 ? slow.road : 'none'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.road))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.road) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.road}\`] = (sums[\` \${r.road}\`] ?? 0) + r.cars;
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
  { road: 'Ring road', cars: 4200, speed: 38, limit: 60 },
  { road: 'MG Road', cars: 2600, speed: 14, limit: 40 },
  { road: 'Bridge', cars: 3100, speed: 22, limit: 50 },
  { road: 'Station Road', cars: 1800, speed: 31, limit: 40 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const flow = (r) => r.speed / r.limit;
  const slow = rows.toSorted((a, b) => flow(a) - flow(b))[0];
  return [
    ['Cars', rows.reduce((s, r) => s + r.cars, 0).toLocaleString('en-IN')],
    [
      'Flow',
      \`\${Math.round((rows.reduce((s, r) => s + flow(r), 0) / (rows.length || 1)) * 100)}%\`,
    ],
    ['Jam', slow && flow(slow) < 0.5 ? slow.road : 'none'],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.road))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.road) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.road}\`] = (sums[\` \${r.road}\`] ?? 0) + r.cars;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","MG Road"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"road\\", \\"cars\\", \\"speed\\", \\"limit\\"], [\\"Ring road\\", \\"4200\\", \\"38\\", \\"60\\"], 4]","[[\\"1800\\", \\"2600\\", \\"3100\\", \\"4200\\"], \\"ascending\\"]","[[\\"Ring road\\", \\"Bridge\\", \\"MG Road\\", \\"Station Road\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'Election night', hi: 'Election ki raat' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: two invented parties: `Turnout` = votes / voters, one digit; `Lead` = `Ashoka +1200` (the party with more votes and the difference); `Close` = areas with a difference below 200. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: do banawati parties: `Turnout` = votes / voters, ek digit; `Lead` = `Ashoka +1200` (zyada votes wali party aur farq); `Close` = 200 se kam farq wale areas. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Election night</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { area: 'North', ashoka: 4200, banyan: 3900, voters: 9800 },
  { area: 'South', ashoka: 2800, banyan: 5100, voters: 9000 },
  { area: 'East', ashoka: 3600, banyan: 3500, voters: 8200 },
  { area: 'West', ashoka: 5200, banyan: 2100, voters: 9400 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { area: 'North', ashoka: 4200, banyan: 3900, voters: 9800 },
  { area: 'South', ashoka: 2800, banyan: 5100, voters: 9000 },
  { area: 'East', ashoka: 3600, banyan: 3500, voters: 8200 },
  { area: 'West', ashoka: 5200, banyan: 2100, voters: 9400 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const a = rows.reduce((s, r) => s + r.ashoka, 0);
  const b = rows.reduce((s, r) => s + r.banyan, 0);
  const v = rows.reduce((s, r) => s + r.voters, 0) || 1;
  return [
    ['Turnout', \`\${(((a + b) / v) * 100).toFixed(1)}%\`],
    [
      'Lead',
      a === b
        ? 'even'
        : \`\${a > b ? 'Ashoka' : 'Banyan'} +\${Math.abs(a - b)}\`,
    ],
    [
      'Close',
      String(
        rows.filter((r) => Math.abs(r.ashoka - r.banyan) < 200).length,
      ),
    ],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.area === 'South'))"],["x","numbers([]).length"]]},["[[\\"Turnout\\", \\"83.5%\\"], [\\"Lead\\", \\"Ashoka +1200\\"], [\\"Close\\", \\"1\\"]]","[[\\"Turnout\\", \\"87.8%\\"], [\\"Lead\\", \\"Banyan +2300\\"], [\\"Close\\", \\"0\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `area` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `area` the sum of `ashoka − banyan`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest, never below 0 and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `area` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `area` ka `ashoka − banyan` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent, 0 se kam nahi aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Election night</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { area: 'North', ashoka: 4200, banyan: 3900, voters: 9800 },
  { area: 'South', ashoka: 2800, banyan: 5100, voters: 9000 },
  { area: 'East', ashoka: 3600, banyan: 3500, voters: 8200 },
  { area: 'West', ashoka: 5200, banyan: 2100, voters: 9400 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const a = rows.reduce((s, r) => s + r.ashoka, 0);
  const b = rows.reduce((s, r) => s + r.banyan, 0);
  const v = rows.reduce((s, r) => s + r.voters, 0) || 1;
  return [
    ['Turnout', \`\${(((a + b) / v) * 100).toFixed(1)}%\`],
    [
      'Lead',
      a === b
        ? 'even'
        : \`\${a > b ? 'Ashoka' : 'Banyan'} +\${Math.abs(a - b)}\`,
    ],
    [
      'Close',
      String(
        rows.filter((r) => Math.abs(r.ashoka - r.banyan) < 200).length,
      ),
    ],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { area: 'North', ashoka: 4200, banyan: 3900, voters: 9800 },
  { area: 'South', ashoka: 2800, banyan: 5100, voters: 9000 },
  { area: 'East', ashoka: 3600, banyan: 3500, voters: 8200 },
  { area: 'West', ashoka: 5200, banyan: 2100, voters: 9400 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const a = rows.reduce((s, r) => s + r.ashoka, 0);
  const b = rows.reduce((s, r) => s + r.banyan, 0);
  const v = rows.reduce((s, r) => s + r.voters, 0) || 1;
  return [
    ['Turnout', \`\${(((a + b) / v) * 100).toFixed(1)}%\`],
    [
      'Lead',
      a === b
        ? 'even'
        : \`\${a > b ? 'Ashoka' : 'Banyan'} +\${Math.abs(a - b)}\`,
    ],
    [
      'Close',
      String(
        rows.filter((r) => Math.abs(r.ashoka - r.banyan) < 200).length,
      ),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.area))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.area) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.area}\`] = (sums[\` \${r.area}\`] ?? 0) + r.ashoka - r.banyan;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.max(0, Math.round((x / list[0][1]) * 100))}%"></i><b>\${Math.round(x)}</b></div>\`,
    )
    .join('');
}
$('#filter').addEventListener('change', () => {
  only = $('#filter').value;
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","South"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"North\\", \\"South\\", \\"East\\", \\"West\\"], [\\"83.5%\\", \\"Ashoka +1200\\", \\"1\\"], [\\"West\\", \\"North\\", \\"East\\", \\"South\\"], [\\"3100\\", \\"300\\", \\"100\\", \\"-2300\\"]]","[\\"100%\\", \\"10%\\", \\"3%\\", \\"0%\\"]","[[\\"87.8%\\", \\"Banyan +2300\\", \\"0\\"], \\"-2300\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>area</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>area</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<header><h2>Election night</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { area: 'North', ashoka: 4200, banyan: 3900, voters: 9800 },
  { area: 'South', ashoka: 2800, banyan: 5100, voters: 9000 },
  { area: 'East', ashoka: 3600, banyan: 3500, voters: 8200 },
  { area: 'West', ashoka: 5200, banyan: 2100, voters: 9400 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const a = rows.reduce((s, r) => s + r.ashoka, 0);
  const b = rows.reduce((s, r) => s + r.banyan, 0);
  const v = rows.reduce((s, r) => s + r.voters, 0) || 1;
  return [
    ['Turnout', \`\${(((a + b) / v) * 100).toFixed(1)}%\`],
    [
      'Lead',
      a === b
        ? 'even'
        : \`\${a > b ? 'Ashoka' : 'Banyan'} +\${Math.abs(a - b)}\`,
    ],
    [
      'Close',
      String(
        rows.filter((r) => Math.abs(r.ashoka - r.banyan) < 200).length,
      ),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.area))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.area) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.area}\`] = (sums[\` \${r.area}\`] ?? 0) + r.ashoka - r.banyan;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.max(0, Math.round((x / list[0][1]) * 100))}%"></i><b>\${Math.round(x)}</b></div>\`,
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
  { area: 'North', ashoka: 4200, banyan: 3900, voters: 9800 },
  { area: 'South', ashoka: 2800, banyan: 5100, voters: 9000 },
  { area: 'East', ashoka: 3600, banyan: 3500, voters: 8200 },
  { area: 'West', ashoka: 5200, banyan: 2100, voters: 9400 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const a = rows.reduce((s, r) => s + r.ashoka, 0);
  const b = rows.reduce((s, r) => s + r.banyan, 0);
  const v = rows.reduce((s, r) => s + r.voters, 0) || 1;
  return [
    ['Turnout', \`\${(((a + b) / v) * 100).toFixed(1)}%\`],
    [
      'Lead',
      a === b
        ? 'even'
        : \`\${a > b ? 'Ashoka' : 'Banyan'} +\${Math.abs(a - b)}\`,
    ],
    [
      'Close',
      String(
        rows.filter((r) => Math.abs(r.ashoka - r.banyan) < 200).length,
      ),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.area))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.area) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.area}\`] = (sums[\` \${r.area}\`] ?? 0) + r.ashoka - r.banyan;
  const list = Object.entries(sums).sort((a, b) => b[1] - a[1]);
  $('#bars').innerHTML = list
    .map(
      ([name, x]) =>
        \`<div><span>\${name.trim()}</span><i style="--w: \${Math.max(0, Math.round((x / list[0][1]) * 100))}%"></i><b>\${Math.round(x)}</b></div>\`,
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","South"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"area\\", \\"ashoka\\", \\"banyan\\", \\"voters\\"], [\\"North\\", \\"4200\\", \\"3900\\", \\"9800\\"], 4]","[[\\"2800\\", \\"3600\\", \\"4200\\", \\"5200\\"], \\"ascending\\"]","[[\\"West\\", \\"North\\", \\"East\\", \\"South\\"], \\"descending\\"]","1"]);` } },
    { h: { en: 'Course platform', hi: 'Course platform' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** `numbers(rows)` calculates the three tiles from any rows: a list `[[label, text], …]`: `Learners` = started, `en-IN`; `Finished` in percent; `Stars` = average weighted by `finished`, two digits. (No rows at all must not crash.)', hi: '**Step 1.** `numbers(rows)` kinhi bhi rows se teen tiles calculate kare: list `[[label, text], …]`: `Learners` = started, `en-IN`; `Finished` percent; `Stars` = `finished` se weighted average, do digits. (Zero rows par crash nahi.)' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>Course platform</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { course: 'HTML', started: 900, finished: 540, stars: 4.6 },
  { course: 'CSS', started: 700, finished: 350, stars: 4.4 },
  { course: 'JavaScript', started: 1200, finished: 420, stars: 4.8 },
  { course: 'SQL', started: 500, finished: 300, stars: 4.5 },
];
let only = 'All';
let sort = { by: null, down: false };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { course: 'HTML', started: 900, finished: 540, stars: 4.6 },
  { course: 'CSS', started: 700, finished: 350, stars: 4.4 },
  { course: 'JavaScript', started: 1200, finished: 420, stars: 4.8 },
  { course: 'SQL', started: 500, finished: 300, stars: 4.5 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const s = rows.reduce((a, r) => a + r.started, 0);
  const f = rows.reduce((a, r) => a + r.finished, 0);
  return [
    ['Learners', s.toLocaleString('en-IN')],
    ['Finished', \`\${Math.round((f / (s || 1)) * 100)}%\`],
    [
      'Stars',
      (
        rows.reduce((a, r) => a + r.stars * r.finished, 0) / (f || 1)
      ).toFixed(2),
    ],
  ];
}`, test: `return jsx({"do":[["x","numbers(ROWS)"],["x","numbers(ROWS.filter((r) => r.course === 'CSS'))"],["x","numbers([]).length"]]},["[[\\"Learners\\", \\"3,300\\"], [\\"Finished\\", \\"49%\\"], [\\"Stars\\", \\"4.59\\"]]","[[\\"Learners\\", \\"700\\"], [\\"Finished\\", \\"50%\\"], [\\"Stars\\", \\"4.40\\"]]","3"]);` } },
    { exercise: { task: { en: '**Step 2.** `#filter` gets `All` and each different `course` as options. `render()` takes the fitting rows, puts the tiles into `#tiles` (`<div><small>label</small><b>text</b></div>`) and the bars into `#bars`: per `course` the sum of `finished`, largest first: `<div><span>name</span><i style="--w: 80%"></i><b>123</b></div>` (percent of the largest and number rounded). It runs at the start and with each `change`.', hi: '**Step 2.** `#filter` mein `All` aur har alag `course` option. `render()` fit rows le, tiles `#tiles` mein (`<div><small>label</small><b>text</b></div>`) aur bars `#bars` mein: har `course` ka `finished` ka jod, bada pehle: `<div><span>naam</span><i style="--w: 80%"></i><b>123</b></div>` (sabse bade ka percent aur number round). Shuru mein aur har `change` par.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>Course platform</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { course: 'HTML', started: 900, finished: 540, stars: 4.6 },
  { course: 'CSS', started: 700, finished: 350, stars: 4.4 },
  { course: 'JavaScript', started: 1200, finished: 420, stars: 4.8 },
  { course: 'SQL', started: 500, finished: 300, stars: 4.5 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const s = rows.reduce((a, r) => a + r.started, 0);
  const f = rows.reduce((a, r) => a + r.finished, 0);
  return [
    ['Learners', s.toLocaleString('en-IN')],
    ['Finished', \`\${Math.round((f / (s || 1)) * 100)}%\`],
    [
      'Stars',
      (
        rows.reduce((a, r) => a + r.stars * r.finished, 0) / (f || 1)
      ).toFixed(2),
    ],
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { course: 'HTML', started: 900, finished: 540, stars: 4.6 },
  { course: 'CSS', started: 700, finished: 350, stars: 4.4 },
  { course: 'JavaScript', started: 1200, finished: 420, stars: 4.8 },
  { course: 'SQL', started: 500, finished: 300, stars: 4.5 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const s = rows.reduce((a, r) => a + r.started, 0);
  const f = rows.reduce((a, r) => a + r.finished, 0);
  return [
    ['Learners', s.toLocaleString('en-IN')],
    ['Finished', \`\${Math.round((f / (s || 1)) * 100)}%\`],
    [
      'Stars',
      (
        rows.reduce((a, r) => a + r.stars * r.finished, 0) / (f || 1)
      ).toFixed(2),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.course))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.course) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.course}\`] = (sums[\` \${r.course}\`] ?? 0) + r.finished;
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
render();`, test: `return jsx({"do":[["x","[see('#filter option'), see('#tiles b'), see('#bars span'), see('#bars b')]"],["x","[...document.querySelectorAll('#bars i')].map((i) => i.style.getPropertyValue('--w'))"],["pick","#filter","CSS"],["x","[see('#tiles b'), see('#bars b')]"]]},["[[\\"All\\", \\"HTML\\", \\"CSS\\", \\"JavaScript\\", \\"SQL\\"], [\\"3,300\\", \\"49%\\", \\"4.59\\"], [\\"HTML\\", \\"JavaScript\\", \\"CSS\\", \\"SQL\\"], [\\"540\\", \\"420\\", \\"350\\", \\"300\\"]]","[\\"100%\\", \\"78%\\", \\"65%\\", \\"56%\\"]","[[\\"700\\", \\"50%\\", \\"4.40\\"], \\"350\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** The table: heads as `<th><button>course</button></th>`, a row per entry; the filter counts here, too. A click on a head sorts by it (numbers as numbers), a second click the other way round; this `th` has `aria-sort="ascending"` or `"descending"`.', hi: '**Step 3.** Table: heads `<th><button>course</button></th>`, har entry ki row; filter yahan bhi. Head par click usse sort (numbers number ki tarah), doosra click ulta; us `th` par `aria-sort="ascending"` ya `"descending"`.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<header><h2>Course platform</h2><select id="filter" aria-label="Filter"></select></header>
<div class="tiles" id="tiles"></div>
<div id="bars"></div>
<div class="wide"><table><thead><tr></tr></thead><tbody></tbody></table></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = [
  { course: 'HTML', started: 900, finished: 540, stars: 4.6 },
  { course: 'CSS', started: 700, finished: 350, stars: 4.4 },
  { course: 'JavaScript', started: 1200, finished: 420, stars: 4.8 },
  { course: 'SQL', started: 500, finished: 300, stars: 4.5 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const s = rows.reduce((a, r) => a + r.started, 0);
  const f = rows.reduce((a, r) => a + r.finished, 0);
  return [
    ['Learners', s.toLocaleString('en-IN')],
    ['Finished', \`\${Math.round((f / (s || 1)) * 100)}%\`],
    [
      'Stars',
      (
        rows.reduce((a, r) => a + r.stars * r.finished, 0) / (f || 1)
      ).toFixed(2),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.course))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.course) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.course}\`] = (sums[\` \${r.course}\`] ?? 0) + r.finished;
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
  { course: 'HTML', started: 900, finished: 540, stars: 4.6 },
  { course: 'CSS', started: 700, finished: 350, stars: 4.4 },
  { course: 'JavaScript', started: 1200, finished: 420, stars: 4.8 },
  { course: 'SQL', started: 500, finished: 300, stars: 4.5 },
];
let only = 'All';
let sort = { by: null, down: false };

function numbers(rows) {
  const s = rows.reduce((a, r) => a + r.started, 0);
  const f = rows.reduce((a, r) => a + r.finished, 0);
  return [
    ['Learners', s.toLocaleString('en-IN')],
    ['Finished', \`\${Math.round((f / (s || 1)) * 100)}%\`],
    [
      'Stars',
      (
        rows.reduce((a, r) => a + r.stars * r.finished, 0) / (f || 1)
      ).toFixed(2),
    ],
  ];
}

$('#filter').innerHTML = ['All', ...new Set(ROWS.map((r) => r.course))]
  .map((x) => \`<option>\${x}</option>\`)
  .join('');
const chosen = () =>
  ROWS.filter((r) => only === 'All' || String(r.course) === only);
function render() {
  const rows = chosen();
  $('#tiles').innerHTML = numbers(rows)
    .map(
      ([label, text]) => \`<div><small>\${label}</small><b>\${text}</b></div>\`,
    )
    .join('');
  const sums = {};
  for (const r of rows)
    sums[\` \${r.course}\`] = (sums[\` \${r.course}\`] ?? 0) + r.finished;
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
table();`, test: `return jsx({"do":[["x","[see('th'), see('tbody tr:first-child td'), document.querySelectorAll('tbody tr').length]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(2)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["click","th:nth-child(2) button"],["x","[see('tbody td:nth-child(1)'), document.querySelector('[aria-sort]').getAttribute('aria-sort')]"],["pick","#filter","CSS"],["x","document.querySelectorAll('tbody tr').length"]]},["[[\\"course\\", \\"started\\", \\"finished\\", \\"stars\\"], [\\"HTML\\", \\"900\\", \\"540\\", \\"4.6\\"], 4]","[[\\"500\\", \\"700\\", \\"900\\", \\"1200\\"], \\"ascending\\"]","[[\\"JavaScript\\", \\"HTML\\", \\"CSS\\", \\"SQL\\"], \\"descending\\"]","1"]);` } },
  ],
};
