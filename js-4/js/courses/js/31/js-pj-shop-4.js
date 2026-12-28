export default {
  id: 'js-pj-shop-4',
  title: { en: 'Online shops: shipping, printing, lunch', hi: 'Online shops: shipping, printing, lunch' },
  blocks: [
    { h: { en: 'Postcard shop', hi: 'Postcard ki dukaan' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: the cards go into boxes of 80 rupees each, one box holds at most 12 cards of any kind; no cards: 0.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: cards 80 rupees wale boxes mein jaate hain, ek box mein kisi bhi tarah ke max 12; kuch nahi: 0.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Postcard shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Sea', price: 60, pic: 'sea' },
  { id: 2, name: 'Peaks', price: 45, pic: 'peaks' },
  { id: 3, name: 'Forest', price: 35, pic: 'forest' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Sea', price: 60, pic: 'sea' },
  { id: 2, name: 'Peaks', price: 45, pic: 'peaks' },
  { id: 3, name: 'Forest', price: 35, pic: 'forest' },
];
let cart = {};

function total(cart) {
  let cards = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    cards += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  return sum + Math.ceil(cards / 12) * 80;
}`, test: 'return jsx({"do":[["x","total({ 1: 12 })"],["x","total({ 1: 10, 2: 3 })"],["x","total({})"]]},["800","895","0"]);' } },
    { exercise: { task: { en: '**Step 2.** Copy the `<template id="card">` for each product (`cloneNode(true)`) and fill picture (`photos/….jpg`, `alt` = name), name and price (`₹90`).', hi: '**Step 2.** Har product ke liye `<template id="card">` copy karo (`cloneNode(true)`), photo (`photos/….jpg`, `alt` = naam), naam aur price (`₹90`) bharo.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Postcard shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Sea', price: 60, pic: 'sea' },
  { id: 2, name: 'Peaks', price: 45, pic: 'peaks' },
  { id: 3, name: 'Forest', price: 35, pic: 'forest' },
];
let cart = {};

function total(cart) {
  let cards = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    cards += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  return sum + Math.ceil(cards / 12) * 80;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Sea', price: 60, pic: 'sea' },
  { id: 2, name: 'Peaks', price: 45, pic: 'peaks' },
  { id: 3, name: 'Forest', price: 35, pic: 'forest' },
];
let cart = {};

function total(cart) {
  let cards = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    cards += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  return sum + Math.ceil(cards / 12) * 80;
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
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Sea\\", \\"Peaks\\", \\"Forest\\"], [\\"₹60\\", \\"₹45\\", \\"₹35\\"], \\"photos/sea.jpg\\", \\"Sea\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Postcard shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Sea', price: 60, pic: 'sea' },
  { id: 2, name: 'Peaks', price: 45, pic: 'peaks' },
  { id: 3, name: 'Forest', price: 35, pic: 'forest' },
];
let cart = {};

function total(cart) {
  let cards = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    cards += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  return sum + Math.ceil(cards / 12) * 80;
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
  { id: 1, name: 'Sea', price: 60, pic: 'sea' },
  { id: 2, name: 'Peaks', price: 45, pic: 'peaks' },
  { id: 3, name: 'Forest', price: 35, pic: 'forest' },
];
let cart = {};

function total(cart) {
  let cards = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    cards += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  return sum + Math.ceil(cards / 12) * 80;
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Sea − 1 +\\", \\"Peaks − 2 +\\"], \\"To pay: ₹230\\"]","[\\"2\\", \\"Peaks − 2 +\\", \\"To pay: ₹170\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** A heart button (`<button class="fav" aria-pressed="false">♡</button>`) at the end of each product: a click makes it `♥`, `aria-pressed="true"` and class `on`, a second click takes it back. Products with a heart always stand first (otherwise the old order).', hi: '**Step 4.** Har product ke ant mein heart button (`<button class="fav" aria-pressed="false">♡</button>`): click `♥`, `aria-pressed="true"` aur class `on`, doosra click wapas. Heart wale hamesha pehle (warna purana order).' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Postcard shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Sea', price: 60, pic: 'sea' },
  { id: 2, name: 'Peaks', price: 45, pic: 'peaks' },
  { id: 3, name: 'Forest', price: 35, pic: 'forest' },
];
let cart = {};

function total(cart) {
  let cards = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    cards += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  return sum + Math.ceil(cards / 12) * 80;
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
  { id: 1, name: 'Sea', price: 60, pic: 'sea' },
  { id: 2, name: 'Peaks', price: 45, pic: 'peaks' },
  { id: 3, name: 'Forest', price: 35, pic: 'forest' },
];
let cart = {};

function total(cart) {
  let cards = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    cards += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  return sum + Math.ceil(cards / 12) * 80;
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

for (const card of document.querySelectorAll('#shop article')) {
  const fav = Object.assign(document.createElement('button'), {
    className: 'fav',
    textContent: '♡',
  });
  fav.setAttribute('aria-pressed', 'false');
  fav.addEventListener('click', (event) => {
    event.stopPropagation();
    const on = fav.classList.toggle('on');
    fav.textContent = on ? '♥' : '♡';
    fav.setAttribute('aria-pressed', String(on));
    const cards = [...document.querySelectorAll('#shop article')];
    const liked = (c) => (c.querySelector('.fav.on') ? 0 : 1);
    cards.sort(
      (a, b) => liked(a) - liked(b) || a.dataset.id - b.dataset.id,
    );
    $('#shop').append(...cards);
  });
  card.append(fav);
}`, test: `return jsx({"do":[["click","[data-id=\\"3\\"] .fav"],["x","[[...document.querySelectorAll('#shop h3')].map((h) => h.textContent), see('#count')]"],["click","[data-id=\\"2\\"] .fav"],["click","[data-id=\\"3\\"] .fav"],["x","[[...document.querySelectorAll('#shop h3')].map((h) => h.textContent), see('.fav.on')]"]]},["[[\\"Forest\\", \\"Sea\\", \\"Peaks\\"], \\"0\\"]","[[\\"Peaks\\", \\"Sea\\", \\"Forest\\"], \\"♥\\"]"]);` } },
    { h: { en: 'Toy shop', hi: 'Khilaunon ki dukaan' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: buy two, get the third: the pieces are sorted from the most expensive down, and in each group of three the last one is free.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: do lo teesra free: pieces mehnge se saste sorted, har teen mein aakhri free.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Toy shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rocket', price: 900, pic: 'rocket' },
  { id: 2, name: 'Pool ring', price: 450, pic: 'shapes' },
  { id: 3, name: 'Racing car', price: 650, pic: 'car' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rocket', price: 900, pic: 'rocket' },
  { id: 2, name: 'Pool ring', price: 450, pic: 'shapes' },
  { id: 3, name: 'Racing car', price: 650, pic: 'car' },
];
let cart = {};

function total(cart) {
  const prices = PRODUCTS.flatMap((p) =>
    Array(cart[p.id] ?? 0).fill(p.price),
  ).sort((a, b) => b - a);
  return prices.reduce((s, x, i) => (i % 3 === 2 ? s : s + x), 0);
}`, test: 'return jsx({"do":[["x","total({ 1: 1, 2: 1, 3: 1 })"],["x","total({ 2: 6 })"],["x","total({ 1: 4, 2: 1 })"]]},["1550","1800","3150"]);' } },
    { exercise: { task: { en: '**Step 2.** Build the products with **one** template text and `innerHTML`: `<article data-id="1"><img src="photos/….jpg" alt="name"><h3>name</h3><p>₹90</p><button>Add</button></article>` (the data are our own, so this is safe).', hi: '**Step 2.** Products **ek** template text aur `innerHTML` se: `<article data-id="1"><img src="photos/….jpg" alt="naam"><h3>naam</h3><p>₹90</p><button>Add</button></article>` (data apna hai, isliye safe).' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Toy shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rocket', price: 900, pic: 'rocket' },
  { id: 2, name: 'Pool ring', price: 450, pic: 'shapes' },
  { id: 3, name: 'Racing car', price: 650, pic: 'car' },
];
let cart = {};

function total(cart) {
  const prices = PRODUCTS.flatMap((p) =>
    Array(cart[p.id] ?? 0).fill(p.price),
  ).sort((a, b) => b - a);
  return prices.reduce((s, x, i) => (i % 3 === 2 ? s : s + x), 0);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rocket', price: 900, pic: 'rocket' },
  { id: 2, name: 'Pool ring', price: 450, pic: 'shapes' },
  { id: 3, name: 'Racing car', price: 650, pic: 'car' },
];
let cart = {};

function total(cart) {
  const prices = PRODUCTS.flatMap((p) =>
    Array(cart[p.id] ?? 0).fill(p.price),
  ).sort((a, b) => b - a);
  return prices.reduce((s, x, i) => (i % 3 === 2 ? s : s + x), 0);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Rocket\\", \\"Pool ring\\", \\"Racing car\\"], [\\"₹900\\", \\"₹450\\", \\"₹650\\"], \\"photos/rocket.jpg\\", \\"Rocket\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Toy shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rocket', price: 900, pic: 'rocket' },
  { id: 2, name: 'Pool ring', price: 450, pic: 'shapes' },
  { id: 3, name: 'Racing car', price: 650, pic: 'car' },
];
let cart = {};

function total(cart) {
  const prices = PRODUCTS.flatMap((p) =>
    Array(cart[p.id] ?? 0).fill(p.price),
  ).sort((a, b) => b - a);
  return prices.reduce((s, x, i) => (i % 3 === 2 ? s : s + x), 0);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rocket', price: 900, pic: 'rocket' },
  { id: 2, name: 'Pool ring', price: 450, pic: 'shapes' },
  { id: 3, name: 'Racing car', price: 650, pic: 'car' },
];
let cart = {};

function total(cart) {
  const prices = PRODUCTS.flatMap((p) =>
    Array(cart[p.id] ?? 0).fill(p.price),
  ).sort((a, b) => b - a);
  return prices.reduce((s, x, i) => (i % 3 === 2 ? s : s + x), 0);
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Rocket − 1 +\\", \\"Pool ring − 2 +\\"], \\"To pay: ₹1350\\"]","[\\"2\\", \\"Pool ring − 2 +\\", \\"To pay: ₹900\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** `#order` writes a receipt into `#receipt`, 28 characters wide: the title `Toy shop` in the middle (`padStart` with half of the free places, rounded down), 28 times `-`, one line per product `2 × name` with the plain price × number at the right edge, `-` again, and `TOTAL` with `total(cart)` at the right. Then the cart is empty.', hi: '**Step 4.** `#order` `#receipt` mein 28 characters chaudi receipt likhe: title `Toy shop` beech mein (`padStart`, khaali jagah ka aadha neeche round), 28 baar `-`, har product ki line `2 × naam` aur price × ginti daayein kinare, phir `-`, aur `TOTAL` `total(cart)` daayein. Phir cart khaali.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Toy shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rocket', price: 900, pic: 'rocket' },
  { id: 2, name: 'Pool ring', price: 450, pic: 'shapes' },
  { id: 3, name: 'Racing car', price: 650, pic: 'car' },
];
let cart = {};

function total(cart) {
  const prices = PRODUCTS.flatMap((p) =>
    Array(cart[p.id] ?? 0).fill(p.price),
  ).sort((a, b) => b - a);
  return prices.reduce((s, x, i) => (i % 3 === 2 ? s : s + x), 0);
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
  { id: 1, name: 'Rocket', price: 900, pic: 'rocket' },
  { id: 2, name: 'Pool ring', price: 450, pic: 'shapes' },
  { id: 3, name: 'Racing car', price: 650, pic: 'car' },
];
let cart = {};

function total(cart) {
  const prices = PRODUCTS.flatMap((p) =>
    Array(cart[p.id] ?? 0).fill(p.price),
  ).sort((a, b) => b - a);
  return prices.reduce((s, x, i) => (i % 3 === 2 ? s : s + x), 0);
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

function receipt() {
  const line = (a, b) => a + String(b).padStart(28 - a.length);
  const title = 'Toy shop';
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
});`, test: `return jsx({"do":[["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(2) button"],["click","#order"],["x","document.querySelector('#receipt').textContent"],["x","[see('#count'), document.querySelectorAll('#lines li').length]"]]},["\\"          Toy shop\\\\n----------------------------\\\\n2 × Rocket              1800\\\\n1 × Pool ring            450\\\\n----------------------------\\\\nTOTAL                   1800\\"","[\\"0\\", 0]"]);` } },
    { h: { en: 'Heavy things by post', hi: 'Bhaari cheezein post se' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: shipping goes by weight (`kg` per piece): up to 2 kg 60, up to 5 kg 110, up to 10 kg 180, then 180 plus 20 per started kg above 10; empty: 0.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: shipping weight se (`kg` per piece): 2 kg tak 60, 5 kg tak 110, 10 kg tak 180, uske baad 180 plus 10 se upar har shuru kg par 20; khaali: 0.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Heavy things by post</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Cookbook', price: 350, pic: 'cookbook', kg: 1.5 },
  { id: 2, name: 'Tool box', price: 1200, pic: 'tools', kg: 6 },
  { id: 3, name: 'Coffee sack', price: 280, pic: 'sacks', kg: 2 },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Cookbook', price: 350, pic: 'cookbook', kg: 1.5 },
  { id: 2, name: 'Tool box', price: 1200, pic: 'tools', kg: 6 },
  { id: 3, name: 'Coffee sack', price: 280, pic: 'sacks', kg: 2 },
];
let cart = {};

function total(cart) {
  let kg = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    kg += p.kg * (cart[p.id] ?? 0);
    sum += p.price * (cart[p.id] ?? 0);
  }
  if (!kg) return 0;
  const ship =
    kg <= 2
      ? 60
      : kg <= 5
        ? 110
        : kg <= 10
          ? 180
          : 180 + Math.ceil(kg - 10) * 20;
  return sum + ship;
}`, test: 'return jsx({"do":[["x","total({ 1: 1 })"],["x","total({ 1: 2, 3: 1 })"],["x","total({ 2: 2 })"],["x","total({})"]]},["410","1090","2620","0"]);' } },
    { exercise: { task: { en: '**Step 2.** Write a helper `make(tag, props, ...children)` that builds an element, and with it the products: `article` (with `data-id`) of `img` (`photos/….jpg`, `alt` = name), `h3`, `p` (`₹90`) and `button` (`Add`).', hi: '**Step 2.** Helper `make(tag, props, ...children)` likho jo element banaye, usse products: `article` (`data-id` ke saath) mein `img` (`photos/….jpg`, `alt` = naam), `h3`, `p` (`₹90`) aur `button` (`Add`).' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Heavy things by post</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Cookbook', price: 350, pic: 'cookbook', kg: 1.5 },
  { id: 2, name: 'Tool box', price: 1200, pic: 'tools', kg: 6 },
  { id: 3, name: 'Coffee sack', price: 280, pic: 'sacks', kg: 2 },
];
let cart = {};

function total(cart) {
  let kg = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    kg += p.kg * (cart[p.id] ?? 0);
    sum += p.price * (cart[p.id] ?? 0);
  }
  if (!kg) return 0;
  const ship =
    kg <= 2
      ? 60
      : kg <= 5
        ? 110
        : kg <= 10
          ? 180
          : 180 + Math.ceil(kg - 10) * 20;
  return sum + ship;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Cookbook', price: 350, pic: 'cookbook', kg: 1.5 },
  { id: 2, name: 'Tool box', price: 1200, pic: 'tools', kg: 6 },
  { id: 3, name: 'Coffee sack', price: 280, pic: 'sacks', kg: 2 },
];
let cart = {};

function total(cart) {
  let kg = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    kg += p.kg * (cart[p.id] ?? 0);
    sum += p.price * (cart[p.id] ?? 0);
  }
  if (!kg) return 0;
  const ship =
    kg <= 2
      ? 60
      : kg <= 5
        ? 110
        : kg <= 10
          ? 180
          : 180 + Math.ceil(kg - 10) * 20;
  return sum + ship;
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
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Cookbook\\", \\"Tool box\\", \\"Coffee sack\\"], [\\"₹350\\", \\"₹1200\\", \\"₹280\\"], \\"photos/cookbook.jpg\\", \\"Cookbook\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Heavy things by post</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Cookbook', price: 350, pic: 'cookbook', kg: 1.5 },
  { id: 2, name: 'Tool box', price: 1200, pic: 'tools', kg: 6 },
  { id: 3, name: 'Coffee sack', price: 280, pic: 'sacks', kg: 2 },
];
let cart = {};

function total(cart) {
  let kg = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    kg += p.kg * (cart[p.id] ?? 0);
    sum += p.price * (cart[p.id] ?? 0);
  }
  if (!kg) return 0;
  const ship =
    kg <= 2
      ? 60
      : kg <= 5
        ? 110
        : kg <= 10
          ? 180
          : 180 + Math.ceil(kg - 10) * 20;
  return sum + ship;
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
  { id: 1, name: 'Cookbook', price: 350, pic: 'cookbook', kg: 1.5 },
  { id: 2, name: 'Tool box', price: 1200, pic: 'tools', kg: 6 },
  { id: 3, name: 'Coffee sack', price: 280, pic: 'sacks', kg: 2 },
];
let cart = {};

