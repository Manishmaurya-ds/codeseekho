export default {
  id: 'js-rare-canvas',
  title: { en: 'Canvas: the special paints', hi: 'Canvas: special rang' },
  blocks: [
    { exercise: { task: { en: '`createRadialGradient(x0, y0, r0, x1, y1, r1)`: a glowing sun: from the middle (160, 110) with radius 5 `#fff7c2` to radius 90 `#ff7a1800` (transparent). Fill the whole picture.', hi: '`createRadialGradient(x0, y0, r0, x1, y1, r1)`: chamakta suraj: beech (160, 110) radius 5 `#fff7c2` se radius 90 `#ff7a1800` (transparent). Poori picture bharo.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #10141f; color: #dfe6f3; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 420px; border-radius: 16px; background: #1b2233; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `const canvas = document.querySelector('#c');
const c = canvas.getContext('2d');
const sun = c.createRadialGradient(160, 110, 5, 160, 110, 90);
sun.addColorStop(0, '#fff7c2');
sun.addColorStop(1, '#ff7a1800');
c.fillStyle = sun;
c.fillRect(0, 0, canvas.width, canvas.height);`, test: `return jsx({"do":[["x","(() => { const p = (x, y) => document.querySelector('#c').getContext('2d').getImageData(x, y, 1, 1).data; return [p(160, 110)[3], p(160, 110)[0] > 250, p(5, 5)[3], p(210, 110)[3] > 40]; })()"]]},["[255, true, 0, true]"]);` } },
    { exercise: { task: { en: '`createConicGradient(angle, x, y)`: a colour wheel: circle around (160, 110), radius 90, seven colours `hsl(0 90% 60%)`, `hsl(60 …)` … `hsl(360 …)` at the places 0, 1/6 … 1.', hi: '`createConicGradient(angle, x, y)`: colour wheel: (160, 110) ke gird circle, radius 90, saat rang `hsl(0 90% 60%)`, `hsl(60 …)` … `hsl(360 …)`, jagah 0, 1/6 … 1.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #10141f; color: #dfe6f3; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 420px; border-radius: 16px; background: #1b2233; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `const c = document.querySelector('#c').getContext('2d');
const wheel = c.createConicGradient(0, 160, 110);
for (let i = 0; i <= 6; i++)
  wheel.addColorStop(i / 6, \`hsl(\${i * 60} 90% 60%)\`);
c.fillStyle = wheel;
c.beginPath();
c.arc(160, 110, 90, 0, Math.PI * 2);
c.fill();`, test: `return jsx({"do":[["x","(() => { const p = (x, y) => [...document.querySelector('#c').getContext('2d').getImageData(x, y, 1, 1).data]; const [r, , , a] = p(230, 112); const left = p(90, 110); return [r > 230, a, left[0] < 90 && left[2] > 200, p(5, 5)[3]]; })()"]]},["[true, 255, true, 0]"]);` } },
    { exercise: { task: { en: `\`createPattern(tile, 'repeat')\`: draw a tile of 20 × 20 on a second canvas (\`document.createElement('canvas')\`): \`#2a9d8f\`, with a 10 × 10 square \`#e9c46a\` at the top left; fill the whole picture with it.`, hi: `\`createPattern(tile, 'repeat')\`: doosre canvas (\`document.createElement('canvas')\`) par 20 × 20 tile: \`#2a9d8f\`, upar-baayein 10 × 10 square \`#e9c46a\`; poori picture usse bharo.` }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #10141f; color: #dfe6f3; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 420px; border-radius: 16px; background: #1b2233; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `const canvas = document.querySelector('#c');
const c = canvas.getContext('2d');
const tile = document.createElement('canvas');
tile.width = tile.height = 20;
const t = tile.getContext('2d');
t.fillStyle = '#2a9d8f';
t.fillRect(0, 0, 20, 20);
t.fillStyle = '#e9c46a';
t.fillRect(0, 0, 10, 10);
c.fillStyle = c.createPattern(tile, 'repeat');
c.fillRect(0, 0, canvas.width, canvas.height);`, test: `return jsx({"do":[["x","(() => { const p = (x, y) => [...document.querySelector('#c').getContext('2d').getImageData(x, y, 1, 1).data].slice(0, 3); return [p(5, 5), p(15, 5), p(205, 105), p(215, 115)]; })()"]]},["[[233, 196, 106], [42, 157, 143], [233, 196, 106], [42, 157, 143]]"]);` } },
    { exercise: { task: { en: '`measureText`: `lines(c, text, width)` breaks a text into lines that are not wider than `width` (a single long word stays whole). Draw the lines of the given text at 200 px width, 24 px apart.', hi: '`measureText`: `lines(c, text, width)` text ko `width` se zyada chaudi na ho aisi lines mein tode (akela lamba word poora). Diye text ki lines 200 px width, 24 px doori par draw.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #10141f; color: #dfe6f3; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 420px; border-radius: 16px; background: #1b2233; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: `const c = document.querySelector('#c').getContext('2d');
c.font = '18px monospace';
c.fillStyle = '#dfe6f3';
const text =
  'The kettle sings in the morning and the whole street wakes up';`, solution: `const c = document.querySelector('#c').getContext('2d');
c.font = '18px monospace';
c.fillStyle = '#dfe6f3';
const text =
  'The kettle sings in the morning and the whole street wakes up';

function lines(c, text, width) {
  const out = [];
  let line = '';
  for (const word of text.split(' ')) {
    const longer = line ? \`\${line} \${word}\` : word;
    if (line && c.measureText(longer).width > width) {
      out.push(line);
      line = word;
    } else line = longer;
  }
  return [...out, line];
}
lines(c, text, 200).forEach((l, i) => c.fillText(l, 20, 40 + i * 24));`, test: `return jsx({"do":[["x","(() => { const all = lines(c, text, 200); return [all.join(' ') === text, all.length > 1, all.every((l) => c.measureText(l).width <= 200), lines(c, 'Donaudampfschifffahrtsgesellschaft tea', 50).length]; })()"]]},["[true, true, true, 2]"]);` } },
    { exercise: { task: { en: '`OffscreenCanvas` draws without a page, even inside of a worker. Write `makeStar(size, color)`: gives an `OffscreenCanvas` with a filled star (5 points); draw it three times with `drawImage` at x = 40, 130, 220.', hi: '`OffscreenCanvas` page ke bina draw karta hai, worker mein bhi. `makeStar(size, color)` likho: bhara star (5 kone) wala `OffscreenCanvas`; `drawImage` se teen baar x = 40, 130, 220 par.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #10141f; color: #dfe6f3; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 420px; border-radius: 16px; background: #1b2233; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `function makeStar(size, color) {
  const off = new OffscreenCanvas(size, size);
  const o = off.getContext('2d');
  o.fillStyle = color;
  o.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? size * 0.2 : size * 0.48;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    o.lineTo(size / 2 + r * Math.cos(a), size / 2 + r * Math.sin(a));
  }
  o.fill();
  return off;
}
const c = document.querySelector('#c').getContext('2d');
const star = makeStar(60, '#ffd166');
for (const x of [40, 130, 220]) c.drawImage(star, x, 70);`, test: `return jsx({"do":[["x","(() => { const s = makeStar(40, '#f00'); const a = (x) => document.querySelector('#c').getContext('2d').getImageData(x, 100, 1, 1).data[3] > 0; return [s.width, s.constructor.name, a(70), a(160), a(250), a(115)]; })()"]]},["[40, \\"OffscreenCanvas\\", true, true, true, false]"]);` } },
  ],
};
