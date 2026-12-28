export default {
  id: 'js-pj-ui-1',
  title: { en: 'Interface parts: fields', hi: 'Interface ke hisse: fields' },
  blocks: [
    { en: 'The small parts of which all apps consist. Usable with mouse, finger **and** keyboard. `$` is the short form of `document.querySelector` here.', hi: 'Chhote hisse jinse saare apps bante hain. Mouse, ungli **aur** keyboard se chalne wale. `$` yahan `document.querySelector` ka chhota naam hai.' },
    { h: { en: 'Suggestions while typing', hi: 'Likhte waqt suggestions' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** `find(text)` gives at most 4 cities that begin with the text (any case), nothing for an empty text. With each `input` the hits appear as `li` in `#hits`.', hi: '**Step 1.** `find(text)` text se shuru (koi bhi case) zyada se zyada 4 cities de, khaali text par kuch nahi. Har `input` par hits `#hits` mein `li`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .box { position: relative; max-width: 300px; } #q { box-sizing: border-box; width: 100%; padding: 13px 15px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); } #hits { margin: 6px 0 0; padding: 6px; border-radius: 12px; background: var(--card); list-style: none; } #hits:empty { display: none; } #hits li { padding: 10px 12px; border-radius: 8px; cursor: pointer; } #hits li.on { background: var(--accent); color: var(--on); }
}
</style>
<div class="box"><input id="q" placeholder="City" autocomplete="off"><ul id="hits"></ul><p id="info"></p></div>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const CITIES = [
  'Pune',
  'Patna',
  'Panaji',
  'Porbandar',
  'Puri',
  'Delhi',
  'Surat',
  'Salem',
];
const find = (text) =>
  text
    ? CITIES.filter((c) =>
        c.toLowerCase().startsWith(text.toLowerCase()),
      ).slice(0, 4)
    : [];
let active = -1;
function show() {
  const hits = find($('#q').value);
  active = -1;
  $('#hits').replaceChildren(
    ...hits.map((c) =>
      Object.assign(document.createElement('li'), { textContent: c }),
    ),
  );
}
$('#q').addEventListener('input', show);`, test: `return jsx({"do":[["x","[find('pa'), find(''), find('p').length]"],["input","#q","S"],["see","#hits li"]]},["[[\\"Patna\\", \\"Panaji\\"], [], 4]","[\\"Surat\\", \\"Salem\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `ArrowDown` and `ArrowUp` in the field move the class `on` through the hits (round), `Enter` or a click takes the hit: it stands in the field and in `#info`, the list is empty.', hi: '**Step 2.** Field mein `ArrowDown`/`ArrowUp` class `on` hits mein ghumayein (gol), `Enter` ya click hit le: field aur `#info` mein, list khaali.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .box { position: relative; max-width: 300px; } #q { box-sizing: border-box; width: 100%; padding: 13px 15px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); } #hits { margin: 6px 0 0; padding: 6px; border-radius: 12px; background: var(--card); list-style: none; } #hits:empty { display: none; } #hits li { padding: 10px 12px; border-radius: 8px; cursor: pointer; } #hits li.on { background: var(--accent); color: var(--on); }
}
</style>
<div class="box"><input id="q" placeholder="City" autocomplete="off"><ul id="hits"></ul><p id="info"></p></div>`, starter: `const $ = (selector) => document.querySelector(selector);

const CITIES = [
  'Pune',
  'Patna',
  'Panaji',
  'Porbandar',
  'Puri',
  'Delhi',
  'Surat',
  'Salem',
];
const find = (text) =>
  text
    ? CITIES.filter((c) =>
        c.toLowerCase().startsWith(text.toLowerCase()),
      ).slice(0, 4)
    : [];
let active = -1;
function show() {
  const hits = find($('#q').value);
  active = -1;
  $('#hits').replaceChildren(
    ...hits.map((c) =>
      Object.assign(document.createElement('li'), { textContent: c }),
    ),
  );
}
$('#q').addEventListener('input', show);

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const CITIES = [
  'Pune',
  'Patna',
  'Panaji',
  'Porbandar',
  'Puri',
  'Delhi',
  'Surat',
  'Salem',
];
const find = (text) =>
  text
    ? CITIES.filter((c) =>
        c.toLowerCase().startsWith(text.toLowerCase()),
      ).slice(0, 4)
    : [];
let active = -1;
function show() {
  const hits = find($('#q').value);
  active = -1;
  $('#hits').replaceChildren(
    ...hits.map((c) =>
      Object.assign(document.createElement('li'), { textContent: c }),
    ),
  );
}
$('#q').addEventListener('input', show);

function take(text) {
  $('#q').value = text;
  $('#info').textContent = \`You chose \${text}\`;
  $('#hits').replaceChildren();
}
$('#q').addEventListener('keydown', (event) => {
  const items = [...$('#hits').children];
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (step && items.length) {
    event.preventDefault();
    active =
      active < 0
        ? step > 0
          ? 0
          : items.length - 1
        : (active + step + items.length) % items.length;
    items.forEach((li, i) => li.classList.toggle('on', i === active));
  }
  if (event.key === 'Enter' && items[active])
    take(items[active].textContent);
});
$('#hits').addEventListener('click', (event) => {
  if (event.target.matches('li')) take(event.target.textContent);
});`, test: `return jsx({"do":[["input","#q","p"],["key","#q","ArrowDown"],["key","#q","ArrowDown"],["see","#hits .on"],["key","#q","Enter"],["x","[see('#info'), document.querySelector('#q').value, document.querySelectorAll('#hits li').length]"],["input","#q","s"],["click","#hits li:nth-child(2)"],["see","#info"]]},["\\"Patna\\"","[\\"You chose Patna\\", \\"Patna\\", 0]","\\"You chose Salem\\""]);` } },
    { h: { en: 'Tag field', hi: 'Tag field' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `Enter` or a comma in `#new` adds the text as a tag in front of the field: `<span>text <button>×</button></span>`: trimmed, small letters, no empty and no double ones. The field is empty afterwards. `#info` shows all tags, joined with `, `.', hi: '**Step 1.** `#new` mein `Enter` ya comma text ko field ke aage tag banaye: `<span>text <button>×</button></span>`: trim, chhote letters, khaali aur double nahi. Field khaali. `#info` mein saare tags `, ` se.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tags { display: flex; flex-wrap: wrap; gap: 8px; max-width: 320px; padding: 10px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); } .tags span { display: inline-flex; gap: 6px; align-items: center; padding: 5px 6px 5px 12px; border-radius: 99px; background: var(--accent); color: var(--on); } .tags span button { width: 24px; height: 24px; padding: 0; border: 0; border-radius: 50%; background: #0003; } .tags input { flex: 1; min-width: 90px; border: 0; background: none; outline: 0; }
}
</style>
<div class="tags" id="tags"><input id="new" placeholder="Add a tag"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

let tags = [];
function render() {
  document.querySelectorAll('#tags span').forEach((s) => s.remove());
  for (const tag of tags) {
    const span = document.createElement('span');
    span.append(
      tag,
      Object.assign(document.createElement('button'), { textContent: '×' }),
    );
    $('#new').before(span);
  }
  $('#info').textContent = tags.join(', ');
}
$('#new').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ',') return;
  event.preventDefault();
  const tag = $('#new').value.trim().toLowerCase();
  if (tag && !tags.includes(tag)) tags.push(tag);
  $('#new').value = '';
  render();
});`, test: `return jsx({"do":[["input","#new","Goa"],["key","#new","Enter"],["input","#new"," Beach "],["key","#new",","],["input","#new","goa"],["key","#new","Enter"],["x","[see('#info'), document.querySelectorAll('#tags span').length, document.querySelector('#new').value]"]]},["[\\"goa, beach\\", 2, \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `×` removes its tag; `Backspace` in the empty field removes the last one.', hi: '**Step 2.** `×` apna tag hataye; khaali field mein `Backspace` aakhri.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .tags { display: flex; flex-wrap: wrap; gap: 8px; max-width: 320px; padding: 10px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); } .tags span { display: inline-flex; gap: 6px; align-items: center; padding: 5px 6px 5px 12px; border-radius: 99px; background: var(--accent); color: var(--on); } .tags span button { width: 24px; height: 24px; padding: 0; border: 0; border-radius: 50%; background: #0003; } .tags input { flex: 1; min-width: 90px; border: 0; background: none; outline: 0; }
}
</style>
<div class="tags" id="tags"><input id="new" placeholder="Add a tag"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

let tags = [];
function render() {
  document.querySelectorAll('#tags span').forEach((s) => s.remove());
  for (const tag of tags) {
    const span = document.createElement('span');
    span.append(
      tag,
      Object.assign(document.createElement('button'), { textContent: '×' }),
    );
    $('#new').before(span);
  }
  $('#info').textContent = tags.join(', ');
}
$('#new').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ',') return;
  event.preventDefault();
  const tag = $('#new').value.trim().toLowerCase();
  if (tag && !tags.includes(tag)) tags.push(tag);
  $('#new').value = '';
  render();
});

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

