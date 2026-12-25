export default {
  id: 'art-canvas',
  title: { en: 'Moving art: stars, fireworks, rain of letters, trees', hi: 'Chalta hua art: taare, aatishbaazi, aksharon ki baarish, ped' },
  blocks: [
    { en: 'All of these are one idea: a list of small things, each with a place and a speed. Sixty times a second: move all, draw all. `requestAnimationFrame` calls your function before every new picture.', hi: 'Ye sab ek hi idea hai: chhoti cheezon ki list, har ek ki jagah aur speed. Ek second mein saath baar: sabko khiskao, sabko banao. `requestAnimationFrame` har nayi picture se pehle tumhara function bulata hai.' },
    { title: { en: 'Fireworks where you tap', hi: 'Jahan tap karo wahan aatishbaazi' }, code: `<style>
  body { margin: 0; background: #07060f; }
  canvas { display: block; width: 100%; height: 420px; touch-action: none; }
</style>
<canvas id="sky" width="800" height="420"></canvas>
<script>
  const pen = sky.getContext('2d');
  let sparks = [];
  function burst(x, y) {
    const hue = Math.random() * 360;
    for (let i = 0; i < 90; i++) {
      const a = Math.random() * 6.283, speed = Math.random() * 5;
      sparks.push({ x, y, dx: Math.cos(a) * speed, dy: Math.sin(a) * speed, life: 1, hue: hue + Math.random() * 40 });
    }
  }
  function frame() {
    pen.fillStyle = 'rgb(7 6 15 / 20%)';
    pen.fillRect(0, 0, sky.width, sky.height);
    for (const s of sparks) {
      s.x += s.dx;
      s.y += s.dy;
      s.dy += 0.05;
      s.life -= 0.014;
      pen.fillStyle = \`hsl(\${s.hue} 100% 65% / \${Math.max(0, s.life)})\`;
      pen.fillRect(s.x, s.y, 3, 3);
    }
    sparks = sparks.filter((s) => s.life > 0);
    requestAnimationFrame(frame);
  }
  sky.onpointerdown = (e) => burst(e.offsetX * sky.width / sky.clientWidth, e.offsetY);
  burst(260, 160);
  setTimeout(() => burst(560, 120), 600);
  frame();
</script>` },
    { how: { en: `1. \`burst\` makes 90 sparks at one place. Each flies in a direction of its own: \`cos\` and \`sin\` turn an angle into right and down.
2. The old picture is not deleted, only covered with 20 % dark. That leaves the tails.
3. \`dy += 0.05\` is gravity: every spark falls a little faster each time.
4. When \`life\` is used up, \`filter\` throws the spark away, otherwise the list would grow for ever.`, hi: `1. \`burst\` ek jagah 90 chingaari banata hai. Har ek apni disha mein: \`cos\` aur \`sin\` angle ko right aur neeche mein badalte hain.
2. Purani picture mitayi nahi jaati, sirf 20 % gehre se dhaki. Isi se poonchh banti hai.
3. \`dy += 0.05\` gravity hai: har chingaari har baar thodi tez girti hai.
4. \`life\` khatam to \`filter\` chingaari phenk deta hai, warna list hamesha badhti.` } },
    { title: { en: 'A tree that grows by itself', hi: 'Ped jo khud ugta hai' }, code: `<canvas id="c" width="700" height="460" style="width: 100%; background: linear-gradient(#ffe5c4, #ffb48f)"></canvas>
<button onclick="again()">Another tree</button>
<script>
  const pen = c.getContext('2d');
  function branch(length, thick) {
    pen.strokeStyle = thick > 3 ? '#4b2e22' : '#3f7a3a';
    pen.lineWidth = thick;
    pen.beginPath();
    pen.moveTo(0, 0);
    pen.lineTo(0, -length);
    pen.stroke();
    pen.translate(0, -length);
    if (length < 7) return;
    for (const side of [-1, 1]) {
      pen.save();
      pen.rotate(side * (0.25 + Math.random() * 0.35));
      branch(length * (0.68 + Math.random() * 0.12), thick * 0.7);
      pen.restore();
    }
  }
  function again() {
    pen.clearRect(0, 0, 700, 460);
    pen.save();
    pen.translate(350, 460);
    branch(95, 14);
    pen.restore();
  }
  again();
</script>` },
    { how: { en: `1. \`branch\` draws one line, moves to its end and then calls **itself** twice, left and right. That is recursion.
2. Each time the length and the thickness get smaller. Below 7 it stops, otherwise it would never end.
3. \`save\` and \`restore\` remember the place and the direction, so the second branch starts at the same point as the first.`, hi: `1. \`branch\` ek line banata hai, uske ant par jaata hai aur **khud ko** do baar bulata hai, left aur right. Yahi recursion hai.
2. Har baar lambai aur motai kam hoti hai. 7 se kam par rukta hai, warna kabhi khatam na ho.
3. \`save\` aur \`restore\` jagah aur disha yaad rakhte hain, isliye doosri daali wahi se shuru hoti hai.` } },
    { exercise: { task: { en: '`step(dot)` moves a point by its speed and bounces at the walls 0 and 100: when `x` leaves this range, `dx` turns around. Give the point back.', hi: '`step(dot)` point ko speed jitna khiskaye aur 0 aur 100 ki deewar se takraye: `x` bahar jaaye to `dx` ulta ho. Point wapas do.' }, starter: `<p>Bounce</p>
<script>
  function step(dot) {

  }
</script>`, test: 'return ck([["js:step({ x: 10, dx: 5 }).x === 15","10 with the speed 5 goes to 15.","10, speed 5 se 15 par."],["js:step({ x: 98, dx: 5 }).dx === -5 && step({ x: 2, dx: -5 }).dx === 5","At the walls the speed turns around.","Deewar par speed ulti ho."]]);', solution: `<p>Bounce</p>
<script>
  function step(dot) {
    dot.x += dot.dx;
    if (dot.x < 0 || dot.x > 100) dot.dx = -dot.dx;
    return dot;
  }
</script>` } },
    { exercise: { task: { en: '`circle(n, r)` gives `n` points on a circle with the radius `r` around 0, 0 as `[x, y]`, rounded. The first is at the right: `circle(4, 10)` is `[[10, 0], [0, 10], [-10, 0], [0, -10]]`.', hi: '`circle(n, r)` 0, 0 ke gird radius `r` ke circle par `n` points de, `[x, y]`, round karke. Pehla right mein: `circle(4, 10)` hai `[[10, 0], [0, 10], [-10, 0], [0, -10]]`.' }, starter: `<p>Rangoli</p>
<script>
  function circle(n, r) {

  }
</script>`, test: `return ck([["js:circle(4, 10).map((p) => p.map((x) => x + 0).join()).join(' ') === '10,0 0,10 -10,0 0,-10'","circle(4, 10) should be [[10, 0], [0, 10], [-10, 0], [0, -10]].","circle(4, 10) ye ho: [[10, 0], [0, 10], [-10, 0], [0, -10]]."],["js:circle(12, 100).length === 12","circle(12, 100) has 12 points.","circle(12, 100) mein 12 points."]]);`, solution: `<p>Rangoli</p>
<script>
  function circle(n, r) {
    return Array.from({ length: n }, (_, i) => {
      const a = i / n * 2 * Math.PI;
      return [Math.round(r * Math.cos(a)), Math.round(r * Math.sin(a))];
    });
  }
</script>` } },
    { exercise: { task: { en: 'Night sky: draw 200 white squares of 2 × 2 pixels at random places on the canvas `c` (400 × 200), which is filled with `#05060a` before.', hi: 'Raat ka aasmaan: canvas `c` (400 × 200) `#05060a` se bharo, phir random jagah 200 safed chaukor, 2 × 2 pixel.' }, starter: `<canvas id="c" width="400" height="200"></canvas>
<script>
  const pen = c.getContext('2d');

</script>`, test: `return ck([["js:(() => { const d = $('#c').getContext('2d').getImageData(0, 0, 400, 200).data; let dark = 0, light = 0, l = 0, r = 0; for (let i = 0; i \\u003c d.length; i += 4) { if (d[i] \\u003c 30 && d[i + 3] === 255) dark++; if (d[i] > 120) { light++; if ((i / 4) % 400 \\u003c 200) l++; else r++; } } return dark > 70000 && light > 300 && light \\u003c 1700 && l > 60 && r > 60; })()","A dark sky with about 200 small stars all over it.","Gehra aasmaan, poore mein lagbhag 200 chhote taare."]]);`, solution: `<canvas id="c" width="400" height="200"></canvas>
<script>
  const pen = c.getContext('2d');
  pen.fillStyle = '#05060a';
  pen.fillRect(0, 0, 400, 200);
  pen.fillStyle = 'white';
  for (let i = 0; i < 200; i++) pen.fillRect(Math.random() * 400, Math.random() * 200, 2, 2);
</script>` } },
  ],
};
