export default {
  id: 'js-cv-pixels',
  title: { en: 'Pixels, pictures, transformations', hi: 'Pixels, pictures, transformations' },
  blocks: [
    { en: `- \`c.drawImage(image, x, y, width, height)\`: a picture, a video or another canvas
- \`c.getImageData(x, y, w, h).data\`: a long list: red, green, blue, opacity, red, green … each 0 to 255. Change it and write it back with \`putImageData\`: your own filters!
- \`c.save()\`, \`c.translate(x, y)\`, \`c.rotate(angle)\`, \`c.scale(a, b)\`, \`c.restore()\`: move the paper instead of the pen. Angles are in radians: \`degrees * Math.PI / 180\`
- \`c.globalAlpha\`, \`c.shadowBlur\`, \`c.globalCompositeOperation\`, \`c.filter\`
- \`canvas.toBlob(fn, 'image/webp', 0.8)\`, \`canvas.toDataURL()\`: save as a file`, hi: `- \`c.drawImage(image, x, y, width, height)\`: picture, video ya doosra canvas
- \`c.getImageData(x, y, w, h).data\`: lambi list: red, green, blue, opacity, red, green … har ek 0 se 255. Badlo aur \`putImageData\` se wapas likho: apne filters!
- \`c.save()\`, \`c.translate(x, y)\`, \`c.rotate(angle)\`, \`c.scale(a, b)\`, \`c.restore()\`: pen ki jagah kaagaz hilao. Angles radians mein: \`degrees * Math.PI / 180\`
- \`c.globalAlpha\`, \`c.shadowBlur\`, \`c.globalCompositeOperation\`, \`c.filter\`
- \`canvas.toBlob(fn, 'image/webp', 0.8)\`, \`canvas.toDataURL()\`: file mein save` },
    { title: { en: 'A flower by turning the paper', hi: 'Kaagaz ghuma kar phool' }, code: `const c = document.querySelector('#cv').getContext('2d');
c.translate(120, 80);
for (let i = 0; i < 12; i++) {
  c.save();
  c.rotate((i * 30 * Math.PI) / 180);
  c.fillStyle = \`hsl(\${i * 30} 80% 60% / .75)\`;
  c.beginPath();
  c.ellipse(40, 0, 30, 10, 0, 0, Math.PI * 2);
  c.fill();
  c.restore();
}
console.log(c.getImageData(160, 80, 1, 1).data.length);`, html: '<canvas id="cv" width="240" height="160"></canvas>' },
    { exercise: { task: { en: `Write the function \`toGray\`. Pixels as in \`getImageData\`: set red, green and blue of each pixel to its brightness \`0.3 r + 0.59 g + 0.11 b\` (rounded). Opacity stays. Change the list itself.

- \`toGray([255, 0, 0, 255, 0, 255, 0, 128])\` ⟶ \`[77, 77, 77, 255, 150, 150, 150, 128]\`
- \`toGray([10, 20, 30, 255])\` ⟶ \`[18, 18, 18, 255]\``, hi: `Function \`toGray\` likho. Pixels \`getImageData\` jaise: har pixel ke red, green, blue ko brightness \`0.3 r + 0.59 g + 0.11 b\` (rounded) karo. Opacity rahe. List khud badlo.

- \`toGray([255, 0, 0, 255, 0, 255, 0, 128])\` ⟶ \`[77, 77, 77, 255, 150, 150, 150, 128]\`
- \`toGray([10, 20, 30, 255])\` ⟶ \`[18, 18, 18, 255]\`` }, html: '<canvas id="cv" width="240" height="160"></canvas>', starter: `function toGray(data) {
  
}`, solution: `function toGray(data) {
  for (let i = 0; i < data.length; i += 4) {
    const g = Math.round(
      0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2],
    );
    data[i] = g;
    data[i + 1] = g;
    data[i + 2] = g;
  }
}`, test: 'return jsx({"f":"toGray","args":["[255, 0, 0, 255, 0, 255, 0, 128]","[10, 20, 30, 255]"],"mut":0},["[77, 77, 77, 255, 150, 150, 150, 128]","[18, 18, 18, 255]"]);' } },
    { exercise: { task: { en: `Write the function \`invertColors\`. Turn the colours into their opposite (255 − value), opacity stays.

- \`invertColors([255, 0, 100, 255])\` ⟶ \`[0, 255, 155, 255]\`
- \`invertColors([1, 2, 3, 4, 250, 251, 252, 253])\` ⟶ \`[254, 253, 252, 4, 5, 4, 3, 253]\``, hi: `Function \`invertColors\` likho. Rang ulte (255 − value), opacity rahe.

- \`invertColors([255, 0, 100, 255])\` ⟶ \`[0, 255, 155, 255]\`
- \`invertColors([1, 2, 3, 4, 250, 251, 252, 253])\` ⟶ \`[254, 253, 252, 4, 5, 4, 3, 253]\`` }, html: '<canvas id="cv" width="240" height="160"></canvas>', starter: `function invertColors(data) {
  
}`, solution: `function invertColors(data) {
  for (let i = 0; i < data.length; i += 1)
    if (i % 4 !== 3) data[i] = 255 - data[i];
}`, test: 'return jsx({"f":"invertColors","args":["[255, 0, 100, 255]","[1, 2, 3, 4, 250, 251, 252, 253]"],"mut":0},["[0, 255, 155, 255]","[254, 253, 252, 4, 5, 4, 3, 253]"]);' } },
    { exercise: { task: { en: `Write the function \`brighten\`. Add \`by\` to each colour, but stay between 0 and 255.

- \`brighten([250, 100, 0, 255], 20)\` ⟶ \`[255, 120, 20, 255]\`
- \`brighten([10, 5, 200, 100], -20)\` ⟶ \`[0, 0, 180, 100]\``, hi: `Function \`brighten\` likho. Har rang mein \`by\` jodo, 0 aur 255 ke beech raho.

- \`brighten([250, 100, 0, 255], 20)\` ⟶ \`[255, 120, 20, 255]\`
- \`brighten([10, 5, 200, 100], -20)\` ⟶ \`[0, 0, 180, 100]\`` }, html: '<canvas id="cv" width="240" height="160"></canvas>', starter: `function brighten(data, by) {
  
}`, solution: `function brighten(data, by) {
  for (let i = 0; i < data.length; i++)
    if (i % 4 !== 3) data[i] = Math.min(255, Math.max(0, data[i] + by));
}`, test: 'return jsx({"f":"brighten","args":["[250, 100, 0, 255], 20","[10, 5, 200, 100], -20"],"mut":0},["[255, 120, 20, 255]","[0, 0, 180, 100]"]);' } },
    { exercise: { task: { en: `Write the function \`mirrorRow\`. Mirror a row of pixels (4 numbers each) from left to right.

- \`mirrorRow([1, 1, 1, 1, 2, 2, 2, 2])\` → \`[2, 2, 2, 2, 1, 1, 1, 1]\`
- \`mirrorRow([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])\` → \`[9, 10, 11, 12, 5, 6, 7, 8, 1, 2, 3, 4]\``, hi: `Function \`mirrorRow\` likho. Pixels ki row (har ek 4 numbers) ko mirror karo.

- \`mirrorRow([1, 1, 1, 1, 2, 2, 2, 2])\` → \`[2, 2, 2, 2, 1, 1, 1, 1]\`
- \`mirrorRow([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])\` → \`[9, 10, 11, 12, 5, 6, 7, 8, 1, 2, 3, 4]\`` }, html: '<canvas id="cv" width="240" height="160"></canvas>', starter: `function mirrorRow(row) {
  
}`, solution: `function mirrorRow(row) {
  const out = [];
  for (let i = row.length - 4; i >= 0; i -= 4)
    out.push(...row.slice(i, i + 4));
  return out;
}`, test: 'return jsx({"f":"mirrorRow","args":["[1, 1, 1, 1, 2, 2, 2, 2]","[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]"]},["[2, 2, 2, 2, 1, 1, 1, 1]","[9, 10, 11, 12, 5, 6, 7, 8, 1, 2, 3, 4]"]);' } },
    { exercise: { task: { en: `Write the function \`averageColor\`. The average colour as \`[r, g, b]\`, rounded.

- \`averageColor([0, 0, 0, 255, 255, 255, 255, 255])\` → \`[128, 128, 128]\`
- \`averageColor([10, 20, 30, 255])\` → \`[10, 20, 30]\``, hi: `Function \`averageColor\` likho. Average rang \`[r, g, b]\`, rounded.

- \`averageColor([0, 0, 0, 255, 255, 255, 255, 255])\` → \`[128, 128, 128]\`
- \`averageColor([10, 20, 30, 255])\` → \`[10, 20, 30]\`` }, html: '<canvas id="cv" width="240" height="160"></canvas>', starter: `function averageColor(data) {
  
}`, solution: `function averageColor(data) {
  const sum = [0, 0, 0];
  for (let i = 0; i < data.length; i++)
    if (i % 4 < 3) sum[i % 4] += data[i];
  return sum.map((s) => Math.round(s / (data.length / 4)));
}`, test: 'return jsx({"f":"averageColor","args":["[0, 0, 0, 255, 255, 255, 255, 255]","[10, 20, 30, 255]"]},["[128, 128, 128]","[10, 20, 30]"]);' } },
    { exercise: { task: { en: `Write the function \`fitInside\`. A picture (w × h) is to fit into a box without being cut or stretched: \`[x, y, width, height]\`, centred, whole numbers.

- \`fitInside(400, 200, 100, 100)\` → \`[0, 25, 100, 50]\`
- \`fitInside(100, 300, 200, 150)\` → \`[75, 0, 50, 150]\``, hi: `Function \`fitInside\` likho. Picture (w × h) box mein bina kate-khinche: \`[x, y, width, height]\`, beech mein, poore numbers.

- \`fitInside(400, 200, 100, 100)\` → \`[0, 25, 100, 50]\`
- \`fitInside(100, 300, 200, 150)\` → \`[75, 0, 50, 150]\`` }, html: '<canvas id="cv" width="240" height="160"></canvas>', starter: `function fitInside(w, h, boxW, boxH) {
  
}`, solution: `function fitInside(w, h, boxW, boxH) {
  const s = Math.min(boxW / w, boxH / h);
  return [(boxW - w * s) / 2, (boxH - h * s) / 2, w * s, h * s].map(
    Math.round,
  );
}`, test: 'return jsx({"f":"fitInside","args":["400, 200, 100, 100","100, 300, 200, 150","50, 50, 100, 200"]},["[0, 25, 100, 50]","[75, 0, 50, 150]","[0, 50, 100, 100]"]);' } },
    { exercise: { task: { en: `Write the function \`cover\`. The opposite (like \`object-fit: cover\`): the picture fills the box completely, what sticks out is cut.

- \`cover(400, 200, 100, 100)\` → \`[-50, 0, 200, 100]\`
- \`cover(100, 300, 200, 150)\` → \`[0, -225, 200, 600]\``, hi: `Function \`cover\` likho. Ulta (\`object-fit: cover\` jaisa): picture box poora bhare, bahar ka kate.

- \`cover(400, 200, 100, 100)\` → \`[-50, 0, 200, 100]\`
- \`cover(100, 300, 200, 150)\` → \`[0, -225, 200, 600]\`` }, html: '<canvas id="cv" width="240" height="160"></canvas>', starter: `function cover(w, h, boxW, boxH) {
  
}`, solution: `function cover(w, h, boxW, boxH) {
  const s = Math.max(boxW / w, boxH / h);
  return [(boxW - w * s) / 2, (boxH - h * s) / 2, w * s, h * s].map(
    Math.round,
  );
}`, test: 'return jsx({"f":"cover","args":["400, 200, 100, 100","100, 300, 200, 150"]},["[-50, 0, 200, 100]","[0, -225, 200, 600]"]);' } },
    { exercise: { task: { en: 'Draw a square of 40 px around the middle (120, 80), turned by 45°, in `rgb(200, 0, 100)`.', hi: 'Beech (120, 80) ke gird 40 px ka square, 45° ghuma hua, `rgb(200, 0, 100)`.' }, html: '<canvas id="cv" width="240" height="160"></canvas>', starter: '', solution: `const c = document.querySelector('#cv').getContext('2d');
c.save();
c.translate(120, 80);
c.rotate(Math.PI / 4);
c.fillStyle = 'rgb(200, 0, 100)';
c.fillRect(-20, -20, 40, 40);
c.restore();`, test: `return jsx({"do":[["x","(() => { const c = document.querySelector('#cv').getContext('2d'); const p = (x, y) => c.getImageData(x, y, 1, 1).data[3] > 200; return [p(120, 80), p(120, 56), p(144, 80), p(137, 63), p(103, 97), p(120, 50)]; })()"]]},["[true, true, true, false, false, false]"]);` } },
    { exercise: { task: { en: 'Write `blur(data, width)` … a simple one: `boxBlurRow(values)` gives for a list of numbers the average of each value with its left and right neighbour (at the edge only the existing ones), rounded.', hi: 'Simple blur: `boxBlurRow(values)` numbers ki list mein har value ka uske baayein-daayein padosi ke saath average (kinare par sirf jo hain), rounded.' }, html: '<canvas id="cv" width="240" height="160"></canvas>', starter: '', solution: `function boxBlurRow(values) {
  return values.map((_, i) => {
    const near = values.slice(Math.max(0, i - 1), i + 2);
    return Math.round(near.reduce((a, b) => a + b) / near.length);
  });
}`, test: 'return jsx({"do":[["x","boxBlurRow([0, 0, 255, 0, 0])"],["x","boxBlurRow([10, 20])"]]},["[0, 85, 85, 85, 0]","[15, 15]"]);' } },
    { quiz: [{ q: { en: 'In `data`, where does the third pixel begin?', hi: '`data` mein teesra pixel kahan shuru?' }, options: [{ en: 'At index 3', hi: 'Index 3' }, { en: 'At index 8', hi: 'Index 8' }, { en: 'At index 12', hi: 'Index 12' }], answer: 1, why: { en: 'Four numbers per pixel: 0–3, 4–7, 8–11.', hi: 'Har pixel ke chaar numbers: 0–3, 4–7, 8–11.' } }] },
  ],
};
