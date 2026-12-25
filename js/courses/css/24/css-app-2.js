export default {
  id: 'css-app-2',
  title: { en: 'Apps and games without a script 2', hi: 'Bina script ki apps aur games 2' },
  blocks: [
    { en: 'Checkboxes remember, `:has(:checked)` reads. Click everything in the finished one first.', hi: 'Checkbox yaad rakhte hain, `:has(:checked)` padhta hai. Pehle taiyaar wale mein sab click karo.' },
    { h: { en: 'Memory cards', hi: 'Memory cards' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: its children side by side, \`12px\` between them
- **\`.q label\`**: the reference for what lies on it, \`90px\` wide, \`120px\` high, the eye \`600px\` away
- **\`.q input\`**: lies freely on its parent, opacity \`0\`
- **\`.q b\`**: lies freely on its parent, covers everything from edge to edge, a grid, everything in the middle of its cell, both ways, corners \`16px\`, ground \`#fef3c7\`, letters \`46px\` big, the back side is not visible, turned by \`y 180deg\`, \`rotate\` changes in \`0.4s\`
- **\`.q label::before\`**: content \`"?"\`, lies freely on its parent, covers everything from edge to edge, a grid, everything in the middle of its cell, both ways, corners \`16px\`, ground \`#4338ca\`, letters \`white\`, letters \`40px\` big, the back side is not visible, \`rotate\` changes in \`0.4s\`
- **\`.q label:has(:checked) b\`**: turned by \`y 0deg\`
- **\`.q label:has(:checked)::before\`**: turned by \`y -180deg\``, hi: `Design sheet:

- **\`.q\`**: bachche saath-saath, beech mein \`12px\`
- **\`.q label\`**: uske upar wali cheezon ka sandarbh, \`90px\` chauda, \`120px\` ooncha, aankh \`600px\` door
- **\`.q input\`**: parent par aazaad, opacity \`0\`
- **\`.q b\`**: parent par aazaad, kinare se kinare tak sab dhake, ek grid, sab apne cell ke beech, dono taraf se, kone \`16px\`, zameen \`#fef3c7\`, akshar \`46px\` bade, peeche ki taraf nahi dikhti, \`y 180deg\` ghooma, \`rotate\` \`0.4s\` mein badle
- **\`.q label::before\`**: content \`"?"\`, parent par aazaad, kinare se kinare tak sab dhake, ek grid, sab apne cell ke beech, dono taraf se, kone \`16px\`, zameen \`#4338ca\`, akshar \`white\`, akshar \`40px\` bade, peeche ki taraf nahi dikhti, \`rotate\` \`0.4s\` mein badle
- **\`.q label:has(:checked) b\`**: \`y 0deg\` ghooma
- **\`.q label:has(:checked)::before\`**: \`y -180deg\` ghooma` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
  label, summary {
    cursor: pointer;
  }
}
</style>
<div class="q">
  <label>
    <input type="checkbox">
    <b>🍋</b>
  </label>
  <label>
    <input type="checkbox">
    <b>🐟</b>
  </label>
  <label>
    <input type="checkbox">
    <b>🍋</b>
  </label>
</div>`, starter: `.q {

}
.q label {

}
.q input {

}
.q b {

}
.q label::before {

}
.q label:has(:checked) b {

}
.q label:has(:checked)::before {

}`, test: 'return sheet(".q {\\n  display: flex;\\n  gap: 12px;\\n}\\n.q label {\\n  position: relative;\\n  width: 90px;\\n  height: 120px;\\n  perspective: 600px;\\n}\\n.q input {\\n  position: absolute;\\n  opacity: 0;\\n}\\n.q b {\\n  position: absolute;\\n  inset: 0;\\n  display: grid;\\n  place-items: center;\\n  border-radius: 16px;\\n  background: #fef3c7;\\n  font-size: 46px;\\n  backface-visibility: hidden;\\n  rotate: y 180deg;\\n  transition: rotate 0.4s;\\n}\\n.q label::before {\\n  content: \\"?\\";\\n  position: absolute;\\n  inset: 0;\\n  display: grid;\\n  place-items: center;\\n  border-radius: 16px;\\n  background: #4338ca;\\n  color: white;\\n  font-size: 40px;\\n  backface-visibility: hidden;\\n  transition: rotate 0.4s;\\n}\\n.q label:has(:checked) b {\\n  rotate: y 0deg;\\n}\\n.q label:has(:checked)::before {\\n  rotate: y -180deg;\\n}");', solution: `.q {
  display: flex;
  gap: 12px;
}
.q label {
  position: relative;
  width: 90px;
  height: 120px;
  perspective: 600px;
}
.q input {
  position: absolute;
  opacity: 0;
}
.q b {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 16px;
  background: #fef3c7;
  font-size: 46px;
  backface-visibility: hidden;
  rotate: y 180deg;
  transition: rotate 0.4s;
}
.q label::before {
  content: "?";
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 16px;
  background: #4338ca;
  color: white;
  font-size: 40px;
  backface-visibility: hidden;
  transition: rotate 0.4s;
}
.q label:has(:checked) b {
  rotate: y 0deg;
}
.q label:has(:checked)::before {
  rotate: y -180deg;
}`, hint: { en: 'Properties you need: `display`, `gap`, `position`, `width`, `height`, `perspective`, `opacity`, `inset`, `place-items`, `border-radius`, `background`, `font-size`, `backface-visibility`, `rotate`, `transition`, `content`, `color`', hi: 'Ye properties lagengi: `display`, `gap`, `position`, `width`, `height`, `perspective`, `opacity`, `inset`, `place-items`, `border-radius`, `background`, `font-size`, `backface-visibility`, `rotate`, `transition`, `content`, `color`' } } },
    { h: { en: 'Catch the ball', hi: 'Ball pakdo' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: the reference for what lies on it, \`220px\` high, corners \`20px\`, ground \`#ecfccb\`
- **\`.q button\`**: \`70px\` wide, \`70px\` high, no border, round as a circle, ground \`#65a30d\`, letters \`white\`, weight \`700\`, animation \`x 3.1s ease-in-out infinite alternate, y 2.3s ease-in-out infinite alternate\`, \`animation-composition: add\`
- **\`.q button:active\`**: ground \`#dc2626\`, size times \`0.8\`
- \`@keyframes x\`: \`to\` transform \`translateX(230px)\`
- \`@keyframes y\`: \`to\` transform \`translateY(150px)\``, hi: `Design sheet:

- **\`.q\`**: uske upar wali cheezon ka sandarbh, \`220px\` ooncha, kone \`20px\`, zameen \`#ecfccb\`
- **\`.q button\`**: \`70px\` chauda, \`70px\` ooncha, bina border, gol, circle jaisa, zameen \`#65a30d\`, akshar \`white\`, motai \`700\`, animation \`x 3.1s ease-in-out infinite alternate, y 2.3s ease-in-out infinite alternate\`, \`animation-composition: add\`
- **\`.q button:active\`**: zameen \`#dc2626\`, size \`0.8\` guna
- \`@keyframes x\`: \`to\` transform \`translateX(230px)\`
- \`@keyframes y\`: \`to\` transform \`translateY(150px)\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
  label, summary {
    cursor: pointer;
  }
}
</style>
<div class="q">
  <button>Me!</button>
</div>`, starter: '', test: 'return sheet(".q {\\n  position: relative;\\n  height: 220px;\\n  border-radius: 20px;\\n  background: #ecfccb;\\n}\\n.q button {\\n  width: 70px;\\n  height: 70px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #65a30d;\\n  color: white;\\n  font-weight: 700;\\n  animation: x 3.1s ease-in-out infinite alternate, y 2.3s ease-in-out infinite alternate;\\n  animation-composition: add;\\n}\\n.q button:active {\\n  background: #dc2626;\\n  scale: 0.8;\\n}\\n@keyframes x {\\n  to {\\n    transform: translateX(230px);\\n  }\\n}\\n@keyframes y {\\n  to {\\n    transform: translateY(150px);\\n  }\\n}");', solution: `.q {
  position: relative;
  height: 220px;
  border-radius: 20px;
  background: #ecfccb;
}
.q button {
  width: 70px;
  height: 70px;
  border: 0;
  border-radius: 50%;
  background: #65a30d;
  color: white;
  font-weight: 700;
  animation: x 3.1s ease-in-out infinite alternate, y 2.3s ease-in-out infinite alternate;
  animation-composition: add;
}
.q button:active {
  background: #dc2626;
  scale: 0.8;
}
@keyframes x {
  to {
    transform: translateX(230px);
  }
}
@keyframes y {
  to {
    transform: translateY(150px);
  }
}`, hint: { en: 'Properties you need: `position`, `height`, `border-radius`, `background`, `width`, `border`, `color`, `font-weight`, `animation`, `animation-composition`, `scale`, `transform`', hi: 'Ye properties lagengi: `position`, `height`, `border-radius`, `background`, `width`, `border`, `color`, `font-weight`, `animation`, `animation-composition`, `scale`, `transform`' } } },
    { h: { en: 'Counter of the chosen', hi: 'Chune hue ki ginti' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: a grid, \`8px\` between them, at most \`260px\` wide, \`counter-reset: n\`
- **\`.q label\`**: \`12px 16px\` air inside, corners \`12px\`, ground \`#f3f4f6\`
- **\`.q input\`**: colour of the tick \`#0d9488\`
- **\`.q input:checked\`**: \`counter-increment: n\`
- **\`.q label:has(:checked)\`**: ground \`#ccfbf1\`
- **\`.q output\`**: \`10px 16px\` air inside, weight \`800\`
- **\`.q output::before\`**: content \`counter(n) " in the bag"\``, hi: `Design sheet:

- **\`.q\`**: ek grid, beech mein \`8px\`, zyada se zyada \`260px\` chauda, \`counter-reset: n\`
- **\`.q label\`**: andar \`12px 16px\` hawa, kone \`12px\`, zameen \`#f3f4f6\`
- **\`.q input\`**: tick ka rang \`#0d9488\`
- **\`.q input:checked\`**: \`counter-increment: n\`
- **\`.q label:has(:checked)\`**: zameen \`#ccfbf1\`
- **\`.q output\`**: andar \`10px 16px\` hawa, motai \`800\`
- **\`.q output::before\`**: content \`counter(n) " in the bag"\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
  label, summary {
    cursor: pointer;
  }
}
</style>
<div class="q">
  <label>
    <input type="checkbox"> Rice</label>
    <label>
      <input type="checkbox"> Salt</label>
      <label>
        <input type="checkbox"> Oil</label>
        <output>
        </output>
      </div>`, starter: '', test: 'return sheet(".q {\\n  display: grid;\\n  gap: 8px;\\n  max-width: 260px;\\n  counter-reset: n;\\n}\\n.q label {\\n  padding: 12px 16px;\\n  border-radius: 12px;\\n  background: #f3f4f6;\\n}\\n.q input {\\n  accent-color: #0d9488;\\n}\\n.q input:checked {\\n  counter-increment: n;\\n}\\n.q label:has(:checked) {\\n  background: #ccfbf1;\\n}\\n.q output {\\n  padding: 10px 16px;\\n  font-weight: 800;\\n}\\n.q output::before {\\n  content: counter(n) \\" in the bag\\";\\n}");', solution: `.q {
  display: grid;
  gap: 8px;
  max-width: 260px;
  counter-reset: n;
}
.q label {
  padding: 12px 16px;
  border-radius: 12px;
  background: #f3f4f6;
}
.q input {
  accent-color: #0d9488;
}
.q input:checked {
  counter-increment: n;
}
.q label:has(:checked) {
  background: #ccfbf1;
}
.q output {
  padding: 10px 16px;
  font-weight: 800;
}
.q output::before {
  content: counter(n) " in the bag";
}`, hint: { en: 'Properties you need: `display`, `gap`, `max-width`, `counter-reset`, `padding`, `border-radius`, `background`, `accent-color`, `counter-increment`, `font-weight`, `content`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `counter-reset`, `padding`, `border-radius`, `background`, `accent-color`, `counter-increment`, `font-weight`, `content`' } } },
    { h: { en: 'Colour guess', hi: 'Rang pehchano' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: a grid, three equal columns, \`12px\` between them, at most \`330px\` wide
- **\`.q p\`**: from the first to the last column, no margin
- **\`.q label\`**: shape \`1\` (width to height), corners \`20px\`, ground \`var(--c)\`, \`scale\` changes in \`0.2s\`
- **\`.q input\`**: without the look of the browser
- **\`.q label:has(:checked)\`**: size times \`0.8\`, opacity \`0.4\`
- **\`.q .ok:has(:checked)\`**: size times \`1.06\`, opacity \`1\`, \`outline: 5px solid #16a34a\`, \`outline-offset: 3px\``, hi: `Design sheet:

- **\`.q\`**: ek grid, teen barabar column, beech mein \`12px\`, zyada se zyada \`330px\` chauda
- **\`.q p\`**: pehle se aakhri column tak, bina margin
- **\`.q label\`**: shape \`1\` (chaudai aur oonchai), kone \`20px\`, zameen \`var(--c)\`, \`scale\` \`0.2s\` mein badle
- **\`.q input\`**: browser ke look ke bina
- **\`.q label:has(:checked)\`**: size \`0.8\` guna, opacity \`0.4\`
- **\`.q .ok:has(:checked)\`**: size \`1.06\` guna, opacity \`1\`, \`outline: 5px solid #16a34a\`, \`outline-offset: 3px\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
  label, summary {
    cursor: pointer;
  }
}
</style>
<div class="q">
  <p>Which one is <code>#e11d48</code>?</p>
  <label style="--c: #e11d48" class="ok">
    <input type="radio" name="c">
  </label>
  <label style="--c: #1d4ed8">
    <input type="radio" name="c">
  </label>
  <label style="--c: #65a30d">
    <input type="radio" name="c">
  </label>
</div>`, starter: `.q {

}
.q p {

}
.q label {

}
.q input {

}
.q label:has(:checked) {

}
.q .ok:has(:checked) {

}`, test: 'return sheet(".q {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 12px;\\n  max-width: 330px;\\n}\\n.q p {\\n  grid-column: 1 / -1;\\n  margin: 0;\\n}\\n.q label {\\n  aspect-ratio: 1;\\n  border-radius: 20px;\\n  background: var(--c);\\n  transition: scale 0.2s;\\n}\\n.q input {\\n  appearance: none;\\n}\\n.q label:has(:checked) {\\n  scale: 0.8;\\n  opacity: 0.4;\\n}\\n.q .ok:has(:checked) {\\n  scale: 1.06;\\n  opacity: 1;\\n  outline: 5px solid #16a34a;\\n  outline-offset: 3px;\\n}");', solution: `.q {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  max-width: 330px;
}
.q p {
  grid-column: 1 / -1;
  margin: 0;
}
.q label {
  aspect-ratio: 1;
  border-radius: 20px;
  background: var(--c);
  transition: scale 0.2s;
}
.q input {
  appearance: none;
}
.q label:has(:checked) {
  scale: 0.8;
  opacity: 0.4;
}
.q .ok:has(:checked) {
  scale: 1.06;
  opacity: 1;
  outline: 5px solid #16a34a;
  outline-offset: 3px;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `gap`, `max-width`, `grid-column`, `margin`, `aspect-ratio`, `border-radius`, `background`, `transition`, `appearance`, `scale`, `opacity`, `outline`, `outline-offset`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `max-width`, `grid-column`, `margin`, `aspect-ratio`, `border-radius`, `background`, `transition`, `appearance`, `scale`, `opacity`, `outline`, `outline-offset`' } } },
    { h: { en: 'Three steps of a form', hi: 'Form ke teen step' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: at most \`320px\` wide, what sticks out is cut off, corners \`20px\`, ground \`#eff6ff\`
- **\`.q input\`**: lies freely on its parent, opacity \`0\`
- **\`.q section\`**: \`26px\` air inside
- **\`.q section:last-child\`**: not there at all
- **\`.q #s2:checked ~ section\`**: not there at all
- **\`.q #s2:checked ~ section:last-child\`**: a line of its own (block)
- **\`.q label\`**: a line of its own (block), \`fit-content\` wide, \`18px\` distance above, \`12px 24px\` air inside, corners \`12px\`, ground \`#1d4ed8\`, letters \`white\``, hi: `Design sheet:

- **\`.q\`**: zyada se zyada \`320px\` chauda, jo bahar nikle wo kata, kone \`20px\`, zameen \`#eff6ff\`
- **\`.q input\`**: parent par aazaad, opacity \`0\`
- **\`.q section\`**: andar \`26px\` hawa
- **\`.q section:last-child\`**: bilkul gayab
- **\`.q #s2:checked ~ section\`**: bilkul gayab
- **\`.q #s2:checked ~ section:last-child\`**: apni alag line (block)
- **\`.q label\`**: apni alag line (block), \`fit-content\` chauda, upar \`18px\` doori, andar \`12px 24px\` hawa, kone \`12px\`, zameen \`#1d4ed8\`, akshar \`white\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
  label, summary {
    cursor: pointer;
  }
}
</style>
<form class="q">
  <input type="radio" name="s" id="s1" checked>
  <input type="radio" name="s" id="s2">
  <section>Who are you? <label for="s2">Next</label>
</section>
<section>When do you come? <label for="s1">Back</label>
</section>
</form>`, starter: '', test: 'return sheet(".q {\\n  max-width: 320px;\\n  overflow: hidden;\\n  border-radius: 20px;\\n  background: #eff6ff;\\n}\\n.q input {\\n  position: absolute;\\n  opacity: 0;\\n}\\n.q section {\\n  padding: 26px;\\n}\\n.q section:last-child {\\n  display: none;\\n}\\n.q #s2:checked ~ section {\\n  display: none;\\n}\\n.q #s2:checked ~ section:last-child {\\n  display: block;\\n}\\n.q label {\\n  display: block;\\n  width: fit-content;\\n  margin-top: 18px;\\n  padding: 12px 24px;\\n  border-radius: 12px;\\n  background: #1d4ed8;\\n  color: white;\\n}");', solution: `.q {
  max-width: 320px;
  overflow: hidden;
  border-radius: 20px;
  background: #eff6ff;
}
.q input {
  position: absolute;
  opacity: 0;
}
.q section {
  padding: 26px;
}
.q section:last-child {
  display: none;
}
.q #s2:checked ~ section {
  display: none;
}
.q #s2:checked ~ section:last-child {
  display: block;
}
.q label {
  display: block;
  width: fit-content;
  margin-top: 18px;
  padding: 12px 24px;
  border-radius: 12px;
  background: #1d4ed8;
  color: white;
}`, hint: { en: 'Properties you need: `max-width`, `overflow`, `border-radius`, `background`, `position`, `opacity`, `padding`, `display`, `width`, `margin-top`, `color`', hi: 'Ye properties lagengi: `max-width`, `overflow`, `border-radius`, `background`, `position`, `opacity`, `padding`, `display`, `width`, `margin-top`, `color`' } } },
    { h: { en: 'A sheet from below', hi: 'Neeche se sheet' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: the reference for what lies on it, what sticks out is cut off, \`240px\` high, at most \`340px\` wide, corners \`24px\`, ground \`#e2e8f0\`
- **\`.q input\`**: lies freely on its parent, opacity \`0\`
- **\`.q label\`**: a line of its own (block), \`fit-content\` wide, outer distance \`24px\`, \`12px 24px\` air inside, corners \`12px\`, ground \`#0f172a\`, letters \`white\`
- **\`.q aside\`**: lies freely on its parent, distance to the edges \`auto 0 0\`, \`28px 24px 34px\` air inside, corners \`24px 24px 0 0\`, ground \`white\`, moved by \`0 100%\`, \`translate\` changes in \`0.35s\`
- **\`.q:has(:checked) aside\`**: moved by \`0 0\``, hi: `Design sheet:

- **\`.q\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`240px\` ooncha, zyada se zyada \`340px\` chauda, kone \`24px\`, zameen \`#e2e8f0\`
- **\`.q input\`**: parent par aazaad, opacity \`0\`
- **\`.q label\`**: apni alag line (block), \`fit-content\` chauda, bahar \`24px\` doori, andar \`12px 24px\` hawa, kone \`12px\`, zameen \`#0f172a\`, akshar \`white\`
- **\`.q aside\`**: parent par aazaad, kinaron se \`auto 0 0\`, andar \`28px 24px 34px\` hawa, kone \`24px 24px 0 0\`, zameen \`white\`, \`0 100%\` khiska, \`translate\` \`0.35s\` mein badle
- **\`.q:has(:checked) aside\`**: \`0 0\` khiska` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
  label, summary {
    cursor: pointer;
  }
}
</style>
<div class="q">
  <label>
    <input type="checkbox">Share</label>
    <aside>Send it to Leela, or keep it.</aside>
  </div>`, starter: '', test: 'return sheet(".q {\\n  position: relative;\\n  overflow: hidden;\\n  height: 240px;\\n  max-width: 340px;\\n  border-radius: 24px;\\n  background: #e2e8f0;\\n}\\n.q input {\\n  position: absolute;\\n  opacity: 0;\\n}\\n.q label {\\n  display: block;\\n  width: fit-content;\\n  margin: 24px;\\n  padding: 12px 24px;\\n  border-radius: 12px;\\n  background: #0f172a;\\n  color: white;\\n}\\n.q aside {\\n  position: absolute;\\n  inset: auto 0 0;\\n  padding: 28px 24px 34px;\\n  border-radius: 24px 24px 0 0;\\n  background: white;\\n  translate: 0 100%;\\n  transition: translate 0.35s;\\n}\\n.q:has(:checked) aside {\\n  translate: 0 0;\\n}");', solution: `.q {
  position: relative;
  overflow: hidden;
  height: 240px;
  max-width: 340px;
  border-radius: 24px;
  background: #e2e8f0;
}
.q input {
  position: absolute;
  opacity: 0;
}
.q label {
  display: block;
  width: fit-content;
  margin: 24px;
  padding: 12px 24px;
  border-radius: 12px;
  background: #0f172a;
  color: white;
}
.q aside {
  position: absolute;
  inset: auto 0 0;
  padding: 28px 24px 34px;
  border-radius: 24px 24px 0 0;
  background: white;
  translate: 0 100%;
  transition: translate 0.35s;
}
.q:has(:checked) aside {
  translate: 0 0;
}`, hint: { en: 'Properties you need: `position`, `overflow`, `height`, `max-width`, `border-radius`, `background`, `opacity`, `display`, `width`, `margin`, `padding`, `color`, `inset`, `translate`, `transition`', hi: 'Ye properties lagengi: `position`, `overflow`, `height`, `max-width`, `border-radius`, `background`, `opacity`, `display`, `width`, `margin`, `padding`, `color`, `inset`, `translate`, `transition`' } } },
  ],
};
