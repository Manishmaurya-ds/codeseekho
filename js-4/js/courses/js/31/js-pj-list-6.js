export default {
  id: 'js-pj-list-6',
  title: { en: 'List apps: more', hi: 'List apps: aur' },
  blocks: [
    { h: { en: 'Exam countdown', hi: 'Exam countdown' } },
    { result: 3 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`SQL first, 5 days\`; none: \`Free time!\`. An item looks like \`{ exam: 'Maths', days: 12 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`SQL first, 5 days\`; nahi: \`Free time!\`. Ek item: \`{ exam: 'Maths', days: 12 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Exam countdown</h2><p id="summary"></p>
<form><input name="exam" placeholder="Exam" aria-label="Exam" required><input name="days" type="number" step="any" placeholder="Days left" aria-label="Days left" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exam} in \${item.days} days\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exam} in \${item.days} days\`;

function summary(items) {
  const n = items.toSorted((a, b) => a.days - b.days)[0];
  return n ? \`\${n.exam} first, \${n.days} days\` : 'Free time!';
}`, test: `return jsx({"do":[["x","summary([{ exam: 'Maths', days: 12 }, { exam: 'SQL', days: 5 }])"],["x","summary([{ exam: 'SQL', days: 5 }])"],["x","summary([])"]]},["\\"SQL first, 5 days\\"","\\"SQL first, 5 days\\"","\\"Free time!\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Exam countdown</h2><p id="summary"></p>
<form><input name="exam" placeholder="Exam" aria-label="Exam" required><input name="days" type="number" step="any" placeholder="Days left" aria-label="Days left" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exam} in \${item.days} days\`;

function summary(items) {
  const n = items.toSorted((a, b) => a.days - b.days)[0];
  return n ? \`\${n.exam} first, \${n.days} days\` : 'Free time!';
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exam} in \${item.days} days\`;

function summary(items) {
  const n = items.toSorted((a, b) => a.days - b.days)[0];
  return n ? \`\${n.exam} first, \${n.days} days\` : 'Free time!';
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
  items.push({ exam: data.get('exam'), days: Number(data.get('days')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"exam\\"]","Maths"],["type","[name=\\"days\\"]","12"],["submit","form"],["type","[name=\\"exam\\"]","SQL"],["type","[name=\\"days\\"]","5"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"Free time!\\"","[[\\"Maths in 12 days\\", \\"SQL in 5 days\\"], \\"SQL first, 5 days\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Exam countdown</h2><p id="summary"></p>
<form><input name="exam" placeholder="Exam" aria-label="Exam" required><input name="days" type="number" step="any" placeholder="Days left" aria-label="Days left" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exam} in \${item.days} days\`;

function summary(items) {
  const n = items.toSorted((a, b) => a.days - b.days)[0];
  return n ? \`\${n.exam} first, \${n.days} days\` : 'Free time!';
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
  items.push({ exam: data.get('exam'), days: Number(data.get('days')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exam} in \${item.days} days\`;

function summary(items) {
  const n = items.toSorted((a, b) => a.days - b.days)[0];
  return n ? \`\${n.exam} first, \${n.days} days\` : 'Free time!';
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
  items.push({ exam: data.get('exam'), days: Number(data.get('days')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"exam\\"]","Maths"],["type","[name=\\"days\\"]","12"],["submit","form"],["type","[name=\\"exam\\"]","SQL"],["type","[name=\\"days\\"]","5"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"SQL in 5 days\\", \\"SQL first, 5 days\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `exams`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `exams`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Exam countdown</h2><p id="summary"></p>
<form><input name="exam" placeholder="Exam" aria-label="Exam" required><input name="days" type="number" step="any" placeholder="Days left" aria-label="Days left" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.exam} in \${item.days} days\`;

function summary(items) {
  const n = items.toSorted((a, b) => a.days - b.days)[0];
  return n ? \`\${n.exam} first, \${n.days} days\` : 'Free time!';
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
  items.push({ exam: data.get('exam'), days: Number(data.get('days')) });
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

const line = (item) => \`\${item.exam} in \${item.days} days\`;

function summary(items) {
  const n = items.toSorted((a, b) => a.days - b.days)[0];
  return n ? \`\${n.exam} first, \${n.days} days\` : 'Free time!';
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
  items.push({ exam: data.get('exam'), days: Number(data.get('days')) });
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
  localStorage.setItem('exams', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('exams')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"exam\\"]","Maths"],["type","[name=\\"days\\"]","12"],["submit","form"],["x","JSON.parse(localStorage.getItem('exams'))"],["x","(() => { localStorage.setItem('exams', JSON.stringify([{ exam: 'SQL', days: 5 }, { exam: 'Maths', days: 12 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('exams')).length"]]},[["[{ exam: \\"Maths\\", days: 12 }]","[{ days: 12, exam: \\"Maths\\" }]"],"[[\\"SQL in 5 days\\", \\"Maths in 12 days\\"], \\"SQL first, 5 days\\"]","1"]);` } },
    { h: { en: 'Repair shop', hi: 'Repair shop' } },
    { result: 7 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`2 waiting, ₹0 earned\`: ticked = finished and paid. An item looks like \`{ device: 'Phone', cost: 800, done: false }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`2 waiting, ₹0 earned\`: tick = poora aur paid. Ek item: \`{ device: 'Phone', cost: 800, done: false }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Repair shop</h2><p id="summary"></p>
<form><input name="device" placeholder="Device" aria-label="Device" required><input name="cost" type="number" step="any" placeholder="Cost" aria-label="Cost" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.device}: ₹\${item.cost}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.device}: ₹\${item.cost}\`;

function summary(items) {
  const w = items.filter((i) => !i.done);
  return \`\${w.length} waiting, ₹\${items.filter((i) => i.done).reduce((s, i) => s + i.cost, 0)} earned\`;
}`, test: `return jsx({"do":[["x","summary([{ device: 'Phone', cost: 800, done: true }, { device: 'Laptop', cost: 2500, done: false }])"],["x","summary([{ device: 'Laptop', cost: 2500, done: false }])"],["x","summary([])"]]},["\\"1 waiting, ₹800 earned\\"","\\"1 waiting, ₹0 earned\\"","\\"0 waiting, ₹0 earned\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with a checkbox (`checked` if done), `<span>line(item)</span>` and `<button>Delete</button>`; finished ones have the class `done`. When the form is sent, add the new item (numbers as numbers, `done: false`), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: checkbox (`checked` agar done), `<span>line(item)</span>` aur `<button>Delete</button>`; done wale par class `done`. Form bhejne par naya item jodo (numbers number mein, `done: false`), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Repair shop</h2><p id="summary"></p>
<form><input name="device" placeholder="Device" aria-label="Device" required><input name="cost" type="number" step="any" placeholder="Cost" aria-label="Cost" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.device}: ₹\${item.cost}\`;

function summary(items) {
  const w = items.filter((i) => !i.done);
  return \`\${w.length} waiting, ₹\${items.filter((i) => i.done).reduce((s, i) => s + i.cost, 0)} earned\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.device}: ₹\${item.cost}\`;

function summary(items) {
  const w = items.filter((i) => !i.done);
  return \`\${w.length} waiting, ₹\${items.filter((i) => i.done).reduce((s, i) => s + i.cost, 0)} earned\`;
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
    device: data.get('device'),
    cost: Number(data.get('cost')),
    done: false,
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"device\\"]","Phone"],["type","[name=\\"cost\\"]","800"],["submit","form"],["type","[name=\\"device\\"]","Laptop"],["type","[name=\\"cost\\"]","2500"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 waiting, ₹0 earned\\"","[[\\"Phone: ₹800\\", \\"Laptop: ₹2500\\"], \\"2 waiting, ₹0 earned\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item, the checkbox changes `done`. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye, checkbox `done` badle. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Repair shop</h2><p id="summary"></p>
<form><input name="device" placeholder="Device" aria-label="Device" required><input name="cost" type="number" step="any" placeholder="Cost" aria-label="Cost" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.device}: ₹\${item.cost}\`;

function summary(items) {
  const w = items.filter((i) => !i.done);
  return \`\${w.length} waiting, ₹\${items.filter((i) => i.done).reduce((s, i) => s + i.cost, 0)} earned\`;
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
    device: data.get('device'),
    cost: Number(data.get('cost')),
    done: false,
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.device}: ₹\${item.cost}\`;

function summary(items) {
  const w = items.filter((i) => !i.done);
  return \`\${w.length} waiting, ₹\${items.filter((i) => i.done).reduce((s, i) => s + i.cost, 0)} earned\`;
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
    device: data.get('device'),
    cost: Number(data.get('cost')),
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
});`, test: `return jsx({"do":[["type","[name=\\"device\\"]","Phone"],["type","[name=\\"cost\\"]","800"],["submit","form"],["type","[name=\\"device\\"]","Laptop"],["type","[name=\\"cost\\"]","2500"],["submit","form"],["click","#list li:nth-child(1) input"],["x","[see('#list .done span'), see('#summary')]"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Phone: ₹800\\", \\"1 waiting, ₹800 earned\\"]","[\\"Laptop: ₹2500\\", \\"1 waiting, ₹0 earned\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `repairs`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `repairs`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Repair shop</h2><p id="summary"></p>
<form><input name="device" placeholder="Device" aria-label="Device" required><input name="cost" type="number" step="any" placeholder="Cost" aria-label="Cost" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.device}: ₹\${item.cost}\`;

function summary(items) {
  const w = items.filter((i) => !i.done);
  return \`\${w.length} waiting, ₹\${items.filter((i) => i.done).reduce((s, i) => s + i.cost, 0)} earned\`;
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
    device: data.get('device'),
    cost: Number(data.get('cost')),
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

const line = (item) => \`\${item.device}: ₹\${item.cost}\`;

function summary(items) {
  const w = items.filter((i) => !i.done);
  return \`\${w.length} waiting, ₹\${items.filter((i) => i.done).reduce((s, i) => s + i.cost, 0)} earned\`;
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
    device: data.get('device'),
    cost: Number(data.get('cost')),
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
  localStorage.setItem('repairs', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('repairs')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"device\\"]","Phone"],["type","[name=\\"cost\\"]","800"],["submit","form"],["x","JSON.parse(localStorage.getItem('repairs'))"],["x","(() => { localStorage.setItem('repairs', JSON.stringify([{ device: 'Laptop', cost: 2500, done: false }, { device: 'Phone', cost: 800, done: false }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('repairs')).length"]]},[["[{ device: \\"Phone\\", cost: 800, done: false }]","[{ cost: 800, device: \\"Phone\\", done: false }]"],"[[\\"Laptop: ₹2500\\", \\"Phone: ₹800\\"], \\"2 waiting, ₹0 earned\\"]","1"]);` } },
    { h: { en: 'Playlist maker', hi: 'Playlist maker' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`2 songs, 7:15\`. An item looks like \`{ song: 'Morning Raga', seconds: 245 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`2 songs, 7:15\`. Ek item: \`{ song: 'Morning Raga', seconds: 245 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Playlist maker</h2><p id="summary"></p>
<form><input name="song" placeholder="Song" aria-label="Song" required><input name="seconds" type="number" step="any" placeholder="Seconds" aria-label="Seconds" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.song} \${Math.floor(item.seconds / 60)}:\${String(item.seconds % 60).padStart(2, '0')}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.song} \${Math.floor(item.seconds / 60)}:\${String(item.seconds % 60).padStart(2, '0')}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.seconds, 0);
  return \`\${items.length} songs, \${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
}`, test: `return jsx({"do":[["x","summary([{ song: 'Morning Raga', seconds: 245 }, { song: 'Rain', seconds: 190 }])"],["x","summary([{ song: 'Rain', seconds: 190 }])"],["x","summary([])"]]},["\\"2 songs, 7:15\\"","\\"1 songs, 3:10\\"","\\"0 songs, 0:00\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Playlist maker</h2><p id="summary"></p>
<form><input name="song" placeholder="Song" aria-label="Song" required><input name="seconds" type="number" step="any" placeholder="Seconds" aria-label="Seconds" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.song} \${Math.floor(item.seconds / 60)}:\${String(item.seconds % 60).padStart(2, '0')}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.seconds, 0);
  return \`\${items.length} songs, \${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.song} \${Math.floor(item.seconds / 60)}:\${String(item.seconds % 60).padStart(2, '0')}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.seconds, 0);
  return \`\${items.length} songs, \${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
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
    song: data.get('song'),
    seconds: Number(data.get('seconds')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"song\\"]","Morning Raga"],["type","[name=\\"seconds\\"]","245"],["submit","form"],["type","[name=\\"song\\"]","Rain"],["type","[name=\\"seconds\\"]","190"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 songs, 0:00\\"","[[\\"Morning Raga 4:05\\", \\"Rain 3:10\\"], \\"2 songs, 7:15\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Playlist maker</h2><p id="summary"></p>
<form><input name="song" placeholder="Song" aria-label="Song" required><input name="seconds" type="number" step="any" placeholder="Seconds" aria-label="Seconds" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.song} \${Math.floor(item.seconds / 60)}:\${String(item.seconds % 60).padStart(2, '0')}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.seconds, 0);
  return \`\${items.length} songs, \${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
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
    song: data.get('song'),
    seconds: Number(data.get('seconds')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.song} \${Math.floor(item.seconds / 60)}:\${String(item.seconds % 60).padStart(2, '0')}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.seconds, 0);
  return \`\${items.length} songs, \${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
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
    song: data.get('song'),
    seconds: Number(data.get('seconds')),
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
});`, test: `return jsx({"do":[["type","[name=\\"song\\"]","Morning Raga"],["type","[name=\\"seconds\\"]","245"],["submit","form"],["type","[name=\\"song\\"]","Rain"],["type","[name=\\"seconds\\"]","190"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Rain 3:10\\", \\"1 songs, 3:10\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `songs`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `songs`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Playlist maker</h2><p id="summary"></p>
<form><input name="song" placeholder="Song" aria-label="Song" required><input name="seconds" type="number" step="any" placeholder="Seconds" aria-label="Seconds" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.song} \${Math.floor(item.seconds / 60)}:\${String(item.seconds % 60).padStart(2, '0')}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.seconds, 0);
  return \`\${items.length} songs, \${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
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
    song: data.get('song'),
    seconds: Number(data.get('seconds')),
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
  \`\${item.song} \${Math.floor(item.seconds / 60)}:\${String(item.seconds % 60).padStart(2, '0')}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.seconds, 0);
  return \`\${items.length} songs, \${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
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
    song: data.get('song'),
    seconds: Number(data.get('seconds')),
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
  localStorage.setItem('songs', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('songs')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"song\\"]","Morning Raga"],["type","[name=\\"seconds\\"]","245"],["submit","form"],["x","JSON.parse(localStorage.getItem('songs'))"],["x","(() => { localStorage.setItem('songs', JSON.stringify([{ song: 'Rain', seconds: 190 }, { song: 'Morning Raga', seconds: 245 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('songs')).length"]]},[["[{ song: \\"Morning Raga\\", seconds: 245 }]","[{ seconds: 245, song: \\"Morning Raga\\" }]"],"[[\\"Rain 3:10\\", \\"Morning Raga 4:05\\"], \\"2 songs, 7:15\\"]","1"]);` } },
    { h: { en: 'Bookmarks', hi: 'Bookmarks' } },
    { result: 15 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: tags with numbers: \`#daily 2\`, alphabetically; none: \`No bookmarks\`. An item looks like \`{ title: 'Weather', tag: 'daily' }\`.`, hi: `**Step 1.** \`summary(items)\` likho: tags aur ginti: \`#daily 2\`, alphabetically; nahi: \`No bookmarks\`. Ek item: \`{ title: 'Weather', tag: 'daily' }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Bookmarks</h2><p id="summary"></p>
<form><input name="title" placeholder="Title" aria-label="Title" required><input name="tag" placeholder="Tag" aria-label="Tag" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} #\${item.tag}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} #\${item.tag}\`;

function summary(items) {
  const t = [...new Set(items.map((i) => i.tag))].sort();
  return (
    t
      .map((x) => \`#\${x} \${items.filter((i) => i.tag === x).length}\`)
      .join(' ') || 'No bookmarks'
  );
}`, test: `return jsx({"do":[["x","summary([{ title: 'Weather', tag: 'daily' }, { title: 'News', tag: 'daily' }])"],["x","summary([{ title: 'News', tag: 'daily' }])"],["x","summary([])"]]},["\\"#daily 2\\"","\\"#daily 1\\"","\\"No bookmarks\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (all texts), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (sab text), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Bookmarks</h2><p id="summary"></p>
<form><input name="title" placeholder="Title" aria-label="Title" required><input name="tag" placeholder="Tag" aria-label="Tag" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} #\${item.tag}\`;

function summary(items) {
  const t = [...new Set(items.map((i) => i.tag))].sort();
  return (
    t
      .map((x) => \`#\${x} \${items.filter((i) => i.tag === x).length}\`)
      .join(' ') || 'No bookmarks'
  );
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} #\${item.tag}\`;

function summary(items) {
  const t = [...new Set(items.map((i) => i.tag))].sort();
  return (
    t
      .map((x) => \`#\${x} \${items.filter((i) => i.tag === x).length}\`)
      .join(' ') || 'No bookmarks'
  );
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
  items.push({ title: data.get('title'), tag: data.get('tag') });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"title\\"]","Weather"],["type","[name=\\"tag\\"]","daily"],["submit","form"],["type","[name=\\"title\\"]","News"],["type","[name=\\"tag\\"]","daily"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"No bookmarks\\"","[[\\"Weather #daily\\", \\"News #daily\\"], \\"#daily 2\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Bookmarks</h2><p id="summary"></p>
<form><input name="title" placeholder="Title" aria-label="Title" required><input name="tag" placeholder="Tag" aria-label="Tag" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} #\${item.tag}\`;

function summary(items) {
  const t = [...new Set(items.map((i) => i.tag))].sort();
  return (
    t
      .map((x) => \`#\${x} \${items.filter((i) => i.tag === x).length}\`)
      .join(' ') || 'No bookmarks'
  );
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
  items.push({ title: data.get('title'), tag: data.get('tag') });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} #\${item.tag}\`;

function summary(items) {
  const t = [...new Set(items.map((i) => i.tag))].sort();
  return (
    t
      .map((x) => \`#\${x} \${items.filter((i) => i.tag === x).length}\`)
      .join(' ') || 'No bookmarks'
  );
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
  items.push({ title: data.get('title'), tag: data.get('tag') });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"title\\"]","Weather"],["type","[name=\\"tag\\"]","daily"],["submit","form"],["type","[name=\\"title\\"]","News"],["type","[name=\\"tag\\"]","daily"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"News #daily\\", \\"#daily 1\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `bookmarks`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `bookmarks`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Bookmarks</h2><p id="summary"></p>
<form><input name="title" placeholder="Title" aria-label="Title" required><input name="tag" placeholder="Tag" aria-label="Tag" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.title} #\${item.tag}\`;

function summary(items) {
  const t = [...new Set(items.map((i) => i.tag))].sort();
  return (
    t
      .map((x) => \`#\${x} \${items.filter((i) => i.tag === x).length}\`)
      .join(' ') || 'No bookmarks'
  );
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
  items.push({ title: data.get('title'), tag: data.get('tag') });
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

const line = (item) => \`\${item.title} #\${item.tag}\`;

function summary(items) {
  const t = [...new Set(items.map((i) => i.tag))].sort();
  return (
    t
      .map((x) => \`#\${x} \${items.filter((i) => i.tag === x).length}\`)
      .join(' ') || 'No bookmarks'
  );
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
  items.push({ title: data.get('title'), tag: data.get('tag') });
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
  localStorage.setItem('bookmarks', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('bookmarks')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"title\\"]","Weather"],["type","[name=\\"tag\\"]","daily"],["submit","form"],["x","JSON.parse(localStorage.getItem('bookmarks'))"],["x","(() => { localStorage.setItem('bookmarks', JSON.stringify([{ title: 'News', tag: 'daily' }, { title: 'Weather', tag: 'daily' }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('bookmarks')).length"]]},[["[{ title: \\"Weather\\", tag: \\"daily\\" }]","[{ tag: \\"daily\\", title: \\"Weather\\" }]"],"[[\\"News #daily\\", \\"Weather #daily\\"], \\"#daily 2\\"]","1"]);` } },
    { h: { en: 'Donation box', hi: 'Daan box' } },
    { result: 19 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`₹601 from 2, average ₹301\` (rounded; 0 without entries). An item looks like \`{ name: 'Asha', amount: 100 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`₹601 from 2, average ₹301\` (rounded; na hon toh 0). Ek item: \`{ name: 'Asha', amount: 100 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Donation box</h2><p id="summary"></p>
<form><input name="name" placeholder="Name" aria-label="Name" required><input name="amount" type="number" step="any" placeholder="Rupees" aria-label="Rupees" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} gave ₹\${item.amount}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} gave ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return \`₹\${s} from \${items.length}, average ₹\${items.length ? Math.round(s / items.length) : 0}\`;
}`, test: `return jsx({"do":[["x","summary([{ name: 'Asha', amount: 100 }, { name: 'Anonymous', amount: 501 }])"],["x","summary([{ name: 'Anonymous', amount: 501 }])"],["x","summary([])"]]},["\\"₹601 from 2, average ₹301\\"","\\"₹501 from 1, average ₹501\\"","\\"₹0 from 0, average ₹0\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Donation box</h2><p id="summary"></p>
<form><input name="name" placeholder="Name" aria-label="Name" required><input name="amount" type="number" step="any" placeholder="Rupees" aria-label="Rupees" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} gave ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return \`₹\${s} from \${items.length}, average ₹\${items.length ? Math.round(s / items.length) : 0}\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} gave ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return \`₹\${s} from \${items.length}, average ₹\${items.length ? Math.round(s / items.length) : 0}\`;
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
    name: data.get('name'),
    amount: Number(data.get('amount')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"name\\"]","Asha"],["type","[name=\\"amount\\"]","100"],["submit","form"],["type","[name=\\"name\\"]","Anonymous"],["type","[name=\\"amount\\"]","501"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"₹0 from 0, average ₹0\\"","[[\\"Asha gave ₹100\\", \\"Anonymous gave ₹501\\"], \\"₹601 from 2, average ₹301\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Donation box</h2><p id="summary"></p>
<form><input name="name" placeholder="Name" aria-label="Name" required><input name="amount" type="number" step="any" placeholder="Rupees" aria-label="Rupees" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} gave ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return \`₹\${s} from \${items.length}, average ₹\${items.length ? Math.round(s / items.length) : 0}\`;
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
    name: data.get('name'),
    amount: Number(data.get('amount')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} gave ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return \`₹\${s} from \${items.length}, average ₹\${items.length ? Math.round(s / items.length) : 0}\`;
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
    name: data.get('name'),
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
});`, test: `return jsx({"do":[["type","[name=\\"name\\"]","Asha"],["type","[name=\\"amount\\"]","100"],["submit","form"],["type","[name=\\"name\\"]","Anonymous"],["type","[name=\\"amount\\"]","501"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Anonymous gave ₹501\\", \\"₹501 from 1, average ₹501\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `donations`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `donations`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Donation box</h2><p id="summary"></p>
<form><input name="name" placeholder="Name" aria-label="Name" required><input name="amount" type="number" step="any" placeholder="Rupees" aria-label="Rupees" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.name} gave ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return \`₹\${s} from \${items.length}, average ₹\${items.length ? Math.round(s / items.length) : 0}\`;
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
    name: data.get('name'),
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

const line = (item) => \`\${item.name} gave ₹\${item.amount}\`;

function summary(items) {
  const s = items.reduce((a, i) => a + i.amount, 0);
  return \`₹\${s} from \${items.length}, average ₹\${items.length ? Math.round(s / items.length) : 0}\`;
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
    name: data.get('name'),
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
  localStorage.setItem('donations', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('donations')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"name\\"]","Asha"],["type","[name=\\"amount\\"]","100"],["submit","form"],["x","JSON.parse(localStorage.getItem('donations'))"],["x","(() => { localStorage.setItem('donations', JSON.stringify([{ name: 'Anonymous', amount: 501 }, { name: 'Asha', amount: 100 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('donations')).length"]]},[["[{ name: \\"Asha\\", amount: 100 }]","[{ amount: 100, name: \\"Asha\\" }]"],"[[\\"Anonymous gave ₹501\\", \\"Asha gave ₹100\\"], \\"₹601 from 2, average ₹301\\"]","1"]);` } },
    { h: { en: 'Auction', hi: 'Auction' } },
    { result: 23 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Mia leads with ₹5500\` (the earlier one of equals); none: \`No bids\`. An item looks like \`{ bidder: 'Dev', bid: 5000 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Mia leads with ₹5500\` (barabar mein pehla); nahi: \`No bids\`. Ek item: \`{ bidder: 'Dev', bid: 5000 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Auction</h2><p id="summary"></p>
<form><input name="bidder" placeholder="Bidder" aria-label="Bidder" required><input name="bid" type="number" step="any" placeholder="Bid" aria-label="Bid" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.bidder}: ₹\${item.bid}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.bidder}: ₹\${item.bid}\`;

function summary(items) {
  const top = items.reduce((a, b) => (a && a.bid >= b.bid ? a : b), null);
  return top ? \`\${top.bidder} leads with ₹\${top.bid}\` : 'No bids';
}`, test: `return jsx({"do":[["x","summary([{ bidder: 'Dev', bid: 5000 }, { bidder: 'Mia', bid: 5500 }])"],["x","summary([{ bidder: 'Mia', bid: 5500 }])"],["x","summary([])"]]},["\\"Mia leads with ₹5500\\"","\\"Mia leads with ₹5500\\"","\\"No bids\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Auction</h2><p id="summary"></p>
<form><input name="bidder" placeholder="Bidder" aria-label="Bidder" required><input name="bid" type="number" step="any" placeholder="Bid" aria-label="Bid" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.bidder}: ₹\${item.bid}\`;

function summary(items) {
  const top = items.reduce((a, b) => (a && a.bid >= b.bid ? a : b), null);
  return top ? \`\${top.bidder} leads with ₹\${top.bid}\` : 'No bids';
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.bidder}: ₹\${item.bid}\`;

function summary(items) {
  const top = items.reduce((a, b) => (a && a.bid >= b.bid ? a : b), null);
  return top ? \`\${top.bidder} leads with ₹\${top.bid}\` : 'No bids';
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
  items.push({ bidder: data.get('bidder'), bid: Number(data.get('bid')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"bidder\\"]","Dev"],["type","[name=\\"bid\\"]","5000"],["submit","form"],["type","[name=\\"bidder\\"]","Mia"],["type","[name=\\"bid\\"]","5500"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"No bids\\"","[[\\"Dev: ₹5000\\", \\"Mia: ₹5500\\"], \\"Mia leads with ₹5500\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Auction</h2><p id="summary"></p>
<form><input name="bidder" placeholder="Bidder" aria-label="Bidder" required><input name="bid" type="number" step="any" placeholder="Bid" aria-label="Bid" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.bidder}: ₹\${item.bid}\`;

function summary(items) {
  const top = items.reduce((a, b) => (a && a.bid >= b.bid ? a : b), null);
  return top ? \`\${top.bidder} leads with ₹\${top.bid}\` : 'No bids';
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
  items.push({ bidder: data.get('bidder'), bid: Number(data.get('bid')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.bidder}: ₹\${item.bid}\`;

function summary(items) {
  const top = items.reduce((a, b) => (a && a.bid >= b.bid ? a : b), null);
  return top ? \`\${top.bidder} leads with ₹\${top.bid}\` : 'No bids';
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
  items.push({ bidder: data.get('bidder'), bid: Number(data.get('bid')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"bidder\\"]","Dev"],["type","[name=\\"bid\\"]","5000"],["submit","form"],["type","[name=\\"bidder\\"]","Mia"],["type","[name=\\"bid\\"]","5500"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Mia: ₹5500\\", \\"Mia leads with ₹5500\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `bids`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `bids`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Auction</h2><p id="summary"></p>
<form><input name="bidder" placeholder="Bidder" aria-label="Bidder" required><input name="bid" type="number" step="any" placeholder="Bid" aria-label="Bid" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.bidder}: ₹\${item.bid}\`;

function summary(items) {
  const top = items.reduce((a, b) => (a && a.bid >= b.bid ? a : b), null);
  return top ? \`\${top.bidder} leads with ₹\${top.bid}\` : 'No bids';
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
  items.push({ bidder: data.get('bidder'), bid: Number(data.get('bid')) });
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

const line = (item) => \`\${item.bidder}: ₹\${item.bid}\`;

function summary(items) {
  const top = items.reduce((a, b) => (a && a.bid >= b.bid ? a : b), null);
  return top ? \`\${top.bidder} leads with ₹\${top.bid}\` : 'No bids';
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
  items.push({ bidder: data.get('bidder'), bid: Number(data.get('bid')) });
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
  localStorage.setItem('bids', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('bids')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"bidder\\"]","Dev"],["type","[name=\\"bid\\"]","5000"],["submit","form"],["x","JSON.parse(localStorage.getItem('bids'))"],["x","(() => { localStorage.setItem('bids', JSON.stringify([{ bidder: 'Mia', bid: 5500 }, { bidder: 'Dev', bid: 5000 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('bids')).length"]]},[["[{ bidder: \\"Dev\\", bid: 5000 }]","[{ bid: 5000, bidder: \\"Dev\\" }]"],"[[\\"Mia: ₹5500\\", \\"Dev: ₹5000\\"], \\"Mia leads with ₹5500\\"]","1"]);` } },
  ],
};
