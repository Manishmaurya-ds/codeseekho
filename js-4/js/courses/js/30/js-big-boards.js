export default {
  id: 'js-big-boards',
  title: { en: 'Picture boards (like Pinterest)', hi: 'Photo boards (Pinterest jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`shortestColumn\`. Pictures of different heights in columns without gaps: each one goes into the shortest column (equal: the left one). \`heights\`, \`columns\` → the column number (from 0) of each picture.

- \`shortestColumn([200, 100, 150, 50], 2)\` → \`[0, 1, 1, 0]\`
- \`shortestColumn([10, 20, 30, 5], 3)\` → \`[0, 1, 2, 0]\``, hi: `Function \`shortestColumn\` likho. Alag heights ki photos columns mein bina gap: har ek sabse chhote column mein (barabar: baayan). \`heights\`, \`columns\` → har photo ka column number (0 se).

- \`shortestColumn([200, 100, 150, 50], 2)\` → \`[0, 1, 1, 0]\`
- \`shortestColumn([10, 20, 30, 5], 3)\` → \`[0, 1, 2, 0]\`` }, starter: `function shortestColumn(heights, columns) {
  
}`, solution: `function shortestColumn(heights, columns) {
  const h = Array(columns).fill(0);
  return heights.map((x) => {
    const i = h.indexOf(Math.min(...h));
    h[i] += x;
    return i;
  });
}`, test: 'return jsx({"f":"shortestColumn","args":["[200, 100, 150, 50], 2","[10, 20, 30, 5], 3","[], 2"]},["[0, 1, 1, 0]","[0, 1, 2, 0]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`alike\`. "More like this": pictures have tags. Similarity = common tags / all different tags of both. Give the names of the others, most alike first (above 0 only; equal: alphabetically).

- \`alike({ sea: ['blue', 'water'], lake: ['blue', 'water', 'hill'], car: ['red'], sky: ['blue'] }, 'sea')\` → \`["lake", "sky"]\`
- \`alike({ a: ['x'], b: ['y'] }, 'a')\` → \`[]\``, hi: `Function \`alike\` likho. "Aisi aur": photos ke tags. Similarity = common tags / dono ke saare alag tags. Doosron ke naam, sabse milte pehle (sirf 0 se upar; barabar: alphabetically).

- \`alike({ sea: ['blue', 'water'], lake: ['blue', 'water', 'hill'], car: ['red'], sky: ['blue'] }, 'sea')\` → \`["lake", "sky"]\`
- \`alike({ a: ['x'], b: ['y'] }, 'a')\` → \`[]\`` }, starter: `function alike(pics, name) {
  
}`, solution: `function alike(pics, name) {
  const mine = new Set(pics[name]);
  return Object.entries(pics)
    .filter(([n]) => n !== name)
    .map(([n, tags]) => [
      n,
      tags.filter((t) => mine.has(t)).length /
        new Set([...mine, ...tags]).size,
    ])
    .filter(([, s]) => s > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([n]) => n);
}`, test: `return jsx({"f":"alike","args":["{ sea: ['blue', 'water'], lake: ['blue', 'water', 'hill'], car: ['red'], sky: ['blue'] }, 'sea'","{ a: ['x'], b: ['y'] }, 'a'"]},["[\\"lake\\", \\"sky\\"]","[]"]);` } },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** `render()` fills `#wall` with 2 columns `<div class="col">`: each pin goes into the shortest one (sum of heights): `<div class="pin" data-id="0"><img src="photos/….jpg" style="height: 150px" alt="sea"><button>Save</button></div>`. A pin that is in some board: `<button class="saved">Saved</button>`. If `tab` names a board, only its pins.', hi: '**Step 1.** `render()` `#wall` ko 2 columns `<div class="col">` se bhare: har pin sabse chhote mein (heights ka jod): `<div class="pin" data-id="0"><img src="photos/….jpg" style="height: 150px" alt="sea"><button>Save</button></div>`. Kisi board mein ho toh `<button class="saved">Saved</button>`. `tab` board ka naam ho toh sirf uske pins.' }, html: `<style data-cs>
@layer base {
  html { background: white; } body { margin: 0; padding: 12px; color: #211a1d; font-family: ui-rounded, 'Segoe UI', system-ui, sans-serif; }
  #tabs { display: flex; gap: 6px; margin-bottom: 12px; overflow-x: auto; } #tabs button { padding: 9px 15px; border: 0; border-radius: 12px; background: none; font: inherit; font-weight: 600; white-space: nowrap; } #tabs .on { background: #211a1d; color: white; }
  #wall { display: flex; gap: 10px; align-items: flex-start; } .col { flex: 1; display: grid; gap: 10px; min-width: 0; } .pin { position: relative; border-radius: 20px; overflow: hidden; } .pin img { display: block; width: 100%; object-fit: cover; } .pin button { position: absolute; top: 9px; right: 9px; padding: 9px 15px; border: 0; border-radius: 99px; background: #b4235f; color: white; font: inherit; font-weight: 700; } .pin .saved { background: #211a1d; }
  dialog { width: 260px; border: 0; border-radius: 24px; padding: 20px; } dialog::backdrop { background: #0009; } dialog h3 { margin: 0 0 12px; } #boards { display: grid; gap: 7px; margin-bottom: 12px; } #boards button, #make { padding: 11px; border: 0; border-radius: 12px; background: #f1ebee; font: inherit; } #new { box-sizing: border-box; width: 100%; padding: 11px; margin-bottom: 7px; border: 2px solid #e4dade; border-radius: 12px; font: inherit; } #make { width: 100%; background: #b4235f; color: white; }
}
</style>
<div id="tabs"><button data-b="" class="on">For you</button></div>
<main id="wall"></main>
<dialog id="save"><h3>Save to …</h3><div id="boards"></div><form method="dialog"><input id="new" placeholder="New board"><button id="make" value="make">Create</button></form></dialog>`, starter: `const $ = (selector) => document.querySelector(selector);
const pins = [
  ['sea', 150],
  ['cat', 220],
  ['coffee', 180],
  ['hills', 120],
  ['forest', 210],
  ['strawberry', 140],
  ['guitar', 190],
  ['room', 130],
].map(([pic, height], id) => ({ id, pic, height }));
const boards = { Travel: [0], Home: [] };
let tab = '';
let chosen = null;

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const pins = [
  ['sea', 150],
  ['cat', 220],
  ['coffee', 180],
  ['hills', 120],
  ['forest', 210],
  ['strawberry', 140],
  ['guitar', 190],
  ['room', 130],
].map(([pic, height], id) => ({ id, pic, height }));
const boards = { Travel: [0], Home: [] };
let tab = '';
let chosen = null;

function render() {
  const cols = [0, 1].map(() => ({ h: 0, html: '' }));
  const all = Object.values(boards).flat();
  for (const p of pins) {
    if (tab && !boards[tab].includes(p.id)) continue;
    const col = cols[0].h <= cols[1].h ? cols[0] : cols[1];
    col.h += p.height;
    const saved = all.includes(p.id);
    col.html += \`<div class="pin" data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" style="height: \${p.height}px" alt="\${p.pic}"><button class="\${saved ? 'saved' : ''}">\${saved ? 'Saved' : 'Save'}</button></div>\`;
  }
  $('#wall').innerHTML = cols
    .map((c) => \`<div class="col">\${c.html}</div>\`)
    .join('');
}
render();`, test: `return jsx({"do":[["x","[[...document.querySelectorAll('.col')].map((c) => [...c.querySelectorAll('img')].map((i) => i.alt)), see('.saved')]"],["x","(() => { tab = 'Travel'; render(); const n = document.querySelectorAll('.pin').length; tab = ''; render(); return n; })()"]]},["[[[\\"sea\\", \\"coffee\\", \\"forest\\", \\"room\\"], [\\"cat\\", \\"hills\\", \\"strawberry\\", \\"guitar\\"]], \\"Saved\\"]","1"]);` } },
    { exercise: { task: { en: '**Step 2.** `tabs()` draws `#tabs`: `For you` and one button per board (`data-b` = name, class `on` for the open one). A click opens the board.', hi: '**Step 2.** `tabs()` `#tabs` draw kare: `For you` aur har board ka button (`data-b` = naam, khule par class `on`). Click board khole.' }, html: `<style data-cs>
@layer base {
  html { background: white; } body { margin: 0; padding: 12px; color: #211a1d; font-family: ui-rounded, 'Segoe UI', system-ui, sans-serif; }
  #tabs { display: flex; gap: 6px; margin-bottom: 12px; overflow-x: auto; } #tabs button { padding: 9px 15px; border: 0; border-radius: 12px; background: none; font: inherit; font-weight: 600; white-space: nowrap; } #tabs .on { background: #211a1d; color: white; }
  #wall { display: flex; gap: 10px; align-items: flex-start; } .col { flex: 1; display: grid; gap: 10px; min-width: 0; } .pin { position: relative; border-radius: 20px; overflow: hidden; } .pin img { display: block; width: 100%; object-fit: cover; } .pin button { position: absolute; top: 9px; right: 9px; padding: 9px 15px; border: 0; border-radius: 99px; background: #b4235f; color: white; font: inherit; font-weight: 700; } .pin .saved { background: #211a1d; }
  dialog { width: 260px; border: 0; border-radius: 24px; padding: 20px; } dialog::backdrop { background: #0009; } dialog h3 { margin: 0 0 12px; } #boards { display: grid; gap: 7px; margin-bottom: 12px; } #boards button, #make { padding: 11px; border: 0; border-radius: 12px; background: #f1ebee; font: inherit; } #new { box-sizing: border-box; width: 100%; padding: 11px; margin-bottom: 7px; border: 2px solid #e4dade; border-radius: 12px; font: inherit; } #make { width: 100%; background: #b4235f; color: white; }
}
</style>
<div id="tabs"><button data-b="" class="on">For you</button></div>
<main id="wall"></main>
<dialog id="save"><h3>Save to …</h3><div id="boards"></div><form method="dialog"><input id="new" placeholder="New board"><button id="make" value="make">Create</button></form></dialog>`, starter: `const $ = (selector) => document.querySelector(selector);
const pins = [
  ['sea', 150],
  ['cat', 220],
  ['coffee', 180],
  ['hills', 120],
  ['forest', 210],
  ['strawberry', 140],
  ['guitar', 190],
  ['room', 130],
].map(([pic, height], id) => ({ id, pic, height }));
const boards = { Travel: [0], Home: [] };
let tab = '';
let chosen = null;

function render() {
  const cols = [0, 1].map(() => ({ h: 0, html: '' }));
  const all = Object.values(boards).flat();
  for (const p of pins) {
    if (tab && !boards[tab].includes(p.id)) continue;
    const col = cols[0].h <= cols[1].h ? cols[0] : cols[1];
    col.h += p.height;
    const saved = all.includes(p.id);
    col.html += \`<div class="pin" data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" style="height: \${p.height}px" alt="\${p.pic}"><button class="\${saved ? 'saved' : ''}">\${saved ? 'Saved' : 'Save'}</button></div>\`;
  }
  $('#wall').innerHTML = cols
    .map((c) => \`<div class="col">\${c.html}</div>\`)
    .join('');
}
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const pins = [
  ['sea', 150],
  ['cat', 220],
  ['coffee', 180],
  ['hills', 120],
  ['forest', 210],
  ['strawberry', 140],
  ['guitar', 190],
  ['room', 130],
].map(([pic, height], id) => ({ id, pic, height }));
const boards = { Travel: [0], Home: [] };
let tab = '';
let chosen = null;

function render() {
  const cols = [0, 1].map(() => ({ h: 0, html: '' }));
  const all = Object.values(boards).flat();
  for (const p of pins) {
    if (tab && !boards[tab].includes(p.id)) continue;
    const col = cols[0].h <= cols[1].h ? cols[0] : cols[1];
    col.h += p.height;
    const saved = all.includes(p.id);
    col.html += \`<div class="pin" data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" style="height: \${p.height}px" alt="\${p.pic}"><button class="\${saved ? 'saved' : ''}">\${saved ? 'Saved' : 'Save'}</button></div>\`;
  }
  $('#wall').innerHTML = cols
    .map((c) => \`<div class="col">\${c.html}</div>\`)
    .join('');
}
render();

function tabs() {
  $('#tabs').innerHTML = ['', ...Object.keys(boards)]
    .map(
      (b) =>
        \`<button data-b="\${b}" class="\${b === tab ? 'on' : ''}">\${b || 'For you'}</button>\`,
    )
    .join('');
}
$('#tabs').addEventListener('click', (event) => {
  if (event.target.dataset.b === undefined) return;
  tab = event.target.dataset.b;
  tabs();
  render();
});
tabs();`, test: `return jsx({"do":[["see","#tabs button"],["click","[data-b=\\"Travel\\"]"],["x","[see('#tabs .on'), document.querySelectorAll('.pin').length]"],["click","[data-b=\\"\\"]"],["x","document.querySelectorAll('.pin').length"]]},["[\\"For you\\", \\"Travel\\", \\"Home\\"]","[\\"Travel\\", 1]","8"]);` } },
    { exercise: { task: { en: '**Step 3.** `Save` opens `#save` with a button per board; a click puts the pin into it (no double ones) and closes the window. `#make` creates the board from `#new` (trimmed, not empty) with this pin. Then draw tabs and wall.', hi: '**Step 3.** `Save` `#save` khole, har board ka button; click pin daale (double nahi) aur window band. `#make` `#new` se board banaye (trim, khaali nahi) is pin ke saath. Phir tabs aur wall draw.' }, html: `<style data-cs>
@layer base {
  html { background: white; } body { margin: 0; padding: 12px; color: #211a1d; font-family: ui-rounded, 'Segoe UI', system-ui, sans-serif; }
  #tabs { display: flex; gap: 6px; margin-bottom: 12px; overflow-x: auto; } #tabs button { padding: 9px 15px; border: 0; border-radius: 12px; background: none; font: inherit; font-weight: 600; white-space: nowrap; } #tabs .on { background: #211a1d; color: white; }
  #wall { display: flex; gap: 10px; align-items: flex-start; } .col { flex: 1; display: grid; gap: 10px; min-width: 0; } .pin { position: relative; border-radius: 20px; overflow: hidden; } .pin img { display: block; width: 100%; object-fit: cover; } .pin button { position: absolute; top: 9px; right: 9px; padding: 9px 15px; border: 0; border-radius: 99px; background: #b4235f; color: white; font: inherit; font-weight: 700; } .pin .saved { background: #211a1d; }
  dialog { width: 260px; border: 0; border-radius: 24px; padding: 20px; } dialog::backdrop { background: #0009; } dialog h3 { margin: 0 0 12px; } #boards { display: grid; gap: 7px; margin-bottom: 12px; } #boards button, #make { padding: 11px; border: 0; border-radius: 12px; background: #f1ebee; font: inherit; } #new { box-sizing: border-box; width: 100%; padding: 11px; margin-bottom: 7px; border: 2px solid #e4dade; border-radius: 12px; font: inherit; } #make { width: 100%; background: #b4235f; color: white; }
}
</style>
<div id="tabs"><button data-b="" class="on">For you</button></div>
<main id="wall"></main>
<dialog id="save"><h3>Save to …</h3><div id="boards"></div><form method="dialog"><input id="new" placeholder="New board"><button id="make" value="make">Create</button></form></dialog>`, starter: `const $ = (selector) => document.querySelector(selector);
const pins = [
  ['sea', 150],
  ['cat', 220],
  ['coffee', 180],
  ['hills', 120],
  ['forest', 210],
  ['strawberry', 140],
  ['guitar', 190],
  ['room', 130],
].map(([pic, height], id) => ({ id, pic, height }));
const boards = { Travel: [0], Home: [] };
let tab = '';
let chosen = null;

function render() {
  const cols = [0, 1].map(() => ({ h: 0, html: '' }));
  const all = Object.values(boards).flat();
  for (const p of pins) {
    if (tab && !boards[tab].includes(p.id)) continue;
    const col = cols[0].h <= cols[1].h ? cols[0] : cols[1];
    col.h += p.height;
    const saved = all.includes(p.id);
    col.html += \`<div class="pin" data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" style="height: \${p.height}px" alt="\${p.pic}"><button class="\${saved ? 'saved' : ''}">\${saved ? 'Saved' : 'Save'}</button></div>\`;
  }
  $('#wall').innerHTML = cols
    .map((c) => \`<div class="col">\${c.html}</div>\`)
    .join('');
}
render();

function tabs() {
  $('#tabs').innerHTML = ['', ...Object.keys(boards)]
    .map(
      (b) =>
        \`<button data-b="\${b}" class="\${b === tab ? 'on' : ''}">\${b || 'For you'}</button>\`,
    )
    .join('');
}
$('#tabs').addEventListener('click', (event) => {
  if (event.target.dataset.b === undefined) return;
  tab = event.target.dataset.b;
  tabs();
  render();
});
tabs();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const pins = [
  ['sea', 150],
  ['cat', 220],
  ['coffee', 180],
  ['hills', 120],
  ['forest', 210],
  ['strawberry', 140],
  ['guitar', 190],
  ['room', 130],
].map(([pic, height], id) => ({ id, pic, height }));
const boards = { Travel: [0], Home: [] };
let tab = '';
let chosen = null;

function render() {
  const cols = [0, 1].map(() => ({ h: 0, html: '' }));
  const all = Object.values(boards).flat();
  for (const p of pins) {
    if (tab && !boards[tab].includes(p.id)) continue;
    const col = cols[0].h <= cols[1].h ? cols[0] : cols[1];
    col.h += p.height;
    const saved = all.includes(p.id);
    col.html += \`<div class="pin" data-id="\${p.id}"><img src="photos/\${p.pic}.jpg" style="height: \${p.height}px" alt="\${p.pic}"><button class="\${saved ? 'saved' : ''}">\${saved ? 'Saved' : 'Save'}</button></div>\`;
  }
  $('#wall').innerHTML = cols
    .map((c) => \`<div class="col">\${c.html}</div>\`)
    .join('');
}
render();

function tabs() {
  $('#tabs').innerHTML = ['', ...Object.keys(boards)]
    .map(
      (b) =>
        \`<button data-b="\${b}" class="\${b === tab ? 'on' : ''}">\${b || 'For you'}</button>\`,
    )
    .join('');
}
$('#tabs').addEventListener('click', (event) => {
  if (event.target.dataset.b === undefined) return;
  tab = event.target.dataset.b;
  tabs();
  render();
});
tabs();

function put(board) {
  boards[board] ??= [];
  if (!boards[board].includes(chosen)) boards[board].push(chosen);
  $('#save').close();
  tabs();
  render();
}
$('#wall').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  chosen = Number(event.target.closest('.pin').dataset.id);
  $('#boards').replaceChildren(
    ...Object.keys(boards).map((b) => {
      const button = Object.assign(document.createElement('button'), {
        textContent: b,
      });
      button.addEventListener('click', () => put(b));
      return button;
    }),
  );
  $('#save').showModal();
});
$('#make').addEventListener('click', (event) => {
  event.preventDefault();
  const name = $('#new').value.trim();
  if (name) put(name);
  $('#new').value = '';
});`, test: `return jsx({"do":[["click","[data-id=\\"3\\"] button"],["x","[document.querySelector('#save').open, see('#boards button')]"],["click","#boards button:nth-child(1)"],["click","[data-id=\\"3\\"] button"],["click","#boards button:nth-child(1)"],["x","[boards.Travel, document.querySelector('#save').open, see('.saved')]"],["click","[data-id=\\"2\\"] button"],["input","#new"," Tea time "],["click","#make"],["x","[boards, see('#tabs button')]"]]},["[true, [\\"Travel\\", \\"Home\\"]]","[[0, 3], false, [\\"Saved\\", \\"Saved\\"]]",["[{ Travel: [0, 3], Home: [], \\"Tea time\\": [2] }, [\\"For you\\", \\"Travel\\", \\"Home\\", \\"Tea time\\"]]","[{ Home: [], \\"Tea time\\": [2], Travel: [0, 3] }, [\\"For you\\", \\"Travel\\", \\"Home\\", \\"Tea time\\"]]"]]);` } },
  ],
};
