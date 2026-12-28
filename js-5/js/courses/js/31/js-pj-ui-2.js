export default {
  id: 'js-pj-ui-2',
  title: { en: 'Interface parts: menus and lists', hi: 'Interface ke hisse: menus aur lists' },
  blocks: [
    { h: { en: 'Command window', hi: 'Command window' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** `match(text)`: commands whose letters contain the letters of the text **in this order** (`nf` fits `New file`), any case. `render()` shows them as `li`.', hi: '**Step 1.** `match(text)`: commands jinme text ke letters **isi order** mein (`nf` `New file` mein fit), koi bhi case. `render()` `li` mein dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  kbd { padding: 2px 7px; border: 1px solid var(--line); border-radius: 6px; background: var(--card); } #btn { border: 0; background: none; color: var(--accent); font-weight: 700; padding: 0; } dialog { width: 280px; padding: 10px; border: 0; border-radius: 16px; background: var(--card); color: var(--ink); } dialog::backdrop { background: #000a; } #cmd { box-sizing: border-box; width: 100%; padding: 13px; border: 0; border-bottom: 1px solid var(--line); background: none; outline: 0; } #res { margin: 6px 0 0; padding: 0; list-style: none; } #res li { padding: 10px 12px; border-radius: 8px; } #res li:first-child { background: var(--accent); color: var(--on); }
}
</style>
<p>Press <kbd>Ctrl</kbd> + <kbd>K</kbd> or <button id="btn">open it</button></p><dialog id="pal"><input id="cmd" placeholder="What do you want to do?"><ul id="res"></ul></dialog><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const COMMANDS = {
  'New file': () => 'file made',
  'Dark mode': () => 'it is dark',
  'New folder': () => 'folder made',
  'Log out': () => 'bye',
};
function match(text) {
  return Object.keys(COMMANDS).filter((name) => {
    let i = 0;
    for (const c of name.toLowerCase())
      if (c === text.toLowerCase()[i]) i++;
    return i === text.length;
  });
}
function render() {
  $('#res').replaceChildren(
    ...match($('#cmd').value).map((n) =>
      Object.assign(document.createElement('li'), { textContent: n }),
    ),
  );
}
$('#cmd').addEventListener('input', render);
render();`, test: `return jsx({"do":[["x","[match('nf'), match('dm'), match('zz').length, match('').length]"],["input","#cmd","lo"],["see","#res li"]]},["[[\\"New file\\", \\"New folder\\"], [\\"Dark mode\\"], 0, 4]","\\"Log out\\""]);` } },
    { exercise: { task: { en: '**Step 2.** `Ctrl + K` and the button open the window with an empty field. `Enter` runs the first hit: its answer stands in `#info`, the window closes.', hi: '**Step 2.** `Ctrl + K` aur button window khaali field ke saath khole. `Enter` pehla hit chalaye: jawab `#info` mein, window band.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  kbd { padding: 2px 7px; border: 1px solid var(--line); border-radius: 6px; background: var(--card); } #btn { border: 0; background: none; color: var(--accent); font-weight: 700; padding: 0; } dialog { width: 280px; padding: 10px; border: 0; border-radius: 16px; background: var(--card); color: var(--ink); } dialog::backdrop { background: #000a; } #cmd { box-sizing: border-box; width: 100%; padding: 13px; border: 0; border-bottom: 1px solid var(--line); background: none; outline: 0; } #res { margin: 6px 0 0; padding: 0; list-style: none; } #res li { padding: 10px 12px; border-radius: 8px; } #res li:first-child { background: var(--accent); color: var(--on); }
}
</style>
<p>Press <kbd>Ctrl</kbd> + <kbd>K</kbd> or <button id="btn">open it</button></p><dialog id="pal"><input id="cmd" placeholder="What do you want to do?"><ul id="res"></ul></dialog><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

const COMMANDS = {
  'New file': () => 'file made',
  'Dark mode': () => 'it is dark',
  'New folder': () => 'folder made',
  'Log out': () => 'bye',
};
function match(text) {
  return Object.keys(COMMANDS).filter((name) => {
    let i = 0;
    for (const c of name.toLowerCase())
      if (c === text.toLowerCase()[i]) i++;
    return i === text.length;
  });
}
function render() {
  $('#res').replaceChildren(
    ...match($('#cmd').value).map((n) =>
      Object.assign(document.createElement('li'), { textContent: n }),
    ),
  );
}
$('#cmd').addEventListener('input', render);
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const COMMANDS = {
  'New file': () => 'file made',
  'Dark mode': () => 'it is dark',
  'New folder': () => 'folder made',
  'Log out': () => 'bye',
};
function match(text) {
  return Object.keys(COMMANDS).filter((name) => {
    let i = 0;
    for (const c of name.toLowerCase())
      if (c === text.toLowerCase()[i]) i++;
    return i === text.length;
  });
}
function render() {
  $('#res').replaceChildren(
    ...match($('#cmd').value).map((n) =>
      Object.assign(document.createElement('li'), { textContent: n }),
    ),
  );
}
$('#cmd').addEventListener('input', render);
render();

function open() {
  $('#cmd').value = '';
  render();
  if (!$('#pal').open) $('#pal').showModal();
}
$('#btn').addEventListener('click', open);
document.addEventListener('keydown', (event) => {
  if (event.ctrlKey && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    open();
  }
});
$('#cmd').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  const [first] = match($('#cmd').value);
  if (first) $('#info').textContent = COMMANDS[first]();
  $('#pal').close();
});`, test: `return jsx({"do":[["key","page","Ctrl+k"],["x","document.querySelector('#pal').open"],["input","#cmd","dark"],["key","#cmd","Enter"],["x","[see('#info'), document.querySelector('#pal').open]"],["click","#btn"],["x","[document.querySelector('#pal').open, document.querySelector('#cmd').value]"]]},["true","[\\"it is dark\\", false]","[true, \\"\\"]"]);` } },
    { h: { en: 'Page numbers', hi: 'Page numbers' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `pages(now, last)`: page 1, the last one, and the current one with its neighbours; `…` where something is left out: `pages(5, 9)` → `[1, "…", 4, 5, 6, "…", 9]`.', hi: '**Step 1.** `pages(now, last)` likho: page 1, aakhri, aur current apne padosiyon ke saath; chhoota ho wahan `…`: `pages(5, 9)` → `[1, "…", 4, 5, 6, "…", 9]`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #pages { display: flex; flex-wrap: wrap; gap: 6px; } #pages button, #pages span { min-width: 42px; height: 42px; display: grid; place-items: center; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #pages span { border: 0; background: none; } #pages [aria-current] { background: var(--accent); color: var(--on); border-color: transparent; font-weight: 700; }
}
</style>
<nav id="pages"></nav><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function pages(now, last) {
  const out = [];
  for (let p = 1; p <= last; p++) {
    if (p === 1 || p === last || Math.abs(p - now) <= 1) out.push(p);
    else if (out.at(-1) !== '…') out.push('…');
  }
  return out;
}`, test: 'return jsx({"do":[["x","[pages(5, 9), pages(1, 3), pages(2, 8), pages(9, 9)]"]]},["[[1, \\"…\\", 4, 5, 6, \\"…\\", 9], [1, 2, 3], [1, 2, 3, \\"…\\", 8], [1, \\"…\\", 8, 9]]"]);' } },
    { exercise: { task: { en: '**Step 2.** `render(now)` for 9 pages: `‹`, the numbers as `<button>`, `…` as `<span>`, `›`. The current one has `aria-current="page"`; at the ends the arrow is `disabled`. A click goes there; `#info` says `Page 5 of 9`. Start on page 1.', hi: '**Step 2.** 9 pages ke liye `render(now)`: `‹`, numbers `<button>`, `…` `<span>`, `›`. Current par `aria-current="page"`; kinare par arrow `disabled`. Click wahan jaaye; `#info` `Page 5 of 9`. Page 1 se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #pages { display: flex; flex-wrap: wrap; gap: 6px; } #pages button, #pages span { min-width: 42px; height: 42px; display: grid; place-items: center; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #pages span { border: 0; background: none; } #pages [aria-current] { background: var(--accent); color: var(--on); border-color: transparent; font-weight: 700; }
}
</style>
<nav id="pages"></nav><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

function pages(now, last) {
  const out = [];
  for (let p = 1; p <= last; p++) {
    if (p === 1 || p === last || Math.abs(p - now) <= 1) out.push(p);
    else if (out.at(-1) !== '…') out.push('…');
  }
  return out;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function pages(now, last) {
  const out = [];
  for (let p = 1; p <= last; p++) {
    if (p === 1 || p === last || Math.abs(p - now) <= 1) out.push(p);
    else if (out.at(-1) !== '…') out.push('…');
  }
  return out;
}

function render(now) {
  const button = (text, to, off = false) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      disabled: off,
    });
    b.addEventListener('click', () => render(to));
    return b;
  };
  const items = pages(now, 9).map((p) => {
    if (p === '…')
      return Object.assign(document.createElement('span'), {
        textContent: p,
      });
    const b = button(p, p);
    if (p === now) b.setAttribute('aria-current', 'page');
    return b;
  });
  $('#pages').replaceChildren(
    button('‹', now - 1, now === 1),
    ...items,
    button('›', now + 1, now === 9),
  );
  $('#info').textContent = \`Page \${now} of 9\`;
}
render(1);`, test: `return jsx({"do":[["x","[see('#pages > *'), document.querySelector('#pages button').disabled]"],["click","#pages button:last-child"],["click","#pages button:last-child"],["x","[see('#pages > *'), see('[aria-current]'), see('#info')]"]]},["[[\\"‹\\", \\"1\\", \\"2\\", \\"…\\", \\"9\\", \\"›\\"], true]","[[\\"‹\\", \\"1\\", \\"2\\", \\"3\\", \\"4\\", \\"…\\", \\"9\\", \\"›\\"], \\"3\\", \\"Page 3 of 9\\"]"]);` } },
    { h: { en: 'Folder tree', hi: 'Folder tree' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `node(item)` builds a `<li>`: a file is a text (`<span>`), a folder is `{ name, items }`: a `<button aria-expanded="false">` and a hidden `<ul>` with its entries (recursion!). Put all of `FILES` into a `<ul>` in `#tree`.', hi: '**Step 1.** `node(item)` `<li>` banaye: file text hai (`<span>`), folder `{ name, items }`: `<button aria-expanded="false">` aur chhupi `<ul>` entries ke saath (recursion!). Saari `FILES` `#tree` ki `<ul>` mein.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #tree { max-width: 300px; padding: 14px; border-radius: 14px; background: var(--card); font-family: ui-monospace, Menlo, monospace; font-size: 15px; } #tree ul { margin: 0; padding-left: 20px; list-style: none; } #tree > ul { padding-left: 0; } #tree button { width: 100%; padding: 6px; border: 0; border-radius: 6px; background: none; text-align: left; font-weight: 700; } #tree button::before { content: "▸ "; color: var(--accent); } #tree button[aria-expanded="true"]::before { content: "▾ "; } #tree li > span { display: block; padding: 6px 6px 6px 24px; }
}
</style>
<div id="tree"></div>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const FILES = [
  { name: 'src', items: ['app.js', { name: 'ui', items: ['menu.js'] }] },
  'README.md',
];
function node(item) {
  const li = document.createElement('li');
  if (typeof item === 'string') {
    li.append(
      Object.assign(document.createElement('span'), { textContent: item }),
    );
    return li;
  }
  const button = Object.assign(document.createElement('button'), {
    textContent: item.name,
  });
  button.setAttribute('aria-expanded', 'false');
  const ul = document.createElement('ul');
  ul.hidden = true;
  ul.append(...item.items.map(node));
  li.append(button, ul);
  return li;
}
const root = document.createElement('ul');
root.append(...FILES.map(node));
$('#tree').append(root);`, test: `return jsx({"do":[["x","[see('#tree button'), see('#tree span'), document.querySelectorAll('#tree ul[hidden]').length]"]]},["[[\\"src\\", \\"ui\\"], [\\"app.js\\", \\"menu.js\\", \\"README.md\\"], 2]"]);` } },
    { exercise: { task: { en: '**Step 2.** A click on a folder opens and closes it (one listener on `#tree`); `aria-expanded` follows.', hi: '**Step 2.** Folder par click khole-band kare (`#tree` par ek listener); `aria-expanded` saath badle.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #tree { max-width: 300px; padding: 14px; border-radius: 14px; background: var(--card); font-family: ui-monospace, Menlo, monospace; font-size: 15px; } #tree ul { margin: 0; padding-left: 20px; list-style: none; } #tree > ul { padding-left: 0; } #tree button { width: 100%; padding: 6px; border: 0; border-radius: 6px; background: none; text-align: left; font-weight: 700; } #tree button::before { content: "▸ "; color: var(--accent); } #tree button[aria-expanded="true"]::before { content: "▾ "; } #tree li > span { display: block; padding: 6px 6px 6px 24px; }
}
</style>
<div id="tree"></div>`, starter: `const $ = (selector) => document.querySelector(selector);