function total(cart) {
  let kg = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    kg += p.kg * (cart[p.id] ?? 0);
    sum += p.price * (cart[p.id] ?? 0);
  }
  if (!kg) return 0;
  const ship =
    kg <= 2
      ? 60
      : kg <= 5
        ? 110
        : kg <= 10
          ? 180
          : 180 + Math.ceil(kg - 10) * 20;
  return sum + ship;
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Cookbook − 1 +\\", \\"Tool box − 2 +\\"], \\"To pay: ₹3010\\"]","[\\"2\\", \\"Tool box − 2 +\\", \\"To pay: ₹2620\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** The smallest order is ₹500 (value of `total`). Below that `#order` is `disabled` and says `₹20 more to order`; otherwise it says `Order now`. With an empty cart: `Order now`, but disabled. It must follow each change. (`render` is a variable here: keep the old function, then put a new one that calls it first.)', hi: '**Step 4.** Sabse chhota order ₹500 (`total` ki value). Usse kam par `#order` `disabled`, likha `₹20 more to order`; warna `Order now`. Khaali cart: `Order now` par disabled. Har change ke saath badle. (`render` yahan variable hai: purana function rakho, naya daalo jo pehle use bulaye.)' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Heavy things by post</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Cookbook', price: 350, pic: 'cookbook', kg: 1.5 },
  { id: 2, name: 'Tool box', price: 1200, pic: 'tools', kg: 6 },
  { id: 3, name: 'Coffee sack', price: 280, pic: 'sacks', kg: 2 },
];
let cart = {};

