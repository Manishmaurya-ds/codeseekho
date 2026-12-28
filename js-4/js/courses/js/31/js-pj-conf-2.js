export default {
  id: 'js-pj-conf-2',
  title: { en: 'Configurators: technics and prints', hi: 'Configurators: technik aur prints' },
  blocks: [
    { h: { en: 'Laptop', hi: 'Laptop' } },
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ memory: '8 GB', disk: '256 GB', screen: '14 inch' }\`: base 42000; memory 0, 4500, 11000 more; disk 0, 3000, 7000 more; 16 inch 6000 more; whoever takes the largest memory **and** disk saves 2000.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ memory: '8 GB', disk: '256 GB', screen: '14 inch' }\`: base 42000; memory 0, 4500, 11000 zyada; disk 0, 3000, 7000 zyada; 16 inch 6000 zyada; sabse badi memory **aur** disk par 2000 bachat.` }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 26px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Laptop</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Laptop"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  memory: ['8 GB', '16 GB', '32 GB'],
  disk: ['256 GB', '512 GB', '1 TB'],
  screen: ['14 inch', '16 inch'],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  memory: ['8 GB', '16 GB', '32 GB'],
  disk: ['256 GB', '512 GB', '1 TB'],
  screen: ['14 inch', '16 inch'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  let sum = 42000;
  sum += { '8 GB': 0, '16 GB': 4500, '32 GB': 11000 }[c.memory];
  sum += { '256 GB': 0, '512 GB': 3000, '1 TB': 7000 }[c.disk];
  if (c.screen === '16 inch') sum += 6000;
  if (c.memory === '32 GB' && c.disk === '1 TB') sum -= 2000;
  return sum;
}`, test: `return jsx({"do":[["x","price({ memory: '8 GB', disk: '256 GB', screen: '14 inch' })"],["x","price({ memory: '32 GB', disk: '1 TB', screen: '14 inch' })"],["x","price({ memory: '16 GB', disk: '256 GB', screen: '16 inch' })"]]},["42000","58000","52500"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>memory</legend><label><input type="radio" name="memory" value="8 GB" checked>8 GB</label>…</fieldset>` (the first one is chosen), a slider `<label>size <output>5</output><input type="range" name="size" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>memory</legend><label><input type="radio" name="memory" value="8 GB" checked>8 GB</label>…</fieldset>` (pehla chuna), slider `<label>size <output>5</output><input type="range" name="size" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 26px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Laptop</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Laptop"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  memory: ['8 GB', '16 GB', '32 GB'],
  disk: ['256 GB', '512 GB', '1 TB'],
  screen: ['14 inch', '16 inch'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  let sum = 42000;
  sum += { '8 GB': 0, '16 GB': 4500, '32 GB': 11000 }[c.memory];
  sum += { '256 GB': 0, '512 GB': 3000, '1 TB': 7000 }[c.disk];
  if (c.screen === '16 inch') sum += 6000;
  if (c.memory === '32 GB' && c.disk === '1 TB') sum -= 2000;
  return sum;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  memory: ['8 GB', '16 GB', '32 GB'],
  disk: ['256 GB', '512 GB', '1 TB'],
  screen: ['14 inch', '16 inch'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  let sum = 42000;
  sum += { '8 GB': 0, '16 GB': 4500, '32 GB': 11000 }[c.memory];
  sum += { '256 GB': 0, '512 GB': 3000, '1 TB': 7000 }[c.disk];
  if (c.screen === '16 inch') sum += 6000;
  if (c.memory === '32 GB' && c.disk === '1 TB') sum -= 2000;
  return sum;
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["click","[name=\\"memory\\"][value=\\"32 GB\\"]"],["click","[name=\\"disk\\"][value=\\"1 TB\\"]"],["x","read()"]]},[["[{ memory: \\"8 GB\\", disk: \\"256 GB\\", screen: \\"14 inch\\" }, 3]","[{ disk: \\"256 GB\\", memory: \\"8 GB\\", screen: \\"14 inch\\" }, 3]"],["{ memory: \\"32 GB\\", disk: \\"1 TB\\", screen: \\"14 inch\\" }","{ disk: \\"1 TB\\", memory: \\"32 GB\\", screen: \\"14 inch\\" }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): the screen (\`rect\` 110 × 74 or 130 × 86, \`rx="6"\`, \`#1f2937\`) in the middle above y 130, in it one bar per part of memory (\`rect\` 10 × 22, \`#34d399\`: 1, 2 or 4 of them, 14 px apart, beginning 12 px from the left and 12 px from the top of the screen), and the lower part (\`rect\` 24 px wider than the screen, height 8, at y 130, \`#9ca3af\`). With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): screen (\`rect\` 110 × 74 ya 130 × 86, \`rx="6"\`, \`#1f2937\`) beech mein y 130 ke upar, andar memory ki bars (\`rect\` 10 × 22, \`#34d399\`: 1, 2 ya 4, 14 px par, screen ke baayein se 12 px aur upar se 12 px), aur neeche ka hissa (\`rect\` screen se 24 px chauda, height 8, y 130, \`#9ca3af\`). Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 26px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Laptop</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Laptop"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  memory: ['8 GB', '16 GB', '32 GB'],
  disk: ['256 GB', '512 GB', '1 TB'],
  screen: ['14 inch', '16 inch'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  let sum = 42000;
  sum += { '8 GB': 0, '16 GB': 4500, '32 GB': 11000 }[c.memory];
  sum += { '256 GB': 0, '512 GB': 3000, '1 TB': 7000 }[c.disk];
  if (c.screen === '16 inch') sum += 6000;
  if (c.memory === '32 GB' && c.disk === '1 TB') sum -= 2000;
  return sum;
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  memory: ['8 GB', '16 GB', '32 GB'],
  disk: ['256 GB', '512 GB', '1 TB'],
  screen: ['14 inch', '16 inch'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  let sum = 42000;
  sum += { '8 GB': 0, '16 GB': 4500, '32 GB': 11000 }[c.memory];
  sum += { '256 GB': 0, '512 GB': 3000, '1 TB': 7000 }[c.disk];
  if (c.screen === '16 inch') sum += 6000;
  if (c.memory === '32 GB' && c.disk === '1 TB') sum -= 2000;
  return sum;
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

function picture(c) {
  const [w, h] = c.screen === '14 inch' ? [110, 74] : [130, 86];
  const x = 100 - w / 2;
  const bars = { '8 GB': 1, '16 GB': 2, '32 GB': 4 }[c.memory];
  let out = \`<rect x="\${x}" y="\${130 - h}" width="\${w}" height="\${h}" rx="6" fill="#1f2937"/>\`;
  for (let i = 0; i < bars; i++)
    out += \`<rect x="\${x + 12 + 14 * i}" y="\${142 - h}" width="10" height="22" fill="#34d399"/>\`;
  return \`\${out}<rect x="\${x - 12}" y="130" width="\${w + 24}" height="8" fill="#9ca3af"/>\`;
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ memory: '32 GB', disk: '1 TB', screen: '14 inch' })"],["click","[name=\\"memory\\"][value=\\"32 GB\\"]"],["click","[name=\\"disk\\"][value=\\"1 TB\\"]"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹42,000\\", 3]","\\"<rect x=\\\\\\"45\\\\\\" y=\\\\\\"56\\\\\\" width=\\\\\\"110\\\\\\" height=\\\\\\"74\\\\\\" rx=\\\\\\"6\\\\\\" fill=\\\\\\"#1f2937\\\\\\"/><rect x=\\\\\\"57\\\\\\" y=\\\\\\"68\\\\\\" width=\\\\\\"10\\\\\\" height=\\\\\\"22\\\\\\" fill=\\\\\\"#34d399\\\\\\"/><rect x=\\\\\\"71\\\\\\" y=\\\\\\"68\\\\\\" width=\\\\\\"10\\\\\\" height=\\\\\\"22\\\\\\" fill=\\\\\\"#34d399\\\\\\"/><rect x=\\\\\\"85\\\\\\" y=\\\\\\"68\\\\\\" width=\\\\\\"10\\\\\\" height=\\\\\\"22\\\\\\" fill=\\\\\\"#34d399\\\\\\"/><rect x=\\\\\\"99\\\\\\" y=\\\\\\"68\\\\\\" width=\\\\\\"10\\\\\\" height=\\\\\\"22\\\\\\" fill=\\\\\\"#34d399\\\\\\"/><rect x=\\\\\\"33\\\\\\" y=\\\\\\"130\\\\\\" width=\\\\\\"134\\\\\\" height=\\\\\\"8\\\\\\" fill=\\\\\\"#9ca3af\\\\\\"/>\\"","[\\"₹58,000\\", 6]"]);` } },
    { h: { en: 'Poster print', hi: 'Poster print' } },
    { result: 5 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ format: 'A3', paper: 'matt', frame: 'none' }\`: A3 200, A2 350, A1 600; gloss 15 % more; the frame costs 2 rupees per cm of its length (twice width + height; A3 30 × 42, A2 42 × 59, A1 59 × 84), wood 3 rupees; rounded.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ format: 'A3', paper: 'matt', frame: 'none' }\`: A3 200, A2 350, A1 600; gloss 15 % zyada; frame 2 rupees per cm lambai (width + height ka double; A3 30 × 42, A2 42 × 59, A1 59 × 84), wood 3 rupees; round.` }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 12px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Poster print</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Poster print"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  format: ['A3', 'A2', 'A1'],
  paper: ['matt', 'gloss'],
  frame: ['none', 'black', 'wood'],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  format: ['A3', 'A2', 'A1'],
  paper: ['matt', 'gloss'],
  frame: ['none', 'black', 'wood'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const [print, w, h] = {
    A3: [200, 30, 42],
    A2: [350, 42, 59],
    A1: [600, 59, 84],
  }[c.format];
  const rate = { none: 0, black: 2, wood: 3 }[c.frame];
  return Math.round(
    print * (c.paper === 'gloss' ? 1.15 : 1) + 2 * (w + h) * rate,
  );
}`, test: `return jsx({"do":[["x","price({ format: 'A3', paper: 'matt', frame: 'none' })"],["x","price({ format: 'A1', paper: 'matt', frame: 'wood' })"],["x","price({ format: 'A3', paper: 'gloss', frame: 'black' })"]]},["200","1458","518"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>format</legend><label><input type="radio" name="format" value="A3" checked>A3</label>…</fieldset>` (the first one is chosen), a slider `<label>size <output>5</output><input type="range" name="size" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>format</legend><label><input type="radio" name="format" value="A3" checked>A3</label>…</fieldset>` (pehla chuna), slider `<label>size <output>5</output><input type="range" name="size" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 12px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Poster print</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Poster print"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  format: ['A3', 'A2', 'A1'],
  paper: ['matt', 'gloss'],
  frame: ['none', 'black', 'wood'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const [print, w, h] = {
    A3: [200, 30, 42],
    A2: [350, 42, 59],
    A1: [600, 59, 84],
  }[c.format];
  const rate = { none: 0, black: 2, wood: 3 }[c.frame];
  return Math.round(
    print * (c.paper === 'gloss' ? 1.15 : 1) + 2 * (w + h) * rate,
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  format: ['A3', 'A2', 'A1'],
  paper: ['matt', 'gloss'],
  frame: ['none', 'black', 'wood'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const [print, w, h] = {
    A3: [200, 30, 42],
    A2: [350, 42, 59],
    A1: [600, 59, 84],
  }[c.format];
  const rate = { none: 0, black: 2, wood: 3 }[c.frame];
  return Math.round(
    print * (c.paper === 'gloss' ? 1.15 : 1) + 2 * (w + h) * rate,
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["click","[name=\\"format\\"][value=\\"A1\\"]"],["click","[name=\\"frame\\"][value=\\"wood\\"]"],["x","read()"]]},[["[{ format: \\"A3\\", paper: \\"matt\\", frame: \\"none\\" }, 3]","[{ format: \\"A3\\", frame: \\"none\\", paper: \\"matt\\" }, 3]"],["{ format: \\"A1\\", paper: \\"matt\\", frame: \\"wood\\" }","{ format: \\"A1\\", frame: \\"wood\\", paper: \\"matt\\" }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): the poster in the middle: \`rect\` with the size in cm × 1.8 (rounded), fill \`#f4a261\`, the frame as stroke (\`black\`: \`#111\`, \`wood\`: \`#9c6b3f\`, \`stroke-width="8"\`; none: no stroke), and for gloss a light triangle \`polygon\` over the upper left half (\`fill="#ffffff55"\`: upper left, upper right, lower left corner). With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): poster beech mein: \`rect\` cm × 1.8 (round), fill \`#f4a261\`, frame stroke (\`black\`: \`#111\`, \`wood\`: \`#9c6b3f\`, \`stroke-width="8"\`; none: stroke nahi), gloss par halka triangle \`polygon\` upar-baayein aadhe par (\`fill="#ffffff55"\`: upar-baayan, upar-daayan, neeche-baayan kona). Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 12px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Poster print</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Poster print"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  format: ['A3', 'A2', 'A1'],
  paper: ['matt', 'gloss'],
  frame: ['none', 'black', 'wood'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const [print, w, h] = {
    A3: [200, 30, 42],
    A2: [350, 42, 59],
    A1: [600, 59, 84],
  }[c.format];
  const rate = { none: 0, black: 2, wood: 3 }[c.frame];
  return Math.round(
    print * (c.paper === 'gloss' ? 1.15 : 1) + 2 * (w + h) * rate,
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  format: ['A3', 'A2', 'A1'],
  paper: ['matt', 'gloss'],
  frame: ['none', 'black', 'wood'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const [print, w, h] = {
    A3: [200, 30, 42],
    A2: [350, 42, 59],
    A1: [600, 59, 84],
  }[c.format];
  const rate = { none: 0, black: 2, wood: 3 }[c.frame];
  return Math.round(
    print * (c.paper === 'gloss' ? 1.15 : 1) + 2 * (w + h) * rate,
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

function picture(c) {
  const [w, h] = { A3: [30, 42], A2: [42, 59], A1: [59, 84] }[c.format].map(
    (v) => Math.round(v * 1.8),
  );
  const x = 100 - w / 2;
  const y = 100 - h / 2;
  const stroke =
    c.frame === 'none'
      ? ''
      : \` stroke="\${c.frame === 'black' ? '#111' : '#9c6b3f'}" stroke-width="8"\`;
  const shine =
    c.paper === 'gloss'
      ? \`<polygon points="\${x},\${y} \${x + w},\${y} \${x},\${y + h}" fill="#ffffff55"/>\`
      : '';
  return \`<rect x="\${x}" y="\${y}" width="\${w}" height="\${h}" fill="#f4a261"\${stroke}/>\${shine}\`;
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ format: 'A1', paper: 'matt', frame: 'wood' })"],["click","[name=\\"format\\"][value=\\"A1\\"]"],["click","[name=\\"frame\\"][value=\\"wood\\"]"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹200\\", 1]","\\"<rect x=\\\\\\"47\\\\\\" y=\\\\\\"24.5\\\\\\" width=\\\\\\"106\\\\\\" height=\\\\\\"151\\\\\\" fill=\\\\\\"#f4a261\\\\\\" stroke=\\\\\\"#9c6b3f\\\\\\" stroke-width=\\\\\\"8\\\\\\"/>\\"","[\\"₹1,458\\", 1]"]);` } },
    { h: { en: 'Garden fence', hi: 'Baag ki fence' } },
    { result: 8 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ metres: 10, height: '80 cm', gate: 'no' }\`: a post stands every 2 m (one more than pieces; pieces rounded up); post 180, piece of fence 420 (80 cm) or 560 (120 cm); a gate replaces one piece and costs 2500.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ metres: 10, height: '80 cm', gate: 'no' }\`: har 2 m par ek post (tukdon se ek zyada; tukde upar round); post 180, fence ka tukda 420 (80 cm) ya 560 (120 cm); gate ek tukde ki jagah, 2500 ka.` }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 20px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Garden fence</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Garden fence"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  metres: [2, 30, 10],
  height: ['80 cm', '120 cm'],
  gate: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  metres: [2, 30, 10],
  height: ['80 cm', '120 cm'],
  gate: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const pieces = Math.ceil(c.metres / 2);
  const one = c.height === '80 cm' ? 420 : 560;
  const gate = c.gate === 'yes';
  return (
    (pieces + 1) * 180 +
    (gate ? pieces - 1 : pieces) * one +
    (gate ? 2500 : 0)
  );
}`, test: `return jsx({"do":[["x","price({ metres: 10, height: '80 cm', gate: 'no' })"],["x","price({ metres: 7, height: '120 cm', gate: 'no' })"],["x","price({ metres: 2, height: '80 cm', gate: 'yes' })"]]},["3180","3140","2860"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>height</legend><label><input type="radio" name="height" value="80 cm" checked>80 cm</label>…</fieldset>` (the first one is chosen), a slider `<label>metres <output>10</output><input type="range" name="metres" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>height</legend><label><input type="radio" name="height" value="80 cm" checked>80 cm</label>…</fieldset>` (pehla chuna), slider `<label>metres <output>10</output><input type="range" name="metres" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 20px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Garden fence</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Garden fence"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  metres: [2, 30, 10],
  height: ['80 cm', '120 cm'],
  gate: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const pieces = Math.ceil(c.metres / 2);
  const one = c.height === '80 cm' ? 420 : 560;
  const gate = c.gate === 'yes';
  return (
    (pieces + 1) * 180 +
    (gate ? pieces - 1 : pieces) * one +
    (gate ? 2500 : 0)
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  metres: [2, 30, 10],
  height: ['80 cm', '120 cm'],
  gate: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const pieces = Math.ceil(c.metres / 2);
  const one = c.height === '80 cm' ? 420 : 560;
  const gate = c.gate === 'yes';
  return (
    (pieces + 1) * 180 +
    (gate ? pieces - 1 : pieces) * one +
    (gate ? 2500 : 0)
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["input","[name=\\"metres\\"]","7"],["click","[name=\\"height\\"][value=\\"120 cm\\"]"],["x","read()"]]},[["[{ metres: 10, height: \\"80 cm\\", gate: \\"no\\" }, 3]","[{ gate: \\"no\\", height: \\"80 cm\\", metres: 10 }, 3]"],["{ metres: 7, height: \\"120 cm\\", gate: \\"no\\" }","{ gate: \\"no\\", height: \\"120 cm\\", metres: 7 }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): the posts as \`rect\` of width 4, \`#7a5230\`, standing on y 150, as high as the fence (40 or 60 px), evenly from x 20 to x 176 (rounded); between them two boards over the whole length (\`rect\` x 20, width 160, height 6, 12 and 28 px below the top of the posts, \`#c49a6c\`). With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): posts \`rect\` width 4, \`#7a5230\`, y 150 par khade, fence jitne oonche (40 ya 60 px), x 20 se 176 barabar (round); beech mein poori lambai ke do boards (\`rect\` x 20, width 160, height 6, posts ke upar se 12 aur 28 px neeche, \`#c49a6c\`). Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 20px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Garden fence</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Garden fence"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  metres: [2, 30, 10],
  height: ['80 cm', '120 cm'],
  gate: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const pieces = Math.ceil(c.metres / 2);
  const one = c.height === '80 cm' ? 420 : 560;
  const gate = c.gate === 'yes';
  return (
    (pieces + 1) * 180 +
    (gate ? pieces - 1 : pieces) * one +
    (gate ? 2500 : 0)
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  metres: [2, 30, 10],
  height: ['80 cm', '120 cm'],
  gate: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const pieces = Math.ceil(c.metres / 2);
  const one = c.height === '80 cm' ? 420 : 560;
  const gate = c.gate === 'yes';
  return (
    (pieces + 1) * 180 +
    (gate ? pieces - 1 : pieces) * one +
    (gate ? 2500 : 0)
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

function picture(c) {
  const h = c.height === '80 cm' ? 40 : 60;
  const pieces = Math.ceil(c.metres / 2);
  const top = 150 - h;
  let out = [12, 28]
    .map(
      (d) =>
        \`<rect x="20" y="\${top + d}" width="160" height="6" fill="#c49a6c"/>\`,
    )
    .join('');
  for (let i = 0; i <= pieces; i++)
    out += \`<rect x="\${Math.round(20 + (156 * i) / pieces)}" y="\${top}" width="4" height="\${h}" fill="#7a5230"/>\`;
  return out;
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ metres: 7, height: '120 cm', gate: 'no' })"],["input","[name=\\"metres\\"]","7"],["click","[name=\\"height\\"][value=\\"120 cm\\"]"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹3,180\\", 8]","\\"<rect x=\\\\\\"20\\\\\\" y=\\\\\\"102\\\\\\" width=\\\\\\"160\\\\\\" height=\\\\\\"6\\\\\\" fill=\\\\\\"#c49a6c\\\\\\"/><rect x=\\\\\\"20\\\\\\" y=\\\\\\"118\\\\\\" width=\\\\\\"160\\\\\\" height=\\\\\\"6\\\\\\" fill=\\\\\\"#c49a6c\\\\\\"/><rect x=\\\\\\"20\\\\\\" y=\\\\\\"90\\\\\\" width=\\\\\\"4\\\\\\" height=\\\\\\"60\\\\\\" fill=\\\\\\"#7a5230\\\\\\"/><rect x=\\\\\\"59\\\\\\" y=\\\\\\"90\\\\\\" width=\\\\\\"4\\\\\\" height=\\\\\\"60\\\\\\" fill=\\\\\\"#7a5230\\\\\\"/><rect x=\\\\\\"98\\\\\\" y=\\\\\\"90\\\\\\" width=\\\\\\"4\\\\\\" height=\\\\\\"60\\\\\\" fill=\\\\\\"#7a5230\\\\\\"/><rect x=\\\\\\"137\\\\\\" y=\\\\\\"90\\\\\\" width=\\\\\\"4\\\\\\" height=\\\\\\"60\\\\\\" fill=\\\\\\"#7a5230\\\\\\"/><rect x=\\\\\\"176\\\\\\" y=\\\\\\"90\\\\\\" width=\\\\\\"4\\\\\\" height=\\\\\\"60\\\\\\" fill=\\\\\\"#7a5230\\\\\\"/>\\"","[\\"₹3,140\\", 7]"]);` } },
    { h: { en: 'Phone plan', hi: 'Phone plan' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ data: 10, minutes: '200', people: 1 }\`: data: the first 5 GB cost 20 each, the next 15 GB 12 each, all more 5 each; unlimited minutes 99 more; for a family each further person pays half; rounded.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ data: 10, minutes: '200', people: 1 }\`: data: pehle 5 GB 20 har ek, agle 15 GB 12 har ek, baaki 5 har ek; unlimited minutes 99 zyada; family mein har agla insaan aadha; round.` }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 26px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Phone plan</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Phone plan"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  data: [1, 50, 10],
  minutes: ['200', 'unlimited'],
  people: [1, 5, 1],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  data: [1, 50, 10],
  minutes: ['200', 'unlimited'],
  people: [1, 5, 1],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const one =
    Math.min(c.data, 5) * 20 +
    Math.max(0, Math.min(c.data, 20) - 5) * 12 +
    Math.max(0, c.data - 20) * 5 +
    (c.minutes === 'unlimited' ? 99 : 0);
  return Math.round(one + ((c.people - 1) * one) / 2);
}`, test: `return jsx({"do":[["x","price({ data: 10, minutes: '200', people: 1 })"],["x","price({ data: 50, minutes: 'unlimited', people: 1 })"],["x","price({ data: 3, minutes: '200', people: 3 })"]]},["160","529","120"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>minutes</legend><label><input type="radio" name="minutes" value="200" checked>200</label>…</fieldset>` (the first one is chosen), a slider `<label>data <output>10</output><input type="range" name="data" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>minutes</legend><label><input type="radio" name="minutes" value="200" checked>200</label>…</fieldset>` (pehla chuna), slider `<label>data <output>10</output><input type="range" name="data" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 26px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Phone plan</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Phone plan"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  data: [1, 50, 10],
  minutes: ['200', 'unlimited'],
  people: [1, 5, 1],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const one =
    Math.min(c.data, 5) * 20 +
    Math.max(0, Math.min(c.data, 20) - 5) * 12 +
    Math.max(0, c.data - 20) * 5 +
    (c.minutes === 'unlimited' ? 99 : 0);
  return Math.round(one + ((c.people - 1) * one) / 2);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  data: [1, 50, 10],
  minutes: ['200', 'unlimited'],
  people: [1, 5, 1],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const one =
    Math.min(c.data, 5) * 20 +
    Math.max(0, Math.min(c.data, 20) - 5) * 12 +
    Math.max(0, c.data - 20) * 5 +
    (c.minutes === 'unlimited' ? 99 : 0);
  return Math.round(one + ((c.people - 1) * one) / 2);
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["input","[name=\\"data\\"]","50"],["click","[name=\\"minutes\\"][value=\\"unlimited\\"]"],["x","read()"]]},["[{ data: 10, minutes: \\"200\\", people: 1 }, 3]","{ data: 50, minutes: \\"unlimited\\", people: 1 }"]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): a ring for the data: a \`circle\` (radius 60, no fill, \`stroke="#0002"\`, \`stroke-width="16"\`) and a second one in \`#3b82f6\` with \`pathLength="100"\`, \`stroke-dasharray\` = data × 2 and 100, turned by −90° around the middle; in the middle \`10 GB\` (\`font-size="26"\`, y 109). With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): data ka ring: \`circle\` (radius 60, fill nahi, \`stroke="#0002"\`, \`stroke-width="16"\`) aur doosra \`#3b82f6\`, \`pathLength="100"\`, \`stroke-dasharray\` = data × 2 aur 100, beech ke gird −90° ghuma; beech mein \`10 GB\` (\`font-size="26"\`, y 109). Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 26px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Phone plan</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Phone plan"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  data: [1, 50, 10],
  minutes: ['200', 'unlimited'],
  people: [1, 5, 1],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const one =
    Math.min(c.data, 5) * 20 +
    Math.max(0, Math.min(c.data, 20) - 5) * 12 +
    Math.max(0, c.data - 20) * 5 +
    (c.minutes === 'unlimited' ? 99 : 0);
  return Math.round(one + ((c.people - 1) * one) / 2);
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  data: [1, 50, 10],
  minutes: ['200', 'unlimited'],
  people: [1, 5, 1],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const one =
    Math.min(c.data, 5) * 20 +
    Math.max(0, Math.min(c.data, 20) - 5) * 12 +
    Math.max(0, c.data - 20) * 5 +
    (c.minutes === 'unlimited' ? 99 : 0);
  return Math.round(one + ((c.people - 1) * one) / 2);
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

function picture(c) {
  const ring = (more) =>
    \`<circle cx="100" cy="100" r="60" fill="none" stroke-width="16" \${more}/>\`;
  return \`\${ring('stroke="#0002"')}\${ring(\`stroke="#3b82f6" pathLength="100" stroke-dasharray="\${c.data * 2} 100" transform="rotate(-90 100 100)"\`)}<text x="100" y="109" font-size="26" font-weight="700" text-anchor="middle" fill="currentColor">\${c.data} GB</text>\`;
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ data: 50, minutes: 'unlimited', people: 1 })"],["input","[name=\\"data\\"]","50"],["click","[name=\\"minutes\\"][value=\\"unlimited\\"]"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹160\\", 3]","\\"<circle cx=\\\\\\"100\\\\\\" cy=\\\\\\"100\\\\\\" r=\\\\\\"60\\\\\\" fill=\\\\\\"none\\\\\\" stroke-width=\\\\\\"16\\\\\\" stroke=\\\\\\"#0002\\\\\\"/><circle cx=\\\\\\"100\\\\\\" cy=\\\\\\"100\\\\\\" r=\\\\\\"60\\\\\\" fill=\\\\\\"none\\\\\\" stroke-width=\\\\\\"16\\\\\\" stroke=\\\\\\"#3b82f6\\\\\\" pathLength=\\\\\\"100\\\\\\" stroke-dasharray=\\\\\\"100 100\\\\\\" transform=\\\\\\"rotate(-90 100 100)\\\\\\"/><text x=\\\\\\"100\\\\\\" y=\\\\\\"109\\\\\\" font-size=\\\\\\"26\\\\\\" font-weight=\\\\\\"700\\\\\\" text-anchor=\\\\\\"middle\\\\\\" fill=\\\\\\"currentColor\\\\\\">50 GB</text>\\"","[\\"₹529\\", 3]"]);` } },
    { h: { en: 'Solar roof', hi: 'Solar roof' } },
    { result: 14 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ panels: 8, side: 'south', battery: 'no' }\`: not the price but the yield: kWh per year = panels × 0.4 kW × 1500 (\`south\`), 1300 (\`east-west\`), 900 (\`north\`); without a battery 40 % of it is used at home, with one 75 %. Give the used kWh, rounded.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ panels: 8, side: 'south', battery: 'no' }\`: price nahi, bijli: kWh per year = panels × 0.4 kW × 1500 (\`south\`), 1300 (\`east-west\`), 900 (\`north\`); bina battery 40 % ghar mein use, battery ke saath 75 %. Use hui kWh do, round.` }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 12px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Solar roof</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Solar roof"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  panels: [2, 18, 8],
  side: ['south', 'east-west', 'north'],
  battery: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  panels: [2, 18, 8],
  side: ['south', 'east-west', 'north'],
  battery: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const sun = { south: 1500, 'east-west': 1300, north: 900 }[c.side];
  return Math.round(
    c.panels * 0.4 * sun * (c.battery === 'yes' ? 0.75 : 0.4),
  );
}`, test: `return jsx({"do":[["x","price({ panels: 8, side: 'south', battery: 'no' })"],["x","price({ panels: 8, side: 'north', battery: 'no' })"],["x","price({ panels: 18, side: 'east-west', battery: 'yes' })"]]},["1920","1152","7020"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>side</legend><label><input type="radio" name="side" value="south" checked>south</label>…</fieldset>` (the first one is chosen), a slider `<label>panels <output>8</output><input type="range" name="panels" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>side</legend><label><input type="radio" name="side" value="south" checked>south</label>…</fieldset>` (pehla chuna), slider `<label>panels <output>8</output><input type="range" name="panels" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 12px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Solar roof</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Solar roof"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  panels: [2, 18, 8],
  side: ['south', 'east-west', 'north'],
  battery: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const sun = { south: 1500, 'east-west': 1300, north: 900 }[c.side];
  return Math.round(
    c.panels * 0.4 * sun * (c.battery === 'yes' ? 0.75 : 0.4),
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  panels: [2, 18, 8],
  side: ['south', 'east-west', 'north'],
  battery: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const sun = { south: 1500, 'east-west': 1300, north: 900 }[c.side];
  return Math.round(
    c.panels * 0.4 * sun * (c.battery === 'yes' ? 0.75 : 0.4),
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["click","[name=\\"side\\"][value=\\"north\\"]"],["x","read()"]]},[["[{ panels: 8, side: \\"south\\", battery: \\"no\\" }, 3]","[{ battery: \\"no\\", panels: 8, side: \\"south\\" }, 3]"],["{ panels: 8, side: \\"north\\", battery: \\"no\\" }","{ battery: \\"no\\", panels: 8, side: \\"north\\" }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): the roof (\`polygon\` 20,160 180,160 160,60 40,60 in \`#b5533c\`) and the panels in rows of 6 (\`rect\` 17 × 26, \`#12355b\`, x = \`44 + 19 × column\`, y = \`68 + 30 × row\`); with a battery a green \`rect\` (24 × 14, \`#34d399\`) at (88, 170). With each \`input\` (and at the start) draw it into \`#view\`, write \`1,920 kWh\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): chhat (\`polygon\` 20,160 180,160 160,60 40,60 \`#b5533c\`) aur panels 6 ki rows mein (\`rect\` 17 × 26, \`#12355b\`, x = \`44 + 19 × column\`, y = \`68 + 30 × row\`); battery ho toh hara \`rect\` (24 × 14, \`#34d399\`) (88, 170) par. Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, \`1,920 kWh\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 12px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Solar roof</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Solar roof"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  panels: [2, 18, 8],
  side: ['south', 'east-west', 'north'],
  battery: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const sun = { south: 1500, 'east-west': 1300, north: 900 }[c.side];
  return Math.round(
    c.panels * 0.4 * sun * (c.battery === 'yes' ? 0.75 : 0.4),
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  panels: [2, 18, 8],
  side: ['south', 'east-west', 'north'],
  battery: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const sun = { south: 1500, 'east-west': 1300, north: 900 }[c.side];
  return Math.round(
    c.panels * 0.4 * sun * (c.battery === 'yes' ? 0.75 : 0.4),
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

function picture(c) {
  let out =
    '<polygon points="20,160 180,160 160,60 40,60" fill="#b5533c"/>';
  for (let i = 0; i < c.panels; i++)
    out += \`<rect x="\${44 + 19 * (i % 6)}" y="\${68 + 30 * Math.floor(i / 6)}" width="17" height="26" fill="#12355b"/>\`;
  return (
    out +
    (c.battery === 'yes'
      ? '<rect x="88" y="170" width="24" height="14" fill="#34d399"/>'
      : '')
  );
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`\${price(c).toLocaleString('en-IN')} kWh\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ panels: 8, side: 'north', battery: 'no' })"],["click","[name=\\"side\\"][value=\\"north\\"]"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"1,920 kWh\\", 9]","\\"<polygon points=\\\\\\"20,160 180,160 160,60 40,60\\\\\\" fill=\\\\\\"#b5533c\\\\\\"/><rect x=\\\\\\"44\\\\\\" y=\\\\\\"68\\\\\\" width=\\\\\\"17\\\\\\" height=\\\\\\"26\\\\\\" fill=\\\\\\"#12355b\\\\\\"/><rect x=\\\\\\"63\\\\\\" y=\\\\\\"68\\\\\\" width=\\\\\\"17\\\\\\" height=\\\\\\"26\\\\\\" fill=\\\\\\"#12355b\\\\\\"/><rect x=\\\\\\"82\\\\\\" y=\\\\\\"68\\\\\\" width=\\\\\\"17\\\\\\" height=\\\\\\"26\\\\\\" fill=\\\\\\"#12355b\\\\\\"/><rect x=\\\\\\"101\\\\\\" y=\\\\\\"68\\\\\\" width=\\\\\\"17\\\\\\" height=\\\\\\"26\\\\\\" fill=\\\\\\"#12355b\\\\\\"/><rect x=\\\\\\"120\\\\\\" y=\\\\\\"68\\\\\\" width=\\\\\\"17\\\\\\" height=\\\\\\"26\\\\\\" fill=\\\\\\"#12355b\\\\\\"/><rect x=\\\\\\"139\\\\\\" y=\\\\\\"68\\\\\\" width=\\\\\\"17\\\\\\" height=\\\\\\"26\\\\\\" fill=\\\\\\"#12355b\\\\\\"/><rect x=\\\\\\"44\\\\\\" y=\\\\\\"98\\\\\\" width=\\\\\\"17\\\\\\" height=\\\\\\"26\\\\\\" fill=\\\\\\"#12355b\\\\\\"/><rect x=\\\\\\"63\\\\\\" y=\\\\\\"98\\\\\\" width=\\\\\\"17\\\\\\" height=\\\\\\"26\\\\\\" fill=\\\\\\"#12355b\\\\\\"/>\\"","[\\"1,152 kWh\\", 9]"]);` } },
    { h: { en: 'Bicycle', hi: 'Cycle' } },
    { result: 17 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ frame: 'city', gears: 7, light: 'no' }\`: \`city\` 9000, \`mountain\` 14000, \`race\` 26000; gears above the first 150 each; light 700; a race bike with more than 20 gears is not made: give \`0\`.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ frame: 'city', gears: 7, light: 'no' }\`: \`city\` 9000, \`mountain\` 14000, \`race\` 26000; pehle ke upar har gear 150; light 700; 20 se zyada gears wali race bike nahi banti: \`0\` do.` }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 20px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Bicycle</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Bicycle"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  frame: ['city', 'mountain', 'race'],
  gears: [1, 24, 7],
  light: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  frame: ['city', 'mountain', 'race'],
  gears: [1, 24, 7],
  light: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  if (c.frame === 'race' && c.gears > 20) return 0;
  return (
    { city: 9000, mountain: 14000, race: 26000 }[c.frame] +
    (c.gears - 1) * 150 +
    (c.light === 'yes' ? 700 : 0)
  );
}`, test: `return jsx({"do":[["x","price({ frame: 'city', gears: 7, light: 'no' })"],["x","price({ frame: 'race', gears: 21, light: 'no' })"],["x","price({ frame: 'mountain', gears: 24, light: 'yes' })"]]},["9900","0","18150"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>frame</legend><label><input type="radio" name="frame" value="city" checked>city</label>…</fieldset>` (the first one is chosen), a slider `<label>gears <output>7</output><input type="range" name="gears" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>frame</legend><label><input type="radio" name="frame" value="city" checked>city</label>…</fieldset>` (pehla chuna), slider `<label>gears <output>7</output><input type="range" name="gears" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 20px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Bicycle</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Bicycle"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  frame: ['city', 'mountain', 'race'],
  gears: [1, 24, 7],
  light: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  if (c.frame === 'race' && c.gears > 20) return 0;
  return (
    { city: 9000, mountain: 14000, race: 26000 }[c.frame] +
    (c.gears - 1) * 150 +
    (c.light === 'yes' ? 700 : 0)
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  frame: ['city', 'mountain', 'race'],
  gears: [1, 24, 7],
  light: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  if (c.frame === 'race' && c.gears > 20) return 0;
  return (
    { city: 9000, mountain: 14000, race: 26000 }[c.frame] +
    (c.gears - 1) * 150 +
    (c.light === 'yes' ? 700 : 0)
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["click","[name=\\"frame\\"][value=\\"race\\"]"],["input","[name=\\"gears\\"]","21"],["x","read()"]]},["[{ frame: \\"city\\", gears: 7, light: \\"no\\" }, 3]","{ frame: \\"race\\", gears: 21, light: \\"no\\" }"]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): two wheels (circles at (55, 130) and (145, 130), radius 32, no fill, stroke \`currentColor\`, width 3 for \`race\`, 5 for \`city\`, 8 for \`mountain\`), the frame as \`polyline\` \`55,130 85,85 130,85 145,130 100,130 55,130\` (no fill, \`#e4572e\`, width 5) and with light a yellow circle (radius 7, \`#fde047\`) at (140, 78). With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): do pahiye (circles (55, 130) aur (145, 130), radius 32, fill nahi, stroke \`currentColor\`, width \`race\` 3, \`city\` 5, \`mountain\` 8), frame \`polyline\` \`55,130 85,85 130,85 145,130 100,130 55,130\` (fill nahi, \`#e4572e\`, width 5) aur light par peela circle (radius 7, \`#fde047\`) (140, 78) par. Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  h2 { margin: 0 0 12px; font-size: 25px; }
  .view { position: relative; display: grid; place-items: center; padding: 12px; border-radius: 20px; background: var(--card); }
  #view { width: 210px; }
  #price { position: absolute; right: 14px; top: 12px; padding: 8px 15px; border-radius: 99px; background: var(--accent); color: var(--on); font-size: 19px; font-weight: 700; }
  #f { display: grid; gap: 14px; margin-top: 16px; }
  fieldset { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; }
  legend, #f > label { padding: 0 0 6px; color: var(--soft); text-transform: capitalize; }
  fieldset label { padding: 10px 15px; border: 1.5px solid var(--line); border-radius: 12px; background: var(--card); }
  fieldset label:has(:checked) { border-color: var(--accent); background: var(--accent); color: var(--on); }
  fieldset input { position: absolute; opacity: 0; }
  #f > label { display: grid; gap: 6px; }
  #f input[type=range] { width: 100%; accent-color: var(--accent); }
}
</style>
<h2>Bicycle</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Bicycle"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  frame: ['city', 'mountain', 'race'],
  gears: [1, 24, 7],
  light: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  if (c.frame === 'race' && c.gears > 20) return 0;
  return (
    { city: 9000, mountain: 14000, race: 26000 }[c.frame] +
    (c.gears - 1) * 150 +
    (c.light === 'yes' ? 700 : 0)
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  frame: ['city', 'mountain', 'race'],
  gears: [1, 24, 7],
  light: ['no', 'yes'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  if (c.frame === 'race' && c.gears > 20) return 0;
  return (
    { city: 9000, mountain: 14000, race: 26000 }[c.frame] +
    (c.gears - 1) * 150 +
    (c.light === 'yes' ? 700 : 0)
  );
}

const slider = ([first]) => typeof first === 'number';
$('#f').innerHTML = Object.entries(OPTIONS)
  .map(([name, v]) =>
    slider(v)
      ? \`<label>\${name} <output>\${v[2]}</output><input type="range" name="\${name}" min="\${v[0]}" max="\${v[1]}" value="\${v[2]}"></label>\`
      : \`<fieldset><legend>\${name}</legend>\${v.map((x, i) => \`<label><input type="radio" name="\${name}" value="\${x}"\${i ? '' : ' checked'}>\${x}</label>\`).join('')}</fieldset>\`,
  )
  .join('');
function read() {
  const data = Object.fromEntries(new FormData($('#f')));
  for (const [name, v] of Object.entries(OPTIONS))
    if (slider(v)) data[name] = Number(data[name]);
  return data;
}

function picture(c) {
  const width = { race: 3, city: 5, mountain: 8 }[c.frame];
  const wheel = (x) =>
    \`<circle cx="\${x}" cy="130" r="32" fill="none" stroke="currentColor" stroke-width="\${width}"/>\`;
  const lamp =
    c.light === 'yes'
      ? '<circle cx="140" cy="78" r="7" fill="#fde047"/>'
      : '';
  return \`\${wheel(55)}\${wheel(145)}<polyline points="55,130 85,85 130,85 145,130 100,130 55,130" fill="none" stroke="#e4572e" stroke-width="5"/>\${lamp}\`;
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ frame: 'race', gears: 21, light: 'no' })"],["click","[name=\\"frame\\"][value=\\"race\\"]"],["input","[name=\\"gears\\"]","21"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹9,900\\", 3]","\\"<circle cx=\\\\\\"55\\\\\\" cy=\\\\\\"130\\\\\\" r=\\\\\\"32\\\\\\" fill=\\\\\\"none\\\\\\" stroke=\\\\\\"currentColor\\\\\\" stroke-width=\\\\\\"3\\\\\\"/><circle cx=\\\\\\"145\\\\\\" cy=\\\\\\"130\\\\\\" r=\\\\\\"32\\\\\\" fill=\\\\\\"none\\\\\\" stroke=\\\\\\"currentColor\\\\\\" stroke-width=\\\\\\"3\\\\\\"/><polyline points=\\\\\\"55,130 85,85 130,85 145,130 100,130 55,130\\\\\\" fill=\\\\\\"none\\\\\\" stroke=\\\\\\"#e4572e\\\\\\" stroke-width=\\\\\\"5\\\\\\"/>\\"","[\\"₹0\\", 3]"]);` } },
  ],
};
