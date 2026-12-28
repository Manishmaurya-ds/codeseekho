export default {
  id: 'js-big-studio',
  title: { en: 'Photo network: post a photo with filters', hi: 'Photo network: filter ke saath photo post' },
  blocks: [
    { en: 'Before a photo is sent, it is made smaller and prettier **in the browser**. That saves data, time and money: a phone photo has 5 MB, the network needs 200 KB.', hi: 'Photo bhejne se pehle **browser mein** chhoti aur sundar hoti hai. Data, time, paisa bachta hai: phone photo 5 MB, network ko 200 KB chahiye.' },
    { exercise: { task: { en: `Write the function \`fitInto\`. Make a picture of \`w × h\` fit into a square of \`max\` pixels (keep the shape, whole numbers, never make it bigger): \`[w, h]\`.

- \`fitInto(4000, 3000, 1080)\` → \`[1080, 810]\`
- \`fitInto(900, 1600, 1080)\` → \`[608, 1080]\``, hi: `Function \`fitInto\` likho. \`w × h\` photo ko \`max\` pixels ke square mein fit karo (shape wahi, poore numbers, badi kabhi nahi): \`[w, h]\`.

- \`fitInto(4000, 3000, 1080)\` → \`[1080, 810]\`
- \`fitInto(900, 1600, 1080)\` → \`[608, 1080]\`` }, starter: `function fitInto(w, h, max) {
  
}`, solution: `function fitInto(w, h, max) {
  const k = Math.min(1, max / Math.max(w, h));
  return [Math.round(w * k), Math.round(h * k)];
}`, test: 'return jsx({"f":"fitInto","args":["4000, 3000, 1080","900, 1600, 1080","300, 200, 1080"]},["[1080, 810]","[608, 1080]","[300, 200]"]);' } },
    { exercise: { task: { en: `Write the function \`cropSquare\`. The biggest square out of the middle of a picture: \`{ x, y, size }\` (whole numbers, rounded down).

- \`cropSquare(4000, 3000)\` → \`{ x: 500, y: 0, size: 3000 }\`
- \`cropSquare(1080, 1921)\` → \`{ x: 0, y: 420, size: 1080 }\``, hi: `Function \`cropSquare\` likho. Photo ke beech se sabse bada square: \`{ x, y, size }\` (poore numbers, neeche round).

- \`cropSquare(4000, 3000)\` → \`{ x: 500, y: 0, size: 3000 }\`
- \`cropSquare(1080, 1921)\` → \`{ x: 0, y: 420, size: 1080 }\`` }, starter: `function cropSquare(w, h) {
  
}`, solution: `function cropSquare(w, h) {
  const size = Math.min(w, h);
  return {
    x: Math.floor((w - size) / 2),
    y: Math.floor((h - size) / 2),
    size,
  };
}`, test: 'return jsx({"f":"cropSquare","args":["4000, 3000","1080, 1921","50, 50"]},[["{ x: 500, y: 0, size: 3000 }","{ size: 3000, x: 500, y: 0 }"],["{ x: 0, y: 420, size: 1080 }","{ size: 1080, x: 0, y: 420 }"],["{ x: 0, y: 0, size: 50 }","{ size: 50, x: 0, y: 0 }"]]);' } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `FILTERS` holds functions `(r, g, b) => [r, g, b]`: `plain` (as it is), `grey` (all three = `0.3 r + 0.59 g + 0.11 b`), `warm` (`r × 1.15`, `b × 0.85`), `fade` (each `40 + x × 0.75`). `use(name)`: paint anew and run the function over all pixels (`getImageData`, `putImageData`).', hi: '**Step 1.** `FILTERS` mein functions `(r, g, b) => [r, g, b]`: `plain` (waisa hi), `grey` (teeno = `0.3 r + 0.59 g + 0.11 b`), `warm` (`r × 1.15`, `b × 0.85`), `fade` (har ek `40 + x × 0.75`). `use(name)`: naya paint, phir function saare pixels par (`getImageData`, `putImageData`).' }, html: `<style data-cs>
@layer base {
  html { background: #17151c; }
  body { max-width: 340px; margin: auto; padding: 16px; color: #f4f1f8; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  #pic { display: block; width: 100%; border-radius: 20px; }
  #filters { display: flex; gap: 8px; margin: 12px 0; overflow-x: auto; } #filters button { padding: 9px 15px; border: 1px solid #453f52; border-radius: 99px; background: none; color: inherit; font: inherit; } #filters .on { background: #f4f1f8; color: #17151c; }
  textarea { box-sizing: border-box; width: 100%; padding: 12px; border: 0; border-radius: 14px; background: #262230; color: inherit; font: inherit; resize: none; }
  .foot { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; } #left.low { color: #ff8a8a; } #send { padding: 12px 26px; border: 0; border-radius: 99px; background: #2dd4bf; color: #0b2b28; font: inherit; font-weight: 700; } #send:disabled { opacity: .35; }
}
</style>
<canvas id="pic" width="300" height="300" role="img" aria-label="Photo"></canvas>
<div id="filters"></div>
<textarea id="text" rows="2" placeholder="Write something …"></textarea>
<div class="foot"><span id="left">140</span><button id="send">Share</button></div>
<p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const canvas = $('#pic');
const c = canvas.getContext('2d', { willReadFrequently: true });
function paint() {
  const sky = c.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#3b6fb6');
  sky.addColorStop(1, '#f7b267');
  c.fillStyle = sky;
  c.fillRect(0, 0, 300, 300);
  c.fillStyle = '#fff3c4';
  c.beginPath();
  c.arc(210, 170, 34, 0, 7);
  c.fill();
  c.fillStyle = '#22313f';
  c.beginPath();
  for (let x = 0; x <= 300; x += 10)
    c.lineTo(x, 230 - 40 * Math.abs(Math.sin(x / 48)));
  c.lineTo(300, 300);
  c.lineTo(0, 300);
  c.fill();
}
paint();

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const canvas = $('#pic');
const c = canvas.getContext('2d', { willReadFrequently: true });
function paint() {
  const sky = c.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#3b6fb6');
  sky.addColorStop(1, '#f7b267');
  c.fillStyle = sky;
  c.fillRect(0, 0, 300, 300);
  c.fillStyle = '#fff3c4';
  c.beginPath();
  c.arc(210, 170, 34, 0, 7);
  c.fill();
  c.fillStyle = '#22313f';
  c.beginPath();
  for (let x = 0; x <= 300; x += 10)
    c.lineTo(x, 230 - 40 * Math.abs(Math.sin(x / 48)));
  c.lineTo(300, 300);
  c.lineTo(0, 300);
  c.fill();
}
paint();

const FILTERS = {
  plain: (r, g, b) => [r, g, b],
  grey: (r, g, b) => Array(3).fill(0.3 * r + 0.59 * g + 0.11 * b),
  warm: (r, g, b) => [r * 1.15, g, b * 0.85],
  fade: (r, g, b) => [r, g, b].map((x) => 40 + x * 0.75),
};
function use(name) {
  paint();
  const image = c.getImageData(0, 0, 300, 300);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b] = FILTERS[name](d[i], d[i + 1], d[i + 2]);
    d[i] = r;
    d[i + 1] = g;
    d[i + 2] = b;
  }
  c.putImageData(image, 0, 0);
}`, test: `return jsx({"do":[["x","[FILTERS.warm(100, 50, 100), FILTERS.fade(0, 100, 200), FILTERS.grey(100, 100, 100).map(Math.round)]"],["x","(() => { const at = () => [...c.getImageData(5, 5, 1, 1).data].slice(0, 3); use('plain'); const a = at(); use('grey'); const g = at(); use('grey'); const again = at(); return [a[2] > a[0], g[0] === g[1] && g[1] === g[2], String(g) === String(again)]; })()"]]},["[[115, 50, 85], [40, 115, 190], [100, 100, 100]]","[true, true, true]"]);` } },
    { exercise: { task: { en: '**Step 2.** A button per filter in `#filters`; a click uses it and gives it alone the class `on` (at the start `plain`).', hi: '**Step 2.** `#filters` mein har filter ka button; click use lagaye aur sirf use class `on` (shuru mein `plain`).' }, html: `<style data-cs>
@layer base {
  html { background: #17151c; }
  body { max-width: 340px; margin: auto; padding: 16px; color: #f4f1f8; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  #pic { display: block; width: 100%; border-radius: 20px; }
  #filters { display: flex; gap: 8px; margin: 12px 0; overflow-x: auto; } #filters button { padding: 9px 15px; border: 1px solid #453f52; border-radius: 99px; background: none; color: inherit; font: inherit; } #filters .on { background: #f4f1f8; color: #17151c; }
  textarea { box-sizing: border-box; width: 100%; padding: 12px; border: 0; border-radius: 14px; background: #262230; color: inherit; font: inherit; resize: none; }
  .foot { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; } #left.low { color: #ff8a8a; } #send { padding: 12px 26px; border: 0; border-radius: 99px; background: #2dd4bf; color: #0b2b28; font: inherit; font-weight: 700; } #send:disabled { opacity: .35; }
}
</style>
<canvas id="pic" width="300" height="300" role="img" aria-label="Photo"></canvas>
<div id="filters"></div>
<textarea id="text" rows="2" placeholder="Write something …"></textarea>
<div class="foot"><span id="left">140</span><button id="send">Share</button></div>
<p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const canvas = $('#pic');
const c = canvas.getContext('2d', { willReadFrequently: true });
function paint() {
  const sky = c.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#3b6fb6');
  sky.addColorStop(1, '#f7b267');
  c.fillStyle = sky;
  c.fillRect(0, 0, 300, 300);
  c.fillStyle = '#fff3c4';
  c.beginPath();
  c.arc(210, 170, 34, 0, 7);
  c.fill();
  c.fillStyle = '#22313f';
  c.beginPath();
  for (let x = 0; x <= 300; x += 10)
    c.lineTo(x, 230 - 40 * Math.abs(Math.sin(x / 48)));
  c.lineTo(300, 300);
  c.lineTo(0, 300);
  c.fill();
}
paint();

const FILTERS = {
  plain: (r, g, b) => [r, g, b],
  grey: (r, g, b) => Array(3).fill(0.3 * r + 0.59 * g + 0.11 * b),
  warm: (r, g, b) => [r * 1.15, g, b * 0.85],
  fade: (r, g, b) => [r, g, b].map((x) => 40 + x * 0.75),
};
function use(name) {
  paint();
  const image = c.getImageData(0, 0, 300, 300);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b] = FILTERS[name](d[i], d[i + 1], d[i + 2]);
    d[i] = r;
    d[i + 1] = g;
    d[i + 2] = b;
  }
  c.putImageData(image, 0, 0);
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const canvas = $('#pic');
const c = canvas.getContext('2d', { willReadFrequently: true });
function paint() {
  const sky = c.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#3b6fb6');
  sky.addColorStop(1, '#f7b267');
  c.fillStyle = sky;
  c.fillRect(0, 0, 300, 300);
  c.fillStyle = '#fff3c4';
  c.beginPath();
  c.arc(210, 170, 34, 0, 7);
  c.fill();
  c.fillStyle = '#22313f';
  c.beginPath();
  for (let x = 0; x <= 300; x += 10)
    c.lineTo(x, 230 - 40 * Math.abs(Math.sin(x / 48)));
  c.lineTo(300, 300);
  c.lineTo(0, 300);
  c.fill();
}
paint();

const FILTERS = {
  plain: (r, g, b) => [r, g, b],
  grey: (r, g, b) => Array(3).fill(0.3 * r + 0.59 * g + 0.11 * b),
  warm: (r, g, b) => [r * 1.15, g, b * 0.85],
  fade: (r, g, b) => [r, g, b].map((x) => 40 + x * 0.75),
};
function use(name) {
  paint();
  const image = c.getImageData(0, 0, 300, 300);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b] = FILTERS[name](d[i], d[i + 1], d[i + 2]);
    d[i] = r;
    d[i + 1] = g;
    d[i + 2] = b;
  }
  c.putImageData(image, 0, 0);
}

for (const name of Object.keys(FILTERS)) {
  const b = Object.assign(document.createElement('button'), {
    textContent: name,
    className: name === 'plain' ? 'on' : '',
  });
  b.addEventListener('click', () => {
    use(name);
    for (const other of $('#filters').children)
      other.classList.toggle('on', other === b);
  });
  $('#filters').append(b);
}`, test: `return jsx({"do":[["see","#filters button"],["click","#filters button:nth-child(2)"],["x","[see('#filters .on'), (() => { const [r, g, b] = c.getImageData(5, 5, 1, 1).data; return r === g && g === b; })()]"]]},["[\\"plain\\", \\"grey\\", \\"warm\\", \\"fade\\"]","[\\"grey\\", true]"]);` } },
    { exercise: { task: { en: `**Step 3.** \`#left\` shows how many of 140 signs are left (class \`low\` below 20); above 140 \`#send\` is \`disabled\`. \`#send\` makes a JPEG with \`canvas.toBlob(…, 'image/jpeg', 0.8)\`, puts it with the text into a \`FormData\` (\`photo\`, \`text\`), sends it with POST to \`/api/upload\` and writes \`Shared: 12 KB\` (size / 1024, rounded) into \`#info\`.`, hi: `**Step 3.** \`#left\` 140 mein se bache signs dikhaye (20 se kam par class \`low\`); 140 se zyada par \`#send\` \`disabled\`. \`#send\` \`canvas.toBlob(…, 'image/jpeg', 0.8)\` se JPEG banaye, text ke saath \`FormData\` mein (\`photo\`, \`text\`), POST se \`/api/upload\` bheje, \`#info\` mein \`Shared: 12 KB\` (size / 1024, round).` }, html: `<style data-cs>
@layer base {
  html { background: #17151c; }
  body { max-width: 340px; margin: auto; padding: 16px; color: #f4f1f8; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  #pic { display: block; width: 100%; border-radius: 20px; }
  #filters { display: flex; gap: 8px; margin: 12px 0; overflow-x: auto; } #filters button { padding: 9px 15px; border: 1px solid #453f52; border-radius: 99px; background: none; color: inherit; font: inherit; } #filters .on { background: #f4f1f8; color: #17151c; }
  textarea { box-sizing: border-box; width: 100%; padding: 12px; border: 0; border-radius: 14px; background: #262230; color: inherit; font: inherit; resize: none; }
  .foot { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; } #left.low { color: #ff8a8a; } #send { padding: 12px 26px; border: 0; border-radius: 99px; background: #2dd4bf; color: #0b2b28; font: inherit; font-weight: 700; } #send:disabled { opacity: .35; }
}
</style>
<canvas id="pic" width="300" height="300" role="img" aria-label="Photo"></canvas>
<div id="filters"></div>
<textarea id="text" rows="2" placeholder="Write something …"></textarea>
<div class="foot"><span id="left">140</span><button id="send">Share</button></div>
<p id="info"></p>`, starter: `const $ = (selector) => document.querySelector(selector);
const canvas = $('#pic');
const c = canvas.getContext('2d', { willReadFrequently: true });
function paint() {
  const sky = c.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#3b6fb6');
  sky.addColorStop(1, '#f7b267');
  c.fillStyle = sky;
  c.fillRect(0, 0, 300, 300);
  c.fillStyle = '#fff3c4';
  c.beginPath();
  c.arc(210, 170, 34, 0, 7);
  c.fill();
  c.fillStyle = '#22313f';
  c.beginPath();
  for (let x = 0; x <= 300; x += 10)
    c.lineTo(x, 230 - 40 * Math.abs(Math.sin(x / 48)));
  c.lineTo(300, 300);
  c.lineTo(0, 300);
  c.fill();
}
paint();

const FILTERS = {
  plain: (r, g, b) => [r, g, b],
  grey: (r, g, b) => Array(3).fill(0.3 * r + 0.59 * g + 0.11 * b),
  warm: (r, g, b) => [r * 1.15, g, b * 0.85],
  fade: (r, g, b) => [r, g, b].map((x) => 40 + x * 0.75),
};
function use(name) {
  paint();
  const image = c.getImageData(0, 0, 300, 300);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b] = FILTERS[name](d[i], d[i + 1], d[i + 2]);
    d[i] = r;
    d[i + 1] = g;
    d[i + 2] = b;
  }
  c.putImageData(image, 0, 0);
}

for (const name of Object.keys(FILTERS)) {
  const b = Object.assign(document.createElement('button'), {
    textContent: name,
    className: name === 'plain' ? 'on' : '',
  });
  b.addEventListener('click', () => {
    use(name);
    for (const other of $('#filters').children)
      other.classList.toggle('on', other === b);
  });
  $('#filters').append(b);
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const canvas = $('#pic');
const c = canvas.getContext('2d', { willReadFrequently: true });
function paint() {
  const sky = c.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#3b6fb6');
  sky.addColorStop(1, '#f7b267');
  c.fillStyle = sky;
  c.fillRect(0, 0, 300, 300);
  c.fillStyle = '#fff3c4';
  c.beginPath();
  c.arc(210, 170, 34, 0, 7);
  c.fill();
  c.fillStyle = '#22313f';
  c.beginPath();
  for (let x = 0; x <= 300; x += 10)
    c.lineTo(x, 230 - 40 * Math.abs(Math.sin(x / 48)));
  c.lineTo(300, 300);
  c.lineTo(0, 300);
  c.fill();
}
paint();

const FILTERS = {
  plain: (r, g, b) => [r, g, b],
  grey: (r, g, b) => Array(3).fill(0.3 * r + 0.59 * g + 0.11 * b),
  warm: (r, g, b) => [r * 1.15, g, b * 0.85],
  fade: (r, g, b) => [r, g, b].map((x) => 40 + x * 0.75),
};
function use(name) {
  paint();
  const image = c.getImageData(0, 0, 300, 300);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b] = FILTERS[name](d[i], d[i + 1], d[i + 2]);
    d[i] = r;
    d[i + 1] = g;
    d[i + 2] = b;
  }
  c.putImageData(image, 0, 0);
}

for (const name of Object.keys(FILTERS)) {
  const b = Object.assign(document.createElement('button'), {
    textContent: name,
    className: name === 'plain' ? 'on' : '',
  });
  b.addEventListener('click', () => {
    use(name);
    for (const other of $('#filters').children)
      other.classList.toggle('on', other === b);
  });
  $('#filters').append(b);
}

$('#text').addEventListener('input', () => {
  const left = 140 - $('#text').value.length;
  $('#left').textContent = left;
  $('#left').classList.toggle('low', left < 20);
  $('#send').disabled = left < 0;
});
$('#send').addEventListener('click', async () => {
  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', 0.8),
  );
  const data = new FormData();
  data.append('photo', blob, 'photo.jpg');
  data.append('text', $('#text').value);
  await fetch('/api/upload', { method: 'POST', body: data });
  $('#info').textContent = \`Shared: \${Math.round(blob.size / 1024)} KB\`;
});`, test: `return jsx({"do":[["input","#text","Evening in the hills"],["x","[see('#left'), document.querySelector('#left').className]"],["x","(() => { const t = document.querySelector('#text'); t.value = 'x'.repeat(125); t.dispatchEvent(new Event('input')); const a = [see('#left'), document.querySelector('#left').className]; t.value = 'x'.repeat(141); t.dispatchEvent(new Event('input')); return [...a, document.querySelector('#send').disabled]; })()"],["input","#text","ok"],["click","#send"],["wait","500"],["x","[/^Shared: \\\\d+ KB$/.test(see('#info')), window.__requests.at(-1)]"]]},["[\\"120\\", \\"\\"]","[\\"15\\", \\"low\\", true]","[true, \\"POST /api/upload\\"]"]);` } },
  ],
};
