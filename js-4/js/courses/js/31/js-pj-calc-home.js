export default {
  id: 'js-pj-calc-home',
  title: { en: 'House, travel, garden', hi: 'Ghar, travel, garden' },
  blocks: [
    { h: { en: 'Paint for a room', hi: 'Room ka paint' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ length, width, height, coats })`: walls = `2 × (length + width) × height`; one litre covers 10 m² per coat, rounded up to whole litres. Give back `{ litres, area }`; use `round` for the results.', hi: '**Step 1.** `calculate({ length, width, height, coats })` likho: walls = `2 × (length + width) × height`; one litre covers 10 m² per coat, rounded up to whole litres. `{ litres, area }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Paint for a room</h2>
  <label>Length <input name="length" type="number" step="any" value="4"> <small>m</small></label>
  <label>Width <input name="width" type="number" step="any" value="3"> <small>m</small></label>
  <label>Height <input name="height" type="number" step="any" value="2.8"> <small>m</small></label>
  <label>Coats <input name="coats" type="number" step="any" value="2"></label>
  <div class="out"><p><span>Paint</span><span><output id="litres">–</output> l</span></p><p><span>Walls</span><span><output id="area">–</output> m²</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, height, coats }) {
  const area = 2 * (length + width) * height;
  return { litres: Math.ceil((area * coats) / 10), area: round(area) };
}`, test: 'return jsx({"do":[["x","calculate({ length: 4, width: 3, height: 2.8, coats: 2 })"],["x","calculate({ length: 5, width: 4, height: 3, coats: 1 })"]]},[["{ litres: 8, area: 39.2 }","{ area: 39.2, litres: 8 }"],["{ litres: 6, area: 54 }","{ area: 54, litres: 6 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#litres`, `#area`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#litres`, `#area` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Paint for a room</h2>
  <label>Length <input name="length" type="number" step="any" value="4"> <small>m</small></label>
  <label>Width <input name="width" type="number" step="any" value="3"> <small>m</small></label>
  <label>Height <input name="height" type="number" step="any" value="2.8"> <small>m</small></label>
  <label>Coats <input name="coats" type="number" step="any" value="2"></label>
  <div class="out"><p><span>Paint</span><span><output id="litres">–</output> l</span></p><p><span>Walls</span><span><output id="area">–</output> m²</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, height, coats }) {
  const area = 2 * (length + width) * height;
  return { litres: Math.ceil((area * coats) / 10), area: round(area) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, height, coats }) {
  const area = 2 * (length + width) * height;
  return { litres: Math.ceil((area * coats) / 10), area: round(area) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#litres'), see('#area')]"],["input","[name=\\"length\\"]","5"],["x","[see('#litres'), see('#area')]"]]},["[\\"8\\", \\"39.2\\"]","[\\"9\\", \\"44.8\\"]"]);` } },
    { h: { en: 'Tiles for a floor', hi: 'Floor ke tiles' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ length, width, tile, extra })`: whole rows and columns (rounded up), plus `extra` percent, rounded up. Give back `{ tiles, boxes }`; use `round` for the results.', hi: '**Step 1.** `calculate({ length, width, tile, extra })` likho: whole rows and columns (rounded up), plus `extra` percent, rounded up. `{ tiles, boxes }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Tiles for a floor</h2>
  <label>Length <input name="length" type="number" step="any" value="420"> <small>cm</small></label>
  <label>Width <input name="width" type="number" step="any" value="300"> <small>cm</small></label>
  <label>Tile <input name="tile" type="number" step="any" value="60"> <small>cm</small></label>
  <label>Spare <input name="extra" type="number" step="any" value="10"> <small>%</small></label>
  <div class="out"><p><span>Tiles</span><span><output id="tiles">–</output></span></p><p><span>Boxes of 4</span><span><output id="boxes">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, tile, extra }) {
  const n = Math.ceil(length / tile) * Math.ceil(width / tile);
  const tiles = Math.ceil(n * (1 + extra / 100));
  return { tiles, boxes: Math.ceil(tiles / 4) };
}`, test: 'return jsx({"do":[["x","calculate({ length: 420, width: 300, tile: 60, extra: 10 })"],["x","calculate({ length: 250, width: 250, tile: 30, extra: 5 })"]]},[["{ tiles: 39, boxes: 10 }","{ boxes: 10, tiles: 39 }"],["{ tiles: 86, boxes: 22 }","{ boxes: 22, tiles: 86 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#tiles`, `#boxes`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#tiles`, `#boxes` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Tiles for a floor</h2>
  <label>Length <input name="length" type="number" step="any" value="420"> <small>cm</small></label>
  <label>Width <input name="width" type="number" step="any" value="300"> <small>cm</small></label>
  <label>Tile <input name="tile" type="number" step="any" value="60"> <small>cm</small></label>
  <label>Spare <input name="extra" type="number" step="any" value="10"> <small>%</small></label>
  <div class="out"><p><span>Tiles</span><span><output id="tiles">–</output></span></p><p><span>Boxes of 4</span><span><output id="boxes">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, tile, extra }) {
  const n = Math.ceil(length / tile) * Math.ceil(width / tile);
  const tiles = Math.ceil(n * (1 + extra / 100));
  return { tiles, boxes: Math.ceil(tiles / 4) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, tile, extra }) {
  const n = Math.ceil(length / tile) * Math.ceil(width / tile);
  const tiles = Math.ceil(n * (1 + extra / 100));
  return { tiles, boxes: Math.ceil(tiles / 4) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#tiles'), see('#boxes')]"],["input","[name=\\"length\\"]","250"],["x","[see('#tiles'), see('#boxes')]"]]},["[\\"39\\", \\"10\\"]","[\\"28\\", \\"7\\"]"]);` } },
    { h: { en: 'Fuel for a trip', hi: 'Trip ka fuel' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ km, average, price, people })`: `litres = km / average`, `cost = litres × price`. Give back `{ cost, each, litres }`; use `round` for the results.', hi: '**Step 1.** `calculate({ km, average, price, people })` likho: `litres = km / average`, `cost = litres × price`. `{ cost, each, litres }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Fuel for a trip</h2>
  <div class="out"><p><span>Fuel</span><span>₹<output id="cost">–</output></span></p><p><span>Each</span><span>₹<output id="each">–</output></span></p><p><span>Litres</span><span><output id="litres">–</output> l</span></p></div>
  <label>Way <input name="km" type="number" step="any" value="320"> <small>km</small></label>
  <label>Average <input name="average" type="number" step="any" value="18"> <small>km/l</small></label>
  <label>Per litre <input name="price" type="number" step="any" value="104"> <small>₹</small></label>
  <label>People <input name="people" type="number" step="any" value="4"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, average, price, people }) {
  const litres = km / average;
  return {
    cost: round(litres * price),
    each: round((litres * price) / people),
    litres: round(litres),
  };
}`, test: 'return jsx({"do":[["x","calculate({ km: 320, average: 18, price: 104, people: 4 })"],["x","calculate({ km: 150, average: 12, price: 100, people: 2 })"]]},["{ cost: 1848.89, each: 462.22, litres: 17.78 }","{ cost: 1250, each: 625, litres: 12.5 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#cost`, `#each`, `#litres`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#cost`, `#each`, `#litres` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Fuel for a trip</h2>
  <div class="out"><p><span>Fuel</span><span>₹<output id="cost">–</output></span></p><p><span>Each</span><span>₹<output id="each">–</output></span></p><p><span>Litres</span><span><output id="litres">–</output> l</span></p></div>
  <label>Way <input name="km" type="number" step="any" value="320"> <small>km</small></label>
  <label>Average <input name="average" type="number" step="any" value="18"> <small>km/l</small></label>
  <label>Per litre <input name="price" type="number" step="any" value="104"> <small>₹</small></label>
  <label>People <input name="people" type="number" step="any" value="4"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, average, price, people }) {
  const litres = km / average;
  return {
    cost: round(litres * price),
    each: round((litres * price) / people),
    litres: round(litres),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, average, price, people }) {
  const litres = km / average;
  return {
    cost: round(litres * price),
    each: round((litres * price) / people),
    litres: round(litres),
  };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#cost'), see('#each'), see('#litres')]"],["input","[name=\\"km\\"]","150"],["x","[see('#cost'), see('#each'), see('#litres')]"]]},["[\\"1848.89\\", \\"462.22\\", \\"17.78\\"]","[\\"866.67\\", \\"216.67\\", \\"8.33\\"]"]);` } },
    { h: { en: 'Arrival time', hi: 'Pahunchne ka time' } },
    { result: 7 },
    { exercise: { task: { en: `**Step 1.** Write \`calculate({ km, speed, hour, pause })\`: minutes = \`km / speed × 60 + pause\`; \`arrive\` as \`'13:20'\`. Give back \`{ arrive, minutes }\`; use \`round\` for the results.`, hi: `**Step 1.** \`calculate({ km, speed, hour, pause })\` likho: minutes = \`km / speed × 60 + pause\`; \`arrive\` as \`'13:20'\`. \`{ arrive, minutes }\` wapas do; results \`round\` se.` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Arrival time</h2>
  <label>Way <input name="km" type="number" step="any" value="240"> <small>km</small></label>
  <label>Speed <input name="speed" type="number" step="any" value="60"> <small>km/h</small></label>
  <label>Start: hour <input name="hour" type="number" step="any" value="9"> <small>h</small></label>
  <label>Breaks <input name="pause" type="number" step="any" value="20"> <small>min</small></label>
  <div class="out"><p><span>Arrival</span><span><output id="arrive">–</output></span></p><p><span>On the way</span><span><output id="minutes">–</output> min</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, speed, hour, pause }) {
  const minutes = Math.round((km / speed) * 60 + pause);
  const t = (hour * 60 + minutes) % 1440;
  return {
    arrive: \`\${Math.floor(t / 60)}:\${String(t % 60).padStart(2, '0')}\`,
    minutes,
  };
}`, test: 'return jsx({"do":[["x","calculate({ km: 240, speed: 60, hour: 9, pause: 20 })"],["x","calculate({ km: 100, speed: 80, hour: 23, pause: 10 })"]]},["{ arrive: \\"13:20\\", minutes: 260 }","{ arrive: \\"0:25\\", minutes: 85 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#arrive`, `#minutes`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#arrive`, `#minutes` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Arrival time</h2>
  <label>Way <input name="km" type="number" step="any" value="240"> <small>km</small></label>
  <label>Speed <input name="speed" type="number" step="any" value="60"> <small>km/h</small></label>
  <label>Start: hour <input name="hour" type="number" step="any" value="9"> <small>h</small></label>
  <label>Breaks <input name="pause" type="number" step="any" value="20"> <small>min</small></label>
  <div class="out"><p><span>Arrival</span><span><output id="arrive">–</output></span></p><p><span>On the way</span><span><output id="minutes">–</output> min</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, speed, hour, pause }) {
  const minutes = Math.round((km / speed) * 60 + pause);
  const t = (hour * 60 + minutes) % 1440;
  return {
    arrive: \`\${Math.floor(t / 60)}:\${String(t % 60).padStart(2, '0')}\`,
    minutes,
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, speed, hour, pause }) {
  const minutes = Math.round((km / speed) * 60 + pause);
  const t = (hour * 60 + minutes) % 1440;
  return {
    arrive: \`\${Math.floor(t / 60)}:\${String(t % 60).padStart(2, '0')}\`,
    minutes,
  };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#arrive'), see('#minutes')]"],["input","[name=\\"km\\"]","100"],["x","[see('#arrive'), see('#minutes')]"]]},["[\\"13:20\\", \\"260\\"]","[\\"11:00\\", \\"120\\"]"]);` } },
    { h: { en: 'Cost of a device', hi: 'Device ka kharch' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ watt, hours, price })`: `units = watt / 1000 × hours × 30`. Give back `{ month, units }`; use `round` for the results.', hi: '**Step 1.** `calculate({ watt, hours, price })` likho: `units = watt / 1000 × hours × 30`. `{ month, units }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Cost of a device</h2>
  <label>Power <input name="watt" type="number" step="any" value="1500"> <small>W</small></label>
  <label>A day <input name="hours" type="number" step="any" value="2"> <small>h</small></label>
  <label>Per unit <input name="price" type="number" step="any" value="8"> <small>₹</small></label>
  <div class="out"><p><span>A month</span><span>₹<output id="month">–</output></span></p><p><span>Units a month</span><span><output id="units">–</output> kWh</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ watt, hours, price }) {
  const units = (watt / 1000) * hours * 30;
  return { month: round(units * price), units: round(units) };
}`, test: 'return jsx({"do":[["x","calculate({ watt: 1500, hours: 2, price: 8 })"],["x","calculate({ watt: 75, hours: 10, price: 7 })"]]},["{ month: 720, units: 90 }","{ month: 157.5, units: 22.5 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#month`, `#units`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#month`, `#units` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Cost of a device</h2>
  <label>Power <input name="watt" type="number" step="any" value="1500"> <small>W</small></label>
  <label>A day <input name="hours" type="number" step="any" value="2"> <small>h</small></label>
  <label>Per unit <input name="price" type="number" step="any" value="8"> <small>₹</small></label>
  <div class="out"><p><span>A month</span><span>₹<output id="month">–</output></span></p><p><span>Units a month</span><span><output id="units">–</output> kWh</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ watt, hours, price }) {
  const units = (watt / 1000) * hours * 30;
  return { month: round(units * price), units: round(units) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ watt, hours, price }) {
  const units = (watt / 1000) * hours * 30;
  return { month: round(units * price), units: round(units) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#month'), see('#units')]"],["input","[name=\\"watt\\"]","75"],["x","[see('#month'), see('#units')]"]]},["[\\"720\\", \\"90\\"]","[\\"36\\", \\"4.5\\"]"]);` } },
    { h: { en: 'Solar roof', hi: 'Solar roof' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ panels, watt, sun, price })`: per day `panels × watt × sun × 0.8 / 1000` kWh, 365 days. Give back `{ year, save }`; use `round` for the results.', hi: '**Step 1.** `calculate({ panels, watt, sun, price })` likho: per day `panels × watt × sun × 0.8 / 1000` kWh, 365 days. `{ year, save }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Solar roof</h2>
  <div class="out"><p><span>A year</span><span><output id="year">–</output> kWh</span></p><p><span>Saves a year</span><span>₹<output id="save">–</output></span></p></div>
  <label>Panels <input name="panels" type="number" step="any" value="8"></label>
  <label>Each <input name="watt" type="number" step="any" value="540"> <small>W</small></label>
  <label>Sun a day <input name="sun" type="number" step="any" value="5"> <small>h</small></label>
  <label>Per unit <input name="price" type="number" step="any" value="8"> <small>₹</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ panels, watt, sun, price }) {
  const year = ((panels * watt * sun * 0.8) / 1000) * 365;
  return { year: round(year, 0), save: round(year * price, 0) };
}`, test: 'return jsx({"do":[["x","calculate({ panels: 8, watt: 540, sun: 5, price: 8 })"],["x","calculate({ panels: 4, watt: 330, sun: 4, price: 7 })"]]},[["{ year: 6307, save: 50458 }","{ save: 50458, year: 6307 }"],["{ year: 1542, save: 10792 }","{ save: 10792, year: 1542 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#year`, `#save`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#year`, `#save` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Solar roof</h2>
  <div class="out"><p><span>A year</span><span><output id="year">–</output> kWh</span></p><p><span>Saves a year</span><span>₹<output id="save">–</output></span></p></div>
  <label>Panels <input name="panels" type="number" step="any" value="8"></label>
  <label>Each <input name="watt" type="number" step="any" value="540"> <small>W</small></label>
  <label>Sun a day <input name="sun" type="number" step="any" value="5"> <small>h</small></label>
  <label>Per unit <input name="price" type="number" step="any" value="8"> <small>₹</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ panels, watt, sun, price }) {
  const year = ((panels * watt * sun * 0.8) / 1000) * 365;
  return { year: round(year, 0), save: round(year * price, 0) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ panels, watt, sun, price }) {
  const year = ((panels * watt * sun * 0.8) / 1000) * 365;
  return { year: round(year, 0), save: round(year * price, 0) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#year'), see('#save')]"],["input","[name=\\"panels\\"]","4"],["x","[see('#year'), see('#save')]"]]},["[\\"6307\\", \\"50458\\"]","[\\"3154\\", \\"25229\\"]"]);` } },
    { h: { en: 'Concrete for a slab', hi: 'Slab ka concrete' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ length, width, thick })`: dry volume = volume × 1.54, mix 1 : 2 : 4; a bag has 0.035 m³ (rounded up); sand = 2/7 of the dry volume. Give back `{ volume, cement, sand }`; use `round` for the results.', hi: '**Step 1.** `calculate({ length, width, thick })` likho: dry volume = volume × 1.54, mix 1 : 2 : 4; a bag has 0.035 m³ (rounded up); sand = 2/7 of the dry volume. `{ volume, cement, sand }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Concrete for a slab</h2>
  <label>Length <input name="length" type="number" step="any" value="5"> <small>m</small></label>
  <label>Width <input name="width" type="number" step="any" value="4"> <small>m</small></label>
  <label>Thick <input name="thick" type="number" step="any" value="10"> <small>cm</small></label>
  <div class="out"><p><span>Concrete</span><span><output id="volume">–</output> m³</span></p><p><span>Bags of cement</span><span><output id="cement">–</output></span></p><p><span>Sand</span><span><output id="sand">–</output> m³</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, thick }) {
  const volume = (length * width * thick) / 100;
  const dry = volume * 1.54;
  return {
    volume: round(volume),
    cement: Math.ceil(dry / 7 / 0.035),
    sand: round((dry * 2) / 7),
  };
}`, test: 'return jsx({"do":[["x","calculate({ length: 5, width: 4, thick: 10 })"],["x","calculate({ length: 3, width: 3, thick: 12 })"]]},[["{ volume: 2, cement: 13, sand: 0.88 }","{ cement: 13, sand: 0.88, volume: 2 }"],["{ volume: 1.08, cement: 7, sand: 0.48 }","{ cement: 7, sand: 0.48, volume: 1.08 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#volume`, `#cement`, `#sand`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#volume`, `#cement`, `#sand` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Concrete for a slab</h2>
  <label>Length <input name="length" type="number" step="any" value="5"> <small>m</small></label>
  <label>Width <input name="width" type="number" step="any" value="4"> <small>m</small></label>
  <label>Thick <input name="thick" type="number" step="any" value="10"> <small>cm</small></label>
  <div class="out"><p><span>Concrete</span><span><output id="volume">–</output> m³</span></p><p><span>Bags of cement</span><span><output id="cement">–</output></span></p><p><span>Sand</span><span><output id="sand">–</output> m³</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, thick }) {
  const volume = (length * width * thick) / 100;
  const dry = volume * 1.54;
  return {
    volume: round(volume),
    cement: Math.ceil(dry / 7 / 0.035),
    sand: round((dry * 2) / 7),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, thick }) {
  const volume = (length * width * thick) / 100;
  const dry = volume * 1.54;
  return {
    volume: round(volume),
    cement: Math.ceil(dry / 7 / 0.035),
    sand: round((dry * 2) / 7),
  };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#volume'), see('#cement'), see('#sand')]"],["input","[name=\\"length\\"]","3"],["x","[see('#volume'), see('#cement'), see('#sand')]"]]},["[\\"2\\", \\"13\\", \\"0.88\\"]","[\\"1.2\\", \\"8\\", \\"0.53\\"]"]);` } },
    { h: { en: 'Bricks for a wall', hi: 'Deewar ki eentein' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ length, height, open })`: 55 bricks per m² plus 5 %, rounded up. Give back `{ bricks, area }`; use `round` for the results.', hi: '**Step 1.** `calculate({ length, height, open })` likho: 55 bricks per m² plus 5 %, rounded up. `{ bricks, area }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Bricks for a wall</h2>
  <label>Length <input name="length" type="number" step="any" value="6"> <small>m</small></label>
  <label>Height <input name="height" type="number" step="any" value="2.5"> <small>m</small></label>
  <label>Openings <input name="open" type="number" step="any" value="2"> <small>m²</small></label>
  <div class="out"><p><span>Bricks</span><span><output id="bricks">–</output></span></p><p><span>Wall</span><span><output id="area">–</output> m²</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, height, open }) {
  const area = length * height - open;
  return { bricks: Math.ceil(area * 55 * 1.05), area: round(area) };
}`, test: 'return jsx({"do":[["x","calculate({ length: 6, height: 2.5, open: 2 })"],["x","calculate({ length: 3, height: 2, open: 0 })"]]},[["{ bricks: 751, area: 13 }","{ area: 13, bricks: 751 }"],["{ bricks: 347, area: 6 }","{ area: 6, bricks: 347 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#bricks`, `#area`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#bricks`, `#area` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Bricks for a wall</h2>
  <label>Length <input name="length" type="number" step="any" value="6"> <small>m</small></label>
  <label>Height <input name="height" type="number" step="any" value="2.5"> <small>m</small></label>
  <label>Openings <input name="open" type="number" step="any" value="2"> <small>m²</small></label>
  <div class="out"><p><span>Bricks</span><span><output id="bricks">–</output></span></p><p><span>Wall</span><span><output id="area">–</output> m²</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, height, open }) {
  const area = length * height - open;
  return { bricks: Math.ceil(area * 55 * 1.05), area: round(area) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, height, open }) {
  const area = length * height - open;
  return { bricks: Math.ceil(area * 55 * 1.05), area: round(area) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#bricks'), see('#area')]"],["input","[name=\\"length\\"]","3"],["x","[see('#bricks'), see('#area')]"]]},["[\\"751\\", \\"13\\"]","[\\"318\\", \\"5.5\\"]"]);` } },
    { h: { en: 'Plants in a bed', hi: 'Bed ke paudhe' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ length, width, gap })`: per row and column `floor(side / gap)` plants; soil = area × 20 cm in litres (1000 cm³). Give back `{ plants, soil }`; use `round` for the results.', hi: '**Step 1.** `calculate({ length, width, gap })` likho: per row and column `floor(side / gap)` plants; soil = area × 20 cm in litres (1000 cm³). `{ plants, soil }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Plants in a bed</h2>
  <div class="out"><p><span>Plants</span><span><output id="plants">–</output></span></p><p><span>Soil (20 cm)</span><span><output id="soil">–</output> l</span></p></div>
  <label>Length <input name="length" type="number" step="any" value="300"> <small>cm</small></label>
  <label>Width <input name="width" type="number" step="any" value="120"> <small>cm</small></label>
  <label>Distance <input name="gap" type="number" step="any" value="30"> <small>cm</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, gap }) {
  return {
    plants: Math.floor(length / gap) * Math.floor(width / gap),
    soil: round((length * width * 20) / 1000, 0),
  };
}`, test: 'return jsx({"do":[["x","calculate({ length: 300, width: 120, gap: 30 })"],["x","calculate({ length: 200, width: 100, gap: 25 })"]]},["{ plants: 40, soil: 720 }","{ plants: 32, soil: 400 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#plants`, `#soil`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#plants`, `#soil` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Plants in a bed</h2>
  <div class="out"><p><span>Plants</span><span><output id="plants">–</output></span></p><p><span>Soil (20 cm)</span><span><output id="soil">–</output> l</span></p></div>
  <label>Length <input name="length" type="number" step="any" value="300"> <small>cm</small></label>
  <label>Width <input name="width" type="number" step="any" value="120"> <small>cm</small></label>
  <label>Distance <input name="gap" type="number" step="any" value="30"> <small>cm</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, gap }) {
  return {
    plants: Math.floor(length / gap) * Math.floor(width / gap),
    soil: round((length * width * 20) / 1000, 0),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ length, width, gap }) {
  return {
    plants: Math.floor(length / gap) * Math.floor(width / gap),
    soil: round((length * width * 20) / 1000, 0),
  };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#plants'), see('#soil')]"],["input","[name=\\"length\\"]","200"],["x","[see('#plants'), see('#soil')]"]]},["[\\"40\\", \\"720\\"]","[\\"24\\", \\"480\\"]"]);` } },
    { h: { en: 'Download time', hi: 'Download time' } },
    { result: 19 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ size, speed })`: 8 bits are one byte: `mb = speed / 8`, `minutes = size / mb / 60`. Give back `{ minutes, mb }`; use `round` for the results.', hi: '**Step 1.** `calculate({ size, speed })` likho: 8 bits are one byte: `mb = speed / 8`, `minutes = size / mb / 60`. `{ minutes, mb }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Download time</h2>
  <label>Size <input name="size" type="number" step="any" value="1500"> <small>MB</small></label>
  <label>Speed <input name="speed" type="number" step="any" value="40"> <small>Mbit/s</small></label>
  <div class="out"><p><span>Minutes</span><span><output id="minutes">–</output> min</span></p><p><span>Real speed</span><span><output id="mb">–</output> MB/s</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ size, speed }) {
  const mb = speed / 8;
  return { minutes: round(size / mb / 60), mb: round(mb) };
}`, test: 'return jsx({"do":[["x","calculate({ size: 1500, speed: 40 })"],["x","calculate({ size: 4700, speed: 100 })"]]},[["{ minutes: 5, mb: 5 }","{ mb: 5, minutes: 5 }"],["{ minutes: 6.27, mb: 12.5 }","{ mb: 12.5, minutes: 6.27 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#minutes`, `#mb`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#minutes`, `#mb` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 20px 20px 0; background: var(--card); border-top: 8px solid var(--accent); border-radius: 6px 6px 0 0; }
  .app h2 { margin: 0 0 14px; text-align: center; font-size: 20px; }
  .app label { display: flex; align-items: baseline; gap: 6px; padding: 7px 0; }
  .app label input, .app label select { width: 92px; margin-left: auto; padding: 5px 0; border: 0; border-bottom: 2px solid var(--line); border-radius: 0; background: none; color: var(--ink); text-align: right; font-weight: 600; }
  .app label small { width: 34px; color: var(--soft); }
  .app .out { margin: 14px -20px 0; padding: 14px 20px 18px; border-top: 2px dashed var(--line); background: color-mix(in srgb, var(--accent) 9%, var(--card)); }
  .app .out p { display: flex; align-items: baseline; gap: 8px; margin: 7px 0; } .app .out p span:last-child { margin-left: auto; font-weight: 700; font-size: 19px; color: var(--accent); }
}
</style>
<form class="app">
  <h2>Download time</h2>
  <label>Size <input name="size" type="number" step="any" value="1500"> <small>MB</small></label>
  <label>Speed <input name="speed" type="number" step="any" value="40"> <small>Mbit/s</small></label>
  <div class="out"><p><span>Minutes</span><span><output id="minutes">–</output> min</span></p><p><span>Real speed</span><span><output id="mb">–</output> MB/s</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ size, speed }) {
  const mb = speed / 8;
  return { minutes: round(size / mb / 60), mb: round(mb) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ size, speed }) {
  const mb = speed / 8;
  return { minutes: round(size / mb / 60), mb: round(mb) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#minutes'), see('#mb')]"],["input","[name=\\"size\\"]","4700"],["x","[see('#minutes'), see('#mb')]"]]},["[\\"5\\", \\"5\\"]","[\\"15.67\\", \\"5\\"]"]);` } },
    { h: { en: 'Photo print size', hi: 'Photo print size' } },
    { result: 21 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ width, height, dpi })`: `cm = px / dpi × 2.54`; megapixels = `width × height / 1000000`. Give back `{ w, h, mp }`; use `round` for the results.', hi: '**Step 1.** `calculate({ width, height, dpi })` likho: `cm = px / dpi × 2.54`; megapixels = `width × height / 1000000`. `{ w, h, mp }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Photo print size</h2>
  <label>Width <input name="width" type="number" step="any" value="4000"> <small>px</small></label>
  <label>Height <input name="height" type="number" step="any" value="3000"> <small>px</small></label>
  <label>Dots per inch <input name="dpi" type="number" step="any" value="300"></label>
  <div class="out"><p><span>Width</span><span><output id="w">–</output> cm</span></p><p><span>Height</span><span><output id="h">–</output> cm</span></p><p><span>Megapixels</span><span><output id="mp">–</output> MP</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ width, height, dpi }) {
  return {
    w: round((width / dpi) * 2.54, 1),
    h: round((height / dpi) * 2.54, 1),
    mp: round((width * height) / 1e6, 1),
  };
}`, test: 'return jsx({"do":[["x","calculate({ width: 4000, height: 3000, dpi: 300 })"],["x","calculate({ width: 1080, height: 1350, dpi: 150 })"]]},[["{ w: 33.9, h: 25.4, mp: 12 }","{ h: 25.4, mp: 12, w: 33.9 }"],["{ w: 18.3, h: 22.9, mp: 1.5 }","{ h: 22.9, mp: 1.5, w: 18.3 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#w`, `#h`, `#mp`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#w`, `#h`, `#mp` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 340px; margin: auto; padding: 22px; border-radius: 22px; background: var(--card); box-shadow: 0 18px 40px -22px #0008; }
  .app h2 { margin: 0 0 16px; font-size: 22px; line-height: 1.2; }
  .app label { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-bottom: 1px solid var(--line); color: var(--soft); }
  .app label input, .app label select { width: 104px; margin-left: auto; padding: 8px 10px; border: 0; border-radius: 10px; background: var(--bg); color: var(--ink); text-align: right; }
  .app .out { margin-top: 16px; padding: 16px 18px; border-radius: 16px; background: var(--accent); color: var(--on); }
  .app .out p { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 4px 0; }
  .app .out p span:last-child { white-space: nowrap; }
  .app .out p:first-child span:last-child { font-size: 28px; font-weight: 700; }
}
</style>
<form class="app">
  <h2>Photo print size</h2>
  <label>Width <input name="width" type="number" step="any" value="4000"> <small>px</small></label>
  <label>Height <input name="height" type="number" step="any" value="3000"> <small>px</small></label>
  <label>Dots per inch <input name="dpi" type="number" step="any" value="300"></label>
  <div class="out"><p><span>Width</span><span><output id="w">–</output> cm</span></p><p><span>Height</span><span><output id="h">–</output> cm</span></p><p><span>Megapixels</span><span><output id="mp">–</output> MP</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ width, height, dpi }) {
  return {
    w: round((width / dpi) * 2.54, 1),
    h: round((height / dpi) * 2.54, 1),
    mp: round((width * height) / 1e6, 1),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ width, height, dpi }) {
  return {
    w: round((width / dpi) * 2.54, 1),
    h: round((height / dpi) * 2.54, 1),
    mp: round((width * height) / 1e6, 1),
  };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#w'), see('#h'), see('#mp')]"],["input","[name=\\"width\\"]","1080"],["x","[see('#w'), see('#h'), see('#mp')]"]]},["[\\"33.9\\", \\"25.4\\", \\"12\\"]","[\\"9.1\\", \\"25.4\\", \\"3.2\\"]"]);` } },
    { h: { en: 'Video storage', hi: 'Video storage' } },
    { result: 23 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ minutes, mbit, disk })`: size in GB = `minutes × 60 × mbit / 8 / 1000`; `fits` rounded down. Give back `{ size, fits }`; use `round` for the results.', hi: '**Step 1.** `calculate({ minutes, mbit, disk })` likho: size in GB = `minutes × 60 × mbit / 8 / 1000`; `fits` rounded down. `{ size, fits }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Video storage</h2>
  <div class="out"><p><span>Size</span><span><output id="size">–</output> GB</span></p><p><span>Such films fit</span><span><output id="fits">–</output></span></p></div>
  <label>Length <input name="minutes" type="number" step="any" value="90"> <small>min</small></label>
  <label>Quality <input name="mbit" type="number" step="any" value="8"> <small>Mbit/s</small></label>
  <label>Card <input name="disk" type="number" step="any" value="64"> <small>GB</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ minutes, mbit, disk }) {
  const size = (minutes * 60 * mbit) / 8 / 1000;
  return { size: round(size), fits: Math.floor(disk / size) };
}`, test: 'return jsx({"do":[["x","calculate({ minutes: 90, mbit: 8, disk: 64 })"],["x","calculate({ minutes: 10, mbit: 50, disk: 32 })"]]},[["{ size: 5.4, fits: 11 }","{ fits: 11, size: 5.4 }"],["{ size: 3.75, fits: 8 }","{ fits: 8, size: 3.75 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#size`, `#fits`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#size`, `#fits` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .app { max-width: 360px; margin: auto; }
  .app h2 { margin: 0 0 14px; font-size: 26px; line-height: 1.15; }
  .app .out { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-bottom: 14px; }
  .app .out p { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: var(--soft); font-size: 14px; }
  .app .out p:first-child { grid-column: 1 / -1; background: var(--accent); border-color: transparent; color: var(--on); }
  .app .out p:nth-child(2):last-child { grid-column: 1 / -1; }
  .app .out p span:last-child { font-size: 21px; font-weight: 700; } .app .out p:not(:first-child) span:last-child { color: var(--ink); }
  .app .out p:first-child span:last-child { font-size: 36px; }
  .app label { position: relative; display: grid; gap: 5px; margin-bottom: 12px; font-size: 15px; color: var(--soft); }
  .app label input, .app label select { padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); color: var(--ink); font-size: 17px; }
  .app label small { position: absolute; right: 16px; bottom: 14px; } .app input::-webkit-inner-spin-button { display: none; }
}
</style>
<form class="app">
  <h2>Video storage</h2>
  <div class="out"><p><span>Size</span><span><output id="size">–</output> GB</span></p><p><span>Such films fit</span><span><output id="fits">–</output></span></p></div>
  <label>Length <input name="minutes" type="number" step="any" value="90"> <small>min</small></label>
  <label>Quality <input name="mbit" type="number" step="any" value="8"> <small>Mbit/s</small></label>
  <label>Card <input name="disk" type="number" step="any" value="64"> <small>GB</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ minutes, mbit, disk }) {
  const size = (minutes * 60 * mbit) / 8 / 1000;
  return { size: round(size), fits: Math.floor(disk / size) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ minutes, mbit, disk }) {
  const size = (minutes * 60 * mbit) / 8 / 1000;
  return { size: round(size), fits: Math.floor(disk / size) };
}

const form = document.querySelector('form');
function update() {
  const entries = [...new FormData(form)].map(([name, value]) => [
    name,
    Number(value),
  ]);
  const result = calculate(Object.fromEntries(entries));
  for (const [id, value] of Object.entries(result))
    document.querySelector(\`#\${id}\`).textContent = value;
}
form.addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#size'), see('#fits')]"],["input","[name=\\"minutes\\"]","10"],["x","[see('#size'), see('#fits')]"]]},["[\\"5.4\\", \\"11\\"]","[\\"0.6\\", \\"106\\"]"]);` } },
  ],
};