const FILES = [
  { name: 'src', items: ['app.js', { name: 'ui', items: ['menu.js'] }] },
  'README.md',
];
function node(item) {
  const li = document.createElement('li');
  if (typeof item === 'string') {
    li.append(
      Object.assign(document.createElement('span'), { textContent: item }),
    );
    return li;
  }
  const button = Object.assign(document.createElement('button'), {
    textContent: item.name,
  });
  button.setAttribute('aria-expanded', 'false');
  const ul = document.createElement('ul');
  ul.hidden = true;
  ul.append(...item.items.map(node));
  li.append(button, ul);
  return li;
}
const root = document.createElement('ul');
root.append(...FILES.map(node));
$('#tree').append(root);

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const FILES = [
  { name: 'src', items: ['app.js', { name: 'ui', items: ['menu.js'] }] },
  'README.md',
];
function node(item) {
  const li = document.createElement('li');
  if (typeof item === 'string') {
    li.append(
      Object.assign(document.createElement('span'), { textContent: item }),
    );
    return li;
  }
  const button = Object.assign(document.createElement('button'), {
    textContent: item.name,
  });
  button.setAttribute('aria-expanded', 'false');
  const ul = document.createElement('ul');
  ul.hidden = true;
  ul.append(...item.items.map(node));
  li.append(button, ul);
  return li;
}
const root = document.createElement('ul');
root.append(...FILES.map(node));
$('#tree').append(root);

