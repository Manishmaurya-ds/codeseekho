export default {
  id: 'js-big-food',
  title: { en: 'Food delivery (like Swiggy, Zomato)', hi: 'Khana delivery (Swiggy, Zomato jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`etaFood\`. Minutes until the food is there: cooking (\`cook\`), and at the same time the rider goes to the restaurant (\`toShop\` km); then to you (\`toYou\` km). 20 km/h, 4 minutes at the door in addition. Round up to 5 minutes.

- \`etaFood(20, 2, 3)\` → \`35\`
- \`etaFood(5, 4, 1)\` → \`20\``, hi: `Function \`etaFood\` likho. Khana kitne minute mein: pakna (\`cook\`), saath mein rider restaurant jaaye (\`toShop\` km); phir tum tak (\`toYou\` km). 20 km/h, darwaze par 4 minute aur. 5 minute tak upar round.

- \`etaFood(20, 2, 3)\` → \`35\`
- \`etaFood(5, 4, 1)\` → \`20\`` }, starter: `function etaFood(cook, toShop, toYou) {
  
}`, solution: `function etaFood(cook, toShop, toYou) {
  return Math.ceil((Math.max(cook, toShop * 3) + toYou * 3 + 4) / 5) * 5;
}`, test: 'return jsx({"f":"etaFood","args":["20, 2, 3","5, 4, 1","0, 0, 0"]},["35","20","5"]);' } },
    { exercise: { task: { en: `Write the function \`batchOrders\`. One rider, two orders? \`orders\` = \`[{ id, shop, x, y }]\`. Join two neighbours in the list if they come from the same shop and their addresses are at most 2 apart (\`|dx| + |dy|\`); each order only once: \`[[1, 2], [3]]\`.

- \`batchOrders([])\` → \`[]\``, hi: `Function \`batchOrders\` likho. Ek rider, do orders? \`orders\` = \`[{ id, shop, x, y }]\`. List ke do padosi jodo agar shop same aur pate max 2 door (\`|dx| + |dy|\`); har order ek baar: \`[[1, 2], [3]]\`.

- \`batchOrders([])\` → \`[]\`` }, starter: `function batchOrders(orders) {
  
}`, solution: `function batchOrders(orders) {
  const out = [];
  for (let i = 0; i < orders.length; i++) {
    const [a, b] = [orders[i], orders[i + 1]];
    if (
      b &&
      a.shop === b.shop &&
      Math.abs(a.x - b.x) + Math.abs(a.y - b.y) <= 2
    ) {
      out.push([a.id, b.id]);
      i++;
    } else out.push([a.id]);
  }
  return out;
}`, test: `return jsx({"f":"batchOrders","args":["[{ id: 1, shop: 'A', x: 0, y: 0 }, { id: 2, shop: 'A', x: 1, y: 1 }, { id: 3, shop: 'A', x: 1, y: 2 }, { id: 4, shop: 'B', x: 1, y: 2 }]","[]"]},["[[1, 2], [3], [4]]","[]"]);` } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `render()`: `#shops` a button per restaurant (`<img src="photos/….jpg" alt=""><b>name</b><small>35 min</small>`, the open one `on`; the fastest first); `#menu` its dishes: `<ul><li><i class="v"></i><span>Dal and rice<small>₹160</small></span><button>Add</button></li>` (`v` for vegetarian). `#veg` hides the others. Clicks on a restaurant open it. (`open` is the place in `SHOPS`.)', hi: '**Step 1.** `render()`: `#shops` har restaurant ka button (`<img src="photos/….jpg" alt=""><b>naam</b><small>35 min</small>`, khula `on`; sabse tez pehle); `#menu` uski dishes: `<ul><li><i class="v"></i><span>Dal and rice<small>₹160</small></span><button>Add</button></li>` (veg par `v`). `#veg` baaki chhupaye. Restaurant par click khole. (`open` `SHOPS` mein jagah hai.)' }, html: `<style data-cs>
@layer base {
  html { background: #fff6ec; } body { max-width: 430px; margin: auto; padding: 14px 14px 80px; color: #321b10; font-family: ui-rounded, 'Segoe UI', system-ui, sans-serif; } .veg { display: block; margin-bottom: 12px; } .veg input { accent-color: #2f8f46; width: 18px; height: 18px; vertical-align: -3px; } #shops { display: flex; gap: 12px; overflow-x: auto; } #shops button { position: relative; flex: 0 0 190px; padding: 0 0 12px; border: 0; border-radius: 20px; background: white; font: inherit; text-align: left; overflow: hidden; } #shops img { display: block; width: 100%; height: 105px; object-fit: cover; } #shops b, #shops small { display: block; padding: 0 14px; } #shops b { padding-top: 10px; } #shops small { color: #8a6d5c; } #shops .on { outline: 3px solid #e4572e; } #menu li { display: grid; grid-template-columns: auto 1fr auto; gap: 10px; align-items: center; padding: 13px 0; border-bottom: 1px dashed #e5cfbd; } #menu ul { padding: 0; list-style: none; } #menu i { width: 12px; height: 12px; border: 2px solid; border-radius: 3px; color: #b3261e; background: radial-gradient(currentColor 45%, transparent 50%); } #menu i.v { color: #2f8f46; } #menu small { display: block; color: #8a6d5c; } #menu button { padding: 8px 17px; border: 1.5px solid #e4572e; border-radius: 11px; background: none; color: #e4572e; font: inherit; font-weight: 700; } #cart { position: sticky; bottom: 10px; display: flex; justify-content: space-between; align-items: center; padding: 12px 12px 12px 20px; border-radius: 18px; background: #321b10; color: white; } #cart[hidden] { display: none; } #cart button { padding: 11px 22px; border: 0; border-radius: 12px; background: #e4572e; color: white; font: inherit; font-weight: 700; }
}
</style>
<label class="veg"><input type="checkbox" id="veg"> Veg only</label><div id="shops"></div><section id="menu"></section><div id="cart" hidden><span></span><button>Order</button></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const SHOPS = [
  {
    name: 'Hill Kitchen',
    pic: 'cookbook',
    time: 35,
    dishes: [
      ['Dal and rice', 160, true],
      ['Chicken curry', 260, false],
    ],
  },
  {
    name: 'Croissant House',
    pic: 'croissant',
    time: 20,
    dishes: [
      ['Croissant', 110, true],
      ['Egg roll', 140, false],
      ['Strawberry bowl', 190, true],
    ],
  },
  {
    name: 'Cup & Bean',
    pic: 'coffee',
    time: 15,
    dishes: [['Cappuccino', 150, true]],
  },
];
let open = 0;
let cart = { shop: null, lines: {} };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SHOPS = [
  {
    name: 'Hill Kitchen',
    pic: 'cookbook',
    time: 35,
    dishes: [
      ['Dal and rice', 160, true],
      ['Chicken curry', 260, false],
    ],
  },
  {
    name: 'Croissant House',
    pic: 'croissant',
    time: 20,
    dishes: [
      ['Croissant', 110, true],
      ['Egg roll', 140, false],
      ['Strawberry bowl', 190, true],
    ],
  },
  {
    name: 'Cup & Bean',
    pic: 'coffee',
    time: 15,
    dishes: [['Cappuccino', 150, true]],
  },
];
let open = 0;
let cart = { shop: null, lines: {} };

function render() {
  const order = SHOPS.map((s, i) => ({ ...s, i })).sort(
    (a, b) => a.time - b.time,
  );
  $('#shops').innerHTML = order
    .map(
      (s) =>
        \`<button data-i="\${s.i}" class="\${s.i === open ? 'on' : ''}"><img src="photos/\${s.pic}.jpg" alt=""><b>\${s.name.replace('&', '&amp;')}</b><small>\${s.time} min</small></button>\`,
    )
    .join('');
  const dishes = SHOPS[open].dishes.filter(
    ([, , veg]) => veg || !$('#veg').checked,
  );
  $('#menu').innerHTML =
    \`<ul>\${dishes.map(([name, price, veg]) => \`<li data-dish="\${name}"><i class="\${veg ? 'v' : ''}"></i><span>\${name}<small>₹\${price}</small></span><button>Add</button></li>\`).join('')}</ul>\`;
}
$('#shops').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = Number(b.dataset.i);
  render();
});
$('#veg').addEventListener('change', render);
render();`, test: `return jsx({"do":[["x","[see('#shops b'), see('#menu span'), document.querySelectorAll('#menu .v').length]"],["click","#shops button:nth-child(2)"],["click","#veg"],["x","[see('#shops .on b'), see('#menu small')]"]]},["[[\\"Cup & Bean\\", \\"Croissant House\\", \\"Hill Kitchen\\"], [\\"Dal and rice ₹160\\", \\"Chicken curry ₹260\\"], 1]","[\\"Croissant House\\", [\\"₹110\\", \\"₹190\\"]]"]);` } },
    { exercise: { task: { en: '**Step 2.** **One cart, one restaurant.** `Add` counts in `cart.lines` (`{ Croissant: 2 }`) and sets `cart.shop`. A dish from another restaurant begins a new cart. `#cart` shows `3 items, ₹410` (`1 item`), hidden if empty.', hi: '**Step 2.** **Ek cart, ek restaurant.** `Add` `cart.lines` mein gine (`{ Croissant: 2 }`), `cart.shop` set kare. Doosre restaurant ki dish naya cart shuru kare. `#cart` `3 items, ₹410` (`1 item`), khaali ho toh hidden.' }, html: `<style data-cs>
@layer base {
  html { background: #fff6ec; } body { max-width: 430px; margin: auto; padding: 14px 14px 80px; color: #321b10; font-family: ui-rounded, 'Segoe UI', system-ui, sans-serif; } .veg { display: block; margin-bottom: 12px; } .veg input { accent-color: #2f8f46; width: 18px; height: 18px; vertical-align: -3px; } #shops { display: flex; gap: 12px; overflow-x: auto; } #shops button { position: relative; flex: 0 0 190px; padding: 0 0 12px; border: 0; border-radius: 20px; background: white; font: inherit; text-align: left; overflow: hidden; } #shops img { display: block; width: 100%; height: 105px; object-fit: cover; } #shops b, #shops small { display: block; padding: 0 14px; } #shops b { padding-top: 10px; } #shops small { color: #8a6d5c; } #shops .on { outline: 3px solid #e4572e; } #menu li { display: grid; grid-template-columns: auto 1fr auto; gap: 10px; align-items: center; padding: 13px 0; border-bottom: 1px dashed #e5cfbd; } #menu ul { padding: 0; list-style: none; } #menu i { width: 12px; height: 12px; border: 2px solid; border-radius: 3px; color: #b3261e; background: radial-gradient(currentColor 45%, transparent 50%); } #menu i.v { color: #2f8f46; } #menu small { display: block; color: #8a6d5c; } #menu button { padding: 8px 17px; border: 1.5px solid #e4572e; border-radius: 11px; background: none; color: #e4572e; font: inherit; font-weight: 700; } #cart { position: sticky; bottom: 10px; display: flex; justify-content: space-between; align-items: center; padding: 12px 12px 12px 20px; border-radius: 18px; background: #321b10; color: white; } #cart[hidden] { display: none; } #cart button { padding: 11px 22px; border: 0; border-radius: 12px; background: #e4572e; color: white; font: inherit; font-weight: 700; }
}
</style>
<label class="veg"><input type="checkbox" id="veg"> Veg only</label><div id="shops"></div><section id="menu"></section><div id="cart" hidden><span></span><button>Order</button></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const SHOPS = [
  {
    name: 'Hill Kitchen',
    pic: 'cookbook',
    time: 35,
    dishes: [
      ['Dal and rice', 160, true],
      ['Chicken curry', 260, false],
    ],
  },
  {
    name: 'Croissant House',
    pic: 'croissant',
    time: 20,
    dishes: [
      ['Croissant', 110, true],
      ['Egg roll', 140, false],
      ['Strawberry bowl', 190, true],
    ],
  },
  {
    name: 'Cup & Bean',
    pic: 'coffee',
    time: 15,
    dishes: [['Cappuccino', 150, true]],
  },
];
let open = 0;
let cart = { shop: null, lines: {} };

function render() {
  const order = SHOPS.map((s, i) => ({ ...s, i })).sort(
    (a, b) => a.time - b.time,
  );
  $('#shops').innerHTML = order
    .map(
      (s) =>
        \`<button data-i="\${s.i}" class="\${s.i === open ? 'on' : ''}"><img src="photos/\${s.pic}.jpg" alt=""><b>\${s.name.replace('&', '&amp;')}</b><small>\${s.time} min</small></button>\`,
    )
    .join('');
  const dishes = SHOPS[open].dishes.filter(
    ([, , veg]) => veg || !$('#veg').checked,
  );
  $('#menu').innerHTML =
    \`<ul>\${dishes.map(([name, price, veg]) => \`<li data-dish="\${name}"><i class="\${veg ? 'v' : ''}"></i><span>\${name}<small>₹\${price}</small></span><button>Add</button></li>\`).join('')}</ul>\`;
}
$('#shops').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = Number(b.dataset.i);
  render();
});
$('#veg').addEventListener('change', render);
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SHOPS = [
  {
    name: 'Hill Kitchen',
    pic: 'cookbook',
    time: 35,
    dishes: [
      ['Dal and rice', 160, true],
      ['Chicken curry', 260, false],
    ],
  },
  {
    name: 'Croissant House',
    pic: 'croissant',
    time: 20,
    dishes: [
      ['Croissant', 110, true],
      ['Egg roll', 140, false],
      ['Strawberry bowl', 190, true],
    ],
  },
  {
    name: 'Cup & Bean',
    pic: 'coffee',
    time: 15,
    dishes: [['Cappuccino', 150, true]],
  },
];
let open = 0;
let cart = { shop: null, lines: {} };

function render() {
  const order = SHOPS.map((s, i) => ({ ...s, i })).sort(
    (a, b) => a.time - b.time,
  );
  $('#shops').innerHTML = order
    .map(
      (s) =>
        \`<button data-i="\${s.i}" class="\${s.i === open ? 'on' : ''}"><img src="photos/\${s.pic}.jpg" alt=""><b>\${s.name.replace('&', '&amp;')}</b><small>\${s.time} min</small></button>\`,
    )
    .join('');
  const dishes = SHOPS[open].dishes.filter(
    ([, , veg]) => veg || !$('#veg').checked,
  );
  $('#menu').innerHTML =
    \`<ul>\${dishes.map(([name, price, veg]) => \`<li data-dish="\${name}"><i class="\${veg ? 'v' : ''}"></i><span>\${name}<small>₹\${price}</small></span><button>Add</button></li>\`).join('')}</ul>\`;
}
$('#shops').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = Number(b.dataset.i);
  render();
});
$('#veg').addEventListener('change', render);
render();

function showCart() {
  const lines = Object.entries(cart.lines);
  $('#cart').hidden = !lines.length;
  const n = lines.reduce((s, [, k]) => s + k, 0);
  const sum = lines.reduce(
    (s, [name, k]) =>
      s + k * SHOPS[cart.shop].dishes.find((d) => d[0] === name)[1],
    0,
  );
  $('#cart span').textContent = \`\${n} item\${n === 1 ? '' : 's'}, ₹\${sum}\`;
}
$('#menu').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const { dish } = event.target.closest('li').dataset;
  if (cart.shop !== open) cart = { shop: open, lines: {} };
  cart.lines[dish] = (cart.lines[dish] ?? 0) + 1;
  showCart();
});`, test: `return jsx({"do":[["click","#menu li:nth-child(1) button"],["see","#cart span"],["click","#menu li:nth-child(2) button"],["click","#menu li:nth-child(1) button"],["x","[see('#cart span'), cart]"],["click","#shops button:nth-child(1)"],["click","#menu li:nth-child(1) button"],["x","[see('#cart span'), cart, document.querySelector('#cart').hidden]"]]},["\\"1 item, ₹160\\"",["[\\"3 items, ₹580\\", { shop: 0, lines: { \\"Dal and rice\\": 2, \\"Chicken curry\\": 1 } }]","[\\"3 items, ₹580\\", { lines: { \\"Chicken curry\\": 1, \\"Dal and rice\\": 2 }, shop: 0 }]"],["[\\"1 item, ₹150\\", { shop: 2, lines: { Cappuccino: 1 } }, false]","[\\"1 item, ₹150\\", { lines: { Cappuccino: 1 }, shop: 2 }, false]"]]);` } },
    { exercise: { task: { en: '**Step 3.** **The order is alive.** `Order` empties the cart and goes through `Cooking`, `Rider at the restaurant`, `On the way`, `Enjoy your meal!` in `#info` (50 ms each). Use an **async generator** `states()` and `for await`.', hi: '**Step 3.** **Order zinda hai.** `Order` cart khaali kare aur `#info` mein `Cooking`, `Rider at the restaurant`, `On the way`, `Enjoy your meal!` (50 ms har ek). **Async generator** `states()` aur `for await` use karo.' }, html: `<style data-cs>
@layer base {
  html { background: #fff6ec; } body { max-width: 430px; margin: auto; padding: 14px 14px 80px; color: #321b10; font-family: ui-rounded, 'Segoe UI', system-ui, sans-serif; } .veg { display: block; margin-bottom: 12px; } .veg input { accent-color: #2f8f46; width: 18px; height: 18px; vertical-align: -3px; } #shops { display: flex; gap: 12px; overflow-x: auto; } #shops button { position: relative; flex: 0 0 190px; padding: 0 0 12px; border: 0; border-radius: 20px; background: white; font: inherit; text-align: left; overflow: hidden; } #shops img { display: block; width: 100%; height: 105px; object-fit: cover; } #shops b, #shops small { display: block; padding: 0 14px; } #shops b { padding-top: 10px; } #shops small { color: #8a6d5c; } #shops .on { outline: 3px solid #e4572e; } #menu li { display: grid; grid-template-columns: auto 1fr auto; gap: 10px; align-items: center; padding: 13px 0; border-bottom: 1px dashed #e5cfbd; } #menu ul { padding: 0; list-style: none; } #menu i { width: 12px; height: 12px; border: 2px solid; border-radius: 3px; color: #b3261e; background: radial-gradient(currentColor 45%, transparent 50%); } #menu i.v { color: #2f8f46; } #menu small { display: block; color: #8a6d5c; } #menu button { padding: 8px 17px; border: 1.5px solid #e4572e; border-radius: 11px; background: none; color: #e4572e; font: inherit; font-weight: 700; } #cart { position: sticky; bottom: 10px; display: flex; justify-content: space-between; align-items: center; padding: 12px 12px 12px 20px; border-radius: 18px; background: #321b10; color: white; } #cart[hidden] { display: none; } #cart button { padding: 11px 22px; border: 0; border-radius: 12px; background: #e4572e; color: white; font: inherit; font-weight: 700; }
}
</style>
<label class="veg"><input type="checkbox" id="veg"> Veg only</label><div id="shops"></div><section id="menu"></section><div id="cart" hidden><span></span><button>Order</button></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const SHOPS = [
  {
    name: 'Hill Kitchen',
    pic: 'cookbook',
    time: 35,
    dishes: [
      ['Dal and rice', 160, true],
      ['Chicken curry', 260, false],
    ],
  },
  {
    name: 'Croissant House',
    pic: 'croissant',
    time: 20,
    dishes: [
      ['Croissant', 110, true],
      ['Egg roll', 140, false],
      ['Strawberry bowl', 190, true],
    ],
  },
  {
    name: 'Cup & Bean',
    pic: 'coffee',
    time: 15,
    dishes: [['Cappuccino', 150, true]],
  },
];
let open = 0;
let cart = { shop: null, lines: {} };

function render() {
  const order = SHOPS.map((s, i) => ({ ...s, i })).sort(
    (a, b) => a.time - b.time,
  );
  $('#shops').innerHTML = order
    .map(
      (s) =>
        \`<button data-i="\${s.i}" class="\${s.i === open ? 'on' : ''}"><img src="photos/\${s.pic}.jpg" alt=""><b>\${s.name.replace('&', '&amp;')}</b><small>\${s.time} min</small></button>\`,
    )
    .join('');
  const dishes = SHOPS[open].dishes.filter(
    ([, , veg]) => veg || !$('#veg').checked,
  );
  $('#menu').innerHTML =
    \`<ul>\${dishes.map(([name, price, veg]) => \`<li data-dish="\${name}"><i class="\${veg ? 'v' : ''}"></i><span>\${name}<small>₹\${price}</small></span><button>Add</button></li>\`).join('')}</ul>\`;
}
$('#shops').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = Number(b.dataset.i);
  render();
});
$('#veg').addEventListener('change', render);
render();

function showCart() {
  const lines = Object.entries(cart.lines);
  $('#cart').hidden = !lines.length;
  const n = lines.reduce((s, [, k]) => s + k, 0);
  const sum = lines.reduce(
    (s, [name, k]) =>
      s + k * SHOPS[cart.shop].dishes.find((d) => d[0] === name)[1],
    0,
  );
  $('#cart span').textContent = \`\${n} item\${n === 1 ? '' : 's'}, ₹\${sum}\`;
}
$('#menu').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const { dish } = event.target.closest('li').dataset;
  if (cart.shop !== open) cart = { shop: open, lines: {} };
  cart.lines[dish] = (cart.lines[dish] ?? 0) + 1;
  showCart();
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SHOPS = [
  {
    name: 'Hill Kitchen',
    pic: 'cookbook',
    time: 35,
    dishes: [
      ['Dal and rice', 160, true],
      ['Chicken curry', 260, false],
    ],
  },
  {
    name: 'Croissant House',
    pic: 'croissant',
    time: 20,
    dishes: [
      ['Croissant', 110, true],
      ['Egg roll', 140, false],
      ['Strawberry bowl', 190, true],
    ],
  },
  {
    name: 'Cup & Bean',
    pic: 'coffee',
    time: 15,
    dishes: [['Cappuccino', 150, true]],
  },
];
let open = 0;
let cart = { shop: null, lines: {} };

function render() {
  const order = SHOPS.map((s, i) => ({ ...s, i })).sort(
    (a, b) => a.time - b.time,
  );
  $('#shops').innerHTML = order
    .map(
      (s) =>
        \`<button data-i="\${s.i}" class="\${s.i === open ? 'on' : ''}"><img src="photos/\${s.pic}.jpg" alt=""><b>\${s.name.replace('&', '&amp;')}</b><small>\${s.time} min</small></button>\`,
    )
    .join('');
  const dishes = SHOPS[open].dishes.filter(
    ([, , veg]) => veg || !$('#veg').checked,
  );
  $('#menu').innerHTML =
    \`<ul>\${dishes.map(([name, price, veg]) => \`<li data-dish="\${name}"><i class="\${veg ? 'v' : ''}"></i><span>\${name}<small>₹\${price}</small></span><button>Add</button></li>\`).join('')}</ul>\`;
}
$('#shops').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  open = Number(b.dataset.i);
  render();
});
$('#veg').addEventListener('change', render);
render();

function showCart() {
  const lines = Object.entries(cart.lines);
  $('#cart').hidden = !lines.length;
  const n = lines.reduce((s, [, k]) => s + k, 0);
  const sum = lines.reduce(
    (s, [name, k]) =>
      s + k * SHOPS[cart.shop].dishes.find((d) => d[0] === name)[1],
    0,
  );
  $('#cart span').textContent = \`\${n} item\${n === 1 ? '' : 's'}, ₹\${sum}\`;
}
$('#menu').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const { dish } = event.target.closest('li').dataset;
  if (cart.shop !== open) cart = { shop: open, lines: {} };
  cart.lines[dish] = (cart.lines[dish] ?? 0) + 1;
  showCart();
});

async function* states() {
  for (const s of [
    'Cooking',
    'Rider at the restaurant',
    'On the way',
    'Enjoy your meal!',
  ]) {
    yield s;
    await new Promise((r) => setTimeout(r, 50));
  }
}
$('#cart button').addEventListener('click', async () => {
  cart = { shop: null, lines: {} };
  showCart();
  for await (const s of states()) $('#info').textContent = s;
});`, test: `return jsx({"do":[["click","#menu li:nth-child(1) button"],["click","#cart button"],["wait","20"],["x","[see('#info'), document.querySelector('#cart').hidden]"],["wait","260"],["see","#info"]],"src":[["/for await/","Use for await","for await use karo"]]},["[\\"Rider at the restaurant\\", true]","\\"Enjoy your meal!\\""]);` } },
  ],
};
