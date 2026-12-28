export default {
  id: 'js-pj-list-5',
  title: { en: 'List apps: home and hobby', hi: 'List apps: ghar aur hobby' },
  blocks: [
    { h: { en: 'Class fees', hi: 'Class ki fees' } },
    { result: 3 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`₹1500 paid, ₹1500 open\` (ticked = paid). An item looks like \`{ student: 'Asha', fee: 1500, done: false }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`₹1500 paid, ₹1500 open\` (tick = diya). Ek item: \`{ student: 'Asha', fee: 1500, done: false }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Class fees</h2><p id="summary"></p>
<form><input name="student" placeholder="Student" aria-label="Student" required><input name="fee" type="number" step="any" placeholder="Fee" aria-label="Fee" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.student}: ₹\${item.fee}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.student}: ₹\${item.fee}\`;

function summary(items) {
  const sum = (l) => l.reduce((s, i) => s + i.fee, 0);
  return \`₹\${sum(items.filter((i) => i.done))} paid, ₹\${sum(items.filter((i) => !i.done))} open\`;
}`, test: `return jsx({"do":[["x","summary([{ student: 'Asha', fee: 1500, done: true }, { student: 'Dev', fee: 1500, done: false }])"],["x","summary([{ student: 'Dev', fee: 1500, done: false }])"],["x","summary([])"]]},["\\"₹1500 paid, ₹1500 open\\"","\\"₹0 paid, ₹1500 open\\"","\\"₹0 paid, ₹0 open\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with a checkbox (`checked` if done), `<span>line(item)</span>` and `<button>Delete</button>`; finished ones have the class `done`. When the form is sent, add the new item (numbers as numbers, `done: false`), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: checkbox (`checked` agar done), `<span>line(item)</span>` aur `<button>Delete</button>`; done wale par class `done`. Form bhejne par naya item jodo (numbers number mein, `done: false`), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Class fees</h2><p id="summary"></p>
<form><input name="student" placeholder="Student" aria-label="Student" required><input name="fee" type="number" step="any" placeholder="Fee" aria-label="Fee" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.student}: ₹\${item.fee}\`;

function summary(items) {
  const sum = (l) => l.reduce((s, i) => s + i.fee, 0);
  return \`₹\${sum(items.filter((i) => i.done))} paid, ₹\${sum(items.filter((i) => !i.done))} open\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.student}: ₹\${item.fee}\`;

function summary(items) {
  const sum = (l) => l.reduce((s, i) => s + i.fee, 0);
  return \`₹\${sum(items.filter((i) => i.done))} paid, ₹\${sum(items.filter((i) => !i.done))} open\`;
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
    student: data.get('student'),
    fee: Number(data.get('fee')),
    done: false,
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"student\\"]","Asha"],["type","[name=\\"fee\\"]","1500"],["submit","form"],["type","[name=\\"student\\"]","Dev"],["type","[name=\\"fee\\"]","1500"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"₹0 paid, ₹0 open\\"","[[\\"Asha: ₹1500\\", \\"Dev: ₹1500\\"], \\"₹0 paid, ₹3000 open\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item, the checkbox changes `done`. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye, checkbox `done` badle. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Class fees</h2><p id="summary"></p>
<form><input name="student" placeholder="Student" aria-label="Student" required><input name="fee" type="number" step="any" placeholder="Fee" aria-label="Fee" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.student}: ₹\${item.fee}\`;

function summary(items) {
  const sum = (l) => l.reduce((s, i) => s + i.fee, 0);
  return \`₹\${sum(items.filter((i) => i.done))} paid, ₹\${sum(items.filter((i) => !i.done))} open\`;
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
    student: data.get('student'),
    fee: Number(data.get('fee')),
    done: false,
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.student}: ₹\${item.fee}\`;

function summary(items) {
  const sum = (l) => l.reduce((s, i) => s + i.fee, 0);
  return \`₹\${sum(items.filter((i) => i.done))} paid, ₹\${sum(items.filter((i) => !i.done))} open\`;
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
    student: data.get('student'),
    fee: Number(data.get('fee')),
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
});`, test: `return jsx({"do":[["type","[name=\\"student\\"]","Asha"],["type","[name=\\"fee\\"]","1500"],["submit","form"],["type","[name=\\"student\\"]","Dev"],["type","[name=\\"fee\\"]","1500"],["submit","form"],["click","#list li:nth-child(1) input"],["x","[see('#list .done span'), see('#summary')]"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Asha: ₹1500\\", \\"₹1500 paid, ₹1500 open\\"]","[\\"Dev: ₹1500\\", \\"₹0 paid, ₹1500 open\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `fees`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `fees`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Class fees</h2><p id="summary"></p>
<form><input name="student" placeholder="Student" aria-label="Student" required><input name="fee" type="number" step="any" placeholder="Fee" aria-label="Fee" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.student}: ₹\${item.fee}\`;

function summary(items) {
  const sum = (l) => l.reduce((s, i) => s + i.fee, 0);
  return \`₹\${sum(items.filter((i) => i.done))} paid, ₹\${sum(items.filter((i) => !i.done))} open\`;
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
    student: data.get('student'),
    fee: Number(data.get('fee')),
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

const line = (item) => \`\${item.student}: ₹\${item.fee}\`;

function summary(items) {
  const sum = (l) => l.reduce((s, i) => s + i.fee, 0);
  return \`₹\${sum(items.filter((i) => i.done))} paid, ₹\${sum(items.filter((i) => !i.done))} open\`;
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
    student: data.get('student'),
    fee: Number(data.get('fee')),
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
  localStorage.setItem('fees', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('fees')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"student\\"]","Asha"],["type","[name=\\"fee\\"]","1500"],["submit","form"],["x","JSON.parse(localStorage.getItem('fees'))"],["x","(() => { localStorage.setItem('fees', JSON.stringify([{ student: 'Dev', fee: 1500, done: false }, { student: 'Asha', fee: 1500, done: false }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('fees')).length"]]},[["[{ student: \\"Asha\\", fee: 1500, done: false }]","[{ done: false, fee: 1500, student: \\"Asha\\" }]"],"[[\\"Dev: ₹1500\\", \\"Asha: ₹1500\\"], \\"₹0 paid, ₹3000 open\\"]","1"]);` } },
    { h: { en: 'Photo shoot plan', hi: 'Photo shoot plan' } },
    { result: 7 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Ready after 75 min\`: all minutes plus 10 between two shots; none: \`No shots\`. An item looks like \`{ shot: 'Sunrise', minutes: 40 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Ready after 75 min\`: saare minutes plus do shots ke beech 10; nahi: \`No shots\`. Ek item: \`{ shot: 'Sunrise', minutes: 40 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Photo shoot plan</h2><p id="summary"></p>
<form><input name="shot" placeholder="Shot" aria-label="Shot" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.shot} (\${item.minutes} min)\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.shot} (\${item.minutes} min)\`;

function summary(items) {
  let t = 0;
  for (const i of items) t += i.minutes + 10;
  return items.length ? \`Ready after \${t - 10} min\` : 'No shots';
}`, test: `return jsx({"do":[["x","summary([{ shot: 'Sunrise', minutes: 40 }, { shot: 'Portrait', minutes: 25 }])"],["x","summary([{ shot: 'Portrait', minutes: 25 }])"],["x","summary([])"]]},["\\"Ready after 75 min\\"","\\"Ready after 25 min\\"","\\"No shots\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Photo shoot plan</h2><p id="summary"></p>
<form><input name="shot" placeholder="Shot" aria-label="Shot" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.shot} (\${item.minutes} min)\`;

function summary(items) {
  let t = 0;
  for (const i of items) t += i.minutes + 10;
  return items.length ? \`Ready after \${t - 10} min\` : 'No shots';
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.shot} (\${item.minutes} min)\`;

function summary(items) {
  let t = 0;
  for (const i of items) t += i.minutes + 10;
  return items.length ? \`Ready after \${t - 10} min\` : 'No shots';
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
    shot: data.get('shot'),
    minutes: Number(data.get('minutes')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"shot\\"]","Sunrise"],["type","[name=\\"minutes\\"]","40"],["submit","form"],["type","[name=\\"shot\\"]","Portrait"],["type","[name=\\"minutes\\"]","25"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"No shots\\"","[[\\"Sunrise (40 min)\\", \\"Portrait (25 min)\\"], \\"Ready after 75 min\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Photo shoot plan</h2><p id="summary"></p>
<form><input name="shot" placeholder="Shot" aria-label="Shot" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.shot} (\${item.minutes} min)\`;

function summary(items) {
  let t = 0;
  for (const i of items) t += i.minutes + 10;
  return items.length ? \`Ready after \${t - 10} min\` : 'No shots';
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
    shot: data.get('shot'),
    minutes: Number(data.get('minutes')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.shot} (\${item.minutes} min)\`;

function summary(items) {
  let t = 0;
  for (const i of items) t += i.minutes + 10;
  return items.length ? \`Ready after \${t - 10} min\` : 'No shots';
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
    shot: data.get('shot'),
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
});`, test: `return jsx({"do":[["type","[name=\\"shot\\"]","Sunrise"],["type","[name=\\"minutes\\"]","40"],["submit","form"],["type","[name=\\"shot\\"]","Portrait"],["type","[name=\\"minutes\\"]","25"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Portrait (25 min)\\", \\"Ready after 25 min\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `shots`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `shots`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Photo shoot plan</h2><p id="summary"></p>
<form><input name="shot" placeholder="Shot" aria-label="Shot" required><input name="minutes" type="number" step="any" placeholder="Minutes" aria-label="Minutes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.shot} (\${item.minutes} min)\`;

function summary(items) {
  let t = 0;
  for (const i of items) t += i.minutes + 10;
  return items.length ? \`Ready after \${t - 10} min\` : 'No shots';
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
    shot: data.get('shot'),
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

const line = (item) => \`\${item.shot} (\${item.minutes} min)\`;

function summary(items) {
  let t = 0;
  for (const i of items) t += i.minutes + 10;
  return items.length ? \`Ready after \${t - 10} min\` : 'No shots';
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
    shot: data.get('shot'),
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
  localStorage.setItem('shots', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('shots')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"shot\\"]","Sunrise"],["type","[name=\\"minutes\\"]","40"],["submit","form"],["x","JSON.parse(localStorage.getItem('shots'))"],["x","(() => { localStorage.setItem('shots', JSON.stringify([{ shot: 'Portrait', minutes: 25 }, { shot: 'Sunrise', minutes: 40 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('shots')).length"]]},[["[{ shot: \\"Sunrise\\", minutes: 40 }]","[{ minutes: 40, shot: \\"Sunrise\\" }]"],"[[\\"Portrait (25 min)\\", \\"Sunrise (40 min)\\"], \\"Ready after 75 min\\"]","1"]);` } },
    { h: { en: 'Garden harvest', hi: 'Bageeche ki fasal' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: sums per crop: \`Tomato 2.5 kg, Chilli 0.4 kg\`; none: \`Nothing yet\`. An item looks like \`{ crop: 'Tomato', kg: 2.5 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: har fasal ka jod: \`Tomato 2.5 kg, Chilli 0.4 kg\`; nahi: \`Nothing yet\`. Ek item: \`{ crop: 'Tomato', kg: 2.5 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Garden harvest</h2><p id="summary"></p>
<form><input name="crop" placeholder="Crop" aria-label="Crop" required><input name="kg" type="number" step="any" placeholder="Kilograms" aria-label="Kilograms" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.crop}: \${item.kg} kg\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.crop}: \${item.kg} kg\`;

function summary(items) {
  const t = {};
  for (const i of items) t[i.crop] = (t[i.crop] ?? 0) + i.kg;
  return (
    Object.entries(t)
      .map(([c, k]) => \`\${c} \${k} kg\`)
      .join(', ') || 'Nothing yet'
  );
}`, test: `return jsx({"do":[["x","summary([{ crop: 'Tomato', kg: 2.5 }, { crop: 'Chilli', kg: 0.4 }])"],["x","summary([{ crop: 'Chilli', kg: 0.4 }])"],["x","summary([])"]]},["\\"Tomato 2.5 kg, Chilli 0.4 kg\\"","\\"Chilli 0.4 kg\\"","\\"Nothing yet\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Garden harvest</h2><p id="summary"></p>
<form><input name="crop" placeholder="Crop" aria-label="Crop" required><input name="kg" type="number" step="any" placeholder="Kilograms" aria-label="Kilograms" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.crop}: \${item.kg} kg\`;

function summary(items) {
  const t = {};
  for (const i of items) t[i.crop] = (t[i.crop] ?? 0) + i.kg;
  return (
    Object.entries(t)
      .map(([c, k]) => \`\${c} \${k} kg\`)
      .join(', ') || 'Nothing yet'
  );
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.crop}: \${item.kg} kg\`;

function summary(items) {
  const t = {};
  for (const i of items) t[i.crop] = (t[i.crop] ?? 0) + i.kg;
  return (
    Object.entries(t)
      .map(([c, k]) => \`\${c} \${k} kg\`)
      .join(', ') || 'Nothing yet'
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
  items.push({ crop: data.get('crop'), kg: Number(data.get('kg')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"crop\\"]","Tomato"],["type","[name=\\"kg\\"]","2.5"],["submit","form"],["type","[name=\\"crop\\"]","Chilli"],["type","[name=\\"kg\\"]","0.4"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"Nothing yet\\"","[[\\"Tomato: 2.5 kg\\", \\"Chilli: 0.4 kg\\"], \\"Tomato 2.5 kg, Chilli 0.4 kg\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Garden harvest</h2><p id="summary"></p>
<form><input name="crop" placeholder="Crop" aria-label="Crop" required><input name="kg" type="number" step="any" placeholder="Kilograms" aria-label="Kilograms" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.crop}: \${item.kg} kg\`;

function summary(items) {
  const t = {};
  for (const i of items) t[i.crop] = (t[i.crop] ?? 0) + i.kg;
  return (
    Object.entries(t)
      .map(([c, k]) => \`\${c} \${k} kg\`)
      .join(', ') || 'Nothing yet'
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
  items.push({ crop: data.get('crop'), kg: Number(data.get('kg')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.crop}: \${item.kg} kg\`;

function summary(items) {
  const t = {};
  for (const i of items) t[i.crop] = (t[i.crop] ?? 0) + i.kg;
  return (
    Object.entries(t)
      .map(([c, k]) => \`\${c} \${k} kg\`)
      .join(', ') || 'Nothing yet'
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
  items.push({ crop: data.get('crop'), kg: Number(data.get('kg')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"crop\\"]","Tomato"],["type","[name=\\"kg\\"]","2.5"],["submit","form"],["type","[name=\\"crop\\"]","Chilli"],["type","[name=\\"kg\\"]","0.4"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Chilli: 0.4 kg\\", \\"Chilli 0.4 kg\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `harvest`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `harvest`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Garden harvest</h2><p id="summary"></p>
<form><input name="crop" placeholder="Crop" aria-label="Crop" required><input name="kg" type="number" step="any" placeholder="Kilograms" aria-label="Kilograms" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.crop}: \${item.kg} kg\`;

function summary(items) {
  const t = {};
  for (const i of items) t[i.crop] = (t[i.crop] ?? 0) + i.kg;
  return (
    Object.entries(t)
      .map(([c, k]) => \`\${c} \${k} kg\`)
      .join(', ') || 'Nothing yet'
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
  items.push({ crop: data.get('crop'), kg: Number(data.get('kg')) });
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

const line = (item) => \`\${item.crop}: \${item.kg} kg\`;

function summary(items) {
  const t = {};
  for (const i of items) t[i.crop] = (t[i.crop] ?? 0) + i.kg;
  return (
    Object.entries(t)
      .map(([c, k]) => \`\${c} \${k} kg\`)
      .join(', ') || 'Nothing yet'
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
  items.push({ crop: data.get('crop'), kg: Number(data.get('kg')) });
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
  localStorage.setItem('harvest', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('harvest')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"crop\\"]","Tomato"],["type","[name=\\"kg\\"]","2.5"],["submit","form"],["x","JSON.parse(localStorage.getItem('harvest'))"],["x","(() => { localStorage.setItem('harvest', JSON.stringify([{ crop: 'Chilli', kg: 0.4 }, { crop: 'Tomato', kg: 2.5 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('harvest')).length"]]},["[{ crop: \\"Tomato\\", kg: 2.5 }]","[[\\"Chilli: 0.4 kg\\", \\"Tomato: 2.5 kg\\"], \\"Chilli 0.4 kg, Tomato 2.5 kg\\"]","1"]);` } },
    { h: { en: 'Mood diary', hi: 'Mood diary' } },
    { result: 15 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: from the average: 4 and more \`A good time\`, 2.5 and more \`Up and down\`, otherwise \`Take care of yourself\`; none: \`How are you?\`. An item looks like \`{ note: 'Good exam', mood: 5 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: average se: 4+ \`A good time\`, 2.5+ \`Up and down\`, warna \`Take care of yourself\`; nahi: \`How are you?\`. Ek item: \`{ note: 'Good exam', mood: 5 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Mood diary</h2><p id="summary"></p>
<form><input name="note" placeholder="Note" aria-label="Note" required><input name="mood" type="number" step="any" placeholder="Mood (1–5)" aria-label="Mood (1–5)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${'😞🙁😐🙂😄'.match(/./gu)[item.mood - 1]} \${item.note}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${'😞🙁😐🙂😄'.match(/./gu)[item.mood - 1]} \${item.note}\`;

function summary(items) {
  if (!items.length) return 'How are you?';
  const a = items.reduce((s, i) => s + i.mood, 0) / items.length;
  return a >= 4
    ? 'A good time'
    : a >= 2.5
      ? 'Up and down'
      : 'Take care of yourself';
}`, test: `return jsx({"do":[["x","summary([{ note: 'Good exam', mood: 5 }, { note: 'Rainy day', mood: 2 }])"],["x","summary([{ note: 'Rainy day', mood: 2 }])"],["x","summary([])"]]},["\\"Up and down\\"","\\"Take care of yourself\\"","\\"How are you?\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Mood diary</h2><p id="summary"></p>
<form><input name="note" placeholder="Note" aria-label="Note" required><input name="mood" type="number" step="any" placeholder="Mood (1–5)" aria-label="Mood (1–5)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${'😞🙁😐🙂😄'.match(/./gu)[item.mood - 1]} \${item.note}\`;

function summary(items) {
  if (!items.length) return 'How are you?';
  const a = items.reduce((s, i) => s + i.mood, 0) / items.length;
  return a >= 4
    ? 'A good time'
    : a >= 2.5
      ? 'Up and down'
      : 'Take care of yourself';
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${'😞🙁😐🙂😄'.match(/./gu)[item.mood - 1]} \${item.note}\`;

function summary(items) {
  if (!items.length) return 'How are you?';
  const a = items.reduce((s, i) => s + i.mood, 0) / items.length;
  return a >= 4
    ? 'A good time'
    : a >= 2.5
      ? 'Up and down'
      : 'Take care of yourself';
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
  items.push({ note: data.get('note'), mood: Number(data.get('mood')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"note\\"]","Good exam"],["type","[name=\\"mood\\"]","5"],["submit","form"],["type","[name=\\"note\\"]","Rainy day"],["type","[name=\\"mood\\"]","2"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"How are you?\\"","[[\\"😄 Good exam\\", \\"🙁 Rainy day\\"], \\"Up and down\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Mood diary</h2><p id="summary"></p>
<form><input name="note" placeholder="Note" aria-label="Note" required><input name="mood" type="number" step="any" placeholder="Mood (1–5)" aria-label="Mood (1–5)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${'😞🙁😐🙂😄'.match(/./gu)[item.mood - 1]} \${item.note}\`;

function summary(items) {
  if (!items.length) return 'How are you?';
  const a = items.reduce((s, i) => s + i.mood, 0) / items.length;
  return a >= 4
    ? 'A good time'
    : a >= 2.5
      ? 'Up and down'
      : 'Take care of yourself';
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
  items.push({ note: data.get('note'), mood: Number(data.get('mood')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${'😞🙁😐🙂😄'.match(/./gu)[item.mood - 1]} \${item.note}\`;

function summary(items) {
  if (!items.length) return 'How are you?';
  const a = items.reduce((s, i) => s + i.mood, 0) / items.length;
  return a >= 4
    ? 'A good time'
    : a >= 2.5
      ? 'Up and down'
      : 'Take care of yourself';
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
  items.push({ note: data.get('note'), mood: Number(data.get('mood')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"note\\"]","Good exam"],["type","[name=\\"mood\\"]","5"],["submit","form"],["type","[name=\\"note\\"]","Rainy day"],["type","[name=\\"mood\\"]","2"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"🙁 Rainy day\\", \\"Take care of yourself\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `moods`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `moods`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Mood diary</h2><p id="summary"></p>
<form><input name="note" placeholder="Note" aria-label="Note" required><input name="mood" type="number" step="any" placeholder="Mood (1–5)" aria-label="Mood (1–5)" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${'😞🙁😐🙂😄'.match(/./gu)[item.mood - 1]} \${item.note}\`;

function summary(items) {
  if (!items.length) return 'How are you?';
  const a = items.reduce((s, i) => s + i.mood, 0) / items.length;
  return a >= 4
    ? 'A good time'
    : a >= 2.5
      ? 'Up and down'
      : 'Take care of yourself';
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
  items.push({ note: data.get('note'), mood: Number(data.get('mood')) });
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
  \`\${'😞🙁😐🙂😄'.match(/./gu)[item.mood - 1]} \${item.note}\`;

function summary(items) {
  if (!items.length) return 'How are you?';
  const a = items.reduce((s, i) => s + i.mood, 0) / items.length;
  return a >= 4
    ? 'A good time'
    : a >= 2.5
      ? 'Up and down'
      : 'Take care of yourself';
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
  items.push({ note: data.get('note'), mood: Number(data.get('mood')) });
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
  localStorage.setItem('moods', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('moods')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"note\\"]","Good exam"],["type","[name=\\"mood\\"]","5"],["submit","form"],["x","JSON.parse(localStorage.getItem('moods'))"],["x","(() => { localStorage.setItem('moods', JSON.stringify([{ note: 'Rainy day', mood: 2 }, { note: 'Good exam', mood: 5 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('moods')).length"]]},[["[{ note: \\"Good exam\\", mood: 5 }]","[{ mood: 5, note: \\"Good exam\\" }]"],"[[\\"🙁 Rainy day\\", \\"😄 Good exam\\"], \\"Up and down\\"]","1"]);` } },
    { h: { en: 'Delivery round', hi: 'Delivery round' } },
    { result: 19 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`4 parcels at 2 stops left\` (not ticked). An item looks like \`{ street: 'MG Road', parcels: 3, done: false }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`4 parcels at 2 stops left\` (bina tick). Ek item: \`{ street: 'MG Road', parcels: 3, done: false }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Delivery round</h2><p id="summary"></p>
<form><input name="street" placeholder="Street" aria-label="Street" required><input name="parcels" type="number" step="any" placeholder="Parcels" aria-label="Parcels" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.street}: \${item.parcels}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.street}: \${item.parcels}\`;

function summary(items) {
  const left = items.filter((i) => !i.done);
  return \`\${left.reduce((s, i) => s + i.parcels, 0)} parcels at \${left.length} stops left\`;
}`, test: `return jsx({"do":[["x","summary([{ street: 'MG Road', parcels: 3, done: true }, { street: 'Station Road', parcels: 1, done: false }])"],["x","summary([{ street: 'Station Road', parcels: 1, done: false }])"],["x","summary([])"]]},["\\"1 parcels at 1 stops left\\"","\\"1 parcels at 1 stops left\\"","\\"0 parcels at 0 stops left\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with a checkbox (`checked` if done), `<span>line(item)</span>` and `<button>Delete</button>`; finished ones have the class `done`. When the form is sent, add the new item (numbers as numbers, `done: false`), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: checkbox (`checked` agar done), `<span>line(item)</span>` aur `<button>Delete</button>`; done wale par class `done`. Form bhejne par naya item jodo (numbers number mein, `done: false`), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Delivery round</h2><p id="summary"></p>
<form><input name="street" placeholder="Street" aria-label="Street" required><input name="parcels" type="number" step="any" placeholder="Parcels" aria-label="Parcels" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.street}: \${item.parcels}\`;

function summary(items) {
  const left = items.filter((i) => !i.done);
  return \`\${left.reduce((s, i) => s + i.parcels, 0)} parcels at \${left.length} stops left\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.street}: \${item.parcels}\`;

function summary(items) {
  const left = items.filter((i) => !i.done);
  return \`\${left.reduce((s, i) => s + i.parcels, 0)} parcels at \${left.length} stops left\`;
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
    street: data.get('street'),
    parcels: Number(data.get('parcels')),
    done: false,
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"street\\"]","MG Road"],["type","[name=\\"parcels\\"]","3"],["submit","form"],["type","[name=\\"street\\"]","Station Road"],["type","[name=\\"parcels\\"]","1"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"0 parcels at 0 stops left\\"","[[\\"MG Road: 3\\", \\"Station Road: 1\\"], \\"4 parcels at 2 stops left\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item, the checkbox changes `done`. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye, checkbox `done` badle. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Delivery round</h2><p id="summary"></p>
<form><input name="street" placeholder="Street" aria-label="Street" required><input name="parcels" type="number" step="any" placeholder="Parcels" aria-label="Parcels" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.street}: \${item.parcels}\`;

function summary(items) {
  const left = items.filter((i) => !i.done);
  return \`\${left.reduce((s, i) => s + i.parcels, 0)} parcels at \${left.length} stops left\`;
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
    street: data.get('street'),
    parcels: Number(data.get('parcels')),
    done: false,
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.street}: \${item.parcels}\`;

function summary(items) {
  const left = items.filter((i) => !i.done);
  return \`\${left.reduce((s, i) => s + i.parcels, 0)} parcels at \${left.length} stops left\`;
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
    street: data.get('street'),
    parcels: Number(data.get('parcels')),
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
});`, test: `return jsx({"do":[["type","[name=\\"street\\"]","MG Road"],["type","[name=\\"parcels\\"]","3"],["submit","form"],["type","[name=\\"street\\"]","Station Road"],["type","[name=\\"parcels\\"]","1"],["submit","form"],["click","#list li:nth-child(1) input"],["x","[see('#list .done span'), see('#summary')]"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"MG Road: 3\\", \\"1 parcels at 1 stops left\\"]","[\\"Station Road: 1\\", \\"1 parcels at 1 stops left\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `stops`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `stops`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Delivery round</h2><p id="summary"></p>
<form><input name="street" placeholder="Street" aria-label="Street" required><input name="parcels" type="number" step="any" placeholder="Parcels" aria-label="Parcels" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.street}: \${item.parcels}\`;

function summary(items) {
  const left = items.filter((i) => !i.done);
  return \`\${left.reduce((s, i) => s + i.parcels, 0)} parcels at \${left.length} stops left\`;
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
    street: data.get('street'),
    parcels: Number(data.get('parcels')),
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

const line = (item) => \`\${item.street}: \${item.parcels}\`;

function summary(items) {
  const left = items.filter((i) => !i.done);
  return \`\${left.reduce((s, i) => s + i.parcels, 0)} parcels at \${left.length} stops left\`;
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
    street: data.get('street'),
    parcels: Number(data.get('parcels')),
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
  localStorage.setItem('stops', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('stops')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"street\\"]","MG Road"],["type","[name=\\"parcels\\"]","3"],["submit","form"],["x","JSON.parse(localStorage.getItem('stops'))"],["x","(() => { localStorage.setItem('stops', JSON.stringify([{ street: 'Station Road', parcels: 1, done: false }, { street: 'MG Road', parcels: 3, done: false }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('stops')).length"]]},[["[{ street: \\"MG Road\\", parcels: 3, done: false }]","[{ done: false, parcels: 3, street: \\"MG Road\\" }]"],"[[\\"Station Road: 1\\", \\"MG Road: 3\\"], \\"4 parcels at 2 stops left\\"]","1"]);` } },
    { h: { en: 'Savings jars', hi: 'Bachat ke dabbe' } },
    { result: 23 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Closest: Trip, ₹6000 missing\`: the jar with the highest share of its goal; none: \`Make a jar\`. An item looks like \`{ jar: 'Trip', saved: 4000, goal: 10000 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Closest: Trip, ₹6000 missing\`: goal ke sabse paas wala; nahi: \`Make a jar\`. Ek item: \`{ jar: 'Trip', saved: 4000, goal: 10000 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Savings jars</h2><p id="summary"></p>
<form><input name="jar" placeholder="Jar" aria-label="Jar" required><input name="saved" type="number" step="any" placeholder="Saved" aria-label="Saved" required><input name="goal" type="number" step="any" placeholder="Goal" aria-label="Goal" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.jar}: \${Math.round((item.saved / item.goal) * 100)} %\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.jar}: \${Math.round((item.saved / item.goal) * 100)} %\`;

function summary(items) {
  const n = items.toSorted(
    (a, b) => b.saved / b.goal - a.saved / a.goal,
  )[0];
  return n
    ? \`Closest: \${n.jar}, ₹\${n.goal - n.saved} missing\`
    : 'Make a jar';
}`, test: `return jsx({"do":[["x","summary([{ jar: 'Trip', saved: 4000, goal: 10000 }, { jar: 'Laptop', saved: 15000, goal: 50000 }])"],["x","summary([{ jar: 'Laptop', saved: 15000, goal: 50000 }])"],["x","summary([])"]]},["\\"Closest: Trip, ₹6000 missing\\"","\\"Closest: Laptop, ₹35000 missing\\"","\\"Make a jar\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Savings jars</h2><p id="summary"></p>
<form><input name="jar" placeholder="Jar" aria-label="Jar" required><input name="saved" type="number" step="any" placeholder="Saved" aria-label="Saved" required><input name="goal" type="number" step="any" placeholder="Goal" aria-label="Goal" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.jar}: \${Math.round((item.saved / item.goal) * 100)} %\`;

function summary(items) {
  const n = items.toSorted(
    (a, b) => b.saved / b.goal - a.saved / a.goal,
  )[0];
  return n
    ? \`Closest: \${n.jar}, ₹\${n.goal - n.saved} missing\`
    : 'Make a jar';
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.jar}: \${Math.round((item.saved / item.goal) * 100)} %\`;

function summary(items) {
  const n = items.toSorted(
    (a, b) => b.saved / b.goal - a.saved / a.goal,
  )[0];
  return n
    ? \`Closest: \${n.jar}, ₹\${n.goal - n.saved} missing\`
    : 'Make a jar';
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
    jar: data.get('jar'),
    saved: Number(data.get('saved')),
    goal: Number(data.get('goal')),
  });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"jar\\"]","Trip"],["type","[name=\\"saved\\"]","4000"],["type","[name=\\"goal\\"]","10000"],["submit","form"],["type","[name=\\"jar\\"]","Laptop"],["type","[name=\\"saved\\"]","15000"],["type","[name=\\"goal\\"]","50000"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"Make a jar\\"","[[\\"Trip: 40 %\\", \\"Laptop: 30 %\\"], \\"Closest: Trip, ₹6000 missing\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Savings jars</h2><p id="summary"></p>
<form><input name="jar" placeholder="Jar" aria-label="Jar" required><input name="saved" type="number" step="any" placeholder="Saved" aria-label="Saved" required><input name="goal" type="number" step="any" placeholder="Goal" aria-label="Goal" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.jar}: \${Math.round((item.saved / item.goal) * 100)} %\`;

function summary(items) {
  const n = items.toSorted(
    (a, b) => b.saved / b.goal - a.saved / a.goal,
  )[0];
  return n
    ? \`Closest: \${n.jar}, ₹\${n.goal - n.saved} missing\`
    : 'Make a jar';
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
    jar: data.get('jar'),
    saved: Number(data.get('saved')),
    goal: Number(data.get('goal')),
  });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.jar}: \${Math.round((item.saved / item.goal) * 100)} %\`;

function summary(items) {
  const n = items.toSorted(
    (a, b) => b.saved / b.goal - a.saved / a.goal,
  )[0];
  return n
    ? \`Closest: \${n.jar}, ₹\${n.goal - n.saved} missing\`
    : 'Make a jar';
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
    jar: data.get('jar'),
    saved: Number(data.get('saved')),
    goal: Number(data.get('goal')),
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
});`, test: `return jsx({"do":[["type","[name=\\"jar\\"]","Trip"],["type","[name=\\"saved\\"]","4000"],["type","[name=\\"goal\\"]","10000"],["submit","form"],["type","[name=\\"jar\\"]","Laptop"],["type","[name=\\"saved\\"]","15000"],["type","[name=\\"goal\\"]","50000"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Laptop: 30 %\\", \\"Closest: Laptop, ₹35000 missing\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `jars`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `jars`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0 0 10px; font-size: 20px; } #summary { margin: 0 0 14px; padding: 18px; border-radius: 18px; background: var(--accent); color: var(--on); font-size: 20px; font-weight: 700; line-height: 1.25; }
  form { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; } form input { flex: 1 1 120px; min-width: 0; padding: 11px 13px; border: 0; border-radius: 999px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); } form button { flex: 1 1 100%; padding: 11px 18px; border: 0; border-radius: 999px; background: var(--ink); color: var(--bg); }
  #list { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 14px; background: var(--card); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 6px 11px; border: 1px solid var(--line); border-radius: 999px; background: transparent; font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done { opacity: .55; }
}
</style>
<div class="track"><h2>Savings jars</h2><p id="summary"></p>
<form><input name="jar" placeholder="Jar" aria-label="Jar" required><input name="saved" type="number" step="any" placeholder="Saved" aria-label="Saved" required><input name="goal" type="number" step="any" placeholder="Goal" aria-label="Goal" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) =>
  \`\${item.jar}: \${Math.round((item.saved / item.goal) * 100)} %\`;

function summary(items) {
  const n = items.toSorted(
    (a, b) => b.saved / b.goal - a.saved / a.goal,
  )[0];
  return n
    ? \`Closest: \${n.jar}, ₹\${n.goal - n.saved} missing\`
    : 'Make a jar';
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
    jar: data.get('jar'),
    saved: Number(data.get('saved')),
    goal: Number(data.get('goal')),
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
  \`\${item.jar}: \${Math.round((item.saved / item.goal) * 100)} %\`;

function summary(items) {
  const n = items.toSorted(
    (a, b) => b.saved / b.goal - a.saved / a.goal,
  )[0];
  return n
    ? \`Closest: \${n.jar}, ₹\${n.goal - n.saved} missing\`
    : 'Make a jar';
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
    jar: data.get('jar'),
    saved: Number(data.get('saved')),
    goal: Number(data.get('goal')),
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
  localStorage.setItem('jars', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('jars')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"jar\\"]","Trip"],["type","[name=\\"saved\\"]","4000"],["type","[name=\\"goal\\"]","10000"],["submit","form"],["x","JSON.parse(localStorage.getItem('jars'))"],["x","(() => { localStorage.setItem('jars', JSON.stringify([{ jar: 'Laptop', saved: 15000, goal: 50000 }, { jar: 'Trip', saved: 4000, goal: 10000 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('jars')).length"]]},[["[{ jar: \\"Trip\\", saved: 4000, goal: 10000 }]","[{ goal: 10000, jar: \\"Trip\\", saved: 4000 }]"],"[[\\"Laptop: 30 %\\", \\"Trip: 40 %\\"], \\"Closest: Trip, ₹6000 missing\\"]","1"]);` } },
    { h: { en: 'Votes for lunch', hi: 'Lunch ka vote' } },
    { result: 27 },
    { exercise: { task: { en: `**Step 1.** Write \`summary(items)\`: \`Winner: Pizza\`; equal ones with \` and \`; none: \`Winner: nobody\`. An item looks like \`{ dish: 'Biryani', votes: 4 }\`.`, hi: `**Step 1.** \`summary(items)\` likho: \`Winner: Pizza\`; barabar \` and \` ke saath; nahi: \`Winner: nobody\`. Ek item: \`{ dish: 'Biryani', votes: 4 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Votes for lunch</h2><p id="summary"></p>
<form><input name="dish" placeholder="Dish" aria-label="Dish" required><input name="votes" type="number" step="any" placeholder="Votes" aria-label="Votes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.dish} \${'▮'.repeat(item.votes)}\`;

// Step 1: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.dish} \${'▮'.repeat(item.votes)}\`;

function summary(items) {
  const m = Math.max(0, ...items.map((i) => i.votes));
  return \`Winner: \${
    items
      .filter((i) => i.votes === m)
      .map((i) => i.dish)
      .join(' and ') || 'nobody'
  }\`;
}`, test: `return jsx({"do":[["x","summary([{ dish: 'Biryani', votes: 4 }, { dish: 'Pizza', votes: 6 }])"],["x","summary([{ dish: 'Pizza', votes: 6 }])"],["x","summary([])"]]},["\\"Winner: Pizza\\"","\\"Winner: Pizza\\"","\\"Winner: nobody\\""]);` } },
    { exercise: { task: { en: '**Step 2.** Write `render()`: `#summary` shows the summary, `#list` one `<li>` per item with `<span>line(item)</span>` and `<button>Delete</button>`. When the form is sent, add the new item (numbers as numbers), empty the form and render.', hi: '**Step 2.** `render()` likho: `#summary` mein summary, `#list` mein har item ka `<li>`: `<span>line(item)</span>` aur `<button>Delete</button>`. Form bhejne par naya item jodo (numbers number mein), form khaali karo, render karo.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Votes for lunch</h2><p id="summary"></p>
<form><input name="dish" placeholder="Dish" aria-label="Dish" required><input name="votes" type="number" step="any" placeholder="Votes" aria-label="Votes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.dish} \${'▮'.repeat(item.votes)}\`;

function summary(items) {
  const m = Math.max(0, ...items.map((i) => i.votes));
  return \`Winner: \${
    items
      .filter((i) => i.votes === m)
      .map((i) => i.dish)
      .join(' and ') || 'nobody'
  }\`;
}

// Step 2: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.dish} \${'▮'.repeat(item.votes)}\`;

function summary(items) {
  const m = Math.max(0, ...items.map((i) => i.votes));
  return \`Winner: \${
    items
      .filter((i) => i.votes === m)
      .map((i) => i.dish)
      .join(' and ') || 'nobody'
  }\`;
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
  items.push({ dish: data.get('dish'), votes: Number(data.get('votes')) });
  form.reset();
  render();
});
render();`, test: `return jsx({"do":[["see","#summary"],["type","[name=\\"dish\\"]","Biryani"],["type","[name=\\"votes\\"]","4"],["submit","form"],["type","[name=\\"dish\\"]","Pizza"],["type","[name=\\"votes\\"]","6"],["submit","form"],["x","[see('#list span'), see('#summary'), document.querySelector('form input').value]"]]},["\\"Winner: nobody\\"","[[\\"Biryani ▮▮▮▮\\", \\"Pizza ▮▮▮▮▮▮\\"], \\"Winner: Pizza\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `Delete` removes its item. Use **one** listener on `#list` (the index of the `li` is the index of the item).', hi: '**Step 3.** `Delete` apna item hataye. `#list` par **ek** listener (`li` ka index = item ka index).' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Votes for lunch</h2><p id="summary"></p>
<form><input name="dish" placeholder="Dish" aria-label="Dish" required><input name="votes" type="number" step="any" placeholder="Votes" aria-label="Votes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.dish} \${'▮'.repeat(item.votes)}\`;

function summary(items) {
  const m = Math.max(0, ...items.map((i) => i.votes));
  return \`Winner: \${
    items
      .filter((i) => i.votes === m)
      .map((i) => i.dish)
      .join(' and ') || 'nobody'
  }\`;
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
  items.push({ dish: data.get('dish'), votes: Number(data.get('votes')) });
  form.reset();
  render();
});
render();

// Step 3: write here`, solution: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.dish} \${'▮'.repeat(item.votes)}\`;

function summary(items) {
  const m = Math.max(0, ...items.map((i) => i.votes));
  return \`Winner: \${
    items
      .filter((i) => i.votes === m)
      .map((i) => i.dish)
      .join(' and ') || 'nobody'
  }\`;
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
  items.push({ dish: data.get('dish'), votes: Number(data.get('votes')) });
  form.reset();
  render();
});
render();

list.addEventListener('click', (event) => {
  const i = [...list.children].indexOf(event.target.closest('li'));
  if (event.target.matches('button')) items.splice(i, 1);
  else return;
  render();
});`, test: `return jsx({"do":[["type","[name=\\"dish\\"]","Biryani"],["type","[name=\\"votes\\"]","4"],["submit","form"],["type","[name=\\"dish\\"]","Pizza"],["type","[name=\\"votes\\"]","6"],["submit","form"],["click","#list li:nth-child(1) button"],["x","[see('#list span'), see('#summary')]"],["click","#list li span"],["x","document.querySelectorAll('#list li').length"]]},["[\\"Pizza ▮▮▮▮▮▮\\", \\"Winner: Pizza\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 4.** Nothing may get lost: write `save()` (items as JSON under the key `lunch`) and `load()` (reads them, `[]` if nothing is there, and renders). Save after every change of the list, call `load()` once at the end.', hi: '**Step 4.** Kuch na khoye: `save()` likho (items JSON mein, key `lunch`) aur `load()` (padhe, kuch na ho toh `[]`, aur render). List ke har badlaav ke baad save, ant mein ek baar `load()`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .track { max-width: 400px; margin: auto; } .track h2 { margin: 0; font-size: 25px; } #summary { margin: 4px 0 16px; color: var(--accent); font-weight: 700; }
  form { display: grid; gap: 8px; margin-bottom: 16px; padding: 14px; border-radius: 16px; background: var(--card); } form input { min-width: 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 11px; background: var(--bg); } form button { padding: 12px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
  #list { margin: 0; padding: 0; list-style: none; } #list li { display: flex; align-items: center; gap: 12px; padding: 13px 4px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; } #list button { margin-left: auto; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: var(--soft); font-size: 14px; } #list input { width: 20px; height: 20px; accent-color: var(--accent); } #list .done span { text-decoration: line-through; opacity: .5; }
}
</style>
<div class="track"><h2>Votes for lunch</h2><p id="summary"></p>
<form><input name="dish" placeholder="Dish" aria-label="Dish" required><input name="votes" type="number" step="any" placeholder="Votes" aria-label="Votes" required><button>Add</button></form><ul id="list"></ul></div>`, starter: `const form = document.querySelector('form');
const list = document.querySelector('#list');
let items = [];

const line = (item) => \`\${item.dish} \${'▮'.repeat(item.votes)}\`;

function summary(items) {
  const m = Math.max(0, ...items.map((i) => i.votes));
  return \`Winner: \${
    items
      .filter((i) => i.votes === m)
      .map((i) => i.dish)
      .join(' and ') || 'nobody'
  }\`;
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
  items.push({ dish: data.get('dish'), votes: Number(data.get('votes')) });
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

const line = (item) => \`\${item.dish} \${'▮'.repeat(item.votes)}\`;

function summary(items) {
  const m = Math.max(0, ...items.map((i) => i.votes));
  return \`Winner: \${
    items
      .filter((i) => i.votes === m)
      .map((i) => i.dish)
      .join(' and ') || 'nobody'
  }\`;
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
  items.push({ dish: data.get('dish'), votes: Number(data.get('votes')) });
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
  localStorage.setItem('lunch', JSON.stringify(items));
}
function load() {
  items = JSON.parse(localStorage.getItem('lunch')) ?? [];
  render();
}
form.addEventListener('submit', save);
list.addEventListener('click', save);
load();`, test: `return jsx({"do":[["type","[name=\\"dish\\"]","Biryani"],["type","[name=\\"votes\\"]","4"],["submit","form"],["x","JSON.parse(localStorage.getItem('lunch'))"],["x","(() => { localStorage.setItem('lunch', JSON.stringify([{ dish: 'Pizza', votes: 6 }, { dish: 'Biryani', votes: 4 }])); load(); return [see('#list span'), see('#summary')]; })()"],["click","#list li:nth-child(2) button"],["x","JSON.parse(localStorage.getItem('lunch')).length"]]},["[{ dish: \\"Biryani\\", votes: 4 }]","[[\\"Pizza ▮▮▮▮▮▮\\", \\"Biryani ▮▮▮▮\\"], \\"Winner: Pizza\\"]","1"]);` } },
  ],
};
