export default {
  id: 'photo-editor',
  title: { en: 'Photo editor, poster and meme maker', hi: 'Photo editor, poster aur meme maker' },
  blocks: [
    { en: `A canvas can do what photo apps do: draw a photo, change its colours, write on it, save it. Three ways to change pixels:

1. \`pen.filter = 'brightness(1.2) contrast(1.1)'\` before \`drawImage\`: quick, the same names as in CSS.
2. \`getImageData\` gives every pixel as four numbers from 0 to 255: red, green, blue, visibility. Change them, \`putImageData\` back.
3. \`globalCompositeOperation\` mixes what you draw with what is there (\`multiply\`, \`screen\`).`, hi: `Canvas wahi kar sakta hai jo photo apps karte hain: photo banana, rang badalna, upar likhna, save karna. Pixel badalne ke teen tarike:

1. \`drawImage\` se pehle \`pen.filter = 'brightness(1.2) contrast(1.1)'\`: jaldi, CSS wale hi naam.
2. \`getImageData\` har pixel chaar number mein deta hai, 0 se 255: red, green, blue, dikhna. Badlo, \`putImageData\` se wapas.
3. \`globalCompositeOperation\` naye ko purane se milata hai (\`multiply\`, \`screen\`).` },
    { title: { en: 'An editor with five sliders', hi: 'Paanch slider wala editor' }, code: `<style>
  body { font-family: system-ui, sans-serif; padding: 12px; }
  canvas { width: 100%; max-width: 520px; border-radius: 14px; display: block; }
  form { max-width: 520px; display: grid; gap: 4px; margin: 12px 0; }
  label { display: grid; grid-template-columns: 100px minmax(0, 1fr); align-items: center; }
  input[type="text"] { font: inherit; padding: 8px; }
  input[type="range"] { width: 100%; margin: 0; box-sizing: border-box; }
</style>
<canvas id="c" width="900" height="600"></canvas>
<form id="f">
  <label>Light <input type="range" name="brightness" min="0.3" max="2" step="0.05" value="1"></label>
  <label>Contrast <input type="range" name="contrast" min="0.3" max="2" step="0.05" value="1"></label>
  <label>Colour <input type="range" name="saturate" min="0" max="3" step="0.05" value="1"></label>
  <label>Old photo <input type="range" name="sepia" min="0" max="1" step="0.05" value="0"></label>
  <label>Text <input type="text" id="words" value="Monday"></label>
</form>
<label>Own photo <input type="file" id="own" accept="image/*"></label> <button id="save">Save</button>
<script>
  const pen = c.getContext('2d'), photo = new Image();
  function draw() {
    pen.filter = ['brightness', 'contrast', 'saturate', 'sepia'].map((n) => \`\${n}(\${f.elements[n].value})\`).join(' ');
    const s = Math.max(c.width / photo.width, c.height / photo.height);
    pen.drawImage(photo, (c.width - photo.width * s) / 2, (c.height - photo.height * s) / 2, photo.width * s, photo.height * s);
    pen.filter = 'none';
    pen.font = '900 110px Impact, "Arial Black", sans-serif';
    pen.textAlign = 'center';
    pen.lineWidth = 12;
    pen.strokeStyle = 'black';
    pen.fillStyle = 'white';
    pen.strokeText(words.value, c.width / 2, c.height - 50);
    pen.fillText(words.value, c.width / 2, c.height - 50);
  }
  photo.onload = draw;
  photo.src = 'photos/cat.jpg';
  f.oninput = draw;
  own.onchange = () => { photo.src = URL.createObjectURL(own.files[0]); };
  document.getElementById('save').onclick = () => {
    try {
      const a = document.createElement('a');
      a.href = c.toDataURL('image/jpeg', 0.9);
      a.download = 'photo.jpg';
      a.click();
    } catch (e) { alert('Choose your own photo first, then you can save it.'); }
  };
</script>` },
    { how: { en: `1. The names of the sliders are the names of the filters. So one line builds the text \`brightness(1.2) contrast(1) …\`.
2. \`s\` is the scale of "cover": the photo fills the whole canvas, what is too much is cut on both sides.
3. The letters are drawn twice: first a thick black edge, then white on top. That is the meme look, readable on every photo.
4. In this preview the cat may not be saved, because browsers protect pictures of other addresses. Your own photo works.`, hi: `1. Sliders ke naam hi filters ke naam hain. Isliye ek line \`brightness(1.2) contrast(1) …\` bana deti hai.
2. \`s\` "cover" ka scale hai: photo poora canvas bharti hai, zyada hissa dono taraf kat jaata hai.
3. Akshar do baar bante hain: pehle mota kaala kinaara, phir upar safed. Yahi meme look hai, har photo par padha jaata hai.
4. Is preview mein cat save nahi ho sakti, kyunki browser doosre address ki pictures ko bachata hai. Tumhari apni photo chalti hai.` } },
    { exercise: { task: { en: '`grey(data)` makes pixels grey: `data` is a list r, g, b, a, r, g, b, a … Every colour value becomes the rounded average of its three, `a` stays.', hi: '`grey(data)` pixel ko grey kare: `data` list hai r, g, b, a, r, g, b, a … Har rang teeno ke average (round) mein badle, `a` waisa hi.' }, starter: `<p>Black and white</p>
<script>
  function grey(data) {

  }
</script>`, test: `return ck([["js:(() => { const d = [10, 20, 60, 255, 0, 0, 0, 128, 255, 255, 254, 9]; grey(d); return d.join() === '30,30,30,255,0,0,0,128,255,255,255,9'; })()","10, 20, 60 becomes 30, 30, 30 and the fourth value stays.","10, 20, 60 ban jaaye 30, 30, 30, chautha waisa hi."]]);`, solution: `<p>Black and white</p>
<script>
  function grey(data) {
    for (let i = 0; i < data.length; i += 4) {
      const m = Math.round((data[i] + data[i + 1] + data[i + 2]) / 3);
      data[i] = data[i + 1] = data[i + 2] = m;
    }
  }
</script>` } },
    { exercise: { task: { en: '`cover(photoW, photoH, boxW, boxH)` gives the scale that lets a photo fill the box completely: `cover(200, 100, 100, 100)` is 1.', hi: '`cover(photoW, photoH, boxW, boxH)` woh scale de jisse photo box ko poora bhare: `cover(200, 100, 100, 100)` hai 1.' }, starter: `<p>Fill the box</p>
<script>
  function cover(photoW, photoH, boxW, boxH) {

  }
</script>`, test: 'return ck([["js:cover(200, 100, 100, 100) === 1 && cover(100, 400, 200, 200) === 2 && cover(50, 50, 200, 100) === 4","Take the bigger of the two scales.","Dono scale mein se bada lo."]]);', solution: `<p>Fill the box</p>
<script>
  function cover(photoW, photoH, boxW, boxH) {
    return Math.max(boxW / photoW, boxH / photoH);
  }
</script>` } },
    { exercise: { task: { en: 'A poster: draw on the canvas `c` (400 × 560) a background in `#ffcf5c`, then the text `JAZZ` with the font `900 120px sans-serif` in `#2b2d42`, its middle at x 200 (`textAlign` `center`), at y 300.', hi: 'Poster: canvas `c` (400 × 560) par background `#ffcf5c`, phir text `JAZZ`, font `900 120px sans-serif`, rang `#2b2d42`, beech x 200 par (`textAlign` `center`), y 300.' }, starter: `<canvas id="c" width="400" height="560"></canvas>
<script>
  const pen = c.getContext('2d');

</script>`, test: `return ck([["js:(() => { const d = $('#c').getContext('2d').getImageData(5, 5, 1, 1).data; return [...d].slice(0, 3).join() === '255,207,92'; })()","The background should be #ffcf5c.","Background #ffcf5c ho."],["js:(() => { const d = $('#c').getContext('2d').getImageData(0, 215, 400, 90).data; let n = 0, l = 400, r = 0; for (let i = 0; i \\u003c d.length; i += 4) if (d[i] \\u003c 60 && d[i + 2] \\u003c 80) { n++; const x = i / 4 % 400; l = Math.min(l, x); r = Math.max(r, x); } return n > 3000 && Math.abs((l + r) / 2 - 200) \\u003c 12; })()","The dark letters should stand in the middle, at y 300.","Gehre akshar beech mein, y 300 par ho."]]);`, solution: `<canvas id="c" width="400" height="560"></canvas>
<script>
  const pen = c.getContext('2d');
  pen.fillStyle = '#ffcf5c';
  pen.fillRect(0, 0, 400, 560);
  pen.fillStyle = '#2b2d42';
  pen.font = '900 120px sans-serif';
  pen.textAlign = 'center';
  pen.fillText('JAZZ', 200, 300);
</script>` } },
    { exercise: { task: { en: 'The main colour of a photo: `average(data)` gives the average colour of all pixels as text like `rgb(20, 40, 60)`, rounded.', hi: 'Photo ka mukhya rang: `average(data)` saare pixel ka average rang text mein de, jaise `rgb(20, 40, 60)`, round karke.' }, starter: `<p>One colour for a photo</p>
<script>
  function average(data) {

  }
</script>`, test: `return ck([["js:average([10, 20, 30, 255, 30, 60, 90, 255]).replace(/\\\\s/g, '') === 'rgb(20,40,60)'","Two pixels 10, 20, 30 and 30, 60, 90 give rgb(20, 40, 60).","Do pixel 10, 20, 30 aur 30, 60, 90 se rgb(20, 40, 60)."]]);`, solution: `<p>One colour for a photo</p>
<script>
  function average(data) {
    let r = 0, g = 0, b = 0;
    const n = data.length / 4;
    for (let i = 0; i < data.length; i += 4) { r += data[i]; g += data[i + 1]; b += data[i + 2]; }
    return \`rgb(\${Math.round(r / n)}, \${Math.round(g / n)}, \${Math.round(b / n)})\`;
  }
</script>` } },
  ],
};
