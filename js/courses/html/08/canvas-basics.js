export default {
  id: 'canvas-basics',
  title: { en: 'Canvas: drawing with JavaScript', hi: 'Canvas: JavaScript se drawing' },
  blocks: [
    { en: `\`<canvas>\` is an empty sheet. You draw on it with JavaScript. First get the brush: \`const c = canvas.getContext('2d')\`.

The point (0, 0) is at the **top left**. x grows to the right, y grows **downwards**.

| Command | Draws |
|---|---|
| \`c.fillStyle = 'red'\` | chooses the fill colour |
| \`c.fillRect(x, y, w, h)\` | filled rectangle |
| \`c.strokeRect(x, y, w, h)\` | only the border |
| \`c.clearRect(x, y, w, h)\` | wipes |
| \`c.beginPath()\`, \`c.moveTo\`, \`c.lineTo\`, \`c.stroke()\` | lines |
| \`c.arc(x, y, r, 0, 2 * Math.PI)\`, \`c.fill()\` | circle |
| \`c.font\`, \`c.fillText('Hi', x, y)\` | text |
| \`c.drawImage(img, x, y, w, h)\` | picture |`, hi: `\`<canvas>\` ek khaali kaagaz hai. Us par JavaScript se banate hain. Pehle brush lo: \`const c = canvas.getContext('2d')\`.

Point (0, 0) **upar left** mein hai. x right ko badhta hai, y **neeche** ko.

| Command | Kya banata hai |
|---|---|
| \`c.fillStyle = 'red'\` | bharne ka rang |
| \`c.fillRect(x, y, w, h)\` | bhara rectangle |
| \`c.strokeRect(x, y, w, h)\` | sirf border |
| \`c.clearRect(x, y, w, h)\` | mitata hai |
| \`c.beginPath()\`, \`c.moveTo\`, \`c.lineTo\`, \`c.stroke()\` | lines |
| \`c.arc(x, y, r, 0, 2 * Math.PI)\`, \`c.fill()\` | circle |
| \`c.font\`, \`c.fillText('Hi', x, y)\` | text |
| \`c.drawImage(img, x, y, w, h)\` | picture |` },
    { title: { en: 'A house', hi: 'Ek ghar' }, code: `<canvas id="sheet" width="300" height="220">A drawing of a house</canvas>
<script>
  const c = sheet.getContext('2d');
  c.fillStyle = '#bfe3f5';
  c.fillRect(0, 0, 300, 220);
  c.fillStyle = '#e8a15b';
  c.fillRect(80, 100, 140, 100);
  c.fillStyle = '#8c3b2a';
  c.beginPath();
  c.moveTo(65, 100);
  c.lineTo(150, 40);
  c.lineTo(235, 100);
  c.fill();
  c.fillStyle = 'gold';
  c.beginPath();
  c.arc(260, 40, 20, 0, 2 * Math.PI);
  c.fill();
  c.fillStyle = 'black';
  c.font = '16px sans-serif';
  c.fillText('My house', 115, 215);
</script>` },
    { how: { en: `1. \`width\` and \`height\` of the canvas are set as attributes, not in CSS. CSS only stretches the picture.
2. First the sky, then the walls: later things lie on top.
3. The roof is a path with three points. \`fill()\` closes and fills it.
4. The sun: centre (260, 40), radius 20, from angle 0 to a full circle (\`2 * Math.PI\`).
5. The text inside \`<canvas>\` is for people and browsers that can't see the drawing.`, hi: `1. Canvas ka \`width\` aur \`height\` attribute mein, CSS mein nahi. CSS sirf picture khinchta hai.
2. Pehle aasmaan, phir deewar: baad ki cheez upar.
3. Chhat teen point ka path hai. \`fill()\` use band karke bharta hai.
4. Suraj: centre (260, 40), radius 20, angle 0 se poora circle (\`2 * Math.PI\`).
5. \`<canvas>\` ke andar ka text unke liye jo drawing nahi dekh sakte.` } },
    { title: { en: 'A clock that runs', hi: 'Chalne wali ghadi' }, code: `<canvas id="face" width="220" height="220"></canvas>
<script>
  const c = face.getContext('2d');
  function hand(angle, length, width, color) {
    c.lineWidth = width; c.strokeStyle = color; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(110, 110);
    c.lineTo(110 + length * Math.sin(angle), 110 - length * Math.cos(angle));
    c.stroke();
  }
  function draw() {
    const t = new Date(), turn = 2 * Math.PI;
    c.clearRect(0, 0, 220, 220);
    c.fillStyle = '#0b1f3a';
    c.beginPath(); c.arc(110, 110, 105, 0, turn); c.fill();
    for (let i = 0; i < 12; i++) {
      c.fillStyle = '#e8c39e';
      c.beginPath(); c.arc(110 + 90 * Math.sin(i * turn / 12), 110 - 90 * Math.cos(i * turn / 12), 4, 0, turn); c.fill();
    }
    hand((t.getHours() % 12 + t.getMinutes() / 60) * turn / 12, 50, 7, '#fff');
    hand(t.getMinutes() * turn / 60, 75, 4, '#fff');
    hand(t.getSeconds() * turn / 60, 82, 2, '#e4572e');
  }
  draw();
  setInterval(draw, 1000);
</script>` },
    { how: { en: `1. \`sin\` and \`cos\` turn an angle into a point on a circle.
2. Every second the canvas is wiped and drawn again. All animations on a canvas work like this.`, hi: `1. \`sin\` aur \`cos\` angle ko circle ke point mein badalte hain.
2. Har second canvas mitakar phir banta hai. Canvas ke saare animation aise hi chalte hain.` } },
    { quiz: [{ q: { en: '? Where is the point (0, 0)?', hi: 'Point (0, 0) kahan hai?' }, options: [{ en: 'In the middle', hi: 'Beech mein' }, { en: 'Bottom left', hi: 'Neeche left' }, { en: 'Top left', hi: 'Upar left' }, { en: 'Top right', hi: 'Upar right' }], answer: 2, why: { en: 'y grows downwards.', hi: 'y neeche ko badhta hai.' } }, { q: { en: '? What does `c.arc(50, 60, 20, 0, 2 * Math.PI)` draw after `fill()`?', hi: '`fill()` ke baad `c.arc(50, 60, 20, 0, 2 * Math.PI)` kya banata hai?' }, options: [{ en: 'A square', hi: 'Square' }, { en: 'A circle around (50, 60) with radius 20', hi: '(50, 60) ke aas-paas radius 20 ka circle' }, { en: 'A half circle', hi: 'Aadha circle' }, { en: 'A line', hi: 'Line' }], answer: 1, why: { en: '`Math.PI` alone would be half a circle.', hi: 'Akela `Math.PI` aadha circle hota.' } }] },
    { exercise: { task: { en: 'Draw a filled red rectangle: left 20, top 30, 100 wide, 60 high.', hi: 'Bhara laal rectangle banao: left 20, upar 30, 100 chauda, 60 lamba.' }, starter: `<canvas id="p" width="200" height="150"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:((at) => at(21, 31) === '255,0,0,255' && at(119, 89) === '255,0,0,255' && at(125, 60)[0] === '0' && at(60, 95)[0] === '0')((x, y) => [...$('#p').getContext('2d').getImageData(x, y, 1, 1).data].join())","The red rectangle should go from (20, 30) to (120, 90).","Laal rectangle (20, 30) se (120, 90) tak ho."]]);`, solution: `<canvas id="p" width="200" height="150"></canvas>
<script>
  const c = p.getContext('2d');
  c.fillStyle = 'red';
  c.fillRect(20, 30, 100, 60);
</script>` } },
    { exercise: { task: { en: 'Draw a filled blue circle in the middle of the sheet (100, 100) with radius 50.', hi: 'Kaagaz ke beech (100, 100) mein radius 50 ka bhara neela circle banao.' }, starter: `<canvas id="p" width="200" height="200"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:((at) => at(100, 100) === '0,0,255,255' && at(100, 145) === '0,0,255,255' && at(55, 100) === '0,0,255,255' && at(140, 140).endsWith(',0') && at(100, 156).endsWith(',0'))((x, y) => [...$('#p').getContext('2d').getImageData(x, y, 1, 1).data].join())","The circle should be blue with the centre (100, 100) and radius 50.","Circle neela, centre (100, 100), radius 50 ho."]]);`, solution: `<canvas id="p" width="200" height="200"></canvas>
<script>
  const c = p.getContext('2d');
  c.fillStyle = 'blue';
  c.beginPath();
  c.arc(100, 100, 50, 0, 2 * Math.PI);
  c.fill();
</script>` } },
    { exercise: { task: { en: 'Draw a green line from (10, 10) to (190, 90), 6 pixels thick (`strokeStyle`, `lineWidth`).', hi: '(10, 10) se (190, 90) tak hari line banao, 6 pixel moti (`strokeStyle`, `lineWidth`).' }, starter: `<canvas id="p" width="200" height="100"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:((at) => at(100, 50) === '0,128,0,255' && at(100, 60).endsWith(',0') && at(55, 30) === '0,128,0,255')((x, y) => [...$('#p').getContext('2d').getImageData(x, y, 1, 1).data].join())","The green line should go from (10, 10) to (190, 90).","Hari line (10, 10) se (190, 90) tak ho."]]);`, solution: `<canvas id="p" width="200" height="100"></canvas>
<script>
  const c = p.getContext('2d');
  c.strokeStyle = 'green';
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(10, 10);
  c.lineTo(190, 90);
  c.stroke();
</script>` } },
    { exercise: { task: { en: 'Draw the flag of India on a sheet of 300 × 200: three stripes, each a third high: `#ff9933`, `white`, `#138808`.', hi: '300 × 200 par India ka jhanda banao: teen barabar patti: `#ff9933`, `white`, `#138808`.' }, starter: `<canvas id="p" width="300" height="200"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:((at) => at(150, 30) === '255,153,51,255' && at(150, 100) === '255,255,255,255' && at(150, 170) === '19,136,8,255' && at(2, 2) === '255,153,51,255' && at(297, 197) === '19,136,8,255')((x, y) => [...$('#p').getContext('2d').getImageData(x, y, 1, 1).data].join())","Three stripes of the full width: saffron, white, green.","Poori chaudai ki teen patti: saffron, white, green."]]);`, solution: `<canvas id="p" width="300" height="200"></canvas>
<script>
  const c = p.getContext('2d');
  ['#ff9933', 'white', '#138808'].forEach((color, i) => {
    c.fillStyle = color;
    c.fillRect(0, i * 200 / 3, 300, 200 / 3);
  });
</script>` } },
    { exercise: { task: { en: 'Draw a row of 5 black squares with a loop: size 20, at the height 40, the first at x = 10, the next always 40 further.', hi: 'Loop se 5 kaale squares ki line banao: size 20, height 40 par, pehla x = 10, agla har baar 40 aage.' }, starter: `<canvas id="p" width="220" height="100"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:((on) => [10, 50, 90, 130, 170].every((x) => on(x + 2, 42) && on(x + 18, 58)) && ![35, 75, 115, 155, 200].some((x) => on(x, 50)) && !on(12, 65))((x, y) => $('#p').getContext('2d').getImageData(x, y, 1, 1).data[3] === 255)","Squares should start at x = 10, 50, 90, 130, 170.","Squares x = 10, 50, 90, 130, 170 par ho."]]);`, solution: `<canvas id="p" width="220" height="100"></canvas>
<script>
  const c = p.getContext('2d');
  for (let i = 0; i < 5; i++) {
    c.fillRect(10 + i * 40, 40, 20, 20);
  }
</script>` } },
    { exercise: { task: { en: 'Draw a bar chart: for each number of `data` a bar 30 wide with this height, standing on the bottom line (height 150), the first at x = 10, the next always 45 further.', hi: 'Bar chart banao: `data` ke har number ke liye 30 chauda bar, utni height ka, neeche ki line (height 150) par khada, pehla x = 10, agla har baar 45 aage.' }, starter: `<canvas id="p" width="200" height="150"></canvas>
<script>
  const c = p.getContext('2d');
  const data = [60, 120, 30, 90];

</script>`, test: `return ck([["js:((on) => [60, 120, 30, 90].every((h, i) => on(12 + i * 45, 148) && on(12 + i * 45, 152 - h) && !on(12 + i * 45, 147 - h) && !on(47 + i * 45, 148)))((x, y) => $('#p').getContext('2d').getImageData(x, y, 1, 1).data[3] === 255)","Every bar should stand on the bottom and have the height of its number.","Har bar neeche khada ho aur apne number jitna lamba."]]);`, solution: `<canvas id="p" width="200" height="150"></canvas>
<script>
  const c = p.getContext('2d');
  const data = [60, 120, 30, 90];
  data.forEach((h, i) => c.fillRect(10 + i * 45, 150 - h, 30, h));
</script>` } },
  ],
};
