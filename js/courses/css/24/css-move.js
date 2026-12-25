export default {
  id: 'css-move',
  title: { en: 'Moving on scroll, on arrival', hi: 'Scroll aur aane par harkat' },
  blocks: [
    { en: 'Movement with a reason. Ask each time: what does it tell the visitor?', hi: 'Wajah ke saath harkat. Har baar poochho: ye visitor ko kya batati hai?' },
    { h: { en: 'A line shows how far you are', hi: 'Line batati hai kitna padha' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: \`200px\` high, at most \`340px\` wide, \`overflow-y: auto\`, \`0 20px\` air inside, corners \`18px\`, ground \`#f8fafc\`, \`scroll-timeline: --r block\`
- **\`.q p\`**: outer distance \`20px 0 60px\`
- **\`.q i\`**: sticks while scrolling, \`0\` from the top, a line of its own (block), \`6px\` high, outer distance \`0 -20px\`, ground \`#db2777\`, the nail for turning at \`left\`, animation \`g linear\`, \`animation-timeline: --r\`
- \`@keyframes g\`: \`from\` size times \`0 1\``, hi: `Design sheet:

- **\`.q\`**: \`200px\` ooncha, zyada se zyada \`340px\` chauda, \`overflow-y: auto\`, andar \`0 20px\` hawa, kone \`18px\`, zameen \`#f8fafc\`, \`scroll-timeline: --r block\`
- **\`.q p\`**: bahar \`20px 0 60px\` doori
- **\`.q i\`**: scroll par chipka, upar se \`0\`, apni alag line (block), \`6px\` ooncha, bahar \`0 -20px\` doori, zameen \`#db2777\`, ghoomne ki keel \`left\` par, animation \`g linear\`, \`animation-timeline: --r\`
- \`@keyframes g\`: \`from\` size \`0 1\` guna` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui;
  }
}
</style>
<div class="q">
  <i>
  </i>
  <p>Scroll here. The boat leaves at six and nobody is awake, except the cat, who has a ticket.</p>
  <p>She sits at the front. The captain asks her about the weather.</p>
  <p>She says: wet. He believes her.</p>
</div>`, starter: `.q {

}
.q p {

}
.q i {

}
@keyframes g {
  from {

  }
}`, test: 'return sheet(".q {\\n  height: 200px;\\n  max-width: 340px;\\n  overflow-y: auto;\\n  padding: 0 20px;\\n  border-radius: 18px;\\n  background: #f8fafc;\\n  scroll-timeline: --r block;\\n}\\n.q p {\\n  margin: 20px 0 60px;\\n}\\n.q i {\\n  position: sticky;\\n  top: 0;\\n  display: block;\\n  height: 6px;\\n  margin: 0 -20px;\\n  background: #db2777;\\n  transform-origin: left;\\n  animation: g linear;\\n  animation-timeline: --r;\\n}\\n@keyframes g {\\n  from {\\n    scale: 0 1;\\n  }\\n}");', solution: `.q {
  height: 200px;
  max-width: 340px;
  overflow-y: auto;
  padding: 0 20px;
  border-radius: 18px;
  background: #f8fafc;
  scroll-timeline: --r block;
}
.q p {
  margin: 20px 0 60px;
}
.q i {
  position: sticky;
  top: 0;
  display: block;
  height: 6px;
  margin: 0 -20px;
  background: #db2777;
  transform-origin: left;
  animation: g linear;
  animation-timeline: --r;
}
@keyframes g {
  from {
    scale: 0 1;
  }
}`, hint: { en: 'Properties you need: `height`, `max-width`, `overflow-y`, `padding`, `border-radius`, `background`, `scroll-timeline`, `margin`, `position`, `top`, `display`, `transform-origin`, `animation`, `animation-timeline`, `scale`', hi: 'Ye properties lagengi: `height`, `max-width`, `overflow-y`, `padding`, `border-radius`, `background`, `scroll-timeline`, `margin`, `position`, `top`, `display`, `transform-origin`, `animation`, `animation-timeline`, `scale`' } } },
    { h: { en: 'Cards arrive one after the other', hi: 'Cards ek ke baad ek' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: a grid, \`12px\` between them, at most \`300px\` wide
- **\`.q b\`**: \`18px\` air inside, corners \`14px\`, ground \`#fef3c7\`, animation \`i 0.6s ease-out backwards\`
- **\`.q b:nth-child(2)\`**: the animation waits \`0.15s\`
- **\`.q b:nth-child(3)\`**: the animation waits \`0.3s\`
- \`@keyframes i\`: \`from\` moved by \`-60px 0\`, opacity \`0\``, hi: `Design sheet:

- **\`.q\`**: ek grid, beech mein \`12px\`, zyada se zyada \`300px\` chauda
- **\`.q b\`**: andar \`18px\` hawa, kone \`14px\`, zameen \`#fef3c7\`, animation \`i 0.6s ease-out backwards\`
- **\`.q b:nth-child(2)\`**: animation \`0.15s\` ruke
- **\`.q b:nth-child(3)\`**: animation \`0.3s\` ruke
- \`@keyframes i\`: \`from\` \`-60px 0\` khiska, opacity \`0\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui;
  }
}
</style>
<div class="q">
  <b>Boil</b>
  <b>Wait</b>
  <b>Pour</b>
</div>`, starter: '', test: 'return sheet(".q {\\n  display: grid;\\n  gap: 12px;\\n  max-width: 300px;\\n}\\n.q b {\\n  padding: 18px;\\n  border-radius: 14px;\\n  background: #fef3c7;\\n  animation: i 0.6s ease-out backwards;\\n}\\n.q b:nth-child(2) {\\n  animation-delay: 0.15s;\\n}\\n.q b:nth-child(3) {\\n  animation-delay: 0.3s;\\n}\\n@keyframes i {\\n  from {\\n    translate: -60px 0;\\n    opacity: 0;\\n  }\\n}");', solution: `.q {
  display: grid;
  gap: 12px;
  max-width: 300px;
}
.q b {
  padding: 18px;
  border-radius: 14px;
  background: #fef3c7;
  animation: i 0.6s ease-out backwards;
}
.q b:nth-child(2) {
  animation-delay: 0.15s;
}
.q b:nth-child(3) {
  animation-delay: 0.3s;
}
@keyframes i {
  from {
    translate: -60px 0;
    opacity: 0;
  }
}`, hint: { en: 'Properties you need: `display`, `gap`, `max-width`, `padding`, `border-radius`, `background`, `animation`, `animation-delay`, `translate`, `opacity`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `padding`, `border-radius`, `background`, `animation`, `animation-delay`, `translate`, `opacity`' } } },
    { h: { en: 'Photo that wanders (slow pan)', hi: 'Dheere ghoomti photo' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: \`230px\` high, corners \`20px\`, ground \`url(photos/peaks.jpg) 0 50% / 180% auto\`, animation \`p 16s ease-in-out infinite alternate\`
- \`@keyframes p\`: \`to\` the pattern starts at \`100% 40%\``, hi: `Design sheet:

- **\`.q\`**: \`230px\` ooncha, kone \`20px\`, zameen \`url(photos/peaks.jpg) 0 50% / 180% auto\`, animation \`p 16s ease-in-out infinite alternate\`
- \`@keyframes p\`: \`to\` pattern \`100% 40%\` se shuru` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui;
  }
}
</style>
<div class="q">
</div>`, starter: '', test: 'return sheet(".q {\\n  height: 230px;\\n  border-radius: 20px;\\n  background: url(photos/peaks.jpg) 0 50% / 180% auto;\\n  animation: p 16s ease-in-out infinite alternate;\\n}\\n@keyframes p {\\n  to {\\n    background-position: 100% 40%;\\n  }\\n}");', solution: `.q {
  height: 230px;
  border-radius: 20px;
  background: url(photos/peaks.jpg) 0 50% / 180% auto;
  animation: p 16s ease-in-out infinite alternate;
}
@keyframes p {
  to {
    background-position: 100% 40%;
  }
}`, hint: { en: 'Properties you need: `height`, `border-radius`, `background`, `animation`, `background-position`', hi: 'Ye properties lagengi: `height`, `border-radius`, `background`, `animation`, `background-position`' } } },
    { h: { en: 'Names of partners, without end', hi: 'Partners ke naam, bina ant' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: its children side by side, what sticks out is cut off, \`18px 0\` air inside, \`border-block: 1px solid #e5e7eb\`, mask \`linear-gradient(90deg, transparent, black 12% 88%, transparent)\`
- **\`.q p\`**: flex \`none\`, no margin, letters \`26px\` big, weight \`700\`, letters \`#6b7280\`, \`white-space: pre\`, animation \`r 14s linear infinite\`
- **\`.q:hover p\`**: \`animation-play-state: paused\`
- \`@keyframes r\`: \`to\` moved by \`-100% 0\``, hi: `Design sheet:

- **\`.q\`**: bachche saath-saath, jo bahar nikle wo kata, andar \`18px 0\` hawa, \`border-block: 1px solid #e5e7eb\`, mask \`linear-gradient(90deg, transparent, black 12% 88%, transparent)\`
- **\`.q p\`**: flex \`none\`, bina margin, akshar \`26px\` bade, motai \`700\`, akshar \`#6b7280\`, \`white-space: pre\`, animation \`r 14s linear infinite\`
- **\`.q:hover p\`**: \`animation-play-state: paused\`
- \`@keyframes r\`: \`to\` \`-100% 0\` khiska` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui;
  }
}
</style>
<div class="q">
  <p>Neem · Lotus · Volt · Kiln · Harbour · </p>
  <p aria-hidden="true">Neem · Lotus · Volt · Kiln · Harbour · </p>
