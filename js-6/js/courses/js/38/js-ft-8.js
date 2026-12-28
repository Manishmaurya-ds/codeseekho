export default {
  id: 'js-ft-8',
  title: { en: 'Test 8: the page', hi: 'Test 8: page' },
  blocks: [
    { en: 'Every task begins with the same fresh page.', hi: 'Har task usi taaze page se shuru.' },
    { exercise: { task: { en: 'Show in `#count` how many teas the menu has.', hi: '`#count` mein dikhao menu mein kitni teas.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 18px; background: #fbf7f0; color: #2b2118; }
  header { display: flex; align-items: center; gap: 12px; } h1 { font-size: 1.4rem; margin: 0; }
  #count { background: #b4532a; color: white; border-radius: 999px; padding: 2px 10px; }
  #menu { list-style: none; padding: 0; display: grid; gap: 8px; }
  #menu li { background: white; border: 1px solid #eadfce; border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  #menu li.best { border-color: #b4532a; } #menu li.gone { opacity: .4; text-decoration: line-through; }
  input, button { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #d8c9b2; } button { background: #2b2118; color: white; }
  body.dark { background: #1d1713; color: #f3e9dc; } body.dark #menu li { background: #2b2118; border-color: #4a3a2c; }
}
</style>
<header><h1>Tea house</h1><span id="count">0</span></header>
<ul id="menu">
  <li data-price="20">Masala tea</li>
  <li data-price="35">Ginger tea</li>
  <li data-price="60">Iced tea</li>
</ul>
<form id="new"><input name="tea" placeholder="Name" aria-label="Name"><input name="price" type="number" placeholder="Price" aria-label="Price"><button>Add</button></form>
<p id="note" hidden></p>
<button id="dark">Dark</button>`, starter: '', solution: `document.querySelector('#count').textContent =
  document.querySelectorAll('#menu li').length;`, test: 'return jsx({"do":[["see","#count"]]},["\\"3\\""]);' } },
    { exercise: { task: { en: 'Write the price behind each name: `Masala tea, ₹20` (from `data-price`).', hi: 'Har naam ke peeche price: `Masala tea, ₹20` (`data-price` se).' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 18px; background: #fbf7f0; color: #2b2118; }
  header { display: flex; align-items: center; gap: 12px; } h1 { font-size: 1.4rem; margin: 0; }
  #count { background: #b4532a; color: white; border-radius: 999px; padding: 2px 10px; }
  #menu { list-style: none; padding: 0; display: grid; gap: 8px; }
  #menu li { background: white; border: 1px solid #eadfce; border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  #menu li.best { border-color: #b4532a; } #menu li.gone { opacity: .4; text-decoration: line-through; }
  input, button { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #d8c9b2; } button { background: #2b2118; color: white; }
  body.dark { background: #1d1713; color: #f3e9dc; } body.dark #menu li { background: #2b2118; border-color: #4a3a2c; }
}
</style>
<header><h1>Tea house</h1><span id="count">0</span></header>
<ul id="menu">
  <li data-price="20">Masala tea</li>
  <li data-price="35">Ginger tea</li>
  <li data-price="60">Iced tea</li>
</ul>
<form id="new"><input name="tea" placeholder="Name" aria-label="Name"><input name="price" type="number" placeholder="Price" aria-label="Price"><button>Add</button></form>
<p id="note" hidden></p>
<button id="dark">Dark</button>`, starter: '', solution: `for (const li of document.querySelectorAll('#menu li'))
  li.textContent += \`, ₹\${li.dataset.price}\`;`, test: `return jsx({"do":[["x","[...document.querySelectorAll('#menu li')].map((li) => li.textContent)"]]},["[\\"Masala tea, ₹20\\", \\"Ginger tea, ₹35\\", \\"Iced tea, ₹60\\"]"]);` } },
    { exercise: { task: { en: 'Give the cheapest tea the class `best`, wherever it stands.', hi: 'Sabse sasti tea ko class `best`, kahin bhi ho.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 18px; background: #fbf7f0; color: #2b2118; }
  header { display: flex; align-items: center; gap: 12px; } h1 { font-size: 1.4rem; margin: 0; }
  #count { background: #b4532a; color: white; border-radius: 999px; padding: 2px 10px; }
  #menu { list-style: none; padding: 0; display: grid; gap: 8px; }
  #menu li { background: white; border: 1px solid #eadfce; border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  #menu li.best { border-color: #b4532a; } #menu li.gone { opacity: .4; text-decoration: line-through; }
  input, button { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #d8c9b2; } button { background: #2b2118; color: white; }
  body.dark { background: #1d1713; color: #f3e9dc; } body.dark #menu li { background: #2b2118; border-color: #4a3a2c; }
}
</style>
<header><h1>Tea house</h1><span id="count">0</span></header>
<ul id="menu">
  <li data-price="20">Masala tea</li>
  <li data-price="35">Ginger tea</li>
  <li data-price="60">Iced tea</li>
</ul>
<form id="new"><input name="tea" placeholder="Name" aria-label="Name"><input name="price" type="number" placeholder="Price" aria-label="Price"><button>Add</button></form>
<p id="note" hidden></p>
<button id="dark">Dark</button>`, starter: '', solution: `const items = [...document.querySelectorAll('#menu li')];
items
  .reduce((a, b) =>
    Number(b.dataset.price) < Number(a.dataset.price) ? b : a,
  )
  .classList.add('best');`, test: `return jsx({"do":[["x","[...document.querySelectorAll('.best')].map((x) => x.textContent)"]]},["[\\"Masala tea\\"]"]);` } },
    { exercise: { task: { en: 'Sort the menu by price, the most expensive first (move the existing elements, do not build new ones).', hi: 'Menu ko price se sort, sabse mehnga pehle (maujood elements hilao, naye mat banao).' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 18px; background: #fbf7f0; color: #2b2118; }
  header { display: flex; align-items: center; gap: 12px; } h1 { font-size: 1.4rem; margin: 0; }
  #count { background: #b4532a; color: white; border-radius: 999px; padding: 2px 10px; }
  #menu { list-style: none; padding: 0; display: grid; gap: 8px; }
  #menu li { background: white; border: 1px solid #eadfce; border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  #menu li.best { border-color: #b4532a; } #menu li.gone { opacity: .4; text-decoration: line-through; }
  input, button { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #d8c9b2; } button { background: #2b2118; color: white; }
  body.dark { background: #1d1713; color: #f3e9dc; } body.dark #menu li { background: #2b2118; border-color: #4a3a2c; }
}
</style>
<header><h1>Tea house</h1><span id="count">0</span></header>
<ul id="menu">
  <li data-price="20">Masala tea</li>
  <li data-price="35">Ginger tea</li>
  <li data-price="60">Iced tea</li>
</ul>
<form id="new"><input name="tea" placeholder="Name" aria-label="Name"><input name="price" type="number" placeholder="Price" aria-label="Price"><button>Add</button></form>
<p id="note" hidden></p>
<button id="dark">Dark</button>`, starter: '', solution: `const menu = document.querySelector('#menu');
menu.append(
  ...[...menu.children].sort((a, b) => b.dataset.price - a.dataset.price),
);`, test: `return jsx({"do":[["x","[...document.querySelectorAll('#menu li')].map((li) => li.dataset.price)"]],"src":[["!/innerHTML|createElement/","Move the elements","Elements hilao"]]},["[\\"60\\", \\"35\\", \\"20\\"]"]);` } },
    { exercise: { task: { en: 'A click on a tea switches the class `gone`; use **one** listener for all, new ones included.', hi: 'Tea par click class `gone` switch kare; sabke liye **ek** listener, naye samet.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 18px; background: #fbf7f0; color: #2b2118; }
  header { display: flex; align-items: center; gap: 12px; } h1 { font-size: 1.4rem; margin: 0; }
  #count { background: #b4532a; color: white; border-radius: 999px; padding: 2px 10px; }
  #menu { list-style: none; padding: 0; display: grid; gap: 8px; }
  #menu li { background: white; border: 1px solid #eadfce; border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  #menu li.best { border-color: #b4532a; } #menu li.gone { opacity: .4; text-decoration: line-through; }
  input, button { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #d8c9b2; } button { background: #2b2118; color: white; }
  body.dark { background: #1d1713; color: #f3e9dc; } body.dark #menu li { background: #2b2118; border-color: #4a3a2c; }
}
</style>
<header><h1>Tea house</h1><span id="count">0</span></header>
<ul id="menu">
  <li data-price="20">Masala tea</li>
  <li data-price="35">Ginger tea</li>
  <li data-price="60">Iced tea</li>
</ul>
<form id="new"><input name="tea" placeholder="Name" aria-label="Name"><input name="price" type="number" placeholder="Price" aria-label="Price"><button>Add</button></form>
<p id="note" hidden></p>
<button id="dark">Dark</button>`, starter: '', solution: `document.querySelector('#menu').addEventListener('click', (e) => {
  e.target.closest('li')?.classList.toggle('gone');
});`, test: `return jsx({"do":[["click","#menu li:nth-child(2)"],["x","document.querySelectorAll('.gone').length"],["click","#menu li:nth-child(2)"],["x","document.querySelectorAll('.gone').length"],["x","(() => { const li = document.createElement('li'); li.textContent = 'New'; document.querySelector('#menu').append(li); li.click(); return li.className; })()"]]},["1","0","\\"gone\\""]);` } },
    { exercise: { task: { en: 'The form adds a tea with `data-price` at the end of the list and empties itself; the page does not reload.', hi: 'Form list ke ant mein `data-price` wali tea jode aur khaali ho; page reload nahi.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 18px; background: #fbf7f0; color: #2b2118; }
  header { display: flex; align-items: center; gap: 12px; } h1 { font-size: 1.4rem; margin: 0; }
  #count { background: #b4532a; color: white; border-radius: 999px; padding: 2px 10px; }
  #menu { list-style: none; padding: 0; display: grid; gap: 8px; }
  #menu li { background: white; border: 1px solid #eadfce; border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  #menu li.best { border-color: #b4532a; } #menu li.gone { opacity: .4; text-decoration: line-through; }
  input, button { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #d8c9b2; } button { background: #2b2118; color: white; }
  body.dark { background: #1d1713; color: #f3e9dc; } body.dark #menu li { background: #2b2118; border-color: #4a3a2c; }
}
</style>
<header><h1>Tea house</h1><span id="count">0</span></header>
<ul id="menu">
  <li data-price="20">Masala tea</li>
  <li data-price="35">Ginger tea</li>
  <li data-price="60">Iced tea</li>
</ul>
<form id="new"><input name="tea" placeholder="Name" aria-label="Name"><input name="price" type="number" placeholder="Price" aria-label="Price"><button>Add</button></form>
<p id="note" hidden></p>
<button id="dark">Dark</button>`, starter: '', solution: `const form = document.querySelector('#new');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const li = document.createElement('li');
  li.textContent = form.elements.tea.value;
  li.dataset.price = form.elements.price.value;
  document.querySelector('#menu').append(li);
  form.reset();
});`, test: `return jsx({"do":[["input","[name=\\"tea\\"]","Lemon tea"],["input","[name=\\"price\\"]","40"],["click","#new button"],["x","(() => { const li = document.querySelector('#menu').lastElementChild; return [li.textContent, li.dataset.price, document.querySelector('[name=\\"tea\\"]').value]; })()"]]},["[\\"Lemon tea\\", \\"40\\", \\"\\"]"]);` } },
    { exercise: { task: { en: 'The form checks first: name at least 3 letters, price over 0. Otherwise nothing is added and `#note` appears with `Please check name and price`; at the next good entry it disappears.', hi: 'Form pehle check kare: naam kam se kam 3 letters, price 0 se zyada. Warna kuch na jude, `#note` dikhe `Please check name and price`; agli sahi entry par gayab.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 18px; background: #fbf7f0; color: #2b2118; }
  header { display: flex; align-items: center; gap: 12px; } h1 { font-size: 1.4rem; margin: 0; }
  #count { background: #b4532a; color: white; border-radius: 999px; padding: 2px 10px; }
  #menu { list-style: none; padding: 0; display: grid; gap: 8px; }
  #menu li { background: white; border: 1px solid #eadfce; border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  #menu li.best { border-color: #b4532a; } #menu li.gone { opacity: .4; text-decoration: line-through; }
  input, button { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #d8c9b2; } button { background: #2b2118; color: white; }
  body.dark { background: #1d1713; color: #f3e9dc; } body.dark #menu li { background: #2b2118; border-color: #4a3a2c; }
}
</style>
<header><h1>Tea house</h1><span id="count">0</span></header>
<ul id="menu">
  <li data-price="20">Masala tea</li>
  <li data-price="35">Ginger tea</li>
  <li data-price="60">Iced tea</li>
</ul>
<form id="new"><input name="tea" placeholder="Name" aria-label="Name"><input name="price" type="number" placeholder="Price" aria-label="Price"><button>Add</button></form>
<p id="note" hidden></p>
<button id="dark">Dark</button>`, starter: '', solution: `const form = document.querySelector('#new');
const note = document.querySelector('#note');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.elements.tea.value.trim();
  const price = Number(form.elements.price.value);
  const ok = name.length >= 3 && price > 0;
  note.hidden = ok;
  note.textContent = ok ? '' : 'Please check name and price';
  if (!ok) return;
  const li = document.createElement('li');
  li.textContent = name;
  li.dataset.price = price;
  document.querySelector('#menu').append(li);
});`, test: `return jsx({"do":[["input","[name=\\"tea\\"]","ab"],["input","[name=\\"price\\"]","5"],["click","#new button"],["x","[document.querySelectorAll('#menu li').length, document.querySelector('#note').hidden, see('#note')]"],["input","[name=\\"tea\\"]","Green tea"],["click","#new button"],["x","[document.querySelectorAll('#menu li').length, document.querySelector('#note').hidden]"]]},["[3, false, \\"Please check name and price\\"]","[4, true]"]);` } },
    { exercise: { task: { en: '`#dark` switches the class `dark` on `body`, its text changes between `Dark` and `Light`, and the choice is stored under `theme` (`dark` / `light`).', hi: '`#dark` `body` par class `dark` switch kare, text `Dark` / `Light`, choice `theme` mein save (`dark` / `light`).' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 18px; background: #fbf7f0; color: #2b2118; }
  header { display: flex; align-items: center; gap: 12px; } h1 { font-size: 1.4rem; margin: 0; }
  #count { background: #b4532a; color: white; border-radius: 999px; padding: 2px 10px; }
  #menu { list-style: none; padding: 0; display: grid; gap: 8px; }
  #menu li { background: white; border: 1px solid #eadfce; border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  #menu li.best { border-color: #b4532a; } #menu li.gone { opacity: .4; text-decoration: line-through; }
  input, button { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #d8c9b2; } button { background: #2b2118; color: white; }
  body.dark { background: #1d1713; color: #f3e9dc; } body.dark #menu li { background: #2b2118; border-color: #4a3a2c; }
}
</style>
<header><h1>Tea house</h1><span id="count">0</span></header>
<ul id="menu">
  <li data-price="20">Masala tea</li>
  <li data-price="35">Ginger tea</li>
  <li data-price="60">Iced tea</li>
</ul>
<form id="new"><input name="tea" placeholder="Name" aria-label="Name"><input name="price" type="number" placeholder="Price" aria-label="Price"><button>Add</button></form>
<p id="note" hidden></p>
<button id="dark">Dark</button>`, starter: '', solution: `const button = document.querySelector('#dark');
button.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  button.textContent = dark ? 'Light' : 'Dark';
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});`, test: `return jsx({"do":[["click","#dark"],["x","[document.body.className, see('#dark'), localStorage.getItem('theme')]"],["click","#dark"],["x","[document.body.className, see('#dark'), localStorage.getItem('theme')]"]]},["[\\"dark\\", \\"Light\\", \\"dark\\"]","[\\"\\", \\"Dark\\", \\"light\\"]"]);` } },
    { exercise: { task: { en: 'The menu can be used with the keyboard: each tea gets `tabindex="0"` and `role="button"`; `Enter` and the space key do the same as a click (class `gone`).', hi: 'Menu keyboard se: har tea ko `tabindex="0"`, `role="button"`; `Enter` aur space click jaisa (class `gone`).' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 18px; background: #fbf7f0; color: #2b2118; }
  header { display: flex; align-items: center; gap: 12px; } h1 { font-size: 1.4rem; margin: 0; }
  #count { background: #b4532a; color: white; border-radius: 999px; padding: 2px 10px; }
  #menu { list-style: none; padding: 0; display: grid; gap: 8px; }
  #menu li { background: white; border: 1px solid #eadfce; border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  #menu li.best { border-color: #b4532a; } #menu li.gone { opacity: .4; text-decoration: line-through; }
  input, button { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #d8c9b2; } button { background: #2b2118; color: white; }
  body.dark { background: #1d1713; color: #f3e9dc; } body.dark #menu li { background: #2b2118; border-color: #4a3a2c; }
}
</style>
<header><h1>Tea house</h1><span id="count">0</span></header>
<ul id="menu">
  <li data-price="20">Masala tea</li>
  <li data-price="35">Ginger tea</li>
  <li data-price="60">Iced tea</li>
</ul>
<form id="new"><input name="tea" placeholder="Name" aria-label="Name"><input name="price" type="number" placeholder="Price" aria-label="Price"><button>Add</button></form>
<p id="note" hidden></p>
<button id="dark">Dark</button>`, starter: '', solution: `const menu = document.querySelector('#menu');
for (const li of menu.children) {
  li.tabIndex = 0;
  li.setAttribute('role', 'button');
}
const toggle = (li) => li?.classList.toggle('gone');
menu.addEventListener('click', (e) => toggle(e.target.closest('li')));
menu.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  e.preventDefault();
  toggle(e.target.closest('li'));
});`, test: `return jsx({"do":[["key","#menu li","Enter"],["x","document.querySelectorAll('.gone').length"],["click","#menu li"],["x","[document.querySelectorAll('.gone').length, document.querySelector('#menu li').getAttribute('role'), document.querySelector('#menu li').tabIndex]"]]},["1","[0, \\"button\\", 0]"]);` } },
    { exercise: { task: { en: 'Build a table out of the menu and put it in place of the list: `<table id="t">` with a head row `Tea`, `Price` and one row per tea (use `insertRow` or `createElement`, no `innerHTML`).', hi: 'Menu se table banao, list ki jagah: `<table id="t">`, head row `Tea`, `Price`, har tea ki ek row (`insertRow` ya `createElement`, `innerHTML` nahi).' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 18px; background: #fbf7f0; color: #2b2118; }
  header { display: flex; align-items: center; gap: 12px; } h1 { font-size: 1.4rem; margin: 0; }
  #count { background: #b4532a; color: white; border-radius: 999px; padding: 2px 10px; }
  #menu { list-style: none; padding: 0; display: grid; gap: 8px; }
  #menu li { background: white; border: 1px solid #eadfce; border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  #menu li.best { border-color: #b4532a; } #menu li.gone { opacity: .4; text-decoration: line-through; }
  input, button { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #d8c9b2; } button { background: #2b2118; color: white; }
  body.dark { background: #1d1713; color: #f3e9dc; } body.dark #menu li { background: #2b2118; border-color: #4a3a2c; }
}
</style>
<header><h1>Tea house</h1><span id="count">0</span></header>
<ul id="menu">
  <li data-price="20">Masala tea</li>
  <li data-price="35">Ginger tea</li>
  <li data-price="60">Iced tea</li>
</ul>
<form id="new"><input name="tea" placeholder="Name" aria-label="Name"><input name="price" type="number" placeholder="Price" aria-label="Price"><button>Add</button></form>
<p id="note" hidden></p>
<button id="dark">Dark</button>`, starter: '', solution: `const menu = document.querySelector('#menu');
const table = document.createElement('table');
table.id = 't';
const head = table.createTHead().insertRow();
for (const text of ['Tea', 'Price']) {
  const th = document.createElement('th');
  th.textContent = text;
  head.append(th);
}
const body = table.createTBody();
for (const li of menu.children) {
  const row = body.insertRow();
  row.insertCell().textContent = li.textContent;
  row.insertCell().textContent = li.dataset.price;
}
menu.replaceWith(table);`, test: `return jsx({"do":[["x","[document.querySelector('#menu'), [...document.querySelectorAll('#t tr')].map((r) => [...r.children].map((c) => c.textContent).join(' / '))]"]],"src":[["!/innerHTML/","Without \`innerHTML\`","Bina \`innerHTML\`"]]},["[null, [\\"Tea / Price\\", \\"Masala tea / 20\\", \\"Ginger tea / 35\\", \\"Iced tea / 60\\"]]"]);` } },
    { exercise: { task: { en: '`#count` always shows the number of teas, also when other code adds or removes some later: use a `MutationObserver`.', hi: '`#count` hamesha teas ki ginti dikhaye, baad mein doosra code jode ya hataye tab bhi: `MutationObserver`.' }, html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; padding: 18px; background: #fbf7f0; color: #2b2118; }
  header { display: flex; align-items: center; gap: 12px; } h1 { font-size: 1.4rem; margin: 0; }
  #count { background: #b4532a; color: white; border-radius: 999px; padding: 2px 10px; }
  #menu { list-style: none; padding: 0; display: grid; gap: 8px; }
  #menu li { background: white; border: 1px solid #eadfce; border-radius: 12px; padding: 12px 14px; cursor: pointer; }
  #menu li.best { border-color: #b4532a; } #menu li.gone { opacity: .4; text-decoration: line-through; }
  input, button { font: inherit; padding: 8px 12px; border-radius: 10px; border: 1px solid #d8c9b2; } button { background: #2b2118; color: white; }
  body.dark { background: #1d1713; color: #f3e9dc; } body.dark #menu li { background: #2b2118; border-color: #4a3a2c; }
}
</style>
<header><h1>Tea house</h1><span id="count">0</span></header>
<ul id="menu">
  <li data-price="20">Masala tea</li>
  <li data-price="35">Ginger tea</li>
  <li data-price="60">Iced tea</li>
</ul>
<form id="new"><input name="tea" placeholder="Name" aria-label="Name"><input name="price" type="number" placeholder="Price" aria-label="Price"><button>Add</button></form>
<p id="note" hidden></p>
<button id="dark">Dark</button>`, starter: '', solution: `const menu = document.querySelector('#menu');
const show = () => {
  document.querySelector('#count').textContent = menu.children.length;
};
new MutationObserver(show).observe(menu, { childList: true });
show();`, test: `return jsx({"do":[["see","#count"],["x","(async () => { document.querySelector('#menu').firstElementChild.remove(); await new Promise((r) => setTimeout(r, 20)); return see('#count'); })()"]]},["\\"3\\"","\\"2\\""]);` } },
  ],
};