$('#tree').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const ul = button.nextElementSibling;
  ul.hidden = !ul.hidden;
  button.setAttribute('aria-expanded', String(!ul.hidden));
});`, test: `return jsx({"do":[["click","#tree button"],["x","[document.querySelector('#tree button').getAttribute('aria-expanded'), document.querySelectorAll('#tree ul[hidden]').length]"],["click","#tree ul ul button"],["x","document.querySelectorAll('#tree ul[hidden]').length"],["click","#tree button"],["x","document.querySelector('#tree ul ul').hidden"]]},["[\\"true\\", 1]","0","true"]);` } },
    { h: { en: 'Before and after', hi: 'Pehle aur baad' } },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** The slider sets the CSS variable `--cut` of `#pic` (`30%`). The CSS does the rest: it cuts the upper picture with `clip-path`.', hi: '**Step 1.** Slider `#pic` ka CSS variable `--cut` (`30%`) set kare. Baaki CSS karta hai: `clip-path` se upar wali tasveer kaat-ta hai.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #pic { position: relative; max-width: 320px; height: 200px; border-radius: 18px; overflow: hidden; } #pic div { position: absolute; inset: 0; display: flex; align-items: end; padding: 14px; box-sizing: border-box; font-weight: 700; color: white; } .old { background: linear-gradient(160deg, #6b7280, #374151); } .new { justify-content: end; background: linear-gradient(160deg, #f97316, #db2777 60%, #7c3aed); clip-path: inset(0 0 0 var(--cut, 50%)); } #cut { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; } #pic::after { content: ""; position: absolute; top: 0; bottom: 0; left: var(--cut, 50%); width: 4px; margin-left: -2px; background: white; }
}
</style>
<div id="pic"><div class="old">Before</div><div class="new">After</div><input id="cut" type="range" min="0" max="100" value="50" aria-label="Compare"></div>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

