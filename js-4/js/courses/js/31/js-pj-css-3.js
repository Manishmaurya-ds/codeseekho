export default {
  id: 'js-pj-css-3',
  title: { en: 'CSS tools: text, layout and motion', hi: 'CSS ke tools: text, layout aur motion' },
  blocks: [
    { h: { en: 'Movement curve', hi: 'Motion curve' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ x1: 30, y1: 140, x2: 60, y2: 100, time: 700 }`: two lines: `transition: translate 700ms cubic-bezier(0.3, 1.4, 0.6, 1);` and `translate: 120px 0;` (the numbers divided by 100).', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ x1: 30, y1: 140, x2: 60, y2: 100, time: 700 }` ke liye: do lines: `transition: translate 700ms cubic-bezier(0.3, 1.4, 0.6, 1);` aur `translate: 120px 0;` (numbers 100 se divide).' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); border-radius: 50%; width: 70px; height: 70px; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>X1 <input type="range" name="x1" min="0" max="100" value="30"></label>
<label>Y1 <input type="range" name="y1" min="-50" max="150" value="140"></label>
<label>X2 <input type="range" name="x2" min="0" max="100" value="60"></label>
<label>Y2 <input type="range" name="y2" min="-50" max="150" value="100"></label>
<label>Time <input type="range" name="time" min="100" max="2000" value="700"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const p = [v.x1, v.y1, v.x2, v.y2].map((x) => x / 100).join(', ');
  return \`transition: translate \${v.time}ms cubic-bezier(\${p});\\ntranslate: 120px 0;\`;
}`, test: 'return jsx({"do":[["x","css({\\"x1\\":30,\\"y1\\":140,\\"x2\\":60,\\"y2\\":100,\\"time\\":700})"],["x","css({\\"x1\\":30,\\"y1\\":-20,\\"x2\\":60,\\"y2\\":100,\\"time\\":300})"]]},["\\"transition: translate 700ms cubic-bezier(0.3, 1.4, 0.6, 1);\\\\ntranslate: 120px 0;\\"","\\"transition: translate 300ms cubic-bezier(0.3, -0.2, 0.6, 1);\\\\ntranslate: 120px 0;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); border-radius: 50%; width: 70px; height: 70px; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>X1 <input type="range" name="x1" min="0" max="100" value="30"></label>
<label>Y1 <input type="range" name="y1" min="-50" max="150" value="140"></label>
<label>X2 <input type="range" name="x2" min="0" max="100" value="60"></label>
<label>Y2 <input type="range" name="y2" min="-50" max="150" value="100"></label>
<label>Time <input type="range" name="time" min="100" max="2000" value="700"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const p = [v.x1, v.y1, v.x2, v.y2].map((x) => x / 100).join(', ');
  return \`transition: translate \${v.time}ms cubic-bezier(\${p});\\ntranslate: 120px 0;\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const p = [v.x1, v.y1, v.x2, v.y2].map((x) => x / 100).join(', ');
  return \`transition: translate \${v.time}ms cubic-bezier(\${p});\\ntranslate: 120px 0;\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"y1\\"]","-20"],["input","[name=\\"time\\"]","300"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"transition: translate 700ms cubic-bezier(0.3, 1.4, 0.6, 1); translate: 120px 0;\\"","[\\"transition: translate 300ms cubic-bezier(0.3, -0.2, 0.6, 1); translate: 120px 0;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); border-radius: 50%; width: 70px; height: 70px; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>X1 <input type="range" name="x1" min="0" max="100" value="30"></label>
<label>Y1 <input type="range" name="y1" min="-50" max="150" value="140"></label>
<label>X2 <input type="range" name="x2" min="0" max="100" value="60"></label>
<label>Y2 <input type="range" name="y2" min="-50" max="150" value="100"></label>
<label>Time <input type="range" name="time" min="100" max="2000" value="700"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const p = [v.x1, v.y1, v.x2, v.y2].map((x) => x / 100).join(', ');
  return \`transition: translate \${v.time}ms cubic-bezier(\${p});\\ntranslate: 120px 0;\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const p = [v.x1, v.y1, v.x2, v.y2].map((x) => x / 100).join(', ');
  return \`transition: translate \${v.time}ms cubic-bezier(\${p});\\ntranslate: 120px 0;\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

$('#copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText($('#code').textContent);
  $('#copy').textContent = 'Copied!';
  setTimeout(() => {
    $('#copy').textContent = 'Copy CSS';
  }, 200);
});`, test: `return jsx({"do":[["x","(async () => { let got = ''; Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { got = t; } }, configurable: true }); document.querySelector('#copy').click(); await new Promise((r) => setTimeout(r, 60)); return [got === document.querySelector('#code').textContent, see('#copy')]; })()"],["wait","300"],["see","#copy"]]},["[true, \\"Copied!\\"]","\\"Copy CSS\\""]);` } },
    { h: { en: 'Fluid text size', hi: 'Fluid text size' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ min: 18, max: 48 }`: the size grows from `min` at 360 px width of the window to `max` at 1200 px. slope = `(max − min) / 840`; base = `min − slope × 360`: `font-size: clamp(18px, 5.14px + 3.57vw, 48px);` (base in px with two digits, slope × 100 with two digits).', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ min: 18, max: 48 }` ke liye: size window 360 px par `min` se 1200 px par `max` tak badhe. slope = `(max − min) / 840`; base = `min − slope × 360`: `font-size: clamp(18px, 5.14px + 3.57vw, 48px);` (base px do digits, slope × 100 do digits).' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; height: auto; color: var(--ink); font-weight: 700; }
  #box { display: grid; place-items: center; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box">Hello</div></div>
<form id="controls">
<label>Min <input type="range" name="min" min="12" max="30" value="18"></label>
<label>Max <input type="range" name="max" min="24" max="90" value="48"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const slope = (v.max - v.min) / 840;
  const base = v.min - slope * 360;
  return \`font-size: clamp(\${v.min}px, \${base.toFixed(2)}px + \${(slope * 100).toFixed(2)}vw, \${v.max}px);\`;
}`, test: 'return jsx({"do":[["x","css({\\"min\\":18,\\"max\\":48})"],["x","css({\\"min\\":16,\\"max\\":24})"]]},["\\"font-size: clamp(18px, 5.14px + 3.57vw, 48px);\\"","\\"font-size: clamp(16px, 12.57px + 0.95vw, 24px);\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; height: auto; color: var(--ink); font-weight: 700; }
  #box { display: grid; place-items: center; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box">Hello</div></div>
<form id="controls">
<label>Min <input type="range" name="min" min="12" max="30" value="18"></label>
<label>Max <input type="range" name="max" min="24" max="90" value="48"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const slope = (v.max - v.min) / 840;
  const base = v.min - slope * 360;
  return \`font-size: clamp(\${v.min}px, \${base.toFixed(2)}px + \${(slope * 100).toFixed(2)}vw, \${v.max}px);\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const slope = (v.max - v.min) / 840;
  const base = v.min - slope * 360;
  return \`font-size: clamp(\${v.min}px, \${base.toFixed(2)}px + \${(slope * 100).toFixed(2)}vw, \${v.max}px);\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"min\\"]","16"],["input","[name=\\"max\\"]","24"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"font-size: clamp(18px, 5.14px + 3.57vw, 48px);\\"","[\\"font-size: clamp(16px, 12.57px + 0.95vw, 24px);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** A link that keeps the values: with each change `location.hash` becomes `#` + the form as `URLSearchParams`; when the page opens with such a hash, the form is filled from it first.', hi: '**Step 3.** Link jo values rakhe: har change par `location.hash` = `#` + form `URLSearchParams` mein; page aise hash se khule toh pehle form usse bhare.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; height: auto; color: var(--ink); font-weight: 700; }
  #box { display: grid; place-items: center; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box">Hello</div></div>
<form id="controls">
<label>Min <input type="range" name="min" min="12" max="30" value="18"></label>
<label>Max <input type="range" name="max" min="24" max="90" value="48"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const slope = (v.max - v.min) / 840;
  const base = v.min - slope * 360;
  return \`font-size: clamp(\${v.min}px, \${base.toFixed(2)}px + \${(slope * 100).toFixed(2)}vw, \${v.max}px);\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const slope = (v.max - v.min) / 840;
  const base = v.min - slope * 360;
  return \`font-size: clamp(\${v.min}px, \${base.toFixed(2)}px + \${(slope * 100).toFixed(2)}vw, \${v.max}px);\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

function save() {
  location.hash = new URLSearchParams(new FormData($('#controls')));
}
function restore() {
  for (const [name, value] of new URLSearchParams(location.hash.slice(1))) {
    const field = $('#controls').elements[name];
    if (field) field.value = value;
  }
  update();
}
$('#controls').addEventListener('input', save);
restore();`, test: 'return jsx({"do":[["input","[name=\\"min\\"]","16"],["x","Object.fromEntries(new URLSearchParams(location.hash.slice(1)))"]]},[["{ min: \\"16\\", max: \\"48\\" }","{ max: \\"48\\", min: \\"16\\" }"]]);' } },
    { h: { en: 'Border from a gradient', hi: 'Gradient ka border' } },
    { result: 8 },
    { exercise: { task: { en: `**Step 1.** \`css(v)\` makes the CSS text from the values, for \`{ from: '#f43f5e', to: '#3b82f6', width: 6 }\`: two lines: \`border: 6px solid transparent;\` and \`background: linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(120deg, #f43f5e, #3b82f6) border-box;\`.`, hi: `**Step 1.** \`css(v)\` values se CSS text banaye, \`{ from: '#f43f5e', to: '#3b82f6', width: 6 }\` ke liye: do lines: \`border: 6px solid transparent;\` aur \`background: linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(120deg, #f43f5e, #3b82f6) border-box;\`.` }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 20px; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>From <input type="color" name="from" value="#f43f5e"></label>
<label>To <input type="color" name="to" value="#3b82f6"></label>
<label>Width <input type="range" name="width" min="1" max="20" value="6"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`border: \${v.width}px solid transparent;\\nbackground: linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(120deg, \${v.from}, \${v.to}) border-box;\`;
}`, test: 'return jsx({"do":[["x","css({\\"from\\":\\"#f43f5e\\",\\"to\\":\\"#3b82f6\\",\\"width\\":6})"],["x","css({\\"from\\":\\"#f43f5e\\",\\"to\\":\\"#22c55e\\",\\"width\\":2})"]]},["\\"border: 6px solid transparent;\\\\nbackground: linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(120deg, #f43f5e, #3b82f6) border-box;\\"","\\"border: 2px solid transparent;\\\\nbackground: linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(120deg, #f43f5e, #22c55e) border-box;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 20px; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>From <input type="color" name="from" value="#f43f5e"></label>
<label>To <input type="color" name="to" value="#3b82f6"></label>
<label>Width <input type="range" name="width" min="1" max="20" value="6"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`border: \${v.width}px solid transparent;\\nbackground: linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(120deg, \${v.from}, \${v.to}) border-box;\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`border: \${v.width}px solid transparent;\\nbackground: linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(120deg, \${v.from}, \${v.to}) border-box;\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"width\\"]","2"],["input","[name=\\"to\\"]","#22c55e"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"border: 6px solid transparent; background: linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(120deg, #f43f5e, #3b82f6) border-box;\\"","[\\"border: 2px solid transparent; background: linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(120deg, #f43f5e, #22c55e) border-box;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 20px; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>From <input type="color" name="from" value="#f43f5e"></label>
<label>To <input type="color" name="to" value="#3b82f6"></label>
<label>Width <input type="range" name="width" min="1" max="20" value="6"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`border: \${v.width}px solid transparent;\\nbackground: linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(120deg, \${v.from}, \${v.to}) border-box;\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`border: \${v.width}px solid transparent;\\nbackground: linear-gradient(var(--card), var(--card)) padding-box, linear-gradient(120deg, \${v.from}, \${v.to}) border-box;\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

$('#copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText($('#code').textContent);
  $('#copy').textContent = 'Copied!';
  setTimeout(() => {
    $('#copy').textContent = 'Copy CSS';
  }, 200);
});`, test: `return jsx({"do":[["x","(async () => { let got = ''; Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { got = t; } }, configurable: true }); document.querySelector('#copy').click(); await new Promise((r) => setTimeout(r, 60)); return [got === document.querySelector('#code').textContent, see('#copy')]; })()"],["wait","300"],["see","#copy"]]},["[true, \\"Copied!\\"]","\\"Copy CSS\\""]);` } },
    { h: { en: 'Triangle maker', hi: 'Triangle banane ka tool' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** \`css(v)\` makes the CSS text from the values, for \`{ side: 'up', size: 60, color: '#e11d48' }\`: the old trick with borders: three transparent sides… for \`up\`: \`border: 60px solid transparent;\`, \`border-top: 0;\`, \`border-bottom-color: #e11d48;\`. The side it points to is 0, the opposite one coloured. Three lines.`, hi: `**Step 1.** \`css(v)\` values se CSS text banaye, \`{ side: 'up', size: 60, color: '#e11d48' }\` ke liye: borders ka purana trick; \`up\`: \`border: 60px solid transparent;\`, \`border-top: 0;\`, \`border-bottom-color: #e11d48;\`. Jis taraf ishaara wo 0, ulti rangi. Teen lines.` }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; width: 0; height: 0; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>Side <select name="side"><option>up</option><option>down</option><option>left</option><option>right</option></select></label>
