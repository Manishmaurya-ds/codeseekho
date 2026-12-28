export default {
  id: 'js-pj-art-1',
  title: { en: 'Canvas art: patterns and nature', hi: 'Canvas art: patterns aur nature' },
  blocks: [
    { en: 'Pictures from numbers: a function calculates, the canvas draws. Change the numbers afterwards and make your own!', hi: 'Numbers se tasveerein: function calculate karta hai, canvas draw. Baad mein numbers badlo aur apna banao!' },
    { h: { en: 'Sunflower', hi: 'Surajmukhi' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `seeds(n)`: `n` points `[x, y]` around (150, 150): point i lies at the angle `i × 137.508°` with the distance `8 √i` (one digit).', hi: '**Step 1.** `seeds(n)` likho: (150, 150) ke gird `n` points `[x, y]`: point i, angle `i × 137.508°`, doori `8 √i` (ek digit).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #1b2a1a; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Sunflower"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function seeds(n) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i * 137.508 * Math.PI) / 180;
    const d = 8 * Math.sqrt(i);
    return [r(150 + d * Math.cos(a)), r(150 + d * Math.sin(a))];
  });
}`, test: 'return jsx({"do":[["x","seeds(4)"],["x","seeds(1)"]]},["[[150, 150], [144.1, 155.4], [151, 138.7], [158.4, 161]]","[[150, 150]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: 260 seeds as circles of radius 3.4; the colour goes from `hsl(48 95% 60%)` inside to `hsl(18 80% 45%)` outside. The pen is `c`.', hi: '**Step 2.** Ab tasveer: 260 seeds, radius 3.4 ke circles; rang andar `hsl(48 95% 60%)` se bahar `hsl(18 80% 45%)`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #1b2a1a; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Sunflower"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function seeds(n) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i * 137.508 * Math.PI) / 180;
    const d = 8 * Math.sqrt(i);
    return [r(150 + d * Math.cos(a)), r(150 + d * Math.sin(a))];
  });
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function seeds(n) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i * 137.508 * Math.PI) / 180;
    const d = 8 * Math.sqrt(i);
    return [r(150 + d * Math.cos(a)), r(150 + d * Math.sin(a))];
  });
}

seeds(260).forEach(([x, y], i) => {
  c.fillStyle = \`hsl(\${48 - (i / 260) * 30} \${95 - (i / 260) * 15}% \${60 - (i / 260) * 15}%)\`;
  c.beginPath();
  c.arc(x, y, 3.4, 0, 7);
  c.fill();
});`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/seeds\\\\([\\\\s\\\\S]*seeds\\\\b/","Use your function seeds","Apna function seeds use karo"]]},["true"]);` } },
    { h: { en: 'Spirograph', hi: 'Spirograph' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `curve(R, q, d, n)`: `n + 1` points of a wheel (radius `q`) in a ring (radius `R`), pen distance `d`: `x = 150 + (R − q) cos t + d cos((R − q) / q · t)`, y with sin and minus; t goes from 0 to `2 π q`.', hi: '**Step 1.** `curve(R, q, d, n)` likho: ring (radius `R`) mein pahiya (radius `q`), pen doori `d`, ke `n + 1` points: `x = 150 + (R − q) cos t + d cos((R − q) / q · t)`, y mein sin aur minus; t 0 se `2 π q`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #0e1630; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Spirograph"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function curve(R, q, d, n) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = (i / n) * 2 * Math.PI * q;
    const k = (R - q) / q;
    return [
      r(150 + (R - q) * Math.cos(t) + d * Math.cos(k * t)),
      r(150 + (R - q) * Math.sin(t) - d * Math.sin(k * t)),
    ];
  });
}`, test: 'return jsx({"do":[["x","curve(100, 30, 40, 4)"]]},["[[260, 150], [40, 150], [260, 150], [40, 150], [260, 150]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: `curve(125, 45, 70, 1200)` as one line, `lineWidth` 1.2, colour `#7fe3ff`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: `curve(125, 45, 70, 1200)` ek line mein, `lineWidth` 1.2, rang `#7fe3ff`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #0e1630; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Spirograph"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function curve(R, q, d, n) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = (i / n) * 2 * Math.PI * q;
    const k = (R - q) / q;
    return [
      r(150 + (R - q) * Math.cos(t) + d * Math.cos(k * t)),
      r(150 + (R - q) * Math.sin(t) - d * Math.sin(k * t)),
    ];
  });
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function curve(R, q, d, n) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = (i / n) * 2 * Math.PI * q;
    const k = (R - q) / q;
    return [
      r(150 + (R - q) * Math.cos(t) + d * Math.cos(k * t)),
      r(150 + (R - q) * Math.sin(t) - d * Math.sin(k * t)),
    ];
  });
}

