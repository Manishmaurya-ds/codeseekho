export default {
  id: 'js-big-maps',
  title: { en: 'Maps (like Google Maps)', hi: 'Maps (Google Maps jaisa)' },
  blocks: [
    { en: 'A map is a mosaic of small square pictures (**tiles**, 256 × 256 px). At zoom 0 one tile shows the whole world; each step doubles both sides. The way is found by an algorithm from 1959: **Dijkstra**.', hi: 'Map chhoti square tasveeron ka mosaic hai (**tiles**, 256 × 256 px). Zoom 0 par ek tile poori duniya; har step dono sides double. Raasta 1959 ke algorithm se: **Dijkstra**.' },
    { exercise: { task: { en: `Write the function \`tilesInView\`. The window is \`w × h\` px, its upper left corner lies at the place \`(x, y)\` px of the world picture. Which tiles must be loaded? \`['x/y', …]\` row by row.

- \`tilesInView(300, 200, 400, 300)\` → \`["1/0", "2/0", "1/1", "2/1"]\`
- \`tilesInView(0, 0, 256, 256)\` → \`["0/0"]\``, hi: `Function \`tilesInView\` likho. Window \`w × h\` px, upar-baayan kona duniya ki tasveer ke \`(x, y)\` px par. Kaunsi tiles load? \`['x/y', …]\` row by row.

- \`tilesInView(300, 200, 400, 300)\` → \`["1/0", "2/0", "1/1", "2/1"]\`
- \`tilesInView(0, 0, 256, 256)\` → \`["0/0"]\`` }, starter: `function tilesInView(x, y, w, h) {
  
}`, solution: `function tilesInView(x, y, w, h) {
  const out = [];
  for (let j = Math.floor(y / 256); j * 256 < y + h; j++)
    for (let i = Math.floor(x / 256); i * 256 < x + w; i++)
      out.push(\`\${i}/\${j}\`);
  return out;
}`, test: 'return jsx({"f":"tilesInView","args":["300, 200, 400, 300","0, 0, 256, 256"]},["[\\"1/0\\", \\"2/0\\", \\"1/1\\", \\"2/1\\"]","[\\"0/0\\"]"]);' } },
    { exercise: { task: { en: `Write the function \`shortestWay\`. Dijkstra: \`roads\` = \`{ A: { B: 4, C: 1 }, … }\` (one-way with minutes). Give \`{ minutes, way: ['A', 'C', 'B'] }\` or \`null\`.

- \`shortestWay({ A: { B: 4, C: 1 }, C: { B: 2, D: 7 }, B: { D: 1 } }, 'A', 'D')\` → \`{ minutes: 4, way: ["A", "C", "B", "D"] }\`
- \`shortestWay({ A: { B: 1 } }, 'B', 'A')\` → \`null\``, hi: `Function \`shortestWay\` likho. Dijkstra: \`roads\` = \`{ A: { B: 4, C: 1 }, … }\` (one-way, minutes). \`{ minutes, way: ['A', 'C', 'B'] }\` ya \`null\`.

- \`shortestWay({ A: { B: 4, C: 1 }, C: { B: 2, D: 7 }, B: { D: 1 } }, 'A', 'D')\` → \`{ minutes: 4, way: ["A", "C", "B", "D"] }\`
- \`shortestWay({ A: { B: 1 } }, 'B', 'A')\` → \`null\`` }, starter: `function shortestWay(roads, from, to) {
  
}`, solution: `function shortestWay(roads, from, to) {
  const best = { [from]: 0 };
  const before = {};
  const done = new Set();
  for (;;) {
    const at = Object.keys(best)
      .filter((p) => !done.has(p))
      .sort((a, b) => best[a] - best[b])[0];
    if (at === undefined) return null;
    if (at === to) break;
    done.add(at);
    for (const [next, m] of Object.entries(roads[at] ?? {}))
      if (best[at] + m < (best[next] ?? Infinity)) {
        best[next] = best[at] + m;
        before[next] = at;
      }
  }
  const way = [to];
  while (way[0] !== from) way.unshift(before[way[0]]);
  return { minutes: best[to], way };
}`, test: `return jsx({"f":"shortestWay","args":["{ A: { B: 4, C: 1 }, C: { B: 2, D: 7 }, B: { D: 1 } }, 'A', 'D'","{ A: { B: 1 } }, 'B', 'A'","{ A: {} }, 'A', 'A'"]},["{ minutes: 4, way: [\\"A\\", \\"C\\", \\"B\\", \\"D\\"] }","null","{ minutes: 0, way: [\\"A\\"] }"]);` } },
    { exercise: { task: { en: `Write the function \`scaleBar\`. The small bar below a map: \`metres\` per px; choose the longest of 1, 2, 5, 10, 20, 50 … (each × 10) metres that fits into 100 px. Give \`{ px, text }\`: \`200 m\`, \`5 km\`; px rounded.

- \`scaleBar(3)\` → \`{ px: 67, text: "200 m" }\`
- \`scaleBar(100)\` → \`{ px: 100, text: "10 km" }\``, hi: `Function \`scaleBar\` likho. Map ke neeche chhoti bar: \`metres\` per px; 1, 2, 5, 10, 20, 50 … (× 10) metres mein sabse lambi jo 100 px mein aaye. \`{ px, text }\`: \`200 m\`, \`5 km\`; px round.

- \`scaleBar(3)\` → \`{ px: 67, text: "200 m" }\`
- \`scaleBar(100)\` → \`{ px: 100, text: "10 km" }\`` }, starter: `function scaleBar(metres) {
  
}`, solution: `function scaleBar(metres) {
  let best = 1;
  for (let k = 1; k <= 1e7; k *= 10)
    for (const n of [1, 2, 5]) if ((n * k) / metres <= 100) best = n * k;
  return {
    px: Math.round(best / metres),
    text: best >= 1000 ? \`\${best / 1000} km\` : \`\${best} m\`,
  };
}`, test: 'return jsx({"f":"scaleBar","args":["3","100","0.5"]},["{ px: 67, text: \\"200 m\\" }","{ px: 100, text: \\"10 km\\" }","{ px: 100, text: \\"50 m\\" }"]);' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `toScreen(p)` = `(world − view) × zoom`, `toWorld(p)` the other way round. `zoomAt(p, k)`: multiply the zoom by `k` (limits 0.5 and 4), and the world point below the screen point `p` stays exactly where it is.', hi: '**Step 1.** `toScreen(p)` = `(world − view) × zoom`, `toWorld(p)` ulta. `zoomAt(p, k)`: zoom ko `k` se guna (limits 0.5 aur 4), screen point `p` ke neeche ka world point wahin rahe.' }, html: `<style data-cs>
@layer base {
  html { background: #f4f5f0; } body { max-width: 380px; margin: auto; padding: 10px; color: #1d2b24; font-family: system-ui, sans-serif; } #map { position: relative; } #c { display: block; width: 100%; border-radius: 20px; background: #a7cfe3; touch-action: none; cursor: grab; } .zoom { position: absolute; right: 12px; bottom: 12px; display: grid; border-radius: 14px; background: white; box-shadow: 0 3px 14px #0003; overflow: hidden; } .zoom button { width: 44px; height: 44px; border: 0; background: none; font-size: 22px; }
}
</style>
<div id="map"><canvas id="c" width="360" height="300"></canvas><div class="zoom"><button id="in">+</button><button id="out">−</button></div></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PLACES = [
  { name: 'Tea shop', x: 120, y: 110 },
  { name: 'Library', x: 260, y: 190 },
  { name: 'Station', x: 200, y: 60 },
];
const view = { x: 0, y: 0, zoom: 1 }; // the world point in the upper left corner

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PLACES = [
  { name: 'Tea shop', x: 120, y: 110 },
  { name: 'Library', x: 260, y: 190 },
  { name: 'Station', x: 200, y: 60 },
];
const view = { x: 0, y: 0, zoom: 1 }; // the world point in the upper left corner

const toScreen = (p) => ({
  x: (p.x - view.x) * view.zoom,
  y: (p.y - view.y) * view.zoom,
});
const toWorld = (p) => ({
  x: p.x / view.zoom + view.x,
  y: p.y / view.zoom + view.y,
});
function zoomAt(p, k) {
  const world = toWorld(p);
  view.zoom = Math.min(4, Math.max(0.5, view.zoom * k));
  view.x = world.x - p.x / view.zoom;
  view.y = world.y - p.y / view.zoom;
}`, test: 'return jsx({"do":[["x","(() => { const p = { x: 100, y: 50 }; const before = toWorld(p); zoomAt(p, 2); const r = [toWorld(p), before, view.zoom, toScreen({ x: 100, y: 50 }), view.x]; zoomAt(p, 100); const z = view.zoom; Object.assign(view, { x: 0, y: 0, zoom: 1 }); return [...r, z]; })()"]]},["[{ x: 100, y: 50 }, { x: 100, y: 50 }, 2, { x: 100, y: 50 }, 50, 4]"]);' } },
    { exercise: { task: { en: '**Step 2.** `draw()`: the island (rectangle from (20, 20), 320 × 250 world units, `#dfe8cf`), two roads (lines from (20, 150) to (340, 150) and from (200, 20) to (200, 270), white, 10 units wide) and for each place a red pin (circle, radius 7 px) with the name; all through `toScreen`, the pin sizes do not grow. `#in` and `#out` zoom by 1.5 around the middle (180, 150).', hi: '**Step 2.** `draw()`: dweep ((20, 20) se rectangle, 320 × 250 world units, `#dfe8cf`), do sadkein ((20, 150) se (340, 150), (200, 20) se (200, 270), safed, 10 units chaudi) aur har jagah laal pin (circle, radius 7 px) naam ke saath; sab `toScreen` se, pins ka size na badhe. `#in`, `#out` beech (180, 150) ke gird 1.5 se zoom.' }, html: `<style data-cs>
@layer base {
  html { background: #f4f5f0; } body { max-width: 380px; margin: auto; padding: 10px; color: #1d2b24; font-family: system-ui, sans-serif; } #map { position: relative; } #c { display: block; width: 100%; border-radius: 20px; background: #a7cfe3; touch-action: none; cursor: grab; } .zoom { position: absolute; right: 12px; bottom: 12px; display: grid; border-radius: 14px; background: white; box-shadow: 0 3px 14px #0003; overflow: hidden; } .zoom button { width: 44px; height: 44px; border: 0; background: none; font-size: 22px; }
}
</style>
<div id="map"><canvas id="c" width="360" height="300"></canvas><div class="zoom"><button id="in">+</button><button id="out">−</button></div></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PLACES = [
  { name: 'Tea shop', x: 120, y: 110 },
  { name: 'Library', x: 260, y: 190 },
  { name: 'Station', x: 200, y: 60 },
];
const view = { x: 0, y: 0, zoom: 1 }; // the world point in the upper left corner

const toScreen = (p) => ({
  x: (p.x - view.x) * view.zoom,
  y: (p.y - view.y) * view.zoom,
});
const toWorld = (p) => ({
  x: p.x / view.zoom + view.x,
  y: p.y / view.zoom + view.y,
});
function zoomAt(p, k) {
  const world = toWorld(p);
  view.zoom = Math.min(4, Math.max(0.5, view.zoom * k));
  view.x = world.x - p.x / view.zoom;
  view.y = world.y - p.y / view.zoom;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PLACES = [
  { name: 'Tea shop', x: 120, y: 110 },
  { name: 'Library', x: 260, y: 190 },
  { name: 'Station', x: 200, y: 60 },
];
const view = { x: 0, y: 0, zoom: 1 }; // the world point in the upper left corner

const toScreen = (p) => ({
  x: (p.x - view.x) * view.zoom,
  y: (p.y - view.y) * view.zoom,
});
const toWorld = (p) => ({
  x: p.x / view.zoom + view.x,
  y: p.y / view.zoom + view.y,
});
function zoomAt(p, k) {
  const world = toWorld(p);
  view.zoom = Math.min(4, Math.max(0.5, view.zoom * k));
  view.x = world.x - p.x / view.zoom;
  view.y = world.y - p.y / view.zoom;
}

function draw() {
  c.clearRect(0, 0, 360, 300);
  const a = toScreen({ x: 20, y: 20 });
  c.fillStyle = '#dfe8cf';
  c.fillRect(a.x, a.y, 320 * view.zoom, 250 * view.zoom);
  c.strokeStyle = 'white';
  c.lineWidth = 10 * view.zoom;
  for (const [from, to] of [
    [
      { x: 20, y: 150 },
      { x: 340, y: 150 },
    ],
    [
      { x: 200, y: 20 },
      { x: 200, y: 270 },
    ],
  ]) {
    const [p, q] = [toScreen(from), toScreen(to)];
    c.beginPath();
    c.moveTo(p.x, p.y);
    c.lineTo(q.x, q.y);
    c.stroke();
  }
  c.font = '600 14px system-ui';
  for (const place of PLACES) {
    const p = toScreen(place);
    c.fillStyle = '#d62839';
    c.beginPath();
    c.arc(p.x, p.y, 7, 0, 7);
    c.fill();
    c.fillStyle = '#1d2b24';
    c.fillText(place.name, p.x + 12, p.y + 5);
  }
}
$('#in').addEventListener('click', () => {
  zoomAt({ x: 180, y: 150 }, 1.5);
  draw();
});
$('#out').addEventListener('click', () => {
  zoomAt({ x: 180, y: 150 }, 1 / 1.5);
  draw();
});
draw();`, test: `return jsx({"do":[["x","(() => { const at = (x, y) => [...c.getImageData(x, y, 1, 1).data].slice(0, 3); const r = [at(120, 110), at(100, 150), at(30, 250)]; document.querySelector('#in').click(); r.push(view.zoom, at(90, 90)); document.querySelector('#out').click(); r.push(at(120, 110)); return r; })()"]]},["[[214, 40, 57], [255, 255, 255], [223, 232, 207], 1.5, [214, 40, 57], [214, 40, 57]]"]);` } },
    { exercise: { task: { en: '**Step 3.** **Move and tap.** Dragging moves the map (canvas px = screen px × `360 / width`); without a movement of more than 4 px it was a tap: `#info` shows the place within 20 px (`Tea shop`), otherwise `Nothing here`.', hi: '**Step 3.** **Hilao aur tap.** Drag map hilaye (canvas px = screen px × `360 / width`); 4 px se kam hila toh tap: `#info` 20 px ke andar ki jagah (`Tea shop`), warna `Nothing here`.' }, html: `<style data-cs>
@layer base {
  html { background: #f4f5f0; } body { max-width: 380px; margin: auto; padding: 10px; color: #1d2b24; font-family: system-ui, sans-serif; } #map { position: relative; } #c { display: block; width: 100%; border-radius: 20px; background: #a7cfe3; touch-action: none; cursor: grab; } .zoom { position: absolute; right: 12px; bottom: 12px; display: grid; border-radius: 14px; background: white; box-shadow: 0 3px 14px #0003; overflow: hidden; } .zoom button { width: 44px; height: 44px; border: 0; background: none; font-size: 22px; }
}
</style>
<div id="map"><canvas id="c" width="360" height="300"></canvas><div class="zoom"><button id="in">+</button><button id="out">−</button></div></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PLACES = [
  { name: 'Tea shop', x: 120, y: 110 },
  { name: 'Library', x: 260, y: 190 },
  { name: 'Station', x: 200, y: 60 },
];
const view = { x: 0, y: 0, zoom: 1 }; // the world point in the upper left corner

const toScreen = (p) => ({
  x: (p.x - view.x) * view.zoom,
  y: (p.y - view.y) * view.zoom,
});
const toWorld = (p) => ({
  x: p.x / view.zoom + view.x,
  y: p.y / view.zoom + view.y,
});
function zoomAt(p, k) {
  const world = toWorld(p);
  view.zoom = Math.min(4, Math.max(0.5, view.zoom * k));
  view.x = world.x - p.x / view.zoom;
  view.y = world.y - p.y / view.zoom;
}

function draw() {
  c.clearRect(0, 0, 360, 300);
  const a = toScreen({ x: 20, y: 20 });
  c.fillStyle = '#dfe8cf';
  c.fillRect(a.x, a.y, 320 * view.zoom, 250 * view.zoom);
  c.strokeStyle = 'white';
  c.lineWidth = 10 * view.zoom;
  for (const [from, to] of [
    [
      { x: 20, y: 150 },
      { x: 340, y: 150 },
    ],
    [
      { x: 200, y: 20 },
      { x: 200, y: 270 },
    ],
  ]) {
    const [p, q] = [toScreen(from), toScreen(to)];
    c.beginPath();
    c.moveTo(p.x, p.y);
    c.lineTo(q.x, q.y);
    c.stroke();
  }
  c.font = '600 14px system-ui';
  for (const place of PLACES) {
    const p = toScreen(place);
    c.fillStyle = '#d62839';
    c.beginPath();
    c.arc(p.x, p.y, 7, 0, 7);
    c.fill();
    c.fillStyle = '#1d2b24';
    c.fillText(place.name, p.x + 12, p.y + 5);
  }
}
$('#in').addEventListener('click', () => {
  zoomAt({ x: 180, y: 150 }, 1.5);
  draw();
});
$('#out').addEventListener('click', () => {
  zoomAt({ x: 180, y: 150 }, 1 / 1.5);
  draw();
});
draw();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PLACES = [
  { name: 'Tea shop', x: 120, y: 110 },
  { name: 'Library', x: 260, y: 190 },
  { name: 'Station', x: 200, y: 60 },
];
const view = { x: 0, y: 0, zoom: 1 }; // the world point in the upper left corner

const toScreen = (p) => ({
  x: (p.x - view.x) * view.zoom,
  y: (p.y - view.y) * view.zoom,
});
const toWorld = (p) => ({
  x: p.x / view.zoom + view.x,
  y: p.y / view.zoom + view.y,
});
function zoomAt(p, k) {
  const world = toWorld(p);
  view.zoom = Math.min(4, Math.max(0.5, view.zoom * k));
  view.x = world.x - p.x / view.zoom;
  view.y = world.y - p.y / view.zoom;
}

function draw() {
  c.clearRect(0, 0, 360, 300);
  const a = toScreen({ x: 20, y: 20 });
  c.fillStyle = '#dfe8cf';
  c.fillRect(a.x, a.y, 320 * view.zoom, 250 * view.zoom);
  c.strokeStyle = 'white';
  c.lineWidth = 10 * view.zoom;
  for (const [from, to] of [
    [
      { x: 20, y: 150 },
      { x: 340, y: 150 },
    ],
    [
      { x: 200, y: 20 },
      { x: 200, y: 270 },
    ],
  ]) {
    const [p, q] = [toScreen(from), toScreen(to)];
    c.beginPath();
    c.moveTo(p.x, p.y);
    c.lineTo(q.x, q.y);
    c.stroke();
  }
  c.font = '600 14px system-ui';
  for (const place of PLACES) {
    const p = toScreen(place);
    c.fillStyle = '#d62839';
    c.beginPath();
    c.arc(p.x, p.y, 7, 0, 7);
    c.fill();
    c.fillStyle = '#1d2b24';
    c.fillText(place.name, p.x + 12, p.y + 5);
  }
}
$('#in').addEventListener('click', () => {
  zoomAt({ x: 180, y: 150 }, 1.5);
  draw();
});
$('#out').addEventListener('click', () => {
  zoomAt({ x: 180, y: 150 }, 1 / 1.5);
  draw();
});
draw();

let start = null;
const point = (event) => {
  const box = $('#c').getBoundingClientRect();
  const k = 360 / box.width;
  return {
    x: (event.clientX - box.left) * k,
    y: (event.clientY - box.top) * k,
  };
};
$('#c').addEventListener('pointerdown', (event) => {
  start = { ...point(event), left: view.x, top: view.y, moved: false };
});
document.addEventListener('pointermove', (event) => {
  if (!start) return;
  const p = point(event);
  if (Math.hypot(p.x - start.x, p.y - start.y) > 4) start.moved = true;
  view.x = start.left - (p.x - start.x) / view.zoom;
  view.y = start.top - (p.y - start.y) / view.zoom;
  draw();
});
document.addEventListener('pointerup', (event) => {
  if (!start) return;
  const p = point(event);
  if (!start.moved) {
    const hit = PLACES.find(
      (x) => Math.hypot(toScreen(x).x - p.x, toScreen(x).y - p.y) < 20,
    );
    $('#info').textContent = hit?.name ?? 'Nothing here';
  }
  start = null;
});`, test: `return jsx({"do":[["x","(() => { const e = document.querySelector('#c'); const b = e.getBoundingClientRect(); const go = (t, x, y) => e.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: b.left + (x * b.width) / 360, clientY: b.top + (y * b.height) / 300 })); const tap = (x, y) => { go('pointerdown', x, y); go('pointerup', x, y); return see('#info'); }; const r = [tap(122, 112), tap(40, 40)]; go('pointerdown', 100, 100); go('pointermove', 160, 130); go('pointerup', 160, 130); r.push(Math.round(view.x), Math.round(view.y), see('#info'), tap(182, 142)); return r; })()"]]},["[\\"Tea shop\\", \\"Nothing here\\", -60, -30, \\"Nothing here\\", \\"Tea shop\\"]"]);` } },
  ],
};
