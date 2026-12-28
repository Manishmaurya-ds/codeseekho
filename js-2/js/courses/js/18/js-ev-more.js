export default {
  id: 'js-ev-more',
  title: { en: 'Practice 2: events from real apps', hi: 'Practice 2: asli apps ke events' },
  blocks: [
    { en: 'Small things decide whether an app feels good: hold a key, paste a card number, choose with Shift. Here you build them one by one.', hi: 'Chhoti cheezein tay karti hain app achha lage ya nahi: button dabaye rakhna, card number paste, Shift se chunna. Yahan ek-ek banate hain.' },
    { exercise: { task: { en: '`#all` ticks or unticks all mails; if somebody ticks the last one by hand, `#all` ticks itself, too, and with only some it is `indeterminate`.', hi: '`#all` saare mails tick/untick; haath se aakhri tick ho toh `#all` bhi tick, sirf kuch ho toh `indeterminate`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; font: 16px/1.5 system-ui, sans-serif; background: #f6f7fb; color: #23263b; } #mails { list-style: none; padding: 0; } #mails li { background: white; padding: 9px 14px; border-radius: 10px; margin-bottom: 6px; } #mails li.on { background: #e2e8ff; } button, input, textarea { font: inherit; padding: 7px 12px; border-radius: 9px; border: 1px solid #cbd0e2; } form { display: grid; gap: 8px; margin: 12px 0; } #tags b { background: #e2e8ff; border-radius: 999px; padding: 2px 10px; margin: 0 4px; }
}
</style>
<ul id="mails"><li data-id="1"><input type="checkbox" aria-label="Choose"> Invoice</li><li data-id="2"><input type="checkbox" aria-label="Choose"> Photos</li><li data-id="3"><input type="checkbox" aria-label="Choose"> Tickets</li><li data-id="4"><input type="checkbox" aria-label="Choose"> News</li></ul>
<label><input type="checkbox" id="all"> All</label> <button id="del" disabled>Delete</button> <button id="hold">Hold me</button>
<form id="pay"><input id="card" inputmode="numeric" placeholder="Card" aria-label="Card"><input id="code" maxlength="6" placeholder="Code" aria-label="Code"><textarea id="msg" rows="1" aria-label="Message"></textarea></form>
<input id="tagbox" placeholder="Add a tag" aria-label="Tag"><span id="tags"></span><p id="out"></p>`, starter: '', solution: `const all = document.querySelector('#all');
const boxes = [...document.querySelectorAll('#mails input')];
all.addEventListener('change', () => {
  for (const b of boxes) b.checked = all.checked;
});
document.querySelector('#mails').addEventListener('change', () => {
  const n = boxes.filter((b) => b.checked).length;
  all.checked = n === boxes.length;
  all.indeterminate = n > 0 && n < boxes.length;
});`, test: `return jsx({"do":[["click","#all"],["x","[...document.querySelectorAll('#mails input')].filter((b) => b.checked).length"],["click","#mails li:first-child input"],["x","[document.querySelector('#all').checked, document.querySelector('#all').indeterminate]"],["click","#mails li:first-child input"],["x","[document.querySelector('#all').checked, document.querySelector('#all').indeterminate]"]]},["4","[false, true]","[true, false]"]);` } },
    { exercise: { task: { en: 'Choose a range: a click on a tick box remembers its place; a click with Shift gives all between the two the same state.', hi: 'Range chunna: tick box par click jagah yaad rakhe; Shift ke saath click dono ke beech sabko wahi state de.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; font: 16px/1.5 system-ui, sans-serif; background: #f6f7fb; color: #23263b; } #mails { list-style: none; padding: 0; } #mails li { background: white; padding: 9px 14px; border-radius: 10px; margin-bottom: 6px; } #mails li.on { background: #e2e8ff; } button, input, textarea { font: inherit; padding: 7px 12px; border-radius: 9px; border: 1px solid #cbd0e2; } form { display: grid; gap: 8px; margin: 12px 0; } #tags b { background: #e2e8ff; border-radius: 999px; padding: 2px 10px; margin: 0 4px; }
}
</style>
<ul id="mails"><li data-id="1"><input type="checkbox" aria-label="Choose"> Invoice</li><li data-id="2"><input type="checkbox" aria-label="Choose"> Photos</li><li data-id="3"><input type="checkbox" aria-label="Choose"> Tickets</li><li data-id="4"><input type="checkbox" aria-label="Choose"> News</li></ul>
<label><input type="checkbox" id="all"> All</label> <button id="del" disabled>Delete</button> <button id="hold">Hold me</button>
<form id="pay"><input id="card" inputmode="numeric" placeholder="Card" aria-label="Card"><input id="code" maxlength="6" placeholder="Code" aria-label="Code"><textarea id="msg" rows="1" aria-label="Message"></textarea></form>
<input id="tagbox" placeholder="Add a tag" aria-label="Tag"><span id="tags"></span><p id="out"></p>`, starter: '', solution: `const boxes = [...document.querySelectorAll('#mails input')];
let last = null;
document.querySelector('#mails').addEventListener('click', (e) => {
  const i = boxes.indexOf(e.target);
  if (i < 0) return;
  if (e.shiftKey && last !== null) {
    const [a, b] = [Math.min(i, last), Math.max(i, last)];
    for (let k = a; k <= b; k++) boxes[k].checked = e.target.checked;
  }
  last = i;
});`, test: `return jsx({"do":[["x","(() => { const b = [...document.querySelectorAll('#mails input')]; b[0].click(); b[2].checked = false; b[2].dispatchEvent(new MouseEvent('click', { bubbles: true, shiftKey: true })); return b.map((x) => x.checked); })()"]]},["[true, true, true, false]"]);` } },
    { exercise: { task: { en: '`#del` is only enabled while at least one mail is ticked, shows `Delete (2)`, and removes the ticked ones; then it is disabled again and says `Delete`.', hi: '`#del` tabhi enabled jab kam se kam ek tick, `Delete (2)` dikhaye, ticked hataye; phir disabled aur `Delete`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; font: 16px/1.5 system-ui, sans-serif; background: #f6f7fb; color: #23263b; } #mails { list-style: none; padding: 0; } #mails li { background: white; padding: 9px 14px; border-radius: 10px; margin-bottom: 6px; } #mails li.on { background: #e2e8ff; } button, input, textarea { font: inherit; padding: 7px 12px; border-radius: 9px; border: 1px solid #cbd0e2; } form { display: grid; gap: 8px; margin: 12px 0; } #tags b { background: #e2e8ff; border-radius: 999px; padding: 2px 10px; margin: 0 4px; }
}
</style>
<ul id="mails"><li data-id="1"><input type="checkbox" aria-label="Choose"> Invoice</li><li data-id="2"><input type="checkbox" aria-label="Choose"> Photos</li><li data-id="3"><input type="checkbox" aria-label="Choose"> Tickets</li><li data-id="4"><input type="checkbox" aria-label="Choose"> News</li></ul>
<label><input type="checkbox" id="all"> All</label> <button id="del" disabled>Delete</button> <button id="hold">Hold me</button>
<form id="pay"><input id="card" inputmode="numeric" placeholder="Card" aria-label="Card"><input id="code" maxlength="6" placeholder="Code" aria-label="Code"><textarea id="msg" rows="1" aria-label="Message"></textarea></form>
<input id="tagbox" placeholder="Add a tag" aria-label="Tag"><span id="tags"></span><p id="out"></p>`, starter: '', solution: `const button = document.querySelector('#del');
const list = document.querySelector('#mails');
const chosen = () => [...list.querySelectorAll('input:checked')];
function update() {
  const n = chosen().length;
  button.disabled = !n;
  button.textContent = n ? \`Delete (\${n})\` : 'Delete';
}
list.addEventListener('change', update);
button.addEventListener('click', () => {
  for (const box of chosen()) box.closest('li').remove();
  update();
});`, test: `return jsx({"do":[["click","#mails li:nth-child(1) input"],["click","#mails li:nth-child(3) input"],["x","[see('#del'), document.querySelector('#del').disabled]"],["click","#del"],["x","[document.querySelectorAll('#mails li').length, see('#del'), document.querySelector('#del').disabled]"]]},["[\\"Delete (2)\\", false]","[2, \\"Delete\\", true]"]);` } },
    { exercise: { task: { en: 'Card number: while typing, only digits stay, a space after every 4, at most 16 digits; pasting `4111-1111 11111111` works, too.', hi: 'Card number: likhte waqt sirf digits, har 4 ke baad space, zyada se zyada 16; `4111-1111 11111111` paste bhi chale.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; font: 16px/1.5 system-ui, sans-serif; background: #f6f7fb; color: #23263b; } #mails { list-style: none; padding: 0; } #mails li { background: white; padding: 9px 14px; border-radius: 10px; margin-bottom: 6px; } #mails li.on { background: #e2e8ff; } button, input, textarea { font: inherit; padding: 7px 12px; border-radius: 9px; border: 1px solid #cbd0e2; } form { display: grid; gap: 8px; margin: 12px 0; } #tags b { background: #e2e8ff; border-radius: 999px; padding: 2px 10px; margin: 0 4px; }
}
</style>
<ul id="mails"><li data-id="1"><input type="checkbox" aria-label="Choose"> Invoice</li><li data-id="2"><input type="checkbox" aria-label="Choose"> Photos</li><li data-id="3"><input type="checkbox" aria-label="Choose"> Tickets</li><li data-id="4"><input type="checkbox" aria-label="Choose"> News</li></ul>
<label><input type="checkbox" id="all"> All</label> <button id="del" disabled>Delete</button> <button id="hold">Hold me</button>
<form id="pay"><input id="card" inputmode="numeric" placeholder="Card" aria-label="Card"><input id="code" maxlength="6" placeholder="Code" aria-label="Code"><textarea id="msg" rows="1" aria-label="Message"></textarea></form>
<input id="tagbox" placeholder="Add a tag" aria-label="Tag"><span id="tags"></span><p id="out"></p>`, starter: '', solution: `const card = document.querySelector('#card');
card.addEventListener('input', () => {
  card.value = card.value
    .replace(/\\D/g, '')
    .slice(0, 16)
    .replace(/(\\d{4})(?=\\d)/g, '$1 ');
});`, test: `return jsx({"do":[["input","#card","4111-1111 11111111999"],["x","document.querySelector('#card').value"],["input","#card","12a345"],["x","document.querySelector('#card').value"]]},["\\"4111 1111 1111 1111\\"","\\"1234 5\\""]);` } },
    { exercise: { task: { en: 'A code with 6 digits: as soon as the sixth is there, `#out` shows `Checking 123456 …` without a button; letters are removed at once.', hi: '6 digits ka code: chhatha aate hi bina button `#out` mein `Checking 123456 …`; letters turant hatein.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; font: 16px/1.5 system-ui, sans-serif; background: #f6f7fb; color: #23263b; } #mails { list-style: none; padding: 0; } #mails li { background: white; padding: 9px 14px; border-radius: 10px; margin-bottom: 6px; } #mails li.on { background: #e2e8ff; } button, input, textarea { font: inherit; padding: 7px 12px; border-radius: 9px; border: 1px solid #cbd0e2; } form { display: grid; gap: 8px; margin: 12px 0; } #tags b { background: #e2e8ff; border-radius: 999px; padding: 2px 10px; margin: 0 4px; }
}
</style>
<ul id="mails"><li data-id="1"><input type="checkbox" aria-label="Choose"> Invoice</li><li data-id="2"><input type="checkbox" aria-label="Choose"> Photos</li><li data-id="3"><input type="checkbox" aria-label="Choose"> Tickets</li><li data-id="4"><input type="checkbox" aria-label="Choose"> News</li></ul>
<label><input type="checkbox" id="all"> All</label> <button id="del" disabled>Delete</button> <button id="hold">Hold me</button>
<form id="pay"><input id="card" inputmode="numeric" placeholder="Card" aria-label="Card"><input id="code" maxlength="6" placeholder="Code" aria-label="Code"><textarea id="msg" rows="1" aria-label="Message"></textarea></form>
<input id="tagbox" placeholder="Add a tag" aria-label="Tag"><span id="tags"></span><p id="out"></p>`, starter: '', solution: `const code = document.querySelector('#code');
code.addEventListener('input', () => {
  code.value = code.value.replace(/\\D/g, '');
  if (code.value.length === 6)
    document.querySelector('#out').textContent = \`Checking \${code.value} …\`;
});`, test: `return jsx({"do":[["input","#code","12a45"],["x","[document.querySelector('#code').value, see('#out')]"],["input","#code","123456"],["see","#out"]]},["[\\"1245\\", \\"\\"]","\\"Checking 123456 …\\""]);` } },
    { exercise: { task: { en: 'Hold a button for 60 ms: only then `#out` says `Held`; letting go earlier says `Too short`. (`pointerdown`, `pointerup`)', hi: 'Button 60 ms dabaye rakho: tabhi `#out` `Held`; pehle chhoda toh `Too short`. (`pointerdown`, `pointerup`)' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; font: 16px/1.5 system-ui, sans-serif; background: #f6f7fb; color: #23263b; } #mails { list-style: none; padding: 0; } #mails li { background: white; padding: 9px 14px; border-radius: 10px; margin-bottom: 6px; } #mails li.on { background: #e2e8ff; } button, input, textarea { font: inherit; padding: 7px 12px; border-radius: 9px; border: 1px solid #cbd0e2; } form { display: grid; gap: 8px; margin: 12px 0; } #tags b { background: #e2e8ff; border-radius: 999px; padding: 2px 10px; margin: 0 4px; }
}
</style>
<ul id="mails"><li data-id="1"><input type="checkbox" aria-label="Choose"> Invoice</li><li data-id="2"><input type="checkbox" aria-label="Choose"> Photos</li><li data-id="3"><input type="checkbox" aria-label="Choose"> Tickets</li><li data-id="4"><input type="checkbox" aria-label="Choose"> News</li></ul>
<label><input type="checkbox" id="all"> All</label> <button id="del" disabled>Delete</button> <button id="hold">Hold me</button>
<form id="pay"><input id="card" inputmode="numeric" placeholder="Card" aria-label="Card"><input id="code" maxlength="6" placeholder="Code" aria-label="Code"><textarea id="msg" rows="1" aria-label="Message"></textarea></form>
<input id="tagbox" placeholder="Add a tag" aria-label="Tag"><span id="tags"></span><p id="out"></p>`, starter: '', solution: `const button = document.querySelector('#hold');
const out = document.querySelector('#out');
let timer;
let held = false;
button.addEventListener('pointerdown', () => {
  held = false;
  timer = setTimeout(() => {
    held = true;
    out.textContent = 'Held';
  }, 60);
});
button.addEventListener('pointerup', () => {
  clearTimeout(timer);
  if (!held) out.textContent = 'Too short';
});`, test: `return jsx({"do":[["x","(async () => { const b = document.querySelector('#hold'); const fire = (t) => b.dispatchEvent(new PointerEvent(t, { bubbles: true })); fire('pointerdown'); fire('pointerup'); const a = see('#out'); fire('pointerdown'); await new Promise((r) => setTimeout(r, 160)); fire('pointerup'); return [a, see('#out')]; })()"]]},["[\\"Too short\\", \\"Held\\"]"]);` } },
    { exercise: { task: { en: 'Chat field `#msg`: Enter sends (`#out` shows the text, the field becomes empty), Shift+Enter makes a new line as usual, an empty text is not sent.', hi: 'Chat field `#msg`: Enter bheje (`#out` mein text, field khaali), Shift+Enter nayi line, khaali text nahi jaata.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; font: 16px/1.5 system-ui, sans-serif; background: #f6f7fb; color: #23263b; } #mails { list-style: none; padding: 0; } #mails li { background: white; padding: 9px 14px; border-radius: 10px; margin-bottom: 6px; } #mails li.on { background: #e2e8ff; } button, input, textarea { font: inherit; padding: 7px 12px; border-radius: 9px; border: 1px solid #cbd0e2; } form { display: grid; gap: 8px; margin: 12px 0; } #tags b { background: #e2e8ff; border-radius: 999px; padding: 2px 10px; margin: 0 4px; }
}
</style>
<ul id="mails"><li data-id="1"><input type="checkbox" aria-label="Choose"> Invoice</li><li data-id="2"><input type="checkbox" aria-label="Choose"> Photos</li><li data-id="3"><input type="checkbox" aria-label="Choose"> Tickets</li><li data-id="4"><input type="checkbox" aria-label="Choose"> News</li></ul>
<label><input type="checkbox" id="all"> All</label> <button id="del" disabled>Delete</button> <button id="hold">Hold me</button>
<form id="pay"><input id="card" inputmode="numeric" placeholder="Card" aria-label="Card"><input id="code" maxlength="6" placeholder="Code" aria-label="Code"><textarea id="msg" rows="1" aria-label="Message"></textarea></form>
<input id="tagbox" placeholder="Add a tag" aria-label="Tag"><span id="tags"></span><p id="out"></p>`, starter: '', solution: `const msg = document.querySelector('#msg');
msg.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.shiftKey) return;
  e.preventDefault();
  if (!msg.value.trim()) return;
  document.querySelector('#out').textContent = msg.value.trim();
  msg.value = '';
});`, test: `return jsx({"do":[["input","#msg","Hello"],["x","(() => { const m = document.querySelector('#msg'); const key = (shiftKey) => m.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey, bubbles: true, cancelable: true })); const allowed = key(true); const before = see('#out'); const blocked = key(false); return [allowed, before, blocked, see('#out'), m.value]; })()"]]},["[true, \\"\\", false, \\"Hello\\", \\"\\"]"]);` } },
    { exercise: { task: { en: 'Tags: Enter or a comma in `#tagbox` adds a `<b>` with the text to `#tags` (no doubles, small letters); Backspace in the empty field takes the last one away.', hi: 'Tags: `#tagbox` mein Enter ya comma `#tags` mein `<b>` jode (double nahi, chhote letters); khaali field mein Backspace aakhri hataye.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; font: 16px/1.5 system-ui, sans-serif; background: #f6f7fb; color: #23263b; } #mails { list-style: none; padding: 0; } #mails li { background: white; padding: 9px 14px; border-radius: 10px; margin-bottom: 6px; } #mails li.on { background: #e2e8ff; } button, input, textarea { font: inherit; padding: 7px 12px; border-radius: 9px; border: 1px solid #cbd0e2; } form { display: grid; gap: 8px; margin: 12px 0; } #tags b { background: #e2e8ff; border-radius: 999px; padding: 2px 10px; margin: 0 4px; }
}
</style>
<ul id="mails"><li data-id="1"><input type="checkbox" aria-label="Choose"> Invoice</li><li data-id="2"><input type="checkbox" aria-label="Choose"> Photos</li><li data-id="3"><input type="checkbox" aria-label="Choose"> Tickets</li><li data-id="4"><input type="checkbox" aria-label="Choose"> News</li></ul>
<label><input type="checkbox" id="all"> All</label> <button id="del" disabled>Delete</button> <button id="hold">Hold me</button>
<form id="pay"><input id="card" inputmode="numeric" placeholder="Card" aria-label="Card"><input id="code" maxlength="6" placeholder="Code" aria-label="Code"><textarea id="msg" rows="1" aria-label="Message"></textarea></form>
<input id="tagbox" placeholder="Add a tag" aria-label="Tag"><span id="tags"></span><p id="out"></p>`, starter: '', solution: `const box = document.querySelector('#tagbox');
const tags = document.querySelector('#tags');
box.addEventListener('keydown', (e) => {
  if (e.key === 'Backspace' && !box.value) tags.lastElementChild?.remove();
  if (e.key !== 'Enter' && e.key !== ',') return;
  e.preventDefault();
  const text = box.value.trim().toLowerCase();
  box.value = '';
  if (!text || [...tags.children].some((b) => b.textContent === text))
    return;
  const b = document.createElement('b');
  b.textContent = text;
  tags.append(b);
});`, test: `return jsx({"do":[["input","#tagbox","Tea"],["key","#tagbox","Enter"],["input","#tagbox","milk"],["key","#tagbox",","],["input","#tagbox","TEA"],["key","#tagbox","Enter"],["x","[...document.querySelectorAll('#tags b')].map((b) => b.textContent)"],["key","#tagbox","Backspace"],["x","document.querySelectorAll('#tags b').length"]]},["[\\"tea\\", \\"milk\\"]","1"]);` } },
    { exercise: { task: { en: 'Triple click: three clicks on `#hold` within 400 ms show `Secret!`; use `event.timeStamp` or your own clock.', hi: 'Triple click: `#hold` par 400 ms mein teen clicks `Secret!` dikhayein; `event.timeStamp` ya apni ghadi.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; font: 16px/1.5 system-ui, sans-serif; background: #f6f7fb; color: #23263b; } #mails { list-style: none; padding: 0; } #mails li { background: white; padding: 9px 14px; border-radius: 10px; margin-bottom: 6px; } #mails li.on { background: #e2e8ff; } button, input, textarea { font: inherit; padding: 7px 12px; border-radius: 9px; border: 1px solid #cbd0e2; } form { display: grid; gap: 8px; margin: 12px 0; } #tags b { background: #e2e8ff; border-radius: 999px; padding: 2px 10px; margin: 0 4px; }
}
</style>
<ul id="mails"><li data-id="1"><input type="checkbox" aria-label="Choose"> Invoice</li><li data-id="2"><input type="checkbox" aria-label="Choose"> Photos</li><li data-id="3"><input type="checkbox" aria-label="Choose"> Tickets</li><li data-id="4"><input type="checkbox" aria-label="Choose"> News</li></ul>
<label><input type="checkbox" id="all"> All</label> <button id="del" disabled>Delete</button> <button id="hold">Hold me</button>
<form id="pay"><input id="card" inputmode="numeric" placeholder="Card" aria-label="Card"><input id="code" maxlength="6" placeholder="Code" aria-label="Code"><textarea id="msg" rows="1" aria-label="Message"></textarea></form>
<input id="tagbox" placeholder="Add a tag" aria-label="Tag"><span id="tags"></span><p id="out"></p>`, starter: '', solution: `let times = [];
document.querySelector('#hold').addEventListener('click', () => {
  const now = performance.now();
  times = [...times.filter((t) => now - t < 400), now];
  if (times.length === 3) {
    document.querySelector('#out').textContent = 'Secret!';
    times = [];
  }
});`, test: 'return jsx({"do":[["click","#hold"],["click","#hold"],["see","#out"],["click","#hold"],["see","#out"]]},["\\"\\"","\\"Secret!\\""]);' } },
    { exercise: { task: { en: 'Unsaved changes: as soon as something in the form `#pay` has changed, `beforeunload` must warn (`preventDefault`), after `saved()` no longer.', hi: 'Unsaved changes: form `#pay` mein kuch badla toh `beforeunload` warn kare (`preventDefault`), `saved()` ke baad nahi.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; font: 16px/1.5 system-ui, sans-serif; background: #f6f7fb; color: #23263b; } #mails { list-style: none; padding: 0; } #mails li { background: white; padding: 9px 14px; border-radius: 10px; margin-bottom: 6px; } #mails li.on { background: #e2e8ff; } button, input, textarea { font: inherit; padding: 7px 12px; border-radius: 9px; border: 1px solid #cbd0e2; } form { display: grid; gap: 8px; margin: 12px 0; } #tags b { background: #e2e8ff; border-radius: 999px; padding: 2px 10px; margin: 0 4px; }
}
</style>
<ul id="mails"><li data-id="1"><input type="checkbox" aria-label="Choose"> Invoice</li><li data-id="2"><input type="checkbox" aria-label="Choose"> Photos</li><li data-id="3"><input type="checkbox" aria-label="Choose"> Tickets</li><li data-id="4"><input type="checkbox" aria-label="Choose"> News</li></ul>
<label><input type="checkbox" id="all"> All</label> <button id="del" disabled>Delete</button> <button id="hold">Hold me</button>
<form id="pay"><input id="card" inputmode="numeric" placeholder="Card" aria-label="Card"><input id="code" maxlength="6" placeholder="Code" aria-label="Code"><textarea id="msg" rows="1" aria-label="Message"></textarea></form>
<input id="tagbox" placeholder="Add a tag" aria-label="Tag"><span id="tags"></span><p id="out"></p>`, starter: '', solution: `let dirty = false;
document.querySelector('#pay').addEventListener('input', () => {
  dirty = true;
});
addEventListener('beforeunload', (e) => {
  if (dirty) e.preventDefault();
});
function saved() {
  dirty = false;
}`, test: `return jsx({"do":[["x","(() => { const leave = () => { const e = new Event('beforeunload', { cancelable: true }); dispatchEvent(e); return e.defaultPrevented; }; const a = leave(); const c = document.querySelector('#code'); c.value = '1'; c.dispatchEvent(new Event('input', { bubbles: true })); const b = leave(); saved(); return [a, b, leave()]; })()"]]},["[false, true, false]"]);` } },
    { exercise: { task: { en: 'A secret key sequence: whoever types `t`, `e`, `a` one after the other anywhere sees `Tea time!`; a wrong key begins again (but `t` can be a new beginning).', hi: 'Secret keys: kahin bhi `t`, `e`, `a` ek ke baad ek likhne par `Tea time!`; galat key par phir se (par `t` nayi shuruaat ho sakti hai).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; font: 16px/1.5 system-ui, sans-serif; background: #f6f7fb; color: #23263b; } #mails { list-style: none; padding: 0; } #mails li { background: white; padding: 9px 14px; border-radius: 10px; margin-bottom: 6px; } #mails li.on { background: #e2e8ff; } button, input, textarea { font: inherit; padding: 7px 12px; border-radius: 9px; border: 1px solid #cbd0e2; } form { display: grid; gap: 8px; margin: 12px 0; } #tags b { background: #e2e8ff; border-radius: 999px; padding: 2px 10px; margin: 0 4px; }
}
</style>
<ul id="mails"><li data-id="1"><input type="checkbox" aria-label="Choose"> Invoice</li><li data-id="2"><input type="checkbox" aria-label="Choose"> Photos</li><li data-id="3"><input type="checkbox" aria-label="Choose"> Tickets</li><li data-id="4"><input type="checkbox" aria-label="Choose"> News</li></ul>
<label><input type="checkbox" id="all"> All</label> <button id="del" disabled>Delete</button> <button id="hold">Hold me</button>
<form id="pay"><input id="card" inputmode="numeric" placeholder="Card" aria-label="Card"><input id="code" maxlength="6" placeholder="Code" aria-label="Code"><textarea id="msg" rows="1" aria-label="Message"></textarea></form>
<input id="tagbox" placeholder="Add a tag" aria-label="Tag"><span id="tags"></span><p id="out"></p>`, starter: '', solution: `const secret = 'tea';
let typed = '';
document.addEventListener('keydown', (e) => {
  typed = (typed + e.key).slice(-secret.length);
  if (typed === secret)
    document.querySelector('#out').textContent = 'Tea time!';
});`, test: 'return jsx({"do":[["key","page","t"],["key","page","t"],["key","page","e"],["see","#out"],["key","page","a"],["see","#out"]]},["\\"\\"","\\"Tea time!\\""]);' } },
  ],
};
