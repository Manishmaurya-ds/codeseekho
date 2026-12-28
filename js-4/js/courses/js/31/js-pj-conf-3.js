export default {
  id: 'js-pj-conf-3',
  title: { en: 'Configurators: big plans', hi: 'Configurators: bade plans' },
  blocks: [
    { h: { en: 'Party planner', hi: 'Party planner' } },
    { result: 2 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ guests: 20, food: 'snacks', music: 'speaker' }\`: snacks 150 per guest, buffet 420; the room 3000 up to 30 guests, 5500 up to 60, 8000 beyond; a DJ 6000; divided by the guests: give the cost **per guest**, rounded up.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ guests: 20, food: 'snacks', music: 'speaker' }\`: snacks 150 per guest, buffet 420; hall 30 guests tak 3000, 60 tak 5500, usse upar 8000; DJ 6000; guests mein baanto: **per guest** kharch, upar round.` }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Party planner</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Party planner"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  guests: [5, 80, 20],
  food: ['snacks', 'buffet'],
  music: ['speaker', 'DJ'],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  guests: [5, 80, 20],
  food: ['snacks', 'buffet'],
  music: ['speaker', 'DJ'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const room = c.guests <= 30 ? 3000 : c.guests <= 60 ? 5500 : 8000;
  const all =
    c.guests * (c.food === 'buffet' ? 420 : 150) +
    room +
    (c.music === 'DJ' ? 6000 : 0);
  return Math.ceil(all / c.guests);
}`, test: `return jsx({"do":[["x","price({ guests: 20, food: 'snacks', music: 'speaker' })"],["x","price({ guests: 31, food: 'snacks', music: 'speaker' })"],["x","price({ guests: 80, food: 'buffet', music: 'DJ' })"]]},["300","328","595"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>food</legend><label><input type="radio" name="food" value="snacks" checked>snacks</label>…</fieldset>` (the first one is chosen), a slider `<label>guests <output>20</output><input type="range" name="guests" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>food</legend><label><input type="radio" name="food" value="snacks" checked>snacks</label>…</fieldset>` (pehla chuna), slider `<label>guests <output>20</output><input type="range" name="guests" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Party planner</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Party planner"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  guests: [5, 80, 20],
  food: ['snacks', 'buffet'],
  music: ['speaker', 'DJ'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const room = c.guests <= 30 ? 3000 : c.guests <= 60 ? 5500 : 8000;
  const all =
    c.guests * (c.food === 'buffet' ? 420 : 150) +
    room +
    (c.music === 'DJ' ? 6000 : 0);
  return Math.ceil(all / c.guests);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  guests: [5, 80, 20],
  food: ['snacks', 'buffet'],
  music: ['speaker', 'DJ'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const room = c.guests <= 30 ? 3000 : c.guests <= 60 ? 5500 : 8000;
  const all =
    c.guests * (c.food === 'buffet' ? 420 : 150) +
    room +
    (c.music === 'DJ' ? 6000 : 0);
  return Math.ceil(all / c.guests);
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
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["input","[name=\\"guests\\"]","31"],["x","read()"]]},[["[{ guests: 20, food: \\"snacks\\", music: \\"speaker\\" }, 3]","[{ food: \\"snacks\\", guests: 20, music: \\"speaker\\" }, 3]"],["{ guests: 31, food: \\"snacks\\", music: \\"speaker\\" }","{ food: \\"snacks\\", guests: 31, music: \\"speaker\\" }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): one dot per guest (\`circle\`, radius 6) in rows of 12: x = \`23 + 14 × column\`, y = \`30 + 20 × row\`, colour \`hsl(40 × i 70% 60%)\` (i from 0), and for a DJ the text \`♪\` (x 100, y 185, \`font-size="34"\`, centred). With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): har guest ka dot (\`circle\`, radius 6) 12 ki rows mein: x = \`23 + 14 × column\`, y = \`30 + 20 × row\`, rang \`hsl(40 × i 70% 60%)\` (i 0 se), DJ ho toh text \`♪\` (x 100, y 185, \`font-size="34"\`, beech). Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Party planner</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Party planner"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  guests: [5, 80, 20],
  food: ['snacks', 'buffet'],
  music: ['speaker', 'DJ'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const room = c.guests <= 30 ? 3000 : c.guests <= 60 ? 5500 : 8000;
  const all =
    c.guests * (c.food === 'buffet' ? 420 : 150) +
    room +
    (c.music === 'DJ' ? 6000 : 0);
  return Math.ceil(all / c.guests);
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
  guests: [5, 80, 20],
  food: ['snacks', 'buffet'],
  music: ['speaker', 'DJ'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const room = c.guests <= 30 ? 3000 : c.guests <= 60 ? 5500 : 8000;
  const all =
    c.guests * (c.food === 'buffet' ? 420 : 150) +
    room +
    (c.music === 'DJ' ? 6000 : 0);
  return Math.ceil(all / c.guests);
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
  let out = '';
  for (let i = 0; i < c.guests; i++)
    out += \`<circle cx="\${23 + 14 * (i % 12)}" cy="\${30 + 20 * Math.floor(i / 12)}" r="6" fill="hsl(\${40 * i} 70% 60%)"/>\`;
  return (
    out +
    (c.music === 'DJ'
      ? '<text x="100" y="185" font-size="34" text-anchor="middle" fill="currentColor">♪</text>'
      : '')
  );
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ guests: 31, food: 'snacks', music: 'speaker' })"],["input","[name=\\"guests\\"]","31"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹300\\", 20]","\\"<circle cx=\\\\\\"23\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(0 70% 60%)\\\\\\"/><circle cx=\\\\\\"37\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(40 70% 60%)\\\\\\"/><circle cx=\\\\\\"51\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(80 70% 60%)\\\\\\"/><circle cx=\\\\\\"65\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(120 70% 60%)\\\\\\"/><circle cx=\\\\\\"79\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(160 70% 60%)\\\\\\"/><circle cx=\\\\\\"93\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(200 70% 60%)\\\\\\"/><circle cx=\\\\\\"107\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(240 70% 60%)\\\\\\"/><circle cx=\\\\\\"121\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(280 70% 60%)\\\\\\"/><circle cx=\\\\\\"135\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(320 70% 60%)\\\\\\"/><circle cx=\\\\\\"149\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(360 70% 60%)\\\\\\"/><circle cx=\\\\\\"163\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(400 70% 60%)\\\\\\"/><circle cx=\\\\\\"177\\\\\\" cy=\\\\\\"30\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(440 70% 60%)\\\\\\"/><circle cx=\\\\\\"23\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(480 70% 60%)\\\\\\"/><circle cx=\\\\\\"37\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(520 70% 60%)\\\\\\"/><circle cx=\\\\\\"51\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(560 70% 60%)\\\\\\"/><circle cx=\\\\\\"65\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(600 70% 60%)\\\\\\"/><circle cx=\\\\\\"79\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(640 70% 60%)\\\\\\"/><circle cx=\\\\\\"93\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(680 70% 60%)\\\\\\"/><circle cx=\\\\\\"107\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(720 70% 60%)\\\\\\"/><circle cx=\\\\\\"121\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(760 70% 60%)\\\\\\"/><circle cx=\\\\\\"135\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(800 70% 60%)\\\\\\"/><circle cx=\\\\\\"149\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(840 70% 60%)\\\\\\"/><circle cx=\\\\\\"163\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(880 70% 60%)\\\\\\"/><circle cx=\\\\\\"177\\\\\\" cy=\\\\\\"50\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(920 70% 60%)\\\\\\"/><circle cx=\\\\\\"23\\\\\\" cy=\\\\\\"70\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(960 70% 60%)\\\\\\"/><circle cx=\\\\\\"37\\\\\\" cy=\\\\\\"70\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(1000 70% 60%)\\\\\\"/><circle cx=\\\\\\"51\\\\\\" cy=\\\\\\"70\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(1040 70% 60%)\\\\\\"/><circle cx=\\\\\\"65\\\\\\" cy=\\\\\\"70\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(1080 70% 60%)\\\\\\"/><circle cx=\\\\\\"79\\\\\\" cy=\\\\\\"70\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(1120 70% 60%)\\\\\\"/><circle cx=\\\\\\"93\\\\\\" cy=\\\\\\"70\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(1160 70% 60%)\\\\\\"/><circle cx=\\\\\\"107\\\\\\" cy=\\\\\\"70\\\\\\" r=\\\\\\"6\\\\\\" fill=\\\\\\"hsl(1200 70% 60%)\\\\\\"/>\\"","[\\"₹328\\", 31]"]);` } },
    { h: { en: 'Ring with engraving', hi: 'Naam wali ring' } },
    { result: 5 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ metal: 'silver', stone: 'none', letters: 4 }\`: \`silver\` 1800, \`gold\` 24000; a stone 5000 (\`ruby\`) or 6500 (\`sapphire\`), in silver only half as big and half the price; engraving: 100 plus 40 per letter, 0 letters cost nothing.`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ metal: 'silver', stone: 'none', letters: 4 }\`: \`silver\` 1800, \`gold\` 24000; stone 5000 (\`ruby\`) ya 6500 (\`sapphire\`), silver mein aadha bada aur aadhi price; engraving: 100 plus har letter 40, 0 letters free.` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<h2>Ring with engraving</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Ring with engraving"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  metal: ['silver', 'gold'],
  stone: ['none', 'ruby', 'sapphire'],
  letters: [0, 12, 4],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  metal: ['silver', 'gold'],
  stone: ['none', 'ruby', 'sapphire'],
  letters: [0, 12, 4],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const base = c.metal === 'gold' ? 24000 : 1800;
  const stone = { none: 0, ruby: 5000, sapphire: 6500 }[c.stone];
  return (
    base +
    (c.metal === 'gold' ? stone : stone / 2) +
    (c.letters ? 100 + 40 * c.letters : 0)
  );
}`, test: `return jsx({"do":[["x","price({ metal: 'silver', stone: 'none', letters: 4 })"],["x","price({ metal: 'gold', stone: 'ruby', letters: 0 })"],["x","price({ metal: 'silver', stone: 'sapphire', letters: 12 })"]]},["2060","29000","5630"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>metal</legend><label><input type="radio" name="metal" value="silver" checked>silver</label>…</fieldset>` (the first one is chosen), a slider `<label>letters <output>4</output><input type="range" name="letters" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>metal</legend><label><input type="radio" name="metal" value="silver" checked>silver</label>…</fieldset>` (pehla chuna), slider `<label>letters <output>4</output><input type="range" name="letters" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<h2>Ring with engraving</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Ring with engraving"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  metal: ['silver', 'gold'],
  stone: ['none', 'ruby', 'sapphire'],
  letters: [0, 12, 4],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const base = c.metal === 'gold' ? 24000 : 1800;
  const stone = { none: 0, ruby: 5000, sapphire: 6500 }[c.stone];
  return (
    base +
    (c.metal === 'gold' ? stone : stone / 2) +
    (c.letters ? 100 + 40 * c.letters : 0)
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  metal: ['silver', 'gold'],
  stone: ['none', 'ruby', 'sapphire'],
  letters: [0, 12, 4],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const base = c.metal === 'gold' ? 24000 : 1800;
  const stone = { none: 0, ruby: 5000, sapphire: 6500 }[c.stone];
  return (
    base +
    (c.metal === 'gold' ? stone : stone / 2) +
    (c.letters ? 100 + 40 * c.letters : 0)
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
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["click","[name=\\"metal\\"][value=\\"gold\\"]"],["click","[name=\\"stone\\"][value=\\"ruby\\"]"],["input","[name=\\"letters\\"]","0"],["x","read()"]]},[["[{ metal: \\"silver\\", stone: \\"none\\", letters: 4 }, 3]","[{ letters: 4, metal: \\"silver\\", stone: \\"none\\" }, 3]"],["{ metal: \\"gold\\", stone: \\"ruby\\", letters: 0 }","{ letters: 0, metal: \\"gold\\", stone: \\"ruby\\" }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): the ring: \`circle\` (100, 115), radius 50, no fill, \`stroke-width="12"\`, \`#c0c5ce\` or \`#e0b03c\`; the stone as \`polygon\` with the corners (100, 40), (118, 55), (100, 74), (82, 55) in \`#d6293e\` or \`#2458c5\`; the number of letters as \`font-size="12"\` text \`4 letters\` in the middle (y 119), nothing for 0. With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): ring: \`circle\` (100, 115), radius 50, fill nahi, \`stroke-width="12"\`, \`#c0c5ce\` ya \`#e0b03c\`; stone \`polygon\` kone (100, 40), (118, 55), (100, 74), (82, 55), \`#d6293e\` ya \`#2458c5\`; letters ki ginti \`font-size="12"\` text \`4 letters\` beech mein (y 119), 0 par kuch nahi. Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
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
<h2>Ring with engraving</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Ring with engraving"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  metal: ['silver', 'gold'],
  stone: ['none', 'ruby', 'sapphire'],
  letters: [0, 12, 4],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const base = c.metal === 'gold' ? 24000 : 1800;
  const stone = { none: 0, ruby: 5000, sapphire: 6500 }[c.stone];
  return (
    base +
    (c.metal === 'gold' ? stone : stone / 2) +
    (c.letters ? 100 + 40 * c.letters : 0)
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
  metal: ['silver', 'gold'],
  stone: ['none', 'ruby', 'sapphire'],
  letters: [0, 12, 4],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const base = c.metal === 'gold' ? 24000 : 1800;
  const stone = { none: 0, ruby: 5000, sapphire: 6500 }[c.stone];
  return (
    base +
    (c.metal === 'gold' ? stone : stone / 2) +
    (c.letters ? 100 + 40 * c.letters : 0)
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
  const metal = c.metal === 'gold' ? '#e0b03c' : '#c0c5ce';
  const gem =
    c.stone === 'none'
      ? ''
      : \`<polygon points="100,40 118,55 100,74 82,55" fill="\${c.stone === 'ruby' ? '#d6293e' : '#2458c5'}"/>\`;
  const text = c.letters
    ? \`<text x="100" y="119" font-size="12" text-anchor="middle" fill="currentColor">\${c.letters} letters</text>\`
    : '';
  return \`<circle cx="100" cy="115" r="50" fill="none" stroke="\${metal}" stroke-width="12"/>\${gem}\${text}\`;
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ metal: 'gold', stone: 'ruby', letters: 0 })"],["click","[name=\\"metal\\"][value=\\"gold\\"]"],["click","[name=\\"stone\\"][value=\\"ruby\\"]"],["input","[name=\\"letters\\"]","0"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹2,060\\", 2]","\\"<circle cx=\\\\\\"100\\\\\\" cy=\\\\\\"115\\\\\\" r=\\\\\\"50\\\\\\" fill=\\\\\\"none\\\\\\" stroke=\\\\\\"#e0b03c\\\\\\" stroke-width=\\\\\\"12\\\\\\"/><polygon points=\\\\\\"100,40 118,55 100,74 82,55\\\\\\" fill=\\\\\\"#d6293e\\\\\\"/>\\"","[\\"₹29,000\\", 2]"]);` } },
    { h: { en: 'Website package', hi: 'Website package' } },
    { result: 8 },
    { exercise: { task: { en: `**Step 1.** \`price(c)\` for a choice such as \`{ pages: 5, shop: 'no', care: 'none', speed: 'normal' }\`: the first page 4000, each further one 1500; a shop 12000; \`express\` 30 % on all of that; care 6000 on top (never with the 30 %).`, hi: `**Step 1.** \`price(c)\`, choice jaise \`{ pages: 5, shop: 'no', care: 'none', speed: 'normal' }\`: pehla page 4000, har agla 1500; shop 12000; \`express\` is sab par 30 %; care 6000 alag se (30 % kabhi nahi).` }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Website package</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Website package"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  pages: [1, 20, 5],
  shop: ['no', 'yes'],
  care: ['none', 'yearly'],
  speed: ['normal', 'express'],
};
// lists of words are choices, [from, to, start] is a slider

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  pages: [1, 20, 5],
  shop: ['no', 'yes'],
  care: ['none', 'yearly'],
  speed: ['normal', 'express'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const work = 4000 + (c.pages - 1) * 1500 + (c.shop === 'yes' ? 12000 : 0);
  return (
    Math.round(work * (c.speed === 'express' ? 1.3 : 1)) +
    (c.care === 'yearly' ? 6000 : 0)
  );
}`, test: `return jsx({"do":[["x","price({ pages: 5, shop: 'no', care: 'none', speed: 'normal' })"],["x","price({ pages: 1, shop: 'no', care: 'yearly', speed: 'normal' })"],["x","price({ pages: 5, shop: 'yes', care: 'yearly', speed: 'express' })"]]},["10000","10000","34600"]);` } },
    { exercise: { task: { en: '**Step 2.** Build the form `#f` from `OPTIONS`: a choice `<fieldset><legend>shop</legend><label><input type="radio" name="shop" value="no" checked>no</label>…</fieldset>` (the first one is chosen), a slider `<label>pages <output>5</output><input type="range" name="pages" min max value></label>`. `read()` gives the present choice as an object (sliders as numbers).', hi: '**Step 2.** `OPTIONS` se form `#f` banao: choice `<fieldset><legend>shop</legend><label><input type="radio" name="shop" value="no" checked>no</label>…</fieldset>` (pehla chuna), slider `<label>pages <output>5</output><input type="range" name="pages" min max value></label>`. `read()` abhi ki choice object mein de (sliders number).' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Website package</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Website package"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  pages: [1, 20, 5],
  shop: ['no', 'yes'],
  care: ['none', 'yearly'],
  speed: ['normal', 'express'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const work = 4000 + (c.pages - 1) * 1500 + (c.shop === 'yes' ? 12000 : 0);
  return (
    Math.round(work * (c.speed === 'express' ? 1.3 : 1)) +
    (c.care === 'yearly' ? 6000 : 0)
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  pages: [1, 20, 5],
  shop: ['no', 'yes'],
  care: ['none', 'yearly'],
  speed: ['normal', 'express'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const work = 4000 + (c.pages - 1) * 1500 + (c.shop === 'yes' ? 12000 : 0);
  return (
    Math.round(work * (c.speed === 'express' ? 1.3 : 1)) +
    (c.care === 'yearly' ? 6000 : 0)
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
}`, test: `return jsx({"do":[["x","[read(), document.querySelectorAll('#f fieldset, #f > label').length]"],["input","[name=\\"pages\\"]","1"],["click","[name=\\"care\\"][value=\\"yearly\\"]"],["x","read()"]]},[["[{ pages: 5, shop: \\"no\\", care: \\"none\\", speed: \\"normal\\" }, 4]","[{ care: \\"none\\", pages: 5, shop: \\"no\\", speed: \\"normal\\" }, 4]"],["{ pages: 1, shop: \\"no\\", care: \\"yearly\\", speed: \\"normal\\" }","{ care: \\"yearly\\", pages: 1, shop: \\"no\\", speed: \\"normal\\" }"]]);` } },
    { exercise: { task: { en: `**Step 3.** \`picture(c)\` gives the inside of the SVG (200 × 200): the pages as a small tree: the start page (\`rect\` 40 × 28, \`rx="4"\`, \`#6366f1\`) at (80, 25); the others (at most 15 are drawn) 26 × 20 in \`#a5b4fc\`, 5 per row: x = \`25 + 32 × column\`, y = \`80 + 30 × row\`; a shop adds a \`circle\` (radius 12, \`#f59e0b\`) at (165, 38). With each \`input\` (and at the start) draw it into \`#view\`, write the price as \`₹1,250\` (\`toLocaleString('en-IN')\`) into \`#price\` and the values of the sliders into their \`output\`.`, hi: `**Step 3.** \`picture(c)\` SVG ke andar ka hissa de (200 × 200): pages chhota tree: start page (\`rect\` 40 × 28, \`rx="4"\`, \`#6366f1\`) (80, 25) par; baaki (max 15 draw) 26 × 20 \`#a5b4fc\`, 5 per row: x = \`25 + 32 × column\`, y = \`80 + 30 × row\`; shop ho toh \`circle\` (radius 12, \`#f59e0b\`) (165, 38) par. Har \`input\` par (aur shuru mein) \`#view\` mein draw karo, price \`₹1,250\` (\`toLocaleString('en-IN')\`) \`#price\` mein aur sliders ki values unke \`output\` mein.` }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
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
<h2>Website package</h2>
<div class="view"><svg id="view" viewBox="0 0 200 200" role="img" aria-label="Website package"></svg><output id="price"></output></div>
<form id="f"></form>`, starter: `const $ = (selector) => document.querySelector(selector);
const OPTIONS = {
  pages: [1, 20, 5],
  shop: ['no', 'yes'],
  care: ['none', 'yearly'],
  speed: ['normal', 'express'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const work = 4000 + (c.pages - 1) * 1500 + (c.shop === 'yes' ? 12000 : 0);
  return (
    Math.round(work * (c.speed === 'express' ? 1.3 : 1)) +
    (c.care === 'yearly' ? 6000 : 0)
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
  pages: [1, 20, 5],
  shop: ['no', 'yes'],
  care: ['none', 'yearly'],
  speed: ['normal', 'express'],
};
// lists of words are choices, [from, to, start] is a slider

function price(c) {
  const work = 4000 + (c.pages - 1) * 1500 + (c.shop === 'yes' ? 12000 : 0);
  return (
    Math.round(work * (c.speed === 'express' ? 1.3 : 1)) +
    (c.care === 'yearly' ? 6000 : 0)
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
    '<rect x="80" y="25" width="40" height="28" rx="4" fill="#6366f1"/>';
  for (let i = 0; i < Math.min(15, c.pages - 1); i++)
    out += \`<rect x="\${25 + 32 * (i % 5)}" y="\${80 + 30 * Math.floor(i / 5)}" width="26" height="20" rx="4" fill="#a5b4fc"/>\`;
  return (
    out +
    (c.shop === 'yes'
      ? '<circle cx="165" cy="38" r="12" fill="#f59e0b"/>'
      : '')
  );
}
function update() {
  const c = read();
  $('#view').innerHTML = picture(c);
  $('#price').textContent = \`₹\${price(c).toLocaleString('en-IN')}\`;
  for (const field of document.querySelectorAll('#f [type=range]'))
    field.previousElementSibling.value = field.value;
}
$('#f').addEventListener('input', update);
update();`, test: `return jsx({"do":[["x","[see('#price'), document.querySelectorAll('#view > *').length]"],["x","picture({ pages: 1, shop: 'no', care: 'yearly', speed: 'normal' })"],["input","[name=\\"pages\\"]","1"],["click","[name=\\"care\\"][value=\\"yearly\\"]"],["x","[see('#price'), document.querySelectorAll('#view > *').length]"]]},["[\\"₹10,000\\", 5]","\\"<rect x=\\\\\\"80\\\\\\" y=\\\\\\"25\\\\\\" width=\\\\\\"40\\\\\\" height=\\\\\\"28\\\\\\" rx=\\\\\\"4\\\\\\" fill=\\\\\\"#6366f1\\\\\\"/>\\"","[\\"₹10,000\\", 1]"]);` } },
  ],
};
