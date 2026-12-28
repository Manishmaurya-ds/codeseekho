export default {
  id: 'js-pj-conv-3',
  title: { en: 'Converters: more', hi: 'Converters: aur' },
  blocks: [
    { h: { en: 'Converter: Screen sizes', hi: 'Converter: Screen size' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Screen sizes</h2>
<div class="row"><input id="value" type="number" step="any" value="24" aria-label="Value"><select id="from"><option value="px" selected>Pixel</option><option value="rem">Rem</option><option value="pt">Point</option><option value="in">Inch</option><option value="cm">Centimetre</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="px">Pixel</option><option value="rem" selected>Rem</option><option value="pt">Point</option><option value="in">Inch</option><option value="cm">Centimetre</option></select></div></div>`, starter: `// How many pixel is one of them?
const UNITS = {
  px: 1,
  rem: 16,
  pt: 1.3333333333333333,
  in: 96,
  cm: 37.79527559055118,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many pixel is one of them?
const UNITS = {
  px: 1,
  rem: 16,
  pt: 1.3333333333333333,
  in: 96,
  cm: 37.79527559055118,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(24, 'px', 'rem'), convert(1, 'rem', 'px'), convert(7, 'pt', 'rem'), convert(0, 'px', 'rem')]"]]},["[1.5, 16, 0.583333, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Screen sizes</h2>
<div class="row"><input id="value" type="number" step="any" value="24" aria-label="Value"><select id="from"><option value="px" selected>Pixel</option><option value="rem">Rem</option><option value="pt">Point</option><option value="in">Inch</option><option value="cm">Centimetre</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="px">Pixel</option><option value="rem" selected>Rem</option><option value="pt">Point</option><option value="in">Inch</option><option value="cm">Centimetre</option></select></div></div>`, starter: `// How many pixel is one of them?
const UNITS = {
  px: 1,
  rem: 16,
  pt: 1.3333333333333333,
  in: 96,
  cm: 37.79527559055118,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many pixel is one of them?
const UNITS = {
  px: 1,
  rem: 16,
  pt: 1.3333333333333333,
  in: 96,
  cm: 37.79527559055118,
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
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","pt"],["see","#result"]]},["\\"1.5\\"","\\"0.75\\"","\\"9\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Screen sizes</h2>
<div class="row"><input id="value" type="number" step="any" value="24" aria-label="Value"><select id="from"><option value="px" selected>Pixel</option><option value="rem">Rem</option><option value="pt">Point</option><option value="in">Inch</option><option value="cm">Centimetre</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="px">Pixel</option><option value="rem" selected>Rem</option><option value="pt">Point</option><option value="in">Inch</option><option value="cm">Centimetre</option></select></div></div>`, starter: `// How many pixel is one of them?
const UNITS = {
  px: 1,
  rem: 16,
  pt: 1.3333333333333333,
  in: 96,
  cm: 37.79527559055118,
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

// Step 3: write here`, solution: `// How many pixel is one of them?
const UNITS = {
  px: 1,
  rem: 16,
  pt: 1.3333333333333333,
  in: 96,
  cm: 37.79527559055118,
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
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"rem\\", \\"px\\", \\"384\\"]"]);` } },
    { h: { en: 'Converter: Paper money', hi: 'Converter: Paise ka hisaab' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<div class="conv"><h2>Paper money</h2>
<div class="row"><input id="value" type="number" step="any" value="5000" aria-label="Value"><select id="from"><option value="inr" selected>Rupee</option><option value="usd">Dollar</option><option value="eur">Euro</option><option value="gbp">Pound</option><option value="jpy">Yen</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="inr">Rupee</option><option value="usd" selected>Dollar</option><option value="eur">Euro</option><option value="gbp">Pound</option><option value="jpy">Yen</option></select></div></div>`, starter: `// How many rupee is one of them?
const UNITS = { inr: 1, usd: 88.5, eur: 98, gbp: 112, jpy: 0.58 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many rupee is one of them?
const UNITS = { inr: 1, usd: 88.5, eur: 98, gbp: 112, jpy: 0.58 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(5000, 'inr', 'usd'), convert(1, 'usd', 'inr'), convert(7, 'eur', 'usd'), convert(0, 'inr', 'usd')]"]]},["[56.4972, 88.5, 7.75141, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<div class="conv"><h2>Paper money</h2>
<div class="row"><input id="value" type="number" step="any" value="5000" aria-label="Value"><select id="from"><option value="inr" selected>Rupee</option><option value="usd">Dollar</option><option value="eur">Euro</option><option value="gbp">Pound</option><option value="jpy">Yen</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="inr">Rupee</option><option value="usd" selected>Dollar</option><option value="eur">Euro</option><option value="gbp">Pound</option><option value="jpy">Yen</option></select></div></div>`, starter: `// How many rupee is one of them?
const UNITS = { inr: 1, usd: 88.5, eur: 98, gbp: 112, jpy: 0.58 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many rupee is one of them?
const UNITS = { inr: 1, usd: 88.5, eur: 98, gbp: 112, jpy: 0.58 };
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
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","eur"],["see","#result"]]},["\\"56.4972\\"","\\"0.135593\\"","\\"0.122449\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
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
<div class="conv"><h2>Paper money</h2>
<div class="row"><input id="value" type="number" step="any" value="5000" aria-label="Value"><select id="from"><option value="inr" selected>Rupee</option><option value="usd">Dollar</option><option value="eur">Euro</option><option value="gbp">Pound</option><option value="jpy">Yen</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="inr">Rupee</option><option value="usd" selected>Dollar</option><option value="eur">Euro</option><option value="gbp">Pound</option><option value="jpy">Yen</option></select></div></div>`, starter: `// How many rupee is one of them?
const UNITS = { inr: 1, usd: 88.5, eur: 98, gbp: 112, jpy: 0.58 };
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

// Step 3: write here`, solution: `// How many rupee is one of them?
const UNITS = { inr: 1, usd: 88.5, eur: 98, gbp: 112, jpy: 0.58 };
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
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"usd\\", \\"inr\\", \\"442500\\"]"]);` } },
    { h: { en: 'Converter: Volume', hi: 'Converter: Volume' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<div class="conv"><h2>Volume</h2>
<div class="row"><input id="value" type="number" step="any" value="40" aria-label="Value"><select id="from"><option value="l" selected>Litre</option><option value="ml">Millilitre</option><option value="m3">Cubic metre</option><option value="gal">Gallon</option><option value="pint">Pint</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="l">Litre</option><option value="ml">Millilitre</option><option value="m3">Cubic metre</option><option value="gal" selected>Gallon</option><option value="pint">Pint</option></select></div></div>`, starter: `// How many litre is one of them?
const UNITS = {
  l: 1,
  ml: 0.001,
  m3: 1000,
  gal: 3.785411784,
  pint: 0.473176473,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many litre is one of them?
const UNITS = {
  l: 1,
  ml: 0.001,
  m3: 1000,
  gal: 3.785411784,
  pint: 0.473176473,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(40, 'l', 'gal'), convert(1, 'gal', 'l'), convert(7, 'ml', 'gal'), convert(0, 'l', 'gal')]"]]},["[10.5669, 3.78541, 0.0018492, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<div class="conv"><h2>Volume</h2>
<div class="row"><input id="value" type="number" step="any" value="40" aria-label="Value"><select id="from"><option value="l" selected>Litre</option><option value="ml">Millilitre</option><option value="m3">Cubic metre</option><option value="gal">Gallon</option><option value="pint">Pint</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="l">Litre</option><option value="ml">Millilitre</option><option value="m3">Cubic metre</option><option value="gal" selected>Gallon</option><option value="pint">Pint</option></select></div></div>`, starter: `// How many litre is one of them?
const UNITS = {
  l: 1,
  ml: 0.001,
  m3: 1000,
  gal: 3.785411784,
  pint: 0.473176473,
};
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many litre is one of them?
const UNITS = {
  l: 1,
  ml: 0.001,
  m3: 1000,
  gal: 3.785411784,
  pint: 0.473176473,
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
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","ml"],["see","#result"]]},["\\"10.5669\\"","\\"3.17006\\"","\\"12000\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<div class="conv"><h2>Volume</h2>
<div class="row"><input id="value" type="number" step="any" value="40" aria-label="Value"><select id="from"><option value="l" selected>Litre</option><option value="ml">Millilitre</option><option value="m3">Cubic metre</option><option value="gal">Gallon</option><option value="pint">Pint</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="l">Litre</option><option value="ml">Millilitre</option><option value="m3">Cubic metre</option><option value="gal" selected>Gallon</option><option value="pint">Pint</option></select></div></div>`, starter: `// How many litre is one of them?
const UNITS = {
  l: 1,
  ml: 0.001,
  m3: 1000,
  gal: 3.785411784,
  pint: 0.473176473,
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

// Step 3: write here`, solution: `// How many litre is one of them?
const UNITS = {
  l: 1,
  ml: 0.001,
  m3: 1000,
  gal: 3.785411784,
  pint: 0.473176473,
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
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"gal\\", \\"l\\", \\"151.416\\"]"]);` } },
    { h: { en: 'Converter: Typing speed', hi: 'Converter: Typing speed' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** Write `convert(value, from, to)`: first into the basic unit (`× UNITS[from]`), then into the wanted one (`/ UNITS[to]`). Round to 6 significant digits with `Number(x.toPrecision(6))`.', hi: '**Step 1.** `convert(value, from, to)` likho: pehle basic unit mein (`× UNITS[from]`), phir chahiye wale mein (`/ UNITS[to]`). `Number(x.toPrecision(6))` se 6 digits tak round.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Typing speed</h2>
<div class="row"><input id="value" type="number" step="any" value="45" aria-label="Value"><select id="from"><option value="wpm" selected>Words per minute</option><option value="cpm">Characters per minute</option><option value="cps">Characters per second</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="wpm">Words per minute</option><option value="cpm" selected>Characters per minute</option><option value="cps">Characters per second</option></select></div></div>`, starter: `// How many words per minute is one of them?
const UNITS = { wpm: 1, cpm: 0.2, cps: 12 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

// Step 1: write here`, solution: `// How many words per minute is one of them?
const UNITS = { wpm: 1, cpm: 0.2, cps: 12 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}`, test: `return jsx({"do":[["x","[convert(45, 'wpm', 'cpm'), convert(1, 'cpm', 'wpm'), convert(7, 'cps', 'cpm'), convert(0, 'wpm', 'cpm')]"]]},["[225, 0.2, 420, 0]"]);` } },
    { exercise: { task: { en: '**Step 2.** Write `show()`: reads the three fields and writes the result into `#result`. Call it at the start and with every `input` on the page.', hi: '**Step 2.** `show()` likho: teeno fields padhe aur result `#result` mein likhe. Shuru mein aur page ke har `input` par bulao.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Typing speed</h2>
<div class="row"><input id="value" type="number" step="any" value="45" aria-label="Value"><select id="from"><option value="wpm" selected>Words per minute</option><option value="cpm">Characters per minute</option><option value="cps">Characters per second</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="wpm">Words per minute</option><option value="cpm" selected>Characters per minute</option><option value="cps">Characters per second</option></select></div></div>`, starter: `// How many words per minute is one of them?
const UNITS = { wpm: 1, cpm: 0.2, cps: 12 };
const [value, from, to, result] = ['#value', '#from', '#to', '#result'].map(
  (s) => document.querySelector(s),
);

function convert(value, from, to) {
  return Number(((value * UNITS[from]) / UNITS[to]).toPrecision(6));
}

// Step 2: write here`, solution: `// How many words per minute is one of them?
const UNITS = { wpm: 1, cpm: 0.2, cps: 12 };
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
show();`, test: 'return jsx({"do":[["see","#result"],["input","#value","12"],["see","#result"],["pick","#to","cps"],["see","#result"]]},["\\"225\\"","\\"60\\"","\\"1\\""]);' } },
    { exercise: { task: { en: '**Step 3.** The button `#swap` exchanges the two units and shows the new result.', hi: '**Step 3.** Button `#swap` dono units badle aur naya result dikhaye.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<div class="conv"><h2>Typing speed</h2>
<div class="row"><input id="value" type="number" step="any" value="45" aria-label="Value"><select id="from"><option value="wpm" selected>Words per minute</option><option value="cpm">Characters per minute</option><option value="cps">Characters per second</option></select></div>
<button id="swap" aria-label="Swap">⇅</button>
<div class="row out"><output id="result">–</output><select id="to"><option value="wpm">Words per minute</option><option value="cpm" selected>Characters per minute</option><option value="cps">Characters per second</option></select></div></div>`, starter: `// How many words per minute is one of them?
const UNITS = { wpm: 1, cpm: 0.2, cps: 12 };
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

// Step 3: write here`, solution: `// How many words per minute is one of them?
const UNITS = { wpm: 1, cpm: 0.2, cps: 12 };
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
});`, test: `return jsx({"do":[["click","#swap"],["x","[document.querySelector('#from').value, document.querySelector('#to').value, see('#result')]"]]},["[\\"cpm\\", \\"wpm\\", \\"9\\"]"]);` } },
    { h: { en: 'Converter: Temperature', hi: 'Converter: Temperature' } },
    { result: 13 },
    { exercise: { task: { en: '**Step 1.** Write `fromCelsius(x)`: `{ f, k, feel }` with `f = x × 9 / 5 + 32`, `k = x + 273.15` (both with `round`), and `feel`: below 10 `cold`, below 25 `pleasant`, otherwise `hot`.', hi: '**Step 1.** `fromCelsius(x)` likho: `{ f, k, feel }`, `f = x × 9 / 5 + 32`, `k = x + 273.15` (dono `round`), `feel`: 10 se kam `cold`, 25 se kam `pleasant`, warna `hot`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .temp { max-width: 320px; margin: auto; } .temp h2 { margin: 0 0 14px; } .temp label { display: grid; grid-template-columns: 1fr 120px; align-items: center; padding: 14px 16px; margin-bottom: 10px; border-radius: 14px; background: var(--card); } .temp input { width: 100%; box-sizing: border-box; border: 0; background: none; text-align: right; font-size: 24px; font-weight: 700; } #feel { padding: 14px 16px; border-radius: 14px; background: var(--accent); color: var(--on); font-weight: 600; }
}
</style>
<div class="temp"><h2>Temperature</h2><label>Celsius <input id="c" type="number" step="any" value="25"></label><label>Fahrenheit <input id="f" type="number" step="any"></label><label>Kelvin <input id="k" type="number" step="any"></label><p id="feel"></p></div>`, starter: `const [c, f, k] = ['#c', '#f', '#k'].map((s) => document.querySelector(s));
const round = (x) => Math.round(x * 100) / 100;

// Step 1: write here`, solution: `const [c, f, k] = ['#c', '#f', '#k'].map((s) => document.querySelector(s));
const round = (x) => Math.round(x * 100) / 100;

function fromCelsius(x) {
  return {
    f: round((x * 9) / 5 + 32),
    k: round(x + 273.15),
    feel: x < 10 ? 'cold' : x < 25 ? 'pleasant' : 'hot',
  };
}`, test: 'return jsx({"do":[["x","[fromCelsius(0), fromCelsius(24.9), fromCelsius(36.6)]"]]},[["[{ f: 32, k: 273.15, feel: \\"cold\\" }, { f: 76.82, k: 298.05, feel: \\"pleasant\\" }, { f: 97.88, k: 309.75, feel: \\"hot\\" }]","[{ f: 32, feel: \\"cold\\", k: 273.15 }, { f: 76.82, feel: \\"pleasant\\", k: 298.05 }, { f: 97.88, feel: \\"hot\\", k: 309.75 }]"]]);' } },
    { exercise: { task: { en: '**Step 2.** All three fields can be typed into: whichever changes, the **other two** and `#feel` follow (never overwrite the field somebody is typing in). At the start, Celsius counts.', hi: '**Step 2.** Teeno fields mein likh sakte ho: jo badle, **baaki do** aur `#feel` badlein (jisme likh rahe ho use kabhi mat badlo). Shuru mein Celsius.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .temp { max-width: 320px; margin: auto; } .temp h2 { margin: 0 0 14px; } .temp label { display: grid; grid-template-columns: 1fr 120px; align-items: center; padding: 14px 16px; margin-bottom: 10px; border-radius: 14px; background: var(--card); } .temp input { width: 100%; box-sizing: border-box; border: 0; background: none; text-align: right; font-size: 24px; font-weight: 700; } #feel { padding: 14px 16px; border-radius: 14px; background: var(--accent); color: var(--on); font-weight: 600; }
}
</style>
<div class="temp"><h2>Temperature</h2><label>Celsius <input id="c" type="number" step="any" value="25"></label><label>Fahrenheit <input id="f" type="number" step="any"></label><label>Kelvin <input id="k" type="number" step="any"></label><p id="feel"></p></div>`, starter: `const [c, f, k] = ['#c', '#f', '#k'].map((s) => document.querySelector(s));
const round = (x) => Math.round(x * 100) / 100;

function fromCelsius(x) {
  return {
    f: round((x * 9) / 5 + 32),
    k: round(x + 273.15),
    feel: x < 10 ? 'cold' : x < 25 ? 'pleasant' : 'hot',
  };
}

// Step 2: write here`, solution: `const [c, f, k] = ['#c', '#f', '#k'].map((s) => document.querySelector(s));
const round = (x) => Math.round(x * 100) / 100;

function fromCelsius(x) {
  return {
    f: round((x * 9) / 5 + 32),
    k: round(x + 273.15),
    feel: x < 10 ? 'cold' : x < 25 ? 'pleasant' : 'hot',
  };
}

function update(source, celsius) {
  const now = fromCelsius(celsius);
  if (source !== c) c.value = round(celsius);
  if (source !== f) f.value = now.f;
  if (source !== k) k.value = now.k;
  document.querySelector('#feel').textContent = now.feel;
}
c.addEventListener('input', () => update(c, Number(c.value)));
f.addEventListener('input', () =>
  update(f, ((Number(f.value) - 32) * 5) / 9),
);
k.addEventListener('input', () => update(k, Number(k.value) - 273.15));
update(c, Number(c.value));`, test: `return jsx({"do":[["x","[see('#f'), see('#k'), see('#feel')]"],["input","#f","32"],["x","[see('#c'), see('#f'), see('#k'), see('#feel')]"],["input","#k","300"],["x","[see('#c'), see('#f'), see('#feel')]"]]},["[\\"77\\", \\"298.15\\", \\"hot\\"]","[\\"0\\", \\"32\\", \\"273.15\\", \\"cold\\"]","[\\"26.85\\", \\"80.33\\", \\"hot\\"]"]);` } },
  ],
};
