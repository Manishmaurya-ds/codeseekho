export default {
  id: 'js-pj-shop-1',
  title: { en: 'Online shops: cafés, music and books', hi: 'Online shops: cafe, music aur kitaabein' },
  blocks: [
    { en: 'Twenty shops with a cart. The heart of each one is its **price rule**: every business has a different one. The products are built in three ways (template, text, helper), so that you know them all.', hi: 'Cart wali bees dukaanein. Har ek ka dil uska **price rule**: har business ka alag. Products teen tareekon se (template, text, helper), taaki sab aaye.' },
    { h: { en: 'Coffee bar', hi: 'Coffee bar' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: every third drink is free: of each three drinks (no `food`) the cheapest ones cost nothing (12 drinks → the 4 cheapest).', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: har teesri drink free: har teen drinks (`food` nahi) mein sabse sasti free (12 drinks → 4 sabse sasti).' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Coffee bar</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><p id="done"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Espresso', price: 90, pic: 'coffee' },
  { id: 2, name: 'Cappuccino', price: 140, pic: 'cup' },
  { id: 3, name: 'Croissant', price: 110, pic: 'croissant', food: 1 },
  { id: 4, name: 'Beans 250 g', price: 420, pic: 'beans', food: 1 },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Espresso', price: 90, pic: 'coffee' },
  { id: 2, name: 'Cappuccino', price: 140, pic: 'cup' },
  { id: 3, name: 'Croissant', price: 110, pic: 'croissant', food: 1 },
  { id: 4, name: 'Beans 250 g', price: 420, pic: 'beans', food: 1 },
];
let cart = {};

function total(cart) {
  const drinks = [];
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    if (p.food) sum += n * p.price;
    else for (let i = 0; i < n; i++) drinks.push(p.price);
  }
  drinks.sort((a, b) => a - b);
  return (
    sum +
    drinks.slice(Math.floor(drinks.length / 3)).reduce((a, x) => a + x, 0)
  );
}`, test: 'return jsx({"do":[["x","total({ 1: 2, 2: 1 })"],["x","total({ 1: 1, 2: 5, 3: 1 })"],["x","total({})"]]},["230","670","0"]);' } },
    { exercise: { task: { en: '**Step 2.** Copy the `<template id="card">` for each product (`cloneNode(true)`) and fill picture (`photos/….jpg`, `alt` = name), name and price (`₹90`).', hi: '**Step 2.** Har product ke liye `<template id="card">` copy karo (`cloneNode(true)`), photo (`photos/….jpg`, `alt` = naam), naam aur price (`₹90`) bharo.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Coffee bar</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><p id="done"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Espresso', price: 90, pic: 'coffee' },
  { id: 2, name: 'Cappuccino', price: 140, pic: 'cup' },
  { id: 3, name: 'Croissant', price: 110, pic: 'croissant', food: 1 },
  { id: 4, name: 'Beans 250 g', price: 420, pic: 'beans', food: 1 },
];
let cart = {};

function total(cart) {
  const drinks = [];
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    if (p.food) sum += n * p.price;
    else for (let i = 0; i < n; i++) drinks.push(p.price);
  }
  drinks.sort((a, b) => a - b);
  return (
    sum +
    drinks.slice(Math.floor(drinks.length / 3)).reduce((a, x) => a + x, 0)
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Espresso', price: 90, pic: 'coffee' },
  { id: 2, name: 'Cappuccino', price: 140, pic: 'cup' },
  { id: 3, name: 'Croissant', price: 110, pic: 'croissant', food: 1 },
  { id: 4, name: 'Beans 250 g', price: 420, pic: 'beans', food: 1 },
];
let cart = {};

function total(cart) {
  const drinks = [];
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    if (p.food) sum += n * p.price;
    else for (let i = 0; i < n; i++) drinks.push(p.price);
  }
  drinks.sort((a, b) => a - b);
  return (
    sum +
    drinks.slice(Math.floor(drinks.length / 3)).reduce((a, x) => a + x, 0)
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
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Espresso\\", \\"Cappuccino\\", \\"Croissant\\", \\"Beans 250 g\\"], [\\"₹90\\", \\"₹140\\", \\"₹110\\", \\"₹420\\"], \\"photos/coffee.jpg\\", \\"Espresso\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Coffee bar</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><p id="done"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Espresso', price: 90, pic: 'coffee' },
  { id: 2, name: 'Cappuccino', price: 140, pic: 'cup' },
  { id: 3, name: 'Croissant', price: 110, pic: 'croissant', food: 1 },
  { id: 4, name: 'Beans 250 g', price: 420, pic: 'beans', food: 1 },
];
let cart = {};

function total(cart) {
  const drinks = [];
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    if (p.food) sum += n * p.price;
    else for (let i = 0; i < n; i++) drinks.push(p.price);
  }
  drinks.sort((a, b) => a - b);
  return (
    sum +
    drinks.slice(Math.floor(drinks.length / 3)).reduce((a, x) => a + x, 0)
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
  { id: 1, name: 'Espresso', price: 90, pic: 'coffee' },
  { id: 2, name: 'Cappuccino', price: 140, pic: 'cup' },
  { id: 3, name: 'Croissant', price: 110, pic: 'croissant', food: 1 },
  { id: 4, name: 'Beans 250 g', price: 420, pic: 'beans', food: 1 },
];
let cart = {};

function total(cart) {
  const drinks = [];
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    if (p.food) sum += n * p.price;
    else for (let i = 0; i < n; i++) drinks.push(p.price);
  }
  drinks.sort((a, b) => a - b);
  return (
    sum +
    drinks.slice(Math.floor(drinks.length / 3)).reduce((a, x) => a + x, 0)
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Espresso − 1 +\\", \\"Cappuccino − 2 +\\"], \\"To pay: ₹280\\"]","[\\"2\\", \\"Cappuccino − 2 +\\", \\"To pay: ₹280\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** `#order` empties the cart and shows `Order 101: ready in 7 minutes` in `#done`: the numbers go up from 101, and an order takes 3 minutes plus 2 per piece. With an empty cart nothing happens.', hi: '**Step 4.** `#order` cart khaali kare, `#done` mein `Order 101: ready in 7 minutes`: numbers 101 se badhein, time 3 minute plus har piece 2. Khaali cart par kuch nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; } #shop article { border-radius: 16px; background: var(--card); overflow: hidden; } #shop img { display: block; width: 100%; height: 110px; object-fit: cover; } #shop h3 { margin: 10px 12px 2px; font-size: 16px; } #shop p { margin: 0 12px 10px; color: var(--soft); } #shop button { width: calc(100% - 24px); margin: 0 12px 12px; padding: 9px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); font-weight: 600; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Coffee bar</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><p id="done"></p></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Espresso', price: 90, pic: 'coffee' },
  { id: 2, name: 'Cappuccino', price: 140, pic: 'cup' },
  { id: 3, name: 'Croissant', price: 110, pic: 'croissant', food: 1 },
  { id: 4, name: 'Beans 250 g', price: 420, pic: 'beans', food: 1 },
];
let cart = {};

function total(cart) {
  const drinks = [];
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    if (p.food) sum += n * p.price;
    else for (let i = 0; i < n; i++) drinks.push(p.price);
  }
  drinks.sort((a, b) => a - b);
  return (
    sum +
    drinks.slice(Math.floor(drinks.length / 3)).reduce((a, x) => a + x, 0)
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
  { id: 1, name: 'Espresso', price: 90, pic: 'coffee' },
  { id: 2, name: 'Cappuccino', price: 140, pic: 'cup' },
  { id: 3, name: 'Croissant', price: 110, pic: 'croissant', food: 1 },
  { id: 4, name: 'Beans 250 g', price: 420, pic: 'beans', food: 1 },
];
let cart = {};

function total(cart) {
  const drinks = [];
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    if (p.food) sum += n * p.price;
    else for (let i = 0; i < n; i++) drinks.push(p.price);
  }
  drinks.sort((a, b) => a - b);
  return (
    sum +
    drinks.slice(Math.floor(drinks.length / 3)).reduce((a, x) => a + x, 0)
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
    { h: { en: 'Sound store', hi: 'Sound store' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: the prices are without tax: add 18 % GST and round to whole rupees; from 10000 (before tax) 5 % off first.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: prices bina tax: 18 % GST jodo, poore rupees mein round; 10000 (tax se pehle) se pehle 5 % off.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Sound store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Studio One', price: 7990, pic: 'headphones' },
  { id: 2, name: 'Travel Mini', price: 3490, pic: 'headphones' },
  { id: 3, name: 'Classic telephone', price: 5290, pic: 'telephone' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Studio One', price: 7990, pic: 'headphones' },
  { id: 2, name: 'Travel Mini', price: 3490, pic: 'headphones' },
  { id: 3, name: 'Classic telephone', price: 5290, pic: 'telephone' },
];
let cart = {};

function total(cart) {
  const net = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  return Math.round(net * (net >= 10000 ? 0.95 : 1) * 1.18);
}`, test: 'return jsx({"do":[["x","total({ 2: 1 })"],["x","total({ 1: 1, 3: 1 })"],["x","total({ 1: 2 })"]]},["4118","14887","17914"]);' } },
    { exercise: { task: { en: '**Step 2.** Build the products with **one** template text and `innerHTML`: `<article data-id="1"><img src="photos/….jpg" alt="name"><h3>name</h3><p>₹90</p><button>Add</button></article>` (the data are our own, so this is safe).', hi: '**Step 2.** Products **ek** template text aur `innerHTML` se: `<article data-id="1"><img src="photos/….jpg" alt="naam"><h3>naam</h3><p>₹90</p><button>Add</button></article>` (data apna hai, isliye safe).' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Sound store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Studio One', price: 7990, pic: 'headphones' },
  { id: 2, name: 'Travel Mini', price: 3490, pic: 'headphones' },
  { id: 3, name: 'Classic telephone', price: 5290, pic: 'telephone' },
];
let cart = {};

function total(cart) {
  const net = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  return Math.round(net * (net >= 10000 ? 0.95 : 1) * 1.18);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Studio One', price: 7990, pic: 'headphones' },
  { id: 2, name: 'Travel Mini', price: 3490, pic: 'headphones' },
  { id: 3, name: 'Classic telephone', price: 5290, pic: 'telephone' },
];
let cart = {};

function total(cart) {
  const net = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  return Math.round(net * (net >= 10000 ? 0.95 : 1) * 1.18);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Studio One\\", \\"Travel Mini\\", \\"Classic telephone\\"], [\\"₹7990\\", \\"₹3490\\", \\"₹5290\\"], \\"photos/headphones.jpg\\", \\"Studio One\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Sound store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Studio One', price: 7990, pic: 'headphones' },
  { id: 2, name: 'Travel Mini', price: 3490, pic: 'headphones' },
  { id: 3, name: 'Classic telephone', price: 5290, pic: 'telephone' },
];
let cart = {};

function total(cart) {
  const net = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  return Math.round(net * (net >= 10000 ? 0.95 : 1) * 1.18);
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Studio One', price: 7990, pic: 'headphones' },
  { id: 2, name: 'Travel Mini', price: 3490, pic: 'headphones' },
  { id: 3, name: 'Classic telephone', price: 5290, pic: 'telephone' },
];
let cart = {};

function total(cart) {
  const net = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  return Math.round(net * (net >= 10000 ? 0.95 : 1) * 1.18);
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Studio One − 1 +\\", \\"Travel Mini − 2 +\\"], \\"To pay: ₹16781\\"]","[\\"2\\", \\"Travel Mini − 2 +\\", \\"To pay: ₹8236\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** In step 3 `payText()` makes the text of `#sum`; replace it. The field `#coupon`: with `SOUND10` (any case, spaces around it do not matter) `#sum` shows 10 % less, rounded: `To pay: ₹90 (SOUND10)`. Any other text changes nothing. It works while typing.', hi: '**Step 4.** Step 3 mein `payText()` `#sum` ka text banata hai; use badlo. Field `#coupon`: `SOUND10` (koi bhi case, aas-paas spaces chalein) par `#sum` 10 % kam, round: `To pay: ₹90 (SOUND10)`. Baaki text se kuch nahi. Likhte waqt hi chale.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Sound store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><input id="coupon" placeholder="Coupon"></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Studio One', price: 7990, pic: 'headphones' },
  { id: 2, name: 'Travel Mini', price: 3490, pic: 'headphones' },
  { id: 3, name: 'Classic telephone', price: 5290, pic: 'telephone' },
];
let cart = {};

function total(cart) {
  const net = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  return Math.round(net * (net >= 10000 ? 0.95 : 1) * 1.18);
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
  { id: 1, name: 'Studio One', price: 7990, pic: 'headphones' },
  { id: 2, name: 'Travel Mini', price: 3490, pic: 'headphones' },
  { id: 3, name: 'Classic telephone', price: 5290, pic: 'telephone' },
];
let cart = {};

function total(cart) {
  const net = PRODUCTS.reduce((s, p) => s + p.price * (cart[p.id] ?? 0), 0);
  return Math.round(net * (net >= 10000 ? 0.95 : 1) * 1.18);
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
  const ok = $('#coupon').value.trim().toUpperCase() === 'SOUND10';
  const pay = total(cart);
  return ok
    ? \`To pay: ₹\${Math.round(pay * 0.9)} (SOUND10)\`
    : \`To pay: ₹\${pay}\`;
};
$('#coupon').addEventListener('input', render);
render();`, test: 'return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["input","#coupon","sound10 "],["see","#sum"],["input","#coupon","FREE"],["see","#sum"]]},["\\"To pay: ₹3706 (SOUND10)\\"","\\"To pay: ₹4118\\""]);' } },
    { h: { en: 'Watch store', hi: 'Watch store' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: a strap (`id` 3) costs half if there is a watch in the cart, one per watch.', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: cart mein watch ho toh strap (`id` 3) aadhi price, har watch par ek.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Watch store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Field 38', price: 8900, pic: 'watch' },
  { id: 2, name: 'Diver 41', price: 15900, pic: 'watch' },
  { id: 3, name: 'Leather strap', price: 1200, pic: 'watch' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Field 38', price: 8900, pic: 'watch' },
  { id: 2, name: 'Diver 41', price: 15900, pic: 'watch' },
  { id: 3, name: 'Leather strap', price: 1200, pic: 'watch' },
];
let cart = {};

function total(cart) {
  const watches = (cart[1] ?? 0) + (cart[2] ?? 0);
  const straps = cart[3] ?? 0;
  const cheap = Math.min(watches, straps);
  return (
    (cart[1] ?? 0) * PRODUCTS[0].price +
    (cart[2] ?? 0) * PRODUCTS[1].price +
    (straps - cheap) * PRODUCTS[2].price +
    (cheap * PRODUCTS[2].price) / 2
  );
}`, test: 'return jsx({"do":[["x","total({ 1: 1, 3: 2 })"],["x","total({ 3: 1 })"],["x","total({ 2: 2, 3: 1 })"]]},["10700","1200","32400"]);' } },
    { exercise: { task: { en: '**Step 2.** Write a helper `make(tag, props, ...children)` that builds an element, and with it the products: `article` (with `data-id`) of `img` (`photos/….jpg`, `alt` = name), `h3`, `p` (`₹90`) and `button` (`Add`).', hi: '**Step 2.** Helper `make(tag, props, ...children)` likho jo element banaye, usse products: `article` (`data-id` ke saath) mein `img` (`photos/….jpg`, `alt` = naam), `h3`, `p` (`₹90`) aur `button` (`Add`).' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Watch store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Field 38', price: 8900, pic: 'watch' },
  { id: 2, name: 'Diver 41', price: 15900, pic: 'watch' },
  { id: 3, name: 'Leather strap', price: 1200, pic: 'watch' },
];
let cart = {};

function total(cart) {
  const watches = (cart[1] ?? 0) + (cart[2] ?? 0);
  const straps = cart[3] ?? 0;
  const cheap = Math.min(watches, straps);
  return (
    (cart[1] ?? 0) * PRODUCTS[0].price +
    (cart[2] ?? 0) * PRODUCTS[1].price +
    (straps - cheap) * PRODUCTS[2].price +
    (cheap * PRODUCTS[2].price) / 2
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Field 38', price: 8900, pic: 'watch' },
  { id: 2, name: 'Diver 41', price: 15900, pic: 'watch' },
  { id: 3, name: 'Leather strap', price: 1200, pic: 'watch' },
];
let cart = {};

function total(cart) {
  const watches = (cart[1] ?? 0) + (cart[2] ?? 0);
  const straps = cart[3] ?? 0;
  const cheap = Math.min(watches, straps);
  return (
    (cart[1] ?? 0) * PRODUCTS[0].price +
    (cart[2] ?? 0) * PRODUCTS[1].price +
    (straps - cheap) * PRODUCTS[2].price +
    (cheap * PRODUCTS[2].price) / 2
  );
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
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Field 38\\", \\"Diver 41\\", \\"Leather strap\\"], [\\"₹8900\\", \\"₹15900\\", \\"₹1200\\"], \\"photos/watch.jpg\\", \\"Field 38\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Watch store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Field 38', price: 8900, pic: 'watch' },
  { id: 2, name: 'Diver 41', price: 15900, pic: 'watch' },
  { id: 3, name: 'Leather strap', price: 1200, pic: 'watch' },
];
let cart = {};

function total(cart) {
  const watches = (cart[1] ?? 0) + (cart[2] ?? 0);
  const straps = cart[3] ?? 0;
  const cheap = Math.min(watches, straps);
  return (
    (cart[1] ?? 0) * PRODUCTS[0].price +
    (cart[2] ?? 0) * PRODUCTS[1].price +
    (straps - cheap) * PRODUCTS[2].price +
    (cheap * PRODUCTS[2].price) / 2
  );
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
  { id: 1, name: 'Field 38', price: 8900, pic: 'watch' },
  { id: 2, name: 'Diver 41', price: 15900, pic: 'watch' },
  { id: 3, name: 'Leather strap', price: 1200, pic: 'watch' },
];
let cart = {};

function total(cart) {
  const watches = (cart[1] ?? 0) + (cart[2] ?? 0);
  const straps = cart[3] ?? 0;
  const cheap = Math.min(watches, straps);
  return (
    (cart[1] ?? 0) * PRODUCTS[0].price +
    (cart[2] ?? 0) * PRODUCTS[1].price +
    (straps - cheap) * PRODUCTS[2].price +
    (cheap * PRODUCTS[2].price) / 2
  );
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Field 38 − 1 +\\", \\"Diver 41 − 2 +\\"], \\"To pay: ₹40700\\"]","[\\"2\\", \\"Diver 41 − 2 +\\", \\"To pay: ₹31800\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** Keep the cart in `localStorage` under `watches` as JSON after each change, and load it when the page opens (broken or missing data: an empty cart). (`render` is a variable here: keep the old function, then put a new one that calls it first.)', hi: '**Step 4.** Cart har change ke baad `localStorage` mein `watches` ke neeche JSON, page khulne par load (toota ya nahi: khaali cart). (`render` yahan variable hai: purana function rakho, naya daalo jo pehle use bulaye.)' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Watch store</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Field 38', price: 8900, pic: 'watch' },
  { id: 2, name: 'Diver 41', price: 15900, pic: 'watch' },
  { id: 3, name: 'Leather strap', price: 1200, pic: 'watch' },
];
let cart = {};

function total(cart) {
  const watches = (cart[1] ?? 0) + (cart[2] ?? 0);
  const straps = cart[3] ?? 0;
  const cheap = Math.min(watches, straps);
  return (
    (cart[1] ?? 0) * PRODUCTS[0].price +
    (cart[2] ?? 0) * PRODUCTS[1].price +
    (straps - cheap) * PRODUCTS[2].price +
    (cheap * PRODUCTS[2].price) / 2
  );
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
  { id: 1, name: 'Field 38', price: 8900, pic: 'watch' },
  { id: 2, name: 'Diver 41', price: 15900, pic: 'watch' },
  { id: 3, name: 'Leather strap', price: 1200, pic: 'watch' },
];
let cart = {};

function total(cart) {
  const watches = (cart[1] ?? 0) + (cart[2] ?? 0);
  const straps = cart[3] ?? 0;
  const cheap = Math.min(watches, straps);
  return (
    (cart[1] ?? 0) * PRODUCTS[0].price +
    (cart[2] ?? 0) * PRODUCTS[1].price +
    (straps - cheap) * PRODUCTS[2].price +
    (cheap * PRODUCTS[2].price) / 2
  );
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
  localStorage.setItem('watches', JSON.stringify(cart));
};
function load() {
  try {
    return JSON.parse(localStorage.getItem('watches')) ?? {};
  } catch {
    return {};
  }
}
cart = load();
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["x","JSON.parse(localStorage.getItem('watches'))"],["x","(() => { localStorage.setItem('watches', '{\\"2\\":3}'); const a = load(); localStorage.setItem('watches', '{oops'); return [a, load()]; })()"]]},["{ 1: 2 }","[{ 2: 3 }, {}]"]);` } },
    { h: { en: 'Perfume house', hi: 'Perfume house' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: each piece is wrapped for ₹50; from three pieces on wrapping is free, and from five on there are 8 % off (rounded).', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: har piece ki wrapping ₹50; teen pieces se free, paanch se 8 % off (round).' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Perfume house</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rose 50 ml', price: 2400, pic: 'perfume' },
  { id: 2, name: 'Oud 50 ml', price: 3900, pic: 'perfume' },
  { id: 3, name: 'Citrus serum', price: 1450, pic: 'serum' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rose 50 ml', price: 2400, pic: 'perfume' },
  { id: 2, name: 'Oud 50 ml', price: 3900, pic: 'perfume' },
  { id: 3, name: 'Citrus serum', price: 1450, pic: 'serum' },
];
let cart = {};

function total(cart) {
  let pieces = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    pieces += n;
    sum += n * p.price;
  }
  if (pieces < 3) return sum + pieces * 50;
  return Math.round(pieces >= 5 ? sum * 0.92 : sum);
}`, test: 'return jsx({"do":[["x","total({ 1: 1, 3: 1 })"],["x","total({ 1: 3 })"],["x","total({ 1: 2, 2: 2, 3: 1 })"]]},["3950","7200","12926"]);' } },
    { exercise: { task: { en: '**Step 2.** Copy the `<template id="card">` for each product (`cloneNode(true)`) and fill picture (`photos/….jpg`, `alt` = name), name and price (`₹90`).', hi: '**Step 2.** Har product ke liye `<template id="card">` copy karo (`cloneNode(true)`), photo (`photos/….jpg`, `alt` = naam), naam aur price (`₹90`) bharo.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Perfume house</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rose 50 ml', price: 2400, pic: 'perfume' },
  { id: 2, name: 'Oud 50 ml', price: 3900, pic: 'perfume' },
  { id: 3, name: 'Citrus serum', price: 1450, pic: 'serum' },
];
let cart = {};

function total(cart) {
  let pieces = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    pieces += n;
    sum += n * p.price;
  }
  if (pieces < 3) return sum + pieces * 50;
  return Math.round(pieces >= 5 ? sum * 0.92 : sum);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rose 50 ml', price: 2400, pic: 'perfume' },
  { id: 2, name: 'Oud 50 ml', price: 3900, pic: 'perfume' },
  { id: 3, name: 'Citrus serum', price: 1450, pic: 'serum' },
];
let cart = {};

function total(cart) {
  let pieces = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    pieces += n;
    sum += n * p.price;
  }
  if (pieces < 3) return sum + pieces * 50;
  return Math.round(pieces >= 5 ? sum * 0.92 : sum);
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
}`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Rose 50 ml\\", \\"Oud 50 ml\\", \\"Citrus serum\\"], [\\"₹2400\\", \\"₹3900\\", \\"₹1450\\"], \\"photos/perfume.jpg\\", \\"Rose 50 ml\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Perfume house</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rose 50 ml', price: 2400, pic: 'perfume' },
  { id: 2, name: 'Oud 50 ml', price: 3900, pic: 'perfume' },
  { id: 3, name: 'Citrus serum', price: 1450, pic: 'serum' },
];
let cart = {};

function total(cart) {
  let pieces = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    pieces += n;
    sum += n * p.price;
  }
  if (pieces < 3) return sum + pieces * 50;
  return Math.round(pieces >= 5 ? sum * 0.92 : sum);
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
  { id: 1, name: 'Rose 50 ml', price: 2400, pic: 'perfume' },
  { id: 2, name: 'Oud 50 ml', price: 3900, pic: 'perfume' },
  { id: 3, name: 'Citrus serum', price: 1450, pic: 'serum' },
];
let cart = {};

