export default {
  id: 'js-pj-ui-4',
  title: { en: 'Interface parts: choosing', hi: 'Interface ke hisse: chunna' },
  blocks: [
    { h: { en: 'Seats in the cinema', hi: 'Cinema ki seats' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** Build 3 rows (`A`–`C`) with 6 seats as buttons `A1` … `C6`; the seats in `taken` are `disabled`. A click chooses a seat or gives it back (`aria-pressed`), at most 4.', hi: '**Step 1.** 3 rows (`A`–`C`), 6 seats ke buttons `A1` … `C6`; `taken` wali `disabled`. Click seat chune ya wapas de (`aria-pressed`), zyada se zyada 4.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .screen { max-width: 280px; margin: 0 0 16px; padding: 6px; border-radius: 50% 50% 0 0 / 100% 100% 0 0; background: var(--line); text-align: center; font-size: 13px; } #hall { display: grid; grid-template-columns: repeat(6, 38px); gap: 8px; } #hall button { height: 36px; padding: 0; border: 0; border-radius: 9px 9px 4px 4px; background: var(--card); font-size: 12px; } #hall button:disabled { opacity: .3; } #hall [aria-pressed="true"] { background: var(--accent); color: var(--on); }
}
</style>
<p class="screen">Screen</p><div id="hall"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const taken = ['A3', 'B4', 'B5'];
const chosen = new Set();
for (const row of 'ABC') {
  for (let n = 1; n <= 6; n++) {
    const seat = \`\${row}\${n}\`;
    const b = Object.assign(document.createElement('button'), {
      textContent: seat,
      disabled: taken.includes(seat),
    });
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      if (!chosen.delete(seat) && chosen.size < 4) chosen.add(seat);
      b.setAttribute('aria-pressed', String(chosen.has(seat)));
      tell();
    });
    $('#hall').append(b);
  }
}
function tell() {
  $('#info').textContent = [...chosen].sort().join(', ');
}
tell();`, test: `return jsx({"do":[["x","[document.querySelectorAll('#hall button').length, see('#hall button:disabled')]"],["click","#hall button:nth-child(1)"],["click","#hall button:nth-child(2)"],["click","#hall button:nth-child(7)"],["click","#hall button:nth-child(13)"],["click","#hall button:nth-child(14)"],["x","see('[aria-pressed=\\"true\\"]')"],["click","#hall button:nth-child(1)"],["x","see('[aria-pressed=\\"true\\"]')"]]},["[18, [\\"A3\\", \\"B4\\", \\"B5\\"]]","[\\"A1\\", \\"A2\\", \\"B1\\", \\"C1\\"]","[\\"A2\\", \\"B1\\", \\"C1\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** Now replace `tell`: `A1, B1 (front) = ₹500`: row A costs 200, all others 300; seats sorted; ` (front)` is left out. So: `A1, B1 = ₹500`, and `Choose your seats` if none is chosen.', hi: '**Step 2.** Ab `tell` badlo: `A1, B1 = ₹500`: row A 200, baaki 300; seats sorted; kuch na chuna ho toh `Choose your seats`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .screen { max-width: 280px; margin: 0 0 16px; padding: 6px; border-radius: 50% 50% 0 0 / 100% 100% 0 0; background: var(--line); text-align: center; font-size: 13px; } #hall { display: grid; grid-template-columns: repeat(6, 38px); gap: 8px; } #hall button { height: 36px; padding: 0; border: 0; border-radius: 9px 9px 4px 4px; background: var(--card); font-size: 12px; } #hall button:disabled { opacity: .3; } #hall [aria-pressed="true"] { background: var(--accent); color: var(--on); }
}
</style>
<p class="screen">Screen</p><div id="hall"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

const taken = ['A3', 'B4', 'B5'];
const chosen = new Set();
for (const row of 'ABC') {
  for (let n = 1; n <= 6; n++) {
    const seat = \`\${row}\${n}\`;
    const b = Object.assign(document.createElement('button'), {
      textContent: seat,
      disabled: taken.includes(seat),
    });
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      if (!chosen.delete(seat) && chosen.size < 4) chosen.add(seat);
      b.setAttribute('aria-pressed', String(chosen.has(seat)));
      tell();
    });
    $('#hall').append(b);
  }
}
function tell() {
  $('#info').textContent = [...chosen].sort().join(', ');
}
tell();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const taken = ['A3', 'B4', 'B5'];
const chosen = new Set();
for (const row of 'ABC') {
  for (let n = 1; n <= 6; n++) {
    const seat = \`\${row}\${n}\`;
    const b = Object.assign(document.createElement('button'), {
      textContent: seat,
      disabled: taken.includes(seat),
    });
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      if (!chosen.delete(seat) && chosen.size < 4) chosen.add(seat);
      b.setAttribute('aria-pressed', String(chosen.has(seat)));
      tell();
    });
    $('#hall').append(b);
  }
}
function tell() {
  $('#info').textContent = [...chosen].sort().join(', ');
}
tell();

tell = () => {
  const seats = [...chosen].sort();
  const sum = seats.reduce((s, x) => s + (x[0] === 'A' ? 200 : 300), 0);
  $('#info').textContent = seats.length
    ? \`\${seats.join(', ')} = ₹\${sum}\`
    : 'Choose your seats';
};
tell();`, test: 'return jsx({"do":[["see","#info"],["click","#hall button:nth-child(7)"],["click","#hall button:nth-child(1)"],["see","#info"]]},["\\"Choose your seats\\"","\\"A1, B1 = ₹500\\""]);' } },
    { h: { en: 'Survey with bars', hi: 'Bars wala survey' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** One button per option: `<i></i><span>React</span><b></b>`. After my click (counts once) all show their share: `<b>` `40%` and the width of `<i>`, rounded; `#info` says `10 votes`; the buttons are `disabled`.', hi: '**Step 1.** Har option ka button: `<i></i><span>React</span><b></b>`. Mere click (ek baar) ke baad sab apna hissa dikhayein: `<b>` `40%` aur `<i>` ki width, rounded; `#info` `10 votes`; buttons `disabled`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #poll { display: grid; gap: 9px; max-width: 310px; } #poll button { position: relative; padding: 14px 16px; border: 0; border-radius: 12px; background: var(--card); text-align: left; overflow: hidden; } #poll button i { position: absolute; inset: 0 auto 0 0; width: 0; background: color-mix(in srgb, var(--accent) 35%, transparent); transition: width .5s; } #poll button span { position: relative; } #poll button b { position: absolute; right: 16px; } h3 { margin: 0 0 12px; }
}
</style>
<h3>What do you learn next?</h3><div id="poll"></div><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const votes = { React: 3, Node: 4, SQL: 2 };
const buttons = Object.keys(votes).map((name) => {
  const b = document.createElement('button');
  b.append(
    document.createElement('i'),
    Object.assign(document.createElement('span'), { textContent: name }),
    document.createElement('b'),
  );
  b.addEventListener('click', () => {
    votes[name]++;
    show();
  });
  return b;
});
$('#poll').append(...buttons);
function show() {
  const all = Object.values(votes).reduce((a, x) => a + x, 0);
  for (const b of buttons) {
    const p = \`\${Math.round((votes[b.querySelector('span').textContent] / all) * 100)}%\`;
    b.querySelector('i').style.width = p;
    b.querySelector('b').textContent = p;
    b.disabled = true;
  }
  $('#info').textContent = \`\${all} votes\`;
}`, test: `return jsx({"do":[["x","[see('#poll span'), see('#info')]"],["click","#poll button:nth-child(1)"],["x","[see('#poll b'), see('#info'), document.querySelector('#poll i').style.width, document.querySelectorAll('#poll button:disabled').length]"]]},["[[\\"React\\", \\"Node\\", \\"SQL\\"], \\"\\"]","[[\\"40%\\", \\"40%\\", \\"20%\\"], \\"10 votes\\", \\"40%\\", 3]"]);` } },
    { h: { en: 'Phone number field', hi: 'Phone number field' } },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** While typing the field formats itself: only digits, a leading `+91` or `0` goes away, at most 10, a space after the fifth: `98765 43210`. `#info`: `Looks good` for 10 digits beginning with 6–9, `Too short` for fewer, otherwise `No mobile number`, nothing for an empty field.', hi: '**Step 1.** Likhte waqt field khud format ho: sirf digits, aage ka `+91` ya `0` hate, zyada se zyada 10, paanchvi ke baad space: `98765 43210`. `#info`: 6–9 se shuru 10 digits `Looks good`, kam `Too short`, warna `No mobile number`, khaali par kuch nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  label { display: grid; gap: 6px; max-width: 280px; font-weight: 600; } #tel { padding: 14px; border: 2px solid var(--line); border-radius: 12px; background: var(--card); font-size: 20px; letter-spacing: 1px; } #info { color: var(--accent); font-weight: 600; }
}
</style>
<label>Phone <input id="tel" inputmode="tel" placeholder="98765 43210"></label><p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

$('#tel').addEventListener('input', () => {
  const digits = $('#tel')
    .value.replace(/^\\s*(\\+91|0)/, '')
    .replace(/\\D/g, '')
    .slice(0, 10);
  $('#tel').value =
    digits.length > 5 ? \`\${digits.slice(0, 5)} \${digits.slice(5)}\` : digits;
  $('#info').textContent = !digits
    ? ''
    : digits.length < 10
      ? 'Too short'
      : /^[6-9]/.test(digits)
        ? 'Looks good'
        : 'No mobile number';
});`, test: `return jsx({"do":[["input","#tel","+91 98765-43210"],["x","[document.querySelector('#tel').value, see('#info')]"],["input","#tel","0987"],["x","[document.querySelector('#tel').value, see('#info')]"],["input","#tel","1234567890"],["x","[document.querySelector('#tel').value, see('#info')]"],["input","#tel","abc"],["x","[document.querySelector('#tel').value, see('#info')]"]]},["[\\"98765 43210\\", \\"Looks good\\"]","[\\"987\\", \\"Too short\\"]","[\\"12345 67890\\", \\"No mobile number\\"]","[\\"\\", \\"\\"]"]);` } },
    { h: { en: 'Typewriter', hi: 'Typewriter' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `frame(t)`: what stands there after `t` steps? The words are typed letter by letter, stay for 5 steps, are deleted letter by letter, then comes the next one (round). Words: `tea`, `code`.', hi: '**Step 1.** `frame(t)`: `t` steps baad kya likha? Words letter by letter likhe, 5 steps rahein, letter by letter mitein, phir agla (gol). Words: `tea`, `code`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #type { min-height: 80px; margin: 0; font-size: 30px; line-height: 1.25; } #type::after { content: ""; display: inline-block; width: 3px; height: 1em; margin-left: 4px; vertical-align: -3px; background: var(--accent); animation: b 1s steps(2) infinite; } @keyframes b { 50% { opacity: 0; } }
}
</style>
<h2 id="type" aria-live="off"></h2>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const words = ['tea', 'code'];
function frame(t) {
  const long = words.map((w) => 2 * w.length + 5);
  let s = t % long.reduce((a, b) => a + b);
  let i = 0;
  while (s >= long[i]) s -= long[i++];
  const n = words[i].length;
  return words[i].slice(0, s <= n ? s : s <= n + 5 ? n : 2 * n + 5 - s);
}`, test: 'return jsx({"do":[["x","[0, 1, 3, 8, 9, 10, 11, 12, 15, 24].map(frame)"]]},["[\\"\\", \\"t\\", \\"tea\\", \\"tea\\", \\"te\\", \\"t\\", \\"\\", \\"c\\", \\"code\\", \\"\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** Show it: `I like ` + `frame(t)`, one step every 90 ms.', hi: '**Step 2.** Dikhao: `I like ` + `frame(t)`, har 90 ms ek step.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #type { min-height: 80px; margin: 0; font-size: 30px; line-height: 1.25; } #type::after { content: ""; display: inline-block; width: 3px; height: 1em; margin-left: 4px; vertical-align: -3px; background: var(--accent); animation: b 1s steps(2) infinite; } @keyframes b { 50% { opacity: 0; } }
}
</style>
<h2 id="type" aria-live="off"></h2>`, starter: `const $ = (selector) => document.querySelector(selector);

const words = ['tea', 'code'];
function frame(t) {
  const long = words.map((w) => 2 * w.length + 5);
  let s = t % long.reduce((a, b) => a + b);
  let i = 0;
  while (s >= long[i]) s -= long[i++];
  const n = words[i].length;
  return words[i].slice(0, s <= n ? s : s <= n + 5 ? n : 2 * n + 5 - s);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const words = ['tea', 'code'];
function frame(t) {
  const long = words.map((w) => 2 * w.length + 5);
  let s = t % long.reduce((a, b) => a + b);
  let i = 0;
  while (s >= long[i]) s -= long[i++];
  const n = words[i].length;
  return words[i].slice(0, s <= n ? s : s <= n + 5 ? n : 2 * n + 5 - s);
}

let t = 0;
setInterval(() => {
  t++;
  $('#type').textContent = \`I like \${frame(t)}\`;
}, 90);`, test: `return jsx({"do":[["wait","500"],["x","[document.querySelector('#type').textContent.startsWith('I like '), t > 2]"]]},["[true, true]"]);` } },
    { h: { en: 'Settings page', hi: 'Settings page' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** `read()` gives `{ dark, mails, size, lang }` (true/false, number, text). Each `input` in the form stores it as JSON under `settings`, and `#info` says `Saved`.', hi: '**Step 1.** `read()` `{ dark, mails, size, lang }` de (true/false, number, text). Form ke har `input` par JSON mein `settings` ke neeche store, `#info` `Saved`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #set { max-width: 310px; border-radius: 16px; background: var(--card); } #set label { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 15px 16px; border-bottom: 1px solid var(--line); } #set label:last-child { border: 0; } input { accent-color: var(--accent); } input[type=checkbox] { width: 22px; height: 22px; } select { padding: 7px; border-radius: 9px; background: var(--bg); } #reset { border: 0; background: none; color: var(--accent); font-weight: 700; padding: 0; }
}
</style>
<form id="set"><label>Dark mode <input type="checkbox" name="dark"></label><label>Mails <input type="checkbox" name="mails" checked></label><label>Text size <input type="range" name="size" min="14" max="24" value="16"></label><label>Language <select name="lang"><option>English</option><option>Hinglish</option></select></label></form><p id="info"></p><button id="reset">Reset</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const form = $('#set');
function read() {
  const { dark, mails, size, lang } = form.elements;
  return {
    dark: dark.checked,
    mails: mails.checked,
    size: Number(size.value),
    lang: lang.value,
  };
}
form.addEventListener('input', () => {
  localStorage.setItem('settings', JSON.stringify(read()));
  $('#info').textContent = 'Saved';
});`, test: `return jsx({"do":[["x","read()"],["click","[name=\\"dark\\"]"],["input","[name=\\"size\\"]","20"],["x","[JSON.parse(localStorage.getItem('settings')), see('#info')]"]]},[["{ dark: false, mails: true, size: 16, lang: \\"English\\" }","{ dark: false, lang: \\"English\\", mails: true, size: 16 }"],["[{ dark: true, mails: true, size: 20, lang: \\"English\\" }, \\"Saved\\"]","[{ dark: true, lang: \\"English\\", mails: true, size: 20 }, \\"Saved\\"]"]]);` } },
    { exercise: { task: { en: '**Step 2.** `fill(values)` writes such an object into the form. At the start the stored settings are used. `#reset` brings `DEFAULTS` back and deletes the stored ones.', hi: '**Step 2.** `fill(values)` aisa object form mein likhe. Shuru mein stored settings. `#reset` `DEFAULTS` laaye aur stored delete kare.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #set { max-width: 310px; border-radius: 16px; background: var(--card); } #set label { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 15px 16px; border-bottom: 1px solid var(--line); } #set label:last-child { border: 0; } input { accent-color: var(--accent); } input[type=checkbox] { width: 22px; height: 22px; } select { padding: 7px; border-radius: 9px; background: var(--bg); } #reset { border: 0; background: none; color: var(--accent); font-weight: 700; padding: 0; }
}
</style>
<form id="set"><label>Dark mode <input type="checkbox" name="dark"></label><label>Mails <input type="checkbox" name="mails" checked></label><label>Text size <input type="range" name="size" min="14" max="24" value="16"></label><label>Language <select name="lang"><option>English</option><option>Hinglish</option></select></label></form><p id="info"></p><button id="reset">Reset</button>`, starter: `const $ = (selector) => document.querySelector(selector);

const form = $('#set');
function read() {
  const { dark, mails, size, lang } = form.elements;
  return {
    dark: dark.checked,
    mails: mails.checked,
    size: Number(size.value),
    lang: lang.value,
  };
}
form.addEventListener('input', () => {
  localStorage.setItem('settings', JSON.stringify(read()));
  $('#info').textContent = 'Saved';
});

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const form = $('#set');
function read() {
  const { dark, mails, size, lang } = form.elements;
  return {
    dark: dark.checked,
    mails: mails.checked,
    size: Number(size.value),
    lang: lang.value,
  };
}
form.addEventListener('input', () => {
  localStorage.setItem('settings', JSON.stringify(read()));
  $('#info').textContent = 'Saved';
});

const DEFAULTS = { dark: false, mails: true, size: 16, lang: 'English' };
function fill(values) {
  for (const [name, value] of Object.entries(values)) {
    const field = form.elements[name];
    if (field.type === 'checkbox') field.checked = value;
    else field.value = value;
  }
}
fill({ ...DEFAULTS, ...JSON.parse(localStorage.getItem('settings')) });
$('#reset').addEventListener('click', () => {
  localStorage.removeItem('settings');
  fill(DEFAULTS);
});`, test: `return jsx({"do":[["x","(() => { fill({ dark: true, mails: false, size: 22, lang: 'Hinglish' }); return read(); })()"],["click","#reset"],["x","[read(), localStorage.getItem('settings') === null]"]]},[["{ dark: true, mails: false, size: 22, lang: \\"Hinglish\\" }","{ dark: true, lang: \\"Hinglish\\", mails: false, size: 22 }"],["[{ dark: false, mails: true, size: 16, lang: \\"English\\" }, true]","[{ dark: false, lang: \\"English\\", mails: true, size: 16 }, true]"]]);` } },
    { h: { en: 'Chat window', hi: 'Chat window' } },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** `reply(text)`: the first rule that fits: contains `hello` or `hi` as a word → `Hello! How can I help?`; contains `price` → `It costs ₹499.`; ends with `?` → `Good question. I will ask.`; otherwise `Tell me more.`', hi: '**Step 1.** `reply(text)`: pehla fit rule: `hello` ya `hi` word → `Hello! How can I help?`; `price` → `It costs ₹499.`; `?` par khatam → `Good question. I will ask.`; warna `Tell me more.`' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #log { display: flex; flex-direction: column; gap: 6px; max-width: 320px; height: 220px; padding: 14px; box-sizing: border-box; overflow: auto; border-radius: 16px; background: var(--card); } #log p { max-width: 75%; width: fit-content; margin: 0; padding: 9px 14px; border-radius: 16px 16px 16px 4px; background: var(--bg); } #log .me { align-self: end; border-radius: 16px 16px 4px 16px; background: var(--accent); color: var(--on); } #send { display: flex; gap: 8px; max-width: 320px; margin-top: 10px; } #send input { flex: 1; min-width: 0; padding: 12px 16px; border: 1px solid var(--line); border-radius: 99px; background: var(--card); } #send button { width: 46px; border: 0; border-radius: 50%; background: var(--accent); color: var(--on); }
}
</style>
<div id="log"></div><form id="send"><input id="msg" placeholder="Message" autocomplete="off"><button>➤</button></form>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function reply(text) {
  if (/\\b(hello|hi)\\b/i.test(text)) return 'Hello! How can I help?';
  if (/price/i.test(text)) return 'It costs ₹499.';
  if (text.trim().endsWith('?')) return 'Good question. I will ask.';
  return 'Tell me more.';
}`, test: `return jsx({"do":[["x","['Hi there', 'What is the PRICE?', 'Is it open?', 'this is nice'].map(reply)"]]},["[\\"Hello! How can I help?\\", \\"It costs ₹499.\\", \\"Good question. I will ask.\\", \\"Tell me more.\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** Sending adds my message (`<p class="me">`), empties the field, and after 60 ms the answer comes (`<p>`). The window is always scrolled to the end; empty messages are ignored.', hi: '**Step 2.** Bhejne par mera message (`<p class="me">`), field khaali, 60 ms baad jawab (`<p>`). Window hamesha ant tak scroll; khaali messages nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #log { display: flex; flex-direction: column; gap: 6px; max-width: 320px; height: 220px; padding: 14px; box-sizing: border-box; overflow: auto; border-radius: 16px; background: var(--card); } #log p { max-width: 75%; width: fit-content; margin: 0; padding: 9px 14px; border-radius: 16px 16px 16px 4px; background: var(--bg); } #log .me { align-self: end; border-radius: 16px 16px 4px 16px; background: var(--accent); color: var(--on); } #send { display: flex; gap: 8px; max-width: 320px; margin-top: 10px; } #send input { flex: 1; min-width: 0; padding: 12px 16px; border: 1px solid var(--line); border-radius: 99px; background: var(--card); } #send button { width: 46px; border: 0; border-radius: 50%; background: var(--accent); color: var(--on); }
}
</style>
<div id="log"></div><form id="send"><input id="msg" placeholder="Message" autocomplete="off"><button>➤</button></form>`, starter: `const $ = (selector) => document.querySelector(selector);

function reply(text) {
  if (/\\b(hello|hi)\\b/i.test(text)) return 'Hello! How can I help?';
  if (/price/i.test(text)) return 'It costs ₹499.';
  if (text.trim().endsWith('?')) return 'Good question. I will ask.';
  return 'Tell me more.';
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

function reply(text) {
  if (/\\b(hello|hi)\\b/i.test(text)) return 'Hello! How can I help?';
  if (/price/i.test(text)) return 'It costs ₹499.';
  if (text.trim().endsWith('?')) return 'Good question. I will ask.';
  return 'Tell me more.';
}

function add(text, me) {
  $('#log').append(
    Object.assign(document.createElement('p'), {
      textContent: text,
      className: me ? 'me' : '',
    }),
  );
  $('#log').scrollTop = $('#log').scrollHeight;
}
$('#send').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = $('#msg').value.trim();
  if (!text) return;
  add(text, true);
  $('#msg').value = '';
  setTimeout(() => add(reply(text)), 60);
});`, test: `return jsx({"do":[["input","#msg","hello"],["submit","#send"],["submit","#send"],["x","[see('#log p'), document.querySelector('#msg').value]"],["wait","150"],["x","[see('#log p'), see('#log .me')]"],["x","(() => { for (let i = 0; i < 12; i++) add(\`line \${i}\`, true); const l = document.querySelector('#log'); return l.scrollTop + l.clientHeight >= l.scrollHeight - 2; })()"]]},["[\\"hello\\", \\"\\"]","[[\\"hello\\", \\"Hello! How can I help?\\"], \\"hello\\"]","true"]);` } },
    { h: { en: 'Colour mixer', hi: 'Rang mixer' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `hex(r, g, b)` → `#336699`. `ink(r, g, b)` → `black` or `white`: brightness `(299 r + 587 g + 114 b) / 1000` from 128 on black.', hi: '**Step 1.** `hex(r, g, b)` → `#336699`. `ink(r, g, b)` → `black` ya `white`: brightness `(299 r + 587 g + 114 b) / 1000` 128 se black.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #show { display: grid; place-items: center; max-width: 300px; height: 130px; margin-bottom: 14px; border-radius: 20px; font: 700 26px ui-monospace, Menlo, monospace; } label { display: grid; grid-template-columns: 60px 1fr; align-items: center; max-width: 300px; padding: 7px 0; } input { accent-color: var(--accent); }
}
</style>
<div id="show">#336699</div><label>Red <input id="r" type="range" max="255" value="51"></label><label>Green <input id="g" type="range" max="255" value="102"></label><label>Blue <input id="b" type="range" max="255" value="153"></label>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const hex = (r, g, b) =>
  \`#\${[r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')}\`;
const ink = (r, g, b) =>
  (299 * r + 587 * g + 114 * b) / 1000 >= 128 ? 'black' : 'white';`, test: 'return jsx({"do":[["x","[hex(51, 102, 153), hex(0, 5, 255), ink(255, 255, 0), ink(20, 20, 90)]"]]},["[\\"#336699\\", \\"#0005ff\\", \\"black\\", \\"white\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** At the start and with each `input`: `#show` has the colour as background, the code as text, and readable ink.', hi: '**Step 2.** Shuru mein aur har `input` par: `#show` ka background rang, text code, aur padhne layak ink.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #show { display: grid; place-items: center; max-width: 300px; height: 130px; margin-bottom: 14px; border-radius: 20px; font: 700 26px ui-monospace, Menlo, monospace; } label { display: grid; grid-template-columns: 60px 1fr; align-items: center; max-width: 300px; padding: 7px 0; } input { accent-color: var(--accent); }
}
</style>
<div id="show">#336699</div><label>Red <input id="r" type="range" max="255" value="51"></label><label>Green <input id="g" type="range" max="255" value="102"></label><label>Blue <input id="b" type="range" max="255" value="153"></label>`, starter: `const $ = (selector) => document.querySelector(selector);

