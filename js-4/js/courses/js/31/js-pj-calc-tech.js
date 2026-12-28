export default {
  id: 'js-pj-calc-tech',
  title: { en: 'School of technology', hi: 'Technology ke calculators' },
  blocks: [
    { h: { en: `Ohm's law`, hi: 'Ohm ka law' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ volt, ohm })`: `I = U / R` (in mA), `P = U² / R`. Give back `{ milliamp, watt }`; use `round` for the results.', hi: '**Step 1.** `calculate({ volt, ohm })` likho: `I = U / R` (in mA), `P = U² / R`. `{ milliamp, watt }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Ohm's law</h2>
  <label>Voltage <input name="volt" type="number" step="any" value="12"> <small>V</small></label>
  <label>Resistance <input name="ohm" type="number" step="any" value="220"> <small>Ω</small></label>
  <div class="out"><p><span>Current</span><span><output id="milliamp">–</output> mA</span></p><p><span>Power</span><span><output id="watt">–</output> W</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ volt, ohm }) {
  return {
    milliamp: round((volt / ohm) * 1000),
    watt: round(volt ** 2 / ohm),
  };
}`, test: 'return jsx({"do":[["x","calculate({ volt: 12, ohm: 220 })"],["x","calculate({ volt: 5, ohm: 1000 })"]]},["{ milliamp: 54.55, watt: 0.65 }","{ milliamp: 5, watt: 0.03 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#milliamp`, `#watt`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#milliamp`, `#watt` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Ohm's law</h2>
  <label>Voltage <input name="volt" type="number" step="any" value="12"> <small>V</small></label>
  <label>Resistance <input name="ohm" type="number" step="any" value="220"> <small>Ω</small></label>
  <div class="out"><p><span>Current</span><span><output id="milliamp">–</output> mA</span></p><p><span>Power</span><span><output id="watt">–</output> W</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ volt, ohm }) {
  return {
    milliamp: round((volt / ohm) * 1000),
    watt: round(volt ** 2 / ohm),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ volt, ohm }) {
  return {
    milliamp: round((volt / ohm) * 1000),
    watt: round(volt ** 2 / ohm),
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
update();`, test: `return jsx({"do":[["x","[see('#milliamp'), see('#watt')]"],["input","[name=\\"volt\\"]","5"],["x","[see('#milliamp'), see('#watt')]"]]},["[\\"54.55\\", \\"0.65\\"]","[\\"22.73\\", \\"0.11\\"]"]);` } },
    { h: { en: 'LED resistor', hi: 'LED resistor' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ supply, led, ma })`: `ohm = (supply − led) / (ma / 1000)`; the next bigger one of 100, 150, 220, 330, 470, 680, 1000; `mw = (supply − led) × ma`. Give back `{ ohm, next, mw }`; use `round` for the results.', hi: '**Step 1.** `calculate({ supply, led, ma })` likho: `ohm = (supply − led) / (ma / 1000)`; the next bigger one of 100, 150, 220, 330, 470, 680, 1000; `mw = (supply − led) × ma`. `{ ohm, next, mw }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>LED resistor</h2>
  <label>Supply <input name="supply" type="number" step="any" value="9"> <small>V</small></label>
  <label>LED <input name="led" type="number" step="any" value="2"> <small>V</small></label>
  <label>Current <input name="ma" type="number" step="any" value="20"> <small>mA</small></label>
  <div class="out"><p><span>Resistor</span><span><output id="ohm">–</output> Ω</span></p><p><span>Next usual one</span><span><output id="next">–</output> Ω</span></p><p><span>Heat</span><span><output id="mw">–</output> mW</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ supply, led, ma }) {
  const ohm = (supply - led) / (ma / 1000);
  return {
    ohm: round(ohm),
    next:
      [100, 150, 220, 330, 470, 680, 1000].find((x) => x >= ohm) ??
      'more than 1000',
    mw: round((supply - led) * ma),
  };
}`, test: 'return jsx({"do":[["x","calculate({ supply: 9, led: 2, ma: 20 })"],["x","calculate({ supply: 5, led: 3.2, ma: 10 })"]]},[["{ ohm: 350, next: 470, mw: 140 }","{ mw: 140, next: 470, ohm: 350 }"],["{ ohm: 180, next: 220, mw: 18 }","{ mw: 18, next: 220, ohm: 180 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#ohm`, `#next`, `#mw`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#ohm`, `#next`, `#mw` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>LED resistor</h2>
  <label>Supply <input name="supply" type="number" step="any" value="9"> <small>V</small></label>
  <label>LED <input name="led" type="number" step="any" value="2"> <small>V</small></label>
  <label>Current <input name="ma" type="number" step="any" value="20"> <small>mA</small></label>
  <div class="out"><p><span>Resistor</span><span><output id="ohm">–</output> Ω</span></p><p><span>Next usual one</span><span><output id="next">–</output> Ω</span></p><p><span>Heat</span><span><output id="mw">–</output> mW</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ supply, led, ma }) {
  const ohm = (supply - led) / (ma / 1000);
  return {
    ohm: round(ohm),
    next:
      [100, 150, 220, 330, 470, 680, 1000].find((x) => x >= ohm) ??
      'more than 1000',
    mw: round((supply - led) * ma),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ supply, led, ma }) {
  const ohm = (supply - led) / (ma / 1000);
  return {
    ohm: round(ohm),
    next:
      [100, 150, 220, 330, 470, 680, 1000].find((x) => x >= ohm) ??
      'more than 1000',
    mw: round((supply - led) * ma),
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
update();`, test: `return jsx({"do":[["x","[see('#ohm'), see('#next'), see('#mw')]"],["input","[name=\\"supply\\"]","5"],["x","[see('#ohm'), see('#next'), see('#mw')]"]]},["[\\"350\\", \\"470\\", \\"140\\"]","[\\"150\\", \\"150\\", \\"60\\"]"]);` } },
    { h: { en: 'Resistors parallel', hi: 'Parallel resistors' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ a, b, c })`: `1 / (1/a + 1/b + 1/c)` and the sum. Give back `{ parallel, series }`; use `round` for the results.', hi: '**Step 1.** `calculate({ a, b, c })` likho: `1 / (1/a + 1/b + 1/c)` and the sum. `{ parallel, series }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Resistors parallel</h2>
  <div class="out"><p><span>Parallel</span><span><output id="parallel">–</output> Ω</span></p><p><span>In a row</span><span><output id="series">–</output> Ω</span></p></div>
  <label>First <input name="a" type="number" step="any" value="100"> <small>Ω</small></label>
  <label>Second <input name="b" type="number" step="any" value="220"> <small>Ω</small></label>
  <label>Third <input name="c" type="number" step="any" value="330"> <small>Ω</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  return {
    parallel: round(1 / (1 / a + 1 / b + 1 / c)),
    series: a + b + c,
  };
}`, test: 'return jsx({"do":[["x","calculate({ a: 100, b: 220, c: 330 })"],["x","calculate({ a: 10, b: 10, c: 10 })"]]},["{ parallel: 56.9, series: 650 }","{ parallel: 3.33, series: 30 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#parallel`, `#series`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#parallel`, `#series` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Resistors parallel</h2>
  <div class="out"><p><span>Parallel</span><span><output id="parallel">–</output> Ω</span></p><p><span>In a row</span><span><output id="series">–</output> Ω</span></p></div>
  <label>First <input name="a" type="number" step="any" value="100"> <small>Ω</small></label>
  <label>Second <input name="b" type="number" step="any" value="220"> <small>Ω</small></label>
  <label>Third <input name="c" type="number" step="any" value="330"> <small>Ω</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  return {
    parallel: round(1 / (1 / a + 1 / b + 1 / c)),
    series: a + b + c,
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ a, b, c }) {
  return {
    parallel: round(1 / (1 / a + 1 / b + 1 / c)),
    series: a + b + c,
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
update();`, test: `return jsx({"do":[["x","[see('#parallel'), see('#series')]"],["input","[name=\\"a\\"]","10"],["x","[see('#parallel'), see('#series')]"]]},["[\\"56.9\\", \\"650\\"]","[\\"9.3\\", \\"560\\"]"]);` } },
    { h: { en: 'Wave length', hi: 'Wavelength' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ mhz })`: `metres = 299.792458 / mhz`; a quarter of it in cm. Give back `{ metres, quarter }`; use `round` for the results.', hi: '**Step 1.** `calculate({ mhz })` likho: `metres = 299.792458 / mhz`; a quarter of it in cm. `{ metres, quarter }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Wave length</h2>
  <label>Frequency <input name="mhz" type="number" step="any" value="100"> <small>MHz</small></label>
  <div class="out"><p><span>Wave</span><span><output id="metres">–</output> m</span></p><p><span>Quarter antenna</span><span><output id="quarter">–</output> cm</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ mhz }) {
  const metres = 299.792458 / mhz;
  return { metres: round(metres), quarter: round(metres * 25) };
}`, test: 'return jsx({"do":[["x","calculate({ mhz: 100 })"],["x","calculate({ mhz: 2400 })"]]},["{ metres: 3, quarter: 74.95 }","{ metres: 0.12, quarter: 3.12 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#metres`, `#quarter`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#metres`, `#quarter` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Wave length</h2>
  <label>Frequency <input name="mhz" type="number" step="any" value="100"> <small>MHz</small></label>
  <div class="out"><p><span>Wave</span><span><output id="metres">–</output> m</span></p><p><span>Quarter antenna</span><span><output id="quarter">–</output> cm</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ mhz }) {
  const metres = 299.792458 / mhz;
  return { metres: round(metres), quarter: round(metres * 25) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ mhz }) {
  const metres = 299.792458 / mhz;
  return { metres: round(metres), quarter: round(metres * 25) };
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
update();`, test: `return jsx({"do":[["x","[see('#metres'), see('#quarter')]"],["input","[name=\\"mhz\\"]","2400"],["x","[see('#metres'), see('#quarter')]"]]},["[\\"3\\", \\"74.95\\"]","[\\"0.12\\", \\"3.12\\"]"]);` } },
    { h: { en: 'Gear ratio', hi: 'Gear ratio' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ front, back, wheel, rpm })`: `ratio = front / back`; speed = `ratio × rpm × 60 × π × wheel` in km/h (wheel in mm). Give back `{ ratio, kmh }`; use `round` for the results.', hi: '**Step 1.** `calculate({ front, back, wheel, rpm })` likho: `ratio = front / back`; speed = `ratio × rpm × 60 × π × wheel` in km/h (wheel in mm). `{ ratio, kmh }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>Gear ratio</h2>
  <label>Teeth in front <input name="front" type="number" step="any" value="44"></label>
  <label>Teeth behind <input name="back" type="number" step="any" value="16"></label>
  <label>Wheel <input name="wheel" type="number" step="any" value="700"> <small>mm</small></label>
  <label>Turns a minute <input name="rpm" type="number" step="any" value="80"></label>
  <div class="out"><p><span>Ratio</span><span><output id="ratio">–</output></span></p><p><span>Speed</span><span><output id="kmh">–</output> km/h</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ front, back, wheel, rpm }) {
  const ratio = front / back;
  return {
    ratio: round(ratio),
    kmh: round((ratio * rpm * 60 * Math.PI * wheel) / 1e6, 1),
  };
}`, test: 'return jsx({"do":[["x","calculate({ front: 44, back: 16, wheel: 700, rpm: 80 })"],["x","calculate({ front: 34, back: 28, wheel: 650, rpm: 60 })"]]},[["{ ratio: 2.75, kmh: 29 }","{ kmh: 29, ratio: 2.75 }"],["{ ratio: 1.21, kmh: 8.9 }","{ kmh: 8.9, ratio: 1.21 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#ratio`, `#kmh`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#ratio`, `#kmh` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
  <h2>Gear ratio</h2>
  <label>Teeth in front <input name="front" type="number" step="any" value="44"></label>
  <label>Teeth behind <input name="back" type="number" step="any" value="16"></label>
  <label>Wheel <input name="wheel" type="number" step="any" value="700"> <small>mm</small></label>
  <label>Turns a minute <input name="rpm" type="number" step="any" value="80"></label>
  <div class="out"><p><span>Ratio</span><span><output id="ratio">–</output></span></p><p><span>Speed</span><span><output id="kmh">–</output> km/h</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ front, back, wheel, rpm }) {
  const ratio = front / back;
  return {
    ratio: round(ratio),
    kmh: round((ratio * rpm * 60 * Math.PI * wheel) / 1e6, 1),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ front, back, wheel, rpm }) {
  const ratio = front / back;
  return {
    ratio: round(ratio),
    kmh: round((ratio * rpm * 60 * Math.PI * wheel) / 1e6, 1),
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
update();`, test: `return jsx({"do":[["x","[see('#ratio'), see('#kmh')]"],["input","[name=\\"front\\"]","34"],["x","[see('#ratio'), see('#kmh')]"]]},["[\\"2.75\\", \\"29\\"]","[\\"2.13\\", \\"22.4\\"]"]);` } },
    { h: { en: 'Free fall', hi: 'Girna' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ height })`: `t = √(2 h / 9.81)`, `v = 9.81 t` (km/h: × 3.6). Give back `{ seconds, speed }`; use `round` for the results.', hi: '**Step 1.** `calculate({ height })` likho: `t = √(2 h / 9.81)`, `v = 9.81 t` (km/h: × 3.6). `{ seconds, speed }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Free fall</h2>
  <div class="out"><p><span>Falls for</span><span><output id="seconds">–</output> s</span></p><p><span>Hits with</span><span><output id="speed">–</output> km/h</span></p></div>
  <label>Height <input name="height" type="number" step="any" value="45"> <small>m</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ height }) {
  const t = Math.sqrt((2 * height) / 9.81);
  return { seconds: round(t), speed: round(9.81 * t * 3.6, 1) };
}`, test: 'return jsx({"do":[["x","calculate({ height: 45 })"],["x","calculate({ height: 5 })"]]},["{ seconds: 3.03, speed: 107 }","{ seconds: 1.01, speed: 35.7 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#seconds`, `#speed`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#seconds`, `#speed` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Free fall</h2>
  <div class="out"><p><span>Falls for</span><span><output id="seconds">–</output> s</span></p><p><span>Hits with</span><span><output id="speed">–</output> km/h</span></p></div>
  <label>Height <input name="height" type="number" step="any" value="45"> <small>m</small></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ height }) {
  const t = Math.sqrt((2 * height) / 9.81);
  return { seconds: round(t), speed: round(9.81 * t * 3.6, 1) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ height }) {
  const t = Math.sqrt((2 * height) / 9.81);
  return { seconds: round(t), speed: round(9.81 * t * 3.6, 1) };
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
update();`, test: `return jsx({"do":[["x","[see('#seconds'), see('#speed')]"],["input","[name=\\"height\\"]","5"],["x","[see('#seconds'), see('#speed')]"]]},["[\\"3.03\\", \\"107\\"]","[\\"1.01\\", \\"35.7\\"]"]);` } },
    { h: { en: 'Dilution', hi: 'Dilution' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ have, want, amount })`: `take = amount × want / have`, the rest is water. Give back `{ take, water }`; use `round` for the results.', hi: '**Step 1.** `calculate({ have, want, amount })` likho: `take = amount × want / have`, the rest is water. `{ take, water }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Dilution</h2>
  <label>Strength now <input name="have" type="number" step="any" value="30"> <small>%</small></label>
  <label>Strength wanted <input name="want" type="number" step="any" value="12"> <small>%</small></label>
  <label>Amount wanted <input name="amount" type="number" step="any" value="500"> <small>ml</small></label>
  <div class="out"><p><span>Take</span><span><output id="take">–</output> ml</span></p><p><span>Water</span><span><output id="water">–</output> ml</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ have, want, amount }) {
  const take = (amount * want) / have;
  return { take: round(take), water: round(amount - take) };
}`, test: 'return jsx({"do":[["x","calculate({ have: 30, want: 12, amount: 500 })"],["x","calculate({ have: 96, want: 70, amount: 1000 })"]]},["{ take: 200, water: 300 }","{ take: 729.17, water: 270.83 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#take`, `#water`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#take`, `#water` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Dilution</h2>
  <label>Strength now <input name="have" type="number" step="any" value="30"> <small>%</small></label>
  <label>Strength wanted <input name="want" type="number" step="any" value="12"> <small>%</small></label>
  <label>Amount wanted <input name="amount" type="number" step="any" value="500"> <small>ml</small></label>
  <div class="out"><p><span>Take</span><span><output id="take">–</output> ml</span></p><p><span>Water</span><span><output id="water">–</output> ml</span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ have, want, amount }) {
  const take = (amount * want) / have;
  return { take: round(take), water: round(amount - take) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ have, want, amount }) {
  const take = (amount * want) / have;
  return { take: round(take), water: round(amount - take) };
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
update();`, test: `return jsx({"do":[["x","[see('#take'), see('#water')]"],["input","[name=\\"have\\"]","96"],["x","[see('#take'), see('#water')]"]]},["[\\"200\\", \\"300\\"]","[\\"62.5\\", \\"437.5\\"]"]);` } },
    { h: { en: 'Density', hi: 'Density' } },
    { result: 15 },
    { exercise: { task: { en: `**Step 1.** Write \`calculate({ mass, volume })\`: \`density = mass / volume\`; below 1 \`'floats'\`, otherwise \`'sinks'\`. Give back \`{ density, floats }\`; use \`round\` for the results.`, hi: `**Step 1.** \`calculate({ mass, volume })\` likho: \`density = mass / volume\`; below 1 \`'floats'\`, otherwise \`'sinks'\`. \`{ density, floats }\` wapas do; results \`round\` se.` }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Density</h2>
  <label>Mass <input name="mass" type="number" step="any" value="540"> <small>g</small></label>
  <label>Volume <input name="volume" type="number" step="any" value="200"> <small>cm³</small></label>
  <div class="out"><p><span>Density</span><span><output id="density">–</output> g/cm³</span></p><p><span>In water</span><span><output id="floats">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ mass, volume }) {
  const d = mass / volume;
  return { density: round(d), floats: d < 1 ? 'floats' : 'sinks' };
}`, test: 'return jsx({"do":[["x","calculate({ mass: 540, volume: 200 })"],["x","calculate({ mass: 60, volume: 100 })"]]},["{ density: 2.7, floats: \\"sinks\\" }","{ density: 0.6, floats: \\"floats\\" }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#density`, `#floats`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#density`, `#floats` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Density</h2>
  <label>Mass <input name="mass" type="number" step="any" value="540"> <small>g</small></label>
  <label>Volume <input name="volume" type="number" step="any" value="200"> <small>cm³</small></label>
  <div class="out"><p><span>Density</span><span><output id="density">–</output> g/cm³</span></p><p><span>In water</span><span><output id="floats">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ mass, volume }) {
  const d = mass / volume;
  return { density: round(d), floats: d < 1 ? 'floats' : 'sinks' };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ mass, volume }) {
  const d = mass / volume;
  return { density: round(d), floats: d < 1 ? 'floats' : 'sinks' };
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
update();`, test: `return jsx({"do":[["x","[see('#density'), see('#floats')]"],["input","[name=\\"mass\\"]","60"],["x","[see('#density'), see('#floats')]"]]},["[\\"2.7\\", \\"sinks\\"]","[\\"0.3\\", \\"floats\\"]"]);` } },
    { h: { en: 'Screen size', hi: 'Screen size' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ diagonal, x, y })`: `k = diagonal × 2.54 / √(x² + y²)`; width `k x`, height `k y` (one digit). Give back `{ width, height }`; use `round` for the results.', hi: '**Step 1.** `calculate({ diagonal, x, y })` likho: `k = diagonal × 2.54 / √(x² + y²)`; width `k x`, height `k y` (one digit). `{ width, height }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Screen size</h2>
  <div class="out"><p><span>Width</span><span><output id="width">–</output> cm</span></p><p><span>Height</span><span><output id="height">–</output> cm</span></p></div>
  <label>Diagonal <input name="diagonal" type="number" step="any" value="15.6"> <small>in</small></label>
  <label>Ratio x <input name="x" type="number" step="any" value="16"></label>
  <label>Ratio y <input name="y" type="number" step="any" value="9"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ diagonal, x, y }) {
  const k = (diagonal * 2.54) / Math.hypot(x, y);
  return { width: round(k * x, 1), height: round(k * y, 1) };
}`, test: 'return jsx({"do":[["x","calculate({ diagonal: 15.6, x: 16, y: 9 })"],["x","calculate({ diagonal: 55, x: 16, y: 9 })"]]},[["{ width: 34.5, height: 19.4 }","{ height: 19.4, width: 34.5 }"],["{ width: 121.8, height: 68.5 }","{ height: 68.5, width: 121.8 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#width`, `#height`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#width`, `#height` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
  <h2>Screen size</h2>
  <div class="out"><p><span>Width</span><span><output id="width">–</output> cm</span></p><p><span>Height</span><span><output id="height">–</output> cm</span></p></div>
  <label>Diagonal <input name="diagonal" type="number" step="any" value="15.6"> <small>in</small></label>
  <label>Ratio x <input name="x" type="number" step="any" value="16"></label>
  <label>Ratio y <input name="y" type="number" step="any" value="9"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ diagonal, x, y }) {
  const k = (diagonal * 2.54) / Math.hypot(x, y);
  return { width: round(k * x, 1), height: round(k * y, 1) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ diagonal, x, y }) {
  const k = (diagonal * 2.54) / Math.hypot(x, y);
  return { width: round(k * x, 1), height: round(k * y, 1) };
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
update();`, test: `return jsx({"do":[["x","[see('#width'), see('#height')]"],["input","[name=\\"diagonal\\"]","55"],["x","[see('#width'), see('#height')]"]]},["[\\"34.5\\", \\"19.4\\"]","[\\"121.8\\", \\"68.5\\"]"]);` } },
    { h: { en: 'Pixel density', hi: 'Pixel density' } },
    { result: 19 },
    { exercise: { task: { en: `**Step 1.** Write \`calculate({ w, h, inch })\`: \`ppi = √(w² + h²) / inch\`, whole; from 300 on \`'very sharp'\`, from 200 \`'good'\`, otherwise \`'coarse'\`. Give back \`{ ppi, sharp }\`; use \`round\` for the results.`, hi: `**Step 1.** \`calculate({ w, h, inch })\` likho: \`ppi = √(w² + h²) / inch\`, whole; from 300 on \`'very sharp'\`, from 200 \`'good'\`, otherwise \`'coarse'\`. \`{ ppi, sharp }\` wapas do; results \`round\` se.` }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Pixel density</h2>
  <label>Width <input name="w" type="number" step="any" value="1080"> <small>px</small></label>
  <label>Height <input name="h" type="number" step="any" value="2400"> <small>px</small></label>
  <label>Diagonal <input name="inch" type="number" step="any" value="6.5"> <small>in</small></label>
  <div class="out"><p><span>Pixels per inch</span><span><output id="ppi">–</output></span></p><p><span>Sharp?</span><span><output id="sharp">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ w, h, inch }) {
  const ppi = Math.hypot(w, h) / inch;
  return {
    ppi: round(ppi, 0),
    sharp: ppi >= 300 ? 'very sharp' : ppi >= 200 ? 'good' : 'coarse',
  };
}`, test: 'return jsx({"do":[["x","calculate({ w: 1080, h: 2400, inch: 6.5 })"],["x","calculate({ w: 1920, h: 1080, inch: 24 })"]]},["{ ppi: 405, sharp: \\"very sharp\\" }","{ ppi: 92, sharp: \\"coarse\\" }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#ppi`, `#sharp`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#ppi`, `#sharp` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
  <h2>Pixel density</h2>
  <label>Width <input name="w" type="number" step="any" value="1080"> <small>px</small></label>
  <label>Height <input name="h" type="number" step="any" value="2400"> <small>px</small></label>
  <label>Diagonal <input name="inch" type="number" step="any" value="6.5"> <small>in</small></label>
  <div class="out"><p><span>Pixels per inch</span><span><output id="ppi">–</output></span></p><p><span>Sharp?</span><span><output id="sharp">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ w, h, inch }) {
  const ppi = Math.hypot(w, h) / inch;
  return {
    ppi: round(ppi, 0),
    sharp: ppi >= 300 ? 'very sharp' : ppi >= 200 ? 'good' : 'coarse',
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ w, h, inch }) {
  const ppi = Math.hypot(w, h) / inch;
  return {
    ppi: round(ppi, 0),
    sharp: ppi >= 300 ? 'very sharp' : ppi >= 200 ? 'good' : 'coarse',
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
update();`, test: `return jsx({"do":[["x","[see('#ppi'), see('#sharp')]"],["input","[name=\\"w\\"]","1920"],["x","[see('#ppi'), see('#sharp')]"]]},["[\\"405\\", \\"very sharp\\"]","[\\"473\\", \\"very sharp\\"]"]);` } },
    { h: { en: 'Server costs', hi: 'Server costs' } },
    { result: 21 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ users, pages, kb, price })`: traffic in GB = `users × pages × kb / 1000000`. Give back `{ gb, cost }`; use `round` for the results.', hi: '**Step 1.** `calculate({ users, pages, kb, price })` likho: traffic in GB = `users × pages × kb / 1000000`. `{ gb, cost }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Server costs</h2>
  <label>Users <input name="users" type="number" step="any" value="5000"></label>
  <label>Pages each <input name="pages" type="number" step="any" value="20"></label>
  <label>Per page <input name="kb" type="number" step="any" value="800"> <small>KB</small></label>
  <label>Per GB <input name="price" type="number" step="any" value="8"> <small>₹</small></label>
  <div class="out"><p><span>Traffic</span><span><output id="gb">–</output> GB</span></p><p><span>Cost</span><span>₹<output id="cost">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ users, pages, kb, price }) {
  const gb = (users * pages * kb) / 1e6;
  return { gb: round(gb), cost: round(gb * price) };
}`, test: 'return jsx({"do":[["x","calculate({ users: 5000, pages: 20, kb: 800, price: 8 })"],["x","calculate({ users: 200, pages: 10, kb: 300, price: 10 })"]]},[["{ gb: 80, cost: 640 }","{ cost: 640, gb: 80 }"],["{ gb: 0.6, cost: 6 }","{ cost: 6, gb: 0.6 }"]]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#gb`, `#cost`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#gb`, `#cost` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
  <h2>Server costs</h2>
  <label>Users <input name="users" type="number" step="any" value="5000"></label>
  <label>Pages each <input name="pages" type="number" step="any" value="20"></label>
  <label>Per page <input name="kb" type="number" step="any" value="800"> <small>KB</small></label>
  <label>Per GB <input name="price" type="number" step="any" value="8"> <small>₹</small></label>
  <div class="out"><p><span>Traffic</span><span><output id="gb">–</output> GB</span></p><p><span>Cost</span><span>₹<output id="cost">–</output></span></p></div>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ users, pages, kb, price }) {
  const gb = (users * pages * kb) / 1e6;
  return { gb: round(gb), cost: round(gb * price) };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ users, pages, kb, price }) {
  const gb = (users * pages * kb) / 1e6;
  return { gb: round(gb), cost: round(gb * price) };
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
update();`, test: `return jsx({"do":[["x","[see('#gb'), see('#cost')]"],["input","[name=\\"users\\"]","200"],["x","[see('#gb'), see('#cost')]"]]},["[\\"80\\", \\"640\\"]","[\\"3.2\\", \\"25.6\\"]"]);` } },
    { h: { en: 'Uptime budget', hi: 'Uptime budget' } },
    { result: 23 },
    { exercise: { task: { en: '**Step 1.** Write `calculate({ percent, days })`: `minutes = days × 1440 × (1 − percent / 100)`; per day in seconds (one digit). Give back `{ minutes, seconds }`; use `round` for the results.', hi: '**Step 1.** `calculate({ percent, days })` likho: `minutes = days × 1440 × (1 − percent / 100)`; per day in seconds (one digit). `{ minutes, seconds }` wapas do; results `round` se.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Uptime budget</h2>
  <div class="out"><p><span>May be down</span><span><output id="minutes">–</output> min</span></p><p><span>Per day</span><span><output id="seconds">–</output> s</span></p></div>
  <label>Promise <input name="percent" type="number" step="any" value="99.9"> <small>%</small></label>
  <label>Days <input name="days" type="number" step="any" value="30"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

// Step 1: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ percent, days }) {
  const minutes = days * 1440 * (1 - percent / 100);
  return {
    minutes: round(minutes, 1),
    seconds: round((minutes * 60) / days, 1),
  };
}`, test: 'return jsx({"do":[["x","calculate({ percent: 99.9, days: 30 })"],["x","calculate({ percent: 99.5, days: 7 })"]]},["{ minutes: 43.2, seconds: 86.4 }","{ minutes: 50.4, seconds: 432 }"]);' } },
    { exercise: { task: { en: '**Step 2.** Connect it with the page: at the start and with every `input` in the form, read the fields (their `name` is the key, as numbers) and show the results in `#minutes`, `#seconds`.', hi: '**Step 2.** Page se jodo: shuru mein aur form ke har `input` par fields padho (`name` hi key, number mein) aur results `#minutes`, `#seconds` mein dikhao.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
  <h2>Uptime budget</h2>
  <div class="out"><p><span>May be down</span><span><output id="minutes">–</output> min</span></p><p><span>Per day</span><span><output id="seconds">–</output> s</span></p></div>
  <label>Promise <input name="percent" type="number" step="any" value="99.9"> <small>%</small></label>
  <label>Days <input name="days" type="number" step="any" value="30"></label>
</form>`, starter: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ percent, days }) {
  const minutes = days * 1440 * (1 - percent / 100);
  return {
    minutes: round(minutes, 1),
    seconds: round((minutes * 60) / days, 1),
  };
}

// Step 2: write here`, solution: `const round = (n, digits = 2) =>
  Math.round(n * 10 ** digits) / 10 ** digits;

function calculate({ percent, days }) {
  const minutes = days * 1440 * (1 - percent / 100);
  return {
    minutes: round(minutes, 1),
    seconds: round((minutes * 60) / days, 1),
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
update();`, test: `return jsx({"do":[["x","[see('#minutes'), see('#seconds')]"],["input","[name=\\"percent\\"]","99.5"],["x","[see('#minutes'), see('#seconds')]"]]},["[\\"43.2\\", \\"86.4\\"]","[\\"216\\", \\"432\\"]"]);` } },
  ],
};
