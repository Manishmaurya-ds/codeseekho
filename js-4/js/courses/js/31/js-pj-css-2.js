export default {
  id: 'js-pj-css-2',
  title: { en: 'CSS tools: shapes and patterns', hi: 'CSS ke tools: shapes aur patterns' },
  blocks: [
    { h: { en: 'Turn and stretch', hi: 'Ghumao aur kheencho' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ turn: -12, scale: 100, skew: 0 }`: `transform: rotate(-12deg) scale(1.2) skewX(8deg);` without the parts that do nothing (0, 100 %, 0); nothing left: `transform: none;`. Scale in decimal form.', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ turn: -12, scale: 100, skew: 0 }` ke liye: `transform: rotate(-12deg) scale(1.2) skewX(8deg);` bina asar wale parts ke bina (0, 100 %, 0); kuch na bache: `transform: none;`. Scale decimal mein.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<label>Turn <input type="range" name="turn" min="-180" max="180" value="-12"></label>
<label>Scale <input type="range" name="scale" min="50" max="150" value="100"></label>
<label>Skew <input type="range" name="skew" min="-40" max="40" value="0"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const parts = [];
  if (v.turn) parts.push(\`rotate(\${v.turn}deg)\`);
  if (v.scale !== 100) parts.push(\`scale(\${v.scale / 100})\`);
  if (v.skew) parts.push(\`skewX(\${v.skew}deg)\`);
  return \`transform: \${parts.join(' ') || 'none'};\`;
}`, test: 'return jsx({"do":[["x","css({\\"turn\\":-12,\\"scale\\":100,\\"skew\\":0})"],["x","css({\\"turn\\":-12,\\"scale\\":120,\\"skew\\":8})"],["x","css({\\"turn\\":0,\\"scale\\":100,\\"skew\\":0})"]]},["\\"transform: rotate(-12deg);\\"","\\"transform: rotate(-12deg) scale(1.2) skewX(8deg);\\"","\\"transform: none;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<label>Turn <input type="range" name="turn" min="-180" max="180" value="-12"></label>
<label>Scale <input type="range" name="scale" min="50" max="150" value="100"></label>
<label>Skew <input type="range" name="skew" min="-40" max="40" value="0"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const parts = [];
  if (v.turn) parts.push(\`rotate(\${v.turn}deg)\`);
  if (v.scale !== 100) parts.push(\`scale(\${v.scale / 100})\`);
  if (v.skew) parts.push(\`skewX(\${v.skew}deg)\`);
  return \`transform: \${parts.join(' ') || 'none'};\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const parts = [];
  if (v.turn) parts.push(\`rotate(\${v.turn}deg)\`);
  if (v.scale !== 100) parts.push(\`scale(\${v.scale / 100})\`);
  if (v.skew) parts.push(\`skewX(\${v.skew}deg)\`);
  return \`transform: \${parts.join(' ') || 'none'};\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"scale\\"]","120"],["input","[name=\\"skew\\"]","8"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"transform: rotate(-12deg);\\"","[\\"transform: rotate(-12deg) scale(1.2) skewX(8deg);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** A link that keeps the values: with each change `location.hash` becomes `#` + the form as `URLSearchParams`; when the page opens with such a hash, the form is filled from it first.', hi: '**Step 3.** Link jo values rakhe: har change par `location.hash` = `#` + form `URLSearchParams` mein; page aise hash se khule toh pehle form usse bhare.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<label>Turn <input type="range" name="turn" min="-180" max="180" value="-12"></label>
<label>Scale <input type="range" name="scale" min="50" max="150" value="100"></label>
<label>Skew <input type="range" name="skew" min="-40" max="40" value="0"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const parts = [];
  if (v.turn) parts.push(\`rotate(\${v.turn}deg)\`);
  if (v.scale !== 100) parts.push(\`scale(\${v.scale / 100})\`);
  if (v.skew) parts.push(\`skewX(\${v.skew}deg)\`);
  return \`transform: \${parts.join(' ') || 'none'};\`;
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
  const parts = [];
  if (v.turn) parts.push(\`rotate(\${v.turn}deg)\`);
  if (v.scale !== 100) parts.push(\`scale(\${v.scale / 100})\`);
  if (v.skew) parts.push(\`skewX(\${v.skew}deg)\`);
  return \`transform: \${parts.join(' ') || 'none'};\`;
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
restore();`, test: 'return jsx({"do":[["input","[name=\\"scale\\"]","120"],["x","Object.fromEntries(new URLSearchParams(location.hash.slice(1)))"]]},[["{ turn: \\"-12\\", scale: \\"120\\", skew: \\"0\\" }","{ scale: \\"120\\", skew: \\"0\\", turn: \\"-12\\" }"]]);' } },
    { h: { en: 'Polygon maker', hi: 'Polygon banane ka tool' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ corners: 6, start: 0 }`: corner i at the angle `start − 90 + i × 360 / corners`: `x = 50 + 50 cos`, `y = 50 + 50 sin`, whole numbers: `clip-path: polygon(50% 0%, 93% 25%, …);`.', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ corners: 6, start: 0 }` ke liye: kona i angle `start − 90 + i × 360 / corners` par: `x = 50 + 50 cos`, `y = 50 + 50 sin`, poore numbers: `clip-path: polygon(50% 0%, 93% 25%, …);`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: linear-gradient(135deg, #06b6d4, #6366f1); }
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
<label>Corners <input type="range" name="corners" min="3" max="12" value="6"></label>
<label>Start <input type="range" name="start" min="0" max="90" value="0"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const list = Array.from({ length: v.corners }, (_, i) => {
    const a = ((v.start - 90 + (i * 360) / v.corners) * Math.PI) / 180;
    return \`\${Math.round(50 + 50 * Math.cos(a))}% \${Math.round(50 + 50 * Math.sin(a))}%\`;
  });
  return \`clip-path: polygon(\${list.join(', ')});\`;
}`, test: 'return jsx({"do":[["x","css({\\"corners\\":6,\\"start\\":0})"],["x","css({\\"corners\\":3,\\"start\\":0})"],["x","css({\\"corners\\":4,\\"start\\":45})"]]},["\\"clip-path: polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%);\\"","\\"clip-path: polygon(50% 0%, 93% 75%, 7% 75%);\\"","\\"clip-path: polygon(85% 15%, 85% 85%, 15% 85%, 15% 15%);\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: linear-gradient(135deg, #06b6d4, #6366f1); }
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
<label>Corners <input type="range" name="corners" min="3" max="12" value="6"></label>
<label>Start <input type="range" name="start" min="0" max="90" value="0"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const list = Array.from({ length: v.corners }, (_, i) => {
    const a = ((v.start - 90 + (i * 360) / v.corners) * Math.PI) / 180;
    return \`\${Math.round(50 + 50 * Math.cos(a))}% \${Math.round(50 + 50 * Math.sin(a))}%\`;
  });
  return \`clip-path: polygon(\${list.join(', ')});\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const list = Array.from({ length: v.corners }, (_, i) => {
    const a = ((v.start - 90 + (i * 360) / v.corners) * Math.PI) / 180;
    return \`\${Math.round(50 + 50 * Math.cos(a))}% \${Math.round(50 + 50 * Math.sin(a))}%\`;
  });
  return \`clip-path: polygon(\${list.join(', ')});\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"corners\\"]","3"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"clip-path: polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%);\\"","[\\"clip-path: polygon(50% 0%, 93% 75%, 7% 75%);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: linear-gradient(135deg, #06b6d4, #6366f1); }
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
<label>Corners <input type="range" name="corners" min="3" max="12" value="6"></label>
<label>Start <input type="range" name="start" min="0" max="90" value="0"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const list = Array.from({ length: v.corners }, (_, i) => {
    const a = ((v.start - 90 + (i * 360) / v.corners) * Math.PI) / 180;
    return \`\${Math.round(50 + 50 * Math.cos(a))}% \${Math.round(50 + 50 * Math.sin(a))}%\`;
  });
  return \`clip-path: polygon(\${list.join(', ')});\`;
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
  const list = Array.from({ length: v.corners }, (_, i) => {
    const a = ((v.start - 90 + (i * 360) / v.corners) * Math.PI) / 180;
    return \`\${Math.round(50 + 50 * Math.cos(a))}% \${Math.round(50 + 50 * Math.sin(a))}%\`;
  });
  return \`clip-path: polygon(\${list.join(', ')});\`;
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
    { h: { en: 'Star maker', hi: 'Sitaare ka tool' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ points: 5, inner: 45 }`: `2 × points` corners, starting at the top; every second one only `inner / 2` percent from the middle (whole numbers): `clip-path: polygon(50% 0%, …);`.', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ points: 5, inner: 45 }` ke liye: upar se `2 × points` kone; har doosra beech se sirf `inner / 2` percent (poore numbers): `clip-path: polygon(50% 0%, …);`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: #facc15; }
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
<label>Points <input type="range" name="points" min="3" max="16" value="5"></label>
<label>Inner <input type="range" name="inner" min="10" max="90" value="45"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const n = v.points * 2;
  const list = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    const r = i % 2 ? v.inner / 2 : 50;
    return \`\${Math.round(50 + r * Math.cos(a))}% \${Math.round(50 + r * Math.sin(a))}%\`;
  });
  return \`clip-path: polygon(\${list.join(', ')});\`;
}`, test: 'return jsx({"do":[["x","css({\\"points\\":5,\\"inner\\":45})"],["x","css({\\"points\\":3,\\"inner\\":45})"],["x","css({\\"points\\":8,\\"inner\\":80})"]]},["\\"clip-path: polygon(50% 0%, 63% 32%, 98% 35%, 71% 57%, 79% 90%, 50% 73%, 21% 90%, 29% 57%, 2% 35%, 37% 32%);\\"","\\"clip-path: polygon(50% 0%, 69% 39%, 93% 75%, 50% 73%, 7% 75%, 31% 39%);\\"","\\"clip-path: polygon(50% 0%, 65% 13%, 85% 15%, 87% 35%, 100% 50%, 87% 65%, 85% 85%, 65% 87%, 50% 100%, 35% 87%, 15% 85%, 13% 65%, 0% 50%, 13% 35%, 15% 15%, 35% 13%);\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: #facc15; }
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
<label>Points <input type="range" name="points" min="3" max="16" value="5"></label>
<label>Inner <input type="range" name="inner" min="10" max="90" value="45"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const n = v.points * 2;
  const list = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    const r = i % 2 ? v.inner / 2 : 50;
    return \`\${Math.round(50 + r * Math.cos(a))}% \${Math.round(50 + r * Math.sin(a))}%\`;
  });
  return \`clip-path: polygon(\${list.join(', ')});\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const n = v.points * 2;
  const list = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    const r = i % 2 ? v.inner / 2 : 50;
    return \`\${Math.round(50 + r * Math.cos(a))}% \${Math.round(50 + r * Math.sin(a))}%\`;
  });
  return \`clip-path: polygon(\${list.join(', ')});\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"points\\"]","3"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"clip-path: polygon(50% 0%, 63% 32%, 98% 35%, 71% 57%, 79% 90%, 50% 73%, 21% 90%, 29% 57%, 2% 35%, 37% 32%);\\"","[\\"clip-path: polygon(50% 0%, 69% 39%, 93% 75%, 50% 73%, 7% 75%, 31% 39%);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: #facc15; }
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
<label>Points <input type="range" name="points" min="3" max="16" value="5"></label>
<label>Inner <input type="range" name="inner" min="10" max="90" value="45"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const n = v.points * 2;
  const list = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    const r = i % 2 ? v.inner / 2 : 50;
    return \`\${Math.round(50 + r * Math.cos(a))}% \${Math.round(50 + r * Math.sin(a))}%\`;
  });
  return \`clip-path: polygon(\${list.join(', ')});\`;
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
  const n = v.points * 2;
  const list = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    const r = i % 2 ? v.inner / 2 : 50;
    return \`\${Math.round(50 + r * Math.cos(a))}% \${Math.round(50 + r * Math.sin(a))}%\`;
  });
  return \`clip-path: polygon(\${list.join(', ')});\`;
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
    { h: { en: 'Stripes', hi: 'Dhaariyan' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** \`css(v)\` makes the CSS text from the values, for \`{ a: '#111827', b: '#fbbf24', width: 20, angle: 45 }\`: \`background: repeating-linear-gradient(45deg, #111827 0 20px, #fbbf24 20px 40px);\`.`, hi: `**Step 1.** \`css(v)\` values se CSS text banaye, \`{ a: '#111827', b: '#fbbf24', width: 20, angle: 45 }\` ke liye: \`background: repeating-linear-gradient(45deg, #111827 0 20px, #fbbf24 20px 40px);\`.` }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 18px; }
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
<label>A <input type="color" name="a" value="#111827"></label>
<label>B <input type="color" name="b" value="#fbbf24"></label>
<label>Width <input type="range" name="width" min="4" max="60" value="20"></label>
<label>Angle <input type="range" name="angle" min="0" max="180" value="45"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const w = v.width;
  return \`background: repeating-linear-gradient(\${v.angle}deg, \${v.a} 0 \${w}px, \${v.b} \${w}px \${2 * w}px);\`;
}`, test: 'return jsx({"do":[["x","css({\\"a\\":\\"#111827\\",\\"b\\":\\"#fbbf24\\",\\"width\\":20,\\"angle\\":45})"],["x","css({\\"a\\":\\"#111827\\",\\"b\\":\\"#fbbf24\\",\\"width\\":8,\\"angle\\":90})"]]},["\\"background: repeating-linear-gradient(45deg, #111827 0 20px, #fbbf24 20px 40px);\\"","\\"background: repeating-linear-gradient(90deg, #111827 0 8px, #fbbf24 8px 16px);\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 18px; }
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
<label>A <input type="color" name="a" value="#111827"></label>
<label>B <input type="color" name="b" value="#fbbf24"></label>
<label>Width <input type="range" name="width" min="4" max="60" value="20"></label>
<label>Angle <input type="range" name="angle" min="0" max="180" value="45"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const w = v.width;
  return \`background: repeating-linear-gradient(\${v.angle}deg, \${v.a} 0 \${w}px, \${v.b} \${w}px \${2 * w}px);\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const w = v.width;
  return \`background: repeating-linear-gradient(\${v.angle}deg, \${v.a} 0 \${w}px, \${v.b} \${w}px \${2 * w}px);\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"width\\"]","8"],["input","[name=\\"angle\\"]","90"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"background: repeating-linear-gradient(45deg, #111827 0 20px, #fbbf24 20px 40px);\\"","[\\"background: repeating-linear-gradient(90deg, #111827 0 8px, #fbbf24 8px 16px);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** A link that keeps the values: with each change `location.hash` becomes `#` + the form as `URLSearchParams`; when the page opens with such a hash, the form is filled from it first.', hi: '**Step 3.** Link jo values rakhe: har change par `location.hash` = `#` + form `URLSearchParams` mein; page aise hash se khule toh pehle form usse bhare.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 18px; }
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
<label>A <input type="color" name="a" value="#111827"></label>
<label>B <input type="color" name="b" value="#fbbf24"></label>
<label>Width <input type="range" name="width" min="4" max="60" value="20"></label>
<label>Angle <input type="range" name="angle" min="0" max="180" value="45"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const w = v.width;
  return \`background: repeating-linear-gradient(\${v.angle}deg, \${v.a} 0 \${w}px, \${v.b} \${w}px \${2 * w}px);\`;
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
  const w = v.width;
  return \`background: repeating-linear-gradient(\${v.angle}deg, \${v.a} 0 \${w}px, \${v.b} \${w}px \${2 * w}px);\`;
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
restore();`, test: 'return jsx({"do":[["input","[name=\\"width\\"]","8"],["x","Object.fromEntries(new URLSearchParams(location.hash.slice(1)))"]]},[["{ a: \\"#111827\\", b: \\"#fbbf24\\", width: \\"8\\", angle: \\"45\\" }","{ a: \\"#111827\\", angle: \\"45\\", b: \\"#fbbf24\\", width: \\"8\\" }"]]);' } },
    { h: { en: 'Dotted paper', hi: 'Bindi wala paper' } },
    { result: 14 },
    { exercise: { task: { en: `**Step 1.** \`css(v)\` makes the CSS text from the values, for \`{ gap: 22, dot: 3, color: '#0ea5e9' }\`: two lines: \`background: radial-gradient(#0ea5e9 3px, transparent 3.5px);\` and \`background-size: 22px 22px;\` (the edge is 0.5 px wider, so it is soft).`, hi: `**Step 1.** \`css(v)\` values se CSS text banaye, \`{ gap: 22, dot: 3, color: '#0ea5e9' }\` ke liye: do lines: \`background: radial-gradient(#0ea5e9 3px, transparent 3.5px);\` aur \`background-size: 22px 22px;\` (kinara 0.5 px zyada, isliye narm).` }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 12px; }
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
<label>Gap <input type="range" name="gap" min="8" max="60" value="22"></label>
<label>Dot <input type="range" name="dot" min="1" max="8" value="3"></label>
<label>Color <input type="color" name="color" value="#0ea5e9"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: radial-gradient(\${v.color} \${v.dot}px, transparent \${v.dot + 0.5}px);\\nbackground-size: \${v.gap}px \${v.gap}px;\`;
}`, test: 'return jsx({"do":[["x","css({\\"gap\\":22,\\"dot\\":3,\\"color\\":\\"#0ea5e9\\"})"],["x","css({\\"gap\\":40,\\"dot\\":8,\\"color\\":\\"#0ea5e9\\"})"]]},["\\"background: radial-gradient(#0ea5e9 3px, transparent 3.5px);\\\\nbackground-size: 22px 22px;\\"","\\"background: radial-gradient(#0ea5e9 8px, transparent 8.5px);\\\\nbackground-size: 40px 40px;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 12px; }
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
<label>Gap <input type="range" name="gap" min="8" max="60" value="22"></label>
<label>Dot <input type="range" name="dot" min="1" max="8" value="3"></label>
<label>Color <input type="color" name="color" value="#0ea5e9"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: radial-gradient(\${v.color} \${v.dot}px, transparent \${v.dot + 0.5}px);\\nbackground-size: \${v.gap}px \${v.gap}px;\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: radial-gradient(\${v.color} \${v.dot}px, transparent \${v.dot + 0.5}px);\\nbackground-size: \${v.gap}px \${v.gap}px;\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"gap\\"]","40"],["input","[name=\\"dot\\"]","8"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"background: radial-gradient(#0ea5e9 3px, transparent 3.5px); background-size: 22px 22px;\\"","[\\"background: radial-gradient(#0ea5e9 8px, transparent 8.5px); background-size: 40px 40px;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 12px; }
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
<label>Gap <input type="range" name="gap" min="8" max="60" value="22"></label>
<label>Dot <input type="range" name="dot" min="1" max="8" value="3"></label>
<label>Color <input type="color" name="color" value="#0ea5e9"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: radial-gradient(\${v.color} \${v.dot}px, transparent \${v.dot + 0.5}px);\\nbackground-size: \${v.gap}px \${v.gap}px;\`;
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
  return \`background: radial-gradient(\${v.color} \${v.dot}px, transparent \${v.dot + 0.5}px);\\nbackground-size: \${v.gap}px \${v.gap}px;\`;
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
    { h: { en: 'Ring from percent', hi: 'Percent ka ring' } },
    { result: 17 },
    { exercise: { task: { en: `**Step 1.** \`css(v)\` makes the CSS text from the values, for \`{ part: 68, color: '#16a34a', thick: 22 }\`: two lines: \`background: conic-gradient(#16a34a 68%, #e5e7eb 0);\` and \`mask: radial-gradient(closest-side, #0000 calc(100% - 22px), #000 0);\`.`, hi: `**Step 1.** \`css(v)\` values se CSS text banaye, \`{ part: 68, color: '#16a34a', thick: 22 }\` ke liye: do lines: \`background: conic-gradient(#16a34a 68%, #e5e7eb 0);\` aur \`mask: radial-gradient(closest-side, #0000 calc(100% - 22px), #000 0);\`.` }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 50%; width: 170px; height: 170px; }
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
<label>Part <input type="range" name="part" min="0" max="100" value="68"></label>
<label>Color <input type="color" name="color" value="#16a34a"></label>
<label>Thick <input type="range" name="thick" min="4" max="60" value="22"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: conic-gradient(\${v.color} \${v.part}%, #e5e7eb 0);\\nmask: radial-gradient(closest-side, #0000 calc(100% - \${v.thick}px), #000 0);\`;
}`, test: 'return jsx({"do":[["x","css({\\"part\\":68,\\"color\\":\\"#16a34a\\",\\"thick\\":22})"],["x","css({\\"part\\":25,\\"color\\":\\"#16a34a\\",\\"thick\\":50})"]]},["\\"background: conic-gradient(#16a34a 68%, #e5e7eb 0);\\\\nmask: radial-gradient(closest-side, #0000 calc(100% - 22px), #000 0);\\"","\\"background: conic-gradient(#16a34a 25%, #e5e7eb 0);\\\\nmask: radial-gradient(closest-side, #0000 calc(100% - 50px), #000 0);\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 50%; width: 170px; height: 170px; }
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
<label>Part <input type="range" name="part" min="0" max="100" value="68"></label>
<label>Color <input type="color" name="color" value="#16a34a"></label>
<label>Thick <input type="range" name="thick" min="4" max="60" value="22"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: conic-gradient(\${v.color} \${v.part}%, #e5e7eb 0);\\nmask: radial-gradient(closest-side, #0000 calc(100% - \${v.thick}px), #000 0);\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: conic-gradient(\${v.color} \${v.part}%, #e5e7eb 0);\\nmask: radial-gradient(closest-side, #0000 calc(100% - \${v.thick}px), #000 0);\`;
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"part\\"]","25"],["input","[name=\\"thick\\"]","50"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"background: conic-gradient(#16a34a 68%, #e5e7eb 0); mask: radial-gradient(closest-side, #0000 calc(100% - 22px), #000 0);\\"","[\\"background: conic-gradient(#16a34a 25%, #e5e7eb 0); mask: radial-gradient(closest-side, #0000 calc(100% - 50px), #000 0);\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; border-radius: 50%; width: 170px; height: 170px; }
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
<label>Part <input type="range" name="part" min="0" max="100" value="68"></label>
<label>Color <input type="color" name="color" value="#16a34a"></label>
<label>Thick <input type="range" name="thick" min="4" max="60" value="22"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return \`background: conic-gradient(\${v.color} \${v.part}%, #e5e7eb 0);\\nmask: radial-gradient(closest-side, #0000 calc(100% - \${v.thick}px), #000 0);\`;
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
  return \`background: conic-gradient(\${v.color} \${v.part}%, #e5e7eb 0);\\nmask: radial-gradient(closest-side, #0000 calc(100% - \${v.thick}px), #000 0);\`;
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
    { h: { en: 'Button maker', hi: 'Button banane ka tool' } },
    { result: 20 },
    { exercise: { task: { en: `**Step 1.** \`css(v)\` makes the CSS text from the values, for \`{ color: '#2563eb', pad: 14, round: 12, size: 18 }\`: five lines: \`background: #2563eb;\`, \`color: white;\` (black if the colour is bright: \`(299 r + 587 g + 114 b) / 1000\` from 150 on), \`padding: 14px 28px;\` (double at the sides), \`border-radius: 12px;\`, \`font-size: 18px;\`.`, hi: `**Step 1.** \`css(v)\` values se CSS text banaye, \`{ color: '#2563eb', pad: 14, round: 12, size: 18 }\` ke liye: paanch lines: \`background: #2563eb;\`, \`color: white;\` (rang bright ho toh black: \`(299 r + 587 g + 114 b) / 1000\` 150 se), \`padding: 14px 28px;\` (side double), \`border-radius: 12px;\`, \`font-size: 18px;\`.` }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; width: auto; height: auto; display: inline-block; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box">Buy now</div></div>
<form id="controls">
<label>Color <input type="color" name="color" value="#2563eb"></label>
<label>Pad <input type="range" name="pad" min="6" max="30" value="14"></label>
<label>Round <input type="range" name="round" min="0" max="40" value="12"></label>
<label>Size <input type="range" name="size" min="12" max="28" value="18"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const [r, g, b] = [1, 3, 5].map((i) =>
    parseInt(v.color.slice(i, i + 2), 16),
  );
  const ink =
    (299 * r + 587 * g + 114 * b) / 1000 >= 150 ? 'black' : 'white';
  return [
    \`background: \${v.color};\`,
    \`color: \${ink};\`,
    \`padding: \${v.pad}px \${v.pad * 2}px;\`,
    \`border-radius: \${v.round}px;\`,
    \`font-size: \${v.size}px;\`,
  ].join('\\n');
}`, test: 'return jsx({"do":[["x","css({\\"color\\":\\"#2563eb\\",\\"pad\\":14,\\"round\\":12,\\"size\\":18})"],["x","css({\\"color\\":\\"#ffe08a\\",\\"pad\\":14,\\"round\\":12,\\"size\\":18})"],["x","css({\\"color\\":\\"#2563eb\\",\\"pad\\":6,\\"round\\":40,\\"size\\":18})"]]},["\\"background: #2563eb;\\\\ncolor: white;\\\\npadding: 14px 28px;\\\\nborder-radius: 12px;\\\\nfont-size: 18px;\\"","\\"background: #ffe08a;\\\\ncolor: black;\\\\npadding: 14px 28px;\\\\nborder-radius: 12px;\\\\nfont-size: 18px;\\"","\\"background: #2563eb;\\\\ncolor: white;\\\\npadding: 6px 12px;\\\\nborder-radius: 40px;\\\\nfont-size: 18px;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; width: auto; height: auto; display: inline-block; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box">Buy now</div></div>
<form id="controls">
<label>Color <input type="color" name="color" value="#2563eb"></label>
<label>Pad <input type="range" name="pad" min="6" max="30" value="14"></label>
<label>Round <input type="range" name="round" min="0" max="40" value="12"></label>
<label>Size <input type="range" name="size" min="12" max="28" value="18"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const [r, g, b] = [1, 3, 5].map((i) =>
    parseInt(v.color.slice(i, i + 2), 16),
  );
  const ink =
    (299 * r + 587 * g + 114 * b) / 1000 >= 150 ? 'black' : 'white';
  return [
    \`background: \${v.color};\`,
    \`color: \${ink};\`,
    \`padding: \${v.pad}px \${v.pad * 2}px;\`,
    \`border-radius: \${v.round}px;\`,
    \`font-size: \${v.size}px;\`,
  ].join('\\n');
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const [r, g, b] = [1, 3, 5].map((i) =>
    parseInt(v.color.slice(i, i + 2), 16),
  );
  const ink =
    (299 * r + 587 * g + 114 * b) / 1000 >= 150 ? 'black' : 'white';
  return [
    \`background: \${v.color};\`,
    \`color: \${ink};\`,
    \`padding: \${v.pad}px \${v.pad * 2}px;\`,
    \`border-radius: \${v.round}px;\`,
    \`font-size: \${v.size}px;\`,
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"color\\"]","#ffe08a"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"background: #2563eb; color: white; padding: 14px 28px; border-radius: 12px; font-size: 18px;\\"","[\\"background: #ffe08a; color: black; padding: 14px 28px; border-radius: 12px; font-size: 18px;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** A link that keeps the values: with each change `location.hash` becomes `#` + the form as `URLSearchParams`; when the page opens with such a hash, the form is filled from it first.', hi: '**Step 3.** Link jo values rakhe: har change par `location.hash` = `#` + form `URLSearchParams` mein; page aise hash se khule toh pehle form usse bhare.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; width: auto; height: auto; display: inline-block; }
  #controls { display: grid; gap: 4px; }
  #controls label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 38px; }
  #controls input[type=range] { width: 100%; accent-color: var(--accent); }
  #controls input[type=color] { width: 56px; height: 34px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: none; }
  #controls select { padding: 7px; border-radius: 8px; background: var(--card); }
  #code { padding: 14px; border-radius: 12px; background: #101521; color: #c8f0d8; font: 14px/1.5 ui-monospace, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  #copy { padding: 11px 20px; border: 0; border-radius: 11px; background: var(--accent); color: var(--on); font-weight: 700; }
}
</style>
<div id="stage"><div id="box">Buy now</div></div>
<form id="controls">
<label>Color <input type="color" name="color" value="#2563eb"></label>
<label>Pad <input type="range" name="pad" min="6" max="30" value="14"></label>
<label>Round <input type="range" name="round" min="0" max="40" value="12"></label>
<label>Size <input type="range" name="size" min="12" max="28" value="18"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  const [r, g, b] = [1, 3, 5].map((i) =>
    parseInt(v.color.slice(i, i + 2), 16),
  );
  const ink =
    (299 * r + 587 * g + 114 * b) / 1000 >= 150 ? 'black' : 'white';
  return [
    \`background: \${v.color};\`,
    \`color: \${ink};\`,
    \`padding: \${v.pad}px \${v.pad * 2}px;\`,
    \`border-radius: \${v.round}px;\`,
    \`font-size: \${v.size}px;\`,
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
  const [r, g, b] = [1, 3, 5].map((i) =>
    parseInt(v.color.slice(i, i + 2), 16),
  );
  const ink =
    (299 * r + 587 * g + 114 * b) / 1000 >= 150 ? 'black' : 'white';
  return [
    \`background: \${v.color};\`,
    \`color: \${ink};\`,
    \`padding: \${v.pad}px \${v.pad * 2}px;\`,
    \`border-radius: \${v.round}px;\`,
    \`font-size: \${v.size}px;\`,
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
restore();`, test: 'return jsx({"do":[["input","[name=\\"color\\"]","#ffe08a"],["x","Object.fromEntries(new URLSearchParams(location.hash.slice(1)))"]]},["{ color: \\"#ffe08a\\", pad: \\"14\\", round: \\"12\\", size: \\"18\\" }"]);' } },
    { h: { en: 'Speech bubble', hi: 'Bolne ka bubble' } },
    { result: 23 },
    { exercise: { task: { en: '**Step 1.** `css(v)` makes the CSS text from the values, for `{ tail: 18, place: 20 }`: the tail is made with `clip-path` too: leave the box as it is and give four lines of variables and position: `--tail: 18px;`, `--place: 20%;`, `border-radius: 16px;`, `border-image: conic-gradient(var(--accent) 0 0) fill 0 / 0 calc(100% - 20% - 18px) 0 20% / 0 0 18px;`. The numbers come from the controls.', hi: '**Step 1.** `css(v)` values se CSS text banaye, `{ tail: 18, place: 20 }` ke liye: poonch bhi: chaar lines: `--tail: 18px;`, `--place: 20%;`, `border-radius: 16px;`, `border-image: conic-gradient(var(--accent) 0 0) fill 0 / 0 calc(100% - 20% - 18px) 0 20% / 0 0 18px;`. Numbers controls se.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); color: var(--on); height: auto; padding: 20px; }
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
<label>Tail <input type="range" name="tail" min="6" max="40" value="18"></label>
<label>Place <input type="range" name="place" min="0" max="100" value="20"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    \`--tail: \${v.tail}px;\`,
    \`--place: \${v.place}%;\`,
    'border-radius: 16px;',
    \`border-image: conic-gradient(var(--accent) 0 0) fill 0 / 0 calc(100% - \${v.place}% - \${v.tail}px) 0 \${v.place}% / 0 0 \${v.tail}px;\`,
  ].join('\\n');
}`, test: 'return jsx({"do":[["x","css({\\"tail\\":18,\\"place\\":20})"],["x","css({\\"tail\\":30,\\"place\\":60})"]]},["\\"--tail: 18px;\\\\n--place: 20%;\\\\nborder-radius: 16px;\\\\nborder-image: conic-gradient(var(--accent) 0 0) fill 0 / 0 calc(100% - 20% - 18px) 0 20% / 0 0 18px;\\"","\\"--tail: 30px;\\\\n--place: 60%;\\\\nborder-radius: 16px;\\\\nborder-image: conic-gradient(var(--accent) 0 0) fill 0 / 0 calc(100% - 60% - 30px) 0 60% / 0 0 30px;\\""]);' } },
    { exercise: { task: { en: '**Step 2.** Read the form `#controls` with `FormData` (numbers as numbers!), write the CSS into `#code` and use it for `#box` (`style.cssText`): at the start and with each `input`.', hi: '**Step 2.** Form `#controls` ko `FormData` se padho (numbers number hi!), CSS `#code` mein likho aur `#box` par lagao (`style.cssText`): shuru mein aur har `input` par.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); color: var(--on); height: auto; padding: 20px; }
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
<label>Tail <input type="range" name="tail" min="6" max="40" value="18"></label>
<label>Place <input type="range" name="place" min="0" max="100" value="20"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    \`--tail: \${v.tail}px;\`,
    \`--place: \${v.place}%;\`,
    'border-radius: 16px;',
    \`border-image: conic-gradient(var(--accent) 0 0) fill 0 / 0 calc(100% - \${v.place}% - \${v.tail}px) 0 \${v.place}% / 0 0 \${v.tail}px;\`,
  ].join('\\n');
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    \`--tail: \${v.tail}px;\`,
    \`--place: \${v.place}%;\`,
    'border-radius: 16px;',
    \`border-image: conic-gradient(var(--accent) 0 0) fill 0 / 0 calc(100% - \${v.place}% - \${v.tail}px) 0 \${v.place}% / 0 0 \${v.tail}px;\`,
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
update();`, test: `return jsx({"do":[["x","see('#code')"],["input","[name=\\"tail\\"]","30"],["input","[name=\\"place\\"]","60"],["x","[see('#code'), document.querySelector('#box').style.cssText.length > 10]"]]},["\\"--tail: 18px; --place: 20%; border-radius: 16px; border-image: conic-gradient(var(--accent) 0 0) fill 0 / 0 calc(100% - 20% - 18px) 0 20% / 0 0 18px;\\"","[\\"--tail: 30px; --place: 60%; border-radius: 16px; border-image: conic-gradient(var(--accent) 0 0) fill 0 / 0 calc(100% - 60% - 30px) 0 60% / 0 0 30px;\\", true]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#copy` copies the text with `navigator.clipboard.writeText` and says `Copied!` for 200 ms, then `Copy CSS` again.', hi: '**Step 3.** `#copy` text `navigator.clipboard.writeText` se copy kare aur 200 ms `Copied!` dikhaye, phir `Copy CSS`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #stage { display: grid; place-items: center; min-height: 210px; margin-bottom: 14px; border-radius: 20px; background: var(--card); overflow: hidden; }
  #box { width: 180px; height: 130px; background: var(--accent); color: var(--on); height: auto; padding: 20px; }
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
<label>Tail <input type="range" name="tail" min="6" max="40" value="18"></label>
<label>Place <input type="range" name="place" min="0" max="100" value="20"></label>
</form>
<pre id="code"></pre>
<button id="copy">Copy CSS</button>`, starter: `const $ = (selector) => document.querySelector(selector);

function css(v) {
  return [
    \`--tail: \${v.tail}px;\`,
    \`--place: \${v.place}%;\`,
    'border-radius: 16px;',
    \`border-image: conic-gradient(var(--accent) 0 0) fill 0 / 0 calc(100% - \${v.place}% - \${v.tail}px) 0 \${v.place}% / 0 0 \${v.tail}px;\`,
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
    \`--tail: \${v.tail}px;\`,
    \`--place: \${v.place}%;\`,
    'border-radius: 16px;',
    \`border-image: conic-gradient(var(--accent) 0 0) fill 0 / 0 calc(100% - \${v.place}% - \${v.tail}px) 0 \${v.place}% / 0 0 \${v.tail}px;\`,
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
  ],
};
