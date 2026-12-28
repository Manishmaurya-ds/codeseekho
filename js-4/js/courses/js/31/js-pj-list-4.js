export default {
  id: 'js-pj-list-4',
  title: { en: 'List apps: school and work', hi: 'List apps: school aur kaam' },
  blocks: [
    { h: { en: 'Order pad', hi: 'Order pad' } },
    { result: 3 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Bill ₹310\`: price × count added up. An item looks like \`{ dish: 'Dosa', price: 80, count: 2 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Bill ₹310\`: price × count ka jod. Ek item: \`{ dish: 'Dosa', price: 80, count: 2 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Order pad</h2><p id="summary"></p>
<form><input name="dish" placeholder="Dish" aria-label="Dish" required><input name="price" type="number" step="any" placeholder="Price" aria-label="Price" required><input name="count" type="number" step="any" placeholder="How many?" aria-label="How many?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.count} × \${item.dish}: ₹\${item.count * item.price}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.count} × \${item.dish}: ₹\${item.count * item.price}\`;

function summary(items) {
  return \`Bill ₹\${items.reduce((s, i) => s + i.price * i.count, 0)}\`;
}`, test: `return jsx({"do":[["x","summary([{ dish: 'Dosa', price: 80, count: 2 }, { dish: 'Idli', price: 50, count: 3 }])"],["x","summary([{ dish: 'Idli', price: 50, count: 3 }])"],["x","summary([])"]]},["\\"Bill ₹310\\"","\\"Bill ₹150\\"","\\"Bill ₹0\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Order pad</h2><p id="summary"></p>
<form><input name="dish" placeholder="Dish" aria-label="Dish" required><input name="price" type="number" step="any" placeholder="Price" aria-label="Price" required><input name="count" type="number" step="any" placeholder="How many?" aria-label="How many?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.count} × \${item.dish}: ₹\${item.count * item.price}\`;

function summary(items) {
  return \`Bill ₹\${items.reduce((s, i) => s + i.price * i.count, 0)}\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.count} × \${item.dish}: ₹\${item.count * item.price}\`;

function summary(items) {
  return \`Bill ₹\${items.reduce((s, i) => s + i.price * i.count, 0)}\`;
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
    dish: data.get('dish'),
    price: Number(data.get('price')),
    count: Number(data.get('count')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"dish\\"]","Dosa"],["type","[name=\\"price\\"]","80"],["type","[name=\\"count\\"]","2"],["submit","form"],["type","[name=\\"dish\\"]","Idli"],["type","[name=\\"price\\"]","50"],["type","[name=\\"count\\"]","3"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"Bill ₹0\\"","[[\\"2 × Dosa: ₹160\\", \\"3 × Idli: ₹150\\"], \\"Bill ₹310\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Order pad</h2><p id="summary"></p>
<form><input name="dish" placeholder="Dish" aria-label="Dish" required><input name="price" type="number" step="any" placeholder="Price" aria-label="Price" required><input name="count" type="number" step="any" placeholder="How many?" aria-label="How many?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.count} × \${item.dish}: ₹\${item.count * item.price}\`;

function summary(items) {
  return \`Bill ₹\${items.reduce((s, i) => s + i.price * i.count, 0)}\`;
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
    dish: data.get('dish'),
    price: Number(data.get('price')),
    count: Number(data.get('count')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.count} × \${item.dish}: ₹\${item.count * item.price}\`;

function summary(items) {
  return \`Bill ₹\${items.reduce((s, i) => s + i.price * i.count, 0)}\`;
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
    dish: data.get('dish'),
    price: Number(data.get('price')),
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
});`, test: `return jsx({"do":[["type","[name=\\"dish\\"]","Dosa"],["type","[name=\\"price\\"]","80"],["type","[name=\\"count\\"]","2"],["submit","form"],["type","[name=\\"dish\\"]","Idli"],["type","[name=\\"price\\"]","50"],["type","[name=\\"count\\"]","3"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"3 × Idli: ₹150\\", \\"Bill ₹150\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `orders`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `orders`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Order pad</h2><p id="summary"></p>
<form><input name="dish" placeholder="Dish" aria-label="Dish" required><input name="price" type="number" step="any" placeholder="Price" aria-label="Price" required><input name="count" type="number" step="any" placeholder="How many?" aria-label="How many?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.count} × \${item.dish}: ₹\${item.count * item.price}\`;

function summary(items) {
  return \`Bill ₹\${items.reduce((s, i) => s + i.price * i.count, 0)}\`;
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
    dish: data.get('dish'),
    price: Number(data.get('price')),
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

const line = (item) =>
  \`\${item.count} × \${item.dish}: ₹\${item.count * item.price}\`;

function summary(items) {
  return \`Bill ₹\${items.reduce((s, i) => s + i.price * i.count, 0)}\`;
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
    dish: data.get('dish'),
    price: Number(data.get('price')),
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
  localStorage.setItem('orders', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('orders')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"dish\\"]","Dosa"],["type","[name=\\"price\\"]","80"],["type","[name=\\"count\\"]","2"],["submit","form"],["x","JSON.parse(localStorage.getItem('orders'))"],["x","(() => { localStorage.setItem('orders', JSON.stringify([{ dish: 'Idli', price: 50, count: 3 }, { dish: 'Dosa', price: 80, count: 2 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('orders')).length"]]},[["[{ dish: \\"Dosa\\", price: 80, count: 2 }]","[{ count: 2, dish: \\"Dosa\\", price: 80 }]"],"[[\\"3 × Idli: ₹150\\", \\"2 × Dosa: ₹160\\"], \\"Bill ₹310\\"]","1"]);` } },
    { h: { en: 'Project hours', hi: 'Project ke ghante' } },
    { result: 7 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`2 h 15 min\` altogether. An item looks like \`{ project: 'Website', minutes: 90 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: kul \`2 h 15 min\`. Ek item: \`{ project: 'Website', minutes: 90 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Project hours</h2><p id="summary"></p>
<form><input name="project" placeholder="Project" aria-label="Project" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.project}: \${item.minutes} min\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.project}: \${item.minutes} min\`;

function summary(items) {
  const m = items.reduce((s, i) => s + i.minutes, 0);
  return \`\${Math.floor(m / 60)} h \${m % 60} min\`;
}`, test: `return jsx({"do":[["x","summary([{ project: 'Website', minutes: 90 }, { project: 'App', minutes: 45 }])"],["x","summary([{ project: 'App', minutes: 45 }])"],["x","summary([])"]]},["\\"2 h 15 min\\"","\\"0 h 45 min\\"","\\"0 h 0 min\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Project hours</h2><p id="summary"></p>
<form><input name="project" placeholder="Project" aria-label="Project" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.project}: \${item.minutes} min\`;

function summary(items) {
  const m = items.reduce((s, i) => s + i.minutes, 0);
  return \`\${Math.floor(m / 60)} h \${m % 60} min\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.project}: \${item.minutes} min\`;

function summary(items) {
  const m = items.reduce((s, i) => s + i.minutes, 0);
  return \`\${Math.floor(m / 60)} h \${m % 60} min\`;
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
    project: data.get('project'),
    minutes: Number(data.get('minutes')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"project\\"]","Website"],["type","[name=\\"minutes\\"]","90"],["submit","form"],["type","[name=\\"project\\"]","App"],["type","[name=\\"minutes\\"]","45"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 h 0 min\\"","[[\\"Website: 90 min\\", \\"App: 45 min\\"], \\"2 h 15 min\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Project hours</h2><p id="summary"></p>
<form><input name="project" placeholder="Project" aria-label="Project" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.project}: \${item.minutes} min\`;

function summary(items) {
  const m = items.reduce((s, i) => s + i.minutes, 0);
  return \`\${Math.floor(m / 60)} h \${m % 60} min\`;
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
    project: data.get('project'),
    minutes: Number(data.get('minutes')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.project}: \${item.minutes} min\`;

function summary(items) {
  const m = items.reduce((s, i) => s + i.minutes, 0);
  return \`\${Math.floor(m / 60)} h \${m % 60} min\`;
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
    project: data.get('project'),
    minutes: Number(data.get('minutes')),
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
});`, test: `return jsx({"do":[["type","[name=\\"project\\"]","Website"],["type","[name=\\"minutes\\"]","90"],["submit","form"],["type","[name=\\"project\\"]","App"],["type","[name=\\"minutes\\"]","45"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"App: 45 min\\", \\"0 h 45 min\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `hours`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `hours`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Project hours</h2><p id="summary"></p>
<form><input name="project" placeholder="Project" aria-label="Project" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.project}: \${item.minutes} min\`;

function summary(items) {
  const m = items.reduce((s, i) => s + i.minutes, 0);
  return \`\${Math.floor(m / 60)} h \${m % 60} min\`;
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
    project: data.get('project'),
    minutes: Number(data.get('minutes')),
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

const line = (item) => \`\${item.project}: \${item.minutes} min\`;

function summary(items) {
  const m = items.reduce((s, i) => s + i.minutes, 0);
  return \`\${Math.floor(m / 60)} h \${m % 60} min\`;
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
    project: data.get('project'),
    minutes: Number(data.get('minutes')),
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
  localStorage.setItem('hours', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('hours')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"project\\"]","Website"],["type","[name=\\"minutes\\"]","90"],["submit","form"],["x","JSON.parse(localStorage.getItem('hours'))"],["x","(() => { localStorage.setItem('hours', JSON.stringify([{ project: 'App', minutes: 45 }, { project: 'Website', minutes: 90 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('hours')).length"]]},[["[{ project: \\"Website\\", minutes: 90 }]","[{ minutes: 90, project: \\"Website\\" }]"],"[[\\"App: 45 min\\", \\"Website: 90 min\\"], \\"2 h 15 min\\"]","1"]);` } },
    { h: { en: 'Recipe costs', hi: 'Recipe ka kharch' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`₹92 for the dish\`: grams / 1000 × price per kg, added up and rounded. An item looks like \`{ item: 'Paneer', grams: 200, perKg: 400 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`₹92 for the dish\`: grams / 1000 × price per kg, jod karke rounded. Ek item: \`{ item: 'Paneer', grams: 200, perKg: 400 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Recipe costs</h2><p id="summary"></p>
<form><input name="item" placeholder="Ingredient" aria-label="Ingredient" required><input name="grams" type="number" step="any" placeholder="Grams" aria-label="Grams" required><input name="perKg" type="number" step="any" placeholder="Price per kg" aria-label="Price per kg" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.item}, \${item.grams} g\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.item}, \${item.grams} g\`;

function summary(items) {
  return \`₹\${Math.round(items.reduce((s, i) => s + (i.grams / 1000) * i.perKg, 0))} for the dish\`;
}`, test: `return jsx({"do":[["x","summary([{ item: 'Paneer', grams: 200, perKg: 400 }, { item: 'Peas', grams: 100, perKg: 120 }])"],["x","summary([{ item: 'Peas', grams: 100, perKg: 120 }])"],["x","summary([])"]]},["\\"₹92 for the dish\\"","\\"₹12 for the dish\\"","\\"₹0 for the dish\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Recipe costs</h2><p id="summary"></p>
<form><input name="item" placeholder="Ingredient" aria-label="Ingredient" required><input name="grams" type="number" step="any" placeholder="Grams" aria-label="Grams" required><input name="perKg" type="number" step="any" placeholder="Price per kg" aria-label="Price per kg" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.item}, \${item.grams} g\`;

function summary(items) {
  return \`₹\${Math.round(items.reduce((s, i) => s + (i.grams / 1000) * i.perKg, 0))} for the dish\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.item}, \${item.grams} g\`;

function summary(items) {
  return \`₹\${Math.round(items.reduce((s, i) => s + (i.grams / 1000) * i.perKg, 0))} for the dish\`;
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
    item: data.get('item'),
    grams: Number(data.get('grams')),
    perKg: Number(data.get('perKg')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"item\\"]","Paneer"],["type","[name=\\"grams\\"]","200"],["type","[name=\\"perKg\\"]","400"],["submit","form"],["type","[name=\\"item\\"]","Peas"],["type","[name=\\"grams\\"]","100"],["type","[name=\\"perKg\\"]","120"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"₹0 for the dish\\"","[[\\"Paneer, 200 g\\", \\"Peas, 100 g\\"], \\"₹92 for the dish\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Recipe costs</h2><p id="summary"></p>
<form><input name="item" placeholder="Ingredient" aria-label="Ingredient" required><input name="grams" type="number" step="any" placeholder="Grams" aria-label="Grams" required><input name="perKg" type="number" step="any" placeholder="Price per kg" aria-label="Price per kg" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.item}, \${item.grams} g\`;

function summary(items) {
  return \`₹\${Math.round(items.reduce((s, i) => s + (i.grams / 1000) * i.perKg, 0))} for the dish\`;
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
    item: data.get('item'),
    grams: Number(data.get('grams')),
    perKg: Number(data.get('perKg')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.item}, \${item.grams} g\`;

function summary(items) {
  return \`₹\${Math.round(items.reduce((s, i) => s + (i.grams / 1000) * i.perKg, 0))} for the dish\`;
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
    item: data.get('item'),
    grams: Number(data.get('grams')),
    perKg: Number(data.get('perKg')),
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
});`, test: `return jsx({"do":[["type","[name=\\"item\\"]","Paneer"],["type","[name=\\"grams\\"]","200"],["type","[name=\\"perKg\\"]","400"],["submit","form"],["type","[name=\\"item\\"]","Peas"],["type","[name=\\"grams\\"]","100"],["type","[name=\\"perKg\\"]","120"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Peas, 100 g\\", \\"₹12 for the dish\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `ingredients`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `ingredients`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Recipe costs</h2><p id="summary"></p>
<form><input name="item" placeholder="Ingredient" aria-label="Ingredient" required><input name="grams" type="number" step="any" placeholder="Grams" aria-label="Grams" required><input name="perKg" type="number" step="any" placeholder="Price per kg" aria-label="Price per kg" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.item}, \${item.grams} g\`;

function summary(items) {
  return \`₹\${Math.round(items.reduce((s, i) => s + (i.grams / 1000) * i.perKg, 0))} for the dish\`;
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
    item: data.get('item'),
    grams: Number(data.get('grams')),
    perKg: Number(data.get('perKg')),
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

const line = (item) => \`\${item.item}, \${item.grams} g\`;

function summary(items) {
  return \`₹\${Math.round(items.reduce((s, i) => s + (i.grams / 1000) * i.perKg, 0))} for the dish\`;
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
    item: data.get('item'),
    grams: Number(data.get('grams')),
    perKg: Number(data.get('perKg')),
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
  localStorage.setItem('ingredients', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('ingredients')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"item\\"]","Paneer"],["type","[name=\\"grams\\"]","200"],["type","[name=\\"perKg\\"]","400"],["submit","form"],["x","JSON.parse(localStorage.getItem('ingredients'))"],["x","(() => { localStorage.setItem('ingredients', JSON.stringify([{ item: 'Peas', grams: 100, perKg: 120 }, { item: 'Paneer', grams: 200, perKg: 400 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('ingredients')).length"]]},[["[{ item: \\"Paneer\\", grams: 200, perKg: 400 }]","[{ grams: 200, item: \\"Paneer\\", perKg: 400 }]"],"[[\\"Peas, 100 g\\", \\"Paneer, 200 g\\"], \\"₹92 for the dish\\"]","1"]);` } },
    { h: { en: 'Lending list', hi: 'Udhaar di hui cheezein' } },
    { result: 15 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Still away: Drill, Novel\` (not ticked), otherwise \`Everything is back\`. An item looks like \`{ thing: 'Drill', to: 'Dev', done: false }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Still away: Drill, Novel\` (tick nahi), warna \`Everything is back\`. Ek item: \`{ thing: 'Drill', to: 'Dev', done: false }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Lending list</h2><p id="summary"></p>
<form><input name="thing" placeholder="Thing" aria-label="Thing" required><input name="to" placeholder="To whom?" aria-label="To whom?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.thing} → \${item.to}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.thing} → \${item.to}\`;

function summary(items) {
  const out = items.filter((i) => !i.done);
  return out.length
    ? \`Still away: \${out.map((i) => i.thing).join(', ')}\`
    : 'Everything is back';
}`, test: `return jsx({"do":[["x","summary([{ thing: 'Drill', to: 'Dev', done: true }, { thing: 'Novel', to: 'Mia', done: false }])"],["x","summary([{ thing: 'Novel', to: 'Mia', done: false }])"],["x","summary([])"]]},["\\"Still away: Novel\\"","\\"Still away: Novel\\"","\\"Everything is back\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with a checkbox (`checked` if done), `<span>line(item)</span>` and `<button>Delete</button>`; finished ones have the class `done`. When the form is sent, add the new item (all texts, `done: false`), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: checkbox (`checked` agar done), `<span>line(item)</span>` aur `<button>Delete</button>`; done wale par class `done`. Form bhejne par naya item jodo (sab text, `done: false`), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Lending list</h2><p id="summary"></p>
<form><input name="thing" placeholder="Thing" aria-label="Thing" required><input name="to" placeholder="To whom?" aria-label="To whom?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.thing} → \${item.to}\`;

function summary(items) {
  const out = items.filter((i) => !i.done);
  return out.length
    ? \`Still away: \${out.map((i) => i.thing).join(', ')}\`
    : 'Everything is back';
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.thing} → \${item.to}\`;

function summary(items) {
  const out = items.filter((i) => !i.done);
  return out.length
    ? \`Still away: \${out.map((i) => i.thing).join(', ')}\`
    : 'Everything is back';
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
  items.push({ thing: data.get('thing'), to: data.get('to'), done: false });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"thing\\"]","Drill"],["type","[name=\\"to\\"]","Dev"],["submit","form"],["type","[name=\\"thing\\"]","Novel"],["type","[name=\\"to\\"]","Mia"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"Everything is back\\"","[[\\"Drill → Dev\\", \\"Novel → Mia\\"], \\"Still away: Drill, Novel\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item, the checkbox changes `done`. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye, checkbox `done` badle. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Lending list</h2><p id="summary"></p>
<form><input name="thing" placeholder="Thing" aria-label="Thing" required><input name="to" placeholder="To whom?" aria-label="To whom?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.thing} → \${item.to}\`;

function summary(items) {
  const out = items.filter((i) => !i.done);
  return out.length
    ? \`Still away: \${out.map((i) => i.thing).join(', ')}\`
    : 'Everything is back';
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
  items.push({ thing: data.get('thing'), to: data.get('to'), done: false });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.thing} → \${item.to}\`;

function summary(items) {
  const out = items.filter((i) => !i.done);
  return out.length
    ? \`Still away: \${out.map((i) => i.thing).join(', ')}\`
    : 'Everything is back';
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
  items.push({ thing: data.get('thing'), to: data.get('to'), done: false });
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
});`, test: `return jsx({"do":[["type","[name=\\"thing\\"]","Drill"],["type","[name=\\"to\\"]","Dev"],["submit","form"],["type","[name=\\"thing\\"]","Novel"],["type","[name=\\"to\\"]","Mia"],["submit","form"],["click","#list li:nth-child(1) input"],["x","[see('#list .done span'), see('#summary')]"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Drill → Dev\\", \\"Still away: Novel\\"]","[\\"Novel → Mia\\", \\"Still away: Novel\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `lent`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `lent`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Lending list</h2><p id="summary"></p>
<form><input name="thing" placeholder="Thing" aria-label="Thing" required><input name="to" placeholder="To whom?" aria-label="To whom?" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.thing} → \${item.to}\`;

function summary(items) {
  const out = items.filter((i) => !i.done);
  return out.length
    ? \`Still away: \${out.map((i) => i.thing).join(', ')}\`
    : 'Everything is back';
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
  items.push({ thing: data.get('thing'), to: data.get('to'), done: false });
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

const line = (item) => \`\${item.thing} → \${item.to}\`;

function summary(items) {
  const out = items.filter((i) => !i.done);
  return out.length
    ? \`Still away: \${out.map((i) => i.thing).join(', ')}\`
    : 'Everything is back';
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
  items.push({ thing: data.get('thing'), to: data.get('to'), done: false });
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
  localStorage.setItem('lent', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('lent')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"thing\\"]","Drill"],["type","[name=\\"to\\"]","Dev"],["submit","form"],["x","JSON.parse(localStorage.getItem('lent'))"],["x","(() => { localStorage.setItem('lent', JSON.stringify([{ thing: 'Novel', to: 'Mia', done: false }, { thing: 'Drill', to: 'Dev', done: false }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('lent')).length"]]},[["[{ thing: \\"Drill\\", to: \\"Dev\\", done: false }]","[{ done: false, thing: \\"Drill\\", to: \\"Dev\\" }]"],"[[\\"Novel → Mia\\", \\"Drill → Dev\\"], \\"Still away: Novel, Drill\\"]","1"]);` } },
    { h: { en: 'Bug list', hi: 'Bug list' } },
    { result: 19 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`2 open, worst level 3\` for the ones that are not ticked (0 if there are none). An item looks like \`{ bug: 'Login fails', level: 3, done: false }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`2 open, worst level 3\` bina tick wale (na hon toh 0). Ek item: \`{ bug: 'Login fails', level: 3, done: false }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Bug list</h2><p id="summary"></p>
<form><input name="bug" placeholder="Bug" aria-label="Bug" required><input name="level" type="number" step="any" placeholder="Level (3 = bad)" aria-label="Level (3 = bad)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`[\${item.level}] \${item.bug}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`[\${item.level}] \${item.bug}\`;

function summary(items) {
  const open = items.filter((i) => !i.done);
  const worst = Math.max(0, ...open.map((i) => i.level));
  return \`\${open.length} open, worst level \${worst}\`;
}`, test: `return jsx({"do":[["x","summary([{ bug: 'Login fails', level: 3, done: true }, { bug: 'Wrong colour', level: 1, done: false }])"],["x","summary([{ bug: 'Wrong colour', level: 1, done: false }])"],["x","summary([])"]]},["\\"1 open, worst level 1\\"","\\"1 open, worst level 1\\"","\\"0 open, worst level 0\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with a checkbox (`checked` if done), `<span>line(item)</span>` and `<button>Delete</button>`; finished ones have the class `done`. When the form is sent, add the new item (numbers as numbers, `done: false`), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: checkbox (`checked` agar done), `<span>line(item)</span>` aur `<button>Delete</button>`; done wale par class `done`. Form bhejne par naya item jodo (numbers number mein, `done: false`), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Bug list</h2><p id="summary"></p>
<form><input name="bug" placeholder="Bug" aria-label="Bug" required><input name="level" type="number" step="any" placeholder="Level (3 = bad)" aria-label="Level (3 = bad)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`[\${item.level}] \${item.bug}\`;

function summary(items) {
  const open = items.filter((i) => !i.done);
  const worst = Math.max(0, ...open.map((i) => i.level));
  return \`\${open.length} open, worst level \${worst}\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`[\${item.level}] \${item.bug}\`;

function summary(items) {
  const open = items.filter((i) => !i.done);
  const worst = Math.max(0, ...open.map((i) => i.level));
  return \`\${open.length} open, worst level \${worst}\`;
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
    bug: data.get('bug'),
    level: Number(data.get('level')),
    done: false,
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"bug\\"]","Login fails"],["type","[name=\\"level\\"]","3"],["submit","form"],["type","[name=\\"bug\\"]","Wrong colour"],["type","[name=\\"level\\"]","1"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 open, worst level 0\\"","[[\\"[3] Login fails\\", \\"[1] Wrong colour\\"], \\"2 open, worst level 3\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item, the checkbox changes `done`. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye, checkbox `done` badle. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Bug list</h2><p id="summary"></p>
<form><input name="bug" placeholder="Bug" aria-label="Bug" required><input name="level" type="number" step="any" placeholder="Level (3 = bad)" aria-label="Level (3 = bad)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`[\${item.level}] \${item.bug}\`;

function summary(items) {
  const open = items.filter((i) => !i.done);
  const worst = Math.max(0, ...open.map((i) => i.level));
  return \`\${open.length} open, worst level \${worst}\`;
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
    bug: data.get('bug'),
    level: Number(data.get('level')),
    done: false,
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`[\${item.level}] \${item.bug}\`;

function summary(items) {
  const open = items.filter((i) => !i.done);
  const worst = Math.max(0, ...open.map((i) => i.level));
  return \`\${open.length} open, worst level \${worst}\`;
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
    bug: data.get('bug'),
    level: Number(data.get('level')),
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
});`, test: `return jsx({"do":[["type","[name=\\"bug\\"]","Login fails"],["type","[name=\\"level\\"]","3"],["submit","form"],["type","[name=\\"bug\\"]","Wrong colour"],["type","[name=\\"level\\"]","1"],["submit","form"],["click","#list li:nth-child(1) input"],["x","[see('#list .done span'), see('#summary')]"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"[3] Login fails\\", \\"1 open, worst level 1\\"]","[\\"[1] Wrong colour\\", \\"1 open, worst level 1\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `bugs`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `bugs`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Bug list</h2><p id="summary"></p>
<form><input name="bug" placeholder="Bug" aria-label="Bug" required><input name="level" type="number" step="any" placeholder="Level (3 = bad)" aria-label="Level (3 = bad)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`[\${item.level}] \${item.bug}\`;

function summary(items) {
  const open = items.filter((i) => !i.done);
  const worst = Math.max(0, ...open.map((i) => i.level));
  return \`\${open.length} open, worst level \${worst}\`;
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
    bug: data.get('bug'),
    level: Number(data.get('level')),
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

const line = (item) => \`[\${item.level}] \${item.bug}\`;

function summary(items) {
  const open = items.filter((i) => !i.done);
  const worst = Math.max(0, ...open.map((i) => i.level));
  return \`\${open.length} open, worst level \${worst}\`;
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
    bug: data.get('bug'),
    level: Number(data.get('level')),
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
  localStorage.setItem('bugs', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('bugs')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"bug\\"]","Login fails"],["type","[name=\\"level\\"]","3"],["submit","form"],["x","JSON.parse(localStorage.getItem('bugs'))"],["x","(() => { localStorage.setItem('bugs', JSON.stringify([{ bug: 'Wrong colour', level: 1, done: false }, { bug: 'Login fails', level: 3, done: false }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('bugs')).length"]]},[["[{ bug: \\"Login fails\\", level: 3, done: false }]","[{ bug: \\"Login fails\\", done: false, level: 3 }]"],"[[\\"[1] Wrong colour\\", \\"[3] Login fails\\"], \\"2 open, worst level 3\\"]","1"]);` } },
    { h: { en: 'Run diary', hi: 'Running diary' } },
    { result: 23 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Fastest: Sunday (6.00 min/km)\`; without entries \`Go out!\`. An item looks like \`{ day: 'Sunday', km: 5, minutes: 30 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Fastest: Sunday (6.00 min/km)\`; na hon toh \`Go out!\`. Ek item: \`{ day: 'Sunday', km: 5, minutes: 30 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Run diary</h2><p id="summary"></p>
<form><input name="day" placeholder="Day" aria-label="Day" required><input name="km" type="number" step="any" placeholder="Kilometres" aria-label="Kilometres" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.km} km\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.km} km\`;

function summary(items) {
  const best = items.toSorted(
    (a, b) => a.minutes / a.km - b.minutes / b.km,
  )[0];
  return best
    ? \`Fastest: \${best.day} (\${(best.minutes / best.km).toFixed(2)} min/km)\`
    : 'Go out!';
}`, test: `return jsx({"do":[["x","summary([{ day: 'Sunday', km: 5, minutes: 30 }, { day: 'Tuesday', km: 8.5, minutes: 52 }])"],["x","summary([{ day: 'Tuesday', km: 8.5, minutes: 52 }])"],["x","summary([])"]]},["\\"Fastest: Sunday (6.00 min/km)\\"","\\"Fastest: Tuesday (6.12 min/km)\\"","\\"Go out!\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Run diary</h2><p id="summary"></p>
<form><input name="day" placeholder="Day" aria-label="Day" required><input name="km" type="number" step="any" placeholder="Kilometres" aria-label="Kilometres" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.km} km\`;

function summary(items) {
  const best = items.toSorted(
    (a, b) => a.minutes / a.km - b.minutes / b.km,
  )[0];
  return best
    ? \`Fastest: \${best.day} (\${(best.minutes / best.km).toFixed(2)} min/km)\`
    : 'Go out!';
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.km} km\`;

function summary(items) {
  const best = items.toSorted(
    (a, b) => a.minutes / a.km - b.minutes / b.km,
  )[0];
  return best
    ? \`Fastest: \${best.day} (\${(best.minutes / best.km).toFixed(2)} min/km)\`
    : 'Go out!';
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
    day: data.get('day'),
    km: Number(data.get('km')),
    minutes: Number(data.get('minutes')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"day\\"]","Sunday"],["type","[name=\\"km\\"]","5"],["type","[name=\\"minutes\\"]","30"],["submit","form"],["type","[name=\\"day\\"]","Tuesday"],["type","[name=\\"km\\"]","8.5"],["type","[name=\\"minutes\\"]","52"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"Go out!\\"","[[\\"Sunday: 5 km\\", \\"Tuesday: 8.5 km\\"], \\"Fastest: Sunday (6.00 min/km)\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Run diary</h2><p id="summary"></p>
<form><input name="day" placeholder="Day" aria-label="Day" required><input name="km" type="number" step="any" placeholder="Kilometres" aria-label="Kilometres" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.km} km\`;

function summary(items) {
  const best = items.toSorted(
    (a, b) => a.minutes / a.km - b.minutes / b.km,
  )[0];
  return best
    ? \`Fastest: \${best.day} (\${(best.minutes / best.km).toFixed(2)} min/km)\`
    : 'Go out!';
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
    day: data.get('day'),
    km: Number(data.get('km')),
    minutes: Number(data.get('minutes')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.km} km\`;

function summary(items) {
  const best = items.toSorted(
    (a, b) => a.minutes / a.km - b.minutes / b.km,
  )[0];
  return best
    ? \`Fastest: \${best.day} (\${(best.minutes / best.km).toFixed(2)} min/km)\`
    : 'Go out!';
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
    day: data.get('day'),
    km: Number(data.get('km')),
    minutes: Number(data.get('minutes')),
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
});`, test: `return jsx({"do":[["type","[name=\\"day\\"]","Sunday"],["type","[name=\\"km\\"]","5"],["type","[name=\\"minutes\\"]","30"],["submit","form"],["type","[name=\\"day\\"]","Tuesday"],["type","[name=\\"km\\"]","8.5"],["type","[name=\\"minutes\\"]","52"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Tuesday: 8.5 km\\", \\"Fastest: Tuesday (6.12 min/km)\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `runs`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `runs`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Run diary</h2><p id="summary"></p>
<form><input name="day" placeholder="Day" aria-label="Day" required><input name="km" type="number" step="any" placeholder="Kilometres" aria-label="Kilometres" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.day}: \${item.km} km\`;

function summary(items) {
  const best = items.toSorted(
    (a, b) => a.minutes / a.km - b.minutes / b.km,
  )[0];
  return best
    ? \`Fastest: \${best.day} (\${(best.minutes / best.km).toFixed(2)} min/km)\`
    : 'Go out!';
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
    day: data.get('day'),
    km: Number(data.get('km')),
    minutes: Number(data.get('minutes')),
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

const line = (item) => \`\${item.day}: \${item.km} km\`;

function summary(items) {
  const best = items.toSorted(
    (a, b) => a.minutes / a.km - b.minutes / b.km,
  )[0];
  return best
    ? \`Fastest: \${best.day} (\${(best.minutes / best.km).toFixed(2)} min/km)\`
    : 'Go out!';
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
    day: data.get('day'),
    km: Number(data.get('km')),
    minutes: Number(data.get('minutes')),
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
  localStorage.setItem('runs', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('runs')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"day\\"]","Sunday"],["type","[name=\\"km\\"]","5"],["type","[name=\\"minutes\\"]","30"],["submit","form"],["x","JSON.parse(localStorage.getItem('runs'))"],["x","(() => { localStorage.setItem('runs', JSON.stringify([{ day: 'Tuesday', km: 8.5, minutes: 52 }, { day: 'Sunday', km: 5, minutes: 30 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('runs')).length"]]},["[{ day: \\"Sunday\\", km: 5, minutes: 30 }]","[[\\"Tuesday: 8.5 km\\", \\"Sunday: 5 km\\"], \\"Fastest: Sunday (6.00 min/km)\\"]","1"]);` } },
    { h: { en: 'Vocabulary trainer', hi: 'Vocabulary trainer' } },
    { result: 27 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`1 known, 1 to learn\`. An item looks like \`{ english: 'water', hindi: 'paani', done: false }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`1 known, 1 to learn\`. Ek item: \`{ english: 'water', hindi: 'paani', done: false }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Vocabulary trainer</h2><p id="summary"></p>
<form><input name="english" placeholder="English" aria-label="English" required><input name="hindi" placeholder="Hindi" aria-label="Hindi" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.english} = \${item.hindi}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.english} = \${item.hindi}\`;

function summary(items) {
  const known = items.filter((i) => i.done).length;
  return \`\${known} known, \${items.length - known} to learn\`;
}`, test: `return jsx({"do":[["x","summary([{ english: 'water', hindi: 'paani', done: true }, { english: 'house', hindi: 'ghar', done: false }])"],["x","summary([{ english: 'house', hindi: 'ghar', done: false }])"],["x","summary([])"]]},["\\"1 known, 1 to learn\\"","\\"0 known, 1 to learn\\"","\\"0 known, 0 to learn\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with a checkbox (`checked` if done), `<span>line(item)</span>` and `<button>Delete</button>`; finished ones have the class `done`. When the form is sent, add the new item (all texts, `done: false`), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: checkbox (`checked` agar done), `<span>line(item)</span>` aur `<button>Delete</button>`; done wale par class `done`. Form bhejne par naya item jodo (sab text, `done: false`), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Vocabulary trainer</h2><p id="summary"></p>
<form><input name="english" placeholder="English" aria-label="English" required><input name="hindi" placeholder="Hindi" aria-label="Hindi" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.english} = \${item.hindi}\`;

function summary(items) {
  const known = items.filter((i) => i.done).length;
  return \`\${known} known, \${items.length - known} to learn\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.english} = \${item.hindi}\`;

function summary(items) {
  const known = items.filter((i) => i.done).length;
  return \`\${known} known, \${items.length - known} to learn\`;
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
    english: data.get('english'),
    hindi: data.get('hindi'),
    done: false,
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"english\\"]","water"],["type","[name=\\"hindi\\"]","paani"],["submit","form"],["type","[name=\\"english\\"]","house"],["type","[name=\\"hindi\\"]","ghar"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 known, 0 to learn\\"","[[\\"water = paani\\", \\"house = ghar\\"], \\"0 known, 2 to learn\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item, the checkbox changes `done`. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye, checkbox `done` badle. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Vocabulary trainer</h2><p id="summary"></p>
<form><input name="english" placeholder="English" aria-label="English" required><input name="hindi" placeholder="Hindi" aria-label="Hindi" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.english} = \${item.hindi}\`;

function summary(items) {
  const known = items.filter((i) => i.done).length;
  return \`\${known} known, \${items.length - known} to learn\`;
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
    english: data.get('english'),
    hindi: data.get('hindi'),
    done: false,
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.english} = \${item.hindi}\`;

function summary(items) {
  const known = items.filter((i) => i.done).length;
  return \`\${known} known, \${items.length - known} to learn\`;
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
    english: data.get('english'),
    hindi: data.get('hindi'),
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
});`, test: `return jsx({"do":[["type","[name=\\"english\\"]","water"],["type","[name=\\"hindi\\"]","paani"],["submit","form"],["type","[name=\\"english\\"]","house"],["type","[name=\\"hindi\\"]","ghar"],["submit","form"],["click","#list li:nth-child(1) input"],["x","[see('#list .done span'), see('#summary')]"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"water = paani\\", \\"1 known, 1 to learn\\"]","[\\"house = ghar\\", \\"0 known, 1 to learn\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `words`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `words`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Vocabulary trainer</h2><p id="summary"></p>
<form><input name="english" placeholder="English" aria-label="English" required><input name="hindi" placeholder="Hindi" aria-label="Hindi" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.english} = \${item.hindi}\`;

function summary(items) {
  const known = items.filter((i) => i.done).length;
  return \`\${known} known, \${items.length - known} to learn\`;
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
    english: data.get('english'),
    hindi: data.get('hindi'),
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

const line = (item) => \`\${item.english} = \${item.hindi}\`;

function summary(items) {
  const known = items.filter((i) => i.done).length;
  return \`\${known} known, \${items.length - known} to learn\`;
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
    english: data.get('english'),
    hindi: data.get('hindi'),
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
  localStorage.setItem('words', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('words')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"english\\"]","water"],["type","[name=\\"hindi\\"]","paani"],["submit","form"],["x","JSON.parse(localStorage.getItem('words'))"],["x","(() => { localStorage.setItem('words', JSON.stringify([{ english: 'house', hindi: 'ghar', done: false }, { english: 'water', hindi: 'paani', done: false }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('words')).length"]]},[["[{ english: \\"water\\", hindi: \\"paani\\", done: false }]","[{ done: false, english: \\"water\\", hindi: \\"paani\\" }]"],"[[\\"house = ghar\\", \\"water = paani\\"], \\"0 known, 2 to learn\\"]","1"]);` } },
  ],
};
