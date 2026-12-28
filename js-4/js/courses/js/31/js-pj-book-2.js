export default {
  id: 'js-pj-book-2',
  title: { en: 'Booking: rooms, trips and studios', hi: 'Booking: rooms, trips aur studios' },
  blocks: [
    { h: { en: 'Boat trip', hi: 'Boat trip' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: `BOOKED` counts the guests; the boat takes 12. Offer groups of 1, 2, 4 and 6 if they fit: `1 person`, `2 people` ….', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: `BOOKED` guests ginta hai; boat mein 12. 1, 2, 4 aur 6 ke groups agar fit: `1 person`, `2 people` ….' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/hills-fog.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Boat trip</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Sat', 'Sun', 'Mon'];
const BOOKED = { Sat: 11, Sun: 4, Mon: 12 };
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Sat', 'Sun', 'Mon'];
const BOOKED = { Sat: 11, Sun: 4, Mon: 12 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [1, 2, 4, 6]
    .filter((n) => BOOKED[day] + n <= 12)
    .map((n) => (n === 1 ? '1 person' : \`\${n} people\`));
}`, test: `return jsx({"do":[["x","free('Sat')"],["x","free('Sun')"],["x","free('Mon')"]]},["[\\"1 person\\"]","[\\"1 person\\", \\"2 people\\", \\"4 people\\", \\"6 people\\"]","[]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/hills-fog.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Boat trip</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Sat', 'Sun', 'Mon'];
const BOOKED = { Sat: 11, Sun: 4, Mon: 12 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [1, 2, 4, 6]
    .filter((n) => BOOKED[day] + n <= 12)
    .map((n) => (n === 1 ? '1 person' : \`\${n} people\`));
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Sat', 'Sun', 'Mon'];
const BOOKED = { Sat: 11, Sun: 4, Mon: 12 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [1, 2, 4, 6]
    .filter((n) => BOOKED[day] + n <= 12)
    .map((n) => (n === 1 ? '1 person' : \`\${n} people\`));
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Sat\\", \\"Sun\\", \\"Mon\\"], \\"Sat\\", \\"1 person\\"]","[\\"1 person\\", { day: \\"Sat\\", slot: \\"1 person\\" }]","[null, null, \\"Fully booked\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#book` is only enabled when a slot is chosen. It adds `Tue, 9:30` as `<li>` with a button `Cancel` to `#mine`, takes the slot off the page and forgets the choice. `Cancel` removes the entry; the slot is back when the day is opened again (use a list `mine` of your own).', hi: '**Step 3.** `#book` sirf slot chunne par enabled. `Tue, 9:30` `<li>` button `Cancel` ke saath `#mine` mein jode, slot page se hataye aur choice bhoole. `Cancel` entry hataye; din phir kholne par slot wapas (apni list `mine` use karo).' }, html: `<style data-cs>
@layer base {
  html { background: #1c1430; }
  body { --bg: #1c1430; --card: #2a1f47; --ink: #f3edff; --soft: #b0a0d6; --accent: #7ee0c3; --on: #0e2a22; --line: #3d2f63; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/hills-fog.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Boat trip</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Sat', 'Sun', 'Mon'];
const BOOKED = { Sat: 11, Sun: 4, Mon: 12 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [1, 2, 4, 6]
    .filter((n) => BOOKED[day] + n <= 12)
    .map((n) => (n === 1 ? '1 person' : \`\${n} people\`));
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Sat', 'Sun', 'Mon'];
const BOOKED = { Sat: 11, Sun: 4, Mon: 12 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [1, 2, 4, 6]
    .filter((n) => BOOKED[day] + n <= 12)
    .map((n) => (n === 1 ? '1 person' : \`\${n} people\`));
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

const mine = [];
function list() {
  $('#mine').replaceChildren(
    ...mine.map((b) => {
      const li = Object.assign(document.createElement('li'), {
        textContent: \`\${b.day}, \${b.slot} \`,
      });
      const cancel = Object.assign(document.createElement('button'), {
        textContent: 'Cancel',
      });
      cancel.addEventListener('click', () => {
        mine.splice(mine.indexOf(b), 1);
        list();
      });
      li.append(cancel);
      return li;
    }),
  );
}
function hideMine() {
  for (const b of document.querySelectorAll('#slots button')) {
    if (mine.some((m) => m.day === day && m.slot === b.textContent))
      b.remove();
  }
  $('#book').disabled = !chosen;
}
$('#days').addEventListener('click', hideMine);
$('#slots').addEventListener('click', hideMine);
$('#book').addEventListener('click', () => {
  mine.push(chosen);
  chosen = null;
  list();
  hideMine();
});`, test: `return jsx({"do":[["click","#slots button:nth-child(1)"],["x","document.querySelector('#book').disabled"],["click","#book"],["x","[see('#mine li'), see('#slots button'), document.querySelector('#book').disabled]"],["click","#mine button"],["click","#days button:nth-child(1)"],["x","[document.querySelectorAll('#mine li').length, see('#slots button')]"]]},["false","[\\"Sat, 1 person Cancel\\", null, true]","[0, \\"1 person\\"]"]);` } },
    { h: { en: 'Studio for music', hi: 'Music studio' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: `BOOKED` holds `[from, to]`. Offer the slots `09:00–11:00`, `11:00–13:00`, `13:00–15:00`, `15:00–17:00` that overlap with no booking (touching is fine). Compare the times as texts.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: `BOOKED` mein `[from, to]`. Slots `09:00–11:00`, `11:00–13:00`, `13:00–15:00`, `15:00–17:00` do jo kisi booking se overlap na karein (chhoona theek). Times text ki tarah compare karo.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/guitar.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Studio for music</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Thu', 'Fri', 'Sat'];
const BOOKED = {
  Thu: [['10:00', '12:00']],
  Fri: [
    ['09:00', '11:30'],
    ['14:00', '15:00'],
  ],
  Sat: [],
};
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Thu', 'Fri', 'Sat'];
const BOOKED = {
  Thu: [['10:00', '12:00']],
  Fri: [
    ['09:00', '11:30'],
    ['14:00', '15:00'],
  ],
  Sat: [],
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const slots = [
    ['09:00', '11:00'],
    ['11:00', '13:00'],
    ['13:00', '15:00'],
    ['15:00', '17:00'],
  ];
  return slots
    .filter(
      ([a, b]) => !BOOKED[day].some(([from, to]) => from < b && a < to),
    )
    .map((s) => s.join('–'));
}`, test: `return jsx({"do":[["x","free('Thu')"],["x","free('Fri')"],["x","free('Sat')"]]},["[\\"13:00–15:00\\", \\"15:00–17:00\\"]","[\\"15:00–17:00\\"]","[\\"09:00–11:00\\", \\"11:00–13:00\\", \\"13:00–15:00\\", \\"15:00–17:00\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/guitar.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Studio for music</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Thu', 'Fri', 'Sat'];
const BOOKED = {
  Thu: [['10:00', '12:00']],
  Fri: [
    ['09:00', '11:30'],
    ['14:00', '15:00'],
  ],
  Sat: [],
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const slots = [
    ['09:00', '11:00'],
    ['11:00', '13:00'],
    ['13:00', '15:00'],
    ['15:00', '17:00'],
  ];
  return slots
    .filter(
      ([a, b]) => !BOOKED[day].some(([from, to]) => from < b && a < to),
    )
    .map((s) => s.join('–'));
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Thu', 'Fri', 'Sat'];
const BOOKED = {
  Thu: [['10:00', '12:00']],
  Fri: [
    ['09:00', '11:30'],
    ['14:00', '15:00'],
  ],
  Sat: [],
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const slots = [
    ['09:00', '11:00'],
    ['11:00', '13:00'],
    ['13:00', '15:00'],
    ['15:00', '17:00'],
  ];
  return slots
    .filter(
      ([a, b]) => !BOOKED[day].some(([from, to]) => from < b && a < to),
    )
    .map((s) => s.join('–'));
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Thu\\", \\"Fri\\", \\"Sat\\"], \\"Thu\\", [\\"13:00–15:00\\", \\"15:00–17:00\\"]]","[\\"15:00–17:00\\", { day: \\"Thu\\", slot: \\"15:00–17:00\\" }]","[[\\"09:00–11:00\\", \\"11:00–13:00\\", \\"13:00–15:00\\", \\"15:00–17:00\\"], null, \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#book` stores the chosen slot in `localStorage` under `booking` as JSON (`{ day, slot }`) and `#done` says `Your booking: Tue, 9:30`. When the page opens and there is a stored one, it stands there at once. Without a choice: `Please choose a time`.', hi: '**Step 3.** `#book` chuna slot `localStorage` mein `booking` ke neeche JSON (`{ day, slot }`) rakhe, `#done` `Your booking: Tue, 9:30`. Page khule aur stored ho toh turant dikhe. Bina choice: `Please choose a time`.' }, html: `<style data-cs>
@layer base {
  html { background: #eaf4e4; }
  body { --bg: #eaf4e4; --card: #ffffff; --ink: #1b2e12; --soft: #5a7150; --accent: #a23b1d; --on: #ffffff; --line: #cfe3c4; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/guitar.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Studio for music</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Thu', 'Fri', 'Sat'];
const BOOKED = {
  Thu: [['10:00', '12:00']],
  Fri: [
    ['09:00', '11:30'],
    ['14:00', '15:00'],
  ],
  Sat: [],
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const slots = [
    ['09:00', '11:00'],
    ['11:00', '13:00'],
    ['13:00', '15:00'],
    ['15:00', '17:00'],
  ];
  return slots
    .filter(
      ([a, b]) => !BOOKED[day].some(([from, to]) => from < b && a < to),
    )
    .map((s) => s.join('–'));
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Thu', 'Fri', 'Sat'];
const BOOKED = {
  Thu: [['10:00', '12:00']],
  Fri: [
    ['09:00', '11:30'],
    ['14:00', '15:00'],
  ],
  Sat: [],
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const slots = [
    ['09:00', '11:00'],
    ['11:00', '13:00'],
    ['13:00', '15:00'],
    ['15:00', '17:00'],
  ];
  return slots
    .filter(
      ([a, b]) => !BOOKED[day].some(([from, to]) => from < b && a < to),
    )
    .map((s) => s.join('–'));
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

function showBooking() {
  const b = JSON.parse(localStorage.getItem('booking'));
  if (b) $('#done').textContent = \`Your booking: \${b.day}, \${b.slot}\`;
}
$('#book').addEventListener('click', () => {
  if (!chosen) {
    $('#done').textContent = 'Please choose a time';
    return;
  }
  localStorage.setItem('booking', JSON.stringify(chosen));
  showBooking();
});
showBooking();`, test: `return jsx({"do":[["click","#book"],["see","#done"],["click","#slots button:nth-child(2)"],["click","#book"],["x","[see('#done'), JSON.parse(localStorage.getItem('booking'))]"]]},["\\"Please choose a time\\"","[\\"Your booking: Thu, 15:00–17:00\\", { day: \\"Thu\\", slot: \\"15:00–17:00\\" }]"]);` } },
    { h: { en: 'Bike hire', hi: 'Bike kiraya' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: there are 5 city bikes (₹200) and 3 tour bikes (₹350); on Saturday and Sunday they cost ₹50 more. Show the kinds that are left: `city ₹200`, `tour ₹350`.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: 5 city bikes (₹200), 3 tour bikes (₹350); Saturday aur Sunday ₹50 zyada. Jo bachi: `city ₹200`, `tour ₹350`.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/city.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Bike hire</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Fri', 'Sat', 'Sun'];
const BOOKED = {
  Fri: { city: 2, tour: 0 },
  Sat: { city: 5, tour: 2 },
  Sun: { city: 4, tour: 3 },
};
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Fri', 'Sat', 'Sun'];
const BOOKED = {
  Fri: { city: 2, tour: 0 },
  Sat: { city: 5, tour: 2 },
  Sun: { city: 4, tour: 3 },
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const more = day === 'Fri' ? 0 : 50;
  return [
    ['city', 5, 200],
    ['tour', 3, 350],
  ]
    .filter(([kind, n]) => BOOKED[day][kind] < n)
    .map(([kind, , price]) => \`\${kind} ₹\${price + more}\`);
}`, test: `return jsx({"do":[["x","free('Fri')"],["x","free('Sat')"],["x","free('Sun')"]]},["[\\"city ₹200\\", \\"tour ₹350\\"]","[\\"tour ₹400\\"]","[\\"city ₹250\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/city.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Bike hire</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Fri', 'Sat', 'Sun'];
const BOOKED = {
  Fri: { city: 2, tour: 0 },
  Sat: { city: 5, tour: 2 },
  Sun: { city: 4, tour: 3 },
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const more = day === 'Fri' ? 0 : 50;
  return [
    ['city', 5, 200],
    ['tour', 3, 350],
  ]
    .filter(([kind, n]) => BOOKED[day][kind] < n)
    .map(([kind, , price]) => \`\${kind} ₹\${price + more}\`);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Fri', 'Sat', 'Sun'];
const BOOKED = {
  Fri: { city: 2, tour: 0 },
  Sat: { city: 5, tour: 2 },
  Sun: { city: 4, tour: 3 },
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const more = day === 'Fri' ? 0 : 50;
  return [
    ['city', 5, 200],
    ['tour', 3, 350],
  ]
    .filter(([kind, n]) => BOOKED[day][kind] < n)
    .map(([kind, , price]) => \`\${kind} ₹\${price + more}\`);
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Fri\\", \\"Sat\\", \\"Sun\\"], \\"Fri\\", [\\"city ₹200\\", \\"tour ₹350\\"]]","[\\"tour ₹350\\", { day: \\"Fri\\", slot: \\"tour ₹350\\" }]","[\\"city ₹250\\", null, \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** As soon as a slot is chosen, the form `#f` appears. When it is sent, `#done` says `Mia, see you: Tue, 9:30. We wrote to mia@example.com.` and the form is hidden and empty again.', hi: '**Step 3.** Slot chunte hi form `#f` dikhe. Bhejne par `#done` `Mia, see you: Tue, 9:30. We wrote to mia@example.com.` aur form phir chhupa aur khaali.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f0fe; }
  body { --bg: #e8f0fe; --card: #ffffff; --ink: #101f3d; --soft: #52648b; --accent: #3554d1; --on: #ffffff; --line: #cfdcf7; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/city.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Bike hire</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Fri', 'Sat', 'Sun'];
const BOOKED = {
  Fri: { city: 2, tour: 0 },
  Sat: { city: 5, tour: 2 },
  Sun: { city: 4, tour: 3 },
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const more = day === 'Fri' ? 0 : 50;
  return [
    ['city', 5, 200],
    ['tour', 3, 350],
  ]
    .filter(([kind, n]) => BOOKED[day][kind] < n)
    .map(([kind, , price]) => \`\${kind} ₹\${price + more}\`);
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Fri', 'Sat', 'Sun'];
const BOOKED = {
  Fri: { city: 2, tour: 0 },
  Sat: { city: 5, tour: 2 },
  Sun: { city: 4, tour: 3 },
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const more = day === 'Fri' ? 0 : 50;
  return [
    ['city', 5, 200],
    ['tour', 3, 350],
  ]
    .filter(([kind, n]) => BOOKED[day][kind] < n)
    .map(([kind, , price]) => \`\${kind} ₹\${price + more}\`);
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

$('#slots').addEventListener('click', () => {
  $('#f').hidden = !chosen;
});
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const { who, mail } = Object.fromEntries(new FormData(event.target));
  $('#done').textContent =
    \`\${who}, see you: \${chosen.day}, \${chosen.slot}. We wrote to \${mail}.\`;
  event.target.reset();
  event.target.hidden = true;
});`, test: `return jsx({"do":[["x","document.querySelector('#f').hidden"],["click","#slots button:nth-child(1)"],["x","document.querySelector('#f').hidden"],["input","[name=\\"who\\"]","Mia"],["input","[name=\\"mail\\"]","mia@example.com"],["submit","#f"],["x","[see('#done'), document.querySelector('#f').hidden, document.querySelector('[name=\\"who\\"]').value]"]]},["true","false","[\\"Mia, see you: Fri, city ₹200. We wrote to mia@example.com.\\", true, \\"\\"]"]);` } },
    { h: { en: 'Meeting rooms', hi: 'Meeting rooms' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: `BOOKED` is a text: one letter per hour from 9:00 (`M` taken, `-` free). Join free hours that follow each other: Monday → `10:00–12:00`, `13:00–14:00`.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: `BOOKED` text hai: 9:00 se har ghante ka ek letter (`M` liya, `-` khaali). Lagataar khaali ghante jodo: Monday → `10:00–12:00`, `13:00–14:00`.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/workspace.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Meeting rooms</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 'M--M-', Tue: 'MM---', Wed: 'MMMMM' };
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 'M--M-', Tue: 'MM---', Wed: 'MMMMM' };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [...BOOKED[day].matchAll(/-+/g)].map(
    (m) => \`\${9 + m.index}:00–\${9 + m.index + m[0].length}:00\`,
  );
}`, test: `return jsx({"do":[["x","free('Mon')"],["x","free('Tue')"],["x","free('Wed')"]]},["[\\"10:00–12:00\\", \\"13:00–14:00\\"]","[\\"11:00–14:00\\"]","[]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/workspace.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Meeting rooms</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 'M--M-', Tue: 'MM---', Wed: 'MMMMM' };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [...BOOKED[day].matchAll(/-+/g)].map(
    (m) => \`\${9 + m.index}:00–\${9 + m.index + m[0].length}:00\`,
  );
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 'M--M-', Tue: 'MM---', Wed: 'MMMMM' };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [...BOOKED[day].matchAll(/-+/g)].map(
    (m) => \`\${9 + m.index}:00–\${9 + m.index + m[0].length}:00\`,
  );
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Mon\\", \\"Tue\\", \\"Wed\\"], \\"Mon\\", [\\"10:00–12:00\\", \\"13:00–14:00\\"]]","[\\"13:00–14:00\\", { day: \\"Mon\\", slot: \\"13:00–14:00\\" }]","[null, null, \\"Fully booked\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#book` is only enabled when a slot is chosen. It adds `Tue, 9:30` as `<li>` with a button `Cancel` to `#mine`, takes the slot off the page and forgets the choice. `Cancel` removes the entry; the slot is back when the day is opened again (use a list `mine` of your own).', hi: '**Step 3.** `#book` sirf slot chunne par enabled. `Tue, 9:30` `<li>` button `Cancel` ke saath `#mine` mein jode, slot page se hataye aur choice bhoole. `Cancel` entry hataye; din phir kholne par slot wapas (apni list `mine` use karo).' }, html: `<style data-cs>
@layer base {
  html { background: #10151f; }
  body { --bg: #10151f; --card: #1a2233; --ink: #eef3ff; --soft: #93a1bd; --accent: #ffb454; --on: #1b1204; --line: #2b3650; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/workspace.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Meeting rooms</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 'M--M-', Tue: 'MM---', Wed: 'MMMMM' };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [...BOOKED[day].matchAll(/-+/g)].map(
    (m) => \`\${9 + m.index}:00–\${9 + m.index + m[0].length}:00\`,
  );
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 'M--M-', Tue: 'MM---', Wed: 'MMMMM' };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [...BOOKED[day].matchAll(/-+/g)].map(
    (m) => \`\${9 + m.index}:00–\${9 + m.index + m[0].length}:00\`,
  );
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

const mine = [];
function list() {
  $('#mine').replaceChildren(
    ...mine.map((b) => {
      const li = Object.assign(document.createElement('li'), {
        textContent: \`\${b.day}, \${b.slot} \`,
      });
      const cancel = Object.assign(document.createElement('button'), {
        textContent: 'Cancel',
      });
      cancel.addEventListener('click', () => {
        mine.splice(mine.indexOf(b), 1);
        list();
      });
      li.append(cancel);
      return li;
    }),
  );
}
function hideMine() {
  for (const b of document.querySelectorAll('#slots button')) {
    if (mine.some((m) => m.day === day && m.slot === b.textContent))
      b.remove();
  }
  $('#book').disabled = !chosen;
}
$('#days').addEventListener('click', hideMine);
$('#slots').addEventListener('click', hideMine);
$('#book').addEventListener('click', () => {
  mine.push(chosen);
  chosen = null;
  list();
  hideMine();
});`, test: `return jsx({"do":[["click","#slots button:nth-child(1)"],["x","document.querySelector('#book').disabled"],["click","#book"],["x","[see('#mine li'), see('#slots button'), document.querySelector('#book').disabled]"],["click","#mine button"],["click","#days button:nth-child(1)"],["x","[document.querySelectorAll('#mine li').length, see('#slots button')]"]]},["false","[\\"Mon, 10:00–12:00 Cancel\\", \\"13:00–14:00\\", true]","[0, [\\"10:00–12:00\\", \\"13:00–14:00\\"]]"]);` } },
    { h: { en: 'Photo session', hi: 'Photo session' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: four sessions of 40 minutes before sunset at 19:20: `16:40`, `17:20`, `18:00`, `18:40`. Calculate them backwards from the sunset; leave out the booked ones; the last one is marked: `18:40 (golden light)`.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: sunset 19:20 se pehle 40 minute ke chaar sessions: `16:40`, `17:20`, `18:00`, `18:40`. Sunset se peeche calculate karo; booked chhodo; aakhri par nishaan: `18:40 (golden light)`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/cameras.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Photo session</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['3 Jun', '4 Jun', '5 Jun'];
const BOOKED = {
  '3 Jun': ['16:40'],
  '4 Jun': [],
  '5 Jun': ['17:20', '18:00'],
};
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['3 Jun', '4 Jun', '5 Jun'];
const BOOKED = {
  '3 Jun': ['16:40'],
  '4 Jun': [],
  '5 Jun': ['17:20', '18:00'],
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const times = [4, 3, 2, 1].map((k) => {
    const m = 19 * 60 + 20 - k * 40;
    return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
  });
  return times
    .filter((t) => !BOOKED[day].includes(t))
    .map((t) => (t === times.at(-1) ? \`\${t} (golden light)\` : t));
}`, test: `return jsx({"do":[["x","free('3 Jun')"],["x","free('4 Jun')"],["x","free('5 Jun')"]]},["[\\"17:20\\", \\"18:00\\", \\"18:40 (golden light)\\"]","[\\"16:40\\", \\"17:20\\", \\"18:00\\", \\"18:40 (golden light)\\"]","[\\"16:40\\", \\"18:40 (golden light)\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/cameras.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Photo session</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['3 Jun', '4 Jun', '5 Jun'];
const BOOKED = {
  '3 Jun': ['16:40'],
  '4 Jun': [],
  '5 Jun': ['17:20', '18:00'],
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const times = [4, 3, 2, 1].map((k) => {
    const m = 19 * 60 + 20 - k * 40;
    return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
  });
  return times
    .filter((t) => !BOOKED[day].includes(t))
    .map((t) => (t === times.at(-1) ? \`\${t} (golden light)\` : t));
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['3 Jun', '4 Jun', '5 Jun'];
const BOOKED = {
  '3 Jun': ['16:40'],
  '4 Jun': [],
  '5 Jun': ['17:20', '18:00'],
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const times = [4, 3, 2, 1].map((k) => {
    const m = 19 * 60 + 20 - k * 40;
    return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
  });
  return times
    .filter((t) => !BOOKED[day].includes(t))
    .map((t) => (t === times.at(-1) ? \`\${t} (golden light)\` : t));
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"3 Jun\\", \\"4 Jun\\", \\"5 Jun\\"], \\"3 Jun\\", [\\"17:20\\", \\"18:00\\", \\"18:40 (golden light)\\"]]","[\\"18:40 (golden light)\\", { day: \\"3 Jun\\", slot: \\"18:40 (golden light)\\" }]","[[\\"16:40\\", \\"18:40 (golden light)\\"], null, \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#book` stores the chosen slot in `localStorage` under `booking` as JSON (`{ day, slot }`) and `#done` says `Your booking: Tue, 9:30`. When the page opens and there is a stored one, it stands there at once. Without a choice: `Please choose a time`.', hi: '**Step 3.** `#book` chuna slot `localStorage` mein `booking` ke neeche JSON (`{ day, slot }`) rakhe, `#done` `Your booking: Tue, 9:30`. Page khule aur stored ho toh turant dikhe. Bina choice: `Please choose a time`.' }, html: `<style data-cs>
@layer base {
  html { background: #f3f1ee; }
  body { --bg: #f3f1ee; --card: #ffffff; --ink: #23201b; --soft: #756d62; --accent: #7a3e9d; --on: #ffffff; --line: #e0dbd3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/cameras.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Photo session</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['3 Jun', '4 Jun', '5 Jun'];
const BOOKED = {
  '3 Jun': ['16:40'],
  '4 Jun': [],
  '5 Jun': ['17:20', '18:00'],
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const times = [4, 3, 2, 1].map((k) => {
    const m = 19 * 60 + 20 - k * 40;
    return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
  });
  return times
    .filter((t) => !BOOKED[day].includes(t))
    .map((t) => (t === times.at(-1) ? \`\${t} (golden light)\` : t));
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['3 Jun', '4 Jun', '5 Jun'];
const BOOKED = {
  '3 Jun': ['16:40'],
  '4 Jun': [],
  '5 Jun': ['17:20', '18:00'],
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  const times = [4, 3, 2, 1].map((k) => {
    const m = 19 * 60 + 20 - k * 40;
    return \`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
  });
  return times
    .filter((t) => !BOOKED[day].includes(t))
    .map((t) => (t === times.at(-1) ? \`\${t} (golden light)\` : t));
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

function showBooking() {
  const b = JSON.parse(localStorage.getItem('booking'));
  if (b) $('#done').textContent = \`Your booking: \${b.day}, \${b.slot}\`;
}
$('#book').addEventListener('click', () => {
  if (!chosen) {
    $('#done').textContent = 'Please choose a time';
    return;
  }
  localStorage.setItem('booking', JSON.stringify(chosen));
  showBooking();
});
showBooking();`, test: `return jsx({"do":[["click","#book"],["see","#done"],["click","#slots button:nth-child(2)"],["click","#book"],["x","[see('#done'), JSON.parse(localStorage.getItem('booking'))]"]]},["\\"Please choose a time\\"","[\\"Your booking: 3 Jun, 18:00\\", { day: \\"3 Jun\\", slot: \\"18:00\\" }]"]);` } },
    { h: { en: 'Vaccination centre', hi: 'Vaccination centre' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: `BOOKED` counts the people of the day; 12 per hour, from 9:00, 5 hours. They are filled up in order, so offer the next hour that is not full and all later ones: 48 → `13:00`.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: `BOOKED` din ke log ginta hai; ghante mein 12, 9:00 se, 5 ghante. Order se bharte hain, toh agla ghanta jo full nahi aur baad ke sab: 48 → `13:00`.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/serum.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Vaccination centre</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 48, Tue: 0, Wed: 60 };
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 48, Tue: 0, Wed: 60 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const first = Math.floor(BOOKED[day] / 12);
  const out = [];
  for (let i = first; i < 5; i++) out.push(\`\${9 + i}:00\`);
  return out;
}`, test: `return jsx({"do":[["x","free('Mon')"],["x","free('Tue')"],["x","free('Wed')"]]},["[\\"13:00\\"]","[\\"9:00\\", \\"10:00\\", \\"11:00\\", \\"12:00\\", \\"13:00\\"]","[]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/serum.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Vaccination centre</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 48, Tue: 0, Wed: 60 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const first = Math.floor(BOOKED[day] / 12);
  const out = [];
  for (let i = first; i < 5; i++) out.push(\`\${9 + i}:00\`);
  return out;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 48, Tue: 0, Wed: 60 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const first = Math.floor(BOOKED[day] / 12);
  const out = [];
  for (let i = first; i < 5; i++) out.push(\`\${9 + i}:00\`);
  return out;
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Mon\\", \\"Tue\\", \\"Wed\\"], \\"Mon\\", \\"13:00\\"]","[\\"13:00\\", { day: \\"Mon\\", slot: \\"13:00\\" }]","[null, null, \\"Fully booked\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** As soon as a slot is chosen, the form `#f` appears. When it is sent, `#done` says `Mia, see you: Tue, 9:30. We wrote to mia@example.com.` and the form is hidden and empty again.', hi: '**Step 3.** Slot chunte hi form `#f` dikhe. Bhejne par `#done` `Mia, see you: Tue, 9:30. We wrote to mia@example.com.` aur form phir chhupa aur khaali.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/serum.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Vaccination centre</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 48, Tue: 0, Wed: 60 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const first = Math.floor(BOOKED[day] / 12);
  const out = [];
  for (let i = first; i < 5; i++) out.push(\`\${9 + i}:00\`);
  return out;
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 48, Tue: 0, Wed: 60 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const first = Math.floor(BOOKED[day] / 12);
  const out = [];
  for (let i = first; i < 5; i++) out.push(\`\${9 + i}:00\`);
  return out;
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

$('#slots').addEventListener('click', () => {
  $('#f').hidden = !chosen;
});
$('#f').addEventListener('submit', (event) => {
  event.preventDefault();
  const { who, mail } = Object.fromEntries(new FormData(event.target));
  $('#done').textContent =
    \`\${who}, see you: \${chosen.day}, \${chosen.slot}. We wrote to \${mail}.\`;
  event.target.reset();
  event.target.hidden = true;
});`, test: `return jsx({"do":[["x","document.querySelector('#f').hidden"],["click","#slots button:nth-child(1)"],["x","document.querySelector('#f').hidden"],["input","[name=\\"who\\"]","Mia"],["input","[name=\\"mail\\"]","mia@example.com"],["submit","#f"],["x","[see('#done'), document.querySelector('#f').hidden, document.querySelector('[name=\\"who\\"]').value]"]]},["true","false","[\\"Mia, see you: Mon, 13:00. We wrote to mia@example.com.\\", true, \\"\\"]"]);` } },
    { h: { en: 'Co-working desk', hi: 'Co-working desk' } },
    { result: 20 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: desks 1–6; `BOOKED` holds the taken ones. Desks 1 and 6 stand at the window. Free desks at the window come first, then the others by number: `Desk 6 (window)`, `Desk 4`.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: desks 1–6; `BOOKED` mein liye hue. Desk 1 aur 6 khidki par. Khidki wale khaali pehle, phir baaki number se: `Desk 6 (window)`, `Desk 4`.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/desk.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Co-working desk</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: [1, 2, 3], Tue: [2, 5], Wed: [1, 2, 3, 4, 5, 6] };
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: [1, 2, 3], Tue: [2, 5], Wed: [1, 2, 3, 4, 5, 6] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const window = [1, 6];
  const free = [1, 2, 3, 4, 5, 6].filter((d) => !BOOKED[day].includes(d));
  return [
    ...free
      .filter((d) => window.includes(d))
      .map((d) => \`Desk \${d} (window)\`),
    ...free.filter((d) => !window.includes(d)).map((d) => \`Desk \${d}\`),
  ];
}`, test: `return jsx({"do":[["x","free('Mon')"],["x","free('Tue')"],["x","free('Wed')"]]},["[\\"Desk 6 (window)\\", \\"Desk 4\\", \\"Desk 5\\"]","[\\"Desk 1 (window)\\", \\"Desk 6 (window)\\", \\"Desk 3\\", \\"Desk 4\\"]","[]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/desk.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Co-working desk</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: [1, 2, 3], Tue: [2, 5], Wed: [1, 2, 3, 4, 5, 6] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const window = [1, 6];
  const free = [1, 2, 3, 4, 5, 6].filter((d) => !BOOKED[day].includes(d));
  return [
    ...free
      .filter((d) => window.includes(d))
      .map((d) => \`Desk \${d} (window)\`),
    ...free.filter((d) => !window.includes(d)).map((d) => \`Desk \${d}\`),
  ];
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: [1, 2, 3], Tue: [2, 5], Wed: [1, 2, 3, 4, 5, 6] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const window = [1, 6];
  const free = [1, 2, 3, 4, 5, 6].filter((d) => !BOOKED[day].includes(d));
  return [
    ...free
      .filter((d) => window.includes(d))
      .map((d) => \`Desk \${d} (window)\`),
    ...free.filter((d) => !window.includes(d)).map((d) => \`Desk \${d}\`),
  ];
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Mon\\", \\"Tue\\", \\"Wed\\"], \\"Mon\\", [\\"Desk 6 (window)\\", \\"Desk 4\\", \\"Desk 5\\"]]","[\\"Desk 5\\", { day: \\"Mon\\", slot: \\"Desk 5\\" }]","[null, null, \\"Fully booked\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#book` is only enabled when a slot is chosen. It adds `Tue, 9:30` as `<li>` with a button `Cancel` to `#mine`, takes the slot off the page and forgets the choice. `Cancel` removes the entry; the slot is back when the day is opened again (use a list `mine` of your own).', hi: '**Step 3.** `#book` sirf slot chunne par enabled. `Tue, 9:30` `<li>` button `Cancel` ke saath `#mine` mein jode, slot page se hataye aur choice bhoole. `Cancel` entry hataye; din phir kholne par slot wapas (apni list `mine` use karo).' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/desk.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Co-working desk</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: [1, 2, 3], Tue: [2, 5], Wed: [1, 2, 3, 4, 5, 6] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const window = [1, 6];
  const free = [1, 2, 3, 4, 5, 6].filter((d) => !BOOKED[day].includes(d));
  return [
    ...free
      .filter((d) => window.includes(d))
      .map((d) => \`Desk \${d} (window)\`),
    ...free.filter((d) => !window.includes(d)).map((d) => \`Desk \${d}\`),
  ];
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: [1, 2, 3], Tue: [2, 5], Wed: [1, 2, 3, 4, 5, 6] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const window = [1, 6];
  const free = [1, 2, 3, 4, 5, 6].filter((d) => !BOOKED[day].includes(d));
  return [
    ...free
      .filter((d) => window.includes(d))
      .map((d) => \`Desk \${d} (window)\`),
    ...free.filter((d) => !window.includes(d)).map((d) => \`Desk \${d}\`),
  ];
}

function open(d) {
  day = d;
  chosen = null;
  const button = (text, on, act) => {
    const b = Object.assign(document.createElement('button'), {
      textContent: text,
      className: on ? 'on' : '',
    });
    b.addEventListener('click', act);
    return b;
  };
  $('#days').replaceChildren(
    ...DAYS.map((x) => button(x, x === d, () => open(x))),
  );
  const slots = free(d);
  $('#slots').replaceChildren(
    ...slots.map((slot) => {
      const b = button(slot, false, () => {
        chosen = { day: d, slot };
        for (const other of $('#slots').children)
          other.classList.toggle('on', other === b);
      });
      return b;
    }),
  );
  $('#info').textContent = slots.length ? '' : 'Fully booked';
}
open(DAYS[0]);

const mine = [];
function list() {
  $('#mine').replaceChildren(
    ...mine.map((b) => {
      const li = Object.assign(document.createElement('li'), {
        textContent: \`\${b.day}, \${b.slot} \`,
      });
      const cancel = Object.assign(document.createElement('button'), {
        textContent: 'Cancel',
      });
      cancel.addEventListener('click', () => {
        mine.splice(mine.indexOf(b), 1);
        list();
      });
      li.append(cancel);
      return li;
    }),
  );
}
function hideMine() {
  for (const b of document.querySelectorAll('#slots button')) {
    if (mine.some((m) => m.day === day && m.slot === b.textContent))
      b.remove();
  }
  $('#book').disabled = !chosen;
}
$('#days').addEventListener('click', hideMine);
$('#slots').addEventListener('click', hideMine);
$('#book').addEventListener('click', () => {
  mine.push(chosen);
  chosen = null;
  list();
  hideMine();
});`, test: `return jsx({"do":[["click","#slots button:nth-child(1)"],["x","document.querySelector('#book').disabled"],["click","#book"],["x","[see('#mine li'), see('#slots button'), document.querySelector('#book').disabled]"],["click","#mine button"],["click","#days button:nth-child(1)"],["x","[document.querySelectorAll('#mine li').length, see('#slots button')]"]]},["false","[\\"Mon, Desk 6 (window) Cancel\\", [\\"Desk 4\\", \\"Desk 5\\"], true]","[0, [\\"Desk 6 (window)\\", \\"Desk 4\\", \\"Desk 5\\"]]"]);` } },
  ],
};
