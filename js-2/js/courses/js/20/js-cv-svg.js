export default {
  id: 'js-cv-svg',
  title: { en: 'SVG: draw with elements', hi: 'SVG: elements se drawing' },
  blocks: [
    { en: `SVG pictures consist of elements in the page: each circle can be styled with CSS, clicked and changed. It stays sharp at every size. For charts, icons and maps with up to some thousand parts it is better than canvas.

Creating needs the namespace: \`document.createElementNS('http://www.w3.org/2000/svg', 'circle')\`, and \`setAttribute\` for the values.

- Shapes: \`rect\`, \`circle\`, \`line\`, \`polyline points="0,0 10,5"\`, \`path d="M0 0 L10 5"\`, \`text\`, \`g\` (group)
- Drawing a line slowly: \`path.getTotalLength()\`, \`stroke-dasharray\`, \`stroke-dashoffset\`
- \`viewBox="0 0 300 100"\`: your own coordinates, whatever the real size`, hi: `SVG tasveerein page ke elements se banti hain: har circle ko CSS style, click, badlaav. Har size par sharp. Charts, icons, maps (kuch hazaar parts tak) ke liye canvas se behtar.

Banane ke liye namespace: \`document.createElementNS('http://www.w3.org/2000/svg', 'circle')\`, values \`setAttribute\` se.

- Shapes: \`rect\`, \`circle\`, \`line\`, \`polyline points="0,0 10,5"\`, \`path d="M0 0 L10 5"\`, \`text\`, \`g\` (group)
- Line dheere banana: \`path.getTotalLength()\`, \`stroke-dasharray\`, \`stroke-dashoffset\`
- \`viewBox="0 0 300 100"\`: apne coordinates, asli size jo bhi` },
    { title: { en: 'A line chart', hi: 'Line chart' }, code: `const svg = document.querySelector('#pic');
const make = (tag, attributes) => {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, v);
  svg.append(e);
  return e;
};
const values = [12, 30, 22, 48, 41, 60];
const points = values.map((v, i) => [20 + i * 52, 110 - v * 1.6]);
make('polyline', { points: points.map((p) => p.join()).join(' ') });
points.forEach(([cx, cy], i) => {
  const dot = make('circle', { cx, cy, r: 5 });
  const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
  title.textContent = \`Month \${i + 1}: \${values[i]}\`;
  dot.append(title);
});
console.log(svg.children.length, svg.querySelector('polyline').getAttribute('points').split(' ')[0]);`, html: `<style data-cs>
@layer base {
  #pic { max-width: 100%; border-radius: 12px; background: #f8fafc; } #pic circle { fill: #7c3aed; } #pic circle:hover { fill: #f59e0b; } #pic polyline { fill: none; stroke: #7c3aed; stroke-width: 2; }
}
</style>
<svg id="pic" viewBox="0 0 300 120" width="300" height="120"></svg>` },
    { exercise: { task: { en: `Write the function \`polylinePoints\`. Values as text for \`points\`: x from 0 in steps of \`step\`, y = \`height - value\`.

- \`polylinePoints([10, 20, 5], 50, 100)\` → \`"0,90 50,80 100,95"\`
- \`polylinePoints([0], 10, 40)\` → \`"0,40"\``, hi: `Function \`polylinePoints\` likho. Values \`points\` ke text mein: x 0 se \`step\` ke steps mein, y = \`height - value\`.

- \`polylinePoints([10, 20, 5], 50, 100)\` → \`"0,90 50,80 100,95"\`
- \`polylinePoints([0], 10, 40)\` → \`"0,40"\`` }, html: `<style data-cs>
@layer base {
  #pic { max-width: 100%; border-radius: 12px; background: #f8fafc; } #pic circle { fill: #7c3aed; } #pic circle:hover { fill: #f59e0b; } #pic polyline { fill: none; stroke: #7c3aed; stroke-width: 2; }
}
</style>
<svg id="pic" viewBox="0 0 300 120" width="300" height="120"></svg>`, starter: `function polylinePoints(values, step, height) {
  
}`, solution: `function polylinePoints(values, step, height) {
  return values.map((v, i) => \`\${i * step},\${height - v}\`).join(' ');
}`, test: 'return jsx({"f":"polylinePoints","args":["[10, 20, 5], 50, 100","[0], 10, 40"]},["\\"0,90 50,80 100,95\\"","\\"0,40\\""]);' } },
    { exercise: { task: { en: `Write the function \`piePath\`. The path of a piece of a cake: centre (0, 0), radius \`r\`, from angle \`a\` to \`b\` in degrees (0 is at the top, clockwise): \`M0 0 L x y A r r 0 large 1 x y Z\`. Round to one digit.

- \`piePath(10, 0, 90)\` → \`"M0 0 L 0 -10 A 10 10 0 0 1 10 0 Z"\`
- \`piePath(10, 90, 360)\` → \`"M0 0 L 10 0 A 10 10 0 1 1 0 -10 Z"\``, hi: `Function \`piePath\` likho. Cake ke tukde ka path: center (0, 0), radius \`r\`, angle \`a\` se \`b\` degrees (0 upar, clockwise): \`M0 0 L x y A r r 0 large 1 x y Z\`. Ek digit.

- \`piePath(10, 0, 90)\` → \`"M0 0 L 0 -10 A 10 10 0 0 1 10 0 Z"\`
- \`piePath(10, 90, 360)\` → \`"M0 0 L 10 0 A 10 10 0 1 1 0 -10 Z"\`` }, html: `<style data-cs>
@layer base {
  #pic { max-width: 100%; border-radius: 12px; background: #f8fafc; } #pic circle { fill: #7c3aed; } #pic circle:hover { fill: #f59e0b; } #pic polyline { fill: none; stroke: #7c3aed; stroke-width: 2; }
}
</style>
<svg id="pic" viewBox="0 0 300 120" width="300" height="120"></svg>`, starter: `function piePath(r, a, b) {
  
}`, solution: `function piePath(r, a, b) {
  const p = (deg) => {
    const t = ((deg - 90) * Math.PI) / 180;
    return [r * Math.cos(t), r * Math.sin(t)]
      .map((n) => Math.round(n * 10) / 10 + 0)
      .join(' ');
  };
  return \`M0 0 L \${p(a)} A \${r} \${r} 0 \${b - a > 180 ? 1 : 0} 1 \${p(b)} Z\`;
}`, test: 'return jsx({"f":"piePath","args":["10, 0, 90","10, 90, 360"]},["\\"M0 0 L 0 -10 A 10 10 0 0 1 10 0 Z\\"","\\"M0 0 L 10 0 A 10 10 0 1 1 0 -10 Z\\""]);' } },
    { exercise: { task: { en: `Write the function \`niceMax\`. The end of the axis of a chart: the next number of the kind 1, 2, 5, 10, 20, 50, 100 … that is at least as big as the biggest value.

- \`niceMax(7)\` → \`10\`
- \`niceMax(34)\` → \`50\``, hi: `Function \`niceMax\` likho. Chart ki axis ka end: 1, 2, 5, 10, 20, 50, 100 … mein agla jo sabse badi value se kam nahi.

- \`niceMax(7)\` → \`10\`
- \`niceMax(34)\` → \`50\`` }, html: `<style data-cs>
@layer base {
  #pic { max-width: 100%; border-radius: 12px; background: #f8fafc; } #pic circle { fill: #7c3aed; } #pic circle:hover { fill: #f59e0b; } #pic polyline { fill: none; stroke: #7c3aed; stroke-width: 2; }
}
</style>
<svg id="pic" viewBox="0 0 300 120" width="300" height="120"></svg>`, starter: `function niceMax(max) {
  
}`, solution: `function niceMax(max) {
  let p = 10 ** Math.floor(Math.log10(max));
  for (const m of [1, 2, 5, 10]) {
    const n = Math.round(m * p * 1e6) / 1e6;
    if (n >= max) return n;
  }
  return p * 10;
}`, test: 'return jsx({"f":"niceMax","args":["7","34","100","120","0.3"]},["10","50","100","200","0.5"]);' } },
    { exercise: { task: { en: `Write the function \`scaleLinear\`. A function that translates a value from one range into another: \`scaleLinear([0, 50], [100, 0])(25)\` → 50. To be able to check it, it gets the value as the third argument here.

- \`scaleLinear([0, 50], [100, 0], 25)\` → \`50\`
- \`scaleLinear([10, 20], [0, 300], 12)\` → \`60\``, hi: `Function \`scaleLinear\` likho. Value ko ek range se doosri mein: \`[0, 50]\` se \`[100, 0]\`, 25 → 50. Jaanchne ke liye value teesra argument.

- \`scaleLinear([0, 50], [100, 0], 25)\` → \`50\`
- \`scaleLinear([10, 20], [0, 300], 12)\` → \`60\`` }, html: `<style data-cs>
@layer base {
  #pic { max-width: 100%; border-radius: 12px; background: #f8fafc; } #pic circle { fill: #7c3aed; } #pic circle:hover { fill: #f59e0b; } #pic polyline { fill: none; stroke: #7c3aed; stroke-width: 2; }
}
</style>
<svg id="pic" viewBox="0 0 300 120" width="300" height="120"></svg>`, starter: `function scaleLinear([a, b], [c, d], value) {
  
}`, solution: `function scaleLinear([a, b], [c, d], value) {
  return c + ((value - a) / (b - a)) * (d - c);
}`, test: 'return jsx({"f":"scaleLinear","args":["[0, 50], [100, 0], 25","[10, 20], [0, 300], 12","[0, 1], [5, 5], 0.5"]},["50","60","5"]);' } },
    { exercise: { task: { en: 'Write `drawBars(values)`: in `#pic` one `<rect>` per value: width 30, x = `i * 40`, height = value, standing at the bottom (y = `120 - value`). Old bars are removed.', hi: '`drawBars(values)` likho: `#pic` mein har value ka `<rect>`: width 30, x = `i * 40`, height = value, neeche khada (y = `120 - value`). Purane hatao.' }, html: `<style data-cs>
@layer base {
  #pic { max-width: 100%; border-radius: 12px; background: #f8fafc; } #pic circle { fill: #7c3aed; } #pic circle:hover { fill: #f59e0b; } #pic polyline { fill: none; stroke: #7c3aed; stroke-width: 2; }
}
</style>
<svg id="pic" viewBox="0 0 300 120" width="300" height="120"></svg>`, starter: '', solution: `function drawBars(values) {
  document.querySelector('#pic').replaceChildren(
    ...values.map((v, i) => {
      const r = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'rect',
      );
      const a = { x: i * 40, y: 120 - v, width: 30, height: v };
      for (const [k, x] of Object.entries(a)) r.setAttribute(k, x);
      return r;
    }),
  );
}
drawBars([50, 80, 30]);`, test: `return jsx({"do":[["x","(() => { drawBars([10, 60]); return [...document.querySelectorAll('#pic rect')].map((r) => { const b = r.getBBox(); return [b.x, b.y, b.width, b.height]; }); })()"],["x","(() => { drawBars([10]); return document.querySelector('#pic rect').namespaceURI; })()"]]},["[[0, 110, 30, 10], [40, 60, 30, 60]]","\\"http://www.w3.org/2000/svg\\""]);` } },
    { quiz: [{ q: { en: 'A map with 40 states, each clickable. Canvas or SVG?', hi: '40 states ka map, har ek clickable. Canvas ya SVG?' }, options: ['Canvas', 'SVG'], answer: 1, why: { en: 'Each state is an element with its own events and styles. Canvas for thousands of moving things.', hi: 'Har state apna element, events aur styles ke saath. Canvas hazaaron hilti cheezon ke liye.' } }] },
  ],
};
