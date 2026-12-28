export default {
  id: 'js-gm-reflex',
  title: { en: 'Quick games on a canvas: catch, cross, aim', hi: 'Canvas ke tez games: pakdo, paar karo, nishana' },
  blocks: [
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** `update(game, dt, random)`: time in seconds. Fruits `{ x, y, kind, speed }` fall (`y += speed * dt`); at a height between 335 and 360 and less than 38 px beside the basket (`game.x`) they are caught: their points count, a stone (kind 2) costs a life. A fruit (not a stone) that falls below 380 costs a life. Caught and lost ones disappear. `game.next` counts down; at ≤ 0 a new one comes: `x = 20 + random() * 280`, `y = -10`, `kind = Math.floor(random() * 3)`, `speed = 120 + points * 4`, and `next = 0.9`. No lives: nothing happens.', hi: '**Step 1.** `update(game, dt, random)`: time seconds mein. Fruits `{ x, y, kind, speed }` girein (`y += speed * dt`); height 335–360 aur basket (`game.x`) se 38 px se kam door toh pakde: points, patthar (kind 2) ek life le. Fruit (patthar nahi) 380 se neeche: ek life. Pakde aur gire gayab. `game.next` ghate; ≤ 0 par naya: `x = 20 + random() * 280`, `y = -10`, `kind = Math.floor(random() * 3)`, `speed = 120 + points * 4`, aur `next = 0.9`. Lives khatam: kuch nahi.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 14px; background: #0b3d2e; display: grid; justify-items: center; } canvas { max-width: 100%; border-radius: 18px; background: linear-gradient(#8fd3f4, #e8f7e4 75%, #6fb36b 75%); touch-action: none; }
}
</style>
<canvas id="game" width="320" height="380" tabindex="0" aria-label="Catch the fruit"></canvas>`, starter: `const canvas = document.querySelector('#game');
const c = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;
const game = { x: W / 2, fruits: [], points: 0, lives: 3, next: 0 };
const KINDS = [
  { color: '#e4572e', points: 1 },
  { color: '#f3a712', points: 2 },
  { color: '#444', points: -1 },
]; // the last one is a stone

// Step 1: write here`, solution: `const canvas = document.querySelector('#game');
const c = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;
const game = { x: W / 2, fruits: [], points: 0, lives: 3, next: 0 };
const KINDS = [
  { color: '#e4572e', points: 1 },
  { color: '#f3a712', points: 2 },
  { color: '#444', points: -1 },
]; // the last one is a stone

function update(game, dt, random = Math.random) {
  if (game.lives <= 0) return;
  game.next -= dt;
  if (game.next <= 0) {
    game.fruits.push({
      x: 20 + random() * 280,
      y: -10,
      kind: Math.floor(random() * 3),
      speed: 120 + game.points * 4,
    });
    game.next = 0.9;
  }
  game.fruits = game.fruits.filter((f) => {
    f.y += f.speed * dt;
    if (f.y >= 335 && f.y <= 360 && Math.abs(f.x - game.x) < 38) {
      if (f.kind === 2) game.lives--;
      else game.points += KINDS[f.kind].points;
      return false;
    }
    if (f.y > 380) {
      if (f.kind !== 2) game.lives--;
      return false;
    }
    return true;
  });
}`, test: 'return jsx({"do":[["x","(() => { const g = { x: 160, fruits: [{ x: 150, y: 330, kind: 1, speed: 100 }, { x: 20, y: 379, kind: 0, speed: 100 }, { x: 170, y: 340, kind: 2, speed: 10 }, { x: 20, y: 379, kind: 2, speed: 100 }], points: 0, lives: 3, next: 5 }; update(g, 0.1, () => 0); return [g.points, g.lives, g.fruits.length]; })()"],["x","(() => { const g = { x: 0, fruits: [], points: 5, lives: 1, next: 0.05 }; update(g, 0.1, () => 0.5); update(g, 0.1, () => 0.5); return [g.fruits.map((f) => [f.x, Math.round(f.y), f.kind, f.speed]), Math.round(g.next * 10)]; })()"]]},["[2, 1, 0]","[[[160, 18, 1, 140]], 8]"]);' } },
    { exercise: { task: { en: '**Step 2.** Draw and play: `draw()` paints fruits (circles with a leaf), the basket at `game.x`, points and lives (`❤`); at the end `Game over: 12 points`. The basket follows the finger or mouse (`pointermove`), arrow keys move it by 24 px. A loop with `requestAnimationFrame` (at most 0.05 s per picture).', hi: '**Step 2.** Draw aur play: `draw()` fruits (patte wale circles), basket `game.x` par, points aur lives (`❤`); ant mein `Game over: 12 points`. Basket finger ya mouse (`pointermove`) follow kare, arrow keys 24 px hilayein. `requestAnimationFrame` loop (har tasveer zyada se zyada 0.05 s).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 14px; background: #0b3d2e; display: grid; justify-items: center; } canvas { max-width: 100%; border-radius: 18px; background: linear-gradient(#8fd3f4, #e8f7e4 75%, #6fb36b 75%); touch-action: none; }
}
</style>
<canvas id="game" width="320" height="380" tabindex="0" aria-label="Catch the fruit"></canvas>`, starter: `const canvas = document.querySelector('#game');
const c = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;
const game = { x: W / 2, fruits: [], points: 0, lives: 3, next: 0 };
const KINDS = [
  { color: '#e4572e', points: 1 },
  { color: '#f3a712', points: 2 },
  { color: '#444', points: -1 },
]; // the last one is a stone

function update(game, dt, random = Math.random) {
  if (game.lives <= 0) return;
  game.next -= dt;
  if (game.next <= 0) {
    game.fruits.push({
      x: 20 + random() * 280,
      y: -10,
      kind: Math.floor(random() * 3),
      speed: 120 + game.points * 4,
    });
    game.next = 0.9;
  }
  game.fruits = game.fruits.filter((f) => {
    f.y += f.speed * dt;
    if (f.y >= 335 && f.y <= 360 && Math.abs(f.x - game.x) < 38) {
      if (f.kind === 2) game.lives--;
      else game.points += KINDS[f.kind].points;
      return false;
    }
    if (f.y > 380) {
      if (f.kind !== 2) game.lives--;
      return false;
    }
    return true;
  });
}

// Step 2: write here`, solution: `const canvas = document.querySelector('#game');
const c = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;
const game = { x: W / 2, fruits: [], points: 0, lives: 3, next: 0 };
const KINDS = [
  { color: '#e4572e', points: 1 },
  { color: '#f3a712', points: 2 },
  { color: '#444', points: -1 },
]; // the last one is a stone

function update(game, dt, random = Math.random) {
  if (game.lives <= 0) return;
  game.next -= dt;
  if (game.next <= 0) {
    game.fruits.push({
      x: 20 + random() * 280,
      y: -10,
      kind: Math.floor(random() * 3),
      speed: 120 + game.points * 4,
    });
    game.next = 0.9;
  }
  game.fruits = game.fruits.filter((f) => {
    f.y += f.speed * dt;
    if (f.y >= 335 && f.y <= 360 && Math.abs(f.x - game.x) < 38) {
      if (f.kind === 2) game.lives--;
      else game.points += KINDS[f.kind].points;
      return false;
    }
    if (f.y > 380) {
      if (f.kind !== 2) game.lives--;
      return false;
    }
    return true;
  });
}

function draw() {
  c.clearRect(0, 0, W, H);
  for (const f of game.fruits) {
    c.fillStyle = KINDS[f.kind].color;
    c.beginPath();
    c.arc(f.x, f.y, 13, 0, Math.PI * 2);
    c.fill();
    if (f.kind < 2) {
      c.fillStyle = '#3c8d40';
      c.beginPath();
      c.ellipse(f.x + 5, f.y - 14, 7, 3, -0.6, 0, Math.PI * 2);
      c.fill();
    }
  }
  c.fillStyle = '#9b6a3a';
  c.beginPath();
  c.moveTo(game.x - 36, 342);
  c.lineTo(game.x + 36, 342);
  c.lineTo(game.x + 26, 370);
  c.lineTo(game.x - 26, 370);
  c.fill();
  c.fillStyle = '#17324d';
  c.font = '700 18px system-ui';
  c.textAlign = 'left';
  c.fillText(\`\${game.points} points\`, 14, 26);
  c.textAlign = 'right';
  c.fillText('❤'.repeat(Math.max(0, game.lives)), W - 14, 26);
  if (game.lives <= 0) {
    c.textAlign = 'center';
    c.font = '700 24px system-ui';
    c.fillText(\`Game over: \${game.points} points\`, W / 2, H / 2);
  }
}
const to = (x) => {
  game.x = Math.min(W - 36, Math.max(36, x));
};
canvas.addEventListener('pointermove', (e) => {
  const box = canvas.getBoundingClientRect();
  to(((e.clientX - box.left) / box.width) * W);
});
canvas.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') to(game.x - 24);
  if (e.key === 'ArrowRight') to(game.x + 24);
});
let before = performance.now();
function loop(now) {
  update(game, Math.min(0.05, (now - before) / 1000));
  before = now;
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`, test: `return jsx({"do":[["x","(() => { game.lives = 0; const x = game.x; const press = (key) => canvas.dispatchEvent(new KeyboardEvent('keydown', { key })); press('ArrowRight'); const a = game.x - x; press('ArrowLeft'); press('ArrowLeft'); const b = game.x - x; for (let i = 0; i < 30; i++) press('ArrowLeft'); return [a, b, game.x]; })()"],["x","(() => { game.fruits = []; game.x = 100; draw(); const p = (x, y) => c.getImageData(x, y, 1, 1).data[3] > 0; return [p(100, 355), p(250, 355)]; })()"]]},["[24, -24, 36]","[true, false]"]);` } },
    { result: 3 },
    { exercise: { task: { en: `**Step 1.** \`cars(lane, time)\`: the left edges of all cars of a lane at a time: cars (56 px long) follow each other in the lane's distance; the first is at \`(speed * time) mod distance - distance\` (never negative before subtracting), and so on while the edge is < 320. \`hit(hero, time)\`: does the hero (24 px wide, in the middle of the field) touch a car?`, hi: '**Step 1.** `cars(lane, time)`: us waqt lane ki saari cars ke left edges: cars (56 px lambi) lane ki distance par; pehli `(speed * time) mod distance - distance` (ghatane se pehle kabhi negative nahi), aage jab tak edge < 320. `hit(hero, time)`: kya hero (24 px, field ke beech) kisi car ko chhoota hai?' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 12px; background: #1d2b1f; display: grid; justify-items: center; gap: 10px; } canvas { max-width: 100%; border-radius: 16px; } .pad { display: flex; gap: 10px; } .pad button { width: 64px; height: 50px; border: 0; border-radius: 14px; font-size: 20px; background: #8fd694; }
}
</style>
<canvas id="road" width="320" height="400" tabindex="0" aria-label="Cross the road"></canvas><div class="pad"><button data-k="ArrowLeft" aria-label="Left">◀</button><button data-k="ArrowUp" aria-label="Up">▲</button><button data-k="ArrowRight" aria-label="Right">▶</button></div>`, starter: `const canvas = document.querySelector('#road');
const c = canvas.getContext('2d');
const S = 40; // size of a field: 8 columns, 10 rows
// row, speed in px per second (negative: to the left), distance between the cars, colour
const LANES = [
  [2, 60, 160, '#e63946'],
  [3, -90, 180, '#f4a261'],
  [4, 45, 130, '#457b9d'],
  [6, -70, 150, '#9d4edd'],
  [7, 110, 220, '#2a9d8f'],
  [8, -50, 140, '#e9c46a'],
];
const hero = { x: 4, y: 9, wins: 0, crashes: 0 };
let time = 0;

// Step 1: write here`, solution: `const canvas = document.querySelector('#road');
const c = canvas.getContext('2d');
const S = 40; // size of a field: 8 columns, 10 rows
// row, speed in px per second (negative: to the left), distance between the cars, colour
const LANES = [
  [2, 60, 160, '#e63946'],
  [3, -90, 180, '#f4a261'],
  [4, 45, 130, '#457b9d'],
  [6, -70, 150, '#9d4edd'],
  [7, 110, 220, '#2a9d8f'],
  [8, -50, 140, '#e9c46a'],
];
const hero = { x: 4, y: 9, wins: 0, crashes: 0 };
let time = 0;

function cars([, speed, distance], time) {
  const out = [];
  const first = (((speed * time) % distance) + distance) % distance;
  for (let x = first - distance; x < 320; x += distance) out.push(x);
  return out;
}
function hit({ x, y }, time) {
  const lane = LANES.find((l) => l[0] === y);
  if (!lane) return false;
  const left = x * S + 8;
  return cars(lane, time).some((car) => left < car + 56 && left + 24 > car);
}`, test: 'return jsx({"do":[["x","[cars(LANES[0], 0), cars(LANES[0], 1), cars(LANES[1], 1), hit({ x: 0, y: 2 }, 0), hit({ x: 2, y: 2 }, 0), hit({ x: 0, y: 5 }, 0)]"]]},["[[-160, 0, 160], [-100, 60, 220], [-90, 90, 270], true, false, false]"]);' } },
    { exercise: { task: { en: '**Step 2.** The game: arrow keys (and the buttons) move the hero field by field inside of 8 × 10; row 0 reached: `wins` + 1 and back to the start (4, 9); touched: `crashes` + 1 and back. Draw grass, road, cars with wheels, hero, and `Crossed 0, crashes 0`. `move(key)` does one step.', hi: '**Step 2.** Game: arrow keys (aur buttons) hero ko 8 × 10 mein field by field hilayein; row 0: `wins` + 1 aur start (4, 9); chhua: `crashes` + 1 aur wapas. Ghaas, road, pahiyon wali cars, hero, aur `Crossed 0, crashes 0` draw. `move(key)` ek step.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 12px; background: #1d2b1f; display: grid; justify-items: center; gap: 10px; } canvas { max-width: 100%; border-radius: 16px; } .pad { display: flex; gap: 10px; } .pad button { width: 64px; height: 50px; border: 0; border-radius: 14px; font-size: 20px; background: #8fd694; }
}
</style>
<canvas id="road" width="320" height="400" tabindex="0" aria-label="Cross the road"></canvas><div class="pad"><button data-k="ArrowLeft" aria-label="Left">◀</button><button data-k="ArrowUp" aria-label="Up">▲</button><button data-k="ArrowRight" aria-label="Right">▶</button></div>`, starter: `const canvas = document.querySelector('#road');
const c = canvas.getContext('2d');
const S = 40; // size of a field: 8 columns, 10 rows
// row, speed in px per second (negative: to the left), distance between the cars, colour
const LANES = [
  [2, 60, 160, '#e63946'],
  [3, -90, 180, '#f4a261'],
  [4, 45, 130, '#457b9d'],
  [6, -70, 150, '#9d4edd'],
  [7, 110, 220, '#2a9d8f'],
  [8, -50, 140, '#e9c46a'],
];
const hero = { x: 4, y: 9, wins: 0, crashes: 0 };
let time = 0;

function cars([, speed, distance], time) {
  const out = [];
  const first = (((speed * time) % distance) + distance) % distance;
  for (let x = first - distance; x < 320; x += distance) out.push(x);
  return out;
}
function hit({ x, y }, time) {
  const lane = LANES.find((l) => l[0] === y);
  if (!lane) return false;
  const left = x * S + 8;
  return cars(lane, time).some((car) => left < car + 56 && left + 24 > car);
}

// Step 2: write here`, solution: `const canvas = document.querySelector('#road');
const c = canvas.getContext('2d');
const S = 40; // size of a field: 8 columns, 10 rows
// row, speed in px per second (negative: to the left), distance between the cars, colour
const LANES = [
  [2, 60, 160, '#e63946'],
  [3, -90, 180, '#f4a261'],
  [4, 45, 130, '#457b9d'],
  [6, -70, 150, '#9d4edd'],
  [7, 110, 220, '#2a9d8f'],
  [8, -50, 140, '#e9c46a'],
];
const hero = { x: 4, y: 9, wins: 0, crashes: 0 };
let time = 0;

function cars([, speed, distance], time) {
  const out = [];
  const first = (((speed * time) % distance) + distance) % distance;
  for (let x = first - distance; x < 320; x += distance) out.push(x);
  return out;
}
function hit({ x, y }, time) {
  const lane = LANES.find((l) => l[0] === y);
  if (!lane) return false;
  const left = x * S + 8;
  return cars(lane, time).some((car) => left < car + 56 && left + 24 > car);
}

const home = () => Object.assign(hero, { x: 4, y: 9 });
function move(key) {
  const [dx, dy] = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  }[key] ?? [0, 0];
  hero.x = Math.min(7, Math.max(0, hero.x + dx));
  hero.y = Math.min(9, Math.max(0, hero.y + dy));
  if (hero.y === 0) {
    hero.wins++;
    home();
  }
}
function draw() {
  c.fillStyle = '#7bb661';
  c.fillRect(0, 0, 320, 400);
  c.fillStyle = '#4a4e57';
  c.fillRect(0, 2 * S, 320, 3 * S);
  c.fillRect(0, 6 * S, 320, 3 * S);
  c.fillStyle = '#fff7';
  for (const y of [3, 4, 7, 8])
    for (let x = 6; x < 320; x += 40) c.fillRect(x, y * S - 1, 20, 2);
  for (const lane of LANES) {
    for (const x of cars(lane, time)) {
      const y = lane[0] * S;
      c.fillStyle = '#1b1b1f';
      for (const w of [10, 38])
        for (const h of [4, 32]) c.fillRect(x + w, y + h, 10, 5);
      c.fillStyle = lane[3];
      c.beginPath();
      c.roundRect(x, y + 7, 56, 27, 8);
      c.fill();
      c.fillStyle = '#dff1ffcc';
      c.fillRect(x + (lane[1] > 0 ? 36 : 10), y + 11, 9, 19);
    }
  }
  const [hx, hy] = [hero.x * S + 20, hero.y * S + 20];
  c.fillStyle = '#fff3b0';
  c.beginPath();
  c.arc(hx, hy, 13, 0, 7);
  c.fill();
  c.fillStyle = '#e4572e';
  c.beginPath();
  c.moveTo(hx - 4, hy - 1);
  c.lineTo(hx + 4, hy - 1);
  c.lineTo(hx, hy + 6);
  c.fill();
  c.fillStyle = '#23211f';
  c.fillRect(hx - 6, hy - 6, 3, 3);
  c.fillRect(hx + 3, hy - 6, 3, 3);
  c.fillStyle = '#17324d';
  c.font = '700 15px system-ui';
  c.fillText(\`Crossed \${hero.wins}, crashes \${hero.crashes}\`, 10, 24);
}
addEventListener('keydown', (e) => move(e.key));
document
  .querySelector('.pad')
  .addEventListener('click', (e) => move(e.target.dataset.k));
let before = performance.now();
function loop(now) {
  time += Math.min(0.05, (now - before) / 1000);
  before = now;
  if (hit(hero, time)) {
    hero.crashes++;
    home();
  }
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`, test: `return jsx({"do":[["x","(() => { Object.assign(hero, { x: 0, y: 5 }); move('ArrowLeft'); const a = { ...hero }; Object.assign(hero, { x: 3, y: 1, wins: 0 }); document.querySelector('[data-k=\\"ArrowUp\\"]').click(); return [a.x, hero.x, hero.y, hero.wins]; })()"],["x","(() => { draw(); const p = [...c.getImageData(3, 5 * S + 20, 1, 1).data]; const r = [...c.getImageData(3, 2 * S + 2, 1, 1).data]; return [p.slice(0, 3), r[0] < 110]; })()"]]},["[0, 4, 9, 1]","[[123, 182, 97], true]"]);` } },
    { result: 5 },
    { exercise: { task: { en: `**Step 1.** \`points(x, y)\`: a dart at (x, y) from the middle (y grows downwards; the board has radius 100): up to 5: 50, up to 12: 25, over 100: 0; otherwise the number of the sector (each 18 degrees wide, 20 is centred at the top), three times from 56 to 63, twice from 93 to 100. Give \`{ text: 'T20', value: 60 }\` (\`D\` double, \`S\` single, \`Bull\`, \`25\`, \`Miss\`).`, hi: `**Step 1.** \`points(x, y)\`: beech se (x, y) par dart (y neeche badhta; board radius 100): 5 tak 50, 12 tak 25, 100 se bahar 0; warna sector ka number (har ek 18 degrees, 20 theek upar), 56–63 teen guna, 93–100 do guna. \`{ text: 'T20', value: 60 }\` do (\`D\` double, \`S\` single, \`Bull\`, \`25\`, \`Miss\`).` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 14px; background: radial-gradient(#5b4636, #2b1f17); min-height: 400px; color: #f7efe6; font: 16px/1.4 system-ui, sans-serif; display: grid; justify-items: center; align-content: start; } svg { max-width: 100%; cursor: crosshair; } #list { margin: 0; padding-left: 20px; } #say { font-size: 1.2rem; font-weight: 600; margin: 8px 0; }
}
</style>
<svg id="board" viewBox="-130 -130 260 260" width="300" role="img" aria-label="Dart board"></svg><p id="say"></p><ol id="list"></ol>`, starter: `const ORDER = [
  20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5,
]; // clockwise from the top
let rest = 101;

// Step 1: write here`, solution: `const ORDER = [
  20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5,
]; // clockwise from the top
let rest = 101;

function points(x, y) {
  const r = Math.hypot(x, y);
  if (r <= 5) return { text: 'Bull', value: 50 };
  if (r <= 12) return { text: '25', value: 25 };
  if (r > 100) return { text: 'Miss', value: 0 };
  const degrees = (Math.atan2(x, -y) * 180) / Math.PI;
  const number = ORDER[Math.floor((degrees + 369) / 18) % 20];
  const times = r >= 93 ? 2 : r >= 56 && r <= 63 ? 3 : 1;
  return { text: \`\${' SDT'[times]}\${number}\`, value: number * times };
}`, test: 'return jsx({"do":[["x","[points(0, 0), points(10, 0), points(0, -60), points(0, 95), points(80, 0), points(-30, -75), points(120, 0)]"]]},["[{ text: \\"Bull\\", value: 50 }, { text: \\"25\\", value: 25 }, { text: \\"T20\\", value: 60 }, { text: \\"D3\\", value: 6 }, { text: \\"S6\\", value: 6 }, { text: \\"S5\\", value: 5 }, { text: \\"Miss\\", value: 0 }]"]);' } },
    { exercise: { task: { en: '**Step 2.** The page: draw the board with SVG (20 sectors in two colours, the double and triple rings, the middle, the numbers outside). A click throws: a small `<circle class="dart">`; the points are subtracted from `rest` (starts with 101). `#say`: `101 left`; under 0: `Too much! Still 7 left` (nothing counts); exactly 0: `Finished with 3 darts!`. `#list` notes each throw: `T20 (60)`.', hi: '**Step 2.** Page: SVG se board (20 sectors do rangon mein, double aur triple rings, beech, bahar numbers). Click phenke: chhota `<circle class="dart">`; points `rest` (101 se) se ghatein. `#say`: `101 left`; 0 se neeche: `Too much! Still 7 left` (nahi gina); theek 0: `Finished with 3 darts!`. `#list` har throw: `T20 (60)`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 14px; background: radial-gradient(#5b4636, #2b1f17); min-height: 400px; color: #f7efe6; font: 16px/1.4 system-ui, sans-serif; display: grid; justify-items: center; align-content: start; } svg { max-width: 100%; cursor: crosshair; } #list { margin: 0; padding-left: 20px; } #say { font-size: 1.2rem; font-weight: 600; margin: 8px 0; }
}
</style>
<svg id="board" viewBox="-130 -130 260 260" width="300" role="img" aria-label="Dart board"></svg><p id="say"></p><ol id="list"></ol>`, starter: `const ORDER = [
  20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5,
]; // clockwise from the top
let rest = 101;

function points(x, y) {
  const r = Math.hypot(x, y);
  if (r <= 5) return { text: 'Bull', value: 50 };
  if (r <= 12) return { text: '25', value: 25 };
  if (r > 100) return { text: 'Miss', value: 0 };
  const degrees = (Math.atan2(x, -y) * 180) / Math.PI;
  const number = ORDER[Math.floor((degrees + 369) / 18) % 20];
  const times = r >= 93 ? 2 : r >= 56 && r <= 63 ? 3 : 1;
  return { text: \`\${' SDT'[times]}\${number}\`, value: number * times };
}

// Step 2: write here`, solution: `const ORDER = [
  20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5,
]; // clockwise from the top
let rest = 101;

function points(x, y) {
  const r = Math.hypot(x, y);
  if (r <= 5) return { text: 'Bull', value: 50 };
  if (r <= 12) return { text: '25', value: 25 };
  if (r > 100) return { text: 'Miss', value: 0 };
  const degrees = (Math.atan2(x, -y) * 180) / Math.PI;
  const number = ORDER[Math.floor((degrees + 369) / 18) % 20];
  const times = r >= 93 ? 2 : r >= 56 && r <= 63 ? 3 : 1;
  return { text: \`\${' SDT'[times]}\${number}\`, value: number * times };
}

const svg = document.querySelector('#board');
const spot = (r, deg) =>
  [
    r * Math.sin((deg * Math.PI) / 180),
    -r * Math.cos((deg * Math.PI) / 180),
  ].map((n) => n.toFixed(2));
function ring(r1, r2, i) {
  const [a, b] = [i * 18 - 9, i * 18 + 9];
  return \`M\${spot(r2, a)}A\${r2} \${r2} 0 0 1 \${spot(r2, b)}L\${spot(r1, b)}A\${r1} \${r1} 0 0 0 \${spot(r1, a)}Z\`;
}
svg.innerHTML = \`<circle r="122" fill="#111"/>\${ORDER.map((n, i) => {
  const [x, y] = spot(111, i * 18);
  const [flat, strong] =
    i % 2 ? ['#efe3c8', '#2f8f5b'] : ['#1f1d1b', '#c9363e'];
  return \`<path d="\${ring(12, 93, i)}" fill="\${flat}"/><path d="\${ring(56, 63, i)}" fill="\${strong}"/><path d="\${ring(93, 100, i)}" fill="\${strong}"/><text x="\${x}" y="\${y}" fill="#fff" font-size="12" text-anchor="middle" dominant-baseline="central">\${n}</text>\`;
}).join('')}<circle r="12" fill="#2f8f5b"/><circle r="5" fill="#c9363e"/>\`;
let darts = 0;
const say = (text) => {
  document.querySelector('#say').textContent = text;
};
function throwAt(x, y) {
  if (rest === 0) return;
  const { text, value } = points(x, y);
  darts++;
  svg.insertAdjacentHTML(
    'beforeend',
    \`<circle class="dart" cx="\${x}" cy="\${y}" r="3.5" fill="#ffd166" stroke="#000"/>\`,
  );
  const li = document.createElement('li');
  li.textContent = \`\${text} (\${value})\`;
  document.querySelector('#list').append(li);
  if (value > rest) say(\`Too much! Still \${rest} left\`);
  else {
    rest -= value;
    say(rest ? \`\${rest} left\` : \`Finished with \${darts} darts!\`);
  }
}
svg.addEventListener('click', (e) => {
  const box = svg.getBoundingClientRect();
  throwAt(
    ((e.clientX - box.left) / box.width) * 260 - 130,
    ((e.clientY - box.top) / box.height) * 260 - 130,
  );
});
say(\`\${rest} left\`);`, test: `return jsx({"do":[["x","[see('#say'), document.querySelectorAll('#board text').length]"],["click","#board"],["x","[document.querySelectorAll('.dart').length, see('#list li'), see('#say')]"],["x","(() => { throwAt(0, -60); const a = see('#say'); throwAt(0, 0); return [a, see('#say'), rest]; })()"]]},["[\\"101 left\\", 20]","[1, \\"Bull (50)\\", \\"51 left\\"]","[\\"Too much! Still 51 left\\", \\"1 left\\", 1]"]);` } },
  ],
};
