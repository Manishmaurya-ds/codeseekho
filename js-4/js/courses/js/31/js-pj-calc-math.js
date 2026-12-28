export default {
  id: 'js-pj-calc-math',
  title: { en: 'Maths and geometry', hi: 'Maths aur geometry' },
  blocks: [
    { h: { en: 'Percent both ways', hi: 'Percent dono taraf' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ part, whole })`: `percent = part / whole × 100`. Give back `{ percent, rest }`; use `round` for the results.', hi: '**Step 1.** `calculate({ part, whole })` likho: `percent = part / whole × 100`. `{ percent, rest }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Percent both ways</h2>
  <label>Part <input name="part" type="number" step="any" value="45"></label>
  <label>Whole <input name="whole" type="number" step="any" value="60"></label>
  <div class="out"><p><span>The part is</span><span><output id="percent">–</output> %</span></p><p><span>Rest</span><span><output id="rest">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ part, whole }) {
  return {
    percent: round((part / whole) * 100),
    rest: round(whole - part),
  };
}`, test: 'return jsx({"do":[["x","calculate({ part: 45, whole: 60 })"],["x","calculate({ part: 7, whole: 8 })"]]},["{ percent: 75, rest: 15 }","{ percent: 87.5, rest: 1 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#percent`, `#rest`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#percent`, `#rest` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Percent both ways</h2>
  <label>Part <input name="part" type="number" step="any" value="45"></label>
  <label>Whole <input name="whole" type="number" step="any" value="60"></label>
  <div class="out"><p><span>The part is</span><span><output id="percent">–</output> %</span></p><p><span>Rest</span><span><output id="rest">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ part, whole }) {
  return {
    percent: round((part / whole) * 100),
    rest: round(whole - part),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ part, whole }) {
  return {
    percent: round((part / whole) * 100),
    rest: round(whole - part),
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
update();`, test: `return jsx({"do":[["x","[see('#percent'), see('#rest')]"],["input","[name=\\"part\\"]","7"],["x","[see('#percent'), see('#rest')]"]]},["[\\"75\\", \\"15\\"]","[\\"11.67\\", \\"53\\"]"]);` } },
    { h: { en: 'Rule of three', hi: 'Rule of three' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ a, b, c })`: `one = b / a`, `x = one × c`. Give back `{ x, one }`; use `round` for the results.', hi: '**Step 1.** `calculate({ a, b, c })` likho: `one = b / a`, `x = one × c`. `{ x, one }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Rule of three</h2>
  <label>If this many <input name="a" type="number" step="any" value="3"></label>
  <label>cost this <input name="b" type="number" step="any" value="120"></label>
  <label>then so many <input name="c" type="number" step="any" value="7"></label>
  <div class="out"><p><span>cost</span><span><output id="x">–</output></span></p><p><span>One</span><span><output id="one">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  return { x: round((b / a) * c), one: round(b / a) };
}`, test: 'return jsx({"do":[["x","calculate({ a: 3, b: 120, c: 7 })"],["x","calculate({ a: 5, b: 80, c: 2 })"]]},[["{ x: 280, one: 40 }","{ one: 40, x: 280 }"],["{ x: 32, one: 16 }","{ one: 16, x: 32 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#x`, `#one`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#x`, `#one` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Rule of three</h2>
  <label>If this many <input name="a" type="number" step="any" value="3"></label>
  <label>cost this <input name="b" type="number" step="any" value="120"></label>
  <label>then so many <input name="c" type="number" step="any" value="7"></label>
  <div class="out"><p><span>cost</span><span><output id="x">–</output></span></p><p><span>One</span><span><output id="one">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  return { x: round((b / a) * c), one: round(b / a) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  return { x: round((b / a) * c), one: round(b / a) };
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
update();`, test: `return jsx({"do":[["x","[see('#x'), see('#one')]"],["input","[name=\\"a\\"]","5"],["x","[see('#x'), see('#one')]"]]},["[\\"280\\", \\"40\\"]","[\\"168\\", \\"24\\"]"]);` } },
    { h: { en: 'Circle', hi: 'Circle' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ r })`: `area = π r²`, `around = 2 π r`. Give back `{ area, around, diameter }`; use `round` for the results.', hi: '**Step 1.** `calculate({ r })` likho: `area = π r²`, `around = 2 π r`. `{ area, around, diameter }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Circle</h2>
  <div class="out"><p><span>Area</span><span><output id="area">–</output> cm²</span></p><p><span>Circumference</span><span><output id="around">–</output> cm</span></p><p><span>Diameter</span><span><output id="diameter">–</output> cm</span></p></div>
  <label>Radius <input name="r" type="number" step="any" value="7"> <small>cm</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ r }) {
  return {
    area: round(Math.PI * r ** 2),
    around: round(2 * Math.PI * r),
    diameter: r * 2,
  };
}`, test: 'return jsx({"do":[["x","calculate({ r: 7 })"],["x","calculate({ r: 2.5 })"]]},["{ area: 153.94, around: 43.98, diameter: 14 }","{ area: 19.63, around: 15.71, diameter: 5 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#area`, `#around`, `#diameter`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#area`, `#around`, `#diameter` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Circle</h2>
  <div class="out"><p><span>Area</span><span><output id="area">–</output> cm²</span></p><p><span>Circumference</span><span><output id="around">–</output> cm</span></p><p><span>Diameter</span><span><output id="diameter">–</output> cm</span></p></div>
  <label>Radius <input name="r" type="number" step="any" value="7"> <small>cm</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ r }) {
  return {
    area: round(Math.PI * r ** 2),
    around: round(2 * Math.PI * r),
    diameter: r * 2,
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ r }) {
  return {
    area: round(Math.PI * r ** 2),
    around: round(2 * Math.PI * r),
    diameter: r * 2,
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
update();`, test: `return jsx({"do":[["x","[see('#area'), see('#around'), see('#diameter')]"],["input","[name=\\"r\\"]","2.5"],["x","[see('#area'), see('#around'), see('#diameter')]"]]},["[\\"153.94\\", \\"43.98\\", \\"14\\"]","[\\"19.63\\", \\"15.71\\", \\"5\\"]"]);` } },
    { h: { en: 'Right triangle', hi: 'Right triangle' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ a, b })`: `c = √(a² + b²)`, `area = a b / 2`, `angle = atan(b / a)` in degrees. Give back `{ c, area, angle }`; use `round` for the results.', hi: '**Step 1.** `calculate({ a, b })` likho: `c = √(a² + b²)`, `area = a b / 2`, `angle = atan(b / a)` in degrees. `{ c, area, angle }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Right triangle</h2>
  <label>Side a <input name="a" type="number" step="any" value="3"> <small>cm</small></label>
  <label>Side b <input name="b" type="number" step="any" value="4"> <small>cm</small></label>
  <div class="out"><p><span>Long side</span><span><output id="c">–</output> cm</span></p><p><span>Area</span><span><output id="area">–</output> cm²</span></p><p><span>Angle at a</span><span><output id="angle">–</output> °</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b }) {
  return {
    c: round(Math.hypot(a, b)),
    area: round((a * b) / 2),
    angle: round((Math.atan(b / a) * 180) / Math.PI, 1),
  };
}`, test: 'return jsx({"do":[["x","calculate({ a: 3, b: 4 })"],["x","calculate({ a: 5, b: 12 })"]]},[["{ c: 5, area: 6, angle: 53.1 }","{ angle: 53.1, area: 6, c: 5 }"],["{ c: 13, area: 30, angle: 67.4 }","{ angle: 67.4, area: 30, c: 13 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#c`, `#area`, `#angle`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#c`, `#area`, `#angle` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Right triangle</h2>
  <label>Side a <input name="a" type="number" step="any" value="3"> <small>cm</small></label>
  <label>Side b <input name="b" type="number" step="any" value="4"> <small>cm</small></label>
  <div class="out"><p><span>Long side</span><span><output id="c">–</output> cm</span></p><p><span>Area</span><span><output id="area">–</output> cm²</span></p><p><span>Angle at a</span><span><output id="angle">–</output> °</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b }) {
  return {
    c: round(Math.hypot(a, b)),
    area: round((a * b) / 2),
    angle: round((Math.atan(b / a) * 180) / Math.PI, 1),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b }) {
  return {
    c: round(Math.hypot(a, b)),
    area: round((a * b) / 2),
    angle: round((Math.atan(b / a) * 180) / Math.PI, 1),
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
update();`, test: `return jsx({"do":[["x","[see('#c'), see('#area'), see('#angle')]"],["input","[name=\\"a\\"]","5"],["x","[see('#c'), see('#area'), see('#angle')]"]]},["[\\"5\\", \\"6\\", \\"53.1\\"]","[\\"6.4\\", \\"10\\", \\"38.7\\"]"]);` } },
    { h: { en: 'Cylinder', hi: 'Cylinder' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ r, h })`: `volume = π r² h`, 1000 cm³ are a litre, `surface = 2 π r (r + h)`. Give back `{ volume, litres, surface }`; use `round` for the results.', hi: '**Step 1.** `calculate({ r, h })` likho: `volume = π r² h`, 1000 cm³ are a litre, `surface = 2 π r (r + h)`. `{ volume, litres, surface }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Cylinder</h2>
  <label>Radius <input name="r" type="number" step="any" value="5"> <small>cm</small></label>
  <label>Height <input name="h" type="number" step="any" value="12"> <small>cm</small></label>
  <div class="out"><p><span>Volume</span><span><output id="volume">–</output> cm³</span></p><p><span>Litres</span><span><output id="litres">–</output> l</span></p><p><span>Surface</span><span><output id="surface">–</output> cm²</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ r, h }) {
  const volume = Math.PI * r * r * h;
  return {
    volume: round(volume),
    litres: round(volume / 1000),
    surface: round(2 * Math.PI * r * (r + h)),
  };
}`, test: 'return jsx({"do":[["x","calculate({ r: 5, h: 12 })"],["x","calculate({ r: 3, h: 10 })"]]},[["{ volume: 942.48, litres: 0.94, surface: 534.07 }","{ litres: 0.94, surface: 534.07, volume: 942.48 }"],["{ volume: 282.74, litres: 0.28, surface: 245.04 }","{ litres: 0.28, surface: 245.04, volume: 282.74 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#volume`, `#litres`, `#surface`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#volume`, `#litres`, `#surface` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Cylinder</h2>
  <label>Radius <input name="r" type="number" step="any" value="5"> <small>cm</small></label>
  <label>Height <input name="h" type="number" step="any" value="12"> <small>cm</small></label>
  <div class="out"><p><span>Volume</span><span><output id="volume">–</output> cm³</span></p><p><span>Litres</span><span><output id="litres">–</output> l</span></p><p><span>Surface</span><span><output id="surface">–</output> cm²</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ r, h }) {
  const volume = Math.PI * r * r * h;
  return {
    volume: round(volume),
    litres: round(volume / 1000),
    surface: round(2 * Math.PI * r * (r + h)),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ r, h }) {
  const volume = Math.PI * r * r * h;
  return {
    volume: round(volume),
    litres: round(volume / 1000),
    surface: round(2 * Math.PI * r * (r + h)),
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
update();`, test: `return jsx({"do":[["x","[see('#volume'), see('#litres'), see('#surface')]"],["input","[name=\\"r\\"]","3"],["x","[see('#volume'), see('#litres'), see('#surface')]"]]},["[\\"942.48\\", \\"0.94\\", \\"534.07\\"]","[\\"339.29\\", \\"0.34\\", \\"282.74\\"]"]);` } },
    { h: { en: 'Quadratic equation', hi: 'Quadratic equation' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** Write \`calculate({ a, b, c })\`: \`d = b² − 4 a c\`, \`x = (−b ± √d) / (2 a)\`, the smaller one is \`x1\`; for a negative \`d\` both are \`'none'\`. Give back \`{ x1, x2, d }\`; use \`round\` for the results.`, hi: `**Step 1.** \`calculate({ a, b, c })\` likho: \`d = b² − 4 a c\`, \`x = (−b ± √d) / (2 a)\`, the smaller one is \`x1\`; for a negative \`d\` both are \`'none'\`. \`{ x1, x2, d }\` wapas do; results \`round\` se.` }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Quadratic equation</h2>
  <div class="out"><p><span>x₁</span><span><output id="x1">–</output></span></p><p><span>x₂</span><span><output id="x2">–</output></span></p><p><span>Discriminant</span><span><output id="d">–</output></span></p></div>
  <label>a <input name="a" type="number" step="any" value="1"></label>
  <label>b <input name="b" type="number" step="any" value="-5"></label>
  <label>c <input name="c" type="number" step="any" value="6"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  const d = b * b - 4 * a * c;
  if (d < 0) return { x1: 'none', x2: 'none', d };
  const [p, q] = [
    (-b - Math.sqrt(d)) / (2 * a),
    (-b + Math.sqrt(d)) / (2 * a),
  ];
  return { x1: round(Math.min(p, q)), x2: round(Math.max(p, q)), d };
}`, test: 'return jsx({"do":[["x","calculate({ a: 1, b: -5, c: 6 })"],["x","calculate({ a: 1, b: 2, c: 5 })"]]},[["{ x1: 2, x2: 3, d: 1 }","{ d: 1, x1: 2, x2: 3 }"],["{ x1: \\"none\\", x2: \\"none\\", d: -16 }","{ d: -16, x1: \\"none\\", x2: \\"none\\" }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#x1`, `#x2`, `#d`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#x1`, `#x2`, `#d` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Quadratic equation</h2>
  <div class="out"><p><span>x₁</span><span><output id="x1">–</output></span></p><p><span>x₂</span><span><output id="x2">–</output></span></p><p><span>Discriminant</span><span><output id="d">–</output></span></p></div>
  <label>a <input name="a" type="number" step="any" value="1"></label>
  <label>b <input name="b" type="number" step="any" value="-5"></label>
  <label>c <input name="c" type="number" step="any" value="6"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  const d = b * b - 4 * a * c;
  if (d < 0) return { x1: 'none', x2: 'none', d };
  const [p, q] = [
    (-b - Math.sqrt(d)) / (2 * a),
    (-b + Math.sqrt(d)) / (2 * a),
  ];
  return { x1: round(Math.min(p, q)), x2: round(Math.max(p, q)), d };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  const d = b * b - 4 * a * c;
  if (d < 0) return { x1: 'none', x2: 'none', d };
  const [p, q] = [
    (-b - Math.sqrt(d)) / (2 * a),
    (-b + Math.sqrt(d)) / (2 * a),
  ];
  return { x1: round(Math.min(p, q)), x2: round(Math.max(p, q)), d };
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
update();`, test: `return jsx({"do":[["x","[see('#x1'), see('#x2'), see('#d')]"],["input","[name=\\"b\\"]","2"],["x","[see('#x1'), see('#x2'), see('#d')]"]]},["[\\"2\\", \\"3\\", \\"1\\"]","[\\"none\\", \\"none\\", \\"-20\\"]"]);` } },
    { h: { en: 'Average of three', hi: 'Teen ka average' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ a, b, c })`: `spread` = biggest minus smallest. Give back `{ mean, spread, best }`; use `round` for the results.', hi: '**Step 1.** `calculate({ a, b, c })` likho: `spread` = biggest minus smallest. `{ mean, spread, best }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Average of three</h2>
  <label>First <input name="a" type="number" step="any" value="70"></label>
  <label>Second <input name="b" type="number" step="any" value="85"></label>
  <label>Third <input name="c" type="number" step="any" value="94"></label>
  <div class="out"><p><span>Average</span><span><output id="mean">–</output></span></p><p><span>Spread</span><span><output id="spread">–</output></span></p><p><span>Best</span><span><output id="best">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  return {
    mean: round((a + b + c) / 3),
    spread: Math.max(a, b, c) - Math.min(a, b, c),
    best: Math.max(a, b, c),
  };
}`, test: 'return jsx({"do":[["x","calculate({ a: 70, b: 85, c: 94 })"],["x","calculate({ a: 5, b: 5, c: 8 })"]]},[["{ mean: 83, spread: 24, best: 94 }","{ best: 94, mean: 83, spread: 24 }"],["{ mean: 6, spread: 3, best: 8 }","{ best: 8, mean: 6, spread: 3 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#mean`, `#spread`, `#best`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#mean`, `#spread`, `#best` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Average of three</h2>
  <label>First <input name="a" type="number" step="any" value="70"></label>
  <label>Second <input name="b" type="number" step="any" value="85"></label>
  <label>Third <input name="c" type="number" step="any" value="94"></label>
  <div class="out"><p><span>Average</span><span><output id="mean">–</output></span></p><p><span>Spread</span><span><output id="spread">–</output></span></p><p><span>Best</span><span><output id="best">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  return {
    mean: round((a + b + c) / 3),
    spread: Math.max(a, b, c) - Math.min(a, b, c),
    best: Math.max(a, b, c),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  return {
    mean: round((a + b + c) / 3),
    spread: Math.max(a, b, c) - Math.min(a, b, c),
    best: Math.max(a, b, c),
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
update();`, test: `return jsx({"do":[["x","[see('#mean'), see('#spread'), see('#best')]"],["input","[name=\\"a\\"]","5"],["x","[see('#mean'), see('#spread'), see('#best')]"]]},["[\\"83\\", \\"24\\", \\"94\\"]","[\\"61.33\\", \\"89\\", \\"94\\"]"]);` } },
    { h: { en: 'Common divisor', hi: 'Common divisor' } },
    { result: 15 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ a, b })`: Euclid: replace `(a, b)` by `(b, a % b)` until `b` is 0; `lcm = a × b / gcd`. Give back `{ gcd, lcm }`; use `round` for the results.', hi: '**Step 1.** `calculate({ a, b })` likho: Euclid: replace `(a, b)` by `(b, a % b)` until `b` is 0; `lcm = a × b / gcd`. `{ gcd, lcm }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>Common divisor</h2>
  <label>First <input name="a" type="number" step="any" value="84"></label>
  <label>Second <input name="b" type="number" step="any" value="36"></label>
  <div class="out"><p><span>Greatest common divisor</span><span><output id="gcd">–</output></span></p><p><span>Least common multiple</span><span><output id="lcm">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b }) {
  let [x, y] = [a, b];
  while (y) [x, y] = [y, x % y];
  return { gcd: x, lcm: (a * b) / x };
}`, test: 'return jsx({"do":[["x","calculate({ a: 84, b: 36 })"],["x","calculate({ a: 17, b: 5 })"]]},["{ gcd: 12, lcm: 252 }","{ gcd: 1, lcm: 85 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#gcd`, `#lcm`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#gcd`, `#lcm` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>Common divisor</h2>
  <label>First <input name="a" type="number" step="any" value="84"></label>
  <label>Second <input name="b" type="number" step="any" value="36"></label>
  <div class="out"><p><span>Greatest common divisor</span><span><output id="gcd">–</output></span></p><p><span>Least common multiple</span><span><output id="lcm">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b }) {
  let [x, y] = [a, b];
  while (y) [x, y] = [y, x % y];
  return { gcd: x, lcm: (a * b) / x };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b }) {
  let [x, y] = [a, b];
  while (y) [x, y] = [y, x % y];
  return { gcd: x, lcm: (a * b) / x };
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
update();`, test: `return jsx({"do":[["x","[see('#gcd'), see('#lcm')]"],["input","[name=\\"a\\"]","17"],["x","[see('#gcd'), see('#lcm')]"]]},["[\\"12\\", \\"252\\"]","[\\"1\\", \\"612\\"]"]);` } },
    { h: { en: 'Dice chance', hi: 'Dice chance' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ dice, faces })`: at least one = `1 − ((faces − 1) / faces) ** dice`; all equal = `faces / faces ** dice`. Give back `{ six, all }`; use `round` for the results.', hi: '**Step 1.** `calculate({ dice, faces })` likho: at least one = `1 − ((faces − 1) / faces) ** dice`; all equal = `faces / faces ** dice`. `{ six, all }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Dice chance</h2>
  <div class="out"><p><span>At least one six</span><span><output id="six">–</output> %</span></p><p><span>All equal</span><span><output id="all">–</output> %</span></p></div>
  <label>Dice <input name="dice" type="number" step="any" value="3"></label>
  <label>Faces <input name="faces" type="number" step="any" value="6"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ dice, faces }) {
  return {
    six: round((1 - ((faces - 1) / faces) ** dice) * 100),
    all: round((faces / faces ** dice) * 100),
  };
}`, test: 'return jsx({"do":[["x","calculate({ dice: 3, faces: 6 })"],["x","calculate({ dice: 1, faces: 20 })"]]},[["{ six: 42.13, all: 2.78 }","{ all: 2.78, six: 42.13 }"],["{ six: 5, all: 100 }","{ all: 100, six: 5 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#six`, `#all`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#six`, `#all` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Dice chance</h2>
  <div class="out"><p><span>At least one six</span><span><output id="six">–</output> %</span></p><p><span>All equal</span><span><output id="all">–</output> %</span></p></div>
  <label>Dice <input name="dice" type="number" step="any" value="3"></label>
  <label>Faces <input name="faces" type="number" step="any" value="6"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ dice, faces }) {
  return {
    six: round((1 - ((faces - 1) / faces) ** dice) * 100),
    all: round((faces / faces ** dice) * 100),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ dice, faces }) {
  return {
    six: round((1 - ((faces - 1) / faces) ** dice) * 100),
    all: round((faces / faces ** dice) * 100),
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
update();`, test: `return jsx({"do":[["x","[see('#six'), see('#all')]"],["input","[name=\\"dice\\"]","1"],["x","[see('#six'), see('#all')]"]]},["[\\"42.13\\", \\"2.78\\"]","[\\"16.67\\", \\"100\\"]"]);` } },
    { h: { en: 'Combinations', hi: 'Combinations' } },
    { result: 19 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ n, k })`: with order: `n × (n − 1) × …` (k factors); without: divided by `k!`. Give back `{ combos, orders }`; use `round` for the results.', hi: '**Step 1.** `calculate({ n, k })` likho: with order: `n × (n − 1) × …` (k factors); without: divided by `k!`. `{ combos, orders }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Combinations</h2>
  <label>From <input name="n" type="number" step="any" value="10"></label>
  <label>Choose <input name="k" type="number" step="any" value="3"></label>
  <div class="out"><p><span>Without order</span><span><output id="combos">–</output></span></p><p><span>With order</span><span><output id="orders">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ n, k }) {
  let orders = 1;
  let f = 1;
  for (let i = 0; i < k; i++) {
    orders *= n - i;
    f *= i + 1;
  }
  return { combos: orders / f, orders };
}`, test: 'return jsx({"do":[["x","calculate({ n: 10, k: 3 })"],["x","calculate({ n: 6, k: 2 })"]]},["{ combos: 120, orders: 720 }","{ combos: 15, orders: 30 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#combos`, `#orders`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#combos`, `#orders` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Combinations</h2>
  <label>From <input name="n" type="number" step="any" value="10"></label>
  <label>Choose <input name="k" type="number" step="any" value="3"></label>
  <div class="out"><p><span>Without order</span><span><output id="combos">–</output></span></p><p><span>With order</span><span><output id="orders">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ n, k }) {
  let orders = 1;
  let f = 1;
  for (let i = 0; i < k; i++) {
    orders *= n - i;
    f *= i + 1;
  }
  return { combos: orders / f, orders };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ n, k }) {
  let orders = 1;
  let f = 1;
  for (let i = 0; i < k; i++) {
    orders *= n - i;
    f *= i + 1;
  }
  return { combos: orders / f, orders };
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
update();`, test: `return jsx({"do":[["x","[see('#combos'), see('#orders')]"],["input","[name=\\"n\\"]","6"],["x","[see('#combos'), see('#orders')]"]]},["[\\"120\\", \\"720\\"]","[\\"20\\", \\"120\\"]"]);` } },
    { h: { en: 'Speed, way, time', hi: 'Speed, doori, time' } },
    { result: 21 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ km, h, min })`: `kmh = km / (h + min / 60)`, `ms = kmh / 3.6`. Give back `{ kmh, ms }`; use `round` for the results.', hi: '**Step 1.** `calculate({ km, h, min })` likho: `kmh = km / (h + min / 60)`, `ms = kmh / 3.6`. `{ kmh, ms }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>Speed, way, time</h2>
  <label>Way <input name="km" type="number" step="any" value="150"> <small>km</small></label>
  <label>Hours <input name="h" type="number" step="any" value="2"> <small>h</small></label>
  <label>Minutes <input name="min" type="number" step="any" value="30"> <small>min</small></label>
  <div class="out"><p><span>Speed</span><span><output id="kmh">–</output> km/h</span></p><p><span>Speed</span><span><output id="ms">–</output> m/s</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, h, min }) {
  const kmh = km / (h + min / 60);
  return { kmh: round(kmh), ms: round(kmh / 3.6) };
}`, test: 'return jsx({"do":[["x","calculate({ km: 150, h: 2, min: 30 })"],["x","calculate({ km: 42, h: 0, min: 45 })"]]},["{ kmh: 60, ms: 16.67 }","{ kmh: 56, ms: 15.56 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#kmh`, `#ms`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#kmh`, `#ms` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>Speed, way, time</h2>
  <label>Way <input name="km" type="number" step="any" value="150"> <small>km</small></label>
  <label>Hours <input name="h" type="number" step="any" value="2"> <small>h</small></label>
  <label>Minutes <input name="min" type="number" step="any" value="30"> <small>min</small></label>
  <div class="out"><p><span>Speed</span><span><output id="kmh">–</output> km/h</span></p><p><span>Speed</span><span><output id="ms">–</output> m/s</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, h, min }) {
  const kmh = km / (h + min / 60);
  return { kmh: round(kmh), ms: round(kmh / 3.6) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ km, h, min }) {
  const kmh = km / (h + min / 60);
  return { kmh: round(kmh), ms: round(kmh / 3.6) };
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
update();`, test: `return jsx({"do":[["x","[see('#kmh'), see('#ms')]"],["input","[name=\\"km\\"]","42"],["x","[see('#kmh'), see('#ms')]"]]},["[\\"60\\", \\"16.67\\"]","[\\"16.8\\", \\"4.67\\"]"]);` } },
    { h: { en: 'Number systems', hi: 'Number systems' } },
    { result: 23 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ n })`: `toString(2)`, `toString(16)` (big letters), `toString(8)`. Give back `{ binary, hex, octal }`; use `round` for the results.', hi: '**Step 1.** `calculate({ n })` likho: `toString(2)`, `toString(16)` (big letters), `toString(8)`. `{ binary, hex, octal }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Number systems</h2>
  <div class="out"><p><span>Binary</span><span><output id="binary">–</output></span></p><p><span>Hexadecimal</span><span><output id="hex">–</output></span></p><p><span>Octal</span><span><output id="octal">–</output></span></p></div>
  <label>Number <input name="n" type="number" step="any" value="202"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ n }) {
  return {
    binary: n.toString(2),
    hex: n.toString(16).toUpperCase(),
    octal: n.toString(8),
  };
}`, test: 'return jsx({"do":[["x","calculate({ n: 202 })"],["x","calculate({ n: 255 })"]]},["{ binary: \\"11001010\\", hex: \\"CA\\", octal: \\"312\\" }","{ binary: \\"11111111\\", hex: \\"FF\\", octal: \\"377\\" }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#binary`, `#hex`, `#octal`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#binary`, `#hex`, `#octal` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Number systems</h2>
  <div class="out"><p><span>Binary</span><span><output id="binary">–</output></span></p><p><span>Hexadecimal</span><span><output id="hex">–</output></span></p><p><span>Octal</span><span><output id="octal">–</output></span></p></div>
  <label>Number <input name="n" type="number" step="any" value="202"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ n }) {
  return {
    binary: n.toString(2),
    hex: n.toString(16).toUpperCase(),
    octal: n.toString(8),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ n }) {
  return {
    binary: n.toString(2),
    hex: n.toString(16).toUpperCase(),
    octal: n.toString(8),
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
update();`, test: `return jsx({"do":[["x","[see('#binary'), see('#hex'), see('#octal')]"],["input","[name=\\"n\\"]","255"],["x","[see('#binary'), see('#hex'), see('#octal')]"]]},["[\\"11001010\\", \\"CA\\", \\"312\\"]","[\\"11111111\\", \\"FF\\", \\"377\\"]"]);` } },
  ],
};
