export default {
  id: 'js-cv-more',
  title: { en: 'Practice 2: draw exactly', hi: 'Practice 2: theek-theek draw karo' },
  blocks: [
    { en: 'The checks look at single pixels. So the places in the task count exactly.', hi: 'Checks ek-ek pixel dekhte hain. Isliye task ki jagah theek honi chahiye.' },
    { exercise: { task: { en: 'A progress ring: middle (160, 110), radius 70, line width 18: first the whole circle `#dfe5ef`, then 65 % of it `#2f6fed`, beginning at the top, clockwise.', hi: 'Progress ring: beech (160, 110), radius 70, line width 18: pehle poora circle `#dfe5ef`, phir 65 % `#2f6fed`, upar se, ghadi ki disha.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #eef1f6; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; background: white; border-radius: 14px; box-shadow: 0 4px 18px #0002; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `const c = document.querySelector('#c').getContext('2d');
function ring(part, color) {
  c.beginPath();
  c.arc(160, 110, 70, -Math.PI / 2, -Math.PI / 2 + part * 2 * Math.PI);
  c.strokeStyle = color;
  c.lineWidth = 18;
  c.stroke();
}
ring(1, '#dfe5ef');
ring(0.65, '#2f6fed');`, test: `return jsx({"do":[["x","(() => { const p = (x, y) => [...document.querySelector('#c').getContext('2d').getImageData(x, y, 1, 1).data].slice(0, 3); return [p(230, 110), p(160, 180), p(90, 110), p(160, 110)]; })()"]]},["[[47, 111, 237], [47, 111, 237], [223, 229, 239], [0, 0, 0]]"]);` } },
    { exercise: { task: { en: 'A bar chart for `[30, 80, 55, 100]`: each bar 50 wide, 20 gap, the first at x = 25; the biggest value is 160 high, all stand on y = 200; colour `#17a398`, the biggest `#f25f5c`.', hi: '`[30, 80, 55, 100]` ka bar chart: har bar 50 chauda, 20 gap, pehla x = 25; sabse badi value 160 unchi, sab y = 200 par; rang `#17a398`, sabse bada `#f25f5c`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #eef1f6; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; background: white; border-radius: 14px; box-shadow: 0 4px 18px #0002; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `const c = document.querySelector('#c').getContext('2d');
const data = [30, 80, 55, 100];
const max = Math.max(...data);
data.forEach((v, i) => {
  const h = (v / max) * 160;
  c.fillStyle = v === max ? '#f25f5c' : '#17a398';
  c.fillRect(25 + i * 70, 200 - h, 50, h);
});`, test: `return jsx({"do":[["x","(() => { const p = (x, y) => [...document.querySelector('#c').getContext('2d').getImageData(x, y, 1, 1).data]; return [p(50, 190), p(50, 140)[3], p(120, 80), p(260, 45), p(260, 35)[3], p(85, 190)[3]]; })()"]]},["[[23, 163, 152, 255], 0, [23, 163, 152, 255], [242, 95, 92, 255], 0, 0]"]);` } },
    { exercise: { task: { en: 'A picture without colour: fill the left half with `#3366cc`, the right with `#ffcc00`, then make everything grey with `getImageData`: red, green and blue become `0.3 r + 0.59 g + 0.11 b` (rounded).', hi: 'Bina rang ki picture: left aadha `#3366cc`, right `#ffcc00`, phir `getImageData` se sab grey: red, green, blue = `0.3 r + 0.59 g + 0.11 b` (rounded).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #eef1f6; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; background: white; border-radius: 14px; box-shadow: 0 4px 18px #0002; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `const canvas = document.querySelector('#c');
const c = canvas.getContext('2d');
c.fillStyle = '#3366cc';
c.fillRect(0, 0, 160, 220);
c.fillStyle = '#ffcc00';
c.fillRect(160, 0, 160, 220);
const image = c.getImageData(0, 0, canvas.width, canvas.height);
const d = image.data;
for (let i = 0; i < d.length; i += 4) {
  const grey = Math.round(0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]);
  d[i] = d[i + 1] = d[i + 2] = grey;
}
c.putImageData(image, 0, 0);`, test: `return jsx({"do":[["x","(() => { const p = (x) => [...document.querySelector('#c').getContext('2d').getImageData(x, 100, 1, 1).data]; return [p(20), p(300)]; })()"]]},["[[98, 98, 98, 255], [197, 197, 197, 255]]"]);` } },
    { exercise: { task: { en: `A clock face: 12 lines around (160, 110) from radius 80 to 95, width 4, black; the hour hand for 3 o'clock (length 45, width 6) to the right, the minute hand (length 70, width 3) upwards. Use \`translate\` and \`rotate\`.`, hi: 'Ghadi: (160, 110) ke gird 12 lines radius 80 se 95, width 4, black; 3 baje ka hour hand (length 45, width 6) right, minute hand (length 70, width 3) upar. `translate`, `rotate` use karo.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #eef1f6; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; background: white; border-radius: 14px; box-shadow: 0 4px 18px #0002; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `const c = document.querySelector('#c').getContext('2d');
c.translate(160, 110);
function line(turn, from, to, width) {
  c.save();
  c.rotate(turn * 2 * Math.PI);
  c.beginPath();
  c.moveTo(0, -from);
  c.lineTo(0, -to);
  c.lineWidth = width;
  c.stroke();
  c.restore();
}
for (let i = 0; i < 12; i++) line(i / 12, 80, 95, 4);
line(3 / 12, 0, 45, 6);
line(0, 0, 70, 3);`, test: `return jsx({"do":[["x","(() => { const p = (x, y) => document.querySelector('#c').getContext('2d').getImageData(x, y, 1, 1).data[3] > 100; return [p(160, 22), p(248, 110), p(160, 198), p(200, 110), p(160, 45), p(215, 110), p(160, 170)]; })()"]]},["[true, true, true, true, true, false, false]"]);` } },
    { exercise: { task: { en: 'Hit or not? Draw a triangle (60, 180), (160, 40), (260, 180) as a `Path2D` in `#8338ec` and write `inside(x, y)` with `isPointInPath`.', hi: 'Laga ya nahi? Triangle (60, 180), (160, 40), (260, 180) `Path2D` se `#8338ec` mein, aur `isPointInPath` se `inside(x, y)`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #eef1f6; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; background: white; border-radius: 14px; box-shadow: 0 4px 18px #0002; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `const c = document.querySelector('#c').getContext('2d');
const triangle = new Path2D('M60 180L160 40L260 180Z');
c.fillStyle = '#8338ec';
c.fill(triangle);
const inside = (x, y) => c.isPointInPath(triangle, x, y);`, test: 'return jsx({"do":[["x","[inside(160, 100), inside(70, 60), inside(160, 179), [...c.getImageData(160, 150, 1, 1).data]]"]]},["[true, false, true, [131, 56, 236, 255]]"]);' } },
    { exercise: { task: { en: 'A chess board of 8 × 8 fields of 25 px, beginning at (60, 10): the field at the top left is light (`#f0d9b5`), its neighbour dark (`#b58863`).', hi: '8 × 8 chess board, 25 px fields, (60, 10) se: upar-baayein light (`#f0d9b5`), padosi dark (`#b58863`).' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #eef1f6; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; background: white; border-radius: 14px; box-shadow: 0 4px 18px #0002; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `const c = document.querySelector('#c').getContext('2d');
for (let y = 0; y < 8; y++) {
  for (let x = 0; x < 8; x++) {
    c.fillStyle = (x + y) % 2 ? '#b58863' : '#f0d9b5';
    c.fillRect(60 + x * 25, 10 + y * 25, 25, 25);
  }
}`, test: `return jsx({"do":[["x","(() => { const p = (x, y) => [...document.querySelector('#c').getContext('2d').getImageData(x, y, 1, 1).data].slice(0, 3); return [p(70, 20), p(95, 20), p(70, 45), p(250, 200)]; })()"]]},["[[240, 217, 181], [181, 136, 99], [181, 136, 99], [240, 217, 181]]"]);` } },
    { exercise: { task: { en: 'Particles: write `step(list, dt)`: each `{ x, y, vx, vy, life }` moves on, falls (`vy += 300 * dt`), loses `dt` of its life; dead ones disappear.', hi: 'Particles: `step(list, dt)` likho: har `{ x, y, vx, vy, life }` aage badhe, gire (`vy += 300 * dt`), life `dt` ghate; mare gayab.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #eef1f6; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; background: white; border-radius: 14px; box-shadow: 0 4px 18px #0002; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `function step(list, dt) {
  return list
    .map((p) => ({
      x: p.x + p.vx * dt,
      y: p.y + p.vy * dt,
      vx: p.vx,
      vy: p.vy + 300 * dt,
      life: p.life - dt,
    }))
    .filter((p) => p.life > 0);
}`, test: 'return jsx({"do":[["x","[step([{ x: 0, y: 0, vx: 10, vy: -20, life: 1 }, { x: 0, y: 0, vx: 0, vy: 0, life: 0.1 }], 0.5), step([], 1)]"]]},[["[[{ x: 5, y: -10, vx: 10, vy: 130, life: 0.5 }], []]","[[{ life: 0.5, vx: 10, vy: 130, x: 5, y: -10 }], []]"]]);' } },
    { exercise: { task: { en: 'A line through points that is smooth: `smooth(points)` gives an SVG path: `M x y`, then for each middle of two neighbours a `Q` with the point as the control point, at the end `L` to the last one.', hi: 'Points se smooth line: `smooth(points)` SVG path de: `M x y`, phir har do padosiyon ke beech ke liye `Q` (point control point), ant mein aakhri tak `L`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #eef1f6; font: 16px/1.4 system-ui, sans-serif; } canvas { width: 100%; max-width: 440px; background: white; border-radius: 14px; box-shadow: 0 4px 18px #0002; display: block; }
}
</style>
<canvas id="c" width="320" height="220"></canvas><p id="out"></p>`, starter: '', solution: `function smooth(points) {
  let d = \`M\${points[0].join(' ')}\`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    d += \`Q\${x} \${y} \${(x + nx) / 2} \${(y + ny) / 2}\`;
  }
  return \`\${d}L\${points.at(-1).join(' ')}\`;
}`, test: 'return jsx({"do":[["x","[smooth([[0, 0], [10, 20], [20, 0], [30, 20]]), smooth([[0, 0], [5, 5]])]"]]},["[\\"M0 0Q10 20 15 10Q20 0 25 10L30 20\\", \\"M0 0L5 5\\"]"]);' } },
  ],
};
