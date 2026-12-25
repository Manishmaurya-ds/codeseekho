export default {
  id: 'canvas-more',
  title: { en: 'Canvas: animation, mouse and pictures', hi: 'Canvas: animation, mouse aur pictures' },
  blocks: [
    { en: `- **Animation**: draw, change a number, draw again. \`requestAnimationFrame(draw)\` calls your function about 60 times a second.
- **Mouse and finger**: the event \`pointermove\` gives \`event.offsetX\` and \`event.offsetY\`.
- **Gradients**: \`c.createLinearGradient(x1, y1, x2, y2)\` with \`addColorStop(0, 'red')\`.
- **Save as a picture**: \`canvas.toDataURL('image/png')\` gives an address for a download link.`, hi: `- **Animation**: banao, number badlo, phir banao. \`requestAnimationFrame(draw)\` function ko second mein lagbhag 60 baar bulata hai.
- **Mouse aur ungli**: event \`pointermove\` \`event.offsetX\` aur \`event.offsetY\` deta hai.
- **Gradient**: \`c.createLinearGradient(x1, y1, x2, y2)\` aur \`addColorStop(0, 'red')\`.
- **Picture save**: \`canvas.toDataURL('image/png')\` download link ka address deta hai.` },
    { title: { en: 'A bouncing ball', hi: 'Uchhalti ball' }, code: `<canvas id="room" width="320" height="180" style="background: #10202e; border-radius: 14px"></canvas>
<script>
  const c = room.getContext('2d');
  let x = 40, y = 40, dx = 2, dy = 3;
  function draw() {
    c.clearRect(0, 0, 320, 180);
    c.fillStyle = '#ffc14d';
    c.beginPath(); c.arc(x, y, 14, 0, 2 * Math.PI); c.fill();
    if (x + dx > 306 || x + dx < 14) dx = -dx;
    if (y + dy > 166 || y + dy < 14) dy = -dy;
    x += dx; y += dy;
    requestAnimationFrame(draw);
  }
  draw();
</script>` },
    { how: { en: `1. \`dx\` and \`dy\` say how far the ball moves in each picture.
2. At a wall the direction turns around: \`dx = -dx\`.`, hi: `1. \`dx\` aur \`dy\` batate hain har picture mein ball kitna hilti hai.
2. Deewar par disha ulti: \`dx = -dx\`.` } },
    { title: { en: 'Draw your signature and save it', hi: 'Apna signature banao aur save karo' }, code: `<canvas id="pad" width="320" height="150" style="border: 2px dashed #999; touch-action: none"></canvas><br>
<button id="clear">Clear</button> <a id="save" download="signature.png" href="#">Save as PNG</a>
<script>
  const c = pad.getContext('2d');
  c.lineWidth = 3; c.lineCap = 'round';
  let down = false;
  pad.onpointerdown = (e) => { down = true; c.beginPath(); c.moveTo(e.offsetX, e.offsetY); };
  pad.onpointermove = (e) => { if (down) { c.lineTo(e.offsetX, e.offsetY); c.stroke(); } };
  window.onpointerup = () => { down = false; };
  clear.onclick = () => c.clearRect(0, 0, 320, 150);
  save.onclick = () => { save.href = pad.toDataURL('image/png'); };
</script>` },
    { how: { en: `1. Pressing starts a line, moving continues it, letting go ends it.
2. \`touch-action: none\` stops the page from scrolling under your finger.
3. \`toDataURL\` turns the drawing into a file.`, hi: `1. Dabane se line shuru, hilane se aage, chhodne se khatam.
2. \`touch-action: none\` ungli ke neeche page scroll nahi hota.
3. \`toDataURL\` drawing ko file banata hai.` } },
    { quiz: [{ q: { en: '? How do you make an animation on a canvas?', hi: 'Canvas par animation kaise banta hai?' }, options: [{ en: 'With `<marquee>`', hi: '`<marquee>` se' }, { en: 'Wipe, draw, change the numbers, again', hi: 'Mitao, banao, numbers badlo, phir se' }, { en: 'It moves by itself', hi: 'Khud hilta hai' }, { en: 'With `alt`', hi: '`alt` se' }], answer: 1, why: { en: '`requestAnimationFrame` calls the next round.', hi: '`requestAnimationFrame` agla round bulata hai.' } }, { q: { en: '? What does `toDataURL()` give you?', hi: '`toDataURL()` kya deta hai?' }, options: [{ en: 'The size', hi: 'Size' }, { en: 'The drawing as an address, e.g. for a download', hi: 'Drawing ka address, jaise download ke liye' }, { en: 'The colours', hi: 'Rang' }, { en: 'A web page', hi: 'Web page' }], answer: 1, why: { en: 'It starts with `data:image/png;base64,`.', hi: '`data:image/png;base64,` se shuru hota hai.' } }] },
    { exercise: { task: { en: 'Fill the whole sheet (200 × 100) with a gradient from left to right, `red` to `blue`.', hi: 'Poora kaagaz (200 × 100) left se right `red` se `blue` gradient se bharo.' }, starter: `<canvas id="p" width="200" height="100"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:((at) => at(1, 50)[0] > 245 && at(1, 50)[2] \\u003c 10 && at(198, 50)[2] > 245 && at(198, 50)[0] \\u003c 10 && Math.abs(at(100, 20)[0] - 128) \\u003c 12 && at(100, 99)[3] === 255)((x, y) => $('#p').getContext('2d').getImageData(x, y, 1, 1).data)","Red on the left, blue on the right, a mix in the middle.","Left laal, right neela, beech mein mix."]]);`, solution: `<canvas id="p" width="200" height="100"></canvas>
<script>
  const c = p.getContext('2d');
  const g = c.createLinearGradient(0, 0, 200, 0);
  g.addColorStop(0, 'red');
  g.addColorStop(1, 'blue');
  c.fillStyle = g;
  c.fillRect(0, 0, 200, 100);
</script>` } },
    { exercise: { task: { en: 'Write `CodeSeekho` in the middle of the sheet (200 × 60): font `24px Arial`, `textAlign` `center`, at (100, 38), colour `purple`.', hi: 'Kaagaz (200 × 60) ke beech `CodeSeekho` likho: font `24px Arial`, `textAlign` `center`, (100, 38) par, rang `purple`.' }, starter: `<canvas id="p" width="200" height="60"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:((d) => { let l = 0, r = 0, col = false; for (let y = 0; y \\u003c 60; y++) for (let x = 0; x \\u003c 200; x++) { const i = (y * 200 + x) * 4; if (d[i + 3] > 200) { x \\u003c 100 ? l++ : r++; if (d[i] === 128 && d[i + 1] === 0 && d[i + 2] === 128) col = true; } } return col && l > 150 && r > 150; })($('#p').getContext('2d').getImageData(0, 0, 200, 60).data)","The purple text should stand in the middle.","Purple text beech mein ho."],["src:/fillText\\\\(\\\\s*['\\"\`]CodeSeekho['\\"\`]/","Write the text with fillText('CodeSeekho', …).","fillText('CodeSeekho', …) se likho."]]);`, solution: `<canvas id="p" width="200" height="60"></canvas>
<script>
  const c = p.getContext('2d');
  c.fillStyle = 'purple';
  c.font = '24px Arial';
  c.textAlign = 'center';
  c.fillText('CodeSeekho', 100, 38);
</script>` } },
    { exercise: { task: { en: 'Wipe a hole into the black sheet: clear the area from (40, 40), 20 wide and 20 high.', hi: 'Kaale kaagaz mein chhed karo: (40, 40) se 20 chauda, 20 lamba hissa mitao.' }, starter: `<canvas id="p" width="100" height="100"></canvas>
<script>
  const c = p.getContext('2d');
  c.fillRect(0, 0, 100, 100);

</script>`, test: `return ck([["js:((on) => !on(41, 41) && !on(59, 59) && on(38, 50) && on(62, 50) && on(50, 62))((x, y) => $('#p').getContext('2d').getImageData(x, y, 1, 1).data[3] === 255)","The hole should go from (40, 40) to (60, 60).","Chhed (40, 40) se (60, 60) tak ho."]]);`, solution: `<canvas id="p" width="100" height="100"></canvas>
<script>
  const c = p.getContext('2d');
  c.fillRect(0, 0, 100, 100);
  c.clearRect(40, 40, 20, 20);
</script>` } },
    { exercise: { task: { en: 'A click on the canvas draws a red square of 10 × 10 with its top left corner at the point of the click (`event.offsetX`, `event.offsetY`).', hi: 'Canvas par click se 10 × 10 ka laal square bane, upar-left kona click ki jagah (`event.offsetX`, `event.offsetY`).' }, starter: `<canvas id="p" width="200" height="200" style="border: 1px solid gray"></canvas>
<script>
  const c = p.getContext('2d');
  c.fillStyle = 'red';

</script>`, test: `return ck([["js:(() => { const e = $('#p'), r = e.getBoundingClientRect(); for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) e.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: r.left + 1 + 80, clientY: r.top + 1 + 60 })); const d = e.getContext('2d').getImageData(85, 65, 1, 1).data; const f = e.getContext('2d').getImageData(60, 65, 1, 1).data; return d[0] === 255 && d[3] === 255 && f[3] === 0; })()","A click at (80, 60) should draw a red square there.","(80, 60) par click se wahan laal square bane."]]);`, solution: `<canvas id="p" width="200" height="200" style="border: 1px solid gray"></canvas>
<script>
  const c = p.getContext('2d');
  c.fillStyle = 'red';
  p.onclick = (event) => c.fillRect(event.offsetX, event.offsetY, 10, 10);
</script>` } },
    { exercise: { task: { en: 'Move the box: each call of `step()` wipes the sheet, adds 10 to `x` and draws the box (20 × 20) again at the height 30.', hi: 'Box hilao: har `step()` kaagaz mitaye, `x` mein 10 jode aur box (20 × 20) height 30 par phir banaye.' }, starter: `<canvas id="p" width="200" height="80"></canvas>
<button onclick="step()">Step</button>
<script>
  const c = p.getContext('2d');
  let x = 0;
  c.fillRect(x, 30, 20, 20);
  function step() {

  }
</script>`, test: `return ck([["js:((on) => { $('button').click(); $('button').click(); $('button').click(); return on(31, 31) && on(49, 49) && !on(5, 35) && !on(25, 35) && !on(55, 35); })((x, y) => $('#p').getContext('2d').getImageData(x, y, 1, 1).data[3] === 255)","After three steps only one box should be there, at x = 30.","Teen step ke baad sirf ek box, x = 30 par."]]);`, solution: `<canvas id="p" width="200" height="80"></canvas>
<button onclick="step()">Step</button>
<script>
  const c = p.getContext('2d');
  let x = 0;
  c.fillRect(x, 30, 20, 20);
  function step() {
    c.clearRect(0, 0, 200, 80);
    x += 10;
    c.fillRect(x, 30, 20, 20);
  }
</script>` } },
  ],
};
