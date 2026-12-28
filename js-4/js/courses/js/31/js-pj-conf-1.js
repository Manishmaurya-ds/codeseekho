export default {
  id: 'js-pj-conf-1',
  title: { en: 'Configurators: food, clothes and home', hi: 'Configurators: khana, kapde aur ghar' },
  blocks: [
    { en: 'Choose, see it at once, know the price at once. Car makers, kitchen shops and pizza services live from such pages. The options are **data**; form, picture and price follow from them.', hi: 'Chuno, turant dekho, turant price. Car companies, kitchen shops, pizza services aise pages se chalte hain. Options **data** hain; form, tasveer aur price usi se.' },
    { h: { en: 'Pizza', hi: 'Pizza' } },
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ size: '26 cm', base: 'tomato', extra: 'none' }\`: \`26 cm\` 220, \`32 cm\` 320, \`40 cm\` 450; a white base 30 more; olives 40, mushrooms 50, \`both\` 80; the biggest one gets toppings for half.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ size: '26 cm', base: 'tomato', extra: 'none' }\`: \`26 cm\` 220, \`32 cm\` 320, \`40 cm\` 450; white base 30 zyada; olives 40, mushrooms 50, \`both\` 80; sabse bade par toppings aadhe.` }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<h2>Pizza</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Pizza"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  size: ['26 cm', '32 cm', '40 cm'],
  base: ['tomato', 'white'],
  extra: ['none', 'olives', 'mushrooms', 'both'],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  size: ['26 cm', '32 cm', '40 cm'],
  base: ['tomato', 'white'],
  extra: ['none', 'olives', 'mushrooms', 'both'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const size = { '26 cm': 220, '32 cm': 320, '40 cm': 450 }[c.size];
  const extra = { none: 0, olives: 40, mushrooms: 50, both: 80 }[c.extra];
  return (
    size +
    (c.base === 'white' ? 30 : 0) +
    (c.size === '40 cm' ? extra / 2 : extra)
  );
}`, test: `return jsx({"do":[["x","price({ size: '26 cm', base: 'tomato', extra: 'none' })"],["x","price({ size: '40 cm', base: 'tomato', extra: 'both' })"],["x","price({ size: '26 cm', base: 'white', extra: 'olives' })"]]},["220","490","290"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>size</legend><label><input type="radio" name="size" value="26 cm" checked>26 cm</label>…</fieldset>` (the first one is chosen), a slider `<label>size <output>5</output><input type="range" name="size" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>size</legend><label><input type="radio" name="size" value="26 cm" checked>26 cm</label>…</fieldset>` (pehla chuna), slider `<label>size <output>5</output><input type="range" name="size" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<h2>Pizza</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Pizza"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  size: ['26 cm', '32 cm', '40 cm'],
  base: ['tomato', 'white'],
  extra: ['none', 'olives', 'mushrooms', 'both'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const size = { '26 cm': 220, '32 cm': 320, '40 cm': 450 }[c.size];
  const extra = { none: 0, olives: 40, mushrooms: 50, both: 80 }[c.extra];
  return (
    size +
    (c.base === 'white' ? 30 : 0) +
    (c.size === '40 cm' ? extra / 2 : extra)
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  size: ['26 cm', '32 cm', '40 cm'],
  base: ['tomato', 'white'],
  extra: ['none', 'olives', 'mushrooms', 'both'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const size = { '26 cm': 220, '32 cm': 320, '40 cm': 450 }[c.size];
  const extra = { none: 0, olives: 40, mushrooms: 50, both: 80 }[c.extra];
  return (
    size +
    (c.base === 'white' ? 30 : 0) +
    (c.size === '40 cm' ? extra / 2 : extra)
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
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["click","[name=\\"size\\"][value=\\"40 cm\\"]"],["click","[name=\\"extra\\"][value=\\"both\\"]"],["x","read()"]]},[["[{ size: \\"26 cm\\", base: \\"tomato\\", extra: \\"none\\" }, 3]","[{ base: \\"tomato\\", extra: \\"none\\", size: \\"26 cm\\" }, 3]"],["{ size: \\"40 cm\\", base: \\"tomato\\", extra: \\"both\\" }","{ base: \\"tomato\\", extra: \\"both\\", size: \\"40 cm\\" }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): a circle in the middle (100, 100) with radius 55, 68 or 84 and the colour \`#d9a35b\`, a second one 10 smaller in \`#c8432b\` (white base: \`#f3e6c8\`), and 6 pieces of topping (circles of radius 6, \`#2f3b1f\` for olives, \`#b89b7a\` for mushrooms, \`both\`: alternating) on a circle of 0.55 × radius. With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): beech (100, 100) mein circle radius 55, 68 ya 84, rang \`#d9a35b\`, doosra 10 chhota \`#c8432b\` (white base: \`#f3e6c8\`), aur 6 topping ke tukde (radius 6 circles, olives \`#2f3b1f\`, mushrooms \`#b89b7a\`, \`both\`: baari baari) 0.55 × radius ke circle par. Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<h2>Pizza</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Pizza"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  size: ['26 cm', '32 cm', '40 cm'],
  base: ['tomato', 'white'],
  extra: ['none', 'olives', 'mushrooms', 'both'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const size = { '26 cm': 220, '32 cm': 320, '40 cm': 450 }[c.size];
  const extra = { none: 0, olives: 40, mushrooms: 50, both: 80 }[c.extra];
  return (
    size +
    (c.base === 'white' ? 30 : 0) +
    (c.size === '40 cm' ? extra / 2 : extra)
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
  size: ['26 cm', '32 cm', '40 cm'],
  base: ['tomato', 'white'],
  extra: ['none', 'olives', 'mushrooms', 'both'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const size = { '26 cm': 220, '32 cm': 320, '40 cm': 450 }[c.size];
  const extra = { none: 0, olives: 40, mushrooms: 50, both: 80 }[c.extra];
  return (
    size +
    (c.base === 'white' ? 30 : 0) +
    (c.size === '40 cm' ? extra / 2 : extra)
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
  const r = { '26 cm': 55, '32 cm': 68, '40 cm': 84 }[c.size];
  const dots = [0, 1, 2, 3, 4, 5].map((i) => {
    if (c.extra === 'none') return '';
    const a = (i / 6) * 2 * Math.PI;
    const olive =
      c.extra === 'olives' || (c.extra === 'both' && i % 2 === 0);
    return \`<circle cx="\${Math.round(100 + r * 0.55 * Math.cos(a))}" cy="\${Math.round(100 + r * 0.55 * Math.sin(a))}" r="6" fill="\${olive ? '#2f3b1f' : '#b89b7a'}"/>\`;
  });
  return \`<circle cx="100" cy="100" r="\${r}" fill="#d9a35b"/><circle cx="100" cy="100" r="\${r - 10}" fill="\${c.base === 'white' ? '#f3e6c8' : '#c8432b'}"/>\${dots.join('')}\`;
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ size: '40 cm', base: 'tomato', extra: 'both' })"],["click","[name=\\"size\\"][value=\\"40 cm\\"]"],["click","[name=\\"extra\\"][value=\\"both\\"]"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹220\\", 2]","\\"<circle cx=\\\\\\"100\\\\\\" cy=\\\\\\"100\\\\\\" r=\\\\\\"84\\\\\\" fill=\\\\\\"#d9a35b\\\\\\"/><circle cx=\\\\\\"100\\\\\\" cy=\\\\\\"100\\\\\\" r=\\\\\\"74\\\\\\" fill=\\\\\\"#c8432b\\\\\\"/><circle cx=\\\\\\"146\\\\\\" cy=\\\\\\"100\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"#2f3b1f\\\\\\"/><circle cx=\\\\\\"123\\\\\\" cy=\\\\\\"140\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"#b89b7a\\\\\\"/><circle cx=\\\\\\"77\\\\\\" cy=\\\\\\"140\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"#2f3b1f\\\\\\"/><circle cx=\\\\\\"54\\\\\\" cy=\\\\\\"100\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"#b89b7a\\\\\\"/><circle cx=\\\\\\"77\\\\\\" cy=\\\\\\"60\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"#2f3b1f\\\\\\"/><circle cx=\\\\\\"123\\\\\\" cy=\\\\\\"60\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"#b89b7a\\\\\\"/>\\"","[\\"₹490\\", 8]"]);` } },
    { h: { en: 'T-shirt print', hi: 'T-shirt print' } },
    { result: 5 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ color: 'white', side: 'front', pieces: 10 }\`: one shirt 350, dark colours (\`black\`, \`navy\`) 40 more; printing both sides 120 more; from 10 pieces 10 % off, from 50 pieces 25 %; all pieces together, rounded.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ color: 'white', side: 'front', pieces: 10 }\`: ek shirt 350, gehre rang (\`black\`, \`navy\`) 40 zyada; dono taraf print 120 zyada; 10 pieces se 10 % off, 50 se 25 %; saare pieces ka, round.` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<h2>T-shirt print</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="T-shirt print"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  color: ['white', 'black', 'navy', 'coral'],
  side: ['front', 'both sides'],
  pieces: [1, 60, 10],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  color: ['white', 'black', 'navy', 'coral'],
  side: ['front', 'both sides'],
  pieces: [1, 60, 10],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const one =
    350 +
    (['black', 'navy'].includes(c.color) ? 40 : 0) +
    (c.side === 'both sides' ? 120 : 0);
  const off = c.pieces >= 50 ? 0.25 : c.pieces >= 10 ? 0.1 : 0;
  return Math.round(one * c.pieces * (1 - off));
}`, test: `return jsx({"do":[["x","price({ color: 'white', side: 'front', pieces: 10 })"],["x","price({ color: 'navy', side: 'front', pieces: 50 })"],["x","price({ color: 'white', side: 'both sides', pieces: 9 })"]]},["3150","14625","4230"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>color</legend><label><input type="radio" name="color" value="white" checked>white</label>…</fieldset>` (the first one is chosen), a slider `<label>pieces <output>10</output><input type="range" name="pieces" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>color</legend><label><input type="radio" name="color" value="white" checked>white</label>…</fieldset>` (pehla chuna), slider `<label>pieces <output>10</output><input type="range" name="pieces" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<h2>T-shirt print</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="T-shirt print"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  color: ['white', 'black', 'navy', 'coral'],
  side: ['front', 'both sides'],
  pieces: [1, 60, 10],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const one =
    350 +
    (['black', 'navy'].includes(c.color) ? 40 : 0) +
    (c.side === 'both sides' ? 120 : 0);
  const off = c.pieces >= 50 ? 0.25 : c.pieces >= 10 ? 0.1 : 0;
  return Math.round(one * c.pieces * (1 - off));
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  color: ['white', 'black', 'navy', 'coral'],
  side: ['front', 'both sides'],
  pieces: [1, 60, 10],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const one =
    350 +
    (['black', 'navy'].includes(c.color) ? 40 : 0) +
    (c.side === 'both sides' ? 120 : 0);
  const off = c.pieces >= 50 ? 0.25 : c.pieces >= 10 ? 0.1 : 0;
  return Math.round(one * c.pieces * (1 - off));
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
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["click","[name=\\"color\\"][value=\\"navy\\"]"],["input","[name=\\"pieces\\"]","50"],["x","read()"]]},[["[{ color: \\"white\\", side: \\"front\\", pieces: 10 }, 3]","[{ color: \\"white\\", pieces: 10, side: \\"front\\" }, 3]"],["{ color: \\"navy\\", side: \\"front\\", pieces: 50 }","{ color: \\"navy\\", pieces: 50, side: \\"front\\" }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): the shirt as one path (\`M60 50 L85 38 Q100 52 115 38 L140 50 L160 85 L140 95 L136 82 V165 H64 V82 L60 95 L40 85 Z\`) filled with the colour (\`coral\`: \`#ff7f6b\`, \`navy\`: \`#1b2a4a\`, \`black\`: \`#1c1c1c\`), stroke \`#0003\`, and the text \`JS\` (x 100, y 115, \`font-size="34"\`, centred) in \`#222\` on white and coral, otherwise white. With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): shirt ek path (\`M60 50 L85 38 Q100 52 115 38 L140 50 L160 85 L140 95 L136 82 V165 H64 V82 L60 95 L40 85 Z\`) rang se bhari (\`coral\`: \`#ff7f6b\`, \`navy\`: \`#1b2a4a\`, \`black\`: \`#1c1c1c\`), stroke \`#0003\`, aur text \`JS\` (x 100, y 115, \`font-size="34"\`, beech) white aur coral par \`#222\`, warna white. Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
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
<h2>T-shirt print</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="T-shirt print"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  color: ['white', 'black', 'navy', 'coral'],
  side: ['front', 'both sides'],
  pieces: [1, 60, 10],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const one =
    350 +
    (['black', 'navy'].includes(c.color) ? 40 : 0) +
    (c.side === 'both sides' ? 120 : 0);
  const off = c.pieces >= 50 ? 0.25 : c.pieces >= 10 ? 0.1 : 0;
  return Math.round(one * c.pieces * (1 - off));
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
  color: ['white', 'black', 'navy', 'coral'],
  side: ['front', 'both sides'],
  pieces: [1, 60, 10],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const one =
    350 +
    (['black', 'navy'].includes(c.color) ? 40 : 0) +
    (c.side === 'both sides' ? 120 : 0);
  const off = c.pieces >= 50 ? 0.25 : c.pieces >= 10 ? 0.1 : 0;
  return Math.round(one * c.pieces * (1 - off));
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
  const fill = {
    white: 'white',
    black: '#1c1c1c',
    navy: '#1b2a4a',
    coral: '#ff7f6b',
  }[c.color];
  const ink = ['white', 'coral'].includes(c.color) ? '#222' : 'white';
  return \`<path d="M60 50 L85 38 Q100 52 115 38 L140 50 L160 85 L140 95 L136 82 V165 H64 V82 L60 95 L40 85 Z" fill="\${fill}" stroke="#0003"/><text x="100" y="115" font-size="34" font-weight="800" text-anchor="middle" fill="\${ink}">JS</text>\`;
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ color: 'navy', side: 'front', pieces: 50 })"],["click","[name=\\"color\\"][value=\\"navy\\"]"],["input","[name=\\"pieces\\"]","50"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹3,150\\", 2]","\\"<path d=\\\\\\"M60 50 L85 38 Q100 52 115 38 L140 50 L160 85 L140 95 L136 82 V165 H64 V82 L60 95 L40 85 Z\\\\\\" fill=\\\\\\"#1b2a4a\\\\\\" stroke=\\\\\\"#0003\\\\\\"/><text x=\\\\\\"100\\\\\\" y=\\\\\\"115\\\\\\" font-size=\\\\\\"34\\\\\\" font-weight=\\\\\\"800\\\\\\" text-anchor=\\\\\\"middle\\\\\\" fill=\\\\\\"white\\\\\\">JS</text>\\"","[\\"₹14,625\\", 2]"]);` } },
    { h: { en: 'Birthday cake', hi: 'Birthday cake' } },
    { result: 8 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ layers: 2, taste: 'vanilla', candles: 5 }\`: each layer 350, \`chocolate\` 60 and \`mango\` 90 more per layer, a candle 5; from 3 layers on delivery is included, otherwise 100.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ layers: 2, taste: 'vanilla', candles: 5 }\`: har layer 350, \`chocolate\` 60 aur \`mango\` 90 per layer zyada, candle 5; 3 layers se delivery shaamil, warna 100.` }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<h2>Birthday cake</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Birthday cake"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  layers: [1, 4, 2],
  taste: ['vanilla', 'chocolate', 'mango'],
  candles: [0, 12, 5],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  layers: [1, 4, 2],
  taste: ['vanilla', 'chocolate', 'mango'],
  candles: [0, 12, 5],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const more = { vanilla: 0, chocolate: 60, mango: 90 }[c.taste];
  return (
    c.layers * (350 + more) + c.candles * 5 + (c.layers >= 3 ? 0 : 100)
  );
}`, test: `return jsx({"do":[["x","price({ layers: 2, taste: 'vanilla', candles: 5 })"],["x","price({ layers: 3, taste: 'mango', candles: 5 })"],["x","price({ layers: 1, taste: 'chocolate', candles: 0 })"]]},["825","1345","510"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>taste</legend><label><input type="radio" name="taste" value="vanilla" checked>vanilla</label>…</fieldset>` (the first one is chosen), a slider `<label>layers <output>2</output><input type="range" name="layers" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>taste</legend><label><input type="radio" name="taste" value="vanilla" checked>vanilla</label>…</fieldset>` (pehla chuna), slider `<label>layers <output>2</output><input type="range" name="layers" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<h2>Birthday cake</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Birthday cake"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  layers: [1, 4, 2],
  taste: ['vanilla', 'chocolate', 'mango'],
  candles: [0, 12, 5],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const more = { vanilla: 0, chocolate: 60, mango: 90 }[c.taste];
  return (
    c.layers * (350 + more) + c.candles * 5 + (c.layers >= 3 ? 0 : 100)
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  layers: [1, 4, 2],
  taste: ['vanilla', 'chocolate', 'mango'],
  candles: [0, 12, 5],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const more = { vanilla: 0, chocolate: 60, mango: 90 }[c.taste];
  return (
    c.layers * (350 + more) + c.candles * 5 + (c.layers >= 3 ? 0 : 100)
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
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["input","[name=\\"layers\\"]","3"],["click","[name=\\"taste\\"][value=\\"mango\\"]"],["x","read()"]]},[["[{ layers: 2, taste: \\"vanilla\\", candles: 5 }, 3]","[{ candles: 5, layers: 2, taste: \\"vanilla\\" }, 3]"],["{ layers: 3, taste: \\"mango\\", candles: 5 }","{ candles: 5, layers: 3, taste: \\"mango\\" }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): layers from below: \`rect\` number i (from 0) with x \`40 + 12 i\`, y \`150 − 30 i\`, width \`120 − 24 i\`, height 28, \`rx="6"\`, colour \`#f6e3b4\`, \`#6b3f2a\` or \`#f6b13d\`; the candles stand on the highest layer: thin \`rect\` 3 × 16 in \`#e63946\`, evenly between the edges (x = left + width × (k + 0.5) / n − 1.5, two digits at most). With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): layers neeche se: \`rect\` number i (0 se) x \`40 + 12 i\`, y \`150 − 30 i\`, width \`120 − 24 i\`, height 28, \`rx="6"\`, rang \`#f6e3b4\`, \`#6b3f2a\` ya \`#f6b13d\`; candles sabse upar ki layer par: patle \`rect\` 3 × 16 \`#e63946\`, kinaron ke beech barabar (x = left + width × (k + 0.5) / n − 1.5, max do digits). Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<h2>Birthday cake</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Birthday cake"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  layers: [1, 4, 2],
  taste: ['vanilla', 'chocolate', 'mango'],
  candles: [0, 12, 5],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const more = { vanilla: 0, chocolate: 60, mango: 90 }[c.taste];
  return (
    c.layers * (350 + more) + c.candles * 5 + (c.layers >= 3 ? 0 : 100)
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
  layers: [1, 4, 2],
  taste: ['vanilla', 'chocolate', 'mango'],
  candles: [0, 12, 5],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const more = { vanilla: 0, chocolate: 60, mango: 90 }[c.taste];
  return (
    c.layers * (350 + more) + c.candles * 5 + (c.layers >= 3 ? 0 : 100)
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
  const fill = {
    vanilla: '#f6e3b4',
    chocolate: '#6b3f2a',
    mango: '#f6b13d',
  }[c.taste];
  let out = '';
  for (let i = 0; i < c.layers; i++)
    out += \`<rect x="\${40 + 12 * i}" y="\${150 - 30 * i}" width="\${120 - 24 * i}" height="28" rx="6" fill="\${fill}"/>\`;
  const top = c.layers - 1;
  for (let k = 0; k < c.candles; k++) {
    const x =
      40 + 12 * top + ((120 - 24 * top) * (k + 0.5)) / c.candles - 1.5;
    out += \`<rect x="\${Number(x.toFixed(2))}" y="\${134 - 30 * top}" width="3" height="16" fill="#e63946"/>\`;
  }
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
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ layers: 3, taste: 'mango', candles: 5 })"],["input","[name=\\"layers\\"]","3"],["click","[name=\\"taste\\"][value=\\"mango\\"]"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹825\\", 7]","\\"<rect x=\\\\\\"40\\\\\\" y=\\\\\\"150\\\\\\" width=\\\\\\"120\\\\\\" height=\\\\\\"28\\\\\\" rx=\\\\\\"6\\\\\\" fill=\\\\\\"#f6b13d\\\\\\"/><rect x=\\\\\\"52\\\\\\" y=\\\\\\"120\\\\\\" width=\\\\\\"96\\\\\\" height=\\\\\\"28\\\\\\" rx=\\\\\\"6\\\\\\" fill=\\\\\\"#f6b13d\\\\\\"/><rect x=\\\\\\"64\\\\\\" y=\\\\\\"90\\\\\\" width=\\\\\\"72\\\\\\" height=\\\\\\"28\\\\\\" rx=\\\\\\"6\\\\\\" fill=\\\\\\"#f6b13d\\\\\\"/><rect x=\\\\\\"69.7\\\\\\" y=\\\\\\"74\\\\\\" width=\\\\\\"3\\\\\\" height=\\\\\\"16\\\\\\" fill=\\\\\\"#e63946\\\\\\"/><rect x=\\\\\\"84.1\\\\\\" y=\\\\\\"74\\\\\\" width=\\\\\\"3\\\\\\" height=\\\\\\"16\\\\\\" fill=\\\\\\"#e63946\\\\\\"/><rect x=\\\\\\"98.5\\\\\\" y=\\\\\\"74\\\\\\" width=\\\\\\"3\\\\\\" height=\\\\\\"16\\\\\\" fill=\\\\\\"#e63946\\\\\\"/><rect x=\\\\\\"112.9\\\\\\" y=\\\\\\"74\\\\\\" width=\\\\\\"3\\\\\\" height=\\\\\\"16\\\\\\" fill=\\\\\\"#e63946\\\\\\"/><rect x=\\\\\\"127.3\\\\\\" y=\\\\\\"74\\\\\\" width=\\\\\\"3\\\\\\" height=\\\\\\"16\\\\\\" fill=\\\\\\"#e63946\\\\\\"/>\\"","[\\"₹1,345\\", 8]"]);` } },
    { h: { en: 'Window', hi: 'Khidki' } },
    { result: 11 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ width: 120, height: 120, glass: 'double', parts: 'one' }\`: the area in square metres (\`width × height / 10000\`) costs 4200 each, \`triple\` glass 1500 per square metre more; two parts 900 more; at least 3500; rounded to whole tens.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ width: 120, height: 120, glass: 'double', parts: 'one' }\`: area square metres mein (\`width × height / 10000\`) har ek 4200, \`triple\` glass 1500 per square metre zyada; do parts 900 zyada; kam se kam 3500; dahai tak round.` }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Window</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Window"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  width: [60, 180, 120],
  height: [60, 160, 120],
  glass: ['double', 'triple'],
  parts: ['one', 'two'],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  width: [60, 180, 120],
  height: [60, 160, 120],
  glass: ['double', 'triple'],
  parts: ['one', 'two'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const area = (c.width * c.height) / 10000;
  const sum =
    area * (4200 + (c.glass === 'triple' ? 1500 : 0)) +
    (c.parts === 'two' ? 900 : 0);
  return Math.round(Math.max(3500, sum) / 10) * 10;
}`, test: `return jsx({"do":[["x","price({ width: 120, height: 120, glass: 'double', parts: 'one' })"],["x","price({ width: 60, height: 60, glass: 'double', parts: 'one' })"],["x","price({ width: 155, height: 120, glass: 'triple', parts: 'two' })"]]},["6050","3500","11500"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>glass</legend><label><input type="radio" name="glass" value="double" checked>double</label>…</fieldset>` (the first one is chosen), a slider `<label>width <output>120</output><input type="range" name="width" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>glass</legend><label><input type="radio" name="glass" value="double" checked>double</label>…</fieldset>` (pehla chuna), slider `<label>width <output>120</output><input type="range" name="width" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Window</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Window"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  width: [60, 180, 120],
  height: [60, 160, 120],
  glass: ['double', 'triple'],
  parts: ['one', 'two'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const area = (c.width * c.height) / 10000;
  const sum =
    area * (4200 + (c.glass === 'triple' ? 1500 : 0)) +
    (c.parts === 'two' ? 900 : 0);
  return Math.round(Math.max(3500, sum) / 10) * 10;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  width: [60, 180, 120],
  height: [60, 160, 120],
  glass: ['double', 'triple'],
  parts: ['one', 'two'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const area = (c.width * c.height) / 10000;
  const sum =
    area * (4200 + (c.glass === 'triple' ? 1500 : 0)) +
    (c.parts === 'two' ? 900 : 0);
  return Math.round(Math.max(3500, sum) / 10) * 10;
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
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["input","[name=\\"width\\"]","60"],["input","[name=\\"height\\"]","60"],["x","read()"]]},[["[{ width: 120, height: 120, glass: \\"double\\", parts: \\"one\\" }, 4]","[{ glass: \\"double\\", height: 120, parts: \\"one\\", width: 120 }, 4]"],["{ width: 60, height: 60, glass: \\"double\\", parts: \\"one\\" }","{ glass: \\"double\\", height: 60, parts: \\"one\\", width: 60 }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): a frame in the middle of 200 × 200 with the size of the window in cm as px: \`rect\` with stroke \`#6b7280\`, \`stroke-width="6"\`, fill \`#cfe8f7\` (\`triple\`: \`#a9d3ec\`); with two parts a line in the middle from top to bottom (same stroke). With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): 200 × 200 ke beech frame, khidki ke cm = px: \`rect\` stroke \`#6b7280\`, \`stroke-width="6"\`, fill \`#cfe8f7\` (\`triple\`: \`#a9d3ec\`); do parts ho toh beech mein upar se neeche line (same stroke). Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Window</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Window"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  width: [60, 180, 120],
  height: [60, 160, 120],
  glass: ['double', 'triple'],
  parts: ['one', 'two'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const area = (c.width * c.height) / 10000;
  const sum =
    area * (4200 + (c.glass === 'triple' ? 1500 : 0)) +
    (c.parts === 'two' ? 900 : 0);
  return Math.round(Math.max(3500, sum) / 10) * 10;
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
  width: [60, 180, 120],
  height: [60, 160, 120],
  glass: ['double', 'triple'],
  parts: ['one', 'two'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const area = (c.width * c.height) / 10000;
  const sum =
    area * (4200 + (c.glass === 'triple' ? 1500 : 0)) +
    (c.parts === 'two' ? 900 : 0);
  return Math.round(Math.max(3500, sum) / 10) * 10;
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
  const x = 100 - c.width / 2;
  const y = 100 - c.height / 2;
  const line =
    c.parts === 'two'
      ? \`<line x1="100" y1="\${y}" x2="100" y2="\${y + c.height}" stroke="#6b7280" stroke-width="6"/>\`
      : '';
  return \`<rect x="\${x}" y="\${y}" width="\${c.width}" height="\${c.height}" fill="\${c.glass === 'triple' ? '#a9d3ec' : '#cfe8f7'}" stroke="#6b7280" stroke-width="6"/>\${line}\`;
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ width: 60, height: 60, glass: 'double', parts: 'one' })"],["input","[name=\\"width\\"]","60"],["input","[name=\\"height\\"]","60"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹6,050\\", 1]","\\"<rect x=\\\\\\"70\\\\\\" y=\\\\\\"70\\\\\\" width=\\\\\\"60\\\\\\" height=\\\\\\"60\\\\\\" fill=\\\\\\"#cfe8f7\\\\\\" stroke=\\\\\\"#6b7280\\\\\\" stroke-width=\\\\\\"6\\\\\\"/>\\"","[\\"₹3,500\\", 1]"]);` } },
    { h: { en: 'Bookshelf', hi: 'Kitaabon ki shelf' } },
    { result: 14 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ width: 80, boards: 4, wood: 'pine' }\`: wood needed: \`boards\` boards of \`width\` cm and two sides of 180 cm; per metre \`pine\` 180, \`oak\` 420, \`walnut\` 640; each board needs 4 screws of 3 rupees; rounded up.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ width: 80, boards: 4, wood: 'pine' }\`: lakdi: \`width\` cm ke \`boards\` boards aur 180 cm ki do sides; per metre \`pine\` 180, \`oak\` 420, \`walnut\` 640; har board mein 4 screws, 3 rupees ka ek; upar round.` }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<h2>Bookshelf</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Bookshelf"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  width: [40, 120, 80],
  boards: [2, 7, 4],
  wood: ['pine', 'oak', 'walnut'],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  width: [40, 120, 80],
  boards: [2, 7, 4],
  wood: ['pine', 'oak', 'walnut'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const metres = (c.boards * c.width + 2 * 180) / 100;
  const wood = { pine: 180, oak: 420, walnut: 640 }[c.wood];
  return Math.ceil(metres * wood + c.boards * 4 * 3);
}`, test: `return jsx({"do":[["x","price({ width: 80, boards: 4, wood: 'pine' })"],["x","price({ width: 120, boards: 7, wood: 'walnut' })"],["x","price({ width: 45, boards: 3, wood: 'oak' })"]]},["1272","7764","2115"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>wood</legend><label><input type="radio" name="wood" value="pine" checked>pine</label>…</fieldset>` (the first one is chosen), a slider `<label>width <output>80</output><input type="range" name="width" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>wood</legend><label><input type="radio" name="wood" value="pine" checked>pine</label>…</fieldset>` (pehla chuna), slider `<label>width <output>80</output><input type="range" name="width" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<h2>Bookshelf</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Bookshelf"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  width: [40, 120, 80],
  boards: [2, 7, 4],
  wood: ['pine', 'oak', 'walnut'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const metres = (c.boards * c.width + 2 * 180) / 100;
  const wood = { pine: 180, oak: 420, walnut: 640 }[c.wood];
  return Math.ceil(metres * wood + c.boards * 4 * 3);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  width: [40, 120, 80],
  boards: [2, 7, 4],
  wood: ['pine', 'oak', 'walnut'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const metres = (c.boards * c.width + 2 * 180) / 100;
  const wood = { pine: 180, oak: 420, walnut: 640 }[c.wood];
  return Math.ceil(metres * wood + c.boards * 4 * 3);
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
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["click","[name=\\"wood\\"][value=\\"walnut\\"]"],["input","[name=\\"width\\"]","120"],["input","[name=\\"boards\\"]","7"],["x","read()"]]},[["[{ width: 80, boards: 4, wood: \\"pine\\" }, 3]","[{ boards: 4, width: 80, wood: \\"pine\\" }, 3]"],["{ width: 120, boards: 7, wood: \\"walnut\\" }","{ boards: 7, width: 120, wood: \\"walnut\\" }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): two sides (\`rect\` 6 × 160 at y 20, left at \`100 − width / 2\`, right ending at \`100 + width / 2\`) and the boards (height 5, whole width) evenly from y 20 to y 175 (rounded), colour \`#e3bd84\`, \`#b98a4e\`, \`#5f3f2a\`. With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): do sides (\`rect\` 6 × 160, y 20, baayein \`100 − width / 2\`, daayein \`100 + width / 2\` par khatam) aur boards (height 5, poori width) y 20 se 175 tak barabar (round), rang \`#e3bd84\`, \`#b98a4e\`, \`#5f3f2a\`. Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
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
<h2>Bookshelf</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Bookshelf"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  width: [40, 120, 80],
  boards: [2, 7, 4],
  wood: ['pine', 'oak', 'walnut'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const metres = (c.boards * c.width + 2 * 180) / 100;
  const wood = { pine: 180, oak: 420, walnut: 640 }[c.wood];
  return Math.ceil(metres * wood + c.boards * 4 * 3);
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
  width: [40, 120, 80],
  boards: [2, 7, 4],
  wood: ['pine', 'oak', 'walnut'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const metres = (c.boards * c.width + 2 * 180) / 100;
  const wood = { pine: 180, oak: 420, walnut: 640 }[c.wood];
  return Math.ceil(metres * wood + c.boards * 4 * 3);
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
  const fill = { pine: '#e3bd84', oak: '#b98a4e', walnut: '#5f3f2a' }[
    c.wood
  ];
  const left = 100 - c.width / 2;
  const box = (x, y, w, h) =>
    \`<rect x="\${x}" y="\${y}" width="\${w}" height="\${h}" fill="\${fill}"/>\`;
  let out = box(left, 20, 6, 160) + box(left + c.width - 6, 20, 6, 160);
  for (let i = 0; i < c.boards; i++)
    out += box(
      left,
      Math.round(20 + (155 * i) / (c.boards - 1)),
      c.width,
      5,
    );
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
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ width: 120, boards: 7, wood: 'walnut' })"],["click","[name=\\"wood\\"][value=\\"walnut\\"]"],["input","[name=\\"width\\"]","120"],["input","[name=\\"boards\\"]","7"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹1,272\\", 6]","\\"<rect x=\\\\\\"40\\\\\\" y=\\\\\\"20\\\\\\" width=\\\\\\"6\\\\\\" height=\\\\\\"160\\\\\\" fill=\\\\\\"#5f3f2a\\\\\\"/><rect x=\\\\\\"154\\\\\\" y=\\\\\\"20\\\\\\" width=\\\\\\"6\\\\\\" height=\\\\\\"160\\\\\\" fill=\\\\\\"#5f3f2a\\\\\\"/><rect x=\\\\\\"40\\\\\\" y=\\\\\\"20\\\\\\" width=\\\\\\"120\\\\\\" height=\\\\\\"5\\\\\\" fill=\\\\\\"#5f3f2a\\\\\\"/><rect x=\\\\\\"40\\\\\\" y=\\\\\\"46\\\\\\" width=\\\\\\"120\\\\\\" height=\\\\\\"5\\\\\\" fill=\\\\\\"#5f3f2a\\\\\\"/><rect x=\\\\\\"40\\\\\\" y=\\\\\\"72\\\\\\" width=\\\\\\"120\\\\\\" height=\\\\\\"5\\\\\\" fill=\\\\\\"#5f3f2a\\\\\\"/><rect x=\\\\\\"40\\\\\\" y=\\\\\\"98\\\\\\" width=\\\\\\"120\\\\\\" height=\\\\\\"5\\\\\\" fill=\\\\\\"#5f3f2a\\\\\\"/><rect x=\\\\\\"40\\\\\\" y=\\\\\\"123\\\\\\" width=\\\\\\"120\\\\\\" height=\\\\\\"5\\\\\\" fill=\\\\\\"#5f3f2a\\\\\\"/><rect x=\\\\\\"40\\\\\\" y=\\\\\\"149\\\\\\" width=\\\\\\"120\\\\\\" height=\\\\\\"5\\\\\\" fill=\\\\\\"#5f3f2a\\\\\\"/><rect x=\\\\\\"40\\\\\\" y=\\\\\\"175\\\\\\" width=\\\\\\"120\\\\\\" height=\\\\\\"5\\\\\\" fill=\\\\\\"#5f3f2a\\\\\\"/>\\"","[\\"₹7,764\\", 9]"]);` } },
    { h: { en: 'Painting a room', hi: 'Kamra paint' } },
    { result: 17 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ length: 4, width: 3, coats: 2, color: 'sand' }\`: the walls are 2.5 m high; one litre is enough for 10 square metres and one coat; paint is only sold in cans of 5 litres for 1450; \`sand\` cans cost 1200.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ length: 4, width: 3, coats: 2, color: 'sand' }\`: deewarein 2.5 m oonchi; ek litre 10 square metre ek coat ke liye; paint sirf 5 litre ke dibbe 1450 mein; \`sand\` ka dibba 1200.` }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Painting a room</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Painting a room"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  length: [2, 8, 4],
  width: [2, 6, 3],
  coats: [1, 3, 2],
  color: ['sand', 'mint', 'sky'],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  length: [2, 8, 4],
  width: [2, 6, 3],
  coats: [1, 3, 2],
  color: ['sand', 'mint', 'sky'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const litres = (2 * (c.length + c.width) * 2.5 * c.coats) / 10;
  return Math.ceil(litres / 5) * (c.color === 'sand' ? 1200 : 1450);
}`, test: `return jsx({"do":[["x","price({ length: 4, width: 3, coats: 2, color: 'sand' })"],["x","price({ length: 8, width: 6, coats: 3, color: 'sand' })"],["x","price({ length: 4, width: 3, coats: 3, color: 'sky' })"]]},["2400","6000","4350"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>color</legend><label><input type="radio" name="color" value="sand" checked>sand</label>…</fieldset>` (the first one is chosen), a slider `<label>length <output>4</output><input type="range" name="length" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>color</legend><label><input type="radio" name="color" value="sand" checked>sand</label>…</fieldset>` (pehla chuna), slider `<label>length <output>4</output><input type="range" name="length" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Painting a room</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Painting a room"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  length: [2, 8, 4],
  width: [2, 6, 3],
  coats: [1, 3, 2],
  color: ['sand', 'mint', 'sky'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const litres = (2 * (c.length + c.width) * 2.5 * c.coats) / 10;
  return Math.ceil(litres / 5) * (c.color === 'sand' ? 1200 : 1450);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  length: [2, 8, 4],
  width: [2, 6, 3],
  coats: [1, 3, 2],
  color: ['sand', 'mint', 'sky'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const litres = (2 * (c.length + c.width) * 2.5 * c.coats) / 10;
  return Math.ceil(litres / 5) * (c.color === 'sand' ? 1200 : 1450);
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
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["input","[name=\\"length\\"]","8"],["input","[name=\\"width\\"]","6"],["input","[name=\\"coats\\"]","3"],["x","read()"]]},[["[{ length: 4, width: 3, coats: 2, color: \\"sand\\" }, 4]","[{ coats: 2, color: \\"sand\\", length: 4, width: 3 }, 4]"],["{ length: 8, width: 6, coats: 3, color: \\"sand\\" }","{ coats: 3, color: \\"sand\\", length: 8, width: 6 }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): the room from above: \`rect\` of \`20 px\` per metre in the middle, fill \`#faf7f0\`, stroke in the wall colour (\`#e2c79a\`, \`#8fd3b6\`, \`#8ec3ee\`), \`stroke-width\` = \`4 × coats\`; below it the text \`4 × 3 m\` (x 100, y 190, \`font-size="16"\`, centred). With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): kamra upar se: \`rect\` \`20 px\` per metre beech mein, fill \`#faf7f0\`, stroke deewar ka rang (\`#e2c79a\`, \`#8fd3b6\`, \`#8ec3ee\`), \`stroke-width\` = \`4 × coats\`; neeche text \`4 × 3 m\` (x 100, y 190, \`font-size="16"\`, beech). Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Painting a room</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Painting a room"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  length: [2, 8, 4],
  width: [2, 6, 3],
  coats: [1, 3, 2],
  color: ['sand', 'mint', 'sky'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const litres = (2 * (c.length + c.width) * 2.5 * c.coats) / 10;
  return Math.ceil(litres / 5) * (c.color === 'sand' ? 1200 : 1450);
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
  length: [2, 8, 4],
  width: [2, 6, 3],
  coats: [1, 3, 2],
  color: ['sand', 'mint', 'sky'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const litres = (2 * (c.length + c.width) * 2.5 * c.coats) / 10;
  return Math.ceil(litres / 5) * (c.color === 'sand' ? 1200 : 1450);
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
  const wall = { sand: '#e2c79a', mint: '#8fd3b6', sky: '#8ec3ee' }[
    c.color
  ];
  const [w, h] = [c.length * 20, c.width * 20];
  return \`<rect x="\${100 - w / 2}" y="\${90 - h / 2}" width="\${w}" height="\${h}" fill="#faf7f0" stroke="\${wall}" stroke-width="\${4 * c.coats}"/><text x="100" y="190" font-size="16" text-anchor="middle" fill="currentColor">\${c.length} × \${c.width} m</text>\`;
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ length: 8, width: 6, coats: 3, color: 'sand' })"],["input","[name=\\"length\\"]","8"],["input","[name=\\"width\\"]","6"],["input","[name=\\"coats\\"]","3"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹2,400\\", 2]","\\"<rect x=\\\\\\"20\\\\\\" y=\\\\\\"30\\\\\\" width=\\\\\\"160\\\\\\" height=\\\\\\"120\\\\\\" fill=\\\\\\"#faf7f0\\\\\\" stroke=\\\\\\"#e2c79a\\\\\\" stroke-width=\\\\\\"12\\\\\\"/><text x=\\\\\\"100\\\\\\" y=\\\\\\"190\\\\\\" font-size=\\\\\\"16\\\\\\" text-anchor=\\\\\\"middle\\\\\\" fill=\\\\\\"currentColor\\\\\\">8 × 6 m</text>\\"","[\\"₹6,000\\", 2]"]);` } },
  ],
};
