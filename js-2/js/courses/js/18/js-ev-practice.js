export default {
  id: 'js-ev-practice',
  title: { en: 'Practice: real parts of websites', hi: 'Practice: websites ke asli hisse' },
  blocks: [
    { en: 'You know these from every website. Now you build them yourself, usable with mouse, finger and keyboard.', hi: 'Ye har website par dekhe hain. Ab khud banao, mouse, ungli aur keyboard se chalne wale.' },
    { exercise: { task: { en: '**Tabs**: a click on a `.tab` gives it the class `on` (only it), and only the pane with its `data-tab` id is visible.', hi: '**Tabs**: `.tab` par click use class `on` de (sirf use), aur sirf uske `data-tab` id wala pane dikhe.' }, html: `<style data-cs>
@layer base {
  .tab, .head, #menu { padding: 10px 14px; border: 0; border-radius: 10px; background: #e6ebf5; font: inherit; }
  .tab.on { background: #23418f; color: white; }
  .pane { padding: 16px; } .head { display: block; width: 100%; margin-top: 6px; text-align: left; }
  #stars button { border: 0; background: none; font-size: 26px; color: #c9ced8; } #stars button.on { color: #f5a400; }
}
</style>
<div class="tabs"><button class="tab on" data-tab="a">Info</button><button class="tab" data-tab="b">Price</button><button class="tab" data-tab="c">Map</button></div>
<section class="pane" id="a">All about it</section><section class="pane" id="b" hidden>₹500</section><section class="pane" id="c" hidden>Here</section>
<div class="acc"><button class="head">Question 1</button><p hidden>Answer 1</p><button class="head">Question 2</button><p hidden>Answer 2</p></div>
<input id="q" placeholder="Search"><ul id="res"><li>Mango</li><li>Banana</li><li>Orange</li><li>Mandarin</li></ul>
<textarea id="msg" maxlength="20"></textarea><small id="left"></small>
<button id="menu" aria-expanded="false">Menu</button><nav id="nav" hidden><a href="#1">One</a></nav>
<div id="stars"><button data-n="1">★</button><button data-n="2">★</button><button data-n="3">★</button><button data-n="4">★</button><button data-n="5">★</button></div>`, starter: '', solution: `const tabs = document.querySelectorAll('.tab');
for (const tab of tabs) {
  tab.addEventListener('click', () => {
    for (const t of tabs) t.classList.toggle('on', t === tab);
    for (const p of document.querySelectorAll('.pane'))
      p.hidden = p.id !== tab.dataset.tab;
  });
}`, test: `return jsx({"do":[["click","[data-tab=\\"b\\"]"],["x","[see('.tab.on'), [...document.querySelectorAll('.pane')].filter((p) => !p.hidden).map((p) => p.id)]"],["click","[data-tab=\\"c\\"]"],["x","[see('.tab.on'), [...document.querySelectorAll('.pane')].filter((p) => !p.hidden).map((p) => p.id)]"]]},["[\\"Price\\", [\\"b\\"]]","[\\"Map\\", [\\"c\\"]]"]);` } },
    { exercise: { task: { en: '**Accordion**: a click on a `.head` opens or closes the paragraph behind it. Only one is open at a time.', hi: '**Accordion**: `.head` par click uske baad ka paragraph khole/band kare. Ek waqt mein ek hi khula.' }, html: `<style data-cs>
@layer base {
  .tab, .head, #menu { padding: 10px 14px; border: 0; border-radius: 10px; background: #e6ebf5; font: inherit; }
  .tab.on { background: #23418f; color: white; }
  .pane { padding: 16px; } .head { display: block; width: 100%; margin-top: 6px; text-align: left; }
  #stars button { border: 0; background: none; font-size: 26px; color: #c9ced8; } #stars button.on { color: #f5a400; }
}
</style>
<div class="tabs"><button class="tab on" data-tab="a">Info</button><button class="tab" data-tab="b">Price</button><button class="tab" data-tab="c">Map</button></div>
<section class="pane" id="a">All about it</section><section class="pane" id="b" hidden>₹500</section><section class="pane" id="c" hidden>Here</section>
<div class="acc"><button class="head">Question 1</button><p hidden>Answer 1</p><button class="head">Question 2</button><p hidden>Answer 2</p></div>
<input id="q" placeholder="Search"><ul id="res"><li>Mango</li><li>Banana</li><li>Orange</li><li>Mandarin</li></ul>
<textarea id="msg" maxlength="20"></textarea><small id="left"></small>
<button id="menu" aria-expanded="false">Menu</button><nav id="nav" hidden><a href="#1">One</a></nav>
<div id="stars"><button data-n="1">★</button><button data-n="2">★</button><button data-n="3">★</button><button data-n="4">★</button><button data-n="5">★</button></div>`, starter: '', solution: `const heads = document.querySelectorAll('.head');
for (const head of heads) {
  head.addEventListener('click', () => {
    for (const h of heads) {
      const p = h.nextElementSibling;
      p.hidden = h === head ? !p.hidden : true;
    }
  });
}`, test: `return jsx({"do":[["click",".head:nth-of-type(1)"],["x","[...document.querySelectorAll('.acc p')].map((p) => p.hidden)"],["click",".head:nth-of-type(2)"],["x","[...document.querySelectorAll('.acc p')].map((p) => p.hidden)"],["click",".head:nth-of-type(2)"],["x","[...document.querySelectorAll('.acc p')].map((p) => p.hidden)"]]},["[false, true]","[true, false]","[true, true]"]);` } },
    { exercise: { task: { en: `**Live search**: while typing in \`#q\` only the fruits that contain the text stay visible (big and small don't matter).`, hi: '**Live search**: `#q` mein likhte waqt sirf text wale fruits dikhein (bada-chhota nahi).' }, html: `<style data-cs>
@layer base {
  .tab, .head, #menu { padding: 10px 14px; border: 0; border-radius: 10px; background: #e6ebf5; font: inherit; }
  .tab.on { background: #23418f; color: white; }
  .pane { padding: 16px; } .head { display: block; width: 100%; margin-top: 6px; text-align: left; }
  #stars button { border: 0; background: none; font-size: 26px; color: #c9ced8; } #stars button.on { color: #f5a400; }
}
</style>
<div class="tabs"><button class="tab on" data-tab="a">Info</button><button class="tab" data-tab="b">Price</button><button class="tab" data-tab="c">Map</button></div>
<section class="pane" id="a">All about it</section><section class="pane" id="b" hidden>₹500</section><section class="pane" id="c" hidden>Here</section>
<div class="acc"><button class="head">Question 1</button><p hidden>Answer 1</p><button class="head">Question 2</button><p hidden>Answer 2</p></div>
<input id="q" placeholder="Search"><ul id="res"><li>Mango</li><li>Banana</li><li>Orange</li><li>Mandarin</li></ul>
<textarea id="msg" maxlength="20"></textarea><small id="left"></small>
<button id="menu" aria-expanded="false">Menu</button><nav id="nav" hidden><a href="#1">One</a></nav>
<div id="stars"><button data-n="1">★</button><button data-n="2">★</button><button data-n="3">★</button><button data-n="4">★</button><button data-n="5">★</button></div>`, starter: '', solution: `const q = document.querySelector('#q');
q.addEventListener('input', () => {
  for (const li of document.querySelectorAll('#res li')) {
    li.hidden = !li.textContent
      .toLowerCase()
      .includes(q.value.trim().toLowerCase());
  }
});`, test: `return jsx({"do":[["input","#q","MAN"],["x","[...document.querySelectorAll('#res li')].filter((l) => !l.hidden).map((l) => l.textContent)"],["input","#q",""],["x","[...document.querySelectorAll('#res li')].filter((l) => !l.hidden).length"]]},["[\\"Mango\\", \\"Mandarin\\"]","4"]);` } },
    { exercise: { task: { en: '**Sign counter**: `#left` always shows `20 left`, from the start; below 5 it gets the class `few`.', hi: '**Sign counter**: `#left` shuru se `20 left` dikhaye; 5 se kam par class `few`.' }, html: `<style data-cs>
@layer base {
  .tab, .head, #menu { padding: 10px 14px; border: 0; border-radius: 10px; background: #e6ebf5; font: inherit; }
  .tab.on { background: #23418f; color: white; }
  .pane { padding: 16px; } .head { display: block; width: 100%; margin-top: 6px; text-align: left; }
  #stars button { border: 0; background: none; font-size: 26px; color: #c9ced8; } #stars button.on { color: #f5a400; }
}
</style>
<div class="tabs"><button class="tab on" data-tab="a">Info</button><button class="tab" data-tab="b">Price</button><button class="tab" data-tab="c">Map</button></div>
<section class="pane" id="a">All about it</section><section class="pane" id="b" hidden>₹500</section><section class="pane" id="c" hidden>Here</section>
<div class="acc"><button class="head">Question 1</button><p hidden>Answer 1</p><button class="head">Question 2</button><p hidden>Answer 2</p></div>
<input id="q" placeholder="Search"><ul id="res"><li>Mango</li><li>Banana</li><li>Orange</li><li>Mandarin</li></ul>
<textarea id="msg" maxlength="20"></textarea><small id="left"></small>
<button id="menu" aria-expanded="false">Menu</button><nav id="nav" hidden><a href="#1">One</a></nav>
<div id="stars"><button data-n="1">★</button><button data-n="2">★</button><button data-n="3">★</button><button data-n="4">★</button><button data-n="5">★</button></div>`, starter: '', solution: `const msg = document.querySelector('#msg');
const left = document.querySelector('#left');
function update() {
  const n = msg.maxLength - msg.value.length;
  left.textContent = \`\${n} left\`;
  left.classList.toggle('few', n < 5);
}
msg.addEventListener('input', update);
update();`, test: `return jsx({"do":[["see","#left"],["input","#msg","Hello"],["see","#left"],["input","#msg","A very long text"],["x","[see('#left'), document.querySelector('#left').className]"]]},["\\"20 left\\"","\\"15 left\\"","[\\"4 left\\", \\"few\\"]"]);` } },
    { exercise: { task: { en: '**Menu**: `#menu` opens and closes `#nav` and keeps `aria-expanded` right. `Escape` and a click anywhere else close it.', hi: '**Menu**: `#menu` `#nav` khole-band kare, `aria-expanded` sahi rahe. `Escape` aur kahin aur click band kare.' }, html: `<style data-cs>
@layer base {
  .tab, .head, #menu { padding: 10px 14px; border: 0; border-radius: 10px; background: #e6ebf5; font: inherit; }
  .tab.on { background: #23418f; color: white; }
  .pane { padding: 16px; } .head { display: block; width: 100%; margin-top: 6px; text-align: left; }
  #stars button { border: 0; background: none; font-size: 26px; color: #c9ced8; } #stars button.on { color: #f5a400; }
}
</style>
<div class="tabs"><button class="tab on" data-tab="a">Info</button><button class="tab" data-tab="b">Price</button><button class="tab" data-tab="c">Map</button></div>
<section class="pane" id="a">All about it</section><section class="pane" id="b" hidden>₹500</section><section class="pane" id="c" hidden>Here</section>
<div class="acc"><button class="head">Question 1</button><p hidden>Answer 1</p><button class="head">Question 2</button><p hidden>Answer 2</p></div>
<input id="q" placeholder="Search"><ul id="res"><li>Mango</li><li>Banana</li><li>Orange</li><li>Mandarin</li></ul>
<textarea id="msg" maxlength="20"></textarea><small id="left"></small>
<button id="menu" aria-expanded="false">Menu</button><nav id="nav" hidden><a href="#1">One</a></nav>
<div id="stars"><button data-n="1">★</button><button data-n="2">★</button><button data-n="3">★</button><button data-n="4">★</button><button data-n="5">★</button></div>`, starter: '', solution: `const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
function set(open) {
  nav.hidden = !open;
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => set(nav.hidden));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') set(false);
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('#menu, #nav')) set(false);
});`, test: `return jsx({"do":[["click","#menu"],["x","[document.querySelector('#nav').hidden, document.querySelector('#menu').getAttribute('aria-expanded')]"],["key","page","Escape"],["x","[document.querySelector('#nav').hidden, document.querySelector('#menu').getAttribute('aria-expanded')]"],["click","#menu"],["click","#q"],["x","document.querySelector('#nav').hidden"]]},["[false, \\"true\\"]","[true, \\"false\\"]","true"]);` } },
    { exercise: { task: { en: '**Stars**: a click on star 3 gives the first three the class `on` and sets `data-rating="3"` on `#stars`. A click on the same star again clears everything (`"0"`).', hi: '**Stars**: star 3 par click pehle teen ko `on` aur `#stars` par `data-rating="3"`. Same star par phir click sab saaf (`"0"`).' }, html: `<style data-cs>
@layer base {
  .tab, .head, #menu { padding: 10px 14px; border: 0; border-radius: 10px; background: #e6ebf5; font: inherit; }
  .tab.on { background: #23418f; color: white; }
  .pane { padding: 16px; } .head { display: block; width: 100%; margin-top: 6px; text-align: left; }
  #stars button { border: 0; background: none; font-size: 26px; color: #c9ced8; } #stars button.on { color: #f5a400; }
}
</style>
<div class="tabs"><button class="tab on" data-tab="a">Info</button><button class="tab" data-tab="b">Price</button><button class="tab" data-tab="c">Map</button></div>
<section class="pane" id="a">All about it</section><section class="pane" id="b" hidden>₹500</section><section class="pane" id="c" hidden>Here</section>
<div class="acc"><button class="head">Question 1</button><p hidden>Answer 1</p><button class="head">Question 2</button><p hidden>Answer 2</p></div>
<input id="q" placeholder="Search"><ul id="res"><li>Mango</li><li>Banana</li><li>Orange</li><li>Mandarin</li></ul>
<textarea id="msg" maxlength="20"></textarea><small id="left"></small>
<button id="menu" aria-expanded="false">Menu</button><nav id="nav" hidden><a href="#1">One</a></nav>
<div id="stars"><button data-n="1">★</button><button data-n="2">★</button><button data-n="3">★</button><button data-n="4">★</button><button data-n="5">★</button></div>`, starter: '', solution: `const stars = document.querySelector('#stars');
let rating = 0;
stars.addEventListener('click', (e) => {
  const n = Number(e.target.dataset.n);
  if (!n) return;
  rating = rating === n ? 0 : n;
  stars.dataset.rating = rating;
  for (const b of stars.children)
    b.classList.toggle('on', Number(b.dataset.n) <= rating);
});`, test: `return jsx({"do":[["click","[data-n=\\"3\\"]"],["x","[document.querySelectorAll('#stars .on').length, document.querySelector('#stars').dataset.rating]"],["click","[data-n=\\"5\\"]"],["x","document.querySelectorAll('#stars .on').length"],["click","[data-n=\\"5\\"]"],["x","[document.querySelectorAll('#stars .on').length, document.querySelector('#stars').dataset.rating]"]]},["[3, \\"3\\"]","5","[0, \\"0\\"]"]);` } },
    { exercise: { task: { en: '**Keyboard tabs**: with the focus on a tab, `ArrowRight` and `ArrowLeft` move the focus to the next or previous tab, in a ring.', hi: '**Keyboard tabs**: tab par focus ho toh `ArrowRight` aur `ArrowLeft` focus agle/pichhle tab par, ring mein.' }, html: `<style data-cs>
@layer base {
  .tab, .head, #menu { padding: 10px 14px; border: 0; border-radius: 10px; background: #e6ebf5; font: inherit; }
  .tab.on { background: #23418f; color: white; }
  .pane { padding: 16px; } .head { display: block; width: 100%; margin-top: 6px; text-align: left; }
  #stars button { border: 0; background: none; font-size: 26px; color: #c9ced8; } #stars button.on { color: #f5a400; }
}
</style>
<div class="tabs"><button class="tab on" data-tab="a">Info</button><button class="tab" data-tab="b">Price</button><button class="tab" data-tab="c">Map</button></div>
<section class="pane" id="a">All about it</section><section class="pane" id="b" hidden>₹500</section><section class="pane" id="c" hidden>Here</section>
<div class="acc"><button class="head">Question 1</button><p hidden>Answer 1</p><button class="head">Question 2</button><p hidden>Answer 2</p></div>
<input id="q" placeholder="Search"><ul id="res"><li>Mango</li><li>Banana</li><li>Orange</li><li>Mandarin</li></ul>
<textarea id="msg" maxlength="20"></textarea><small id="left"></small>
<button id="menu" aria-expanded="false">Menu</button><nav id="nav" hidden><a href="#1">One</a></nav>
<div id="stars"><button data-n="1">★</button><button data-n="2">★</button><button data-n="3">★</button><button data-n="4">★</button><button data-n="5">★</button></div>`, starter: '', solution: `const tabs = [...document.querySelectorAll('.tab')];
document.querySelector('.tabs').addEventListener('keydown', (e) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  const i = tabs.indexOf(document.activeElement);
  if (!step || i < 0) return;
  tabs[(i + step + tabs.length) % tabs.length].focus();
});`, test: 'return jsx({"do":[["focus","[data-tab=\\"a\\"]"],["key","[data-tab=\\"a\\"]","ArrowLeft"],["x","document.activeElement.textContent"],["key","[data-tab=\\"c\\"]","ArrowRight"],["x","document.activeElement.textContent"]]},["\\"Map\\"","\\"Info\\""]);' } },
  ],
};
