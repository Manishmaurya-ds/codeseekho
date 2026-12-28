export default {
  id: 'js-pj-list-1',
  title: { en: 'List apps: money and shopping', hi: 'List apps: paisa aur shopping' },
  blocks: [
    { en: 'Most apps in the world are lists: add, show, change, delete, store. Developers call this **CRUD** (create, read, update, delete). Whoever can build one of them can build them all, so here you build many, each with its own idea.', hi: 'Duniya ke zyadatar apps lists hain: jodo, dikhao, badlo, hatao, store karo. Developers ise **CRUD** (create, read, update, delete) kehte hain. Ek bana liya toh sab bana loge, isliye yahan kai banate ho, har ek apne idea ke saath.' },
    { h: { en: 'Expense tracker', hi: 'Kharcha tracker' } },
    { result: 3 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Total ₹65.5\`: the sum of all amounts. An item looks like \`{ what: 'Tea', amount: 20 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Total ₹65.5\`: saare amounts ka jod. Ek item: \`{ what: 'Tea', amount: 20 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Expense tracker</h2><p id="summary"></p>
<form><input name="what" placeholder="What?" aria-label="What?" required><input name="amount" type="number" step="any" placeholder="Rupees" aria-label="Rupees" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.what}: ₹\${item.amount}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.what}: ₹\${item.amount}\`;

function summary(items) {
  return \`Total ₹\${items.reduce((s, i) => s + i.amount, 0)}\`;
}`, test: `return jsx({"do":[["x","summary([{ what: 'Tea', amount: 20 }, { what: 'Bus', amount: 45.5 }])"],["x","summary([{ what: 'Bus', amount: 45.5 }])"],["x","summary([])"]]},["\\"Total ₹65.5\\"","\\"Total ₹45.5\\"","\\"Total ₹0\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Expense tracker</h2><p id="summary"></p>
<form><input name="what" placeholder="What?" aria-label="What?" required><input name="amount" type="number" step="any" placeholder="Rupees" aria-label="Rupees" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.what}: ₹\${item.amount}\`;

function summary(items) {
  return \`Total ₹\${items.reduce((s, i) => s + i.amount, 0)}\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.what}: ₹\${item.amount}\`;

function summary(items) {
  return \`Total ₹\${items.reduce((s, i) => s + i.amount, 0)}\`;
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
    what: data.get('what'),
    amount: Number(data.get('amount')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"what\\"]","Tea"],["type","[name=\\"amount\\"]","20"],["submit","form"],["type","[name=\\"what\\"]","Bus"],["type","[name=\\"amount\\"]","45.5"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"Total ₹0\\"","[[\\"Tea: ₹20\\", \\"Bus: ₹45.5\\"], \\"Total ₹65.5\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Expense tracker</h2><p id="summary"></p>
<form><input name="what" placeholder="What?" aria-label="What?" required><input name="amount" type="number" step="any" placeholder="Rupees" aria-label="Rupees" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.what}: ₹\${item.amount}\`;

function summary(items) {
  return \`Total ₹\${items.reduce((s, i) => s + i.amount, 0)}\`;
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
    what: data.get('what'),
    amount: Number(data.get('amount')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.what}: ₹\${item.amount}\`;

function summary(items) {
  return \`Total ₹\${items.reduce((s, i) => s + i.amount, 0)}\`;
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
    what: data.get('what'),
    amount: Number(data.get('amount')),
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
});`, test: `return jsx({"do":[["type","[name=\\"what\\"]","Tea"],["type","[name=\\"amount\\"]","20"],["submit","form"],["type","[name=\\"what\\"]","Bus"],["type","[name=\\"amount\\"]","45.5"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Bus: ₹45.5\\", \\"Total ₹45.5\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `expenses`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `expenses`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Expense tracker</h2><p id="summary"></p>
<form><input name="what" placeholder="What?" aria-label="What?" required><input name="amount" type="number" step="any" placeholder="Rupees" aria-label="Rupees" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.what}: ₹\${item.amount}\`;

function summary(items) {
  return \`Total ₹\${items.reduce((s, i) => s + i.amount, 0)}\`;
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
    what: data.get('what'),
    amount: Number(data.get('amount')),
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

const line = (item) => \`\${item.what}: ₹\${item.amount}\`;

function summary(items) {
  return \`Total ₹\${items.reduce((s, i) => s + i.amount, 0)}\`;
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
    what: data.get('what'),
    amount: Number(data.get('amount')),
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
  localStorage.setItem('expenses', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('expenses')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"what\\"]","Tea"],["type","[name=\\"amount\\"]","20"],["submit","form"],["x","JSON.parse(localStorage.getItem('expenses'))"],["x","(() => { localStorage.setItem('expenses', JSON.stringify([{ what: 'Bus', amount: 45.5 }, { what: 'Tea', amount: 20 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('expenses')).length"]]},[["[{ what: \\"Tea\\", amount: 20 }]","[{ amount: 20, what: \\"Tea\\" }]"],"[[\\"Bus: ₹45.5\\", \\"Tea: ₹20\\"], \\"Total ₹65.5\\"]","1"]);` } },
    { h: { en: 'Shopping list', hi: 'Shopping list' } },
    { result: 7 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`2 to buy\` counts what is not done yet; nothing left: \`All done\`. An item looks like \`{ item: 'Milk', count: 2, done: false }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`2 to buy\` jo abhi done nahi; kuch na bache: \`All done\`. Ek item: \`{ item: 'Milk', count: 2, done: false }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Shopping list</h2><p id="summary"></p>
<form><input name="item" placeholder="Item" aria-label="Item" required><input name="count" type="number" step="any" placeholder="How many?" aria-label="How many?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.count} × \${item.item}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.count} × \${item.item}\`;

function summary(items) {
  const left = items.filter((i) => !i.done).length;
  return left ? \`\${left} to buy\` : 'All done';
}`, test: `return jsx({"do":[["x","summary([{ item: 'Milk', count: 2, done: true }, { item: 'Rice', count: 1, done: false }])"],["x","summary([{ item: 'Rice', count: 1, done: false }])"],["x","summary([])"]]},["\\"1 to buy\\"","\\"1 to buy\\"","\\"All done\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with a checkbox (`checked` if done), `<span>line(item)</span>` and `<button>Delete</button>`; finished ones have the class `done`. When the form is sent, add the new item (numbers as numbers, `done: false`), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: checkbox (`checked` agar done), `<span>line(item)</span>` aur `<button>Delete</button>`; done wale par class `done`. Form bhejne par naya item jodo (numbers number mein, `done: false`), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Shopping list</h2><p id="summary"></p>
<form><input name="item" placeholder="Item" aria-label="Item" required><input name="count" type="number" step="any" placeholder="How many?" aria-label="How many?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.count} × \${item.item}\`;

function summary(items) {
  const left = items.filter((i) => !i.done).length;
  return left ? \`\${left} to buy\` : 'All done';
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.count} × \${item.item}\`;

function summary(items) {
  const left = items.filter((i) => !i.done).length;
  return left ? \`\${left} to buy\` : 'All done';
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
    item: data.get('item'),
    count: Number(data.get('count')),
    done: false,
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"item\\"]","Milk"],["type","[name=\\"count\\"]","2"],["submit","form"],["type","[name=\\"item\\"]","Rice"],["type","[name=\\"count\\"]","1"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"All done\\"","[[\\"2 × Milk\\", \\"1 × Rice\\"], \\"2 to buy\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item, the checkbox changes `done`. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye, checkbox `done` badle. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Shopping list</h2><p id="summary"></p>
<form><input name="item" placeholder="Item" aria-label="Item" required><input name="count" type="number" step="any" placeholder="How many?" aria-label="How many?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.count} × \${item.item}\`;

function summary(items) {
  const left = items.filter((i) => !i.done).length;
  return left ? \`\${left} to buy\` : 'All done';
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
    item: data.get('item'),
    count: Number(data.get('count')),
    done: false,
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.count} × \${item.item}\`;

function summary(items) {
  const left = items.filter((i) => !i.done).length;
  return left ? \`\${left} to buy\` : 'All done';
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
    item: data.get('item'),
    count: Number(data.get('count')),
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
});`, test: `return jsx({"do":[["type","[name=\\"item\\"]","Milk"],["type","[name=\\"count\\"]","2"],["submit","form"],["type","[name=\\"item\\"]","Rice"],["type","[name=\\"count\\"]","1"],["submit","form"],["click","#list li:nth-child(1) input"],["x","[see('#list .done span'), see('#summary')]"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"2 × Milk\\", \\"1 to buy\\"]","[\\"1 × Rice\\", \\"1 to buy\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `shopping`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `shopping`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Shopping list</h2><p id="summary"></p>
<form><input name="item" placeholder="Item" aria-label="Item" required><input name="count" type="number" step="any" placeholder="How many?" aria-label="How many?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.count} × \${item.item}\`;

function summary(items) {
  const left = items.filter((i) => !i.done).length;
  return left ? \`\${left} to buy\` : 'All done';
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
    item: data.get('item'),
    count: Number(data.get('count')),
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

const line = (item) => \`\${item.count} × \${item.item}\`;

function summary(items) {
  const left = items.filter((i) => !i.done).length;
  return left ? \`\${left} to buy\` : 'All done';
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
    item: data.get('item'),
    count: Number(data.get('count')),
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
  localStorage.setItem('shopping', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('shopping')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"item\\"]","Milk"],["type","[name=\\"count\\"]","2"],["submit","form"],["x","JSON.parse(localStorage.getItem('shopping'))"],["x","(() => { localStorage.setItem('shopping', JSON.stringify([{ item: 'Rice', count: 1, done: false }, { item: 'Milk', count: 2, done: false }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('shopping')).length"]]},[["[{ item: \\"Milk\\", count: 2, done: false }]","[{ count: 2, done: false, item: \\"Milk\\" }]"],"[[\\"1 × Rice\\", \\"2 × Milk\\"], \\"2 to buy\\"]","1"]);` } },
    { h: { en: 'Reading list', hi: 'Reading list' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`250 of 550 pages read\`: pages of the finished books and of all. An item looks like \`{ title: 'Malgudi Days', pages: 250, done: false }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`250 of 550 pages read\`: padhi hui aur saari books ke pages. Ek item: \`{ title: 'Malgudi Days', pages: 250, done: false }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Reading list</h2><p id="summary"></p>
<form><input name="title" placeholder="Title" aria-label="Title" required><input name="pages" type="number" step="any" placeholder="Pages" aria-label="Pages" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} (\${item.pages} pages)\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} (\${item.pages} pages)\`;

function summary(items) {
  const read = items.filter((i) => i.done).reduce((s, i) => s + i.pages, 0);
  return \`\${read} of \${items.reduce((s, i) => s + i.pages, 0)} pages read\`;
}`, test: `return jsx({"do":[["x","summary([{ title: 'Malgudi Days', pages: 250, done: true }, { title: 'Godan', pages: 300, done: false }])"],["x","summary([{ title: 'Godan', pages: 300, done: false }])"],["x","summary([])"]]},["\\"250 of 550 pages read\\"","\\"0 of 300 pages read\\"","\\"0 of 0 pages read\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with a checkbox (`checked` if done), `<span>line(item)</span>` and `<button>Delete</button>`; finished ones have the class `done`. When the form is sent, add the new item (numbers as numbers, `done: false`), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: checkbox (`checked` agar done), `<span>line(item)</span>` aur `<button>Delete</button>`; done wale par class `done`. Form bhejne par naya item jodo (numbers number mein, `done: false`), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Reading list</h2><p id="summary"></p>
<form><input name="title" placeholder="Title" aria-label="Title" required><input name="pages" type="number" step="any" placeholder="Pages" aria-label="Pages" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} (\${item.pages} pages)\`;

function summary(items) {
  const read = items.filter((i) => i.done).reduce((s, i) => s + i.pages, 0);
  return \`\${read} of \${items.reduce((s, i) => s + i.pages, 0)} pages read\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} (\${item.pages} pages)\`;

function summary(items) {
  const read = items.filter((i) => i.done).reduce((s, i) => s + i.pages, 0);
  return \`\${read} of \${items.reduce((s, i) => s + i.pages, 0)} pages read\`;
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
    title: data.get('title'),
    pages: Number(data.get('pages')),
    done: false,
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"title\\"]","Malgudi Days"],["type","[name=\\"pages\\"]","250"],["submit","form"],["type","[name=\\"title\\"]","Godan"],["type","[name=\\"pages\\"]","300"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 of 0 pages read\\"","[[\\"Malgudi Days (250 pages)\\", \\"Godan (300 pages)\\"], \\"0 of 550 pages read\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item, the checkbox changes `done`. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye, checkbox `done` badle. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Reading list</h2><p id="summary"></p>
<form><input name="title" placeholder="Title" aria-label="Title" required><input name="pages" type="number" step="any" placeholder="Pages" aria-label="Pages" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} (\${item.pages} pages)\`;

function summary(items) {
  const read = items.filter((i) => i.done).reduce((s, i) => s + i.pages, 0);
  return \`\${read} of \${items.reduce((s, i) => s + i.pages, 0)} pages read\`;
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
    title: data.get('title'),
    pages: Number(data.get('pages')),
    done: false,
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} (\${item.pages} pages)\`;

function summary(items) {
  const read = items.filter((i) => i.done).reduce((s, i) => s + i.pages, 0);
  return \`\${read} of \${items.reduce((s, i) => s + i.pages, 0)} pages read\`;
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
    title: data.get('title'),
    pages: Number(data.get('pages')),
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
});`, test: `return jsx({"do":[["type","[name=\\"title\\"]","Malgudi Days"],["type","[name=\\"pages\\"]","250"],["submit","form"],["type","[name=\\"title\\"]","Godan"],["type","[name=\\"pages\\"]","300"],["submit","form"],["click","#list li:nth-child(1) input"],["x","[see('#list .done span'), see('#summary')]"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Malgudi Days (250 pages)\\", \\"250 of 550 pages read\\"]","[\\"Godan (300 pages)\\", \\"0 of 300 pages read\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `books`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `books`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Reading list</h2><p id="summary"></p>
<form><input name="title" placeholder="Title" aria-label="Title" required><input name="pages" type="number" step="any" placeholder="Pages" aria-label="Pages" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} (\${item.pages} pages)\`;

function summary(items) {
  const read = items.filter((i) => i.done).reduce((s, i) => s + i.pages, 0);
  return \`\${read} of \${items.reduce((s, i) => s + i.pages, 0)} pages read\`;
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
    title: data.get('title'),
    pages: Number(data.get('pages')),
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

const line = (item) => \`\${item.title} (\${item.pages} pages)\`;

function summary(items) {
  const read = items.filter((i) => i.done).reduce((s, i) => s + i.pages, 0);
  return \`\${read} of \${items.reduce((s, i) => s + i.pages, 0)} pages read\`;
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
    title: data.get('title'),
    pages: Number(data.get('pages')),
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
  localStorage.setItem('books', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('books')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"title\\"]","Malgudi Days"],["type","[name=\\"pages\\"]","250"],["submit","form"],["x","JSON.parse(localStorage.getItem('books'))"],["x","(() => { localStorage.setItem('books', JSON.stringify([{ title: 'Godan', pages: 300, done: false }, { title: 'Malgudi Days', pages: 250, done: false }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('books')).length"]]},[["[{ title: \\"Malgudi Days\\", pages: 250, done: false }]","[{ done: false, pages: 250, title: \\"Malgudi Days\\" }]"],"[[\\"Godan (300 pages)\\", \\"Malgudi Days (250 pages)\\"], \\"0 of 550 pages read\\"]","1"]);` } },
    { h: { en: 'Water tracker', hi: 'Paani tracker' } },
    { result: 15 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`0.4 l, 20 % of 2 l\`: litres and percent of two litres (at most 100). An item looks like \`{ drink: 'Water', ml: 250 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`0.4 l, 20 % of 2 l\`: litres aur do litre ka percent (zyada se zyada 100). Ek item: \`{ drink: 'Water', ml: 250 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Water tracker</h2><p id="summary"></p>
<form><input name="drink" placeholder="Drink" aria-label="Drink" required><input name="ml" type="number" step="any" placeholder="Millilitres" aria-label="Millilitres" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.drink}, \${item.ml} ml\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.drink}, \${item.ml} ml\`;

function summary(items) {
  const l = items.reduce((s, i) => s + i.ml, 0) / 1000;
  return \`\${l} l, \${Math.min(100, Math.round((l / 2) * 100))} % of 2 l\`;
}`, test: `return jsx({"do":[["x","summary([{ drink: 'Water', ml: 250 }, { drink: 'Tea', ml: 150 }])"],["x","summary([{ drink: 'Tea', ml: 150 }])"],["x","summary([])"]]},["\\"0.4 l, 20 % of 2 l\\"","\\"0.15 l, 8 % of 2 l\\"","\\"0 l, 0 % of 2 l\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Water tracker</h2><p id="summary"></p>
<form><input name="drink" placeholder="Drink" aria-label="Drink" required><input name="ml" type="number" step="any" placeholder="Millilitres" aria-label="Millilitres" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.drink}, \${item.ml} ml\`;

function summary(items) {
  const l = items.reduce((s, i) => s + i.ml, 0) / 1000;
  return \`\${l} l, \${Math.min(100, Math.round((l / 2) * 100))} % of 2 l\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.drink}, \${item.ml} ml\`;

function summary(items) {
  const l = items.reduce((s, i) => s + i.ml, 0) / 1000;
  return \`\${l} l, \${Math.min(100, Math.round((l / 2) * 100))} % of 2 l\`;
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
  items.push({ drink: data.get('drink'), ml: Number(data.get('ml')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"drink\\"]","Water"],["type","[name=\\"ml\\"]","250"],["submit","form"],["type","[name=\\"drink\\"]","Tea"],["type","[name=\\"ml\\"]","150"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 l, 0 % of 2 l\\"","[[\\"Water, 250 ml\\", \\"Tea, 150 ml\\"], \\"0.4 l, 20 % of 2 l\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Water tracker</h2><p id="summary"></p>
<form><input name="drink" placeholder="Drink" aria-label="Drink" required><input name="ml" type="number" step="any" placeholder="Millilitres" aria-label="Millilitres" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.drink}, \${item.ml} ml\`;

function summary(items) {
  const l = items.reduce((s, i) => s + i.ml, 0) / 1000;
  return \`\${l} l, \${Math.min(100, Math.round((l / 2) * 100))} % of 2 l\`;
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
  items.push({ drink: data.get('drink'), ml: Number(data.get('ml')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.drink}, \${item.ml} ml\`;

function summary(items) {
  const l = items.reduce((s, i) => s + i.ml, 0) / 1000;
  return \`\${l} l, \${Math.min(100, Math.round((l / 2) * 100))} % of 2 l\`;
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
  items.push({ drink: data.get('drink'), ml: Number(data.get('ml')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"drink\\"]","Water"],["type","[name=\\"ml\\"]","250"],["submit","form"],["type","[name=\\"drink\\"]","Tea"],["type","[name=\\"ml\\"]","150"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Tea, 150 ml\\", \\"0.15 l, 8 % of 2 l\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `water`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `water`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Water tracker</h2><p id="summary"></p>
<form><input name="drink" placeholder="Drink" aria-label="Drink" required><input name="ml" type="number" step="any" placeholder="Millilitres" aria-label="Millilitres" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.drink}, \${item.ml} ml\`;

function summary(items) {
  const l = items.reduce((s, i) => s + i.ml, 0) / 1000;
  return \`\${l} l, \${Math.min(100, Math.round((l / 2) * 100))} % of 2 l\`;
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
  items.push({ drink: data.get('drink'), ml: Number(data.get('ml')) });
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

const line = (item) => \`\${item.drink}, \${item.ml} ml\`;

function summary(items) {
  const l = items.reduce((s, i) => s + i.ml, 0) / 1000;
  return \`\${l} l, \${Math.min(100, Math.round((l / 2) * 100))} % of 2 l\`;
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
  items.push({ drink: data.get('drink'), ml: Number(data.get('ml')) });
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
  localStorage.setItem('water', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('water')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"drink\\"]","Water"],["type","[name=\\"ml\\"]","250"],["submit","form"],["x","JSON.parse(localStorage.getItem('water'))"],["x","(() => { localStorage.setItem('water', JSON.stringify([{ drink: 'Tea', ml: 150 }, { drink: 'Water', ml: 250 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('water')).length"]]},["[{ drink: \\"Water\\", ml: 250 }]","[[\\"Tea, 150 ml\\", \\"Water, 250 ml\\"], \\"0.4 l, 20 % of 2 l\\"]","1"]);` } },
    { h: { en: 'Workout log', hi: 'Workout log' } },
    { result: 19 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`2 exercises, 76 repeats\` (sets × repeats added up). An item looks like \`{ exercise: 'Squats', sets: 3, reps: 12 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`2 exercises, 76 repeats\` (sets × repeats ka jod). Ek item: \`{ exercise: 'Squats', sets: 3, reps: 12 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Workout log</h2><p id="summary"></p>
<form><input name="exercise" placeholder="Exercise" aria-label="Exercise" required><input name="sets" type="number" step="any" placeholder="Sets" aria-label="Sets" required><input name="reps" type="number" step="any" placeholder="Repeats" aria-label="Repeats" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exercise}: \${item.sets} × \${item.reps}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exercise}: \${item.sets} × \${item.reps}\`;

function summary(items) {
  return \`\${items.length} exercises, \${items.reduce((s, i) => s + i.sets * i.reps, 0)} repeats\`;
}`, test: `return jsx({"do":[["x","summary([{ exercise: 'Squats', sets: 3, reps: 12 }, { exercise: 'Push-ups', sets: 4, reps: 10 }])"],["x","summary([{ exercise: 'Push-ups', sets: 4, reps: 10 }])"],["x","summary([])"]]},["\\"2 exercises, 76 repeats\\"","\\"1 exercises, 40 repeats\\"","\\"0 exercises, 0 repeats\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Workout log</h2><p id="summary"></p>
<form><input name="exercise" placeholder="Exercise" aria-label="Exercise" required><input name="sets" type="number" step="any" placeholder="Sets" aria-label="Sets" required><input name="reps" type="number" step="any" placeholder="Repeats" aria-label="Repeats" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exercise}: \${item.sets} × \${item.reps}\`;

function summary(items) {
  return \`\${items.length} exercises, \${items.reduce((s, i) => s + i.sets * i.reps, 0)} repeats\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exercise}: \${item.sets} × \${item.reps}\`;

function summary(items) {
  return \`\${items.length} exercises, \${items.reduce((s, i) => s + i.sets * i.reps, 0)} repeats\`;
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
    exercise: data.get('exercise'),
    sets: Number(data.get('sets')),
    reps: Number(data.get('reps')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"exercise\\"]","Squats"],["type","[name=\\"sets\\"]","3"],["type","[name=\\"reps\\"]","12"],["submit","form"],["type","[name=\\"exercise\\"]","Push-ups"],["type","[name=\\"sets\\"]","4"],["type","[name=\\"reps\\"]","10"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 exercises, 0 repeats\\"","[[\\"Squats: 3 × 12\\", \\"Push-ups: 4 × 10\\"], \\"2 exercises, 76 repeats\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Workout log</h2><p id="summary"></p>
<form><input name="exercise" placeholder="Exercise" aria-label="Exercise" required><input name="sets" type="number" step="any" placeholder="Sets" aria-label="Sets" required><input name="reps" type="number" step="any" placeholder="Repeats" aria-label="Repeats" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exercise}: \${item.sets} × \${item.reps}\`;

function summary(items) {
  return \`\${items.length} exercises, \${items.reduce((s, i) => s + i.sets * i.reps, 0)} repeats\`;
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
    exercise: data.get('exercise'),
    sets: Number(data.get('sets')),
    reps: Number(data.get('reps')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exercise}: \${item.sets} × \${item.reps}\`;

function summary(items) {
  return \`\${items.length} exercises, \${items.reduce((s, i) => s + i.sets * i.reps, 0)} repeats\`;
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
    exercise: data.get('exercise'),
    sets: Number(data.get('sets')),
    reps: Number(data.get('reps')),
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
});`, test: `return jsx({"do":[["type","[name=\\"exercise\\"]","Squats"],["type","[name=\\"sets\\"]","3"],["type","[name=\\"reps\\"]","12"],["submit","form"],["type","[name=\\"exercise\\"]","Push-ups"],["type","[name=\\"sets\\"]","4"],["type","[name=\\"reps\\"]","10"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Push-ups: 4 × 10\\", \\"1 exercises, 40 repeats\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `workout`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `workout`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Workout log</h2><p id="summary"></p>
<form><input name="exercise" placeholder="Exercise" aria-label="Exercise" required><input name="sets" type="number" step="any" placeholder="Sets" aria-label="Sets" required><input name="reps" type="number" step="any" placeholder="Repeats" aria-label="Repeats" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exercise}: \${item.sets} × \${item.reps}\`;

function summary(items) {
  return \`\${items.length} exercises, \${items.reduce((s, i) => s + i.sets * i.reps, 0)} repeats\`;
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
    exercise: data.get('exercise'),
    sets: Number(data.get('sets')),
    reps: Number(data.get('reps')),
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

const line = (item) => \`\${item.exercise}: \${item.sets} × \${item.reps}\`;

function summary(items) {
  return \`\${items.length} exercises, \${items.reduce((s, i) => s + i.sets * i.reps, 0)} repeats\`;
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
    exercise: data.get('exercise'),
    sets: Number(data.get('sets')),
    reps: Number(data.get('reps')),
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
  localStorage.setItem('workout', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('workout')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"exercise\\"]","Squats"],["type","[name=\\"sets\\"]","3"],["type","[name=\\"reps\\"]","12"],["submit","form"],["x","JSON.parse(localStorage.getItem('workout'))"],["x","(() => { localStorage.setItem('workout', JSON.stringify([{ exercise: 'Push-ups', sets: 4, reps: 10 }, { exercise: 'Squats', sets: 3, reps: 12 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('workout')).length"]]},[["[{ exercise: \\"Squats\\", sets: 3, reps: 12 }]","[{ exercise: \\"Squats\\", reps: 12, sets: 3 }]"],"[[\\"Push-ups: 4 × 10\\", \\"Squats: 3 × 12\\"], \\"2 exercises, 76 repeats\\"]","1"]);` } },
    { h: { en: 'Mark book', hi: 'Marks ki book' } },
    { result: 23 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Average 78.0\` with one digit; without entries \`No marks yet\`. An item looks like \`{ subject: 'Maths', mark: 82 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Average 78.0\` ek digit; entries na hon toh \`No marks yet\`. Ek item: \`{ subject: 'Maths', mark: 82 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Mark book</h2><p id="summary"></p>
<form><input name="subject" placeholder="Subject" aria-label="Subject" required><input name="mark" type="number" step="any" placeholder="Mark" aria-label="Mark" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.subject}: \${item.mark}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.subject}: \${item.mark}\`;

function summary(items) {
  if (!items.length) return 'No marks yet';
  return \`Average \${(items.reduce((s, i) => s + i.mark, 0) / items.length).toFixed(1)}\`;
}`, test: `return jsx({"do":[["x","summary([{ subject: 'Maths', mark: 82 }, { subject: 'English', mark: 74 }])"],["x","summary([{ subject: 'English', mark: 74 }])"],["x","summary([])"]]},["\\"Average 78.0\\"","\\"Average 74.0\\"","\\"No marks yet\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Mark book</h2><p id="summary"></p>
<form><input name="subject" placeholder="Subject" aria-label="Subject" required><input name="mark" type="number" step="any" placeholder="Mark" aria-label="Mark" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.subject}: \${item.mark}\`;

function summary(items) {
  if (!items.length) return 'No marks yet';
  return \`Average \${(items.reduce((s, i) => s + i.mark, 0) / items.length).toFixed(1)}\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.subject}: \${item.mark}\`;

function summary(items) {
  if (!items.length) return 'No marks yet';
  return \`Average \${(items.reduce((s, i) => s + i.mark, 0) / items.length).toFixed(1)}\`;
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
    subject: data.get('subject'),
    mark: Number(data.get('mark')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"subject\\"]","Maths"],["type","[name=\\"mark\\"]","82"],["submit","form"],["type","[name=\\"subject\\"]","English"],["type","[name=\\"mark\\"]","74"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"No marks yet\\"","[[\\"Maths: 82\\", \\"English: 74\\"], \\"Average 78.0\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Mark book</h2><p id="summary"></p>
<form><input name="subject" placeholder="Subject" aria-label="Subject" required><input name="mark" type="number" step="any" placeholder="Mark" aria-label="Mark" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.subject}: \${item.mark}\`;

function summary(items) {
  if (!items.length) return 'No marks yet';
  return \`Average \${(items.reduce((s, i) => s + i.mark, 0) / items.length).toFixed(1)}\`;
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
    subject: data.get('subject'),
    mark: Number(data.get('mark')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.subject}: \${item.mark}\`;

function summary(items) {
  if (!items.length) return 'No marks yet';
  return \`Average \${(items.reduce((s, i) => s + i.mark, 0) / items.length).toFixed(1)}\`;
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
    subject: data.get('subject'),
    mark: Number(data.get('mark')),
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
});`, test: `return jsx({"do":[["type","[name=\\"subject\\"]","Maths"],["type","[name=\\"mark\\"]","82"],["submit","form"],["type","[name=\\"subject\\"]","English"],["type","[name=\\"mark\\"]","74"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"English: 74\\", \\"Average 74.0\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `marks`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `marks`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Mark book</h2><p id="summary"></p>
<form><input name="subject" placeholder="Subject" aria-label="Subject" required><input name="mark" type="number" step="any" placeholder="Mark" aria-label="Mark" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.subject}: \${item.mark}\`;

function summary(items) {
  if (!items.length) return 'No marks yet';
  return \`Average \${(items.reduce((s, i) => s + i.mark, 0) / items.length).toFixed(1)}\`;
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
    subject: data.get('subject'),
    mark: Number(data.get('mark')),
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

const line = (item) => \`\${item.subject}: \${item.mark}\`;

function summary(items) {
  if (!items.length) return 'No marks yet';
  return \`Average \${(items.reduce((s, i) => s + i.mark, 0) / items.length).toFixed(1)}\`;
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
    subject: data.get('subject'),
    mark: Number(data.get('mark')),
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
  localStorage.setItem('marks', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('marks')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"subject\\"]","Maths"],["type","[name=\\"mark\\"]","82"],["submit","form"],["x","JSON.parse(localStorage.getItem('marks'))"],["x","(() => { localStorage.setItem('marks', JSON.stringify([{ subject: 'English', mark: 74 }, { subject: 'Maths', mark: 82 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('marks')).length"]]},[["[{ subject: \\"Maths\\", mark: 82 }]","[{ mark: 82, subject: \\"Maths\\" }]"],"[[\\"English: 74\\", \\"Maths: 82\\"], \\"Average 78.0\\"]","1"]);` } },
    { h: { en: 'Debts book', hi: 'Udhaar book' } },
    { result: 27 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: the sum: \`You get ₹300\` or, below 0, \`You owe ₹300\`. An item looks like \`{ who: 'Dev', amount: 500 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: jod: \`You get ₹300\` ya 0 se neeche \`You owe ₹300\`. Ek item: \`{ who: 'Dev', amount: 500 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Debts book</h2><p id="summary"></p>
<form><input name="who" placeholder="Who?" aria-label="Who?" required><input name="amount" type="number" step="any" placeholder="Rupees (minus: I owe)" aria-label="Rupees (minus: I owe)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.who}: ₹\${item.amount}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.who}: ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return s >= 0 ? \`You get ₹\${s}\` : \`You owe ₹\${-s}\`;
}`, test: `return jsx({"do":[["x","summary([{ who: 'Dev', amount: 500 }, { who: 'Mia', amount: -200 }])"],["x","summary([{ who: 'Mia', amount: -200 }])"],["x","summary([])"]]},["\\"You get ₹300\\"","\\"You owe ₹200\\"","\\"You get ₹0\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Debts book</h2><p id="summary"></p>
<form><input name="who" placeholder="Who?" aria-label="Who?" required><input name="amount" type="number" step="any" placeholder="Rupees (minus: I owe)" aria-label="Rupees (minus: I owe)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.who}: ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return s >= 0 ? \`You get ₹\${s}\` : \`You owe ₹\${-s}\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.who}: ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return s >= 0 ? \`You get ₹\${s}\` : \`You owe ₹\${-s}\`;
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
  items.push({ who: data.get('who'), amount: Number(data.get('amount')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"who\\"]","Dev"],["type","[name=\\"amount\\"]","500"],["submit","form"],["type","[name=\\"who\\"]","Mia"],["type","[name=\\"amount\\"]","-200"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"You get ₹0\\"","[[\\"Dev: ₹500\\", \\"Mia: ₹-200\\"], \\"You get ₹300\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Debts book</h2><p id="summary"></p>
<form><input name="who" placeholder="Who?" aria-label="Who?" required><input name="amount" type="number" step="any" placeholder="Rupees (minus: I owe)" aria-label="Rupees (minus: I owe)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.who}: ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return s >= 0 ? \`You get ₹\${s}\` : \`You owe ₹\${-s}\`;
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
  items.push({ who: data.get('who'), amount: Number(data.get('amount')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.who}: ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return s >= 0 ? \`You get ₹\${s}\` : \`You owe ₹\${-s}\`;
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
  items.push({ who: data.get('who'), amount: Number(data.get('amount')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"who\\"]","Dev"],["type","[name=\\"amount\\"]","500"],["submit","form"],["type","[name=\\"who\\"]","Mia"],["type","[name=\\"amount\\"]","-200"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Mia: ₹-200\\", \\"You owe ₹200\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `debts`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `debts`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Debts book</h2><p id="summary"></p>
<form><input name="who" placeholder="Who?" aria-label="Who?" required><input name="amount" type="number" step="any" placeholder="Rupees (minus: I owe)" aria-label="Rupees (minus: I owe)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.who}: ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return s >= 0 ? \`You get ₹\${s}\` : \`You owe ₹\${-s}\`;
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
  items.push({ who: data.get('who'), amount: Number(data.get('amount')) });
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

const line = (item) => \`\${item.who}: ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return s >= 0 ? \`You get ₹\${s}\` : \`You owe ₹\${-s}\`;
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
  items.push({ who: data.get('who'), amount: Number(data.get('amount')) });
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
  localStorage.setItem('debts', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('debts')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"who\\"]","Dev"],["type","[name=\\"amount\\"]","500"],["submit","form"],["x","JSON.parse(localStorage.getItem('debts'))"],["x","(() => { localStorage.setItem('debts', JSON.stringify([{ who: 'Mia', amount: -200 }, { who: 'Dev', amount: 500 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('debts')).length"]]},[["[{ who: \\"Dev\\", amount: 500 }]","[{ amount: 500, who: \\"Dev\\" }]"],"[[\\"Mia: ₹-200\\", \\"Dev: ₹500\\"], \\"You get ₹300\\"]","1"]);` } },
  ],
};