</div>`, starter: `.q {

}
.q p {

}
.q:hover p {

}
@keyframes r {
  to {

  }
}`, test: 'return sheet(".q {\\n  display: flex;\\n  overflow: hidden;\\n  padding: 18px 0;\\n  border-block: 1px solid #e5e7eb;\\n  mask: linear-gradient(90deg, transparent, black 12% 88%, transparent);\\n}\\n.q p {\\n  flex: none;\\n  margin: 0;\\n  font-size: 26px;\\n  font-weight: 700;\\n  color: #6b7280;\\n  white-space: pre;\\n  animation: r 14s linear infinite;\\n}\\n.q:hover p {\\n  animation-play-state: paused;\\n}\\n@keyframes r {\\n  to {\\n    translate: -100% 0;\\n  }\\n}");', solution: `.q {
  display: flex;
  overflow: hidden;
  padding: 18px 0;
  border-block: 1px solid #e5e7eb;
  mask: linear-gradient(90deg, transparent, black 12% 88%, transparent);
}
.q p {
  flex: none;
  margin: 0;
  font-size: 26px;
  font-weight: 700;
  color: #6b7280;
  white-space: pre;
  animation: r 14s linear infinite;
}
.q:hover p {
  animation-play-state: paused;
}
@keyframes r {
  to {
    translate: -100% 0;
  }
}`, hint: { en: 'Properties you need: `display`, `overflow`, `padding`, `border-block`, `mask`, `flex`, `margin`, `font-size`, `font-weight`, `color`, `white-space`, `animation`, `animation-play-state`, `translate`', hi: 'Ye properties lagengi: `display`, `overflow`, `padding`, `border-block`, `mask`, `flex`, `margin`, `font-size`, `font-weight`, `color`, `white-space`, `animation`, `animation-play-state`, `translate`' } } },
    { h: { en: 'Sign on a nail that swings', hi: 'Keel par jhoolta board' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: the reference for what lies on it, \`fit-content\` wide, outer distance \`70px 40px 20px\`, \`18px 40px\` air inside, corners \`12px\`, ground \`#7c2d12\`, letters \`#ffedd5\`, font \`700 30px Georgia, serif\`, the nail for turning at \`50% -46px\`, animation \`s 1.8s ease-in-out infinite alternate\`
- **\`.q::before\`**: content \`""\`, lies freely on its parent, \`50%\` from the left, \`-46px\` from the top, \`70px\` wide, \`70px\` high, \`-35px\` distance on the left, border \`3px solid #57534e\`, border width \`3px 0 0 3px\`, padding and border count into the width, turned by \`45deg\`, cut out with \`inset(0)\`
- \`@keyframes s\`: \`from\` turned by \`-7deg\`; \`to\` turned by \`7deg\``, hi: `Design sheet:

- **\`.q\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda, bahar \`70px 40px 20px\` doori, andar \`18px 40px\` hawa, kone \`12px\`, zameen \`#7c2d12\`, akshar \`#ffedd5\`, font \`700 30px Georgia, serif\`, ghoomne ki keel \`50% -46px\` par, animation \`s 1.8s ease-in-out infinite alternate\`
- **\`.q::before\`**: content \`""\`, parent par aazaad, left se \`50%\`, upar se \`-46px\`, \`70px\` chauda, \`70px\` ooncha, left mein \`-35px\` doori, border \`3px solid #57534e\`, border ki motai \`3px 0 0 3px\`, padding aur border chaudai mein gine, \`45deg\` ghooma, \`inset(0)\` se kata
- \`@keyframes s\`: \`from\` \`-7deg\` ghooma; \`to\` \`7deg\` ghooma` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui;
  }
}
</style>
<div class="q">Open</div>`, starter: '', test: 'return sheet(".q {\\n  position: relative;\\n  width: fit-content;\\n  margin: 70px 40px 20px;\\n  padding: 18px 40px;\\n  border-radius: 12px;\\n  background: #7c2d12;\\n  color: #ffedd5;\\n  font: 700 30px Georgia, serif;\\n  transform-origin: 50% -46px;\\n  animation: s 1.8s ease-in-out infinite alternate;\\n}\\n.q::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 50%;\\n  top: -46px;\\n  width: 70px;\\n  height: 70px;\\n  margin-left: -35px;\\n  border: 3px solid #57534e;\\n  border-width: 3px 0 0 3px;\\n  box-sizing: border-box;\\n  rotate: 45deg;\\n  clip-path: inset(0);\\n}\\n@keyframes s {\\n  from {\\n    rotate: -7deg;\\n  }\\n  to {\\n    rotate: 7deg;\\n  }\\n}");', solution: `.q {
  position: relative;
  width: fit-content;
  margin: 70px 40px 20px;
  padding: 18px 40px;
  border-radius: 12px;
  background: #7c2d12;
  color: #ffedd5;
  font: 700 30px Georgia, serif;
  transform-origin: 50% -46px;
  animation: s 1.8s ease-in-out infinite alternate;
}
.q::before {
  content: "";
  position: absolute;
  left: 50%;
  top: -46px;
  width: 70px;
  height: 70px;
  margin-left: -35px;
  border: 3px solid #57534e;
  border-width: 3px 0 0 3px;
  box-sizing: border-box;
  rotate: 45deg;
  clip-path: inset(0);
}
@keyframes s {
  from {
    rotate: -7deg;
  }
  to {
    rotate: 7deg;
  }
}`, hint: { en: 'Properties you need: `position`, `width`, `margin`, `padding`, `border-radius`, `background`, `color`, `font`, `transform-origin`, `animation`, `content`, `left`, `top`, `height`, `margin-left`, `border`, `border-width`, `box-sizing`, `rotate`, `clip-path`', hi: 'Ye properties lagengi: `position`, `width`, `margin`, `padding`, `border-radius`, `background`, `color`, `font`, `transform-origin`, `animation`, `content`, `left`, `top`, `height`, `margin-left`, `border`, `border-width`, `box-sizing`, `rotate`, `clip-path`' } } },
    { h: { en: 'Paper boat on a path', hi: 'Raste par kaagaz ki naav' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`200px\` high, corners \`20px\`, ground \`linear-gradient(#e0f2fe 60%, #7dd3fc)\`
- **\`.q\`**: a line of its own (block), \`44px\` wide, letters \`40px\` big, line height \`1\`, \`offset-path: path("M20 130 C90 60 150 190 220 120 S320 90 330 120")\`, \`offset-rotate: 0deg\`, animation \`b 6s ease-in-out infinite alternate\`
- \`@keyframes b\`: \`from\` \`offset-distance: 0%\`; \`to\` \`offset-distance: 100%\``, hi: `Design sheet:

- **\`.p\`**: \`200px\` ooncha, kone \`20px\`, zameen \`linear-gradient(#e0f2fe 60%, #7dd3fc)\`
- **\`.q\`**: apni alag line (block), \`44px\` chauda, akshar \`40px\` bade, line height \`1\`, \`offset-path: path("M20 130 C90 60 150 190 220 120 S320 90 330 120")\`, \`offset-rotate: 0deg\`, animation \`b 6s ease-in-out infinite alternate\`
- \`@keyframes b\`: \`from\` \`offset-distance: 0%\`; \`to\` \`offset-distance: 100%\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui;
  }
}
</style>
<div class="p">
  <b class="q">⛵</b>
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 200px;\\n  border-radius: 20px;\\n  background: linear-gradient(#e0f2fe 60%, #7dd3fc);\\n}\\n.q {\\n  display: block;\\n  width: 44px;\\n  font-size: 40px;\\n  line-height: 1;\\n  offset-path: path(\\"M20 130 C90 60 150 190 220 120 S320 90 330 120\\");\\n  offset-rotate: 0deg;\\n  animation: b 6s ease-in-out infinite alternate;\\n}\\n@keyframes b {\\n  from {\\n    offset-distance: 0%;\\n  }\\n  to {\\n    offset-distance: 100%;\\n  }\\n}");', solution: `.p {
  height: 200px;
  border-radius: 20px;
  background: linear-gradient(#e0f2fe 60%, #7dd3fc);
}
.q {
  display: block;
  width: 44px;
  font-size: 40px;
  line-height: 1;
  offset-path: path("M20 130 C90 60 150 190 220 120 S320 90 330 120");
  offset-rotate: 0deg;
  animation: b 6s ease-in-out infinite alternate;
}
@keyframes b {
  from {
    offset-distance: 0%;
  }
  to {
    offset-distance: 100%;
  }
}`, hint: { en: 'Properties you need: `height`, `border-radius`, `background`, `display`, `width`, `font-size`, `line-height`, `offset-path`, `offset-rotate`, `animation`, `offset-distance`', hi: 'Ye properties lagengi: `height`, `border-radius`, `background`, `display`, `width`, `font-size`, `line-height`, `offset-path`, `offset-rotate`, `animation`, `offset-distance`' } } },
    { h: { en: 'Hello, letter by letter', hi: 'Hello, akshar-akshar' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: its children side by side, what sticks out is cut off, no margin, font \`900 80px/1.1 system-ui\`, letters \`#0f766e\`
- **\`.q i\`**: not italic, animation \`u 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) backwards\`, the animation waits \`calc(sibling-index() * 80ms)\`
- \`@keyframes u\`: \`from\` moved by \`0 110%\``, hi: `Design sheet:

- **\`.q\`**: bachche saath-saath, jo bahar nikle wo kata, bina margin, font \`900 80px/1.1 system-ui\`, akshar \`#0f766e\`
- **\`.q i\`**: tirchha nahi, animation \`u 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) backwards\`, animation \`calc(sibling-index() * 80ms)\` ruke
- \`@keyframes u\`: \`from\` \`0 110%\` khiska` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui;
  }
}
</style>
<h1 class="q">
  <i>H</i>
  <i>e</i>
  <i>l</i>
  <i>l</i>
  <i>o</i>