<label>Size <input type="range" name="size" min="10" max="90" value="60"></label>
<label>Color <input type="color" name="color" value="#e11d48"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const here = { up: 'top', down: 'bottom', left: 'left', right: 'right' };
  const there = { up: 'bottom', down: 'top', left: 'right', right: 'left' };
  return [
    \`border: \${v.size}px solid transparent;\`,
    \`border-\${here[v.side]}: 0;\`,
    \`border-\${there[v.side]}-color: \${v.color};\`,
  ].join('\\n');
}`, test: 'return jsx({"do":[["x","css({\\"side\\":\\"up\\",\\"size\\":60,\\"color\\":\\"#e11d48\\"})"],["x","css({\\"side\\":\\"left\\",\\"size\\":60,\\"color\\":\\"#e11d48\\"})"],["x","css({\\"side\\":\\"down\\",\\"size\\":20,\\"color\\":\\"#e11d48\\"})"]]},["\\"border: 60px solid transparent;\\\\nborder-top: 0;\\\\nborder-bottom-color: #e11d48;\\"","\\"border: 60px solid transparent;\\\\nborder-left: 0;\\\\nborder-right-color: #e11d48;\\"","\\"border: 20px solid transparent;\\\\nborder-bottom: 0;\\\\nborder-top-color: #e11d48;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; width: 0; height: 0; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>Side <select name="side"><option>up</option><option>down</option><option>left</option><option>right</option></select></label>
<label>Size <input type="range" name="size" min="10" max="90" value="60"></label>
<label>Color <input type="color" name="color" value="#e11d48"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const here = { up: 'top', down: 'bottom', left: 'left', right: 'right' };
  const there = { up: 'bottom', down: 'top', left: 'right', right: 'left' };
  return [
    \`border: \${v.size}px solid transparent;\`,
    \`border-\${here[v.side]}: 0;\`,
    \`border-\${there[v.side]}-color: \${v.color};\`,
  ].join('\\n');
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const here = { up: 'top', down: 'bottom', left: 'left', right: 'right' };
  const there = { up: 'bottom', down: 'top', left: 'right', right: 'left' };
  return [
    \`border: \${v.size}px solid transparent;\`,
    \`border-\${here[v.side]}: 0;\`,
    \`border-\${there[v.side]}-color: \${v.color};\`,
  ].join('\\n');
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"side\\"]","left"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"border: 60px solid transparent; border-top: 0; border-bottom-color: #e11d48;\\"","[\\"border: 60px solid transparent; border-left: 0; border-right-color: #e11d48;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; width: 0; height: 0; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>Side <select name="side"><option>up</option><option>down</option><option>left</option><option>right</option></select></label>
<label>Size <input type="range" name="size" min="10" max="90" value="60"></label>
<label>Color <input type="color" name="color" value="#e11d48"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const here = { up: 'top', down: 'bottom', left: 'left', right: 'right' };
  const there = { up: 'bottom', down: 'top', left: 'right', right: 'left' };
  return [
    \`border: \${v.size}px solid transparent;\`,
    \`border-\${here[v.side]}: 0;\`,
    \`border-\${there[v.side]}-color: \${v.color};\`,
  ].join('\\n');
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const here = { up: 'top', down: 'bottom', left: 'left', right: 'right' };
  const there = { up: 'bottom', down: 'top', left: 'right', right: 'left' };
  return [
    \`border: \${v.size}px solid transparent;\`,
    \`border-\${here[v.side]}: 0;\`,
    \`border-\${there[v.side]}-color: \${v.color};\`,
  ].join('\\n');
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

$('#copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText($('#code').textContent);
  $('#copy').textContent = 'Copied!';
  setTimeout(() => {
    $('#copy').textContent = 'Copy CSS';
  }, 200);
});`, test: `return jsx({"do":[["x","(async () => { let got = ''; Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { got = t; } }, configurable: true }); document.querySelector('#copy').click(); await new Promise((r) => setTimeout(r, 60)); return [got === document.querySelector('#code').textContent, see('#copy')]; })()"],["wait","300"],["see","#copy"]]},["[true, \\"Copied!\\"]","\\"Copy CSS\\""]);` } },
    { h: { en: 'Colour palette', hi: 'Rang palette' } },
    { result: 14 },
    { exercise: { task: { en: `**Step 1.** \`css(v)\` makes the CSS text from the values, for \`{ hue: 210, kind: 'calm' }\`: five colours as one gradient with hard edges: hues hue + 0, s, 2 s, 3 s, 4 s (s = 12 calm, 30 fresh, 72 strong; mod 360), \`hsl(h 70% 55%)\`: \`background: linear-gradient(90deg, C0 0 20%, C1 0 40%, C2 0 60%, C3 0 80%, C4 0);\`.`, hi: `**Step 1.** \`css(v)\` values se CSS text banaye, \`{ hue: 210, kind: 'calm' }\` ke liye: paanch rang ek gradient mein, sakht kinare: hues hue + 0, s, 2 s, 3 s, 4 s (s = 12 calm, 30 fresh, 72 strong; mod 360), \`hsl(h 70% 55%)\`: \`background: linear-gradient(90deg, C0 0 20%, C1 0 40%, C2 0 60%, C3 0 80%, C4 0);\`.` }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; display: flex; border-radius: 16px; overflow: hidden; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>Hue <input type="range" name="hue" min="0" max="360" value="210"></label>
<label>Kind <select name="kind"><option>calm</option><option>fresh</option><option>strong</option></select></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const s = { calm: 12, fresh: 30, strong: 72 }[v.kind];
  const parts = [0, 1, 2, 3, 4].map(
    (i) =>
      \`hsl(\${(v.hue + i * s) % 360} 70% 55%) 0\${i < 4 ? \` \${(i + 1) * 20}%\` : ''}\`,
  );
  return \`background: linear-gradient(90deg, \${parts.join(', ')});\`;
}`, test: 'return jsx({"do":[["x","css({\\"hue\\":210,\\"kind\\":\\"calm\\"})"],["x","css({\\"hue\\":210,\\"kind\\":\\"strong\\"})"],["x","css({\\"hue\\":330,\\"kind\\":\\"fresh\\"})"]]},["\\"background: linear-gradient(90deg, hsl(210 70% 55%) 0 20%, hsl(222 70% 55%) 0 40%, hsl(234 70% 55%) 0 60%, hsl(246 70% 55%) 0 80%, hsl(258 70% 55%) 0);\\"","\\"background: linear-gradient(90deg, hsl(210 70% 55%) 0 20%, hsl(282 70% 55%) 0 40%, hsl(354 70% 55%) 0 60%, hsl(66 70% 55%) 0 80%, hsl(138 70% 55%) 0);\\"","\\"background: linear-gradient(90deg, hsl(330 70% 55%) 0 20%, hsl(0 70% 55%) 0 40%, hsl(30 70% 55%) 0 60%, hsl(60 70% 55%) 0 80%, hsl(90 70% 55%) 0);\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; display: flex; border-radius: 16px; overflow: hidden; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>Hue <input type="range" name="hue" min="0" max="360" value="210"></label>
<label>Kind <select name="kind"><option>calm</option><option>fresh</option><option>strong</option></select></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const s = { calm: 12, fresh: 30, strong: 72 }[v.kind];
  const parts = [0, 1, 2, 3, 4].map(
    (i) =>
      \`hsl(\${(v.hue + i * s) % 360} 70% 55%) 0\${i < 4 ? \` \${(i + 1) * 20}%\` : ''}\`,
  );
  return \`background: linear-gradient(90deg, \${parts.join(', ')});\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const s = { calm: 12, fresh: 30, strong: 72 }[v.kind];
  const parts = [0, 1, 2, 3, 4].map(
    (i) =>
      \`hsl(\${(v.hue + i * s) % 360} 70% 55%) 0\${i < 4 ? \` \${(i + 1) * 20}%\` : ''}\`,
  );
  return \`background: linear-gradient(90deg, \${parts.join(', ')});\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"kind\\"]","strong"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"background: linear-gradient(90deg, hsl(210 70% 55%) 0 20%, hsl(222 70% 55%) 0 40%, hsl(234 70% 55%) 0 60%, hsl(246 70% 55%) 0 80%, hsl(258 70% 55%) 0);\\"","[\\"background: linear-gradient(90deg, hsl(210 70% 55%) 0 20%, hsl(282 70% 55%) 0 40%, hsl(354 70% 55%) 0 60%, hsl(66 70% 55%) 0 80%, hsl(138 70% 55%) 0);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** A link that keeps the values: with each change `location.hash` becomes `#` + the form as `URLSearchParams`; when the page opens with such a hash, the form is filled from it first.', hi: '**Step 3.** Link jo values rakhe: har change par `location.hash` = `#` + form `URLSearchParams` mein; page aise hash se khule toh pehle form usse bhare.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; display: flex; border-radius: 16px; overflow: hidden; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"></div></div>
<form id="controls">
<label>Hue <input type="range" name="hue" min="0" max="360" value="210"></label>
<label>Kind <select name="kind"><option>calm</option><option>fresh</option><option>strong</option></select></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const s = { calm: 12, fresh: 30, strong: 72 }[v.kind];
  const parts = [0, 1, 2, 3, 4].map(
    (i) =>
      \`hsl(\${(v.hue + i * s) % 360} 70% 55%) 0\${i < 4 ? \` \${(i + 1) * 20}%\` : ''}\`,
  );
  return \`background: linear-gradient(90deg, \${parts.join(', ')});\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const s = { calm: 12, fresh: 30, strong: 72 }[v.kind];
  const parts = [0, 1, 2, 3, 4].map(
    (i) =>
      \`hsl(\${(v.hue + i * s) % 360} 70% 55%) 0\${i < 4 ? \` \${(i + 1) * 20}%\` : ''}\`,
  );
  return \`background: linear-gradient(90deg, \${parts.join(', ')});\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

function save() {
  location.hash = new URLSearchParams(new FormData($('#controls')));
}
function restore() {
  for (const [name, value] of new URLSearchParams(location.hash.slice(1))) {
    const field = $('#controls').elements[name];
    if (field) field.value = value;
  }
  update();
}
$('#controls').addEventListener('input', save);
restore();`, test: 'return jsx({"do":[["input","[name=\\"kind\\"]","strong"],["x","Object.fromEntries(new URLSearchParams(location.hash.slice(1)))"]]},["{ hue: \\"210\\", kind: \\"strong\\" }"]);' } },
    { h: { en: 'Grid maker', hi: 'Grid banane ka tool' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ cols: 3, rows: 2, gap: 10 }`: `display: grid;`, `grid-template-columns: repeat(3, 1fr);`, `grid-template-rows: repeat(2, 1fr);`, `gap: 10px;`: four lines.', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ cols: 3, rows: 2, gap: 10 }` ke liye: `display: grid;`, `grid-template-columns: repeat(3, 1fr);`, `grid-template-rows: repeat(2, 1fr);`, `gap: 10px;`: chaar lines.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--card); padding: 12px; box-sizing: border-box; }
  #box { width: 90%; height: 180px; background: var(--bg); border-radius: 12px; }
  #box i { display: grid; place-items: center; min-width: 40px; min-height: 34px; border-radius: 8px; background: var(--accent); color: var(--on); font-style: normal; font-weight: 700; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div></div>
<form id="controls">
<label>Cols <input type="range" name="cols" min="1" max="6" value="3"></label>
<label>Rows <input type="range" name="rows" min="1" max="5" value="2"></label>
<label>Gap <input type="range" name="gap" min="0" max="30" value="10"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    'display: grid;',
    \`grid-template-columns: repeat(\${v.cols}, 1fr);\`,
    \`grid-template-rows: repeat(\${v.rows}, 1fr);\`,
    \`gap: \${v.gap}px;\`,
  ].join('\\n');
}`, test: 'return jsx({"do":[["x","css({\\"cols\\":3,\\"rows\\":2,\\"gap\\":10})"],["x","css({\\"cols\\":4,\\"rows\\":2,\\"gap\\":0})"]]},["\\"display: grid;\\\\ngrid-template-columns: repeat(3, 1fr);\\\\ngrid-template-rows: repeat(2, 1fr);\\\\ngap: 10px;\\"","\\"display: grid;\\\\ngrid-template-columns: repeat(4, 1fr);\\\\ngrid-template-rows: repeat(2, 1fr);\\\\ngap: 0px;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--card); padding: 12px; box-sizing: border-box; }
  #box { width: 90%; height: 180px; background: var(--bg); border-radius: 12px; }
  #box i { display: grid; place-items: center; min-width: 40px; min-height: 34px; border-radius: 8px; background: var(--accent); color: var(--on); font-style: normal; font-weight: 700; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div></div>
<form id="controls">
<label>Cols <input type="range" name="cols" min="1" max="6" value="3"></label>
<label>Rows <input type="range" name="rows" min="1" max="5" value="2"></label>
<label>Gap <input type="range" name="gap" min="0" max="30" value="10"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    'display: grid;',
    \`grid-template-columns: repeat(\${v.cols}, 1fr);\`,
    \`grid-template-rows: repeat(\${v.rows}, 1fr);\`,
    \`gap: \${v.gap}px;\`,
  ].join('\\n');
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    'display: grid;',
    \`grid-template-columns: repeat(\${v.cols}, 1fr);\`,
    \`grid-template-rows: repeat(\${v.rows}, 1fr);\`,
    \`gap: \${v.gap}px;\`,
  ].join('\\n');
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"cols\\"]","4"],["input","[name=\\"gap\\"]","0"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(2, 1fr); gap: 10px;\\"","[\\"display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(2, 1fr); gap: 0px;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--card); padding: 12px; box-sizing: border-box; }
  #box { width: 90%; height: 180px; background: var(--bg); border-radius: 12px; }
  #box i { display: grid; place-items: center; min-width: 40px; min-height: 34px; border-radius: 8px; background: var(--accent); color: var(--on); font-style: normal; font-weight: 700; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div></div>
<form id="controls">
<label>Cols <input type="range" name="cols" min="1" max="6" value="3"></label>
<label>Rows <input type="range" name="rows" min="1" max="5" value="2"></label>
<label>Gap <input type="range" name="gap" min="0" max="30" value="10"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    'display: grid;',
    \`grid-template-columns: repeat(\${v.cols}, 1fr);\`,
    \`grid-template-rows: repeat(\${v.rows}, 1fr);\`,
    \`gap: \${v.gap}px;\`,
  ].join('\\n');
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    'display: grid;',
    \`grid-template-columns: repeat(\${v.cols}, 1fr);\`,
    \`grid-template-rows: repeat(\${v.rows}, 1fr);\`,
    \`gap: \${v.gap}px;\`,
  ].join('\\n');
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

$('#copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText($('#code').textContent);
  $('#copy').textContent = 'Copied!';
  setTimeout(() => {
    $('#copy').textContent = 'Copy CSS';
  }, 200);
});`, test: `return jsx({"do":[["x","(async () => { let got = ''; Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { got = t; } }, configurable: true }); document.querySelector('#copy').click(); await new Promise((r) => setTimeout(r, 60)); return [got === document.querySelector('#code').textContent, see('#copy')]; })()"],["wait","300"],["see","#copy"]]},["[true, \\"Copied!\\"]","\\"Copy CSS\\""]);` } },
    { h: { en: 'Flex playground', hi: 'Flex playground' } },
    { result: 20 },
    { exercise: { task: { en: `**Step 1.** \`css(v)\` makes the CSS text from the values, for \`{ direction: 'row', main: 'start', cross: 'stretch', gap: 10 }\`: five lines: \`display: flex;\`, \`flex-direction: row;\`, \`justify-content: start;\`, \`align-items: stretch;\`, \`gap: 10px;\`.`, hi: `**Step 1.** \`css(v)\` values se CSS text banaye, \`{ direction: 'row', main: 'start', cross: 'stretch', gap: 10 }\` ke liye: paanch lines: \`display: flex;\`, \`flex-direction: row;\`, \`justify-content: start;\`, \`align-items: stretch;\`, \`gap: 10px;\`.` }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--card); padding: 10px; box-sizing: border-box; }
  #box { width: 90%; height: 180px; background: var(--bg); border-radius: 12px; }
  #box i { display: grid; place-items: center; min-width: 40px; min-height: 34px; border-radius: 8px; background: var(--accent); color: var(--on); font-style: normal; font-weight: 700; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"><i>1</i><i>2</i><i>3</i></div></div>
