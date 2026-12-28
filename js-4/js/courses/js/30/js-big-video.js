export default {
  id: 'js-big-video',
  title: { en: 'A video platform (like YouTube)', hi: 'Video platform (YouTube jaisa)' },
  blocks: [
    { en: 'The video itself is only a `<video>` element. The work is everything around it: controls of your own, chapters, "continue at 4:32", which quality fits the network, what is shown next. The pictures are our own film (10 seconds).', hi: 'Video khud sirf ek `<video>` element hai. Kaam uske aas-paas: apne controls, chapters, "continue at 4:32", network ke hisaab se quality, aage kya dikhe. Film hamari apni hai (10 seconds).' },
    { exercise: { task: { en: `Write the function \`viewsText\`. \`1 view\`, \`950 views\`, \`1.2K views\`, \`15K views\` (from 10K no digit), \`3.4M views\`, always rounded down.

- \`viewsText(1)\` → \`"1 view"\`
- \`viewsText(950)\` → \`"950 views"\``, hi: `Function \`viewsText\` likho. \`1 view\`, \`950 views\`, \`1.2K views\`, \`15K views\` (10K se digit nahi), \`3.4M views\`, hamesha neeche round.

- \`viewsText(1)\` → \`"1 view"\`
- \`viewsText(950)\` → \`"950 views"\`` }, starter: `function viewsText(n) {
  
}`, solution: `function viewsText(n) {
  if (n < 1000) return \`\${n} view\${n === 1 ? '' : 's'}\`;
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  const x = n / size;
  return \`\${x < 10 ? Math.floor(x * 10) / 10 : Math.floor(x)}\${sign} views\`;
}`, test: 'return jsx({"f":"viewsText","args":["1","950","1290","15800","3490000"]},["\\"1 view\\"","\\"950 views\\"","\\"1.2K views\\"","\\"15K views\\"","\\"3.4M views\\""]);' } },
    { exercise: { task: { en: `Write the function \`timeLinks\`. In comments times become links. Give all times of a text in seconds: \`0:45\`, \`12:03\`, \`1:02:03\`.

- \`timeLinks('Best part 0:45, again at 12:03!')\` → \`[45, 723]\`
- \`timeLinks('see 1:02:03')\` → \`[3723]\``, hi: `Function \`timeLinks\` likho. Comments mein times links bante hain. Text ke saare times seconds mein: \`0:45\`, \`12:03\`, \`1:02:03\`.

- \`timeLinks('Best part 0:45, again at 12:03!')\` → \`[45, 723]\`
- \`timeLinks('see 1:02:03')\` → \`[3723]\`` }, starter: `function timeLinks(text) {
  
}`, solution: `function timeLinks(text) {
  return (text.match(/\\b(?:\\d+:)?\\d{1,2}:\\d{2}\\b/g) ?? []).map((t) =>
    t.split(':').reduce((s, x) => s * 60 + Number(x), 0),
  );
}`, test: `return jsx({"f":"timeLinks","args":["'Best part 0:45, again at 12:03!'","'see 1:02:03'","'no time 5'"]},["[45, 723]","[3723]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`heatPeaks\`. Which part is watched again most? \`watched\` is a list of \`[from, to]\` seconds, \`length\` the length. Give the second that was watched most often (equal: the first).

- \`heatPeaks([[0, 5], [3, 8], [4, 6]], 10)\` → \`4\`
- \`heatPeaks([[2, 4]], 6)\` → \`2\``, hi: `Function \`heatPeaks\` likho. Kaunsa hissa sabse zyada dobara dekha? \`watched\` \`[from, to]\` seconds ki list, \`length\` lambai. Sabse zyada dekha second do (barabar: pehla).

- \`heatPeaks([[0, 5], [3, 8], [4, 6]], 10)\` → \`4\`
- \`heatPeaks([[2, 4]], 6)\` → \`2\`` }, starter: `function heatPeaks(watched, length) {
  
}`, solution: `function heatPeaks(watched, length) {
  const n = Array(length).fill(0);
  for (const [a, b] of watched) for (let s = a; s < b; s++) n[s]++;
  return n.indexOf(Math.max(...n));
}`, test: 'return jsx({"f":"heatPeaks","args":["[[0, 5], [3, 8], [4, 6]], 10","[[2, 4]], 6"]},["4","2"]);' } },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** `time(s)`: `0:07`, `12:05`, `1:02:03`. `status()` writes `0:00 / 0:12` into `#time` (unknown length: `0:00`) and sets the width of `#done` in percent (one digit at most: `Math.round(x * 10) / 10`). It runs with `timeupdate` and `loadedmetadata`.', hi: '**Step 1.** `time(s)`: `0:07`, `12:05`, `1:02:03`. `status()` `#time` mein `0:00 / 0:12` likhe (lambai pata nahi: `0:00`), `#done` ki width percent mein (max ek digit: `Math.round(x * 10) / 10`). `timeupdate` aur `loadedmetadata` par chale.' }, html: `<style data-cs>
@layer base {
  html { background: #0f1012; } body { max-width: 460px; margin: auto; padding: 0 0 20px; color: #f1f1ee; font-family: system-ui, sans-serif; }
  #box { position: relative; background: black; } #v { display: block; width: 100%; aspect-ratio: 16 / 9; } #bar { position: relative; height: 8px; background: #3a3c42; cursor: pointer; } #bar i { position: absolute; inset: 0 auto 0 0; width: 0; } #buffer { background: #6d7079; } #done { background: #17c3a2; }
  .keys { display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: #17181c; } .keys button { min-width: 42px; height: 40px; border: 0; border-radius: 10px; background: #26282e; color: white; font: inherit; } .keys span { flex: 1; font-variant-numeric: tabular-nums; color: #b9bcc4; }
  h2 { margin: 16px 16px 4px; font-size: 20px; } #meta { margin: 0 16px 14px; color: #9a9da6; } #chapters { display: grid; gap: 6px; margin: 0 16px; } #chapters button { display: flex; justify-content: space-between; padding: 12px 14px; border: 0; border-radius: 12px; background: #1d1f24; color: inherit; font: inherit; } #chapters .on { background: #17c3a2; color: #06281f; font-weight: 700; }
}
</style>
<div id="box"><video id="v" src="media/walk.mp4" preload="metadata" playsinline></video><div id="bar"><i id="buffer"></i><i id="done"></i></div><div class="keys"><button id="play" aria-label="Play">▶</button><span id="time">0:00</span><button id="speed">1×</button><button id="full" aria-label="Full screen">⛶</button></div></div>
<h2>A walk through the hills</h2><p id="meta"></p>
<div id="chapters"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const v = $('#v');
const CHAPTERS = [
  [0, 'The start'],
  [4, 'Uphill'],
  [9, 'The view'],
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const v = $('#v');
const CHAPTERS = [
  [0, 'The start'],
  [4, 'Uphill'],
  [9, 'The view'],
];

function time(s) {
  const t = Math.floor(s);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const two = (n) => String(n).padStart(2, '0');
  return h ? \`\${h}:\${two(m)}:\${two(t % 60)}\` : \`\${m}:\${two(t % 60)}\`;
}
function status() {
  const length = v.duration || 0;
  $('#time').textContent = length
    ? \`\${time(v.currentTime)} / \${time(length)}\`
    : time(0);
  $('#done').style.width =
    \`\${length ? Math.round((v.currentTime / length) * 1000) / 10 : 0}%\`;
}
v.addEventListener('timeupdate', status);
v.addEventListener('loadedmetadata', status);`, test: `return jsx({"do":[["x","[time(7.9), time(725), time(3723)]"],["x","(() => { Object.defineProperty(v, 'duration', { value: 12, configurable: true }); Object.defineProperty(v, 'currentTime', { value: 3, writable: true, configurable: true }); v.dispatchEvent(new Event('timeupdate')); return [see('#time'), document.querySelector('#done').style.width]; })()"]]},["[\\"0:07\\", \\"12:05\\", \\"1:02:03\\"]","[\\"0:03 / 0:12\\", \\"25%\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#play` starts and stops; the sign follows the video (`play` → `❚❚`, `pause` → `▶`), not the click. `#speed` goes round `1×`, `1.5×`, `2×`, `0.5×` and sets `playbackRate`. A click on `#bar` jumps to this place (`offsetX / offsetWidth`).', hi: '**Step 2.** `#play` chalaye, roke; sign video ke hisaab se (`play` → `❚❚`, `pause` → `▶`), click se nahi. `#speed` ghoome `1×`, `1.5×`, `2×`, `0.5×` aur `playbackRate` set kare. `#bar` par click us jagah jaaye (`offsetX / offsetWidth`).' }, html: `<style data-cs>
@layer base {
  html { background: #0f1012; } body { max-width: 460px; margin: auto; padding: 0 0 20px; color: #f1f1ee; font-family: system-ui, sans-serif; }
  #box { position: relative; background: black; } #v { display: block; width: 100%; aspect-ratio: 16 / 9; } #bar { position: relative; height: 8px; background: #3a3c42; cursor: pointer; } #bar i { position: absolute; inset: 0 auto 0 0; width: 0; } #buffer { background: #6d7079; } #done { background: #17c3a2; }
  .keys { display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: #17181c; } .keys button { min-width: 42px; height: 40px; border: 0; border-radius: 10px; background: #26282e; color: white; font: inherit; } .keys span { flex: 1; font-variant-numeric: tabular-nums; color: #b9bcc4; }
  h2 { margin: 16px 16px 4px; font-size: 20px; } #meta { margin: 0 16px 14px; color: #9a9da6; } #chapters { display: grid; gap: 6px; margin: 0 16px; } #chapters button { display: flex; justify-content: space-between; padding: 12px 14px; border: 0; border-radius: 12px; background: #1d1f24; color: inherit; font: inherit; } #chapters .on { background: #17c3a2; color: #06281f; font-weight: 700; }
}
</style>
<div id="box"><video id="v" src="media/walk.mp4" preload="metadata" playsinline></video><div id="bar"><i id="buffer"></i><i id="done"></i></div><div class="keys"><button id="play" aria-label="Play">▶</button><span id="time">0:00</span><button id="speed">1×</button><button id="full" aria-label="Full screen">⛶</button></div></div>
<h2>A walk through the hills</h2><p id="meta"></p>
<div id="chapters"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const v = $('#v');
const CHAPTERS = [
  [0, 'The start'],
  [4, 'Uphill'],
  [9, 'The view'],
];

function time(s) {
  const t = Math.floor(s);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const two = (n) => String(n).padStart(2, '0');
  return h ? \`\${h}:\${two(m)}:\${two(t % 60)}\` : \`\${m}:\${two(t % 60)}\`;
}
function status() {
  const length = v.duration || 0;
  $('#time').textContent = length
    ? \`\${time(v.currentTime)} / \${time(length)}\`
    : time(0);
  $('#done').style.width =
    \`\${length ? Math.round((v.currentTime / length) * 1000) / 10 : 0}%\`;
}
v.addEventListener('timeupdate', status);
v.addEventListener('loadedmetadata', status);

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const v = $('#v');
const CHAPTERS = [
  [0, 'The start'],
  [4, 'Uphill'],
  [9, 'The view'],
];

function time(s) {
  const t = Math.floor(s);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const two = (n) => String(n).padStart(2, '0');
  return h ? \`\${h}:\${two(m)}:\${two(t % 60)}\` : \`\${m}:\${two(t % 60)}\`;
}
function status() {
  const length = v.duration || 0;
  $('#time').textContent = length
    ? \`\${time(v.currentTime)} / \${time(length)}\`
    : time(0);
  $('#done').style.width =
    \`\${length ? Math.round((v.currentTime / length) * 1000) / 10 : 0}%\`;
}
v.addEventListener('timeupdate', status);
v.addEventListener('loadedmetadata', status);

$('#play').addEventListener('click', () =>
  v.paused ? v.play() : v.pause(),
);
v.addEventListener('play', () => ($('#play').textContent = '❚❚'));
v.addEventListener('pause', () => ($('#play').textContent = '▶'));
const SPEEDS = [1, 1.5, 2, 0.5];
$('#speed').addEventListener('click', () => {
  v.playbackRate = SPEEDS[(SPEEDS.indexOf(v.playbackRate) + 1) % 4];
  $('#speed').textContent = \`\${v.playbackRate}×\`;
});
$('#bar').addEventListener('click', (event) => {
  v.currentTime = (event.offsetX / $('#bar').offsetWidth) * v.duration;
});`, test: `return jsx({"do":[["x","(() => { let calls = []; v.play = () => { calls.push('play'); v.dispatchEvent(new Event('play')); return Promise.resolve(); }; document.querySelector('#play').click(); return [calls, see('#play')]; })()"],["x","(() => { v.dispatchEvent(new Event('pause')); return see('#play'); })()"],["click","#speed"],["click","#speed"],["x","[v.playbackRate, see('#speed')]"],["x","(() => { Object.defineProperty(v, 'duration', { value: 12, configurable: true }); Object.defineProperty(v, 'currentTime', { value: 0, writable: true, configurable: true }); const b = document.querySelector('#bar'); const r = b.getBoundingClientRect(); b.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + 2 })); return Math.round(v.currentTime); })()"]]},["[[\\"play\\"], \\"❚❚\\"]","\\"▶\\"","[2, \\"2×\\"]","6"]);` } },
    { exercise: { task: { en: '**Step 3.** **Chapters.** A button `<button><span>Uphill</span><span>0:04</span></button>` per chapter; a click jumps there. With each `timeupdate` the chapter that is running has the class `on`.', hi: '**Step 3.** **Chapters.** Har chapter ka button `<button><span>Uphill</span><span>0:04</span></button>`; click wahan jaaye. Har `timeupdate` par chalte chapter par class `on`.' }, html: `<style data-cs>
@layer base {
  html { background: #0f1012; } body { max-width: 460px; margin: auto; padding: 0 0 20px; color: #f1f1ee; font-family: system-ui, sans-serif; }
  #box { position: relative; background: black; } #v { display: block; width: 100%; aspect-ratio: 16 / 9; } #bar { position: relative; height: 8px; background: #3a3c42; cursor: pointer; } #bar i { position: absolute; inset: 0 auto 0 0; width: 0; } #buffer { background: #6d7079; } #done { background: #17c3a2; }
  .keys { display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: #17181c; } .keys button { min-width: 42px; height: 40px; border: 0; border-radius: 10px; background: #26282e; color: white; font: inherit; } .keys span { flex: 1; font-variant-numeric: tabular-nums; color: #b9bcc4; }
  h2 { margin: 16px 16px 4px; font-size: 20px; } #meta { margin: 0 16px 14px; color: #9a9da6; } #chapters { display: grid; gap: 6px; margin: 0 16px; } #chapters button { display: flex; justify-content: space-between; padding: 12px 14px; border: 0; border-radius: 12px; background: #1d1f24; color: inherit; font: inherit; } #chapters .on { background: #17c3a2; color: #06281f; font-weight: 700; }
}
</style>
<div id="box"><video id="v" src="media/walk.mp4" preload="metadata" playsinline></video><div id="bar"><i id="buffer"></i><i id="done"></i></div><div class="keys"><button id="play" aria-label="Play">▶</button><span id="time">0:00</span><button id="speed">1×</button><button id="full" aria-label="Full screen">⛶</button></div></div>
<h2>A walk through the hills</h2><p id="meta"></p>
<div id="chapters"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const v = $('#v');
const CHAPTERS = [
  [0, 'The start'],
  [4, 'Uphill'],
  [9, 'The view'],
];

function time(s) {
  const t = Math.floor(s);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const two = (n) => String(n).padStart(2, '0');
  return h ? \`\${h}:\${two(m)}:\${two(t % 60)}\` : \`\${m}:\${two(t % 60)}\`;
}
function status() {
  const length = v.duration || 0;
  $('#time').textContent = length
    ? \`\${time(v.currentTime)} / \${time(length)}\`
    : time(0);
  $('#done').style.width =
    \`\${length ? Math.round((v.currentTime / length) * 1000) / 10 : 0}%\`;
}
v.addEventListener('timeupdate', status);
v.addEventListener('loadedmetadata', status);

$('#play').addEventListener('click', () =>
  v.paused ? v.play() : v.pause(),
);
v.addEventListener('play', () => ($('#play').textContent = '❚❚'));
v.addEventListener('pause', () => ($('#play').textContent = '▶'));
const SPEEDS = [1, 1.5, 2, 0.5];
$('#speed').addEventListener('click', () => {
  v.playbackRate = SPEEDS[(SPEEDS.indexOf(v.playbackRate) + 1) % 4];
  $('#speed').textContent = \`\${v.playbackRate}×\`;
});
$('#bar').addEventListener('click', (event) => {
  v.currentTime = (event.offsetX / $('#bar').offsetWidth) * v.duration;
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const v = $('#v');
const CHAPTERS = [
  [0, 'The start'],
  [4, 'Uphill'],
  [9, 'The view'],
];

function time(s) {
  const t = Math.floor(s);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const two = (n) => String(n).padStart(2, '0');
  return h ? \`\${h}:\${two(m)}:\${two(t % 60)}\` : \`\${m}:\${two(t % 60)}\`;
}
function status() {
  const length = v.duration || 0;
  $('#time').textContent = length
    ? \`\${time(v.currentTime)} / \${time(length)}\`
    : time(0);
  $('#done').style.width =
    \`\${length ? Math.round((v.currentTime / length) * 1000) / 10 : 0}%\`;
}
v.addEventListener('timeupdate', status);
v.addEventListener('loadedmetadata', status);

$('#play').addEventListener('click', () =>
  v.paused ? v.play() : v.pause(),
);
v.addEventListener('play', () => ($('#play').textContent = '❚❚'));
v.addEventListener('pause', () => ($('#play').textContent = '▶'));
const SPEEDS = [1, 1.5, 2, 0.5];
$('#speed').addEventListener('click', () => {
  v.playbackRate = SPEEDS[(SPEEDS.indexOf(v.playbackRate) + 1) % 4];
  $('#speed').textContent = \`\${v.playbackRate}×\`;
});
$('#bar').addEventListener('click', (event) => {
  v.currentTime = (event.offsetX / $('#bar').offsetWidth) * v.duration;
});

$('#chapters').innerHTML = CHAPTERS.map(
  ([s, name]) =>
    \`<button><span>\${name}</span><span>\${time(s)}</span></button>\`,
).join('');
[...$('#chapters').children].forEach((b, i) =>
  b.addEventListener('click', () => (v.currentTime = CHAPTERS[i][0])),
);
function chapter() {
  const now = CHAPTERS.findLastIndex(([s]) => s <= v.currentTime);
  [...$('#chapters').children].forEach((b, i) =>
    b.classList.toggle('on', i === now),
  );
}
v.addEventListener('timeupdate', chapter);
chapter();`, test: `return jsx({"do":[["x","see('#chapters button')"],["x","(() => { Object.defineProperty(v, 'currentTime', { value: 0, writable: true, configurable: true }); const r = []; for (const t of [3.9, 4, 11]) { v.currentTime = t; v.dispatchEvent(new Event('timeupdate')); r.push(see('#chapters .on')); } document.querySelector('#chapters button').click(); return [...r, v.currentTime]; })()"]]},["[\\"The start 0:00\\", \\"Uphill 0:04\\", \\"The view 0:09\\"]","[\\"The start 0:00\\", \\"Uphill 0:04\\", \\"The view 0:09\\", 0]"]);` } },
    { exercise: { task: { en: '**Step 4.** **Continue.** While watching, `localStorage` keeps the place under `at:walk` (rounded down, only if a new second begins; at more than 95 % of the length it is deleted). `resume()` jumps there; it runs with `loadedmetadata`. Keys: space or `k` = play, `ArrowRight`/`ArrowLeft` = 5 seconds, `m` = mute.', hi: '**Step 4.** **Continue.** Dekhte waqt `localStorage` jagah `at:walk` ke neeche rakhe (neeche round, sirf naye second par; lambai ke 95 % se aage delete). `resume()` wahan jaaye; `loadedmetadata` par chale. Keys: space ya `k` = play, `ArrowRight`/`ArrowLeft` = 5 seconds, `m` = mute.' }, html: `<style data-cs>
@layer base {
  html { background: #0f1012; } body { max-width: 460px; margin: auto; padding: 0 0 20px; color: #f1f1ee; font-family: system-ui, sans-serif; }
  #box { position: relative; background: black; } #v { display: block; width: 100%; aspect-ratio: 16 / 9; } #bar { position: relative; height: 8px; background: #3a3c42; cursor: pointer; } #bar i { position: absolute; inset: 0 auto 0 0; width: 0; } #buffer { background: #6d7079; } #done { background: #17c3a2; }
  .keys { display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: #17181c; } .keys button { min-width: 42px; height: 40px; border: 0; border-radius: 10px; background: #26282e; color: white; font: inherit; } .keys span { flex: 1; font-variant-numeric: tabular-nums; color: #b9bcc4; }
  h2 { margin: 16px 16px 4px; font-size: 20px; } #meta { margin: 0 16px 14px; color: #9a9da6; } #chapters { display: grid; gap: 6px; margin: 0 16px; } #chapters button { display: flex; justify-content: space-between; padding: 12px 14px; border: 0; border-radius: 12px; background: #1d1f24; color: inherit; font: inherit; } #chapters .on { background: #17c3a2; color: #06281f; font-weight: 700; }
}
</style>
<div id="box"><video id="v" src="media/walk.mp4" preload="metadata" playsinline></video><div id="bar"><i id="buffer"></i><i id="done"></i></div><div class="keys"><button id="play" aria-label="Play">▶</button><span id="time">0:00</span><button id="speed">1×</button><button id="full" aria-label="Full screen">⛶</button></div></div>
<h2>A walk through the hills</h2><p id="meta"></p>
<div id="chapters"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const v = $('#v');
const CHAPTERS = [
  [0, 'The start'],
  [4, 'Uphill'],
  [9, 'The view'],
];

function time(s) {
  const t = Math.floor(s);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const two = (n) => String(n).padStart(2, '0');
  return h ? \`\${h}:\${two(m)}:\${two(t % 60)}\` : \`\${m}:\${two(t % 60)}\`;
}
function status() {
  const length = v.duration || 0;
  $('#time').textContent = length
    ? \`\${time(v.currentTime)} / \${time(length)}\`
    : time(0);
  $('#done').style.width =
    \`\${length ? Math.round((v.currentTime / length) * 1000) / 10 : 0}%\`;
}
v.addEventListener('timeupdate', status);
v.addEventListener('loadedmetadata', status);

$('#play').addEventListener('click', () =>
  v.paused ? v.play() : v.pause(),
);
v.addEventListener('play', () => ($('#play').textContent = '❚❚'));
v.addEventListener('pause', () => ($('#play').textContent = '▶'));
const SPEEDS = [1, 1.5, 2, 0.5];
$('#speed').addEventListener('click', () => {
  v.playbackRate = SPEEDS[(SPEEDS.indexOf(v.playbackRate) + 1) % 4];
  $('#speed').textContent = \`\${v.playbackRate}×\`;
});
$('#bar').addEventListener('click', (event) => {
  v.currentTime = (event.offsetX / $('#bar').offsetWidth) * v.duration;
});

$('#chapters').innerHTML = CHAPTERS.map(
  ([s, name]) =>
    \`<button><span>\${name}</span><span>\${time(s)}</span></button>\`,
).join('');
[...$('#chapters').children].forEach((b, i) =>
  b.addEventListener('click', () => (v.currentTime = CHAPTERS[i][0])),
);
function chapter() {
  const now = CHAPTERS.findLastIndex(([s]) => s <= v.currentTime);
  [...$('#chapters').children].forEach((b, i) =>
    b.classList.toggle('on', i === now),
  );
}
v.addEventListener('timeupdate', chapter);
chapter();

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const v = $('#v');
const CHAPTERS = [
  [0, 'The start'],
  [4, 'Uphill'],
  [9, 'The view'],
];

function time(s) {
  const t = Math.floor(s);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const two = (n) => String(n).padStart(2, '0');
  return h ? \`\${h}:\${two(m)}:\${two(t % 60)}\` : \`\${m}:\${two(t % 60)}\`;
}
function status() {
  const length = v.duration || 0;
  $('#time').textContent = length
    ? \`\${time(v.currentTime)} / \${time(length)}\`
    : time(0);
  $('#done').style.width =
    \`\${length ? Math.round((v.currentTime / length) * 1000) / 10 : 0}%\`;
}
v.addEventListener('timeupdate', status);
v.addEventListener('loadedmetadata', status);

$('#play').addEventListener('click', () =>
  v.paused ? v.play() : v.pause(),
);
v.addEventListener('play', () => ($('#play').textContent = '❚❚'));
v.addEventListener('pause', () => ($('#play').textContent = '▶'));
const SPEEDS = [1, 1.5, 2, 0.5];
$('#speed').addEventListener('click', () => {
  v.playbackRate = SPEEDS[(SPEEDS.indexOf(v.playbackRate) + 1) % 4];
  $('#speed').textContent = \`\${v.playbackRate}×\`;
});
$('#bar').addEventListener('click', (event) => {
  v.currentTime = (event.offsetX / $('#bar').offsetWidth) * v.duration;
});

$('#chapters').innerHTML = CHAPTERS.map(
  ([s, name]) =>
    \`<button><span>\${name}</span><span>\${time(s)}</span></button>\`,
).join('');
[...$('#chapters').children].forEach((b, i) =>
  b.addEventListener('click', () => (v.currentTime = CHAPTERS[i][0])),
);
function chapter() {
  const now = CHAPTERS.findLastIndex(([s]) => s <= v.currentTime);
  [...$('#chapters').children].forEach((b, i) =>
    b.classList.toggle('on', i === now),
  );
}
v.addEventListener('timeupdate', chapter);
chapter();

v.addEventListener('timeupdate', () => {
  const s = Math.floor(v.currentTime);
  if (v.currentTime > v.duration * 0.95) localStorage.removeItem('at:walk');
  else if (String(s) !== localStorage.getItem('at:walk'))
    localStorage.setItem('at:walk', s);
});
function resume() {
  v.currentTime = Number(localStorage.getItem('at:walk')) || 0;
}
v.addEventListener('loadedmetadata', resume);
document.addEventListener('keydown', (event) => {
  const act = {
    ' ': () => $('#play').click(),
    k: () => $('#play').click(),
    ArrowRight: () => (v.currentTime += 5),
    ArrowLeft: () => (v.currentTime = Math.max(0, v.currentTime - 5)),
    m: () => (v.muted = !v.muted),
  }[event.key];
  if (!act) return;
  event.preventDefault();
  act();
});`, test: `return jsx({"do":[["x","(() => { Object.defineProperty(v, 'duration', { value: 100, configurable: true }); Object.defineProperty(v, 'currentTime', { value: 0, writable: true, configurable: true }); const go = (t) => { v.currentTime = t; v.dispatchEvent(new Event('timeupdate')); return localStorage.getItem('at:walk') ?? 'gone'; }; const a = [go(42.7), go(97)]; localStorage.setItem('at:walk', '30'); resume(); return [...a, v.currentTime]; })()"],["key","page","ArrowRight"],["key","page","ArrowLeft"],["key","page","ArrowLeft"],["key","page","m"],["x","[v.currentTime, v.muted]"]]},["[\\"42\\", \\"gone\\", 30]","[25, true]"]);` } },
    { en: '**How the big ones do it.** After the upload a queue makes many versions of each video (144p … 4K), cut into pieces of 2–6 seconds (**HLS**, **DASH**). The player measures the network and takes the fitting quality for each piece. The pieces lie on a **CDN** near you. The number of views is counted in batches, not for each view.', hi: '**Bade kaise karte hain.** Upload ke baad queue har video ke kai versions banati hai (144p … 4K), 2–6 second ke tukdon mein (**HLS**, **DASH**). Player network naapta hai aur har tukde ki sahi quality leta hai. Tukde tumhare paas **CDN** par. Views batches mein gine jaate hain.' },
    { exercise: { task: { en: `Write the function \`nextVideos\`. What comes next? \`video\` and \`all\` are \`{ id, by, tags, views }\`. Points: 3 per common tag, 2 for the same author, \`log10(views)\` in addition. Give the ids of the best two others.

- \`nextVideos({ id: 1, by: 'a', tags: [], views: 1 }, [{ id: 1, by: 'a', tags: [], views: 1 }])\` → \`[]\``, hi: `Function \`nextVideos\` likho. Aage kya? \`video\` aur \`all\` \`{ id, by, tags, views }\`. Points: har common tag 3, same author 2, plus \`log10(views)\`. Baaki mein se best do ki ids.

- \`nextVideos({ id: 1, by: 'a', tags: [], views: 1 }, [{ id: 1, by: 'a', tags: [], views: 1 }])\` → \`[]\`` }, starter: `function nextVideos(video, all) {
  
}`, solution: `function nextVideos(video, all) {
  const points = (x) =>
    3 * x.tags.filter((t) => video.tags.includes(t)).length +
    (x.by === video.by ? 2 : 0) +
    Math.log10(x.views);
  return all
    .filter((x) => x.id !== video.id)
    .sort((a, b) => points(b) - points(a))
    .slice(0, 2)
    .map((x) => x.id);
}`, test: `return jsx({"f":"nextVideos","args":["{ id: 1, by: 'a', tags: ['hills', 'walk'], views: 10 }, [{ id: 2, by: 'b', tags: ['hills', 'walk'], views: 10 }, { id: 3, by: 'a', tags: [], views: 100000 }, { id: 4, by: 'c', tags: ['cat'], views: 1000 }]","{ id: 1, by: 'a', tags: [], views: 1 }, [{ id: 1, by: 'a', tags: [], views: 1 }]"]},["[2, 3]","[]"]);` } },
  ],
};
