export default {
  id: 'js-big-tickets',
  title: { en: 'Cinema and events (like BookMyShow)', hi: 'Cinema aur events (BookMyShow jaisa)' },
  blocks: [
    { en: 'Friday, 10:00: a hundred thousand people want 300 seats at the same second. The answer is a **lock with a time limit**: choosing a seat holds it for some minutes; if nobody pays, it is free again.', hi: 'Friday, 10:00: ek lakh log ek hi second mein 300 seats chahte hain. Jawab: **time limit wala lock**: seat chuno toh kuch minute tumhari; payment nahi toh phir free.' },
    { exercise: { task: { en: `Write the function \`lockSeat\`. \`locks\` = \`{ A1: { who, until } }\`. May \`who\` have the seat at the time \`now\`? Yes if there is no lock, it is over (\`until <= now\`), or it is their own. Give the new locks with \`until: now + 300\`, or the same object if it is not possible.

- \`lockSeat({}, 'A1', 'mia', 100)\` → \`{ A1: { who: "mia", until: 400 } }\`
- \`lockSeat({ A1: { who: 'dev', until: 200 } }, 'A1', 'mia', 100)\` → \`{ A1: { who: "dev", until: 200 } }\``, hi: `Function \`lockSeat\` likho. \`locks\` = \`{ A1: { who, until } }\`. Kya \`who\` ko \`now\` par seat mil sakti hai? Haan agar lock nahi, khatam (\`until <= now\`), ya apna. Naye locks \`until: now + 300\` ke saath, warna wahi object.

- \`lockSeat({}, 'A1', 'mia', 100)\` → \`{ A1: { who: "mia", until: 400 } }\`
- \`lockSeat({ A1: { who: 'dev', until: 200 } }, 'A1', 'mia', 100)\` → \`{ A1: { who: "dev", until: 200 } }\`` }, starter: `function lockSeat(locks, seat, who, now) {
  
}`, solution: `function lockSeat(locks, seat, who, now) {
  const l = locks[seat];
  if (l && l.until > now && l.who !== who) return locks;
  return { ...locks, [seat]: { who, until: now + 300 } };
}`, test: `return jsx({"f":"lockSeat","args":["{}, 'A1', 'mia', 100","{ A1: { who: 'dev', until: 200 } }, 'A1', 'mia', 100","{ A1: { who: 'dev', until: 100 } }, 'A1', 'mia', 100","{ A1: { who: 'mia', until: 200 } }, 'A1', 'mia', 150"]},[["{ A1: { who: \\"mia\\", until: 400 } }","{ A1: { until: 400, who: \\"mia\\" } }"],["{ A1: { who: \\"dev\\", until: 200 } }","{ A1: { until: 200, who: \\"dev\\" } }"],["{ A1: { who: \\"mia\\", until: 400 } }","{ A1: { until: 400, who: \\"mia\\" } }"],["{ A1: { who: \\"mia\\", until: 450 } }","{ A1: { until: 450, who: \\"mia\\" } }"]]);` } },
    { exercise: { task: { en: `Write the function \`bestSeats\`. "Give me the best \`n\` seats next to each other": \`rows\` = \`['__x__', '_____']\` (\`x\` taken), last row = best. Within a row the block nearest to the middle (equal: left). Give \`{ row, from }\` (from 0) or \`null\`.

- \`bestSeats(['______', '_x____'], 3)\` → \`{ row: 1, from: 2 }\`
- \`bestSeats(['_____', 'x_x_x'], 2)\` → \`{ row: 0, from: 1 }\``, hi: `Function \`bestSeats\` likho. "Mujhe best \`n\` seats saath do": \`rows\` = \`['__x__', '_____']\` (\`x\` li hui), aakhri row = best. Row mein beech ke sabse paas (barabar: baayein). \`{ row, from }\` (0 se) ya \`null\`.

- \`bestSeats(['______', '_x____'], 3)\` → \`{ row: 1, from: 2 }\`
- \`bestSeats(['_____', 'x_x_x'], 2)\` → \`{ row: 0, from: 1 }\`` }, starter: `function bestSeats(rows, n) {
  
}`, solution: `function bestSeats(rows, n) {
  for (let row = rows.length - 1; row >= 0; row--) {
    let best = null;
    for (let from = 0; from + n <= rows[row].length; from++) {
      if (rows[row].slice(from, from + n).includes('x')) continue;
      const far = Math.abs(from + n / 2 - rows[row].length / 2);
      if (!best || far < best.far) best = { row, from, far };
    }
    if (best) return { row: best.row, from: best.from };
  }
  return null;
}`, test: `return jsx({"f":"bestSeats","args":["['______', '_x____'], 3","['_____', 'x_x_x'], 2","['x_x'], 2"]},[["{ row: 1, from: 2 }","{ from: 2, row: 1 }"],["{ row: 0, from: 1 }","{ from: 1, row: 0 }"],"null"]);` } },
    { exercise: { task: { en: `Write the function \`queueWait\`. The waiting room: \`place\` in the queue, \`perMinute\` people are let in: \`You are next\`, \`about 1 minute\`, \`about 25 minutes\`, \`about 2 hours\` (from 90 minutes on, rounded). Minutes rounded up.

- \`queueWait(1, 100)\` → \`"You are next"\`
- \`queueWait(100, 100)\` → \`"about 1 minute"\``, hi: `Function \`queueWait\` likho. Waiting room: queue mein \`place\`, har minute \`perMinute\` log andar: \`You are next\`, \`about 1 minute\`, \`about 25 minutes\`, \`about 2 hours\` (90 minute se, round). Minutes upar round.

- \`queueWait(1, 100)\` → \`"You are next"\`
- \`queueWait(100, 100)\` → \`"about 1 minute"\`` }, starter: `function queueWait(place, perMinute) {
  
}`, solution: `function queueWait(place, perMinute) {
  if (place <= 1) return 'You are next';
  const m = Math.ceil(place / perMinute);
  if (m >= 90) return \`about \${Math.round(m / 60)} hours\`;
  return \`about \${m} minute\${m === 1 ? '' : 's'}\`;
}`, test: 'return jsx({"f":"queueWait","args":["1, 100","100, 100","2450, 100","12000, 100"]},["\\"You are next\\"","\\"about 1 minute\\"","\\"about 25 minutes\\"","\\"about 2 hours\\""]);' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `render()`: per row a `<div>` with the buttons `A1` … `A7`; taken ones `disabled`, mine with `on`. `#info`: `Choose your seats` or `A1, A2: ₹560` (rows A, B ₹280, C, D ₹340; sorted). `#pay` is only enabled with seats.', hi: '**Step 1.** `render()`: har row ka `<div>`, buttons `A1` … `A7`; li hui `disabled`, meri `on`. `#info`: `Choose your seats` ya `A1, A2: ₹560` (rows A, B ₹280, C, D ₹340; sorted). `#pay` sirf seats hone par enabled.' }, html: `<style data-cs>
@layer base {
  html { background: #14101f; } body { max-width: 400px; margin: auto; color: #f3eefc; font-family: system-ui, sans-serif; } header { padding: 90px 18px 14px; background: linear-gradient(#0000, #14101f), url(photos/stars.jpg) center / cover; } h2 { margin: 0; } header small { color: #c9bfe0; } #hall { display: grid; gap: 7px; justify-content: center; padding: 24px 0; perspective: 500px; } #hall::before { content: ""; height: 7px; margin-bottom: 18px; border-radius: 50%; background: #f7c948; box-shadow: 0 8px 30px #f7c94880; } #hall div { display: flex; gap: 7px; } #hall button { width: 34px; height: 32px; padding: 0; border: 0; border-radius: 9px 9px 5px 5px; background: #3a3054; color: #c9bfe0; font: inherit; font-size: 12px; } #hall button:disabled { background: #211b31; color: #4a4163; } #hall .on { background: #f7c948; color: #2b2002; font-weight: 700; } #info, .foot { margin: 0 18px 16px; } .foot { display: flex; justify-content: space-between; align-items: center; } #time { color: #ff8fab; font-variant-numeric: tabular-nums; } #pay { padding: 13px 28px; border: 0; border-radius: 13px; background: #f7c948; font: inherit; font-weight: 700; } #pay:disabled { opacity: .35; }
}
</style>
<header><h2>Under the stars</h2><small>Friday, 20:15, Hall 2</small></header><div id="hall"></div><p id="info"></p><div class="foot"><span id="time"></span><button id="pay" disabled>Pay</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = ['A', 'B', 'C', 'D'];
const taken = new Set(['A3', 'C4', 'C5', 'D1']);
const mine = new Set();
let ends = 0;
let HOLD = 5 * 60_000;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = ['A', 'B', 'C', 'D'];
const taken = new Set(['A3', 'C4', 'C5', 'D1']);
const mine = new Set();
let ends = 0;
let HOLD = 5 * 60_000;

const cost = (seat) => ('AB'.includes(seat[0]) ? 280 : 340);
function render() {
  $('#hall').innerHTML = ROWS.map(
    (r) =>
      \`<div>\${[1, 2, 3, 4, 5, 6, 7].map((n) => \`<button class="\${mine.has(r + n) ? 'on' : ''}" \${taken.has(r + n) ? 'disabled' : ''}>\${r}\${n}</button>\`).join('')}</div>\`,
  ).join('');
  const list = [...mine].sort();
  $('#info').textContent = list.length
    ? \`\${list.join(', ')}: ₹\${list.reduce((s, x) => s + cost(x), 0)}\`
    : 'Choose your seats';
  $('#pay').disabled = !list.length;
}
render();`, test: `return jsx({"do":[["x","[document.querySelectorAll('#hall button').length, see('#hall button:disabled'), see('#info')]"],["x","(() => { mine.add('C1'); mine.add('B2'); render(); const r = [see('#info'), see('.on')]; mine.clear(); render(); return r; })()"]]},["[28, [\\"A3\\", \\"C4\\", \\"C5\\", \\"D1\\"], \\"Choose your seats\\"]","[\\"B2, C1: ₹620\\", [\\"B2\\", \\"C1\\"]]"]);` } },
    { exercise: { task: { en: '**Step 2.** A click chooses a seat or gives it back (at most 6). The **first** one starts the clock: `ends = Date.now() + HOLD`. `tick()` (every 100 ms) shows `4:59` in `#time`; when the time is over, all seats are free again, `#info` says `Time is over`, the clock is empty.', hi: '**Step 2.** Click seat chune ya wapas de (max 6). **Pehli** ghadi shuru kare: `ends = Date.now() + HOLD`. `tick()` (har 100 ms) `#time` mein `4:59`; time khatam: saari seats free, `#info` `Time is over`, ghadi khaali.' }, html: `<style data-cs>
@layer base {
  html { background: #14101f; } body { max-width: 400px; margin: auto; color: #f3eefc; font-family: system-ui, sans-serif; } header { padding: 90px 18px 14px; background: linear-gradient(#0000, #14101f), url(photos/stars.jpg) center / cover; } h2 { margin: 0; } header small { color: #c9bfe0; } #hall { display: grid; gap: 7px; justify-content: center; padding: 24px 0; perspective: 500px; } #hall::before { content: ""; height: 7px; margin-bottom: 18px; border-radius: 50%; background: #f7c948; box-shadow: 0 8px 30px #f7c94880; } #hall div { display: flex; gap: 7px; } #hall button { width: 34px; height: 32px; padding: 0; border: 0; border-radius: 9px 9px 5px 5px; background: #3a3054; color: #c9bfe0; font: inherit; font-size: 12px; } #hall button:disabled { background: #211b31; color: #4a4163; } #hall .on { background: #f7c948; color: #2b2002; font-weight: 700; } #info, .foot { margin: 0 18px 16px; } .foot { display: flex; justify-content: space-between; align-items: center; } #time { color: #ff8fab; font-variant-numeric: tabular-nums; } #pay { padding: 13px 28px; border: 0; border-radius: 13px; background: #f7c948; font: inherit; font-weight: 700; } #pay:disabled { opacity: .35; }
}
</style>
<header><h2>Under the stars</h2><small>Friday, 20:15, Hall 2</small></header><div id="hall"></div><p id="info"></p><div class="foot"><span id="time"></span><button id="pay" disabled>Pay</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = ['A', 'B', 'C', 'D'];
const taken = new Set(['A3', 'C4', 'C5', 'D1']);
const mine = new Set();
let ends = 0;
let HOLD = 5 * 60_000;

const cost = (seat) => ('AB'.includes(seat[0]) ? 280 : 340);
function render() {
  $('#hall').innerHTML = ROWS.map(
    (r) =>
      \`<div>\${[1, 2, 3, 4, 5, 6, 7].map((n) => \`<button class="\${mine.has(r + n) ? 'on' : ''}" \${taken.has(r + n) ? 'disabled' : ''}>\${r}\${n}</button>\`).join('')}</div>\`,
  ).join('');
  const list = [...mine].sort();
  $('#info').textContent = list.length
    ? \`\${list.join(', ')}: ₹\${list.reduce((s, x) => s + cost(x), 0)}\`
    : 'Choose your seats';
  $('#pay').disabled = !list.length;
}
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = ['A', 'B', 'C', 'D'];
const taken = new Set(['A3', 'C4', 'C5', 'D1']);
const mine = new Set();
let ends = 0;
let HOLD = 5 * 60_000;

const cost = (seat) => ('AB'.includes(seat[0]) ? 280 : 340);
function render() {
  $('#hall').innerHTML = ROWS.map(
    (r) =>
      \`<div>\${[1, 2, 3, 4, 5, 6, 7].map((n) => \`<button class="\${mine.has(r + n) ? 'on' : ''}" \${taken.has(r + n) ? 'disabled' : ''}>\${r}\${n}</button>\`).join('')}</div>\`,
  ).join('');
  const list = [...mine].sort();
  $('#info').textContent = list.length
    ? \`\${list.join(', ')}: ₹\${list.reduce((s, x) => s + cost(x), 0)}\`
    : 'Choose your seats';
  $('#pay').disabled = !list.length;
}
render();

$('#hall').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const seat = event.target.textContent;
  if (mine.has(seat)) mine.delete(seat);
  else if (mine.size < 6) {
    if (!mine.size) ends = Date.now() + HOLD;
    mine.add(seat);
  }
  render();
  tick();
});
function tick() {
  if (!mine.size) {
    $('#time').textContent = '';
    return;
  }
  const s = Math.ceil((ends - Date.now()) / 1000);
  if (s > 0) {
    $('#time').textContent =
      \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
    return;
  }
  mine.clear();
  render();
  $('#info').textContent = 'Time is over';
  $('#time').textContent = '';
}
setInterval(tick, 100);`, test: `return jsx({"do":[["click","#hall div:nth-child(2) button:nth-child(4)"],["x","[see('.on'), see('#time')]"],["click","#hall div:nth-child(2) button:nth-child(4)"],["x","[document.querySelectorAll('.on').length, see('#time')]"],["x","(() => { HOLD = 150; document.querySelector('#hall button').click(); return see('.on'); })()"],["wait","350"],["x","[document.querySelectorAll('.on').length, see('#info'), see('#time')]"]]},["[\\"B4\\", \\"5:00\\"]","[0, \\"\\"]","\\"A1\\"","[0, \\"Time is over\\", \\"\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#pay` asks the server: `buy(seats)` is given (it answers after 40 ms with the seats that somebody else was quicker with). All fine: they become `taken`, `#info` says `Enjoy the film! Booking 7F3A`: the number is the sum of all character codes of the seats × 97 as hexadecimal in big letters. Otherwise the lost ones are `taken` and removed from mine, and `#info` says `B4 is gone, please choose again`.', hi: '**Step 3.** `#pay` server se poochhe: `buy(seats)` diya hai (40 ms baad wo seats jo koi aur le gaya). Sab theek: `taken` ban jaayein, `#info` `Enjoy the film! Booking 7F3A`: number = seats ke saare character codes ka jod × 97, hexadecimal bade letters. Warna khoi hui `taken`, meri se hate, `#info` `B4 is gone, please choose again`.' }, html: `<style data-cs>
@layer base {
  html { background: #14101f; } body { max-width: 400px; margin: auto; color: #f3eefc; font-family: system-ui, sans-serif; } header { padding: 90px 18px 14px; background: linear-gradient(#0000, #14101f), url(photos/stars.jpg) center / cover; } h2 { margin: 0; } header small { color: #c9bfe0; } #hall { display: grid; gap: 7px; justify-content: center; padding: 24px 0; perspective: 500px; } #hall::before { content: ""; height: 7px; margin-bottom: 18px; border-radius: 50%; background: #f7c948; box-shadow: 0 8px 30px #f7c94880; } #hall div { display: flex; gap: 7px; } #hall button { width: 34px; height: 32px; padding: 0; border: 0; border-radius: 9px 9px 5px 5px; background: #3a3054; color: #c9bfe0; font: inherit; font-size: 12px; } #hall button:disabled { background: #211b31; color: #4a4163; } #hall .on { background: #f7c948; color: #2b2002; font-weight: 700; } #info, .foot { margin: 0 18px 16px; } .foot { display: flex; justify-content: space-between; align-items: center; } #time { color: #ff8fab; font-variant-numeric: tabular-nums; } #pay { padding: 13px 28px; border: 0; border-radius: 13px; background: #f7c948; font: inherit; font-weight: 700; } #pay:disabled { opacity: .35; }
}
</style>
<header><h2>Under the stars</h2><small>Friday, 20:15, Hall 2</small></header><div id="hall"></div><p id="info"></p><div class="foot"><span id="time"></span><button id="pay" disabled>Pay</button></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const ROWS = ['A', 'B', 'C', 'D'];
const taken = new Set(['A3', 'C4', 'C5', 'D1']);
const mine = new Set();
let ends = 0;
let HOLD = 5 * 60_000;

const cost = (seat) => ('AB'.includes(seat[0]) ? 280 : 340);
function render() {
  $('#hall').innerHTML = ROWS.map(
    (r) =>
      \`<div>\${[1, 2, 3, 4, 5, 6, 7].map((n) => \`<button class="\${mine.has(r + n) ? 'on' : ''}" \${taken.has(r + n) ? 'disabled' : ''}>\${r}\${n}</button>\`).join('')}</div>\`,
  ).join('');
  const list = [...mine].sort();
  $('#info').textContent = list.length
    ? \`\${list.join(', ')}: ₹\${list.reduce((s, x) => s + cost(x), 0)}\`
    : 'Choose your seats';
  $('#pay').disabled = !list.length;
}
render();

$('#hall').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const seat = event.target.textContent;
  if (mine.has(seat)) mine.delete(seat);
  else if (mine.size < 6) {
    if (!mine.size) ends = Date.now() + HOLD;
    mine.add(seat);
  }
  render();
  tick();
});
function tick() {
  if (!mine.size) {
    $('#time').textContent = '';
    return;
  }
  const s = Math.ceil((ends - Date.now()) / 1000);
  if (s > 0) {
    $('#time').textContent =
      \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
    return;
  }
  mine.clear();
  render();
  $('#info').textContent = 'Time is over';
  $('#time').textContent = '';
}
setInterval(tick, 100);

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const ROWS = ['A', 'B', 'C', 'D'];
const taken = new Set(['A3', 'C4', 'C5', 'D1']);
const mine = new Set();
let ends = 0;
let HOLD = 5 * 60_000;

const cost = (seat) => ('AB'.includes(seat[0]) ? 280 : 340);
function render() {
  $('#hall').innerHTML = ROWS.map(
    (r) =>
      \`<div>\${[1, 2, 3, 4, 5, 6, 7].map((n) => \`<button class="\${mine.has(r + n) ? 'on' : ''}" \${taken.has(r + n) ? 'disabled' : ''}>\${r}\${n}</button>\`).join('')}</div>\`,
  ).join('');
  const list = [...mine].sort();
  $('#info').textContent = list.length
    ? \`\${list.join(', ')}: ₹\${list.reduce((s, x) => s + cost(x), 0)}\`
    : 'Choose your seats';
  $('#pay').disabled = !list.length;
}
render();

$('#hall').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const seat = event.target.textContent;
  if (mine.has(seat)) mine.delete(seat);
  else if (mine.size < 6) {
    if (!mine.size) ends = Date.now() + HOLD;
    mine.add(seat);
  }
  render();
  tick();
});
function tick() {
  if (!mine.size) {
    $('#time').textContent = '';
    return;
  }
  const s = Math.ceil((ends - Date.now()) / 1000);
  if (s > 0) {
    $('#time').textContent =
      \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')}\`;
    return;
  }
  mine.clear();
  render();
  $('#info').textContent = 'Time is over';
  $('#time').textContent = '';
}
setInterval(tick, 100);

let quicker = [];
const buy = async (seats) => {
  await new Promise((r) => setTimeout(r, 40));
  return seats.filter((s) => quicker.includes(s));
};
$('#pay').addEventListener('click', async () => {
  const seats = [...mine];
  const lost = await buy(seats);
  if (lost.length) {
    for (const s of lost) {
      taken.add(s);
      mine.delete(s);
    }
    render();
    $('#info').textContent =
      \`\${lost.join(', ')} is gone, please choose again\`;
    return;
  }
  for (const s of seats) taken.add(s);
  mine.clear();
  render();
  const code =
    [...seats.join('')].reduce((n, c) => n + c.charCodeAt(0), 0) * 97;
  $('#info').textContent =
    \`Enjoy the film! Booking \${code.toString(16).toUpperCase()}\`;
});`, test: `return jsx({"do":[["x","(() => { quicker = ['B4']; return true; })()"],["click","#hall div:nth-child(2) button:nth-child(4)"],["click","#hall div:nth-child(2) button:nth-child(5)"],["click","#pay"],["wait","90"],["x","[see('#info'), see('.on'), taken.has('B4')]"],["click","#pay"],["wait","90"],["x","[see('#info'), taken.has('B5'), document.querySelectorAll('.on').length]"]]},["true","[\\"B4 is gone, please choose again\\", \\"B5\\", true]","[\\"Enjoy the film! Booking 2D17\\", true, 0]"]);` } },
  ],
};
