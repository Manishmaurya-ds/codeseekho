export default {
  id: 'js-pj-chart-2',
  title: { en: 'Charts: for experts', hi: 'Charts: experts ke liye' },
  blocks: [
    { h: { en: 'Dots with trend', hi: 'Trend wale dots' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `trend(points)`: least squares: `[m, b]` of the line `y = m x + b`: `m = (n · sum(x·y) − sum(x) · sum(y)) / (n · sum(x²) − sum(x)²)`, `b = (sum(y) − m · sum(x)) / n`, two digits.', hi: '**Step 1.** `trend(points)` likho: least squares: line `y = m x + b` ka `[m, b]`: `m = (n · sum(x·y) − sum(x) · sum(y)) / (n · sum(x²) − sum(x)²)`, `b = (sum(y) − m · sum(x)) / n`, do digits.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Dots with trend</h2><svg id="pic" viewBox="0 0 300 160" role="img" aria-label="Dots with trend"></svg></section>`, starter: `const data = [
  [1, 2.1],
  [2, 2.9],
  [3, 4.2],
  [4, 4.8],
  [5, 6.1],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = [
  [1, 2.1],
  [2, 2.9],
  [3, 4.2],
  [4, 4.8],
  [5, 6.1],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function trend(points) {
  const n = points.length;
  const sum = (f) => points.reduce((s, p) => s + f(p), 0);
  const [sx, sy] = [sum(([x]) => x), sum(([, y]) => y)];
  const m =
    (n * sum(([x, y]) => x * y) - sx * sy) /
    (n * sum(([x]) => x * x) - sx * sx);
  return [m, (sy - m * sx) / n].map((v) => Math.round(v * 100) / 100);
}`, test: 'return jsx({"do":[["x","trend(data)"],["x","trend([[0, 1], [1, 3], [2, 5]])"]]},["[0.99, 1.05]","[2, 1]"]);' } },
    { exercise: { task: { en: '**Step 2.** Draw the points as `circle` (r 6, `cx = x × 50`, `cy = 160 − y × 22`) and the line from x = 0 to x = 6 as `line` in the same coordinates. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Points `circle` (r 6, `cx = x × 50`, `cy = 160 − y × 22`) aur line x = 0 se x = 6 tak `line`, same coordinates. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Dots with trend</h2><svg id="pic" viewBox="0 0 300 160" role="img" aria-label="Dots with trend"></svg></section>`, starter: `const data = [
  [1, 2.1],
  [2, 2.9],
  [3, 4.2],
  [4, 4.8],
  [5, 6.1],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function trend(points) {
  const n = points.length;
  const sum = (f) => points.reduce((s, p) => s + f(p), 0);
  const [sx, sy] = [sum(([x]) => x), sum(([, y]) => y)];
  const m =
    (n * sum(([x, y]) => x * y) - sx * sy) /
    (n * sum(([x]) => x * x) - sx * sx);
  return [m, (sy - m * sx) / n].map((v) => Math.round(v * 100) / 100);
}

// Step 2: write here`, solution: `const data = [
  [1, 2.1],
  [2, 2.9],
  [3, 4.2],
  [4, 4.8],
  [5, 6.1],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function trend(points) {
  const n = points.length;
  const sum = (f) => points.reduce((s, p) => s + f(p), 0);
  const [sx, sy] = [sum(([x]) => x), sum(([, y]) => y)];
  const m =
    (n * sum(([x, y]) => x * y) - sx * sy) /
    (n * sum(([x]) => x * x) - sx * sx);
  return [m, (sy - m * sx) / n].map((v) => Math.round(v * 100) / 100);
}

const px = (x) => x * 50;
const py = (y) => r(160 - y * 22);
const [m, b] = trend(data);
draw('line', {
  x1: px(0),
  y1: py(b),
  x2: px(6),
  y2: py(6 * m + b),
  'stroke-width': 3,
});
for (const [x, y] of data) draw('circle', { cx: px(x), cy: py(y), r: 6 });`, test: `return jsx({"do":[["x","[document.querySelectorAll('circle').length, ['x1', 'y1', 'x2', 'y2'].map((k) => document.querySelector('line').getAttribute(k))]"]]},["[5, [\\"0\\", \\"136.9\\", \\"300\\", \\"6.2\\"]]"]);` } },
    { h: { en: 'Progress list', hi: 'Progress list' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `levels(data)`: `{ name, width, level }`: `width` of 280 px by percent; `level` from 80 on `strong`, from 50 `good`, otherwise `learning`. Round with `r` where it is necessary.', hi: '**Step 1.** `levels(data)` likho: `{ name, width, level }`: 280 px ki `width` percent se; `level` 80 se `strong`, 50 se `good`, warna `learning`. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 14px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Progress list</h2><svg id="pic" viewBox="0 0 300 160" role="img" aria-label="Progress list"></svg></section>`, starter: `const data = [
  ['HTML', 100],
  ['CSS', 85],
  ['JavaScript', 40],
  ['SQL', 65],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = [
  ['HTML', 100],
  ['CSS', 85],
  ['JavaScript', 40],
  ['SQL', 65],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function levels(data) {
  return data.map(([name, p]) => ({
    name,
    width: r(p * 2.8),
    level: p >= 80 ? 'strong' : p >= 50 ? 'good' : 'learning',
  }));
}`, test: `return jsx({"do":[["x","levels(data)"],["x","levels([['a', 80], ['b', 49]])"]]},[["[{ name: \\"HTML\\", width: 280, level: \\"strong\\" }, { name: \\"CSS\\", width: 238, level: \\"strong\\" }, { name: \\"JavaScript\\", width: 112, level: \\"learning\\" }, { name: \\"SQL\\", width: 182, level: \\"good\\" }]","[{ level: \\"strong\\", name: \\"HTML\\", width: 280 }, { level: \\"strong\\", name: \\"CSS\\", width: 238 }, { level: \\"learning\\", name: \\"JavaScript\\", width: 112 }, { level: \\"good\\", name: \\"SQL\\", width: 182 }]"],["[{ name: \\"a\\", width: 224, level: \\"strong\\" }, { name: \\"b\\", width: 137.2, level: \\"learning\\" }]","[{ level: \\"strong\\", name: \\"a\\", width: 224 }, { level: \\"learning\\", name: \\"b\\", width: 137.2 }]"]]);` } },
    { exercise: { task: { en: '**Step 2.** For each entry (every 40 px): text `HTML · strong` at `y + 12`, a `rect` of 280 × 10 (class `grid`) at `y + 18`, and on it the filled `rect` with the right width. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Har entry (har 40 px): text `HTML · strong` `y + 12` par, 280 × 10 ka `rect` (class `grid`) `y + 18` par, uspar sahi width wala bhara `rect`. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 14px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Progress list</h2><svg id="pic" viewBox="0 0 300 160" role="img" aria-label="Progress list"></svg></section>`, starter: `const data = [
  ['HTML', 100],
  ['CSS', 85],
  ['JavaScript', 40],
  ['SQL', 65],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function levels(data) {
  return data.map(([name, p]) => ({
    name,
    width: r(p * 2.8),
    level: p >= 80 ? 'strong' : p >= 50 ? 'good' : 'learning',
  }));
}

// Step 2: write here`, solution: `const data = [
  ['HTML', 100],
  ['CSS', 85],
  ['JavaScript', 40],
  ['SQL', 65],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function levels(data) {
  return data.map(([name, p]) => ({
    name,
    width: r(p * 2.8),
    level: p >= 80 ? 'strong' : p >= 50 ? 'good' : 'learning',
  }));
}

levels(data).forEach(({ name, width, level }, i) => {
  const y = i * 40;
  draw('text', { x: 0, y: y + 12 }, \`\${name} · \${level}\`);
  draw('rect', {
    x: 0,
    y: y + 18,
    width: 280,
    height: 10,
    rx: 5,
    class: 'grid',
  });
  draw('rect', { x: 0, y: y + 18, width, height: 10, rx: 5 });
});`, test: `return jsx({"do":[["x","[see('text'), [...document.querySelectorAll('rect:not(.grid)')].map((e) => e.getAttribute('width'))]"]]},["[[\\"HTML · strong\\", \\"CSS · strong\\", \\"JavaScript · learning\\", \\"SQL · good\\"], [\\"280\\", \\"238\\", \\"112\\", \\"182\\"]]"]);` } },
    { h: { en: 'Timeline', hi: 'Timeline' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `gantt(tasks)`: a Gantt chart: `{ name, x, width, y }` on 300 px; the time goes from the earliest start to the latest end; `y = i × 34`. Round with `r` where it is necessary.', hi: '**Step 1.** `gantt(tasks)` likho: Gantt chart: 300 px par `{ name, x, width, y }`; time sabse pehle start se sabse baad ke end tak; `y = i × 34`. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 22px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Timeline</h2><svg id="pic" viewBox="0 0 300 140" role="img" aria-label="Timeline"></svg></section>`, starter: `const data = [
  ['Plan', 0, 4],
  ['Design', 3, 8],
  ['Code', 6, 16],
  ['Test', 14, 20],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = [
  ['Plan', 0, 4],
  ['Design', 3, 8],
  ['Code', 6, 16],
  ['Test', 14, 20],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function gantt(tasks) {
  const start = Math.min(...tasks.map(([, a]) => a));
  const end = Math.max(...tasks.map(([, , b]) => b));
  const k = 300 / (end - start);
  return tasks.map(([name, a, b], i) => ({
    name,
    x: r((a - start) * k),
    width: r((b - a) * k),
    y: i * 34,
  }));
}`, test: `return jsx({"do":[["x","gantt(data)"],["x","gantt([['a', 10, 20], ['b', 15, 30]])"]]},[["[{ name: \\"Plan\\", x: 0, width: 60, y: 0 }, { name: \\"Design\\", x: 45, width: 75, y: 34 }, { name: \\"Code\\", x: 90, width: 150, y: 68 }, { name: \\"Test\\", x: 210, width: 90, y: 102 }]","[{ name: \\"Plan\\", width: 60, x: 0, y: 0 }, { name: \\"Design\\", width: 75, x: 45, y: 34 }, { name: \\"Code\\", width: 150, x: 90, y: 68 }, { name: \\"Test\\", width: 90, x: 210, y: 102 }]"],["[{ name: \\"a\\", x: 0, width: 150, y: 0 }, { name: \\"b\\", x: 75, width: 225, y: 34 }]","[{ name: \\"a\\", width: 150, x: 0, y: 0 }, { name: \\"b\\", width: 225, x: 75, y: 34 }]"]]);` } },
    { exercise: { task: { en: '**Step 2.** Draw a `rect` (height 26, `rx` 6) for each task and the name on it: `text` at `x + 8`, `y + 18`, class `on`. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Har task ka `rect` (height 26, `rx` 6) aur uspar naam: `text` `x + 8`, `y + 18`, class `on`. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 22px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Timeline</h2><svg id="pic" viewBox="0 0 300 140" role="img" aria-label="Timeline"></svg></section>`, starter: `const data = [
  ['Plan', 0, 4],
  ['Design', 3, 8],
  ['Code', 6, 16],
  ['Test', 14, 20],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function gantt(tasks) {
  const start = Math.min(...tasks.map(([, a]) => a));
  const end = Math.max(...tasks.map(([, , b]) => b));
  const k = 300 / (end - start);
  return tasks.map(([name, a, b], i) => ({
    name,
    x: r((a - start) * k),
    width: r((b - a) * k),
    y: i * 34,
  }));
}

// Step 2: write here`, solution: `const data = [
  ['Plan', 0, 4],
  ['Design', 3, 8],
  ['Code', 6, 16],
  ['Test', 14, 20],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function gantt(tasks) {
  const start = Math.min(...tasks.map(([, a]) => a));
  const end = Math.max(...tasks.map(([, , b]) => b));
  const k = 300 / (end - start);
  return tasks.map(([name, a, b], i) => ({
    name,
    x: r((a - start) * k),
    width: r((b - a) * k),
    y: i * 34,
  }));
}

for (const { name, ...box } of gantt(data)) {
  draw('rect', { ...box, height: 26, rx: 6 });
  draw('text', { x: box.x + 8, y: box.y + 18, class: 'on' }, name);
}`, test: `return jsx({"do":[["x","[[...document.querySelectorAll('rect')].map((e) => [e.getAttribute('x'), e.getAttribute('width')]), see('text')]"]]},["[[[\\"0\\", \\"60\\"], [\\"45\\", \\"75\\"], [\\"90\\", \\"150\\"], [\\"210\\", \\"90\\"]], [\\"Plan\\", \\"Design\\", \\"Code\\", \\"Test\\"]]"]);` } },
    { h: { en: 'Tree map', hi: 'Tree map' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `treemap(data)`: divide 300 × 160 again and again: each entry (big ones first) takes its share of the rest, alternately as a column on the left and a row at the top: `{ name, x, y, width, height }`. Round with `r` where it is necessary.', hi: '**Step 1.** `treemap(data)` likho: 300 × 160 ko baar baar baanto: har entry (badi pehle) bache hue ka apna hissa leti hai, baari baari baayein column aur upar row: `{ name, x, y, width, height }`. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; }  svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Tree map</h2><svg id="pic" viewBox="0 0 300 165" role="img" aria-label="Tree map"></svg></section>`, starter: `const data = [
  ['Videos', 50],
  ['Photos', 30],
  ['Apps', 15],
  ['Music', 5],
];
const r = (x) => Math.round(x * 10) / 10;
const color = (i) =>
  ['#2f6fed', '#f2994a', '#27ae8f', '#c2417c', '#8464d6'][i % 5];
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = [
  ['Videos', 50],
  ['Photos', 30],
  ['Apps', 15],
  ['Music', 5],
];
const r = (x) => Math.round(x * 10) / 10;
const color = (i) =>
  ['#2f6fed', '#f2994a', '#27ae8f', '#c2417c', '#8464d6'][i % 5];
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function treemap(data) {
  let [x, y, w, h] = [0, 0, 300, 160];
  let left = data.reduce((s, [, v]) => s + v, 0);
  return data
    .toSorted((a, b) => b[1] - a[1])
    .map(([name, v], i) => {
      const share = v / left;
      left -= v;
      const box =
        i % 2
          ? { name, x: r(x), y: r(y), width: r(w), height: r(h * share) }
          : { name, x: r(x), y: r(y), width: r(w * share), height: r(h) };
      if (i % 2) {
        y += h * share;
        h -= h * share;
      } else {
        x += w * share;
        w -= w * share;
      }
      return box;
    });
}`, test: `return jsx({"do":[["x","treemap(data)"],["x","treemap([['a', 1], ['b', 1]])"]]},[["[{ name: \\"Videos\\", x: 0, y: 0, width: 150, height: 160 }, { name: \\"Photos\\", x: 150, y: 0, width: 150, height: 96 }, { name: \\"Apps\\", x: 150, y: 96, width: 112.5, height: 64 }, { name: \\"Music\\", x: 262.5, y: 96, width: 37.5, height: 64 }]","[{ height: 160, name: \\"Videos\\", width: 150, x: 0, y: 0 }, { height: 96, name: \\"Photos\\", width: 150, x: 150, y: 0 }, { height: 64, name: \\"Apps\\", width: 112.5, x: 150, y: 96 }, { height: 64, name: \\"Music\\", width: 37.5, x: 262.5, y: 96 }]"],["[{ name: \\"a\\", x: 0, y: 0, width: 150, height: 160 }, { name: \\"b\\", x: 150, y: 0, width: 150, height: 160 }]","[{ height: 160, name: \\"a\\", width: 150, x: 0, y: 0 }, { height: 160, name: \\"b\\", width: 150, x: 150, y: 0 }]"]]);` } },
    { exercise: { task: { en: '**Step 2.** Draw each part as `rect` with `color(i)`, a white `stroke` of 3, and its name at `x + 10`, `y + 22` (class `on`). The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Har hissa `rect`, `color(i)`, safed `stroke` 3, aur naam `x + 10`, `y + 22` (class `on`). Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; }  svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Tree map</h2><svg id="pic" viewBox="0 0 300 165" role="img" aria-label="Tree map"></svg></section>`, starter: `const data = [
  ['Videos', 50],
  ['Photos', 30],
  ['Apps', 15],
  ['Music', 5],
];
const r = (x) => Math.round(x * 10) / 10;
const color = (i) =>
  ['#2f6fed', '#f2994a', '#27ae8f', '#c2417c', '#8464d6'][i % 5];
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function treemap(data) {
  let [x, y, w, h] = [0, 0, 300, 160];
  let left = data.reduce((s, [, v]) => s + v, 0);
  return data
    .toSorted((a, b) => b[1] - a[1])
    .map(([name, v], i) => {
      const share = v / left;
      left -= v;
      const box =
        i % 2
          ? { name, x: r(x), y: r(y), width: r(w), height: r(h * share) }
          : { name, x: r(x), y: r(y), width: r(w * share), height: r(h) };
      if (i % 2) {
        y += h * share;
        h -= h * share;
      } else {
        x += w * share;
        w -= w * share;
      }
      return box;
    });
}

// Step 2: write here`, solution: `const data = [
  ['Videos', 50],
  ['Photos', 30],
  ['Apps', 15],
  ['Music', 5],
];
const r = (x) => Math.round(x * 10) / 10;
const color = (i) =>
  ['#2f6fed', '#f2994a', '#27ae8f', '#c2417c', '#8464d6'][i % 5];
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function treemap(data) {
  let [x, y, w, h] = [0, 0, 300, 160];
  let left = data.reduce((s, [, v]) => s + v, 0);
  return data
    .toSorted((a, b) => b[1] - a[1])
    .map(([name, v], i) => {
      const share = v / left;
      left -= v;
      const box =
        i % 2
          ? { name, x: r(x), y: r(y), width: r(w), height: r(h * share) }
          : { name, x: r(x), y: r(y), width: r(w * share), height: r(h) };
      if (i % 2) {
        y += h * share;
        h -= h * share;
      } else {
        x += w * share;
        w -= w * share;
      }
      return box;
    });
}

treemap(data).forEach(({ name, ...box }, i) => {
  draw('rect', {
    ...box,
    fill: color(i),
    stroke: 'white',
    'stroke-width': 3,
  });
  draw('text', { x: box.x + 10, y: box.y + 22, class: 'on' }, name);
});`, test: `return jsx({"do":[["x","[see('text'), [...document.querySelectorAll('rect')].map((e) => [e.getAttribute('width'), e.getAttribute('height')])]"]]},["[[\\"Videos\\", \\"Photos\\", \\"Apps\\", \\"Music\\"], [[\\"150\\", \\"160\\"], [\\"150\\", \\"96\\"], [\\"112.5\\", \\"64\\"], [\\"37.5\\", \\"64\\"]]]"]);` } },
    { h: { en: 'Candles of a price', hi: 'Price ki candles' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `candle(open, high, low, close)`: `{ top, height, y1, y2, up }` for the scale `y = 160 − price × 8`: the body from open to close (at least 1 high), the wick from high to low, `up` if it closed higher. Round with `r` where it is necessary.', hi: '**Step 1.** `candle(open, high, low, close)` likho: scale `y = 160 − price × 8` ke liye `{ top, height, y1, y2, up }`: body open se close (kam se kam 1), wick high se low, `up` agar zyada par band. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 14px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Candles of a price</h2><svg id="pic" viewBox="0 0 300 160" role="img" aria-label="Candles of a price"></svg></section>`, starter: `const data = [
  [10, 14, 9, 13],
  [13, 15, 12, 12],
  [12, 18, 11, 17],
  [17, 19, 15, 16],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = [
  [10, 14, 9, 13],
  [13, 15, 12, 12],
  [12, 18, 11, 17],
  [17, 19, 15, 16],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function candle(open, high, low, close) {
  const y = (p) => 160 - p * 8;
  return {
    top: y(Math.max(open, close)),
    height: Math.max(1, Math.abs(close - open) * 8),
    y1: y(high),
    y2: y(low),
    up: close > open,
  };
}`, test: 'return jsx({"do":[["x","candle(12, 18, 11, 17)"],["x","[candle(10, 14, 9, 13), candle(5, 6, 4, 5)]"]]},[["{ top: 24, height: 40, y1: 16, y2: 72, up: true }","{ height: 40, top: 24, up: true, y1: 16, y2: 72 }"],["[{ top: 56, height: 24, y1: 48, y2: 88, up: true }, { top: 120, height: 1, y1: 112, y2: 128, up: false }]","[{ height: 24, top: 56, up: true, y1: 48, y2: 88 }, { height: 1, top: 120, up: false, y1: 112, y2: 128 }]"]]);' } },
    { exercise: { task: { en: '**Step 2.** Draw a `line` (x `30 + i × 60`) and a `rect` (20 wide, centred) for each; class `up` or `down`. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Har ek ka `line` (x `30 + i × 60`) aur `rect` (20 chauda, beech); class `up` ya `down`. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 14px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Candles of a price</h2><svg id="pic" viewBox="0 0 300 160" role="img" aria-label="Candles of a price"></svg></section>`, starter: `const data = [
  [10, 14, 9, 13],
  [13, 15, 12, 12],
  [12, 18, 11, 17],
  [17, 19, 15, 16],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function candle(open, high, low, close) {
  const y = (p) => 160 - p * 8;
  return {
    top: y(Math.max(open, close)),
    height: Math.max(1, Math.abs(close - open) * 8),
    y1: y(high),
    y2: y(low),
    up: close > open,
  };
}

// Step 2: write here`, solution: `const data = [
  [10, 14, 9, 13],
  [13, 15, 12, 12],
  [12, 18, 11, 17],
  [17, 19, 15, 16],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function candle(open, high, low, close) {
  const y = (p) => 160 - p * 8;
  return {
    top: y(Math.max(open, close)),
    height: Math.max(1, Math.abs(close - open) * 8),
    y1: y(high),
    y2: y(low),
    up: close > open,
  };
}

data.forEach((day, i) => {
  const c = candle(...day);
  const x = 30 + i * 60;
  const name = c.up ? 'up' : 'down';
  draw('line', { x1: x, x2: x, y1: c.y1, y2: c.y2, class: name });
  draw('rect', {
    x: x - 10,
    y: c.top,
    width: 20,
    height: c.height,
    class: name,
  });
});`, test: `return jsx({"do":[["x","[...document.querySelectorAll('rect')].map((e) => [e.getAttribute('class'), e.getAttribute('y'), e.getAttribute('height')])"]]},["[[\\"up\\", \\"56\\", \\"24\\"], [\\"down\\", \\"56\\", \\"8\\"], [\\"up\\", \\"24\\", \\"40\\"], [\\"down\\", \\"24\\", \\"8\\"]]"]);` } },
    { h: { en: 'Waterfall', hi: 'Waterfall' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `waterfall(data)`: each value begins where the last one ended: `{ name, from, to }`, and at the end `{ name: "End", from: 0, to: sum }`. Round with `r` where it is necessary.', hi: '**Step 1.** `waterfall(data)` likho: har value wahan se jahan pichhli khatam: `{ name, from, to }`, aur ant mein `{ name: "End", from: 0, to: jod }`. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 22px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Waterfall</h2><svg id="pic" viewBox="0 0 300 185" role="img" aria-label="Waterfall"></svg></section>`, starter: `const data = [
  ['Start', 100],
  ['Sales', 60],
  ['Rent', -45],
  ['Tax', -20],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = [
  ['Start', 100],
  ['Sales', 60],
  ['Rent', -45],
  ['Tax', -20],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function waterfall(data) {
  let at = 0;
  const out = data.map(([name, v]) => {
    const from = at;
    at += v;
    return { name, from, to: at };
  });
  return [...out, { name: 'End', from: 0, to: at }];
}`, test: `return jsx({"do":[["x","waterfall(data)"],["x","waterfall([['a', 5], ['b', -5]])"]]},[["[{ name: \\"Start\\", from: 0, to: 100 }, { name: \\"Sales\\", from: 100, to: 160 }, { name: \\"Rent\\", from: 160, to: 115 }, { name: \\"Tax\\", from: 115, to: 95 }, { name: \\"End\\", from: 0, to: 95 }]","[{ from: 0, name: \\"Start\\", to: 100 }, { from: 100, name: \\"Sales\\", to: 160 }, { from: 160, name: \\"Rent\\", to: 115 }, { from: 115, name: \\"Tax\\", to: 95 }, { from: 0, name: \\"End\\", to: 95 }]"],["[{ name: \\"a\\", from: 0, to: 5 }, { name: \\"b\\", from: 5, to: 0 }, { name: \\"End\\", from: 0, to: 0 }]","[{ from: 0, name: \\"a\\", to: 5 }, { from: 5, name: \\"b\\", to: 0 }, { from: 0, name: \\"End\\", to: 0 }]"]]);` } },
    { exercise: { task: { en: '**Step 2.** Draw `rect` with x `i × 58`, width 44 on the scale `y = 160 − value`; class `down` if the value falls, otherwise `up`; the names at y 178. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** `rect` x `i × 58`, width 44, scale `y = 160 − value`; value gire toh class `down`, warna `up`; naam y 178 par. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 22px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Waterfall</h2><svg id="pic" viewBox="0 0 300 185" role="img" aria-label="Waterfall"></svg></section>`, starter: `const data = [
  ['Start', 100],
  ['Sales', 60],
  ['Rent', -45],
  ['Tax', -20],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function waterfall(data) {
  let at = 0;
  const out = data.map(([name, v]) => {
    const from = at;
    at += v;
    return { name, from, to: at };
  });
  return [...out, { name: 'End', from: 0, to: at }];
}

// Step 2: write here`, solution: `const data = [
  ['Start', 100],
  ['Sales', 60],
  ['Rent', -45],
  ['Tax', -20],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function waterfall(data) {
  let at = 0;
  const out = data.map(([name, v]) => {
    const from = at;
    at += v;
    return { name, from, to: at };
  });
  return [...out, { name: 'End', from: 0, to: at }];
}

waterfall(data).forEach(({ name, from, to }, i) => {
  draw('rect', {
    x: i * 58,
    y: 160 - Math.max(from, to),
    width: 44,
    height: Math.abs(to - from),
    class: to < from ? 'down' : 'up',
  });
  draw('text', { x: i * 58, y: 178 }, name);
});`, test: `return jsx({"do":[["x","[[...document.querySelectorAll('rect')].map((e) => [e.getAttribute('class'), e.getAttribute('y'), e.getAttribute('height')]), see('text')]"]]},["[[[\\"up\\", \\"60\\", \\"100\\"], [\\"up\\", \\"0\\", \\"60\\"], [\\"down\\", \\"0\\", \\"45\\"], [\\"down\\", \\"45\\", \\"20\\"], [\\"up\\", \\"65\\", \\"95\\"]], [\\"Start\\", \\"Sales\\", \\"Rent\\", \\"Tax\\", \\"End\\"]]"]);` } },
    { h: { en: 'Population pyramid', hi: 'Population pyramid' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `pyramid(rows)`: `{ name, y, left, right }` with the oldest group at the top: widths of 120 px at most, in proportion to the biggest number of all; `y = 34 × place`. Round with `r` where it is necessary.', hi: '**Step 1.** `pyramid(rows)` likho: `{ name, y, left, right }`, sabse badi umar upar: widths zyada se zyada 120 px, sabse bade number ke hisaab; `y = 34 × jagah`. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Population pyramid</h2><svg id="pic" viewBox="0 0 300 140" role="img" aria-label="Population pyramid"></svg></section>`, starter: `const data = [
  ['0-19', 34, 31],
  ['20-39', 32, 31],
  ['40-59', 22, 22],
  ['60+', 9, 11],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = [
  ['0-19', 34, 31],
  ['20-39', 32, 31],
  ['40-59', 22, 22],
  ['60+', 9, 11],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function pyramid(rows) {
  const max = Math.max(...rows.flatMap(([, a, b]) => [a, b]));
  return rows
    .toReversed()
    .map(([name, a, b], i) => ({
      name,
      y: i * 34,
      left: r((a / max) * 120),
      right: r((b / max) * 120),
    }));
}`, test: `return jsx({"do":[["x","pyramid(data)"],["x","pyramid([['a', 1, 2], ['b', 4, 3]])"]]},[["[{ name: \\"60+\\", y: 0, left: 31.8, right: 38.8 }, { name: \\"40-59\\", y: 34, left: 77.6, right: 77.6 }, { name: \\"20-39\\", y: 68, left: 112.9, right: 109.4 }, { name: \\"0-19\\", y: 102, left: 120, right: 109.4 }]","[{ left: 31.8, name: \\"60+\\", right: 38.8, y: 0 }, { left: 77.6, name: \\"40-59\\", right: 77.6, y: 34 }, { left: 112.9, name: \\"20-39\\", right: 109.4, y: 68 }, { left: 120, name: \\"0-19\\", right: 109.4, y: 102 }]"],["[{ name: \\"b\\", y: 0, left: 120, right: 90 }, { name: \\"a\\", y: 34, left: 30, right: 60 }]","[{ left: 120, name: \\"b\\", right: 90, y: 0 }, { left: 30, name: \\"a\\", right: 60, y: 34 }]"]]);` } },
    { exercise: { task: { en: '**Step 2.** The left `rect` ends at x 125, the right one begins at x 175 (height 26, class `up` and `down`), the name stands in the middle (x 150). The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Baayein `rect` x 125 par khatam, daayein x 175 se (height 26, class `up` aur `down`), naam beech (x 150). Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Population pyramid</h2><svg id="pic" viewBox="0 0 300 140" role="img" aria-label="Population pyramid"></svg></section>`, starter: `const data = [
  ['0-19', 34, 31],
  ['20-39', 32, 31],
  ['40-59', 22, 22],
  ['60+', 9, 11],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function pyramid(rows) {
  const max = Math.max(...rows.flatMap(([, a, b]) => [a, b]));
  return rows
    .toReversed()
    .map(([name, a, b], i) => ({
      name,
      y: i * 34,
      left: r((a / max) * 120),
      right: r((b / max) * 120),
    }));
}

// Step 2: write here`, solution: `const data = [
  ['0-19', 34, 31],
  ['20-39', 32, 31],
  ['40-59', 22, 22],
  ['60+', 9, 11],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function pyramid(rows) {
  const max = Math.max(...rows.flatMap(([, a, b]) => [a, b]));
  return rows
    .toReversed()
    .map(([name, a, b], i) => ({
      name,
      y: i * 34,
      left: r((a / max) * 120),
      right: r((b / max) * 120),
    }));
}

for (const { name, y, left, right } of pyramid(data)) {
  draw('rect', { x: 125 - left, y, width: left, height: 26, class: 'up' });
  draw('rect', { x: 175, y, width: right, height: 26, class: 'down' });
  draw(
    'text',
    { x: 150, y: y + 18, 'text-anchor': 'middle', 'font-size': 13 },
    name,
  );
}`, test: `return jsx({"do":[["x","[[...document.querySelectorAll('rect')].map((e) => [Number(e.getAttribute('x')).toFixed(1), e.getAttribute('width')]), see('text')]"]]},["[[[\\"93.2\\", \\"31.8\\"], [\\"175.0\\", \\"38.8\\"], [\\"47.4\\", \\"77.6\\"], [\\"175.0\\", \\"77.6\\"], [\\"12.1\\", \\"112.9\\"], [\\"175.0\\", \\"109.4\\"], [\\"5.0\\", \\"120\\"], [\\"175.0\\", \\"109.4\\"]], [\\"60+\\", \\"40-59\\", \\"20-39\\", \\"0-19\\"]]"]);` } },
    { h: { en: 'Activity calendar', hi: 'Activity calendar' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `calendar(counts)`: like the green squares of programmers: 7 days per column: `{ x, y, level }`, 18 px steps; `level` 0 for 0, 1 up to 3, 2 up to 6, otherwise 3.', hi: '**Step 1.** `calendar(counts)` likho: programmers ke hare squares jaisa: har column 7 din: `{ x, y, level }`, 18 px steps; `level` 0 ke liye 0, 3 tak 1, 6 tak 2, warna 3.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 14px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Activity calendar</h2><svg id="pic" viewBox="0 0 300 130" role="img" aria-label="Activity calendar"></svg></section>`, starter: `const data = Array.from({ length: 56 }, (_, i) => (i * 7) % 11);
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = Array.from({ length: 56 }, (_, i) => (i * 7) % 11);
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function calendar(counts) {
  return counts.map((n, i) => ({
    x: Math.floor(i / 7) * 18,
    y: (i % 7) * 18,
    level: n === 0 ? 0 : n <= 3 ? 1 : n <= 6 ? 2 : 3,
  }));
}`, test: 'return jsx({"do":[["x","calendar(data).slice(0, 10)"],["x","calendar([0, 1, 4, 9, 0, 0, 3, 7])"]]},[["[{ x: 0, y: 0, level: 0 }, { x: 0, y: 18, level: 3 }, { x: 0, y: 36, level: 1 }, { x: 0, y: 54, level: 3 }, { x: 0, y: 72, level: 2 }, { x: 0, y: 90, level: 1 }, { x: 0, y: 108, level: 3 }, { x: 18, y: 0, level: 2 }, { x: 18, y: 18, level: 1 }, { x: 18, y: 36, level: 3 }]","[{ level: 0, x: 0, y: 0 }, { level: 3, x: 0, y: 18 }, { level: 1, x: 0, y: 36 }, { level: 3, x: 0, y: 54 }, { level: 2, x: 0, y: 72 }, { level: 1, x: 0, y: 90 }, { level: 3, x: 0, y: 108 }, { level: 2, x: 18, y: 0 }, { level: 1, x: 18, y: 18 }, { level: 3, x: 18, y: 36 }]"],["[{ x: 0, y: 0, level: 0 }, { x: 0, y: 18, level: 1 }, { x: 0, y: 36, level: 2 }, { x: 0, y: 54, level: 3 }, { x: 0, y: 72, level: 0 }, { x: 0, y: 90, level: 0 }, { x: 0, y: 108, level: 1 }, { x: 18, y: 0, level: 3 }]","[{ level: 0, x: 0, y: 0 }, { level: 1, x: 0, y: 18 }, { level: 2, x: 0, y: 36 }, { level: 3, x: 0, y: 54 }, { level: 0, x: 0, y: 72 }, { level: 0, x: 0, y: 90 }, { level: 1, x: 0, y: 108 }, { level: 3, x: 18, y: 0 }]"]]);' } },
    { exercise: { task: { en: '**Step 2.** Draw the squares (15 × 15, `rx` 3); `opacity` 0.12, 0.4, 0.7 or 1 by the level. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Squares (15 × 15, `rx` 3); level se `opacity` 0.12, 0.4, 0.7 ya 1. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 14px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Activity calendar</h2><svg id="pic" viewBox="0 0 300 130" role="img" aria-label="Activity calendar"></svg></section>`, starter: `const data = Array.from({ length: 56 }, (_, i) => (i * 7) % 11);
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function calendar(counts) {
  return counts.map((n, i) => ({
    x: Math.floor(i / 7) * 18,
    y: (i % 7) * 18,
    level: n === 0 ? 0 : n <= 3 ? 1 : n <= 6 ? 2 : 3,
  }));
}

// Step 2: write here`, solution: `const data = Array.from({ length: 56 }, (_, i) => (i * 7) % 11);
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function calendar(counts) {
  return counts.map((n, i) => ({
    x: Math.floor(i / 7) * 18,
    y: (i % 7) * 18,
    level: n === 0 ? 0 : n <= 3 ? 1 : n <= 6 ? 2 : 3,
  }));
}

for (const { x, y, level } of calendar(data))
  draw('rect', {
    x,
    y,
    width: 15,
    height: 15,
    rx: 3,
    opacity: [0.12, 0.4, 0.7, 1][level],
  });`, test: `return jsx({"do":[["x","[document.querySelectorAll('rect').length, [...document.querySelectorAll('rect')].slice(0, 9).map((e) => e.getAttribute('opacity'))]"]]},["[56, [\\"0.12\\", \\"1\\", \\"0.4\\", \\"1\\", \\"0.7\\", \\"0.4\\", \\"1\\", \\"0.7\\", \\"0.4\\"]]"]);` } },
    { h: { en: 'Soft curve', hi: 'Naram curve' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `softPath(values)`: points every 60 px (`y = 130 − value`), joined by curves: from point p to q `C` with the control points `(middle x, p.y)` and `(middle x, q.y)`. Round with `r` where it is necessary.', hi: '**Step 1.** `softPath(values)` likho: har 60 px par points (`y = 130 − value`), curves se jude: p se q tak `C`, control points `(beech ka x, p.y)` aur `(beech ka x, q.y)`. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 22px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Soft curve</h2><svg id="pic" viewBox="0 0 300 140" role="img" aria-label="Soft curve"></svg></section>`, starter: `const data = [30, 70, 40, 90, 60, 100];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = [30, 70, 40, 90, 60, 100];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function softPath(values) {
  const p = values.map((v, i) => [i * 60, 130 - v]);
  return p.slice(1).reduce(
    (d, [x, y], i) => {
      const [a, b] = p[i];
      const m = (a + x) / 2;
      return \`\${d}C\${m} \${b} \${m} \${y} \${x} \${y}\`;
    },
    \`M\${p[0].join(' ')}\`,
  );
}`, test: 'return jsx({"do":[["x","softPath(data)"],["x","softPath([0, 100])"]]},["\\"M0 100C30 100 30 60 60 60C90 60 90 90 120 90C150 90 150 40 180 40C210 40 210 70 240 70C270 70 270 30 300 30\\"","\\"M0 130C30 130 30 30 60 30\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Draw it as `path` (class `line`) with a `circle` (r 5) on each point. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** `path` (class `line`) aur har point par `circle` (r 5). Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 22px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Soft curve</h2><svg id="pic" viewBox="0 0 300 140" role="img" aria-label="Soft curve"></svg></section>`, starter: `const data = [30, 70, 40, 90, 60, 100];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function softPath(values) {
  const p = values.map((v, i) => [i * 60, 130 - v]);
  return p.slice(1).reduce(
    (d, [x, y], i) => {
      const [a, b] = p[i];
      const m = (a + x) / 2;
      return \`\${d}C\${m} \${b} \${m} \${y} \${x} \${y}\`;
    },
    \`M\${p[0].join(' ')}\`,
  );
}

// Step 2: write here`, solution: `const data = [30, 70, 40, 90, 60, 100];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function softPath(values) {
  const p = values.map((v, i) => [i * 60, 130 - v]);
  return p.slice(1).reduce(
    (d, [x, y], i) => {
      const [a, b] = p[i];
      const m = (a + x) / 2;
      return \`\${d}C\${m} \${b} \${m} \${y} \${x} \${y}\`;
    },
    \`M\${p[0].join(' ')}\`,
  );
}

draw('path', { d: softPath(data), class: 'line' });
data.forEach((v, i) => draw('circle', { cx: i * 60, cy: 130 - v, r: 5 }));`, test: `return jsx({"do":[["x","[document.querySelector('path').getAttribute('d').length, document.querySelectorAll('circle').length]"]]},["[107, 6]"]);` } },
    { h: { en: 'Histogram', hi: 'Histogram' } },
    { result: 19 },
    { exercise: { task: { en: '**Step 1.** Write `bins(values, from, size, count)`: how many values fall into each of `count` boxes of width `size`, beginning at `from`.', hi: '**Step 1.** `bins(values, from, size, count)` likho: `from` se shuru `size` chaude `count` dabbon mein kitni values.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Histogram</h2><svg id="pic" viewBox="0 0 300 155" role="img" aria-label="Histogram"></svg></section>`, starter: `const data = [52, 58, 61, 63, 64, 66, 67, 68, 71, 72, 75, 79, 84, 91];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = [52, 58, 61, 63, 64, 66, 67, 68, 71, 72, 75, 79, 84, 91];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function bins(values, from, size, count) {
  const out = Array(count).fill(0);
  for (const v of values) {
    const i = Math.floor((v - from) / size);
    if (i >= 0 && i < count) out[i]++;
  }
  return out;
}`, test: 'return jsx({"do":[["x","bins(data, 50, 10, 5)"],["x","bins([1, 2, 2, 9, 50], 0, 3, 4)"]]},["[2, 6, 4, 1, 1]","[3, 0, 0, 1]"]);' } },
    { exercise: { task: { en: '**Step 2.** Boxes from 50, 10 wide, 5 of them: `rect` without gaps (x `i × 56`, width 55), 24 px per value, standing on y 150; the number above it (`y − 6`), nothing for empty boxes. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** 50 se, 10 chaude, 5 dabbe: bina gap `rect` (x `i × 56`, width 55), har value 24 px, y 150 par khade; upar number (`y − 6`), khaali par kuch nahi. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Histogram</h2><svg id="pic" viewBox="0 0 300 155" role="img" aria-label="Histogram"></svg></section>`, starter: `const data = [52, 58, 61, 63, 64, 66, 67, 68, 71, 72, 75, 79, 84, 91];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function bins(values, from, size, count) {
  const out = Array(count).fill(0);
  for (const v of values) {
    const i = Math.floor((v - from) / size);
    if (i >= 0 && i < count) out[i]++;
  }
  return out;
}

// Step 2: write here`, solution: `const data = [52, 58, 61, 63, 64, 66, 67, 68, 71, 72, 75, 79, 84, 91];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function bins(values, from, size, count) {
  const out = Array(count).fill(0);
  for (const v of values) {
    const i = Math.floor((v - from) / size);
    if (i >= 0 && i < count) out[i]++;
  }
  return out;
}

bins(data, 50, 10, 5).forEach((n, i) => {
  if (!n) return;
  draw('rect', { x: i * 56, y: 150 - n * 24, width: 55, height: n * 24 });
  draw(
    'text',
    { x: i * 56 + 28, y: 144 - n * 24, 'text-anchor': 'middle' },
    n,
  );
});`, test: `return jsx({"do":[["x","[[...document.querySelectorAll('rect')].map((e) => e.getAttribute('height')), see('text')]"]]},["[[\\"48\\", \\"144\\", \\"96\\", \\"24\\", \\"24\\"], [\\"2\\", \\"6\\", \\"4\\", \\"1\\", \\"1\\"]]"]);` } },
  ],
};