$('#cut').addEventListener('input', (event) => {
  $('#pic').style.setProperty('--cut', \`\${event.target.value}%\`);
});`, test: `return jsx({"do":[["input","#cut","30"],["x","[document.querySelector('#pic').style.getPropertyValue('--cut'), getComputedStyle(document.querySelector('.new')).clipPath.includes('30%')]"]]},["[\\"30%\\", true]"]);` } },
    { h: { en: 'Bell with news', hi: 'News wali bell' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** `render()` shows `news` (`{ text, read }`) as `li`, unread ones with the class `new`; `#badge` shows their number, over 9 as `9+`, and is hidden for 0. `push(text)` puts an unread one at the top.', hi: '**Step 1.** `render()` `news` (`{ text, read }`) `li` mein, unread par class `new`; `#badge` unki ginti, 9 se zyada `9+`, 0 par hidden. `push(text)` unread sabse upar daale.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #bell { position: relative; width: 52px; height: 52px; border: 0; border-radius: 50%; background: var(--card); font-size: 22px; } #badge { position: absolute; top: -2px; right: -4px; min-width: 22px; padding: 2px 5px; box-sizing: border-box; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 13px; } #badge[hidden] { display: none; } #panel { max-width: 300px; margin-top: 10px; padding: 14px; border-radius: 16px; background: var(--card); } #panel p { display: flex; justify-content: space-between; margin: 0 0 8px; font-weight: 700; } #all { border: 0; background: none; color: var(--accent); font-size: 14px; } #news { margin: 0; padding: 0; list-style: none; } #news li { padding: 10px 0 10px 14px; border-top: 1px solid var(--line); color: var(--soft); } #news .new { color: var(--ink); font-weight: 600; border-left: 4px solid var(--accent); }
}
</style>
<button id="bell">🔔<b id="badge" hidden></b></button><div id="panel" hidden><p>News <button id="all">Mark all as read</button></p><ul id="news"></ul></div>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

let news = [
  { text: 'Dev likes your post', read: false },
  { text: 'Welcome!', read: true },
];
function render() {
  const n = news.filter((x) => !x.read).length;
  $('#badge').hidden = n === 0;
  $('#badge').textContent = n > 9 ? '9+' : n;
  $('#news').replaceChildren(
    ...news.map((x) =>
      Object.assign(document.createElement('li'), {
        textContent: x.text,
        className: x.read ? '' : 'new',
      }),
    ),
  );
}
function push(text) {
  news.unshift({ text, read: false });
  render();
}
render();`, test: `return jsx({"do":[["x","[see('#badge'), see('#news li'), see('#news .new')]"],["x","(() => { push('Mia wrote to you'); const a = see('#badge'); for (let i = 0; i < 9; i++) push(\`x\${i}\`); return [a, see('#badge'), document.querySelector('#news li').textContent]; })()"]]},["[\\"1\\", [\\"Dev likes your post\\", \\"Welcome!\\"], \\"Dev likes your post\\"]","[\\"2\\", \\"9+\\", \\"x8\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** The bell opens and closes `#panel`; a click on an entry marks it as read, `#all` marks all.', hi: '**Step 2.** Bell `#panel` khole-band kare; entry par click use read kare, `#all` sab ko.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #bell { position: relative; width: 52px; height: 52px; border: 0; border-radius: 50%; background: var(--card); font-size: 22px; } #badge { position: absolute; top: -2px; right: -4px; min-width: 22px; padding: 2px 5px; box-sizing: border-box; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 13px; } #badge[hidden] { display: none; } #panel { max-width: 300px; margin-top: 10px; padding: 14px; border-radius: 16px; background: var(--card); } #panel p { display: flex; justify-content: space-between; margin: 0 0 8px; font-weight: 700; } #all { border: 0; background: none; color: var(--accent); font-size: 14px; } #news { margin: 0; padding: 0; list-style: none; } #news li { padding: 10px 0 10px 14px; border-top: 1px solid var(--line); color: var(--soft); } #news .new { color: var(--ink); font-weight: 600; border-left: 4px solid var(--accent); }
}
</style>
<button id="bell">🔔<b id="badge" hidden></b></button><div id="panel" hidden><p>News <button id="all">Mark all as read</button></p><ul id="news"></ul></div>`, starter: `const $ = (selector) => document.querySelector(selector);

let news = [
  { text: 'Dev likes your post', read: false },
  { text: 'Welcome!', read: true },
];
function render() {
  const n = news.filter((x) => !x.read).length;
  $('#badge').hidden = n === 0;
  $('#badge').textContent = n > 9 ? '9+' : n;
  $('#news').replaceChildren(
    ...news.map((x) =>
      Object.assign(document.createElement('li'), {
        textContent: x.text,
        className: x.read ? '' : 'new',
      }),
    ),
  );
}
function push(text) {
  news.unshift({ text, read: false });
  render();
}
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

let news = [
  { text: 'Dev likes your post', read: false },
  { text: 'Welcome!', read: true },
];
function render() {
  const n = news.filter((x) => !x.read).length;
  $('#badge').hidden = n === 0;
  $('#badge').textContent = n > 9 ? '9+' : n;
  $('#news').replaceChildren(
    ...news.map((x) =>
      Object.assign(document.createElement('li'), {
        textContent: x.text,
        className: x.read ? '' : 'new',
      }),
    ),
  );
}
function push(text) {
  news.unshift({ text, read: false });
  render();
}
render();

$('#bell').addEventListener('click', () => {
  $('#panel').hidden = !$('#panel').hidden;
});
$('#news').addEventListener('click', (event) => {
  const i = [...$('#news').children].indexOf(event.target.closest('li'));
  if (i >= 0) news[i].read = true;
  render();
});
$('#all').addEventListener('click', () => {
  news = news.map((x) => ({ ...x, read: true }));
  render();
});`, test: `return jsx({"do":[["click","#bell"],["x","document.querySelector('#panel').hidden"],["click","#news li:nth-child(1)"],["x","[document.querySelector('#badge').hidden, document.querySelectorAll('.new').length]"],["x","(() => { push('a'); push('b'); return see('#badge'); })()"],["click","#all"],["x","document.querySelectorAll('.new').length"]]},["false","[true, 0]","\\"2\\"","0"]);` } },
    { h: { en: 'Reading progress', hi: 'Kitna padha' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** While `#text` scrolls, `#line i` is as wide as the part that was read: `scrollTop / (scrollHeight − clientHeight)` in whole percent. From 25 % on the button `#top` is there; it scrolls back to 0.', hi: '**Step 1.** `#text` scroll hote waqt `#line i` utna chauda jitna padha: `scrollTop / (scrollHeight − clientHeight)` poore percent mein. 25 % se button `#top` dikhe; wapas 0 par scroll kare.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #line { height: 6px; border-radius: 6px; background: var(--line); margin-bottom: 10px; } #line i { display: block; width: 0; height: 100%; border-radius: 6px; background: var(--accent); } #text { height: 190px; overflow: auto; padding: 4px 16px; border-radius: 14px; background: var(--card); } #text p { min-height: 90px; } #top { margin-top: 10px; padding: 9px 16px; border: 0; border-radius: 99px; background: var(--accent); color: var(--on); }
}
</style>
<div id="line"><i></i></div><article id="text"><h3>A long story</h3><p>Once upon a time there was a page.</p><p>It was long.</p><p>Very long.</p><p>So long that people asked how much was left.</p><p>The end.</p></article><button id="top" hidden>↑ Top</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const text = $('#text');
text.addEventListener('scroll', () => {
  const p = Math.round(
    (text.scrollTop / (text.scrollHeight - text.clientHeight)) * 100,
  );
  $('#line i').style.width = \`\${p}%\`;
  $('#top').hidden = p < 25;
});
$('#top').addEventListener('click', () => text.scrollTo({ top: 0 }));`, test: `return jsx({"do":[["x","(() => { const t = document.querySelector('#text'); t.scrollTop = 99999; return true; })()"],["wait","120"],["x","[document.querySelector('#line i').style.width, document.querySelector('#top').hidden]"],["click","#top"],["wait","200"],["x","[document.querySelector('#line i').style.width, document.querySelector('#top').hidden]"]]},["true","[\\"100%\\", false]","[\\"0%\\", true]"]);` } },
    { h: { en: 'Filter chips', hi: 'Filter chips' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Each dish has `tags`. Make one chip per different tag (alphabetically, `aria-pressed="false"`) and show all dishes as `li`.', hi: '**Step 1.** Har dish ke `tags`. Har alag tag ka ek chip (alphabetically, `aria-pressed="false"`), saari dishes `li` mein.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #chips { display: flex; flex-wrap: wrap; gap: 8px; } #chips button { padding: 8px 15px; border: 1px solid var(--line); border-radius: 99px; background: var(--card); } #chips [aria-pressed="true"] { background: var(--accent); color: var(--on); border-color: transparent; } #list { max-width: 320px; padding: 0; list-style: none; } #list li { padding: 13px 15px; margin-bottom: 8px; border-radius: 12px; background: var(--card); }
}
</style>
<div id="chips"></div><ul id="list"></ul><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const dishes = [
  { name: 'Dal', tags: ['veg', 'hot'] },
  { name: 'Fish curry', tags: ['hot'] },
  { name: 'Fruit salad', tags: ['veg', 'sweet'] },
];
const on = new Set();
const tags = [...new Set(dishes.flatMap((d) => d.tags))].sort();
$('#chips').append(
  ...tags.map((t) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: t,
    });
    b.setAttribute('aria-pressed', 'false');
    return b;
  }),
);
function render() {
  const hits = dishes.filter((d) =>
    [...on].every((t) => d.tags.includes(t)),
  );
  $('#list').replaceChildren(
    ...hits.map((d) =>
      Object.assign(document.createElement('li'), { textContent: d.name }),
    ),
  );
  $('#info').textContent =
    hits.length === 1 ? '1 dish' : \`\${hits.length} dishes\`;
}
render();`, test: `return jsx({"do":[["x","[see('#chips button'), see('#list li'), see('#info')]"]]},["[[\\"hot\\", \\"sweet\\", \\"veg\\"], [\\"Dal\\", \\"Fish curry\\", \\"Fruit salad\\"], \\"3 dishes\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** Chips can be switched on and off; only dishes that have **all** chosen tags stay. `#info` says `2 dishes`, `1 dish`, `0 dishes`.', hi: '**Step 2.** Chips on-off hon; sirf wo dishes jinme **saare** chune tags. `#info` `2 dishes`, `1 dish`, `0 dishes`.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #chips { display: flex; flex-wrap: wrap; gap: 8px; } #chips button { padding: 8px 15px; border: 1px solid var(--line); border-radius: 99px; background: var(--card); } #chips [aria-pressed="true"] { background: var(--accent); color: var(--on); border-color: transparent; } #list { max-width: 320px; padding: 0; list-style: none; } #list li { padding: 13px 15px; margin-bottom: 8px; border-radius: 12px; background: var(--card); }
}
</style>
<div id="chips"></div><ul id="list"></ul><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