function total(cart) {
  let pieces = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    pieces += n;
    sum += n * p.price;
  }
  if (pieces < 3) return sum + pieces * 50;
  return Math.round(pieces >= 5 ? sum * 0.92 : sum);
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Rose 50 ml − 1 +\\", \\"Oud 50 ml − 2 +\\"], \\"To pay: ₹10200\\"]","[\\"2\\", \\"Oud 50 ml − 2 +\\", \\"To pay: ₹7900\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** `#order` writes a receipt into `#receipt`, 28 characters wide: the title `Perfume house` in the middle (`padStart` with half of the free places, rounded down), 28 times `-`, one line per product `2 × name` with the plain price × number at the right edge, `-` again, and `TOTAL` with `total(cart)` at the right. Then the cart is empty.', hi: '**Step 4.** `#order` `#receipt` mein 28 characters chaudi receipt likhe: title `Perfume house` beech mein (`padStart`, khaali jagah ka aadha neeche round), 28 baar `-`, har product ki line `2 × naam` aur price × ginti daayein kinare, phir `-`, aur `TOTAL` `total(cart)` daayein. Phir cart khaali.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: grid; gap: 10px; } #shop article { display: grid; grid-template-columns: 84px 1fr auto; gap: 0 14px; align-items: center; padding: 10px; border-radius: 18px; background: var(--card); } #shop img { grid-row: span 2; width: 84px; height: 72px; border-radius: 12px; object-fit: cover; } #shop h3 { margin: 0; align-self: end; font-size: 17px; } #shop p { grid-column: 2; margin: 0; align-self: start; color: var(--soft); } #shop button { grid-column: 3; grid-row: 1 / 3; padding: 10px 15px; border: 2px solid var(--accent); border-radius: 99px; background: none; color: var(--accent); font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Perfume house</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p><button id="order">Order</button><pre id="receipt"></pre></section>
<template id="card"><article><img><h3></h3><p></p><button>Add</button></article></template>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Rose 50 ml', price: 2400, pic: 'perfume' },
  { id: 2, name: 'Oud 50 ml', price: 3900, pic: 'perfume' },
  { id: 3, name: 'Citrus serum', price: 1450, pic: 'serum' },
];
let cart = {};

