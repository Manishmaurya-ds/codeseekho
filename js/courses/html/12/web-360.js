export default {
  id: 'web-360',
  title: { en: 'A product that turns: the 360° viewer', hi: 'Ghoomne wala product: 360° viewer' },
  blocks: [
    { en: `Expensive shops let you turn a product with your finger. It looks like magic, but it is only a flip book: a camera took 24 photos around the object, all of them stand side by side in one long picture (a **sprite**), and the page shows one of them at a time.

The arithmetic: one frame fills the box, so the whole strip is 24 boxes wide, \`background-size: 2400% 100%\`. Frame \`n\` (0 to 23) stands at \`background-position: n / 23 * 100%\`.`, hi: `Mehengi shops mein ungli se product ghumaya jaata hai. Jaadu lagta hai, par ye sirf flip book hai: camera ne cheez ke chaaron taraf 24 photo li, sab ek lambi picture mein saath-saath hain (**sprite**), aur page ek baar mein ek dikhata hai.

Hisaab: ek frame box bharta hai, to poori patti 24 box chaudi hai, \`background-size: 2400% 100%\`. Frame \`n\` (0 se 23) yahan hai: \`background-position: n / 23 * 100%\`.` },
    { title: { en: 'Drag to turn', hi: 'Kheench ke ghumao' }, code: `<style>
  #spin { width: min(100%, 420px); margin: auto; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; cursor: grab; touch-action: pan-y; }
</style>
<div id="spin" role="img" aria-label="Headphones, turn them with your finger"></div>
<script>
  let frame = 0, from = null;
  function show() {
    frame = (frame + 24) % 24;
    spin.style.backgroundPosition = frame / 23 * 100 + '% 0';
  }
  spin.onpointerdown = (e) => { from = e.clientX; spin.setPointerCapture(e.pointerId); };
  spin.onpointerup = () => { from = null; };
  spin.onpointermove = (e) => {
    if (from === null) return;
    const steps = Math.trunc((e.clientX - from) / 12);
    if (steps) { frame -= steps; from = e.clientX; show(); }
  };
</script>` },
    { how: { en: `1. \`aspect-ratio: 4 / 3\` gives the box the shape of one photo. \`touch-action: pan-y\` lets the finger scroll the page up and down, but leaves left and right to us.
2. \`frame\` is the number of the photo, \`from\` the place where the finger was last. \`null\` means: no finger on it.
3. \`setPointerCapture\` keeps the finger on the box even when it slides out.
4. Every 12 pixels are one photo. \`Math.trunc\` cuts the part behind the comma, so small shakes do nothing.
5. \`(frame + 24) % 24\` makes the circle: after 23 comes 0, before 0 comes 23.`, hi: `1. \`aspect-ratio: 4 / 3\` box ko ek photo ka aakaar deta hai. \`touch-action: pan-y\` se ungli page ko upar-neeche scroll kar sakti hai, par left-right hamare liye rehta hai.
2. \`frame\` photo ka number hai, \`from\` ungli ki pichhli jagah. \`null\` matlab ungli nahi hai.
3. \`setPointerCapture\` ungli ko box se jodi rakhta hai, chahe bahar fisal jaaye.
4. Har 12 pixel par ek photo. \`Math.trunc\` point ke baad ka hissa kaat deta hai, to halki kaanp se kuch nahi hota.
5. \`(frame + 24) % 24\` gola banata hai: 23 ke baad 0, 0 se pehle 23.` } },
    { quiz: [{ q: { en: '? The strip has 36 photos. Which `background-size`?', hi: 'Patti mein 36 photo hain. `background-size`?' }, options: ['`36% 100%`', '`3600% 100%`', '`100% 3600%`', '`2400% 100%`'], answer: 1, why: { en: 'One photo fills the box (100%), so 36 of them need 3600%.', hi: 'Ek photo box bharti hai (100%), 36 ke liye 3600%.' } }, { q: { en: '? Why one long picture and not 24 files?', hi: '24 files ki jagah ek lambi picture kyun?' }, options: [{ en: 'The colours are better', hi: 'Rang behtar hote hain' }, { en: 'It is loaded once, then nothing flickers while turning', hi: 'Ek baar load hoti hai, phir ghumate waqt kuch jhapakta nahi' }, { en: 'Browsers cannot load 24 pictures', hi: 'Browser 24 pictures load nahi kar sakta' }, { en: 'It needs no alternative text', hi: 'Alternative text nahi chahiye' }], answer: 1, why: { en: 'With single files the next photo would often still be missing.', hi: 'Alag files mein agli photo aksar abhi aayi nahi hoti.' } }] },
    { exercise: { task: { en: 'Show the first photo of the strip: `#p` is 300 pixels wide, has the shape 4 to 3 and the background `photos/spin.jpg` at the place `0 0` in the size `2400% 100%`.', hi: 'Patti ki pehli photo dikhao: `#p` 300 pixel chauda, aakaar 4 se 3, background `photos/spin.jpg` jagah `0 0`, size `2400% 100%`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; }\\n\\u003c/style>\\n\\u003cdiv id=\\"p\\">\\u003c/div>");', solution: `<style>
  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; }
</style>
<div id="p"></div>` } },
    { exercise: { task: { en: 'Show photo number 12 (counted from 0). The place is 12 / 23, that is `52.174%`.', hi: 'Photo number 12 dikhao (0 se ginti). Jagah 12 / 23, yaani `52.174%`.' }, starter: `<style>
  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; }
</style>
<div id="p"></div>`, test: 'return same("\\u003cstyle>\\n  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 52.174% 0 / 2400% 100%; }\\n\\u003c/style>\\n\\u003cdiv id=\\"p\\">\\u003c/div>");', solution: `<style>
  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 52.174% 0 / 2400% 100%; }
</style>
<div id="p"></div>` } },
    { exercise: { task: { en: 'Turn it with a slider: finish `r.oninput`, so that the photo with the number of the slider is shown.', hi: 'Slider se ghumao: `r.oninput` poora karo taaki slider ke number wali photo dikhe.' }, starter: `<style>
  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; }
</style>
<div id="p"></div>
<input type="range" id="r" min="0" max="23" value="0" aria-label="Turn">
<script>
  r.oninput = () => {

  };
</script>`, test: `return ck([["js:($('#r').value = '23', $('#r').dispatchEvent(new Event('input')), /^100%/.test(getComputedStyle($('#p')).backgroundPosition))","At 23 the place should be 100%.","23 par jagah 100% ho."],["js:($('#r').value = '0', $('#r').dispatchEvent(new Event('input')), /^0%/.test(getComputedStyle($('#p')).backgroundPosition))","At 0 the place should be 0%.","0 par jagah 0% ho."]]);`, solution: `<style>
  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; }
</style>
<div id="p"></div>
<input type="range" id="r" min="0" max="23" value="0" aria-label="Turn">
<script>
  r.oninput = () => {
    p.style.backgroundPosition = r.value / 23 * 100 + '% 0';
  };
</script>` } },
    { exercise: { task: { en: 'Let it turn by itself with CSS only: an animation `turn` from the place `0 0` to `100% 0`, 3 seconds, without end. `steps(23)` makes it jump from photo to photo instead of sliding.', hi: 'Sirf CSS se khud ghume: animation `turn`, jagah `0 0` se `100% 0`, 3 second, bina ant. `steps(23)` se photo-photo koodta hai, fisalta nahi.' }, starter: `<style>
  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; }
</style>
<div id="p"></div>`, test: 'return same("\\u003cstyle>\\n  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; animation: turn 3s steps(23) infinite; }\\n  @keyframes turn { from { background-position: 0 0; } to { background-position: 100% 0; } }\\n\\u003c/style>\\n\\u003cdiv id=\\"p\\">\\u003c/div>");', solution: `<style>
  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; animation: turn 3s steps(23) infinite; }
  @keyframes turn { from { background-position: 0 0; } to { background-position: 100% 0; } }
</style>
<div id="p"></div>` } },
    { exercise: { task: { en: 'Two buttons for people who cannot drag: `right` shows the next photo, `left` the one before. After 23 comes 0, before 0 comes 23. The number stands in `n`.', hi: 'Jo kheench nahi sakte unke liye do button: `right` agli photo, `left` pichhli. 23 ke baad 0, 0 se pehle 23. Number `n` mein.' }, starter: `<button id="left">Left</button> <output id="n">0</output> <button id="right">Right</button>
<script>
  let frame = 0;

</script>`, test: `return ck([["js:($('#right').click(), $('#n').textContent.trim() === '1')","Right from 0 should give 1.","0 se right par 1 ho."],["js:($('#left').click(), $('#left').click(), $('#n').textContent.trim() === '23')","Left from 0 should give 23.","0 se left par 23 ho."],["js:($('#right').click(), $('#n').textContent.trim() === '0')","Right from 23 should give 0.","23 se right par 0 ho."]]);`, solution: `<button id="left">Left</button> <output id="n">0</output> <button id="right">Right</button>
<script>
  let frame = 0;
  function go(step) {
    frame = (frame + step + 24) % 24;
    n.textContent = frame;
  }
  left.onclick = () => go(-1);
  right.onclick = () => go(1);
</script>` } },
    { exercise: { task: { en: 'Another colour without a new photo: put `filter: hue-rotate(200deg) saturate(3)` on `#p` when it has the class `blue`, and `transition: filter 0.4s` on `#p`.', hi: 'Bina nayi photo doosra rang: `#p` par class `blue` ho to `filter: hue-rotate(200deg) saturate(3)`, aur `#p` par `transition: filter 0.4s`.' }, starter: `<style>
  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; }
</style>
<div id="p" class="blue"></div>`, test: 'return same("\\u003cstyle>\\n  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; transition: filter 0.4s; }\\n  #p.blue { filter: hue-rotate(200deg) saturate(3); }\\n\\u003c/style>\\n\\u003cdiv id=\\"p\\" class=\\"blue\\">\\u003c/div>");', solution: `<style>
  #p { width: 300px; aspect-ratio: 4 / 3; background: url(photos/spin.jpg) 0 0 / 2400% 100%; transition: filter 0.4s; }
  #p.blue { filter: hue-rotate(200deg) saturate(3); }
</style>
<div id="p" class="blue"></div>` } },
    { tip: { en: 'Do it with your own product: put it on a turning plate, take a photo every 15 degrees with a phone on a stand (24 photos), make them equally big and join them side by side in any photo program.', hi: 'Apne product ke saath karo: use ghoomne wali plate par rakho, stand par phone se har 15 degree par photo lo (24 photo), sab ek size ki karo aur kisi photo program mein saath-saath jodo.' } },
  ],
};