</h1>`, starter: `.q {

}
.q i {

}
@keyframes u {
  from {

  }
}`, test: 'return sheet(".q {\\n  display: flex;\\n  overflow: hidden;\\n  margin: 0;\\n  font: 900 80px/1.1 system-ui;\\n  color: #0f766e;\\n}\\n.q i {\\n  font-style: normal;\\n  animation: u 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;\\n  animation-delay: calc(sibling-index() * 80ms);\\n}\\n@keyframes u {\\n  from {\\n    translate: 0 110%;\\n  }\\n}");', solution: `.q {
  display: flex;
  overflow: hidden;
  margin: 0;
  font: 900 80px/1.1 system-ui;
  color: #0f766e;
}
.q i {
  font-style: normal;
  animation: u 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
  animation-delay: calc(sibling-index() * 80ms);
}
@keyframes u {
  from {
    translate: 0 110%;
  }
}`, hint: { en: 'Properties you need: `display`, `overflow`, `margin`, `font`, `color`, `font-style`, `animation`, `animation-delay`, `translate`', hi: 'Ye properties lagengi: `display`, `overflow`, `margin`, `font`, `color`, `font-style`, `animation`, `animation-delay`, `translate`' } } },
    { h: { en: 'Numbers that roll', hi: 'Ghoomte number' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: what sticks out is cut off, \`60px\` wide, \`80px\` high, corners \`14px\`, ground \`#111827\`, letters \`#fde047\`, font \`800 54px/80px 'Courier New', monospace\`, text in the middle
- **\`.q i\`**: a line of its own (block), \`40px\` wide, in the middle of the page (automatic margin left and right), not italic, animation \`n 10s steps(10) infinite\`
- \`@keyframes n\`: \`to\` moved by \`0 -800px\``, hi: `Design sheet:

- **\`.q\`**: jo bahar nikle wo kata, \`60px\` chauda, \`80px\` ooncha, kone \`14px\`, zameen \`#111827\`, akshar \`#fde047\`, font \`800 54px/80px 'Courier New', monospace\`, text beech mein
- **\`.q i\`**: apni alag line (block), \`40px\` chauda, page ke beech (left-right automatic margin), tirchha nahi, animation \`n 10s steps(10) infinite\`
- \`@keyframes n\`: \`to\` \`0 -800px\` khiska` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.5 system-ui;
  }
}
</style>
<div class="q">
  <i>0 1 2 3 4 5 6 7 8 9</i>