let tags = [];
function render() {
  document.querySelectorAll('#tags span').forEach((s) => s.remove());
  for (const tag of tags) {
    const span = document.createElement('span');
    span.append(
      tag,
      Object.assign(document.createElement('button'), { textContent: '×' }),
    );
    $('#new').before(span);
  }
  $('#info').textContent = tags.join(', ');
}
$('#new').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ',') return;
  event.preventDefault();
  const tag = $('#new').value.trim().toLowerCase();
  if (tag && !tags.includes(tag)) tags.push(tag);
  $('#new').value = '';
  render();
});

$('#tags').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const i = [...document.querySelectorAll('#tags span')].indexOf(
    event.target.parentElement,
  );
  tags = tags.filter((_, k) => k !== i);
  render();
});
$('#new').addEventListener('keydown', (event) => {
  if (event.key !== 'Backspace' || $('#new').value) return;
  tags = tags.slice(0, -1);
  render();
});`, test: 'return jsx({"do":[["input","#new","a"],["key","#new","Enter"],["input","#new","b"],["key","#new","Enter"],["input","#new","c"],["key","#new","Enter"],["click","#tags span:nth-of-type(2) button"],["see","#info"],["key","#new","Backspace"],["see","#info"]]},["\\"a, c\\"","\\"a\\""]);' } },
    { h: { en: 'Code boxes', hi: 'Code ke dabbe' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** After a digit the focus jumps to the next box; other signs are deleted at once. When all four are full, `#info` shows `Code: 4711`, otherwise nothing.', hi: '**Step 1.** Digit ke baad focus agle dabbe par; baaki signs turant delete. Chaaron bhare toh `#info` mein `Code: 4711`, warna kuch nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #code { display: flex; gap: 10px; } #code input { width: 52px; height: 62px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: center; font-size: 28px; font-weight: 700; } #code input:focus { border-color: var(--accent); }
}
</style>
<h3>Enter the code</h3><div id="code"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const boxes = [...document.querySelectorAll('#code input')];
function tell() {
  const code = boxes.map((b) => b.value).join('');
  $('#info').textContent =
    code.length === boxes.length ? \`Code: \${code}\` : '';
}
boxes.forEach((box, i) => {
  box.addEventListener('input', () => {
    box.value = box.value.replace(/\\D/g, '').slice(-1);
    if (box.value) boxes[i + 1]?.focus();
    tell();
  });
});`, test: `return jsx({"do":[["input","#code input:nth-child(1)","4"],["x","[...document.querySelectorAll(\\"#code input\\")].indexOf(document.activeElement)"],["input","#code input:nth-child(2)","x"],["input","#code input:nth-child(2)","7"],["input","#code input:nth-child(3)","1"],["input","#code input:nth-child(4)","1"],["x","[see('#info'), document.querySelector('#code input:nth-child(2)').value]"]]},["1","[\\"Code: 4711\\", \\"7\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `Backspace` in an empty box goes back one box and empties it. Pasting `1234` into any box fills all of them.', hi: '**Step 2.** Khaali dabbe mein `Backspace` ek peeche jaaye aur use khaali kare. Kisi bhi dabbe mein `1234` paste sab bhare.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #code { display: flex; gap: 10px; } #code input { width: 52px; height: 62px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); text-align: center; font-size: 28px; font-weight: 700; } #code input:focus { border-color: var(--accent); }
}
</style>
<h3>Enter the code</h3><div id="code"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"><input maxlength="1" inputmode="numeric"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

const boxes = [...document.querySelectorAll('#code input')];
function tell() {
  const code = boxes.map((b) => b.value).join('');
  $('#info').textContent =
    code.length === boxes.length ? \`Code: \${code}\` : '';
}
boxes.forEach((box, i) => {
  box.addEventListener('input', () => {
    box.value = box.value.replace(/\\D/g, '').slice(-1);
    if (box.value) boxes[i + 1]?.focus();
    tell();
  });
});

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const boxes = [...document.querySelectorAll('#code input')];
function tell() {
  const code = boxes.map((b) => b.value).join('');
  $('#info').textContent =
    code.length === boxes.length ? \`Code: \${code}\` : '';
}
boxes.forEach((box, i) => {
  box.addEventListener('input', () => {
    box.value = box.value.replace(/\\D/g, '').slice(-1);
    if (box.value) boxes[i + 1]?.focus();
    tell();
  });
});

boxes.forEach((box, i) => {
  box.addEventListener('keydown', (event) => {
    if (event.key !== 'Backspace' || box.value || !i) return;
    boxes[i - 1].value = '';
    boxes[i - 1].focus();
    tell();
  });
  box.addEventListener('paste', (event) => {
    event.preventDefault();
    const digits = event.clipboardData.getData('text').replace(/\\D/g, '');
    boxes.forEach((b, k) => {
      b.value = digits[k] ?? '';
    });
    tell();
  });
});`, test: `return jsx({"do":[["x","(() => { const d = new DataTransfer(); d.setData('text', '98 76'); document.querySelector('#code input').dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); return see('#info'); })()"],["x","(() => { document.querySelector('#code input:nth-child(4)').value = ''; return true; })()"],["key","#code input:nth-child(4)","Backspace"],["x","[[...document.querySelectorAll('#code input')].map((b) => b.value || '-').join(''), see('#info')]"]]},["\\"Code: 9876\\"","true","[\\"98--\\", \\"\\"]"]);` } },
    { h: { en: 'Password field', hi: 'Password field' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** `#eye` switches between hidden and visible: `type` of the field, its text (`Show`/`Hide`) and `aria-pressed`.', hi: '**Step 1.** `#eye` chhupa aur dikhta badle: field ka `type`, apna text (`Show`/`Hide`) aur `aria-pressed`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  label { display: grid; gap: 6px; max-width: 300px; font-weight: 600; } .pw { display: flex; border: 2px solid var(--line); border-radius: 12px; background: var(--card); overflow: hidden; } .pw input { flex: 1; min-width: 0; padding: 13px; border: 0; background: none; } #eye { border: 0; background: none; padding: 0 14px; color: var(--accent); font-weight: 700; } #bar { max-width: 300px; height: 8px; margin-top: 10px; border-radius: 8px; background: var(--line); } #bar i { display: block; width: 0; height: 100%; border-radius: 8px; background: var(--accent); transition: width .2s; }
}
</style>
<label>Password<span class="pw"><input id="pw" type="password"><button id="eye" aria-pressed="false">Show</button></span></label><div id="bar"><i></i></div><p id="tip"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

$('#eye').addEventListener('click', () => {
  const show = $('#pw').type === 'password';
  $('#pw').type = show ? 'text' : 'password';
  $('#eye').textContent = show ? 'Hide' : 'Show';
  $('#eye').setAttribute('aria-pressed', String(show));
});`, test: `return jsx({"do":[["click","#eye"],["x","[document.querySelector('#pw').type, see('#eye'), document.querySelector('#eye').getAttribute('aria-pressed')]"],["click","#eye"],["x","[document.querySelector('#pw').type, see('#eye')]"]]},["[\\"text\\", \\"Hide\\", \\"true\\"]","[\\"password\\", \\"Show\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** With each `input`: four rules (at least 8 signs, a big letter, a digit, another sign). `#bar i` is 25 % wide per fulfilled rule, `#tip` names the first missing one: `Use 8 signs`, `Add a big letter`, `Add a digit`, `Add a sign such as !`, otherwise `Strong password`.', hi: '**Step 2.** Har `input` par chaar rules (kam se kam 8 signs, bada letter, digit, koi aur sign). `#bar i` har rule 25 %, `#tip` pehla missing: `Use 8 signs`, `Add a big letter`, `Add a digit`, `Add a sign such as !`, warna `Strong password`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  label { display: grid; gap: 6px; max-width: 300px; font-weight: 600; } .pw { display: flex; border: 2px solid var(--line); border-radius: 12px; background: var(--card); overflow: hidden; } .pw input { flex: 1; min-width: 0; padding: 13px; border: 0; background: none; } #eye { border: 0; background: none; padding: 0 14px; color: var(--accent); font-weight: 700; } #bar { max-width: 300px; height: 8px; margin-top: 10px; border-radius: 8px; background: var(--line); } #bar i { display: block; width: 0; height: 100%; border-radius: 8px; background: var(--accent); transition: width .2s; }
}
</style>
<label>Password<span class="pw"><input id="pw" type="password"><button id="eye" aria-pressed="false">Show</button></span></label><div id="bar"><i></i></div><p id="tip"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

$('#eye').addEventListener('click', () => {
  const show = $('#pw').type === 'password';
  $('#pw').type = show ? 'text' : 'password';
  $('#eye').textContent = show ? 'Hide' : 'Show';
  $('#eye').setAttribute('aria-pressed', String(show));
});

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

$('#eye').addEventListener('click', () => {
  const show = $('#pw').type === 'password';
  $('#pw').type = show ? 'text' : 'password';
  $('#eye').textContent = show ? 'Hide' : 'Show';
  $('#eye').setAttribute('aria-pressed', String(show));
});

const RULES = [
  [/.{8}/, 'Use 8 signs'],
  [/[A-Z]/, 'Add a big letter'],
  [/\\d/, 'Add a digit'],
  [/[^\\w\\s]/, 'Add a sign such as !'],
];
$('#pw').addEventListener('input', () => {
  const missing = RULES.filter(([rule]) => !rule.test($('#pw').value));
  $('#bar i').style.width = \`\${(4 - missing.length) * 25}%\`;
  $('#tip').textContent = missing[0]?.[1] ?? 'Strong password';
});`, test: `return jsx({"do":[["input","#pw","tea"],["x","[see('#tip'), document.querySelector('#bar i').style.width]"],["input","#pw","Teapot12"],["x","[see('#tip'), document.querySelector('#bar i').style.width]"],["input","#pw","Teapot12!"],["x","[see('#tip'), document.querySelector('#bar i').style.width]"]]},["[\\"Use 8 signs\\", \\"0%\\"]","[\\"Add a sign such as !\\", \\"75%\\"]","[\\"Strong password\\", \\"100%\\"]"]);` } },
    { h: { en: 'Calendar for choosing a day', hi: 'Din chunne ka calendar' } },
    { result: 9 },
    { exercise: { task: { en: `**Step 1.** Write \`days(year, month)\` (month 1–12): a list with \`''\` for each empty place before the first day (the week begins on Monday), then 1, 2 … \`render()\` shows it in \`#days\`: \`<span>\` for empty places, \`<button>\` for days; \`#month\` says \`March 2026\`. Start: \`{ year: 2026, month: 3 }\`.`, hi: `**Step 1.** \`days(year, month)\` likho (month 1–12): pehle din se pehle ki khaali jagah \`''\` (hafta Monday se), phir 1, 2 … \`render()\` \`#days\` mein: khaali \`<span>\`, din \`<button>\`; \`#month\` \`March 2026\`. Shuru: \`{ year: 2026, month: 3 }\`.` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .cal { max-width: 310px; padding: 14px; border-radius: 18px; background: var(--card); } .head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; } .head button { width: 40px; height: 40px; border: 0; border-radius: 50%; background: var(--bg); font-size: 20px; } .week, #days { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; } .week i { font-style: normal; font-size: 13px; color: var(--soft); padding: 6px 0; } #days button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 50%; background: none; } #days button:hover { background: var(--bg); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div class="cal"><div class="head"><button id="prev">‹</button><b id="month"></b><button id="next">›</button></div><div class="week"><i>Mo</i><i>Tu</i><i>We</i><i>Th</i><i>Fr</i><i>Sa</i><i>Su</i></div><div id="days"></div></div><p id="info">Choose a day</p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const view = { year: 2026, month: 3 };
let chosen = null;
function days(year, month) {
  const lead = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const n = new Date(year, month, 0).getDate();
  return [
    ...Array(lead).fill(''),
    ...Array.from({ length: n }, (_, i) => i + 1),
  ];
}
function render() {
  const { year, month } = view;
  $('#month').textContent = new Date(year, month - 1, 1).toLocaleDateString(
    'en-GB',
    { month: 'long', year: 'numeric' },
  );
  $('#days').replaceChildren(
    ...days(year, month).map((d) => {
      const e = document.createElement(d ? 'button' : 'span');
      e.textContent = d;
      e.classList.toggle(
        'on',
        Boolean(d) && chosen === \`\${year}-\${month}-\${d}\`,
      );
      return e;
    }),
  );
}
render();`, test: `return jsx({"do":[["x","[days(2026, 3).slice(0, 8), days(2024, 2).length, days(2021, 2).length]"],["x","[see('#month'), document.querySelectorAll('#days span').length, document.querySelectorAll('#days button').length]"]]},["[[\\"\\", \\"\\", \\"\\", \\"\\", \\"\\", \\"\\", 1, 2], 32, 28]","[\\"March 2026\\", 6, 31]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#prev` and `#next` change the month, also over New Year. A click on a day marks it (class `on`) and `#info` shows `2026-03-09` (two digits each).', hi: '**Step 2.** `#prev` aur `#next` mahina badlein, New Year paar bhi. Din par click use mark kare (class `on`), `#info` `2026-03-09` (do digits).' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .cal { max-width: 310px; padding: 14px; border-radius: 18px; background: var(--card); } .head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; } .head button { width: 40px; height: 40px; border: 0; border-radius: 50%; background: var(--bg); font-size: 20px; } .week, #days { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; } .week i { font-style: normal; font-size: 13px; color: var(--soft); padding: 6px 0; } #days button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 50%; background: none; } #days button:hover { background: var(--bg); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div class="cal"><div class="head"><button id="prev">‹</button><b id="month"></b><button id="next">›</button></div><div class="week"><i>Mo</i><i>Tu</i><i>We</i><i>Th</i><i>Fr</i><i>Sa</i><i>Su</i></div><div id="days"></div></div><p id="info">Choose a day</p>`, starter: `const $ = (selector) => document.querySelector(selector);

const view = { year: 2026, month: 3 };
let chosen = null;
function days(year, month) {
  const lead = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const n = new Date(year, month, 0).getDate();
  return [
    ...Array(lead).fill(''),
    ...Array.from({ length: n }, (_, i) => i + 1),
  ];
}
function render() {
  const { year, month } = view;
  $('#month').textContent = new Date(year, month - 1, 1).toLocaleDateString(
    'en-GB',
    { month: 'long', year: 'numeric' },
  );
  $('#days').replaceChildren(
    ...days(year, month).map((d) => {
      const e = document.createElement(d ? 'button' : 'span');
      e.textContent = d;
      e.classList.toggle(
        'on',
        Boolean(d) && chosen === \`\${year}-\${month}-\${d}\`,
      );
      return e;
    }),
  );
}
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const view = { year: 2026, month: 3 };
let chosen = null;
function days(year, month) {
  const lead = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const n = new Date(year, month, 0).getDate();
  return [
    ...Array(lead).fill(''),
    ...Array.from({ length: n }, (_, i) => i + 1),
  ];
}
function render() {
  const { year, month } = view;
  $('#month').textContent = new Date(year, month - 1, 1).toLocaleDateString(
    'en-GB',
    { month: 'long', year: 'numeric' },
  );
  $('#days').replaceChildren(
    ...days(year, month).map((d) => {
      const e = document.createElement(d ? 'button' : 'span');
      e.textContent = d;
      e.classList.toggle(
        'on',
        Boolean(d) && chosen === \`\${year}-\${month}-\${d}\`,
      );
      return e;
    }),
  );
}
render();

function go(by) {
  const d = new Date(view.year, view.month - 1 + by, 1);
  view.year = d.getFullYear();
  view.month = d.getMonth() + 1;
  render();
}
$('#prev').addEventListener('click', () => go(-1));
$('#next').addEventListener('click', () => go(1));
$('#days').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  chosen = \`\${view.year}-\${view.month}-\${event.target.textContent}\`;
  $('#info').textContent = chosen
    .split('-')
    .map((x) => x.padStart(2, '0'))
    .join('-');
  render();
});`, test: `return jsx({"do":[["click","#days button:nth-of-type(9)"],["x","[see('#info'), see('#days .on')]"],["click","#prev"],["click","#prev"],["click","#prev"],["x","[see('#month'), document.querySelectorAll('#days .on').length]"],["click","#next"],["see","#month"]]},["[\\"2026-03-09\\", \\"9\\"]","[\\"December 2025\\", 0]","\\"January 2026\\""]);` } },
    { h: { en: 'Price range', hi: 'Price range' } },
    { result: 10 },
    { exercise: { task: { en: '**Step 1.** Two sliders on one track. The left one never goes over the right one (at least 50 apart; whoever is moved gives way). `#fill` gets `left` and `width` in percent of 1000, `#info` shows `₹200 – ₹700`. At the start and with each `input`.', hi: '**Step 1.** Ek track par do sliders. Baayein kabhi daayein se aage nahi (kam se kam 50 doori; jo hile wahi ruke). `#fill` ko `left` aur `width` 1000 ke percent mein, `#info` `₹200 – ₹700`. Shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .range { position: relative; max-width: 300px; height: 40px; } #track { position: absolute; top: 17px; left: 0; right: 0; height: 6px; border-radius: 6px; background: var(--line); } #fill { position: absolute; height: 100%; background: var(--accent); } .range input { position: absolute; inset: 0; width: 100%; margin: 0; appearance: none; background: none; pointer-events: none; } .range input::-webkit-slider-thumb { appearance: none; width: 26px; height: 26px; border: 4px solid var(--card); border-radius: 50%; background: var(--accent); box-shadow: 0 2px 8px #0005; pointer-events: auto; } .range input::-moz-range-thumb { width: 20px; height: 20px; border: 4px solid var(--card); border-radius: 50%; background: var(--accent); pointer-events: auto; } #info { font-weight: 700; font-size: 20px; }
}
</style>
<div class="range"><div id="track"><i id="fill"></i></div><input id="min" type="range" min="0" max="1000" step="50" value="200"><input id="max" type="range" min="0" max="1000" step="50" value="700"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const [low, high] = [$('#min'), $('#max')];
function update(moved) {
  if (Number(high.value) - Number(low.value) < 50) {
    if (moved === low) low.value = Number(high.value) - 50;
    else high.value = Number(low.value) + 50;
  }
  const [a, b] = [Number(low.value), Number(high.value)];
  $('#fill').style.left = \`\${a / 10}%\`;
  $('#fill').style.width = \`\${(b - a) / 10}%\`;
  $('#info').textContent = \`₹\${a} – ₹\${b}\`;
}
for (const s of [low, high]) s.addEventListener('input', () => update(s));
update();`, test: `return jsx({"do":[["see","#info"],["input","#min","900"],["x","[see('#info'), document.querySelector('#fill').style.left, document.querySelector('#fill').style.width]"],["input","#max","100"],["see","#info"]]},["\\"₹200 – ₹700\\"","[\\"₹650 – ₹700\\", \\"65%\\", \\"5%\\"]","\\"₹650 – ₹700\\""]);` } },
    { h: { en: 'Choice list of your own', hi: 'Apni choice list' } },
    { result: 12 },
    { exercise: { task: { en: '**Step 1.** `#open` opens and closes the list (`hidden`, `aria-expanded`). When it opens, the focus goes to the chosen entry, or to the first. `Escape` closes it and puts the focus back on the button.', hi: '**Step 1.** `#open` list khole aur band kare (`hidden`, `aria-expanded`). Khulne par focus chuni entry par, warna pehli. `Escape` band kare, focus wapas button par.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .select { position: relative; max-width: 260px; } #open { width: 100%; padding: 14px 16px; border: 2px solid var(--line); border-radius: 12px; background: var(--card); text-align: left; } #open::after { content: "▾"; float: right; } #list { margin: 6px 0 0; padding: 6px; border-radius: 12px; background: var(--card); list-style: none; box-shadow: 0 14px 30px #0004; } #list li { padding: 11px 12px; border-radius: 8px; } #list li:focus { outline: 0; background: var(--accent); color: var(--on); } #list li[aria-selected="true"]::after { content: "✓"; float: right; }
}
</style>
<div class="select"><button id="open" aria-haspopup="listbox" aria-expanded="false">Choose a drink</button><ul id="list" role="listbox" hidden><li role="option" tabindex="-1">Tea</li><li role="option" tabindex="-1">Coffee</li><li role="option" tabindex="-1">Lassi</li></ul></div>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const options = [...document.querySelectorAll('#list li')];
function toggle(open) {
  $('#list').hidden = !open;
  $('#open').setAttribute('aria-expanded', String(open));
  if (open)
    (options.find((o) => o.ariaSelected === 'true') ?? options[0]).focus();
  else $('#open').focus();
}
$('#open').addEventListener('click', () => toggle($('#list').hidden));
$('#list').addEventListener('keydown', (event) => {
  if (event.key === 'Escape') toggle(false);
});`, test: `return jsx({"do":[["click","#open"],["x","[document.querySelector('#list').hidden, document.querySelector('#open').getAttribute('aria-expanded'), document.activeElement.textContent]"],["key","#list li:nth-child(1)","Escape"],["x","[document.querySelector('#list').hidden, document.activeElement.id]"]]},["[false, \\"true\\", \\"Tea\\"]","[true, \\"open\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** Arrow keys move the focus (stop at the ends), a letter jumps to the first entry that begins with it. `Enter` or a click chooses: only this entry has `aria-selected="true"`, the button shows its text, the list closes.', hi: '**Step 2.** Arrow keys focus hilayein (kinare par ruke), letter usse shuru pehli entry par. `Enter` ya click chune: sirf is par `aria-selected="true"`, button uska text dikhaye, list band.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .select { position: relative; max-width: 260px; } #open { width: 100%; padding: 14px 16px; border: 2px solid var(--line); border-radius: 12px; background: var(--card); text-align: left; } #open::after { content: "▾"; float: right; } #list { margin: 6px 0 0; padding: 6px; border-radius: 12px; background: var(--card); list-style: none; box-shadow: 0 14px 30px #0004; } #list li { padding: 11px 12px; border-radius: 8px; } #list li:focus { outline: 0; background: var(--accent); color: var(--on); } #list li[aria-selected="true"]::after { content: "✓"; float: right; }
}
</style>
<div class="select"><button id="open" aria-haspopup="listbox" aria-expanded="false">Choose a drink</button><ul id="list" role="listbox" hidden><li role="option" tabindex="-1">Tea</li><li role="option" tabindex="-1">Coffee</li><li role="option" tabindex="-1">Lassi</li></ul></div>`, starter: `const $ = (selector) => document.querySelector(selector);

const options = [...document.querySelectorAll('#list li')];
function toggle(open) {
  $('#list').hidden = !open;
  $('#open').setAttribute('aria-expanded', String(open));
  if (open)
    (options.find((o) => o.ariaSelected === 'true') ?? options[0]).focus();
  else $('#open').focus();
}
$('#open').addEventListener('click', () => toggle($('#list').hidden));
$('#list').addEventListener('keydown', (event) => {
  if (event.key === 'Escape') toggle(false);
});

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const options = [...document.querySelectorAll('#list li')];
function toggle(open) {
  $('#list').hidden = !open;
  $('#open').setAttribute('aria-expanded', String(open));
  if (open)
    (options.find((o) => o.ariaSelected === 'true') ?? options[0]).focus();
  else $('#open').focus();
}
$('#open').addEventListener('click', () => toggle($('#list').hidden));
$('#list').addEventListener('keydown', (event) => {
  if (event.key === 'Escape') toggle(false);
});

function choose(option) {
  for (const o of options)
    o.setAttribute('aria-selected', String(o === option));
  $('#open').textContent = option.textContent;
  toggle(false);
}
$('#list').addEventListener('click', (event) =>
  choose(event.target.closest('li')),
);
$('#list').addEventListener('keydown', (event) => {
  const i = options.indexOf(document.activeElement);
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (step)
    options[Math.min(options.length - 1, Math.max(0, i + step))].focus();
  else if (event.key === 'Enter') choose(options[i]);
  else
    options
      .find((o) =>
        o.textContent.toLowerCase().startsWith(event.key.toLowerCase()),
      )
      ?.focus();
});`, test: `return jsx({"do":[["click","#open"],["key","#list li:nth-child(1)","ArrowDown"],["x","document.activeElement.textContent"],["key","#list li:nth-child(2)","l"],["key","#list li:nth-child(3)","Enter"],["x","[see('#open'), see('[aria-selected=\\"true\\"]'), document.querySelector('#list').hidden]"],["click","#open"],["click","#list li:nth-child(1)"],["see","#open"]]},["\\"Coffee\\"","[\\"Lassi\\", \\"Lassi\\", true]","\\"Tea\\""]);` } },
    { h: { en: 'Menu on right click', hi: 'Right click menu' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** The event `contextmenu` on `#area` shows `#menu` at the pointer (`left`/`top` from `clientX`/`clientY`), but never beyond the right or lower edge of the window. The menu of the browser must not come.', hi: '**Step 1.** `#area` par event `contextmenu` `#menu` pointer par dikhaye (`clientX`/`clientY` se `left`/`top`), par window ke daayein ya neeche kinare se bahar nahi. Browser ka menu na aaye.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #area { display: grid; place-items: center; height: 200px; border: 2px dashed var(--line); border-radius: 16px; color: var(--soft); } #menu { position: fixed; margin: 0; padding: 6px; min-width: 150px; border-radius: 12px; background: var(--card); box-shadow: 0 14px 34px #0005; list-style: none; } #menu li { padding: 10px 12px; border-radius: 8px; cursor: pointer; } #menu li:hover { background: var(--accent); color: var(--on); }
}
</style>
<div id="area">Right click (or hold) here</div><ul id="menu" hidden><li data-do="copy">Copy</li><li data-do="rename">Rename</li><li data-do="delete">Delete</li></ul><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

$('#area').addEventListener('contextmenu', (event) => {
  event.preventDefault();
  const menu = $('#menu');
  menu.hidden = false;
  menu.style.left = \`\${Math.min(event.clientX, innerWidth - menu.offsetWidth)}px\`;
  menu.style.top = \`\${Math.min(event.clientY, innerHeight - menu.offsetHeight)}px\`;
});`, test: `return jsx({"do":[["fire","#area","contextmenu","{\\"clientX\\": 30, \\"clientY\\": 40}"],["x","[document.querySelector('#menu').hidden, document.querySelector('#menu').style.left, document.querySelector('#menu').style.top]"],["fire","#area","contextmenu","{\\"clientX\\": 5000, \\"clientY\\": 20}"],["x","document.querySelector('#menu').getBoundingClientRect().right <= innerWidth"]]},["[false, \\"\\", \\"\\"]","true"]);` } },
    { exercise: { task: { en: '**Step 2.** A click on an entry writes `copy`, `rename` or `delete` into `#info` and closes the menu; a click anywhere else and `Escape` only close it.', hi: '**Step 2.** Entry par click `#info` mein `copy`, `rename` ya `delete` likhe aur menu band; kahin aur click aur `Escape` sirf band karein.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #area { display: grid; place-items: center; height: 200px; border: 2px dashed var(--line); border-radius: 16px; color: var(--soft); } #menu { position: fixed; margin: 0; padding: 6px; min-width: 150px; border-radius: 12px; background: var(--card); box-shadow: 0 14px 34px #0005; list-style: none; } #menu li { padding: 10px 12px; border-radius: 8px; cursor: pointer; } #menu li:hover { background: var(--accent); color: var(--on); }
}
</style>
<div id="area">Right click (or hold) here</div><ul id="menu" hidden><li data-do="copy">Copy</li><li data-do="rename">Rename</li><li data-do="delete">Delete</li></ul><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

$('#area').addEventListener('contextmenu', (event) => {
  event.preventDefault();
  const menu = $('#menu');
  menu.hidden = false;
  menu.style.left = \`\${Math.min(event.clientX, innerWidth - menu.offsetWidth)}px\`;
  menu.style.top = \`\${Math.min(event.clientY, innerHeight - menu.offsetHeight)}px\`;
});

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

$('#area').addEventListener('contextmenu', (event) => {
  event.preventDefault();
  const menu = $('#menu');
  menu.hidden = false;
  menu.style.left = \`\${Math.min(event.clientX, innerWidth - menu.offsetWidth)}px\`;
  menu.style.top = \`\${Math.min(event.clientY, innerHeight - menu.offsetHeight)}px\`;
});

document.addEventListener('click', (event) => {
  const what = event.target.closest('#menu li')?.dataset.do;
  if (what) $('#info').textContent = what;
  $('#menu').hidden = true;
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') $('#menu').hidden = true;
});`, test: `return jsx({"do":[["fire","#area","contextmenu","{\\"clientX\\": 30, \\"clientY\\": 40}"],["click","#menu li:nth-child(2)"],["x","[see('#info'), document.querySelector('#menu').hidden]"],["fire","#area","contextmenu","{\\"clientX\\": 30, \\"clientY\\": 40}"],["key","page","Escape"],["x","document.querySelector('#menu').hidden"]]},["[\\"rename\\", true]","true"]);` } },
  ],
};
