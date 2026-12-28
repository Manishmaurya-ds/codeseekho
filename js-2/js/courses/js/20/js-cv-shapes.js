export default {
  id: 'js-cv-shapes',
  title: { en: 'Canvas: draw with pixels', hi: 'Canvas: pixels se drawing' },
  blocks: [
    { en: `\`<canvas>\` is an empty picture. You get a pen for it: \`const c = canvas.getContext('2d')\`. The point (0, 0) is **top left**, y grows **downwards**.

- \`c.fillStyle = 'tomato'\`, \`c.fillRect(x, y, width, height)\`; \`strokeStyle\`, \`lineWidth\`, \`strokeRect\`; \`clearRect\`
- Paths: \`c.beginPath(); c.moveTo(x, y); c.lineTo(x, y); c.stroke();\` or \`c.fill()\`
- Circle: \`c.arc(x, y, radius, 0, Math.PI * 2)\`
- Text: \`c.font = '20px sans-serif'; c.fillText('Hi', x, y)\`; \`textAlign\`, \`textBaseline\`
- Also: \`roundRect\`, \`quadraticCurveTo\`, \`bezierCurveTo\`, \`ellipse\`, \`new Path2D('M0 0L…')\`

What is drawn stays as pixels. The canvas knows no "objects": to move something you erase and draw again.`, hi: `\`<canvas>\` khaali tasveer hai. Uska pen: \`const c = canvas.getContext('2d')\`. Point (0, 0) **upar baayein**, y **neeche** badhta hai.

- \`c.fillStyle = 'tomato'\`, \`c.fillRect(x, y, width, height)\`; \`strokeStyle\`, \`lineWidth\`, \`strokeRect\`; \`clearRect\`
- Paths: \`c.beginPath(); c.moveTo(x, y); c.lineTo(x, y); c.stroke();\` ya \`c.fill()\`
- Circle: \`c.arc(x, y, radius, 0, Math.PI * 2)\`
- Text: \`c.font = '20px sans-serif'; c.fillText('Hi', x, y)\`; \`textAlign\`, \`textBaseline\`
- Aur: \`roundRect\`, \`quadraticCurveTo\`, \`bezierCurveTo\`, \`ellipse\`, \`new Path2D('M0 0L…')\`

Jo ban gaya wo pixels hai. Canvas "objects" nahi jaanta: hilane ke liye mitao aur phir banao.` },
    { title: { en: 'An evening', hi: 'Ek shaam' }, code: `const c = document.querySelector('#cv').getContext('2d');
const sky = c.createLinearGradient(0, 0, 0, 200);
sky.addColorStop(0, '#1e1b4b');
sky.addColorStop(0.7, '#f97316');
sky.addColorStop(1, '#fde68a');
c.fillStyle = sky;
c.fillRect(0, 0, 300, 200);

c.fillStyle = '#fff7ed';
c.beginPath();
c.arc(210, 120, 26, 0, Math.PI * 2);
c.fill();

c.fillStyle = '#0f172a';
c.beginPath();
c.moveTo(0, 200);
for (const [x, y] of [[0, 150], [60, 105], [110, 150], [160, 120], [230, 165], [300, 130], [300, 200]]) c.lineTo(x, y);
c.fill();
c.font = '600 18px Georgia';
c.fillText('Evening', 14, 30);`, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #f8fafc; }
}
</style>
<canvas id="cv" width="300" height="200"></canvas>` },
    { warn: { en: 'Set the size with the attributes `width` and `height`. If you set it only in the CSS, the picture is stretched and blurred. For sharp phones: width and height × `devicePixelRatio`, then `c.scale(ratio, ratio)`.', hi: 'Size `width` aur `height` attributes se do. Sirf CSS se dene par tasveer khinch kar dhundhli. Sharp phones ke liye: width aur height × `devicePixelRatio`, phir `c.scale(ratio, ratio)`.' } },
    { exercise: { task: { en: 'Fill the whole canvas with `rgb(20, 40, 80)` and draw a square of `rgb(255, 200, 0)` with 50 px sides exactly in the middle.', hi: 'Poora canvas `rgb(20, 40, 80)` se bharo aur theek beech mein `rgb(255, 200, 0)` ka 50 px square.' }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #f8fafc; }
}
</style>
<canvas id="cv" width="300" height="200"></canvas>`, starter: '', solution: `const canvas = document.querySelector('#cv');
const c = canvas.getContext('2d');
c.fillStyle = 'rgb(20, 40, 80)';
c.fillRect(0, 0, canvas.width, canvas.height);
c.fillStyle = 'rgb(255, 200, 0)';
c.fillRect(canvas.width / 2 - 25, canvas.height / 2 - 25, 50, 50);`, test: `return jsx({"do":[["x","(() => { const c = document.querySelector('#cv').getContext('2d'); const p = (x, y) => [...c.getImageData(x, y, 1, 1).data].slice(0, 3).join(); return [p(5, 5), p(150, 100), p(126, 76), p(174, 124), p(122, 100), p(178, 100), p(295, 195)]; })()"]]},["[\\"20,40,80\\", \\"255,200,0\\", \\"255,200,0\\", \\"255,200,0\\", \\"20,40,80\\", \\"20,40,80\\", \\"20,40,80\\"]"]);` } },
    { exercise: { task: { en: 'Write `circle(x, y, r, color)` that draws a filled circle, and use it for a traffic light: red at (150, 40), yellow at (150, 100), green at (150, 160), radius 25.', hi: '`circle(x, y, r, color)` likho jo bhara circle banaye, aur traffic light: red (150, 40), yellow (150, 100), green (150, 160), radius 25.' }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #f8fafc; }
}
</style>
<canvas id="cv" width="300" height="200"></canvas>`, starter: '', solution: `const c = document.querySelector('#cv').getContext('2d');
function circle(x, y, r, color) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
}
circle(150, 40, 25, 'red');
circle(150, 100, 25, 'yellow');
circle(150, 160, 25, 'green');`, test: `return jsx({"do":[["x","(() => { const c = document.querySelector('#cv').getContext('2d'); const p = (x, y) => [...c.getImageData(x, y, 1, 1).data].join(); return [p(150, 40), p(150, 100), p(150, 160), p(150, 70), p(170, 40), p(172, 60)]; })()"]]},["[\\"255,0,0,255\\", \\"255,255,0,255\\", \\"0,128,0,255\\", \\"0,0,0,0\\", \\"255,0,0,255\\", \\"0,0,0,0\\"]"]);` } },
    { exercise: { task: { en: 'Draw a chessboard of 8 × 8 fields with 20 px each, starting at (0, 0): the first field white, black ones in `#000`.', hi: '8 × 8 ka chessboard, har field 20 px, (0, 0) se: pehla field white, kaale `#000`.' }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #f8fafc; }
}
</style>
<canvas id="cv" width="300" height="200"></canvas>`, starter: '', solution: `const c = document.querySelector('#cv').getContext('2d');
for (let y = 0; y < 8; y++) {
  for (let x = 0; x < 8; x++) {
    c.fillStyle = (x + y) % 2 ? '#000' : '#fff';
    c.fillRect(x * 20, y * 20, 20, 20);
  }
}`, test: `return jsx({"do":[["x","(() => { const c = document.querySelector('#cv').getContext('2d'); const p = (x, y) => (c.getImageData(x * 20 + 10, y * 20 + 10, 1, 1).data[3] === 0 ? '-' : c.getImageData(x * 20 + 10, y * 20 + 10, 1, 1).data[0] ? 'w' : 'b'); return [0, 1, 7, 8].map((y) => [0, 1, 2, 7, 8].map((x) => p(x, y)).join('')); })()"]]},["[\\"wbwb-\\", \\"bwbw-\\", \\"bwbw-\\", \\"-----\\"]"]);` } },
    { exercise: { task: { en: 'Write `bars(values)`: a bar chart over the whole canvas. Each bar is `300 / n` wide, the biggest value is 200 high, the bars stand at the bottom, colour `#2563eb`. Clear the canvas first.', hi: '`bars(values)` likho: poore canvas ka bar chart. Har bar `300 / n` chauda, sabse badi value 200 oonchi, bars neeche se, rang `#2563eb`. Pehle canvas saaf.' }, html: `<style data-cs>
