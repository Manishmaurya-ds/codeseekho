export default {
  id: 'web-3d',
  title: { en: 'Real 3D with CSS: cards, cube and a carousel', hi: 'CSS se asli 3D: card, cube aur carousel' },
  blocks: [
    { en: `CSS can turn things in space. You need three ideas:

- \`perspective: 900px\` on the parent is the distance of your eye. Small number = strong effect.
- \`transform-style: preserve-3d\` on the turning element: its children keep their place in space instead of being pressed flat.
- \`rotateX\`, \`rotateY\`, \`translateZ\`: turn around the horizontal axis, around the vertical axis, move towards you.

The order counts. \`rotateY(90deg) translateZ(100px)\` first turns and then moves in the new direction. That is how the sides of a cube find their place.`, hi: `CSS cheezon ko space mein ghuma sakta hai. Teen baatein chahiye:

- Parent par \`perspective: 900px\` tumhari aankh ki doori hai. Chhota number = zyada asar.
- Ghoomne wale element par \`transform-style: preserve-3d\`: uske bachche space mein apni jagah rakhte hain, chapte nahi hote.
- \`rotateX\`, \`rotateY\`, \`translateZ\`: aadi dhuri par ghumana, khadi dhuri par ghumana, apni taraf laana.

Kram zaroori hai. \`rotateY(90deg) translateZ(100px)\` pehle ghumata hai, phir nayi disha mein chalta hai. Cube ke side isi tarah apni jagah paate hain.` },
    { title: { en: 'A turning cube with photos', hi: 'Photos wala ghoomta cube' }, code: `<style>
  .stage { height: 340px; display: grid; place-items: center; perspective: 900px; background: #14121f; }
  .cube { position: relative; width: 170px; height: 170px; transform-style: preserve-3d; animation: spin 14s linear infinite; }
  .cube img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .cube img:nth-child(1) { transform: translateZ(85px); }
  .cube img:nth-child(2) { transform: rotateY(90deg) translateZ(85px); }
  .cube img:nth-child(3) { transform: rotateY(180deg) translateZ(85px); }
  .cube img:nth-child(4) { transform: rotateY(270deg) translateZ(85px); }
  .cube img:nth-child(5) { transform: rotateX(90deg) translateZ(85px); }
  .cube img:nth-child(6) { transform: rotateX(-90deg) translateZ(85px); }
  @keyframes spin { from { transform: rotateX(-20deg) rotateY(0); } to { transform: rotateX(-20deg) rotateY(360deg); } }
</style>
<div class="stage">
  <div class="cube">
    <img src="photos/sea.jpg" alt=""><img src="photos/beans.jpg" alt=""><img src="photos/forest.jpg" alt="">
    <img src="photos/stars.jpg" alt=""><img src="photos/shapes.jpg" alt=""><img src="photos/coffee.jpg" alt="">
  </div>
</div>` },
    { how: { en: `1. The cube is 170 pixels wide, so every side moves 85 pixels (half) out of the middle.
2. Four sides are turned around the vertical axis by 0, 90, 180 and 270 degrees, two around the horizontal axis: the lid and the floor.
3. The \`.cube\` itself turns. Because of \`preserve-3d\` it takes its sides along.
4. \`rotateX(-20deg)\` stands in both keyframes, so we always look a little from above.`, hi: `1. Cube 170 pixel chauda hai, isliye har side beech se 85 pixel (aadha) bahar jaata hai.
2. Chaar side khadi dhuri par 0, 90, 180, 270 degree ghume hain, do aadi dhuri par: dhakkan aur farsh.
3. \`.cube\` khud ghoomta hai. \`preserve-3d\` ki wajah se sides saath jaate hain.
4. \`rotateX(-20deg)\` dono keyframes mein hai, isliye hum hamesha thoda upar se dekhte hain.` } },
    { title: { en: 'A ring of photos', hi: 'Photos ka gola' }, code: `<style>
  .stage { height: 320px; perspective: 1000px; display: grid; place-items: center; overflow: hidden; background: #f3efe9; }
  .ring { width: 130px; height: 180px; position: relative; transform-style: preserve-3d; transition: transform 0.8s; }
  .ring img { position: absolute; width: 100%; height: 100%; object-fit: cover; border-radius: 12px; }
  .buttons { text-align: center; }
</style>
<div class="stage"><div class="ring" id="ring"></div></div>
<p class="buttons"><button id="back">Back</button> <button id="next">Next</button></p>
<script>
  const photos = ['sea', 'coffee', 'forest', 'guitar', 'strawberry', 'city', 'desk', 'cat'];
  const step = 360 / photos.length, radius = 65 / Math.tan(Math.PI / photos.length) + 12;
  ring.innerHTML = photos.map((p, i) => \`<img src="photos/\${p}.jpg" alt="" style="transform: rotateY(\${i * step}deg) translateZ(\${radius}px)">\`).join('');
  let at = 0;
  const turn = (n) => { at += n; ring.style.transform = \`translateZ(\${-radius}px) rotateY(\${-at * step}deg)\`; };
  next.onclick = () => turn(1);
  back.onclick = () => turn(-1);
  turn(0);
</script>` },
    { how: { en: `1. Eight photos share a full circle: each stands 45 degrees further.
2. The radius must be big enough that neighbours do not touch. Half a photo (65) divided by the tangent of half the angle gives exactly that. 12 more pixels are air.
3. \`at\` counts the clicks. It is never set back, so the ring always turns the short way.
4. The whole ring moves back by its radius. The front photo then has its normal size.`, hi: `1. Aath photo poora gola baant-te hain: har ek 45 degree aage.
2. Radius itna ho ki padosi na takrayein. Aadhi photo (65) ko aadhe angle ke tangent se bhaag do, bilkul wahi milta hai. 12 pixel aur, hawa ke liye.
3. \`at\` clicks ginta hai. Kabhi wapas 0 nahi hota, isliye gola hamesha chhote raaste se ghoomta hai.
4. Poora gola radius jitna peeche jaata hai. Tab saamne wali photo apne asli size mein dikhti hai.` } },
    { quiz: [{ q: { en: '? What does `perspective: 200px` look like compared with `1200px`?', hi: '`perspective: 200px`, `1200px` ke mukable kaisa dikhta hai?' }, options: [{ en: 'Much stronger, as if you stood very near', hi: 'Bahut zyada asar, jaise bilkul paas khade ho' }, { en: 'Flatter', hi: 'Zyada chapta' }, { en: 'Exactly the same', hi: 'Bilkul waisa hi' }, { en: 'Smaller', hi: 'Chhota' }], answer: 0, why: { en: 'The number is the distance of the eye.', hi: 'Number aankh ki doori hai.' } }] },
    { exercise: { task: { en: '**Tilt.** `.card` (`<div class="card">Tilt</div>`) is 200 × 120 pixels with the background `#ffd166`, and on hover it turns: `perspective(600px) rotateY(20deg)`, in 0.3 seconds (`transition` on `transform`).', hi: '**Tilt.** `.card` (`<div class="card">Tilt</div>`) 200 × 120 pixel, background `#ffd166`, hover par ghume: `perspective(600px) rotateY(20deg)`, 0.3 second mein (`transition`, `transform` par).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .card { width: 200px; height: 120px; background: #ffd166; transition: transform 0.3s; }\\n  .card:hover { transform: perspective(600px) rotateY(20deg); }\\n\\u003c/style>\\n\\u003cdiv class=\\"card\\">Tilt\\u003c/div>");', solution: `<style>
  .card { width: 200px; height: 120px; background: #ffd166; transition: transform 0.3s; }
  .card:hover { transform: perspective(600px) rotateY(20deg); }
</style>
<div class="card">Tilt</div>` } },
    { exercise: { task: { en: '**Flip card, step 1.** The two faces lie on top of each other. `.inner` is `position: relative`, 220 × 140 pixels, keeps space (`preserve-3d`) and has `transition: transform 0.6s`. `.face` is `absolute` with `inset: 0` and hides its back (`backface-visibility: hidden`). `.back` is already turned by `rotateY(180deg)`.', hi: '**Flip card, step 1.** Do chehre ek doosre ke upar. `.inner` `position: relative`, 220 × 140 pixel, `preserve-3d`, `transition: transform 0.6s`. `.face` `absolute`, `inset: 0`, peeche ka hissa chhupaye (`backface-visibility: hidden`). `.back` pehle se `rotateY(180deg)` ghuma.' }, starter: `<div class="flip">
  <div class="inner">
    <div class="face">Question</div>
    <div class="face back">Answer</div>
  </div>
</div>`, test: 'return same("\\u003cstyle>\\n  .inner { position: relative; width: 220px; height: 140px; transform-style: preserve-3d; transition: transform 0.6s; }\\n  .face { position: absolute; inset: 0; backface-visibility: hidden; }\\n  .back { transform: rotateY(180deg); }\\n\\u003c/style>\\n\\u003cdiv class=\\"flip\\">\\n  \\u003cdiv class=\\"inner\\">\\n    \\u003cdiv class=\\"face\\">Question\\u003c/div>\\n    \\u003cdiv class=\\"face back\\">Answer\\u003c/div>\\n  \\u003c/div>\\n\\u003c/div>");', solution: `<style>
  .inner { position: relative; width: 220px; height: 140px; transform-style: preserve-3d; transition: transform 0.6s; }
  .face { position: absolute; inset: 0; backface-visibility: hidden; }
  .back { transform: rotateY(180deg); }
</style>
<div class="flip">
  <div class="inner">
    <div class="face">Question</div>
    <div class="face back">Answer</div>
  </div>
</div>` } },
    { exercise: { task: { en: '**Flip card, step 2.** Now it turns: `.flip` has `perspective: 800px`. When the mouse is over `.flip`, or when something in it has the focus (`:focus-within`), `.inner` turns by 180 degrees around the vertical axis. One rule for both.', hi: '**Flip card, step 2.** Ab ghume: `.flip` par `perspective: 800px`. Mouse `.flip` par ho ya andar kisi cheez par focus ho (`:focus-within`), to `.inner` khadi dhuri par 180 degree ghume. Dono ke liye ek hi rule.' }, starter: '<div class="flip" tabindex="0"><div class="inner">Question</div></div>', test: 'return same("\\u003cstyle>\\n  .flip { perspective: 800px; }\\n  .flip:hover .inner, .flip:focus-within .inner { transform: rotateY(180deg); }\\n\\u003c/style>\\n\\u003cdiv class=\\"flip\\" tabindex=\\"0\\">\\u003cdiv class=\\"inner\\">Question\\u003c/div>\\u003c/div>");', solution: `<style>
  .flip { perspective: 800px; }
  .flip:hover .inner, .flip:focus-within .inner { transform: rotateY(180deg); }
</style>
<div class="flip" tabindex="0"><div class="inner">Question</div></div>` } },
    { exercise: { task: { en: '**Card that follows the finger.** On `pointermove` over `#c` set `--rx` and `--ry`: `ry` = (x of the finger inside the card / width − 0.5) × 30, `rx` = (0.5 − y / height) × 30, both with `deg`. `event.offsetX` and `event.offsetY` give the place.', hi: '**Ungli ke peeche chalta card.** `#c` par `pointermove` mein `--rx` aur `--ry` set karo: `ry` = (card ke andar ungli ka x / chaudai − 0.5) × 30, `rx` = (0.5 − y / lambai) × 30, dono `deg` ke saath. Jagah `event.offsetX` aur `event.offsetY` se.' }, starter: `<style>
  #c { width: 200px; height: 100px; background: #118ab2; transform: perspective(700px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
</style>
<div id="c"></div>
<script>

</script>`, test: `return ck([["js:(() => { const e = new PointerEvent('pointermove', { bubbles: true }); Object.defineProperty(e, 'offsetX', { value: 200 }); Object.defineProperty(e, 'offsetY', { value: 50 }); $('#c').dispatchEvent(e); return Math.abs(parseFloat($('#c').style.getPropertyValue('--ry')) - 15) \\u003c 0.2 && Math.abs(parseFloat($('#c').style.getPropertyValue('--rx'))) \\u003c 0.2; })()","At the right edge, half way down, --ry should be 15deg and --rx 0deg.","Right kinaare par, beech ki height par, --ry 15deg aur --rx 0deg ho."],["js:(() => { const e = new PointerEvent('pointermove', { bubbles: true }); Object.defineProperty(e, 'offsetX', { value: 100 }); Object.defineProperty(e, 'offsetY', { value: 0 }); $('#c').dispatchEvent(e); return Math.abs(parseFloat($('#c').style.getPropertyValue('--rx')) - 15) \\u003c 0.2; })()","At the top edge --rx should be 15deg.","Upar ke kinaare par --rx 15deg ho."]]);`, solution: `<style>
  #c { width: 200px; height: 100px; background: #118ab2; transform: perspective(700px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
</style>
<div id="c"></div>
<script>
  c.onpointermove = (event) => {
    c.style.setProperty('--ry', (event.offsetX / 200 - 0.5) * 30 + 'deg');
    c.style.setProperty('--rx', (0.5 - event.offsetY / 100) * 30 + 'deg');
  };
</script>` } },
    { exercise: { task: { en: '**Letters with depth.** The `h1` `BIG` in `#ff5a5f` gets five shadows, each one pixel further down and darker: `0 1px 0 #c9343a, 0 2px 0 #b92f35, 0 3px 0 #a92a30, 0 4px 0 #99252b, 0 12px 18px rgb(0 0 0 / 40%)`.', hi: '**Gehre akshar.** `h1` `BIG`, rang `#ff5a5f`, paanch shadow, har ek neeche aur gehri: `0 1px 0 #c9343a, 0 2px 0 #b92f35, 0 3px 0 #a92a30, 0 4px 0 #99252b, 0 12px 18px rgb(0 0 0 / 40%)`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  h1 { color: #ff5a5f; text-shadow: 0 1px 0 #c9343a, 0 2px 0 #b92f35, 0 3px 0 #a92a30, 0 4px 0 #99252b, 0 12px 18px rgb(0 0 0 / 40%); }\\n\\u003c/style>\\n\\u003ch1>BIG\\u003c/h1>");', solution: `<style>
  h1 { color: #ff5a5f; text-shadow: 0 1px 0 #c9343a, 0 2px 0 #b92f35, 0 3px 0 #a92a30, 0 4px 0 #99252b, 0 12px 18px rgb(0 0 0 / 40%); }
</style>
<h1>BIG</h1>` } },
    { exercise: { task: { en: '**Three layers.** `.scene` has `perspective: 800px` and `transform-style: preserve-3d` lies on `.box`, which is turned by `rotateX(20deg) rotateY(-25deg)`. The three images in it stand at different depths: the first at `translateZ(0)`, the second (`:nth-child(2)`) at `translateZ(50px)`, the third (`:nth-child(3)`) at `translateZ(100px)`. Write the CSS.', hi: '**Teen parat.** `.scene` par `perspective: 800px`, `.box` par `transform-style: preserve-3d` aur `rotateX(20deg) rotateY(-25deg)`. Andar ki teen images alag gehrai par: doosri (`:nth-child(2)`) `translateZ(50px)`, teesri (`:nth-child(3)`) `translateZ(100px)`. CSS likho.' }, starter: `<div class="scene"><div class="box">
  <img src="pics/mountain.svg" alt="" width="200">
  <img src="pics/train.svg" alt="" width="200">
  <img src="pics/cat.svg" alt="" width="200">
</div></div>`, test: 'return same("\\u003cstyle>\\n  .scene { perspective: 800px; }\\n  .box { transform-style: preserve-3d; transform: rotateX(20deg) rotateY(-25deg); }\\n  .box img:nth-child(2) { transform: translateZ(50px); }\\n  .box img:nth-child(3) { transform: translateZ(100px); }\\n\\u003c/style>\\n\\u003cdiv class=\\"scene\\">\\u003cdiv class=\\"box\\">\\n  \\u003cimg src=\\"pics/mountain.svg\\" alt=\\"\\" width=\\"200\\">\\n  \\u003cimg src=\\"pics/train.svg\\" alt=\\"\\" width=\\"200\\">\\n  \\u003cimg src=\\"pics/cat.svg\\" alt=\\"\\" width=\\"200\\">\\n\\u003c/div>\\u003c/div>");', solution: `<style>
  .scene { perspective: 800px; }
  .box { transform-style: preserve-3d; transform: rotateX(20deg) rotateY(-25deg); }
  .box img:nth-child(2) { transform: translateZ(50px); }
  .box img:nth-child(3) { transform: translateZ(100px); }
</style>
<div class="scene"><div class="box">
  <img src="pics/mountain.svg" alt="" width="200">
  <img src="pics/train.svg" alt="" width="200">
  <img src="pics/cat.svg" alt="" width="200">
</div></div>` } },
    { exercise: { task: { en: '**Arithmetic.** How far apart stand the photos of a ring? Write `angle(n)`, the degrees between two of `n` photos, and `places(n)`, the list of all angles: `places(4)` is `[0, 90, 180, 270]`.', hi: '**Hisaab.** Gole ki photos kitni door hain? `angle(n)` likho, `n` photos mein do ke beech ke degree, aur `places(n)`, saare angles ki list: `places(4)` hai `[0, 90, 180, 270]`.' }, starter: `<p>Numbers for a ring</p>
<script>

</script>`, test: `return ck([["js:angle(8) === 45 && angle(5) === 72","angle(8) is 45, angle(5) is 72.","angle(8) 45 hai, angle(5) 72."],["js:places(4).join() === '0,90,180,270' && places(3).join() === '0,120,240'","places(4) should be [0, 90, 180, 270].","places(4) [0, 90, 180, 270] ho."]]);`, solution: `<p>Numbers for a ring</p>
<script>
  function angle(n) { return 360 / n; }
  function places(n) { return Array.from({ length: n }, (_, i) => i * angle(n)); }
</script>` } },
  ],
};
