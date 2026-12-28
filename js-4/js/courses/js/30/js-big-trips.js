export default {
  id: 'js-big-trips',
  title: { en: 'Trains and flights (like IRCTC, MakeMyTrip)', hi: 'Trains aur flights (IRCTC, MakeMyTrip jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`tripFind\`. \`trains\` = \`[{ no, stops: ['Pune 07:10', 'Kalyan 09:40', 'Mumbai 10:35'] }]\`. Which go from \`a\` to \`b\` (in this direction!)? Give \`12124: 07:10–10:35\`, earliest first.

- \`tripFind([], 'a', 'b')\` → \`[]\``, hi: `Function \`tripFind\` likho. \`trains\` = \`[{ no, stops: ['Pune 07:10', 'Kalyan 09:40', 'Mumbai 10:35'] }]\`. Kaunsi \`a\` se \`b\` (isi direction!)? \`12124: 07:10–10:35\`, jaldi wali pehle.

- \`tripFind([], 'a', 'b')\` → \`[]\`` }, starter: `function tripFind(trains, a, b) {
  
}`, solution: `function tripFind(trains, a, b) {
  const out = [];
  for (const { no, stops } of trains) {
    const at = (name) => stops.findIndex((s) => s.slice(0, -6) === name);
    const [i, k] = [at(a), at(b)];
    if (i >= 0 && k > i)
      out.push([
        stops[i].slice(-5),
        \`\${no}: \${stops[i].slice(-5)}–\${stops[k].slice(-5)}\`,
      ]);
  }
  return out.sort((x, y) => x[0].localeCompare(y[0])).map((x) => x[1]);
}`, test: `return jsx({"f":"tripFind","args":["[{ no: 2, stops: ['Pune 17:00', 'Mumbai 20:10'] }, { no: 1, stops: ['Goa 01:00', 'Pune 07:10', 'Kalyan 09:40', 'Mumbai 10:35'] }, { no: 3, stops: ['Mumbai 08:00', 'Pune 11:00'] }], 'Pune', 'Mumbai'","[], 'a', 'b'"]},["[\\"1: 07:10–10:35\\", \\"2: 17:00–20:10\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`waitingMoves\`. The waiting list: \`booked\` names in \`seats\` places, the rest waits. \`cancel\` lists who gives up, in this order. Give \`{ seats, waiting }\` at the end.

- \`waitingMoves(['a', 'b', 'c', 'd', 'e'], 3, ['b', 'd'])\` → \`{ seats: ["a", "c", "e"], waiting: [] }\`
- \`waitingMoves(['a'], 2, [])\` → \`{ seats: ["a"], waiting: [] }\``, hi: `Function \`waitingMoves\` likho. Waiting list: \`booked\` naam, \`seats\` jagah, baaki wait. \`cancel\` mein kaun chhodta hai, is order mein. Ant mein \`{ seats, waiting }\`.

- \`waitingMoves(['a', 'b', 'c', 'd', 'e'], 3, ['b', 'd'])\` → \`{ seats: ["a", "c", "e"], waiting: [] }\`
- \`waitingMoves(['a'], 2, [])\` → \`{ seats: ["a"], waiting: [] }\`` }, starter: `function waitingMoves(booked, seats, cancel) {
  
}`, solution: `function waitingMoves(booked, seats, cancel) {
  const left = booked.filter((n) => !cancel.includes(n));
  return { seats: left.slice(0, seats), waiting: left.slice(seats) };
}`, test: `return jsx({"f":"waitingMoves","args":["['a', 'b', 'c', 'd', 'e'], 3, ['b', 'd']","['a'], 2, []"]},["{ seats: [\\"a\\", \\"c\\", \\"e\\"], waiting: [] }","{ seats: [\\"a\\"], waiting: [] }"]);` } },
    { exercise: { task: { en: `Write the function \`segmentsFree\`. A seat may be sold twice: Pune–Kalyan to one, Kalyan–Mumbai to another. \`sold\` = \`[[from, to], …]\` (numbers of the stops) for **one** seat. Is it free from \`a\` to \`b\`?

- \`segmentsFree([[0, 2], [4, 6]], 2, 4)\` → \`true\`
- \`segmentsFree([[0, 2], [4, 6]], 1, 3)\` → \`false\``, hi: `Function \`segmentsFree\` likho. Seat do baar bik sakti hai: Pune–Kalyan ek ko, Kalyan–Mumbai doosre ko. \`sold\` = \`[[from, to], …]\` (stops ke numbers) **ek** seat ka. \`a\` se \`b\` free?

- \`segmentsFree([[0, 2], [4, 6]], 2, 4)\` → \`true\`
- \`segmentsFree([[0, 2], [4, 6]], 1, 3)\` → \`false\`` }, starter: `function segmentsFree(sold, a, b) {
  
}`, solution: `function segmentsFree(sold, a, b) {
  return sold.every(([from, to]) => b <= from || a >= to);
}`, test: 'return jsx({"f":"segmentsFree","args":["[[0, 2], [4, 6]], 2, 4","[[0, 2], [4, 6]], 1, 3","[], 0, 9"]},["true","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`cheapFlight\`. Cheapest way with at most \`max\` changes: \`flights\` = \`[['PNQ', 'DEL', 4200], …]\`. Give the price from \`a\` to \`b\` or \`-1\`.

- \`cheapFlight([['PNQ', 'DEL', 4200], ['PNQ', 'GOI', 1500], ['GOI', 'DEL', 2000]], 'PNQ', 'DEL', 1)\` → \`3500\`
- \`cheapFlight([['PNQ', 'DEL', 4200], ['PNQ', 'GOI', 1500], ['GOI', 'DEL', 2000]], 'PNQ', 'DEL', 0)\` → \`4200\``, hi: `Function \`cheapFlight\` likho. Sabse sasta raasta max \`max\` changes ke saath: \`flights\` = \`[['PNQ', 'DEL', 4200], …]\`. \`a\` se \`b\` ki price ya \`-1\`.

- \`cheapFlight([['PNQ', 'DEL', 4200], ['PNQ', 'GOI', 1500], ['GOI', 'DEL', 2000]], 'PNQ', 'DEL', 1)\` → \`3500\`
- \`cheapFlight([['PNQ', 'DEL', 4200], ['PNQ', 'GOI', 1500], ['GOI', 'DEL', 2000]], 'PNQ', 'DEL', 0)\` → \`4200\`` }, starter: `function cheapFlight(flights, a, b, max) {
  
}`, solution: `function cheapFlight(flights, a, b, max) {
  let cost = { [a]: 0 };
  for (let i = 0; i <= max; i++) {
    const next = { ...cost };
    for (const [from, to, price] of flights)
      if (
        cost[from] !== undefined &&
        cost[from] + price < (next[to] ?? Infinity)
      )
        next[to] = cost[from] + price;
    cost = next;
  }
  return cost[b] ?? -1;
}`, test: `return jsx({"f":"cheapFlight","args":["[['PNQ', 'DEL', 4200], ['PNQ', 'GOI', 1500], ['GOI', 'DEL', 2000]], 'PNQ', 'DEL', 1","[['PNQ', 'DEL', 4200], ['PNQ', 'GOI', 1500], ['GOI', 'DEL', 2000]], 'PNQ', 'DEL', 0","[], 'A', 'B', 3"]},["3500","4200","-1"]);` } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `minutes(f)`: how long the flight takes, also over midnight; `length(m)` → `2 h 10 min`. `hits()`: flights for the two fields (any case, trimmed), sorted: `Cheapest` by price, `Fastest` by minutes, `Early` by departure.', hi: '**Step 1.** `minutes(f)`: flight kitni der, midnight paar bhi; `length(m)` → `2 h 10 min`. `hits()`: dono fields ki flights (koi bhi case, trim), sorted: `Cheapest` price, `Fastest` minutes, `Early` departure se.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f1f8; } body { max-width: 430px; margin: auto; padding: 14px; color: #0f2740; font-family: system-ui, sans-serif; } #f { display: grid; grid-template-columns: 1fr 46px 1fr; gap: 8px; padding: 14px; border-radius: 20px; background: #0f2740; } #f input { min-width: 0; padding: 14px; border: 0; border-radius: 12px; font: inherit; font-weight: 700; } #swap { border: 0; border-radius: 12px; background: #ffb703; font-size: 20px; } #tags { display: flex; gap: 8px; margin: 14px 0; } #tags button { padding: 8px 15px; border: 0; border-radius: 99px; background: white; font: inherit; } #tags .on { background: #0f2740; color: white; } #list article { display: grid; grid-template-columns: 1fr auto; gap: 2px 12px; padding: 16px 18px; margin-bottom: 10px; border-radius: 18px; background: white; } #list b { font-size: 20px; } #list strong { font-size: 20px; color: #0b7a4b; } #list small { color: #5b7189; } #list em { justify-self: end; font-style: normal; font-size: 13px; color: #b45309; }
}
</style>
<form id="f"><input name="from" value="Pune" aria-label="From"><button type="button" id="swap">⇄</button><input name="to" value="Delhi" aria-label="To"></form><div id="tags"></div><div id="list"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const FLIGHTS = [
  {
    from: 'Pune',
    to: 'Delhi',
    go: '06:15',
    come: '08:25',
    stops: 0,
    price: 5600,
  },
  {
    from: 'Pune',
    to: 'Delhi',
    go: '09:30',
    come: '14:05',
    stops: 1,
    price: 4100,
  },
  {
    from: 'Pune',
    to: 'Delhi',
    go: '22:50',
    come: '01:05',
    stops: 0,
    price: 4800,
  },
  {
    from: 'Delhi',
    to: 'Pune',
    go: '07:00',
    come: '09:05',
    stops: 0,
    price: 5200,
  },
];
let sort = 'Cheapest';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const FLIGHTS = [
  {
    from: 'Pune',
    to: 'Delhi',
    go: '06:15',
    come: '08:25',
    stops: 0,
    price: 5600,
  },
  {
    from: 'Pune',
    to: 'Delhi',
    go: '09:30',
    come: '14:05',
    stops: 1,
    price: 4100,
  },
  {
    from: 'Pune',
    to: 'Delhi',
    go: '22:50',
    come: '01:05',
    stops: 0,
    price: 4800,
  },
  {
    from: 'Delhi',
    to: 'Pune',
    go: '07:00',
    come: '09:05',
    stops: 0,
    price: 5200,
  },
];
let sort = 'Cheapest';

const inMinutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const minutes = (f) => (inMinutes(f.come) - inMinutes(f.go) + 1440) % 1440;
const length = (m) => \`\${Math.floor(m / 60)} h \${m % 60} min\`;
function hits() {
  const wish = Object.fromEntries(new FormData($('#f')));
  const same = (a, b) => a.trim().toLowerCase() === b.toLowerCase();
  const order = {
    Cheapest: (a, b) => a.price - b.price,
    Fastest: (a, b) => minutes(a) - minutes(b),
    Early: (a, b) => a.go.localeCompare(b.go),
  };
  return FLIGHTS.filter(
    (f) => same(wish.from, f.from) && same(wish.to, f.to),
  ).sort(order[sort]);
}`, test: `return jsx({"do":[["x","[FLIGHTS.map(minutes), length(130), hits().map((f) => f.price)]"],["input","[name=\\"to\\"]"," delhi "],["x","(() => { sort = 'Fastest'; const a = hits().map((f) => f.go); sort = 'Early'; const b = hits().map((f) => f.go); sort = 'Cheapest'; return [a, b]; })()"]]},["[[130, 275, 135, 125], \\"2 h 10 min\\", [4100, 4800, 5600]]","[[\\"06:15\\", \\"22:50\\", \\"09:30\\"], [\\"06:15\\", \\"09:30\\", \\"22:50\\"]]"]);` } },
    { exercise: { task: { en: '**Step 2.** `render()`: `#tags` buttons for the three orders (class `on`), `#list` `<article><b>06:15 – 08:25</b><strong>₹5,600</strong><small>2 h 10 min, direct</small></article>` (`1 stop`; `+1 day` in `<em>` if it lands after midnight); nothing: `<p>No flights</p>`. `#swap` exchanges the fields. Typing and `#tags` draw anew.', hi: '**Step 2.** `render()`: `#tags` teen orders ke buttons (class `on`), `#list` `<article><b>06:15 – 08:25</b><strong>₹5,600</strong><small>2 h 10 min, direct</small></article>` (`1 stop`; midnight ke baad utre toh `<em>` mein `+1 day`); kuch nahi: `<p>No flights</p>`. `#swap` fields badle. Likhna aur `#tags` dobara draw.' }, html: `<style data-cs>
@layer base {
  html { background: #e8f1f8; } body { max-width: 430px; margin: auto; padding: 14px; color: #0f2740; font-family: system-ui, sans-serif; } #f { display: grid; grid-template-columns: 1fr 46px 1fr; gap: 8px; padding: 14px; border-radius: 20px; background: #0f2740; } #f input { min-width: 0; padding: 14px; border: 0; border-radius: 12px; font: inherit; font-weight: 700; } #swap { border: 0; border-radius: 12px; background: #ffb703; font-size: 20px; } #tags { display: flex; gap: 8px; margin: 14px 0; } #tags button { padding: 8px 15px; border: 0; border-radius: 99px; background: white; font: inherit; } #tags .on { background: #0f2740; color: white; } #list article { display: grid; grid-template-columns: 1fr auto; gap: 2px 12px; padding: 16px 18px; margin-bottom: 10px; border-radius: 18px; background: white; } #list b { font-size: 20px; } #list strong { font-size: 20px; color: #0b7a4b; } #list small { color: #5b7189; } #list em { justify-self: end; font-style: normal; font-size: 13px; color: #b45309; }
}
</style>
<form id="f"><input name="from" value="Pune" aria-label="From"><button type="button" id="swap">⇄</button><input name="to" value="Delhi" aria-label="To"></form><div id="tags"></div><div id="list"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const FLIGHTS = [
  {
    from: 'Pune',
    to: 'Delhi',
    go: '06:15',
    come: '08:25',
    stops: 0,
    price: 5600,
  },
  {
    from: 'Pune',
    to: 'Delhi',
    go: '09:30',
    come: '14:05',
    stops: 1,
    price: 4100,
  },
  {
    from: 'Pune',
    to: 'Delhi',
    go: '22:50',
    come: '01:05',
    stops: 0,
    price: 4800,
  },
  {
    from: 'Delhi',
    to: 'Pune',
    go: '07:00',
    come: '09:05',
    stops: 0,
    price: 5200,
  },
];
let sort = 'Cheapest';

const inMinutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const minutes = (f) => (inMinutes(f.come) - inMinutes(f.go) + 1440) % 1440;
const length = (m) => \`\${Math.floor(m / 60)} h \${m % 60} min\`;
function hits() {
  const wish = Object.fromEntries(new FormData($('#f')));
  const same = (a, b) => a.trim().toLowerCase() === b.toLowerCase();
  const order = {
    Cheapest: (a, b) => a.price - b.price,
    Fastest: (a, b) => minutes(a) - minutes(b),
    Early: (a, b) => a.go.localeCompare(b.go),
  };
  return FLIGHTS.filter(
    (f) => same(wish.from, f.from) && same(wish.to, f.to),
  ).sort(order[sort]);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const FLIGHTS = [
  {
    from: 'Pune',
    to: 'Delhi',
    go: '06:15',
    come: '08:25',
    stops: 0,
    price: 5600,
  },
  {
    from: 'Pune',
    to: 'Delhi',
    go: '09:30',
    come: '14:05',
    stops: 1,
    price: 4100,
  },
  {
    from: 'Pune',
    to: 'Delhi',
    go: '22:50',
    come: '01:05',
    stops: 0,
    price: 4800,
  },
  {
    from: 'Delhi',
    to: 'Pune',
    go: '07:00',
    come: '09:05',
    stops: 0,
    price: 5200,
  },
];
let sort = 'Cheapest';

const inMinutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const minutes = (f) => (inMinutes(f.come) - inMinutes(f.go) + 1440) % 1440;
const length = (m) => \`\${Math.floor(m / 60)} h \${m % 60} min\`;
function hits() {
  const wish = Object.fromEntries(new FormData($('#f')));
  const same = (a, b) => a.trim().toLowerCase() === b.toLowerCase();
  const order = {
    Cheapest: (a, b) => a.price - b.price,
    Fastest: (a, b) => minutes(a) - minutes(b),
    Early: (a, b) => a.go.localeCompare(b.go),
  };
  return FLIGHTS.filter(
    (f) => same(wish.from, f.from) && same(wish.to, f.to),
  ).sort(order[sort]);
}

function render() {
  $('#tags').innerHTML = ['Cheapest', 'Fastest', 'Early']
    .map((t) => \`<button class="\${t === sort ? 'on' : ''}">\${t}</button>\`)
    .join('');
  $('#list').innerHTML =
    hits()
      .map(
        (f) =>
          \`<article><b>\${f.go} – \${f.come}</b><strong>₹\${f.price.toLocaleString('en-IN')}</strong><small>\${length(minutes(f))}, \${f.stops ? \`\${f.stops} stop\` : 'direct'}</small>\${f.come < f.go ? '<em>+1 day</em>' : ''}</article>\`,
      )
      .join('') || '<p>No flights</p>';
}
$('#tags').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  sort = event.target.textContent;
  render();
});
$('#swap').addEventListener('click', () => {
  const { from, to } = $('#f').elements;
  [from.value, to.value] = [to.value, from.value];
  render();
});
$('#f').addEventListener('input', render);
render();`, test: `return jsx({"do":[["x","[see('#list b'), see('#list small'), see('#list em')]"],["click","#tags button:nth-child(2)"],["x","[see('#list strong'), see('#tags .on')]"],["click","#swap"],["x","[see('#list b'), document.querySelector('[name=\\"from\\"]').value]"],["input","[name=\\"to\\"]","Goa"],["see","#list p"]]},["[[\\"09:30 – 14:05\\", \\"22:50 – 01:05\\", \\"06:15 – 08:25\\"], [\\"4 h 35 min, 1 stop\\", \\"2 h 15 min, direct\\", \\"2 h 10 min, direct\\"], \\"+1 day\\"]","[[\\"₹5,600\\", \\"₹4,800\\", \\"₹4,100\\"], \\"Fastest\\"]","[\\"07:00 – 09:05\\", \\"Delhi\\"]","\\"No flights\\""]);` } },
  ],
};