</div>`, starter: '', test: `return sheet(".q {\\n  overflow: hidden;\\n  width: 60px;\\n  height: 80px;\\n  border-radius: 14px;\\n  background: #111827;\\n  color: #fde047;\\n  font: 800 54px/80px 'Courier New', monospace;\\n  text-align: center;\\n}\\n.q i {\\n  display: block;\\n  width: 40px;\\n  margin: 0 auto;\\n  font-style: normal;\\n  animation: n 10s steps(10) infinite;\\n}\\n@keyframes n {\\n  to {\\n    translate: 0 -800px;\\n  }\\n}");`, solution: `.q {
  overflow: hidden;
  width: 60px;
  height: 80px;
  border-radius: 14px;
  background: #111827;
  color: #fde047;
  font: 800 54px/80px 'Courier New', monospace;
  text-align: center;
}
.q i {
  display: block;
  width: 40px;
  margin: 0 auto;
  font-style: normal;
  animation: n 10s steps(10) infinite;
}
@keyframes n {
  to {
    translate: 0 -800px;
  }
}`, hint: { en: 'Properties you need: `overflow`, `width`, `height`, `border-radius`, `background`, `color`, `font`, `text-align`, `display`, `margin`, `font-style`, `animation`, `translate`', hi: 'Ye properties lagengi: `overflow`, `width`, `height`, `border-radius`, `background`, `color`, `font`, `text-align`, `display`, `margin`, `font-style`, `animation`, `translate`' } } },
  ],
};
