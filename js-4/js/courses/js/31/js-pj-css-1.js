export default {
  id: 'js-pj-css-1',
  title: { en: 'CSS tools: shadows, colours and shapes', hi: 'CSS ke tools: shadows, rang aur shapes' },
  blocks: [
    { en: 'JavaScript writes CSS: controls on the left, the result at once, the code to copy. Designers use such tools every day.', hi: 'JavaScript CSS likhta hai: controls, turant result, code copy karne ko. Designers roz aise tools use karte hain.' },
    { h: { en: 'Shadow maker', hi: 'Shadow banane ka tool' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ x: 8, y: 14, blur: 30, alpha: 35 }`: `box-shadow: 8px 14px 30px rgb(0 0 0 / 35%);`.', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ x: 8, y: 14, blur: 30, alpha: 35 }` ke liye: `box-shadow: 8px 14px 30px rgb(0 0 0 / 35%);`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); }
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
<label>X <input type="range" name="x" min="0" max="40" value="8"></label>
<label>Y <input type="range" name="y" min="0" max="40" value="14"></label>
<label>Blur <input type="range" name="blur" min="0" max="80" value="30"></label>
<label>Alpha <input type="range" name="alpha" min="0" max="100" value="35"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`box-shadow: \${v.x}px \${v.y}px \${v.blur}px rgb(0 0 0 / \${v.alpha}%);\`;
}`, test: 'return jsx({"do":[["x","css({\\"x\\":8,\\"y\\":14,\\"blur\\":30,\\"alpha\\":35})"],["x","css({\\"x\\":0,\\"y\\":14,\\"blur\\":60,\\"alpha\\":35})"]]},["\\"box-shadow: 8px 14px 30px rgb(0 0 0 / 35%);\\"","\\"box-shadow: 0px 14px 60px rgb(0 0 0 / 35%);\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); }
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
<label>X <input type="range" name="x" min="0" max="40" value="8"></label>
<label>Y <input type="range" name="y" min="0" max="40" value="14"></label>
<label>Blur <input type="range" name="blur" min="0" max="80" value="30"></label>
<label>Alpha <input type="range" name="alpha" min="0" max="100" value="35"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`box-shadow: \${v.x}px \${v.y}px \${v.blur}px rgb(0 0 0 / \${v.alpha}%);\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`box-shadow: \${v.x}px \${v.y}px \${v.blur}px rgb(0 0 0 / \${v.alpha}%);\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"x\\"]","0"],["input","[name=\\"blur\\"]","60"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"box-shadow: 8px 14px 30px rgb(0 0 0 / 35%);\\"","[\\"box-shadow: 0px 14px 60px rgb(0 0 0 / 35%);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); }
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
<label>X <input type="range" name="x" min="0" max="40" value="8"></label>
<label>Y <input type="range" name="y" min="0" max="40" value="14"></label>
<label>Blur <input type="range" name="blur" min="0" max="80" value="30"></label>
<label>Alpha <input type="range" name="alpha" min="0" max="100" value="35"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`box-shadow: \${v.x}px \${v.y}px \${v.blur}px rgb(0 0 0 / \${v.alpha}%);\`;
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
  return \`box-shadow: \${v.x}px \${v.y}px \${v.blur}px rgb(0 0 0 / \${v.alpha}%);\`;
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
    { h: { en: 'Gradient maker', hi: 'Gradient banane ka tool' } },
    { result: 5 },
    { exercise: { task: { en: `**Step 1.** \`css(v)\` makes the CSS text from the values, for \`{ from: '#ff7a59', to: '#7c3aed', angle: 135 }\`: \`background: linear-gradient(135deg, #ff7a59, #7c3aed);\`.`, hi: `**Step 1.** \`css(v)\` values se CSS text banaye, \`{ from: '#ff7a59', to: '#7c3aed', angle: 135 }\` ke liye: \`background: linear-gradient(135deg, #ff7a59, #7c3aed);\`.` }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; }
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
<label>From <input type="color" name="from" value="#ff7a59"></label>
<label>To <input type="color" name="to" value="#7c3aed"></label>
<label>Angle <input type="range" name="angle" min="0" max="360" value="135"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: linear-gradient(\${v.angle}deg, \${v.from}, \${v.to});\`;
}`, test: 'return jsx({"do":[["x","css({\\"from\\":\\"#ff7a59\\",\\"to\\":\\"#7c3aed\\",\\"angle\\":135})"],["x","css({\\"from\\":\\"#ff7a59\\",\\"to\\":\\"#00aa88\\",\\"angle\\":90})"]]},["\\"background: linear-gradient(135deg, #ff7a59, #7c3aed);\\"","\\"background: linear-gradient(90deg, #ff7a59, #00aa88);\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; }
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
<label>From <input type="color" name="from" value="#ff7a59"></label>
<label>To <input type="color" name="to" value="#7c3aed"></label>
<label>Angle <input type="range" name="angle" min="0" max="360" value="135"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: linear-gradient(\${v.angle}deg, \${v.from}, \${v.to});\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: linear-gradient(\${v.angle}deg, \${v.from}, \${v.to});\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"angle\\"]","90"],["input","[name=\\"to\\"]","#00aa88"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"background: linear-gradient(135deg, #ff7a59, #7c3aed);\\"","[\\"background: linear-gradient(90deg, #ff7a59, #00aa88);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; }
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
<label>From <input type="color" name="from" value="#ff7a59"></label>
<label>To <input type="color" name="to" value="#7c3aed"></label>
<label>Angle <input type="range" name="angle" min="0" max="360" value="135"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: linear-gradient(\${v.angle}deg, \${v.from}, \${v.to});\`;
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
  return \`background: linear-gradient(\${v.angle}deg, \${v.from}, \${v.to});\`;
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
    { h: { en: 'Rounded corners', hi: 'Gol kone' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ a: 30, b: 60, c: 12, d: 44 }`: `border-radius: 30px 60px 12px 44px;`; if all four are the same, only one: `border-radius: 20px;`.', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ a: 30, b: 60, c: 12, d: 44 }` ke liye: `border-radius: 30px 60px 12px 44px;`; chaaron same toh ek hi: `border-radius: 20px;`.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); }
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
<label>A <input type="range" name="a" min="0" max="70" value="30"></label>
<label>B <input type="range" name="b" min="0" max="70" value="60"></label>
<label>C <input type="range" name="c" min="0" max="70" value="12"></label>
<label>D <input type="range" name="d" min="0" max="70" value="44"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const list = [v.a, v.b, v.c, v.d];
  const short = new Set(list).size === 1 ? [v.a] : list;
  return \`border-radius: \${short.map((x) => \`\${x}px\`).join(' ')};\`;
}`, test: 'return jsx({"do":[["x","css({\\"a\\":30,\\"b\\":60,\\"c\\":12,\\"d\\":44})"],["x","css({\\"a\\":20,\\"b\\":20,\\"c\\":20,\\"d\\":20})"],["x","css({\\"a\\":0,\\"b\\":60,\\"c\\":12,\\"d\\":44})"]]},["\\"border-radius: 30px 60px 12px 44px;\\"","\\"border-radius: 20px;\\"","\\"border-radius: 0px 60px 12px 44px;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); }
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
<label>A <input type="range" name="a" min="0" max="70" value="30"></label>
<label>B <input type="range" name="b" min="0" max="70" value="60"></label>
<label>C <input type="range" name="c" min="0" max="70" value="12"></label>
<label>D <input type="range" name="d" min="0" max="70" value="44"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const list = [v.a, v.b, v.c, v.d];
  const short = new Set(list).size === 1 ? [v.a] : list;
  return \`border-radius: \${short.map((x) => \`\${x}px\`).join(' ')};\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const list = [v.a, v.b, v.c, v.d];
  const short = new Set(list).size === 1 ? [v.a] : list;
  return \`border-radius: \${short.map((x) => \`\${x}px\`).join(' ')};\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"a\\"]","20"],["input","[name=\\"b\\"]","20"],["input","[name=\\"c\\"]","20"],["input","[name=\\"d\\"]","20"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"border-radius: 30px 60px 12px 44px;\\"","[\\"border-radius: 20px;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** A link that keeps the values: with each change `location.hash` becomes `#` + the form as `URLSearchParams`; when the page opens with such a hash, the form is filled from it first.', hi: '**Step 3.** Link jo values rakhe: har change par `location.hash` = `#` + form `URLSearchParams` mein; page aise hash se khule toh pehle form usse bhare.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); }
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
<label>A <input type="range" name="a" min="0" max="70" value="30"></label>
<label>B <input type="range" name="b" min="0" max="70" value="60"></label>
<label>C <input type="range" name="c" min="0" max="70" value="12"></label>
<label>D <input type="range" name="d" min="0" max="70" value="44"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const list = [v.a, v.b, v.c, v.d];
  const short = new Set(list).size === 1 ? [v.a] : list;
  return \`border-radius: \${short.map((x) => \`\${x}px\`).join(' ')};\`;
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
  const list = [v.a, v.b, v.c, v.d];
  const short = new Set(list).size === 1 ? [v.a] : list;
  return \`border-radius: \${short.map((x) => \`\${x}px\`).join(' ')};\`;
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
restore();`, test: 'return jsx({"do":[["input","[name=\\"a\\"]","20"],["x","Object.fromEntries(new URLSearchParams(location.hash.slice(1)))"]]},["{ a: \\"20\\", b: \\"60\\", c: \\"12\\", d: \\"44\\" }"]);' } },
    { h: { en: 'Blob maker', hi: 'Blob banane ka tool' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ a: 30, b: 60, c: 70, d: 40 }`: a blob needs eight numbers: `border-radius: A% (100−A)% (100−B)% B% / C% D% (100−D)% (100−C)%;`.', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ a: 30, b: 60, c: 70, d: 40 }` ke liye: blob ko aath numbers: `border-radius: A% (100−A)% (100−B)% B% / C% D% (100−D)% (100−C)%;`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: linear-gradient(140deg, var(--accent), #ffb347); }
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
<label>A <input type="range" name="a" min="20" max="80" value="30"></label>
<label>B <input type="range" name="b" min="20" max="80" value="60"></label>
<label>C <input type="range" name="c" min="20" max="80" value="70"></label>
<label>D <input type="range" name="d" min="20" max="80" value="40"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const p = (...n) => n.map((x) => \`\${x}%\`).join(' ');
  return \`border-radius: \${p(v.a, 100 - v.a, 100 - v.b, v.b)} / \${p(v.c, v.d, 100 - v.d, 100 - v.c)};\`;
}`, test: 'return jsx({"do":[["x","css({\\"a\\":30,\\"b\\":60,\\"c\\":70,\\"d\\":40})"],["x","css({\\"a\\":50,\\"b\\":60,\\"c\\":70,\\"d\\":25})"]]},["\\"border-radius: 30% 70% 40% 60% / 70% 40% 60% 30%;\\"","\\"border-radius: 50% 50% 40% 60% / 70% 25% 75% 30%;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: linear-gradient(140deg, var(--accent), #ffb347); }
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
<label>A <input type="range" name="a" min="20" max="80" value="30"></label>
<label>B <input type="range" name="b" min="20" max="80" value="60"></label>
<label>C <input type="range" name="c" min="20" max="80" value="70"></label>
<label>D <input type="range" name="d" min="20" max="80" value="40"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const p = (...n) => n.map((x) => \`\${x}%\`).join(' ');
  return \`border-radius: \${p(v.a, 100 - v.a, 100 - v.b, v.b)} / \${p(v.c, v.d, 100 - v.d, 100 - v.c)};\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const p = (...n) => n.map((x) => \`\${x}%\`).join(' ');
  return \`border-radius: \${p(v.a, 100 - v.a, 100 - v.b, v.b)} / \${p(v.c, v.d, 100 - v.d, 100 - v.c)};\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"a\\"]","50"],["input","[name=\\"d\\"]","25"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"border-radius: 30% 70% 40% 60% / 70% 40% 60% 30%;\\"","[\\"border-radius: 50% 50% 40% 60% / 70% 25% 75% 30%;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: linear-gradient(140deg, var(--accent), #ffb347); }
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
<label>A <input type="range" name="a" min="20" max="80" value="30"></label>
<label>B <input type="range" name="b" min="20" max="80" value="60"></label>
<label>C <input type="range" name="c" min="20" max="80" value="70"></label>
<label>D <input type="range" name="d" min="20" max="80" value="40"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const p = (...n) => n.map((x) => \`\${x}%\`).join(' ');
  return \`border-radius: \${p(v.a, 100 - v.a, 100 - v.b, v.b)} / \${p(v.c, v.d, 100 - v.d, 100 - v.c)};\`;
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
  const p = (...n) => n.map((x) => \`\${x}%\`).join(' ');
  return \`border-radius: \${p(v.a, 100 - v.a, 100 - v.b, v.b)} / \${p(v.c, v.d, 100 - v.d, 100 - v.c)};\`;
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
    { h: { en: 'Glass card', hi: 'Kaanch ka card' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ blur: 14, white: 22, border: 40 }`: three lines: `backdrop-filter: blur(14px);`, `background: rgb(255 255 255 / 22%);`, `border: 1px solid rgb(255 255 255 / 40%);` (joined with a line break).', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ blur: 14, white: 22, border: 40 }` ke liye: teen lines: `backdrop-filter: blur(14px);`, `background: rgb(255 255 255 / 22%);`, `border: 1px solid rgb(255 255 255 / 40%);` (nayi line se jude).' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: radial-gradient(circle at 25% 30%, #fde047 0 16%, transparent 17%), radial-gradient(circle at 75% 70%, #22d3ee 0 20%, transparent 21%), linear-gradient(135deg, #7c3aed, #db2777); overflow: hidden; }
  #box { width: 180px; height: 130px; color: white; border-radius: 20px; }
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
<label>Blur <input type="range" name="blur" min="0" max="30" value="14"></label>
<label>White <input type="range" name="white" min="0" max="60" value="22"></label>
<label>Border <input type="range" name="border" min="0" max="80" value="40"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    \`backdrop-filter: blur(\${v.blur}px);\`,
    \`background: rgb(255 255 255 / \${v.white}%);\`,
    \`border: 1px solid rgb(255 255 255 / \${v.border}%);\`,
  ].join('\\n');
}`, test: 'return jsx({"do":[["x","css({\\"blur\\":14,\\"white\\":22,\\"border\\":40})"],["x","css({\\"blur\\":4,\\"white\\":50,\\"border\\":40})"]]},["\\"backdrop-filter: blur(14px);\\\\nbackground: rgb(255 255 255 / 22%);\\\\nborder: 1px solid rgb(255 255 255 / 40%);\\"","\\"backdrop-filter: blur(4px);\\\\nbackground: rgb(255 255 255 / 50%);\\\\nborder: 1px solid rgb(255 255 255 / 40%);\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: radial-gradient(circle at 25% 30%, #fde047 0 16%, transparent 17%), radial-gradient(circle at 75% 70%, #22d3ee 0 20%, transparent 21%), linear-gradient(135deg, #7c3aed, #db2777); overflow: hidden; }
  #box { width: 180px; height: 130px; color: white; border-radius: 20px; }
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
<label>Blur <input type="range" name="blur" min="0" max="30" value="14"></label>
<label>White <input type="range" name="white" min="0" max="60" value="22"></label>
<label>Border <input type="range" name="border" min="0" max="80" value="40"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    \`backdrop-filter: blur(\${v.blur}px);\`,
    \`background: rgb(255 255 255 / \${v.white}%);\`,
    \`border: 1px solid rgb(255 255 255 / \${v.border}%);\`,
  ].join('\\n');
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    \`backdrop-filter: blur(\${v.blur}px);\`,
    \`background: rgb(255 255 255 / \${v.white}%);\`,
    \`border: 1px solid rgb(255 255 255 / \${v.border}%);\`,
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"blur\\"]","4"],["input","[name=\\"white\\"]","50"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"backdrop-filter: blur(14px); background: rgb(255 255 255 / 22%); border: 1px solid rgb(255 255 255 / 40%);\\"","[\\"backdrop-filter: blur(4px); background: rgb(255 255 255 / 50%); border: 1px solid rgb(255 255 255 / 40%);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: radial-gradient(circle at 25% 30%, #fde047 0 16%, transparent 17%), radial-gradient(circle at 75% 70%, #22d3ee 0 20%, transparent 21%), linear-gradient(135deg, #7c3aed, #db2777); overflow: hidden; }
  #box { width: 180px; height: 130px; color: white; border-radius: 20px; }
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
<label>Blur <input type="range" name="blur" min="0" max="30" value="14"></label>
<label>White <input type="range" name="white" min="0" max="60" value="22"></label>
<label>Border <input type="range" name="border" min="0" max="80" value="40"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    \`backdrop-filter: blur(\${v.blur}px);\`,
    \`background: rgb(255 255 255 / \${v.white}%);\`,
    \`border: 1px solid rgb(255 255 255 / \${v.border}%);\`,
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
    \`backdrop-filter: blur(\${v.blur}px);\`,
    \`background: rgb(255 255 255 / \${v.white}%);\`,
    \`border: 1px solid rgb(255 255 255 / \${v.border}%);\`,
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
    { h: { en: 'Soft buttons', hi: 'Narm buttons' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ tone: 228, size: 12 }`: light and dark shadow in one: `background: rgb(228 228 228);` and `box-shadow: 12px 12px 24px rgb(194 194 194), -12px -12px 24px rgb(255 255 255);`: blur = 2 × size, dark = 85 %, light = 115 % of the tone (rounded, at most 255); two lines.', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ tone: 228, size: 12 }` ke liye: halki aur gehri shadow ek mein: `background: rgb(228 228 228);` aur `box-shadow: 12px 12px 24px rgb(194 194 194), -12px -12px 24px rgb(255 255 255);`: blur = 2 × size, gehra = tone ka 85 %, halka = 115 % (rounded, max 255); do lines.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: rgb(228 228 228); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 26px; }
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
<label>Tone <input type="range" name="tone" min="200" max="245" value="228"></label>
<label>Size <input type="range" name="size" min="2" max="24" value="12"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const grey = (k) => {
    const x = Math.min(255, Math.round(v.tone * k));
    return \`rgb(\${x} \${x} \${x})\`;
  };
  const s = v.size;
  return \`background: \${grey(1)};\\nbox-shadow: \${s}px \${s}px \${2 * s}px \${grey(0.85)}, -\${s}px -\${s}px \${2 * s}px \${grey(1.15)};\`;
}`, test: 'return jsx({"do":[["x","css({\\"tone\\":228,\\"size\\":12})"],["x","css({\\"tone\\":210,\\"size\\":6})"]]},["\\"background: rgb(228 228 228);\\\\nbox-shadow: 12px 12px 24px rgb(194 194 194), -12px -12px 24px rgb(255 255 255);\\"","\\"background: rgb(210 210 210);\\\\nbox-shadow: 6px 6px 12px rgb(179 179 179), -6px -6px 12px rgb(241 241 241);\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: rgb(228 228 228); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 26px; }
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
<label>Tone <input type="range" name="tone" min="200" max="245" value="228"></label>
<label>Size <input type="range" name="size" min="2" max="24" value="12"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const grey = (k) => {
    const x = Math.min(255, Math.round(v.tone * k));
    return \`rgb(\${x} \${x} \${x})\`;
  };
  const s = v.size;
  return \`background: \${grey(1)};\\nbox-shadow: \${s}px \${s}px \${2 * s}px \${grey(0.85)}, -\${s}px -\${s}px \${2 * s}px \${grey(1.15)};\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const grey = (k) => {
    const x = Math.min(255, Math.round(v.tone * k));
    return \`rgb(\${x} \${x} \${x})\`;
  };
  const s = v.size;
  return \`background: \${grey(1)};\\nbox-shadow: \${s}px \${s}px \${2 * s}px \${grey(0.85)}, -\${s}px -\${s}px \${2 * s}px \${grey(1.15)};\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"tone\\"]","210"],["input","[name=\\"size\\"]","6"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"background: rgb(228 228 228); box-shadow: 12px 12px 24px rgb(194 194 194), -12px -12px 24px rgb(255 255 255);\\"","[\\"background: rgb(210 210 210); box-shadow: 6px 6px 12px rgb(179 179 179), -6px -6px 12px rgb(241 241 241);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** A link that keeps the values: with each change `location.hash` becomes `#` + the form as `URLSearchParams`; when the page opens with such a hash, the form is filled from it first.', hi: '**Step 3.** Link jo values rakhe: har change par `location.hash` = `#` + form `URLSearchParams` mein; page aise hash se khule toh pehle form usse bhare.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: rgb(228 228 228); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 26px; }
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
<label>Tone <input type="range" name="tone" min="200" max="245" value="228"></label>
<label>Size <input type="range" name="size" min="2" max="24" value="12"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const grey = (k) => {
    const x = Math.min(255, Math.round(v.tone * k));
    return \`rgb(\${x} \${x} \${x})\`;
  };
  const s = v.size;
  return \`background: \${grey(1)};\\nbox-shadow: \${s}px \${s}px \${2 * s}px \${grey(0.85)}, -\${s}px -\${s}px \${2 * s}px \${grey(1.15)};\`;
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
  const grey = (k) => {
    const x = Math.min(255, Math.round(v.tone * k));
    return \`rgb(\${x} \${x} \${x})\`;
  };
  const s = v.size;
  return \`background: \${grey(1)};\\nbox-shadow: \${s}px \${s}px \${2 * s}px \${grey(0.85)}, -\${s}px -\${s}px \${2 * s}px \${grey(1.15)};\`;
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
restore();`, test: 'return jsx({"do":[["input","[name=\\"tone\\"]","210"],["x","Object.fromEntries(new URLSearchParams(location.hash.slice(1)))"]]},[["{ tone: \\"210\\", size: \\"12\\" }","{ size: \\"12\\", tone: \\"210\\" }"]]);' } },
    { h: { en: 'Text shadow maker', hi: 'Text shadow' } },
    { result: 20 },
    { exercise: { task: { en: `**Step 1.** \`css(v)\` makes the CSS text from the values, for \`{ depth: 7, color: '#c2410c' }\`: a 3-D text: \`text-shadow: 1px 1px #c2410c, 2px 2px #c2410c, …;\` up to \`depth\`.`, hi: `**Step 1.** \`css(v)\` values se CSS text banaye, \`{ depth: 7, color: '#c2410c' }\` ke liye: 3-D text: \`text-shadow: 1px 1px #c2410c, 2px 2px #c2410c, …;\` \`depth\` tak.` }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; font: 800 44px system-ui; color: var(--ink); }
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
<label>Depth <input type="range" name="depth" min="1" max="14" value="7"></label>
<label>Color <input type="color" name="color" value="#c2410c"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`text-shadow: \${Array.from({ length: v.depth }, (_, i) => \`\${i + 1}px \${i + 1}px \${v.color}\`).join(', ')};\`;
}`, test: 'return jsx({"do":[["x","css({\\"depth\\":7,\\"color\\":\\"#c2410c\\"})"],["x","css({\\"depth\\":2,\\"color\\":\\"#c2410c\\"})"],["x","css({\\"depth\\":3,\\"color\\":\\"#000000\\"})"]]},["\\"text-shadow: 1px 1px #c2410c, 2px 2px #c2410c, 3px 3px #c2410c, 4px 4px #c2410c, 5px 5px #c2410c, 6px 6px #c2410c, 7px 7px #c2410c;\\"","\\"text-shadow: 1px 1px #c2410c, 2px 2px #c2410c;\\"","\\"text-shadow: 1px 1px #000000, 2px 2px #000000, 3px 3px #000000;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; font: 800 44px system-ui; color: var(--ink); }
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
<label>Depth <input type="range" name="depth" min="1" max="14" value="7"></label>
<label>Color <input type="color" name="color" value="#c2410c"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`text-shadow: \${Array.from({ length: v.depth }, (_, i) => \`\${i + 1}px \${i + 1}px \${v.color}\`).join(', ')};\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`text-shadow: \${Array.from({ length: v.depth }, (_, i) => \`\${i + 1}px \${i + 1}px \${v.color}\`).join(', ')};\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"depth\\"]","2"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"text-shadow: 1px 1px #c2410c, 2px 2px #c2410c, 3px 3px #c2410c, 4px 4px #c2410c, 5px 5px #c2410c, 6px 6px #c2410c, 7px 7px #c2410c;\\"","[\\"text-shadow: 1px 1px #c2410c, 2px 2px #c2410c;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: none; font: 800 44px system-ui; color: var(--ink); }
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
<label>Depth <input type="range" name="depth" min="1" max="14" value="7"></label>
<label>Color <input type="color" name="color" value="#c2410c"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`text-shadow: \${Array.from({ length: v.depth }, (_, i) => \`\${i + 1}px \${i + 1}px \${v.color}\`).join(', ')};\`;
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
  return \`text-shadow: \${Array.from({ length: v.depth }, (_, i) => \`\${i + 1}px \${i + 1}px \${v.color}\`).join(', ')};\`;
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
    { h: { en: 'Photo filter', hi: 'Photo filter' } },
    { result: 23 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ bright: 110, contrast: 120, colour: 140, sepia: 0 }`: `filter: brightness(110%) contrast(120%) saturate(140%);`: leave out what has no effect (100, 100, 100, sepia 0); all of them without effect: `filter: none;`.', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ bright: 110, contrast: 120, colour: 140, sepia: 0 }` ke liye: `filter: brightness(110%) contrast(120%) saturate(140%);`: bina asar wale chhodo (100, 100, 100, sepia 0); sab bina asar: `filter: none;`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: radial-gradient(circle at 70% 30%, #ffe29a 0 12%, transparent 13%), linear-gradient(#38bdf8 55%, #16a34a 56%); }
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
<label>Bright <input type="range" name="bright" min="50" max="150" value="110"></label>
<label>Contrast <input type="range" name="contrast" min="50" max="200" value="120"></label>
<label>Colour <input type="range" name="colour" min="0" max="200" value="140"></label>
<label>Sepia <input type="range" name="sepia" min="0" max="100" value="0"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const parts = [
    ['brightness', v.bright, 100],
    ['contrast', v.contrast, 100],
    ['saturate', v.colour, 100],
    ['sepia', v.sepia, 0],
  ];
  const used = parts
    .filter(([, x, off]) => x !== off)
    .map(([name, x]) => \`\${name}(\${x}%)\`);
  return \`filter: \${used.join(' ') || 'none'};\`;
}`, test: 'return jsx({"do":[["x","css({\\"bright\\":110,\\"contrast\\":120,\\"colour\\":140,\\"sepia\\":0})"],["x","css({\\"bright\\":100,\\"contrast\\":120,\\"colour\\":140,\\"sepia\\":80})"],["x","css({\\"bright\\":100,\\"contrast\\":100,\\"colour\\":100,\\"sepia\\":0})"]]},["\\"filter: brightness(110%) contrast(120%) saturate(140%);\\"","\\"filter: contrast(120%) saturate(140%) sepia(80%);\\"","\\"filter: none;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: radial-gradient(circle at 70% 30%, #ffe29a 0 12%, transparent 13%), linear-gradient(#38bdf8 55%, #16a34a 56%); }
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
<label>Bright <input type="range" name="bright" min="50" max="150" value="110"></label>
<label>Contrast <input type="range" name="contrast" min="50" max="200" value="120"></label>
<label>Colour <input type="range" name="colour" min="0" max="200" value="140"></label>
<label>Sepia <input type="range" name="sepia" min="0" max="100" value="0"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const parts = [
    ['brightness', v.bright, 100],
    ['contrast', v.contrast, 100],
    ['saturate', v.colour, 100],
    ['sepia', v.sepia, 0],
  ];
  const used = parts
    .filter(([, x, off]) => x !== off)
    .map(([name, x]) => \`\${name}(\${x}%)\`);
  return \`filter: \${used.join(' ') || 'none'};\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const parts = [
    ['brightness', v.bright, 100],
    ['contrast', v.contrast, 100],
    ['saturate', v.colour, 100],
    ['sepia', v.sepia, 0],
  ];
  const used = parts
    .filter(([, x, off]) => x !== off)
    .map(([name, x]) => \`\${name}(\${x}%)\`);
  return \`filter: \${used.join(' ') || 'none'};\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"bright\\"]","100"],["input","[name=\\"sepia\\"]","80"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"filter: brightness(110%) contrast(120%) saturate(140%);\\"","[\\"filter: contrast(120%) saturate(140%) sepia(80%);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: radial-gradient(circle at 70% 30%, #ffe29a 0 12%, transparent 13%), linear-gradient(#38bdf8 55%, #16a34a 56%); }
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
<label>Bright <input type="range" name="bright" min="50" max="150" value="110"></label>
<label>Contrast <input type="range" name="contrast" min="50" max="200" value="120"></label>
<label>Colour <input type="range" name="colour" min="0" max="200" value="140"></label>
<label>Sepia <input type="range" name="sepia" min="0" max="100" value="0"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const parts = [
    ['brightness', v.bright, 100],
    ['contrast', v.contrast, 100],
    ['saturate', v.colour, 100],
    ['sepia', v.sepia, 0],
  ];
  const used = parts
    .filter(([, x, off]) => x !== off)
    .map(([name, x]) => \`\${name}(\${x}%)\`);
  return \`filter: \${used.join(' ') || 'none'};\`;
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
  const parts = [
    ['brightness', v.bright, 100],
    ['contrast', v.contrast, 100],
    ['saturate', v.colour, 100],
    ['sepia', v.sepia, 0],
  ];
  const used = parts
    .filter(([, x, off]) => x !== off)
    .map(([name, x]) => \`\${name}(\${x}%)\`);
  return \`filter: \${used.join(' ') || 'none'};\`;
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
  ],
};
