export default {
  id: 'js-pj-art-2',
  title: { en: 'Canvas art: motion and illusions', hi: 'Canvas art: motion aur illusions' },
  blocks: [
    { h: { en: 'Colour wheel', hi: 'Rang chakra' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `sector(i, n)`: `[from, to]` in radians of sector i of n; 0 is at the top (− π / 2), three digits.', hi: '**Step 1.** `sector(i, n)` likho: n mein se sector i ka `[from, to]` radians; 0 upar (− π / 2), teen digits.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #ffffff; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Colour wheel"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function sector(i, n) {
  const f = (k) =>
    Math.round(((k / n) * 2 * Math.PI - Math.PI / 2) * 1000) / 1000;
  return [f(i), f(i + 1)];
}`, test: 'return jsx({"do":[["x","sector(0, 4)"],["x","sector(5, 12)"]]},["[-1.571, 0]","[1.047, 1.571]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: 24 sectors with radius 135 and `hsl(i × 15 85% 58%)`, then a white circle of radius 60 in the middle. The pen is `c`.', hi: '**Step 2.** Ab tasveer: 24 sectors, radius 135, `hsl(i × 15 85% 58%)`, phir beech mein radius 60 ka safed circle. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #ffffff; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Colour wheel"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function sector(i, n) {
  const f = (k) =>
    Math.round(((k / n) * 2 * Math.PI - Math.PI / 2) * 1000) / 1000;
  return [f(i), f(i + 1)];
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function sector(i, n) {
  const f = (k) =>
    Math.round(((k / n) * 2 * Math.PI - Math.PI / 2) * 1000) / 1000;
  return [f(i), f(i + 1)];
}

for (let i = 0; i < 24; i++) {
  const [a, b] = sector(i, 24);
  c.fillStyle = \`hsl(\${i * 15} 85% 58%)\`;
  c.beginPath();
  c.moveTo(150, 150);
  c.arc(150, 150, 135, a, b);
  c.fill();
}
c.fillStyle = 'white';
c.beginPath();
c.arc(150, 150, 60, 0, 7);
c.fill();`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/sector\\\\([\\\\s\\\\S]*sector\\\\b/","Use your function sector","Apna function sector use karo"]]},["true"]);` } },
    { h: { en: 'Dragon curve', hi: 'Dragon curve' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `folds(n)`: the turns of a paper that was folded n times: start with nothing; each time: old + `R` + the old one backwards with R and L exchanged.', hi: '**Step 1.** `folds(n)` likho: n baar mode kaagaz ke mod: kuch nahi se shuru; har baar: purana + `R` + purana ulta, R aur L badle.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #12263a; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Dragon curve"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function folds(n) {
  let s = '';
  for (let i = 0; i < n; i++)
    s += \`R\${[...s]
      .reverse()
      .map((x) => (x === 'R' ? 'L' : 'R'))
      .join('')}\`;
  return s;
}`, test: 'return jsx({"do":[["x","folds(3)"],["x","folds(1)"],["x","folds(8).length"]]},["\\"RRLRRLL\\"","\\"R\\"","255"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: `folds(11)` from (192, 86), first to the right, 4 px per step, `lineWidth` 2, `#f4b942`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: `folds(11)` (192, 86) se, pehle daayein, har step 4 px, `lineWidth` 2, `#f4b942`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #12263a; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Dragon curve"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function folds(n) {
  let s = '';
  for (let i = 0; i < n; i++)
    s += \`R\${[...s]
      .reverse()
      .map((x) => (x === 'R' ? 'L' : 'R'))
      .join('')}\`;
  return s;
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function folds(n) {
  let s = '';
  for (let i = 0; i < n; i++)
    s += \`R\${[...s]
      .reverse()
      .map((x) => (x === 'R' ? 'L' : 'R'))
      .join('')}\`;
  return s;
}

let [x, y, dx, dy] = [192, 86, 4, 0];
c.strokeStyle = '#f4b942';
c.lineWidth = 2;
c.beginPath();
c.moveTo(x, y);
x += dx;
y += dy;
c.lineTo(x, y);
for (const t of folds(11)) {
  [dx, dy] = t === 'R' ? [-dy, dx] : [dy, -dx];
  x += dx;
  y += dy;
  c.lineTo(x, y);
}
c.stroke();`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/folds\\\\([\\\\s\\\\S]*folds\\\\b/","Use your function folds","Apna function folds use karo"]]},["true"]);` } },
    { h: { en: 'Rain on a window', hi: 'Khidki par baarish' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `drops(t)`: 40 drops `[x, y]` at time t: `x = (i × 73) % 300`, `y = (i × 131 + t × (2 + i % 3)) % 320 − 10`.', hi: '**Step 1.** `drops(t)` likho: time t par 40 boondein `[x, y]`: `x = (i × 73) % 300`, `y = (i × 131 + t × (2 + i % 3)) % 320 − 10`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #30475e; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Rain on a window"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function drops(t) {
  return Array.from({ length: 40 }, (_, i) => [
    (i * 73) % 300,
    ((i * 131 + t * (2 + (i % 3))) % 320) - 10,
  ]);
}`, test: 'return jsx({"do":[["x","drops(0).slice(0, 3)"],["x","drops(100)[39]"]]},["[[0, -10], [73, 121], [146, 252]]","[147, 179]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: each drop as a line of 14 px downwards, `rgb(200 225 255 / .7)`, `lineWidth` 2; move with `requestAnimationFrame` (clear first, t grows by 1). The pen is `c`.', hi: '**Step 2.** Ab tasveer: har boond 14 px neeche line, `rgb(200 225 255 / .7)`, `lineWidth` 2; `requestAnimationFrame` se chalao (pehle saaf, t 1 badhe). Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #30475e; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Rain on a window"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function drops(t) {
  return Array.from({ length: 40 }, (_, i) => [
    (i * 73) % 300,
    ((i * 131 + t * (2 + (i % 3))) % 320) - 10,
  ]);
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function drops(t) {
  return Array.from({ length: 40 }, (_, i) => [
    (i * 73) % 300,
    ((i * 131 + t * (2 + (i % 3))) % 320) - 10,
  ]);
}

let t = 0;
function frame() {
  c.clearRect(0, 0, 300, 300);
  c.strokeStyle = 'rgb(200 225 255 / .7)';
  c.lineWidth = 2;
  for (const [x, y] of drops(t)) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x, y + 14);
    c.stroke();
  }
  t += 1;
  requestAnimationFrame(frame);
}
frame();`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/requestAnimationFrame/","Move it with requestAnimationFrame","requestAnimationFrame se chalao"],["/drops\\\\([\\\\s\\\\S]*drops\\\\b/","Use your function drops","Apna function drops use karo"]]},["true"]);` } },
    { h: { en: 'Orbiting planets', hi: 'Ghoomte grah' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `planet(k, t)`: planet `k` (0–3) at time t: distance `40 + 30 k`, angle `t / (20 + 25 k)`, around (150, 150): `[x, y]` (one digit).', hi: '**Step 1.** `planet(k, t)` likho: grah `k` (0–3) time t par: doori `40 + 30 k`, angle `t / (20 + 25 k)`, (150, 150) ke gird: `[x, y]` (ek digit).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #05060f; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Orbiting planets"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function planet(k, t) {
  const d = 40 + 30 * k;
  const a = t / (20 + 25 * k);
  return [r(150 + d * Math.cos(a)), r(150 + d * Math.sin(a))];
}`, test: 'return jsx({"do":[["x","planet(0, 0)"],["x","planet(2, 100)"]]},["[190, 150]","[164.2, 249]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: the sun (radius 16, `#ffcf40`), the paths as thin circles (`#ffffff30`), the planets with the radii 5, 8, 6, 11 in `#9aa7b8`, `#e8a03a`, `#4f8ff7`, `#c96f4a`; animated. The pen is `c`.', hi: '**Step 2.** Ab tasveer: suraj (radius 16, `#ffcf40`), raaste patle circles (`#ffffff30`), grah radii 5, 8, 6, 11, rang `#9aa7b8`, `#e8a03a`, `#4f8ff7`, `#c96f4a`; animated. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #05060f; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Orbiting planets"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function planet(k, t) {
  const d = 40 + 30 * k;
  const a = t / (20 + 25 * k);
  return [r(150 + d * Math.cos(a)), r(150 + d * Math.sin(a))];
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function planet(k, t) {
  const d = 40 + 30 * k;
  const a = t / (20 + 25 * k);
  return [r(150 + d * Math.cos(a)), r(150 + d * Math.sin(a))];
}

const dot = (x, y, size, color) => {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, size, 0, 7);
  c.fill();
};
let t = 0;
function frame() {
  c.clearRect(0, 0, 300, 300);
  dot(150, 150, 16, '#ffcf40');
  [
    [5, '#9aa7b8'],
    [8, '#e8a03a'],
    [6, '#4f8ff7'],
    [11, '#c96f4a'],
  ].forEach(([size, color], k) => {
    c.strokeStyle = '#ffffff30';
    c.beginPath();
    c.arc(150, 150, 40 + 30 * k, 0, 7);
    c.stroke();
    dot(...planet(k, t), size, color);
  });
  t += 1;
  requestAnimationFrame(frame);
}
frame();`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/requestAnimationFrame/","Move it with requestAnimationFrame","requestAnimationFrame se chalao"],["/planet\\\\([\\\\s\\\\S]*planet\\\\b/","Use your function planet","Apna function planet use karo"]]},["true"]);` } },
    { h: { en: 'Analog clock', hi: 'Suiyon wali ghadi' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `hands(h, m, s)`: the angles of the three hands in degrees from the top: `{ hour, minute, second }`; the hour hand moves on with the minutes.', hi: '**Step 1.** `hands(h, m, s)` likho: teeno suiyon ke angles upar se degrees: `{ hour, minute, second }`; ghante ki sui minutes ke saath chalti hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #e9e4da; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Analog clock"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function hands(h, m, s) {
  return { hour: (h % 12) * 30 + m / 2, minute: m * 6, second: s * 6 };
}`, test: 'return jsx({"do":[["x","hands(3, 0, 0)"],["x","hands(15, 30, 45)"]]},["{ hour: 90, minute: 0, second: 0 }","{ hour: 105, minute: 180, second: 270 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: white face (radius 130), 12 marks from radius 112 to 124, the hands of 65, 95 and 105 px (`lineWidth` 7, 5, 2; the second one `#c8102e`) for the time 10:09:30. The pen is `c`.', hi: '**Step 2.** Ab tasveer: safed face (radius 130), radius 112 se 124 tak 12 nishaan, suiyan 65, 95, 105 px (`lineWidth` 7, 5, 2; second wali `#c8102e`), time 10:09:30. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #e9e4da; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Analog clock"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function hands(h, m, s) {
  return { hour: (h % 12) * 30 + m / 2, minute: m * 6, second: s * 6 };
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function hands(h, m, s) {
  return { hour: (h % 12) * 30 + m / 2, minute: m * 6, second: s * 6 };
}

const ray = (deg, from, to, width, color) => {
  const a = ((deg - 90) * Math.PI) / 180;
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(150 + from * Math.cos(a), 150 + from * Math.sin(a));
  c.lineTo(150 + to * Math.cos(a), 150 + to * Math.sin(a));
  c.stroke();
};
c.fillStyle = 'white';
c.beginPath();
c.arc(150, 150, 130, 0, 7);
c.fill();
for (let i = 0; i < 12; i++) ray(i * 30, 112, 124, 3, '#23201b');
const { hour, minute, second } = hands(10, 9, 30);
ray(hour, 0, 65, 7, '#23201b');
ray(minute, 0, 95, 5, '#23201b');
ray(second, 0, 105, 2, '#c8102e');`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/hands\\\\([\\\\s\\\\S]*hands\\\\b/","Use your function hands","Apna function hands use karo"]]},["true"]);` } },
    { h: { en: 'City at night', hi: 'Raat ka shehar' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `windows(w, h)`: places `[x, y]` of the windows of a house of w × h px: 8 × 10 px each, a gap of 6 px all around and between, only complete ones.', hi: '**Step 1.** `windows(w, h)` likho: w × h px ke ghar ki khidkiyan `[x, y]`: har ek 8 × 10 px, gird aur beech 6 px gap, sirf poori.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #1a1a40; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="City at night"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function windows(w, h) {
  const out = [];
  for (let y = 6; y + 16 <= h; y += 16)
    for (let x = 6; x + 14 <= w; x += 14) out.push([x, y]);
  return out;
}`, test: 'return jsx({"do":[["x","windows(34, 38)"],["x","windows(10, 10).length"]]},["[[6, 6], [20, 6], [6, 22], [20, 22]]","0"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: houses `[x, width, height]`: [0, 48, 120], [52, 62, 190], [118, 48, 90], [170, 76, 230], [250, 50, 150] in `#0c0c24`, standing at the bottom; every third window is dark (`#2b2b55`), the others `#ffd977`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: ghar `[x, width, height]`: [0, 48, 120], [52, 62, 190], [118, 48, 90], [170, 76, 230], [250, 50, 150], `#0c0c24`, neeche khade; har teesri khidki andheri (`#2b2b55`), baaki `#ffd977`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #1a1a40; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="City at night"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function windows(w, h) {
  const out = [];
  for (let y = 6; y + 16 <= h; y += 16)
    for (let x = 6; x + 14 <= w; x += 14) out.push([x, y]);
  return out;
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function windows(w, h) {
  const out = [];
  for (let y = 6; y + 16 <= h; y += 16)
    for (let x = 6; x + 14 <= w; x += 14) out.push([x, y]);
  return out;
}

for (const [x, w, h] of [
  [0, 48, 120],
  [52, 62, 190],
  [118, 48, 90],
  [170, 76, 230],
  [250, 50, 150],
]) {
  c.fillStyle = '#0c0c24';
  c.fillRect(x, 300 - h, w, h);
  windows(w, h).forEach(([a, b], i) => {
    c.fillStyle = i % 3 === 2 ? '#2b2b55' : '#ffd977';
    c.fillRect(x + a, 300 - h + b, 8, 10);
  });
}`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/windows\\\\([\\\\s\\\\S]*windows\\\\b/","Use your function windows","Apna function windows use karo"]]},["true"]);` } },
    { h: { en: 'Bouncing logo', hi: 'Uchhalta logo' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `step(s)`: one step for `{ x, y, dx, dy }` of a box of 80 × 40 in 300 × 300: move, turn the direction at the edge and stay inside: a new object.', hi: '**Step 1.** `step(s)` likho: 300 × 300 mein 80 × 40 box `{ x, y, dx, dy }` ka ek step: chalo, kinare par direction palto, andar raho: naya object.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #0a0a0a; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Bouncing logo"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function step(s) {
  let { x, y, dx, dy } = s;
  x += dx;
  y += dy;
  if (x < 0 || x > 220) {
    dx = -dx;
    x = Math.min(220, Math.max(0, x));
  }
  if (y < 0 || y > 260) {
    dy = -dy;
    y = Math.min(260, Math.max(0, y));
  }
  return { x, y, dx, dy };
}`, test: 'return jsx({"do":[["x","step({ x: 219, y: 10, dx: 3, dy: 2 })"],["x","step({ x: 5, y: 1, dx: -2, dy: -4 })"]]},[["{ x: 220, y: 12, dx: -3, dy: 2 }","{ dx: -3, dy: 2, x: 220, y: 12 }"],["{ x: 3, y: 0, dx: -2, dy: 4 }","{ dx: -2, dy: 4, x: 3, y: 0 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: a box in `#ff4d6d` with the word `JS` (`700 26px sans-serif`, white), animated, start `{ x: 10, y: 20, dx: 2, dy: 1.5 }`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: `#ff4d6d` box, shabd `JS` (`700 26px sans-serif`, safed), animated, shuru `{ x: 10, y: 20, dx: 2, dy: 1.5 }`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #0a0a0a; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Bouncing logo"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function step(s) {
  let { x, y, dx, dy } = s;
  x += dx;
  y += dy;
  if (x < 0 || x > 220) {
    dx = -dx;
    x = Math.min(220, Math.max(0, x));
  }
  if (y < 0 || y > 260) {
    dy = -dy;
    y = Math.min(260, Math.max(0, y));
  }
  return { x, y, dx, dy };
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function step(s) {
  let { x, y, dx, dy } = s;
  x += dx;
  y += dy;
  if (x < 0 || x > 220) {
    dx = -dx;
    x = Math.min(220, Math.max(0, x));
  }
  if (y < 0 || y > 260) {
    dy = -dy;
    y = Math.min(260, Math.max(0, y));
  }
  return { x, y, dx, dy };
}

let s = { x: 10, y: 20, dx: 2, dy: 1.5 };
function frame() {
  c.clearRect(0, 0, 300, 300);
  c.fillStyle = '#ff4d6d';
  c.fillRect(s.x, s.y, 80, 40);
  c.fillStyle = 'white';
  c.font = '700 26px sans-serif';
  c.fillText('JS', s.x + 24, s.y + 30);
  s = step(s);
  requestAnimationFrame(frame);
}
frame();`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/requestAnimationFrame/","Move it with requestAnimationFrame","requestAnimationFrame se chalao"],["/step\\\\([\\\\s\\\\S]*step\\\\b/","Use your function step","Apna function step use karo"]]},["true"]);` } },
    { h: { en: 'Snowfall', hi: 'Barfbaari' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `flake(i, t)`: flake i at time t: `x = (i × 47 + 12 sin(t / 40 + i)) ` kept between 0 and 300 with `((x % 300) + 300) % 300`, `y = (i × 89 + t × (0.5 + (i % 4) / 4)) % 300` (one digit).', hi: '**Step 1.** `flake(i, t)` likho: flake i, time t: `x = (i × 47 + 12 sin(t / 40 + i))`, `((x % 300) + 300) % 300` se 0–300, `y = (i × 89 + t × (0.5 + (i % 4) / 4)) % 300` (ek digit).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #23395d; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Snowfall"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function flake(i, t) {
  const x = i * 47 + 12 * Math.sin(t / 40 + i);
  return [
    r(((x % 300) + 300) % 300),
    r((i * 89 + t * (0.5 + (i % 4) / 4)) % 300),
  ];
}`, test: 'return jsx({"do":[["x","flake(0, 0)"],["x","flake(7, 50)"]]},["[0, 0]","[40.1, 85.5]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: 80 flakes with the radius `1 + i % 4`, white, animated. The pen is `c`.', hi: '**Step 2.** Ab tasveer: 80 flakes, radius `1 + i % 4`, safed, animated. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #23395d; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Snowfall"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function flake(i, t) {
  const x = i * 47 + 12 * Math.sin(t / 40 + i);
  return [
    r(((x % 300) + 300) % 300),
    r((i * 89 + t * (0.5 + (i % 4) / 4)) % 300),
  ];
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function flake(i, t) {
  const x = i * 47 + 12 * Math.sin(t / 40 + i);
  return [
    r(((x % 300) + 300) % 300),
    r((i * 89 + t * (0.5 + (i % 4) / 4)) % 300),
  ];
}

let t = 0;
function frame() {
  c.clearRect(0, 0, 300, 300);
  c.fillStyle = 'white';
  for (let i = 0; i < 80; i++) {
    c.beginPath();
    c.arc(...flake(i, t), 1 + (i % 4), 0, 7);
    c.fill();
  }
  t++;
  requestAnimationFrame(frame);
}
frame();`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/requestAnimationFrame/","Move it with requestAnimationFrame","requestAnimationFrame se chalao"],["/flake\\\\([\\\\s\\\\S]*flake\\\\b/","Use your function flake","Apna function flake use karo"]]},["true"]);` } },
    { h: { en: 'Checkerboard illusion', hi: 'Aankhon ka dhokha' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `shift(row)`: the café wall illusion: how far each row of tiles is moved: 0, 10, 20, 10, 0, 10 ….', hi: '**Step 1.** `shift(row)` likho: café wall illusion: tiles ki har row kitni khisakti hai: 0, 10, 20, 10, 0, 10 ….' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #f2f2f2; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Checkerboard illusion"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function shift(row) {
  return [0, 10, 20, 10][row % 4];
}`, test: 'return jsx({"do":[["x","[0, 1, 2, 3, 4, 5, 6].map(shift)"]]},["[0, 10, 20, 10, 0, 10, 20]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: rows of 30 px height with black tiles of 30 px (gap 30 px), starting at `shift(row) − 30`, and a grey line (`#888`, 2 px) under each row. The lines are straight!. The pen is `c`.', hi: '**Step 2.** Ab tasveer: 30 px oonchi rows, 30 px kaali tiles (gap 30 px), `shift(row) − 30` se, aur har row ke neeche grey line (`#888`, 2 px). Lines seedhi hain!. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #f2f2f2; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Checkerboard illusion"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function shift(row) {
  return [0, 10, 20, 10][row % 4];
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function shift(row) {
  return [0, 10, 20, 10][row % 4];
}

for (let row = 0; row < 10; row++) {
  c.fillStyle = '#111';
  for (let x = shift(row) - 30; x < 300; x += 60)
    c.fillRect(x, row * 30, 30, 30);
  c.fillStyle = '#888';
  c.fillRect(0, row * 30 + 28, 300, 2);
}`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/shift\\\\([\\\\s\\\\S]*shift\\\\b/","Use your function shift","Apna function shift use karo"]]},["true"]);` } },
    { h: { en: 'Maze picture', hi: 'Maze ki tasveer' } },
    { result: 19 },
    { exercise: { task: { en: `**Step 1.** Write \`maze(n, seed)\`: a binary tree maze: for each of the n × n cells decide \`'right'\` or \`'down'\` (next \`s = (s × 1103515245 + 12345) % 2147483648\`, right if \`s / 65536\`, rounded down, is even); in the last column always down, in the last row always right, the last cell \`''\`.`, hi: `**Step 1.** \`maze(n, seed)\` likho: binary tree maze: n × n cells mein har ek \`'right'\` ya \`'down'\` (agla \`s = (s × 1103515245 + 12345) % 2147483648\`, \`s / 65536\` neeche round even ho toh right); aakhri column mein hamesha down, aakhri row mein right, aakhri cell \`''\`.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #fffdf5; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Maze picture"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function maze(n, seed) {
  let s = seed;
  return Array.from({ length: n }, (_, y) =>
    Array.from({ length: n }, (__, x) => {
      s = Number((BigInt(s) * 1103515245n + 12345n) % 2147483648n);
      if (x === n - 1) return y === n - 1 ? '' : 'down';
      if (y === n - 1) return 'right';
      return Math.floor(s / 65536) % 2 === 0 ? 'right' : 'down';
    }),
  );
}`, test: 'return jsx({"do":[["x","maze(3, 1)"],["x","maze(2, 9)"]]},["[[\\"right\\", \\"right\\", \\"down\\"], [\\"down\\", \\"down\\", \\"down\\"], [\\"right\\", \\"right\\", \\"\\"]]","[[\\"right\\", \\"down\\"], [\\"right\\", \\"\\"]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: 12 × 12 cells of 24 px from (6, 6): a wall on the right if it is not open to the right, below if not open downwards, plus the outer frame; `#22314f`, `lineWidth` 3. The pen is `c`.', hi: '**Step 2.** Ab tasveer: (6, 6) se 24 px ke 12 × 12 cells: daayein khula nahi toh daayein deewar, neeche khula nahi toh neeche, aur bahar ka frame; `#22314f`, `lineWidth` 3. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #fffdf5; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Maze picture"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function maze(n, seed) {
  let s = seed;
  return Array.from({ length: n }, (_, y) =>
    Array.from({ length: n }, (__, x) => {
      s = Number((BigInt(s) * 1103515245n + 12345n) % 2147483648n);
      if (x === n - 1) return y === n - 1 ? '' : 'down';
      if (y === n - 1) return 'right';
      return Math.floor(s / 65536) % 2 === 0 ? 'right' : 'down';
    }),
  );
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function maze(n, seed) {
  let s = seed;
  return Array.from({ length: n }, (_, y) =>
    Array.from({ length: n }, (__, x) => {
      s = Number((BigInt(s) * 1103515245n + 12345n) % 2147483648n);
      if (x === n - 1) return y === n - 1 ? '' : 'down';
      if (y === n - 1) return 'right';
      return Math.floor(s / 65536) % 2 === 0 ? 'right' : 'down';
    }),
  );
}

c.strokeStyle = '#22314f';
c.lineWidth = 3;
c.lineCap = 'square';
c.strokeRect(6, 6, 288, 288);
const line = (a, b, p, q) => {
  c.beginPath();
  c.moveTo(a, b);
  c.lineTo(p, q);
  c.stroke();
};
maze(12, 4).forEach((row, y) =>
  row.forEach((open, x) => {
    const [a, b] = [6 + x * 24, 6 + y * 24];
    if (open !== 'right') line(a + 24, b, a + 24, b + 24);
    if (open !== 'down') line(a, b + 24, a + 24, b + 24);
  }),
);`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/maze\\\\([\\\\s\\\\S]*maze\\\\b/","Use your function maze","Apna function maze use karo"]]},["true"]);` } },
    { h: { en: 'Smiley with moods', hi: 'Mood wala smiley' } },
    { result: 21 },
    { exercise: { task: { en: '**Step 1.** Write `mouth(mood)`: the control point of the mouth for a mood from −1 (sad) to 1 (happy): `{ from: [100, 190], bend: [150, 190 + 50 × mood], to: [200, 190] }`.', hi: '**Step 1.** `mouth(mood)` likho: mood −1 (udaas) se 1 (khush) ke liye muh ka control point: `{ from: [100, 190], bend: [150, 190 + 50 × mood], to: [200, 190] }`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #dff3e4; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Smiley with moods"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function mouth(mood) {
  return { from: [100, 190], bend: [150, 190 + 50 * mood], to: [200, 190] };
}`, test: 'return jsx({"do":[["x","mouth(1)"],["x","mouth(-0.5)"]]},[["{ from: [100, 190], bend: [150, 240], to: [200, 190] }","{ bend: [150, 240], from: [100, 190], to: [200, 190] }"],["{ from: [100, 190], bend: [150, 165], to: [200, 190] }","{ bend: [150, 165], from: [100, 190], to: [200, 190] }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: a face (radius 110, `#ffd43b`), eyes (radius 12 at (112, 125) and (188, 125), black), the mouth as `quadraticCurveTo` with `lineWidth` 9 for the mood 1. The pen is `c`.', hi: '**Step 2.** Ab tasveer: face (radius 110, `#ffd43b`), aankhein (radius 12, (112, 125) aur (188, 125), kaali), muh `quadraticCurveTo`, `lineWidth` 9, mood 1. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #dff3e4; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Smiley with moods"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function mouth(mood) {
  return { from: [100, 190], bend: [150, 190 + 50 * mood], to: [200, 190] };
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function mouth(mood) {
  return { from: [100, 190], bend: [150, 190 + 50 * mood], to: [200, 190] };
}

const dot = (x, y, size, color) => {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, size, 0, 7);
  c.fill();
};
dot(150, 150, 110, '#ffd43b');
dot(112, 125, 12, '#111');
dot(188, 125, 12, '#111');
const { from, bend, to } = mouth(1);
c.strokeStyle = '#111';
c.lineWidth = 9;
c.lineCap = 'round';
c.beginPath();
c.moveTo(...from);
c.quadraticCurveTo(...bend, ...to);
c.stroke();`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/mouth\\\\([\\\\s\\\\S]*mouth\\\\b/","Use your function mouth","Apna function mouth use karo"]]},["true"]);` } },
    { h: { en: 'Colourful grid', hi: 'Rangeen grid' } },
    { result: 23 },
    { exercise: { task: { en: '**Step 1.** Write `tile(x, y)`: the colour of a tile: `hsl(h 70% l%)` with `h = (x × 30 + y × 12) % 360` and `l = 45 + ((x + y) % 3) × 10`.', hi: '**Step 1.** `tile(x, y)` likho: tile ka rang: `hsl(h 70% l%)`, `h = (x × 30 + y × 12) % 360`, `l = 45 + ((x + y) % 3) × 10`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #111418; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Colourful grid"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function tile(x, y) {
  return \`hsl(\${(x * 30 + y * 12) % 360} 70% \${45 + ((x + y) % 3) * 10}%)\`;
}`, test: 'return jsx({"do":[["x","tile(0, 0)"],["x","tile(5, 9)"]]},["\\"hsl(0 70% 45%)\\"","\\"hsl(258 70% 65%)\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: 10 × 10 tiles of 26 px with a gap of 4 px, beginning at (2, 2), rounded with `roundRect` (radius 6). The pen is `c`.', hi: '**Step 2.** Ab tasveer: 26 px ki 10 × 10 tiles, gap 4 px, (2, 2) se, `roundRect` se gol (radius 6). Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #111418; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Colourful grid"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function tile(x, y) {
  return \`hsl(\${(x * 30 + y * 12) % 360} 70% \${45 + ((x + y) % 3) * 10}%)\`;
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function tile(x, y) {
  return \`hsl(\${(x * 30 + y * 12) % 360} 70% \${45 + ((x + y) % 3) * 10}%)\`;
}

for (let y = 0; y < 10; y++)
  for (let x = 0; x < 10; x++) {
    c.fillStyle = tile(x, y);
    c.beginPath();
    c.roundRect(2 + x * 30, 2 + y * 30, 26, 26, 6);
    c.fill();
  }`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/tile\\\\([\\\\s\\\\S]*tile\\\\b/","Use your function tile","Apna function tile use karo"]]},["true"]);` } },
  ],
};
