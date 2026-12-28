export default {
  id: 'js-pj-shop-2',
  title: { en: 'Online shops: by weight, by day, by person', hi: 'Online shops: weight, din, insaan se' },
  blocks: [
    { h: { en: 'Fruit market', hi: 'Phal ka bazaar' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: one step in the cart is 250 g, the prices are per kg; the result is rounded up to the next 5 rupees.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: cart ka ek step 250 g, prices per kg; result agle 5 rupees tak upar round.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Fruit market</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Strawberries', price: 320, pic: 'strawberry' },
  { id: 2, name: 'Blueberries', price: 900, pic: 'blueberry' },
  { id: 3, name: 'Berry mix', price: 180, pic: 'blueberry' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Strawberries', price: 320, pic: 'strawberry' },
  { id: 2, name: 'Blueberries', price: 900, pic: 'blueberry' },
  { id: 3, name: 'Berry mix', price: 180, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (p.price / 4) * (cart[p.id] ?? 0),
    0,
  );
  return Math.ceil(sum / 5) * 5;
}`, test: 'return jsx({"do":[["x","total({ 1: 1 })"],["x","total({ 1: 2, 2: 1, 3: 3 })"],["x","total({ 2: 3 })"]]},["80","520","675"]);' } },
    { exercise: { task: { en: '**Step 2.** Write a helper `make(tag, props, ...children)` that builds an element, and with it the products: `article` (with `data-id`) of `img` (`photos/….jpg`, `alt` = name), `h3`, `p` (`₹90`) and `button` (`Add`).', hi: '**Step 2.** Helper `make(tag, props, ...children)` likho jo element banaye, usse products: `article` (`data-id` ke saath) mein `img` (`photos/….jpg`, `alt` = naam), `h3`, `p` (`₹90`) aur `button` (`Add`).' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Fruit market</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Strawberries', price: 320, pic: 'strawberry' },
  { id: 2, name: 'Blueberries', price: 900, pic: 'blueberry' },
  { id: 3, name: 'Berry mix', price: 180, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (p.price / 4) * (cart[p.id] ?? 0),
    0,
  );
  return Math.ceil(sum / 5) * 5;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Strawberries', price: 320, pic: 'strawberry' },
  { id: 2, name: 'Blueberries', price: 900, pic: 'blueberry' },
  { id: 3, name: 'Berry mix', price: 180, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (p.price / 4) * (cart[p.id] ?? 0),
    0,
  );
  return Math.ceil(sum / 5) * 5;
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
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Strawberries\\", \\"Blueberries\\", \\"Berry mix\\"], [\\"₹320\\", \\"₹900\\", \\"₹180\\"], \\"photos/strawberry.jpg\\", \\"Strawberries\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Fruit market</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Strawberries', price: 320, pic: 'strawberry' },
  { id: 2, name: 'Blueberries', price: 900, pic: 'blueberry' },
  { id: 3, name: 'Berry mix', price: 180, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (p.price / 4) * (cart[p.id] ?? 0),
    0,
  );
  return Math.ceil(sum / 5) * 5;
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
  { id: 1, name: 'Strawberries', price: 320, pic: 'strawberry' },
  { id: 2, name: 'Blueberries', price: 900, pic: 'blueberry' },
  { id: 3, name: 'Berry mix', price: 180, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (p.price / 4) * (cart[p.id] ?? 0),
    0,
  );
  return Math.ceil(sum / 5) * 5;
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Strawberries − 1 +\\", \\"Blueberries − 2 +\\"], \\"To pay: ₹530\\"]","[\\"2\\", \\"Blueberries − 2 +\\", \\"To pay: ₹450\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** The smallest order is ₹200 (value of `total`). Below that `#order` is `disabled` and says `₹20 more to order`; otherwise it says `Order now`. With an empty cart: `Order now`, but disabled. It must follow each change. (`render` is a variable here: keep the old function, then put a new one that calls it first.)', hi: '**Step 4.** Sabse chhota order ₹200 (`total` ki value). Usse kam par `#order` `disabled`, likha `₹20 more to order`; warna `Order now`. Khaali cart: `Order now` par disabled. Har change ke saath badle. (`render` yahan variable hai: purana function rakho, naya daalo jo pehle use bulaye.)' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Fruit market</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Strawberries', price: 320, pic: 'strawberry' },
  { id: 2, name: 'Blueberries', price: 900, pic: 'blueberry' },
  { id: 3, name: 'Berry mix', price: 180, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (p.price / 4) * (cart[p.id] ?? 0),
    0,
  );
  return Math.ceil(sum / 5) * 5;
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
  { id: 1, name: 'Strawberries', price: 320, pic: 'strawberry' },
  { id: 2, name: 'Blueberries', price: 900, pic: 'blueberry' },
  { id: 3, name: 'Berry mix', price: 180, pic: 'blueberry' },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (p.price / 4) * (cart[p.id] ?? 0),
    0,
  );
  return Math.ceil(sum / 5) * 5;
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
  const missing = 200 - total(cart);
  const empty = !Object.keys(cart).length;
  $('#order').disabled = empty || missing > 0;
  $('#order').textContent =
    !empty && missing > 0 ? \`₹\${missing} more to order\` : 'Order now';
};
render();`, test: `return jsx({"do":[["x","[see('#order'), document.querySelector('#order').disabled]"],["click","#shop article:nth-of-type(1) button"],["x","[see('#order'), document.querySelector('#order').disabled]"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["x","[see('#order'), document.querySelector('#order').disabled]"],["click","#lines .less"],["x","see('#order')"]]},["[\\"Order now\\", true]","[\\"₹120 more to order\\", true]","[\\"Order now\\", false]","\\"Order now\\""]);` } },
    { h: { en: 'Guitar store', hi: 'Guitar store' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: only a deposit is paid now: 20 % of guitars, but accessories in full; rounded up to whole rupees.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: abhi sirf deposit: guitar ka 20 %, accessories poore; poore rupee tak upar round.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Guitar store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Classic guitar', price: 12500, pic: 'guitar' },
  { id: 2, name: 'Tool set', price: 650, pic: 'tools' },
  { id: 3, name: 'Headphones', price: 890, pic: 'headphones' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Classic guitar', price: 12500, pic: 'guitar' },
  { id: 2, name: 'Tool set', price: 650, pic: 'tools' },
  { id: 3, name: 'Headphones', price: 890, pic: 'headphones' },
];
let cart = {};

function total(cart) {
  return Math.ceil(
    (cart[1] ?? 0) * PRODUCTS[0].price * 0.2 +
      (cart[2] ?? 0) * PRODUCTS[1].price +
      (cart[3] ?? 0) * PRODUCTS[2].price,
  );
}`, test: 'return jsx({"do":[["x","total({ 1: 1 })"],["x","total({ 1: 2, 2: 3 })"],["x","total({ 3: 1 })"]]},["2500","6950","890"]);' } },
    { exercise: { task: { en: '**Step 2.** Copy the `<template id="card">` for each product (`cloneNode(true)`) and fill picture (`photos/….jpg`, `alt` = name), name and price (`₹90`).', hi: '**Step 2.** Har product ke liye `<template id="card">` copy karo (`cloneNode(true)`), photo (`photos/….jpg`, `alt` = naam), naam aur price (`₹90`) bharo.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Guitar store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Classic guitar', price: 12500, pic: 'guitar' },
  { id: 2, name: 'Tool set', price: 650, pic: 'tools' },
  { id: 3, name: 'Headphones', price: 890, pic: 'headphones' },
];
let cart = {};

function total(cart) {
  return Math.ceil(
    (cart[1] ?? 0) * PRODUCTS[0].price * 0.2 +
      (cart[2] ?? 0) * PRODUCTS[1].price +
      (cart[3] ?? 0) * PRODUCTS[2].price,
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Classic guitar', price: 12500, pic: 'guitar' },
  { id: 2, name: 'Tool set', price: 650, pic: 'tools' },
  { id: 3, name: 'Headphones', price: 890, pic: 'headphones' },
];
let cart = {};

function total(cart) {
  return Math.ceil(
    (cart[1] ?? 0) * PRODUCTS[0].price * 0.2 +
      (cart[2] ?? 0) * PRODUCTS[1].price +
      (cart[3] ?? 0) * PRODUCTS[2].price,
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
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Classic guitar\\", \\"Tool set\\", \\"Headphones\\"], [\\"₹12500\\", \\"₹650\\", \\"₹890\\"], \\"photos/guitar.jpg\\", \\"Classic guitar\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Guitar store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Classic guitar', price: 12500, pic: 'guitar' },
  { id: 2, name: 'Tool set', price: 650, pic: 'tools' },
  { id: 3, name: 'Headphones', price: 890, pic: 'headphones' },
];
let cart = {};

function total(cart) {
  return Math.ceil(
    (cart[1] ?? 0) * PRODUCTS[0].price * 0.2 +
      (cart[2] ?? 0) * PRODUCTS[1].price +
      (cart[3] ?? 0) * PRODUCTS[2].price,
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
  { id: 1, name: 'Classic guitar', price: 12500, pic: 'guitar' },
  { id: 2, name: 'Tool set', price: 650, pic: 'tools' },
  { id: 3, name: 'Headphones', price: 890, pic: 'headphones' },
];
let cart = {};

function total(cart) {
  return Math.ceil(
    (cart[1] ?? 0) * PRODUCTS[0].price * 0.2 +
      (cart[2] ?? 0) * PRODUCTS[1].price +
      (cart[3] ?? 0) * PRODUCTS[2].price,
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Classic guitar − 1 +\\", \\"Tool set − 2 +\\"], \\"To pay: ₹3800\\"]","[\\"2\\", \\"Tool set − 2 +\\", \\"To pay: ₹1300\\"]"]);` } },
    { exercise: { task: { en: `**Step 4.** There are only 2 of each: when 2 are in the cart, the \`Add\` button of this product is \`disabled\` and says \`That's all\`, and \`+\` in the cart is \`disabled\` too. Taking one out brings both back. (\`render\` is a variable here: keep the old function, then put a new one that calls it first.)`, hi: `**Step 4.** Har cheez ki sirf 2: cart mein 2 hote hi us product ka \`Add\` \`disabled\`, likha \`That's all\`, aur cart ka \`+\` bhi \`disabled\`. Ek nikaalo toh dono wapas. (\`render\` yahan variable hai: purana function rakho, naya daalo jo pehle use bulaye.)` }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Guitar store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Classic guitar', price: 12500, pic: 'guitar' },
  { id: 2, name: 'Tool set', price: 650, pic: 'tools' },
  { id: 3, name: 'Headphones', price: 890, pic: 'headphones' },
];
let cart = {};

function total(cart) {
  return Math.ceil(
    (cart[1] ?? 0) * PRODUCTS[0].price * 0.2 +
      (cart[2] ?? 0) * PRODUCTS[1].price +
      (cart[3] ?? 0) * PRODUCTS[2].price,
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
  { id: 1, name: 'Classic guitar', price: 12500, pic: 'guitar' },
  { id: 2, name: 'Tool set', price: 650, pic: 'tools' },
  { id: 3, name: 'Headphones', price: 890, pic: 'headphones' },
];
let cart = {};

function total(cart) {
  return Math.ceil(
    (cart[1] ?? 0) * PRODUCTS[0].price * 0.2 +
      (cart[2] ?? 0) * PRODUCTS[1].price +
      (cart[3] ?? 0) * PRODUCTS[2].price,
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
    const full = (cart[p.id] ?? 0) >= 2;
    const add = $(\`#shop [data-id="\${p.id}"] button\`);
    add.disabled = full;
    add.textContent = full ? "That's all" : 'Add';
    const more = $(\`#lines [data-id="\${p.id}"] .more\`);
    if (more) more.disabled = full;
  }
};
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["x","[see('#shop button'), document.querySelector('#lines .more').disabled, see('#count')]"],["click","#lines .less"],["x","[see('#shop button'), document.querySelector('#lines .more').disabled, see('#count')]"]]},["[[\\"That's all\\", \\"Add\\", \\"Add\\"], true, \\"2\\"]","[[\\"Add\\", \\"Add\\", \\"Add\\"], false, \\"1\\"]"]);` } },
    { h: { en: 'Stationery wholesale', hi: 'Stationery wholesale' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: price steps per product: from 10 pieces 10 % off, from 50 pieces 20 % off (this product only), rounded at the end.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: har product ke price steps: 10 pieces se 10 % off, 50 se 20 % off (sirf us product par), ant mein round.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Stationery wholesale</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Pencils', price: 8, pic: 'pencils' },
  { id: 2, name: 'Notebooks', price: 45, pic: 'paper' },
  { id: 3, name: 'Pen set', price: 120, pic: 'stationery' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Pencils', price: 8, pic: 'pencils' },
  { id: 2, name: 'Notebooks', price: 45, pic: 'paper' },
  { id: 3, name: 'Pen set', price: 120, pic: 'stationery' },
];
let cart = {};

function total(cart) {
  return Math.round(
    PRODUCTS.reduce((s, p) => {
      const n = cart[p.id] ?? 0;
      const off = n >= 50 ? 0.2 : n >= 10 ? 0.1 : 0;
      return s + n * p.price * (1 - off);
    }, 0),
  );
}`, test: 'return jsx({"do":[["x","total({ 1: 9, 2: 10 })"],["x","total({ 1: 50, 3: 1 })"],["x","total({ 2: 49 })"]]},["477","440","1985"]);' } },
    { exercise: { task: { en: '**Step 2.** Build the products with **one** template text and `innerHTML`: `<article data-id="1"><img src="photos/….jpg" alt="name"><h3>name</h3><p>₹90</p><button>Add</button></article>` (the data are our own, so this is safe).', hi: '**Step 2.** Products **ek** template text aur `innerHTML` se: `<article data-id="1"><img src="photos/….jpg" alt="naam"><h3>naam</h3><p>₹90</p><button>Add</button></article>` (data apna hai, isliye safe).' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Stationery wholesale</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Pencils', price: 8, pic: 'pencils' },
  { id: 2, name: 'Notebooks', price: 45, pic: 'paper' },
  { id: 3, name: 'Pen set', price: 120, pic: 'stationery' },
];
let cart = {};

function total(cart) {
  return Math.round(
    PRODUCTS.reduce((s, p) => {
      const n = cart[p.id] ?? 0;
      const off = n >= 50 ? 0.2 : n >= 10 ? 0.1 : 0;
      return s + n * p.price * (1 - off);
    }, 0),
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Pencils', price: 8, pic: 'pencils' },
  { id: 2, name: 'Notebooks', price: 45, pic: 'paper' },
  { id: 3, name: 'Pen set', price: 120, pic: 'stationery' },
];
let cart = {};

function total(cart) {
  return Math.round(
    PRODUCTS.reduce((s, p) => {
      const n = cart[p.id] ?? 0;
      const off = n >= 50 ? 0.2 : n >= 10 ? 0.1 : 0;
      return s + n * p.price * (1 - off);
    }, 0),
  );
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Pencils\\", \\"Notebooks\\", \\"Pen set\\"], [\\"₹8\\", \\"₹45\\", \\"₹120\\"], \\"photos/pencils.jpg\\", \\"Pencils\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Stationery wholesale</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Pencils', price: 8, pic: 'pencils' },
  { id: 2, name: 'Notebooks', price: 45, pic: 'paper' },
  { id: 3, name: 'Pen set', price: 120, pic: 'stationery' },
];
let cart = {};

function total(cart) {
  return Math.round(
    PRODUCTS.reduce((s, p) => {
      const n = cart[p.id] ?? 0;
      const off = n >= 50 ? 0.2 : n >= 10 ? 0.1 : 0;
      return s + n * p.price * (1 - off);
    }, 0),
  );
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Pencils', price: 8, pic: 'pencils' },
  { id: 2, name: 'Notebooks', price: 45, pic: 'paper' },
  { id: 3, name: 'Pen set', price: 120, pic: 'stationery' },
];
let cart = {};

function total(cart) {
  return Math.round(
    PRODUCTS.reduce((s, p) => {
      const n = cart[p.id] ?? 0;
      const off = n >= 50 ? 0.2 : n >= 10 ? 0.1 : 0;
      return s + n * p.price * (1 - off);
    }, 0),
  );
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Pencils − 1 +\\", \\"Notebooks − 2 +\\"], \\"To pay: ₹98\\"]","[\\"2\\", \\"Notebooks − 2 +\\", \\"To pay: ₹90\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** For big numbers: in each cart line the number becomes `<input type="number" min="0">` (class `n`). A `change` sets the number (whole, never below 0; 0 removes the line). (`render` is a variable here: keep the old function, then put a new one that calls it first.)', hi: '**Step 4.** Bade numbers ke liye: har cart line mein ginti `<input type="number" min="0">` (class `n`) ban jaaye. `change` ginti set kare (poori, 0 se kam nahi; 0 line hataye). (`render` yahan variable hai: purana function rakho, naya daalo jo pehle use bulaye.)' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Stationery wholesale</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Pencils', price: 8, pic: 'pencils' },
  { id: 2, name: 'Notebooks', price: 45, pic: 'paper' },
  { id: 3, name: 'Pen set', price: 120, pic: 'stationery' },
];
let cart = {};

function total(cart) {
  return Math.round(
    PRODUCTS.reduce((s, p) => {
      const n = cart[p.id] ?? 0;
      const off = n >= 50 ? 0.2 : n >= 10 ? 0.1 : 0;
      return s + n * p.price * (1 - off);
    }, 0),
  );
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
  { id: 1, name: 'Pencils', price: 8, pic: 'pencils' },
  { id: 2, name: 'Notebooks', price: 45, pic: 'paper' },
  { id: 3, name: 'Pen set', price: 120, pic: 'stationery' },
];
let cart = {};

function total(cart) {
  return Math.round(
    PRODUCTS.reduce((s, p) => {
      const n = cart[p.id] ?? 0;
      const off = n >= 50 ? 0.2 : n >= 10 ? 0.1 : 0;
      return s + n * p.price * (1 - off);
    }, 0),
  );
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
  for (const li of document.querySelectorAll('#lines li')) {
    const field = Object.assign(document.createElement('input'), {
      type: 'number',
      min: 0,
      className: 'n',
      value: cart[li.dataset.id],
    });
    field.addEventListener('change', () => {
      const n = Math.max(0, Math.trunc(Number(field.value)));
      if (n) cart[li.dataset.id] = n;
      else delete cart[li.dataset.id];
      render();
    });
    li.querySelector('b').replaceWith(field);
  }
};
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(1) button"],["input","#lines .n","60"],["fire","#lines .n","change"],["x","[see('#count'), see('#sum'), document.querySelector('#lines .n').value]"],["input","#lines .n","-3"],["fire","#lines .n","change"],["x","[see('#count'), document.querySelectorAll('#lines li').length]"]]},["[\\"60\\", \\"To pay: ₹384\\", \\"60\\"]","[\\"0\\", 0]"]);` } },
    { h: { en: 'Jeweller', hi: 'Jeweller' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: here `price` is the weight in grams: gold costs 7000 per gram, plus the making charge (`making` percent), then 3 % tax on both; rounded.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: yahan `price` grams hai: sona 7000 per gram, plus making charge (`making` percent), phir dono par 3 % tax; round.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Jeweller</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Ring 4 g', price: 4, pic: 'ring', making: 12 },
  { id: 2, name: 'Chain 10 g', price: 10, pic: 'ring', making: 8 },
  { id: 3, name: 'Coin 2 g', price: 2, pic: 'moon', making: 2 },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Ring 4 g', price: 4, pic: 'ring', making: 12 },
  { id: 2, name: 'Chain 10 g', price: 10, pic: 'ring', making: 8 },
  { id: 3, name: 'Coin 2 g', price: 2, pic: 'moon', making: 2 },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (cart[p.id] ?? 0) * p.price * 7000 * (1 + p.making / 100),
    0,
  );
  return Math.round(sum * 1.03);
}`, test: 'return jsx({"do":[["x","total({ 1: 1 })"],["x","total({ 3: 5 })"],["x","total({ 1: 1, 2: 1 })"]]},["32301","73542","110169"]);' } },
    { exercise: { task: { en: '**Step 2.** Write a helper `make(tag, props, ...children)` that builds an element, and with it the products: `article` (with `data-id`) of `img` (`photos/….jpg`, `alt` = name), `h3`, `p` (`₹90`) and `button` (`Add`).', hi: '**Step 2.** Helper `make(tag, props, ...children)` likho jo element banaye, usse products: `article` (`data-id` ke saath) mein `img` (`photos/….jpg`, `alt` = naam), `h3`, `p` (`₹90`) aur `button` (`Add`).' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Jeweller</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Ring 4 g', price: 4, pic: 'ring', making: 12 },
  { id: 2, name: 'Chain 10 g', price: 10, pic: 'ring', making: 8 },
  { id: 3, name: 'Coin 2 g', price: 2, pic: 'moon', making: 2 },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (cart[p.id] ?? 0) * p.price * 7000 * (1 + p.making / 100),
    0,
  );
  return Math.round(sum * 1.03);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Ring 4 g', price: 4, pic: 'ring', making: 12 },
  { id: 2, name: 'Chain 10 g', price: 10, pic: 'ring', making: 8 },
  { id: 3, name: 'Coin 2 g', price: 2, pic: 'moon', making: 2 },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (cart[p.id] ?? 0) * p.price * 7000 * (1 + p.making / 100),
    0,
  );
  return Math.round(sum * 1.03);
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
    make('p', { textContent: \`\${p.price} g\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Ring 4 g\\", \\"Chain 10 g\\", \\"Coin 2 g\\"], [\\"4 g\\", \\"10 g\\", \\"2 g\\"], \\"photos/ring.jpg\\", \\"Ring 4 g\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Jeweller</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Ring 4 g', price: 4, pic: 'ring', making: 12 },
  { id: 2, name: 'Chain 10 g', price: 10, pic: 'ring', making: 8 },
  { id: 3, name: 'Coin 2 g', price: 2, pic: 'moon', making: 2 },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (cart[p.id] ?? 0) * p.price * 7000 * (1 + p.making / 100),
    0,
  );
  return Math.round(sum * 1.03);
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
    make('p', { textContent: \`\${p.price} g\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Ring 4 g', price: 4, pic: 'ring', making: 12 },
  { id: 2, name: 'Chain 10 g', price: 10, pic: 'ring', making: 8 },
  { id: 3, name: 'Coin 2 g', price: 2, pic: 'moon', making: 2 },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (cart[p.id] ?? 0) * p.price * 7000 * (1 + p.making / 100),
    0,
  );
  return Math.round(sum * 1.03);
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
    make('p', { textContent: \`\${p.price} g\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Ring 4 g − 1 +\\", \\"Chain 10 g − 2 +\\"], \\"To pay: ₹188037\\"]","[\\"2\\", \\"Chain 10 g − 2 +\\", \\"To pay: ₹155736\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** `#order` writes a receipt into `#receipt`, 28 characters wide: the title `Jeweller` in the middle (`padStart` with half of the free places, rounded down), 28 times `-`, one line per product `2 × name` with the plain price × number at the right edge, `-` again, and `TOTAL` with `total(cart)` at the right. Then the cart is empty.', hi: '**Step 4.** `#order` `#receipt` mein 28 characters chaudi receipt likhe: title `Jeweller` beech mein (`padStart`, khaali jagah ka aadha neeche round), 28 baar `-`, har product ki line `2 × naam` aur price × ginti daayein kinare, phir `-`, aur `TOTAL` `total(cart)` daayein. Phir cart khaali.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Jeweller</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Ring 4 g', price: 4, pic: 'ring', making: 12 },
  { id: 2, name: 'Chain 10 g', price: 10, pic: 'ring', making: 8 },
  { id: 3, name: 'Coin 2 g', price: 2, pic: 'moon', making: 2 },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (cart[p.id] ?? 0) * p.price * 7000 * (1 + p.making / 100),
    0,
  );
  return Math.round(sum * 1.03);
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
    make('p', { textContent: \`\${p.price} g\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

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
  { id: 1, name: 'Ring 4 g', price: 4, pic: 'ring', making: 12 },
  { id: 2, name: 'Chain 10 g', price: 10, pic: 'ring', making: 8 },
  { id: 3, name: 'Coin 2 g', price: 2, pic: 'moon', making: 2 },
];
let cart = {};

function total(cart) {
  const sum = PRODUCTS.reduce(
    (s, p) => s + (cart[p.id] ?? 0) * p.price * 7000 * (1 + p.making / 100),
    0,
  );
  return Math.round(sum * 1.03);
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
    make('p', { textContent: \`\${p.price} g\` }),
    make('button', { textContent: 'Add' }),
  );
  card.dataset.id = p.id;
  $('#shop').append(card);
}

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

function receipt() {
  const line = (a, b) => a + String(b).padStart(28 - a.length);
  const title = 'Jeweller';
  return [
    title.padStart(title.length + Math.floor((28 - title.length) / 2)),
    '-'.repeat(28),
    ...PRODUCTS.filter((p) => cart[p.id]).map((p) =>
      line(\`\${cart[p.id]} × \${p.name}\`, cart[p.id] * p.price),
    ),
    '-'.repeat(28),
    line('TOTAL', total(cart)),
  ].join('\\n');
}
$('#order').addEventListener('click', () => {
  $('#receipt').textContent = receipt();
  cart = {};
  render();
});`, test: `return jsx({"do":[["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(2) button"],["click","#order"],["x","document.querySelector('#receipt').textContent"],["x","[see('#count'), document.querySelectorAll('#lines li').length]"]]},["\\"          Jeweller\\\\n----------------------------\\\\n2 × Ring 4 g               8\\\\n1 × Chain 10 g            10\\\\n----------------------------\\\\nTOTAL                 142470\\"","[\\"0\\", 0]"]);` } },
    { h: { en: 'Weekend trips', hi: 'Weekend trips' } },
    { result: 19 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: the cart counts people; the 4th, 8th, 12th … person of the same trip travels free.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: cart log ginta hai; same trip ka 4th, 8th, 12th … insaan free.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Weekend trips</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Beach day', price: 1800, pic: 'sea' },
  { id: 2, name: 'Hill walk', price: 1500, pic: 'hills-fog' },
  { id: 3, name: 'City tour', price: 900, pic: 'city' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Beach day', price: 1800, pic: 'sea' },
  { id: 2, name: 'Hill walk', price: 1500, pic: 'hills-fog' },
  { id: 3, name: 'City tour', price: 900, pic: 'city' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    return s + (n - Math.floor(n / 4)) * p.price;
  }, 0);
}`, test: 'return jsx({"do":[["x","total({ 1: 4 })"],["x","total({ 1: 3, 2: 9 })"],["x","total({ 3: 1 })"]]},["5400","15900","900"]);' } },
    { exercise: { task: { en: '**Step 2.** Copy the `<template id="card">` for each product (`cloneNode(true)`) and fill picture (`photos/….jpg`, `alt` = name), name and price (`₹90`).', hi: '**Step 2.** Har product ke liye `<template id="card">` copy karo (`cloneNode(true)`), photo (`photos/….jpg`, `alt` = naam), naam aur price (`₹90`) bharo.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Weekend trips</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Beach day', price: 1800, pic: 'sea' },
  { id: 2, name: 'Hill walk', price: 1500, pic: 'hills-fog' },
  { id: 3, name: 'City tour', price: 900, pic: 'city' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    return s + (n - Math.floor(n / 4)) * p.price;
  }, 0);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Beach day', price: 1800, pic: 'sea' },
  { id: 2, name: 'Hill walk', price: 1500, pic: 'hills-fog' },
  { id: 3, name: 'City tour', price: 900, pic: 'city' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    return s + (n - Math.floor(n / 4)) * p.price;
  }, 0);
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
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Beach day\\", \\"Hill walk\\", \\"City tour\\"], [\\"₹1800\\", \\"₹1500\\", \\"₹900\\"], \\"photos/sea.jpg\\", \\"Beach day\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Weekend trips</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Beach day', price: 1800, pic: 'sea' },
  { id: 2, name: 'Hill walk', price: 1500, pic: 'hills-fog' },
  { id: 3, name: 'City tour', price: 900, pic: 'city' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    return s + (n - Math.floor(n / 4)) * p.price;
  }, 0);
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
  { id: 1, name: 'Beach day', price: 1800, pic: 'sea' },
  { id: 2, name: 'Hill walk', price: 1500, pic: 'hills-fog' },
  { id: 3, name: 'City tour', price: 900, pic: 'city' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    return s + (n - Math.floor(n / 4)) * p.price;
  }, 0);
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Beach day − 1 +\\", \\"Hill walk − 2 +\\"], \\"To pay: ₹4800\\"]","[\\"2\\", \\"Hill walk − 2 +\\", \\"To pay: ₹3000\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** For big numbers: in each cart line the number becomes `<input type="number" min="0">` (class `n`). A `change` sets the number (whole, never below 0; 0 removes the line). (`render` is a variable here: keep the old function, then put a new one that calls it first.)', hi: '**Step 4.** Bade numbers ke liye: har cart line mein ginti `<input type="number" min="0">` (class `n`) ban jaaye. `change` ginti set kare (poori, 0 se kam nahi; 0 line hataye). (`render` yahan variable hai: purana function rakho, naya daalo jo pehle use bulaye.)' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Weekend trips</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Beach day', price: 1800, pic: 'sea' },
  { id: 2, name: 'Hill walk', price: 1500, pic: 'hills-fog' },
  { id: 3, name: 'City tour', price: 900, pic: 'city' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    return s + (n - Math.floor(n / 4)) * p.price;
  }, 0);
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
  { id: 1, name: 'Beach day', price: 1800, pic: 'sea' },
  { id: 2, name: 'Hill walk', price: 1500, pic: 'hills-fog' },
  { id: 3, name: 'City tour', price: 900, pic: 'city' },
];
let cart = {};

function total(cart) {
  return PRODUCTS.reduce((s, p) => {
    const n = cart[p.id] ?? 0;
    return s + (n - Math.floor(n / 4)) * p.price;
  }, 0);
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
  for (const li of document.querySelectorAll('#lines li')) {
    const field = Object.assign(document.createElement('input'), {
      type: 'number',
      min: 0,
      className: 'n',
      value: cart[li.dataset.id],
    });
    field.addEventListener('change', () => {
      const n = Math.max(0, Math.trunc(Number(field.value)));
      if (n) cart[li.dataset.id] = n;
      else delete cart[li.dataset.id];
      render();
    });
    li.querySelector('b').replaceWith(field);
  }
};
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(1) button"],["input","#lines .n","60"],["fire","#lines .n","change"],["x","[see('#count'), see('#sum'), document.querySelector('#lines .n').value]"],["input","#lines .n","-3"],["fire","#lines .n","change"],["x","[see('#count'), document.querySelectorAll('#lines li').length]"]]},["[\\"60\\", \\"To pay: ₹81000\\", \\"60\\"]","[\\"0\\", 0]"]);` } },
  ],
};
