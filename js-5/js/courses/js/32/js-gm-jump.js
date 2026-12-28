export default {
  id: 'js-gm-jump',
  title: { en: 'Action games 3: jump, fly, land', hi: 'Action games 3: koodo, udo, utro' },
  blocks: [
    { h: { en: 'Jump and run', hi: 'Koodo aur daudo' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** `move(g, dt)`: gravity 1400 px/s²: `up` (speed upwards) shrinks, `y` (feet) changes; at the ground both rest (`y = 130`, `up = 0`). `way` grows by the speed `160 + way / 20` px per second × dt, the rocks go left by the same distance. Rocks beyond the left edge disappear; if the last one is left of x 200, a new one comes at `340 + random() × 160` (width 14–26, height 20–40: `14 + 12 r`, `20 + 20 r`, each with a new `random()`). The runner is 20 × 34 at x 30; overlap: `over = true`. `jump(g)`: `up = 480`, only on the ground.', hi: '**Step 1.** `move(g, dt)`: gravity 1400 px/s²: `up` (upar ki speed) ghate, `y` (pair) badle; zameen par dono ruke (`y = 130`, `up = 0`). `way` speed `160 + way / 20` px per second × dt se badhe, rocks utna hi baayein. Baayein se bahar rocks gayab; aakhri x 200 se baayein ho toh naya `340 + random() × 160` par (width 14–26, height 20–40: `14 + 12 r`, `20 + 20 r`, har ek naya `random()`). Runner 20 × 34, x 30; overlap: `over = true`. `jump(g)`: `up = 480`, sirf zameen par.' }, html: `<style data-cs>
@layer base {
  html { background: #f6e7cb; } body { max-width: 360px; margin: auto; padding: 14px; color: #5a3d1e; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: linear-gradient(#ffe8b8, #ffd08a); touch-action: manipulation; }
}
</style>
<canvas id="c" width="340" height="160"></canvas><p id="info">Space or tap</p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const GROUND = 130;
const fresh = () => ({
  y: GROUND,
  up: 0,
  rocks: [{ x: 360, w: 16, h: 28 }],
  way: 0,
  over: false,
});
let random = Math.random;
let game = fresh();

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const GROUND = 130;
const fresh = () => ({
  y: GROUND,
  up: 0,
  rocks: [{ x: 360, w: 16, h: 28 }],
  way: 0,
  over: false,
});
let random = Math.random;
let game = fresh();

function jump(g) {
  if (g.y === GROUND) g.up = 480;
}
function move(g, dt) {
  g.y -= g.up * dt;
  g.up -= 1400 * dt;
  if (g.y >= GROUND) {
    g.y = GROUND;
    g.up = 0;
  }
  const d = (160 + g.way / 20) * dt;
  g.way += d;
  for (const r of g.rocks) r.x -= d;
  g.rocks = g.rocks.filter((r) => r.x + r.w > 0);
  if (!g.rocks.length || g.rocks.at(-1).x < 200)
    g.rocks.push({
      x: 340 + random() * 160,
      w: 14 + 12 * random(),
      h: 20 + 20 * random(),
    });
  g.over = g.rocks.some(
    (r) => r.x < 50 && r.x + r.w > 30 && g.y > GROUND - r.h,
  );
}`, test: 'return jsx({"do":[["x","(() => { random = () => 0.5; const g = fresh(); jump(g); jump(g); move(g, 0.1); const a = [g.y, g.up, Math.round(g.way)]; for (let i = 0; i < 80; i++) move(g, 0.01); return [...a, g.y, g.rocks.length]; })()"],["x","(() => { const g = { ...fresh(), rocks: [{ x: 52, w: 16, h: 28 }] }; move(g, 0.05); const a = g.over; const h = { ...fresh(), y: 60, rocks: [{ x: 40, w: 16, h: 28 }] }; move(h, 0.01); random = Math.random; return [a, h.over]; })()"]]},["[82, 340, 16, 130, 1]","[true, false]"]);' } },
    { exercise: { task: { en: '**Step 2.** The loop (dt at most 0.03), drawing (ground, rocks, runner; the legs swing with `way`), `#info` `124 m` (`way / 10`, rounded down). Space (`preventDefault`) and `pointerdown` on the canvas jump; after the end `124 m. Tap for a new run`, and the same keys begin anew.', hi: '**Step 2.** Loop (dt max 0.03), draw (zameen, rocks, runner; pair `way` ke saath hilein), `#info` `124 m` (`way / 10`, neeche round). Space (`preventDefault`) aur canvas `pointerdown` koodein; ant ke baad `124 m. Tap for a new run`, wahi keys naya shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #f6e7cb; } body { max-width: 360px; margin: auto; padding: 14px; color: #5a3d1e; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: linear-gradient(#ffe8b8, #ffd08a); touch-action: manipulation; }
}
</style>
<canvas id="c" width="340" height="160"></canvas><p id="info">Space or tap</p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const GROUND = 130;
const fresh = () => ({
  y: GROUND,
  up: 0,
  rocks: [{ x: 360, w: 16, h: 28 }],
  way: 0,
  over: false,
});
let random = Math.random;
let game = fresh();

function jump(g) {
  if (g.y === GROUND) g.up = 480;
}
function move(g, dt) {
  g.y -= g.up * dt;
  g.up -= 1400 * dt;
  if (g.y >= GROUND) {
    g.y = GROUND;
    g.up = 0;
  }
  const d = (160 + g.way / 20) * dt;
  g.way += d;
  for (const r of g.rocks) r.x -= d;
  g.rocks = g.rocks.filter((r) => r.x + r.w > 0);
  if (!g.rocks.length || g.rocks.at(-1).x < 200)
    g.rocks.push({
      x: 340 + random() * 160,
      w: 14 + 12 * random(),
      h: 20 + 20 * random(),
    });
  g.over = g.rocks.some(
    (r) => r.x < 50 && r.x + r.w > 30 && g.y > GROUND - r.h,
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const GROUND = 130;
const fresh = () => ({
  y: GROUND,
  up: 0,
  rocks: [{ x: 360, w: 16, h: 28 }],
  way: 0,
  over: false,
});
let random = Math.random;
let game = fresh();

function jump(g) {
  if (g.y === GROUND) g.up = 480;
}
function move(g, dt) {
  g.y -= g.up * dt;
  g.up -= 1400 * dt;
  if (g.y >= GROUND) {
    g.y = GROUND;
    g.up = 0;
  }
  const d = (160 + g.way / 20) * dt;
  g.way += d;
  for (const r of g.rocks) r.x -= d;
  g.rocks = g.rocks.filter((r) => r.x + r.w > 0);
  if (!g.rocks.length || g.rocks.at(-1).x < 200)
    g.rocks.push({
      x: 340 + random() * 160,
      w: 14 + 12 * random(),
      h: 20 + 20 * random(),
    });
  g.over = g.rocks.some(
    (r) => r.x < 50 && r.x + r.w > 30 && g.y > GROUND - r.h,
  );
}

function draw(g) {
  c.clearRect(0, 0, 340, 160);
  c.fillStyle = '#b7793a';
  c.fillRect(0, GROUND, 340, 30);
  c.fillStyle = '#5a3d1e';
  for (const r of g.rocks) c.fillRect(r.x, GROUND - r.h, r.w, r.h);
  c.fillStyle = '#d1495b';
  c.fillRect(30, g.y - 34, 20, 24);
  const swing = g.y < GROUND ? 5 : Math.sin(g.way / 8) * 6;
  c.fillRect(33 + swing, g.y - 12, 5, 12);
  c.fillRect(42 - swing, g.y - 12, 5, 12);
}
let last = null;
function frame(now) {
  move(game, Math.min(0.03, (now - (last ?? now)) / 1000));
  last = now;
  draw(game);
  const m = Math.floor(game.way / 10);
  $('#info').textContent = game.over
    ? \`\${m} m. Tap for a new run\`
    : \`\${m} m\`;
  if (!game.over) requestAnimationFrame(frame);
}
function press() {
  if (!game.over) return jump(game);
  game = fresh();
  last = null;
  requestAnimationFrame(frame);
}
$('#c').addEventListener('pointerdown', press);
document.addEventListener('keydown', (event) => {
  if (event.key !== ' ') return;
  event.preventDefault();
  press();
});
requestAnimationFrame(frame);`, test: `return jsx({"do":[["wait","80"],["key","page"," "],["wait","60"],["x","[game.y < 130, /^\\\\d+ m$/.test(see('#info'))]"],["x","(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); game.rocks = [{ x: 45, w: 20, h: 300 }]; await wait(80); const a = see('#info'); document.querySelector('#c').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); await wait(60); return [a.endsWith('Tap for a new run'), game.over, game.way < 60]; })()"]]},["[true, true]","[true, false, true]"]);` } },
    { h: { en: 'Through the gaps', hi: 'Gaps ke beech se' } },
    { exercise: { task: { en: 'A kite (`ball` of radius 10 at x 60) sinks (gravity 700 px/s²); a tap gives it the speed −230. Posts come from the right with 90 px/s: 40 wide, a gap of 100 px, its upper edge at `40 + random() × 140`; a new one as soon as the last one is left of x 130. `step(g, dt)`: moves everything, counts `points` when a post has passed x 50 completely (once), `over` when it touches a post, the ceiling (y < 10) or the ground (y > 310). Then loop, drawing, `#info` = points; before the first tap nothing moves; `Game over: 3` and a tap for a new game.', hi: 'Patang (`ball` radius 10, x 60) gire (gravity 700 px/s²); tap speed −230 de. Khambhe daayein se 90 px/s: 40 chaude, 100 px gap, upar ka kinara `40 + random() × 140`; aakhri x 130 se baayein hote hi naya. `step(g, dt)`: sab hilaye, khamba x 50 poora paar kare toh `points` (ek baar), khamba, chhat (y < 10) ya zameen (y > 310) chhune par `over`. Phir loop, draw, `#info` = points; pehle tap se pehle kuch nahi hile; `Game over: 3` aur tap se naya.' }, html: `<style data-cs>
@layer base {
  html { background: #bde0fe; } body { max-width: 280px; margin: auto; padding: 12px; color: #12344d; font-family: ui-rounded, system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 20px; background: linear-gradient(#8ecae6, #e3f6ff); touch-action: manipulation; } #info { font-size: 22px; font-weight: 700; }
}
</style>
<canvas id="c" width="260" height="320"></canvas><p id="info">Tap to fly</p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let random = Math.random;
const fresh = () => ({
  y: 150,
  dy: 0,
  posts: [{ x: 260, gap: 100, done: false }],
  points: 0,
  over: false,
});
let game = fresh();`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let random = Math.random;
const fresh = () => ({
  y: 150,
  dy: 0,
  posts: [{ x: 260, gap: 100, done: false }],
  points: 0,
  over: false,
});
let game = fresh();
let running = false;

function step(g, dt) {
  g.dy += 700 * dt;
  g.y += g.dy * dt;
  for (const p of g.posts) {
    p.x -= 90 * dt;
    if (!p.done && p.x + 40 < 50) {
      p.done = true;
      g.points++;
    }
  }
  g.posts = g.posts.filter((p) => p.x > -40);
  if (g.posts.at(-1).x < 130)
    g.posts.push({ x: 260, gap: 40 + random() * 140, done: false });
  const hit = g.posts.some(
    (p) =>
      p.x < 70 &&
      p.x + 40 > 50 &&
      (g.y - 10 < p.gap || g.y + 10 > p.gap + 100),
  );
  g.over = hit || g.y < 10 || g.y > 310;
}
function draw(g) {
  c.clearRect(0, 0, 260, 320);
  c.fillStyle = '#2a6f4e';
  for (const p of g.posts) {
    c.fillRect(p.x, 0, 40, p.gap);
    c.fillRect(p.x, p.gap + 100, 40, 320);
  }
  c.fillStyle = '#e63946';
  c.beginPath();
  c.moveTo(60, g.y - 12);
  c.lineTo(72, g.y);
  c.lineTo(60, g.y + 12);
  c.lineTo(48, g.y);
  c.fill();
}
let last;
function frame(now) {
  step(game, Math.min(0.03, (now - (last ?? now)) / 1000));
  last = now;
  draw(game);
  $('#info').textContent = game.over
    ? \`Game over: \${game.points}\`
    : game.points;
  if (game.over) running = false;
  else requestAnimationFrame(frame);
}
$('#c').addEventListener('pointerdown', () => {
  if (!running) {
    if (game.over) game = fresh();
    running = true;
    last = undefined;
    requestAnimationFrame(frame);
  }
  game.dy = -230;
});
draw(game);`, test: `return jsx({"do":[["x","(() => { const g = fresh(); g.dy = 0; step(g, 0.1); const a = [g.y, g.dy, g.posts[0].x]; const h = { ...fresh(), y: 150, posts: [{ x: 12, gap: 100, done: false }] }; step(h, 0.03); const b = [h.points, h.posts.length]; const k = { ...fresh(), y: 105, posts: [{ x: 50, gap: 100, done: false }] }; step(k, 0.001); return [...a, ...b, k.over]; })()"],["wait","60"],["x","[game.y, see('#info')]"],["fire","#c","pointerdown"],["wait","80"],["x","[game.y < 150, see('#info')]"],["x","(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); game.y = 309; game.dy = 200; await wait(80); const a = see('#info'); document.querySelector('#c').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); await wait(40); return [a, game.over]; })()"]]},["[157, 70, 251, 1, 2, true]","[150, \\"Tap to fly\\"]","[true, \\"0\\"]","[\\"Game over: 0\\", false]"]);` } },
    { h: { en: 'Land on the moon', hi: 'Chaand par utro' } },
    { exercise: { task: { en: '`fly(s, keys, dt)` for a lander `{ x, y, dx, dy, angle, fuel }`: `left`/`right` turn by 90° per second; `up` with fuel: acceleration 60 px/s² in the direction of the nose (angle 0 = up: `dx += 60 sin(angle)`, `dy −= 60 cos(angle)`), it burns 20 fuel per second; gravity 20 px/s². `end(s)`: `null` while y < 200; then `Landed!` if it is over the pad (x 200–260), `abs(dy) < 25`, `abs(dx) < 15` and the angle at most 15°, otherwise `Crash`. The page: loop, drawing (ground, green pad, lander turned with `rotate`, flame), keys (arrows held down: `keydown`/`keyup`; buttons with `pointerdown`/`pointerup`), `#info` `speed 12, fuel 80`.', hi: '`fly(s, keys, dt)`, lander `{ x, y, dx, dy, angle, fuel }`: `left`/`right` 90° per second ghumaye; `up` fuel ke saath: naak ki direction mein 60 px/s² (angle 0 = upar: `dx += 60 sin(angle)`, `dy −= 60 cos(angle)`), 20 fuel per second jale; gravity 20 px/s². `end(s)`: y < 200 tak `null`; phir pad ke upar (x 200–260), `abs(dy) < 25`, `abs(dx) < 15`, angle max 15° toh `Landed!`, warna `Crash`. Page: loop, draw (zameen, hara pad, `rotate` se ghuma lander, aag), keys (arrows dabaye: `keydown`/`keyup`; buttons `pointerdown`/`pointerup`), `#info` `speed 12, fuel 80`.' }, html: `<style data-cs>
@layer base {
  html { background: #05070f; } body { max-width: 340px; margin: auto; padding: 12px; color: #dfe6f5; font-family: ui-monospace, Menlo, monospace; text-align: center; } canvas { width: 100%; border-radius: 14px; background: url(photos/stars.jpg) center / cover; } button { width: 74px; height: 54px; border: 0; border-radius: 14px; background: #232a40; color: white; font-size: 22px; touch-action: none; } #info { font-size: 14px; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="info"></p><button data-k="left">↺</button> <button data-k="up">🔥</button> <button data-k="right">↻</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let ship = { x: 60, y: 30, dx: 20, dy: 0, angle: 0, fuel: 100 };
const keys = {};`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let ship = { x: 60, y: 30, dx: 20, dy: 0, angle: 0, fuel: 100 };
const keys = {};

function fly(s, k, dt) {
  const n = { ...s };
  if (k.left) n.angle -= (Math.PI / 2) * dt;
  if (k.right) n.angle += (Math.PI / 2) * dt;
  if (k.up && n.fuel > 0) {
    n.dx += 60 * Math.sin(n.angle) * dt;
    n.dy -= 60 * Math.cos(n.angle) * dt;
    n.fuel = Math.max(0, n.fuel - 20 * dt);
  }
  n.dy += 20 * dt;
  n.x += n.dx * dt;
  n.y += n.dy * dt;
  return n;
}
function end(s) {
  if (s.y < 200) return null;
  const soft =
    s.x >= 200 &&
    s.x <= 260 &&
    Math.abs(s.dy) < 25 &&
    Math.abs(s.dx) < 15 &&
    Math.abs(s.angle) <= (15 * Math.PI) / 180;
  return soft ? 'Landed!' : 'Crash';
}
function draw(s) {
  c.clearRect(0, 0, 320, 220);
  c.fillStyle = '#8d93a5';
  c.fillRect(0, 208, 320, 12);
  c.fillStyle = '#4ade80';
  c.fillRect(200, 206, 60, 5);
  c.save();
  c.translate(s.x, s.y);
  c.rotate(s.angle);
  if (keys.up && s.fuel > 0) {
    c.fillStyle = '#ff9f1c';
    c.fillRect(-3, 8, 6, 8 + Math.random() * 8);
  }
  c.fillStyle = 'white';
  c.beginPath();
  c.moveTo(0, -12);
  c.lineTo(9, 8);
  c.lineTo(-9, 8);
  c.fill();
  c.restore();
}
const NAME = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up' };
for (const [type, on] of [
  ['keydown', true],
  ['keyup', false],
]) {
  document.addEventListener(type, (event) => {
    if (!NAME[event.key]) return;
    event.preventDefault();
    keys[NAME[event.key]] = on;
  });
}
document.addEventListener('pointerdown', (event) => {
  if (event.target.dataset?.k) keys[event.target.dataset.k] = true;
});
document.addEventListener('pointerup', () => {
  for (const k in keys) keys[k] = false;
});
let last = null;
function frame(now) {
  ship = fly(ship, keys, Math.min(0.03, (now - (last ?? now)) / 1000));
  last = now;
  draw(ship);
  const result = end(ship);
  $('#info').textContent =
    result ??
    \`speed \${Math.round(Math.hypot(ship.dx, ship.dy))}, fuel \${Math.round(ship.fuel)}\`;
  if (!result) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`, test: `return jsx({"do":[["x","(() => { const s = { x: 0, y: 0, dx: 0, dy: 0, angle: 0, fuel: 100 }; const r = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Number(v.toFixed(2))])); return [r(fly(s, {}, 1)), r(fly(s, { up: true }, 0.5)), r(fly({ ...s, angle: Math.PI / 2 }, { up: true }, 0.1)), fly({ ...s, fuel: 0 }, { up: true }, 1).dy, r(fly(s, { left: true }, 0.5)).angle]; })()"],["x","[end({ x: 230, y: 201, dx: 3, dy: 20, angle: 0.1 }), end({ x: 100, y: 201, dx: 3, dy: 20, angle: 0 }), end({ x: 230, y: 201, dx: 3, dy: 40, angle: 0 }), end({ x: 1, y: 1 })]"],["wait","90"],["x","(async () => { const a = /^speed \\\\d+, fuel 100$/.test(see('#info')); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true })); await new Promise((r) => setTimeout(r, 150)); document.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowUp', bubbles: true })); return [a, ship.fuel < 100, keys.up]; })()"]]},[["[{ x: 0, y: 20, dx: 0, dy: 20, angle: 0, fuel: 100 }, { x: 0, y: -10, dx: 0, dy: -20, angle: 0, fuel: 90 }, { x: 0.6, y: 0.2, dx: 6, dy: 2, angle: 1.57, fuel: 98 }, 20, -0.79]","[{ angle: 0, dx: 0, dy: 20, fuel: 100, x: 0, y: 20 }, { angle: 0, dx: 0, dy: -20, fuel: 90, x: 0, y: -10 }, { angle: 1.57, dx: 6, dy: 2, fuel: 98, x: 0.6, y: 0.2 }, 20, -0.79]"],"[\\"Landed!\\", \\"Crash\\", \\"Crash\\", null]","[true, true, false]"]);` } },
  ],
};
