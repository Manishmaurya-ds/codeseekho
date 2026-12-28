export default {
  id: 'js-gm-match',
  title: { en: 'Three in a row, throwing, racing', hi: 'Teen in a row, throw, racing' },
  blocks: [
    { exercise: { task: { en: `Write the function \`matchFind\`. Three in a row: \`grid\` = texts of the same length. Give all fields \`y × width + x\` that belong to a row or column of at least three equal signs (ascending).

- \`matchFind(['aab', 'bab', 'bbb'])\` → \`[2, 5, 6, 7, 8]\`
- \`matchFind(['abc', 'abc', 'abd'])\` → \`[0, 1, 3, 4, 6, 7]\``, hi: `Function \`matchFind\` likho. Teen in a row: \`grid\` = same length ke texts. Saare fields \`y × width + x\` jo kam se kam teen same signs ki row ya column mein (chhote se bade).

- \`matchFind(['aab', 'bab', 'bbb'])\` → \`[2, 5, 6, 7, 8]\`
- \`matchFind(['abc', 'abc', 'abd'])\` → \`[0, 1, 3, 4, 6, 7]\`` }, starter: `function matchFind(grid) {
  
}`, solution: `function matchFind(grid) {
  const w = grid[0].length;
  const hit = new Set();
  for (let y = 0; y < grid.length; y++)
    for (let x = 0; x < w; x++)
      for (const [dx, dy] of [
        [1, 0],
        [0, 1],
      ]) {
        const line = [0, 1, 2].map((k) => [x + dx * k, y + dy * k]);
        if (line.every(([a, b]) => grid[b]?.[a] === grid[y][x]))
          for (const [a, b] of line) hit.add(b * w + a);
      }
  return [...hit].sort((p, q) => p - q);
}`, test: `return jsx({"f":"matchFind","args":["['aab', 'bab', 'bbb']","['abc', 'abc', 'abd']","['ab', 'ba']"]},["[2, 5, 6, 7, 8]","[0, 1, 3, 4, 6, 7]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`gravityDown\`. After three in a row the fields are empty (\`.\`): let everything above fall down.

- \`gravityDown(['ab', '.c', 'd.'])\` → \`["..", "ab", "dc"]\`
- \`gravityDown(['x', '.', '.'])\` → \`[".", ".", "x"]\``, hi: `Function \`gravityDown\` likho. Teen in a row ke baad fields khaali (\`.\`): upar ka sab neeche gire.

- \`gravityDown(['ab', '.c', 'd.'])\` → \`["..", "ab", "dc"]\`
- \`gravityDown(['x', '.', '.'])\` → \`[".", ".", "x"]\`` }, starter: `function gravityDown(grid) {
  
}`, solution: `function gravityDown(grid) {
  const cols = [...grid[0]].map((_, x) =>
    grid
      .map((r) => r[x])
      .filter((s) => s !== '.')
      .join('')
      .padStart(grid.length, '.'),
  );
  return grid.map((_, y) => cols.map((col) => col[y]).join(''));
}`, test: `return jsx({"f":"gravityDown","args":["['ab', '.c', 'd.']","['x', '.', '.']","['ab']"]},["[\\"..\\", \\"ab\\", \\"dc\\"]","[\\".\\", \\".\\", \\"x\\"]","[\\"ab\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`throwFar\`. Where does a ball land? Speed \`v\` (m/s), angle in degrees, height of the hand \`h\` (m), g = 9.81: time in the air \`(v sin a + √((v sin a)² + 2 g h)) / g\`, distance \`v cos a × t\`, one digit.

- \`throwFar(10, 45, 0)\` → \`10.2\`
- \`throwFar(10, 40, 1.8)\` → \`11.9\``, hi: `Function \`throwFar\` likho. Ball kahan giregi? Speed \`v\` (m/s), angle degrees, haath ki height \`h\` (m), g = 9.81: hawa mein time \`(v sin a + √((v sin a)² + 2 g h)) / g\`, doori \`v cos a × t\`, ek digit.

- \`throwFar(10, 45, 0)\` → \`10.2\`
- \`throwFar(10, 40, 1.8)\` → \`11.9\`` }, starter: `function throwFar(v, deg, h) {
  
}`, solution: `function throwFar(v, deg, h) {
  const a = (deg * Math.PI) / 180;
  const up = v * Math.sin(a);
  const t = (up + Math.sqrt(up * up + 2 * 9.81 * h)) / 9.81;
  return Number((v * Math.cos(a) * t).toFixed(1)) + 0;
}`, test: 'return jsx({"f":"throwFar","args":["10, 45, 0","10, 40, 1.8","20, 90, 0"]},["10.2","11.9","0"]);' } },
    { h: { en: 'Swap and match', hi: 'Badlo aur milao' } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `rows(grid)`: the set of all places that lie in three or more equal ones (rows and columns). `fall(grid)`: a new grid: these places are emptied, the ones above fall down, and from above come new random ones (`floor(random() × 5)`; column by column from left to right, each from below to above). `fill()`: a random grid without any three in a row (call `fall` until there is none).', hi: '**Step 1.** `rows(grid)`: teen ya zyada barabar (rows aur columns) mein padne wali saari jagah ka set. `fall(grid)`: naya grid: ye jagah khaali, upar wale girein, upar se naye random (`floor(random() × 5)`; column by column baayein se daayein, har ek neeche se upar). `fill()`: bina teen in a row ka random grid (jab tak na ho `fall`).' }, html: `<style data-cs>
@layer base {
  html { background: #3a0ca3; } body { max-width: 330px; margin: auto; padding: 16px; color: white; font-family: ui-rounded, system-ui, sans-serif; text-align: center; } #grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; } #grid button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 13px; background: #4c1fbf; font-size: 26px; } #grid .on { outline: 3px solid white; } #info { font-size: 20px; }
}
</style>
<div id="grid"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const SIGNS = ['🍎', '🍋', '🍇', '🥝', '🍊'];
let random = Math.random;
const N = 6;
let grid = []; // 36 numbers 0–4, row by row
let points = 0;
let chosen = -1;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SIGNS = ['🍎', '🍋', '🍇', '🥝', '🍊'];
let random = Math.random;
const N = 6;
let grid = []; // 36 numbers 0–4, row by row
let points = 0;
let chosen = -1;

function rows(g) {
  const hit = new Set();
  for (let i = 0; i < N * N; i++) {
    const [x, y] = [i % N, Math.floor(i / N)];
    if (x < N - 2 && g[i] === g[i + 1] && g[i] === g[i + 2])
      for (const k of [i, i + 1, i + 2]) hit.add(k);
    if (y < N - 2 && g[i] === g[i + N] && g[i] === g[i + 2 * N])
      for (const k of [i, i + N, i + 2 * N]) hit.add(k);
  }
  return hit;
}
function fall(g) {
  const hit = rows(g);
  const next = Array(N * N);
  for (let x = 0; x < N; x++) {
    const col = [];
    for (let y = N - 1; y >= 0; y--)
      if (!hit.has(y * N + x)) col.push(g[y * N + x]);
    while (col.length < N) col.push(Math.floor(random() * 5));
    col.forEach((n, k) => {
      next[(N - 1 - k) * N + x] = n;
    });
  }
  return next;
}
function fill() {
  let g = Array.from({ length: N * N }, () => Math.floor(random() * 5));
  while (rows(g).size) g = fall(g);
  return g;
}`, test: 'return jsx({"do":[["x","(() => { const g = Array.from({ length: 36 }, (_, i) => (i * 2 + Math.floor(i / 6)) % 5); g[30] = g[31] = g[32] = 4; const hit = [...rows(g)].sort((a, b) => a - b); random = () => 0; const f = fall(g); random = Math.random; return [hit, f[30] === g[24], f[0], f.length, rows(fill()).size]; })()"]]},["[[30, 31, 32], true, 0, 36, 0]"]);' } },
    { exercise: { task: { en: '**Step 2.** The page: 36 buttons with the signs. Clicking two neighbours (up, down, left, right) exchanges them, but only if this makes three in a row; otherwise the second one becomes the chosen one (`on`) if it is no neighbour, or nothing is chosen any more. Then chains: per round 10 points per emptied field × the number of the round, `fall`, until nothing matches. `#info` `30 points`.', hi: '**Step 2.** Page: 36 buttons signs ke saath. Do padosi (upar, neeche, baayein, daayein) click se badlein, par sirf teen in a row bane toh; warna doosra padosi nahi toh wahi chuna (`on`), padosi ho toh kuch chuna nahi. Phir chains: har round mein khaali field ke 10 points × round number, `fall`, jab tak match ho. `#info` `30 points`.' }, html: `<style data-cs>
@layer base {
  html { background: #3a0ca3; } body { max-width: 330px; margin: auto; padding: 16px; color: white; font-family: ui-rounded, system-ui, sans-serif; text-align: center; } #grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; } #grid button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 13px; background: #4c1fbf; font-size: 26px; } #grid .on { outline: 3px solid white; } #info { font-size: 20px; }
}
</style>
<div id="grid"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const SIGNS = ['🍎', '🍋', '🍇', '🥝', '🍊'];
let random = Math.random;
const N = 6;
let grid = []; // 36 numbers 0–4, row by row
let points = 0;
let chosen = -1;

function rows(g) {
  const hit = new Set();
  for (let i = 0; i < N * N; i++) {
    const [x, y] = [i % N, Math.floor(i / N)];
    if (x < N - 2 && g[i] === g[i + 1] && g[i] === g[i + 2])
      for (const k of [i, i + 1, i + 2]) hit.add(k);
    if (y < N - 2 && g[i] === g[i + N] && g[i] === g[i + 2 * N])
      for (const k of [i, i + N, i + 2 * N]) hit.add(k);
  }
  return hit;
}
function fall(g) {
  const hit = rows(g);
  const next = Array(N * N);
  for (let x = 0; x < N; x++) {
    const col = [];
    for (let y = N - 1; y >= 0; y--)
      if (!hit.has(y * N + x)) col.push(g[y * N + x]);
    while (col.length < N) col.push(Math.floor(random() * 5));
    col.forEach((n, k) => {
      next[(N - 1 - k) * N + x] = n;
    });
  }
  return next;
}
function fill() {
  let g = Array.from({ length: N * N }, () => Math.floor(random() * 5));
  while (rows(g).size) g = fall(g);
  return g;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const SIGNS = ['🍎', '🍋', '🍇', '🥝', '🍊'];
let random = Math.random;
const N = 6;
let grid = []; // 36 numbers 0–4, row by row
let points = 0;
let chosen = -1;

function rows(g) {
  const hit = new Set();
  for (let i = 0; i < N * N; i++) {
    const [x, y] = [i % N, Math.floor(i / N)];
    if (x < N - 2 && g[i] === g[i + 1] && g[i] === g[i + 2])
      for (const k of [i, i + 1, i + 2]) hit.add(k);
    if (y < N - 2 && g[i] === g[i + N] && g[i] === g[i + 2 * N])
      for (const k of [i, i + N, i + 2 * N]) hit.add(k);
  }
  return hit;
}
function fall(g) {
  const hit = rows(g);
  const next = Array(N * N);
  for (let x = 0; x < N; x++) {
    const col = [];
    for (let y = N - 1; y >= 0; y--)
      if (!hit.has(y * N + x)) col.push(g[y * N + x]);
    while (col.length < N) col.push(Math.floor(random() * 5));
    col.forEach((n, k) => {
      next[(N - 1 - k) * N + x] = n;
    });
  }
  return next;
}
function fill() {
  let g = Array.from({ length: N * N }, () => Math.floor(random() * 5));
  while (rows(g).size) g = fall(g);
  return g;
}

function render() {
  $('#grid').innerHTML = grid
    .map(
      (n, i) =>
        \`<button class="\${i === chosen ? 'on' : ''}">\${SIGNS[n]}</button>\`,
    )
    .join('');
  $('#info').textContent = \`\${points} points\`;
}
function swap(a, b) {
  const next = grid.with(a, grid[b]).with(b, grid[a]);
  if (!rows(next).size) return;
  grid = next;
  for (let round = 1; rows(grid).size; round++) {
    points += rows(grid).size * 10 * round;
    grid = fall(grid);
  }
}
$('#grid').addEventListener('click', (event) => {
  const i = [...$('#grid').children].indexOf(event.target);
  if (i < 0) return;
  const far =
    Math.abs((i % N) - (chosen % N)) +
    Math.abs(Math.floor(i / N) - Math.floor(chosen / N));
  if (chosen >= 0 && far === 1) {
    swap(chosen, i);
    chosen = -1;
  } else chosen = chosen === i ? -1 : i;
  render();
});
grid = fill();
render();`, test: `return jsx({"do":[["x","[document.querySelectorAll('#grid button').length, see('#info')]"],["x","(() => { grid = Array.from({ length: 36 }, (_, i) => (i * 2 + Math.floor(i / 6)) % 5); const r = [rows(grid).size]; grid[0] = 1; grid[1] = 1; grid[2] = 2; grid[3] = 1; grid[8] = 3; grid[9] = 0; render(); random = (() => { let k = 0; return () => ((k = (k * 7 + 3) % 5), k / 5); })(); const b = () => document.querySelectorAll('#grid button'); b()[2].click(); r.push(document.querySelectorAll('.on').length); b()[3].click(); r.push(points >= 30, rows(grid).size, document.querySelectorAll('.on').length); b()[0].click(); b()[20].click(); r.push([...b()].findIndex((x) => x.className === 'on')); return r; })()"]]},["[36, \\"0 points\\"]","[0, 1, true, 0, 0, 20]"]);` } },
    { h: { en: 'Drive between the cars', hi: 'Gaadiyon ke beech drive' } },
    { exercise: { task: { en: 'Three lanes (middle at x 40, 110, 180). Your car (30 × 50) stands at y 255; `ArrowLeft`/`ArrowRight` or a tap on the left/right half change the lane, and the car glides there (400 px/s). `step(g, dt)`: the way grows by `speed = 120 + way / 30`; other cars come from above with `speed × 0.7`; whenever the last one is below y 90, a new one appears at y −60 in lane `floor(random() × 3)`. Touching one (30 × 50, too): `over`. `#info`: `1.2 km` (`way / 1000`, one digit), at the end `Crash after 1.2 km`; a tap then starts anew. Draw white dashes that move with `way`.', hi: 'Teen lanes (beech x 40, 110, 180). Tumhari car (30 × 50) y 255; `ArrowLeft`/`ArrowRight` ya baayein/daayein half par tap lane badle, car wahan khiske (400 px/s). `step(g, dt)`: raasta `speed = 120 + way / 30` se badhe; doosri cars upar se `speed × 0.7`; aakhri y 90 se neeche ho toh nayi y −60 par lane `floor(random() × 3)`. Chhoona (wo bhi 30 × 50): `over`. `#info`: `1.2 km` (`way / 1000`, ek digit), ant mein `Crash after 1.2 km`; phir tap se naya. Safed dashes `way` ke saath chalein.' }, html: `<style data-cs>
@layer base {
  html { background: #3f7d4e; } body { max-width: 240px; margin: auto; padding: 10px; color: white; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 12px; background: #44484f; touch-action: manipulation; } #info { font-size: 20px; }
}
</style>
<canvas id="c" width="220" height="320"></canvas><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const LANES = [40, 110, 180];
let random = Math.random;
const fresh = () => ({
  lane: 1,
  x: 110,
  way: 0,
  cars: [{ x: 40, y: -60 }],
  over: false,
});
let game = fresh();`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const LANES = [40, 110, 180];
let random = Math.random;
const fresh = () => ({
  lane: 1,
  x: 110,
  way: 0,
  cars: [{ x: 40, y: -60 }],
  over: false,
});
let game = fresh();

function step(g, dt) {
  const goal = LANES[g.lane];
  g.x += Math.min(400 * dt, Math.max(-400 * dt, goal - g.x));
  const speed = 120 + g.way / 30;
  g.way += speed * dt;
  for (const car of g.cars) car.y += speed * 0.7 * dt;
  g.cars = g.cars.filter((car) => car.y < 330);
  if (!g.cars.length || g.cars.at(-1).y > 90)
    g.cars.push({ x: LANES[Math.floor(random() * 3)], y: -60 });
  g.over = g.cars.some(
    (car) => Math.abs(car.x - g.x) < 30 && Math.abs(car.y - 255) < 50,
  );
}
function draw(g) {
  c.clearRect(0, 0, 220, 320);
  c.fillStyle = 'white';
  for (let y = (g.way % 40) - 40; y < 320; y += 40)
    for (const x of [74, 144]) c.fillRect(x, y, 3, 20);
  const car = (x, y, color) => {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x - 15, y, 30, 50, 8);
    c.fill();
    c.fillStyle = '#ffffff90';
    c.fillRect(x - 10, y + 10, 20, 9);
  };
  for (const { x, y } of g.cars) car(x, y, '#ffb703');
  car(g.x, 255, '#e63946');
}
function change(by) {
  game.lane = Math.min(2, Math.max(0, game.lane + by));
}
let last = null;
function frame(now) {
  step(game, Math.min(0.03, (now - (last ?? now)) / 1000));
  last = now;
  draw(game);
  const km = \`\${(game.way / 1000).toFixed(1)} km\`;
  $('#info').textContent = game.over ? \`Crash after \${km}\` : km;
  if (!game.over) requestAnimationFrame(frame);
}
$('#c').addEventListener('pointerdown', (event) => {
  if (game.over) {
    game = fresh();
    last = null;
    requestAnimationFrame(frame);
    return;
  }
  const box = $('#c').getBoundingClientRect();
  change(event.clientX < box.left + box.width / 2 ? -1 : 1);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') change(-1);
  if (event.key === 'ArrowRight') change(1);
});
requestAnimationFrame(frame);`, test: `return jsx({"do":[["x","(() => { random = () => 0.5; const g = fresh(); g.lane = 0; step(g, 0.1); const a = [g.x, g.way, Math.round(g.cars[0].y)]; g.cars[0].y = 95; step(g, 0.01); const b = [g.cars.length, g.cars[1].x]; const h = { ...fresh(), cars: [{ x: 110, y: 204 }] }; step(h, 0.03); random = Math.random; return [...a, ...b, h.over]; })()"],["key","page","ArrowLeft"],["key","page","ArrowLeft"],["key","page","ArrowRight"],["x","game.lane"],["wait","60"],["see","#info"],["x","(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); game.cars = [{ x: game.x, y: 240 }]; await wait(60); const a = see('#info'); document.querySelector('#c').dispatchEvent(new PointerEvent('pointerdown', { clientX: 5, bubbles: true })); await wait(40); return [a, game.over]; })()"]]},["[70, 12, -52, 2, 110, true]","1","\\"0.0 km\\"","[\\"Crash after 0.0 km\\", false]"]);` } },
    { h: { en: 'Mini golf with a slingshot', hi: 'Slingshot wala mini golf' } },
    { exercise: { task: { en: 'Pull the ball back and let go: the speed is `(start − end) × 3` for the pointer way in canvas px, at most 400 px/s. `roll(b, dt)` moves the ball (radius 6): friction (the speed shrinks by 120 px/s per second, never below 0), it bounces off the edges and off `WALLS` (boxes; turn `dx` if it came from the side, otherwise `dy`; put it back to the old place). In the hole (distance < 9 to `HOLE` and slower than 160 px/s): `In with 3 strokes!`. While it rolls, no new stroke. `#info`: `Strokes: 2`.', hi: 'Ball peeche kheencho aur chhodo: speed `(shuru − ant) × 3` pointer ka raasta canvas px mein, max 400 px/s. `roll(b, dt)` ball (radius 6) chalaye: friction (speed har second 120 px/s kam, 0 se kam nahi), kinaron aur `WALLS` (boxes; side se aaya toh `dx`, warna `dy` palte; purani jagah wapas) se uchhle. Hole mein (`HOLE` se doori < 9 aur 160 px/s se slow): `In with 3 strokes!`. Chalte waqt naya stroke nahi. `#info`: `Strokes: 2`.' }, html: `<style data-cs>
@layer base {
  html { background: #23532d; } body { max-width: 320px; margin: auto; padding: 12px; color: #eaffdf; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border: 8px solid #6b4423; border-radius: 14px; box-sizing: border-box; background: #4c9a4f; touch-action: none; }
}
</style>
<canvas id="c" width="300" height="220"></canvas><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const WALLS = [
  { x: 110, y: 0, w: 16, h: 140 },
  { x: 200, y: 90, w: 16, h: 130 },
];
const HOLE = { x: 262, y: 180 };
let ball = { x: 40, y: 110, dx: 0, dy: 0 };`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const WALLS = [
  { x: 110, y: 0, w: 16, h: 140 },
  { x: 200, y: 90, w: 16, h: 130 },
];
const HOLE = { x: 262, y: 180 };
let ball = { x: 40, y: 110, dx: 0, dy: 0 };
let strokes = 0;
let pull = null;
let done = false;

function roll(b, dt) {
  const speed = Math.hypot(b.dx, b.dy);
  if (!speed) return;
  const k = Math.max(0, speed - 120 * dt) / speed;
  b.dx *= k;
  b.dy *= k;
  const old = { x: b.x, y: b.y };
  b.x += b.dx * dt;
  b.y += b.dy * dt;
  if (b.x < 6 || b.x > 294) {
    b.dx = -b.dx;
    b.x = old.x;
  }
  if (b.y < 6 || b.y > 214) {
    b.dy = -b.dy;
    b.y = old.y;
  }
  for (const w of WALLS) {
    if (
      b.x + 6 <= w.x ||
      b.x - 6 >= w.x + w.w ||
      b.y + 6 <= w.y ||
      b.y - 6 >= w.y + w.h
    )
      continue;
    if (old.x + 6 <= w.x || old.x - 6 >= w.x + w.w) b.dx = -b.dx;
    else b.dy = -b.dy;
    b.x = old.x;
    b.y = old.y;
  }
}
function draw() {
  c.clearRect(0, 0, 300, 220);
  const dot = (x, y, r, color) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  };
  dot(HOLE.x, HOLE.y, 10, '#14301a');
  c.fillStyle = '#6b4423';
  for (const w of WALLS) c.fillRect(w.x, w.y, w.w, w.h);
  if (pull) {
    c.strokeStyle = '#ffffffaa';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(ball.x, ball.y);
    c.lineTo(
      ball.x + pull.from.x - pull.to.x,
      ball.y + pull.from.y - pull.to.y,
    );
    c.stroke();
  }
  if (!done) dot(ball.x, ball.y, 6, 'white');
}
const point = (event) => {
  const box = $('#c').getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width) * 300,
    y: ((event.clientY - box.top) / box.height) * 220,
  };
};
$('#c').addEventListener('pointerdown', (event) => {
  if (done || ball.dx || ball.dy) return;
  pull = { from: point(event), to: point(event) };
});
document.addEventListener('pointermove', (event) => {
  if (pull) pull.to = point(event);
});
document.addEventListener('pointerup', (event) => {
  if (!pull) return;
  const to = point(event);
  let [dx, dy] = [(pull.from.x - to.x) * 3, (pull.from.y - to.y) * 3];
  pull = null;
  const speed = Math.hypot(dx, dy);
  if (!speed) return;
  if (speed > 400) [dx, dy] = [(dx / speed) * 400, (dy / speed) * 400];
  Object.assign(ball, { dx, dy });
  strokes++;
});
let last = null;
function frame(now) {
  let left = Math.min(0.05, (now - (last ?? now)) / 1000);
  last = now;
  for (; left > 0; left -= 0.01) roll(ball, Math.min(0.01, left));
  if (
    Math.hypot(ball.x - HOLE.x, ball.y - HOLE.y) < 9 &&
    Math.hypot(ball.dx, ball.dy) < 160
  )
    done = true;
  draw();
  $('#info').textContent = done
    ? \`In with \${strokes} stroke\${strokes === 1 ? '' : 's'}!\`
    : \`Strokes: \${strokes}\`;
  if (!done) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`, test: `return jsx({"do":[["x","(() => { const r = (b) => [b.x, b.y, b.dx, b.dy].map((v) => Number(v.toFixed(1))); const a = { x: 50, y: 50, dx: 100, dy: 0 }; roll(a, 0.1); const b = { x: 100, y: 50, dx: 200, dy: 0 }; roll(b, 0.05); const d = { x: 50, y: 50, dx: 5, dy: 0 }; roll(d, 0.1); return [r(a), r(b), r(d)]; })()"],["wait","50"],["see","#info"],["x","(async () => { const e = document.querySelector('#c'); const b = e.getBoundingClientRect(); const go = (t, x, y) => e.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: b.left + (x / 300) * b.width, clientY: b.top + (y / 220) * b.height })); go('pointerdown', 40, 110); go('pointermove', 20, 110); go('pointerup', 20, 110); const v = Math.round(ball.dx); go('pointerdown', 40, 110); await new Promise((r) => setTimeout(r, 60)); const s = see('#info'); Object.assign(ball, { x: 260, y: 170, dx: 0, dy: 60 }); await new Promise((r) => setTimeout(r, 120)); return [v, s, see('#info')]; })()"]]},["[[58.8, 50, 88, 0], [100, 50, -194, 0], [50, 50, 0, 0]]","\\"Strokes: 0\\"","[60, \\"Strokes: 1\\", \\"In with 1 stroke!\\"]"]);` } },
  ],
};