<form id="controls">
<label>Direction <select name="direction"><option>row</option><option>column</option></select></label>
<label>Main <select name="main"><option>start</option><option>center</option><option>end</option><option>space-between</option></select></label>
<label>Cross <select name="cross"><option>stretch</option><option>start</option><option>center</option><option>end</option></select></label>
<label>Gap <input type="range" name="gap" min="0" max="40" value="10"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    'display: flex;',
    \`flex-direction: \${v.direction};\`,
    \`justify-content: \${v.main};\`,
    \`align-items: \${v.cross};\`,
    \`gap: \${v.gap}px;\`,
  ].join('\\n');
}`, test: 'return jsx({"do":[["x","css({\\"direction\\":\\"row\\",\\"main\\":\\"start\\",\\"cross\\":\\"stretch\\",\\"gap\\":10})"],["x","css({\\"direction\\":\\"column\\",\\"main\\":\\"start\\",\\"cross\\":\\"center\\",\\"gap\\":10})"]]},["\\"display: flex;\\\\nflex-direction: row;\\\\njustify-content: start;\\\\nalign-items: stretch;\\\\ngap: 10px;\\"","\\"display: flex;\\\\nflex-direction: column;\\\\njustify-content: start;\\\\nalign-items: center;\\\\ngap: 10px;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--card); padding: 10px; box-sizing: border-box; }
  #box { width: 90%; height: 180px; background: var(--bg); border-radius: 12px; }
  #box i { display: grid; place-items: center; min-width: 40px; min-height: 34px; border-radius: 8px; background: var(--accent); color: var(--on); font-style: normal; font-weight: 700; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"><i>1</i><i>2</i><i>3</i></div></div>
