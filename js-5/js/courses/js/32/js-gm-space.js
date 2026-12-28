export default {
  id: 'js-gm-space',
  title: { en: 'Action games 4: space and shooting', hi: 'Action games 4: space aur shooting' },
  blocks: [
    { h: { en: 'Defend the planet', hi: 'Planet bachao' } },
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** \`march(dt)\`: all foes move sideways with \`20 + (24 − number) × 4\` px per second in the direction \`side\`; if one would come nearer than 14 px to an edge, all go 10 px down instead and \`side\` turns. A foe below y 280: \`over = 'They have landed'\`.`, hi: `**Step 1.** \`march(dt)\`: saare foes \`side\` ki taraf \`20 + (24 − ginti) × 4\` px per second; koi kinare ke 14 px se paas aaye toh sab uski jagah 10 px neeche aur \`side\` palte. y 280 se neeche foe: \`over = 'They have landed'\`.` }, html: `<style data-cs>
@layer base {
  html { background: #080a18; } body { max-width: 320px; margin: auto; padding: 12px; color: #cfe0ff; font-family: ui-monospace, Menlo, monospace; text-align: center; } canvas { width: 100%; border-radius: 14px; background: #0d1128; touch-action: none; }
}
</style>
<canvas id="c" width="300" height="320"></canvas><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const wave = () =>
  Array.from({ length: 24 }, (_, i) => ({
    x: 30 + (i % 8) * 30,
    y: 30 + Math.floor(i / 8) * 26,
  }));
let foes = wave();
let side = 1; // 1 = to the right
let shots = [];
let me = 150;
let points = 0;
let over = '';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const wave = () =>
  Array.from({ length: 24 }, (_, i) => ({
    x: 30 + (i % 8) * 30,
    y: 30 + Math.floor(i / 8) * 26,
  }));
let foes = wave();
let side = 1; // 1 = to the right
let shots = [];
let me = 150;
let points = 0;
let over = '';

function march(dt) {
  const d = (20 + (24 - foes.length) * 4) * dt * side;
  if (foes.some((f) => f.x + d < 14 || f.x + d > 286)) {
    for (const f of foes) f.y += 10;
    side = -side;
  } else for (const f of foes) f.x += d;
  if (foes.some((f) => f.y > 280)) over = 'They have landed';
}`, test: 'return jsx({"do":[["x","(() => { march(1); const a = [foes[0].x, foes[0].y]; foes = foes.slice(0, 4).map((f) => ({ ...f, x: f.x + 160 })); march(0.5); const b = [foes[0].y, side, foes[3].x]; march(0.1); return [...a, ...b, foes[3].x]; })()"]]},["[50, 30, 40, -1, 300, 300]"]);' } },
    { exercise: { task: { en: '**Step 2.** `shoot()`: a shot at (`me`, 290), at most 3 at the same time. `fly(dt)`: shots go up with 260 px/s, disappear above the edge; a shot that comes within 11 px of a foe (sideways) and 9 px (height) takes both away: 10 points. No foes left: 100 points and a new wave.', hi: '**Step 2.** `shoot()`: (`me`, 290) par shot, ek saath max 3. `fly(dt)`: shots 260 px/s upar, kinare ke upar gayab; shot foe ke 11 px (side) aur 9 px (height) mein aaye toh dono gayab: 10 points. Foes khatam: 100 points aur nayi wave.' }, html: `<style data-cs>
@layer base {
  html { background: #080a18; } body { max-width: 320px; margin: auto; padding: 12px; color: #cfe0ff; font-family: ui-monospace, Menlo, monospace; text-align: center; } canvas { width: 100%; border-radius: 14px; background: #0d1128; touch-action: none; }
}
</style>
<canvas id="c" width="300" height="320"></canvas><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const wave = () =>
  Array.from({ length: 24 }, (_, i) => ({
    x: 30 + (i % 8) * 30,
    y: 30 + Math.floor(i / 8) * 26,
  }));
let foes = wave();
let side = 1; // 1 = to the right
let shots = [];
let me = 150;
let points = 0;
let over = '';

function march(dt) {
  const d = (20 + (24 - foes.length) * 4) * dt * side;
  if (foes.some((f) => f.x + d < 14 || f.x + d > 286)) {
    for (const f of foes) f.y += 10;
    side = -side;
  } else for (const f of foes) f.x += d;
  if (foes.some((f) => f.y > 280)) over = 'They have landed';
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const wave = () =>
  Array.from({ length: 24 }, (_, i) => ({
    x: 30 + (i % 8) * 30,
    y: 30 + Math.floor(i / 8) * 26,
  }));
let foes = wave();
let side = 1; // 1 = to the right
let shots = [];
let me = 150;
let points = 0;
let over = '';

function march(dt) {
  const d = (20 + (24 - foes.length) * 4) * dt * side;
  if (foes.some((f) => f.x + d < 14 || f.x + d > 286)) {
    for (const f of foes) f.y += 10;
    side = -side;
  } else for (const f of foes) f.x += d;
  if (foes.some((f) => f.y > 280)) over = 'They have landed';
}

function shoot() {
  if (shots.length < 3) shots.push({ x: me, y: 290 });
}
function fly(dt) {
  for (const s of shots) s.y -= 260 * dt;
  shots = shots.filter((s) => {
    const hit = foes.findIndex(
      (f) => Math.abs(f.x - s.x) < 11 && Math.abs(f.y - s.y) < 9,
    );
    if (hit < 0) return s.y > 0;
    foes.splice(hit, 1);
    points += 10;
    return false;
  });
  if (foes.length) return;
  points += 100;
  foes = wave();
}`, test: 'return jsx({"do":[["x","(() => { foes = [{ x: 150, y: 100 }, { x: 250, y: 100 }]; me = 150; shoot(); shoot(); shoot(); shoot(); const n = shots.length; for (let i = 0; i < 80; i++) fly(0.01); const a = [n, points, foes.length]; for (let i = 0; i < 60; i++) fly(0.01); me = 250; shoot(); for (let i = 0; i < 80; i++) fly(0.01); return [...a, points, foes.length]; })()"]]},["[3, 10, 1, 120, 24]"]);' } },
    { exercise: { task: { en: '**Step 3.** The game: loop (dt at most 0.03), drawing (foes as small green blocks with two legs, shots, the ship as a triangle), the pointer steers and a tap shoots; `ArrowLeft`/`ArrowRight` 12 px, space shoots. `#info` `120 points`; at the end `They have landed: 120 points`, and the loop stops.', hi: '**Step 3.** Game: loop (dt max 0.03), draw (foes chhote hare blocks do pairon ke saath, shots, ship triangle), pointer chalaye aur tap shoot; `ArrowLeft`/`ArrowRight` 12 px, space shoot. `#info` `120 points`; ant mein `They have landed: 120 points`, loop band.' }, html: `<style data-cs>
@layer base {
  html { background: #080a18; } body { max-width: 320px; margin: auto; padding: 12px; color: #cfe0ff; font-family: ui-monospace, Menlo, monospace; text-align: center; } canvas { width: 100%; border-radius: 14px; background: #0d1128; touch-action: none; }
}
</style>
<canvas id="c" width="300" height="320"></canvas><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const wave = () =>
  Array.from({ length: 24 }, (_, i) => ({
    x: 30 + (i % 8) * 30,
    y: 30 + Math.floor(i / 8) * 26,
  }));
let foes = wave();
let side = 1; // 1 = to the right
let shots = [];
let me = 150;
let points = 0;
let over = '';

function march(dt) {
  const d = (20 + (24 - foes.length) * 4) * dt * side;
  if (foes.some((f) => f.x + d < 14 || f.x + d > 286)) {
    for (const f of foes) f.y += 10;
    side = -side;
  } else for (const f of foes) f.x += d;
  if (foes.some((f) => f.y > 280)) over = 'They have landed';
}

function shoot() {
  if (shots.length < 3) shots.push({ x: me, y: 290 });
}
function fly(dt) {
  for (const s of shots) s.y -= 260 * dt;
  shots = shots.filter((s) => {
    const hit = foes.findIndex(
      (f) => Math.abs(f.x - s.x) < 11 && Math.abs(f.y - s.y) < 9,
    );
    if (hit < 0) return s.y > 0;
    foes.splice(hit, 1);
    points += 10;
    return false;
  });
  if (foes.length) return;
  points += 100;
  foes = wave();
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
const wave = () =>
  Array.from({ length: 24 }, (_, i) => ({
    x: 30 + (i % 8) * 30,
    y: 30 + Math.floor(i / 8) * 26,
  }));
let foes = wave();
let side = 1; // 1 = to the right
let shots = [];
let me = 150;
let points = 0;
let over = '';

function march(dt) {
  const d = (20 + (24 - foes.length) * 4) * dt * side;
  if (foes.some((f) => f.x + d < 14 || f.x + d > 286)) {
    for (const f of foes) f.y += 10;
    side = -side;
  } else for (const f of foes) f.x += d;
  if (foes.some((f) => f.y > 280)) over = 'They have landed';
}

function shoot() {
  if (shots.length < 3) shots.push({ x: me, y: 290 });
}
function fly(dt) {
  for (const s of shots) s.y -= 260 * dt;
  shots = shots.filter((s) => {
    const hit = foes.findIndex(
      (f) => Math.abs(f.x - s.x) < 11 && Math.abs(f.y - s.y) < 9,
    );
    if (hit < 0) return s.y > 0;
    foes.splice(hit, 1);
    points += 10;
    return false;
  });
  if (foes.length) return;
  points += 100;
  foes = wave();
}

function draw() {
  c.clearRect(0, 0, 300, 320);
  c.fillStyle = '#5cff9d';
  for (const f of foes) {
    c.fillRect(f.x - 9, f.y - 6, 18, 10);
    c.fillRect(f.x - 7, f.y + 4, 4, 4);
    c.fillRect(f.x + 3, f.y + 4, 4, 4);
  }
  c.fillStyle = '#ffd166';
  for (const s of shots) c.fillRect(s.x - 1.5, s.y - 8, 3, 9);
  c.fillStyle = '#7fb2ff';
  c.beginPath();
  c.moveTo(me, 290);
  c.lineTo(me + 13, 310);
  c.lineTo(me - 13, 310);
  c.fill();
}
const steer = (x) => {
  me = Math.min(286, Math.max(14, x));
};
$('#c').addEventListener('pointermove', (event) => {
  const box = $('#c').getBoundingClientRect();
  steer(((event.clientX - box.left) / box.width) * 300);
});
$('#c').addEventListener('pointerdown', shoot);
document.addEventListener('keydown', (event) => {
  if (![' ', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  if (event.key === ' ') shoot();
  else steer(me + (event.key === 'ArrowLeft' ? -12 : 12));
});
let last = null;
function frame(now) {
  const dt = Math.min(0.03, (now - (last ?? now)) / 1000);
  last = now;
  march(dt);
  fly(dt);
  draw();
  $('#info').textContent = \`\${over && \`\${over}: \`}\${points} points\`;
  if (!over) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`, test: `return jsx({"do":[["key","page","ArrowRight"],["x","me"],["key","page"," "],["wait","60"],["x","[shots.length, see('#info'), c.getImageData(162, 305, 1, 1).data[3] > 0]"],["x","(async () => { foes[0].y = 281; await new Promise((r) => setTimeout(r, 60)); return see('#info'); })()"]]},["162","[1, \\"0 points\\", true]","\\"They have landed: 0 points\\""]);` } },
    { h: { en: 'Rocks in space', hi: 'Space ke patthar' } },
    { exercise: { task: { en: 'The ship stands in the middle (150, 150) and turns to the pointer; a tap shoots in this direction (200 px/s, a shot lives 0.9 s). Rocks `{ x, y, dx, dy, r }` fly on and come in again on the opposite side (`wrap(v)`: `((v % 300) + 300) % 300`). `hitRock(rocks, i)`: a rock with `r` above 12 breaks into two with half the radius, flying at right angles to the old way (`(−dy, dx)` and `(dy, −dx)`, 1.3 × as fast); smaller ones disappear. A rock at the ship (distance < r + 8): `Game over`. All gone: `Clean!`. `#info` shows `5 rocks`.', hi: 'Ship beech (150, 150) mein, pointer ki taraf ghoome; tap us direction mein shoot (200 px/s, shot 0.9 s jeeta). Rocks `{ x, y, dx, dy, r }` udte rahein, doosri side se wapas aayein (`wrap(v)`: `((v % 300) + 300) % 300`). `hitRock(rocks, i)`: `r` 12 se bada rock do mein toote, aadha radius, purane raaste ke right angle par (`(−dy, dx)` aur `(dy, −dx)`, 1.3 × tez); chhote gayab. Rock ship par (doori < r + 8): `Game over`. Sab gaye: `Clean!`. `#info` `5 rocks`.' }, html: `<style data-cs>
@layer base {
  html { background: black; } body { max-width: 320px; margin: auto; padding: 12px; color: white; font-family: ui-monospace, Menlo, monospace; text-align: center; } canvas { width: 100%; border: 1px solid #333; border-radius: 12px; touch-action: none; }
}
</style>
<canvas id="c" width="300" height="300"></canvas><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let rocks = [
  { x: 40, y: 60, dx: 20, dy: 14, r: 24 },
  { x: 260, y: 240, dx: -16, dy: 22, r: 24 },
  { x: 250, y: 40, dx: 12, dy: -25, r: 16 },
];`, solution: `const $ = (selector) => document.querySelector(selector);
const c = $('#c').getContext('2d');
let rocks = [
  { x: 40, y: 60, dx: 20, dy: 14, r: 24 },
  { x: 260, y: 240, dx: -16, dy: 22, r: 24 },
  { x: 250, y: 40, dx: 12, dy: -25, r: 16 },
];
let shots = [];
let angle = 0;
let state = '';

const wrap = (v) => ((v % 300) + 300) % 300;
function hitRock(list, i) {
  const { x, y, dx, dy, r } = list[i];
  const parts =
    r > 12
      ? [
          { x, y, dx: -dy * 1.3, dy: dx * 1.3, r: r / 2 },
          { x, y, dx: dy * 1.3, dy: -dx * 1.3, r: r / 2 },
        ]
      : [];
  return list.toSpliced(i, 1, ...parts);
}
function step(dt) {
  for (const o of [...rocks, ...shots]) {
    o.x = wrap(o.x + o.dx * dt);
    o.y = wrap(o.y + o.dy * dt);
  }
  for (const s of shots) s.life -= dt;
  shots = shots.filter((s) => {
    const i = rocks.findIndex(
      (r) => Math.hypot(r.x - s.x, r.y - s.y) < r.r,
    );
    if (i >= 0) rocks = hitRock(rocks, i);
    return i < 0 && s.life > 0;
  });
  if (rocks.some((r) => Math.hypot(r.x - 150, r.y - 150) < r.r + 8))
    state = 'Game over';
  else if (!rocks.length) state = 'Clean!';
}
function draw() {
  c.clearRect(0, 0, 300, 300);
  c.strokeStyle = 'white';
  c.lineWidth = 2;
  for (const r of rocks) {
    c.beginPath();
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * 2 * Math.PI;
      const d = r.r * (k % 2 ? 0.85 : 1);
      c.lineTo(r.x + d * Math.cos(a), r.y + d * Math.sin(a));
    }
    c.closePath();
    c.stroke();
  }
  c.fillStyle = '#ffd166';
  for (const s of shots) c.fillRect(s.x - 1.5, s.y - 1.5, 3, 3);
  c.save();
  c.translate(150, 150);
  c.rotate(angle);
  c.strokeStyle = '#7fd1ff';
  c.beginPath();
  c.moveTo(13, 0);
  c.lineTo(-9, 8);
  c.lineTo(-5, 0);
  c.lineTo(-9, -8);
  c.closePath();
  c.stroke();
  c.restore();
}
function aim(event) {
  const box = $('#c').getBoundingClientRect();
  angle = Math.atan2(
    ((event.clientY - box.top) / box.height) * 300 - 150,
    ((event.clientX - box.left) / box.width) * 300 - 150,
  );
}
$('#c').addEventListener('pointermove', aim);
$('#c').addEventListener('pointerdown', (event) => {
  aim(event);
  if (!state)
    shots.push({
      x: 150,
      y: 150,
      dx: 200 * Math.cos(angle),
      dy: 200 * Math.sin(angle),
      life: 0.9,
    });
});
let last = null;
function frame(now) {
  step(Math.min(0.03, (now - (last ?? now)) / 1000));
  last = now;
  draw();
  $('#info').textContent = state || \`\${rocks.length} rocks\`;
  if (!state) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);`, test: `return jsx({"do":[["x","[wrap(310), wrap(-5), hitRock([{ x: 1, y: 2, dx: 10, dy: 0, r: 24 }], 0), hitRock([{ x: 1, y: 2, dx: 10, dy: 0, r: 12 }], 0)]"],["wait","60"],["see","#info"],["x","(() => { const e = document.querySelector('#c'); const b = e.getBoundingClientRect(); e.dispatchEvent(new PointerEvent('pointerdown', { clientX: b.left + b.width / 2, clientY: b.top + b.height, bubbles: true })); return [Math.round(angle * 100) / 100, shots.length, Math.round(shots[0].dy)]; })()"],["x","(async () => { rocks = [{ x: 150, y: 220, dx: 0, dy: 0, r: 10 }]; shots = [{ x: 150, y: 190, dx: 0, dy: 200, life: 1 }]; await new Promise((r) => setTimeout(r, 250)); return see('#info'); })()"]]},[["[10, 295, [{ x: 1, y: 2, dx: 0, dy: 13, r: 12 }, { x: 1, y: 2, dx: 0, dy: -13, r: 12 }], []]","[10, 295, [{ dx: 0, dy: 13, r: 12, x: 1, y: 2 }, { dx: 0, dy: -13, r: 12, x: 1, y: 2 }], []]"],"\\"3 rocks\\"","[1.57, 1, 200]","\\"Clean!\\""]);` } },
  ],
};
