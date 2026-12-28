export default {
  id: 'js-big-design',
  title: { en: 'A design tool (like Canva, Figma)', hi: 'Design tool (Canva, Figma jaisa)' },
  blocks: [
    { en: 'Behind a design tool there is only a **list of objects**: `{ kind, x, y, w, h, color }`. The picture is drawn from it. Moving, layers, undo, export: all of it are small changes to this list.', hi: 'Design tool ke peeche sirf **objects ki list**: `{ kind, x, y, w, h, color }`. Tasveer usse draw hoti hai. Hilana, layers, undo, export: sab is list ke chhote badlaav.' },
    { exercise: { task: { en: `Write the function \`snap\`. Objects stick to lines. \`(x, w, lines, near)\`: if the left edge, the middle or the right edge of the object is at most \`near\` px from a line, give the new \`x\` that fits exactly (the smallest move wins; equal: the first line), otherwise \`x\`.

- \`snap(98, 50, [100, 300], 5)\` → \`100\`
- \`snap(128, 50, [150], 5)\` → \`125\``, hi: `Function \`snap\` likho. Objects lines se chipakte hain. \`(x, w, lines, near)\`: object ka baayan kinara, beech ya daayan kinara kisi line se max \`near\` px ho toh exact fit wala naya \`x\` do (sabse chhota move jeete; barabar: pehli line), warna \`x\`.

- \`snap(98, 50, [100, 300], 5)\` → \`100\`
- \`snap(128, 50, [150], 5)\` → \`125\`` }, starter: `function snap(x, w, lines, near) {
  
}`, solution: `function snap(x, w, lines, near) {
  let best = null;
  for (const line of lines)
    for (const part of [0, w / 2, w]) {
      const by = line - (x + part);
      if (
        Math.abs(by) <= near &&
        (best === null || Math.abs(by) < Math.abs(best))
      )
        best = by;
    }
  return x + (best ?? 0);
}`, test: 'return jsx({"f":"snap","args":["98, 50, [100, 300], 5","128, 50, [150], 5","247, 50, [300], 5","30, 50, [100], 5"]},["100","125","250","30"]);' } },
    { exercise: { task: { en: `Write the function \`alignAll\`. Align objects \`{ x, w }\`: \`'left'\` to the smallest x, \`'right'\` to the greatest right edge, \`'middle'\` to the middle of both. Give the new x values.

- \`alignAll([{ x: 10, w: 40 }, { x: 30, w: 100 }], 'left')\` → \`[10, 10]\`
- \`alignAll([{ x: 10, w: 40 }, { x: 30, w: 100 }], 'right')\` → \`[90, 30]\``, hi: `Function \`alignAll\` likho. Objects \`{ x, w }\` align: \`'left'\` sabse chhote x par, \`'right'\` sabse bade daayein kinare par, \`'middle'\` dono ke beech par. Naye x do.

- \`alignAll([{ x: 10, w: 40 }, { x: 30, w: 100 }], 'left')\` → \`[10, 10]\`
- \`alignAll([{ x: 10, w: 40 }, { x: 30, w: 100 }], 'right')\` → \`[90, 30]\`` }, starter: `function alignAll(list, how) {
  
}`, solution: `function alignAll(list, how) {
  const left = Math.min(...list.map((o) => o.x));
  const right = Math.max(...list.map((o) => o.x + o.w));
  return list.map((o) =>
    how === 'left'
      ? left
      : how === 'right'
        ? right - o.w
        : (left + right) / 2 - o.w / 2,
  );
}`, test: `return jsx({"f":"alignAll","args":["[{ x: 10, w: 40 }, { x: 30, w: 100 }], 'left'","[{ x: 10, w: 40 }, { x: 30, w: 100 }], 'right'","[{ x: 10, w: 40 }, { x: 30, w: 100 }], 'middle'"]},["[10, 10]","[90, 30]","[50, 20]"]);` } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `draw(s)` gives the SVG text of an object: `<rect data-id="1" x="20" y="20" width="120" height="80" fill="#1d3557"/>`; a circle as `ellipse` with `cx`, `cy`, `rx`, `ry` from the box; a text as `<text data-id="3" x="40" y="194" font-size="26" fill="…">Tea shop</text>` (y = `y + h × 0.8`, size = `h × 0.86`, rounded). `render()` fills `#art`; the chosen one gets the class `on`.', hi: '**Step 1.** `draw(s)` object ka SVG text de: `<rect data-id="1" x="20" y="20" width="120" height="80" fill="#1d3557"/>`; circle `ellipse` box se `cx`, `cy`, `rx`, `ry`; text `<text data-id="3" x="40" y="194" font-size="26" fill="…">Tea shop</text>` (y = `y + h × 0.8`, size = `h × 0.86`, round). `render()` `#art` bhare; chune hue par class `on`.' }, html: `<style data-cs>
@layer base {
  html { background: #eceaf5; } body { max-width: 440px; margin: auto; padding: 12px; color: #211c35; font-family: system-ui, sans-serif; } .tools { display: flex; gap: 6px; margin-bottom: 10px; } .tools button, #save { padding: 10px 13px; border: 0; border-radius: 11px; background: white; font: inherit; } #color { width: 42px; height: 42px; padding: 3px; border: 0; border-radius: 11px; background: white; } #art { display: block; width: 100%; border-radius: 14px; background: white; touch-action: none; user-select: none; } #art .on { outline: 2px dashed #5b4bd8; outline-offset: 3px; } #save { margin-top: 10px; background: #5b4bd8; color: white; } pre { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 12px; }
}
</style>
<div class="tools"><button data-add="rect">▭</button><button data-add="circle">◯</button><button data-add="text">T</button><input id="color" type="color" value="#e4572e" aria-label="Colour"><button id="front">To front</button><button id="undo">↶</button></div>
<svg id="art" viewBox="0 0 300 220"></svg><button id="save">Save as SVG</button><pre id="out"></pre>`, starter: `const $ = (selector) => document.querySelector(selector);
let shapes = [
  { id: 1, kind: 'rect', x: 20, y: 20, w: 120, h: 80, color: '#1d3557' },
  { id: 2, kind: 'circle', x: 110, y: 60, w: 90, h: 90, color: '#f4a261' },
  {
    id: 3,
    kind: 'text',
    x: 40,
    y: 170,
    w: 120,
    h: 30,
    color: '#211c35',
    text: 'Tea shop',
  },
];
let chosen = null;
const past = [];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let shapes = [
  { id: 1, kind: 'rect', x: 20, y: 20, w: 120, h: 80, color: '#1d3557' },
  { id: 2, kind: 'circle', x: 110, y: 60, w: 90, h: 90, color: '#f4a261' },
  {
    id: 3,
    kind: 'text',
    x: 40,
    y: 170,
    w: 120,
    h: 30,
    color: '#211c35',
    text: 'Tea shop',
  },
];
let chosen = null;
const past = [];

function draw(s) {
  if (s.kind === 'rect')
    return \`<rect data-id="\${s.id}" x="\${s.x}" y="\${s.y}" width="\${s.w}" height="\${s.h}" fill="\${s.color}"/>\`;
  if (s.kind === 'circle')
    return \`<ellipse data-id="\${s.id}" cx="\${s.x + s.w / 2}" cy="\${s.y + s.h / 2}" rx="\${s.w / 2}" ry="\${s.h / 2}" fill="\${s.color}"/>\`;
  return \`<text data-id="\${s.id}" x="\${s.x}" y="\${Math.round(s.y + s.h * 0.8)}" font-size="\${Math.round(s.h * 0.86)}" fill="\${s.color}">\${s.text}</text>\`;
}
function render() {
  $('#art').innerHTML = shapes.map(draw).join('');
  if (chosen) $(\`#art [data-id="\${chosen}"]\`)?.classList.add('on');
}
render();`, test: `return jsx({"do":[["x","[draw(shapes[1]), draw(shapes[2]), document.querySelectorAll('#art > *').length]"]]},["[\\"<ellipse data-id=\\\\\\"2\\\\\\" cx=\\\\\\"155\\\\\\" cy=\\\\\\"105\\\\\\" rx=\\\\\\"45\\\\\\" ry=\\\\\\"45\\\\\\" fill=\\\\\\"#f4a261\\\\\\"/>\\", \\"<text data-id=\\\\\\"3\\\\\\" x=\\\\\\"40\\\\\\" y=\\\\\\"194\\\\\\" font-size=\\\\\\"26\\\\\\" fill=\\\\\\"#211c35\\\\\\">Tea shop</text>\\", 3]"]);` } },
    { exercise: { task: { en: '**Step 2.** **Choose and move.** `pointerdown` on an object chooses it (free place: none). Then it moves with the pointer: one px on the screen is `300 / width of #art` units. `remember()` puts a copy of `shapes` (`structuredClone`) into `past`; call it before each change (also before moving starts).', hi: '**Step 2.** **Chuno aur hilao.** Object par `pointerdown` use chune (khaali jagah: kuch nahi). Phir pointer ke saath chale: screen ka ek px = `300 / #art ki width` units. `remember()` `shapes` ki copy (`structuredClone`) `past` mein daale; har badlaav se pehle (hilne se pehle bhi) call karo.' }, html: `<style data-cs>
@layer base {
  html { background: #eceaf5; } body { max-width: 440px; margin: auto; padding: 12px; color: #211c35; font-family: system-ui, sans-serif; } .tools { display: flex; gap: 6px; margin-bottom: 10px; } .tools button, #save { padding: 10px 13px; border: 0; border-radius: 11px; background: white; font: inherit; } #color { width: 42px; height: 42px; padding: 3px; border: 0; border-radius: 11px; background: white; } #art { display: block; width: 100%; border-radius: 14px; background: white; touch-action: none; user-select: none; } #art .on { outline: 2px dashed #5b4bd8; outline-offset: 3px; } #save { margin-top: 10px; background: #5b4bd8; color: white; } pre { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 12px; }
}
</style>
<div class="tools"><button data-add="rect">▭</button><button data-add="circle">◯</button><button data-add="text">T</button><input id="color" type="color" value="#e4572e" aria-label="Colour"><button id="front">To front</button><button id="undo">↶</button></div>
<svg id="art" viewBox="0 0 300 220"></svg><button id="save">Save as SVG</button><pre id="out"></pre>`, starter: `const $ = (selector) => document.querySelector(selector);
let shapes = [
  { id: 1, kind: 'rect', x: 20, y: 20, w: 120, h: 80, color: '#1d3557' },
  { id: 2, kind: 'circle', x: 110, y: 60, w: 90, h: 90, color: '#f4a261' },
  {
    id: 3,
    kind: 'text',
    x: 40,
    y: 170,
    w: 120,
    h: 30,
    color: '#211c35',
    text: 'Tea shop',
  },
];
let chosen = null;
const past = [];

function draw(s) {
  if (s.kind === 'rect')
    return \`<rect data-id="\${s.id}" x="\${s.x}" y="\${s.y}" width="\${s.w}" height="\${s.h}" fill="\${s.color}"/>\`;
  if (s.kind === 'circle')
    return \`<ellipse data-id="\${s.id}" cx="\${s.x + s.w / 2}" cy="\${s.y + s.h / 2}" rx="\${s.w / 2}" ry="\${s.h / 2}" fill="\${s.color}"/>\`;
  return \`<text data-id="\${s.id}" x="\${s.x}" y="\${Math.round(s.y + s.h * 0.8)}" font-size="\${Math.round(s.h * 0.86)}" fill="\${s.color}">\${s.text}</text>\`;
}
function render() {
  $('#art').innerHTML = shapes.map(draw).join('');
  if (chosen) $(\`#art [data-id="\${chosen}"]\`)?.classList.add('on');
}
render();

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let shapes = [
  { id: 1, kind: 'rect', x: 20, y: 20, w: 120, h: 80, color: '#1d3557' },
  { id: 2, kind: 'circle', x: 110, y: 60, w: 90, h: 90, color: '#f4a261' },
  {
    id: 3,
    kind: 'text',
    x: 40,
    y: 170,
    w: 120,
    h: 30,
    color: '#211c35',
    text: 'Tea shop',
  },
];
let chosen = null;
const past = [];

function draw(s) {
  if (s.kind === 'rect')
    return \`<rect data-id="\${s.id}" x="\${s.x}" y="\${s.y}" width="\${s.w}" height="\${s.h}" fill="\${s.color}"/>\`;
  if (s.kind === 'circle')
    return \`<ellipse data-id="\${s.id}" cx="\${s.x + s.w / 2}" cy="\${s.y + s.h / 2}" rx="\${s.w / 2}" ry="\${s.h / 2}" fill="\${s.color}"/>\`;
  return \`<text data-id="\${s.id}" x="\${s.x}" y="\${Math.round(s.y + s.h * 0.8)}" font-size="\${Math.round(s.h * 0.86)}" fill="\${s.color}">\${s.text}</text>\`;
}
function render() {
  $('#art').innerHTML = shapes.map(draw).join('');
  if (chosen) $(\`#art [data-id="\${chosen}"]\`)?.classList.add('on');
}
render();

const remember = () => past.push(structuredClone(shapes));
let start = null;
$('#art').addEventListener('pointerdown', (event) => {
  chosen = Number(event.target.dataset.id) || null;
  if (chosen) {
    remember();
    const s = shapes.find((x) => x.id === chosen);
    start = { x: event.clientX, y: event.clientY, left: s.x, top: s.y };
  }
  render();
});
document.addEventListener('pointermove', (event) => {
  if (!start) return;
  const k = 300 / $('#art').getBoundingClientRect().width;
  const s = shapes.find((x) => x.id === chosen);
  s.x = Math.round(start.left + (event.clientX - start.x) * k);
  s.y = Math.round(start.top + (event.clientY - start.y) * k);
  render();
});
document.addEventListener('pointerup', () => {
  start = null;
});`, test: `return jsx({"do":[["x","(() => { const k = document.querySelector('#art').getBoundingClientRect().width / 300; const e = document.querySelector('[data-id=\\"1\\"]'); e.dispatchEvent(new PointerEvent('pointerdown', { clientX: 50, clientY: 50, bubbles: true })); document.dispatchEvent(new PointerEvent('pointermove', { clientX: 50 + 40 * k, clientY: 50 + 10 * k, bubbles: true })); document.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); document.dispatchEvent(new PointerEvent('pointermove', { clientX: 500, clientY: 500, bubbles: true })); return [shapes[0].x, shapes[0].y, chosen, past.length, past[0][0].x, document.querySelectorAll('.on').length]; })()"]]},["[60, 30, 1, 1, 20, 1]"]);` } },
    { exercise: { task: { en: `**Step 3.** **Tools.** \`[data-add]\` adds an object at (100, 70), 80 × 60, with the colour of \`#color\` (text: \`h: 30\`, \`text: 'Text'\`), and chooses it. A new \`#color\` changes the chosen one. \`#front\` puts it at the end of the list. \`#undo\` takes the last state from \`past\`. \`Delete\` removes the chosen one.`, hi: `**Step 3.** **Tools.** \`[data-add]\` (100, 70) par 80 × 60 object, \`#color\` ke rang ka (text: \`h: 30\`, \`text: 'Text'\`), aur chune. Naya \`#color\` chune hue ko badle. \`#front\` list ke ant mein. \`#undo\` \`past\` se aakhri state. \`Delete\` chuna hataye.` }, html: `<style data-cs>
@layer base {
  html { background: #eceaf5; } body { max-width: 440px; margin: auto; padding: 12px; color: #211c35; font-family: system-ui, sans-serif; } .tools { display: flex; gap: 6px; margin-bottom: 10px; } .tools button, #save { padding: 10px 13px; border: 0; border-radius: 11px; background: white; font: inherit; } #color { width: 42px; height: 42px; padding: 3px; border: 0; border-radius: 11px; background: white; } #art { display: block; width: 100%; border-radius: 14px; background: white; touch-action: none; user-select: none; } #art .on { outline: 2px dashed #5b4bd8; outline-offset: 3px; } #save { margin-top: 10px; background: #5b4bd8; color: white; } pre { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 12px; }
}
</style>
<div class="tools"><button data-add="rect">▭</button><button data-add="circle">◯</button><button data-add="text">T</button><input id="color" type="color" value="#e4572e" aria-label="Colour"><button id="front">To front</button><button id="undo">↶</button></div>
<svg id="art" viewBox="0 0 300 220"></svg><button id="save">Save as SVG</button><pre id="out"></pre>`, starter: `const $ = (selector) => document.querySelector(selector);
let shapes = [
  { id: 1, kind: 'rect', x: 20, y: 20, w: 120, h: 80, color: '#1d3557' },
  { id: 2, kind: 'circle', x: 110, y: 60, w: 90, h: 90, color: '#f4a261' },
  {
    id: 3,
    kind: 'text',
    x: 40,
    y: 170,
    w: 120,
    h: 30,
    color: '#211c35',
    text: 'Tea shop',
  },
];
let chosen = null;
const past = [];

function draw(s) {
  if (s.kind === 'rect')
    return \`<rect data-id="\${s.id}" x="\${s.x}" y="\${s.y}" width="\${s.w}" height="\${s.h}" fill="\${s.color}"/>\`;
  if (s.kind === 'circle')
    return \`<ellipse data-id="\${s.id}" cx="\${s.x + s.w / 2}" cy="\${s.y + s.h / 2}" rx="\${s.w / 2}" ry="\${s.h / 2}" fill="\${s.color}"/>\`;
  return \`<text data-id="\${s.id}" x="\${s.x}" y="\${Math.round(s.y + s.h * 0.8)}" font-size="\${Math.round(s.h * 0.86)}" fill="\${s.color}">\${s.text}</text>\`;
}
function render() {
  $('#art').innerHTML = shapes.map(draw).join('');
  if (chosen) $(\`#art [data-id="\${chosen}"]\`)?.classList.add('on');
}
render();

const remember = () => past.push(structuredClone(shapes));
let start = null;
$('#art').addEventListener('pointerdown', (event) => {
  chosen = Number(event.target.dataset.id) || null;
  if (chosen) {
    remember();
    const s = shapes.find((x) => x.id === chosen);
    start = { x: event.clientX, y: event.clientY, left: s.x, top: s.y };
  }
  render();
});
document.addEventListener('pointermove', (event) => {
  if (!start) return;
  const k = 300 / $('#art').getBoundingClientRect().width;
  const s = shapes.find((x) => x.id === chosen);
  s.x = Math.round(start.left + (event.clientX - start.x) * k);
  s.y = Math.round(start.top + (event.clientY - start.y) * k);
  render();
});
document.addEventListener('pointerup', () => {
  start = null;
});

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let shapes = [
  { id: 1, kind: 'rect', x: 20, y: 20, w: 120, h: 80, color: '#1d3557' },
  { id: 2, kind: 'circle', x: 110, y: 60, w: 90, h: 90, color: '#f4a261' },
  {
    id: 3,
    kind: 'text',
    x: 40,
    y: 170,
    w: 120,
    h: 30,
    color: '#211c35',
    text: 'Tea shop',
  },
];
let chosen = null;
const past = [];

function draw(s) {
  if (s.kind === 'rect')
    return \`<rect data-id="\${s.id}" x="\${s.x}" y="\${s.y}" width="\${s.w}" height="\${s.h}" fill="\${s.color}"/>\`;
  if (s.kind === 'circle')
    return \`<ellipse data-id="\${s.id}" cx="\${s.x + s.w / 2}" cy="\${s.y + s.h / 2}" rx="\${s.w / 2}" ry="\${s.h / 2}" fill="\${s.color}"/>\`;
  return \`<text data-id="\${s.id}" x="\${s.x}" y="\${Math.round(s.y + s.h * 0.8)}" font-size="\${Math.round(s.h * 0.86)}" fill="\${s.color}">\${s.text}</text>\`;
}
function render() {
  $('#art').innerHTML = shapes.map(draw).join('');
  if (chosen) $(\`#art [data-id="\${chosen}"]\`)?.classList.add('on');
}
render();

const remember = () => past.push(structuredClone(shapes));
let start = null;
$('#art').addEventListener('pointerdown', (event) => {
  chosen = Number(event.target.dataset.id) || null;
  if (chosen) {
    remember();
    const s = shapes.find((x) => x.id === chosen);
    start = { x: event.clientX, y: event.clientY, left: s.x, top: s.y };
  }
  render();
});
document.addEventListener('pointermove', (event) => {
  if (!start) return;
  const k = 300 / $('#art').getBoundingClientRect().width;
  const s = shapes.find((x) => x.id === chosen);
  s.x = Math.round(start.left + (event.clientX - start.x) * k);
  s.y = Math.round(start.top + (event.clientY - start.y) * k);
  render();
});
document.addEventListener('pointerup', () => {
  start = null;
});

function change(work) {
  remember();
  work();
  render();
}
const pick = () => shapes.find((s) => s.id === chosen);
for (const b of document.querySelectorAll('[data-add]')) {
  b.addEventListener('click', () =>
    change(() => {
      const kind = b.dataset.add;
      const id = Math.max(0, ...shapes.map((s) => s.id)) + 1;
      shapes.push({
        id,
        kind,
        x: 100,
        y: 70,
        w: 80,
        h: kind === 'text' ? 30 : 60,
        color: $('#color').value,
        ...(kind === 'text' ? { text: 'Text' } : {}),
      });
      chosen = id;
    }),
  );
}
$('#color').addEventListener(
  'input',
  () => pick() && change(() => (pick().color = $('#color').value)),
);
$('#front').addEventListener(
  'click',
  () =>
    pick() &&
    change(
      () => (shapes = [...shapes.filter((s) => s.id !== chosen), pick()]),
    ),
);
$('#undo').addEventListener('click', () => {
  if (past.length) shapes = past.pop();
  render();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Delete' && pick())
    change(() => (shapes = shapes.filter((s) => s.id !== chosen)));
});`, test: `return jsx({"do":[["click","[data-add=\\"circle\\"]"],["x","[shapes.at(-1), chosen]"],["input","#color","#00aa55"],["x","shapes.at(-1).color"],["key","page","Delete"],["x","shapes.length"],["click","#undo"],["click","#undo"],["x","[shapes.length, shapes.at(-1).color]"],["x","(() => { chosen = 1; document.querySelector('#front').click(); return shapes.map((s) => s.id); })()"]]},[["[{ id: 4, kind: \\"circle\\", x: 100, y: 70, w: 80, h: 60, color: \\"#e4572e\\" }, 4]","[{ color: \\"#e4572e\\", h: 60, id: 4, kind: \\"circle\\", w: 80, x: 100, y: 70 }, 4]"],"\\"#00aa55\\"","3","[4, \\"#e4572e\\"]","[2, 3, 4, 1]"]);` } },
    { exercise: { task: { en: '**Step 4.** **Export.** `#save` writes the complete SVG file into `#out`: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220">…</svg>` without `data-id` and without the class.', hi: '**Step 4.** **Export.** `#save` poori SVG file `#out` mein likhe: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220">…</svg>`, bina `data-id` aur bina class.' }, html: `<style data-cs>
@layer base {
  html { background: #eceaf5; } body { max-width: 440px; margin: auto; padding: 12px; color: #211c35; font-family: system-ui, sans-serif; } .tools { display: flex; gap: 6px; margin-bottom: 10px; } .tools button, #save { padding: 10px 13px; border: 0; border-radius: 11px; background: white; font: inherit; } #color { width: 42px; height: 42px; padding: 3px; border: 0; border-radius: 11px; background: white; } #art { display: block; width: 100%; border-radius: 14px; background: white; touch-action: none; user-select: none; } #art .on { outline: 2px dashed #5b4bd8; outline-offset: 3px; } #save { margin-top: 10px; background: #5b4bd8; color: white; } pre { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 12px; }
}
</style>
<div class="tools"><button data-add="rect">▭</button><button data-add="circle">◯</button><button data-add="text">T</button><input id="color" type="color" value="#e4572e" aria-label="Colour"><button id="front">To front</button><button id="undo">↶</button></div>
<svg id="art" viewBox="0 0 300 220"></svg><button id="save">Save as SVG</button><pre id="out"></pre>`, starter: `const $ = (selector) => document.querySelector(selector);
let shapes = [
  { id: 1, kind: 'rect', x: 20, y: 20, w: 120, h: 80, color: '#1d3557' },
  { id: 2, kind: 'circle', x: 110, y: 60, w: 90, h: 90, color: '#f4a261' },
  {
    id: 3,
    kind: 'text',
    x: 40,
    y: 170,
    w: 120,
    h: 30,
    color: '#211c35',
    text: 'Tea shop',
  },
];
let chosen = null;
const past = [];

function draw(s) {
  if (s.kind === 'rect')
    return \`<rect data-id="\${s.id}" x="\${s.x}" y="\${s.y}" width="\${s.w}" height="\${s.h}" fill="\${s.color}"/>\`;
  if (s.kind === 'circle')
    return \`<ellipse data-id="\${s.id}" cx="\${s.x + s.w / 2}" cy="\${s.y + s.h / 2}" rx="\${s.w / 2}" ry="\${s.h / 2}" fill="\${s.color}"/>\`;
  return \`<text data-id="\${s.id}" x="\${s.x}" y="\${Math.round(s.y + s.h * 0.8)}" font-size="\${Math.round(s.h * 0.86)}" fill="\${s.color}">\${s.text}</text>\`;
}
function render() {
  $('#art').innerHTML = shapes.map(draw).join('');
  if (chosen) $(\`#art [data-id="\${chosen}"]\`)?.classList.add('on');
}
render();

const remember = () => past.push(structuredClone(shapes));
let start = null;
$('#art').addEventListener('pointerdown', (event) => {
  chosen = Number(event.target.dataset.id) || null;
  if (chosen) {
    remember();
    const s = shapes.find((x) => x.id === chosen);
    start = { x: event.clientX, y: event.clientY, left: s.x, top: s.y };
  }
  render();
});
document.addEventListener('pointermove', (event) => {
  if (!start) return;
  const k = 300 / $('#art').getBoundingClientRect().width;
  const s = shapes.find((x) => x.id === chosen);
  s.x = Math.round(start.left + (event.clientX - start.x) * k);
  s.y = Math.round(start.top + (event.clientY - start.y) * k);
  render();
});
document.addEventListener('pointerup', () => {
  start = null;
});

function change(work) {
  remember();
  work();
  render();
}
const pick = () => shapes.find((s) => s.id === chosen);
for (const b of document.querySelectorAll('[data-add]')) {
  b.addEventListener('click', () =>
    change(() => {
      const kind = b.dataset.add;
      const id = Math.max(0, ...shapes.map((s) => s.id)) + 1;
      shapes.push({
        id,
        kind,
        x: 100,
        y: 70,
        w: 80,
        h: kind === 'text' ? 30 : 60,
        color: $('#color').value,
        ...(kind === 'text' ? { text: 'Text' } : {}),
      });
      chosen = id;
    }),
  );
}
$('#color').addEventListener(
  'input',
  () => pick() && change(() => (pick().color = $('#color').value)),
);
$('#front').addEventListener(
  'click',
  () =>
    pick() &&
    change(
      () => (shapes = [...shapes.filter((s) => s.id !== chosen), pick()]),
    ),
);
$('#undo').addEventListener('click', () => {
  if (past.length) shapes = past.pop();
  render();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Delete' && pick())
    change(() => (shapes = shapes.filter((s) => s.id !== chosen)));
});

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
let shapes = [
  { id: 1, kind: 'rect', x: 20, y: 20, w: 120, h: 80, color: '#1d3557' },
  { id: 2, kind: 'circle', x: 110, y: 60, w: 90, h: 90, color: '#f4a261' },
  {
    id: 3,
    kind: 'text',
    x: 40,
    y: 170,
    w: 120,
    h: 30,
    color: '#211c35',
    text: 'Tea shop',
  },
];
let chosen = null;
const past = [];

function draw(s) {
  if (s.kind === 'rect')
    return \`<rect data-id="\${s.id}" x="\${s.x}" y="\${s.y}" width="\${s.w}" height="\${s.h}" fill="\${s.color}"/>\`;
  if (s.kind === 'circle')
    return \`<ellipse data-id="\${s.id}" cx="\${s.x + s.w / 2}" cy="\${s.y + s.h / 2}" rx="\${s.w / 2}" ry="\${s.h / 2}" fill="\${s.color}"/>\`;
  return \`<text data-id="\${s.id}" x="\${s.x}" y="\${Math.round(s.y + s.h * 0.8)}" font-size="\${Math.round(s.h * 0.86)}" fill="\${s.color}">\${s.text}</text>\`;
}
function render() {
  $('#art').innerHTML = shapes.map(draw).join('');
  if (chosen) $(\`#art [data-id="\${chosen}"]\`)?.classList.add('on');
}
render();

const remember = () => past.push(structuredClone(shapes));
let start = null;
$('#art').addEventListener('pointerdown', (event) => {
  chosen = Number(event.target.dataset.id) || null;
  if (chosen) {
    remember();
    const s = shapes.find((x) => x.id === chosen);
    start = { x: event.clientX, y: event.clientY, left: s.x, top: s.y };
  }
  render();
});
document.addEventListener('pointermove', (event) => {
  if (!start) return;
  const k = 300 / $('#art').getBoundingClientRect().width;
  const s = shapes.find((x) => x.id === chosen);
  s.x = Math.round(start.left + (event.clientX - start.x) * k);
  s.y = Math.round(start.top + (event.clientY - start.y) * k);
  render();
});
document.addEventListener('pointerup', () => {
  start = null;
});

function change(work) {
  remember();
  work();
  render();
}
const pick = () => shapes.find((s) => s.id === chosen);
for (const b of document.querySelectorAll('[data-add]')) {
  b.addEventListener('click', () =>
    change(() => {
      const kind = b.dataset.add;
      const id = Math.max(0, ...shapes.map((s) => s.id)) + 1;
      shapes.push({
        id,
        kind,
        x: 100,
        y: 70,
        w: 80,
        h: kind === 'text' ? 30 : 60,
        color: $('#color').value,
        ...(kind === 'text' ? { text: 'Text' } : {}),
      });
      chosen = id;
    }),
  );
}
$('#color').addEventListener(
  'input',
  () => pick() && change(() => (pick().color = $('#color').value)),
);
$('#front').addEventListener(
  'click',
  () =>
    pick() &&
    change(
      () => (shapes = [...shapes.filter((s) => s.id !== chosen), pick()]),
    ),
);
$('#undo').addEventListener('click', () => {
  if (past.length) shapes = past.pop();
  render();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Delete' && pick())
    change(() => (shapes = shapes.filter((s) => s.id !== chosen)));
});

$('#save').addEventListener('click', () => {
  const inside = shapes
    .map(draw)
    .join('')
    .replace(/ data-id="\\d+"/g, '');
  $('#out').textContent =
    \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220">\${inside}</svg>\`;
});`, test: `return jsx({"do":[["click","#save"],["x","(() => { const t = document.querySelector('#out').textContent; const d = new DOMParser().parseFromString(t, 'image/svg+xml'); return [d.querySelector('parsererror') === null, d.documentElement.children.length, t.includes('data-id'), t.slice(0, 40)]; })()"]]},["[true, 3, false, \\"<svg xmlns=\\\\\\"http://www.w3.org/2000/svg\\\\\\" \\"]"]);` } },
  ],
};