c.strokeStyle = '#7fe3ff';
c.lineWidth = 1.2;
c.beginPath();
for (const [x, y] of curve(125, 45, 70, 1200)) c.lineTo(x, y);
c.stroke();`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/curve\\\\([\\\\s\\\\S]*curve\\\\b/","Use your function curve","Apna function curve use karo"]]},["true"]);` } },
    { h: { en: 'String art', hi: 'Dhaage ka art' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `threads(n, k)`: `n` nails on a circle (radius 130, middle 150): for each i the pair `[i, (i × k) % n]`.', hi: '**Step 1.** `threads(n, k)` likho: circle (radius 130, beech 150) par `n` keelein: har i ka pair `[i, (i × k) % n]`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #f6f1e7; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="String art"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function threads(n, k) {
  return Array.from({ length: n }, (_, i) => [i, (i * k) % n]);
}`, test: 'return jsx({"do":[["x","threads(6, 2)"],["x","threads(4, 3)"]]},["[[0, 0], [1, 2], [2, 4], [3, 0], [4, 2], [5, 4]]","[[0, 0], [1, 3], [2, 2], [3, 1]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: for `threads(200, 2)` a line from nail to nail, `lineWidth` 0.6, colour `#a3214b`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: `threads(200, 2)` ke liye keel se keel line, `lineWidth` 0.6, rang `#a3214b`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #f6f1e7; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="String art"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function threads(n, k) {
  return Array.from({ length: n }, (_, i) => [i, (i * k) % n]);
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function threads(n, k) {
  return Array.from({ length: n }, (_, i) => [i, (i * k) % n]);
}

const nail = (i) => [
  150 + 130 * Math.cos((i / 200) * 2 * Math.PI),
  150 + 130 * Math.sin((i / 200) * 2 * Math.PI),
];
c.strokeStyle = '#a3214b';
c.lineWidth = 0.6;
for (const [a, b] of threads(200, 2)) {
  c.beginPath();
  c.moveTo(...nail(a));
  c.lineTo(...nail(b));
  c.stroke();
}`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/threads\\\\([\\\\s\\\\S]*threads\\\\b/","Use your function threads","Apna function threads use karo"]]},["true"]);` } },
    { h: { en: 'Starry night', hi: 'Taaron bhari raat' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `stars(n, seed)`: `n` stars `[x, y, size]` that look random but are always the same: a number `s = seed`; each new one is `s = (s × 16807) % 2147483647`, and `s / 2147483647` is used: x × 300, y × 300, size × 2 (one digit each).', hi: '**Step 1.** `stars(n, seed)` likho: `n` taare `[x, y, size]` jo random lagte par hamesha same: number `s = seed`; har naya `s = (s × 16807) % 2147483647`, aur `s / 2147483647`: x × 300, y × 300, size × 2 (ek digit).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #070b1f; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Starry night"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function stars(n, seed) {
  let s = seed;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  return Array.from({ length: n }, () => [
    r(next() * 300),
    r(next() * 300),
    r(next() * 2),
  ]);
}`, test: 'return jsx({"do":[["x","stars(2, 7)"],["x","stars(1, 99)"]]},["[[0, 276.2, 0.6], [63.2, 218.8, 1.1]]","[[0.2, 6.7, 1.6]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: 220 stars with the seed 42 as white circles, a moon (radius 26 at (225, 70), `#ffeec2`) and a dark circle (radius 24 at (236, 62), `#070b1f`) over it. The pen is `c`.', hi: '**Step 2.** Ab tasveer: seed 42 ke 220 taare safed circles, chaand (radius 26, (225, 70), `#ffeec2`) aur uspar kaala circle (radius 24, (236, 62), `#070b1f`). Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #070b1f; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Starry night"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function stars(n, seed) {
  let s = seed;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  return Array.from({ length: n }, () => [
    r(next() * 300),
    r(next() * 300),
    r(next() * 2),
  ]);
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function stars(n, seed) {
  let s = seed;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  return Array.from({ length: n }, () => [
    r(next() * 300),
    r(next() * 300),
    r(next() * 2),
  ]);
}

const dot = (x, y, size, color) => {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, size, 0, 7);
  c.fill();
};
for (const [x, y, size] of stars(220, 42)) dot(x, y, size, 'white');
dot(225, 70, 26, '#ffeec2');
dot(236, 62, 24, '#070b1f');`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/stars\\\\([\\\\s\\\\S]*stars\\\\b/","Use your function stars","Apna function stars use karo"]]},["true"]);` } },
    { h: { en: 'Koch snowflake', hi: 'Koch snowflake' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `koch(a, b, depth)`: replace the piece from a to b by four pieces (a, one third, the tip, two thirds), `depth` times: list of the points without b. The tip is the first third turned by −60° around it.', hi: '**Step 1.** `koch(a, b, depth)` likho: a se b ke tukde ko chaar tukdon se badlo (a, ek tihaai, choti, do tihaai), `depth` baar: points ki list bina b. Choti = pehla tihaai −60° ghuma hua.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #0b3a5b; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Koch snowflake"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function koch(a, b, depth) {
  if (!depth) return [a];
  const [dx, dy] = [(b[0] - a[0]) / 3, (b[1] - a[1]) / 3];
  const p = [a[0] + dx, a[1] + dy];
  const q = [a[0] + 2 * dx, a[1] + 2 * dy];
  const h = Math.sqrt(3) / 2;
  const tip = [p[0] + dx / 2 + dy * h, p[1] + dy / 2 - dx * h];
  return [
    [a, p],
    [p, tip],
    [tip, q],
    [q, b],
  ].flatMap(([x, y]) => koch(x, y, depth - 1));
}`, test: 'return jsx({"do":[["x","koch([0, 0], [90, 0], 1).map((p) => p.map(r))"],["x","koch([0, 0], [9, 0], 3).length"]]},["[[0, 0], [30, 0], [45, -26], [60, 0]]","64"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: the three sides of the triangle (40, 90), (260, 90), (150, 280) with depth 4, filled with white. The pen is `c`.', hi: '**Step 2.** Ab tasveer: triangle (40, 90), (260, 90), (150, 280) ki teen sides depth 4, safed bhari. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #0b3a5b; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Koch snowflake"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function koch(a, b, depth) {
  if (!depth) return [a];
  const [dx, dy] = [(b[0] - a[0]) / 3, (b[1] - a[1]) / 3];
  const p = [a[0] + dx, a[1] + dy];
  const q = [a[0] + 2 * dx, a[1] + 2 * dy];
  const h = Math.sqrt(3) / 2;
  const tip = [p[0] + dx / 2 + dy * h, p[1] + dy / 2 - dx * h];
  return [
    [a, p],
    [p, tip],
    [tip, q],
    [q, b],
  ].flatMap(([x, y]) => koch(x, y, depth - 1));
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function koch(a, b, depth) {
  if (!depth) return [a];
  const [dx, dy] = [(b[0] - a[0]) / 3, (b[1] - a[1]) / 3];
  const p = [a[0] + dx, a[1] + dy];
  const q = [a[0] + 2 * dx, a[1] + 2 * dy];
  const h = Math.sqrt(3) / 2;
  const tip = [p[0] + dx / 2 + dy * h, p[1] + dy / 2 - dx * h];
  return [
    [a, p],
    [p, tip],
    [tip, q],
    [q, b],
  ].flatMap(([x, y]) => koch(x, y, depth - 1));
}

const corners = [
  [40, 90],
  [260, 90],
  [150, 280],
];
c.fillStyle = 'white';
c.beginPath();
corners.forEach((p, i) =>
  koch(p, corners[(i + 1) % 3], 4).forEach(([x, y]) => c.lineTo(x, y)),
);
c.fill();`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/koch\\\\([\\\\s\\\\S]*koch\\\\b/","Use your function koch","Apna function koch use karo"]]},["true"]);` } },
    { h: { en: 'Sierpinski triangle', hi: 'Sierpinski triangle' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `triangles(p, depth)`: the small triangles that are left: divide `p` (three points) into the three corner triangles by the middles of the sides, `depth` times.', hi: '**Step 1.** `triangles(p, depth)` likho: bache hue chhote triangles: `p` (teen points) ko sides ke beech se teen kono ke triangles mein baanto, `depth` baar.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #fdf3e7; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Sierpinski triangle"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function triangles(p, depth) {
  if (!depth) return [p];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return p.flatMap((a, i) =>
    triangles(
      [a, mid(a, p[(i + 1) % 3]), mid(a, p[(i + 2) % 3])],
      depth - 1,
    ),
  );
}`, test: 'return jsx({"do":[["x","triangles([[0, 0], [8, 0], [0, 8]], 1)"],["x","triangles([[0, 0], [8, 0], [0, 8]], 4).length"]]},["[[[0, 0], [4, 0], [0, 4]], [[8, 0], [4, 4], [4, 0]], [[0, 8], [0, 4], [4, 4]]]","81"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: depth 5 for (150, 20), (20, 270), (280, 270), filled with `#d1495b`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: (150, 20), (20, 270), (280, 270) depth 5, `#d1495b` se bhare. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #fdf3e7; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Sierpinski triangle"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function triangles(p, depth) {
  if (!depth) return [p];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return p.flatMap((a, i) =>
    triangles(
      [a, mid(a, p[(i + 1) % 3]), mid(a, p[(i + 2) % 3])],
      depth - 1,
    ),
  );
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function triangles(p, depth) {
  if (!depth) return [p];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return p.flatMap((a, i) =>
    triangles(
      [a, mid(a, p[(i + 1) % 3]), mid(a, p[(i + 2) % 3])],
      depth - 1,
    ),
  );
}

c.fillStyle = '#d1495b';
for (const t of triangles(
  [
    [150, 20],
    [20, 270],
    [280, 270],
  ],
  5,
)) {
  c.beginPath();
  for (const [x, y] of t) c.lineTo(x, y);
  c.fill();
}`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/triangles\\\\([\\\\s\\\\S]*triangles\\\\b/","Use your function triangles","Apna function triangles use karo"]]},["true"]);` } },
    { h: { en: 'Truchet tiles', hi: 'Truchet tiles' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `turns(n, seed)`: for n × n tiles a list of rows with 0 or 1: `s = (s × 9301 + 49297) % 233280` for each tile, 1 if `s` is at least 116640.', hi: '**Step 1.** `turns(n, seed)` likho: n × n tiles ke liye rows ki list 0 ya 1: har tile `s = (s × 9301 + 49297) % 233280`, `s` kam se kam 116640 ho toh 1.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #143642; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Truchet tiles"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function turns(n, seed) {
  let s = seed;
  return Array.from({ length: n }, () =>
    Array.from({ length: n }, () => {
      s = (s * 9301 + 49297) % 233280;
      return s >= 116640 ? 1 : 0;
    }),
  );
}`, test: 'return jsx({"do":[["x","turns(3, 5)"],["x","turns(2, 1)"]]},["[[0, 1, 1], [1, 1, 0], [0, 0, 1]]","[[0, 1], [0, 1]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: 12 × 12 tiles of 25 px (seed 3): two quarter circles of radius 12.5 around opposite corners (0: top left and bottom right, 1: the others), `lineWidth` 5, `#f2c14e`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: 25 px ki 12 × 12 tiles (seed 3): saamne ke kono ke gird radius 12.5 ke do quarter circles (0: upar-baayein aur neeche-daayein, 1: baaki), `lineWidth` 5, `#f2c14e`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #143642; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Truchet tiles"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function turns(n, seed) {
  let s = seed;
  return Array.from({ length: n }, () =>
    Array.from({ length: n }, () => {
      s = (s * 9301 + 49297) % 233280;
      return s >= 116640 ? 1 : 0;
    }),
  );
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function turns(n, seed) {
  let s = seed;
  return Array.from({ length: n }, () =>
    Array.from({ length: n }, () => {
      s = (s * 9301 + 49297) % 233280;
      return s >= 116640 ? 1 : 0;
    }),
  );
}

c.strokeStyle = '#f2c14e';
c.lineWidth = 5;
turns(12, 3).forEach((row, y) =>
  row.forEach((t, x) => {
    const [a, b] = [x * 25, y * 25];
    const arcs = t
      ? [
          [a + 25, b, 0.5],
          [a, b + 25, 1.5],
        ]
      : [
          [a, b, 0],
          [a + 25, b + 25, 1],
        ];
    for (const [p, q, k] of arcs) {
      c.beginPath();
      c.arc(p, q, 12.5, k * Math.PI, (k + 0.5) * Math.PI);
      c.stroke();
    }
  }),
);`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/turns\\\\([\\\\s\\\\S]*turns\\\\b/","Use your function turns","Apna function turns use karo"]]},["true"]);` } },
    { h: { en: 'Waves', hi: 'Lehrein' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `wave(k)`: wave `k` as points for x = 0, 10 … 300: `y = 110 + k × 26 + 12 sin(x / 38 + k)` (one digit).', hi: '**Step 1.** `wave(k)` likho: lehar `k` ke points x = 0, 10 … 300: `y = 110 + k × 26 + 12 sin(x / 38 + k)` (ek digit).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #f4d6a0; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Waves"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function wave(k) {
  return Array.from({ length: 31 }, (_, i) => [
    i * 10,
    r(110 + k * 26 + 12 * Math.sin((i * 10) / 38 + k)),
  ]);
}`, test: 'return jsx({"do":[["x","wave(0).slice(0, 3)"],["x","wave(2).at(-1)"]]},["[[0, 110], [10, 113.1], [20, 116]]","[300, 156.6]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: a sun (radius 34 at (210, 80), `#ef6f4d`) and seven waves from back to front, each filled down to the lower edge, colours `hsl(200 60% ${70 - k * 8}%)`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: suraj (radius 34, (210, 80), `#ef6f4d`) aur peeche se aage saat lehrein, neeche tak bhari, rang `hsl(200 60% ${70 - k * 8}%)`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #f4d6a0; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Waves"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function wave(k) {
  return Array.from({ length: 31 }, (_, i) => [
    i * 10,
    r(110 + k * 26 + 12 * Math.sin((i * 10) / 38 + k)),
  ]);
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function wave(k) {
  return Array.from({ length: 31 }, (_, i) => [
    i * 10,
    r(110 + k * 26 + 12 * Math.sin((i * 10) / 38 + k)),
  ]);
}

c.fillStyle = '#ef6f4d';
c.beginPath();
c.arc(210, 80, 34, 0, 7);
c.fill();
for (let k = 0; k < 7; k++) {
  c.fillStyle = \`hsl(200 60% \${70 - k * 8}%)\`;
  c.beginPath();
  for (const [x, y] of wave(k)) c.lineTo(x, y);
  c.lineTo(300, 300);
  c.lineTo(0, 300);
  c.fill();
}`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/wave\\\\([\\\\s\\\\S]*wave\\\\b/","Use your function wave","Apna function wave use karo"]]},["true"]);` } },
    { h: { en: 'Mandala', hi: 'Mandala' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `petal(k, n)`: petal `k` of `n`: `{ angle, hue }`: the angle in degrees and a hue around the colour circle, both `k / n × 360`.', hi: '**Step 1.** `petal(k, n)` likho: `n` mein se petal `k`: `{ angle, hue }`: angle degrees mein aur hue rang circle par, dono `k / n × 360`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #2d1236; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Mandala"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function petal(k, n) {
  return { angle: (k / n) * 360, hue: (k / n) * 360 };
}`, test: 'return jsx({"do":[["x","petal(1, 4)"],["x","petal(5, 12)"]]},["{ angle: 90, hue: 90 }","{ angle: 150, hue: 150 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: three rings: 12 petals each with `translate` to the middle and `rotate`; ring j (0–2): ellipse at x `40 + j × 38`, radii `22, 9 + j × 3`, `hsl(hue 80% 65% / .75)`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: teen rings: har ek 12 petals, beech mein `translate` aur `rotate`; ring j (0–2): ellipse x `40 + j × 38`, radii `22, 9 + j × 3`, `hsl(hue 80% 65% / .75)`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #2d1236; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Mandala"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function petal(k, n) {
  return { angle: (k / n) * 360, hue: (k / n) * 360 };
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function petal(k, n) {
  return { angle: (k / n) * 360, hue: (k / n) * 360 };
}

for (let j = 0; j < 3; j++)
  for (let k = 0; k < 12; k++) {
    const { angle, hue } = petal(k, 12);
    c.save();
    c.translate(150, 150);
    c.rotate((angle * Math.PI) / 180);
    c.fillStyle = \`hsl(\${hue} 80% 65% / .75)\`;
    c.beginPath();
    c.ellipse(40 + j * 38, 0, 22, 9 + j * 3, 0, 0, 7);
    c.fill();
    c.restore();
  }`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/petal\\\\([\\\\s\\\\S]*petal\\\\b/","Use your function petal","Apna function petal use karo"]]},["true"]);` } },
    { h: { en: 'Mountains', hi: 'Pahaad' } },
    { result: 19 },
    { exercise: { task: { en: '**Step 1.** Write `ridge(k)`: mountain chain `k`: points for x = 0, 20 … 300: `y = 120 + 45 k − 34 · abs(sin(x / 47 + 2 k)) − 10 · abs(sin(x / 13 + k))` (one digit).', hi: '**Step 1.** `ridge(k)` likho: pahaadon ki qatar `k`: points x = 0, 20 … 300: `y = 120 + 45 k − 34 · abs(sin(x / 47 + 2 k)) − 10 · abs(sin(x / 13 + k))` (ek digit).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #cfe5f1; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Mountains"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function ridge(k) {
  return Array.from({ length: 16 }, (_, i) => {
    const x = i * 20;
    return [
      x,
      r(
        120 +
          45 * k -
          34 * Math.abs(Math.sin(x / 47 + 2 * k)) -
          10 * Math.abs(Math.sin(x / 13 + k)),
      ),
    ];
  });
}`, test: 'return jsx({"do":[["x","ridge(0).slice(0, 3)"],["x","ridge(3)[7]"]]},["[[0, 120], [20, 96], [40, 93.8]]","[140, 231]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: four chains from back to front, filled down to the edge: `hsl(210 35% ${74 - k * 16}%)`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: peeche se aage chaar qatarein, neeche tak bhari: `hsl(210 35% ${74 - k * 16}%)`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #cfe5f1; border-radius: 0px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Mountains"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function ridge(k) {
  return Array.from({ length: 16 }, (_, i) => {
    const x = i * 20;
    return [
      x,
      r(
        120 +
          45 * k -
          34 * Math.abs(Math.sin(x / 47 + 2 * k)) -
          10 * Math.abs(Math.sin(x / 13 + k)),
      ),
    ];
  });
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function ridge(k) {
  return Array.from({ length: 16 }, (_, i) => {
    const x = i * 20;
    return [
      x,
      r(
        120 +
          45 * k -
          34 * Math.abs(Math.sin(x / 47 + 2 * k)) -
          10 * Math.abs(Math.sin(x / 13 + k)),
      ),
    ];
  });
}

for (let k = 0; k < 4; k++) {
  c.fillStyle = \`hsl(210 35% \${74 - k * 16}%)\`;
  c.beginPath();
  for (const [x, y] of ridge(k)) c.lineTo(x, y);
  c.lineTo(300, 300);
  c.lineTo(0, 300);
  c.fill();
}`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/ridge\\\\([\\\\s\\\\S]*ridge\\\\b/","Use your function ridge","Apna function ridge use karo"]]},["true"]);` } },
    { h: { en: 'Lissajous figure', hi: 'Lissajous figure' } },
    { result: 21 },
    { exercise: { task: { en: '**Step 1.** Write `point(t, a, b)`: `[150 + 125 sin(a t + π / 2), 150 + 125 sin(b t)]` (one digit).', hi: '**Step 1.** `point(t, a, b)` likho: `[150 + 125 sin(a t + π / 2), 150 + 125 sin(b t)]` (ek digit).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #101010; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Lissajous figure"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function point(t, a, b) {
  return [
    r(150 + 125 * Math.sin(a * t + Math.PI / 2)),
    r(150 + 125 * Math.sin(b * t)),
  ];
}`, test: 'return jsx({"do":[["x","point(0, 3, 2)"],["x","point(1, 5, 4)"]]},["[275, 150]","[185.5, 55.4]"]);' } },
    { exercise: { task: { en: '**Step 2.** Now the picture: the closed curve for a = 5, b = 4 with 600 steps from 0 to 2π, `lineWidth` 3, colour `#7CFFB2`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: a = 5, b = 4 ki band curve, 0 se 2π, 600 steps, `lineWidth` 3, rang `#7CFFB2`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #101010; border-radius: 18px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Lissajous figure"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function point(t, a, b) {
  return [
    r(150 + 125 * Math.sin(a * t + Math.PI / 2)),
    r(150 + 125 * Math.sin(b * t)),
  ];
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function point(t, a, b) {
  return [
    r(150 + 125 * Math.sin(a * t + Math.PI / 2)),
    r(150 + 125 * Math.sin(b * t)),
  ];
}

c.strokeStyle = '#7CFFB2';
c.lineWidth = 3;
c.beginPath();
for (let i = 0; i <= 600; i++)
  c.lineTo(...point((i / 600) * 2 * Math.PI, 5, 4));
c.closePath();
c.stroke();`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/point\\\\([\\\\s\\\\S]*point\\\\b/","Use your function point","Apna function point use karo"]]},["true"]);` } },
    { h: { en: 'Pixel heart', hi: 'Pixel dil' } },
    { result: 23 },
    { exercise: { task: { en: `**Step 1.** Write \`pixels(rows)\`: from texts such as \`'.xx.'\` a list \`[x, y]\` of all places with \`x\`.`, hi: `**Step 1.** \`pixels(rows)\` likho: \`'.xx.'\` jaise texts se \`x\` wali saari jagah \`[x, y]\`.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #fff0f3; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Pixel heart"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

// Step 1: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function pixels(rows) {
  return rows.flatMap((row, y) =>
    [...row].flatMap((sign, x) => (sign === 'x' ? [[x, y]] : [])),
  );
}`, test: `return jsx({"do":[["x","pixels(['x.', '.x'])"],["x","pixels(['...']).length"]]},["[[0, 0], [1, 1]]","0"]);` } },
    { exercise: { task: { en: '**Step 2.** Now the picture: the heart in squares of 28 px (gap 2), beginning at (24, 40), colour `#e0245e`. The pen is `c`.', hi: '**Step 2.** Ab tasveer: dil 28 px ke squares (gap 2) mein, (24, 40) se, rang `#e0245e`. Pen `c` hai.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #15171c; }
  canvas { display: block; width: min(100%, 340px); margin: auto; background: #fff0f3; border-radius: 6px; box-shadow: 0 16px 40px #000a; }
}
</style>
<canvas id="cv" width="300" height="300" aria-label="Pixel heart"></canvas>`, starter: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function pixels(rows) {
  return rows.flatMap((row, y) =>
    [...row].flatMap((sign, x) => (sign === 'x' ? [[x, y]] : [])),
  );
}

// Step 2: write here`, solution: `const c = document.querySelector('#cv').getContext('2d');
const r = (x) => Math.round(x * 10) / 10;

function pixels(rows) {
  return rows.flatMap((row, y) =>
    [...row].flatMap((sign, x) => (sign === 'x' ? [[x, y]] : [])),
  );
}

c.fillStyle = '#e0245e';
for (const [x, y] of pixels([
  '.xx...xx.',
  'xxxx.xxxx',
  'xxxxxxxxx',
  'xxxxxxxxx',
  '.xxxxxxx.',
  '..xxxxx..',
  '...xxx...',
  '....x....',
]))
  c.fillRect(16 + x * 30, 34 + y * 30, 28, 28);`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#cv').getContext('2d').getImageData(0, 0, 300, 300).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > 600; })()","Is something painted?","Kuch bana hai?"]],"src":[["/pixels\\\\([\\\\s\\\\S]*pixels\\\\b/","Use your function pixels","Apna function pixels use karo"]]},["true"]);` } },
  ],
};
