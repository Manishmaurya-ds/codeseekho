export default {
  id: 'js-gm-snake',
  title: { en: 'Action games 1: snake and pong', hi: 'Action games 1: snake aur pong' },
  blocks: [
    { h: { en: 'Snake', hi: 'Snake' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** **The rule.** `step(game)` gives the new state: the head goes one field in `dir`; out of the field or into its own body (the last piece moves away, so its place is free): `over: true`, everything else unchanged. On the food: the snake grows, new food on a random free field (list all free fields row by row, take number `floor(random() × length)`).', hi: '**Step 1.** **Rule.** `step(game)` naya state de: sir `dir` mein ek field; field se bahar ya apne body mein (aakhri tukda hat-ta hai, uski jagah free): `over: true`, baaki sab waisa. Food par: saanp badhe, naya food random khaali field par (saare khaali fields row by row, number `floor(random() × length)`).' }, html: `<style data-cs>
@layer base {
  html { background: #10231a; } body { max-width: 320px; margin: auto; padding: 14px; color: #d6f5e3; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: #0a1711; touch-action: none; }
}
</style>
<canvas id="c" width="300" height="300"></canvas><p id="info">Arrow keys or swipe</p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const N = 15; // 15 × 15 fields of 20 px
let random = Math.random;
let game = {
  snake: [
    [4, 7],
    [3, 7],
    [2, 7],
  ],
  dir: [1, 0],
  food: [10, 7],
  over: false,
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const N = 15; // 15 × 15 fields of 20 px
let random = Math.random;
let game = {
  snake: [
    [4, 7],
    [3, 7],
    [2, 7],
  ],
  dir: [1, 0],
  food: [10, 7],
  over: false,
};

function step(g) {
  const [x, y] = [g.snake[0][0] + g.dir[0], g.snake[0][1] + g.dir[1]];
  const eats = x === g.food[0] && y === g.food[1];
  const body = eats ? g.snake : g.snake.slice(0, -1);
  if (
    x < 0 ||
    y < 0 ||
    x >= N ||
    y >= N ||
    body.some(([a, b]) => a === x && b === y)
  )
    return { ...g, over: true };
  const snake = [[x, y], ...body];
  if (!eats) return { ...g, snake };
  const free = [];
  for (let b = 0; b < N; b++)
    for (let a = 0; a < N; a++)
      if (!snake.some(([p, q]) => p === a && q === b)) free.push([a, b]);
  return { ...g, snake, food: free[Math.floor(random() * free.length)] };
}`, test: 'return jsx({"do":[["x","[step(game).snake, step({ ...game, dir: [-1, 0] }).over, step({ ...game, snake: [[14, 0]], dir: [1, 0] }).over]"],["x","(() => { random = () => 0; const g = step({ ...game, food: [5, 7] }); random = Math.random; return [g.snake.length, g.food, step({ snake: [[1, 0], [1, 1], [0, 1], [0, 0]], dir: [-1, 0], food: [9, 9], over: false }).over]; })()"]]},["[[[5, 7], [4, 7], [3, 7]], true, true]","[4, [0, 0], false]"]);' } },
    { exercise: { task: { en: '**Step 2.** **Picture and keys.** `draw(game)`: food as a red circle (radius 8), the snake as squares of 18 px (gap 2), the head lighter. `turn(dx, dy)`: remembers the wish in `next`; turning back by 180° is ignored. Arrow keys (`preventDefault`) and swiping call it.', hi: '**Step 2.** **Tasveer aur keys.** `draw(game)`: food laal circle (radius 8), saanp 18 px squares (gap 2), sir halka. `turn(dx, dy)`: ichchha `next` mein; 180° ulta nahi. Arrow keys (`preventDefault`) aur swipe ise bulayein.' }, html: `<style data-cs>
@layer base {
  html { background: #10231a; } body { max-width: 320px; margin: auto; padding: 14px; color: #d6f5e3; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: #0a1711; touch-action: none; }
}
</style>
<canvas id="c" width="300" height="300"></canvas><p id="info">Arrow keys or swipe</p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const N = 15; // 15 × 15 fields of 20 px
let random = Math.random;
let game = {
  snake: [
    [4, 7],
    [3, 7],
    [2, 7],
  ],
  dir: [1, 0],
  food: [10, 7],
  over: false,
};

function step(g) {
  const [x, y] = [g.snake[0][0] + g.dir[0], g.snake[0][1] + g.dir[1]];
  const eats = x === g.food[0] && y === g.food[1];
  const body = eats ? g.snake : g.snake.slice(0, -1);
  if (
    x < 0 ||
    y < 0 ||
    x >= N ||
    y >= N ||
    body.some(([a, b]) => a === x && b === y)
  )
    return { ...g, over: true };
  const snake = [[x, y], ...body];
  if (!eats) return { ...g, snake };
  const free = [];
  for (let b = 0; b < N; b++)
    for (let a = 0; a < N; a++)
      if (!snake.some(([p, q]) => p === a && q === b)) free.push([a, b]);
  return { ...g, snake, food: free[Math.floor(random() * free.length)] };
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const N = 15; // 15 × 15 fields of 20 px
let random = Math.random;
let game = {
  snake: [
    [4, 7],
    [3, 7],
    [2, 7],
  ],
  dir: [1, 0],
  food: [10, 7],
  over: false,
};

function step(g) {
  const [x, y] = [g.snake[0][0] + g.dir[0], g.snake[0][1] + g.dir[1]];
  const eats = x === g.food[0] && y === g.food[1];
  const body = eats ? g.snake : g.snake.slice(0, -1);
  if (
    x < 0 ||
    y < 0 ||
    x >= N ||
    y >= N ||
    body.some(([a, b]) => a === x && b === y)
  )
    return { ...g, over: true };
  const snake = [[x, y], ...body];
  if (!eats) return { ...g, snake };
  const free = [];
  for (let b = 0; b < N; b++)
    for (let a = 0; a < N; a++)
      if (!snake.some(([p, q]) => p === a && q === b)) free.push([a, b]);
  return { ...g, snake, food: free[Math.floor(random() * free.length)] };
}

function draw(g) {
  c.clearRect(0, 0, 300, 300);
  c.fillStyle = '#ff5d5d';
  c.beginPath();
  c.arc(g.food[0] * 20 + 10, g.food[1] * 20 + 10, 8, 0, 7);
  c.fill();
  g.snake.forEach(([x, y], i) => {
    c.fillStyle = i ? '#3ddc84' : '#c9ffdf';
    c.fillRect(x * 20 + 1, y * 20 + 1, 18, 18);
  });
}
let next = null;
function turn(dx, dy) {
  if (dx === -game.dir[0] && dy === -game.dir[1]) return;
  next = [dx, dy];
}
document.addEventListener('keydown', (event) => {
  const way = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  }[event.key];
  if (!way) return;
  event.preventDefault();
  turn(...way);
});
let from = null;
$('#c').addEventListener('pointerdown', (event) => {
  from = [event.clientX, event.clientY];
});
document.addEventListener('pointerup', (event) => {
  if (!from) return;
  const [dx, dy] = [event.clientX - from[0], event.clientY - from[1]];
  from = null;
  if (Math.abs(dx) > Math.abs(dy)) turn(Math.sign(dx), 0);
  else if (dy) turn(0, Math.sign(dy));
});
draw(game);`, test: 'return jsx({"do":[["x","(() => { const at = (x, y) => c.getImageData(x, y, 1, 1).data[3] > 0; draw(game); return [at(90, 150), at(210, 150), at(150, 20)]; })()"],["key","page","ArrowLeft"],["x","next === null"],["key","page","ArrowUp"],["x","next"],["drag","#c","5,80"],["x","next"]]},["[true, true, false]","true","[0, -1]","[0, 1]"]);' } },
    { exercise: { task: { en: '**Step 3.** **The clock.** `run()` makes a step every 150 ms, minus 5 ms per eaten food (not faster than 60 ms): first take over `next`, then `step`, `draw`, `#info` `Points: 2` (length − 3). At the end `Game over: 2 points. Click for a new game`; a click on the canvas then begins anew. Start it at once.', hi: '**Step 3.** **Ghadi.** `run()` har 150 ms ek step, har khaye food par 5 ms kam (60 ms se tez nahi): pehle `next` lo, phir `step`, `draw`, `#info` `Points: 2` (length − 3). Ant mein `Game over: 2 points. Click for a new game`; tab canvas click naya shuru. Turant chalao.' }, html: `<style data-cs>
@layer base {
  html { background: #10231a; } body { max-width: 320px; margin: auto; padding: 14px; color: #d6f5e3; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: #0a1711; touch-action: none; }
}
</style>
<canvas id="c" width="300" height="300"></canvas><p id="info">Arrow keys or swipe</p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const N = 15; // 15 × 15 fields of 20 px
let random = Math.random;
let game = {
  snake: [
    [4, 7],
    [3, 7],
    [2, 7],
  ],
  dir: [1, 0],
  food: [10, 7],
  over: false,
};

function step(g) {
  const [x, y] = [g.snake[0][0] + g.dir[0], g.snake[0][1] + g.dir[1]];
  const eats = x === g.food[0] && y === g.food[1];
  const body = eats ? g.snake : g.snake.slice(0, -1);
  if (
    x < 0 ||
    y < 0 ||
    x >= N ||
    y >= N ||
    body.some(([a, b]) => a === x && b === y)
  )
    return { ...g, over: true };
  const snake = [[x, y], ...body];
  if (!eats) return { ...g, snake };
  const free = [];
  for (let b = 0; b < N; b++)
    for (let a = 0; a < N; a++)
      if (!snake.some(([p, q]) => p === a && q === b)) free.push([a, b]);
  return { ...g, snake, food: free[Math.floor(random() * free.length)] };
}

function draw(g) {
  c.clearRect(0, 0, 300, 300);
  c.fillStyle = '#ff5d5d';
  c.beginPath();
  c.arc(g.food[0] * 20 + 10, g.food[1] * 20 + 10, 8, 0, 7);
  c.fill();
  g.snake.forEach(([x, y], i) => {
    c.fillStyle = i ? '#3ddc84' : '#c9ffdf';
    c.fillRect(x * 20 + 1, y * 20 + 1, 18, 18);
  });
}
let next = null;
function turn(dx, dy) {
  if (dx === -game.dir[0] && dy === -game.dir[1]) return;
  next = [dx, dy];
}
document.addEventListener('keydown', (event) => {
  const way = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  }[event.key];
  if (!way) return;
  event.preventDefault();
  turn(...way);
});
let from = null;
$('#c').addEventListener('pointerdown', (event) => {
  from = [event.clientX, event.clientY];
});
document.addEventListener('pointerup', (event) => {
  if (!from) return;
  const [dx, dy] = [event.clientX - from[0], event.clientY - from[1]];
  from = null;
  if (Math.abs(dx) > Math.abs(dy)) turn(Math.sign(dx), 0);
  else if (dy) turn(0, Math.sign(dy));
});
draw(game);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const N = 15; // 15 × 15 fields of 20 px
let random = Math.random;
let game = {
  snake: [
    [4, 7],
    [3, 7],
    [2, 7],
  ],
  dir: [1, 0],
  food: [10, 7],
  over: false,
};

function step(g) {
  const [x, y] = [g.snake[0][0] + g.dir[0], g.snake[0][1] + g.dir[1]];
  const eats = x === g.food[0] && y === g.food[1];
  const body = eats ? g.snake : g.snake.slice(0, -1);
  if (
    x < 0 ||
    y < 0 ||
    x >= N ||
    y >= N ||
    body.some(([a, b]) => a === x && b === y)
  )
    return { ...g, over: true };
  const snake = [[x, y], ...body];
  if (!eats) return { ...g, snake };
  const free = [];
  for (let b = 0; b < N; b++)
    for (let a = 0; a < N; a++)
      if (!snake.some(([p, q]) => p === a && q === b)) free.push([a, b]);
  return { ...g, snake, food: free[Math.floor(random() * free.length)] };
}

function draw(g) {
  c.clearRect(0, 0, 300, 300);
  c.fillStyle = '#ff5d5d';
  c.beginPath();
  c.arc(g.food[0] * 20 + 10, g.food[1] * 20 + 10, 8, 0, 7);
  c.fill();
  g.snake.forEach(([x, y], i) => {
    c.fillStyle = i ? '#3ddc84' : '#c9ffdf';
    c.fillRect(x * 20 + 1, y * 20 + 1, 18, 18);
  });
}
let next = null;
function turn(dx, dy) {
  if (dx === -game.dir[0] && dy === -game.dir[1]) return;
  next = [dx, dy];
}
document.addEventListener('keydown', (event) => {
  const way = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  }[event.key];
  if (!way) return;
  event.preventDefault();
  turn(...way);
});
let from = null;
$('#c').addEventListener('pointerdown', (event) => {
  from = [event.clientX, event.clientY];
});
document.addEventListener('pointerup', (event) => {
  if (!from) return;
  const [dx, dy] = [event.clientX - from[0], event.clientY - from[1]];
  from = null;
  if (Math.abs(dx) > Math.abs(dy)) turn(Math.sign(dx), 0);
  else if (dy) turn(0, Math.sign(dy));
});
draw(game);

const first = structuredClone(game);
let timer;
function run() {
  if (next) game.dir = next;
  next = null;
  game = step(game);
  draw(game);
  const points = game.snake.length - 3;
  if (game.over) {
    $('#info').textContent =
      \`Game over: \${points} points. Click for a new game\`;
    return;
  }
  $('#info').textContent = \`Points: \${points}\`;
  timer = setTimeout(run, Math.max(60, 150 - 5 * points));
}
$('#c').addEventListener('click', () => {
  if (!game.over) return;
  game = structuredClone(first);
  next = null;
  run();
});
run();`, test: `return jsx({"do":[["x","see('#info')"],["wait","340"],["x","game.snake[0][0] > 5"],["x","(async () => { clearTimeout(timer); game = { ...game, snake: [[14, 3], [13, 3], [12, 3], [11, 3]], dir: [1, 0], over: false }; run(); const a = see('#info'); document.querySelector('#c').click(); clearTimeout(timer); return [a, game.over, see('#info'), game.snake.length]; })()"]]},["\\"Points: 0\\"","true","[\\"Game over: 1 points. Click for a new game\\", false, \\"Points: 0\\", 3]"]);` } },
    { h: { en: 'Pong against the computer', hi: 'Computer ke saath pong' } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `move(dt)` (dt in seconds): the ball (radius 6) moves; at the upper and lower edge `dy` turns (and the ball is put back inside). Bats: mine at x 10–18, the other at 302–310. If the ball flies towards a bat and touches it, `dx` turns, gets 5 % faster, and `dy` becomes `(ball − middle of the bat) × 6`. Beyond the left edge a point for the computer (`score[1]`), beyond the right one for me; then `ball = start()`, flying to the one who lost.', hi: '**Step 1.** `move(dt)` (dt seconds mein): ball (radius 6) chale; upar-neeche kinare par `dy` palte (ball andar wapas). Bats: mera x 10–18, doosra 302–310. Ball bat ki taraf aur use chhooye toh `dx` palte, 5 % tez, `dy` = `(ball − bat ka beech) × 6`. Baayein se bahar: computer ka point (`score[1]`), daayein: mera; phir `ball = start()`, haarne wale ki taraf.' }, html: `<style data-cs>
@layer base {
  html { background: #191528; } body { max-width: 340px; margin: auto; padding: 14px; color: #efe9ff; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: #0f0c1b; touch-action: none; } #info { font-size: 30px; margin: 10px; }
}
</style>
<canvas id="c" width="320" height="200"></canvas><p id="info">0 : 0</p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const start = () => ({ x: 160, y: 100, dx: 140, dy: 70 }); // speed in px per second
let ball = start();
let me = 100; // middle of the bats (50 px long, 8 wide)
let it = 100;
let score = [0, 0];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const start = () => ({ x: 160, y: 100, dx: 140, dy: 70 }); // speed in px per second
let ball = start();
let me = 100; // middle of the bats (50 px long, 8 wide)
let it = 100;
let score = [0, 0];

function move(dt) {
  ball.x += ball.dx * dt;
  ball.y += ball.dy * dt;
  if (ball.y < 6 || ball.y > 194) {
    ball.dy = -ball.dy;
    ball.y = Math.min(194, Math.max(6, ball.y));
  }
  const bat = ball.dx < 0 ? me : it;
  const near =
    ball.dx < 0
      ? ball.x - 6 < 18 && ball.x > 10
      : ball.x + 6 > 302 && ball.x < 310;
  if (near && Math.abs(ball.y - bat) < 31) {
    ball.dx *= -1.05;
    ball.dy = (ball.y - bat) * 6;
  }
  if (ball.x < 0 || ball.x > 320) {
    const lost = ball.x < 0;
    score[lost ? 1 : 0]++;
    ball = start();
    if (lost) ball.dx = -ball.dx;
  }
}`, test: 'return jsx({"do":[["x","(() => { ball = { x: 160, y: 190, dx: 100, dy: 100 }; move(0.1); const a = [ball.x, ball.y, ball.dy]; ball = { x: 22, y: 110, dx: -100, dy: 0 }; me = 100; move(0.02); const b = [Math.round(ball.dx), ball.dy]; ball = { x: 5, y: 20, dx: -100, dy: 0 }; move(0.1); return [...a, ...b, score, ball.dx]; })()"]]},["[170, 194, -100, 105, 60, [0, 1], -140]"]);' } },
    { exercise: { task: { en: '**Step 2.** The loop with `requestAnimationFrame`: `dt` = time since the last picture in seconds, at most 0.05; the computer follows the ball with at most 90 px per second; then `move(dt)`, drawing (bats and ball white), `#info` `2 : 1`. My bat follows the pointer over the canvas (its height scaled to 200) and stays inside (25–175). At 5 points `You win!`/`You lose`, and the loop ends.', hi: '**Step 2.** Loop `requestAnimationFrame` se: `dt` = pichli tasveer se seconds, max 0.05; computer ball ke peeche max 90 px per second; phir `move(dt)`, draw (bats, ball safed), `#info` `2 : 1`. Mera bat canvas par pointer ke saath (height 200 mein scale), andar rahe (25–175). 5 points par `You win!`/`You lose`, loop khatam.' }, html: `<style data-cs>
@layer base {
  html { background: #191528; } body { max-width: 340px; margin: auto; padding: 14px; color: #efe9ff; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: #0f0c1b; touch-action: none; } #info { font-size: 30px; margin: 10px; }
}
</style>
<canvas id="c" width="320" height="200"></canvas><p id="info">0 : 0</p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const start = () => ({ x: 160, y: 100, dx: 140, dy: 70 }); // speed in px per second
let ball = start();
let me = 100; // middle of the bats (50 px long, 8 wide)
let it = 100;
let score = [0, 0];

function move(dt) {
  ball.x += ball.dx * dt;
  ball.y += ball.dy * dt;
  if (ball.y < 6 || ball.y > 194) {
    ball.dy = -ball.dy;
    ball.y = Math.min(194, Math.max(6, ball.y));
  }
  const bat = ball.dx < 0 ? me : it;
  const near =
    ball.dx < 0
      ? ball.x - 6 < 18 && ball.x > 10
      : ball.x + 6 > 302 && ball.x < 310;
  if (near && Math.abs(ball.y - bat) < 31) {
    ball.dx *= -1.05;
    ball.dy = (ball.y - bat) * 6;
  }
  if (ball.x < 0 || ball.x > 320) {
    const lost = ball.x < 0;
    score[lost ? 1 : 0]++;
    ball = start();
    if (lost) ball.dx = -ball.dx;
  }
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const start = () => ({ x: 160, y: 100, dx: 140, dy: 70 }); // speed in px per second
let ball = start();
let me = 100; // middle of the bats (50 px long, 8 wide)
let it = 100;
let score = [0, 0];

function move(dt) {
  ball.x += ball.dx * dt;
  ball.y += ball.dy * dt;
  if (ball.y < 6 || ball.y > 194) {
    ball.dy = -ball.dy;
    ball.y = Math.min(194, Math.max(6, ball.y));
  }
  const bat = ball.dx < 0 ? me : it;
  const near =
    ball.dx < 0
      ? ball.x - 6 < 18 && ball.x > 10
      : ball.x + 6 > 302 && ball.x < 310;
  if (near && Math.abs(ball.y - bat) < 31) {
    ball.dx *= -1.05;
    ball.dy = (ball.y - bat) * 6;
  }
  if (ball.x < 0 || ball.x > 320) {
    const lost = ball.x < 0;
    score[lost ? 1 : 0]++;
    ball = start();
    if (lost) ball.dx = -ball.dx;
  }
}

$('#c').addEventListener('pointermove', (event) => {
  const box = $('#c').getBoundingClientRect();
  me = Math.min(
    175,
    Math.max(25, ((event.clientY - box.top) / box.height) * 200),
  );
});
function draw() {
  c.clearRect(0, 0, 320, 200);
  c.fillStyle = 'white';
  c.fillRect(10, me - 25, 8, 50);
  c.fillRect(302, it - 25, 8, 50);
  c.beginPath();
  c.arc(ball.x, ball.y, 6, 0, 7);
  c.fill();
}
let last = null;
function frame(now) {
  const dt = Math.min(0.05, (now - (last ?? now)) / 1000);
  last = now;
  it += Math.min(90 * dt, Math.max(-90 * dt, ball.y - it));
  move(dt);
  draw();
  $('#info').textContent = score.join(' : ');
  if (Math.max(...score) < 5) return requestAnimationFrame(frame);
  $('#info').textContent = score[0] === 5 ? 'You win!' : 'You lose';
}
requestAnimationFrame(frame);`, test: `return jsx({"do":[["wait","120"],["x","[see('#info'), ball.x !== 160, c.getImageData(306, Math.round(it), 1, 1).data[3] > 0]"],["x","(() => { const e = document.querySelector('#c'); const b = e.getBoundingClientRect(); const go = (k) => { e.dispatchEvent(new PointerEvent('pointermove', { clientX: b.left + 20, clientY: b.top + b.height * k, bubbles: true })); return Math.round(me); }; return [go(0.5), go(0), go(1)]; })()"],["x","(async () => { score = [4, 0]; ball = { x: 318, y: 30, dx: 300, dy: 0 }; it = 170; await new Promise((r) => setTimeout(r, 150)); return see('#info'); })()"]]},["[\\"0 : 0\\", true, true]","[100, 25, 175]","\\"You win!\\""]);` } },
  ],
};
