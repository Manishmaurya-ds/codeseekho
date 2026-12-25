export default {
  id: 'css-text-2',
  title: { en: 'Letters with character 2', hi: 'Kirdaar wale akshar 2' },
  blocks: [
    { en: 'Titles as on posters, signs and books. The text stays real text: people can mark it, search it, and hear it read aloud.', hi: 'Poster, board aur kitaab jaise title. Text asli text rehta hai: log select, search aur sun sakte hain.' },
    { h: { en: 'Letters cut from newspapers', hi: 'Akhbaar se kate akshar' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: its children side by side, \`6px\` between them, no margin, font \`800 46px/1 Georgia, serif\`
- **\`.t b\`**: \`8px 12px\` air inside, ground \`#fde68a\`, turned by \`-5deg\`
- **\`.t b:nth-child(even)\`**: ground \`#111827\`, letters \`white\`, turned by \`6deg\`, typeface \`system-ui\`
- **\`.t b:nth-child(3)\`**: ground \`#fca5a5\`, turned by \`3deg\``, hi: `Design sheet:

- **\`.t\`**: bachche saath-saath, beech mein \`6px\`, bina margin, font \`800 46px/1 Georgia, serif\`
- **\`.t b\`**: andar \`8px 12px\` hawa, zameen \`#fde68a\`, \`-5deg\` ghooma
- **\`.t b:nth-child(even)\`**: zameen \`#111827\`, akshar \`white\`, \`6deg\` ghooma, font \`system-ui\`
- **\`.t b:nth-child(3)\`**: zameen \`#fca5a5\`, \`3deg\` ghooma` }, html: `<p class="t">
  <b>P</b>
  <b>a</b>
  <b>r</b>
  <b>t</b>
  <b>y</b>
</p>`, starter: `.t {

}
.t b {

}
.t b:nth-child(even) {

}
.t b:nth-child(3) {

}`, test: 'return sheet(".t {\\n  display: flex;\\n  gap: 6px;\\n  margin: 0;\\n  font: 800 46px/1 Georgia, serif;\\n}\\n.t b {\\n  padding: 8px 12px;\\n  background: #fde68a;\\n  rotate: -5deg;\\n}\\n.t b:nth-child(even) {\\n  background: #111827;\\n  color: white;\\n  rotate: 6deg;\\n  font-family: system-ui;\\n}\\n.t b:nth-child(3) {\\n  background: #fca5a5;\\n  rotate: 3deg;\\n}");', solution: `.t {
  display: flex;
  gap: 6px;
  margin: 0;
  font: 800 46px/1 Georgia, serif;
}
.t b {
  padding: 8px 12px;
  background: #fde68a;
  rotate: -5deg;
}
.t b:nth-child(even) {
  background: #111827;
  color: white;
  rotate: 6deg;
  font-family: system-ui;
}
.t b:nth-child(3) {
  background: #fca5a5;
  rotate: 3deg;
}`, hint: { en: 'Properties you need: `display`, `gap`, `margin`, `font`, `padding`, `background`, `rotate`, `color`, `font-family`', hi: 'Ye properties lagengi: `display`, `gap`, `margin`, `font`, `padding`, `background`, `rotate`, `color`, `font-family`' } } },
    { h: { en: 'Letters drop in', hi: 'Akshar girte hue' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: its children side by side, no margin, letters \`#1e40af\`, font \`900 86px/1 system-ui\`
- **\`.t i\`**: not italic, animation \`a 0.6s cubic-bezier(0.3, 1.5, 0.6, 1) backwards\`
- **\`.t i:nth-child(2)\`**: the animation waits \`0.1s\`
- **\`.t i:nth-child(3)\`**: the animation waits \`0.2s\`
- **\`.t i:nth-child(4)\`**: the animation waits \`0.3s\`
- \`@keyframes a\`: \`from\` moved by \`0 -90px\`, opacity \`0\``, hi: `Design sheet:

- **\`.t\`**: bachche saath-saath, bina margin, akshar \`#1e40af\`, font \`900 86px/1 system-ui\`
- **\`.t i\`**: tirchha nahi, animation \`a 0.6s cubic-bezier(0.3, 1.5, 0.6, 1) backwards\`
- **\`.t i:nth-child(2)\`**: animation \`0.1s\` ruke
- **\`.t i:nth-child(3)\`**: animation \`0.2s\` ruke
- **\`.t i:nth-child(4)\`**: animation \`0.3s\` ruke
- \`@keyframes a\`: \`from\` \`0 -90px\` khiska, opacity \`0\`` }, html: `<h1 class="t">
  <i>R</i>
  <i>a</i>
  <i>i</i>
  <i>n</i>
</h1>`, starter: '', test: 'return sheet(".t {\\n  display: flex;\\n  margin: 0;\\n  color: #1e40af;\\n  font: 900 86px/1 system-ui;\\n}\\n.t i {\\n  font-style: normal;\\n  animation: a 0.6s cubic-bezier(0.3, 1.5, 0.6, 1) backwards;\\n}\\n.t i:nth-child(2) {\\n  animation-delay: 0.1s;\\n}\\n.t i:nth-child(3) {\\n  animation-delay: 0.2s;\\n}\\n.t i:nth-child(4) {\\n  animation-delay: 0.3s;\\n}\\n@keyframes a {\\n  from {\\n    translate: 0 -90px;\\n    opacity: 0;\\n  }\\n}");', solution: `.t {
  display: flex;
  margin: 0;
  color: #1e40af;
  font: 900 86px/1 system-ui;
}
.t i {
  font-style: normal;
  animation: a 0.6s cubic-bezier(0.3, 1.5, 0.6, 1) backwards;
}
.t i:nth-child(2) {
  animation-delay: 0.1s;
}
.t i:nth-child(3) {
  animation-delay: 0.2s;
}
.t i:nth-child(4) {
  animation-delay: 0.3s;
}
@keyframes a {
  from {
    translate: 0 -90px;
    opacity: 0;
  }
}`, hint: { en: 'Properties you need: `display`, `margin`, `color`, `font`, `font-style`, `animation`, `animation-delay`, `translate`, `opacity`', hi: 'Ye properties lagengi: `display`, `margin`, `color`, `font`, `font-style`, `animation`, `animation-delay`, `translate`, `opacity`' } } },
    { h: { en: 'Glitch', hi: 'Glitch' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: the reference for what lies on it, \`fit-content\` wide, no margin, \`10px 20px\` air inside, ground \`#0a0a0a\`, letters \`white\`, font \`900 60px/1 system-ui\`
- **\`.t::before, .t::after\`**: content \`attr(data-t)\`, lies freely on its parent, \`20px\` from the left, \`10px\` from the top, mixes with the ground: \`screen\`, animation \`a 1.2s steps(2) infinite\`
- **\`.t::before\`**: letters \`#ff0055\`, moved by \`-3px 0\`
- **\`.t::after\`**: letters \`#00e5ff\`, moved by \`3px 0\`, the animation waits \`0.3s\`
- \`@keyframes a\`: \`0%, 100%\` cut out with \`inset(0 0 60% 0)\`; \`50%\` cut out with \`inset(55% 0 0 0)\``, hi: `Design sheet:

- **\`.t\`**: uske upar wali cheezon ka sandarbh, \`fit-content\` chauda, bina margin, andar \`10px 20px\` hawa, zameen \`#0a0a0a\`, akshar \`white\`, font \`900 60px/1 system-ui\`
- **\`.t::before, .t::after\`**: content \`attr(data-t)\`, parent par aazaad, left se \`20px\`, upar se \`10px\`, zameen se mile: \`screen\`, animation \`a 1.2s steps(2) infinite\`
- **\`.t::before\`**: akshar \`#ff0055\`, \`-3px 0\` khiska
- **\`.t::after\`**: akshar \`#00e5ff\`, \`3px 0\` khiska, animation \`0.3s\` ruke
- \`@keyframes a\`: \`0%, 100%\` \`inset(0 0 60% 0)\` se kata; \`50%\` \`inset(55% 0 0 0)\` se kata` }, html: '<h1 class="t" data-t="SIGNAL">SIGNAL</h1>', starter: '', test: 'return sheet(".t {\\n  position: relative;\\n  width: fit-content;\\n  margin: 0;\\n  padding: 10px 20px;\\n  background: #0a0a0a;\\n  color: white;\\n  font: 900 60px/1 system-ui;\\n}\\n.t::before, .t::after {\\n  content: attr(data-t);\\n  position: absolute;\\n  left: 20px;\\n  top: 10px;\\n  mix-blend-mode: screen;\\n  animation: a 1.2s steps(2) infinite;\\n}\\n.t::before {\\n  color: #ff0055;\\n  translate: -3px 0;\\n}\\n.t::after {\\n  color: #00e5ff;\\n  translate: 3px 0;\\n  animation-delay: 0.3s;\\n}\\n@keyframes a {\\n  0%, 100% {\\n    clip-path: inset(0 0 60% 0);\\n  }\\n  50% {\\n    clip-path: inset(55% 0 0 0);\\n  }\\n}");', solution: `.t {
  position: relative;
  width: fit-content;
  margin: 0;
  padding: 10px 20px;
  background: #0a0a0a;
  color: white;
  font: 900 60px/1 system-ui;
}
.t::before, .t::after {
  content: attr(data-t);
  position: absolute;
  left: 20px;
  top: 10px;
  mix-blend-mode: screen;
  animation: a 1.2s steps(2) infinite;
}
.t::before {
  color: #ff0055;
  translate: -3px 0;
}
.t::after {
  color: #00e5ff;
  translate: 3px 0;
  animation-delay: 0.3s;
}
@keyframes a {
  0%, 100% {
    clip-path: inset(0 0 60% 0);
  }
  50% {
    clip-path: inset(55% 0 0 0);
  }
}`, hint: { en: 'Properties you need: `position`, `width`, `margin`, `padding`, `background`, `color`, `font`, `content`, `left`, `top`, `mix-blend-mode`, `animation`, `translate`, `animation-delay`, `clip-path`', hi: 'Ye properties lagengi: `position`, `width`, `margin`, `padding`, `background`, `color`, `font`, `content`, `left`, `top`, `mix-blend-mode`, `animation`, `translate`, `animation-delay`, `clip-path`' } } },
    { h: { en: 'Text around a curve of light', hi: 'Chamakta text' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: no margin, \`24px\` air inside, ground \`linear-gradient(100deg, #57534e 40%, #fafaf9 50%, #57534e 60%) 0 0 / 250% 100%\`, the ground only shows inside the letters, see-through letters, font \`700 34px/1.1 system-ui\`, animation \`a 2.4s linear infinite\`
- \`@keyframes a\`: \`from\` the pattern starts at \`100% 0\`; \`to\` the pattern starts at \`0 0\``, hi: `Design sheet:

- **\`.t\`**: bina margin, andar \`24px\` hawa, zameen \`linear-gradient(100deg, #57534e 40%, #fafaf9 50%, #57534e 60%) 0 0 / 250% 100%\`, zameen sirf aksharon ke andar dikhe, paardarshi akshar, font \`700 34px/1.1 system-ui\`, animation \`a 2.4s linear infinite\`
- \`@keyframes a\`: \`from\` pattern \`100% 0\` se shuru; \`to\` pattern \`0 0\` se shuru` }, html: '<h1 class="t">Loading the moon</h1>', starter: `.t {

}
@keyframes a {
  from {

  }
  to {

  }
}`, test: 'return sheet(".t {\\n  margin: 0;\\n  padding: 24px;\\n  background: linear-gradient(100deg, #57534e 40%, #fafaf9 50%, #57534e 60%) 0 0 / 250% 100%;\\n  background-clip: text;\\n  color: transparent;\\n  font: 700 34px/1.1 system-ui;\\n  animation: a 2.4s linear infinite;\\n}\\n@keyframes a {\\n  from {\\n    background-position: 100% 0;\\n  }\\n  to {\\n    background-position: 0 0;\\n  }\\n}");', solution: `.t {
  margin: 0;
  padding: 24px;
  background: linear-gradient(100deg, #57534e 40%, #fafaf9 50%, #57534e 60%) 0 0 / 250% 100%;
  background-clip: text;
  color: transparent;
  font: 700 34px/1.1 system-ui;
  animation: a 2.4s linear infinite;
}
@keyframes a {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0 0;
  }
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `background-clip`, `color`, `font`, `animation`, `background-position`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `background-clip`, `color`, `font`, `animation`, `background-position`' } } },
    { h: { en: 'Quote with large marks', hi: 'Bade nishaan wala quote' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: the reference for what lies on it, at most \`300px\` wide, no margin, \`50px 20px 20px\` air inside, letters \`#3f2a14\`, font \`italic 24px/1.4 Georgia, serif\`
- **\`.t::before\`**: content \`"“"\`, lies freely on its parent, \`10px\` from the left, \`0\` from the top, letters \`#e0a458\`, font \`120px/1 Georgia, serif\``, hi: `Design sheet:

- **\`.t\`**: uske upar wali cheezon ka sandarbh, zyada se zyada \`300px\` chauda, bina margin, andar \`50px 20px 20px\` hawa, akshar \`#3f2a14\`, font \`italic 24px/1.4 Georgia, serif\`
- **\`.t::before\`**: content \`"“"\`, parent par aazaad, left se \`10px\`, upar se \`0\`, akshar \`#e0a458\`, font \`120px/1 Georgia, serif\`` }, html: '<blockquote class="t">A kitchen is a workshop with better smells.</blockquote>', starter: '', test: 'return sheet(".t {\\n  position: relative;\\n  max-width: 300px;\\n  margin: 0;\\n  padding: 50px 20px 20px;\\n  color: #3f2a14;\\n  font: italic 24px/1.4 Georgia, serif;\\n}\\n.t::before {\\n  content: \\"“\\";\\n  position: absolute;\\n  left: 10px;\\n  top: 0;\\n  color: #e0a458;\\n  font: 120px/1 Georgia, serif;\\n}");', solution: `.t {
  position: relative;
  max-width: 300px;
  margin: 0;
  padding: 50px 20px 20px;
  color: #3f2a14;
  font: italic 24px/1.4 Georgia, serif;
}
.t::before {
  content: "“";
  position: absolute;
  left: 10px;
  top: 0;
  color: #e0a458;
  font: 120px/1 Georgia, serif;
}`, hint: { en: 'Properties you need: `position`, `max-width`, `margin`, `padding`, `color`, `font`, `content`, `left`, `top`', hi: 'Ye properties lagengi: `position`, `max-width`, `margin`, `padding`, `color`, `font`, `content`, `left`, `top`' } } },
    { h: { en: 'First line loud', hi: 'Pehli line zor se' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: at most \`300px\` wide, font \`18px/1.6 Georgia, serif\`
- **\`.t::first-line\`**: letters \`#9f1239\`, weight \`700\`, distance between the letters \`0.06em\`
- **\`.t::first-letter\`**: \`float: left\`, \`8px\` distance on the right, letters \`#9f1239\`, letters \`64px\` big, line height \`0.85\``, hi: `Design sheet:

- **\`.t\`**: zyada se zyada \`300px\` chauda, font \`18px/1.6 Georgia, serif\`
- **\`.t::first-line\`**: akshar \`#9f1239\`, motai \`700\`, aksharon ke beech \`0.06em\`
- **\`.t::first-letter\`**: \`float: left\`, right mein \`8px\` doori, akshar \`#9f1239\`, akshar \`64px\` bade, line height \`0.85\`` }, html: `<p class="t">Three o'clock, and the whole street smells of bread. Even the tax office opens its windows, and that is saying something.</p>`, starter: '', test: 'return sheet(".t {\\n  max-width: 300px;\\n  font: 18px/1.6 Georgia, serif;\\n}\\n.t::first-line {\\n  color: #9f1239;\\n  font-weight: 700;\\n  letter-spacing: 0.06em;\\n}\\n.t::first-letter {\\n  float: left;\\n  margin-right: 8px;\\n  color: #9f1239;\\n  font-size: 64px;\\n  line-height: 0.85;\\n}");', solution: `.t {
  max-width: 300px;
  font: 18px/1.6 Georgia, serif;
}
.t::first-line {
  color: #9f1239;
  font-weight: 700;
  letter-spacing: 0.06em;
}
.t::first-letter {
  float: left;
  margin-right: 8px;
  color: #9f1239;
  font-size: 64px;
  line-height: 0.85;
}`, hint: { en: 'Properties you need: `max-width`, `font`, `color`, `font-weight`, `letter-spacing`, `float`, `margin-right`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `max-width`, `font`, `color`, `font-weight`, `letter-spacing`, `float`, `margin-right`, `font-size`, `line-height`' } } },
    { h: { en: 'Vertical like a book spine', hi: 'Kitaab ki reedh jaisa khada' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: \`fit-content\` wide, \`270px\` high, no margin, \`18px 14px\` air inside, padding and border count into the width, corners \`4px\`, ground \`linear-gradient(90deg, #5c1f0a, #8d3a17 30%, #5c1f0a)\`, letters \`#f6d9a8\`, font \`600 24px/1.2 Georgia, serif\`, \`writing-mode: vertical-rl\`, shadow \`4px 4px 14px rgb(0 0 0 / 35%)\``, hi: `Design sheet:

- **\`.t\`**: \`fit-content\` chauda, \`270px\` ooncha, bina margin, andar \`18px 14px\` hawa, padding aur border chaudai mein gine, kone \`4px\`, zameen \`linear-gradient(90deg, #5c1f0a, #8d3a17 30%, #5c1f0a)\`, akshar \`#f6d9a8\`, font \`600 24px/1.2 Georgia, serif\`, \`writing-mode: vertical-rl\`, shadow \`4px 4px 14px rgb(0 0 0 / 35%)\`` }, html: '<h2 class="t">Salt and Rust</h2>', starter: `.t {

}`, test: 'return sheet(".t {\\n  width: fit-content;\\n  height: 270px;\\n  margin: 0;\\n  padding: 18px 14px;\\n  box-sizing: border-box;\\n  border-radius: 4px;\\n  background: linear-gradient(90deg, #5c1f0a, #8d3a17 30%, #5c1f0a);\\n  color: #f6d9a8;\\n  font: 600 24px/1.2 Georgia, serif;\\n  writing-mode: vertical-rl;\\n  box-shadow: 4px 4px 14px rgb(0 0 0 / 35%);\\n}");', solution: `.t {
  width: fit-content;
  height: 270px;
  margin: 0;
  padding: 18px 14px;
  box-sizing: border-box;
  border-radius: 4px;
  background: linear-gradient(90deg, #5c1f0a, #8d3a17 30%, #5c1f0a);
  color: #f6d9a8;
  font: 600 24px/1.2 Georgia, serif;
  writing-mode: vertical-rl;
  box-shadow: 4px 4px 14px rgb(0 0 0 / 35%);
}`, hint: { en: 'Properties you need: `width`, `height`, `margin`, `padding`, `box-sizing`, `border-radius`, `background`, `color`, `font`, `writing-mode`, `box-shadow`', hi: 'Ye properties lagengi: `width`, `height`, `margin`, `padding`, `box-sizing`, `border-radius`, `background`, `color`, `font`, `writing-mode`, `box-shadow`' } } },
    { h: { en: 'Highlighted lines', hi: 'Har line ka apna box' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: at most \`290px\` wide, no margin, font \`800 30px/1.55 system-ui\`
- **\`.t span\`**: \`4px 12px\` air inside, ground \`#0f172a\`, letters \`white\`, \`box-decoration-break: clone\`, \`-webkit-box-decoration-break: clone\``, hi: `Design sheet:

- **\`.t\`**: zyada se zyada \`290px\` chauda, bina margin, font \`800 30px/1.55 system-ui\`
- **\`.t span\`**: andar \`4px 12px\` hawa, zameen \`#0f172a\`, akshar \`white\`, \`box-decoration-break: clone\`, \`-webkit-box-decoration-break: clone\`` }, html: `<h2 class="t">
  <span>We open when the bread is ready</span>
</h2>`, starter: '', test: 'return sheet(".t {\\n  max-width: 290px;\\n  margin: 0;\\n  font: 800 30px/1.55 system-ui;\\n}\\n.t span {\\n  padding: 4px 12px;\\n  background: #0f172a;\\n  color: white;\\n  box-decoration-break: clone;\\n  -webkit-box-decoration-break: clone;\\n}");', solution: `.t {
  max-width: 290px;
  margin: 0;
  font: 800 30px/1.55 system-ui;
}
.t span {
  padding: 4px 12px;
  background: #0f172a;
  color: white;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}`, hint: { en: 'Properties you need: `max-width`, `margin`, `font`, `padding`, `background`, `color`, `box-decoration-break`, `-webkit-box-decoration-break`', hi: 'Ye properties lagengi: `max-width`, `margin`, `font`, `padding`, `background`, `color`, `box-decoration-break`, `-webkit-box-decoration-break`' } } },
    { h: { en: 'Stamp', hi: 'Mohar' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: stands in the line but has width and height, \`10px 26px\` air inside, border \`5px double #15803d\`, corners \`12px\`, letters \`#15803d\`, font \`900 40px/1 'Courier New', monospace\`, all in capital letters, distance between the letters \`0.12em\`, turned by \`-9deg\`, opacity \`0.85\``, hi: `Design sheet:

- **\`.t\`**: line mein khada, par chaudai-oonchai ke saath, andar \`10px 26px\` hawa, border \`5px double #15803d\`, kone \`12px\`, akshar \`#15803d\`, font \`900 40px/1 'Courier New', monospace\`, saare bade akshar, aksharon ke beech \`0.12em\`, \`-9deg\` ghooma, opacity \`0.85\`` }, html: '<span class="t">Paid</span>', starter: '', test: `return sheet(".t {\\n  display: inline-block;\\n  padding: 10px 26px;\\n  border: 5px double #15803d;\\n  border-radius: 12px;\\n  color: #15803d;\\n  font: 900 40px/1 'Courier New', monospace;\\n  text-transform: uppercase;\\n  letter-spacing: 0.12em;\\n  rotate: -9deg;\\n  opacity: 0.85;\\n}");`, solution: `.t {
  display: inline-block;
  padding: 10px 26px;
  border: 5px double #15803d;
  border-radius: 12px;
  color: #15803d;
  font: 900 40px/1 'Courier New', monospace;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  rotate: -9deg;
  opacity: 0.85;
}`, hint: { en: 'Properties you need: `display`, `padding`, `border`, `border-radius`, `color`, `font`, `text-transform`, `letter-spacing`, `rotate`, `opacity`', hi: 'Ye properties lagengi: `display`, `padding`, `border`, `border-radius`, `color`, `font`, `text-transform`, `letter-spacing`, `rotate`, `opacity`' } } },
    { h: { en: 'Numbers of a clock', hi: 'Digital ghadi' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: stands in the line but has width and height, \`14px 26px\` air inside, corners \`14px\`, ground \`#0a1208\`, letters \`#7bff6a\`, font \`700 60px/1 'Courier New', monospace\`, distance between the letters \`0.08em\`, shadow of the letters \`0 0 14px #35e01f\`, shadow \`inset 0 0 24px rgb(0 0 0 / 80%)\``, hi: `Design sheet:

- **\`.t\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 26px\` hawa, kone \`14px\`, zameen \`#0a1208\`, akshar \`#7bff6a\`, font \`700 60px/1 'Courier New', monospace\`, aksharon ke beech \`0.08em\`, aksharon ki shadow \`0 0 14px #35e01f\`, shadow \`inset 0 0 24px rgb(0 0 0 / 80%)\`` }, html: '<time class="t">07:42</time>', starter: `.t {

}`, test: `return sheet(".t {\\n  display: inline-block;\\n  padding: 14px 26px;\\n  border-radius: 14px;\\n  background: #0a1208;\\n  color: #7bff6a;\\n  font: 700 60px/1 'Courier New', monospace;\\n  letter-spacing: 0.08em;\\n  text-shadow: 0 0 14px #35e01f;\\n  box-shadow: inset 0 0 24px rgb(0 0 0 / 80%);\\n}");`, solution: `.t {
  display: inline-block;
  padding: 14px 26px;
  border-radius: 14px;
  background: #0a1208;
  color: #7bff6a;
  font: 700 60px/1 'Courier New', monospace;
  letter-spacing: 0.08em;
  text-shadow: 0 0 14px #35e01f;
  box-shadow: inset 0 0 24px rgb(0 0 0 / 80%);
}`, hint: { en: 'Properties you need: `display`, `padding`, `border-radius`, `background`, `color`, `font`, `letter-spacing`, `text-shadow`, `box-shadow`', hi: 'Ye properties lagengi: `display`, `padding`, `border-radius`, `background`, `color`, `font`, `letter-spacing`, `text-shadow`, `box-shadow`' } } },
  ],
};
