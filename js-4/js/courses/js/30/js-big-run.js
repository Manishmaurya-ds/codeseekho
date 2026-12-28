export default {
  id: 'js-big-run',
  title: { en: 'Sport and health (like Strava)', hi: 'Sport aur health (Strava jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`paceText\`. Pace of a run: \`(km, seconds)\` → \`5:30 /km\` (rounded to the second; 60 seconds become the next minute).

- \`paceText(5, 1650)\` → \`"5:30 /km"\`
- \`paceText(3, 1079)\` → \`"6:00 /km"\``, hi: `Function \`paceText\` likho. Daud ki pace: \`(km, seconds)\` → \`5:30 /km\` (second tak round; 60 second agla minute).

- \`paceText(5, 1650)\` → \`"5:30 /km"\`
- \`paceText(3, 1079)\` → \`"6:00 /km"\`` }, starter: `function paceText(km, seconds) {
  
}`, solution: `function paceText(km, seconds) {
  const s = Math.round(seconds / km);
  return \`\${Math.floor(s / 60)}:\${String(s % 60).padStart(2, '0')} /km\`;
}`, test: 'return jsx({"f":"paceText","args":["5, 1650","3, 1079","10, 2999"]},["\\"5:30 /km\\"","\\"6:00 /km\\"","\\"5:00 /km\\""]);' } },
    { exercise: { task: { en: `Write the function \`climb\`. Height metres of a walk: \`heights\` from GPS shake a little. Count only climbs from the last "sure" height once the difference is at least 3 m; the same for going down (then the sure height sinks). Give the sum of all climbs.

- \`climb([100, 101, 100, 104, 103, 110, 105, 107])\` → \`10\`
- \`climb([5, 6, 7, 6])\` → \`0\``, hi: `Function \`climb\` likho. Walk ki oonchai: GPS ke \`heights\` thode hilte hain. Aakhri "pakki" height se 3 m ya zyada farq hone par hi chadhai gino; utarna bhi waise (pakki height neeche). Saari chadhai ka jod.

- \`climb([100, 101, 100, 104, 103, 110, 105, 107])\` → \`10\`
- \`climb([5, 6, 7, 6])\` → \`0\`` }, starter: `function climb(heights) {
  
}`, solution: `function climb(heights) {
  let sure = heights[0];
  let up = 0;
  for (const h of heights) {
    if (Math.abs(h - sure) < 3) continue;
    if (h > sure) up += h - sure;
    sure = h;
  }
  return up;
}`, test: 'return jsx({"f":"climb","args":["[100, 101, 100, 104, 103, 110, 105, 107]","[5, 6, 7, 6]"]},["10","0"]);' } },
    { exercise: { task: { en: `Write the function \`bestKm\`. The fastest kilometre: \`points\` = \`[[metres, seconds], …]\` (sorted, one per full 100 m). Give the shortest time for 1000 m in a row, or 0 if the run is shorter.

- \`bestKm(Array.from({ length: 16 }, (_, i) => [i * 100, i <= 5 ? i * 40 : 200 + (i - 5) * 30]))\` → \`300\`
- \`bestKm([[0, 0], [100, 30]])\` → \`0\``, hi: `Function \`bestKm\` likho. Sabse tez kilometre: \`points\` = \`[[metres, seconds], …]\` (sorted, har poore 100 m par ek). Lagataar 1000 m ka sabse kam time, ya daud chhoti ho toh 0.

- \`bestKm(Array.from({ length: 16 }, (_, i) => [i * 100, i <= 5 ? i * 40 : 200 + (i - 5) * 30]))\` → \`300\`
- \`bestKm([[0, 0], [100, 30]])\` → \`0\`` }, starter: `function bestKm(points) {
  
}`, solution: `function bestKm(points) {
  let best = 0;
  for (let i = 0; i + 10 < points.length; i++) {
    const t = points[i + 10][1] - points[i][1];
    if (!best || t < best) best = t;
  }
  return best;
}`, test: 'return jsx({"f":"bestKm","args":["Array.from({ length: 16 }, (_, i) => [i * 100, i <= 5 ? i * 40 : 200 + (i - 5) * 30])","[[0, 0], [100, 30]]"]},["300","0"]);' } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `metres(i)`: the way up to point `i` (sum of the straight pieces, `Math.hypot`). `#km` `1.99 km`, `#time` `11:00`, `#pace` `5:32 /km` for the whole run.', hi: '**Step 1.** `metres(i)`: point `i` tak ka raasta (seedhe tukdon ka jod, `Math.hypot`). Poori daud ka `#km` `1.99 km`, `#time` `11:00`, `#pace` `5:32 /km`.' }, html: `<style data-cs>
@layer base {
  html { background: #f5f2ea; } body { max-width: 420px; margin: auto; padding: 14px; color: #28241c; font-family: system-ui, sans-serif; } .card { border-radius: 22px; background: white; overflow: hidden; } #way { display: block; width: 100%; background: #dfe8d8; } .row { display: flex; justify-content: space-between; padding: 16px 20px; color: #7d7464; font-size: 14px; } .row b { display: block; color: #28241c; font-size: 22px; } #splits { display: grid; gap: 6px; margin-top: 14px; } #splits div { display: grid; grid-template-columns: 24px 1fr 54px; gap: 10px; align-items: center; } #splits i { height: 20px; border-radius: 0 8px 8px 0; background: linear-gradient(90deg, #d9480f var(--w), transparent 0); } #splits b { text-align: right; font-variant-numeric: tabular-nums; }
}
</style>
<section class="card"><canvas id="way" width="320" height="180"></canvas><div class="row"><span>Distance<b id="km"></b></span><span>Time<b id="time"></b></span><span>Pace<b id="pace"></b></span></div></section><div id="splits"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
// [x, y] in metres, one point every 60 seconds
const RUN = [
  [0, 0],
  [180, 40],
  [350, 130],
  [470, 280],
  [620, 360],
  [800, 340],
  [960, 420],
  [1130, 460],
  [1290, 380],
  [1400, 240],
  [1540, 130],
  [1720, 160],
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// [x, y] in metres, one point every 60 seconds
const RUN = [
  [0, 0],
  [180, 40],
  [350, 130],
  [470, 280],
  [620, 360],
  [800, 340],
  [960, 420],
  [1130, 460],
  [1290, 380],
  [1400, 240],
  [1540, 130],
  [1720, 160],
];

function metres(i) {
  let sum = 0;
  for (let k = 1; k <= i; k++)
    sum += Math.hypot(RUN[k][0] - RUN[k - 1][0], RUN[k][1] - RUN[k - 1][1]);
  return sum;
}
const clock = (s) =>
  \`\${Math.floor(s / 60)}:\${String(Math.round(s) % 60).padStart(2, '0')}\`;
const all = metres(RUN.length - 1);
const seconds = (RUN.length - 1) * 60;
$('#km').textContent = \`\${(all / 1000).toFixed(2)} km\`;
$('#time').textContent = clock(seconds);
$('#pace').textContent = \`\${clock(Math.round(seconds / (all / 1000)))} /km\`;`, test: `return jsx({"do":[["x","[Math.round(metres(1)), Math.round(metres(11)), see('#km'), see('#time'), see('#pace')]"]]},["[184, 1991, \\"1.99 km\\", \\"11:00\\", \\"5:32 /km\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** Draw the way into `#way`: fit it with 20 px of border (the same scale for x and y, y upwards), a line 5 px wide in `#d9480f`, a green start point (radius 7, `#2f9e44`). `#splits`: for each 500 m `<div><span>1</span><i style="--w: 80%"></i><b>2:38</b></div>`: the time for it (the time inside of a piece in proportion), the bar in percent of the slowest (rounded).', hi: '**Step 2.** Raasta `#way` mein draw: 20 px border ke saath fit (x aur y ka same scale, y upar), 5 px chaudi line `#d9480f`, hara start point (radius 7, `#2f9e44`). `#splits`: har 500 m ka `<div><span>1</span><i style="--w: 80%"></i><b>2:38</b></div>`: uska time (tukde ke andar hisse se), bar sabse slow ke percent mein (round).' }, html: `<style data-cs>
@layer base {
  html { background: #f5f2ea; } body { max-width: 420px; margin: auto; padding: 14px; color: #28241c; font-family: system-ui, sans-serif; } .card { border-radius: 22px; background: white; overflow: hidden; } #way { display: block; width: 100%; background: #dfe8d8; } .row { display: flex; justify-content: space-between; padding: 16px 20px; color: #7d7464; font-size: 14px; } .row b { display: block; color: #28241c; font-size: 22px; } #splits { display: grid; gap: 6px; margin-top: 14px; } #splits div { display: grid; grid-template-columns: 24px 1fr 54px; gap: 10px; align-items: center; } #splits i { height: 20px; border-radius: 0 8px 8px 0; background: linear-gradient(90deg, #d9480f var(--w), transparent 0); } #splits b { text-align: right; font-variant-numeric: tabular-nums; }
}
</style>
<section class="card"><canvas id="way" width="320" height="180"></canvas><div class="row"><span>Distance<b id="km"></b></span><span>Time<b id="time"></b></span><span>Pace<b id="pace"></b></span></div></section><div id="splits"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
// [x, y] in metres, one point every 60 seconds
const RUN = [
  [0, 0],
  [180, 40],
  [350, 130],
  [470, 280],
  [620, 360],
  [800, 340],
  [960, 420],
  [1130, 460],
  [1290, 380],
  [1400, 240],
  [1540, 130],
  [1720, 160],
];

function metres(i) {
  let sum = 0;
  for (let k = 1; k <= i; k++)
    sum += Math.hypot(RUN[k][0] - RUN[k - 1][0], RUN[k][1] - RUN[k - 1][1]);
  return sum;
}
const clock = (s) =>
  \`\${Math.floor(s / 60)}:\${String(Math.round(s) % 60).padStart(2, '0')}\`;
const all = metres(RUN.length - 1);
const seconds = (RUN.length - 1) * 60;
$('#km').textContent = \`\${(all / 1000).toFixed(2)} km\`;
$('#time').textContent = clock(seconds);
$('#pace').textContent = \`\${clock(Math.round(seconds / (all / 1000)))} /km\`;

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
// [x, y] in metres, one point every 60 seconds
const RUN = [
  [0, 0],
  [180, 40],
  [350, 130],
  [470, 280],
  [620, 360],
  [800, 340],
  [960, 420],
  [1130, 460],
  [1290, 380],
  [1400, 240],
  [1540, 130],
  [1720, 160],
];

function metres(i) {
  let sum = 0;
  for (let k = 1; k <= i; k++)
    sum += Math.hypot(RUN[k][0] - RUN[k - 1][0], RUN[k][1] - RUN[k - 1][1]);
  return sum;
}
const clock = (s) =>
  \`\${Math.floor(s / 60)}:\${String(Math.round(s) % 60).padStart(2, '0')}\`;
const all = metres(RUN.length - 1);
const seconds = (RUN.length - 1) * 60;
$('#km').textContent = \`\${(all / 1000).toFixed(2)} km\`;
$('#time').textContent = clock(seconds);
$('#pace').textContent = \`\${clock(Math.round(seconds / (all / 1000)))} /km\`;

const c = $('#way').getContext('2d');
const xs = RUN.map((p) => p[0]);
const ys = RUN.map((p) => p[1]);
const k = Math.min(
  280 / (Math.max(...xs) - Math.min(...xs)),
  140 / (Math.max(...ys) - Math.min(...ys)),
);
const at = ([x, y]) => [
  20 + (x - Math.min(...xs)) * k,
  160 - (y - Math.min(...ys)) * k,
];
c.strokeStyle = '#d9480f';
c.lineWidth = 5;
c.lineJoin = 'round';
c.beginPath();
for (const p of RUN) c.lineTo(...at(p));
c.stroke();
c.fillStyle = '#2f9e44';
c.beginPath();
c.arc(...at(RUN[0]), 7, 0, 7);
c.fill();
function timeAt(m) {
  const i = RUN.findIndex((_, n) => metres(n) >= m);
  const [a, b] = [metres(i - 1), metres(i)];
  return (i - 1 + (m - a) / (b - a)) * 60;
}
const splits = [];
for (let m = 500; m <= all; m += 500)
  splits.push(timeAt(m) - (m > 500 ? timeAt(m - 500) : 0));
const slow = Math.max(...splits);
$('#splits').innerHTML = splits
  .map(
    (s, i) =>
      \`<div><span>\${i + 1}</span><i style="--w: \${Math.round((s / slow) * 100)}%"></i><b>\${clock(Math.round(s))}</b></div>\`,
  )
  .join('');`, test: `return jsx({"do":[["x","[see('#splits b'), [...document.querySelectorAll('#splits i')].map((i) => i.style.getPropertyValue('--w'))]"],["x","(() => { const d = document.querySelector('#way').getContext('2d'); const p = [...d.getImageData(20, 160, 1, 1).data]; let n = 0; const all = d.getImageData(0, 0, 320, 180).data; for (let i = 3; i < all.length; i += 4) if (all[i] > 200) n++; return [p.slice(0, 3), n > 900]; })()"]]},["[[\\"2:38\\", \\"2:48\\", \\"2:49\\"], [\\"94%\\", \\"99%\\", \\"100%\\"]]","[[47, 158, 68], true]"]);` } },
  ],
};
