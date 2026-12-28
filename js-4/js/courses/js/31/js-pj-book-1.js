export default {
  id: 'js-pj-book-1',
  title: { en: 'Booking: times and tables', hi: 'Booking: times aur tables' },
  blocks: [
    { en: 'Fourteen booking pages. The interesting part is always the same question: **what is still free?** And it has a different answer in each business.', hi: 'Chaudah booking pages. Sawaal hamesha wahi: **kya abhi khaali hai?** Jawab har business mein alag.' },
    { h: { en: 'Doctor', hi: 'Doctor' } },
    { result: 2 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: slots of 30 minutes from 9:00 to 11:30 (last one 11:00), without the booked ones.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: 9:00 se 11:30 tak 30 minute ke slots (aakhri 11:00), booked ke bina.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/villa.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Doctor</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: ['9:00', '10:30'], Tue: [], Wed: ['9:30'] };
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: ['9:00', '10:30'], Tue: [], Wed: ['9:30'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const out = [];
  for (let m = 9 * 60; m + 30 <= 11 * 60 + 30; m += 30)
    out.push(\`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`);
  return out.filter((t) => !BOOKED[day].includes(t));
}`, test: `return jsx({"do":[["x","free('Mon')"],["x","free('Tue')"],["x","free('Wed')"]]},["[\\"9:30\\", \\"10:00\\", \\"11:00\\"]","[\\"9:00\\", \\"9:30\\", \\"10:00\\", \\"10:30\\", \\"11:00\\"]","[\\"9:00\\", \\"10:00\\", \\"10:30\\", \\"11:00\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/villa.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Doctor</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: ['9:00', '10:30'], Tue: [], Wed: ['9:30'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const out = [];
  for (let m = 9 * 60; m + 30 <= 11 * 60 + 30; m += 30)
    out.push(\`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`);
  return out.filter((t) => !BOOKED[day].includes(t));
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: ['9:00', '10:30'], Tue: [], Wed: ['9:30'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const out = [];
  for (let m = 9 * 60; m + 30 <= 11 * 60 + 30; m += 30)
    out.push(\`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`);
  return out.filter((t) => !BOOKED[day].includes(t));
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
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Mon\\", \\"Tue\\", \\"Wed\\"], \\"Mon\\", [\\"9:30\\", \\"10:00\\", \\"11:00\\"]]","[\\"11:00\\", { day: \\"Mon\\", slot: \\"11:00\\" }]","[[\\"9:00\\", \\"10:00\\", \\"10:30\\", \\"11:00\\"], null, \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** As soon as a slot is chosen, the form `#f` appears. When it is sent, `#done` says `Mia, see you: Tue, 9:30. We wrote to mia@example.com.` and the form is hidden and empty again.', hi: '**Step 3.** Slot chunte hi form `#f` dikhe. Bhejne par `#done` `Mia, see you: Tue, 9:30. We wrote to mia@example.com.` aur form phir chhupa aur khaali.' }, html: `<style data-cs>
@layer base {
  html { background: #e9f5f2; }
  body { --bg: #e9f5f2; --card: #ffffff; --ink: #0f2f2a; --soft: #4d716a; --accent: #e4572e; --on: #ffffff; --line: #c7e2dc; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: ui-rounded, 'SF Pro Rounded', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/villa.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Doctor</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: ['9:00', '10:30'], Tue: [], Wed: ['9:30'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const out = [];
  for (let m = 9 * 60; m + 30 <= 11 * 60 + 30; m += 30)
    out.push(\`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`);
  return out.filter((t) => !BOOKED[day].includes(t));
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
const BOOKED = { Mon: ['9:00', '10:30'], Tue: [], Wed: ['9:30'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const out = [];
  for (let m = 9 * 60; m + 30 <= 11 * 60 + 30; m += 30)
    out.push(\`\${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`);
  return out.filter((t) => !BOOKED[day].includes(t));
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
});`, test: `return jsx({"do":[["x","document.querySelector('#f').hidden"],["click","#slots button:nth-child(1)"],["x","document.querySelector('#f').hidden"],["input","[name=\\"who\\"]","Mia"],["input","[name=\\"mail\\"]","mia@example.com"],["submit","#f"],["x","[see('#done'), document.querySelector('#f').hidden, document.querySelector('[name=\\"who\\"]').value]"]]},["true","false","[\\"Mia, see you: Mon, 9:30. We wrote to mia@example.com.\\", true, \\"\\"]"]);` } },
    { h: { en: 'Hair salon', hi: 'Hair salon' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: full hours from 10:00 to 13:00 (last one 13:00), but nothing on Sunday, and on Saturday two more: 14:00 and 15:00.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: 10:00 se 13:00 tak poore ghante (aakhri 13:00), Sunday kuch nahi, Saturday do aur: 14:00 aur 15:00.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/room.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Hair salon</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Fri', 'Sat', 'Sun'];
const BOOKED = { Fri: ['12:00'], Sat: ['10:00', '11:00'], Sun: [] };
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Fri', 'Sat', 'Sun'];
const BOOKED = { Fri: ['12:00'], Sat: ['10:00', '11:00'], Sun: [] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  if (day === 'Sun') return [];
  const hours = day === 'Sat' ? [10, 11, 12, 13, 14, 15] : [10, 11, 12, 13];
  return hours
    .map((h) => \`\${h}:00\`)
    .filter((t) => !BOOKED[day].includes(t));
}`, test: `return jsx({"do":[["x","free('Fri')"],["x","free('Sat')"],["x","free('Sun')"]]},["[\\"10:00\\", \\"11:00\\", \\"13:00\\"]","[\\"12:00\\", \\"13:00\\", \\"14:00\\", \\"15:00\\"]","[]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/room.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Hair salon</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Fri', 'Sat', 'Sun'];
const BOOKED = { Fri: ['12:00'], Sat: ['10:00', '11:00'], Sun: [] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  if (day === 'Sun') return [];
  const hours = day === 'Sat' ? [10, 11, 12, 13, 14, 15] : [10, 11, 12, 13];
  return hours
    .map((h) => \`\${h}:00\`)
    .filter((t) => !BOOKED[day].includes(t));
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Fri', 'Sat', 'Sun'];
const BOOKED = { Fri: ['12:00'], Sat: ['10:00', '11:00'], Sun: [] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  if (day === 'Sun') return [];
  const hours = day === 'Sat' ? [10, 11, 12, 13, 14, 15] : [10, 11, 12, 13];
  return hours
    .map((h) => \`\${h}:00\`)
    .filter((t) => !BOOKED[day].includes(t));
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
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Fri\\", \\"Sat\\", \\"Sun\\"], \\"Fri\\", [\\"10:00\\", \\"11:00\\", \\"13:00\\"]]","[\\"13:00\\", { day: \\"Fri\\", slot: \\"13:00\\" }]","[null, null, \\"Fully booked\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#book` is only enabled when a slot is chosen. It adds `Tue, 9:30` as `<li>` with a button `Cancel` to `#mine`, takes the slot off the page and forgets the choice. `Cancel` removes the entry; the slot is back when the day is opened again (use a list `mine` of your own).', hi: '**Step 3.** `#book` sirf slot chunne par enabled. `Tue, 9:30` `<li>` button `Cancel` ke saath `#mine` mein jode, slot page se hataye aur choice bhoole. `Cancel` entry hataye; din phir kholne par slot wapas (apni list `mine` use karo).' }, html: `<style data-cs>
@layer base {
  html { background: #20262e; }
  body { --bg: #20262e; --card: #2b333d; --ink: #f4f6f8; --soft: #9fadbc; --accent: #ff7a90; --on: #2b0a12; --line: #3c4754; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: Georgia, 'Times New Roman', serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/room.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Hair salon</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Fri', 'Sat', 'Sun'];
const BOOKED = { Fri: ['12:00'], Sat: ['10:00', '11:00'], Sun: [] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  if (day === 'Sun') return [];
  const hours = day === 'Sat' ? [10, 11, 12, 13, 14, 15] : [10, 11, 12, 13];
  return hours
    .map((h) => \`\${h}:00\`)
    .filter((t) => !BOOKED[day].includes(t));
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
const BOOKED = { Fri: ['12:00'], Sat: ['10:00', '11:00'], Sun: [] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  if (day === 'Sun') return [];
  const hours = day === 'Sat' ? [10, 11, 12, 13, 14, 15] : [10, 11, 12, 13];
  return hours
    .map((h) => \`\${h}:00\`)
    .filter((t) => !BOOKED[day].includes(t));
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
});`, test: `return jsx({"do":[["click","#slots button:nth-child(1)"],["x","document.querySelector('#book').disabled"],["click","#book"],["x","[see('#mine li'), see('#slots button'), document.querySelector('#book').disabled]"],["click","#mine button"],["click","#days button:nth-child(1)"],["x","[document.querySelectorAll('#mine li').length, see('#slots button')]"]]},["false","[\\"Fri, 10:00 Cancel\\", [\\"11:00\\", \\"13:00\\"], true]","[0, [\\"10:00\\", \\"11:00\\", \\"13:00\\"]]"]);` } },
    { h: { en: 'Restaurant tables', hi: 'Restaurant ki tables' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: `BOOKED` counts the tables that are taken; there are 6 tables at `19:00`, `20:30` and `22:00`. A free time says how many are left: `19:00 (3 left)`; full times are left out.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: `BOOKED` li hui tables ginta hai; `19:00`, `20:30`, `22:00` par 6 tables. Khaali time bataye kitni bachi: `19:00 (3 left)`; full times nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/cafe.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Restaurant tables</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Thu', 'Fri', 'Sat'];
const BOOKED = {
  Thu: { '19:00': 3 },
  Fri: { '19:00': 6, '20:30': 5 },
  Sat: { '19:00': 6, '20:30': 6, '22:00': 2 },
};
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Thu', 'Fri', 'Sat'];
const BOOKED = {
  Thu: { '19:00': 3 },
  Fri: { '19:00': 6, '20:30': 5 },
  Sat: { '19:00': 6, '20:30': 6, '22:00': 2 },
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  return ['19:00', '20:30', '22:00']
    .map((t) => [t, 6 - (BOOKED[day][t] ?? 0)])
    .filter(([, left]) => left > 0)
    .map(([t, left]) => \`\${t} (\${left} left)\`);
}`, test: `return jsx({"do":[["x","free('Thu')"],["x","free('Fri')"],["x","free('Sat')"]]},["[\\"19:00 (3 left)\\", \\"20:30 (6 left)\\", \\"22:00 (6 left)\\"]","[\\"20:30 (1 left)\\", \\"22:00 (6 left)\\"]","[\\"22:00 (4 left)\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/cafe.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Restaurant tables</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Thu', 'Fri', 'Sat'];
const BOOKED = {
  Thu: { '19:00': 3 },
  Fri: { '19:00': 6, '20:30': 5 },
  Sat: { '19:00': 6, '20:30': 6, '22:00': 2 },
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  return ['19:00', '20:30', '22:00']
    .map((t) => [t, 6 - (BOOKED[day][t] ?? 0)])
    .filter(([, left]) => left > 0)
    .map(([t, left]) => \`\${t} (\${left} left)\`);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Thu', 'Fri', 'Sat'];
const BOOKED = {
  Thu: { '19:00': 3 },
  Fri: { '19:00': 6, '20:30': 5 },
  Sat: { '19:00': 6, '20:30': 6, '22:00': 2 },
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  return ['19:00', '20:30', '22:00']
    .map((t) => [t, 6 - (BOOKED[day][t] ?? 0)])
    .filter(([, left]) => left > 0)
    .map(([t, left]) => \`\${t} (\${left} left)\`);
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
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Thu\\", \\"Fri\\", \\"Sat\\"], \\"Thu\\", [\\"19:00 (3 left)\\", \\"20:30 (6 left)\\", \\"22:00 (6 left)\\"]]","[\\"22:00 (6 left)\\", { day: \\"Thu\\", slot: \\"22:00 (6 left)\\" }]","[\\"22:00 (4 left)\\", null, \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#book` stores the chosen slot in `localStorage` under `booking` as JSON (`{ day, slot }`) and `#done` says `Your booking: Tue, 9:30`. When the page opens and there is a stored one, it stands there at once. Without a choice: `Please choose a time`.', hi: '**Step 3.** `#book` chuna slot `localStorage` mein `booking` ke neeche JSON (`{ day, slot }`) rakhe, `#done` `Your booking: Tue, 9:30`. Page khule aur stored ho toh turant dikhe. Bina choice: `Please choose a time`.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8e1; }
  body { --bg: #fff8e1; --card: #ffffff; --ink: #33270a; --soft: #7a6a3f; --accent: #1f4e9c; --on: #ffffff; --line: #efe0ae; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/cafe.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Restaurant tables</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Thu', 'Fri', 'Sat'];
const BOOKED = {
  Thu: { '19:00': 3 },
  Fri: { '19:00': 6, '20:30': 5 },
  Sat: { '19:00': 6, '20:30': 6, '22:00': 2 },
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  return ['19:00', '20:30', '22:00']
    .map((t) => [t, 6 - (BOOKED[day][t] ?? 0)])
    .filter(([, left]) => left > 0)
    .map(([t, left]) => \`\${t} (\${left} left)\`);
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
  Thu: { '19:00': 3 },
  Fri: { '19:00': 6, '20:30': 5 },
  Sat: { '19:00': 6, '20:30': 6, '22:00': 2 },
};
let day = DAYS[0];
let chosen = null;

function free(day) {
  return ['19:00', '20:30', '22:00']
    .map((t) => [t, 6 - (BOOKED[day][t] ?? 0)])
    .filter(([, left]) => left > 0)
    .map(([t, left]) => \`\${t} (\${left} left)\`);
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
showBooking();`, test: `return jsx({"do":[["click","#book"],["see","#done"],["click","#slots button:nth-child(2)"],["click","#book"],["x","[see('#done'), JSON.parse(localStorage.getItem('booking'))]"]]},["\\"Please choose a time\\"","[\\"Your booking: Thu, 20:30 (6 left)\\", { day: \\"Thu\\", slot: \\"20:30 (6 left)\\" }]"]);` } },
    { h: { en: 'Football ground', hi: 'Football ground' } },
    { result: 11 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: `BOOKED` holds hours. The ground is open from 16 to 21; a game takes 2 hours, so both hours must be free: `16–18`, `17–19` ….', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: `BOOKED` mein ghante. Ground 16 se 21 khula; game 2 ghante ka, dono khaali hone chahiye: `16–18`, `17–19` ….' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/hills.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Football ground</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: [18], Tue: [17, 19], Wed: [] };
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: [18], Tue: [17, 19], Wed: [] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const out = [];
  for (let h = 16; h + 2 <= 21; h++) {
    if (!BOOKED[day].includes(h) && !BOOKED[day].includes(h + 1))
      out.push(\`\${h}–\${h + 2}\`);
  }
  return out;
}`, test: `return jsx({"do":[["x","free('Mon')"],["x","free('Tue')"],["x","free('Wed')"]]},["[\\"16–18\\", \\"19–21\\"]","[]","[\\"16–18\\", \\"17–19\\", \\"18–20\\", \\"19–21\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/hills.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Football ground</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: [18], Tue: [17, 19], Wed: [] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const out = [];
  for (let h = 16; h + 2 <= 21; h++) {
    if (!BOOKED[day].includes(h) && !BOOKED[day].includes(h + 1))
      out.push(\`\${h}–\${h + 2}\`);
  }
  return out;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: [18], Tue: [17, 19], Wed: [] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const out = [];
  for (let h = 16; h + 2 <= 21; h++) {
    if (!BOOKED[day].includes(h) && !BOOKED[day].includes(h + 1))
      out.push(\`\${h}–\${h + 2}\`);
  }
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
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Mon\\", \\"Tue\\", \\"Wed\\"], \\"Mon\\", [\\"16–18\\", \\"19–21\\"]]","[\\"19–21\\", { day: \\"Mon\\", slot: \\"19–21\\" }]","[[\\"16–18\\", \\"17–19\\", \\"18–20\\", \\"19–21\\"], null, \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** As soon as a slot is chosen, the form `#f` appears. When it is sent, `#done` says `Mia, see you: Tue, 9:30. We wrote to mia@example.com.` and the form is hidden and empty again.', hi: '**Step 3.** Slot chunte hi form `#f` dikhe. Bhejne par `#done` `Mia, see you: Tue, 9:30. We wrote to mia@example.com.` aur form phir chhupa aur khaali.' }, html: `<style data-cs>
@layer base {
  html { background: #eef2f6; }
  body { --bg: #eef2f6; --card: #ffffff; --ink: #16202c; --soft: #5b6b7d; --accent: #0b6e4f; --on: #ffffff; --line: #d5dde6; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/hills.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Football ground</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: [18], Tue: [17, 19], Wed: [] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const out = [];
  for (let h = 16; h + 2 <= 21; h++) {
    if (!BOOKED[day].includes(h) && !BOOKED[day].includes(h + 1))
      out.push(\`\${h}–\${h + 2}\`);
  }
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
const BOOKED = { Mon: [18], Tue: [17, 19], Wed: [] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const out = [];
  for (let h = 16; h + 2 <= 21; h++) {
    if (!BOOKED[day].includes(h) && !BOOKED[day].includes(h + 1))
      out.push(\`\${h}–\${h + 2}\`);
  }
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
});`, test: `return jsx({"do":[["x","document.querySelector('#f').hidden"],["click","#slots button:nth-child(1)"],["x","document.querySelector('#f').hidden"],["input","[name=\\"who\\"]","Mia"],["input","[name=\\"mail\\"]","mia@example.com"],["submit","#f"],["x","[see('#done'), document.querySelector('#f').hidden, document.querySelector('[name=\\"who\\"]').value]"]]},["true","false","[\\"Mia, see you: Mon, 16–18. We wrote to mia@example.com.\\", true, \\"\\"]"]);` } },
    { h: { en: 'Car workshop', hi: 'Car workshop' } },
    { result: 14 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: `BOOKED` holds the hours of work of this day; the workshop does 8 hours a day. Offer the jobs that still fit: `Check (1 h)`, `Tyres (2 h)`, `Brakes (4 h)`.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: `BOOKED` mein us din ka kaam ghanton mein; workshop din mein 8 ghante karti hai. Jo jobs abhi fit hon: `Check (1 h)`, `Tyres (2 h)`, `Brakes (4 h)`.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/car.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Car workshop</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 7, Tue: 3, Wed: 8 };
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 7, Tue: 3, Wed: 8 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [
    ['Check', 1],
    ['Tyres', 2],
    ['Brakes', 4],
  ]
    .filter(([, h]) => BOOKED[day] + h <= 8)
    .map(([job, h]) => \`\${job} (\${h} h)\`);
}`, test: `return jsx({"do":[["x","free('Mon')"],["x","free('Tue')"],["x","free('Wed')"]]},["[\\"Check (1 h)\\"]","[\\"Check (1 h)\\", \\"Tyres (2 h)\\", \\"Brakes (4 h)\\"]","[]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/car.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Car workshop</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 7, Tue: 3, Wed: 8 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [
    ['Check', 1],
    ['Tyres', 2],
    ['Brakes', 4],
  ]
    .filter(([, h]) => BOOKED[day] + h <= 8)
    .map(([job, h]) => \`\${job} (\${h} h)\`);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 7, Tue: 3, Wed: 8 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [
    ['Check', 1],
    ['Tyres', 2],
    ['Brakes', 4],
  ]
    .filter(([, h]) => BOOKED[day] + h <= 8)
    .map(([job, h]) => \`\${job} (\${h} h)\`);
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
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Mon\\", \\"Tue\\", \\"Wed\\"], \\"Mon\\", \\"Check (1 h)\\"]","[\\"Check (1 h)\\", { day: \\"Mon\\", slot: \\"Check (1 h)\\" }]","[null, null, \\"Fully booked\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#book` is only enabled when a slot is chosen. It adds `Tue, 9:30` as `<li>` with a button `Cancel` to `#mine`, takes the slot off the page and forgets the choice. `Cancel` removes the entry; the slot is back when the day is opened again (use a list `mine` of your own).', hi: '**Step 3.** `#book` sirf slot chunne par enabled. `Tue, 9:30` `<li>` button `Cancel` ke saath `#mine` mein jode, slot page se hataye aur choice bhoole. `Cancel` entry hataye; din phir kholne par slot wapas (apni list `mine` use karo).' }, html: `<style data-cs>
@layer base {
  html { background: #0e2420; }
  body { --bg: #0e2420; --card: #17352f; --ink: #e7fff7; --soft: #8dbcb0; --accent: #f7d154; --on: #2a2205; --line: #24504a; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: system-ui, sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 10px; background: linear-gradient(#0000 30%, #000b), url(photos/car.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Car workshop</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book" disabled>Book</button><ul id="mine"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: 7, Tue: 3, Wed: 8 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [
    ['Check', 1],
    ['Tyres', 2],
    ['Brakes', 4],
  ]
    .filter(([, h]) => BOOKED[day] + h <= 8)
    .map(([job, h]) => \`\${job} (\${h} h)\`);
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
const BOOKED = { Mon: 7, Tue: 3, Wed: 8 };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [
    ['Check', 1],
    ['Tyres', 2],
    ['Brakes', 4],
  ]
    .filter(([, h]) => BOOKED[day] + h <= 8)
    .map(([job, h]) => \`\${job} (\${h} h)\`);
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
});`, test: `return jsx({"do":[["click","#slots button:nth-child(1)"],["x","document.querySelector('#book').disabled"],["click","#book"],["x","[see('#mine li'), see('#slots button'), document.querySelector('#book').disabled]"],["click","#mine button"],["click","#days button:nth-child(1)"],["x","[document.querySelectorAll('#mine li').length, see('#slots button')]"]]},["false","[\\"Mon, Check (1 h) Cancel\\", null, true]","[0, \\"Check (1 h)\\"]"]);` } },
    { h: { en: 'Hotel rooms', hi: 'Hotel ke rooms' } },
    { result: 17 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: there are the rooms A, B and C. A guest stays **two nights** from this day on, so the room must be free on this day and on the next one (after the 3rd nothing is booked): `Room B`.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: rooms A, B, C. Guest is din se **do raat**, isliye room is din aur agle din khaali ho (3 ke baad kuch booked nahi): `Room B`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/sea.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Hotel rooms</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['1 May', '2 May', '3 May'];
const BOOKED = { '1 May': ['A'], '2 May': ['A'], '3 May': ['B'] };
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['1 May', '2 May', '3 May'];
const BOOKED = { '1 May': ['A'], '2 May': ['A'], '3 May': ['B'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const next = DAYS[DAYS.indexOf(day) + 1];
  const taken = [...BOOKED[day], ...(BOOKED[next] ?? [])];
  return ['A', 'B', 'C']
    .filter((r) => !taken.includes(r))
    .map((r) => \`Room \${r}\`);
}`, test: `return jsx({"do":[["x","free('1 May')"],["x","free('2 May')"],["x","free('3 May')"]]},["[\\"Room B\\", \\"Room C\\"]","[\\"Room C\\"]","[\\"Room A\\", \\"Room C\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/sea.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Hotel rooms</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['1 May', '2 May', '3 May'];
const BOOKED = { '1 May': ['A'], '2 May': ['A'], '3 May': ['B'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const next = DAYS[DAYS.indexOf(day) + 1];
  const taken = [...BOOKED[day], ...(BOOKED[next] ?? [])];
  return ['A', 'B', 'C']
    .filter((r) => !taken.includes(r))
    .map((r) => \`Room \${r}\`);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['1 May', '2 May', '3 May'];
const BOOKED = { '1 May': ['A'], '2 May': ['A'], '3 May': ['B'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const next = DAYS[DAYS.indexOf(day) + 1];
  const taken = [...BOOKED[day], ...(BOOKED[next] ?? [])];
  return ['A', 'B', 'C']
    .filter((r) => !taken.includes(r))
    .map((r) => \`Room \${r}\`);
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
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"1 May\\", \\"2 May\\", \\"3 May\\"], \\"1 May\\", [\\"Room B\\", \\"Room C\\"]]","[\\"Room C\\", { day: \\"1 May\\", slot: \\"Room C\\" }]","[[\\"Room A\\", \\"Room C\\"], null, \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#book` stores the chosen slot in `localStorage` under `booking` as JSON (`{ day, slot }`) and `#done` says `Your booking: Tue, 9:30`. When the page opens and there is a stored one, it stands there at once. Without a choice: `Please choose a time`.', hi: '**Step 3.** `#book` chuna slot `localStorage` mein `booking` ke neeche JSON (`{ day, slot }`) rakhe, `#done` `Your booking: Tue, 9:30`. Page khule aur stored ho toh turant dikhe. Bina choice: `Please choose a time`.' }, html: `<style data-cs>
@layer base {
  html { background: #fdf0f3; }
  body { --bg: #fdf0f3; --card: #ffffff; --ink: #3b1220; --soft: #8d5a69; --accent: #c2255c; --on: #ffffff; --line: #f3cdd8; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Trebuchet MS', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 34px; background: linear-gradient(#0000 30%, #000b), url(photos/sea.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Hotel rooms</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<button id="book">Book</button><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['1 May', '2 May', '3 May'];
const BOOKED = { '1 May': ['A'], '2 May': ['A'], '3 May': ['B'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const next = DAYS[DAYS.indexOf(day) + 1];
  const taken = [...BOOKED[day], ...(BOOKED[next] ?? [])];
  return ['A', 'B', 'C']
    .filter((r) => !taken.includes(r))
    .map((r) => \`Room \${r}\`);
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
const DAYS = ['1 May', '2 May', '3 May'];
const BOOKED = { '1 May': ['A'], '2 May': ['A'], '3 May': ['B'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  const next = DAYS[DAYS.indexOf(day) + 1];
  const taken = [...BOOKED[day], ...(BOOKED[next] ?? [])];
  return ['A', 'B', 'C']
    .filter((r) => !taken.includes(r))
    .map((r) => \`Room \${r}\`);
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
showBooking();`, test: `return jsx({"do":[["click","#book"],["see","#done"],["click","#slots button:nth-child(2)"],["click","#book"],["x","[see('#done'), JSON.parse(localStorage.getItem('booking'))]"]]},["\\"Please choose a time\\"","[\\"Your booking: 1 May, Room C\\", { day: \\"1 May\\", slot: \\"Room C\\" }]"]);` } },
    { h: { en: 'Online lessons', hi: 'Online lessons' } },
    { result: 20 },
    { exercise: { task: { en: '**Step 1.** `free(day)` gives the list of what can be booked on this day: the teacher offers 17:00, 18:00 and 19:00 in India. The page shows both times: `17:00 (London 11:30)`: London is 5 h 30 min behind.', hi: '**Step 1.** `free(day)` us din kya book ho sakta hai uski list de: teacher India mein 17:00, 18:00, 19:00 deta hai. Page dono time dikhaye: `17:00 (London 11:30)`: London 5 h 30 min peeche.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/laptop.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Online lessons</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: ['17:00'], Tue: [], Wed: ['18:00', '19:00'] };
let day = DAYS[0];
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: ['17:00'], Tue: [], Wed: ['18:00', '19:00'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [17, 18, 19]
    .map((h) => \`\${h}:00\`)
    .filter((t) => !BOOKED[day].includes(t))
    .map((t) => {
      const m = parseInt(t, 10) * 60 - 330;
      return \`\${t} (London \${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')})\`;
    });
}`, test: `return jsx({"do":[["x","free('Mon')"],["x","free('Tue')"],["x","free('Wed')"]]},["[\\"18:00 (London 12:30)\\", \\"19:00 (London 13:30)\\"]","[\\"17:00 (London 11:30)\\", \\"18:00 (London 12:30)\\", \\"19:00 (London 13:30)\\"]","[\\"17:00 (London 11:30)\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `open(d)` opens a day: `#days` has a button per day (the open one with the class `on`), `#slots` a button per free slot; nothing free: `#info` says `Fully booked`, otherwise it is empty. A click on a slot sets `chosen = { day, slot }` and gives this button alone the class `on`. Changing the day forgets the choice. Start with the first day.', hi: '**Step 2.** `open(d)` din khole: `#days` mein har din ka button (khula wala class `on`), `#slots` mein har khaali slot ka button; kuch khaali nahi: `#info` `Fully booked`, warna khaali. Slot par click `chosen = { day, slot }` set kare aur sirf us button ko class `on`. Din badalne se choice bhoole. Pehle din se shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/laptop.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Online lessons</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: ['17:00'], Tue: [], Wed: ['18:00', '19:00'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [17, 18, 19]
    .map((h) => \`\${h}:00\`)
    .filter((t) => !BOOKED[day].includes(t))
    .map((t) => {
      const m = parseInt(t, 10) * 60 - 330;
      return \`\${t} (London \${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')})\`;
    });
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: ['17:00'], Tue: [], Wed: ['18:00', '19:00'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [17, 18, 19]
    .map((h) => \`\${h}:00\`)
    .filter((t) => !BOOKED[day].includes(t))
    .map((t) => {
      const m = parseInt(t, 10) * 60 - 330;
      return \`\${t} (London \${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')})\`;
    });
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
open(DAYS[0]);`, test: `return jsx({"do":[["x","[see('#days button'), see('#days .on'), see('#slots button')]"],["click","#slots button:last-child"],["x","[see('#slots .on'), chosen]"],["click","#days button:nth-child(3)"],["x","[see('#slots button'), chosen, see('#info')]"]]},["[[\\"Mon\\", \\"Tue\\", \\"Wed\\"], \\"Mon\\", [\\"18:00 (London 12:30)\\", \\"19:00 (London 13:30)\\"]]","[\\"19:00 (London 13:30)\\", { day: \\"Mon\\", slot: \\"19:00 (London 13:30)\\" }]","[\\"17:00 (London 11:30)\\", null, \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** As soon as a slot is chosen, the form `#f` appears. When it is sent, `#done` says `Mia, see you: Tue, 9:30. We wrote to mia@example.com.` and the form is hidden and empty again.', hi: '**Step 3.** Slot chunte hi form `#f` dikhe. Bhejne par `#done` `Mia, see you: Tue, 9:30. We wrote to mia@example.com.` aur form phir chhupa aur khaali.' }, html: `<style data-cs>
@layer base {
  html { background: #fff1e8; }
  body { --bg: #fff1e8; --card: #ffffff; --ink: #3a1c08; --soft: #8a634a; --accent: #0f7490; --on: #ffffff; --line: #f5d7c3; margin: 0; padding: 18px; background: var(--bg); color: var(--ink); font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  input, select, textarea, button { font: inherit; color: inherit; }
  button { cursor: pointer; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  .hero { display: flex; align-items: end; height: 150px; margin-bottom: 16px; padding: 18px; box-sizing: border-box; border-radius: 22px; background: linear-gradient(#0000 30%, #000b), url(photos/laptop.jpg) center / cover; color: white; } .hero h2 { margin: 0; font-size: 27px; }
  #days { display: flex; gap: 8px; } #days button { flex: 1; padding: 11px 4px; border: 0; border-radius: 12px; background: var(--card); } #days .on { background: var(--accent); color: var(--on); font-weight: 700; }
  #slots { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0; } #slots button { padding: 11px 15px; border: 1.5px solid var(--accent); border-radius: 12px; background: none; color: var(--accent); font-weight: 600; } #slots .on { background: var(--accent); color: var(--on); }
  #f { display: grid; gap: 9px; max-width: 320px; } #f[hidden] { display: none; } #f input { padding: 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--card); } #f button, #book { padding: 12px 22px; border: 0; border-radius: 12px; background: var(--ink); color: var(--bg); font-weight: 700; } #book:disabled { opacity: .35; } #mine { padding: 0; list-style: none; } #mine li { padding: 10px 14px; margin-bottom: 6px; border-radius: 10px; background: var(--card); } #mine button { float: right; border: 0; background: none; color: var(--accent); }
}
</style>
<header class="hero"><h2>Online lessons</h2></header>
<div id="days"></div>
<div id="slots"></div>
<p id="info"></p>
<form id="f" hidden><input name="who" placeholder="Your name" required><input name="mail" type="email" placeholder="E-mail" required><button>Book</button></form><p id="done"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const DAYS = ['Mon', 'Tue', 'Wed'];
const BOOKED = { Mon: ['17:00'], Tue: [], Wed: ['18:00', '19:00'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [17, 18, 19]
    .map((h) => \`\${h}:00\`)
    .filter((t) => !BOOKED[day].includes(t))
    .map((t) => {
      const m = parseInt(t, 10) * 60 - 330;
      return \`\${t} (London \${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')})\`;
    });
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
const BOOKED = { Mon: ['17:00'], Tue: [], Wed: ['18:00', '19:00'] };
let day = DAYS[0];
let chosen = null;

function free(day) {
  return [17, 18, 19]
    .map((h) => \`\${h}:00\`)
    .filter((t) => !BOOKED[day].includes(t))
    .map((t) => {
      const m = parseInt(t, 10) * 60 - 330;
      return \`\${t} (London \${Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')})\`;
    });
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
});`, test: `return jsx({"do":[["x","document.querySelector('#f').hidden"],["click","#slots button:nth-child(1)"],["x","document.querySelector('#f').hidden"],["input","[name=\\"who\\"]","Mia"],["input","[name=\\"mail\\"]","mia@example.com"],["submit","#f"],["x","[see('#done'), document.querySelector('#f').hidden, document.querySelector('[name=\\"who\\"]').value]"]]},["true","false","[\\"Mia, see you: Mon, 18:00 (London 12:30). We wrote to mia@example.com.\\", true, \\"\\"]"]);` } },
  ],
};
