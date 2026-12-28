export default {
  id: 'js-pj-shop-3',
  title: { en: 'Online shops: tickets, licences and combos', hi: 'Online shops: tickets, licences aur combos' },
  blocks: [
    { h: { en: 'Grocery delivery', hi: 'Kirana delivery' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: delivery costs 40 and is free from 499; a cart below 99 pays 20 more; an empty cart costs 0.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: delivery 40, 499 se free; 99 se kam par 20 aur; khaali cart 0.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Grocery delivery</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rice 5 kg', price: 420, pic: 'sacks' },
  { id: 2, name: 'Tea 250 g', price: 140, pic: 'cup' },
  { id: 3, name: 'Coffee beans', price: 95, pic: 'beans' },
  { id: 4, name: 'Berries', price: 240, pic: 'blueberry' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rice 5 kg', price: 420, pic: 'sacks' },
  { id: 2, name: 'Tea 250 g', price: 140, pic: 'cup' },
  { id: 3, name: 'Coffee beans', price: 95, pic: 'beans' },
  { id: 4, name: 'Berries', price: 240, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  if (!sum) return 0;
  return sum + (sum >= 499 ? 0 : 40) + (sum < 99 ? 20 : 0);
}`, test: 'return jsx({"do":[["x","total({ 3: 1 })"],["x","total({ 2: 1 })"],["x","total({ 1: 1, 3: 1 })"],["x","total({})"]]},["155","180","515","0"]);' } },
    { exercise: { task: { en: '**Step 2.** Build the products with **one** template text and `innerHTML`: `<article data-id="1"><img src="photos/….jpg" alt="name"><h3>name</h3><p>₹90</p><button>Add</button></article>` (the data are our own, so this is safe).', hi: '**Step 2.** Products **ek** template text aur `innerHTML` se: `<article data-id="1"><img src="photos/….jpg" alt="naam"><h3>naam</h3><p>₹90</p><button>Add</button></article>` (data apna hai, isliye safe).' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Grocery delivery</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rice 5 kg', price: 420, pic: 'sacks' },
  { id: 2, name: 'Tea 250 g', price: 140, pic: 'cup' },
  { id: 3, name: 'Coffee beans', price: 95, pic: 'beans' },
  { id: 4, name: 'Berries', price: 240, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  if (!sum) return 0;
  return sum + (sum >= 499 ? 0 : 40) + (sum < 99 ? 20 : 0);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rice 5 kg', price: 420, pic: 'sacks' },
  { id: 2, name: 'Tea 250 g', price: 140, pic: 'cup' },
  { id: 3, name: 'Coffee beans', price: 95, pic: 'beans' },
  { id: 4, name: 'Berries', price: 240, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  if (!sum) return 0;
  return sum + (sum >= 499 ? 0 : 40) + (sum < 99 ? 20 : 0);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Rice 5 kg\\", \\"Tea 250 g\\", \\"Coffee beans\\", \\"Berries\\"], [\\"₹420\\", \\"₹140\\", \\"₹95\\", \\"₹240\\"], \\"photos/sacks.jpg\\", \\"Rice 5 kg\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Grocery delivery</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rice 5 kg', price: 420, pic: 'sacks' },
  { id: 2, name: 'Tea 250 g', price: 140, pic: 'cup' },
  { id: 3, name: 'Coffee beans', price: 95, pic: 'beans' },
  { id: 4, name: 'Berries', price: 240, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  if (!sum) return 0;
  return sum + (sum >= 499 ? 0 : 40) + (sum < 99 ? 20 : 0);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rice 5 kg', price: 420, pic: 'sacks' },
  { id: 2, name: 'Tea 250 g', price: 140, pic: 'cup' },
  { id: 3, name: 'Coffee beans', price: 95, pic: 'beans' },
  { id: 4, name: 'Berries', price: 240, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  if (!sum) return 0;
  return sum + (sum >= 499 ? 0 : 40) + (sum < 99 ? 20 : 0);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

let render = function () {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
};
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Rice 5 kg − 1 +\\", \\"Tea 250 g − 2 +\\"], \\"To pay: ₹700\\"]","[\\"2\\", \\"Tea 250 g − 2 +\\", \\"To pay: ₹320\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** The smallest order is ₹100 (value of `total`). Below that `#order` is `disabled` and says `₹20 more to order`; otherwise it says `Order now`. With an empty cart: `Order now`, but disabled. It must follow each change. (`render` is a variable here: keep the old function, then put a new one that calls it first.)', hi: '**Step 4.** Sabse chhota order ₹100 (`total` ki value). Usse kam par `#order` `disabled`, likha `₹20 more to order`; warna `Order now`. Khaali cart: `Order now` par disabled. Har change ke saath badle. (`render` yahan variable hai: purana function rakho, naya daalo jo pehle use bulaye.)' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Grocery delivery</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rice 5 kg', price: 420, pic: 'sacks' },
  { id: 2, name: 'Tea 250 g', price: 140, pic: 'cup' },
  { id: 3, name: 'Coffee beans', price: 95, pic: 'beans' },
  { id: 4, name: 'Berries', price: 240, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  if (!sum) return 0;
  return sum + (sum >= 499 ? 0 : 40) + (sum < 99 ? 20 : 0);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

let render = function () {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
};
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rice 5 kg', price: 420, pic: 'sacks' },
  { id: 2, name: 'Tea 250 g', price: 140, pic: 'cup' },
  { id: 3, name: 'Coffee beans', price: 95, pic: 'beans' },
  { id: 4, name: 'Berries', price: 240, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  if (!sum) return 0;
  return sum + (sum >= 499 ? 0 : 40) + (sum < 99 ? 20 : 0);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

let render = function () {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
};
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();

const plain = render;
render = function () {
  plain();
  const missing = 100 - total(cart);
  const empty = !Object.keys(cart).length;
  $('#order').disabled = empty || missing > 0;
  $('#order').textContent =
    !empty && missing > 0 ? \`₹\${missing} more to order\` : 'Order now';
};
render();`, test: `return jsx({"do":[["x","[see('#order'), document.querySelector('#order').disabled]"],["click","#shop article:nth-of-type(1) button"],["x","[see('#order'), document.querySelector('#order').disabled]"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["x","[see('#order'), document.querySelector('#order').disabled]"],["click","#lines .less"],["x","see('#order')"]]},["[\\"Order now\\", true]","[\\"Order now\\", false]","[\\"Order now\\", false]","\\"Order now\\""]);` } },
    { h: { en: 'Camera hire', hi: 'Camera kiraya' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: the cart counts days; days 1–3 at the full price, 4–7 at 70 %, all later ones at 50 %.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: cart din ginta hai; din 1–3 poori price, 4–7 70 %, baad ke 50 %.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Camera hire</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Film camera', price: 600, pic: 'cameras' },
  { id: 2, name: 'Studio kit', price: 1500, pic: 'workspace' },
  { id: 3, name: 'Tool box', price: 150, pic: 'tools' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Film camera', price: 600, pic: 'cameras' },
  { id: 2, name: 'Studio kit', price: 1500, pic: 'workspace' },
  { id: 3, name: 'Tool box', price: 150, pic: 'tools' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const days = cart[p.id] ?? 0;
    const full = Math.min(days, 3);
    const middle = Math.min(Math.max(days - 3, 0), 4);
    const rest = Math.max(days - 7, 0);
    return s + p.price * (full + middle * 0.7 + rest * 0.5);
  }, 0);
}`, test: 'return jsx({"do":[["x","total({ 1: 3 })"],["x","total({ 1: 5 })"],["x","total({ 2: 10, 3: 10 })"]]},["1800","2640","12045"]);' } },
    { exercise: { task: { en: '**Step 2.** Write a helper `make(tag, props, ...children)` that builds an element, and with it the products: `article` (with `data-id`) of `img` (`photos/….jpg`, `alt` = name), `h3`, `p` (`₹90`) and `button` (`Add`).', hi: '**Step 2.** Helper `make(tag, props, ...children)` likho jo element banaye, usse products: `article` (`data-id` ke saath) mein `img` (`photos/….jpg`, `alt` = naam), `h3`, `p` (`₹90`) aur `button` (`Add`).' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Camera hire</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Film camera', price: 600, pic: 'cameras' },
  { id: 2, name: 'Studio kit', price: 1500, pic: 'workspace' },
  { id: 3, name: 'Tool box', price: 150, pic: 'tools' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const days = cart[p.id] ?? 0;
    const full = Math.min(days, 3);
    const middle = Math.min(Math.max(days - 3, 0), 4);
    const rest = Math.max(days - 7, 0);
    return s + p.price * (full + middle * 0.7 + rest * 0.5);
  }, 0);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Film camera', price: 600, pic: 'cameras' },
  { id: 2, name: 'Studio kit', price: 1500, pic: 'workspace' },
  { id: 3, name: 'Tool box', price: 150, pic: 'tools' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const days = cart[p.id] ?? 0;
    const full = Math.min(days, 3);
    const middle = Math.min(Math.max(days - 3, 0), 4);
    const rest = Math.max(days - 7, 0);
    return s + p.price * (full + middle * 0.7 + rest * 0.5);
  }, 0);
}

function make(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
for (const p of PRODUCTS) {
  const card = make(
    'article',
    {},
    make('img', { src: \`photos/\${p.pic}.jpg\`, alt: p.name }),
    make('h3', { textContent: p.name }),
    make('p', { textContent: \`₹\${p.price}\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Film camera\\", \\"Studio kit\\", \\"Tool box\\"], [\\"₹600\\", \\"₹1500\\", \\"₹150\\"], \\"photos/cameras.jpg\\", \\"Film camera\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Camera hire</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Film camera', price: 600, pic: 'cameras' },
  { id: 2, name: 'Studio kit', price: 1500, pic: 'workspace' },
  { id: 3, name: 'Tool box', price: 150, pic: 'tools' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const days = cart[p.id] ?? 0;
    const full = Math.min(days, 3);
    const middle = Math.min(Math.max(days - 3, 0), 4);
    const rest = Math.max(days - 7, 0);
    return s + p.price * (full + middle * 0.7 + rest * 0.5);
  }, 0);
}

function make(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
for (const p of PRODUCTS) {
  const card = make(
    'article',
    {},
    make('img', { src: \`photos/\${p.pic}.jpg\`, alt: p.name }),
    make('h3', { textContent: p.name }),
    make('p', { textContent: \`₹\${p.price}\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Film camera', price: 600, pic: 'cameras' },
  { id: 2, name: 'Studio kit', price: 1500, pic: 'workspace' },
  { id: 3, name: 'Tool box', price: 150, pic: 'tools' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const days = cart[p.id] ?? 0;
    const full = Math.min(days, 3);
    const middle = Math.min(Math.max(days - 3, 0), 4);
    const rest = Math.max(days - 7, 0);
    return s + p.price * (full + middle * 0.7 + rest * 0.5);
  }, 0);
}

function make(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
for (const p of PRODUCTS) {
  const card = make(
    'article',
    {},
    make('img', { src: \`photos/\${p.pic}.jpg\`, alt: p.name }),
    make('h3', { textContent: p.name }),
    make('p', { textContent: \`₹\${p.price}\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

let render = function () {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
};
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Film camera − 1 +\\", \\"Studio kit − 2 +\\"], \\"To pay: ₹3600\\"]","[\\"2\\", \\"Studio kit − 2 +\\", \\"To pay: ₹3000\\"]"]);` } },
    { exercise: { task: { en: `**Step 4.** There are only 14 of each: when 14 are in the cart, the \`Add\` button of this product is \`disabled\` and says \`That's all\`, and \`+\` in the cart is \`disabled\` too. Taking one out brings both back. (\`render\` is a variable here: keep the old function, then put a new one that calls it first.)`, hi: `**Step 4.** Har cheez ki sirf 14: cart mein 14 hote hi us product ka \`Add\` \`disabled\`, likha \`That's all\`, aur cart ka \`+\` bhi \`disabled\`. Ek nikaalo toh dono wapas. (\`render\` yahan variable hai: purana function rakho, naya daalo jo pehle use bulaye.)` }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Camera hire</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Film camera', price: 600, pic: 'cameras' },
  { id: 2, name: 'Studio kit', price: 1500, pic: 'workspace' },
  { id: 3, name: 'Tool box', price: 150, pic: 'tools' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const days = cart[p.id] ?? 0;
    const full = Math.min(days, 3);
    const middle = Math.min(Math.max(days - 3, 0), 4);
    const rest = Math.max(days - 7, 0);
    return s + p.price * (full + middle * 0.7 + rest * 0.5);
  }, 0);
}

function make(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
for (const p of PRODUCTS) {
  const card = make(
    'article',
    {},
    make('img', { src: \`photos/\${p.pic}.jpg\`, alt: p.name }),
    make('h3', { textContent: p.name }),
    make('p', { textContent: \`₹\${p.price}\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

let render = function () {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
};
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Film camera', price: 600, pic: 'cameras' },
  { id: 2, name: 'Studio kit', price: 1500, pic: 'workspace' },
  { id: 3, name: 'Tool box', price: 150, pic: 'tools' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const days = cart[p.id] ?? 0;
    const full = Math.min(days, 3);
    const middle = Math.min(Math.max(days - 3, 0), 4);
    const rest = Math.max(days - 7, 0);
    return s + p.price * (full + middle * 0.7 + rest * 0.5);
  }, 0);
}

function make(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
for (const p of PRODUCTS) {
  const card = make(
    'article',
    {},
    make('img', { src: \`photos/\${p.pic}.jpg\`, alt: p.name }),
    make('h3', { textContent: p.name }),
    make('p', { textContent: \`₹\${p.price}\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

let render = function () {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
};
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();

const plain = render;
render = function () {
  plain();
  for (const p of PRODUCTS) {
    const full = (cart[p.id] ?? 0) >= 14;
    const add = $(\`#shop [data-id="\${p.id}"] button\`);
    add.disabled = full;
    add.textContent = full ? "That's all" : 'Add';
    const more = $(\`#lines [data-id="\${p.id}"] .more\`);
    if (more) more.disabled = full;
  }
};
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["x","[see('#shop button'), document.querySelector('#lines .more').disabled, see('#count')]"],["click","#lines .less"],["x","[see('#shop button'), document.querySelector('#lines .more').disabled, see('#count')]"]]},["[[\\"That's all\\", \\"Add\\", \\"Add\\"], true, \\"14\\"]","[[\\"Add\\", \\"Add\\", \\"Add\\"], false, \\"13\\"]"]);` } },
    { h: { en: 'Museum tickets', hi: 'Museum ke tickets' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: a family ticket (2 adults and 2 children) costs 900: use as many as possible.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: family ticket (2 adults aur 2 children) 900: jitne ho sakein utne lo.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Museum tickets</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Adult', price: 400, pic: 'villa' },
  { id: 2, name: 'Child', price: 150, pic: 'shapes' },
  { id: 3, name: 'Student', price: 200, pic: 'pencil' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Adult', price: 400, pic: 'villa' },
  { id: 2, name: 'Child', price: 150, pic: 'shapes' },
  { id: 3, name: 'Student', price: 200, pic: 'pencil' },
];
let cart = {};

function total(cart) {
  const [a, c, s] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const family = Math.min(Math.floor(a / 2), Math.floor(c / 2));
  return (
    family * 900 + (a - 2 * family) * 400 + (c - 2 * family) * 150 + s * 200
  );
}`, test: 'return jsx({"do":[["x","total({ 1: 2, 2: 2 })"],["x","total({ 1: 5, 2: 3, 3: 1 })"],["x","total({ 1: 1, 2: 4 })"]]},["900","2450","1000"]);' } },
    { exercise: { task: { en: '**Step 2.** Copy the `<template id="card">` for each product (`cloneNode(true)`) and fill picture (`photos/….jpg`, `alt` = name), name and price (`₹90`).', hi: '**Step 2.** Har product ke liye `<template id="card">` copy karo (`cloneNode(true)`), photo (`photos/….jpg`, `alt` = naam), naam aur price (`₹90`) bharo.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Museum tickets</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Adult', price: 400, pic: 'villa' },
  { id: 2, name: 'Child', price: 150, pic: 'shapes' },
  { id: 3, name: 'Student', price: 200, pic: 'pencil' },
];
let cart = {};

function total(cart) {
  const [a, c, s] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const family = Math.min(Math.floor(a / 2), Math.floor(c / 2));
  return (
    family * 900 + (a - 2 * family) * 400 + (c - 2 * family) * 150 + s * 200
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Adult', price: 400, pic: 'villa' },
  { id: 2, name: 'Child', price: 150, pic: 'shapes' },
  { id: 3, name: 'Student', price: 200, pic: 'pencil' },
];
let cart = {};

function total(cart) {
  const [a, c, s] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const family = Math.min(Math.floor(a / 2), Math.floor(c / 2));
  return (
    family * 900 + (a - 2 * family) * 400 + (c - 2 * family) * 150 + s * 200
  );
}

for (const p of PRODUCTS) {
  const card = $('#card').content.firstElementChild.cloneNode(true);
  card.dataset.id = p.id;
  Object.assign(card.querySelector('img'), {
    src: \`photos/\${p.pic}.jpg\`,
    alt: p.name,
  });
  card.querySelector('h3').textContent = p.name;
  card.querySelector('p').textContent = \`₹\${p.price}\`;
  $('#shop').append(card);
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Adult\\", \\"Child\\", \\"Student\\"], [\\"₹400\\", \\"₹150\\", \\"₹200\\"], \\"photos/villa.jpg\\", \\"Adult\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Museum tickets</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Adult', price: 400, pic: 'villa' },
  { id: 2, name: 'Child', price: 150, pic: 'shapes' },
  { id: 3, name: 'Student', price: 200, pic: 'pencil' },
];
let cart = {};

function total(cart) {
  const [a, c, s] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const family = Math.min(Math.floor(a / 2), Math.floor(c / 2));
  return (
    family * 900 + (a - 2 * family) * 400 + (c - 2 * family) * 150 + s * 200
  );
}

for (const p of PRODUCTS) {
  const card = $('#card').content.firstElementChild.cloneNode(true);
  card.dataset.id = p.id;
  Object.assign(card.querySelector('img'), {
    src: \`photos/\${p.pic}.jpg\`,
    alt: p.name,
  });
  card.querySelector('h3').textContent = p.name;
  card.querySelector('p').textContent = \`₹\${p.price}\`;
  $('#shop').append(card);
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Adult', price: 400, pic: 'villa' },
  { id: 2, name: 'Child', price: 150, pic: 'shapes' },
  { id: 3, name: 'Student', price: 200, pic: 'pencil' },
];
let cart = {};

function total(cart) {
  const [a, c, s] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const family = Math.min(Math.floor(a / 2), Math.floor(c / 2));
  return (
    family * 900 + (a - 2 * family) * 400 + (c - 2 * family) * 150 + s * 200
  );
}

for (const p of PRODUCTS) {
  const card = $('#card').content.firstElementChild.cloneNode(true);
  card.dataset.id = p.id;
  Object.assign(card.querySelector('img'), {
    src: \`photos/\${p.pic}.jpg\`,
    alt: p.name,
  });
  card.querySelector('h3').textContent = p.name;
  card.querySelector('p').textContent = \`₹\${p.price}\`;
  $('#shop').append(card);
}

let payText = () => \`To pay: ₹\${total(cart)}\`;
function render() {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = payText();
}
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Adult − 1 +\\", \\"Child − 2 +\\"], \\"To pay: ₹700\\"]","[\\"2\\", \\"Child − 2 +\\", \\"To pay: ₹300\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** In step 3 `payText()` makes the text of `#sum`; replace it. The field `#coupon`: with `ART5` (any case, spaces around it do not matter) `#sum` shows 5 % less, rounded: `To pay: ₹90 (ART5)`. Any other text changes nothing. It works while typing.', hi: '**Step 4.** Step 3 mein `payText()` `#sum` ka text banata hai; use badlo. Field `#coupon`: `ART5` (koi bhi case, aas-paas spaces chalein) par `#sum` 5 % kam, round: `To pay: ₹90 (ART5)`. Baaki text se kuch nahi. Likhte waqt hi chale.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Museum tickets</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Adult', price: 400, pic: 'villa' },
  { id: 2, name: 'Child', price: 150, pic: 'shapes' },
  { id: 3, name: 'Student', price: 200, pic: 'pencil' },
];
let cart = {};

function total(cart) {
  const [a, c, s] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const family = Math.min(Math.floor(a / 2), Math.floor(c / 2));
  return (
    family * 900 + (a - 2 * family) * 400 + (c - 2 * family) * 150 + s * 200
  );
}

for (const p of PRODUCTS) {
  const card = $('#card').content.firstElementChild.cloneNode(true);
  card.dataset.id = p.id;
  Object.assign(card.querySelector('img'), {
    src: \`photos/\${p.pic}.jpg\`,
    alt: p.name,
  });
  card.querySelector('h3').textContent = p.name;
  card.querySelector('p').textContent = \`₹\${p.price}\`;
  $('#shop').append(card);
}

let payText = () => \`To pay: ₹\${total(cart)}\`;
function render() {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = payText();
}
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Adult', price: 400, pic: 'villa' },
  { id: 2, name: 'Child', price: 150, pic: 'shapes' },
  { id: 3, name: 'Student', price: 200, pic: 'pencil' },
];
let cart = {};

function total(cart) {
  const [a, c, s] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const family = Math.min(Math.floor(a / 2), Math.floor(c / 2));
  return (
    family * 900 + (a - 2 * family) * 400 + (c - 2 * family) * 150 + s * 200
  );
}

for (const p of PRODUCTS) {
  const card = $('#card').content.firstElementChild.cloneNode(true);
  card.dataset.id = p.id;
  Object.assign(card.querySelector('img'), {
    src: \`photos/\${p.pic}.jpg\`,
    alt: p.name,
  });
  card.querySelector('h3').textContent = p.name;
  card.querySelector('p').textContent = \`₹\${p.price}\`;
  $('#shop').append(card);
}

let payText = () => \`To pay: ₹\${total(cart)}\`;
function render() {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = payText();
}
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();

payText = () => {
  const ok = $('#coupon').value.trim().toUpperCase() === 'ART5';
  const pay = total(cart);
  return ok
    ? \`To pay: ₹\${Math.round(pay * 0.95)} (ART5)\`
    : \`To pay: ₹\${pay}\`;
};
$('#coupon').addEventListener('input', render);
render();`, test: 'return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["input","#coupon","art5 "],["see","#sum"],["input","#coupon","FREE"],["see","#sum"]]},["\\"To pay: ₹143 (ART5)\\"","\\"To pay: ₹150\\""]);' } },
    { h: { en: 'Breakfast counter', hi: 'Breakfast counter' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: something to eat together with a coffee is a combo and saves 40 (each coffee only once).', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: khaane ki cheez ke saath coffee combo hai, 40 bachta hai (har coffee ek hi baar).' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Breakfast counter</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><p id="done"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Croissant', price: 180, pic: 'croissant' },
  { id: 2, name: 'Coffee', price: 90, pic: 'coffee' },
  { id: 3, name: 'Strawberry bowl', price: 160, pic: 'strawberry' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Croissant', price: 180, pic: 'croissant' },
  { id: 2, name: 'Coffee', price: 90, pic: 'coffee' },
  { id: 3, name: 'Strawberry bowl', price: 160, pic: 'strawberry' },
];
let cart = {};

function total(cart) {
  const [croissant, coffee, bowl] = [1, 2, 3].map((id) => cart[id] ?? 0);
  return (
    croissant * 180 +
    coffee * 90 +
    bowl * 160 -
    40 * Math.min(coffee, croissant + bowl)
  );
}`, test: 'return jsx({"do":[["x","total({ 1: 1, 2: 1 })"],["x","total({ 1: 1, 2: 1, 3: 2 })"],["x","total({ 2: 3 })"]]},["230","550","270"]);' } },
    { exercise: { task: { en: '**Step 2.** Build the products with **one** template text and `innerHTML`: `<article data-id="1"><img src="photos/….jpg" alt="name"><h3>name</h3><p>₹90</p><button>Add</button></article>` (the data are our own, so this is safe).', hi: '**Step 2.** Products **ek** template text aur `innerHTML` se: `<article data-id="1"><img src="photos/….jpg" alt="naam"><h3>naam</h3><p>₹90</p><button>Add</button></article>` (data apna hai, isliye safe).' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Breakfast counter</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><p id="done"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Croissant', price: 180, pic: 'croissant' },
  { id: 2, name: 'Coffee', price: 90, pic: 'coffee' },
  { id: 3, name: 'Strawberry bowl', price: 160, pic: 'strawberry' },
];
let cart = {};

function total(cart) {
  const [croissant, coffee, bowl] = [1, 2, 3].map((id) => cart[id] ?? 0);
  return (
    croissant * 180 +
    coffee * 90 +
    bowl * 160 -
    40 * Math.min(coffee, croissant + bowl)
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Croissant', price: 180, pic: 'croissant' },
  { id: 2, name: 'Coffee', price: 90, pic: 'coffee' },
  { id: 3, name: 'Strawberry bowl', price: 160, pic: 'strawberry' },
];
let cart = {};

function total(cart) {
  const [croissant, coffee, bowl] = [1, 2, 3].map((id) => cart[id] ?? 0);
  return (
    croissant * 180 +
    coffee * 90 +
    bowl * 160 -
    40 * Math.min(coffee, croissant + bowl)
  );
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Croissant\\", \\"Coffee\\", \\"Strawberry bowl\\"], [\\"₹180\\", \\"₹90\\", \\"₹160\\"], \\"photos/croissant.jpg\\", \\"Croissant\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Breakfast counter</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><p id="done"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Croissant', price: 180, pic: 'croissant' },
  { id: 2, name: 'Coffee', price: 90, pic: 'coffee' },
  { id: 3, name: 'Strawberry bowl', price: 160, pic: 'strawberry' },
];
let cart = {};

function total(cart) {
  const [croissant, coffee, bowl] = [1, 2, 3].map((id) => cart[id] ?? 0);
  return (
    croissant * 180 +
    coffee * 90 +
    bowl * 160 -
    40 * Math.min(coffee, croissant + bowl)
  );
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Croissant', price: 180, pic: 'croissant' },
  { id: 2, name: 'Coffee', price: 90, pic: 'coffee' },
  { id: 3, name: 'Strawberry bowl', price: 160, pic: 'strawberry' },
];
let cart = {};

function total(cart) {
  const [croissant, coffee, bowl] = [1, 2, 3].map((id) => cart[id] ?? 0);
  return (
    croissant * 180 +
    coffee * 90 +
    bowl * 160 -
    40 * Math.min(coffee, croissant + bowl)
  );
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

function render() {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
}
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Croissant − 1 +\\", \\"Coffee − 2 +\\"], \\"To pay: ₹320\\"]","[\\"2\\", \\"Coffee − 2 +\\", \\"To pay: ₹180\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** `#order` empties the cart and shows `Order 101: ready in 7 minutes` in `#done`: the numbers go up from 101, and an order takes 3 minutes plus 2 per piece. With an empty cart nothing happens.', hi: '**Step 4.** `#order` cart khaali kare, `#done` mein `Order 101: ready in 7 minutes`: numbers 101 se badhein, time 3 minute plus har piece 2. Khaali cart par kuch nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Breakfast counter</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><p id="done"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Croissant', price: 180, pic: 'croissant' },
  { id: 2, name: 'Coffee', price: 90, pic: 'coffee' },
  { id: 3, name: 'Strawberry bowl', price: 160, pic: 'strawberry' },
];
let cart = {};

function total(cart) {
  const [croissant, coffee, bowl] = [1, 2, 3].map((id) => cart[id] ?? 0);
  return (
    croissant * 180 +
    coffee * 90 +
    bowl * 160 -
    40 * Math.min(coffee, croissant + bowl)
  );
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

function render() {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
}
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Croissant', price: 180, pic: 'croissant' },
  { id: 2, name: 'Coffee', price: 90, pic: 'coffee' },
  { id: 3, name: 'Strawberry bowl', price: 160, pic: 'strawberry' },
];
let cart = {};

function total(cart) {
  const [croissant, coffee, bowl] = [1, 2, 3].map((id) => cart[id] ?? 0);
  return (
    croissant * 180 +
    coffee * 90 +
    bowl * 160 -
    40 * Math.min(coffee, croissant + bowl)
  );
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

function render() {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
}
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();

let next = 101;
$('#order').addEventListener('click', () => {
  const pieces = Object.values(cart).reduce((a, n) => a + n, 0);
  if (!pieces) return;
  $('#done').textContent =
    \`Order \${next++}: ready in \${3 + 2 * pieces} minutes\`;
  cart = {};
  render();
});`, test: `return jsx({"do":[["click","#order"],["x","see('#done')"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(3) button"],["click","#order"],["x","[see('#done'), see('#count')]"],["click","#shop article:nth-of-type(2) button"],["click","#order"],["see","#done"]]},["\\"\\"","[\\"Order 101: ready in 7 minutes\\", \\"0\\"]","\\"Order 102: ready in 5 minutes\\""]);` } },
    { h: { en: 'E-book licences', hi: 'E-book licences' } },
    { result: 19 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: the cart counts readers: 1 reader pays the full price, 2–10 readers together the price of 3, more than 10 the price of 8. Never more than readers × price.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: cart readers ginta hai: 1 reader poori price, 2–10 milkar 3 ki price, 10 se zyada 8 ki. Readers × price se zyada kabhi nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>E-book licences</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Learn CSS', price: 500, pic: 'code' },
  { id: 2, name: 'Learn SQL', price: 700, pic: 'laptop' },
  { id: 3, name: 'Learn JS', price: 900, pic: 'desk' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Learn CSS', price: 500, pic: 'code' },
  { id: 2, name: 'Learn SQL', price: 700, pic: 'laptop' },
  { id: 3, name: 'Learn JS', price: 900, pic: 'desk' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    const pay = n > 10 ? 8 : n > 1 ? 3 : n;
    return s + p.price * Math.min(n, pay);
  }, 0);
}`, test: 'return jsx({"do":[["x","total({ 1: 1, 2: 2 })"],["x","total({ 3: 10 })"],["x","total({ 1: 11, 2: 4 })"]]},["1900","2700","6100"]);' } },
    { exercise: { task: { en: '**Step 2.** Write a helper `make(tag, props, ...children)` that builds an element, and with it the products: `article` (with `data-id`) of `img` (`photos/….jpg`, `alt` = name), `h3`, `p` (`₹90`) and `button` (`Add`).', hi: '**Step 2.** Helper `make(tag, props, ...children)` likho jo element banaye, usse products: `article` (`data-id` ke saath) mein `img` (`photos/….jpg`, `alt` = naam), `h3`, `p` (`₹90`) aur `button` (`Add`).' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>E-book licences</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Learn CSS', price: 500, pic: 'code' },
  { id: 2, name: 'Learn SQL', price: 700, pic: 'laptop' },
  { id: 3, name: 'Learn JS', price: 900, pic: 'desk' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    const pay = n > 10 ? 8 : n > 1 ? 3 : n;
    return s + p.price * Math.min(n, pay);
  }, 0);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Learn CSS', price: 500, pic: 'code' },
  { id: 2, name: 'Learn SQL', price: 700, pic: 'laptop' },
  { id: 3, name: 'Learn JS', price: 900, pic: 'desk' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    const pay = n > 10 ? 8 : n > 1 ? 3 : n;
    return s + p.price * Math.min(n, pay);
  }, 0);
}

function make(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
for (const p of PRODUCTS) {
  const card = make(
    'article',
    {},
    make('img', { src: \`photos/\${p.pic}.jpg\`, alt: p.name }),
    make('h3', { textContent: p.name }),
    make('p', { textContent: \`₹\${p.price}\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Learn CSS\\", \\"Learn SQL\\", \\"Learn JS\\"], [\\"₹500\\", \\"₹700\\", \\"₹900\\"], \\"photos/code.jpg\\", \\"Learn CSS\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>E-book licences</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Learn CSS', price: 500, pic: 'code' },
  { id: 2, name: 'Learn SQL', price: 700, pic: 'laptop' },
  { id: 3, name: 'Learn JS', price: 900, pic: 'desk' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    const pay = n > 10 ? 8 : n > 1 ? 3 : n;
    return s + p.price * Math.min(n, pay);
  }, 0);
}

function make(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
for (const p of PRODUCTS) {
  const card = make(
    'article',
    {},
    make('img', { src: \`photos/\${p.pic}.jpg\`, alt: p.name }),
    make('h3', { textContent: p.name }),
    make('p', { textContent: \`₹\${p.price}\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Learn CSS', price: 500, pic: 'code' },
  { id: 2, name: 'Learn SQL', price: 700, pic: 'laptop' },
  { id: 3, name: 'Learn JS', price: 900, pic: 'desk' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    const pay = n > 10 ? 8 : n > 1 ? 3 : n;
    return s + p.price * Math.min(n, pay);
  }, 0);
}

function make(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
for (const p of PRODUCTS) {
  const card = make(
    'article',
    {},
    make('img', { src: \`photos/\${p.pic}.jpg\`, alt: p.name }),
    make('h3', { textContent: p.name }),
    make('p', { textContent: \`₹\${p.price}\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

let render = function () {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
};
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Learn CSS − 1 +\\", \\"Learn SQL − 2 +\\"], \\"To pay: ₹1900\\"]","[\\"2\\", \\"Learn SQL − 2 +\\", \\"To pay: ₹1400\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** Keep the cart in `localStorage` under `licences` as JSON after each change, and load it when the page opens (broken or missing data: an empty cart). (`render` is a variable here: keep the old function, then put a new one that calls it first.)', hi: '**Step 4.** Cart har change ke baad `localStorage` mein `licences` ke neeche JSON, page khulne par load (toota ya nahi: khaali cart). (`render` yahan variable hai: purana function rakho, naya daalo jo pehle use bulaye.)' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>E-book licences</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Learn CSS', price: 500, pic: 'code' },
  { id: 2, name: 'Learn SQL', price: 700, pic: 'laptop' },
  { id: 3, name: 'Learn JS', price: 900, pic: 'desk' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    const pay = n > 10 ? 8 : n > 1 ? 3 : n;
    return s + p.price * Math.min(n, pay);
  }, 0);
}

function make(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
for (const p of PRODUCTS) {
  const card = make(
    'article',
    {},
    make('img', { src: \`photos/\${p.pic}.jpg\`, alt: p.name }),
    make('h3', { textContent: p.name }),
    make('p', { textContent: \`₹\${p.price}\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

let render = function () {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
};
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Learn CSS', price: 500, pic: 'code' },
  { id: 2, name: 'Learn SQL', price: 700, pic: 'laptop' },
  { id: 3, name: 'Learn JS', price: 900, pic: 'desk' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    const pay = n > 10 ? 8 : n > 1 ? 3 : n;
    return s + p.price * Math.min(n, pay);
  }, 0);
}

function make(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}
for (const p of PRODUCTS) {
  const card = make(
    'article',
    {},
    make('img', { src: \`photos/\${p.pic}.jpg\`, alt: p.name }),
    make('h3', { textContent: p.name }),
    make('p', { textContent: \`₹\${p.price}\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

let render = function () {
  $('#count').textContent = Object.values(cart).reduce((a, n) => a + n, 0);
  $('#lines').innerHTML = PRODUCTS.filter((p) => cart[p.id])
    .map(
      (p) =>
        \`<li data-id="\${p.id}"><span>\${p.name}</span><button class="less">−</button><b>\${cart[p.id]}</b><button class="more">+</button></li>\`,
    )
    .join('');
  $('#sum').textContent = \`To pay: ₹\${total(cart)}\`;
};
function change(id, by) {
  cart[id] = (cart[id] ?? 0) + by;
  if (cart[id] <= 0) delete cart[id];
  render();
}
$('#shop').addEventListener('click', (event) => {
  if (event.target.matches('button'))
    change(event.target.closest('article').dataset.id, 1);
});
$('#lines').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  change(
    event.target.closest('li').dataset.id,
    event.target.className === 'more' ? 1 : -1,
  );
});
render();

const plain = render;
render = function () {
  plain();
  localStorage.setItem('licences', JSON.stringify(cart));
};
function load() {
  try {
    return JSON.parse(localStorage.getItem('licences')) ?? {};
  } catch {
    return {};
  }
}
cart = load();
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["x","JSON.parse(localStorage.getItem('licences'))"],["x","(() => { localStorage.setItem('licences', '{\\"2\\":3}'); const a = load(); localStorage.setItem('licences', '{oops'); return [a, load()]; })()"]]},["{ 1: 2 }","[{ 2: 3 }, {}]"]);` } },
  ],
};