@layer base {
  canvas { max-width: 100%; border-radius: 14px; background: #f8fafc; }
}
</style>
<canvas id="cv" width="300" height="200"></canvas>`, starter: '', solution: `const c = document.querySelector('#cv').getContext('2d');
function bars(values) {
  c.clearRect(0, 0, 300, 200);
  const max = Math.max(...values);
  const w = 300 / values.length;
  c.fillStyle = '#2563eb';
  values.forEach((v, i) => {
    const h = (v / max) * 200;
    c.fillRect(i * w, 200 - h, w, h);
  });
}
bars([3, 6, 4, 9]);`, test: `return jsx({"do":[["x","(() => { const heights = (n) => Array.from({ length: n }, (_, i) => { const d = document.querySelector('#cv').getContext('2d').getImageData(Math.floor((i + 0.5) * 300 / n), 0, 1, 200).data; let h = 0; for (let y = 0; y < 200; y++) if (d[y * 4 + 3] > 128) h++; return h; }); const c = document.querySelector('#cv'); bars([5, 10]); const a = heights(2); bars([1, 2, 4]); return [a, heights(3)]; })()"]]},["[[100, 200], [50, 100, 200]]"]);` } },
    { quiz: [{ q: { en: 'Where is the point (0, 100)?', hi: 'Point (0, 100) kahan?' }, options: [{ en: 'At the left edge, 100 px from the top', hi: 'Baayein kinare, upar se 100 px' }, { en: 'At the left edge, 100 px from the bottom', hi: 'Baayein kinare, neeche se 100 px' }, { en: '100 px to the right', hi: '100 px daayein' }], answer: 0, why: { en: 'On the screen, y grows downwards.', hi: 'Screen par y neeche badhta hai.' } }] },
  ],
};
