export default {
  id: 'js-big-rides',
  title: { en: 'Rides (like Uber, Ola)', hi: 'Rides (Uber, Ola jaisa)' },
  blocks: [
    { en: 'The app looks like a map, but it is a **market**: people want cars, drivers want people. It must find a driver within seconds, tell the price before, and never send two people into the same car.', hi: 'App map jaisa dikhta hai, par ye **market** hai: logon ko gaadi, drivers ko log. Seconds mein driver, price pehle, aur do log ek hi gaadi mein kabhi nahi.' },
    { exercise: { task: { en: `Write the function \`surge\`. When many people want a car, the price rises. \`(wanted, free)\`: factor \`wanted / free\`, rounded **down** to steps of 0.1, at least 1, at most 2.5; no free car: 2.5.

- \`surge(30, 20)\` → \`1.5\`
- \`surge(5, 20)\` → \`1\``, hi: `Function \`surge\` likho. Bahut log gaadi chahein toh price badhe. \`(wanted, free)\`: factor \`wanted / free\`, 0.1 ke steps mein **neeche** round, kam se kam 1, max 2.5; koi gaadi nahi: 2.5.

- \`surge(30, 20)\` → \`1.5\`
- \`surge(5, 20)\` → \`1\`` }, starter: `function surge(wanted, free) {
  
}`, solution: `function surge(wanted, free) {
  return free
    ? Math.min(
        2.5,
        Math.max(1, Math.floor((wanted / free) * 10 + 1e-9) / 10),
      )
    : 2.5;
}`, test: 'return jsx({"f":"surge","args":["30, 20","5, 20","100, 10","3, 0"]},["1.5","1","2.5","2.5"]);' } },
    { exercise: { task: { en: `Write the function \`pickup\`. Which driver comes? \`drivers\` = \`[{ name, x, y, free, stars }]\`, streets like a chess board (distance \`|dx| + |dy|\`). The nearest free one; up to 1 difference the one with more stars. Nobody: \`'nobody'\`.

- \`pickup([], { x: 0, y: 0 })\` → \`"nobody"\``, hi: `Function \`pickup\` likho. Kaunsa driver aaye? \`drivers\` = \`[{ name, x, y, free, stars }]\`, sadkein chess board jaisi (doori \`|dx| + |dy|\`). Sabse paas ka free; 1 tak ke farq mein zyada stars wala. Koi nahi: \`'nobody'\`.

- \`pickup([], { x: 0, y: 0 })\` → \`"nobody"\`` }, starter: `function pickup(drivers, me) {
  
}`, solution: `function pickup(drivers, me) {
  const far = (d) => Math.abs(d.x - me.x) + Math.abs(d.y - me.y);
  const free = drivers.filter((d) => d.free);
  if (!free.length) return 'nobody';
  const least = Math.min(...free.map(far));
  return free
    .filter((d) => far(d) <= least + 1)
    .sort((a, b) => b.stars - a.stars)[0].name;
}`, test: `return jsx({"f":"pickup","args":["[{ name: 'A', x: 0, y: 3, free: true, stars: 4.2 }, { name: 'B', x: 2, y: 2, free: true, stars: 4.9 }, { name: 'C', x: 0, y: 1, free: false, stars: 5 }], { x: 0, y: 0 }","[], { x: 0, y: 0 }"]},["\\"B\\"","\\"nobody\\""]);` } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** **The map.** `draw()` fills `#map`: roads as `<line class="road">` at 20, 60, 100, 140, 180 in both directions, the car `<text class="car" x y>🚕</text>`, and, if set, `<circle id="a" r="6">` for `from` and `<rect id="b" width="12" height="12">` (middle at the place) for `to`.', hi: '**Step 1.** **Map.** `draw()` `#map` bhare: sadkein `<line class="road">` 20, 60, 100, 140, 180 par dono direction, gaadi `<text class="car" x y>🚕</text>`, aur set ho toh `from` ke liye `<circle id="a" r="6">`, `to` ke liye `<rect id="b" width="12" height="12">` (beech us jagah).' }, html: `<style data-cs>
@layer base {
  html { background: #0f1720; } body { max-width: 420px; margin: auto; color: #14202b; font-family: system-ui, sans-serif; } #map { display: block; width: 100%; background: #dfe6e2; cursor: crosshair; } #map .road { stroke: white; stroke-width: 7; } #map .car { transition: transform .08s linear; } .sheet { position: relative; padding: 20px; background: white; } #info { margin: 0 0 14px; font-weight: 600; } #kinds { display: grid; gap: 8px; } #kinds button { display: flex; justify-content: space-between; padding: 14px 16px; border: 2px solid #e2e7ec; border-radius: 15px; background: none; font: inherit; } #kinds .on { border-color: #0f1720; background: #f4f6f8; } #order { width: 100%; margin-top: 12px; padding: 16px; border: 0; border-radius: 15px; background: #0f1720; color: #ffe45c; font: inherit; font-weight: 700; } #order:disabled { opacity: .35; }
}
</style>
<svg id="map" viewBox="0 0 200 200" role="img" aria-label="Map"></svg>
<div class="sheet"><p id="info">Tap on the map: where are you?</p><div id="kinds"></div><button id="order" disabled>Order</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const car = { x: 20, y: 180 };
let from = null;
let to = null;
let kind = 'Mini';
const KINDS = { Bike: [15, 6], Mini: [30, 11], Family: [50, 16] };

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const car = { x: 20, y: 180 };
let from = null;
let to = null;
let kind = 'Mini';
const KINDS = { Bike: [15, 6], Mini: [30, 11], Family: [50, 16] };

function draw() {
  let out = '';
  for (const p of [20, 60, 100, 140, 180])
    out += \`<line class="road" x1="\${p}" y1="0" x2="\${p}" y2="200"/><line class="road" x1="0" y1="\${p}" x2="200" y2="\${p}"/>\`;
  if (from)
    out += \`<circle id="a" cx="\${from.x}" cy="\${from.y}" r="6" fill="#0a8f5b"/>\`;
  if (to)
    out += \`<rect id="b" x="\${to.x - 6}" y="\${to.y - 6}" width="12" height="12" fill="#d62839"/>\`;
  $('#map').innerHTML =
    \`\${out}<text class="car" x="\${car.x}" y="\${car.y}" font-size="18" text-anchor="middle" dominant-baseline="central">🚕</text>\`;
}
draw();`, test: `return jsx({"do":[["x","[document.querySelectorAll('.road').length, document.querySelector('.car').getAttribute('x')]"],["x","(() => { from = { x: 60, y: 20 }; to = { x: 140, y: 100 }; draw(); const r = [document.querySelector('#a').getAttribute('cx'), document.querySelector('#b').getAttribute('x')]; from = to = null; draw(); return r; })()"]]},["[10, \\"20\\"]","[\\"60\\", \\"134\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** **Tapping.** `corner(x, y)` gives the nearest crossing (`{ x: 60, y: 140 }`; crossings at 20, 60 …). A click on the map sets first `from` (`#info`: `Where to?`), then `to` (`#info`: `Choose a car`), a third click begins again with `from`. (px → map units: `200 / width`.)', hi: '**Step 2.** **Tap.** `corner(x, y)` sabse paas ka chauraha de (`{ x: 60, y: 140 }`; 20, 60 … par). Map par click pehle `from` (`#info`: `Where to?`), phir `to` (`#info`: `Choose a car`), teesra click phir `from` se. (px → map units: `200 / width`.)' }, html: `<style data-cs>
@layer base {
  html { background: #0f1720; } body { max-width: 420px; margin: auto; color: #14202b; font-family: system-ui, sans-serif; } #map { display: block; width: 100%; background: #dfe6e2; cursor: crosshair; } #map .road { stroke: white; stroke-width: 7; } #map .car { transition: transform .08s linear; } .sheet { position: relative; padding: 20px; background: white; } #info { margin: 0 0 14px; font-weight: 600; } #kinds { display: grid; gap: 8px; } #kinds button { display: flex; justify-content: space-between; padding: 14px 16px; border: 2px solid #e2e7ec; border-radius: 15px; background: none; font: inherit; } #kinds .on { border-color: #0f1720; background: #f4f6f8; } #order { width: 100%; margin-top: 12px; padding: 16px; border: 0; border-radius: 15px; background: #0f1720; color: #ffe45c; font: inherit; font-weight: 700; } #order:disabled { opacity: .35; }
}
</style>
<svg id="map" viewBox="0 0 200 200" role="img" aria-label="Map"></svg>
<div class="sheet"><p id="info">Tap on the map: where are you?</p><div id="kinds"></div><button id="order" disabled>Order</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const car = { x: 20, y: 180 };
let from = null;
let to = null;
let kind = 'Mini';
const KINDS = { Bike: [15, 6], Mini: [30, 11], Family: [50, 16] };

function draw() {
  let out = '';
  for (const p of [20, 60, 100, 140, 180])
    out += \`<line class="road" x1="\${p}" y1="0" x2="\${p}" y2="200"/><line class="road" x1="0" y1="\${p}" x2="200" y2="\${p}"/>\`;
  if (from)
    out += \`<circle id="a" cx="\${from.x}" cy="\${from.y}" r="6" fill="#0a8f5b"/>\`;
  if (to)
    out += \`<rect id="b" x="\${to.x - 6}" y="\${to.y - 6}" width="12" height="12" fill="#d62839"/>\`;
  $('#map').innerHTML =
    \`\${out}<text class="car" x="\${car.x}" y="\${car.y}" font-size="18" text-anchor="middle" dominant-baseline="central">🚕</text>\`;
}
draw();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const car = { x: 20, y: 180 };
let from = null;
let to = null;
let kind = 'Mini';
const KINDS = { Bike: [15, 6], Mini: [30, 11], Family: [50, 16] };

function draw() {
  let out = '';
  for (const p of [20, 60, 100, 140, 180])
    out += \`<line class="road" x1="\${p}" y1="0" x2="\${p}" y2="200"/><line class="road" x1="0" y1="\${p}" x2="200" y2="\${p}"/>\`;
  if (from)
    out += \`<circle id="a" cx="\${from.x}" cy="\${from.y}" r="6" fill="#0a8f5b"/>\`;
  if (to)
    out += \`<rect id="b" x="\${to.x - 6}" y="\${to.y - 6}" width="12" height="12" fill="#d62839"/>\`;
  $('#map').innerHTML =
    \`\${out}<text class="car" x="\${car.x}" y="\${car.y}" font-size="18" text-anchor="middle" dominant-baseline="central">🚕</text>\`;
}
draw();

const near = (v) =>
  Math.min(180, Math.max(20, Math.round((v - 20) / 40) * 40 + 20));
const corner = (x, y) => ({ x: near(x), y: near(y) });
$('#map').addEventListener('click', (event) => {
  const box = $('#map').getBoundingClientRect();
  const k = 200 / box.width;
  const place = corner(
    (event.clientX - box.left) * k,
    (event.clientY - box.top) * k,
  );
  if (!from || to) {
    from = place;
    to = null;
    $('#info').textContent = 'Where to?';
  } else {
    to = place;
    $('#info').textContent = 'Choose a car';
  }
  draw();
  offers();
});
let offers = () => {};`, test: `return jsx({"do":[["x","[corner(75, 131), corner(0, 199), corner(41, 39)]"],["x","(() => { const m = document.querySelector('#map'); const b = m.getBoundingClientRect(); const tap = (x, y) => m.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: b.left + (x / 200) * b.width, clientY: b.top + (y / 200) * b.height })); tap(62, 18); const a = see('#info'); tap(135, 104); const c = [from, to, see('#info')]; tap(20, 20); return [a, ...c, from, to]; })()"]]},["[{ x: 60, y: 140 }, { x: 20, y: 180 }, { x: 60, y: 20 }]","[\\"Where to?\\", { x: 60, y: 20 }, { x: 140, y: 100 }, \\"Choose a car\\", { x: 20, y: 20 }, null]"]);` } },
    { exercise: { task: { en: '**Step 3.** **Prices before the ride.** One unit of 40 is 1 km; way = `|dx| + |dy|`. `price(kind, km)` = base + km × rate from `KINDS`. `offers` (a variable from step 2) shows in `#kinds` a button per kind: `<button><span>Mini</span><b>₹74</b></button>` (nothing if `to` is missing), the chosen one with `on`; a click chooses. `#order` is only enabled if `to` is set.', hi: '**Step 3.** **Ride se pehle price.** 40 ka ek unit 1 km; raasta = `|dx| + |dy|`. `price(kind, km)` = base + km × rate `KINDS` se. `offers` (step 2 ka variable) `#kinds` mein har kind ka button dikhaye: `<button><span>Mini</span><b>₹74</b></button>` (`to` na ho toh kuch nahi), chuna `on`; click chune. `#order` sirf `to` set hone par enabled.' }, html: `<style data-cs>
@layer base {
  html { background: #0f1720; } body { max-width: 420px; margin: auto; color: #14202b; font-family: system-ui, sans-serif; } #map { display: block; width: 100%; background: #dfe6e2; cursor: crosshair; } #map .road { stroke: white; stroke-width: 7; } #map .car { transition: transform .08s linear; } .sheet { position: relative; padding: 20px; background: white; } #info { margin: 0 0 14px; font-weight: 600; } #kinds { display: grid; gap: 8px; } #kinds button { display: flex; justify-content: space-between; padding: 14px 16px; border: 2px solid #e2e7ec; border-radius: 15px; background: none; font: inherit; } #kinds .on { border-color: #0f1720; background: #f4f6f8; } #order { width: 100%; margin-top: 12px; padding: 16px; border: 0; border-radius: 15px; background: #0f1720; color: #ffe45c; font: inherit; font-weight: 700; } #order:disabled { opacity: .35; }
}
</style>
<svg id="map" viewBox="0 0 200 200" role="img" aria-label="Map"></svg>
<div class="sheet"><p id="info">Tap on the map: where are you?</p><div id="kinds"></div><button id="order" disabled>Order</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const car = { x: 20, y: 180 };
let from = null;
let to = null;
let kind = 'Mini';
const KINDS = { Bike: [15, 6], Mini: [30, 11], Family: [50, 16] };

function draw() {
  let out = '';
  for (const p of [20, 60, 100, 140, 180])
    out += \`<line class="road" x1="\${p}" y1="0" x2="\${p}" y2="200"/><line class="road" x1="0" y1="\${p}" x2="200" y2="\${p}"/>\`;
  if (from)
    out += \`<circle id="a" cx="\${from.x}" cy="\${from.y}" r="6" fill="#0a8f5b"/>\`;
  if (to)
    out += \`<rect id="b" x="\${to.x - 6}" y="\${to.y - 6}" width="12" height="12" fill="#d62839"/>\`;
  $('#map').innerHTML =
    \`\${out}<text class="car" x="\${car.x}" y="\${car.y}" font-size="18" text-anchor="middle" dominant-baseline="central">🚕</text>\`;
}
draw();

const near = (v) =>
  Math.min(180, Math.max(20, Math.round((v - 20) / 40) * 40 + 20));
const corner = (x, y) => ({ x: near(x), y: near(y) });
$('#map').addEventListener('click', (event) => {
  const box = $('#map').getBoundingClientRect();
  const k = 200 / box.width;
  const place = corner(
    (event.clientX - box.left) * k,
    (event.clientY - box.top) * k,
  );
  if (!from || to) {
    from = place;
    to = null;
    $('#info').textContent = 'Where to?';
  } else {
    to = place;
    $('#info').textContent = 'Choose a car';
  }
  draw();
  offers();
});
let offers = () => {};

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const car = { x: 20, y: 180 };
let from = null;
let to = null;
let kind = 'Mini';
const KINDS = { Bike: [15, 6], Mini: [30, 11], Family: [50, 16] };

function draw() {
  let out = '';
  for (const p of [20, 60, 100, 140, 180])
    out += \`<line class="road" x1="\${p}" y1="0" x2="\${p}" y2="200"/><line class="road" x1="0" y1="\${p}" x2="200" y2="\${p}"/>\`;
  if (from)
    out += \`<circle id="a" cx="\${from.x}" cy="\${from.y}" r="6" fill="#0a8f5b"/>\`;
  if (to)
    out += \`<rect id="b" x="\${to.x - 6}" y="\${to.y - 6}" width="12" height="12" fill="#d62839"/>\`;
  $('#map').innerHTML =
    \`\${out}<text class="car" x="\${car.x}" y="\${car.y}" font-size="18" text-anchor="middle" dominant-baseline="central">🚕</text>\`;
}
draw();

const near = (v) =>
  Math.min(180, Math.max(20, Math.round((v - 20) / 40) * 40 + 20));
const corner = (x, y) => ({ x: near(x), y: near(y) });
$('#map').addEventListener('click', (event) => {
  const box = $('#map').getBoundingClientRect();
  const k = 200 / box.width;
  const place = corner(
    (event.clientX - box.left) * k,
    (event.clientY - box.top) * k,
  );
  if (!from || to) {
    from = place;
    to = null;
    $('#info').textContent = 'Where to?';
  } else {
    to = place;
    $('#info').textContent = 'Choose a car';
  }
  draw();
  offers();
});
let offers = () => {};

const way = (a, b) => (Math.abs(a.x - b.x) + Math.abs(a.y - b.y)) / 40;
const price = (k, km) => KINDS[k][0] + km * KINDS[k][1];
offers = () => {
  $('#order').disabled = !to;
  $('#kinds').innerHTML = to
    ? Object.keys(KINDS)
        .map(
          (k) =>
            \`<button class="\${k === kind ? 'on' : ''}"><span>\${k}</span><b>₹\${price(k, way(from, to))}</b></button>\`,
        )
        .join('')
    : '';
};
$('#kinds').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  kind = b.firstChild.textContent;
  offers();
});`, test: `return jsx({"do":[["x","(() => { from = { x: 20, y: 20 }; to = { x: 140, y: 60 }; offers(); return [way(from, to), see('#kinds b'), see('#kinds .on span'), document.querySelector('#order').disabled]; })()"],["click","#kinds button:nth-child(1)"],["see","#kinds .on span"]]},["[4, [\\"₹39\\", \\"₹74\\", \\"₹114\\"], \\"Mini\\", false]","\\"Bike\\""]);` } },
    { exercise: { task: { en: '**Step 4.** **The ride.** `route(a, b)`: the crossings on the way, first left/right, then up/down, without the start: `[{ x, y }, …]`. `#order`: `#info` says `Your driver is coming`, the car drives crossing by crossing (30 ms each) to `from`, then `On the way`, then to `to`, then `You are there: ₹59`. Meanwhile `#order` is disabled.', hi: '**Step 4.** **Ride.** `route(a, b)`: raaste ke chaurahe, pehle baayein/daayein, phir upar/neeche, start ke bina: `[{ x, y }, …]`. `#order`: `#info` `Your driver is coming`, gaadi chauraha chauraha (30 ms) `from` tak, phir `On the way`, phir `to` tak, phir `You are there: ₹59`. Tab tak `#order` disabled.' }, html: `<style data-cs>
@layer base {
  html { background: #0f1720; } body { max-width: 420px; margin: auto; color: #14202b; font-family: system-ui, sans-serif; } #map { display: block; width: 100%; background: #dfe6e2; cursor: crosshair; } #map .road { stroke: white; stroke-width: 7; } #map .car { transition: transform .08s linear; } .sheet { position: relative; padding: 20px; background: white; } #info { margin: 0 0 14px; font-weight: 600; } #kinds { display: grid; gap: 8px; } #kinds button { display: flex; justify-content: space-between; padding: 14px 16px; border: 2px solid #e2e7ec; border-radius: 15px; background: none; font: inherit; } #kinds .on { border-color: #0f1720; background: #f4f6f8; } #order { width: 100%; margin-top: 12px; padding: 16px; border: 0; border-radius: 15px; background: #0f1720; color: #ffe45c; font: inherit; font-weight: 700; } #order:disabled { opacity: .35; }
}
</style>
<svg id="map" viewBox="0 0 200 200" role="img" aria-label="Map"></svg>
<div class="sheet"><p id="info">Tap on the map: where are you?</p><div id="kinds"></div><button id="order" disabled>Order</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const car = { x: 20, y: 180 };
let from = null;
let to = null;
let kind = 'Mini';
const KINDS = { Bike: [15, 6], Mini: [30, 11], Family: [50, 16] };

function draw() {
  let out = '';
  for (const p of [20, 60, 100, 140, 180])
    out += \`<line class="road" x1="\${p}" y1="0" x2="\${p}" y2="200"/><line class="road" x1="0" y1="\${p}" x2="200" y2="\${p}"/>\`;
  if (from)
    out += \`<circle id="a" cx="\${from.x}" cy="\${from.y}" r="6" fill="#0a8f5b"/>\`;
  if (to)
    out += \`<rect id="b" x="\${to.x - 6}" y="\${to.y - 6}" width="12" height="12" fill="#d62839"/>\`;
  $('#map').innerHTML =
    \`\${out}<text class="car" x="\${car.x}" y="\${car.y}" font-size="18" text-anchor="middle" dominant-baseline="central">🚕</text>\`;
}
draw();

const near = (v) =>
  Math.min(180, Math.max(20, Math.round((v - 20) / 40) * 40 + 20));
const corner = (x, y) => ({ x: near(x), y: near(y) });
$('#map').addEventListener('click', (event) => {
  const box = $('#map').getBoundingClientRect();
  const k = 200 / box.width;
  const place = corner(
    (event.clientX - box.left) * k,
    (event.clientY - box.top) * k,
  );
  if (!from || to) {
    from = place;
    to = null;
    $('#info').textContent = 'Where to?';
  } else {
    to = place;
    $('#info').textContent = 'Choose a car';
  }
  draw();
  offers();
});
let offers = () => {};

const way = (a, b) => (Math.abs(a.x - b.x) + Math.abs(a.y - b.y)) / 40;
const price = (k, km) => KINDS[k][0] + km * KINDS[k][1];
offers = () => {
  $('#order').disabled = !to;
  $('#kinds').innerHTML = to
    ? Object.keys(KINDS)
        .map(
          (k) =>
            \`<button class="\${k === kind ? 'on' : ''}"><span>\${k}</span><b>₹\${price(k, way(from, to))}</b></button>\`,
        )
        .join('')
    : '';
};
$('#kinds').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  kind = b.firstChild.textContent;
  offers();
});

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const car = { x: 20, y: 180 };
let from = null;
let to = null;
let kind = 'Mini';
const KINDS = { Bike: [15, 6], Mini: [30, 11], Family: [50, 16] };

function draw() {
  let out = '';
  for (const p of [20, 60, 100, 140, 180])
    out += \`<line class="road" x1="\${p}" y1="0" x2="\${p}" y2="200"/><line class="road" x1="0" y1="\${p}" x2="200" y2="\${p}"/>\`;
  if (from)
    out += \`<circle id="a" cx="\${from.x}" cy="\${from.y}" r="6" fill="#0a8f5b"/>\`;
  if (to)
    out += \`<rect id="b" x="\${to.x - 6}" y="\${to.y - 6}" width="12" height="12" fill="#d62839"/>\`;
  $('#map').innerHTML =
    \`\${out}<text class="car" x="\${car.x}" y="\${car.y}" font-size="18" text-anchor="middle" dominant-baseline="central">🚕</text>\`;
}
draw();

const near = (v) =>
  Math.min(180, Math.max(20, Math.round((v - 20) / 40) * 40 + 20));
const corner = (x, y) => ({ x: near(x), y: near(y) });
$('#map').addEventListener('click', (event) => {
  const box = $('#map').getBoundingClientRect();
  const k = 200 / box.width;
  const place = corner(
    (event.clientX - box.left) * k,
    (event.clientY - box.top) * k,
  );
  if (!from || to) {
    from = place;
    to = null;
    $('#info').textContent = 'Where to?';
  } else {
    to = place;
    $('#info').textContent = 'Choose a car';
  }
  draw();
  offers();
});
let offers = () => {};

const way = (a, b) => (Math.abs(a.x - b.x) + Math.abs(a.y - b.y)) / 40;
const price = (k, km) => KINDS[k][0] + km * KINDS[k][1];
offers = () => {
  $('#order').disabled = !to;
  $('#kinds').innerHTML = to
    ? Object.keys(KINDS)
        .map(
          (k) =>
            \`<button class="\${k === kind ? 'on' : ''}"><span>\${k}</span><b>₹\${price(k, way(from, to))}</b></button>\`,
        )
        .join('')
    : '';
};
$('#kinds').addEventListener('click', (event) => {
  const b = event.target.closest('button');
  if (!b) return;
  kind = b.firstChild.textContent;
  offers();
});

function route(a, b) {
  const out = [];
  let { x, y } = a;
  while (x !== b.x || y !== b.y) {
    if (x !== b.x) x += Math.sign(b.x - x) * 40;
    else y += Math.sign(b.y - y) * 40;
    out.push({ x, y });
  }
  return out;
}
async function drive(target) {
  for (const p of route(car, target)) {
    Object.assign(car, p);
    draw();
    await new Promise((r) => setTimeout(r, 30));
  }
}
$('#order').addEventListener('click', async () => {
  $('#order').disabled = true;
  $('#info').textContent = 'Your driver is coming';
  await drive(from);
  $('#info').textContent = 'On the way';
  await drive(to);
  $('#info').textContent = \`You are there: ₹\${price(kind, way(from, to))}\`;
});`, test: `return jsx({"do":[["x","[route({ x: 20, y: 20 }, { x: 100, y: 60 }), route({ x: 20, y: 20 }, { x: 20, y: 20 }).length]"],["x","(() => { from = { x: 20, y: 100 }; to = { x: 100, y: 20 }; offers(); document.querySelector('#order').click(); return [see('#info'), document.querySelector('#order').disabled]; })()"],["wait","500"],["x","[see('#info'), car]"]]},["[[{ x: 60, y: 20 }, { x: 100, y: 20 }, { x: 100, y: 60 }], 0]","[\\"Your driver is coming\\", true]","[\\"You are there: ₹74\\", { x: 100, y: 20 }]"]);` } },
    { exercise: { task: { en: `Write the function \`grid\`. "Which drivers are near me?" must not look at a million drivers. The world is divided into squares of \`size\`; the key is \`'3:-1'\` (numbers rounded down). Give the keys of my square and the 8 around it, row by row (y from small to big, then x).

- \`grid(35, -5, 10)\` → \`["2:-2", "3:-2", "4:-2", "2:-1", "3:-1", "4:-1", "2:0", "3:0", "4:0"]\`
- \`grid(0, 0, 1)\` → \`["-1:-1", "0:-1", "1:-1", "-1:0", "0:0", "1:0", "-1:1", "0:1", "1:1"]\``, hi: `Function \`grid\` likho. "Mere paas kaun drivers?" ke liye das lakh drivers nahi dekhne. Duniya \`size\` ke squares mein; key \`'3:-1'\` (neeche round). Mere aur aas-paas ke 8 squares ki keys, row by row (y chhote se bada, phir x).

- \`grid(35, -5, 10)\` → \`["2:-2", "3:-2", "4:-2", "2:-1", "3:-1", "4:-1", "2:0", "3:0", "4:0"]\`
- \`grid(0, 0, 1)\` → \`["-1:-1", "0:-1", "1:-1", "-1:0", "0:0", "1:0", "-1:1", "0:1", "1:1"]\`` }, starter: `function grid(x, y, size) {
  
}`, solution: `function grid(x, y, size) {
  const [a, b] = [Math.floor(x / size), Math.floor(y / size)];
  const out = [];
  for (let j = b - 1; j <= b + 1; j++)
    for (let i = a - 1; i <= a + 1; i++) out.push(\`\${i}:\${j}\`);
  return out;
}`, test: 'return jsx({"f":"grid","args":["35, -5, 10","0, 0, 1"]},["[\\"2:-2\\", \\"3:-2\\", \\"4:-2\\", \\"2:-1\\", \\"3:-1\\", \\"4:-1\\", \\"2:0\\", \\"3:0\\", \\"4:0\\"]","[\\"-1:-1\\", \\"0:-1\\", \\"1:-1\\", \\"-1:0\\", \\"0:0\\", \\"1:0\\", \\"-1:1\\", \\"0:1\\", \\"1:1\\"]"]);' } },
    { title: { en: 'Two people, one car: the database decides', hi: 'Do log, ek gaadi: database faisla karta hai' }, code: `CREATE TABLE drivers (id INTEGER PRIMARY KEY, name TEXT, ride INTEGER);
INSERT INTO drivers VALUES (7, 'Ravi', NULL);

UPDATE drivers SET ride = 101 WHERE id = 7 AND ride IS NULL;   -- Mia was first
UPDATE drivers SET ride = 102 WHERE id = 7 AND ride IS NULL;   -- Dev: no row changes
SELECT name, ride, changes() AS changed_by_last_update FROM drivers;`, lang: 'sql' },
    { how: { en: 'The condition `ride IS NULL` stands in the **same** statement as the change. Checking first and changing afterwards would be a *race condition*.', hi: 'Condition `ride IS NULL` **usi** statement mein jisme badlaav. Pehle check phir change = *race condition*.' } },
  ],
};
