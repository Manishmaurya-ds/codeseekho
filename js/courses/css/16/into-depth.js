export default {
  id: 'into-depth',
  title: { en: 'Into the depth: 3D', hi: 'Gehraai mein: 3D' },
  blocks: [
    { en: `For 3D you need a **stage** and a thing on it:

1. The parent gets \`perspective: 600px\`: the distance of your eyes. A small number looks dramatic, a large one calm.
2. The child is turned: \`rotateX\` nods, \`rotateY\` turns like a door, \`rotateZ\` like a wheel. \`translateZ\` brings it nearer.
3. \`transform-style: preserve-3d\` lets children stand in the same room instead of being pressed flat.
4. \`backface-visibility: hidden\` makes the back invisible.`, hi: `3D ke liye ek **stage** aur uspar cheez chahiye:

1. Parent par \`perspective: 600px\`: tumhari aankhon ki doori. Chhota number dramatic, bada shaant.
2. Bachcha ghoomta hai: \`rotateX\` sir hilana, \`rotateY\` darwaza, \`rotateZ\` pahiya. \`translateZ\` paas laata hai.
3. \`transform-style: preserve-3d\` bachchon ko usi kamre mein khada rakhta hai, chapta nahi karta.
4. \`backface-visibility: hidden\` peeth ko gayab karta hai.` },
    { exercise: { task: { en: 'The stage has `perspective: 500px`, the thing opens like a door: `rotate: y 45deg`.', hi: 'Stage par `perspective: 500px`, cheez darwaze ki tarah: `rotate: y 45deg`.' }, html: `<style data-cs>
@layer base {
  .stage { padding: 40px; background: #eef4ff; } .thing { width: 180px; padding: 50px 0; text-align: center; font: 700 26px system-ui; background: #1d6fd1; color: white; margin: auto; }
}
</style>
<div class="stage"><div class="thing">Front</div></div>`, starter: '', test: 'return sheet(".stage {\\n  perspective: 500px;\\n}\\n.thing {\\n  rotate: y 45deg;\\n}");', solution: `.stage {
  perspective: 500px;
}
.thing {
  rotate: y 45deg;
}` } },
    { exercise: { task: { en: 'The same with `transform`: `rotateX(50deg)`, stage `400px`: like the opening text of an old space film.', hi: '`transform` se: `rotateX(50deg)`, stage `400px`: purani space film ke text jaisa.' }, html: `<style data-cs>
@layer base {
  .stage { padding: 40px; background: #eef4ff; } .thing { width: 180px; padding: 50px 0; text-align: center; font: 700 26px system-ui; background: #1d6fd1; color: white; margin: auto; }
}
</style>
<div class="stage"><div class="thing">Front</div></div>`, starter: '', test: 'return sheet(".stage {\\n  perspective: 400px;\\n}\\n.thing {\\n  transform: rotateX(50deg);\\n}");', solution: `.stage {
  perspective: 400px;
}
.thing {
  transform: rotateX(50deg);
}` } },
    { exercise: { task: { en: 'Looked at from the left and above: `perspective: 300px`, `perspective-origin: left top`, thing with `rotateY(30deg)`.', hi: 'Left aur upar se dekho: `perspective: 300px`, `perspective-origin: left top`, cheez `rotateY(30deg)`.' }, html: `<style data-cs>
@layer base {
  .stage { padding: 40px; background: #eef4ff; } .thing { width: 180px; padding: 50px 0; text-align: center; font: 700 26px system-ui; background: #1d6fd1; color: white; margin: auto; }
}
</style>
<div class="stage"><div class="thing">Front</div></div>`, starter: '', test: 'return sheet(".stage {\\n  perspective: 300px;\\n  perspective-origin: left top;\\n}\\n.thing {\\n  transform: rotateY(30deg);\\n}");', solution: `.stage {
  perspective: 300px;
  perspective-origin: left top;
}
.thing {
  transform: rotateY(30deg);
}` } },
    { exercise: { task: { en: 'Without a stage, in one line: `transform: perspective(400px) rotateY(-35deg) translateZ(40px)`.', hi: 'Bina stage, ek line mein: `transform: perspective(400px) rotateY(-35deg) translateZ(40px)`.' }, html: `<style data-cs>
@layer base {
  .stage { padding: 40px; background: #eef4ff; } .thing { width: 180px; padding: 50px 0; text-align: center; font: 700 26px system-ui; background: #1d6fd1; color: white; margin: auto; }
}
</style>
<div class="stage"><div class="thing">Front</div></div>`, starter: '', test: 'return sheet(".thing {\\n  transform: perspective(400px) rotateY(-35deg) translateZ(40px);\\n}");', solution: `.thing {
  transform: perspective(400px) rotateY(-35deg) translateZ(40px);
}` } },
    { exercise: { task: { en: 'Around a free axis: `rotate3d(1, 1, 0, 50deg)`, stage `500px`.', hi: 'Kisi bhi axis par: `rotate3d(1, 1, 0, 50deg)`, stage `500px`.' }, html: `<style data-cs>
@layer base {
  .stage { padding: 40px; background: #eef4ff; } .thing { width: 180px; padding: 50px 0; text-align: center; font: 700 26px system-ui; background: #1d6fd1; color: white; margin: auto; }
}
</style>
<div class="stage"><div class="thing">Front</div></div>`, starter: '', test: 'return sheet(".stage {\\n  perspective: 500px;\\n}\\n.thing {\\n  transform: rotate3d(1, 1, 0, 50deg);\\n}");', solution: `.stage {
  perspective: 500px;
}
.thing {
  transform: rotate3d(1, 1, 0, 50deg);
}` } },
    { exercise: { task: { en: 'All 3D partners of the flat functions in one line: `translate3d(10px, 0, 60px) scale3d(1.1, 1, 1) rotateZ(5deg)`, stage `500px`.', hi: 'Chapte function ke 3D saathi ek line mein: `translate3d(10px, 0, 60px) scale3d(1.1, 1, 1) rotateZ(5deg)`, stage `500px`.' }, html: `<style data-cs>
@layer base {
  .stage { padding: 40px; background: #eef4ff; } .thing { width: 180px; padding: 50px 0; text-align: center; font: 700 26px system-ui; background: #1d6fd1; color: white; margin: auto; }
}
</style>
<div class="stage"><div class="thing">Front</div></div>`, starter: '', test: 'return sheet(".stage {\\n  perspective: 500px;\\n}\\n.thing {\\n  transform: translate3d(10px, 0, 60px) scale3d(1.1, 1, 1) rotateZ(5deg);\\n}");', solution: `.stage {
  perspective: 500px;
}
.thing {
  transform: translate3d(10px, 0, 60px) scale3d(1.1, 1, 1) rotateZ(5deg);
}` } },
    { quiz: [{ q: { en: 'What does a small `perspective` like 200px do?', hi: '`perspective: 200px` jaisa chhota number kya karta hai?' }, options: [{ en: 'It looks very strong, as if you stood close', hi: 'Bahut tez dikhta hai, jaise paas khade ho' }, { en: 'It looks flat', hi: 'Chapta dikhta hai' }, { en: 'It makes the element smaller', hi: 'Element chhota karta hai' }], answer: 0, why: { en: 'The nearer the eye, the stronger the distortion.', hi: 'Aankh jitni paas, bigaad utna zyada.' } }] },
  ],
};
