export default {
  id: 'js-pj-conv-2',
  title: { en: 'Converters: technology', hi: 'Converters: technology' },
  blocks: [
    { h: { en: 'Converter: Time', hi: 'Converter: Time' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto;  }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--card); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--bg); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Time</h2>
<div class="row"><input id="value" type="number" step="any" value="3" aria-label="Value"><select id="from"><option value="min">Minute</option><option value="s">Second</option><option value="h">Hour</option><option value="d" selected>Day</option><option value="w">Week</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="min">Minute</option><option value="s">Second</option><option value="h" selected>Hour</option><option value="d">Day</option><option value="w">Week</option></select></div></div>`, starter: `// How many minute is one of them?
const UNITS = { min: 1, s: 0.016666666666666666, h: 60, d: 1440, w: 10080 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many minute is one of them?
const UNITS = { min: 1, s: 0.016666666666666666, h: 60, d: 1440, w: 10080 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(3, 'd', 'h'), convert(1, 'h', 'd'), convert(7, 'min', 'h'), convert(0, 'd', 'h')]"]]},["[72, 0.0416667, 0.116667, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto;  }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--card); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--bg); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Time</h2>
<div class="row"><input id="value" type="number" step="any" value="3" aria-label="Value"><select id="from"><option value="min">Minute</option><option value="s">Second</option><option value="h">Hour</option><option value="d" selected>Day</option><option value="w">Week</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="min">Minute</option><option value="s">Second</option><option value="h" selected>Hour</option><option value="d">Day</option><option value="w">Week</option></select></div></div>`, starter: `// How many minute is one of them?
const UNITS = { min: 1, s: 0.016666666666666666, h: 60, d: 1440, w: 10080 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many minute is one of them?
const UNITS = { min: 1, s: 0.016666666666666666, h: 60, d: 1440, w: 10080 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","min"],["see","#result"]]},["\\"72\\"","\\"288\\"","\\"17280\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto;  }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--card); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--bg); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Time</h2>
<div class="row"><input id="value" type="number" step="any" value="3" aria-label="Value"><select id="from"><option value="min">Minute</option><option value="s">Second</option><option value="h">Hour</option><option value="d" selected>Day</option><option value="w">Week</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="min">Minute</option><option value="s">Second</option><option value="h" selected>Hour</option><option value="d">Day</option><option value="w">Week</option></select></div></div>`, starter: `// How many minute is one of them?
const UNITS = { min: 1, s: 0.016666666666666666, h: 60, d: 1440, w: 10080 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

// Step 3: write here`, solution: `// How many minute is one of them?
const UNITS = { min: 1, s: 0.016666666666666666, h: 60, d: 1440, w: 10080 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

document.querySelector('#swap').addEventListener('click', () => {
  [from.value, to.value] = [to.value, from.value];
  show();
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"h\\", \\"d\\", \\"0.125\\"]"]);` } },
    { h: { en: 'Converter: Pressure', hi: 'Converter: Pressure' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto; padding: 22px; border-radius: 26px; background: var(--card); }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--bg); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--card); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Pressure</h2>
<div class="row"><input id="value" type="number" step="any" value="2.2" aria-label="Value"><select id="from"><option value="bar" selected>Bar</option><option value="pa">Pascal</option><option value="psi">Psi</option><option value="atm">Atmosphere</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="bar">Bar</option><option value="pa">Pascal</option><option value="psi" selected>Psi</option><option value="atm">Atmosphere</option></select></div></div>`, starter: `// How many bar is one of them?
const UNITS = { bar: 1, pa: 0.00001, psi: 0.0689475729, atm: 1.01325 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many bar is one of them?
const UNITS = { bar: 1, pa: 0.00001, psi: 0.0689475729, atm: 1.01325 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(2.2, 'bar', 'psi'), convert(1, 'psi', 'bar'), convert(7, 'pa', 'psi'), convert(0, 'bar', 'psi')]"]]},["[31.9083, 0.0689476, 0.00101526, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto; padding: 22px; border-radius: 26px; background: var(--card); }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--bg); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--card); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Pressure</h2>
<div class="row"><input id="value" type="number" step="any" value="2.2" aria-label="Value"><select id="from"><option value="bar" selected>Bar</option><option value="pa">Pascal</option><option value="psi">Psi</option><option value="atm">Atmosphere</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="bar">Bar</option><option value="pa">Pascal</option><option value="psi" selected>Psi</option><option value="atm">Atmosphere</option></select></div></div>`, starter: `// How many bar is one of them?
const UNITS = { bar: 1, pa: 0.00001, psi: 0.0689475729, atm: 1.01325 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many bar is one of them?
const UNITS = { bar: 1, pa: 0.00001, psi: 0.0689475729, atm: 1.01325 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","pa"],["see","#result"]]},["\\"31.9083\\"","\\"174.045\\"","\\"1200000\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto; padding: 22px; border-radius: 26px; background: var(--card); }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--bg); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--card); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Pressure</h2>
<div class="row"><input id="value" type="number" step="any" value="2.2" aria-label="Value"><select id="from"><option value="bar" selected>Bar</option><option value="pa">Pascal</option><option value="psi">Psi</option><option value="atm">Atmosphere</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="bar">Bar</option><option value="pa">Pascal</option><option value="psi" selected>Psi</option><option value="atm">Atmosphere</option></select></div></div>`, starter: `// How many bar is one of them?
const UNITS = { bar: 1, pa: 0.00001, psi: 0.0689475729, atm: 1.01325 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

// Step 3: write here`, solution: `// How many bar is one of them?
const UNITS = { bar: 1, pa: 0.00001, psi: 0.0689475729, atm: 1.01325 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

document.querySelector('#swap').addEventListener('click', () => {
  [from.value, to.value] = [to.value, from.value];
  show();
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"psi\\", \\"bar\\", \\"0.151685\\"]"]);` } },
    { h: { en: 'Converter: Energy', hi: 'Converter: Energy' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto;  }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--card); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--bg); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Energy</h2>
<div class="row"><input id="value" type="number" step="any" value="250" aria-label="Value"><select id="from"><option value="kj">Kilojoule</option><option value="kcal" selected>Kilocalorie</option><option value="kwh">Kilowatt hour</option><option value="j">Joule</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="kj" selected>Kilojoule</option><option value="kcal">Kilocalorie</option><option value="kwh">Kilowatt hour</option><option value="j">Joule</option></select></div></div>`, starter: `// How many kilojoule is one of them?
const UNITS = { kj: 1, kcal: 4.184, kwh: 3600, j: 0.001 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many kilojoule is one of them?
const UNITS = { kj: 1, kcal: 4.184, kwh: 3600, j: 0.001 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(250, 'kcal', 'kj'), convert(1, 'kj', 'kcal'), convert(7, 'kwh', 'kj'), convert(0, 'kcal', 'kj')]"]]},["[1046, 0.239006, 25200, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto;  }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--card); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--bg); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Energy</h2>
<div class="row"><input id="value" type="number" step="any" value="250" aria-label="Value"><select id="from"><option value="kj">Kilojoule</option><option value="kcal" selected>Kilocalorie</option><option value="kwh">Kilowatt hour</option><option value="j">Joule</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="kj" selected>Kilojoule</option><option value="kcal">Kilocalorie</option><option value="kwh">Kilowatt hour</option><option value="j">Joule</option></select></div></div>`, starter: `// How many kilojoule is one of them?
const UNITS = { kj: 1, kcal: 4.184, kwh: 3600, j: 0.001 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many kilojoule is one of them?
const UNITS = { kj: 1, kcal: 4.184, kwh: 3600, j: 0.001 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","kwh"],["see","#result"]]},["\\"1046\\"","\\"50.208\\"","\\"0.0139467\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto;  }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--card); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--bg); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Energy</h2>
<div class="row"><input id="value" type="number" step="any" value="250" aria-label="Value"><select id="from"><option value="kj">Kilojoule</option><option value="kcal" selected>Kilocalorie</option><option value="kwh">Kilowatt hour</option><option value="j">Joule</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="kj" selected>Kilojoule</option><option value="kcal">Kilocalorie</option><option value="kwh">Kilowatt hour</option><option value="j">Joule</option></select></div></div>`, starter: `// How many kilojoule is one of them?
const UNITS = { kj: 1, kcal: 4.184, kwh: 3600, j: 0.001 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

// Step 3: write here`, solution: `// How many kilojoule is one of them?
const UNITS = { kj: 1, kcal: 4.184, kwh: 3600, j: 0.001 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

document.querySelector('#swap').addEventListener('click', () => {
  [from.value, to.value] = [to.value, from.value];
  show();
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"kj\\", \\"kcal\\", \\"59.7514\\"]"]);` } },
    { h: { en: 'Converter: Power', hi: 'Converter: Power' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto; padding: 22px; border-radius: 26px; background: var(--card); }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--bg); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--card); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Power</h2>
<div class="row"><input id="value" type="number" step="any" value="74" aria-label="Value"><select id="from"><option value="w">Watt</option><option value="kw" selected>Kilowatt</option><option value="hp">Horsepower</option><option value="ps">Metric horsepower</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="w">Watt</option><option value="kw">Kilowatt</option><option value="hp" selected>Horsepower</option><option value="ps">Metric horsepower</option></select></div></div>`, starter: `// How many watt is one of them?
const UNITS = { w: 1, kw: 1000, hp: 745.6998715822702, ps: 735.49875 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many watt is one of them?
const UNITS = { w: 1, kw: 1000, hp: 745.6998715822702, ps: 735.49875 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(74, 'kw', 'hp'), convert(1, 'hp', 'kw'), convert(7, 'w', 'hp'), convert(0, 'kw', 'hp')]"]]},["[99.2356, 0.7457, 0.00938715, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto; padding: 22px; border-radius: 26px; background: var(--card); }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--bg); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--card); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Power</h2>
<div class="row"><input id="value" type="number" step="any" value="74" aria-label="Value"><select id="from"><option value="w">Watt</option><option value="kw" selected>Kilowatt</option><option value="hp">Horsepower</option><option value="ps">Metric horsepower</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="w">Watt</option><option value="kw">Kilowatt</option><option value="hp" selected>Horsepower</option><option value="ps">Metric horsepower</option></select></div></div>`, starter: `// How many watt is one of them?
const UNITS = { w: 1, kw: 1000, hp: 745.6998715822702, ps: 735.49875 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many watt is one of them?
const UNITS = { w: 1, kw: 1000, hp: 745.6998715822702, ps: 735.49875 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","w"],["see","#result"]]},["\\"99.2356\\"","\\"16.0923\\"","\\"12000\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto; padding: 22px; border-radius: 26px; background: var(--card); }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--bg); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--card); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Power</h2>
<div class="row"><input id="value" type="number" step="any" value="74" aria-label="Value"><select id="from"><option value="w">Watt</option><option value="kw" selected>Kilowatt</option><option value="hp">Horsepower</option><option value="ps">Metric horsepower</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="w">Watt</option><option value="kw">Kilowatt</option><option value="hp" selected>Horsepower</option><option value="ps">Metric horsepower</option></select></div></div>`, starter: `// How many watt is one of them?
const UNITS = { w: 1, kw: 1000, hp: 745.6998715822702, ps: 735.49875 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

// Step 3: write here`, solution: `// How many watt is one of them?
const UNITS = { w: 1, kw: 1000, hp: 745.6998715822702, ps: 735.49875 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

document.querySelector('#swap').addEventListener('click', () => {
  [from.value, to.value] = [to.value, from.value];
  show();
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"hp\\", \\"kw\\", \\"55.1818\\"]"]);` } },
    { h: { en: 'Converter: Angle', hi: 'Converter: Angle' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto;  }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--card); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--bg); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Angle</h2>
<div class="row"><input id="value" type="number" step="any" value="90" aria-label="Value"><select id="from"><option value="deg" selected>Degree</option><option value="rad">Radian</option><option value="turn">Turn</option><option value="grad">Gradian</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="deg">Degree</option><option value="rad" selected>Radian</option><option value="turn">Turn</option><option value="grad">Gradian</option></select></div></div>`, starter: `// How many degree is one of them?
const UNITS = { deg: 1, rad: 57.29577951308232, turn: 360, grad: 0.9 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many degree is one of them?
const UNITS = { deg: 1, rad: 57.29577951308232, turn: 360, grad: 0.9 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(90, 'deg', 'rad'), convert(1, 'rad', 'deg'), convert(7, 'turn', 'rad'), convert(0, 'deg', 'rad')]"]]},["[1.5708, 57.2958, 43.9823, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto;  }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--card); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--bg); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Angle</h2>
<div class="row"><input id="value" type="number" step="any" value="90" aria-label="Value"><select id="from"><option value="deg" selected>Degree</option><option value="rad">Radian</option><option value="turn">Turn</option><option value="grad">Gradian</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="deg">Degree</option><option value="rad" selected>Radian</option><option value="turn">Turn</option><option value="grad">Gradian</option></select></div></div>`, starter: `// How many degree is one of them?
const UNITS = { deg: 1, rad: 57.29577951308232, turn: 360, grad: 0.9 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many degree is one of them?
const UNITS = { deg: 1, rad: 57.29577951308232, turn: 360, grad: 0.9 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","turn"],["see","#result"]]},["\\"1.5708\\"","\\"0.20944\\"","\\"0.0333333\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto;  }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--card); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--bg); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Angle</h2>
<div class="row"><input id="value" type="number" step="any" value="90" aria-label="Value"><select id="from"><option value="deg" selected>Degree</option><option value="rad">Radian</option><option value="turn">Turn</option><option value="grad">Gradian</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="deg">Degree</option><option value="rad" selected>Radian</option><option value="turn">Turn</option><option value="grad">Gradian</option></select></div></div>`, starter: `// How many degree is one of them?
const UNITS = { deg: 1, rad: 57.29577951308232, turn: 360, grad: 0.9 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

// Step 3: write here`, solution: `// How many degree is one of them?
const UNITS = { deg: 1, rad: 57.29577951308232, turn: 360, grad: 0.9 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

document.querySelector('#swap').addEventListener('click', () => {
  [from.value, to.value] = [to.value, from.value];
  show();
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"rad\\", \\"deg\\", \\"5156.62\\"]"]);` } },
    { h: { en: 'Converter: Gold', hi: 'Converter: Sona' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto; padding: 22px; border-radius: 26px; background: var(--card); }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--bg); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--card); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Gold</h2>
<div class="row"><input id="value" type="number" step="any" value="2" aria-label="Value"><select id="from"><option value="g">Gram</option><option value="tola" selected>Tola</option><option value="oz">Troy ounce</option><option value="kg">Kilogram</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="g" selected>Gram</option><option value="tola">Tola</option><option value="oz">Troy ounce</option><option value="kg">Kilogram</option></select></div></div>`, starter: `// How many gram is one of them?
const UNITS = { g: 1, tola: 11.6638038, oz: 31.1034768, kg: 1000 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many gram is one of them?
const UNITS = { g: 1, tola: 11.6638038, oz: 31.1034768, kg: 1000 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(2, 'tola', 'g'), convert(1, 'g', 'tola'), convert(7, 'oz', 'g'), convert(0, 'tola', 'g')]"]]},["[23.3276, 0.0857353, 217.724, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto; padding: 22px; border-radius: 26px; background: var(--card); }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--bg); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--card); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Gold</h2>
<div class="row"><input id="value" type="number" step="any" value="2" aria-label="Value"><select id="from"><option value="g">Gram</option><option value="tola" selected>Tola</option><option value="oz">Troy ounce</option><option value="kg">Kilogram</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="g" selected>Gram</option><option value="tola">Tola</option><option value="oz">Troy ounce</option><option value="kg">Kilogram</option></select></div></div>`, starter: `// How many gram is one of them?
const UNITS = { g: 1, tola: 11.6638038, oz: 31.1034768, kg: 1000 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many gram is one of them?
const UNITS = { g: 1, tola: 11.6638038, oz: 31.1034768, kg: 1000 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","oz"],["see","#result"]]},["\\"23.3276\\"","\\"139.966\\"","\\"4.5\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .conv { max-width: 340px; margin: auto; padding: 22px; border-radius: 26px; background: var(--card); }
  .conv h2 { margin: 0 0 14px; font-size: 24px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 14px; border-radius: 16px; background: var(--bg); }
  .row input, .row output { min-width: 0; border: 0; background: none; font-size: 26px; font-weight: 700; overflow-wrap: anywhere; }
  .row select { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: transparent; font-size: 14px; }
  .row.out { background: var(--accent); color: var(--on); } .row.out select { border-color: color-mix(in srgb, var(--on) 40%, transparent); } option { color: #111; }
  #swap { display: block; margin: -8px auto; position: relative; width: 44px; height: 44px; border: 4px solid var(--card); border-radius: 50%; background: var(--ink); color: var(--bg); font-size: 18px; line-height: 1; }
}
</style>
<div class="conv"><h2>Gold</h2>
<div class="row"><input id="value" type="number" step="any" value="2" aria-label="Value"><select id="from"><option value="g">Gram</option><option value="tola" selected>Tola</option><option value="oz">Troy ounce</option><option value="kg">Kilogram</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="g" selected>Gram</option><option value="tola">Tola</option><option value="oz">Troy ounce</option><option value="kg">Kilogram</option></select></div></div>`, starter: `// How many gram is one of them?
const UNITS = { g: 1, tola: 11.6638038, oz: 31.1034768, kg: 1000 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

// Step 3: write here`, solution: `// How many gram is one of them?
const UNITS = { g: 1, tola: 11.6638038, oz: 31.1034768, kg: 1000 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

function show() {
  result.textContent = convert(Number(value.value), from.value, to.value);
}
document.addEventListener('input', show);
show();

document.querySelector('#swap').addEventListener('click', () => {
  [from.value, to.value] = [to.value, from.value];
  show();
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"g\\", \\"tola\\", \\"0.171471\\"]"]);` } },
  ],
};
