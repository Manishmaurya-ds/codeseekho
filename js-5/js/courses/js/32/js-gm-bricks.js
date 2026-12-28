export default {
  id: 'js-gm-bricks',
  title: { en: 'Action games 2: bricks and falling blocks', hi: 'Action games 2: bricks aur girte blocks' },
  blocks: [
    { h: { en: 'Break the bricks', hi: 'Bricks todo' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `wall()` gives the bricks: 5 rows of 8, each 36 × 14: x = `4 + 39 × column`, y = `20 + 18 × row`, `hits` 2 for the top row, otherwise 1, `color` `hsl(row × 30 80% 60%)`. Store it in `let bricks`.', hi: '**Step 1.** `wall()` bricks de: 8 ki 5 rows, har ek 36 × 14: x = `4 + 39 × column`, y = `20 + 18 × row`, `hits` upar ki row 2, warna 1, `color` `hsl(row × 30 80% 60%)`. `let bricks` mein rakho.' }, html: `<style data-cs>
@layer base {
  html { background: #0b1e3b; } body { max-width: 340px; margin: auto; padding: 14px; color: #e3eeff; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: #07142a; touch-action: none; }
}
</style>
<canvas id="c" width="320" height="260"></canvas><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let bat = 130; // left edge, 60 px long, at y 240
let ball = { x: 160, y: 200, dx: 90, dy: -150 };
let lives = 3;
let state = 'play';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let bat = 130; // left edge, 60 px long, at y 240
let ball = { x: 160, y: 200, dx: 90, dy: -150 };
let lives = 3;
let state = 'play';

const wall = () =>
  Array.from({ length: 40 }, (_, i) => {
    const row = Math.floor(i / 8);
    return {
      x: 4 + 39 * (i % 8),
      y: 20 + 18 * row,
      hits: row ? 1 : 2,
      color: \`hsl(\${row * 30} 80% 60%)\`,
    };
  });
let bricks = wall();`, test: 'return jsx({"do":[["x","[bricks.length, bricks[0], bricks[39]]"]]},[["[40, { x: 4, y: 20, hits: 2, color: \\"hsl(0 80% 60%)\\" }, { x: 277, y: 92, hits: 1, color: \\"hsl(120 80% 60%)\\" }]","[40, { color: \\"hsl(0 80% 60%)\\", hits: 2, x: 4, y: 20 }, { color: \\"hsl(120 80% 60%)\\", hits: 1, x: 277, y: 92 }]"]]);' } },
    { exercise: { task: { en: '**Step 2.** `move(dt)`: the ball (radius 5) flies and turns at the left, right and upper edge. Hitting a brick (box with the ball as a square of 10 px): one hit less, gone at 0; `dy` turns, but if the ball came **from the side** (before the move it was already beside the brick, not above or below) `dx` turns. Only one brick per move. On the bat (flying down, lower edge of the ball beyond y 240, middle of the ball over the bat): `dy` upwards, `dx = (ball − middle of the bat) × 6`. Below y 260: one life less, ball back to (160, 200) with (90, −150). `state` becomes `won` without bricks, `lost` without lives.', hi: '**Step 2.** `move(dt)`: ball (radius 5) ude, baayein, daayein, upar kinare par palte. Brick se takkar (ball 10 px ka square): ek hit kam, 0 par gayab; `dy` palte, par ball **side se** aaya (move se pehle bagal mein tha, upar-neeche nahi) toh `dx` palte. Har move ek hi brick. Bat par (neeche jaata, ball ka neecha y 240 se aage, ball ka beech bat ke upar): `dy` upar, `dx = (ball − bat ka beech) × 6`. y 260 se neeche: ek life kam, ball wapas (160, 200), (90, −150). `state` bricks khatam `won`, lives khatam `lost`.' }, html: `<style data-cs>
@layer base {
  html { background: #0b1e3b; } body { max-width: 340px; margin: auto; padding: 14px; color: #e3eeff; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: #07142a; touch-action: none; }
}
</style>
<canvas id="c" width="320" height="260"></canvas><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let bat = 130; // left edge, 60 px long, at y 240
let ball = { x: 160, y: 200, dx: 90, dy: -150 };
let lives = 3;
let state = 'play';

const wall = () =>
  Array.from({ length: 40 }, (_, i) => {
    const row = Math.floor(i / 8);
    return {
      x: 4 + 39 * (i % 8),
      y: 20 + 18 * row,
      hits: row ? 1 : 2,
      color: \`hsl(\${row * 30} 80% 60%)\`,
    };
  });
let bricks = wall();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let bat = 130; // left edge, 60 px long, at y 240
let ball = { x: 160, y: 200, dx: 90, dy: -150 };
let lives = 3;
let state = 'play';

const wall = () =>
  Array.from({ length: 40 }, (_, i) => {
    const row = Math.floor(i / 8);
    return {
      x: 4 + 39 * (i % 8),
      y: 20 + 18 * row,
      hits: row ? 1 : 2,
      color: \`hsl(\${row * 30} 80% 60%)\`,
    };
  });
let bricks = wall();

function move(dt) {
  const old = { ...ball };
  ball.x += ball.dx * dt;
  ball.y += ball.dy * dt;
  if (ball.x < 5 || ball.x > 315) {
    ball.dx = -ball.dx;
    ball.x = Math.min(315, Math.max(5, ball.x));
  }
  if (ball.y < 5) {
    ball.dy = -ball.dy;
    ball.y = 5;
  }
  const hit = bricks.find(
    (b) =>
      ball.x + 5 > b.x &&
      ball.x - 5 < b.x + 36 &&
      ball.y + 5 > b.y &&
      ball.y - 5 < b.y + 14,
  );
  if (hit) {
    if (old.x + 5 <= hit.x || old.x - 5 >= hit.x + 36) ball.dx = -ball.dx;
    else ball.dy = -ball.dy;
    hit.hits--;
    bricks = bricks.filter((b) => b.hits);
    if (!bricks.length) state = 'won';
  }
  if (
    ball.dy > 0 &&
    ball.y + 5 > 240 &&
    ball.y < 250 &&
    ball.x > bat &&
    ball.x < bat + 60
  ) {
    ball.dy = -Math.abs(ball.dy);
    ball.dx = (ball.x - bat - 30) * 6;
  }
  if (ball.y > 260) {
    lives--;
    ball = { x: 160, y: 200, dx: 90, dy: -150 };
    if (!lives) state = 'lost';
  }
}`, test: 'return jsx({"do":[["x","(() => { ball = { x: 60, y: 118, dx: 0, dy: -100 }; move(0.1); const a = [bricks.length, ball.dy]; ball = { x: 60, y: 238, dx: 0, dy: 100 }; bat = 40; move(0.05); const b = [ball.dy, ball.dx]; ball = { x: 300, y: 258, dx: 0, dy: 100 }; move(0.1); return [...a, ...b, lives, ball.y, state]; })()"],["x","(() => { bricks = [{ x: 100, y: 100, hits: 2 }, { x: 200, y: 100, hits: 1 }]; ball = { x: 90, y: 107, dx: 100, dy: 0 }; move(0.08); const a = [ball.dx, bricks[0].hits, bricks.length]; ball = { x: 218, y: 130, dx: 0, dy: -200 }; move(0.08); return [...a, bricks.length, ball.dy]; })()"]]},["[39, 100, -100, -60, 2, 200, \\"play\\"]","[-100, 1, 2, 1, 200]"]);' } },
    { exercise: { task: { en: '**Step 3.** The loop: `dt` at most 0.02, in one picture several small moves if more time has passed (so the ball never jumps through a brick). The pointer moves the bat (its middle, inside of the field). `#info`: `Lives: ♥♥♥`; at the end `All gone!` or `Game over`. Drawing: bricks (2 hits: full, otherwise the given colour), bat, ball.', hi: '**Step 3.** Loop: `dt` max 0.02, ek tasveer mein zyada time beeta ho toh kai chhote moves (ball brick ke aar-paar na koode). Pointer bat hilaye (uska beech, field ke andar). `#info`: `Lives: ♥♥♥`; ant mein `All gone!` ya `Game over`. Draw: bricks (diya rang), bat, ball.' }, html: `<style data-cs>
@layer base {
  html { background: #0b1e3b; } body { max-width: 340px; margin: auto; padding: 14px; color: #e3eeff; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: #07142a; touch-action: none; }
}
</style>
<canvas id="c" width="320" height="260"></canvas><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let bat = 130; // left edge, 60 px long, at y 240
let ball = { x: 160, y: 200, dx: 90, dy: -150 };
let lives = 3;
let state = 'play';

const wall = () =>
  Array.from({ length: 40 }, (_, i) => {
    const row = Math.floor(i / 8);
    return {
      x: 4 + 39 * (i % 8),
      y: 20 + 18 * row,
      hits: row ? 1 : 2,
      color: \`hsl(\${row * 30} 80% 60%)\`,
    };
  });
let bricks = wall();

function move(dt) {
  const old = { ...ball };
  ball.x += ball.dx * dt;
  ball.y += ball.dy * dt;
  if (ball.x < 5 || ball.x > 315) {
    ball.dx = -ball.dx;
    ball.x = Math.min(315, Math.max(5, ball.x));
  }
  if (ball.y < 5) {
    ball.dy = -ball.dy;
    ball.y = 5;
  }
  const hit = bricks.find(
    (b) =>
      ball.x + 5 > b.x &&
      ball.x - 5 < b.x + 36 &&
      ball.y + 5 > b.y &&
      ball.y - 5 < b.y + 14,
  );
  if (hit) {
    if (old.x + 5 <= hit.x || old.x - 5 >= hit.x + 36) ball.dx = -ball.dx;
    else ball.dy = -ball.dy;
    hit.hits--;
    bricks = bricks.filter((b) => b.hits);
    if (!bricks.length) state = 'won';
  }
  if (
    ball.dy > 0 &&
    ball.y + 5 > 240 &&
    ball.y < 250 &&
    ball.x > bat &&
    ball.x < bat + 60
  ) {
    ball.dy = -Math.abs(ball.dy);
    ball.dx = (ball.x - bat - 30) * 6;
  }
  if (ball.y > 260) {
    lives--;
    ball = { x: 160, y: 200, dx: 90, dy: -150 };
    if (!lives) state = 'lost';
  }
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let bat = 130; // left edge, 60 px long, at y 240
let ball = { x: 160, y: 200, dx: 90, dy: -150 };
let lives = 3;
let state = 'play';

const wall = () =>
  Array.from({ length: 40 }, (_, i) => {
    const row = Math.floor(i / 8);
    return {
      x: 4 + 39 * (i % 8),
      y: 20 + 18 * row,
      hits: row ? 1 : 2,
      color: \`hsl(\${row * 30} 80% 60%)\`,
    };
  });
let bricks = wall();

function move(dt) {
  const old = { ...ball };
  ball.x += ball.dx * dt;
  ball.y += ball.dy * dt;
  if (ball.x < 5 || ball.x > 315) {
    ball.dx = -ball.dx;
    ball.x = Math.min(315, Math.max(5, ball.x));
  }
  if (ball.y < 5) {
    ball.dy = -ball.dy;
    ball.y = 5;
  }
  const hit = bricks.find(
    (b) =>
      ball.x + 5 > b.x &&
      ball.x - 5 < b.x + 36 &&
      ball.y + 5 > b.y &&
      ball.y - 5 < b.y + 14,
  );
  if (hit) {
    if (old.x + 5 <= hit.x || old.x - 5 >= hit.x + 36) ball.dx = -ball.dx;
    else ball.dy = -ball.dy;
    hit.hits--;
    bricks = bricks.filter((b) => b.hits);
    if (!bricks.length) state = 'won';
  }
  if (
    ball.dy > 0 &&
    ball.y + 5 > 240 &&
    ball.y < 250 &&
    ball.x > bat &&
    ball.x < bat + 60
  ) {
    ball.dy = -Math.abs(ball.dy);
    ball.dx = (ball.x - bat - 30) * 6;
  }
  if (ball.y > 260) {
    lives--;
    ball = { x: 160, y: 200, dx: 90, dy: -150 };
    if (!lives) state = 'lost';
  }
}

$('#c').addEventListener('pointermove', (event) => {
  const box = $('#c').getBoundingClientRect();
  bat = Math.min(
    260,
    Math.max(0, ((event.clientX - box.left) / box.width) * 320 - 30),
  );
});
function draw() {
  c.clearRect(0, 0, 320, 260);
  for (const b of bricks) {
    c.fillStyle = b.color;
    c.globalAlpha = b.hits === 2 ? 1 : 0.8;
    c.fillRect(b.x, b.y, 36, 14);
  }
  c.globalAlpha = 1;
  c.fillStyle = 'white';
  c.fillRect(bat, 240, 60, 8);
  c.beginPath();
  c.arc(ball.x, ball.y, 5, 0, 7);
  c.fill();
}
let last = null;
function frame(now) {
  let left = Math.min(0.1, (now - (last ?? now)) / 1000);
  last = now;
  while (left > 0 && state === 'play') {
    move(Math.min(0.02, left));
    left -= 0.02;
  }
  draw();
  $('#info').textContent =
    state === 'won'
      ? 'All gone!'
      : state === 'lost'
        ? 'Game over'
        : \`Lives: \${'♥'.repeat(lives)}\`;
  if (state === 'play') requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`, test: `return jsx({"do":[["wait","100"],["x","[see('#info'), ball.y !== 200, c.getImageData(20, 27, 1, 1).data[3] > 0]"],["x","(() => { const e = document.querySelector('#c'); const b = e.getBoundingClientRect(); const go = (k) => { e.dispatchEvent(new PointerEvent('pointermove', { clientX: b.left + b.width * k, clientY: b.top + 9, bubbles: true })); return Math.round(bat); }; return [go(0.5), go(0), go(1)]; })()"],["x","(async () => { bricks = [{ x: 100, y: 100, hits: 1, color: 'red' }]; ball = { x: 118, y: 125, dx: 0, dy: -150 }; await new Promise((r) => setTimeout(r, 200)); return [see('#info'), state]; })()"]]},["[\\"Lives: ♥♥♥\\", true, true]","[130, 0, 260]","[\\"All gone!\\", \\"won\\"]"]);` } },
    { h: { en: 'Falling blocks', hi: 'Girte blocks' } },
    { result: 6 },
    { exercise: { task: { en: `**Step 1.** \`turned(rows)\`: the shape turned clockwise by 90° (texts again): \`['#..', '###']\` → \`['##', '#.', '#.']\`. \`cells({ rows, x, y })\`: the fields \`[x, y]\` that the piece covers.`, hi: `**Step 1.** \`turned(rows)\`: shape clockwise 90° ghuma (phir texts): \`['#..', '###']\` → \`['##', '#.', '#.']\`. \`cells({ rows, x, y })\`: piece ke dhake fields \`[x, y]\`.` }, html: `<style data-cs>
@layer base {
  html { background: #2b2d42; } body { padding: 12px; color: white; font-family: system-ui, sans-serif; text-align: center; } canvas { border: 4px solid #8d99ae; border-radius: 10px; background: #1b1d2e; } button { width: 58px; height: 48px; border: 0; border-radius: 12px; background: #edf2f4; font-size: 19px; }
}
</style>
<canvas id="c" width="200" height="360"></canvas><p id="info"></p><div><button data-do="left">◀</button> <button data-do="turn">↻</button> <button data-do="right">▶</button> <button data-do="drop">▼</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const [W, H] = [10, 18]; // fields of 20 px
// each shape as rows of a small picture
const SHAPES = [
  ['####'],
  ['##', '##'],
  ['#..', '###'],
  ['..#', '###'],
  ['.##', '##.'],
  ['##.', '.##'],
  ['.#.', '###'],
];
const COLORS = [
  '#4cc9f0',
  '#ffd166',
  '#4361ee',
  '#f8961e',
  '#90be6d',
  '#ef476f',
  '#b5179e',
];
let random = Math.random;
let field = Array.from({ length: H }, () => Array(W).fill(0)); // 0 = empty, otherwise colour number + 1
let points = 0;
let over = false;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const [W, H] = [10, 18]; // fields of 20 px
// each shape as rows of a small picture
const SHAPES = [
  ['####'],
  ['##', '##'],
  ['#..', '###'],
  ['..#', '###'],
  ['.##', '##.'],
  ['##.', '.##'],
  ['.#.', '###'],
];
const COLORS = [
  '#4cc9f0',
  '#ffd166',
  '#4361ee',
  '#f8961e',
  '#90be6d',
  '#ef476f',
  '#b5179e',
];
let random = Math.random;
let field = Array.from({ length: H }, () => Array(W).fill(0)); // 0 = empty, otherwise colour number + 1
let points = 0;
let over = false;

const turned = (rows) =>
  [...rows[0]].map((_, i) =>
    rows
      .toReversed()
      .map((r) => r[i])
      .join(''),
  );
const cells = ({ rows, x, y }) =>
  rows.flatMap((r, b) =>
    [...r].flatMap((s, a) => (s === '#' ? [[x + a, y + b]] : [])),
  );`, test: `return jsx({"do":[["x","[turned(['#..', '###']), turned(['####']), turned(turned(['.#.', '###'])), cells({ rows: ['.#', '##'], x: 3, y: 5 })]"]]},["[[\\"##\\", \\"#.\\", \\"#.\\"], [\\"#\\", \\"#\\", \\"#\\", \\"#\\"], [\\"###\\", \\".#.\\"], [[4, 5], [3, 6], [4, 6]]]"]);` } },
    { exercise: { task: { en: '**Step 2.** `fits(piece)`: all fields inside (above the top is fine) and empty in `field`. `fresh()`: a new piece `{ kind, rows, x, y: 0 }`, `kind = floor(random() × 7)`, in the middle (`x = floor((10 − width) / 2)`). `let piece = fresh()`. `go(dx, dy)`: moves the piece if it fits, and says whether it did. `spin()`: turns it; if it does not fit, it tries one field left, then right.', hi: '**Step 2.** `fits(piece)`: saare fields andar (upar se bahar theek) aur `field` mein khaali. `fresh()`: naya piece `{ kind, rows, x, y: 0 }`, `kind = floor(random() × 7)`, beech mein (`x = floor((10 − width) / 2)`). `let piece = fresh()`. `go(dx, dy)`: fit ho toh hilaye, bataye hila ya nahi. `spin()`: ghumaye; fit na ho toh ek field baayein, phir daayein try.' }, html: `<style data-cs>
@layer base {
  html { background: #2b2d42; } body { padding: 12px; color: white; font-family: system-ui, sans-serif; text-align: center; } canvas { border: 4px solid #8d99ae; border-radius: 10px; background: #1b1d2e; } button { width: 58px; height: 48px; border: 0; border-radius: 12px; background: #edf2f4; font-size: 19px; }
}
</style>
<canvas id="c" width="200" height="360"></canvas><p id="info"></p><div><button data-do="left">◀</button> <button data-do="turn">↻</button> <button data-do="right">▶</button> <button data-do="drop">▼</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const [W, H] = [10, 18]; // fields of 20 px
// each shape as rows of a small picture
const SHAPES = [
  ['####'],
  ['##', '##'],
  ['#..', '###'],
  ['..#', '###'],
  ['.##', '##.'],
  ['##.', '.##'],
  ['.#.', '###'],
];
const COLORS = [
  '#4cc9f0',
  '#ffd166',
  '#4361ee',
  '#f8961e',
  '#90be6d',
  '#ef476f',
  '#b5179e',
];
let random = Math.random;
let field = Array.from({ length: H }, () => Array(W).fill(0)); // 0 = empty, otherwise colour number + 1
let points = 0;
let over = false;

const turned = (rows) =>
  [...rows[0]].map((_, i) =>
    rows
      .toReversed()
      .map((r) => r[i])
      .join(''),
  );
const cells = ({ rows, x, y }) =>
  rows.flatMap((r, b) =>
    [...r].flatMap((s, a) => (s === '#' ? [[x + a, y + b]] : [])),
  );

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const [W, H] = [10, 18]; // fields of 20 px
// each shape as rows of a small picture
const SHAPES = [
  ['####'],
  ['##', '##'],
  ['#..', '###'],
  ['..#', '###'],
  ['.##', '##.'],
  ['##.', '.##'],
  ['.#.', '###'],
];
const COLORS = [
  '#4cc9f0',
  '#ffd166',
  '#4361ee',
  '#f8961e',
  '#90be6d',
  '#ef476f',
  '#b5179e',
];
let random = Math.random;
let field = Array.from({ length: H }, () => Array(W).fill(0)); // 0 = empty, otherwise colour number + 1
let points = 0;
let over = false;

const turned = (rows) =>
  [...rows[0]].map((_, i) =>
    rows
      .toReversed()
      .map((r) => r[i])
      .join(''),
  );
const cells = ({ rows, x, y }) =>
  rows.flatMap((r, b) =>
    [...r].flatMap((s, a) => (s === '#' ? [[x + a, y + b]] : [])),
  );

const fits = (p) =>
  cells(p).every(
    ([x, y]) => x >= 0 && x < W && y < H && (y < 0 || !field[y][x]),
  );
function fresh() {
  const kind = Math.floor(random() * 7);
  const rows = SHAPES[kind];
  return { kind, rows, x: Math.floor((W - rows[0].length) / 2), y: 0 };
}
let piece = fresh();
function go(dx, dy) {
  const next = { ...piece, x: piece.x + dx, y: piece.y + dy };
  if (!fits(next)) return false;
  piece = next;
  return true;
}
function spin() {
  const rows = turned(piece.rows);
  for (const d of [0, -1, 1]) {
    const next = { ...piece, rows, x: piece.x + d };
    if (!fits(next)) continue;
    piece = next;
    return;
  }
}`, test: `return jsx({"do":[["x","(() => { random = () => 0; piece = fresh(); const r = [piece.x, go(-3, 0), go(-1, 0), piece.x]; spin(); r.push(piece.rows.length, piece.x); go(-1, 0); for (let i = 0; i < 30; i++) go(0, 1); r.push(piece.y); piece = { kind: 0, rows: ['#', '#', '#', '#'], x: 0, y: 3 }; while (go(1, 0)); spin(); r.push(piece.x, piece.rows.length); random = Math.random; return r; })()"]]},["[3, true, false, 0, 4, 0, 14, 9, 4]"]);` } },
    { exercise: { task: { en: '**Step 3.** `land()`: writes the piece into `field` (`kind + 1`), removes full rows (empty ones come from above), adds points (1, 2, 3, 4 rows: 100, 300, 500, 800) and takes a new piece; if that does not fit: `over = true`. `fall()`: one down, or `land()`.', hi: '**Step 3.** `land()`: piece `field` mein likhe (`kind + 1`), bhari rows hataye (upar se khaali), points jode (1, 2, 3, 4 rows: 100, 300, 500, 800), naya piece; wo fit na ho: `over = true`. `fall()`: ek neeche, ya `land()`.' }, html: `<style data-cs>
@layer base {
  html { background: #2b2d42; } body { padding: 12px; color: white; font-family: system-ui, sans-serif; text-align: center; } canvas { border: 4px solid #8d99ae; border-radius: 10px; background: #1b1d2e; } button { width: 58px; height: 48px; border: 0; border-radius: 12px; background: #edf2f4; font-size: 19px; }
}
</style>
<canvas id="c" width="200" height="360"></canvas><p id="info"></p><div><button data-do="left">◀</button> <button data-do="turn">↻</button> <button data-do="right">▶</button> <button data-do="drop">▼</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const [W, H] = [10, 18]; // fields of 20 px
// each shape as rows of a small picture
const SHAPES = [
  ['####'],
  ['##', '##'],
  ['#..', '###'],
  ['..#', '###'],
  ['.##', '##.'],
  ['##.', '.##'],
  ['.#.', '###'],
];
const COLORS = [
  '#4cc9f0',
  '#ffd166',
  '#4361ee',
  '#f8961e',
  '#90be6d',
  '#ef476f',
  '#b5179e',
];
let random = Math.random;
let field = Array.from({ length: H }, () => Array(W).fill(0)); // 0 = empty, otherwise colour number + 1
let points = 0;
let over = false;

const turned = (rows) =>
  [...rows[0]].map((_, i) =>
    rows
      .toReversed()
      .map((r) => r[i])
      .join(''),
  );
const cells = ({ rows, x, y }) =>
  rows.flatMap((r, b) =>
    [...r].flatMap((s, a) => (s === '#' ? [[x + a, y + b]] : [])),
  );

const fits = (p) =>
  cells(p).every(
    ([x, y]) => x >= 0 && x < W && y < H && (y < 0 || !field[y][x]),
  );
function fresh() {
  const kind = Math.floor(random() * 7);
  const rows = SHAPES[kind];
  return { kind, rows, x: Math.floor((W - rows[0].length) / 2), y: 0 };
}
let piece = fresh();
function go(dx, dy) {
  const next = { ...piece, x: piece.x + dx, y: piece.y + dy };
  if (!fits(next)) return false;
  piece = next;
  return true;
}
function spin() {
  const rows = turned(piece.rows);
  for (const d of [0, -1, 1]) {
    const next = { ...piece, rows, x: piece.x + d };
    if (!fits(next)) continue;
    piece = next;
    return;
  }
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const [W, H] = [10, 18]; // fields of 20 px
// each shape as rows of a small picture
const SHAPES = [
  ['####'],
  ['##', '##'],
  ['#..', '###'],
  ['..#', '###'],
  ['.##', '##.'],
  ['##.', '.##'],
  ['.#.', '###'],
];
const COLORS = [
  '#4cc9f0',
  '#ffd166',
  '#4361ee',
  '#f8961e',
  '#90be6d',
  '#ef476f',
  '#b5179e',
];
let random = Math.random;
let field = Array.from({ length: H }, () => Array(W).fill(0)); // 0 = empty, otherwise colour number + 1
let points = 0;
let over = false;

const turned = (rows) =>
  [...rows[0]].map((_, i) =>
    rows
      .toReversed()
      .map((r) => r[i])
      .join(''),
  );
const cells = ({ rows, x, y }) =>
  rows.flatMap((r, b) =>
    [...r].flatMap((s, a) => (s === '#' ? [[x + a, y + b]] : [])),
  );

const fits = (p) =>
  cells(p).every(
    ([x, y]) => x >= 0 && x < W && y < H && (y < 0 || !field[y][x]),
  );
function fresh() {
  const kind = Math.floor(random() * 7);
  const rows = SHAPES[kind];
  return { kind, rows, x: Math.floor((W - rows[0].length) / 2), y: 0 };
}
let piece = fresh();
function go(dx, dy) {
  const next = { ...piece, x: piece.x + dx, y: piece.y + dy };
  if (!fits(next)) return false;
  piece = next;
  return true;
}
function spin() {
  const rows = turned(piece.rows);
  for (const d of [0, -1, 1]) {
    const next = { ...piece, rows, x: piece.x + d };
    if (!fits(next)) continue;
    piece = next;
    return;
  }
}

function land() {
  for (const [x, y] of cells(piece))
    if (y >= 0) field[y][x] = piece.kind + 1;
  const rest = field.filter((r) => r.includes(0));
  const full = H - rest.length;
  while (rest.length < H) rest.unshift(Array(W).fill(0));
  field = rest;
  points += [0, 100, 300, 500, 800][full];
  piece = fresh();
  over = !fits(piece);
}
function fall() {
  if (!go(0, 1)) land();
}`, test: `return jsx({"do":[["x","(() => { field = Array.from({ length: H }, () => Array(W).fill(0)); field[17] = [1, 1, 1, 0, 0, 0, 0, 1, 1, 1]; field[16][0] = 2; piece = { kind: 0, rows: ['####'], x: 3, y: 16 }; fall(); fall(); return [points, field[17], piece.y, over]; })()"],["x","(() => { field = field.map(() => [1, 1, 1, 1, 1, 1, 1, 1, 1, 0]); piece = { kind: 1, rows: ['##', '##'], x: 0, y: -2 }; land(); const r = over; over = false; points = 0; field = field.map(() => Array(W).fill(0)); piece = fresh(); return r; })()"]]},["[100, [2, 0, 0, 0, 0, 0, 0, 0, 0, 0], 0, false]","true"]);` } },
    { exercise: { task: { en: '**Step 4.** Drawing (18 px squares with a gap, also a pale shadow where the piece will land), the buttons and keys (arrows: left, right, `ArrowUp` turns, `ArrowDown` falls; space drops to the ground), and the clock: `fall()` every 500 ms, 20 ms faster per 100 points (at least 100 ms). `#info` `300 points`, at the end `Game over: 300 points`.', hi: '**Step 4.** Draw (18 px squares gap ke saath, aur halka shadow jahan piece girega), buttons aur keys (arrows: baayein, daayein, `ArrowUp` ghumaye, `ArrowDown` giraye; space zameen tak), aur ghadi: `fall()` har 500 ms, har 100 points par 20 ms tez (kam se kam 100 ms). `#info` `300 points`, ant mein `Game over: 300 points`.' }, html: `<style data-cs>
@layer base {
  html { background: #2b2d42; } body { padding: 12px; color: white; font-family: system-ui, sans-serif; text-align: center; } canvas { border: 4px solid #8d99ae; border-radius: 10px; background: #1b1d2e; } button { width: 58px; height: 48px; border: 0; border-radius: 12px; background: #edf2f4; font-size: 19px; }
}
</style>
<canvas id="c" width="200" height="360"></canvas><p id="info"></p><div><button data-do="left">◀</button> <button data-do="turn">↻</button> <button data-do="right">▶</button> <button data-do="drop">▼</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const [W, H] = [10, 18]; // fields of 20 px
// each shape as rows of a small picture
const SHAPES = [
  ['####'],
  ['##', '##'],
  ['#..', '###'],
  ['..#', '###'],
  ['.##', '##.'],
  ['##.', '.##'],
  ['.#.', '###'],
];
const COLORS = [
  '#4cc9f0',
  '#ffd166',
  '#4361ee',
  '#f8961e',
  '#90be6d',
  '#ef476f',
  '#b5179e',
];
let random = Math.random;
let field = Array.from({ length: H }, () => Array(W).fill(0)); // 0 = empty, otherwise colour number + 1
let points = 0;
let over = false;

const turned = (rows) =>
  [...rows[0]].map((_, i) =>
    rows
      .toReversed()
      .map((r) => r[i])
      .join(''),
  );
const cells = ({ rows, x, y }) =>
  rows.flatMap((r, b) =>
    [...r].flatMap((s, a) => (s === '#' ? [[x + a, y + b]] : [])),
  );

const fits = (p) =>
  cells(p).every(
    ([x, y]) => x >= 0 && x < W && y < H && (y < 0 || !field[y][x]),
  );
function fresh() {
  const kind = Math.floor(random() * 7);
  const rows = SHAPES[kind];
  return { kind, rows, x: Math.floor((W - rows[0].length) / 2), y: 0 };
}
let piece = fresh();
function go(dx, dy) {
  const next = { ...piece, x: piece.x + dx, y: piece.y + dy };
  if (!fits(next)) return false;
  piece = next;
  return true;
}
function spin() {
  const rows = turned(piece.rows);
  for (const d of [0, -1, 1]) {
    const next = { ...piece, rows, x: piece.x + d };
    if (!fits(next)) continue;
    piece = next;
    return;
  }
}

function land() {
  for (const [x, y] of cells(piece))
    if (y >= 0) field[y][x] = piece.kind + 1;
  const rest = field.filter((r) => r.includes(0));
  const full = H - rest.length;
  while (rest.length < H) rest.unshift(Array(W).fill(0));
  field = rest;
  points += [0, 100, 300, 500, 800][full];
  piece = fresh();
  over = !fits(piece);
}
function fall() {
  if (!go(0, 1)) land();
}

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const [W, H] = [10, 18]; // fields of 20 px
// each shape as rows of a small picture
const SHAPES = [
  ['####'],
  ['##', '##'],
  ['#..', '###'],
  ['..#', '###'],
  ['.##', '##.'],
  ['##.', '.##'],
  ['.#.', '###'],
];
const COLORS = [
  '#4cc9f0',
  '#ffd166',
  '#4361ee',
  '#f8961e',
  '#90be6d',
  '#ef476f',
  '#b5179e',
];
let random = Math.random;
let field = Array.from({ length: H }, () => Array(W).fill(0)); // 0 = empty, otherwise colour number + 1
let points = 0;
let over = false;

const turned = (rows) =>
  [...rows[0]].map((_, i) =>
    rows
      .toReversed()
      .map((r) => r[i])
      .join(''),
  );
const cells = ({ rows, x, y }) =>
  rows.flatMap((r, b) =>
    [...r].flatMap((s, a) => (s === '#' ? [[x + a, y + b]] : [])),
  );

const fits = (p) =>
  cells(p).every(
    ([x, y]) => x >= 0 && x < W && y < H && (y < 0 || !field[y][x]),
  );
function fresh() {
  const kind = Math.floor(random() * 7);
  const rows = SHAPES[kind];
  return { kind, rows, x: Math.floor((W - rows[0].length) / 2), y: 0 };
}
let piece = fresh();
function go(dx, dy) {
  const next = { ...piece, x: piece.x + dx, y: piece.y + dy };
  if (!fits(next)) return false;
  piece = next;
  return true;
}
function spin() {
  const rows = turned(piece.rows);
  for (const d of [0, -1, 1]) {
    const next = { ...piece, rows, x: piece.x + d };
    if (!fits(next)) continue;
    piece = next;
    return;
  }
}

function land() {
  for (const [x, y] of cells(piece))
    if (y >= 0) field[y][x] = piece.kind + 1;
  const rest = field.filter((r) => r.includes(0));
  const full = H - rest.length;
  while (rest.length < H) rest.unshift(Array(W).fill(0));
  field = rest;
  points += [0, 100, 300, 500, 800][full];
  piece = fresh();
  over = !fits(piece);
}
function fall() {
  if (!go(0, 1)) land();
}

function draw() {
  c.clearRect(0, 0, 200, 360);
  const box = (x, y, color) => {
    c.fillStyle = color;
    c.fillRect(x * 20 + 1, y * 20 + 1, 18, 18);
  };
  field.forEach((r, y) =>
    r.forEach((n, x) => n && box(x, y, COLORS[n - 1])),
  );
  let ghost = piece;
  while (fits({ ...ghost, y: ghost.y + 1 }))
    ghost = { ...ghost, y: ghost.y + 1 };
  for (const [x, y] of cells(ghost)) box(x, y, '#ffffff22');
  for (const [x, y] of cells(piece)) box(x, y, COLORS[piece.kind]);
  $('#info').textContent = \`\${over ? 'Game over: ' : ''}\${points} points\`;
}
const ACTS = {
  left: () => go(-1, 0),
  right: () => go(1, 0),
  turn: spin,
  down: fall,
  drop: () => {
    while (go(0, 1));
    land();
  },
};
function act(name) {
  if (over || !ACTS[name]) return;
  ACTS[name]();
  draw();
}
document.addEventListener('click', (event) =>
  act(event.target.dataset?.do),
);
document.addEventListener('keydown', (event) => {
  const name = {
    ArrowLeft: 'left',
    ArrowRight: 'right',
    ArrowUp: 'turn',
    ArrowDown: 'down',
    ' ': 'drop',
  }[event.key];
  if (!name) return;
  event.preventDefault();
  act(name);
});
function run() {
  if (over) return;
  fall();
  draw();
  setTimeout(run, Math.max(100, 500 - points / 5));
}
draw();
setTimeout(run, 500);`, test: `return jsx({"do":[["x","[see('#info'), c.getImageData(100, 10, 1, 1).data[3] > 0]"],["x","(() => { piece = { kind: 1, rows: ['##', '##'], x: 4, y: 0 }; act('left'); act('left'); const x = piece.x; act('drop'); return [x, field[17].slice(1, 6), field[16][2]]; })()"],["key","page","ArrowRight"],["wait","620"],["x","[piece.y > 0, see('#info')]"]]},["[\\"0 points\\", false]","[2, [0, 2, 2, 0, 0], 2]","[true, \\"0 points\\"]"]);` } },
  ],
};
