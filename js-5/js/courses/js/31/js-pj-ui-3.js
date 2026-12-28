export default {
  id: 'js-pj-ui-3',
  title: { en: 'Interface parts: feedback', hi: 'Interface ke hisse: feedback' },
  blocks: [
    { h: { en: 'Two panes', hi: 'Do hisse' } },
    { result: 0 },
    { exercise: { task: { en: '**Step 1.** `setWidth(px)` sets `--w` between 60 and 240 px and shows it in `#info` (`120 px`). Dragging `#bar` with the pointer changes the width; `ArrowLeft` and `ArrowRight` on it by 20.', hi: '**Step 1.** `setWidth(px)` `--w` ko 60 aur 240 px ke beech set kare, `#info` mein dikhaye (`120 px`). `#bar` drag se width badle; uspar `ArrowLeft`/`ArrowRight` 20 se.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #split { --w: 120px; display: grid; grid-template-columns: var(--w) 12px 1fr; max-width: 330px; height: 170px; border-radius: 14px; overflow: hidden; background: var(--card); } #split > div { padding: 14px; } #bar { padding: 0 !important; background: var(--line); cursor: col-resize; touch-action: none; } #bar:focus { background: var(--accent); outline: 0; }
}
</style>
<div id="split"><div>Files</div><div id="bar" role="separator" tabindex="0" aria-label="Width"></div><div>Editor</div></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

let width = 120;
function setWidth(px) {
  width = Math.round(Math.min(240, Math.max(60, px)));
  $('#split').style.setProperty('--w', \`\${width}px\`);
  $('#info').textContent = \`\${width} px\`;
}
let start = null;
$('#bar').addEventListener('pointerdown', (event) => {
  start = { x: event.clientX, width };
});
document.addEventListener('pointermove', (event) => {
  if (start) setWidth(start.width + event.clientX - start.x);
});
document.addEventListener('pointerup', () => {
  start = null;
});
$('#bar').addEventListener('keydown', (event) => {
  const by = { ArrowLeft: -20, ArrowRight: 20 }[event.key];
  if (by) setWidth(width + by);
});
setWidth(120);`, test: `return jsx({"do":[["drag","#bar","50,0"],["see","#info"],["drag","#bar","900,0"],["see","#info"],["key","#bar","ArrowLeft"],["x","[see('#info'), document.querySelector('#split').firstElementChild.offsetWidth]"]]},["\\"170 px\\"","\\"240 px\\"","[\\"220 px\\", 220]"]);` } },
    { h: { en: 'Choose all', hi: 'Sab chuno' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `#all` ticks or clears all mails. It is ticked if all are, and `indeterminate` if only some are. `#info`: `2 of 3 chosen`. `#del` is only enabled if at least one is chosen.', hi: '**Step 1.** `#all` saari mails tick ya saaf kare. Sab tick toh tick, kuch hi toh `indeterminate`. `#info`: `2 of 3 chosen`. `#del` sirf ek bhi chuni ho tab enabled.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #head, #mails label { display: flex; gap: 12px; align-items: center; max-width: 300px; padding: 13px; } #head { font-weight: 700; } #mails label { margin-bottom: 6px; border-radius: 12px; background: var(--card); } input[type=checkbox] { width: 20px; height: 20px; accent-color: var(--accent); } #del { margin-top: 8px; padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); } #del:disabled { opacity: .4; }
}
</style>
<label id="head"><input type="checkbox" id="all"> <span id="info"></span></label><div id="mails"><label><input type="checkbox"> Invoice March</label><label><input type="checkbox"> Trip to Goa</label><label><input type="checkbox"> Exam results</label></div><button id="del" disabled>Delete</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const boxes = () => [...document.querySelectorAll('#mails input')];
function update() {
  const all = boxes();
  const n = all.filter((b) => b.checked).length;
  $('#all').checked = n > 0 && n === all.length;
  $('#all').indeterminate = n > 0 && n < all.length;
  $('#info').textContent = \`\${n} of \${all.length} chosen\`;
  $('#del').disabled = n === 0;
}
$('#all').addEventListener('change', () => {
  const on = $('#all').checked;
  for (const b of boxes()) b.checked = on;
  update();
});
$('#mails').addEventListener('change', update);
update();`, test: `return jsx({"do":[["see","#info"],["click","#mails label:nth-child(2) input"],["x","[see('#info'), document.querySelector('#all').indeterminate, document.querySelector('#del').disabled]"],["click","#all"],["x","[see('#info'), document.querySelector('#all').checked, document.querySelector('#all').indeterminate]"]]},["\\"0 of 3 chosen\\"","[\\"1 of 3 chosen\\", true, false]","[\\"3 of 3 chosen\\", true, false]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#del` removes the chosen mails and updates everything.', hi: '**Step 2.** `#del` chuni mails hataye aur sab update kare.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #head, #mails label { display: flex; gap: 12px; align-items: center; max-width: 300px; padding: 13px; } #head { font-weight: 700; } #mails label { margin-bottom: 6px; border-radius: 12px; background: var(--card); } input[type=checkbox] { width: 20px; height: 20px; accent-color: var(--accent); } #del { margin-top: 8px; padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); } #del:disabled { opacity: .4; }
}
</style>
<label id="head"><input type="checkbox" id="all"> <span id="info"></span></label><div id="mails"><label><input type="checkbox"> Invoice March</label><label><input type="checkbox"> Trip to Goa</label><label><input type="checkbox"> Exam results</label></div><button id="del" disabled>Delete</button>`, starter: `const $ = (selector) => document.querySelector(selector);

const boxes = () => [...document.querySelectorAll('#mails input')];
function update() {
  const all = boxes();
  const n = all.filter((b) => b.checked).length;
  $('#all').checked = n > 0 && n === all.length;
  $('#all').indeterminate = n > 0 && n < all.length;
  $('#info').textContent = \`\${n} of \${all.length} chosen\`;
  $('#del').disabled = n === 0;
}
$('#all').addEventListener('change', () => {
  const on = $('#all').checked;
  for (const b of boxes()) b.checked = on;
  update();
});
$('#mails').addEventListener('change', update);
update();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const boxes = () => [...document.querySelectorAll('#mails input')];
function update() {
  const all = boxes();
  const n = all.filter((b) => b.checked).length;
  $('#all').checked = n > 0 && n === all.length;
  $('#all').indeterminate = n > 0 && n < all.length;
  $('#info').textContent = \`\${n} of \${all.length} chosen\`;
  $('#del').disabled = n === 0;
}
$('#all').addEventListener('change', () => {
  const on = $('#all').checked;
  for (const b of boxes()) b.checked = on;
  update();
});
$('#mails').addEventListener('change', update);
update();

$('#del').addEventListener('click', () => {
  for (const b of boxes()) if (b.checked) b.closest('label').remove();
  update();
});`, test: `return jsx({"do":[["click","#mails label:nth-child(1) input"],["click","#mails label:nth-child(3) input"],["click","#del"],["x","[see('#mails label'), see('#info'), document.querySelector('#all').checked, document.querySelector('#del').disabled]"]]},["[\\"Trip to Goa\\", \\"0 of 1 chosen\\", false, true]"]);` } },
    { h: { en: 'Edit in place', hi: 'Wahin par edit' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** A click on `#title` replaces it with `<input id="edit">` with the same text and the focus in it. `Enter` or leaving the field (`blur`) takes the new text (empty: the old one stays), `Escape` throws the change away. `#info` shows `Saved` or `Nothing changed`.', hi: '**Step 1.** `#title` par click use `<input id="edit">` se badle, wahi text, focus usme. `Enter` ya field chhodna (`blur`) naya text le (khaali: purana), `Escape` badlaav phenke. `#info` `Saved` ya `Nothing changed`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #title { display: inline-block; margin: 0; padding: 6px 10px; border-radius: 10px; } #title:hover { background: var(--card); } #edit { box-sizing: border-box; width: 100%; max-width: 320px; padding: 6px 10px; border: 2px solid var(--accent); border-radius: 10px; background: var(--card); font-size: 24px; font-weight: 700; }
}
</style>
<h2 id="title" tabindex="0" title="Click to edit">My trip to Goa</h2><p id="info">Click on the title</p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const title = $('#title');
title.addEventListener('click', () => {
  const edit = Object.assign(document.createElement('input'), {
    id: 'edit',
    value: title.textContent,
  });
  let open = true;
  function finish(take) {
    if (!open) return;
    open = false;
    const text = edit.value.trim();
    const changed = take && text && text !== title.textContent;
    if (changed) title.textContent = text;
    edit.replaceWith(title);
    $('#info').textContent = changed ? 'Saved' : 'Nothing changed';
  }
  edit.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') finish(true);
    if (event.key === 'Escape') finish(false);
  });
  edit.addEventListener('blur', () => finish(true));
  title.replaceWith(edit);
  edit.focus();
});`, test: `return jsx({"do":[["click","#title"],["x","[document.querySelector('#edit').value, document.activeElement.id]"],["input","#edit","Three days in Goa"],["key","#edit","Enter"],["x","[see('#title'), see('#info')]"],["click","#title"],["input","#edit","x"],["key","#edit","Escape"],["x","[see('#title'), see('#info')]"]]},["[\\"My trip to Goa\\", \\"edit\\"]","[\\"Three days in Goa\\", \\"Saved\\"]","[\\"Three days in Goa\\", \\"Nothing changed\\"]"]);` } },
    { h: { en: 'Delete with undo', hi: 'Undo ke saath delete' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Instead of asking "really?", delete at once and offer a way back: the `li` disappears, `#toast` shows `Buy tea deleted` for 300 ms.', hi: '**Step 1.** "Sach mein?" poochne ki jagah turant delete karo aur wapsi do: `li` gayab, `#toast` `Buy tea deleted` 300 ms dikhe.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #notes { max-width: 300px; margin: 0; padding: 0; list-style: none; } #notes li { display: flex; align-items: center; padding: 12px 14px; margin-bottom: 8px; border-radius: 12px; background: var(--card); } #notes button { margin-left: auto; border: 0; background: none; color: var(--soft); } #toast { display: flex; justify-content: space-between; max-width: 270px; padding: 13px 16px; border-radius: 12px; background: var(--ink); color: var(--bg); } #toast[hidden] { display: none; } #undo { border: 0; background: none; color: inherit; font-weight: 800; text-decoration: underline; }
}
</style>
<ul id="notes"><li>Buy tea <button>Delete</button></li><li>Call Mia <button>Delete</button></li><li>Pay rent <button>Delete</button></li></ul><div id="toast" hidden><span></span> <button id="undo">Undo</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

let last = null;
let timer;
$('#notes').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const li = event.target.closest('li');
  last = { li, next: li.nextElementSibling };
  $('#toast span').textContent =
    \`\${li.firstChild.textContent.trim()} deleted\`;
  li.remove();
  $('#toast').hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => {
    $('#toast').hidden = true;
    last = null;
  }, 300);
});`, test: `return jsx({"do":[["click","#notes li:nth-child(1) button"],["x","[see('#toast span'), document.querySelectorAll('#notes li').length, document.querySelector('#toast').hidden]"],["wait","450"],["x","document.querySelector('#toast').hidden"]]},["[\\"Buy tea deleted\\", 2, false]","true"]);` } },
    { exercise: { task: { en: '**Step 2.** `#undo` brings the last one back to **its old place** and hides the message.', hi: '**Step 2.** `#undo` aakhri ko **uski purani jagah** laaye aur message chhupaye.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #notes { max-width: 300px; margin: 0; padding: 0; list-style: none; } #notes li { display: flex; align-items: center; padding: 12px 14px; margin-bottom: 8px; border-radius: 12px; background: var(--card); } #notes button { margin-left: auto; border: 0; background: none; color: var(--soft); } #toast { display: flex; justify-content: space-between; max-width: 270px; padding: 13px 16px; border-radius: 12px; background: var(--ink); color: var(--bg); } #toast[hidden] { display: none; } #undo { border: 0; background: none; color: inherit; font-weight: 800; text-decoration: underline; }
}
</style>
<ul id="notes"><li>Buy tea <button>Delete</button></li><li>Call Mia <button>Delete</button></li><li>Pay rent <button>Delete</button></li></ul><div id="toast" hidden><span></span> <button id="undo">Undo</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);

let last = null;
let timer;
$('#notes').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const li = event.target.closest('li');
  last = { li, next: li.nextElementSibling };
  $('#toast span').textContent =
    \`\${li.firstChild.textContent.trim()} deleted\`;
  li.remove();
  $('#toast').hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => {
    $('#toast').hidden = true;
    last = null;
  }, 300);
});

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

let last = null;
let timer;
$('#notes').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const li = event.target.closest('li');
  last = { li, next: li.nextElementSibling };
  $('#toast span').textContent =
    \`\${li.firstChild.textContent.trim()} deleted\`;
  li.remove();
  $('#toast').hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => {
    $('#toast').hidden = true;
    last = null;
  }, 300);
});

$('#undo').addEventListener('click', () => {
  if (!last) return;
  $('#notes').insertBefore(last.li, last.next);
  last = null;
  clearTimeout(timer);
  $('#toast').hidden = true;
});`, test: `return jsx({"do":[["click","#notes li:nth-child(2) button"],["click","#undo"],["x","[[...document.querySelectorAll('#notes li')].map((l) => l.firstChild.textContent.trim()), document.querySelector('#toast').hidden]"]]},["[[\\"Buy tea\\", \\"Call Mia\\", \\"Pay rent\\"], true]"]);` } },
    { h: { en: 'Where is my order?', hi: 'Mera order kahan?' } },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** `show(step)` (0–3): all steps up to this one have the class `done`, the current one `aria-current="step"`, `#info` says `Step 2 of 4: Packed`. `#go` goes on; at the end it is `disabled`. Start with 0.', hi: '**Step 1.** `show(step)` (0–3): is tak ke saare steps par class `done`, current par `aria-current="step"`, `#info` `Step 2 of 4: Packed`. `#go` aage; ant mein `disabled`. 0 se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #steps { display: flex; max-width: 340px; margin: 0 0 18px; padding: 0; list-style: none; } #steps li { flex: 1; position: relative; padding-top: 34px; text-align: center; font-size: 13px; color: var(--soft); } #steps li::before { content: ""; position: absolute; top: 0; left: 50%; z-index: 1; width: 24px; height: 24px; margin-left: -12px; border-radius: 50%; background: var(--line); } #steps li + li::after { content: ""; position: absolute; top: 10px; left: -50%; width: 100%; height: 4px; background: var(--line); } #steps .done { color: var(--ink); } #steps .done::before, #steps .done::after { background: var(--accent) !important; } #steps [aria-current]::before { box-shadow: 0 0 0 6px color-mix(in srgb, var(--accent) 30%, transparent); } #go { padding: 11px 22px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); }
}
</style>
<ol id="steps"><li>Ordered</li><li>Packed</li><li>On the way</li><li>Delivered</li></ol><button id="go">Next</button><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const steps = [...document.querySelectorAll('#steps li')];
let now = 0;
function show(step) {
  now = step;
  steps.forEach((li, i) => {
    li.classList.toggle('done', i <= step);
    if (i === step) li.setAttribute('aria-current', 'step');
    else li.removeAttribute('aria-current');
  });
  $('#info').textContent =
    \`Step \${step + 1} of \${steps.length}: \${steps[step].textContent}\`;
  $('#go').disabled = step === steps.length - 1;
}
$('#go').addEventListener('click', () => show(now + 1));
show(0);`, test: `return jsx({"do":[["x","[see('#info'), document.querySelectorAll('.done').length]"],["click","#go"],["click","#go"],["x","[see('#info'), see('.done'), see('[aria-current]')]"],["click","#go"],["x","[see('#info'), document.querySelector('#go').disabled]"]]},["[\\"Step 1 of 4: Ordered\\", 1]","[\\"Step 3 of 4: On the way\\", [\\"Ordered\\", \\"Packed\\", \\"On the way\\"], \\"On the way\\"]","[\\"Step 4 of 4: Delivered\\", true]"]);` } },
    { h: { en: 'Monthly or yearly', hi: 'Mahina ya saal' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Each `article` has its monthly price in `data-price`. Monthly: `<b>` shows `₹299`, `<small>` `per month`. Yearly: ten months are paid: `₹2990`, `per year, 2 months free`. The free plan always shows `₹0` and `for ever`. Only the chosen button is `aria-pressed="true"`.', hi: '**Step 1.** Har `article` ki monthly price `data-price` mein. Monthly: `<b>` `₹299`, `<small>` `per month`. Yearly: das mahine ka paisa: `₹2990`, `per year, 2 months free`. Free plan hamesha `₹0` aur `for ever`. Sirf chuna button `aria-pressed="true"`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .sw { display: inline-flex; padding: 5px; border-radius: 99px; background: var(--card); } .sw button { padding: 9px 18px; border: 0; border-radius: 99px; background: none; } .sw [aria-pressed="true"] { background: var(--accent); color: var(--on); } .plans { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; max-width: 330px; margin-top: 16px; } .plans article { padding: 18px; border-radius: 18px; background: var(--card); } .plans article:last-child { background: var(--ink); color: var(--bg); } .plans h3 { margin: 0 0 8px; font-size: 17px; } .plans b { display: block; font-size: 28px; } .plans small { opacity: .75; }
}
</style>
<div class="sw"><button data-per="month" aria-pressed="true">Monthly</button><button data-per="year" aria-pressed="false">Yearly</button></div><div class="plans"><article data-price="0"><h3>Free</h3><b></b><small></small></article><article data-price="299"><h3>Pro</h3><b></b><small></small></article></div>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function show(per) {
  for (const b of document.querySelectorAll('.sw button'))
    b.setAttribute('aria-pressed', String(b.dataset.per === per));
  for (const plan of document.querySelectorAll('.plans article')) {
    const price = Number(plan.dataset.price);
    plan.querySelector('b').textContent =
      \`₹\${per === 'year' ? price * 10 : price}\`;
    plan.querySelector('small').textContent = !price
      ? 'for ever'
      : per === 'year'
        ? 'per year, 2 months free'
        : 'per month';
  }
}
$('.sw').addEventListener('click', (event) => {
  const per = event.target.dataset.per;
  if (per) show(per);
});
show('month');`, test: `return jsx({"do":[["x","[see('.plans b'), see('.plans small')]"],["click","[data-per=\\"year\\"]"],["x","[see('.plans b'), see('.plans small'), see('[aria-pressed=\\"true\\"]')]"]]},["[[\\"₹0\\", \\"₹299\\"], [\\"for ever\\", \\"per month\\"]]","[[\\"₹0\\", \\"₹2990\\"], [\\"for ever\\", \\"per year, 2 months free\\"], \\"Yearly\\"]"]);` } },
    { h: { en: 'Reactions', hi: 'Reactions' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** Show one button per entry of `counts` as `👍 4`. A click is my reaction (+1, `aria-pressed="true"`); a second click takes it back. I can only have **one** at a time: a new one takes the old one away.', hi: '**Step 1.** `counts` ki har entry ka button `👍 4`. Click = meri reaction (+1, `aria-pressed="true"`); doosra click wapas. Ek waqt mein sirf **ek**: nayi purani hataye.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .post { max-width: 300px; margin: 0; padding: 18px; border-radius: 18px 18px 18px 4px; background: var(--card); font-size: 18px; } #react { display: flex; gap: 8px; margin-top: 10px; } #react button { padding: 7px 13px; border: 1px solid var(--line); border-radius: 99px; background: var(--card); } #react [aria-pressed="true"] { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 18%, var(--card)); font-weight: 700; }
}
</style>
<p class="post">First day at the new job!</p><div id="react"></div>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const counts = { '👍': 4, '❤️': 2, '😂': 0 };
let mine = null;
function render() {
  $('#react').replaceChildren(
    ...Object.entries(counts).map(([sign, n]) => {
      const b = Object.assign(document.createElement('button'), {
        textContent: \`\${sign} \${n + (mine === sign ? 1 : 0)}\`,
      });
      b.setAttribute('aria-pressed', String(mine === sign));
      b.addEventListener('click', () => {
        mine = mine === sign ? null : sign;
        render();
      });
      return b;
    }),
  );
}
render();`, test: `return jsx({"do":[["see","#react button"],["click","#react button:nth-child(1)"],["click","#react button:nth-child(3)"],["x","[see('#react button'), see('[aria-pressed=\\"true\\"]')]"],["click","#react button:nth-child(3)"],["see","#react button"]]},["[\\"👍 4\\", \\"❤️ 2\\", \\"😂 0\\"]","[[\\"👍 4\\", \\"❤️ 2\\", \\"😂 1\\"], \\"😂 1\\"]","[\\"👍 4\\", \\"❤️ 2\\", \\"😂 0\\"]"]);` } },
    { h: { en: 'Signature field', hi: 'Signature field' } },
    { result: 10 },
    { exercise: { task: { en: '**Step 1.** Draw with the pointer on `#pad`: `pointerdown` begins a line, `pointermove` draws while the button is down (`lineWidth` 3, round), `pointerup` ends it. Use `offsetX` and `offsetY`. After the first line `#info` says `Thank you`.', hi: '**Step 1.** `#pad` par pointer se draw karo: `pointerdown` line shuru, `pointermove` dabaye rakhne par draw (`lineWidth` 3, gol), `pointerup` khatam. `offsetX`, `offsetY` use karo. Pehli line ke baad `#info` `Thank you`.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #pad { display: block; max-width: 100%; margin-bottom: 10px; border: 2px dashed var(--line); border-radius: 14px; background: white; touch-action: none; } #clear { padding: 9px 16px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); }
}
</style>
<canvas id="pad" width="300" height="150"></canvas><div><button id="clear">Clear</button> <span id="info">Please sign</span></div>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const pad = $('#pad');
const c = pad.getContext('2d');
c.lineWidth = 3;
c.lineCap = 'round';
let down = false;
pad.addEventListener('pointerdown', (event) => {
  down = true;
  c.beginPath();
  c.moveTo(event.offsetX, event.offsetY);
});
pad.addEventListener('pointermove', (event) => {
  if (!down) return;
  c.lineTo(event.offsetX, event.offsetY);
  c.stroke();
});
document.addEventListener('pointerup', () => {
  if (down) $('#info').textContent = 'Thank you';
  down = false;
});`, test: `return jsx({"do":[["x","(() => { const p = document.querySelector('#pad'); const b = p.getBoundingClientRect(); const go = (t, x, y) => p.dispatchEvent(new PointerEvent(t, { clientX: b.left + x, clientY: b.top + y, bubbles: true })); go('pointermove', 10, 10); go('pointerdown', 20, 60); go('pointermove', 120, 60); go('pointerup', 120, 60); go('pointermove', 120, 130); const a = (x, y) => p.getContext('2d').getImageData(x, y, 1, 1).data[3] > 0; return [a(68, 58), a(118, 110), see('#info')]; })()"]]},["[true, false, \\"Thank you\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#clear` empties the picture and `#info` says `Please sign` again.', hi: '**Step 2.** `#clear` tasveer khaali kare, `#info` phir `Please sign`.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #pad { display: block; max-width: 100%; margin-bottom: 10px; border: 2px dashed var(--line); border-radius: 14px; background: white; touch-action: none; } #clear { padding: 9px 16px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); }
}
</style>
<canvas id="pad" width="300" height="150"></canvas><div><button id="clear">Clear</button> <span id="info">Please sign</span></div>`, starter: `const $ = (selector) => document.querySelector(selector);

const pad = $('#pad');
const c = pad.getContext('2d');
c.lineWidth = 3;
c.lineCap = 'round';
let down = false;
pad.addEventListener('pointerdown', (event) => {
  down = true;
  c.beginPath();
  c.moveTo(event.offsetX, event.offsetY);
});
pad.addEventListener('pointermove', (event) => {
  if (!down) return;
  c.lineTo(event.offsetX, event.offsetY);
  c.stroke();
});
document.addEventListener('pointerup', () => {
  if (down) $('#info').textContent = 'Thank you';
  down = false;
});

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const pad = $('#pad');
const c = pad.getContext('2d');
c.lineWidth = 3;
c.lineCap = 'round';
let down = false;
pad.addEventListener('pointerdown', (event) => {
  down = true;
  c.beginPath();
  c.moveTo(event.offsetX, event.offsetY);
});
pad.addEventListener('pointermove', (event) => {
  if (!down) return;
  c.lineTo(event.offsetX, event.offsetY);
  c.stroke();
});
document.addEventListener('pointerup', () => {
  if (down) $('#info').textContent = 'Thank you';
  down = false;
});

$('#clear').addEventListener('click', () => {
  c.clearRect(0, 0, pad.width, pad.height);
  $('#info').textContent = 'Please sign';
});`, test: `return jsx({"do":[["x","(() => { document.querySelector('#pad').getContext('2d').fillRect(0, 0, 50, 50); return true; })()"],["click","#clear"],["x","[document.querySelector('#pad').getContext('2d').getImageData(10, 10, 1, 1).data[3], see('#info')]"]]},["true","[0, \\"Please sign\\"]"]);` } },
  ],
};
