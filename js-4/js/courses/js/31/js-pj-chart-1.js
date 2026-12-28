export default {
  id: 'js-pj-chart-1',
  title: { en: 'Charts: the classics', hi: 'Charts: classics' },
  blocks: [
    { en: 'Libraries draw charts in one line. Whoever has built them once understands them: a chart is a function that turns numbers into positions. **Step 1** calculates, **step 2** draws with SVG.', hi: 'Libraries ek line mein chart banati hain. Jisne khud banaye wo samajhta hai: chart ek function hai jo numbers ko positions banata hai. **Step 1** calculate, **step 2** SVG se draw.' },
    { h: { en: 'Column chart', hi: 'Column chart' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `columns(data)`: one object `{ x, y, width, height }` per entry on a picture of 300 × 160: `width` 36, `x = 20 + i × 56`, the biggest value is 140 high, everything stands on `y = 160`. Round with `r` where it is necessary.', hi: '**Step 1.** `columns(data)` likho: har entry ka `{ x, y, width, height }`, tasveer 300 × 160: `width` 36, `x = 20 + i × 56`, sabse badi value 140 oonchi, sab `y = 160` par khade. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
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
<section class="chart"><h2>Column chart</h2><svg id="pic" viewBox="0 0 300 185" role="img" aria-label="Column chart"></svg></section>`, starter: `const data = [
  ['Mon', 40],
  ['Tue', 65],
  ['Wed', 30],
  ['Thu', 80],
  ['Fri', 55],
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
  ['Mon', 40],
  ['Tue', 65],
  ['Wed', 30],
  ['Thu', 80],
  ['Fri', 55],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function columns(data) {
  const max = Math.max(...data.map(([, v]) => v));
  return data.map(([, v], i) => {
    const height = r((v / max) * 140);
    return { x: 20 + i * 56, y: r(160 - height), width: 36, height };
  });
}`, test: `return jsx({"do":[["x","columns(data)"],["x","columns([['A', 5], ['B', 10]])"]]},[["[{ x: 20, y: 90, width: 36, height: 70 }, { x: 76, y: 46.2, width: 36, height: 113.8 }, { x: 132, y: 107.5, width: 36, height: 52.5 }, { x: 188, y: 20, width: 36, height: 140 }, { x: 244, y: 63.7, width: 36, height: 96.3 }]","[{ height: 70, width: 36, x: 20, y: 90 }, { height: 113.8, width: 36, x: 76, y: 46.2 }, { height: 52.5, width: 36, x: 132, y: 107.5 }, { height: 140, width: 36, x: 188, y: 20 }, { height: 96.3, width: 36, x: 244, y: 63.7 }]"],["[{ x: 20, y: 90, width: 36, height: 70 }, { x: 76, y: 20, width: 36, height: 140 }]","[{ height: 70, width: 36, x: 20, y: 90 }, { height: 140, width: 36, x: 76, y: 20 }]"]]);` } },
    { exercise: { task: { en: '**Step 2.** Draw one `rect` for each (with `rx` 6) and below it (`y` 178) the name as `text` in the middle of the column (`text-anchor` `middle`). The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Har ek ka `rect` (`rx` 6) aur neeche (`y` 178) naam `text` mein, column ke beech (`text-anchor` `middle`). Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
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
<section class="chart"><h2>Column chart</h2><svg id="pic" viewBox="0 0 300 185" role="img" aria-label="Column chart"></svg></section>`, starter: `const data = [
  ['Mon', 40],
  ['Tue', 65],
  ['Wed', 30],
  ['Thu', 80],
  ['Fri', 55],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function columns(data) {
  const max = Math.max(...data.map(([, v]) => v));
  return data.map(([, v], i) => {
    const height = r((v / max) * 140);
    return { x: 20 + i * 56, y: r(160 - height), width: 36, height };
  });
}

// Step 2: write here`, solution: `const data = [
  ['Mon', 40],
  ['Tue', 65],
  ['Wed', 30],
  ['Thu', 80],
  ['Fri', 55],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function columns(data) {
  const max = Math.max(...data.map(([, v]) => v));
  return data.map(([, v], i) => {
    const height = r((v / max) * 140);
    return { x: 20 + i * 56, y: r(160 - height), width: 36, height };
  });
}

columns(data).forEach((c, i) => {
  draw('rect', { ...c, rx: 6 });
  draw(
    'text',
    { x: c.x + 18, y: 178, 'text-anchor': 'middle' },
    data[i][0],
  );
});`, test: `return jsx({"do":[["x","[[...document.querySelectorAll('rect')].map((e) => e.getAttribute('height')), see('text')]"]]},["[[\\"70\\", \\"113.8\\", \\"52.5\\", \\"140\\", \\"96.3\\"], [\\"Mon\\", \\"Tue\\", \\"Wed\\", \\"Thu\\", \\"Fri\\"]]"]);` } },
    { h: { en: 'Bars from left to right', hi: 'Baayein se daayein bars' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `bars(data)`: sorted from big to small, one `{ name, value, y, width }`: `y = i × 34`, `width` relative to the biggest value, at most 200. Round with `r` where it is necessary.', hi: '**Step 1.** `bars(data)` likho: bade se chhote sorted, `{ name, value, y, width }`: `y = i × 34`, `width` sabse badi value ke hisaab se, zyada se zyada 200. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Bars from left to right</h2><svg id="pic" viewBox="0 0 300 185" role="img" aria-label="Bars from left to right"></svg></section>`, starter: `const data = [
  ['Hindi', 528],
  ['Bengali', 97],
  ['Marathi', 83],
  ['Telugu', 81],
  ['Tamil', 69],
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
  ['Hindi', 528],
  ['Bengali', 97],
  ['Marathi', 83],
  ['Telugu', 81],
  ['Tamil', 69],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function bars(data) {
  const max = Math.max(...data.map(([, v]) => v));
  return data
    .toSorted((a, b) => b[1] - a[1])
    .map(([name, value], i) => ({
      name,
      value,
      y: i * 34,
      width: r((value / max) * 200),
    }));
}`, test: `return jsx({"do":[["x","bars(data)"],["x","bars([['a', 1], ['b', 4]])"]]},[["[{ name: \\"Hindi\\", value: 528, y: 0, width: 200 }, { name: \\"Bengali\\", value: 97, y: 34, width: 36.7 }, { name: \\"Marathi\\", value: 83, y: 68, width: 31.4 }, { name: \\"Telugu\\", value: 81, y: 102, width: 30.7 }, { name: \\"Tamil\\", value: 69, y: 136, width: 26.1 }]","[{ name: \\"Hindi\\", value: 528, width: 200, y: 0 }, { name: \\"Bengali\\", value: 97, width: 36.7, y: 34 }, { name: \\"Marathi\\", value: 83, width: 31.4, y: 68 }, { name: \\"Telugu\\", value: 81, width: 30.7, y: 102 }, { name: \\"Tamil\\", value: 69, width: 26.1, y: 136 }]"],["[{ name: \\"b\\", value: 4, y: 0, width: 200 }, { name: \\"a\\", value: 1, y: 34, width: 50 }]","[{ name: \\"b\\", value: 4, width: 200, y: 0 }, { name: \\"a\\", value: 1, width: 50, y: 34 }]"]]);` } },
    { exercise: { task: { en: '**Step 2.** For each: the name as `text` (x 0, `y + 18`), a `rect` at x 70 (height 24), and the value as `text` 6 px behind the bar. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Har ek: naam `text` (x 0, `y + 18`), x 70 par `rect` (height 24), aur value `text` bar ke 6 px baad. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Bars from left to right</h2><svg id="pic" viewBox="0 0 300 185" role="img" aria-label="Bars from left to right"></svg></section>`, starter: `const data = [
  ['Hindi', 528],
  ['Bengali', 97],
  ['Marathi', 83],
  ['Telugu', 81],
  ['Tamil', 69],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function bars(data) {
  const max = Math.max(...data.map(([, v]) => v));
  return data
    .toSorted((a, b) => b[1] - a[1])
    .map(([name, value], i) => ({
      name,
      value,
      y: i * 34,
      width: r((value / max) * 200),
    }));
}

// Step 2: write here`, solution: `const data = [
  ['Hindi', 528],
  ['Bengali', 97],
  ['Marathi', 83],
  ['Telugu', 81],
  ['Tamil', 69],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function bars(data) {
  const max = Math.max(...data.map(([, v]) => v));
  return data
    .toSorted((a, b) => b[1] - a[1])
    .map(([name, value], i) => ({
      name,
      value,
      y: i * 34,
      width: r((value / max) * 200),
    }));
}

for (const b of bars(data)) {
  draw('text', { x: 0, y: b.y + 18 }, b.name);
  draw('rect', { x: 70, y: b.y, width: b.width, height: 24, rx: 5 });
  draw('text', { x: 76 + b.width, y: b.y + 18 }, b.value);
}`, test: `return jsx({"do":[["x","[[...document.querySelectorAll('rect')].map((e) => e.getAttribute('width')), see('text')]"]]},["[[\\"200\\", \\"36.7\\", \\"31.4\\", \\"30.7\\", \\"26.1\\"], [\\"Hindi\\", \\"528\\", \\"Bengali\\", \\"97\\", \\"Marathi\\", \\"83\\", \\"Telugu\\", \\"81\\", \\"Tamil\\", \\"69\\"]]"]);` } },
    { h: { en: 'Line chart', hi: 'Line chart' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `linePath(values)`: the `d` of a path over 300 × 160: x from 0 to 300 in equal steps, the smallest value lies at y 150, the biggest at y 10: `M0 150L42.9 …`. Round with `r` where it is necessary.', hi: '**Step 1.** `linePath(values)` likho: 300 × 160 par path ka `d`: x 0 se 300 barabar steps, sabse chhoti value y 150, sabse badi y 10: `M0 150L42.9 …`. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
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
<section class="chart"><h2>Line chart</h2><svg id="pic" viewBox="0 0 300 170" role="img" aria-label="Line chart"></svg></section>`, starter: `const data = [22, 25, 31, 34, 33, 29, 27, 26];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = [22, 25, 31, 34, 33, 29, 27, 26];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function linePath(values) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  return values
    .map(
      (v, i) =>
        \`\${i ? 'L' : 'M'}\${r((i / (values.length - 1)) * 300)} \${r(150 - ((v - min) / (max - min)) * 140)}\`,
    )
    .join('');
}`, test: 'return jsx({"do":[["x","linePath(data)"],["x","linePath([0, 10, 5])"]]},["\\"M0 150L42.9 115L85.7 45L128.6 10L171.4 21.7L214.3 68.3L257.1 91.7L300 103.3\\"","\\"M0 150L150 10L300 80\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Draw the path with the class `line`, and below it an area with the class `area` (the same path, then `L300 160L0 160Z`). Area first, so that the line lies on top. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Class `line` wala path, aur neeche class `area` (wahi path, phir `L300 160L0 160Z`). Area pehle, taaki line upar rahe. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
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
<section class="chart"><h2>Line chart</h2><svg id="pic" viewBox="0 0 300 170" role="img" aria-label="Line chart"></svg></section>`, starter: `const data = [22, 25, 31, 34, 33, 29, 27, 26];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function linePath(values) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  return values
    .map(
      (v, i) =>
        \`\${i ? 'L' : 'M'}\${r((i / (values.length - 1)) * 300)} \${r(150 - ((v - min) / (max - min)) * 140)}\`,
    )
    .join('');
}

// Step 2: write here`, solution: `const data = [22, 25, 31, 34, 33, 29, 27, 26];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function linePath(values) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  return values
    .map(
      (v, i) =>
        \`\${i ? 'L' : 'M'}\${r((i / (values.length - 1)) * 300)} \${r(150 - ((v - min) / (max - min)) * 140)}\`,
    )
    .join('');
}

const d = linePath(data);
draw('path', { d: \`\${d}L300 160L0 160Z\`, class: 'area' });
draw('path', { d, class: 'line' });`, test: `return jsx({"do":[["x","[...document.querySelectorAll('path')].map((e) => [e.getAttribute('class'), e.getAttribute('d')])"]]},["[[\\"area\\", \\"M0 150L42.9 115L85.7 45L128.6 10L171.4 21.7L214.3 68.3L257.1 91.7L300 103.3L300 160L0 160Z\\"], [\\"line\\", \\"M0 150L42.9 115L85.7 45L128.6 10L171.4 21.7L214.3 68.3L257.1 91.7L300 103.3\\"]]"]);` } },
    { h: { en: 'Pie chart', hi: 'Pie chart' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `slices(data)`: one `{ name, from, to }` per entry: angles in degrees from 0 to 360, one after the other, in proportion to the value. Round with `r` where it is necessary.', hi: '**Step 1.** `slices(data)` likho: har entry ka `{ name, from, to }`: 0 se 360 degree ke angles, ek ke baad ek, value ke hisaab se. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 22px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; }  svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Pie chart</h2><svg id="pic" viewBox="0 0 270 160" role="img" aria-label="Pie chart"></svg></section>`, starter: `const data = [
  ['Rent', 40],
  ['Food', 25],
  ['Travel', 15],
  ['Rest', 20],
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
  ['Rent', 40],
  ['Food', 25],
  ['Travel', 15],
  ['Rest', 20],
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

function slices(data) {
  const all = data.reduce((s, [, v]) => s + v, 0);
  let at = 0;
  return data.map(([name, v]) => {
    const from = at;
    at += (v / all) * 360;
    return { name, from: r(from), to: r(at) };
  });
}`, test: `return jsx({"do":[["x","slices(data)"],["x","slices([['a', 1], ['b', 1], ['c', 2]])"]]},[["[{ name: \\"Rent\\", from: 0, to: 144 }, { name: \\"Food\\", from: 144, to: 234 }, { name: \\"Travel\\", from: 234, to: 288 }, { name: \\"Rest\\", from: 288, to: 360 }]","[{ from: 0, name: \\"Rent\\", to: 144 }, { from: 144, name: \\"Food\\", to: 234 }, { from: 234, name: \\"Travel\\", to: 288 }, { from: 288, name: \\"Rest\\", to: 360 }]"],["[{ name: \\"a\\", from: 0, to: 90 }, { name: \\"b\\", from: 90, to: 180 }, { name: \\"c\\", from: 180, to: 360 }]","[{ from: 0, name: \\"a\\", to: 90 }, { from: 90, name: \\"b\\", to: 180 }, { from: 180, name: \\"c\\", to: 360 }]"]]);` } },
    { exercise: { task: { en: '**Step 2.** Draw each slice as a `path` around (80, 80) with radius 70: `M80 80L…A70 70 0 large 1 …Z` (`large` is 1 over 180°, 0° is at the top). Use `color(i)` for `fill`, and `name` as text at x 180, `y = 40 + i × 26`. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Har slice `path`, center (80, 80), radius 70: `M80 80L…A70 70 0 large 1 …Z` (`large` 180° se upar 1, 0° upar). `fill` ke liye `color(i)`, `name` text x 180, `y = 40 + i × 26`. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 22px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; }  svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Pie chart</h2><svg id="pic" viewBox="0 0 270 160" role="img" aria-label="Pie chart"></svg></section>`, starter: `const data = [
  ['Rent', 40],
  ['Food', 25],
  ['Travel', 15],
  ['Rest', 20],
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

function slices(data) {
  const all = data.reduce((s, [, v]) => s + v, 0);
  let at = 0;
  return data.map(([name, v]) => {
    const from = at;
    at += (v / all) * 360;
    return { name, from: r(from), to: r(at) };
  });
}

// Step 2: write here`, solution: `const data = [
  ['Rent', 40],
  ['Food', 25],
  ['Travel', 15],
  ['Rest', 20],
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

function slices(data) {
  const all = data.reduce((s, [, v]) => s + v, 0);
  let at = 0;
  return data.map(([name, v]) => {
    const from = at;
    at += (v / all) * 360;
    return { name, from: r(from), to: r(at) };
  });
}

const point = (a) => {
  const t = ((a - 90) * Math.PI) / 180;
  return \`\${r(80 + 70 * Math.cos(t))} \${r(80 + 70 * Math.sin(t))}\`;
};
slices(data).forEach(({ name, from, to }, i) => {
  draw('path', {
    d: \`M80 80L\${point(from)}A70 70 0 \${to - from > 180 ? 1 : 0} 1 \${point(to)}Z\`,
    fill: color(i),
  });
  draw('text', { x: 180, y: 40 + i * 26 }, name);
});`, test: `return jsx({"do":[["x","[document.querySelectorAll('path').length, see('text'), Math.round(document.querySelector('path').getBBox().width)]"]]},["[4, [\\"Rent\\", \\"Food\\", \\"Travel\\", \\"Rest\\"], 70]"]);` } },
    { h: { en: 'Donut chart', hi: 'Donut chart' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `rings(data)`: for circles with `pathLength="100"`: `{ dash, offset }` per entry: `dash` is the text `62 38` (part and rest in percent), `offset` minus the sum of all before.', hi: '**Step 1.** `rings(data)` likho: `pathLength="100"` wale circles ke liye har entry `{ dash, offset }`: `dash` text `62 38` (hissa aur baaki percent), `offset` pehle walon ka jod minus mein. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; }  svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Donut chart</h2><svg id="pic" viewBox="0 0 160 160" role="img" aria-label="Donut chart"></svg></section>`, starter: `const data = [
  ['Phone', 62],
  ['Computer', 30],
  ['Tablet', 8],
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
  ['Phone', 62],
  ['Computer', 30],
  ['Tablet', 8],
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

function rings(data) {
  const all = data.reduce((s, [, v]) => s + v, 0);
  let before = 0;
  return data.map(([, v]) => {
    const p = r((v / all) * 100);
    const ring = { dash: \`\${p} \${r(100 - p)}\`, offset: r(0 - before) };
    before += p;
    return ring;
  });
}`, test: `return jsx({"do":[["x","rings(data)"],["x","rings([['a', 1], ['b', 3]])"]]},["[{ dash: \\"62 38\\", offset: 0 }, { dash: \\"30 70\\", offset: -62 }, { dash: \\"8 92\\", offset: -92 }]","[{ dash: \\"25 75\\", offset: 0 }, { dash: \\"75 25\\", offset: -25 }]"]);` } },
    { exercise: { task: { en: '**Step 2.** Draw one `circle` per entry (center 80, 80, radius 56, `pathLength` 100, `fill` none, `stroke` `color(i)`, `stroke-width` 24) with `stroke-dasharray` and `stroke-dashoffset`; in the middle the biggest share as text `62 %` (`text-anchor` middle, y 88). The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Har entry ka `circle` (center 80, 80, radius 56, `pathLength` 100, `fill` none, `stroke` `color(i)`, `stroke-width` 24), `stroke-dasharray` aur `stroke-dashoffset`; beech mein sabse bada hissa text `62 %` (`text-anchor` middle, y 88). Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 6px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; }  svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Donut chart</h2><svg id="pic" viewBox="0 0 160 160" role="img" aria-label="Donut chart"></svg></section>`, starter: `const data = [
  ['Phone', 62],
  ['Computer', 30],
  ['Tablet', 8],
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

function rings(data) {
  const all = data.reduce((s, [, v]) => s + v, 0);
  let before = 0;
  return data.map(([, v]) => {
    const p = r((v / all) * 100);
    const ring = { dash: \`\${p} \${r(100 - p)}\`, offset: r(0 - before) };
    before += p;
    return ring;
  });
}

// Step 2: write here`, solution: `const data = [
  ['Phone', 62],
  ['Computer', 30],
  ['Tablet', 8],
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

function rings(data) {
  const all = data.reduce((s, [, v]) => s + v, 0);
  let before = 0;
  return data.map(([, v]) => {
    const p = r((v / all) * 100);
    const ring = { dash: \`\${p} \${r(100 - p)}\`, offset: r(0 - before) };
    before += p;
    return ring;
  });
}

rings(data).forEach(({ dash, offset }, i) => {
  draw('circle', {
    cx: 80,
    cy: 80,
    r: 56,
    pathLength: 100,
    fill: 'none',
    stroke: color(i),
    'stroke-width': 24,
    'stroke-dasharray': dash,
    'stroke-dashoffset': offset,
  });
});
const all = data.reduce((s, [, v]) => s + v, 0);
const biggest = Math.max(...data.map(([, v]) => v));
draw(
  'text',
  { x: 80, y: 88, 'text-anchor': 'middle', 'font-size': 26 },
  \`\${Math.round((biggest / all) * 100)} %\`,
);`, test: `return jsx({"do":[["x","[[...document.querySelectorAll('circle')].map((e) => [e.getAttribute('stroke-dasharray'), e.getAttribute('stroke-dashoffset')]), see('text')]"]]},["[[[\\"62 38\\", \\"0\\"], [\\"30 70\\", \\"-62\\"], [\\"8 92\\", \\"-92\\"]], \\"62 %\\"]"]);` } },
    { h: { en: 'Stacked columns', hi: 'Stacked columns' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `stack(data)`: for each column a list of `{ y, height }` from bottom to top on 160 px height; the biggest column sum is exactly 160 high. Round with `r` where it is necessary.', hi: '**Step 1.** `stack(data)` likho: har column ke liye neeche se upar `{ y, height }` ki list, 160 px oonchai; sabse bada column jod theek 160. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 14px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; }  svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Stacked columns</h2><svg id="pic" viewBox="0 0 300 165" role="img" aria-label="Stacked columns"></svg></section>`, starter: `const data = [
  [20, 10, 5],
  [25, 15, 5],
  [30, 10, 20],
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
  [20, 10, 5],
  [25, 15, 5],
  [30, 10, 20],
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

function stack(data) {
  const max = Math.max(...data.map((c) => c.reduce((a, b) => a + b)));
  return data.map((column) => {
    let y = 160;
    return column.map((v) => {
      const height = r((v / max) * 160);
      y = r(y - height);
      return { y, height };
    });
  });
}`, test: 'return jsx({"do":[["x","stack(data)"],["x","stack([[1, 1], [4, 0]])"]]},[["[[{ y: 106.7, height: 53.3 }, { y: 80, height: 26.7 }, { y: 66.7, height: 13.3 }], [{ y: 93.3, height: 66.7 }, { y: 53.3, height: 40 }, { y: 40, height: 13.3 }], [{ y: 80, height: 80 }, { y: 53.3, height: 26.7 }, { y: 0, height: 53.3 }]]","[[{ height: 53.3, y: 106.7 }, { height: 26.7, y: 80 }, { height: 13.3, y: 66.7 }], [{ height: 66.7, y: 93.3 }, { height: 40, y: 53.3 }, { height: 13.3, y: 40 }], [{ height: 80, y: 80 }, { height: 26.7, y: 53.3 }, { height: 53.3, y: 0 }]]"],["[[{ y: 120, height: 40 }, { y: 80, height: 40 }], [{ y: 0, height: 160 }, { y: 0, height: 0 }]]","[[{ height: 40, y: 120 }, { height: 40, y: 80 }], [{ height: 160, y: 0 }, { height: 0, y: 0 }]]"]]);' } },
    { exercise: { task: { en: '**Step 2.** Draw all parts as `rect`: x = `30 + column × 90`, width 60, `fill` `color(part)`. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Saare hisse `rect`: x = `30 + column × 90`, width 60, `fill` `color(part)`. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 14px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; }  svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Stacked columns</h2><svg id="pic" viewBox="0 0 300 165" role="img" aria-label="Stacked columns"></svg></section>`, starter: `const data = [
  [20, 10, 5],
  [25, 15, 5],
  [30, 10, 20],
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

function stack(data) {
  const max = Math.max(...data.map((c) => c.reduce((a, b) => a + b)));
  return data.map((column) => {
    let y = 160;
    return column.map((v) => {
      const height = r((v / max) * 160);
      y = r(y - height);
      return { y, height };
    });
  });
}

// Step 2: write here`, solution: `const data = [
  [20, 10, 5],
  [25, 15, 5],
  [30, 10, 20],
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

function stack(data) {
  const max = Math.max(...data.map((c) => c.reduce((a, b) => a + b)));
  return data.map((column) => {
    let y = 160;
    return column.map((v) => {
      const height = r((v / max) * 160);
      y = r(y - height);
      return { y, height };
    });
  });
}

stack(data).forEach((column, i) =>
  column.forEach((part, k) =>
    draw('rect', { x: 30 + i * 90, width: 60, ...part, fill: color(k) }),
  ),
);`, test: `return jsx({"do":[["x","[...document.querySelectorAll('rect')].map((e) => [e.getAttribute('x'), e.getAttribute('y'), e.getAttribute('height')])"]]},["[[\\"30\\", \\"106.7\\", \\"53.3\\"], [\\"30\\", \\"80\\", \\"26.7\\"], [\\"30\\", \\"66.7\\", \\"13.3\\"], [\\"120\\", \\"93.3\\", \\"66.7\\"], [\\"120\\", \\"53.3\\", \\"40\\"], [\\"120\\", \\"40\\", \\"13.3\\"], [\\"210\\", \\"80\\", \\"80\\"], [\\"210\\", \\"53.3\\", \\"26.7\\"], [\\"210\\", \\"0\\", \\"53.3\\"]]"]);` } },
    { h: { en: 'Speedometer', hi: 'Speedometer' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `needle(value)`: the end point `[x, y]` of a needle of 70 px from (100, 100): 0 points to the left, 50 straight up, 100 to the right; values outside of 0–100 stay at the end. Round with `r` where it is necessary.', hi: '**Step 1.** `needle(value)` likho: (100, 100) se 70 px sui ka end `[x, y]`: 0 baayein, 50 seedha upar, 100 daayein; 0–100 se bahar kinare par. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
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
<section class="chart"><h2>Speedometer</h2><svg id="pic" viewBox="0 0 200 140" role="img" aria-label="Speedometer"></svg></section>`, starter: `const value = 72;
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const value = 72;
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function needle(value) {
  const v = Math.min(100, Math.max(0, value));
  const a = Math.PI * (1 - v / 100);
  return [r(100 + 70 * Math.cos(a)), r(100 - 70 * Math.sin(a))];
}`, test: 'return jsx({"do":[["x","needle(value)"],["x","[needle(0), needle(50), needle(100), needle(250)]"]]},["[144.6, 46.1]","[[30, 100], [100, 30], [170, 100], [170, 100]]"]);' } },
    { exercise: { task: { en: '**Step 2.** Draw the half ring as a `path` `M20 100A80 80 0 0 1 180 100` (class `line`), the needle as a `line` with `stroke-width` 4, and the value as `text` at (100, 130), middle. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Aadha ring `path` `M20 100A80 80 0 0 1 180 100` (class `line`), sui `line` (`stroke-width` 4), value `text` (100, 130), beech. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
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
<section class="chart"><h2>Speedometer</h2><svg id="pic" viewBox="0 0 200 140" role="img" aria-label="Speedometer"></svg></section>`, starter: `const value = 72;
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function needle(value) {
  const v = Math.min(100, Math.max(0, value));
  const a = Math.PI * (1 - v / 100);
  return [r(100 + 70 * Math.cos(a)), r(100 - 70 * Math.sin(a))];
}

// Step 2: write here`, solution: `const value = 72;
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function needle(value) {
  const v = Math.min(100, Math.max(0, value));
  const a = Math.PI * (1 - v / 100);
  return [r(100 + 70 * Math.cos(a)), r(100 - 70 * Math.sin(a))];
}

draw('path', { d: 'M20 100A80 80 0 0 1 180 100', class: 'line' });
const [x2, y2] = needle(value);
draw('line', { x1: 100, y1: 100, x2, y2, 'stroke-width': 4 });
draw(
  'text',
  { x: 100, y: 130, 'text-anchor': 'middle', 'font-size': 24 },
  value,
);`, test: `return jsx({"do":[["x","[document.querySelector('line').getAttribute('x2'), document.querySelector('line').getAttribute('y2'), see('text')]"]]},["[\\"144.6\\", \\"46.1\\", \\"72\\"]"]);` } },
    { h: { en: 'Heat map', hi: 'Heat map' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `cells(data)`: a flat list `{ x, y, opacity }`: squares every 46 px, `opacity` from 0.08 (smallest value) to 1 (biggest), two digits.', hi: '**Step 1.** `cells(data)` likho: flat list `{ x, y, opacity }`: har 46 px par square, `opacity` 0.08 (sabse chhoti) se 1 (sabse badi), do digits.' }, html: `<style data-cs>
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
<section class="chart"><h2>Heat map</h2><svg id="pic" viewBox="0 0 184 140" role="img" aria-label="Heat map"></svg></section>`, starter: `const data = [
  [0, 2, 5, 9],
  [1, 4, 8, 3],
  [0, 0, 6, 10],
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
  [0, 2, 5, 9],
  [1, 4, 8, 3],
  [0, 0, 6, 10],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function cells(data) {
  const all = data.flat();
  const min = Math.min(...all);
  const max = Math.max(...all);
  return data.flatMap((row, y) =>
    row.map((v, x) => ({
      x: x * 46,
      y: y * 46,
      opacity:
        Math.round((0.08 + ((v - min) / (max - min)) * 0.92) * 100) / 100,
    })),
  );
}`, test: 'return jsx({"do":[["x","cells(data)"],["x","cells([[1, 3], [5, 2]])"]]},[["[{ x: 0, y: 0, opacity: 0.08 }, { x: 46, y: 0, opacity: 0.26 }, { x: 92, y: 0, opacity: 0.54 }, { x: 138, y: 0, opacity: 0.91 }, { x: 0, y: 46, opacity: 0.17 }, { x: 46, y: 46, opacity: 0.45 }, { x: 92, y: 46, opacity: 0.82 }, { x: 138, y: 46, opacity: 0.36 }, { x: 0, y: 92, opacity: 0.08 }, { x: 46, y: 92, opacity: 0.08 }, { x: 92, y: 92, opacity: 0.63 }, { x: 138, y: 92, opacity: 1 }]","[{ opacity: 0.08, x: 0, y: 0 }, { opacity: 0.26, x: 46, y: 0 }, { opacity: 0.54, x: 92, y: 0 }, { opacity: 0.91, x: 138, y: 0 }, { opacity: 0.17, x: 0, y: 46 }, { opacity: 0.45, x: 46, y: 46 }, { opacity: 0.82, x: 92, y: 46 }, { opacity: 0.36, x: 138, y: 46 }, { opacity: 0.08, x: 0, y: 92 }, { opacity: 0.08, x: 46, y: 92 }, { opacity: 0.63, x: 92, y: 92 }, { opacity: 1, x: 138, y: 92 }]"],["[{ x: 0, y: 0, opacity: 0.08 }, { x: 46, y: 0, opacity: 0.54 }, { x: 0, y: 46, opacity: 1 }, { x: 46, y: 46, opacity: 0.31 }]","[{ opacity: 0.08, x: 0, y: 0 }, { opacity: 0.54, x: 46, y: 0 }, { opacity: 1, x: 0, y: 46 }, { opacity: 0.31, x: 46, y: 46 }]"]]);' } },
    { exercise: { task: { en: '**Step 2.** Draw them as `rect` of 42 × 42 with `rx` 8. A `title` inside of each tells the value (hover). The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** 42 × 42 ke `rect`, `rx` 8. Har ek ke andar `title` value bataye (hover). Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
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
<section class="chart"><h2>Heat map</h2><svg id="pic" viewBox="0 0 184 140" role="img" aria-label="Heat map"></svg></section>`, starter: `const data = [
  [0, 2, 5, 9],
  [1, 4, 8, 3],
  [0, 0, 6, 10],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function cells(data) {
  const all = data.flat();
  const min = Math.min(...all);
  const max = Math.max(...all);
  return data.flatMap((row, y) =>
    row.map((v, x) => ({
      x: x * 46,
      y: y * 46,
      opacity:
        Math.round((0.08 + ((v - min) / (max - min)) * 0.92) * 100) / 100,
    })),
  );
}

// Step 2: write here`, solution: `const data = [
  [0, 2, 5, 9],
  [1, 4, 8, 3],
  [0, 0, 6, 10],
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function cells(data) {
  const all = data.flat();
  const min = Math.min(...all);
  const max = Math.max(...all);
  return data.flatMap((row, y) =>
    row.map((v, x) => ({
      x: x * 46,
      y: y * 46,
      opacity:
        Math.round((0.08 + ((v - min) / (max - min)) * 0.92) * 100) / 100,
    })),
  );
}

const values = data.flat();
cells(data).forEach((c, i) => {
  const rect = draw('rect', { ...c, width: 42, height: 42, rx: 8 });
  rect.append(draw('title', {}, values[i]));
});`, test: `return jsx({"do":[["x","[document.querySelectorAll('rect').length, [...document.querySelectorAll('rect title')].map((e) => e.textContent), document.querySelector('rect').getAttribute('opacity')]"]]},["[12, [\\"0\\", \\"2\\", \\"5\\", \\"9\\", \\"1\\", \\"4\\", \\"8\\", \\"3\\", \\"0\\", \\"0\\", \\"6\\", \\"10\\"], \\"0.08\\"]"]);` } },
    { h: { en: 'Radar chart', hi: 'Radar chart' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `radar(values)`: the `points` of a polygon around (100, 100): axis i at `i / n` of a full turn (0 is up, clockwise), distance = value (0–100) × 0.8. Round with `r` where it is necessary.', hi: '**Step 1.** `radar(values)` likho: (100, 100) ke gird polygon ke `points`: axis i poore chakkar ka `i / n` (0 upar, clockwise), doori = value (0–100) × 0.8. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 14px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Radar chart</h2><svg id="pic" viewBox="0 0 200 200" role="img" aria-label="Radar chart"></svg></section>`, starter: `const data = [80, 60, 90, 50, 70];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

// Step 1: write here`, solution: `const data = [80, 60, 90, 50, 70];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function radar(values) {
  return values
    .map((v, i) => {
      const a = (i / values.length) * 2 * Math.PI;
      return \`\${r(100 + v * 0.8 * Math.sin(a))},\${r(100 - v * 0.8 * Math.cos(a))}\`;
    })
    .join(' ');
}`, test: 'return jsx({"do":[["x","radar(data)"],["x","radar([100, 100, 100, 100])"]]},["\\"100,36 145.7,85.2 142.3,158.2 76.5,132.4 46.7,82.7\\"","\\"100,20 180,100 100,180 20,100\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Draw rings for 25, 50, 75, 100 as `polygon` (class `grid`) with the same function, and then the data as `polygon` (class `area`). The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** 25, 50, 75, 100 ke rings `polygon` (class `grid`) isi function se, phir data `polygon` (class `area`). Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 14px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Radar chart</h2><svg id="pic" viewBox="0 0 200 200" role="img" aria-label="Radar chart"></svg></section>`, starter: `const data = [80, 60, 90, 50, 70];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function radar(values) {
  return values
    .map((v, i) => {
      const a = (i / values.length) * 2 * Math.PI;
      return \`\${r(100 + v * 0.8 * Math.sin(a))},\${r(100 - v * 0.8 * Math.cos(a))}\`;
    })
    .join(' ');
}

// Step 2: write here`, solution: `const data = [80, 60, 90, 50, 70];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function radar(values) {
  return values
    .map((v, i) => {
      const a = (i / values.length) * 2 * Math.PI;
      return \`\${r(100 + v * 0.8 * Math.sin(a))},\${r(100 - v * 0.8 * Math.cos(a))}\`;
    })
    .join(' ');
}

for (const v of [25, 50, 75, 100])
  draw('polygon', { points: radar(data.map(() => v)), class: 'grid' });
draw('polygon', { points: radar(data), class: 'area' });`, test: `return jsx({"do":[["x","[document.querySelectorAll('.grid').length, document.querySelector('.area').getAttribute('points')]"]]},["[4, \\"100,36 145.7,85.2 142.3,158.2 76.5,132.4 46.7,82.7\\"]"]);` } },
    { h: { en: 'Bubble chart', hi: 'Bubble chart' } },
    { result: 19 },
    { exercise: { task: { en: '**Step 1.** Write `bubbles(data)`: `{ cx, cy, r }` on 300 × 160 for x and y from 0 to 100 (y upwards); the **area** follows `size`: `r = √size`. Round with `r` where it is necessary.', hi: '**Step 1.** `bubbles(data)` likho: 300 × 160 par `{ cx, cy, r }`, x aur y 0 se 100 (y upar); **area** `size` ke hisaab: `r = √size`. Zaroorat ho wahan `r` se round.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 22px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Bubble chart</h2><svg id="pic" viewBox="0 0 300 160" role="img" aria-label="Bubble chart"></svg></section>`, starter: `const data = [
  { x: 10, y: 20, size: 100 },
  { x: 40, y: 70, size: 400 },
  { x: 80, y: 45, size: 900 },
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
  { x: 10, y: 20, size: 100 },
  { x: 40, y: 70, size: 400 },
  { x: 80, y: 45, size: 900 },
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function bubbles(data) {
  return data.map(({ x, y, size }) => ({
    cx: x * 3,
    cy: r(160 - y * 1.6),
    r: r(Math.sqrt(size)),
  }));
}`, test: 'return jsx({"do":[["x","bubbles(data)"],["x","bubbles([{ x: 0, y: 100, size: 4 }, { x: 100, y: 0, size: 25 }])"]]},["[{ cx: 30, cy: 128, r: 10 }, { cx: 120, cy: 48, r: 20 }, { cx: 240, cy: 88, r: 30 }]","[{ cx: 0, cy: 0, r: 2 }, { cx: 300, cy: 160, r: 5 }]"]);' } },
    { exercise: { task: { en: '**Step 2.** Draw the bubbles as `circle`, big ones first, so that small ones are not hidden; `fill-opacity` 0.7. The function `draw(tag, attributes, text)` is there already.', hi: '**Step 2.** Bubbles `circle` mein, bade pehle taaki chhote na chhupein; `fill-opacity` 0.7. Function `draw(tag, attributes, text)` pehle se hai.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .chart { max-width: 380px; margin: auto; padding: 20px; border-radius: 22px; background: var(--card); } .chart h2 { margin: 0 0 16px; font-size: 19px; }
  svg { display: block; width: 100%; overflow: visible; } svg text { fill: var(--soft); font-size: 14px; } svg text.on { fill: white; font-weight: 600; } svg rect, svg circle { fill: var(--accent); } svg line { stroke: var(--ink); stroke-width: 2; }
  .line { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } .area { fill: color-mix(in srgb, var(--accent) 28%, transparent); stroke: var(--accent); stroke-width: 2; } path.area { stroke: none; } svg .grid { fill: var(--line); } polygon.grid { fill: none; stroke: var(--line); }
  svg .up { fill: #1f9d63; stroke: #1f9d63; } svg .down { fill: #e0503c; stroke: #e0503c; }
}
</style>
<section class="chart"><h2>Bubble chart</h2><svg id="pic" viewBox="0 0 300 160" role="img" aria-label="Bubble chart"></svg></section>`, starter: `const data = [
  { x: 10, y: 20, size: 100 },
  { x: 40, y: 70, size: 400 },
  { x: 80, y: 45, size: 900 },
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function bubbles(data) {
  return data.map(({ x, y, size }) => ({
    cx: x * 3,
    cy: r(160 - y * 1.6),
    r: r(Math.sqrt(size)),
  }));
}

// Step 2: write here`, solution: `const data = [
  { x: 10, y: 20, size: 100 },
  { x: 40, y: 70, size: 400 },
  { x: 80, y: 45, size: 900 },
];
const r = (x) => Math.round(x * 10) / 10;
function draw(tag, attributes, text) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  document.querySelector('#pic').append(e);
  return e;
}

function bubbles(data) {
  return data.map(({ x, y, size }) => ({
    cx: x * 3,
    cy: r(160 - y * 1.6),
    r: r(Math.sqrt(size)),
  }));
}

for (const b of bubbles(data).toSorted((a, c) => c.r - a.r))
  draw('circle', { ...b, 'fill-opacity': 0.7 });`, test: `return jsx({"do":[["x","[...document.querySelectorAll('circle')].map((e) => [e.getAttribute('cx'), e.getAttribute('r')])"]]},["[[\\"240\\", \\"30\\"], [\\"120\\", \\"20\\"], [\\"30\\", \\"10\\"]]"]);` } },
  ],
};