const hex = (r, g, b) =>
  \`#\${[r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')}\`;
const ink = (r, g, b) =>
  (299 * r + 587 * g + 114 * b) / 1000 >= 128 ? 'black' : 'white';

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);

const hex = (r, g, b) =>
  \`#\${[r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')}\`;
const ink = (r, g, b) =>
  (299 * r + 587 * g + 114 * b) / 1000 >= 128 ? 'black' : 'white';

function show() {
  const rgb = ['#r', '#g', '#b'].map((s) => Number($(s).value));
  $('#show').textContent = hex(...rgb);
  $('#show').style.background = hex(...rgb);
  $('#show').style.color = ink(...rgb);
}
document.addEventListener('input', show);
show();`, test: `return jsx({"do":[["x","[see('#show'), document.querySelector('#show').style.color]"],["input","#r","255"],["input","#g","220"],["x","[see('#show'), document.querySelector('#show').style.color, getComputedStyle(document.querySelector('#show')).backgroundColor]"]]},["[\\"#336699\\", \\"white\\"]","[\\"#ffdc99\\", \\"black\\", \\"rgb(255, 220, 153)\\"]"]);` } },
    { h: { en: 'Skeleton while loading', hi: 'Loading ka skeleton' } },
    { result: 12 },
    { exercise: { task: { en: '**Step 1.** `load()`: first three ghosts `<div class="card ghost"><i></i><i></i></div>`, then the products of `/api/products?limit=3` as `<div class="card"><b>name</b><span>₹60</span></div>`. At the start and with `#load` (which is `disabled` while loading).', hi: '**Step 1.** `load()`: pehle teen ghosts `<div class="card ghost"><i></i><i></i></div>`, phir `/api/products?limit=3` ke products `<div class="card"><b>name</b><span>₹60</span></div>`. Shuru mein aur `#load` par (loading mein `disabled`).' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  #cards { display: grid; gap: 10px; max-width: 310px; margin-bottom: 14px; } .card { display: grid; gap: 8px; padding: 16px; border-radius: 14px; background: var(--card); } .card b { font-size: 18px; } .ghost i { display: block; height: 14px; border-radius: 7px; background: linear-gradient(90deg, var(--line) 25%, var(--bg) 50%, var(--line) 75%) 0 / 200% 100%; animation: g 1.2s infinite linear; } .ghost i:first-child { width: 60%; height: 18px; } @keyframes g { to { background-position: -200% 0; } } #load { padding: 10px 18px; border: 0; border-radius: 10px; background: var(--accent); color: var(--on); }
}
</style>
<div id="cards"></div><button id="load">Load again</button>`, starter: `const $ = (selector) => document.querySelector(selector);

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);

async function load() {
  $('#load').disabled = true;
  $('#cards').innerHTML =
    '<div class="card ghost"><i></i><i></i></div>'.repeat(3);
  const list = await (await fetch('/api/products?limit=3')).json();
  $('#cards').replaceChildren(
    ...list.map((p) => {
      const div = Object.assign(document.createElement('div'), {
        className: 'card',
      });
      div.append(
        Object.assign(document.createElement('b'), { textContent: p.name }),
        Object.assign(document.createElement('span'), {
          textContent: \`₹\${p.price}\`,
        }),
      );
      return div;
    }),
  );
  $('#load').disabled = false;
}
$('#load').addEventListener('click', load);
load();`, test: `return jsx({"do":[["wait","200"],["x","[see('.card b'), see('.card span'), document.querySelectorAll('.ghost').length]"],["x","(() => { document.querySelector('#load').click(); return [document.querySelectorAll('.ghost').length, document.querySelector('#load').disabled]; })()"],["wait","200"],["x","[document.querySelectorAll('.ghost').length, document.querySelector('#load').disabled]"]]},["[[\\"Notebook\\", \\"Pen\\", \\"Backpack\\"], [\\"₹60\\", \\"₹10\\", \\"₹1200\\"], 0]","[3, true]","[0, false]"]);` } },
  ],
};
