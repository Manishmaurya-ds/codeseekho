export default {
  id: 'js-gm-world',
  title: { en: 'Games with a world: maze, platforms, towers', hi: 'Duniya wale games: maze, platforms, towers' },
  blocks: [
    { exercise: { task: { en: `Write the function \`mazeMake\`. Build a maze with depth-first search on \`n × n\` cells: \`random()\` is given as a list of numbers 0–1 that is read round and round. Start at cell 0; look at the unvisited neighbours in the order up, right, down, left; take number \`floor(r × count)\`, open the wall, go on; dead end: go back. Give the opened walls as texts \`'0-1'\` (smaller cell first) in the order.

- \`mazeMake(2, [0])\` → \`["0-1", "1-3", "2-3"]\`
- \`mazeMake(3, [0.99, 0])\` → \`["0-3", "3-4", "4-7", "7-8", "5-8", "2-5", "1-2", "6-7"]\``, hi: `Function \`mazeMake\` likho. \`n × n\` cells par depth-first search se maze: \`random()\` 0–1 numbers ki list, baar baar padhi jaaye. Cell 0 se; unvisited padosi order upar, daayein, neeche, baayein; number \`floor(r × count)\` lo, deewar kholo, aage; band raasta: peeche. Khuli deewarein \`'0-1'\` (chhota pehle) order mein.

- \`mazeMake(2, [0])\` → \`["0-1", "1-3", "2-3"]\`
- \`mazeMake(3, [0.99, 0])\` → \`["0-3", "3-4", "4-7", "7-8", "5-8", "2-5", "1-2", "6-7"]\`` }, starter: `function mazeMake(n, rolls) {
  
}`, solution: `function mazeMake(n, rolls) {
  let k = 0;
  const seen = new Set([0]);
  const path = [0];
  const out = [];
  while (path.length) {
    const i = path.at(-1);
    const [x, y] = [i % n, Math.floor(i / n)];
    const near = [
      y > 0 && i - n,
      x < n - 1 && i + 1,
      y < n - 1 && i + n,
      x > 0 && i - 1,
    ].filter((v) => v !== false && !seen.has(v));
    if (!near.length) {
      path.pop();
      continue;
    }
    const next = near[Math.floor(rolls[k++ % rolls.length] * near.length)];
    out.push(\`\${Math.min(i, next)}-\${Math.max(i, next)}\`);
    seen.add(next);
    path.push(next);
  }
  return out;
}`, test: 'return jsx({"f":"mazeMake","args":["2, [0]","3, [0.99, 0]","1, [0]"]},["[\\"0-1\\", \\"1-3\\", \\"2-3\\"]","[\\"0-3\\", \\"3-4\\", \\"4-7\\", \\"7-8\\", \\"5-8\\", \\"2-5\\", \\"1-2\\", \\"6-7\\"]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`chaseStep\`. How does a monster find you? \`map\` = texts (\`#\` wall), monster and player \`[x, y]\`. Give the first step \`[x, y]\` of a shortest way (breadth-first from the **player**; among equal ones the order up, right, down, left); no way: stay.

- \`chaseStep(['.....', '.###.', '.....'], [0, 0], [4, 2])\` → \`[1, 0]\`
- \`chaseStep(['.#.', '.#.'], [0, 0], [2, 0])\` → \`[0, 0]\``, hi: `Function \`chaseStep\` likho. Monster tumhe kaise dhoondhe? \`map\` = texts (\`#\` deewar), monster aur player \`[x, y]\`. Sabse chhote raaste ka pehla step \`[x, y]\` (**player** se breadth-first; barabar mein order upar, daayein, neeche, baayein); raasta nahi: wahin.

- \`chaseStep(['.....', '.###.', '.....'], [0, 0], [4, 2])\` → \`[1, 0]\`
- \`chaseStep(['.#.', '.#.'], [0, 0], [2, 0])\` → \`[0, 0]\`` }, starter: `function chaseStep(map, [mx, my], [px, py]) {
  
}`, solution: `function chaseStep(map, [mx, my], [px, py]) {
  const far = new Map([[\`\${px},\${py}\`, 0]]);
  const list = [[px, py]];
  const near = ([x, y]) =>
    [
      [x, y - 1],
      [x + 1, y],
      [x, y + 1],
      [x - 1, y],
    ].filter(([a, b]) => map[b]?.[a] && map[b][a] !== '#');
  for (const p of list)
    for (const q of near(p))
      if (!far.has(String(q))) {
        far.set(String(q), far.get(String(p)) + 1);
        list.push(q);
      }
  const here = far.get(\`\${mx},\${my}\`);
  if (!here) return [mx, my];
  return near([mx, my]).find((q) => far.get(String(q)) === here - 1);
}`, test: `return jsx({"f":"chaseStep","args":["['.....', '.###.', '.....'], [0, 0], [4, 2]","['.#.', '.#.'], [0, 0], [2, 0]","['...'], [0, 0], [2, 0]"]},["[1, 0]","[0, 0]","[1, 0]"]);` } },
    { h: { en: 'Out of the maze', hi: 'Maze se bahar' } },
    { result: 3 },
    { exercise: { task: { en: `**Step 1.** \`open(x, y)\`: may one walk there? No walls (\`#\`), the door \`D\` only with the key. \`walk(dx, dy)\`: moves me if it is allowed; on the key: \`has = true\`; on \`E\`: \`state = 'out'\`; then the monster makes one step (**after** each of my steps) on a shortest way to me (it cannot pass the door without me having the key); if it reaches me: \`state = 'caught'\`.`, hi: `**Step 1.** \`open(x, y)\`: wahan chal sakte hain? Deewar (\`#\`) nahi, darwaza \`D\` sirf key ke saath. \`walk(dx, dy)\`: allowed ho toh hilaye; key par: \`has = true\`; \`E\` par: \`state = 'out'\`; phir monster ek step (mere **har** step ke baad) mere sabse chhote raaste par (key ke bina darwaza paar nahi); mujh tak pahunche: \`state = 'caught'\`.` }, html: `<style data-cs>
@layer base {
  html { background: #2d1b33; } body { max-width: 320px; margin: auto; padding: 12px; color: #f7e6ff; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 14px; background: #160c1a; }
}
</style>
<canvas id="c" width="300" height="220"></canvas><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const MAP = [
  '###############',
  '#P..#...K.#...#',
  '#.#.#.###.#.#.#',
  '#.#...#.....#.#',
  '#.#####.#####.#',
  '#.....#.#...#.#',
  '#####.#.#.#.#.#',
  '#.......M.#...#',
  '#.#######.###D#',
  '#...........#E#',
  '###############',
];
const find = (sign) => {
  const y = MAP.findIndex((r) => r.includes(sign));
  return [MAP[y].indexOf(sign), y];
};
const world = {
  me: find('P'),
  monster: find('M'),
  key: find('K'),
  has: false,
  state: 'play',
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const MAP = [
  '###############',
  '#P..#...K.#...#',
  '#.#.#.###.#.#.#',
  '#.#...#.....#.#',
  '#.#####.#####.#',
  '#.....#.#...#.#',
  '#####.#.#.#.#.#',
  '#.......M.#...#',
  '#.#######.###D#',
  '#...........#E#',
  '###############',
];
const find = (sign) => {
  const y = MAP.findIndex((r) => r.includes(sign));
  return [MAP[y].indexOf(sign), y];
};
const world = {
  me: find('P'),
  monster: find('M'),
  key: find('K'),
  has: false,
  state: 'play',
};

function open(x, y) {
  const t = MAP[y][x];
  return t !== '#' && (t !== 'D' || world.has);
}
const near = ([x, y]) =>
  [
    [x, y - 1],
    [x + 1, y],
    [x, y + 1],
    [x - 1, y],
  ].filter(([a, b]) => open(a, b));
function hunt() {
  const far = new Map([[String(world.me), 0]]);
  const list = [world.me];
  for (const p of list) {
    for (const q of near(p)) {
      if (far.has(String(q))) continue;
      far.set(String(q), far.get(String(p)) + 1);
      list.push(q);
    }
  }
  const here = far.get(String(world.monster));
  if (here)
    world.monster = near(world.monster).find(
      (q) => far.get(String(q)) === here - 1,
    );
}
function walk(dx, dy) {
  const [x, y] = [world.me[0] + dx, world.me[1] + dy];
  if (world.state !== 'play' || !open(x, y)) return;
  world.me = [x, y];
  if (String(world.key) === \`\${x},\${y}\`) world.has = true;
  if (MAP[y][x] === 'E') world.state = 'out';
  else {
    if (String(world.monster) !== String(world.me)) hunt();
    if (String(world.monster) === String(world.me)) world.state = 'caught';
  }
}`, test: `return jsx({"do":[["x","(() => { const r = [open(0, 0), open(13, 8)]; walk(-1, 0); r.push([...world.me]); walk(1, 0); r.push([...world.me], [...world.monster]); Object.assign(world, { me: [8, 2 - 1 + 0], monster: [1, 9], has: false }); world.me = [7, 1]; walk(1, 0); r.push(world.has, open(13, 8)); return r; })()"],["x","(() => { Object.assign(world, { me: [3, 9], monster: [5, 9], state: 'play' }); walk(1, 0); const a = world.state; Object.assign(world, { me: [13, 8], monster: [1, 1], has: true, state: 'play' }); walk(0, 1); return [a, world.state]; })()"]]},["[false, false, [1, 1], [2, 1], [7, 7], true, true]","[\\"caught\\", \\"out\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** Drawing with tiles of 20 px: walls, the door (gone as soon as you have the key), the key, `E` as a light field, you 🙂 and the monster 👻 — but only what is at most 3 fields away from you (`Math.hypot` ≤ 3.2) is visible, the rest stays dark. Arrow keys walk. `#info`: `Find the key`, `Now to the door!`, `You are out!`, `Caught!`.', hi: '**Step 2.** 20 px tiles se draw: deewarein, darwaza (key milte hi gayab), key, `E` roshan field, tum 🙂 aur monster 👻 — par sirf wahi jo tumse max 3 fields door (`Math.hypot` ≤ 3.2) dikhe, baaki andhera. Arrow keys chalayein. `#info`: `Find the key`, `Now to the door!`, `You are out!`, `Caught!`.' }, html: `<style data-cs>
@layer base {
  html { background: #2d1b33; } body { max-width: 320px; margin: auto; padding: 12px; color: #f7e6ff; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 14px; background: #160c1a; }
}
</style>
<canvas id="c" width="300" height="220"></canvas><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const MAP = [
  '###############',
  '#P..#...K.#...#',
  '#.#.#.###.#.#.#',
  '#.#...#.....#.#',
  '#.#####.#####.#',
  '#.....#.#...#.#',
  '#####.#.#.#.#.#',
  '#.......M.#...#',
  '#.#######.###D#',
  '#...........#E#',
  '###############',
];
const find = (sign) => {
  const y = MAP.findIndex((r) => r.includes(sign));
  return [MAP[y].indexOf(sign), y];
};
const world = {
  me: find('P'),
  monster: find('M'),
  key: find('K'),
  has: false,
  state: 'play',
};

function open(x, y) {
  const t = MAP[y][x];
  return t !== '#' && (t !== 'D' || world.has);
}
const near = ([x, y]) =>
  [
    [x, y - 1],
    [x + 1, y],
    [x, y + 1],
    [x - 1, y],
  ].filter(([a, b]) => open(a, b));
function hunt() {
  const far = new Map([[String(world.me), 0]]);
  const list = [world.me];
  for (const p of list) {
    for (const q of near(p)) {
      if (far.has(String(q))) continue;
      far.set(String(q), far.get(String(p)) + 1);
      list.push(q);
    }
  }
  const here = far.get(String(world.monster));
  if (here)
    world.monster = near(world.monster).find(
      (q) => far.get(String(q)) === here - 1,
    );
}
function walk(dx, dy) {
  const [x, y] = [world.me[0] + dx, world.me[1] + dy];
  if (world.state !== 'play' || !open(x, y)) return;
  world.me = [x, y];
  if (String(world.key) === \`\${x},\${y}\`) world.has = true;
  if (MAP[y][x] === 'E') world.state = 'out';
  else {
    if (String(world.monster) !== String(world.me)) hunt();
    if (String(world.monster) === String(world.me)) world.state = 'caught';
  }
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const MAP = [
  '###############',
  '#P..#...K.#...#',
  '#.#.#.###.#.#.#',
  '#.#...#.....#.#',
  '#.#####.#####.#',
  '#.....#.#...#.#',
  '#####.#.#.#.#.#',
  '#.......M.#...#',
  '#.#######.###D#',
  '#...........#E#',
  '###############',
];
const find = (sign) => {
  const y = MAP.findIndex((r) => r.includes(sign));
  return [MAP[y].indexOf(sign), y];
};
const world = {
  me: find('P'),
  monster: find('M'),
  key: find('K'),
  has: false,
  state: 'play',
};

function open(x, y) {
  const t = MAP[y][x];
  return t !== '#' && (t !== 'D' || world.has);
}
const near = ([x, y]) =>
  [
    [x, y - 1],
    [x + 1, y],
    [x, y + 1],
    [x - 1, y],
  ].filter(([a, b]) => open(a, b));
function hunt() {
  const far = new Map([[String(world.me), 0]]);
  const list = [world.me];
  for (const p of list) {
    for (const q of near(p)) {
      if (far.has(String(q))) continue;
      far.set(String(q), far.get(String(p)) + 1);
      list.push(q);
    }
  }
  const here = far.get(String(world.monster));
  if (here)
    world.monster = near(world.monster).find(
      (q) => far.get(String(q)) === here - 1,
    );
}
function walk(dx, dy) {
  const [x, y] = [world.me[0] + dx, world.me[1] + dy];
  if (world.state !== 'play' || !open(x, y)) return;
  world.me = [x, y];
  if (String(world.key) === \`\${x},\${y}\`) world.has = true;
  if (MAP[y][x] === 'E') world.state = 'out';
  else {
    if (String(world.monster) !== String(world.me)) hunt();
    if (String(world.monster) === String(world.me)) world.state = 'caught';
  }
}

function draw() {
  c.clearRect(0, 0, 300, 220);
  const { me, monster, key, has, state } = world;
  const sees = ([x, y]) => Math.hypot(x - me[0], y - me[1]) <= 3.2;
  c.font = '16px system-ui';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const text = (sign, [x, y]) =>
    sees([x, y]) && c.fillText(sign, x * 20 + 10, y * 20 + 11);
  MAP.forEach((row, y) => {
    [...row].forEach((t, x) => {
      if (!sees([x, y])) return;
      c.fillStyle =
        t === '#'
          ? '#8e5ea2'
          : t === 'D' && !has
            ? '#d4a017'
            : t === 'E'
              ? '#5eead4'
              : '#33203b';
      c.fillRect(x * 20, y * 20, 20, 20);
    });
  });
  if (!has) text('🔑', key);
  text('👻', monster);
  text('🙂', me);
  $('#info').textContent = {
    out: 'You are out!',
    caught: 'Caught!',
    play: has ? 'Now to the door!' : 'Find the key',
  }[state];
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
  walk(...way);
  draw();
});
draw();`, test: `return jsx({"do":[["x","[see('#info'), c.getImageData(50, 30, 1, 1).data[3] > 0, c.getImageData(250, 200, 1, 1).data[3] > 0]"],["key","page","ArrowDown"],["x","[world.me, world.monster]"],["x","(() => { world.me = [7, 1]; world.monster = [1, 9]; document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true })); return see('#info'); })()"]]},["[\\"Find the key\\", true, false]","[[1, 2], [7, 7]]","\\"Now to the door!\\""]);` } },
    { h: { en: 'Platforms', hi: 'Platforms' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `solid(x, y)`: is the px point in a `#` tile? (Left and right of the level: yes, above and below: no.) `step(m, k, dt)`: `dx` = −110, 110 or 0; `up` on the ground: `dy = −330`; gravity 900 px/s². **First sideways, then up and down**: after each part, if one of the corners is solid, put him exactly at the edge of the tile and set this speed to 0; coming down onto a tile: `ground = true`. That separation is the secret of all platform games. Give the new object.', hi: '**Step 1.** `solid(x, y)`: px point `#` tile mein? (Level ke baayein-daayein: haan, upar-neeche: nahi.) `step(m, k, dt)`: `dx` = −110, 110 ya 0; zameen par `up`: `dy = −330`; gravity 900 px/s². **Pehle side, phir upar-neeche**: har hisse ke baad koi kona solid ho toh tile ke kinare par exact rakho aur wo speed 0; neeche aate tile par: `ground = true`. Yahi alag karna saare platform games ka raaz hai. Naya object do.' }, html: `<style data-cs>
@layer base {
  html { background: #cdeffd; } body { max-width: 340px; margin: auto; padding: 12px; color: #14404f; font-family: ui-rounded, system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: linear-gradient(#9bdcf5, #f1fbff); } button { width: 74px; height: 52px; border: 0; border-radius: 14px; background: #14404f; color: white; font-size: 20px; touch-action: none; }
}
</style>
<canvas id="c" width="320" height="200"></canvas><p id="info"></p><button data-k="left">◀</button> <button data-k="up">▲</button> <button data-k="right">▶</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const T = 20;
const LEVEL = [
  '........................',
  '........................',
  '..............o.........',
  '.............###........',
  '........o..............o',
  '......####.........####.',
  '..............o.........',
  '...o........####........',
  '..................o.....',
  '###########..###########',
];
const keys = {};
let man = { x: 30, y: 160, dx: 0, dy: 0, ground: false }; // 14 × 18 px, x and y = upper left corner
let coins = LEVEL.flatMap((r, y) =>
  [...r].flatMap((t, x) => (t === 'o' ? [[x, y]] : [])),
);
let falls = 0;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const T = 20;
const LEVEL = [
  '........................',
  '........................',
  '..............o.........',
  '.............###........',
  '........o..............o',
  '......####.........####.',
  '..............o.........',
  '...o........####........',
  '..................o.....',
  '###########..###########',
];
const keys = {};
let man = { x: 30, y: 160, dx: 0, dy: 0, ground: false }; // 14 × 18 px, x and y = upper left corner
let coins = LEVEL.flatMap((r, y) =>
  [...r].flatMap((t, x) => (t === 'o' ? [[x, y]] : [])),
);
let falls = 0;

function solid(x, y) {
  const [a, b] = [Math.floor(x / T), Math.floor(y / T)];
  if (a < 0 || a >= LEVEL[0].length) return true;
  return LEVEL[b]?.[a] === '#';
}
function step(m, k, dt) {
  const n = { ...m, dx: k.left ? -110 : k.right ? 110 : 0 };
  if (k.up && n.ground) n.dy = -330;
  n.dy += 900 * dt;
  n.ground = false;
  const blocked = () =>
    [0, 13.99].some((a) =>
      [0, 9, 17.99].some((b) => solid(n.x + a, n.y + b)),
    );
  n.x += n.dx * dt;
  if (blocked()) {
    n.x =
      n.dx > 0
        ? Math.floor((n.x + 13.99) / T) * T - 14
        : (Math.floor(n.x / T) + 1) * T;
    n.dx = 0;
  }
  n.y += n.dy * dt;
  if (blocked()) {
    n.ground = n.dy > 0;
    n.y =
      n.dy > 0
        ? Math.floor((n.y + 17.99) / T) * T - 18
        : (Math.floor(n.y / T) + 1) * T;
    n.dy = 0;
  }
  return n;
}`, test: 'return jsx({"do":[["x","(() => { let m = { x: 30, y: 160, dx: 0, dy: 0, ground: false }; for (let i = 0; i < 10; i++) m = step(m, {}, 0.02); const r = [m.y, m.ground, m.dy]; m = step(m, { up: true }, 0.02); r.push(Math.round(m.dy), m.ground); for (let i = 0; i < 60; i++) m = step(m, { left: true }, 0.02); return [...r, m.x, m.ground, solid(5, 185), solid(-1, 0), solid(225, 185)]; })()"]]},["[162, true, 0, -312, false, 0, true, true, true, false]"]);' } },
    { exercise: { task: { en: '**Step 2.** The game: loop (dt at most 0.02), coins are taken when his middle is within 14 px of the middle of the coin; below the picture (y > 220) he begins again at the start and `falls` counts. The camera follows: draw everything moved by `cam = max(0, min(level width − 320, x − 150))`. `#info`: `2 of 6 coins`, at the end `All coins! 1 falls`. Keys like in the moon lander (arrows, buttons).', hi: '**Step 2.** Game: loop (dt max 0.02), coin tab milta hai jab uska beech coin ke beech ke 14 px mein; tasveer ke neeche (y > 220) shuru se aur `falls` gine. Camera saath chale: sab `cam = max(0, min(level width − 320, x − 150))` khiska ke draw. `#info`: `2 of 6 coins`, ant mein `All coins! 1 falls`. Keys moon lander jaisi (arrows, buttons).' }, html: `<style data-cs>
@layer base {
  html { background: #cdeffd; } body { max-width: 340px; margin: auto; padding: 12px; color: #14404f; font-family: ui-rounded, system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 16px; background: linear-gradient(#9bdcf5, #f1fbff); } button { width: 74px; height: 52px; border: 0; border-radius: 14px; background: #14404f; color: white; font-size: 20px; touch-action: none; }
}
</style>
<canvas id="c" width="320" height="200"></canvas><p id="info"></p><button data-k="left">◀</button> <button data-k="up">▲</button> <button data-k="right">▶</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const T = 20;
const LEVEL = [
  '........................',
  '........................',
  '..............o.........',
  '.............###........',
  '........o..............o',
  '......####.........####.',
  '..............o.........',
  '...o........####........',
  '..................o.....',
  '###########..###########',
];
const keys = {};
let man = { x: 30, y: 160, dx: 0, dy: 0, ground: false }; // 14 × 18 px, x and y = upper left corner
let coins = LEVEL.flatMap((r, y) =>
  [...r].flatMap((t, x) => (t === 'o' ? [[x, y]] : [])),
);
let falls = 0;

function solid(x, y) {
  const [a, b] = [Math.floor(x / T), Math.floor(y / T)];
  if (a < 0 || a >= LEVEL[0].length) return true;
  return LEVEL[b]?.[a] === '#';
}
function step(m, k, dt) {
  const n = { ...m, dx: k.left ? -110 : k.right ? 110 : 0 };
  if (k.up && n.ground) n.dy = -330;
  n.dy += 900 * dt;
  n.ground = false;
  const blocked = () =>
    [0, 13.99].some((a) =>
      [0, 9, 17.99].some((b) => solid(n.x + a, n.y + b)),
    );
  n.x += n.dx * dt;
  if (blocked()) {
    n.x =
      n.dx > 0
        ? Math.floor((n.x + 13.99) / T) * T - 14
        : (Math.floor(n.x / T) + 1) * T;
    n.dx = 0;
  }
  n.y += n.dy * dt;
  if (blocked()) {
    n.ground = n.dy > 0;
    n.y =
      n.dy > 0
        ? Math.floor((n.y + 17.99) / T) * T - 18
        : (Math.floor(n.y / T) + 1) * T;
    n.dy = 0;
  }
  return n;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const T = 20;
const LEVEL = [
  '........................',
  '........................',
  '..............o.........',
  '.............###........',
  '........o..............o',
  '......####.........####.',
  '..............o.........',
  '...o........####........',
  '..................o.....',
  '###########..###########',
];
const keys = {};
let man = { x: 30, y: 160, dx: 0, dy: 0, ground: false }; // 14 × 18 px, x and y = upper left corner
let coins = LEVEL.flatMap((r, y) =>
  [...r].flatMap((t, x) => (t === 'o' ? [[x, y]] : [])),
);
let falls = 0;

function solid(x, y) {
  const [a, b] = [Math.floor(x / T), Math.floor(y / T)];
  if (a < 0 || a >= LEVEL[0].length) return true;
  return LEVEL[b]?.[a] === '#';
}
function step(m, k, dt) {
  const n = { ...m, dx: k.left ? -110 : k.right ? 110 : 0 };
  if (k.up && n.ground) n.dy = -330;
  n.dy += 900 * dt;
  n.ground = false;
  const blocked = () =>
    [0, 13.99].some((a) =>
      [0, 9, 17.99].some((b) => solid(n.x + a, n.y + b)),
    );
  n.x += n.dx * dt;
  if (blocked()) {
    n.x =
      n.dx > 0
        ? Math.floor((n.x + 13.99) / T) * T - 14
        : (Math.floor(n.x / T) + 1) * T;
    n.dx = 0;
  }
  n.y += n.dy * dt;
  if (blocked()) {
    n.ground = n.dy > 0;
    n.y =
      n.dy > 0
        ? Math.floor((n.y + 17.99) / T) * T - 18
        : (Math.floor(n.y / T) + 1) * T;
    n.dy = 0;
  }
  return n;
}

const all = coins.length;
function take() {
  coins = coins.filter(
    ([x, y]) =>
      Math.hypot(x * T + 10 - man.x - 7, y * T + 10 - man.y - 9) >= 14,
  );
}
function draw() {
  const cam = Math.max(0, Math.min(LEVEL[0].length * T - 320, man.x - 150));
  c.clearRect(0, 0, 320, 200);
  c.save();
  c.translate(-cam, 0);
  LEVEL.forEach((row, y) => {
    [...row].forEach((t, x) => {
      if (t !== '#') return;
      c.fillStyle = '#7a4b2a';
      c.fillRect(x * T, y * T, T, T);
      c.fillStyle = '#58a743';
      c.fillRect(x * T, y * T, T, 6);
    });
  });
  c.fillStyle = '#ffb703';
  for (const [x, y] of coins) {
    c.beginPath();
    c.arc(x * T + 10, y * T + 10, 6, 0, 7);
    c.fill();
  }
  c.fillStyle = '#d62828';
  c.fillRect(man.x, man.y, 14, 18);
  c.fillStyle = '#ffe0c2';
  c.fillRect(man.x + 2, man.y + 2, 10, 6);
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
  man = step(man, keys, Math.min(0.02, (now - (last ?? now)) / 1000));
  last = now;
  if (man.y > 220) {
    falls++;
    man = { x: 30, y: 160, dx: 0, dy: 0, ground: false };
  }
  take();
  draw();
  $('#info').textContent = coins.length
    ? \`\${all - coins.length} of \${all} coins\`
    : \`All coins! \${falls} falls\`;
  if (coins.length) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`, test: `return jsx({"do":[["wait","150"],["x","[see('#info'), man.ground]"],["x","(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); man = { ...man, x: 62, y: 142, dy: 0 }; await wait(60); const a = see('#info'); man = { ...man, x: 230, y: 230 }; await wait(60); const b = [falls, Math.round(man.x)]; coins = [[2, 8]]; await wait(80); return [a, ...b, see('#info')]; })()"]]},["[\\"0 of 6 coins\\", true]","[\\"1 of 6 coins\\", 1, 30, \\"All coins! 1 falls\\"]"]);` } },
    { h: { en: 'Towers against bugs', hi: 'Towers versus bugs' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** `at(way)`: the place `[x, y]` after `way` px along `PATH` (straight pieces); at the end or beyond: `null`. `canBuild(x, y)`: money at least 50, at least 26 px away from the path (distance to each piece) and at least 28 px from other towers.', hi: '**Step 1.** `at(way)`: `PATH` par `way` px ke baad ki jagah `[x, y]` (seedhe tukde); ant ya aage: `null`. `canBuild(x, y)`: money kam se kam 50, raaste se kam se kam 26 px door (har tukde se doori) aur doosre towers se 28 px.' }, html: `<style data-cs>
@layer base {
  html { background: #1c2b1e; } body { max-width: 320px; margin: auto; padding: 12px; color: #e4f5dc; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 14px; background: #6f9e58; } button { padding: 12px 24px; border: 0; border-radius: 12px; background: #ffd166; font: inherit; font-weight: 700; } button:disabled { opacity: .4; }
}
</style>
<canvas id="c" width="300" height="220"></canvas><p id="info"></p><button id="go">Next wave</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PATH = [
  [0, 60],
  [120, 60],
  [120, 160],
  [240, 160],
  [240, 40],
  [300, 40],
];
let towers = [];
let bugs = [];
let money = 100;
let lives = 5;
let wave = 0;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PATH = [
  [0, 60],
  [120, 60],
  [120, 160],
  [240, 160],
  [240, 40],
  [300, 40],
];
let towers = [];
let bugs = [];
let money = 100;
let lives = 5;
let wave = 0;

function at(way) {
  let left = way;
  for (let i = 1; i < PATH.length; i++) {
    const [a, b] = [PATH[i - 1], PATH[i]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (left < long)
      return [
        a[0] + ((b[0] - a[0]) * left) / long,
        a[1] + ((b[1] - a[1]) * left) / long,
      ];
    left -= long;
  }
  return null;
}
function canBuild(x, y) {
  if (money < 50) return false;
  for (let i = 1; i < PATH.length; i++) {
    const [[ax, ay], [bx, by]] = [PATH[i - 1], PATH[i]];
    const px = Math.max(Math.min(ax, bx), Math.min(Math.max(ax, bx), x));
    const py = Math.max(Math.min(ay, by), Math.min(Math.max(ay, by), y));
    if (Math.hypot(x - px, y - py) < 26) return false;
  }
  return towers.every((t) => Math.hypot(t.x - x, t.y - y) >= 28);
}`, test: 'return jsx({"do":[["x","[at(0), at(150), at(230), at(520), at(9999), canBuild(60, 20), canBuild(60, 40), canBuild(180, 100)]"]]},["[[0, 60], [120, 90], [130, 160], null, null, true, false, true]"]);' } },
    { exercise: { task: { en: '**Step 2.** `step(dt)`: bugs `{ way, life, wait }` first wait, then run 40 px/s; who gets through costs a life and disappears. Each tower `{ x, y, wait }` shoots at the bug **furthest ahead** within 70 px, when its `wait` is over (then 0.5 s again): `life` − 1; dead: +10 money. For the picture `beams` (a new list in each step) holds `[tower x, y, bug x, y]`.', hi: '**Step 2.** `step(dt)`: bugs `{ way, life, wait }` pehle ruke, phir 40 px/s; jo paar ho jaaye ek life le aur gayab. Har tower `{ x, y, wait }` 70 px ke andar **sabse aage** wale bug par shoot kare jab `wait` khatam (phir 0.5 s): `life` − 1; mara: +10 money. Tasveer ke liye `beams` (har step nayi list) mein `[tower x, y, bug x, y]`.' }, html: `<style data-cs>
@layer base {
  html { background: #1c2b1e; } body { max-width: 320px; margin: auto; padding: 12px; color: #e4f5dc; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 14px; background: #6f9e58; } button { padding: 12px 24px; border: 0; border-radius: 12px; background: #ffd166; font: inherit; font-weight: 700; } button:disabled { opacity: .4; }
}
</style>
<canvas id="c" width="300" height="220"></canvas><p id="info"></p><button id="go">Next wave</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PATH = [
  [0, 60],
  [120, 60],
  [120, 160],
  [240, 160],
  [240, 40],
  [300, 40],
];
let towers = [];
let bugs = [];
let money = 100;
let lives = 5;
let wave = 0;

function at(way) {
  let left = way;
  for (let i = 1; i < PATH.length; i++) {
    const [a, b] = [PATH[i - 1], PATH[i]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (left < long)
      return [
        a[0] + ((b[0] - a[0]) * left) / long,
        a[1] + ((b[1] - a[1]) * left) / long,
      ];
    left -= long;
  }
  return null;
}
function canBuild(x, y) {
  if (money < 50) return false;
  for (let i = 1; i < PATH.length; i++) {
    const [[ax, ay], [bx, by]] = [PATH[i - 1], PATH[i]];
    const px = Math.max(Math.min(ax, bx), Math.min(Math.max(ax, bx), x));
    const py = Math.max(Math.min(ay, by), Math.min(Math.max(ay, by), y));
    if (Math.hypot(x - px, y - py) < 26) return false;
  }
  return towers.every((t) => Math.hypot(t.x - x, t.y - y) >= 28);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PATH = [
  [0, 60],
  [120, 60],
  [120, 160],
  [240, 160],
  [240, 40],
  [300, 40],
];
let towers = [];
let bugs = [];
let money = 100;
let lives = 5;
let wave = 0;

function at(way) {
  let left = way;
  for (let i = 1; i < PATH.length; i++) {
    const [a, b] = [PATH[i - 1], PATH[i]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (left < long)
      return [
        a[0] + ((b[0] - a[0]) * left) / long,
        a[1] + ((b[1] - a[1]) * left) / long,
      ];
    left -= long;
  }
  return null;
}
function canBuild(x, y) {
  if (money < 50) return false;
  for (let i = 1; i < PATH.length; i++) {
    const [[ax, ay], [bx, by]] = [PATH[i - 1], PATH[i]];
    const px = Math.max(Math.min(ax, bx), Math.min(Math.max(ax, bx), x));
    const py = Math.max(Math.min(ay, by), Math.min(Math.max(ay, by), y));
    if (Math.hypot(x - px, y - py) < 26) return false;
  }
  return towers.every((t) => Math.hypot(t.x - x, t.y - y) >= 28);
}

let beams = [];
function step(dt) {
  beams = [];
  for (const b of bugs) {
    if (b.wait > 0) b.wait -= dt;
    else b.way += 40 * dt;
  }
  bugs = bugs.filter((b) => {
    if (at(b.way)) return true;
    lives--;
    return false;
  });
  for (const t of towers) {
    t.wait -= dt;
    if (t.wait > 0) continue;
    const near = bugs
      .filter((b) => b.wait <= 0 && b.life > 0)
      .map((b) => [b, at(b.way)])
      .filter(([, [x, y]]) => Math.hypot(x - t.x, y - t.y) <= 70)
      .sort((p, q) => q[0].way - p[0].way);
    if (!near.length) continue;
    const [target, [x, y]] = near[0];
    target.life--;
    t.wait = 0.5;
    beams.push([t.x, t.y, x, y]);
  }
  const dead = bugs.filter((b) => b.life <= 0).length;
  money += dead * 10;
  bugs = bugs.filter((b) => b.life > 0);
}`, test: 'return jsx({"do":[["x","(() => { towers = [{ x: 60, y: 20, wait: 0 }]; bugs = [{ way: 40, life: 2, wait: 0 }, { way: 70, life: 1, wait: 0 }, { way: 519, life: 9, wait: 0 }, { way: 0, life: 1, wait: 5 }]; step(0.1); const r = [bugs.length, money, lives, beams.length, bugs[0].way]; step(0.1); r.push(beams.length); step(0.45); r.push(bugs[0].life); return r; })()"]]},["[2, 110, 4, 1, 44, 0, 1]"]);' } },
    { exercise: { task: { en: '**Step 3.** The game: a click builds a tower (50 money, −50). `#go` sends a wave: `4 + wave × 2` bugs, 0.6 s apart, with `2 + wave` lives (wave counts from 1); it is `disabled` while bugs are there. Drawing: path, towers, bugs with a life bar, beams. `#info`: `Money 100, lives 5, wave 0`; without lives `The bugs win in wave 3`. Loop with dt at most 0.03.', hi: '**Step 3.** Game: click tower banaye (50 money, −50). `#go` wave bheje: `4 + wave × 2` bugs, 0.6 s ke gap, `2 + wave` lives (wave 1 se); bugs hote hue `disabled`. Draw: raasta, towers, life bar wale bugs, beams. `#info`: `Money 100, lives 5, wave 0`; lives khatam `The bugs win in wave 3`. Loop dt max 0.03.' }, html: `<style data-cs>
@layer base {
  html { background: #1c2b1e; } body { max-width: 320px; margin: auto; padding: 12px; color: #e4f5dc; font-family: system-ui, sans-serif; text-align: center; } canvas { width: 100%; border-radius: 14px; background: #6f9e58; } button { padding: 12px 24px; border: 0; border-radius: 12px; background: #ffd166; font: inherit; font-weight: 700; } button:disabled { opacity: .4; }
}
</style>
<canvas id="c" width="300" height="220"></canvas><p id="info"></p><button id="go">Next wave</button>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PATH = [
  [0, 60],
  [120, 60],
  [120, 160],
  [240, 160],
  [240, 40],
  [300, 40],
];
let towers = [];
let bugs = [];
let money = 100;
let lives = 5;
let wave = 0;

function at(way) {
  let left = way;
  for (let i = 1; i < PATH.length; i++) {
    const [a, b] = [PATH[i - 1], PATH[i]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (left < long)
      return [
        a[0] + ((b[0] - a[0]) * left) / long,
        a[1] + ((b[1] - a[1]) * left) / long,
      ];
    left -= long;
  }
  return null;
}
function canBuild(x, y) {
  if (money < 50) return false;
  for (let i = 1; i < PATH.length; i++) {
    const [[ax, ay], [bx, by]] = [PATH[i - 1], PATH[i]];
    const px = Math.max(Math.min(ax, bx), Math.min(Math.max(ax, bx), x));
    const py = Math.max(Math.min(ay, by), Math.min(Math.max(ay, by), y));
    if (Math.hypot(x - px, y - py) < 26) return false;
  }
  return towers.every((t) => Math.hypot(t.x - x, t.y - y) >= 28);
}

let beams = [];
function step(dt) {
  beams = [];
  for (const b of bugs) {
    if (b.wait > 0) b.wait -= dt;
    else b.way += 40 * dt;
  }
  bugs = bugs.filter((b) => {
    if (at(b.way)) return true;
    lives--;
    return false;
  });
  for (const t of towers) {
    t.wait -= dt;
    if (t.wait > 0) continue;
    const near = bugs
      .filter((b) => b.wait <= 0 && b.life > 0)
      .map((b) => [b, at(b.way)])
      .filter(([, [x, y]]) => Math.hypot(x - t.x, y - t.y) <= 70)
      .sort((p, q) => q[0].way - p[0].way);
    if (!near.length) continue;
    const [target, [x, y]] = near[0];
    target.life--;
    t.wait = 0.5;
    beams.push([t.x, t.y, x, y]);
  }
  const dead = bugs.filter((b) => b.life <= 0).length;
  money += dead * 10;
  bugs = bugs.filter((b) => b.life > 0);
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const PATH = [
  [0, 60],
  [120, 60],
  [120, 160],
  [240, 160],
  [240, 40],
  [300, 40],
];
let towers = [];
let bugs = [];
let money = 100;
let lives = 5;
let wave = 0;

function at(way) {
  let left = way;
  for (let i = 1; i < PATH.length; i++) {
    const [a, b] = [PATH[i - 1], PATH[i]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (left < long)
      return [
        a[0] + ((b[0] - a[0]) * left) / long,
        a[1] + ((b[1] - a[1]) * left) / long,
      ];
    left -= long;
  }
  return null;
}
function canBuild(x, y) {
  if (money < 50) return false;
  for (let i = 1; i < PATH.length; i++) {
    const [[ax, ay], [bx, by]] = [PATH[i - 1], PATH[i]];
    const px = Math.max(Math.min(ax, bx), Math.min(Math.max(ax, bx), x));
    const py = Math.max(Math.min(ay, by), Math.min(Math.max(ay, by), y));
    if (Math.hypot(x - px, y - py) < 26) return false;
  }
  return towers.every((t) => Math.hypot(t.x - x, t.y - y) >= 28);
}

let beams = [];
function step(dt) {
  beams = [];
  for (const b of bugs) {
    if (b.wait > 0) b.wait -= dt;
    else b.way += 40 * dt;
  }
  bugs = bugs.filter((b) => {
    if (at(b.way)) return true;
    lives--;
    return false;
  });
  for (const t of towers) {
    t.wait -= dt;
    if (t.wait > 0) continue;
    const near = bugs
      .filter((b) => b.wait <= 0 && b.life > 0)
      .map((b) => [b, at(b.way)])
      .filter(([, [x, y]]) => Math.hypot(x - t.x, y - t.y) <= 70)
      .sort((p, q) => q[0].way - p[0].way);
    if (!near.length) continue;
    const [target, [x, y]] = near[0];
    target.life--;
    t.wait = 0.5;
    beams.push([t.x, t.y, x, y]);
  }
  const dead = bugs.filter((b) => b.life <= 0).length;
  money += dead * 10;
  bugs = bugs.filter((b) => b.life > 0);
}

$('#c').addEventListener('click', (event) => {
  const box = $('#c').getBoundingClientRect();
  const x = ((event.clientX - box.left) / box.width) * 300;
  const y = ((event.clientY - box.top) / box.height) * 220;
  if (!canBuild(x, y)) return;
  money -= 50;
  towers.push({ x, y, wait: 0 });
});
$('#go').addEventListener('click', () => {
  wave++;
  bugs = Array.from({ length: 4 + wave * 2 }, (_, i) => ({
    way: 0,
    life: 2 + wave,
    wait: i * 0.6,
  }));
});
function draw() {
  c.clearRect(0, 0, 300, 220);
  c.strokeStyle = '#d8c290';
  c.lineWidth = 24;
  c.lineJoin = 'round';
  c.beginPath();
  for (const p of PATH) c.lineTo(...p);
  c.stroke();
  for (const t of towers) {
    c.fillStyle = '#3d405b';
    c.beginPath();
    c.arc(t.x, t.y, 12, 0, 7);
    c.fill();
  }
  for (const b of bugs) {
    if (b.wait > 0) continue;
    const [x, y] = at(b.way);
    c.fillStyle = '#9d0208';
    c.beginPath();
    c.arc(x, y, 7, 0, 7);
    c.fill();
    c.fillStyle = 'white';
    c.fillRect(x - 8, y - 14, (16 * b.life) / (2 + wave), 3);
  }
  c.strokeStyle = '#ffd166';
  c.lineWidth = 2;
  for (const [a, b, x, y] of beams) {
    c.beginPath();
    c.moveTo(a, b);
    c.lineTo(x, y);
    c.stroke();
  }
}
let last = null;
function frame(now) {
  step(Math.min(0.03, (now - (last ?? now)) / 1000));
  last = now;
  draw();
  $('#go').disabled = bugs.length > 0;
  $('#info').textContent =
    lives > 0
      ? \`Money \${money}, lives \${lives}, wave \${wave}\`
      : \`The bugs win in wave \${wave}\`;
  if (lives > 0) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`, test: `return jsx({"do":[["wait","60"],["x","[see('#info'), document.querySelector('#go').disabled]"],["x","(async () => { const e = document.querySelector('#c'); const b = e.getBoundingClientRect(); const tap = (x, y) => e.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: b.left + (x / 300) * b.width, clientY: b.top + (y / 220) * b.height })); tap(60, 60); tap(60, 20); tap(65, 22); tap(180, 100); tap(20, 200); document.querySelector('#go').click(); await new Promise((r) => setTimeout(r, 80)); return [see('#info'), towers.length, bugs.length, document.querySelector('#go').disabled]; })()"],["x","(async () => { lives = 1; bugs = [{ way: 519.5, life: 9, wait: 0 }]; await new Promise((r) => setTimeout(r, 120)); return see('#info'); })()"]]},["[\\"Money 100, lives 5, wave 0\\", false]","[\\"Money 0, lives 5, wave 1\\", 2, 6, true]","\\"The bugs win in wave 1\\""]);` } },
  ],
};