function total(cart) {
  let pieces = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    pieces += n;
    sum += n * p.price;
  }
  if (pieces < 3) return sum + pieces * 50;
  return Math.round(pieces >= 5 ? sum * 0.92 : sum);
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
  { id: 1, name: 'Rose 50 ml', price: 2400, pic: 'perfume' },
  { id: 2, name: 'Oud 50 ml', price: 3900, pic: 'perfume' },
  { id: 3, name: 'Citrus serum', price: 1450, pic: 'serum' },
];
let cart = {};

function total(cart) {
  let pieces = 0;
  let sum = 0;
  for (const p of PRODUCTS) {
    const n = cart[p.id] ?? 0;
    pieces += n;
    sum += n * p.price;
  }
  if (pieces < 3) return sum + pieces * 50;
  return Math.round(pieces >= 5 ? sum * 0.92 : sum);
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

function receipt() {
  const line = (a, b) => a + String(b).padStart(28 - a.length);
  const title = 'Perfume house';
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
});`, test: `return jsx({"do":[["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(1) button"],["click","#shop article:nth-of-type(2) button"],["click","#order"],["x","document.querySelector('#receipt').textContent"],["x","[see('#count'), document.querySelectorAll('#lines li').length]"]]},["\\"       Perfume house\\\\n----------------------------\\\\n2 × Rose 50 ml          4800\\\\n1 × Oud 50 ml           3900\\\\n----------------------------\\\\nTOTAL                   8700\\"","[\\"0\\", 0]"]);` } },
    { h: { en: 'Bookshop', hi: 'Kitaabon ki dukaan' } },
    { result: 19 },
    { exercise: { task: { en: '**Step 1.** `cart` looks like `{ 2: 1 }`: product with `id` 2, once. Write `total(cart)`, the amount to pay: different books count: 2 different ones 5 % off, 3: 10 %, 4: 20 %, on everything (rounded).', hi: '**Step 1.** `cart` aisa: `{ 2: 1 }`: `id` 2 wala product, ek baar. `total(cart)` likho, dene wali rakam: alag alag kitaabein ginti: 2 alag 5 % off, 3: 10 %, 4: 20 %, sab par (round).' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Bookshop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Home cooking', price: 650, pic: 'cookbook' },
  { id: 2, name: 'Paper and ink', price: 380, pic: 'paper' },
  { id: 3, name: 'Night sky', price: 540, pic: 'stars' },
  { id: 4, name: 'Walks in the hills', price: 420, pic: 'hills' },
];
let cart = {};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Home cooking', price: 650, pic: 'cookbook' },
  { id: 2, name: 'Paper and ink', price: 380, pic: 'paper' },
  { id: 3, name: 'Night sky', price: 540, pic: 'stars' },
  { id: 4, name: 'Walks in the hills', price: 420, pic: 'hills' },
];
let cart = {};

function total(cart) {
  const chosen = PRODUCTS.filter((p) => cart[p.id]);
  const sum = chosen.reduce((s, p) => s + p.price * cart[p.id], 0);
  return Math.round(sum * (1 - [0, 0, 0.05, 0.1, 0.2][chosen.length]));
}`, test: 'return jsx({"do":[["x","total({ 1: 3 })"],["x","total({ 1: 1, 2: 1, 3: 1 })"],["x","total({ 1: 1, 2: 1, 3: 1, 4: 2 })"]]},["1950","1413","1928"]);' } },
    { exercise: { task: { en: '**Step 2.** Build the products with **one** template text and `innerHTML`: `<article data-id="1"><img src="photos/….jpg" alt="name"><h3>name</h3><p>₹90</p><button>Add</button></article>` (the data are our own, so this is safe).', hi: '**Step 2.** Products **ek** template text aur `innerHTML` se: `<article data-id="1"><img src="photos/….jpg" alt="naam"><h3>naam</h3><p>₹90</p><button>Add</button></article>` (data apna hai, isliye safe).' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Bookshop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Home cooking', price: 650, pic: 'cookbook' },
  { id: 2, name: 'Paper and ink', price: 380, pic: 'paper' },
  { id: 3, name: 'Night sky', price: 540, pic: 'stars' },
  { id: 4, name: 'Walks in the hills', price: 420, pic: 'hills' },
];
let cart = {};

function total(cart) {
  const chosen = PRODUCTS.filter((p) => cart[p.id]);
  const sum = chosen.reduce((s, p) => s + p.price * cart[p.id], 0);
  return Math.round(sum * (1 - [0, 0, 0.05, 0.1, 0.2][chosen.length]));
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Home cooking', price: 650, pic: 'cookbook' },
  { id: 2, name: 'Paper and ink', price: 380, pic: 'paper' },
  { id: 3, name: 'Night sky', price: 540, pic: 'stars' },
  { id: 4, name: 'Walks in the hills', price: 420, pic: 'hills' },
];
let cart = {};

function total(cart) {
  const chosen = PRODUCTS.filter((p) => cart[p.id]);
  const sum = chosen.reduce((s, p) => s + p.price * cart[p.id], 0);
  return Math.round(sum * (1 - [0, 0, 0.05, 0.1, 0.2][chosen.length]));
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');`, test: `return jsx({"do":[["x","[see('#shop h3'), see('#shop p'), document.querySelector('#shop img').getAttribute('src'), document.querySelector('#shop img').alt]"],["x","document.querySelector('#shop article:nth-of-type(2)').dataset.id"]]},["[[\\"Home cooking\\", \\"Paper and ink\\", \\"Night sky\\", \\"Walks in the hills\\"], [\\"₹650\\", \\"₹380\\", \\"₹540\\", \\"₹420\\"], \\"photos/cookbook.jpg\\", \\"Home cooking\\"]","\\"2\\""]);` } },
    { exercise: { task: { en: '**Step 3.** `render()` shows the cart: `#count` the number of pieces; per product a `<li data-id="2"><span>name</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` in `#lines`; `#sum` `To pay: ₹140`. `Add`, `+` and `−` change the cart (0 pieces: the line goes away).', hi: '**Step 3.** `render()` cart dikhaye: `#count` pieces ki ginti; har product `<li data-id="2"><span>naam</span><button class="less">−</button><b>1</b><button class="more">+</button></li>` `#lines` mein; `#sum` `To pay: ₹140`. `Add`, `+`, `−` cart badlein (0 pieces: line hate).' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Bookshop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Home cooking', price: 650, pic: 'cookbook' },
  { id: 2, name: 'Paper and ink', price: 380, pic: 'paper' },
  { id: 3, name: 'Night sky', price: 540, pic: 'stars' },
  { id: 4, name: 'Walks in the hills', price: 420, pic: 'hills' },
];
let cart = {};

function total(cart) {
  const chosen = PRODUCTS.filter((p) => cart[p.id]);
  const sum = chosen.reduce((s, p) => s + p.price * cart[p.id], 0);
  return Math.round(sum * (1 - [0, 0, 0.05, 0.1, 0.2][chosen.length]));
}

$('#shop').innerHTML = PRODUCTS.map(
  (p) =>
    \`<article data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" alt="\${p.name}"><h3>\${p.name}</h3><p>₹\${p.price}</p><button>Add</button></article>\`,
).join('');

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Home cooking', price: 650, pic: 'cookbook' },
  { id: 2, name: 'Paper and ink', price: 380, pic: 'paper' },
  { id: 3, name: 'Night sky', price: 540, pic: 'stars' },
  { id: 4, name: 'Walks in the hills', price: 420, pic: 'hills' },
];
let cart = {};

function total(cart) {
  const chosen = PRODUCTS.filter((p) => cart[p.id]);
  const sum = chosen.reduce((s, p) => s + p.price * cart[p.id], 0);
  return Math.round(sum * (1 - [0, 0, 0.05, 0.1, 0.2][chosen.length]));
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
render();`, test: `return jsx({"do":[["click","#shop article:nth-of-type(2) button"],["click","#shop article:nth-of-type(1) button"],["click","#lines li:nth-child(2) .more"],["x","[see('#count'), see('#lines li'), see('#sum')]"],["click","#lines li:nth-child(1) .less"],["x","[see('#count'), see('#lines li'), see('#sum')]"]]},["[\\"3\\", [\\"Home cooking − 1 +\\", \\"Paper and ink − 2 +\\"], \\"To pay: ₹1340\\"]","[\\"2\\", \\"Paper and ink − 2 +\\", \\"To pay: ₹760\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** A heart button (`<button class="fav" aria-pressed="false">♡</button>`) at the end of each product: a click makes it `♥`, `aria-pressed="true"` and class `on`, a second click takes it back. Products with a heart always stand first (otherwise the old order).', hi: '**Step 4.** Har product ke ant mein heart button (`<button class="fav" aria-pressed="false">♡</button>`): click `♥`, `aria-pressed="true"` aur class `on`, doosra click wapas. Heart wale hamesha pehle (warna purana order).' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; } .top h2 { margin: 0; font-size: 24px; } #count { min-width: 26px; padding: 5px 9px; border-radius: 99px; background: var(--accent); color: var(--on); font-weight: 700; text-align: center; }
  #shop { display: flex; gap: 14px; padding-bottom: 8px; overflow-x: auto; scroll-snap-type: x mandatory; } #shop article { position: relative; flex: 0 0 190px; height: 230px; border-radius: 22px; overflow: hidden; scroll-snap-align: start; color: white; } #shop img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } #shop article::before { content: ''; position: absolute; inset: 40% 0 0; z-index: 1; background: linear-gradient(transparent, #000c); } #shop h3, #shop p { position: absolute; z-index: 2; left: 16px; margin: 0; } #shop h3 { bottom: 42px; font-size: 18px; } #shop p { bottom: 18px; } #shop button { position: absolute; z-index: 2; right: 14px; bottom: 14px; padding: 9px 14px; border: 0; border-radius: 99px; background: white; color: black; font-weight: 700; }
  #cart { margin-top: 18px; padding: 16px; border-radius: 18px; background: var(--card); } #lines { margin: 0; padding: 0; list-style: none; } #lines li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--line); } #lines span { flex: 1; } #lines button { width: 32px; height: 32px; padding: 0; border: 1px solid var(--line); border-radius: 50%; background: none; } #sum { margin: 12px 0 0; font-size: 20px; font-weight: 700; } #cart input { box-sizing: border-box; width: 100%; margin-top: 10px; padding: 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); } #cart > button { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on); font-weight: 700; } #cart > button:disabled { opacity: .4; } #shop .fav { position: static; width: auto; } #shop .on { background: gold; color: black; }
}
</style>
<header class="top"><h2>Bookshop</h2><span id="count">0</span></header>
<div id="shop"></div>
<section id="cart"><ul id="lines"></ul><p id="sum"></p></section>`, starter: `const $ = (selector) => document.querySelector(selector);
const PRODUCTS = [
  { id: 1, name: 'Home cooking', price: 650, pic: 'cookbook' },
  { id: 2, name: 'Paper and ink', price: 380, pic: 'paper' },
  { id: 3, name: 'Night sky', price: 540, pic: 'stars' },
  { id: 4, name: 'Walks in the hills', price: 420, pic: 'hills' },
];
let cart = {};

function total(cart) {
  const chosen = PRODUCTS.filter((p) => cart[p.id]);
  const sum = chosen.reduce((s, p) => s + p.price * cart[p.id], 0);
  return Math.round(sum * (1 - [0, 0, 0.05, 0.1, 0.2][chosen.length]));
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
  { id: 1, name: 'Home cooking', price: 650, pic: 'cookbook' },
  { id: 2, name: 'Paper and ink', price: 380, pic: 'paper' },
  { id: 3, name: 'Night sky', price: 540, pic: 'stars' },
  { id: 4, name: 'Walks in the hills', price: 420, pic: 'hills' },
];
let cart = {};

function total(cart) {
  const chosen = PRODUCTS.filter((p) => cart[p.id]);
  const sum = chosen.reduce((s, p) => s + p.price * cart[p.id], 0);
  return Math.round(sum * (1 - [0, 0, 0.05, 0.1, 0.2][chosen.length]));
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
}`, test: `return jsx({"do":[["click","[data-id=\\"3\\"] .fav"],["x","[[...document.querySelectorAll('#shop h3')].map((h) => h.textContent), see('#count')]"],["click","[data-id=\\"2\\"] .fav"],["click","[data-id=\\"3\\"] .fav"],["x","[[...document.querySelectorAll('#shop h3')].map((h) => h.textContent), see('.fav.on')]"]]},["[[\\"Night sky\\", \\"Home cooking\\", \\"Paper and ink\\", \\"Walks in the hills\\"], \\"0\\"]","[[\\"Paper and ink\\", \\"Home cooking\\", \\"Night sky\\", \\"Walks in the hills\\"], \\"♥\\"]"]);` } },
  ],
};