const dishes = [
  { name: 'Dal', tags: ['veg', 'hot'] },
  { name: 'Fish curry', tags: ['hot'] },
  { name: 'Fruit salad', tags: ['veg', 'sweet'] },
];
const on = new Set();
const tags = [...new Set(dishes.flatMap((d) => d.tags))].sort();
$('#chips').append(
  ...tags.map((t) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: t,
    });
    b.setAttribute('aria-pressed', 'false');
    return b;
  }),
);
function render() {
  const hits = dishes.filter((d) =>
    [...on].every((t) => d.tags.includes(t)),
  );
  $('#list').replaceChildren(
    ...hits.map((d) =>
      Object.assign(document.createElement('li'), { textContent: d.name }),
    ),
  );
  $('#info').textContent =
    hits.length === 1 ? '1 dish' : \`\${hits.length} dishes\`;
}
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const dishes = [
  { name: 'Dal', tags: ['veg', 'hot'] },
  { name: 'Fish curry', tags: ['hot'] },
  { name: 'Fruit salad', tags: ['veg', 'sweet'] },
];
const on = new Set();
const tags = [...new Set(dishes.flatMap((d) => d.tags))].sort();
$('#chips').append(
  ...tags.map((t) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: t,
    });
    b.setAttribute('aria-pressed', 'false');
    return b;
  }),
);
function render() {
  const hits = dishes.filter((d) =>
    [...on].every((t) => d.tags.includes(t)),
  );
  $('#list').replaceChildren(
    ...hits.map((d) =>
      Object.assign(document.createElement('li'), { textContent: d.name }),
    ),
  );
  $('#info').textContent =
    hits.length === 1 ? '1 dish' : \`\${hits.length} dishes\`;
}
render();

$('#chips').addEventListener('click', (event) => {
  const tag = event.target.closest('button')?.textContent;
  if (!tag) return;
  if (!on.delete(tag)) on.add(tag);
  event.target.setAttribute('aria-pressed', String(on.has(tag)));
  render();
});`, test: `return jsx({"do":[["click","#chips button:nth-child(3)"],["x","[see('#list li'), see('#info'), see('[aria-pressed=\\"true\\"]')]"],["click","#chips button:nth-child(1)"],["x","[see('#list li'), see('#info')]"],["click","#chips button:nth-child(2)"],["see","#info"],["click","#chips button:nth-child(1)"],["see","#list li"]]},["[[\\"Dal\\", \\"Fruit salad\\"], \\"2 dishes\\", \\"veg\\"]","[\\"Dal\\", \\"1 dish\\"]","\\"0 dishes\\"","\\"Fruit salad\\""]);` } },
    { h: { en: 'Sort by dragging', hi: 'Drag se sort' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Drag an entry onto another one: it takes this place (dropped from above: behind it, from below: in front of it). `#info` shows the order: `Mango > Apple > …`, also at the start.', hi: '**Step 1.** Entry ko doosri par chhodo: uski jagah le (upar se aaye toh uske baad, neeche se toh pehle). `#info` order dikhaye: `Mango > Apple > …`, shuru mein bhi.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #rank { max-width: 280px; margin: 0; padding: 0; list-style: none; counter-reset: n; } #rank li { counter-increment: n; display: flex; gap: 14px; padding: 14px; margin-bottom: 8px; border-radius: 12px; background: var(--card); cursor: grab; } #rank li::before { content: counter(n); color: var(--accent); font-weight: 800; } #rank li:focus { outline: 3px solid var(--accent); }
}
</style>
<ol id="rank"><li draggable="true">Mango</li><li draggable="true">Apple</li><li draggable="true">Guava</li><li draggable="true">Banana</li></ol><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const rank = $('#rank');
let dragged = null;
const show = () => {
  $('#info').textContent = [...rank.children]
    .map((li) => li.textContent)
    .join(' > ');
};
rank.addEventListener('dragstart', (event) => {
  dragged = event.target.closest('li');
});
rank.addEventListener('dragover', (event) => event.preventDefault());
rank.addEventListener('drop', (event) => {
  event.preventDefault();
  const over = event.target.closest('li');
  if (!over || !dragged || over === dragged) return;
  const all = [...rank.children];
  if (all.indexOf(dragged) < all.indexOf(over)) over.after(dragged);
  else over.before(dragged);
  show();
});
show();`, test: 'return jsx({"do":[["drop","#rank li:nth-child(1)","#rank li:nth-child(3)"],["see","#info"],["drop","#rank li:nth-child(4)","#rank li:nth-child(1)"],["see","#info"]]},["\\"Apple > Guava > Mango > Banana\\"","\\"Banana > Apple > Guava > Mango\\""]);' } },
    { exercise: { task: { en: '**Step 2.** For the keyboard: each `li` gets `tabindex="0"`; `Alt + ArrowUp` and `Alt + ArrowDown` move the focused entry by one place, the focus stays on it.', hi: '**Step 2.** Keyboard ke liye: har `li` ko `tabindex="0"`; `Alt + ArrowUp`/`Alt + ArrowDown` focus wali entry ek jagah hilaye, focus uspar rahe.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #rank { max-width: 280px; margin: 0; padding: 0; list-style: none; counter-reset: n; } #rank li { counter-increment: n; display: flex; gap: 14px; padding: 14px; margin-bottom: 8px; border-radius: 12px; background: var(--card); cursor: grab; } #rank li::before { content: counter(n); color: var(--accent); font-weight: 800; } #rank li:focus { outline: 3px solid var(--accent); }
}
</style>
<ol id="rank"><li draggable="true">Mango</li><li draggable="true">Apple</li><li draggable="true">Guava</li><li draggable="true">Banana</li></ol><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

const rank = $('#rank');
let dragged = null;
const show = () => {
  $('#info').textContent = [...rank.children]
    .map((li) => li.textContent)
    .join(' > ');
};
rank.addEventListener('dragstart', (event) => {
  dragged = event.target.closest('li');
});
rank.addEventListener('dragover', (event) => event.preventDefault());
rank.addEventListener('drop', (event) => {
  event.preventDefault();
  const over = event.target.closest('li');
  if (!over || !dragged || over === dragged) return;
  const all = [...rank.children];
  if (all.indexOf(dragged) < all.indexOf(over)) over.after(dragged);
  else over.before(dragged);
  show();
});
show();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const rank = $('#rank');
let dragged = null;
const show = () => {
  $('#info').textContent = [...rank.children]
    .map((li) => li.textContent)
    .join(' > ');
};
rank.addEventListener('dragstart', (event) => {
  dragged = event.target.closest('li');
});
rank.addEventListener('dragover', (event) => event.preventDefault());
rank.addEventListener('drop', (event) => {
  event.preventDefault();
  const over = event.target.closest('li');
  if (!over || !dragged || over === dragged) return;
  const all = [...rank.children];
  if (all.indexOf(dragged) < all.indexOf(over)) over.after(dragged);
  else over.before(dragged);
  show();
});
show();

for (const li of rank.children) li.tabIndex = 0;
rank.addEventListener('keydown', (event) => {
  if (!event.altKey) return;
  const li = event.target;
  if (event.key === 'ArrowUp') li.previousElementSibling?.before(li);
  else if (event.key === 'ArrowDown') li.nextElementSibling?.after(li);
  else return;
  event.preventDefault();
  li.focus();
  show();
});`, test: `return jsx({"do":[["key","#rank li:nth-child(2)","Alt+ArrowUp"],["x","[see('#info'), document.activeElement.textContent]"],["key","#rank li:nth-child(4)","Alt+ArrowDown"],["see","#info"]]},["[\\"Apple > Mango > Guava > Banana\\", \\"Apple\\"]","\\"Apple > Mango > Guava > Banana\\""]);` } },
  ],
};
