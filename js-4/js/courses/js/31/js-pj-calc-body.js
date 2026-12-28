export default {
  id: 'js-pj-calc-body',
  title: { en: 'Body, sport, food', hi: 'Sharir, sport, khana' },
  blocks: [
    { h: { en: 'Body mass index', hi: 'Body mass index' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ weight, height })`: `bmi = weight / m²` with the height in metres (one digit); normal weight is 18.5 to 25 times `m²`. Give back `{ bmi, from, to }`; use `round` for the results.', hi: '**Step 1.** `calculate({ weight, height })` likho: `bmi = weight / m²` with the height in metres (one digit); normal weight is 18.5 to 25 times `m²`. `{ bmi, from, to }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>Body mass index</h2>
  <label>Weight <input name="weight" type="number" step="any" value="68"> <small>kg</small></label>
  <label>Height <input name="height" type="number" step="any" value="172"> <small>cm</small></label>
  <div class="out"><p><span>BMI</span><span><output id="bmi">–</output></span></p><p><span>Normal from</span><span><output id="from">–</output> kg</span></p><p><span>to</span><span><output id="to">–</output> kg</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ weight, height }) {
  const m2 = (height / 100) ** 2;
  return {
    bmi: round(weight / m2, 1),
    from: round(18.5 * m2, 1),
    to: round(25 * m2, 1),
  };
}`, test: 'return jsx({"do":[["x","calculate({ weight: 68, height: 172 })"],["x","calculate({ weight: 90, height: 180 })"]]},["{ bmi: 23, from: 54.7, to: 74 }","{ bmi: 27.8, from: 59.9, to: 81 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#bmi`, `#from`, `#to`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#bmi`, `#from`, `#to` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>Body mass index</h2>
  <label>Weight <input name="weight" type="number" step="any" value="68"> <small>kg</small></label>
  <label>Height <input name="height" type="number" step="any" value="172"> <small>cm</small></label>
  <div class="out"><p><span>BMI</span><span><output id="bmi">–</output></span></p><p><span>Normal from</span><span><output id="from">–</output> kg</span></p><p><span>to</span><span><output id="to">–</output> kg</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ weight, height }) {
  const m2 = (height / 100) ** 2;
  return {
    bmi: round(weight / m2, 1),
    from: round(18.5 * m2, 1),
    to: round(25 * m2, 1),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ weight, height }) {
  const m2 = (height / 100) ** 2;
  return {
    bmi: round(weight / m2, 1),
    from: round(18.5 * m2, 1),
    to: round(25 * m2, 1),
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
update();`, test: `return jsx({"do":[["x","[see('#bmi'), see('#from'), see('#to')]"],["input","[name=\\"weight\\"]","90"],["x","[see('#bmi'), see('#from'), see('#to')]"]]},["[\\"23\\", \\"54.7\\", \\"74\\"]","[\\"30.4\\", \\"54.7\\", \\"74\\"]"]);` } },
    { h: { en: 'Running pace', hi: 'Running pace' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ km, minutes })`: `pace = minutes / km`, `speed = km / minutes × 60`. Give back `{ pace, speed }`; use `round` for the results.', hi: '**Step 1.** `calculate({ km, minutes })` likho: `pace = minutes / km`, `speed = km / minutes × 60`. `{ pace, speed }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Running pace</h2>
  <label>Distance <input name="km" type="number" step="any" value="10"> <small>km</small></label>
  <label>Time <input name="minutes" type="number" step="any" value="55"> <small>min</small></label>
  <div class="out"><p><span>One km takes</span><span><output id="pace">–</output> min</span></p><p><span>Speed</span><span><output id="speed">–</output> km/h</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, minutes }) {
  return { pace: round(minutes / km), speed: round((km / minutes) * 60) };
}`, test: 'return jsx({"do":[["x","calculate({ km: 10, minutes: 55 })"],["x","calculate({ km: 5, minutes: 24 })"]]},["{ pace: 5.5, speed: 10.91 }","{ pace: 4.8, speed: 12.5 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#pace`, `#speed`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#pace`, `#speed` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Running pace</h2>
  <label>Distance <input name="km" type="number" step="any" value="10"> <small>km</small></label>
  <label>Time <input name="minutes" type="number" step="any" value="55"> <small>min</small></label>
  <div class="out"><p><span>One km takes</span><span><output id="pace">–</output> min</span></p><p><span>Speed</span><span><output id="speed">–</output> km/h</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, minutes }) {
  return { pace: round(minutes / km), speed: round((km / minutes) * 60) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, minutes }) {
  return { pace: round(minutes / km), speed: round((km / minutes) * 60) };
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
update();`, test: `return jsx({"do":[["x","[see('#pace'), see('#speed')]"],["input","[name=\\"km\\"]","5"],["x","[see('#pace'), see('#speed')]"]]},["[\\"5.5\\", \\"10.91\\"]","[\\"11\\", \\"5.45\\"]"]);` } },
    { h: { en: 'Pulse zones', hi: 'Pulse zones' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ age, rest })`: `max = 220 − age`; a zone is `rest + (max − rest) × percent`, whole numbers. Give back `{ max, easy, hard }`; use `round` for the results.', hi: '**Step 1.** `calculate({ age, rest })` likho: `max = 220 − age`; a zone is `rest + (max − rest) × percent`, whole numbers. `{ max, easy, hard }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Pulse zones</h2>
  <div class="out"><p><span>Highest</span><span><output id="max">–</output></span></p><p><span>Easy (60 %)</span><span><output id="easy">–</output></span></p><p><span>Hard (85 %)</span><span><output id="hard">–</output></span></p></div>
  <label>Age <input name="age" type="number" step="any" value="25"> <small>y</small></label>
  <label>Pulse at rest <input name="rest" type="number" step="any" value="60"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ age, rest }) {
  const max = 220 - age;
  const zone = (p) => round(rest + (max - rest) * p, 0);
  return { max, easy: zone(0.6), hard: zone(0.85) };
}`, test: 'return jsx({"do":[["x","calculate({ age: 25, rest: 60 })"],["x","calculate({ age: 50, rest: 70 })"]]},[["{ max: 195, easy: 141, hard: 175 }","{ easy: 141, hard: 175, max: 195 }"],["{ max: 170, easy: 130, hard: 155 }","{ easy: 130, hard: 155, max: 170 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#max`, `#easy`, `#hard`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#max`, `#easy`, `#hard` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Pulse zones</h2>
  <div class="out"><p><span>Highest</span><span><output id="max">–</output></span></p><p><span>Easy (60 %)</span><span><output id="easy">–</output></span></p><p><span>Hard (85 %)</span><span><output id="hard">–</output></span></p></div>
  <label>Age <input name="age" type="number" step="any" value="25"> <small>y</small></label>
  <label>Pulse at rest <input name="rest" type="number" step="any" value="60"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ age, rest }) {
  const max = 220 - age;
  const zone = (p) => round(rest + (max - rest) * p, 0);
  return { max, easy: zone(0.6), hard: zone(0.85) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ age, rest }) {
  const max = 220 - age;
  const zone = (p) => round(rest + (max - rest) * p, 0);
  return { max, easy: zone(0.6), hard: zone(0.85) };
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
update();`, test: `return jsx({"do":[["x","[see('#max'), see('#easy'), see('#hard')]"],["input","[name=\\"age\\"]","50"],["x","[see('#max'), see('#easy'), see('#hard')]"]]},["[\\"195\\", \\"141\\", \\"175\\"]","[\\"170\\", \\"126\\", \\"154\\"]"]);` } },
    { h: { en: 'Steps to kilometres', hi: 'Steps se km' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ steps, height })`: one step is `0.415 × height`; 100 steps take a minute. Give back `{ km, minutes }`; use `round` for the results.', hi: '**Step 1.** `calculate({ steps, height })` likho: one step is `0.415 × height`; 100 steps take a minute. `{ km, minutes }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Steps to kilometres</h2>
  <label>Steps <input name="steps" type="number" step="any" value="8000"></label>
  <label>Height <input name="height" type="number" step="any" value="170"> <small>cm</small></label>
  <div class="out"><p><span>Way</span><span><output id="km">–</output> km</span></p><p><span>Time</span><span><output id="minutes">–</output> min</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ steps, height }) {
  return {
    km: round((steps * height * 0.415) / 100000),
    minutes: round(steps / 100, 0),
  };
}`, test: 'return jsx({"do":[["x","calculate({ steps: 8000, height: 170 })"],["x","calculate({ steps: 12000, height: 160 })"]]},["{ km: 5.64, minutes: 80 }","{ km: 7.97, minutes: 120 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#km`, `#minutes`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#km`, `#minutes` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Steps to kilometres</h2>
  <label>Steps <input name="steps" type="number" step="any" value="8000"></label>
  <label>Height <input name="height" type="number" step="any" value="170"> <small>cm</small></label>
  <div class="out"><p><span>Way</span><span><output id="km">–</output> km</span></p><p><span>Time</span><span><output id="minutes">–</output> min</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ steps, height }) {
  return {
    km: round((steps * height * 0.415) / 100000),
    minutes: round(steps / 100, 0),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ steps, height }) {
  return {
    km: round((steps * height * 0.415) / 100000),
    minutes: round(steps / 100, 0),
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
update();`, test: `return jsx({"do":[["x","[see('#km'), see('#minutes')]"],["input","[name=\\"steps\\"]","12000"],["x","[see('#km'), see('#minutes')]"]]},["[\\"5.64\\", \\"80\\"]","[\\"8.47\\", \\"120\\"]"]);` } },
    { h: { en: 'Water a day', hi: 'Roz paani' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ weight, sport })`: 35 ml per kg, plus 12 ml per minute of sport. Give back `{ litres, glasses }`; use `round` for the results.', hi: '**Step 1.** `calculate({ weight, sport })` likho: 35 ml per kg, plus 12 ml per minute of sport. `{ litres, glasses }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Water a day</h2>
  <label>Weight <input name="weight" type="number" step="any" value="60"> <small>kg</small></label>
  <label>Sport <input name="sport" type="number" step="any" value="30"> <small>min</small></label>
  <div class="out"><p><span>Drink</span><span><output id="litres">–</output> l</span></p><p><span>Glasses of 250 ml</span><span><output id="glasses">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ weight, sport }) {
  const ml = weight * 35 + sport * 12;
  return { litres: round(ml / 1000), glasses: Math.ceil(ml / 250) };
}`, test: 'return jsx({"do":[["x","calculate({ weight: 60, sport: 30 })"],["x","calculate({ weight: 80, sport: 0 })"]]},[["{ litres: 2.46, glasses: 10 }","{ glasses: 10, litres: 2.46 }"],["{ litres: 2.8, glasses: 12 }","{ glasses: 12, litres: 2.8 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#litres`, `#glasses`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#litres`, `#glasses` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Water a day</h2>
  <label>Weight <input name="weight" type="number" step="any" value="60"> <small>kg</small></label>
  <label>Sport <input name="sport" type="number" step="any" value="30"> <small>min</small></label>
  <div class="out"><p><span>Drink</span><span><output id="litres">–</output> l</span></p><p><span>Glasses of 250 ml</span><span><output id="glasses">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ weight, sport }) {
  const ml = weight * 35 + sport * 12;
  return { litres: round(ml / 1000), glasses: Math.ceil(ml / 250) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ weight, sport }) {
  const ml = weight * 35 + sport * 12;
  return { litres: round(ml / 1000), glasses: Math.ceil(ml / 250) };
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
update();`, test: `return jsx({"do":[["x","[see('#litres'), see('#glasses')]"],["input","[name=\\"weight\\"]","80"],["x","[see('#litres'), see('#glasses')]"]]},["[\\"2.46\\", \\"10\\"]","[\\"3.16\\", \\"13\\"]"]);` } },
    { h: { en: 'Recipe for more people', hi: 'Zyada logon ki recipe' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ flour, milk, from, to })`: `factor = to / from`, everything times the factor. Give back `{ newFlour, newMilk, factor }`; use `round` for the results.', hi: '**Step 1.** `calculate({ flour, milk, from, to })` likho: `factor = to / from`, everything times the factor. `{ newFlour, newMilk, factor }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Recipe for more people</h2>
  <div class="out"><p><span>Flour</span><span><output id="newFlour">–</output> g</span></p><p><span>Milk</span><span><output id="newMilk">–</output> ml</span></p><p><span>Factor</span><span><output id="factor">–</output> ×</span></p></div>
  <label>Flour <input name="flour" type="number" step="any" value="250"> <small>g</small></label>
  <label>Milk <input name="milk" type="number" step="any" value="400"> <small>ml</small></label>
  <label>Made for <input name="from" type="number" step="any" value="4"></label>
  <label>Needed for <input name="to" type="number" step="any" value="6"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ flour, milk, from, to }) {
  const factor = to / from;
  return {
    newFlour: round(flour * factor, 0),
    newMilk: round(milk * factor, 0),
    factor: round(factor),
  };
}`, test: 'return jsx({"do":[["x","calculate({ flour: 250, milk: 400, from: 4, to: 6 })"],["x","calculate({ flour: 300, milk: 200, from: 2, to: 5 })"]]},[["{ newFlour: 375, newMilk: 600, factor: 1.5 }","{ factor: 1.5, newFlour: 375, newMilk: 600 }"],["{ newFlour: 750, newMilk: 500, factor: 2.5 }","{ factor: 2.5, newFlour: 750, newMilk: 500 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#newFlour`, `#newMilk`, `#factor`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#newFlour`, `#newMilk`, `#factor` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Recipe for more people</h2>
  <div class="out"><p><span>Flour</span><span><output id="newFlour">–</output> g</span></p><p><span>Milk</span><span><output id="newMilk">–</output> ml</span></p><p><span>Factor</span><span><output id="factor">–</output> ×</span></p></div>
  <label>Flour <input name="flour" type="number" step="any" value="250"> <small>g</small></label>
  <label>Milk <input name="milk" type="number" step="any" value="400"> <small>ml</small></label>
  <label>Made for <input name="from" type="number" step="any" value="4"></label>
  <label>Needed for <input name="to" type="number" step="any" value="6"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ flour, milk, from, to }) {
  const factor = to / from;
  return {
    newFlour: round(flour * factor, 0),
    newMilk: round(milk * factor, 0),
    factor: round(factor),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ flour, milk, from, to }) {
  const factor = to / from;
  return {
    newFlour: round(flour * factor, 0),
    newMilk: round(milk * factor, 0),
    factor: round(factor),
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
update();`, test: `return jsx({"do":[["x","[see('#newFlour'), see('#newMilk'), see('#factor')]"],["input","[name=\\"flour\\"]","300"],["x","[see('#newFlour'), see('#newMilk'), see('#factor')]"]]},["[\\"375\\", \\"600\\", \\"1.5\\"]","[\\"450\\", \\"600\\", \\"1.5\\"]"]);` } },
    { h: { en: 'Coffee mix', hi: 'Coffee mix' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ cups, ml, ratio })`: `water = cups × ml × 1.1` (some stays in the filter), `coffee = water / ratio`, one digit. Give back `{ coffee, water }`; use `round` for the results.', hi: '**Step 1.** `calculate({ cups, ml, ratio })` likho: `water = cups × ml × 1.1` (some stays in the filter), `coffee = water / ratio`, one digit. `{ coffee, water }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Coffee mix</h2>
  <label>Cups <input name="cups" type="number" step="any" value="4"></label>
  <label>Per cup <input name="ml" type="number" step="any" value="180"> <small>ml</small></label>
  <label>Water per 1 g <input name="ratio" type="number" step="any" value="16"></label>
  <div class="out"><p><span>Coffee</span><span><output id="coffee">–</output> g</span></p><p><span>Water</span><span><output id="water">–</output> ml</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ cups, ml, ratio }) {
  const water = cups * ml * 1.1;
  return { coffee: round(water / ratio, 1), water: round(water, 0) };
}`, test: 'return jsx({"do":[["x","calculate({ cups: 4, ml: 180, ratio: 16 })"],["x","calculate({ cups: 2, ml: 250, ratio: 15 })"]]},["{ coffee: 49.5, water: 792 }","{ coffee: 36.7, water: 550 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#coffee`, `#water`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#coffee`, `#water` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Coffee mix</h2>
  <label>Cups <input name="cups" type="number" step="any" value="4"></label>
  <label>Per cup <input name="ml" type="number" step="any" value="180"> <small>ml</small></label>
  <label>Water per 1 g <input name="ratio" type="number" step="any" value="16"></label>
  <div class="out"><p><span>Coffee</span><span><output id="coffee">–</output> g</span></p><p><span>Water</span><span><output id="water">–</output> ml</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ cups, ml, ratio }) {
  const water = cups * ml * 1.1;
  return { coffee: round(water / ratio, 1), water: round(water, 0) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ cups, ml, ratio }) {
  const water = cups * ml * 1.1;
  return { coffee: round(water / ratio, 1), water: round(water, 0) };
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
update();`, test: `return jsx({"do":[["x","[see('#coffee'), see('#water')]"],["input","[name=\\"cups\\"]","2"],["x","[see('#coffee'), see('#water')]"]]},["[\\"49.5\\", \\"792\\"]","[\\"24.8\\", \\"396\\"]"]);` } },
    { h: { en: 'Oven change', hi: 'Oven change' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ minutes, size, original })`: dough factor = ratio of the areas `(size / original) ** 2`; the time grows with the root of the factor. Give back `{ time, dough }`; use `round` for the results.', hi: '**Step 1.** `calculate({ minutes, size, original })` likho: dough factor = ratio of the areas `(size / original) ** 2`; the time grows with the root of the factor. `{ time, dough }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Oven change</h2>
  <label>Minutes <input name="minutes" type="number" step="any" value="40"> <small>min</small></label>
  <label>Your form <input name="size" type="number" step="any" value="24"> <small>cm</small></label>
  <label>In the recipe <input name="original" type="number" step="any" value="20"> <small>cm</small></label>
  <div class="out"><p><span>Bake for</span><span><output id="time">–</output> min</span></p><p><span>Dough</span><span><output id="dough">–</output> ×</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ minutes, size, original }) {
  const dough = (size / original) ** 2;
  return {
    time: round(minutes * Math.sqrt(dough), 0),
    dough: round(dough),
  };
}`, test: 'return jsx({"do":[["x","calculate({ minutes: 40, size: 24, original: 20 })"],["x","calculate({ minutes: 30, size: 18, original: 26 })"]]},[["{ time: 48, dough: 1.44 }","{ dough: 1.44, time: 48 }"],["{ time: 21, dough: 0.48 }","{ dough: 0.48, time: 21 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#time`, `#dough`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#time`, `#dough` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Oven change</h2>
  <label>Minutes <input name="minutes" type="number" step="any" value="40"> <small>min</small></label>
  <label>Your form <input name="size" type="number" step="any" value="24"> <small>cm</small></label>
  <label>In the recipe <input name="original" type="number" step="any" value="20"> <small>cm</small></label>
  <div class="out"><p><span>Bake for</span><span><output id="time">–</output> min</span></p><p><span>Dough</span><span><output id="dough">–</output> ×</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ minutes, size, original }) {
  const dough = (size / original) ** 2;
  return {
    time: round(minutes * Math.sqrt(dough), 0),
    dough: round(dough),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ minutes, size, original }) {
  const dough = (size / original) ** 2;
  return {
    time: round(minutes * Math.sqrt(dough), 0),
    dough: round(dough),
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
update();`, test: `return jsx({"do":[["x","[see('#time'), see('#dough')]"],["input","[name=\\"minutes\\"]","30"],["x","[see('#time'), see('#dough')]"]]},["[\\"48\\", \\"1.44\\"]","[\\"36\\", \\"1.44\\"]"]);` } },
    { h: { en: 'Sleep times', hi: 'Sone ka time' } },
    { result: 17 },
    { exercise: { task: { en: `**Step 1.** Write \`calculate({ hour, minute, cycles })\`: one cycle has 90 minutes, falling asleep takes 15; \`bed\` as \`'22:45'\`. Give back \`{ bed, hours }\`; use \`round\` for the results.`, hi: `**Step 1.** \`calculate({ hour, minute, cycles })\` likho: one cycle has 90 minutes, falling asleep takes 15; \`bed\` as \`'22:45'\`. \`{ bed, hours }\` wapas do; results \`round\` se.` }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Sleep times</h2>
  <div class="out"><p><span>Go to bed</span><span><output id="bed">–</output></span></p><p><span>Sleep</span><span><output id="hours">–</output> h</span></p></div>
  <label>Get up: hour <input name="hour" type="number" step="any" value="6"> <small>h</small></label>
  <label>Minute <input name="minute" type="number" step="any" value="30"> <small>min</small></label>
  <label>Sleep cycles <input name="cycles" type="number" step="any" value="5"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ hour, minute, cycles }) {
  const t = (hour * 60 + minute - cycles * 90 - 15 + 2880) % 1440;
  return {
    bed: \`\${String(Math.floor(t / 60)).padStart(2, '0')}:\${String(t % 60).padStart(2, '0')}\`,
    hours: round(cycles * 1.5, 1),
  };
}`, test: 'return jsx({"do":[["x","calculate({ hour: 6, minute: 30, cycles: 5 })"],["x","calculate({ hour: 7, minute: 0, cycles: 4 })"]]},["{ bed: \\"22:45\\", hours: 7.5 }","{ bed: \\"00:45\\", hours: 6 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#bed`, `#hours`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#bed`, `#hours` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Sleep times</h2>
  <div class="out"><p><span>Go to bed</span><span><output id="bed">–</output></span></p><p><span>Sleep</span><span><output id="hours">–</output> h</span></p></div>
  <label>Get up: hour <input name="hour" type="number" step="any" value="6"> <small>h</small></label>
  <label>Minute <input name="minute" type="number" step="any" value="30"> <small>min</small></label>
  <label>Sleep cycles <input name="cycles" type="number" step="any" value="5"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ hour, minute, cycles }) {
  const t = (hour * 60 + minute - cycles * 90 - 15 + 2880) % 1440;
  return {
    bed: \`\${String(Math.floor(t / 60)).padStart(2, '0')}:\${String(t % 60).padStart(2, '0')}\`,
    hours: round(cycles * 1.5, 1),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ hour, minute, cycles }) {
  const t = (hour * 60 + minute - cycles * 90 - 15 + 2880) % 1440;
  return {
    bed: \`\${String(Math.floor(t / 60)).padStart(2, '0')}:\${String(t % 60).padStart(2, '0')}\`,
    hours: round(cycles * 1.5, 1),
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
update();`, test: `return jsx({"do":[["x","[see('#bed'), see('#hours')]"],["input","[name=\\"hour\\"]","7"],["x","[see('#bed'), see('#hours')]"]]},["[\\"22:45\\", \\"7.5\\"]","[\\"23:45\\", \\"7.5\\"]"]);` } },
    { h: { en: 'Marks needed', hi: 'Chahiye marks' } },
    { result: 19 },
    { exercise: { task: { en: `**Step 1.** Write \`calculate({ have, weight, goal })\`: \`need = (goal − have × weight / 100) / (1 − weight / 100)\`; \`possible\` is \`'yes'\` up to 100, otherwise \`'no'\`. Give back \`{ need, possible }\`; use \`round\` for the results.`, hi: `**Step 1.** \`calculate({ have, weight, goal })\` likho: \`need = (goal − have × weight / 100) / (1 − weight / 100)\`; \`possible\` is \`'yes'\` up to 100, otherwise \`'no'\`. \`{ need, possible }\` wapas do; results \`round\` se.` }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Marks needed</h2>
  <label>So far <input name="have" type="number" step="any" value="62"> <small>%</small></label>
  <label>Counts <input name="weight" type="number" step="any" value="60"> <small>%</small></label>
  <label>Goal <input name="goal" type="number" step="any" value="75"> <small>%</small></label>
  <div class="out"><p><span>Needed in the last exam</span><span><output id="need">–</output> %</span></p><p><span>Possible?</span><span><output id="possible">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ have, weight, goal }) {
  const need = (goal - (have * weight) / 100) / (1 - weight / 100);
  return { need: round(need, 1), possible: need <= 100 ? 'yes' : 'no' };
}`, test: 'return jsx({"do":[["x","calculate({ have: 62, weight: 60, goal: 75 })"],["x","calculate({ have: 40, weight: 70, goal: 80 })"]]},["{ need: 94.5, possible: \\"yes\\" }","{ need: 173.3, possible: \\"no\\" }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#need`, `#possible`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#need`, `#possible` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Marks needed</h2>
  <label>So far <input name="have" type="number" step="any" value="62"> <small>%</small></label>
  <label>Counts <input name="weight" type="number" step="any" value="60"> <small>%</small></label>
  <label>Goal <input name="goal" type="number" step="any" value="75"> <small>%</small></label>
  <div class="out"><p><span>Needed in the last exam</span><span><output id="need">–</output> %</span></p><p><span>Possible?</span><span><output id="possible">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ have, weight, goal }) {
  const need = (goal - (have * weight) / 100) / (1 - weight / 100);
  return { need: round(need, 1), possible: need <= 100 ? 'yes' : 'no' };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ have, weight, goal }) {
  const need = (goal - (have * weight) / 100) / (1 - weight / 100);
  return { need: round(need, 1), possible: need <= 100 ? 'yes' : 'no' };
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
update();`, test: `return jsx({"do":[["x","[see('#need'), see('#possible')]"],["input","[name=\\"have\\"]","40"],["x","[see('#need'), see('#possible')]"]]},["[\\"94.5\\", \\"yes\\"]","[\\"127.5\\", \\"no\\"]"]);` } },
    { h: { en: 'Strike rate and average', hi: 'Strike rate aur average' } },
    { result: 21 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ runs, balls, outs })`: `average = runs / outs`, `strike = runs / balls × 100`. Give back `{ average, strike }`; use `round` for the results.', hi: '**Step 1.** `calculate({ runs, balls, outs })` likho: `average = runs / outs`, `strike = runs / balls × 100`. `{ average, strike }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Strike rate and average</h2>
  <label>Runs <input name="runs" type="number" step="any" value="540"></label>
  <label>Balls <input name="balls" type="number" step="any" value="412"></label>
  <label>Times out <input name="outs" type="number" step="any" value="9"></label>
  <div class="out"><p><span>Average</span><span><output id="average">–</output></span></p><p><span>Strike rate</span><span><output id="strike">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ runs, balls, outs }) {
  return {
    average: round(runs / outs),
    strike: round((runs / balls) * 100),
  };
}`, test: 'return jsx({"do":[["x","calculate({ runs: 540, balls: 412, outs: 9 })"],["x","calculate({ runs: 100, balls: 80, outs: 3 })"]]},["{ average: 60, strike: 131.07 }","{ average: 33.33, strike: 125 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#average`, `#strike`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#average`, `#strike` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Strike rate and average</h2>
  <label>Runs <input name="runs" type="number" step="any" value="540"></label>
  <label>Balls <input name="balls" type="number" step="any" value="412"></label>
  <label>Times out <input name="outs" type="number" step="any" value="9"></label>
  <div class="out"><p><span>Average</span><span><output id="average">–</output></span></p><p><span>Strike rate</span><span><output id="strike">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ runs, balls, outs }) {
  return {
    average: round(runs / outs),
    strike: round((runs / balls) * 100),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ runs, balls, outs }) {
  return {
    average: round(runs / outs),
    strike: round((runs / balls) * 100),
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
update();`, test: `return jsx({"do":[["x","[see('#average'), see('#strike')]"],["input","[name=\\"runs\\"]","100"],["x","[see('#average'), see('#strike')]"]]},["[\\"60\\", \\"131.07\\"]","[\\"11.11\\", \\"24.27\\"]"]);` } },
    { h: { en: 'Run chase', hi: 'Run chase' } },
    { result: 23 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ target, score, balls })`: `need = target − score`, `rate = need / balls × 6`. Give back `{ need, rate }`; use `round` for the results.', hi: '**Step 1.** `calculate({ target, score, balls })` likho: `need = target − score`, `rate = need / balls × 6`. `{ need, rate }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>Run chase</h2>
  <div class="out"><p><span>Runs needed</span><span><output id="need">–</output></span></p><p><span>Per over</span><span><output id="rate">–</output></span></p></div>
  <label>Target <input name="target" type="number" step="any" value="186"></label>
  <label>Score <input name="score" type="number" step="any" value="92"></label>
  <label>Balls left <input name="balls" type="number" step="any" value="54"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ target, score, balls }) {
  const need = target - score;
  return { need, rate: round((need / balls) * 6) };
}`, test: 'return jsx({"do":[["x","calculate({ target: 186, score: 92, balls: 54 })"],["x","calculate({ target: 250, score: 200, balls: 24 })"]]},["{ need: 94, rate: 10.44 }","{ need: 50, rate: 12.5 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#need`, `#rate`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#need`, `#rate` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>Run chase</h2>
  <div class="out"><p><span>Runs needed</span><span><output id="need">–</output></span></p><p><span>Per over</span><span><output id="rate">–</output></span></p></div>
  <label>Target <input name="target" type="number" step="any" value="186"></label>
  <label>Score <input name="score" type="number" step="any" value="92"></label>
  <label>Balls left <input name="balls" type="number" step="any" value="54"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ target, score, balls }) {
  const need = target - score;
  return { need, rate: round((need / balls) * 6) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ target, score, balls }) {
  const need = target - score;
  return { need, rate: round((need / balls) * 6) };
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
update();`, test: `return jsx({"do":[["x","[see('#need'), see('#rate')]"],["input","[name=\\"target\\"]","250"],["x","[see('#need'), see('#rate')]"]]},["[\\"94\\", \\"10.44\\"]","[\\"158\\", \\"17.56\\"]"]);` } },
  ],
};
