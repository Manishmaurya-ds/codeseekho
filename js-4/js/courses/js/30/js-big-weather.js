export default {
  id: 'js-big-weather',
  title: { en: 'Weather (like weather.com, a weather app)', hi: 'Mausam (weather app jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`feelsLike\`. What does the wind do? For at most 10 °C and at least 5 km/h: \`13.12 + 0.6215 t − 11.37 v^0.16 + 0.3965 t v^0.16\`; otherwise the temperature itself. Rounded.

- \`feelsLike(0, 30)\` → \`-6\`
- \`feelsLike(10, 5)\` → \`10\``, hi: `Function \`feelsLike\` likho. Hawa kya karti hai? Max 10 °C aur kam se kam 5 km/h par: \`13.12 + 0.6215 t − 11.37 v^0.16 + 0.3965 t v^0.16\`; warna temperature hi. Round.

- \`feelsLike(0, 30)\` → \`-6\`
- \`feelsLike(10, 5)\` → \`10\`` }, starter: `function feelsLike(t, v) {
  
}`, solution: `function feelsLike(t, v) {
  return Math.round(
    t <= 10 && v >= 5
      ? 13.12 + 0.6215 * t - 11.37 * v ** 0.16 + 0.3965 * t * v ** 0.16
      : t,
  );
}`, test: 'return jsx({"f":"feelsLike","args":["0, 30","10, 5","25, 40"]},["-6","10","25"]);' } },
    { exercise: { task: { en: `Write the function \`windName\`. Degrees → \`N\`, \`NE\`, \`E\`, \`SE\`, \`S\`, \`SW\`, \`W\`, \`NW\` (each 45° wide, N in the middle of 0).

- \`windName(0)\` → \`"N"\`
- \`windName(30)\` → \`"NE"\``, hi: `Function \`windName\` likho. Degrees → \`N\`, \`NE\`, \`E\`, \`SE\`, \`S\`, \`SW\`, \`W\`, \`NW\` (har ek 45°, N 0 ke beech).

- \`windName(0)\` → \`"N"\`
- \`windName(30)\` → \`"NE"\`` }, starter: `function windName(deg) {
  
}`, solution: `function windName(deg) {
  return ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][
    Math.round(deg / 45) % 8
  ];
}`, test: 'return jsx({"f":"windName","args":["0","30","350","200"]},["\\"N\\"","\\"NE\\"","\\"N\\"","\\"S\\""]);' } },
    { exercise: { task: { en: `Write the function \`umbrella\`. \`hours\` = \`[{ h, rain }]\` (rain in %). In one sentence: the first run of hours with at least 50 %: \`Rain from 14 to 17\`, (the end is the last hour + 1), or \`No rain today\`.

- \`umbrella([{ h: 9, rain: 49 }])\` → \`"No rain today"\``, hi: `Function \`umbrella\` likho. \`hours\` = \`[{ h, rain }]\` (rain %). Ek vaakya: 50 % ya zyada wale lagataar ghante (pehle): \`Rain from 14 to 17\` (ant = aakhri ghanta + 1), ya \`No rain today\`.

- \`umbrella([{ h: 9, rain: 49 }])\` → \`"No rain today"\`` }, starter: `function umbrella(hours) {
  
}`, solution: `function umbrella(hours) {
  const i = hours.findIndex((x) => x.rain >= 50);
  if (i < 0) return 'No rain today';
  let k = i;
  while (hours[k + 1]?.rain >= 50 && hours[k + 1].h === hours[k].h + 1) k++;
  return \`Rain from \${hours[i].h} to \${hours[k].h + 1}\`;
}`, test: 'return jsx({"f":"umbrella","args":["[{ h: 13, rain: 20 }, { h: 14, rain: 60 }, { h: 15, rain: 90 }, { h: 16, rain: 50 }, { h: 17, rain: 10 }, { h: 20, rain: 80 }]","[{ h: 9, rain: 49 }]"]},["\\"Rain from 14 to 17\\"","\\"No rain today\\""]);' } },
    { result: 4 },
    { exercise: { task: { en: `**Step 1.** \`show(c)\`: \`28°\`, or in Fahrenheit (\`× 9 / 5 + 32\`, rounded) \`82°\`. \`render()\`: \`#now\`, \`#text\` (\`Rain\` for \`rain\`, \`Clear\` for everything else), the class of \`#sky\`: \`night\` before 6 and from 20 o'clock on, otherwise \`rain\` or empty. \`#unit\` switches between both; it always shows the **other** unit (\`°F\`, \`°C\`).`, hi: '**Step 1.** `show(c)`: `28°`, ya Fahrenheit (`× 9 / 5 + 32`, round) `82°`. `render()`: `#now`, `#text` (`rain` par `Rain`, baaki `Clear`), `#sky` ki class: 6 se pehle aur 20 baje se `night`, warna `rain` ya khaali. `#unit` dono ke beech palte; hamesha **doosra** unit dikhaye (`°F`, `°C`).' }, html: `<style data-cs>
@layer base {
  html { background: #9cc9e6; } body { margin: 0; } #sky { position: relative; min-height: 470px; padding: 26px 20px; color: white; font-family: 'Avenir Next', 'Segoe UI', system-ui, sans-serif; background: linear-gradient(#2f80c2, #9cc9e6); transition: background .4s; } #sky.rain { background: linear-gradient(#3c4a5a, #8296a8); } #sky.night { background: linear-gradient(#0c1330, #33406f); } h2 { margin: 0; font-weight: 500; } #now { font-size: 84px; font-weight: 200; line-height: 1; letter-spacing: -4px; } #text { margin: 4px 0 20px; } #unit { position: absolute; top: 24px; right: 20px; width: 46px; height: 46px; border: 0; border-radius: 50%; background: #ffffff2e; color: white; font: inherit; } #curve { width: 100%; } #days { margin: 18px 0 0; padding: 6px 16px; border-radius: 20px; background: #ffffff26; list-style: none; } #days li { display: grid; grid-template-columns: 44px 30px 1fr; align-items: center; gap: 10px; padding: 9px 0; } #days i { position: relative; height: 6px; border-radius: 6px; background: #00000026; } #days i::after { content: ""; position: absolute; inset: 0 var(--r) 0 var(--l); border-radius: 6px; background: linear-gradient(90deg, #ffe08a, #ff9f5a); }
}
</style>
<main id="sky"><h2>Goa</h2><strong id="now"></strong><p id="text"></p><button id="unit">°F</button><svg id="curve" viewBox="0 0 300 90"></svg><ul id="days"></ul></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const DATA = {
  now: { t: 28, sky: 'rain', hour: 15 },
  hours: [26, 28, 28, 27, 25, 24, 23, 23],
  days: [
    ['Mon', '🌧', 23, 28],
    ['Tue', '⛅', 24, 30],
    ['Wed', '☀️', 25, 33],
    ['Thu', '☀️', 24, 32],
  ],
};
let unit = 'C';

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DATA = {
  now: { t: 28, sky: 'rain', hour: 15 },
  hours: [26, 28, 28, 27, 25, 24, 23, 23],
  days: [
    ['Mon', '🌧', 23, 28],
    ['Tue', '⛅', 24, 30],
    ['Wed', '☀️', 25, 33],
    ['Thu', '☀️', 24, 32],
  ],
};
let unit = 'C';

const show = (c) => \`\${unit === 'C' ? c : Math.round((c * 9) / 5 + 32)}°\`;
function render() {
  const { t, sky, hour } = DATA.now;
  $('#now').textContent = show(t);
  $('#text').textContent = sky === 'rain' ? 'Rain' : 'Clear';
  $('#sky').className =
    hour < 6 || hour >= 20 ? 'night' : sky === 'rain' ? 'rain' : '';
  $('#unit').textContent = unit === 'C' ? '°F' : '°C';
}
$('#unit').addEventListener('click', () => {
  unit = unit === 'C' ? 'F' : 'C';
  render();
});
render();`, test: `return jsx({"do":[["x","[see('#now'), see('#text'), document.querySelector('#sky').className, see('#unit')]"],["click","#unit"],["x","[see('#now'), see('#unit')]"],["x","(() => { Object.assign(DATA.now, { hour: 21 }); render(); const a = document.querySelector('#sky').className; Object.assign(DATA.now, { hour: 9, sky: 'sun' }); render(); return [a, document.querySelector('#sky').className, see('#text')]; })()"]]},["[\\"28°\\", \\"Rain\\", \\"rain\\", \\"°F\\"]","[\\"82°\\", \\"°C\\"]","[\\"night\\", \\"\\", \\"Clear\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#days`: `<li><b>Mon</b><span>🌧</span><i></i></li>`: the bar of each day lies between the lowest and the highest temperature of the week: `--l` and `--r` in percent (rounded) as the distance from left and right. `#curve`: a `polyline` through the hours: x from 10 to 290 evenly, y = 80 for the smallest, 10 for the greatest value (rounded).', hi: '**Step 2.** `#days`: `<li><b>Mon</b><span>🌧</span><i></i></li>`: har din ki bar hafte ke sabse kam aur zyada temperature ke beech: `--l`, `--r` percent (round) baayein aur daayein se doori. `#curve`: ghanton se `polyline`: x 10 se 290 barabar, y = sabse chhote par 80, sabse bade par 10 (round).' }, html: `<style data-cs>
@layer base {
  html { background: #9cc9e6; } body { margin: 0; } #sky { position: relative; min-height: 470px; padding: 26px 20px; color: white; font-family: 'Avenir Next', 'Segoe UI', system-ui, sans-serif; background: linear-gradient(#2f80c2, #9cc9e6); transition: background .4s; } #sky.rain { background: linear-gradient(#3c4a5a, #8296a8); } #sky.night { background: linear-gradient(#0c1330, #33406f); } h2 { margin: 0; font-weight: 500; } #now { font-size: 84px; font-weight: 200; line-height: 1; letter-spacing: -4px; } #text { margin: 4px 0 20px; } #unit { position: absolute; top: 24px; right: 20px; width: 46px; height: 46px; border: 0; border-radius: 50%; background: #ffffff2e; color: white; font: inherit; } #curve { width: 100%; } #days { margin: 18px 0 0; padding: 6px 16px; border-radius: 20px; background: #ffffff26; list-style: none; } #days li { display: grid; grid-template-columns: 44px 30px 1fr; align-items: center; gap: 10px; padding: 9px 0; } #days i { position: relative; height: 6px; border-radius: 6px; background: #00000026; } #days i::after { content: ""; position: absolute; inset: 0 var(--r) 0 var(--l); border-radius: 6px; background: linear-gradient(90deg, #ffe08a, #ff9f5a); }
}
</style>
<main id="sky"><h2>Goa</h2><strong id="now"></strong><p id="text"></p><button id="unit">°F</button><svg id="curve" viewBox="0 0 300 90"></svg><ul id="days"></ul></main>`, starter: `const $ = (selector) => document.querySelector(selector);
const DATA = {
  now: { t: 28, sky: 'rain', hour: 15 },
  hours: [26, 28, 28, 27, 25, 24, 23, 23],
  days: [
    ['Mon', '🌧', 23, 28],
    ['Tue', '⛅', 24, 30],
    ['Wed', '☀️', 25, 33],
    ['Thu', '☀️', 24, 32],
  ],
};
let unit = 'C';

const show = (c) => \`\${unit === 'C' ? c : Math.round((c * 9) / 5 + 32)}°\`;
function render() {
  const { t, sky, hour } = DATA.now;
  $('#now').textContent = show(t);
  $('#text').textContent = sky === 'rain' ? 'Rain' : 'Clear';
  $('#sky').className =
    hour < 6 || hour >= 20 ? 'night' : sky === 'rain' ? 'rain' : '';
  $('#unit').textContent = unit === 'C' ? '°F' : '°C';
}
$('#unit').addEventListener('click', () => {
  unit = unit === 'C' ? 'F' : 'C';
  render();
});
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const DATA = {
  now: { t: 28, sky: 'rain', hour: 15 },
  hours: [26, 28, 28, 27, 25, 24, 23, 23],
  days: [
    ['Mon', '🌧', 23, 28],
    ['Tue', '⛅', 24, 30],
    ['Wed', '☀️', 25, 33],
    ['Thu', '☀️', 24, 32],
  ],
};
let unit = 'C';

const show = (c) => \`\${unit === 'C' ? c : Math.round((c * 9) / 5 + 32)}°\`;
function render() {
  const { t, sky, hour } = DATA.now;
  $('#now').textContent = show(t);
  $('#text').textContent = sky === 'rain' ? 'Rain' : 'Clear';
  $('#sky').className =
    hour < 6 || hour >= 20 ? 'night' : sky === 'rain' ? 'rain' : '';
  $('#unit').textContent = unit === 'C' ? '°F' : '°C';
}
$('#unit').addEventListener('click', () => {
  unit = unit === 'C' ? 'F' : 'C';
  render();
});
render();

const lowest = Math.min(...DATA.days.map((d) => d[2]));
const highest = Math.max(...DATA.days.map((d) => d[3]));
const part = (x) => Math.round((x / (highest - lowest)) * 100);
$('#days').innerHTML = DATA.days
  .map(
    ([day, sign, a, b]) =>
      \`<li><b>\${day}</b><span>\${sign}</span><i style="--l: \${part(a - lowest)}%; --r: \${part(highest - b)}%"></i></li>\`,
  )
  .join('');
const [min, max] = [Math.min(...DATA.hours), Math.max(...DATA.hours)];
const points = DATA.hours.map(
  (t, i) =>
    \`\${10 + i * (280 / (DATA.hours.length - 1))},\${Math.round(80 - ((t - min) / (max - min)) * 70)}\`,
);
$('#curve').innerHTML =
  \`<polyline points="\${points.join(' ')}" fill="none" stroke="white" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>\`;`, test: `return jsx({"do":[["x","[see('#days b'), [...document.querySelectorAll('#days i')].map((i) => [i.style.getPropertyValue('--l'), i.style.getPropertyValue('--r')]), document.querySelector('polyline').getAttribute('points')]"]]},["[[\\"Mon\\", \\"Tue\\", \\"Wed\\", \\"Thu\\"], [[\\"0%\\", \\"50%\\"], [\\"10%\\", \\"30%\\"], [\\"20%\\", \\"0%\\"], [\\"10%\\", \\"10%\\"]], \\"10,38 50,10 90,10 130,24 170,52 210,66 250,80 290,80\\"]"]);` } },
    { en: `**Real data**: \`fetch('https://api.open-meteo.com/v1/forecast?latitude=15.5&longitude=73.8&hourly=temperature_2m')\` gives real weather without a key. The place comes from \`navigator.geolocation.getCurrentPosition(…)\` (the browser asks first). Keep the answer for 30 minutes: the weather does not change faster.`, hi: `**Asli data**: \`fetch('https://api.open-meteo.com/v1/forecast?latitude=15.5&longitude=73.8&hourly=temperature_2m')\` bina key asli mausam deta hai. Jagah \`navigator.geolocation.getCurrentPosition(…)\` se (browser pehle poochhta hai). Jawab 30 minute rakho: mausam isse tez nahi badalta.` },
  ],
};