function total(cart) {
  let kg = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    kg += p.kg * (cart[p.id] ?? 0);
    sum += p.price * (cart[p.id] ?? 0);
  }
  if (!kg) return 0;
  const ship =
    kg <= 2
      ? 60
      : kg <= 5
        ? 110
        : kg <= 10
          ? 180
          : 180 + Math.ceil(kg - 10) * 20;
  return sum + ship;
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
  { id: 1, name: 'Cookbook', price: 350, pic: 'cookbook', kg: 1.5 },
  { id: 2, name: 'Tool box', price: 1200, pic: 'tools', kg: 6 },
  { id: 3, name: 'Coffee sack', price: 280, pic: 'sacks', kg: 2 },
];
let cart = {};

function total(cart) {
  let kg = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    kg += p.kg * (cart[p.id] ?? 0);
    sum += p.price * (cart[p.id] ?? 0);
  }
  if (!kg) return 0;
  const ship =
    kg <= 2
      ? 60
      : kg <= 5
        ? 110
        : kg <= 10
          ? 180
          : 180 + Math.ceil(kg - 10) * 20;
  return sum + ship;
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
  const missing = 500 - total(cart);
  const empty = !Object.keys(cart).length;
  $('#order').disabled = empty || missing > 0;
  $('#order').textContent =
    !empty && missing > 0 ? \`₹\${missing} more to order\` : 'Order now';
};
render();`, test: `return jsx({"do":[["x","[see('#order'), document.querySelector('#order').disabled]"],["click","#shop article:nth-of-type(1) button"],["x","[see('#order'), document.querySelector('#order').disabled]"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["click","#shop article:nth-of-type(3) button"],["x","[see('#order'), document.querySelector('#order').disabled]"],["click","#lines .less"],["x","see('#order')"]]},["[\\"Order now\\", true]","[\\"₹90 more to order\\", true]","[\\"Order now\\", false]","\\"Order now\\""]);` } },
    { h: { en: 'Print shop', hi: 'Print shop' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: black pages from the 101st on cost 2; a binding is free with 200 pages or more (all pages together).', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: black pages 101ve se 2 ke; 200 ya zyada pages (sab milkar) par binding free.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Print shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Page black', price: 3, pic: 'paper' },
  { id: 2, name: 'Page colour', price: 10, pic: 'stationery' },
  { id: 3, name: 'Binding', price: 60, pic: 'cookbook' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Page black', price: 3, pic: 'paper' },
  { id: 2, name: 'Page colour', price: 10, pic: 'stationery' },
  { id: 3, name: 'Binding', price: 60, pic: 'cookbook' },
];
let cart = {};

function total(cart) {
  const [black, colour, binding] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const pages =
    Math.min(black, 100) * 3 + Math.max(black - 100, 0) * 2 + colour * 10;
  return pages + (black + colour >= 200 ? 0 : binding * 60);
}`, test: 'return jsx({"do":[["x","total({ 1: 100, 3: 1 })"],["x","total({ 1: 150 })"],["x","total({ 1: 190, 2: 10, 3: 1 })"]]},["360","400","580"]);' } },
    { exercise: { task: { en: '**Step 2.** Copy the `<template id="card">` for each product (`cloneNode(true)`) and fill picture (`photos/….jpg`, `alt` = name), name and price (`₹90`).', hi: '**Step 2.** Har product ke liye `<template id="card">` copy karo (`cloneNode(true)`), photo (`photos/….jpg`, `alt` = naam), naam aur price (`₹90`) bharo.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Print shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Page black', price: 3, pic: 'paper' },
  { id: 2, name: 'Page colour', price: 10, pic: 'stationery' },
  { id: 3, name: 'Binding', price: 60, pic: 'cookbook' },
];
let cart = {};

function total(cart) {
  const [black, colour, binding] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const pages =
    Math.min(black, 100) * 3 + Math.max(black - 100, 0) * 2 + colour * 10;
  return pages + (black + colour >= 200 ? 0 : binding * 60);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Page black', price: 3, pic: 'paper' },
  { id: 2, name: 'Page colour', price: 10, pic: 'stationery' },
  { id: 3, name: 'Binding', price: 60, pic: 'cookbook' },
];
let cart = {};

function total(cart) {
  const [black, colour, binding] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const pages =
    Math.min(black, 100) * 3 + Math.max(black - 100, 0) * 2 + colour * 10;
  return pages + (black + colour >= 200 ? 0 : binding * 60);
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
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Page black\\", \\"Page colour\\", \\"Binding\\"], [\\"₹3\\", \\"₹10\\", \\"₹60\\"], \\"photos/paper.jpg\\", \\"Page black\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Print shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Page black', price: 3, pic: 'paper' },
  { id: 2, name: 'Page colour', price: 10, pic: 'stationery' },
  { id: 3, name: 'Binding', price: 60, pic: 'cookbook' },
];
let cart = {};

function total(cart) {
  const [black, colour, binding] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const pages =
    Math.min(black, 100) * 3 + Math.max(black - 100, 0) * 2 + colour * 10;
  return pages + (black + colour >= 200 ? 0 : binding * 60);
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
  { id: 1, name: 'Page black', price: 3, pic: 'paper' },
  { id: 2, name: 'Page colour', price: 10, pic: 'stationery' },
  { id: 3, name: 'Binding', price: 60, pic: 'cookbook' },
];
let cart = {};

function total(cart) {
  const [black, colour, binding] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const pages =
    Math.min(black, 100) * 3 + Math.max(black - 100, 0) * 2 + colour * 10;
  return pages + (black + colour >= 200 ? 0 : binding * 60);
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Page black − 1 +\\", \\"Page colour − 2 +\\"], \\"To pay: ₹23\\"]","[\\"2\\", \\"Page colour − 2 +\\", \\"To pay: ₹20\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** For big numbers: in each cart line the number becomes `<input type="number" min="0">` (class `n`). A `change` sets the number (whole, never below 0; 0 removes the line). (`render` is a variable here: keep the old function, then put a new one that calls it first.)', hi: '**Step 4.** Bade numbers ke liye: har cart line mein ginti `<input type="number" min="0">` (class `n`) ban jaaye. `change` ginti set kare (poori, 0 se kam nahi; 0 line hataye). (`render` yahan variable hai: purana function rakho, naya daalo jo pehle use bulaye.)' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Print shop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Page black', price: 3, pic: 'paper' },
  { id: 2, name: 'Page colour', price: 10, pic: 'stationery' },
  { id: 3, name: 'Binding', price: 60, pic: 'cookbook' },
];
let cart = {};

function total(cart) {
  const [black, colour, binding] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const pages =
    Math.min(black, 100) * 3 + Math.max(black - 100, 0) * 2 + colour * 10;
  return pages + (black + colour >= 200 ? 0 : binding * 60);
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
  { id: 1, name: 'Page black', price: 3, pic: 'paper' },
  { id: 2, name: 'Page colour', price: 10, pic: 'stationery' },
  { id: 3, name: 'Binding', price: 60, pic: 'cookbook' },
];
let cart = {};

function total(cart) {
  const [black, colour, binding] = [1, 2, 3].map((id) => cart[id] ?? 0);
  const pages =
    Math.min(black, 100) * 3 + Math.max(black - 100, 0) * 2 + colour * 10;
  return pages + (black + colour >= 200 ? 0 : binding * 60);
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(1) button"],["input","#lines .n","60"],["fire","#lines .n","change"],["x","[see('#count'), see('#sum'), document.querySelector('#lines .n').value]"],["input","#lines .n","-3"],["fire","#lines .n","change"],["x","[see('#count'), document.querySelectorAll('#lines li').length]"]]},["[\\"60\\", \\"To pay: ₹180\\", \\"60\\"]","[\\"0\\", 0]"]);` } },
    { h: { en: 'Lunch boxes', hi: 'Lunch boxes' } },
    { result: 19 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: the cart counts days; 5 or more boxes (of all kinds) get 15 % off, 20 or more 25 %; rounded down.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: cart din ginta hai; 5 ya zyada boxes (sab milkar) 15 % off, 20 ya zyada 25 %; neeche round.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Lunch boxes</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Dal and rice', price: 140, pic: 'sacks' },
  { id: 2, name: 'Salad bowl', price: 180, pic: 'strawberry' },
  { id: 3, name: 'Croissants', price: 190, pic: 'croissant' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Dal and rice', price: 140, pic: 'sacks' },
  { id: 2, name: 'Salad bowl', price: 180, pic: 'strawberry' },
  { id: 3, name: 'Croissants', price: 190, pic: 'croissant' },
];
let cart = {};

function total(cart) {
  let boxes = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    boxes += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  const percent = boxes >= 20 ? 75 : boxes >= 5 ? 85 : 100;
  return Math.floor((sum * percent) / 100);
}`, test: 'return jsx({"do":[["x","total({ 1: 4 })"],["x","total({ 1: 2, 2: 3 })"],["x","total({ 3: 21 })"]]},["560","697","2992"]);' } },
    { exercise: { task: { en: '**Step 2.** Build the products with **one** template text and `innerHTML`: `<article data-id="1"><img src="photos/….jpg" alt="name"><h3>name</h3><p>₹90</p><button>Add</button></article>` (the data are our own, so this is safe).', hi: '**Step 2.** Products **ek** template text aur `innerHTML` se: `<article data-id="1"><img src="photos/….jpg" alt="naam"><h3>naam</h3><p>₹90</p><button>Add</button></article>` (data apna hai, isliye safe).' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Lunch boxes</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Dal and rice', price: 140, pic: 'sacks' },
  { id: 2, name: 'Salad bowl', price: 180, pic: 'strawberry' },
  { id: 3, name: 'Croissants', price: 190, pic: 'croissant' },
];
let cart = {};

function total(cart) {
  let boxes = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    boxes += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  const percent = boxes >= 20 ? 75 : boxes >= 5 ? 85 : 100;
  return Math.floor((sum * percent) / 100);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Dal and rice', price: 140, pic: 'sacks' },
  { id: 2, name: 'Salad bowl', price: 180, pic: 'strawberry' },
  { id: 3, name: 'Croissants', price: 190, pic: 'croissant' },
];
let cart = {};

function total(cart) {
  let boxes = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    boxes += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  const percent = boxes >= 20 ? 75 : boxes >= 5 ? 85 : 100;
  return Math.floor((sum * percent) / 100);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Dal and rice\\", \\"Salad bowl\\", \\"Croissants\\"], [\\"₹140\\", \\"₹180\\", \\"₹190\\"], \\"photos/sacks.jpg\\", \\"Dal and rice\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Lunch boxes</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Dal and rice', price: 140, pic: 'sacks' },
  { id: 2, name: 'Salad bowl', price: 180, pic: 'strawberry' },
  { id: 3, name: 'Croissants', price: 190, pic: 'croissant' },
];
let cart = {};

function total(cart) {
  let boxes = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    boxes += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  const percent = boxes >= 20 ? 75 : boxes >= 5 ? 85 : 100;
  return Math.floor((sum * percent) / 100);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Dal and rice', price: 140, pic: 'sacks' },
  { id: 2, name: 'Salad bowl', price: 180, pic: 'strawberry' },
  { id: 3, name: 'Croissants', price: 190, pic: 'croissant' },
];
let cart = {};

function total(cart) {
  let boxes = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    boxes += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  const percent = boxes >= 20 ? 75 : boxes >= 5 ? 85 : 100;
  return Math.floor((sum * percent) / 100);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Dal and rice − 1 +\\", \\"Salad bowl − 2 +\\"], \\"To pay: ₹500\\"]","[\\"2\\", \\"Salad bowl − 2 +\\", \\"To pay: ₹360\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** In step 3 `payText()` makes the text of `#sum`; replace it. The field `#coupon`: with `HUNGRY` (any case, spaces around it do not matter) `#sum` shows 7 % less, rounded: `To pay: ₹90 (HUNGRY)`. Any other text changes nothing. It works while typing.', hi: '**Step 4.** Step 3 mein `payText()` `#sum` ka text banata hai; use badlo. Field `#coupon`: `HUNGRY` (koi bhi case, aas-paas spaces chalein) par `#sum` 7 % kam, round: `To pay: ₹90 (HUNGRY)`. Baaki text se kuch nahi. Likhte waqt hi chale.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Lunch boxes</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Dal and rice', price: 140, pic: 'sacks' },
  { id: 2, name: 'Salad bowl', price: 180, pic: 'strawberry' },
  { id: 3, name: 'Croissants', price: 190, pic: 'croissant' },
];
let cart = {};