<form id="controls">
<label>Direction <select name="direction"><option>row</option><option>column</option></select></label>
<label>Main <select name="main"><option>start</option><option>center</option><option>end</option><option>space-between</option></select></label>
<label>Cross <select name="cross"><option>stretch</option><option>start</option><option>center</option><option>end</option></select></label>
<label>Gap <input type="range" name="gap" min="0" max="40" value="10"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    'display: flex;',
    \`flex-direction: \${v.direction};\`,
    \`justify-content: \${v.main};\`,
    \`align-items: \${v.cross};\`,
    \`gap: \${v.gap}px;\`,
  ].join('\\n');
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    'display: flex;',
    \`flex-direction: \${v.direction};\`,
    \`justify-content: \${v.main};\`,
    \`align-items: \${v.cross};\`,
    \`gap: \${v.gap}px;\`,
  ].join('\\n');
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"direction\\"]","column"],["input","[name=\\"cross\\"]","center"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"display: flex; flex-direction: row; justify-content: start; align-items: stretch; gap: 10px;\\"","[\\"display: flex; flex-direction: column; justify-content: start; align-items: center; gap: 10px;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--card); padding: 10px; box-sizing: border-box; }
  #box { width: 90%; height: 180px; background: var(--bg); border-radius: 12px; }
  #box i { display: grid; place-items: center; min-width: 40px; min-height: 34px; border-radius: 8px; background: var(--accent); color: var(--on); font-style: normal; font-weight: 700; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box"><i>1</i><i>2</i><i>3</i></div></div>
<form id="controls">
<label>Direction <select name="direction"><option>row</option><option>column</option></select></label>
<label>Main <select name="main"><option>start</option><option>center</option><option>end</option><option>space-between</option></select></label>
<label>Cross <select name="cross"><option>stretch</option><option>start</option><option>center</option><option>end</option></select></label>
<label>Gap <input type="range" name="gap" min="0" max="40" value="10"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    'display: flex;',
    \`flex-direction: \${v.direction};\`,
    \`justify-content: \${v.main};\`,
    \`align-items: \${v.cross};\`,
    \`gap: \${v.gap}px;\`,
  ].join('\\n');
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    'display: flex;',
    \`flex-direction: \${v.direction};\`,
    \`justify-content: \${v.main};\`,
    \`align-items: \${v.cross};\`,
    \`gap: \${v.gap}px;\`,
  ].join('\\n');
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, /^-?\\d+$/.test(x) ? Number(x) : x]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

$('#copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText($('#code').textContent);
  $('#copy').textContent = 'Copied!';
  setTimeout(() => {
    $('#copy').textContent = 'Copy CSS';
  }, 200);
});`, test: `return jsx({"do":[["x","(async () => { let got = ''; Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t) => { got = t; } }, configurable: true }); document.querySelector('#copy').click(); await new Promise((r) => setTimeout(r, 60)); return [got === document.querySelector('#code').textContent, see('#copy')]; })()"],["wait","300"],["see","#copy"]]},["[true, \\"Copied!\\"]","\\"Copy CSS\\""]);` } },
    { h: { en: 'Ticket shape', hi: 'Ticket ka shape' } },
    { result: 23 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ hole: 16 }`: two half holes left and right: `mask: radial-gradient(circle 16px at 0 50%, #0000 98%, #000) 0 / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 50%, #0000 98%, #000) 100% / 51% 100% no-repeat;`.', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ hole: 16 }` ke liye: baayein aur daayein aadhe chhed: `mask: radial-gradient(circle 16px at 0 50%, #0000 98%, #000) 0 / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 50%, #0000 98%, #000) 100% / 51% 100% no-repeat;`.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: linear-gradient(120deg, #f59e0b, #ef4444); color: white; }
  #box { display: grid; place-items: center; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box">Hello</div></div>
<form id="controls">
<label>Hole <input type="range" name="hole" min="4" max="40" value="16"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const side = (at) =>
    \`radial-gradient(circle \${v.hole}px at \${at} 50%, #0000 98%, #000) \${at} / 51% 100% no-repeat\`;
  return \`mask: \${side('0')}, \${side('100%')};\`;
}`, test: 'return jsx({"do":[["x","css({\\"hole\\":16})"],["x","css({\\"hole\\":30})"]]},["\\"mask: radial-gradient(circle 16px at 0 50%, #0000 98%, #000) 0 / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 50%, #0000 98%, #000) 100% / 51% 100% no-repeat;\\"","\\"mask: radial-gradient(circle 30px at 0 50%, #0000 98%, #000) 0 / 51% 100% no-repeat, radial-gradient(circle 30px at 100% 50%, #0000 98%, #000) 100% / 51% 100% no-repeat;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: linear-gradient(120deg, #f59e0b, #ef4444); color: white; }
  #box { display: grid; place-items: center; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box">Hello</div></div>
<form id="controls">
<label>Hole <input type="range" name="hole" min="4" max="40" value="16"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const side = (at) =>
    \`radial-gradient(circle \${v.hole}px at \${at} 50%, #0000 98%, #000) \${at} / 51% 100% no-repeat\`;
  return \`mask: \${side('0')}, \${side('100%')};\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const side = (at) =>
    \`radial-gradient(circle \${v.hole}px at \${at} 50%, #0000 98%, #000) \${at} / 51% 100% no-repeat\`;
  return \`mask: \${side('0')}, \${side('100%')};\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"hole\\"]","30"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"mask: radial-gradient(circle 16px at 0 50%, #0000 98%, #000) 0 / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 50%, #0000 98%, #000) 100% / 51% 100% no-repeat;\\"","[\\"mask: radial-gradient(circle 30px at 0 50%, #0000 98%, #000) 0 / 51% 100% no-repeat, radial-gradient(circle 30px at 100% 50%, #0000 98%, #000) 100% / 51% 100% no-repeat;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** A link that keeps the values: with each change `location.hash` becomes `#` + the form as `URLSearchParams`; when the page opens with such a hash, the form is filled from it first.', hi: '**Step 3.** Link jo values rakhe: har change par `location.hash` = `#` + form `URLSearchParams` mein; page aise hash se khule toh pehle form usse bhare.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: linear-gradient(120deg, #f59e0b, #ef4444); color: white; }
  #box { display: grid; place-items: center; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box">Hello</div></div>
<form id="controls">
<label>Hole <input type="range" name="hole" min="4" max="40" value="16"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const side = (at) =>
    \`radial-gradient(circle \${v.hole}px at \${at} 50%, #0000 98%, #000) \${at} / 51% 100% no-repeat\`;
  return \`mask: \${side('0')}, \${side('100%')};\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const side = (at) =>
    \`radial-gradient(circle \${v.hole}px at \${at} 50%, #0000 98%, #000) \${at} / 51% 100% no-repeat\`;
  return \`mask: \${side('0')}, \${side('100%')};\`;
}

function update() {
  const data = new FormData($('#controls'));
  const v = Object.fromEntries(
    [...data].map(([name, x]) => [name, Number(x)]),
  );
  $('#code').textContent = css(v);
  $('#box').style.cssText = css(v);
}
$('#controls').addEventListener('input', update);
update();

function save() {
  location.hash = new URLSearchParams(new FormData($('#controls')));
}
function restore() {
  for (const [name, value] of new URLSearchParams(location.hash.slice(1))) {
    const field = $('#controls').elements[name];
    if (field) field.value = value;
  }
  update();
}
$('#controls').addEventListener('input', save);
restore();`, test: 'return jsx({"do":[["input","[name=\\"hole\\"]","30"],["x","Object.fromEntries(new URLSearchParams(location.hash.slice(1)))"]]},["{ hole: \\"30\\" }"]);' } },
  ],
};
