export default {
  id: 'js-big-calendar',
  title: { en: 'A calendar (like Google Calendar)', hi: 'Calendar (Google Calendar jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`dayGaps\`. \`busy\` = \`[[from, to], …]\` in minutes, the day goes from \`start\` to \`end\`. Give the free times of at least \`need\` minutes as \`[from, to]\`. The list may be unsorted and overlap.

- \`dayGaps([[600, 660], [540, 570], [630, 700]], 540, 1020, 30)\` → \`[[570, 600], [700, 1020]]\`
- \`dayGaps([], 540, 600, 60)\` → \`[[540, 600]]\``, hi: `Function \`dayGaps\` likho. \`busy\` = \`[[from, to], …]\` minutes mein, din \`start\` se \`end\`. Kam se kam \`need\` minute ki khaali jagah \`[from, to]\` do. List bina sorting aur overlap ho sakti hai.

- \`dayGaps([[600, 660], [540, 570], [630, 700]], 540, 1020, 30)\` → \`[[570, 600], [700, 1020]]\`
- \`dayGaps([], 540, 600, 60)\` → \`[[540, 600]]\`` }, starter: `function dayGaps(busy, start, end, need) {
  
}`, solution: `function dayGaps(busy, start, end, need) {
  const out = [];
  let at = start;
  for (const [a, b] of busy.toSorted((x, y) => x[0] - y[0])) {
    if (a - at >= need) out.push([at, Math.min(a, end)]);
    at = Math.max(at, b);
  }
  if (end - at >= need) out.push([at, end]);
  return out;
}`, test: 'return jsx({"f":"dayGaps","args":["[[600, 660], [540, 570], [630, 700]], 540, 1020, 30","[], 540, 600, 60","[[500, 1100]], 540, 1020, 10"]},["[[570, 600], [700, 1020]]","[[540, 600]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`commonTime\`. A meeting for all: \`people\` is a list of such \`busy\` lists. Give the first start (steps of 15 minutes) of \`need\` minutes in which everybody has time, between \`start\` and \`end\`, otherwise \`-1\`.

- \`commonTime([[[540, 600]], [[600, 660]]], 540, 1020, 60)\` → \`660\`
- \`commonTime([[[540, 1000]], []], 540, 1020, 30)\` → \`-1\``, hi: `Function \`commonTime\` likho. Sabke liye meeting: \`people\` aisi \`busy\` lists ki list. \`need\` minute ka pehla start (15 minute ke steps) jab sab free, \`start\` aur \`end\` ke beech, warna \`-1\`.

- \`commonTime([[[540, 600]], [[600, 660]]], 540, 1020, 60)\` → \`660\`
- \`commonTime([[[540, 1000]], []], 540, 1020, 30)\` → \`-1\`` }, starter: `function commonTime(people, start, end, need) {
  
}`, solution: `function commonTime(people, start, end, need) {
  const all = people.flat();
  for (let t = start; t + need <= end; t += 15)
    if (!all.some(([a, b]) => a < t + need && t < b)) return t;
  return -1;
}`, test: 'return jsx({"f":"commonTime","args":["[[[540, 600]], [[600, 660]]], 540, 1020, 60","[[[540, 1000]], []], 540, 1020, 30","[[], []], 540, 1020, 30"]},["660","-1","540"]);' } },
    { exercise: { task: { en: `Write the function \`repeats\`. A repeated date: \`(first, rule, until)\` with ISO dates; \`rule\` is \`{ every: 1, unit: 'week' }\` or unit \`'day'\`/\`'month'\`. All dates up to and including \`until\`. (Months: the same day; the days here are at most 28.)

- \`repeats('2026-03-02', { every: 2, unit: 'week' }, '2026-04-01')\` → \`["2026-03-02", "2026-03-16", "2026-03-30"]\`
- \`repeats('2026-01-28', { every: 1, unit: 'month' }, '2026-04-30')\` → \`["2026-01-28", "2026-02-28", "2026-03-28", "2026-04-28"]\``, hi: `Function \`repeats\` likho. Dohrati date: \`(first, rule, until)\` ISO dates; \`rule\` \`{ every: 1, unit: 'week' }\` ya unit \`'day'\`/\`'month'\`. \`until\` tak ki saari dates (shaamil). (Mahine: wahi din; yahan max 28.)

- \`repeats('2026-03-02', { every: 2, unit: 'week' }, '2026-04-01')\` → \`["2026-03-02", "2026-03-16", "2026-03-30"]\`
- \`repeats('2026-01-28', { every: 1, unit: 'month' }, '2026-04-30')\` → \`["2026-01-28", "2026-02-28", "2026-03-28", "2026-04-28"]\`` }, starter: `function repeats(first, { every, unit }, until) {
  
}`, solution: `function repeats(first, { every, unit }, until) {
  const out = [];
  const d = new Date(first);
  while (d.toISOString().slice(0, 10) <= until) {
    out.push(d.toISOString().slice(0, 10));
    if (unit === 'month') d.setUTCMonth(d.getUTCMonth() + every);
    else d.setUTCDate(d.getUTCDate() + every * (unit === 'week' ? 7 : 1));
  }
  return out;
}`, test: `return jsx({"f":"repeats","args":["'2026-03-02', { every: 2, unit: 'week' }, '2026-04-01'","'2026-01-28', { every: 1, unit: 'month' }, '2026-04-30'","'2026-03-02', { every: 1, unit: 'day' }, '2026-03-01'"]},["[\\"2026-03-02\\", \\"2026-03-16\\", \\"2026-03-30\\"]","[\\"2026-01-28\\", \\"2026-02-28\\", \\"2026-03-28\\", \\"2026-04-28\\"]","[]"]);` } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** **Overlapping events stand side by side.** `columns(events)` gives each event (sorted by `from`, then `to`) `col` and `of`: each goes into the first column whose last event is over; events that hang together (each overlaps with the group) share `of` = the number of columns of this group. New objects.', hi: '**Step 1.** **Overlap wale events saath saath.** `columns(events)` har event ko (`from`, phir `to` se sorted) `col` aur `of` de: pehla column jiska aakhri event khatam; jude events (group se overlap) ka `of` = group ke columns ki ginti. Naye objects.' }, html: `<style data-cs>
@layer base {
  html { background: white; } body { max-width: 420px; margin: auto; padding: 14px; color: #1f1b2e; font-family: system-ui, sans-serif; } h2 { margin: 0 0 10px; } #day { position: relative; height: 480px; margin-left: 48px; background: repeating-linear-gradient(#e7e4ef 0 1px, transparent 0 60px); touch-action: none; user-select: none; } #day > small { position: absolute; left: -48px; margin-top: -8px; color: #837d96; pointer-events: none; } #day article { position: absolute; box-sizing: border-box; padding: 6px 9px; border-radius: 9px; background: #6d5bd0; color: white; font-size: 14px; overflow: hidden; border: 1.5px solid white; } #day article:nth-of-type(3n + 2) { background: #0e8f6f; } #day article:nth-of-type(3n) { background: #c2571a; }
}
</style>
<h2>Monday</h2><div id="day"></div><p id="info">Drag over the hours to make an event</p>`, starter: `const $ = (selector) => document.querySelector(selector);
// minutes since 9:00, the day has 8 hours; 1 minute = 1 px
const events = [
  { from: 0, to: 60, title: 'Stand-up' },
  { from: 30, to: 120, title: 'Design' },
  { from: 45, to: 75, title: 'Call with Dev' },
  { from: 180, to: 240, title: 'Lunch' },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// minutes since 9:00, the day has 8 hours; 1 minute = 1 px
const events = [
  { from: 0, to: 60, title: 'Stand-up' },
  { from: 30, to: 120, title: 'Design' },
  { from: 45, to: 75, title: 'Call with Dev' },
  { from: 180, to: 240, title: 'Lunch' },
];

function columns(list) {
  const out = [];
  let group = [];
  let ends = [];
  const close = () => {
    for (const e of group) e.of = ends.length;
    group = [];
    ends = [];
  };
  for (const e of list.toSorted((a, b) => a.from - b.from || a.to - b.to)) {
    if (e.from >= Math.max(...ends)) close();
    let col = ends.findIndex((end) => end <= e.from);
    if (col < 0) col = ends.length;
    ends[col] = e.to;
    const x = { ...e, col, of: 1 };
    group.push(x);
    out.push(x);
  }
  close();
  return out;
}`, test: 'return jsx({"do":[["x","columns(events).map((e) => [e.title, e.col, e.of])"],["x","columns([{ from: 0, to: 30 }, { from: 30, to: 60 }]).map((e) => [e.col, e.of])"]]},["[[\\"Stand-up\\", 0, 3], [\\"Design\\", 1, 3], [\\"Call with Dev\\", 2, 3], [\\"Lunch\\", 0, 1]]","[[0, 1], [0, 1]]"]);' } },
    { exercise: { task: { en: '**Step 2.** `clock(m)`: 0 → `9:00`, 135 → `11:15`. `render()`: the hours 9 to 17 as `<small style="top: 0px">9:00</small>` and the events `<article style="top; height; left; width">Title<br>9:00–10:00</article>`: `top`/`height` in px, `left` and `width` in percent of the columns.', hi: '**Step 2.** `clock(m)`: 0 → `9:00`, 135 → `11:15`. `render()`: ghante 9 se 17 `<small style="top: 0px">9:00</small>` aur events `<article style="top; height; left; width">Title<br>9:00–10:00</article>`: `top`/`height` px, `left`, `width` columns ke percent mein.' }, html: `<style data-cs>
@layer base {
  html { background: white; } body { max-width: 420px; margin: auto; padding: 14px; color: #1f1b2e; font-family: system-ui, sans-serif; } h2 { margin: 0 0 10px; } #day { position: relative; height: 480px; margin-left: 48px; background: repeating-linear-gradient(#e7e4ef 0 1px, transparent 0 60px); touch-action: none; user-select: none; } #day > small { position: absolute; left: -48px; margin-top: -8px; color: #837d96; pointer-events: none; } #day article { position: absolute; box-sizing: border-box; padding: 6px 9px; border-radius: 9px; background: #6d5bd0; color: white; font-size: 14px; overflow: hidden; border: 1.5px solid white; } #day article:nth-of-type(3n + 2) { background: #0e8f6f; } #day article:nth-of-type(3n) { background: #c2571a; }
}
</style>
<h2>Monday</h2><div id="day"></div><p id="info">Drag over the hours to make an event</p>`, starter: `const $ = (selector) => document.querySelector(selector);
// minutes since 9:00, the day has 8 hours; 1 minute = 1 px
const events = [
  { from: 0, to: 60, title: 'Stand-up' },
  { from: 30, to: 120, title: 'Design' },
  { from: 45, to: 75, title: 'Call with Dev' },
  { from: 180, to: 240, title: 'Lunch' },
];

function columns(list) {
  const out = [];
  let group = [];
  let ends = [];
  const close = () => {
    for (const e of group) e.of = ends.length;
    group = [];
    ends = [];
  };
  for (const e of list.toSorted((a, b) => a.from - b.from || a.to - b.to)) {
    if (e.from >= Math.max(...ends)) close();
    let col = ends.findIndex((end) => end <= e.from);
    if (col < 0) col = ends.length;
    ends[col] = e.to;
    const x = { ...e, col, of: 1 };
    group.push(x);
    out.push(x);
  }
  close();
  return out;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// minutes since 9:00, the day has 8 hours; 1 minute = 1 px
const events = [
  { from: 0, to: 60, title: 'Stand-up' },
  { from: 30, to: 120, title: 'Design' },
  { from: 45, to: 75, title: 'Call with Dev' },
  { from: 180, to: 240, title: 'Lunch' },
];

function columns(list) {
  const out = [];
  let group = [];
  let ends = [];
  const close = () => {
    for (const e of group) e.of = ends.length;
    group = [];
    ends = [];
  };
  for (const e of list.toSorted((a, b) => a.from - b.from || a.to - b.to)) {
    if (e.from >= Math.max(...ends)) close();
    let col = ends.findIndex((end) => end <= e.from);
    if (col < 0) col = ends.length;
    ends[col] = e.to;
    const x = { ...e, col, of: 1 };
    group.push(x);
    out.push(x);
  }
  close();
  return out;
}

const clock = (m) =>
  \`\${9 + Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
function render() {
  $('#day').replaceChildren();
  for (let h = 0; h <= 8; h++)
    $('#day').insertAdjacentHTML(
      'beforeend',
      \`<small style="top: \${h * 60}px">\${clock(h * 60)}</small>\`,
    );
  for (const e of columns(events)) {
    const box = document.createElement('article');
    Object.assign(box.style, {
      top: \`\${e.from}px\`,
      height: \`\${e.to - e.from}px\`,
      left: \`\${(e.col / e.of) * 100}%\`,
      width: \`\${100 / e.of}%\`,
    });
    box.append(
      e.title,
      document.createElement('br'),
      \`\${clock(e.from)}–\${clock(e.to)}\`,
    );
    $('#day').append(box);
  }
}
render();`, test: `return jsx({"do":[["x","[clock(135), see('#day small').length, [...document.querySelectorAll('#day article')].map((a) => [a.style.top, a.style.height, a.offsetLeft > 0])]"],["x","document.querySelectorAll('#day article')[1].textContent"]]},["[\\"11:15\\", 9, [[\\"0px\\", \\"60px\\", false], [\\"30px\\", \\"90px\\", true], [\\"45px\\", \\"30px\\", true], [\\"180px\\", \\"60px\\", false]]]","\\"Design9:30–11:00\\""]);` } },
    { exercise: { task: { en: '**Step 3.** **New events by dragging.** `pointerdown` on the free part and `pointerup` further down make an event `New` between the two places, rounded to 15 minutes (at least 30 minutes long, upwards works too). `#info` says `New: 13:00–14:30`.', hi: '**Step 3.** **Drag se naye events.** Khaali jagah par `pointerdown` aur neeche `pointerup` dono jagah ke beech event `New` banaye, 15 minute mein round (kam se kam 30 minute, upar ki taraf bhi). `#info` `New: 13:00–14:30`.' }, html: `<style data-cs>
@layer base {
  html { background: white; } body { max-width: 420px; margin: auto; padding: 14px; color: #1f1b2e; font-family: system-ui, sans-serif; } h2 { margin: 0 0 10px; } #day { position: relative; height: 480px; margin-left: 48px; background: repeating-linear-gradient(#e7e4ef 0 1px, transparent 0 60px); touch-action: none; user-select: none; } #day > small { position: absolute; left: -48px; margin-top: -8px; color: #837d96; pointer-events: none; } #day article { position: absolute; box-sizing: border-box; padding: 6px 9px; border-radius: 9px; background: #6d5bd0; color: white; font-size: 14px; overflow: hidden; border: 1.5px solid white; } #day article:nth-of-type(3n + 2) { background: #0e8f6f; } #day article:nth-of-type(3n) { background: #c2571a; }
}
</style>
<h2>Monday</h2><div id="day"></div><p id="info">Drag over the hours to make an event</p>`, starter: `const $ = (selector) => document.querySelector(selector);
// minutes since 9:00, the day has 8 hours; 1 minute = 1 px
const events = [
  { from: 0, to: 60, title: 'Stand-up' },
  { from: 30, to: 120, title: 'Design' },
  { from: 45, to: 75, title: 'Call with Dev' },
  { from: 180, to: 240, title: 'Lunch' },
];

function columns(list) {
  const out = [];
  let group = [];
  let ends = [];
  const close = () => {
    for (const e of group) e.of = ends.length;
    group = [];
    ends = [];
  };
  for (const e of list.toSorted((a, b) => a.from - b.from || a.to - b.to)) {
    if (e.from >= Math.max(...ends)) close();
    let col = ends.findIndex((end) => end <= e.from);
    if (col < 0) col = ends.length;
    ends[col] = e.to;
    const x = { ...e, col, of: 1 };
    group.push(x);
    out.push(x);
  }
  close();
  return out;
}

const clock = (m) =>
  \`\${9 + Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
function render() {
  $('#day').replaceChildren();
  for (let h = 0; h <= 8; h++)
    $('#day').insertAdjacentHTML(
      'beforeend',
      \`<small style="top: \${h * 60}px">\${clock(h * 60)}</small>\`,
    );
  for (const e of columns(events)) {
    const box = document.createElement('article');
    Object.assign(box.style, {
      top: \`\${e.from}px\`,
      height: \`\${e.to - e.from}px\`,
      left: \`\${(e.col / e.of) * 100}%\`,
      width: \`\${100 / e.of}%\`,
    });
    box.append(
      e.title,
      document.createElement('br'),
      \`\${clock(e.from)}–\${clock(e.to)}\`,
    );
    $('#day').append(box);
  }
}
render();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// minutes since 9:00, the day has 8 hours; 1 minute = 1 px
const events = [
  { from: 0, to: 60, title: 'Stand-up' },
  { from: 30, to: 120, title: 'Design' },
  { from: 45, to: 75, title: 'Call with Dev' },
  { from: 180, to: 240, title: 'Lunch' },
];

function columns(list) {
  const out = [];
  let group = [];
  let ends = [];
  const close = () => {
    for (const e of group) e.of = ends.length;
    group = [];
    ends = [];
  };
  for (const e of list.toSorted((a, b) => a.from - b.from || a.to - b.to)) {
    if (e.from >= Math.max(...ends)) close();
    let col = ends.findIndex((end) => end <= e.from);
    if (col < 0) col = ends.length;
    ends[col] = e.to;
    const x = { ...e, col, of: 1 };
    group.push(x);
    out.push(x);
  }
  close();
  return out;
}

const clock = (m) =>
  \`\${9 + Math.floor(m / 60)}:\${String(m % 60).padStart(2, '0')}\`;
function render() {
  $('#day').replaceChildren();
  for (let h = 0; h <= 8; h++)
    $('#day').insertAdjacentHTML(
      'beforeend',
      \`<small style="top: \${h * 60}px">\${clock(h * 60)}</small>\`,
    );
  for (const e of columns(events)) {
    const box = document.createElement('article');
    Object.assign(box.style, {
      top: \`\${e.from}px\`,
      height: \`\${e.to - e.from}px\`,
      left: \`\${(e.col / e.of) * 100}%\`,
      width: \`\${100 / e.of}%\`,
    });
    box.append(
      e.title,
      document.createElement('br'),
      \`\${clock(e.from)}–\${clock(e.to)}\`,
    );
    $('#day').append(box);
  }
}
render();

const minute = (event) =>
  Math.round((event.clientY - $('#day').getBoundingClientRect().top) / 15) *
  15;
let start = null;
$('#day').addEventListener('pointerdown', (event) => {
  if (event.target === $('#day')) start = minute(event);
});
document.addEventListener('pointerup', (event) => {
  if (start === null) return;
  const end = minute(event);
  const from = Math.min(start, end);
  const to = Math.max(start, end, from + 30);
  start = null;
  events.push({ from, to, title: 'New' });
  $('#info').textContent = \`New: \${clock(from)}–\${clock(to)}\`;
  render();
});`, test: `return jsx({"do":[["x","(() => { const d = document.querySelector('#day'); const top = d.getBoundingClientRect().top; const go = (t, y) => d.dispatchEvent(new PointerEvent(t, { clientX: 100, clientY: top + y, bubbles: true })); go('pointerdown', 303); go('pointerup', 388); const a = see('#info'); go('pointerdown', 460); go('pointerup', 418); const b = see('#info'); go('pointerdown', 122); go('pointerup', 124); return [a, b, see('#info'), events.length, document.querySelectorAll('#day article').length]; })()"]]},["[\\"New: 14:00–15:30\\", \\"New: 16:00–16:45\\", \\"New: 11:00–11:30\\", 7, 7]"]);` } },
  ],
};