function total(cart) {
  let boxes = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    boxes += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  const percent = boxes >= 20 ? 75 : boxes >= 5 ? 85 : 100;
  return Math.floor((sum * percent) / 100);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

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
  { id: 1, name: 'Dal and rice', price: 140, pic: 'sacks' },
  { id: 2, name: 'Salad bowl', price: 180, pic: 'strawberry' },
  { id: 3, name: 'Croissants', price: 190, pic: 'croissant' },
];
let cart = {};

function total(cart) {
  let boxes = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    boxes += cart[p.id] ?? 0;
    sum += p.price * (cart[p.id] ?? 0);
  }
  const percent = boxes >= 20 ? 75 : boxes >= 5 ? 85 : 100;
  return Math.floor((sum * percent) / 100);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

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
  const ok = $('#coupon').value.trim().toUpperCase() === 'HUNGRY';
  const pay = total(cart);
  return ok
    ? \`To pay: ₹\${Math.round(pay * 0.93)} (HUNGRY)\`
    : \`To pay: ₹\${pay}\`;
};
$('#coupon').addEventListener('input', render);
render();`, test: 'return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["input","#coupon","hungry "],["see","#sum"],["input","#coupon","FREE"],["see","#sum"]]},["\\"To pay: ₹167 (HUNGRY)\\"","\\"To pay: ₹180\\""]);' } },
  ],
};
