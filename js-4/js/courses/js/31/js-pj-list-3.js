export default {
  id: 'js-pj-list-3',
  title: { en: 'List apps: travel, sport, work', hi: 'List apps: travel, sport, kaam' },
  blocks: [
    { h: { en: 'Cricket scorer', hi: 'Cricket scorer' } },
    { result: 3 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`107 runs, best Asha\`; without entries \`0 runs\`. An item looks like \`{ name: 'Rohit', runs: 45 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`107 runs, best Asha\`; na hon toh \`0 runs\`. Ek item: \`{ name: 'Rohit', runs: 45 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Cricket scorer</h2><p id="summary"></p>
<form><input name="name" placeholder="Batter" aria-label="Batter" required><input name="runs" type="number" step="any" placeholder="Runs" aria-label="Runs" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name}: \${item.runs}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name}: \${item.runs}\`;

function summary(items) {
  const best = items.toSorted((a, b) => b.runs - a.runs)[0];
  return best
    ? \`\${items.reduce((s, i) => s + i.runs, 0)} runs, best \${best.name}\`
    : '0 runs';
}`, test: `return jsx({"do":[["x","summary([{ name: 'Rohit', runs: 45 }, { name: 'Asha', runs: 62 }])"],["x","summary([{ name: 'Asha', runs: 62 }])"],["x","summary([])"]]},["\\"107 runs, best Asha\\"","\\"62 runs, best Asha\\"","\\"0 runs\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Cricket scorer</h2><p id="summary"></p>
<form><input name="name" placeholder="Batter" aria-label="Batter" required><input name="runs" type="number" step="any" placeholder="Runs" aria-label="Runs" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name}: \${item.runs}\`;

function summary(items) {
  const best = items.toSorted((a, b) => b.runs - a.runs)[0];
  return best
    ? \`\${items.reduce((s, i) => s + i.runs, 0)} runs, best \${best.name}\`
    : '0 runs';
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name}: \${item.runs}\`;

function summary(items) {
  const best = items.toSorted((a, b) => b.runs - a.runs)[0];
  return best
    ? \`\${items.reduce((s, i) => s + i.runs, 0)} runs, best \${best.name}\`
    : '0 runs';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ name: data.get('name'), runs: Number(data.get('runs')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"name\\"]","Rohit"],["type","[name=\\"runs\\"]","45"],["submit","form"],["type","[name=\\"name\\"]","Asha"],["type","[name=\\"runs\\"]","62"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 runs\\"","[[\\"Rohit: 45\\", \\"Asha: 62\\"], \\"107 runs, best Asha\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Cricket scorer</h2><p id="summary"></p>
<form><input name="name" placeholder="Batter" aria-label="Batter" required><input name="runs" type="number" step="any" placeholder="Runs" aria-label="Runs" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name}: \${item.runs}\`;

function summary(items) {
  const best = items.toSorted((a, b) => b.runs - a.runs)[0];
  return best
    ? \`\${items.reduce((s, i) => s + i.runs, 0)} runs, best \${best.name}\`
    : '0 runs';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ name: data.get('name'), runs: Number(data.get('runs')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name}: \${item.runs}\`;

function summary(items) {
  const best = items.toSorted((a, b) => b.runs - a.runs)[0];
  return best
    ? \`\${items.reduce((s, i) => s + i.runs, 0)} runs, best \${best.name}\`
    : '0 runs';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ name: data.get('name'), runs: Number(data.get('runs')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"name\\"]","Rohit"],["type","[name=\\"runs\\"]","45"],["submit","form"],["type","[name=\\"name\\"]","Asha"],["type","[name=\\"runs\\"]","62"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Asha: 62\\", \\"62 runs, best Asha\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `batsmen`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `batsmen`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Cricket scorer</h2><p id="summary"></p>
<form><input name="name" placeholder="Batter" aria-label="Batter" required><input name="runs" type="number" step="any" placeholder="Runs" aria-label="Runs" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name}: \${item.runs}\`;

function summary(items) {
  const best = items.toSorted((a, b) => b.runs - a.runs)[0];
  return best
    ? \`\${items.reduce((s, i) => s + i.runs, 0)} runs, best \${best.name}\`
    : '0 runs';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ name: data.get('name'), runs: Number(data.get('runs')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

// Step 4: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name}: \${item.runs}\`;

function summary(items) {
  const best = items.toSorted((a, b) => b.runs - a.runs)[0];
  return best
    ? \`\${items.reduce((s, i) => s + i.runs, 0)} runs, best \${best.name}\`
    : '0 runs';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ name: data.get('name'), runs: Number(data.get('runs')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

function save() {
  localStorage.setItem('batsmen', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('batsmen')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"name\\"]","Rohit"],["type","[name=\\"runs\\"]","45"],["submit","form"],["x","JSON.parse(localStorage.getItem('batsmen'))"],["x","(() => { localStorage.setItem('batsmen', JSON.stringify([{ name: 'Asha', runs: 62 }, { name: 'Rohit', runs: 45 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('batsmen')).length"]]},["[{ name: \\"Rohit\\", runs: 45 }]","[[\\"Asha: 62\\", \\"Rohit: 45\\"], \\"107 runs, best Asha\\"]","1"]);` } },
    { h: { en: 'Stock list', hi: 'Stock list' } },
    { result: 7 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Order: Pens\`: all with fewer than 10 pieces, otherwise \`Enough of everything\`. An item looks like \`{ product: 'Pens', count: 3 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Order: Pens\`: 10 se kam wale, warna \`Enough of everything\`. Ek item: \`{ product: 'Pens', count: 3 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Stock list</h2><p id="summary"></p>
<form><input name="product" placeholder="Product" aria-label="Product" required><input name="count" type="number" step="any" placeholder="Pieces" aria-label="Pieces" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.product}: \${item.count}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.product}: \${item.count}\`;

function summary(items) {
  const low = items.filter((i) => i.count < 10).map((i) => i.product);
  return low.length ? \`Order: \${low.join(', ')}\` : 'Enough of everything';
}`, test: `return jsx({"do":[["x","summary([{ product: 'Pens', count: 3 }, { product: 'Mugs', count: 40 }])"],["x","summary([{ product: 'Mugs', count: 40 }])"],["x","summary([])"]]},["\\"Order: Pens\\"","\\"Enough of everything\\"","\\"Enough of everything\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Stock list</h2><p id="summary"></p>
<form><input name="product" placeholder="Product" aria-label="Product" required><input name="count" type="number" step="any" placeholder="Pieces" aria-label="Pieces" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.product}: \${item.count}\`;

function summary(items) {
  const low = items.filter((i) => i.count < 10).map((i) => i.product);
  return low.length ? \`Order: \${low.join(', ')}\` : 'Enough of everything';
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.product}: \${item.count}\`;

function summary(items) {
  const low = items.filter((i) => i.count < 10).map((i) => i.product);
  return low.length ? \`Order: \${low.join(', ')}\` : 'Enough of everything';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({
    product: data.get('product'),
    count: Number(data.get('count')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"product\\"]","Pens"],["type","[name=\\"count\\"]","3"],["submit","form"],["type","[name=\\"product\\"]","Mugs"],["type","[name=\\"count\\"]","40"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"Enough of everything\\"","[[\\"Pens: 3\\", \\"Mugs: 40\\"], \\"Order: Pens\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Stock list</h2><p id="summary"></p>
<form><input name="product" placeholder="Product" aria-label="Product" required><input name="count" type="number" step="any" placeholder="Pieces" aria-label="Pieces" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.product}: \${item.count}\`;

function summary(items) {
  const low = items.filter((i) => i.count < 10).map((i) => i.product);
  return low.length ? \`Order: \${low.join(', ')}\` : 'Enough of everything';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({
    product: data.get('product'),
    count: Number(data.get('count')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.product}: \${item.count}\`;

function summary(items) {
  const low = items.filter((i) => i.count < 10).map((i) => i.product);
  return low.length ? \`Order: \${low.join(', ')}\` : 'Enough of everything';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({
    product: data.get('product'),
    count: Number(data.get('count')),
  });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"product\\"]","Pens"],["type","[name=\\"count\\"]","3"],["submit","form"],["type","[name=\\"product\\"]","Mugs"],["type","[name=\\"count\\"]","40"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Mugs: 40\\", \\"Enough of everything\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `stock`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `stock`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Stock list</h2><p id="summary"></p>
<form><input name="product" placeholder="Product" aria-label="Product" required><input name="count" type="number" step="any" placeholder="Pieces" aria-label="Pieces" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.product}: \${item.count}\`;

function summary(items) {
  const low = items.filter((i) => i.count < 10).map((i) => i.product);
  return low.length ? \`Order: \${low.join(', ')}\` : 'Enough of everything';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({
    product: data.get('product'),
    count: Number(data.get('count')),
  });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

// Step 4: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.product}: \${item.count}\`;

function summary(items) {
  const low = items.filter((i) => i.count < 10).map((i) => i.product);
  return low.length ? \`Order: \${low.join(', ')}\` : 'Enough of everything';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({
    product: data.get('product'),
    count: Number(data.get('count')),
  });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

function save() {
  localStorage.setItem('stock', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('stock')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"product\\"]","Pens"],["type","[name=\\"count\\"]","3"],["submit","form"],["x","JSON.parse(localStorage.getItem('stock'))"],["x","(() => { localStorage.setItem('stock', JSON.stringify([{ product: 'Mugs', count: 40 }, { product: 'Pens', count: 3 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('stock')).length"]]},[["[{ product: \\"Pens\\", count: 3 }]","[{ count: 3, product: \\"Pens\\" }]"],"[[\\"Mugs: 40\\", \\"Pens: 3\\"], \\"Order: Pens\\"]","1"]);` } },
    { h: { en: 'Travel plan', hi: 'Travel plan' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Goa → Hampi (5 days)\`; without places \`Where to? (0 days)\`. An item looks like \`{ place: 'Goa', days: 3 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Goa → Hampi (5 days)\`; jagah na ho toh \`Where to? (0 days)\`. Ek item: \`{ place: 'Goa', days: 3 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Travel plan</h2><p id="summary"></p>
<form><input name="place" placeholder="Place" aria-label="Place" required><input name="days" type="number" step="any" placeholder="Days" aria-label="Days" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.place}, \${item.days} days\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.place}, \${item.days} days\`;

function summary(items) {
  return \`\${items.map((i) => i.place).join(' → ') || 'Where to?'} (\${items.reduce((s, i) => s + i.days, 0)} days)\`;
}`, test: `return jsx({"do":[["x","summary([{ place: 'Goa', days: 3 }, { place: 'Hampi', days: 2 }])"],["x","summary([{ place: 'Hampi', days: 2 }])"],["x","summary([])"]]},["\\"Goa → Hampi (5 days)\\"","\\"Hampi (2 days)\\"","\\"Where to? (0 days)\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Travel plan</h2><p id="summary"></p>
<form><input name="place" placeholder="Place" aria-label="Place" required><input name="days" type="number" step="any" placeholder="Days" aria-label="Days" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.place}, \${item.days} days\`;

function summary(items) {
  return \`\${items.map((i) => i.place).join(' → ') || 'Where to?'} (\${items.reduce((s, i) => s + i.days, 0)} days)\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.place}, \${item.days} days\`;

function summary(items) {
  return \`\${items.map((i) => i.place).join(' → ') || 'Where to?'} (\${items.reduce((s, i) => s + i.days, 0)} days)\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ place: data.get('place'), days: Number(data.get('days')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"place\\"]","Goa"],["type","[name=\\"days\\"]","3"],["submit","form"],["type","[name=\\"place\\"]","Hampi"],["type","[name=\\"days\\"]","2"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"Where to? (0 days)\\"","[[\\"Goa, 3 days\\", \\"Hampi, 2 days\\"], \\"Goa → Hampi (5 days)\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Travel plan</h2><p id="summary"></p>
<form><input name="place" placeholder="Place" aria-label="Place" required><input name="days" type="number" step="any" placeholder="Days" aria-label="Days" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.place}, \${item.days} days\`;

function summary(items) {
  return \`\${items.map((i) => i.place).join(' → ') || 'Where to?'} (\${items.reduce((s, i) => s + i.days, 0)} days)\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ place: data.get('place'), days: Number(data.get('days')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.place}, \${item.days} days\`;

function summary(items) {
  return \`\${items.map((i) => i.place).join(' → ') || 'Where to?'} (\${items.reduce((s, i) => s + i.days, 0)} days)\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ place: data.get('place'), days: Number(data.get('days')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"place\\"]","Goa"],["type","[name=\\"days\\"]","3"],["submit","form"],["type","[name=\\"place\\"]","Hampi"],["type","[name=\\"days\\"]","2"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Hampi, 2 days\\", \\"Hampi (2 days)\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `trip`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `trip`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Travel plan</h2><p id="summary"></p>
<form><input name="place" placeholder="Place" aria-label="Place" required><input name="days" type="number" step="any" placeholder="Days" aria-label="Days" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.place}, \${item.days} days\`;

function summary(items) {
  return \`\${items.map((i) => i.place).join(' → ') || 'Where to?'} (\${items.reduce((s, i) => s + i.days, 0)} days)\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ place: data.get('place'), days: Number(data.get('days')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

// Step 4: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.place}, \${item.days} days\`;

function summary(items) {
  return \`\${items.map((i) => i.place).join(' → ') || 'Where to?'} (\${items.reduce((s, i) => s + i.days, 0)} days)\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ place: data.get('place'), days: Number(data.get('days')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

function save() {
  localStorage.setItem('trip', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('trip')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"place\\"]","Goa"],["type","[name=\\"days\\"]","3"],["submit","form"],["x","JSON.parse(localStorage.getItem('trip'))"],["x","(() => { localStorage.setItem('trip', JSON.stringify([{ place: 'Hampi', days: 2 }, { place: 'Goa', days: 3 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('trip')).length"]]},[["[{ place: \\"Goa\\", days: 3 }]","[{ days: 3, place: \\"Goa\\" }]"],"[[\\"Hampi, 2 days\\", \\"Goa, 3 days\\"], \\"Hampi → Goa (5 days)\\"]","1"]);` } },
    { h: { en: 'Sleep diary', hi: 'Neend ki diary' } },
    { result: 15 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`1 short night\`, \`2 short nights\`, \`0 short nights\`: nights under 7 hours. An item looks like \`{ day: 'Mon', hours: 7.5 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`1 short night\`, \`2 short nights\`, \`0 short nights\`: 7 ghante se kam raatein. Ek item: \`{ day: 'Mon', hours: 7.5 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Sleep diary</h2><p id="summary"></p>
<form><input name="day" placeholder="Day" aria-label="Day" required><input name="hours" type="number" step="any" placeholder="Hours" aria-label="Hours" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.hours} h\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.hours} h\`;

function summary(items) {
  const bad = items.filter((i) => i.hours < 7).length;
  return \`\${bad} short night\${bad === 1 ? '' : 's'}\`;
}`, test: `return jsx({"do":[["x","summary([{ day: 'Mon', hours: 7.5 }, { day: 'Tue', hours: 6 }])"],["x","summary([{ day: 'Tue', hours: 6 }])"],["x","summary([])"]]},["\\"1 short night\\"","\\"1 short night\\"","\\"0 short nights\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Sleep diary</h2><p id="summary"></p>
<form><input name="day" placeholder="Day" aria-label="Day" required><input name="hours" type="number" step="any" placeholder="Hours" aria-label="Hours" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.hours} h\`;

function summary(items) {
  const bad = items.filter((i) => i.hours < 7).length;
  return \`\${bad} short night\${bad === 1 ? '' : 's'}\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.hours} h\`;

function summary(items) {
  const bad = items.filter((i) => i.hours < 7).length;
  return \`\${bad} short night\${bad === 1 ? '' : 's'}\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ day: data.get('day'), hours: Number(data.get('hours')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"day\\"]","Mon"],["type","[name=\\"hours\\"]","7.5"],["submit","form"],["type","[name=\\"day\\"]","Tue"],["type","[name=\\"hours\\"]","6"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 short nights\\"","[[\\"Mon: 7.5 h\\", \\"Tue: 6 h\\"], \\"1 short night\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Sleep diary</h2><p id="summary"></p>
<form><input name="day" placeholder="Day" aria-label="Day" required><input name="hours" type="number" step="any" placeholder="Hours" aria-label="Hours" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.hours} h\`;

function summary(items) {
  const bad = items.filter((i) => i.hours < 7).length;
  return \`\${bad} short night\${bad === 1 ? '' : 's'}\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ day: data.get('day'), hours: Number(data.get('hours')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.hours} h\`;

function summary(items) {
  const bad = items.filter((i) => i.hours < 7).length;
  return \`\${bad} short night\${bad === 1 ? '' : 's'}\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ day: data.get('day'), hours: Number(data.get('hours')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"day\\"]","Mon"],["type","[name=\\"hours\\"]","7.5"],["submit","form"],["type","[name=\\"day\\"]","Tue"],["type","[name=\\"hours\\"]","6"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Tue: 6 h\\", \\"1 short night\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `sleep`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `sleep`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Sleep diary</h2><p id="summary"></p>
<form><input name="day" placeholder="Day" aria-label="Day" required><input name="hours" type="number" step="any" placeholder="Hours" aria-label="Hours" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.hours} h\`;

function summary(items) {
  const bad = items.filter((i) => i.hours < 7).length;
  return \`\${bad} short night\${bad === 1 ? '' : 's'}\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ day: data.get('day'), hours: Number(data.get('hours')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

// Step 4: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.hours} h\`;

function summary(items) {
  const bad = items.filter((i) => i.hours < 7).length;
  return \`\${bad} short night\${bad === 1 ? '' : 's'}\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ day: data.get('day'), hours: Number(data.get('hours')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

function save() {
  localStorage.setItem('sleep', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('sleep')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"day\\"]","Mon"],["type","[name=\\"hours\\"]","7.5"],["submit","form"],["x","JSON.parse(localStorage.getItem('sleep'))"],["x","(() => { localStorage.setItem('sleep', JSON.stringify([{ day: 'Tue', hours: 6 }, { day: 'Mon', hours: 7.5 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('sleep')).length"]]},["[{ day: \\"Mon\\", hours: 7.5 }]","[[\\"Tue: 6 h\\", \\"Mon: 7.5 h\\"], \\"1 short night\\"]","1"]);` } },
    { h: { en: 'Movie ratings', hi: 'Film ratings' } },
    { result: 19 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`5 stars: Lagaan\`, or \`5 stars: none\`. An item looks like \`{ film: 'Lagaan', stars: 5 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`5 stars: Lagaan\`, ya \`5 stars: none\`. Ek item: \`{ film: 'Lagaan', stars: 5 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Movie ratings</h2><p id="summary"></p>
<form><input name="film" placeholder="Film" aria-label="Film" required><input name="stars" type="number" step="any" placeholder="Stars (1–5)" aria-label="Stars (1–5)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.film} \${'★'.repeat(item.stars)}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.film} \${'★'.repeat(item.stars)}\`;

function summary(items) {
  const top = items.filter((i) => i.stars === 5).map((i) => i.film);
  return \`5 stars: \${top.join(', ') || 'none'}\`;
}`, test: `return jsx({"do":[["x","summary([{ film: 'Lagaan', stars: 5 }, { film: 'Swades', stars: 4 }])"],["x","summary([{ film: 'Swades', stars: 4 }])"],["x","summary([])"]]},["\\"5 stars: Lagaan\\"","\\"5 stars: none\\"","\\"5 stars: none\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Movie ratings</h2><p id="summary"></p>
<form><input name="film" placeholder="Film" aria-label="Film" required><input name="stars" type="number" step="any" placeholder="Stars (1–5)" aria-label="Stars (1–5)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.film} \${'★'.repeat(item.stars)}\`;

function summary(items) {
  const top = items.filter((i) => i.stars === 5).map((i) => i.film);
  return \`5 stars: \${top.join(', ') || 'none'}\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.film} \${'★'.repeat(item.stars)}\`;

function summary(items) {
  const top = items.filter((i) => i.stars === 5).map((i) => i.film);
  return \`5 stars: \${top.join(', ') || 'none'}\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ film: data.get('film'), stars: Number(data.get('stars')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"film\\"]","Lagaan"],["type","[name=\\"stars\\"]","5"],["submit","form"],["type","[name=\\"film\\"]","Swades"],["type","[name=\\"stars\\"]","4"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"5 stars: none\\"","[[\\"Lagaan ★★★★★\\", \\"Swades ★★★★\\"], \\"5 stars: Lagaan\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Movie ratings</h2><p id="summary"></p>
<form><input name="film" placeholder="Film" aria-label="Film" required><input name="stars" type="number" step="any" placeholder="Stars (1–5)" aria-label="Stars (1–5)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.film} \${'★'.repeat(item.stars)}\`;

function summary(items) {
  const top = items.filter((i) => i.stars === 5).map((i) => i.film);
  return \`5 stars: \${top.join(', ') || 'none'}\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ film: data.get('film'), stars: Number(data.get('stars')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.film} \${'★'.repeat(item.stars)}\`;

function summary(items) {
  const top = items.filter((i) => i.stars === 5).map((i) => i.film);
  return \`5 stars: \${top.join(', ') || 'none'}\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ film: data.get('film'), stars: Number(data.get('stars')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"film\\"]","Lagaan"],["type","[name=\\"stars\\"]","5"],["submit","form"],["type","[name=\\"film\\"]","Swades"],["type","[name=\\"stars\\"]","4"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Swades ★★★★\\", \\"5 stars: none\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `films`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `films`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Movie ratings</h2><p id="summary"></p>
<form><input name="film" placeholder="Film" aria-label="Film" required><input name="stars" type="number" step="any" placeholder="Stars (1–5)" aria-label="Stars (1–5)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.film} \${'★'.repeat(item.stars)}\`;

function summary(items) {
  const top = items.filter((i) => i.stars === 5).map((i) => i.film);
  return \`5 stars: \${top.join(', ') || 'none'}\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ film: data.get('film'), stars: Number(data.get('stars')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

// Step 4: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.film} \${'★'.repeat(item.stars)}\`;

function summary(items) {
  const top = items.filter((i) => i.stars === 5).map((i) => i.film);
  return \`5 stars: \${top.join(', ') || 'none'}\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ film: data.get('film'), stars: Number(data.get('stars')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

function save() {
  localStorage.setItem('films', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('films')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"film\\"]","Lagaan"],["type","[name=\\"stars\\"]","5"],["submit","form"],["x","JSON.parse(localStorage.getItem('films'))"],["x","(() => { localStorage.setItem('films', JSON.stringify([{ film: 'Swades', stars: 4 }, { film: 'Lagaan', stars: 5 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('films')).length"]]},["[{ film: \\"Lagaan\\", stars: 5 }]","[[\\"Swades ★★★★\\", \\"Lagaan ★★★★★\\"], \\"5 stars: Lagaan\\"]","1"]);` } },
    { h: { en: 'Job applications', hi: 'Job applications' } },
    { result: 23 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`2 sent, 1 answered\` (ticked = answered). An item looks like \`{ company: 'Tata', salary: 6, done: false }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`2 sent, 1 answered\` (tick = jawab aaya). Ek item: \`{ company: 'Tata', salary: 6, done: false }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Job applications</h2><p id="summary"></p>
<form><input name="company" placeholder="Company" aria-label="Company" required><input name="salary" type="number" step="any" placeholder="Lakhs a year" aria-label="Lakhs a year" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.company}, \${item.salary} LPA\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.company}, \${item.salary} LPA\`;

function summary(items) {
  const o = items.filter((i) => i.done);
  return \`\${items.length} sent, \${o.length} answered\`;
}`, test: `return jsx({"do":[["x","summary([{ company: 'Tata', salary: 6, done: true }, { company: 'Infosys', salary: 8, done: false }])"],["x","summary([{ company: 'Infosys', salary: 8, done: false }])"],["x","summary([])"]]},["\\"2 sent, 1 answered\\"","\\"1 sent, 0 answered\\"","\\"0 sent, 0 answered\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with a checkbox (`checked` if done), `<span>line(item)</span>` and `<button>Delete</button>`; finished ones have the class `done`. When the form is sent, add the new item (numbers as numbers, `done: false`), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: checkbox (`checked` agar done), `<span>line(item)</span>` aur `<button>Delete</button>`; done wale par class `done`. Form bhejne par naya item jodo (numbers number mein, `done: false`), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Job applications</h2><p id="summary"></p>
<form><input name="company" placeholder="Company" aria-label="Company" required><input name="salary" type="number" step="any" placeholder="Lakhs a year" aria-label="Lakhs a year" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.company}, \${item.salary} LPA\`;

function summary(items) {
  const o = items.filter((i) => i.done);
  return \`\${items.length} sent, \${o.length} answered\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.company}, \${item.salary} LPA\`;

function summary(items) {
  const o = items.filter((i) => i.done);
  return \`\${items.length} sent, \${o.length} answered\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      li.classList.toggle('done', item.done);
      const box = Object.assign(document.createElement('input'), {
        type: 'checkbox',
        checked: item.done,
      });
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(box, span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({
    company: data.get('company'),
    salary: Number(data.get('salary')),
    done: false,
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"company\\"]","Tata"],["type","[name=\\"salary\\"]","6"],["submit","form"],["type","[name=\\"company\\"]","Infosys"],["type","[name=\\"salary\\"]","8"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 sent, 0 answered\\"","[[\\"Tata, 6 LPA\\", \\"Infosys, 8 LPA\\"], \\"2 sent, 0 answered\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item, the checkbox changes `done`. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye, checkbox `done` badle. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Job applications</h2><p id="summary"></p>
<form><input name="company" placeholder="Company" aria-label="Company" required><input name="salary" type="number" step="any" placeholder="Lakhs a year" aria-label="Lakhs a year" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.company}, \${item.salary} LPA\`;

function summary(items) {
  const o = items.filter((i) => i.done);
  return \`\${items.length} sent, \${o.length} answered\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      li.classList.toggle('done', item.done);
      const box = Object.assign(document.createElement('input'), {
        type: 'checkbox',
        checked: item.done,
      });
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(box, span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({
    company: data.get('company'),
    salary: Number(data.get('salary')),
    done: false,
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.company}, \${item.salary} LPA\`;

function summary(items) {
  const o = items.filter((i) => i.done);
  return \`\${items.length} sent, \${o.length} answered\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      li.classList.toggle('done', item.done);
      const box = Object.assign(document.createElement('input'), {
        type: 'checkbox',
        checked: item.done,
      });
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(box, span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({
    company: data.get('company'),
    salary: Number(data.get('salary')),
    done: false,
  });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else if (event.target.matches('input'))
    items[i].done = event.target.checked;
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"company\\"]","Tata"],["type","[name=\\"salary\\"]","6"],["submit","form"],["type","[name=\\"company\\"]","Infosys"],["type","[name=\\"salary\\"]","8"],["submit","form"],["click","#list li:nth-child(1) input"],["x","[see('#list .done span'), see('#summary')]"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Tata, 6 LPA\\", \\"2 sent, 1 answered\\"]","[\\"Infosys, 8 LPA\\", \\"1 sent, 0 answered\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `jobs`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `jobs`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Job applications</h2><p id="summary"></p>
<form><input name="company" placeholder="Company" aria-label="Company" required><input name="salary" type="number" step="any" placeholder="Lakhs a year" aria-label="Lakhs a year" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.company}, \${item.salary} LPA\`;

function summary(items) {
  const o = items.filter((i) => i.done);
  return \`\${items.length} sent, \${o.length} answered\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      li.classList.toggle('done', item.done);
      const box = Object.assign(document.createElement('input'), {
        type: 'checkbox',
        checked: item.done,
      });
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(box, span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({
    company: data.get('company'),
    salary: Number(data.get('salary')),
    done: false,
  });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else if (event.target.matches('input'))
    items[i].done = event.target.checked;
  else return;
  render();
});

// Step 4: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.company}, \${item.salary} LPA\`;

function summary(items) {
  const o = items.filter((i) => i.done);
  return \`\${items.length} sent, \${o.length} answered\`;
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      li.classList.toggle('done', item.done);
      const box = Object.assign(document.createElement('input'), {
        type: 'checkbox',
        checked: item.done,
      });
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(box, span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({
    company: data.get('company'),
    salary: Number(data.get('salary')),
    done: false,
  });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else if (event.target.matches('input'))
    items[i].done = event.target.checked;
  else return;
  render();
});

function save() {
  localStorage.setItem('jobs', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('jobs')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"company\\"]","Tata"],["type","[name=\\"salary\\"]","6"],["submit","form"],["x","JSON.parse(localStorage.getItem('jobs'))"],["x","(() => { localStorage.setItem('jobs', JSON.stringify([{ company: 'Infosys', salary: 8, done: false }, { company: 'Tata', salary: 6, done: false }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('jobs')).length"]]},[["[{ company: \\"Tata\\", salary: 6, done: false }]","[{ company: \\"Tata\\", done: false, salary: 6 }]"],"[[\\"Infosys, 8 LPA\\", \\"Tata, 6 LPA\\"], \\"2 sent, 0 answered\\"]","1"]);` } },
    { h: { en: 'Birthday book', hi: 'Birthday book' } },
    { result: 27 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Most in month 3: 1\`: the month with the most birthdays (the smaller month of equals); without entries \`Nobody yet\`. An item looks like \`{ name: 'Asha', month: 3 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Most in month 3: 1\`: sabse zyada birthdays wala mahina (barabar mein chhota); na hon toh \`Nobody yet\`. Ek item: \`{ name: 'Asha', month: 3 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Birthday book</h2><p id="summary"></p>
<form><input name="name" placeholder="Name" aria-label="Name" required><input name="month" type="number" step="any" placeholder="Month (1–12)" aria-label="Month (1–12)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} in month \${item.month}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} in month \${item.month}\`;

function summary(items) {
  const m = {};
  for (const i of items) m[i.month] = (m[i.month] ?? 0) + 1;
  const [k, n] = Object.entries(m).sort((a, b) => b[1] - a[1])[0] ?? [0, 0];
  return n ? \`Most in month \${k}: \${n}\` : 'Nobody yet';
}`, test: `return jsx({"do":[["x","summary([{ name: 'Asha', month: 3 }, { name: 'Dev', month: 11 }])"],["x","summary([{ name: 'Dev', month: 11 }])"],["x","summary([])"]]},["\\"Most in month 3: 1\\"","\\"Most in month 11: 1\\"","\\"Nobody yet\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Birthday book</h2><p id="summary"></p>
<form><input name="name" placeholder="Name" aria-label="Name" required><input name="month" type="number" step="any" placeholder="Month (1–12)" aria-label="Month (1–12)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} in month \${item.month}\`;

function summary(items) {
  const m = {};
  for (const i of items) m[i.month] = (m[i.month] ?? 0) + 1;
  const [k, n] = Object.entries(m).sort((a, b) => b[1] - a[1])[0] ?? [0, 0];
  return n ? \`Most in month \${k}: \${n}\` : 'Nobody yet';
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} in month \${item.month}\`;

function summary(items) {
  const m = {};
  for (const i of items) m[i.month] = (m[i.month] ?? 0) + 1;
  const [k, n] = Object.entries(m).sort((a, b) => b[1] - a[1])[0] ?? [0, 0];
  return n ? \`Most in month \${k}: \${n}\` : 'Nobody yet';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ name: data.get('name'), month: Number(data.get('month')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"name\\"]","Asha"],["type","[name=\\"month\\"]","3"],["submit","form"],["type","[name=\\"name\\"]","Dev"],["type","[name=\\"month\\"]","11"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"Nobody yet\\"","[[\\"Asha in month 3\\", \\"Dev in month 11\\"], \\"Most in month 3: 1\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Birthday book</h2><p id="summary"></p>
<form><input name="name" placeholder="Name" aria-label="Name" required><input name="month" type="number" step="any" placeholder="Month (1–12)" aria-label="Month (1–12)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} in month \${item.month}\`;

function summary(items) {
  const m = {};
  for (const i of items) m[i.month] = (m[i.month] ?? 0) + 1;
  const [k, n] = Object.entries(m).sort((a, b) => b[1] - a[1])[0] ?? [0, 0];
  return n ? \`Most in month \${k}: \${n}\` : 'Nobody yet';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ name: data.get('name'), month: Number(data.get('month')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} in month \${item.month}\`;

function summary(items) {
  const m = {};
  for (const i of items) m[i.month] = (m[i.month] ?? 0) + 1;
  const [k, n] = Object.entries(m).sort((a, b) => b[1] - a[1])[0] ?? [0, 0];
  return n ? \`Most in month \${k}: \${n}\` : 'Nobody yet';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ name: data.get('name'), month: Number(data.get('month')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"name\\"]","Asha"],["type","[name=\\"month\\"]","3"],["submit","form"],["type","[name=\\"name\\"]","Dev"],["type","[name=\\"month\\"]","11"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Dev in month 11\\", \\"Most in month 11: 1\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `birthdays`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `birthdays`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Birthday book</h2><p id="summary"></p>
<form><input name="name" placeholder="Name" aria-label="Name" required><input name="month" type="number" step="any" placeholder="Month (1–12)" aria-label="Month (1–12)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} in month \${item.month}\`;

function summary(items) {
  const m = {};
  for (const i of items) m[i.month] = (m[i.month] ?? 0) + 1;
  const [k, n] = Object.entries(m).sort((a, b) => b[1] - a[1])[0] ?? [0, 0];
  return n ? \`Most in month \${k}: \${n}\` : 'Nobody yet';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ name: data.get('name'), month: Number(data.get('month')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

// Step 4: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} in month \${item.month}\`;

function summary(items) {
  const m = {};
  for (const i of items) m[i.month] = (m[i.month] ?? 0) + 1;
  const [k, n] = Object.entries(m).sort((a, b) => b[1] - a[1])[0] ?? [0, 0];
  return n ? \`Most in month \${k}: \${n}\` : 'Nobody yet';
}

function render() {
  document.querySelector('#summary').textContent = summary(items);
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = line(item);
      const button = document.createElement('button');
      button.textContent = 'Delete';
      li.append(span, button);
      return li;
    }),
  );
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items.push({ name: data.get('name'), month: Number(data.get('month')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});

function save() {
  localStorage.setItem('birthdays', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('birthdays')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"name\\"]","Asha"],["type","[name=\\"month\\"]","3"],["submit","form"],["x","JSON.parse(localStorage.getItem('birthdays'))"],["x","(() => { localStorage.setItem('birthdays', JSON.stringify([{ name: 'Dev', month: 11 }, { name: 'Asha', month: 3 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('birthdays')).length"]]},[["[{ name: \\"Asha\\", month: 3 }]","[{ month: 3, name: \\"Asha\\" }]"],"[[\\"Dev in month 11\\", \\"Asha in month 3\\"], \\"Most in month 3: 1\\"]","1"]);` } },
  ],
};
