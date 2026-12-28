export default {
  id: 'js-pj-know',
  title: { en: 'Reference pages: look it up fast', hi: 'Reference pages: jaldi dhoondho' },
  blocks: [
    { en: 'Pages that professionals keep open all day: small, fast, usable with the keyboard. You build them, and you learn the facts at the same time.', hi: 'Pages jo professionals din bhar khule rakhte hain: chhote, tez, keyboard se chalne wale. Banaoge bhi, facts bhi seekhoge.' },
    { h: { en: 'Status codes of the web', hi: 'Web ke status codes' } },
    { result: 1 },
    { exercise: { task: { en: '**Step 1.** `find(text)`: codes whose number begins with the text or whose name or explanation contains it (any case); empty: all. `family(code)`: `{ name, color }`: 2xx `Success` `#15803d`, 3xx `Redirect` `#2563eb`, 4xx `Your mistake` `#c2410c`, 5xx `My mistake` `#b91c1c`.', hi: '**Step 1.** `find(text)`: codes jinka number text se shuru ya naam ya explanation mein text ho (koi bhi case); khaali: sab. `family(code)`: `{ name, color }`: 2xx `Success` `#15803d`, 3xx `Redirect` `#2563eb`, 4xx `Your mistake` `#c2410c`, 5xx `My mistake` `#b91c1c`.' }, html: `<style data-cs>
@layer base {
  html { background: #f7f8fa; } body { max-width: 440px; margin: auto; padding: 16px; color: #1d2733; font-family: system-ui, sans-serif; } #q { box-sizing: border-box; width: 100%; padding: 15px 18px; border: 0; border-radius: 16px; background: white; font: inherit; } h3 { margin: 18px 0 8px; font-size: 15px; color: #5b6b7d; } article { display: grid; grid-template-columns: 58px 1fr; gap: 2px 12px; padding: 12px 14px; margin-bottom: 7px; border-radius: 13px; background: white; border-left: 6px solid var(--c); } article b { grid-row: 1 / 3; font-size: 21px; color: var(--c); } article span { font-weight: 600; } article small { color: #5b6b7d; } mark { background: #ffe58a; }
}
</style>
<input id="q" placeholder="404, redirect, slow …"><div id="list"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const CODES = [
  [200, 'OK', 'Here is what you asked for'],
  [201, 'Created', 'Something new was made'],
  [204, 'No Content', 'Done, there is nothing to show'],
  [301, 'Moved Permanently', 'Redirect for ever, the browser remembers it'],
  [302, 'Found', 'Redirect for now'],
  [304, 'Not Modified', 'Take it from your cache'],
  [400, 'Bad Request', 'I do not understand you'],
  [401, 'Unauthorized', 'Who are you? Log in'],
  [403, 'Forbidden', 'I know you, but no'],
  [404, 'Not Found', 'Nothing here'],
  [409, 'Conflict', 'Somebody was faster'],
  [422, 'Unprocessable Content', 'The form is wrong'],
  [429, 'Too Many Requests', 'Slow down'],
  [500, 'Internal Server Error', 'My program crashed'],
  [502, 'Bad Gateway', 'The server behind me talks nonsense'],
  [503, 'Service Unavailable', 'Too busy, or repairs'],
  [504, 'Gateway Timeout', 'The server behind me is too slow'],
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CODES = [
  [200, 'OK', 'Here is what you asked for'],
  [201, 'Created', 'Something new was made'],
  [204, 'No Content', 'Done, there is nothing to show'],
  [301, 'Moved Permanently', 'Redirect for ever, the browser remembers it'],
  [302, 'Found', 'Redirect for now'],
  [304, 'Not Modified', 'Take it from your cache'],
  [400, 'Bad Request', 'I do not understand you'],
  [401, 'Unauthorized', 'Who are you? Log in'],
  [403, 'Forbidden', 'I know you, but no'],
  [404, 'Not Found', 'Nothing here'],
  [409, 'Conflict', 'Somebody was faster'],
  [422, 'Unprocessable Content', 'The form is wrong'],
  [429, 'Too Many Requests', 'Slow down'],
  [500, 'Internal Server Error', 'My program crashed'],
  [502, 'Bad Gateway', 'The server behind me talks nonsense'],
  [503, 'Service Unavailable', 'Too busy, or repairs'],
  [504, 'Gateway Timeout', 'The server behind me is too slow'],
];

const find = (text) =>
  CODES.filter(
    ([code, name, why]) =>
      String(code).startsWith(text) ||
      \`\${name} \${why}\`.toLowerCase().includes(text.toLowerCase()),
  );
const family = (code) => {
  const [name, color] = {
    2: ['Success', '#15803d'],
    3: ['Redirect', '#2563eb'],
    4: ['Your mistake', '#c2410c'],
    5: ['My mistake', '#b91c1c'],
  }[Math.floor(code / 100)];
  return { name, color };
};`, test: `return jsx({"do":[["x","[['5', 'redirect', 'SLOW', '40', ''].map((t) => find(t).length), family(404), family(200).name]"]]},[["[[4, 2, 2, 5, 17], { name: \\"Your mistake\\", color: \\"#c2410c\\" }, \\"Success\\"]","[[4, 2, 2, 5, 17], { color: \\"#c2410c\\", name: \\"Your mistake\\" }, \\"Success\\"]"]]);` } },
    { exercise: { task: { en: '**Step 2.** Draw with groups: `<h3>Success</h3>` and below `<article style="--c: #15803d"><b>200</b><span>OK</span><small>explanation</small></article>`; only groups with hits; the found text in names and explanations in `<mark>`. With each `input` and at the start.', hi: '**Step 2.** Groups ke saath draw: `<h3>Success</h3>`, neeche `<article style="--c: #15803d"><b>200</b><span>OK</span><small>explanation</small></article>`; sirf hits wale groups; mila text naam aur explanation mein `<mark>`. Har `input` par aur shuru mein.' }, html: `<style data-cs>
@layer base {
  html { background: #f7f8fa; } body { max-width: 440px; margin: auto; padding: 16px; color: #1d2733; font-family: system-ui, sans-serif; } #q { box-sizing: border-box; width: 100%; padding: 15px 18px; border: 0; border-radius: 16px; background: white; font: inherit; } h3 { margin: 18px 0 8px; font-size: 15px; color: #5b6b7d; } article { display: grid; grid-template-columns: 58px 1fr; gap: 2px 12px; padding: 12px 14px; margin-bottom: 7px; border-radius: 13px; background: white; border-left: 6px solid var(--c); } article b { grid-row: 1 / 3; font-size: 21px; color: var(--c); } article span { font-weight: 600; } article small { color: #5b6b7d; } mark { background: #ffe58a; }
}
</style>
<input id="q" placeholder="404, redirect, slow …"><div id="list"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const CODES = [
  [200, 'OK', 'Here is what you asked for'],
  [201, 'Created', 'Something new was made'],
  [204, 'No Content', 'Done, there is nothing to show'],
  [301, 'Moved Permanently', 'Redirect for ever, the browser remembers it'],
  [302, 'Found', 'Redirect for now'],
  [304, 'Not Modified', 'Take it from your cache'],
  [400, 'Bad Request', 'I do not understand you'],
  [401, 'Unauthorized', 'Who are you? Log in'],
  [403, 'Forbidden', 'I know you, but no'],
  [404, 'Not Found', 'Nothing here'],
  [409, 'Conflict', 'Somebody was faster'],
  [422, 'Unprocessable Content', 'The form is wrong'],
  [429, 'Too Many Requests', 'Slow down'],
  [500, 'Internal Server Error', 'My program crashed'],
  [502, 'Bad Gateway', 'The server behind me talks nonsense'],
  [503, 'Service Unavailable', 'Too busy, or repairs'],
  [504, 'Gateway Timeout', 'The server behind me is too slow'],
];

const find = (text) =>
  CODES.filter(
    ([code, name, why]) =>
      String(code).startsWith(text) ||
      \`\${name} \${why}\`.toLowerCase().includes(text.toLowerCase()),
  );
const family = (code) => {
  const [name, color] = {
    2: ['Success', '#15803d'],
    3: ['Redirect', '#2563eb'],
    4: ['Your mistake', '#c2410c'],
    5: ['My mistake', '#b91c1c'],
  }[Math.floor(code / 100)];
  return { name, color };
};

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const CODES = [
  [200, 'OK', 'Here is what you asked for'],
  [201, 'Created', 'Something new was made'],
  [204, 'No Content', 'Done, there is nothing to show'],
  [301, 'Moved Permanently', 'Redirect for ever, the browser remembers it'],
  [302, 'Found', 'Redirect for now'],
  [304, 'Not Modified', 'Take it from your cache'],
  [400, 'Bad Request', 'I do not understand you'],
  [401, 'Unauthorized', 'Who are you? Log in'],
  [403, 'Forbidden', 'I know you, but no'],
  [404, 'Not Found', 'Nothing here'],
  [409, 'Conflict', 'Somebody was faster'],
  [422, 'Unprocessable Content', 'The form is wrong'],
  [429, 'Too Many Requests', 'Slow down'],
  [500, 'Internal Server Error', 'My program crashed'],
  [502, 'Bad Gateway', 'The server behind me talks nonsense'],
  [503, 'Service Unavailable', 'Too busy, or repairs'],
  [504, 'Gateway Timeout', 'The server behind me is too slow'],
];

const find = (text) =>
  CODES.filter(
    ([code, name, why]) =>
      String(code).startsWith(text) ||
      \`\${name} \${why}\`.toLowerCase().includes(text.toLowerCase()),
  );
const family = (code) => {
  const [name, color] = {
    2: ['Success', '#15803d'],
    3: ['Redirect', '#2563eb'],
    4: ['Your mistake', '#c2410c'],
    5: ['My mistake', '#b91c1c'],
  }[Math.floor(code / 100)];
  return { name, color };
};

function render() {
  const text = $('#q').value.trim();
  const mark = (t) => {
    const i = text ? t.toLowerCase().indexOf(text.toLowerCase()) : -1;
    return i < 0
      ? t
      : \`\${t.slice(0, i)}<mark>\${t.slice(i, i + text.length)}</mark>\${t.slice(i + text.length)}\`;
  };
  const groups = Map.groupBy(find(text), ([code]) => family(code).name);
  $('#list').innerHTML = [...groups]
    .map(
      ([name, codes]) =>
        \`<h3>\${name}</h3>\${codes.map(([code, title, why]) => \`<article style="--c: \${family(code).color}"><b>\${code}</b><span>\${mark(title)}</span><small>\${mark(why)}</small></article>\`).join('')}\`,
    )
    .join('');
}
$('#q').addEventListener('input', render);
render();`, test: `return jsx({"do":[["x","[see('h3'), document.querySelectorAll('article').length, document.querySelectorAll('mark').length]"],["input","#q","Too"],["x","[see('h3'), see('article b'), see('mark')]"]]},["[[\\"Success\\", \\"Redirect\\", \\"Your mistake\\", \\"My mistake\\"], 17, 0]","[[\\"Your mistake\\", \\"My mistake\\"], [\\"429\\", \\"503\\", \\"504\\"], [\\"Too\\", \\"Too\\", \\"too\\"]]"]);` } },
    { h: { en: 'Planets to compare', hi: 'Planets compare karo' } },
    { exercise: { task: { en: `\`PLANETS\` is given (diameter in km, distance in million km, day in hours). \`#sky\`: an \`<i style="width: …px; height: …px; --c: …">\` per planet: diameter = \`max(6, km / 1400)\` px, rounded. \`#facts\`: sorted by the chosen value (largest first): \`<li><span>Jupiter</span><i style="--w: 100%"></i><b>142,984 km</b></li>\`: percent of the largest (rounded, at least 1), units \`km\`, \`million km\`, \`h\` (numbers with \`toLocaleString('en-US')\`).`, hi: `\`PLANETS\` diya hai (diameter km, doori million km, din hours). \`#sky\`: har planet ka \`<i style="width: …px; height: …px; --c: …">\`: diameter = \`max(6, km / 1400)\` px, round. \`#facts\`: chuni value se sorted (bada pehle): \`<li><span>Jupiter</span><i style="--w: 100%"></i><b>142,984 km</b></li>\`: sabse bade ka percent (round, kam se kam 1), units \`km\`, \`million km\`, \`h\` (numbers \`toLocaleString('en-US')\`).` }, html: `<style data-cs>
@layer base {
  html { background: #05060f; } body { max-width: 460px; margin: auto; padding: 18px; color: #e6e9f7; font-family: system-ui, sans-serif; } #sky { display: flex; align-items: center; justify-content: space-between; height: 130px; } #sky i { border-radius: 50%; background: radial-gradient(circle at 32% 30%, #ffffff90, transparent 45%), var(--c); box-shadow: inset -8px -8px 18px #000a; } select { padding: 11px 14px; border: 1px solid #2b3056; border-radius: 12px; background: #11142a; color: inherit; font: inherit; } ul { padding: 0; list-style: none; } li { display: grid; grid-template-columns: 84px 1fr auto; gap: 12px; align-items: center; padding: 7px 0; } li i { height: 9px; border-radius: 9px; background: linear-gradient(90deg, #8ea2ff var(--w), #1a1e3a 0); }
}
</style>
<div id="sky"></div><select id="by"><option value="size">Diameter</option><option value="far">Distance from the sun</option><option value="day">Length of a day</option></select><ul id="facts"></ul>`, starter: `const $ = (selector) => document.querySelector(selector);
const PLANETS = [
  { name: 'Mercury', size: 4879, far: 58, day: 4222.6, color: '#a8a29a' },
  { name: 'Venus', size: 12104, far: 108, day: 2802, color: '#e3bb76' },
  { name: 'Earth', size: 12756, far: 150, day: 24, color: '#3f7fd0' },
  { name: 'Mars', size: 6792, far: 228, day: 24.7, color: '#c1552d' },
  { name: 'Jupiter', size: 142984, far: 778, day: 9.9, color: '#d6a878' },
  { name: 'Saturn', size: 120536, far: 1432, day: 10.7, color: '#e4cc96' },
  { name: 'Uranus', size: 51118, far: 2867, day: 17.2, color: '#9ad5dd' },
  { name: 'Neptune', size: 49528, far: 4515, day: 16.1, color: '#4566d8' },
];`, solution: `const $ = (selector) => document.querySelector(selector);
const PLANETS = [
  { name: 'Mercury', size: 4879, far: 58, day: 4222.6, color: '#a8a29a' },
  { name: 'Venus', size: 12104, far: 108, day: 2802, color: '#e3bb76' },
  { name: 'Earth', size: 12756, far: 150, day: 24, color: '#3f7fd0' },
  { name: 'Mars', size: 6792, far: 228, day: 24.7, color: '#c1552d' },
  { name: 'Jupiter', size: 142984, far: 778, day: 9.9, color: '#d6a878' },
  { name: 'Saturn', size: 120536, far: 1432, day: 10.7, color: '#e4cc96' },
  { name: 'Uranus', size: 51118, far: 2867, day: 17.2, color: '#9ad5dd' },
  { name: 'Neptune', size: 49528, far: 4515, day: 16.1, color: '#4566d8' },
];
const UNIT = { size: 'km', far: 'million km', day: 'h' };
$('#sky').innerHTML = PLANETS.map((p) => {
  const d = Math.round(Math.max(6, p.size / 1400));
  return \`<i style="width: \${d}px; height: \${d}px; --c: \${p.color}"></i>\`;
}).join('');
function render() {
  const by = $('#by').value;
  const list = PLANETS.toSorted((a, b) => b[by] - a[by]);
  $('#facts').innerHTML = list
    .map(
      (p) =>
        \`<li><span>\${p.name}</span><i style="--w: \${Math.max(1, Math.round((p[by] / list[0][by]) * 100))}%"></i><b>\${p[by].toLocaleString('en-US')} \${UNIT[by]}</b></li>\`,
    )
    .join('');
}
$('#by').addEventListener('change', render);
render();`, test: `return jsx({"do":[["x","[see('#facts span'), [...document.querySelectorAll('#sky i')].map((i) => i.style.width), document.querySelector('#facts b').textContent]"],["pick","#by","day"],["x","[see('#facts span').slice(0, 3), see('#facts b').at(-1), document.querySelector('#facts li:last-child i').style.getPropertyValue('--w')]"]]},["[[\\"Jupiter\\", \\"Saturn\\", \\"Uranus\\", \\"Neptune\\", \\"Earth\\", \\"Venus\\", \\"Mars\\", \\"Mercury\\"], [\\"6px\\", \\"9px\\", \\"9px\\", \\"6px\\", \\"102px\\", \\"86px\\", \\"37px\\", \\"35px\\"], \\"142,984 km\\"]","[[\\"Mercury\\", \\"Venus\\", \\"Mars\\"], \\"9.9 h\\", \\"1%\\"]"]);` } },
    { h: { en: 'World clock', hi: 'World clock' } },
    { exercise: { task: { en: `\`city(name, zone, date)\` gives \`{ time: '09:30', day: 'Tue', gap: '−4:30 h', night: false }\`: time and day in the zone (\`Intl.DateTimeFormat('en-GB', { timeZone, … })\`), \`gap\` = difference to India (\`Asia/Kolkata\`): \`+0 h\`, \`−4:30 h\`, \`−13:30 h\` (sign U+2212), \`night\` before 6 and from 20 o'clock on. The list shows \`<li class="night"><span>London</span><b>09:30</b><small>Tue, −4:30 h</small></li>\` for all \`CITIES\`. \`#shift\` moves all by hours; \`#info\` says \`now\`, \`in 3 hours\`, \`5 hours ago\` (\`1 hour\`).`, hi: `\`city(name, zone, date)\` \`{ time: '09:30', day: 'Tue', gap: '−4:30 h', night: false }\` de: zone ka time aur din (\`Intl.DateTimeFormat('en-GB', { timeZone, … })\`), \`gap\` = India (\`Asia/Kolkata\`) se farq: \`+0 h\`, \`−4:30 h\`, \`−13:30 h\` (sign U+2212), \`night\` 6 se pehle aur 20 baje se. List saari \`CITIES\` ke liye \`<li class="night"><span>London</span><b>09:30</b><small>Tue, −4:30 h</small></li>\`. \`#shift\` sabko ghanton se hilaye; \`#info\` \`now\`, \`in 3 hours\`, \`5 hours ago\` (\`1 hour\`).` }, html: `<style data-cs>
@layer base {
  html { background: #e9edf5; } body { max-width: 420px; margin: auto; padding: 18px; color: #182035; font-family: system-ui, sans-serif; } ul { padding: 0; list-style: none; } li { display: grid; grid-template-columns: 1fr auto; gap: 0 12px; align-items: center; padding: 14px 18px; margin-bottom: 9px; border-radius: 18px; background: white; } li.night { background: #1f2a4a; color: #dfe5fa; } li b { grid-row: span 2; font-size: 30px; font-weight: 300; font-variant-numeric: tabular-nums; } li small { opacity: .7; } input { width: 100%; accent-color: #1f2a4a; } p { text-align: center; }
}
</style>
<ul id="clocks"></ul><input id="shift" type="range" min="-12" max="12" value="0" aria-label="Hours from now"><p id="info">now</p>`, starter: `const $ = (selector) => document.querySelector(selector);
const CITIES = {
  Mumbai: 'Asia/Kolkata',
  London: 'Europe/London',
  'New York': 'America/New_York',
  Tokyo: 'Asia/Tokyo',
  Sydney: 'Australia/Sydney',
};`, solution: `const $ = (selector) => document.querySelector(selector);
const CITIES = {
  Mumbai: 'Asia/Kolkata',
  London: 'Europe/London',
  'New York': 'America/New_York',
  Tokyo: 'Asia/Tokyo',
  Sydney: 'Australia/Sydney',
};

function minutes(zone, date) {
  const f = new Intl.DateTimeFormat('en-GB', {
    timeZone: zone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  });
  const p = Object.fromEntries(
    f.formatToParts(date).map((x) => [x.type, Number(x.value)]),
  );
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) / 60000;
}
function city(name, zone, date) {
  const local = new Date(minutes(zone, date) * 60000);
  const gap = minutes(zone, date) - minutes('Asia/Kolkata', date);
  const h = Math.floor(Math.abs(gap) / 60);
  const m = Math.abs(gap) % 60;
  return {
    time: local.toISOString().slice(11, 16),
    day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
      local.getUTCDay()
    ],
    gap: \`\${gap < 0 ? '−' : '+'}\${h}\${m ? \`:\${m}\` : ''} h\`,
    night: local.getUTCHours() < 6 || local.getUTCHours() >= 20,
  };
}
function render() {
  const by = Number($('#shift').value);
  const date = new Date(Date.now() + by * 3600000);
  $('#clocks').innerHTML = Object.entries(CITIES)
    .map(([name, zone]) => {
      const c = city(name, zone, date);
      return \`<li class="\${c.night ? 'night' : ''}"><span>\${name}</span><b>\${c.time}</b><small>\${c.day}, \${c.gap}</small></li>\`;
    })
    .join('');
  const n = \`\${Math.abs(by)} hour\${Math.abs(by) === 1 ? '' : 's'}\`;
  $('#info').textContent = !by ? 'now' : by > 0 ? \`in \${n}\` : \`\${n} ago\`;
}
$('#shift').addEventListener('input', render);
render();
setInterval(render, 10_000);`, test: `return jsx({"do":[["x","(() => { const d = new Date('2026-01-13T20:00:00Z'); return Object.entries(CITIES).map(([n, z]) => Object.values(city(n, z, d))); })()"],["x","[see('#clocks span'), see('#info')]"],["input","#shift","1"],["see","#info"],["input","#shift","-5"],["see","#info"]]},["[[\\"01:30\\", \\"Wed\\", \\"+0 h\\", true], [\\"20:00\\", \\"Tue\\", \\"−5:30 h\\", true], [\\"15:00\\", \\"Tue\\", \\"−10:30 h\\", false], [\\"05:00\\", \\"Wed\\", \\"+3:30 h\\", true], [\\"07:00\\", \\"Wed\\", \\"+5:30 h\\", false]]","[[\\"Mumbai\\", \\"London\\", \\"New York\\", \\"Tokyo\\", \\"Sydney\\"], \\"now\\"]","\\"in 1 hour\\"","\\"5 hours ago\\""]);` } },
    { h: { en: 'Characters and their numbers', hi: 'Characters aur unke numbers' } },
    { exercise: { task: { en: `\`facts(sign)\`: \`{ point: 'U+20AC', bytes: 'E2 82 AC', js: '\\\\u20AC' }\` (code point with at least 4 hexadecimal digits; UTF-8 with \`TextEncoder\`; \`js\`: above FFFF \`\\\\u{1F600}\`). A row per **sign** (not per code unit: an emoji is one row), \`#sum\`: \`4 signs, length 5, 10 bytes\`.`, hi: `\`facts(sign)\`: \`{ point: 'U+20AC', bytes: 'E2 82 AC', js: '\\\\u20AC' }\` (code point kam se kam 4 hexadecimal digits; UTF-8 \`TextEncoder\` se; \`js\`: FFFF se upar \`\\\\u{1F600}\`). Har **sign** ki row (code unit ki nahi: emoji ek row), \`#sum\`: \`4 signs, length 5, 10 bytes\`.` }, html: `<style data-cs>
@layer base {
  html { background: #1b1f27; } body { max-width: 460px; margin: auto; padding: 18px; color: #e3e8f1; font-family: system-ui, sans-serif; } input { box-sizing: border-box; width: 100%; padding: 14px 18px; border: 0; border-radius: 14px; background: #2a303c; color: inherit; font-size: 25px; } table { width: 100%; margin-top: 14px; border-collapse: collapse; font: 15px ui-monospace, Menlo, monospace; } th { text-align: left; color: #8e9ab0; font-weight: 400; } td, th { padding: 10px 6px; border-bottom: 1px solid #2f3643; } td:first-child { font-size: 26px; }
}
</style>
<input id="t" value="Aé€😀"><table><thead><tr><th>Sign</th><th>Code point</th><th>UTF-8</th><th>JS</th></tr></thead><tbody id="rows"></tbody></table><p id="sum"></p>`, starter: '', solution: `const $ = (selector) => document.querySelector(selector);
const encoder = new TextEncoder();
const hex = (n, digits) =>
  n.toString(16).toUpperCase().padStart(digits, '0');
function facts(sign) {
  const n = sign.codePointAt(0);
  return {
    point: \`U+\${hex(n, 4)}\`,
    bytes: Array.from(encoder.encode(sign), (b) => hex(b, 2)).join(' '),
    js: n > 0xffff ? \`\\\\u{\${hex(n, 1)}}\` : \`\\\\u\${hex(n, 4)}\`,
  };
}
function render() {
  const text = $('#t').value;
  $('#rows').replaceChildren(
    ...[...text].map((sign) => {
      const tr = document.createElement('tr');
      const { point, bytes, js } = facts(sign);
      for (const x of [sign, point, bytes, js])
        tr.insertCell().textContent = x;
      return tr;
    }),
  );
  $('#sum').textContent =
    \`\${[...text].length} signs, length \${text.length}, \${encoder.encode(text).length} bytes\`;
}
$('#t').addEventListener('input', render);
render();`, test: `return jsx({"do":[["x","[facts('A'), facts('€'), facts('😀')]"],["x","[see('#rows td'), see('#sum')]"],["input","#t","ok"],["x","[see('#rows td:nth-child(2)'), see('#sum')]"]]},[["[{ point: \\"U+0041\\", bytes: \\"41\\", js: \\"\\\\\\\\u0041\\" }, { point: \\"U+20AC\\", bytes: \\"E2 82 AC\\", js: \\"\\\\\\\\u20AC\\" }, { point: \\"U+1F600\\", bytes: \\"F0 9F 98 80\\", js: \\"\\\\\\\\u{1F600}\\" }]","[{ bytes: \\"41\\", js: \\"\\\\\\\\u0041\\", point: \\"U+0041\\" }, { bytes: \\"E2 82 AC\\", js: \\"\\\\\\\\u20AC\\", point: \\"U+20AC\\" }, { bytes: \\"F0 9F 98 80\\", js: \\"\\\\\\\\u{1F600}\\", point: \\"U+1F600\\" }]"],"[[\\"A\\", \\"U+0041\\", \\"41\\", \\"\\\\\\\\u0041\\", \\"é\\", \\"U+00E9\\", \\"C3 A9\\", \\"\\\\\\\\u00E9\\", \\"€\\", \\"U+20AC\\", \\"E2 82 AC\\", \\"\\\\\\\\u20AC\\", \\"😀\\", \\"U+1F600\\", \\"F0 9F 98 80\\", \\"\\\\\\\\u{1F600}\\"], \\"4 signs, length 5, 10 bytes\\"]","[[\\"U+006F\\", \\"U+006B\\"], \\"2 signs, length 2, 2 bytes\\"]"]);` } },
    { h: { en: 'States of India: learn and quiz', hi: 'India ke states: seekho aur quiz' } },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** `question(seed)`: a question that is always the same for a seed: state number `seed × 7 % 12`; the four answers are its capital and those of the next three states in the list (round), sorted alphabetically: `{ state, answers, right }`. `learn()` shows all as `<dl><dt>Goa</dt><dd>Panaji</dd>…` in `#main`; start with it.', hi: '**Step 1.** `question(seed)`: seed par hamesha same sawaal: state number `seed × 7 % 12`; chaar jawab uska capital aur list ke agle teen states ke (gol), alphabetically sorted: `{ state, answers, right }`. `learn()` sab `<dl><dt>Goa</dt><dd>Panaji</dd>…` `#main` mein; isse shuru.' }, html: `<style data-cs>
@layer base {
  html { background: #fff8ef; } body { max-width: 420px; margin: auto; padding: 16px; color: #2d2013; font-family: system-ui, sans-serif; } nav { display: flex; gap: 6px; margin-bottom: 14px; } nav button { flex: 1; padding: 12px; border: 0; border-radius: 13px; background: #f3e2cb; font: inherit; } nav .on { background: #14532d; color: white; } dl { display: grid; grid-template-columns: 1fr 1fr; gap: 0; } dt, dd { margin: 0; padding: 10px 8px; border-bottom: 1px solid #ecd9bf; } dd { font-weight: 600; } h3 { font-size: 24px; } .a { display: grid; gap: 8px; } .a button { padding: 15px; border: 2px solid #ecd9bf; border-radius: 14px; background: white; font: inherit; text-align: left; } .a .right { border-color: #15803d; background: #dcfce7; } .a .wrong { border-color: #b91c1c; background: #fee2e2; }
}
</style>
<nav><button data-mode="learn" class="on">Learn</button><button data-mode="quiz">Quiz</button></nav><main id="main"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const STATES = {
  Assam: 'Dispur',
  Bihar: 'Patna',
  Goa: 'Panaji',
  Gujarat: 'Gandhinagar',
  Karnataka: 'Bengaluru',
  Kerala: 'Thiruvananthapuram',
  Maharashtra: 'Mumbai',
  Odisha: 'Bhubaneswar',
  Punjab: 'Chandigarh',
  Rajasthan: 'Jaipur',
  'Tamil Nadu': 'Chennai',
  'West Bengal': 'Kolkata',
};

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const STATES = {
  Assam: 'Dispur',
  Bihar: 'Patna',
  Goa: 'Panaji',
  Gujarat: 'Gandhinagar',
  Karnataka: 'Bengaluru',
  Kerala: 'Thiruvananthapuram',
  Maharashtra: 'Mumbai',
  Odisha: 'Bhubaneswar',
  Punjab: 'Chandigarh',
  Rajasthan: 'Jaipur',
  'Tamil Nadu': 'Chennai',
  'West Bengal': 'Kolkata',
};

function question(seed) {
  const names = Object.keys(STATES);
  const at = (seed * 7) % names.length;
  const answers = [0, 1, 2, 3]
    .map((k) => STATES[names[(at + k) % names.length]])
    .sort();
  return { state: names[at], answers, right: STATES[names[at]] };
}
function learn() {
  $('#main').innerHTML = \`<dl>\${Object.entries(STATES)
    .map(([s, c]) => \`<dt>\${s}</dt><dd>\${c}</dd>\`)
    .join('')}</dl>\`;
}
learn();`, test: `return jsx({"do":[["x","[question(1), question(3).state, question(2).answers.includes(question(2).right)]"],["x","document.querySelectorAll('dt').length"]]},[["[{ state: \\"Odisha\\", answers: [\\"Bhubaneswar\\", \\"Chandigarh\\", \\"Chennai\\", \\"Jaipur\\"], right: \\"Bhubaneswar\\" }, \\"Rajasthan\\", true]","[{ answers: [\\"Bhubaneswar\\", \\"Chandigarh\\", \\"Chennai\\", \\"Jaipur\\"], right: \\"Bhubaneswar\\", state: \\"Odisha\\" }, \\"Rajasthan\\", true]"],"12"]);` } },
    { exercise: { task: { en: '**Step 2.** `quiz()`: `<h3>Capital of Odisha?</h3><div class="a">` with four buttons and `<p>1 of 5, 0 right</p>`; seeds 1 to 5. A click marks the right answer (`right`) and a wrong choice (`wrong`), further clicks do not count, after 80 ms the next one comes; at the end `<h3>4 of 5 right</h3>`. `nav` switches (class `on`).', hi: '**Step 2.** `quiz()`: `<h3>Capital of Odisha?</h3><div class="a">` chaar buttons aur `<p>1 of 5, 0 right</p>`; seeds 1 se 5. Click sahi jawab (`right`) aur galat choice (`wrong`) mark kare, aur clicks nahi ginte, 80 ms baad agla; ant mein `<h3>4 of 5 right</h3>`. `nav` badle (class `on`).' }, html: `<style data-cs>
@layer base {
  html { background: #fff8ef; } body { max-width: 420px; margin: auto; padding: 16px; color: #2d2013; font-family: system-ui, sans-serif; } nav { display: flex; gap: 6px; margin-bottom: 14px; } nav button { flex: 1; padding: 12px; border: 0; border-radius: 13px; background: #f3e2cb; font: inherit; } nav .on { background: #14532d; color: white; } dl { display: grid; grid-template-columns: 1fr 1fr; gap: 0; } dt, dd { margin: 0; padding: 10px 8px; border-bottom: 1px solid #ecd9bf; } dd { font-weight: 600; } h3 { font-size: 24px; } .a { display: grid; gap: 8px; } .a button { padding: 15px; border: 2px solid #ecd9bf; border-radius: 14px; background: white; font: inherit; text-align: left; } .a .right { border-color: #15803d; background: #dcfce7; } .a .wrong { border-color: #b91c1c; background: #fee2e2; }
}
</style>
<nav><button data-mode="learn" class="on">Learn</button><button data-mode="quiz">Quiz</button></nav><main id="main"></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const STATES = {
  Assam: 'Dispur',
  Bihar: 'Patna',
  Goa: 'Panaji',
  Gujarat: 'Gandhinagar',
  Karnataka: 'Bengaluru',
  Kerala: 'Thiruvananthapuram',
  Maharashtra: 'Mumbai',
  Odisha: 'Bhubaneswar',
  Punjab: 'Chandigarh',
  Rajasthan: 'Jaipur',
  'Tamil Nadu': 'Chennai',
  'West Bengal': 'Kolkata',
};

function question(seed) {
  const names = Object.keys(STATES);
  const at = (seed * 7) % names.length;
  const answers = [0, 1, 2, 3]
    .map((k) => STATES[names[(at + k) % names.length]])
    .sort();
  return { state: names[at], answers, right: STATES[names[at]] };
}
function learn() {
  $('#main').innerHTML = \`<dl>\${Object.entries(STATES)
    .map(([s, c]) => \`<dt>\${s}</dt><dd>\${c}</dd>\`)
    .join('')}</dl>\`;
}
learn();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const STATES = {
  Assam: 'Dispur',
  Bihar: 'Patna',
  Goa: 'Panaji',
  Gujarat: 'Gandhinagar',
  Karnataka: 'Bengaluru',
  Kerala: 'Thiruvananthapuram',
  Maharashtra: 'Mumbai',
  Odisha: 'Bhubaneswar',
  Punjab: 'Chandigarh',
  Rajasthan: 'Jaipur',
  'Tamil Nadu': 'Chennai',
  'West Bengal': 'Kolkata',
};

function question(seed) {
  const names = Object.keys(STATES);
  const at = (seed * 7) % names.length;
  const answers = [0, 1, 2, 3]
    .map((k) => STATES[names[(at + k) % names.length]])
    .sort();
  return { state: names[at], answers, right: STATES[names[at]] };
}
function learn() {
  $('#main').innerHTML = \`<dl>\${Object.entries(STATES)
    .map(([s, c]) => \`<dt>\${s}</dt><dd>\${c}</dd>\`)
    .join('')}</dl>\`;
}
learn();

function quiz(n = 1, good = 0) {
  if (n > 5) {
    $('#main').innerHTML = \`<h3>\${good} of 5 right</h3>\`;
    return;
  }
  const { state, answers, right } = question(n);
  $('#main').innerHTML =
    \`<h3>Capital of \${state}?</h3><div class="a">\${answers.map((a) => \`<button>\${a}</button>\`).join('')}</div><p>\${n} of 5, \${good} right</p>\`;
  let done = false;
  $('.a').addEventListener('click', (event) => {
    if (done || !event.target.matches('button')) return;
    done = true;
    const ok = event.target.textContent === right;
    if (!ok) event.target.className = 'wrong';
    [...$('.a').children].find((b) => b.textContent === right).className =
      'right';
    setTimeout(() => quiz(n + 1, good + (ok ? 1 : 0)), 80);
  });
}
$('nav').addEventListener('click', (event) => {
  const { mode } = event.target.dataset;
  if (!mode) return;
  for (const b of $('nav').children)
    b.classList.toggle('on', b === event.target);
  if (mode === 'learn') learn();
  else quiz();
});`, test: `return jsx({"do":[["click","[data-mode=\\"quiz\\"]"],["x","[see('h3'), document.querySelectorAll('.a button').length, see('#main p')]"],["x","(async () => { const r = []; for (let n = 1; n <= 5; n++) { const { right } = question(n); const b = [...document.querySelectorAll('.a button')]; (n === 2 ? b.find((x) => x.textContent !== right) : b.find((x) => x.textContent === right)).click(); r.push([document.querySelectorAll('.right').length, document.querySelectorAll('.wrong').length]); await new Promise((x) => setTimeout(x, 130)); } return [r, see('h3')]; })()"],["click","[data-mode=\\"learn\\"]"],["x","[document.querySelectorAll('dt').length, see('nav .on')]"]]},["[\\"Capital of Odisha?\\", 4, \\"1 of 5, 0 right\\"]","[[[1, 0], [1, 1], [1, 0], [1, 0], [1, 0]], \\"4 of 5 right\\"]","[12, \\"Learn\\"]"]);` } },
    { h: { en: 'Colour names by similarity', hi: 'Milte-julte rangon ke naam' } },
    { exercise: { task: { en: 'CSS knows about 140 colour names; `NAMES` holds some of them. `rgb(css)`: `[r, g, b]` of any CSS colour: let the canvas translate it (`fillStyle = css`, one pixel, `getImageData`). `near(css, n)`: the `n` most similar names: distance `√(3 dr² + 4 dg² + 2 db²)`. `#best` shows `Closest: dodgerblue`, `#near` the four best as `<button style="--c: dodgerblue; --ink: white">dodgerblue</button>` (`ink` `black` if `(299 r + 587 g + 114 b) / 1000 >= 140`). A click on one chooses it (`#pick.value` as `#rrggbb`).', hi: 'CSS lagbhag 140 rangon ke naam jaanta hai; `NAMES` mein kuch hain. `rgb(css)`: kisi bhi CSS rang ka `[r, g, b]`: canvas se translate (`fillStyle = css`, ek pixel, `getImageData`). `near(css, n)`: `n` sabse milte naam: doori `√(3 dr² + 4 dg² + 2 db²)`. `#best` `Closest: dodgerblue`, `#near` chaar best `<button style="--c: dodgerblue; --ink: white">dodgerblue</button>` (`ink` `black` agar `(299 r + 587 g + 114 b) / 1000 >= 140`). Click use chune (`#pick.value` `#rrggbb`).' }, html: `<style data-cs>
@layer base {
  html { background: #efefef; } body { max-width: 400px; margin: auto; padding: 18px; font-family: system-ui, sans-serif; } #pick { width: 100%; height: 120px; padding: 0; border: 0; border-radius: 24px; background: none; } #best { font-size: 26px; font-weight: 700; } #near { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; } #near button { padding: 22px 12px; border: 0; border-radius: 16px; background: var(--c); color: var(--ink); font: inherit; }
}
</style>
<input id="pick" type="color" value="#3b82f6"><p id="best"></p><div id="near"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const NAMES =
  'black white red lime blue gold orange tomato coral salmon crimson hotpink orchid purple indigo navy royalblue dodgerblue steelblue skyblue teal turquoise seagreen olive khaki tan sienna chocolate maroon gray silver lavender'.split(
    ' ',
  );`, solution: `const $ = (selector) => document.querySelector(selector);
const NAMES =
  'black white red lime blue gold orange tomato coral salmon crimson hotpink orchid purple indigo navy royalblue dodgerblue steelblue skyblue teal turquoise seagreen olive khaki tan sienna chocolate maroon gray silver lavender'.split(
    ' ',
  );

const pen = Object.assign(document.createElement('canvas'), {
  width: 1,
  height: 1,
}).getContext('2d', { willReadFrequently: true });
function rgb(css) {
  pen.fillStyle = css;
  pen.fillRect(0, 0, 1, 1);
  return [...pen.getImageData(0, 0, 1, 1).data].slice(0, 3);
}
function near(css, n) {
  const [r, g, b] = rgb(css);
  const far = (name) => {
    const [x, y, z] = rgb(name);
    return Math.hypot(
      Math.sqrt(3) * (x - r),
      2 * (y - g),
      Math.SQRT2 * (z - b),
    );
  };
  return NAMES.toSorted((p, q) => far(p) - far(q)).slice(0, n);
}
function render() {
  const list = near($('#pick').value, 4);
  $('#best').textContent = \`Closest: \${list[0]}\`;
  $('#near').innerHTML = list
    .map((name) => {
      const [r, g, b] = rgb(name);
      return \`<button style="--c: \${name}; --ink: \${(299 * r + 587 * g + 114 * b) / 1000 >= 140 ? 'black' : 'white'}">\${name}</button>\`;
    })
    .join('');
}
$('#pick').addEventListener('input', render);
$('#near').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  $('#pick').value = \`#\${rgb(event.target.textContent)
    .map((x) => x.toString(16).padStart(2, '0'))
    .join('')}\`;
  render();
});
render();`, test: `return jsx({"do":[["x","[rgb('tomato'), near('#ff0000', 1), near('#101010', 1), see('#best')]"],["input","#pick","#ffd900"],["x","[see('#best'), document.querySelector('#near button').style.getPropertyValue('--ink')]"],["x","(() => { [...document.querySelectorAll('#near button')][1].click(); return [document.querySelector('#pick').value.length, see('#best') === \`Closest: \${see('#near button')[0]}\`]; })()"]]},["[[255, 99, 71], [\\"red\\"], [\\"black\\"], \\"Closest: dodgerblue\\"]","[\\"Closest: gold\\", \\"black\\"]","[7, true]"]);` } },
  ],
};
