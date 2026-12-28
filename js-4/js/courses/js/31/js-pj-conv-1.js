export default {
  id: 'js-pj-conv-1',
  title: { en: 'Converters: everyday', hi: 'Converters: roz ke' },
  blocks: [
    { h: { en: 'Converter: Length', hi: 'Converter: Lambai' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Length</h2>
<div class="row"><input id="value" type="number" step="any" value="5" aria-label="Value"><select id="from"><option value="m">Metre</option><option value="km" selected>Kilometre</option><option value="cm">Centimetre</option><option value="in">Inch</option><option value="ft">Foot</option><option value="mi">Mile</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="m">Metre</option><option value="km">Kilometre</option><option value="cm">Centimetre</option><option value="in">Inch</option><option value="ft">Foot</option><option value="mi" selected>Mile</option></select></div></div>`, starter: `// How many metre is one of them?
const UNITS = {
  m: 1,
  km: 1000,
  cm: 0.01,
  in: 0.0254,
  ft: 0.3048,
  mi: 1609.344,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many metre is one of them?
const UNITS = {
  m: 1,
  km: 1000,
  cm: 0.01,
  in: 0.0254,
  ft: 0.3048,
  mi: 1609.344,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(5, 'km', 'mi'), convert(1, 'mi', 'km'), convert(7, 'm', 'mi'), convert(0, 'km', 'mi')]"]]},["[3.10686, 1.60934, 0.0043496, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Length</h2>
<div class="row"><input id="value" type="number" step="any" value="5" aria-label="Value"><select id="from"><option value="m">Metre</option><option value="km" selected>Kilometre</option><option value="cm">Centimetre</option><option value="in">Inch</option><option value="ft">Foot</option><option value="mi">Mile</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="m">Metre</option><option value="km">Kilometre</option><option value="cm">Centimetre</option><option value="in">Inch</option><option value="ft">Foot</option><option value="mi" selected>Mile</option></select></div></div>`, starter: `// How many metre is one of them?
const UNITS = {
  m: 1,
  km: 1000,
  cm: 0.01,
  in: 0.0254,
  ft: 0.3048,
  mi: 1609.344,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many metre is one of them?
const UNITS = {
  m: 1,
  km: 1000,
  cm: 0.01,
  in: 0.0254,
  ft: 0.3048,
  mi: 1609.344,
};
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
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","m"],["see","#result"]]},["\\"3.10686\\"","\\"7.45645\\"","\\"12000\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Length</h2>
<div class="row"><input id="value" type="number" step="any" value="5" aria-label="Value"><select id="from"><option value="m">Metre</option><option value="km" selected>Kilometre</option><option value="cm">Centimetre</option><option value="in">Inch</option><option value="ft">Foot</option><option value="mi">Mile</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="m">Metre</option><option value="km">Kilometre</option><option value="cm">Centimetre</option><option value="in">Inch</option><option value="ft">Foot</option><option value="mi" selected>Mile</option></select></div></div>`, starter: `// How many metre is one of them?
const UNITS = {
  m: 1,
  km: 1000,
  cm: 0.01,
  in: 0.0254,
  ft: 0.3048,
  mi: 1609.344,
};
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

// Step 3: write here`, solution: `// How many metre is one of them?
const UNITS = {
  m: 1,
  km: 1000,
  cm: 0.01,
  in: 0.0254,
  ft: 0.3048,
  mi: 1609.344,
};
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
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"mi\\", \\"km\\", \\"8.04672\\"]"]);` } },
    { h: { en: 'Converter: Weight', hi: 'Converter: Wazan' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Weight</h2>
<div class="row"><input id="value" type="number" step="any" value="70" aria-label="Value"><select id="from"><option value="kg" selected>Kilogram</option><option value="g">Gram</option><option value="lb">Pound</option><option value="oz">Ounce</option><option value="t">Tonne</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="kg">Kilogram</option><option value="g">Gram</option><option value="lb" selected>Pound</option><option value="oz">Ounce</option><option value="t">Tonne</option></select></div></div>`, starter: `// How many kilogram is one of them?
const UNITS = {
  kg: 1,
  g: 0.001,
  lb: 0.45359237,
  oz: 0.028349523125,
  t: 1000,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many kilogram is one of them?
const UNITS = {
  kg: 1,
  g: 0.001,
  lb: 0.45359237,
  oz: 0.028349523125,
  t: 1000,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(70, 'kg', 'lb'), convert(1, 'lb', 'kg'), convert(7, 'g', 'lb'), convert(0, 'kg', 'lb')]"]]},["[154.324, 0.453592, 0.0154324, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Weight</h2>
<div class="row"><input id="value" type="number" step="any" value="70" aria-label="Value"><select id="from"><option value="kg" selected>Kilogram</option><option value="g">Gram</option><option value="lb">Pound</option><option value="oz">Ounce</option><option value="t">Tonne</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="kg">Kilogram</option><option value="g">Gram</option><option value="lb" selected>Pound</option><option value="oz">Ounce</option><option value="t">Tonne</option></select></div></div>`, starter: `// How many kilogram is one of them?
const UNITS = {
  kg: 1,
  g: 0.001,
  lb: 0.45359237,
  oz: 0.028349523125,
  t: 1000,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many kilogram is one of them?
const UNITS = {
  kg: 1,
  g: 0.001,
  lb: 0.45359237,
  oz: 0.028349523125,
  t: 1000,
};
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
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","g"],["see","#result"]]},["\\"154.324\\"","\\"26.4555\\"","\\"12000\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Weight</h2>
<div class="row"><input id="value" type="number" step="any" value="70" aria-label="Value"><select id="from"><option value="kg" selected>Kilogram</option><option value="g">Gram</option><option value="lb">Pound</option><option value="oz">Ounce</option><option value="t">Tonne</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="kg">Kilogram</option><option value="g">Gram</option><option value="lb" selected>Pound</option><option value="oz">Ounce</option><option value="t">Tonne</option></select></div></div>`, starter: `// How many kilogram is one of them?
const UNITS = {
  kg: 1,
  g: 0.001,
  lb: 0.45359237,
  oz: 0.028349523125,
  t: 1000,
};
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

// Step 3: write here`, solution: `// How many kilogram is one of them?
const UNITS = {
  kg: 1,
  g: 0.001,
  lb: 0.45359237,
  oz: 0.028349523125,
  t: 1000,
};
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
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"lb\\", \\"kg\\", \\"31.7515\\"]"]);` } },
    { h: { en: 'Converter: Land', hi: 'Converter: Zameen' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Land</h2>
<div class="row"><input id="value" type="number" step="any" value="2" aria-label="Value"><select id="from"><option value="m2">Square metre</option><option value="ft2">Square foot</option><option value="acre" selected>Acre</option><option value="ha">Hectare</option><option value="guntha">Guntha</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="m2">Square metre</option><option value="ft2">Square foot</option><option value="acre">Acre</option><option value="ha" selected>Hectare</option><option value="guntha">Guntha</option></select></div></div>`, starter: `// How many square metre is one of them?
const UNITS = {
  m2: 1,
  ft2: 0.09290304,
  acre: 4046.8564224,
  ha: 10000,
  guntha: 101.17141056,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many square metre is one of them?
const UNITS = {
  m2: 1,
  ft2: 0.09290304,
  acre: 4046.8564224,
  ha: 10000,
  guntha: 101.17141056,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(2, 'acre', 'ha'), convert(1, 'ha', 'acre'), convert(7, 'm2', 'ha'), convert(0, 'acre', 'ha')]"]]},["[0.809371, 2.47105, 0.0007, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Land</h2>
<div class="row"><input id="value" type="number" step="any" value="2" aria-label="Value"><select id="from"><option value="m2">Square metre</option><option value="ft2">Square foot</option><option value="acre" selected>Acre</option><option value="ha">Hectare</option><option value="guntha">Guntha</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="m2">Square metre</option><option value="ft2">Square foot</option><option value="acre">Acre</option><option value="ha" selected>Hectare</option><option value="guntha">Guntha</option></select></div></div>`, starter: `// How many square metre is one of them?
const UNITS = {
  m2: 1,
  ft2: 0.09290304,
  acre: 4046.8564224,
  ha: 10000,
  guntha: 101.17141056,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many square metre is one of them?
const UNITS = {
  m2: 1,
  ft2: 0.09290304,
  acre: 4046.8564224,
  ha: 10000,
  guntha: 101.17141056,
};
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
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","m2"],["see","#result"]]},["\\"0.809371\\"","\\"4.85623\\"","\\"48562.3\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Land</h2>
<div class="row"><input id="value" type="number" step="any" value="2" aria-label="Value"><select id="from"><option value="m2">Square metre</option><option value="ft2">Square foot</option><option value="acre" selected>Acre</option><option value="ha">Hectare</option><option value="guntha">Guntha</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="m2">Square metre</option><option value="ft2">Square foot</option><option value="acre">Acre</option><option value="ha" selected>Hectare</option><option value="guntha">Guntha</option></select></div></div>`, starter: `// How many square metre is one of them?
const UNITS = {
  m2: 1,
  ft2: 0.09290304,
  acre: 4046.8564224,
  ha: 10000,
  guntha: 101.17141056,
};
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

// Step 3: write here`, solution: `// How many square metre is one of them?
const UNITS = {
  m2: 1,
  ft2: 0.09290304,
  acre: 4046.8564224,
  ha: 10000,
  guntha: 101.17141056,
};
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
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"ha\\", \\"acre\\", \\"4.94211\\"]"]);` } },
    { h: { en: 'Converter: Kitchen', hi: 'Converter: Kitchen' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Kitchen</h2>
<div class="row"><input id="value" type="number" step="any" value="3" aria-label="Value"><select id="from"><option value="ml">Millilitre</option><option value="tsp">Teaspoon</option><option value="tbsp">Tablespoon</option><option value="cup" selected>Cup</option><option value="l">Litre</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="ml" selected>Millilitre</option><option value="tsp">Teaspoon</option><option value="tbsp">Tablespoon</option><option value="cup">Cup</option><option value="l">Litre</option></select></div></div>`, starter: `// How many millilitre is one of them?
const UNITS = { ml: 1, tsp: 5, tbsp: 15, cup: 240, l: 1000 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many millilitre is one of them?
const UNITS = { ml: 1, tsp: 5, tbsp: 15, cup: 240, l: 1000 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(3, 'cup', 'ml'), convert(1, 'ml', 'cup'), convert(7, 'tsp', 'ml'), convert(0, 'cup', 'ml')]"]]},["[720, 0.00416667, 35, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Kitchen</h2>
<div class="row"><input id="value" type="number" step="any" value="3" aria-label="Value"><select id="from"><option value="ml">Millilitre</option><option value="tsp">Teaspoon</option><option value="tbsp">Tablespoon</option><option value="cup" selected>Cup</option><option value="l">Litre</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="ml" selected>Millilitre</option><option value="tsp">Teaspoon</option><option value="tbsp">Tablespoon</option><option value="cup">Cup</option><option value="l">Litre</option></select></div></div>`, starter: `// How many millilitre is one of them?
const UNITS = { ml: 1, tsp: 5, tbsp: 15, cup: 240, l: 1000 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many millilitre is one of them?
const UNITS = { ml: 1, tsp: 5, tbsp: 15, cup: 240, l: 1000 };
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
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","tsp"],["see","#result"]]},["\\"720\\"","\\"2880\\"","\\"576\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Kitchen</h2>
<div class="row"><input id="value" type="number" step="any" value="3" aria-label="Value"><select id="from"><option value="ml">Millilitre</option><option value="tsp">Teaspoon</option><option value="tbsp">Tablespoon</option><option value="cup" selected>Cup</option><option value="l">Litre</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="ml" selected>Millilitre</option><option value="tsp">Teaspoon</option><option value="tbsp">Tablespoon</option><option value="cup">Cup</option><option value="l">Litre</option></select></div></div>`, starter: `// How many millilitre is one of them?
const UNITS = { ml: 1, tsp: 5, tbsp: 15, cup: 240, l: 1000 };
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

// Step 3: write here`, solution: `// How many millilitre is one of them?
const UNITS = { ml: 1, tsp: 5, tbsp: 15, cup: 240, l: 1000 };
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
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"ml\\", \\"cup\\", \\"0.0125\\"]"]);` } },
    { h: { en: 'Converter: Speed', hi: 'Converter: Speed' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<div class="conv"><h2>Speed</h2>
<div class="row"><input id="value" type="number" step="any" value="100" aria-label="Value"><select id="from"><option value="ms">Metres per second</option><option value="kmh" selected>km per hour</option><option value="mph">Miles per hour</option><option value="kn">Knot</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="ms">Metres per second</option><option value="kmh">km per hour</option><option value="mph" selected>Miles per hour</option><option value="kn">Knot</option></select></div></div>`, starter: `// How many metres per second is one of them?
const UNITS = {
  ms: 1,
  kmh: 0.2777777777777778,
  mph: 0.44704,
  kn: 0.5144444444444445,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many metres per second is one of them?
const UNITS = {
  ms: 1,
  kmh: 0.2777777777777778,
  mph: 0.44704,
  kn: 0.5144444444444445,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(100, 'kmh', 'mph'), convert(1, 'mph', 'kmh'), convert(7, 'ms', 'mph'), convert(0, 'kmh', 'mph')]"]]},["[62.1371, 1.60934, 15.6586, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<div class="conv"><h2>Speed</h2>
<div class="row"><input id="value" type="number" step="any" value="100" aria-label="Value"><select id="from"><option value="ms">Metres per second</option><option value="kmh" selected>km per hour</option><option value="mph">Miles per hour</option><option value="kn">Knot</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="ms">Metres per second</option><option value="kmh">km per hour</option><option value="mph" selected>Miles per hour</option><option value="kn">Knot</option></select></div></div>`, starter: `// How many metres per second is one of them?
const UNITS = {
  ms: 1,
  kmh: 0.2777777777777778,
  mph: 0.44704,
  kn: 0.5144444444444445,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many metres per second is one of them?
const UNITS = {
  ms: 1,
  kmh: 0.2777777777777778,
  mph: 0.44704,
  kn: 0.5144444444444445,
};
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
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","ms"],["see","#result"]]},["\\"62.1371\\"","\\"7.45645\\"","\\"3.33333\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<div class="conv"><h2>Speed</h2>
<div class="row"><input id="value" type="number" step="any" value="100" aria-label="Value"><select id="from"><option value="ms">Metres per second</option><option value="kmh" selected>km per hour</option><option value="mph">Miles per hour</option><option value="kn">Knot</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="ms">Metres per second</option><option value="kmh">km per hour</option><option value="mph" selected>Miles per hour</option><option value="kn">Knot</option></select></div></div>`, starter: `// How many metres per second is one of them?
const UNITS = {
  ms: 1,
  kmh: 0.2777777777777778,
  mph: 0.44704,
  kn: 0.5144444444444445,
};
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

// Step 3: write here`, solution: `// How many metres per second is one of them?
const UNITS = {
  ms: 1,
  kmh: 0.2777777777777778,
  mph: 0.44704,
  kn: 0.5144444444444445,
};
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
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"mph\\", \\"kmh\\", \\"160.934\\"]"]);` } },
    { h: { en: 'Converter: Data', hi: 'Converter: Data' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Data</h2>
<div class="row"><input id="value" type="number" step="any" value="128" aria-label="Value"><select id="from"><option value="mb">Megabyte</option><option value="kb">Kilobyte</option><option value="gb" selected>Gigabyte</option><option value="tb">Terabyte</option><option value="mib">Mebibyte</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="mb" selected>Megabyte</option><option value="kb">Kilobyte</option><option value="gb">Gigabyte</option><option value="tb">Terabyte</option><option value="mib">Mebibyte</option></select></div></div>`, starter: `// How many megabyte is one of them?
const UNITS = { mb: 1, kb: 0.001, gb: 1000, tb: 1000000, mib: 1.048576 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many megabyte is one of them?
const UNITS = { mb: 1, kb: 0.001, gb: 1000, tb: 1000000, mib: 1.048576 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(128, 'gb', 'mb'), convert(1, 'mb', 'gb'), convert(7, 'kb', 'mb'), convert(0, 'gb', 'mb')]"]]},["[128000, 0.001, 0.007, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Data</h2>
<div class="row"><input id="value" type="number" step="any" value="128" aria-label="Value"><select id="from"><option value="mb">Megabyte</option><option value="kb">Kilobyte</option><option value="gb" selected>Gigabyte</option><option value="tb">Terabyte</option><option value="mib">Mebibyte</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="mb" selected>Megabyte</option><option value="kb">Kilobyte</option><option value="gb">Gigabyte</option><option value="tb">Terabyte</option><option value="mib">Mebibyte</option></select></div></div>`, starter: `// How many megabyte is one of them?
const UNITS = { mb: 1, kb: 0.001, gb: 1000, tb: 1000000, mib: 1.048576 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many megabyte is one of them?
const UNITS = { mb: 1, kb: 0.001, gb: 1000, tb: 1000000, mib: 1.048576 };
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
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","kb"],["see","#result"]]},["\\"128000\\"","\\"12000\\"","\\"12000000\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Data</h2>
<div class="row"><input id="value" type="number" step="any" value="128" aria-label="Value"><select id="from"><option value="mb">Megabyte</option><option value="kb">Kilobyte</option><option value="gb" selected>Gigabyte</option><option value="tb">Terabyte</option><option value="mib">Mebibyte</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="mb" selected>Megabyte</option><option value="kb">Kilobyte</option><option value="gb">Gigabyte</option><option value="tb">Terabyte</option><option value="mib">Mebibyte</option></select></div></div>`, starter: `// How many megabyte is one of them?
const UNITS = { mb: 1, kb: 0.001, gb: 1000, tb: 1000000, mib: 1.048576 };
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

// Step 3: write here`, solution: `// How many megabyte is one of them?
const UNITS = { mb: 1, kb: 0.001, gb: 1000, tb: 1000000, mib: 1.048576 };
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
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"mb\\", \\"gb\\", \\"0.128\\"]"]);` } },
  ],
};
