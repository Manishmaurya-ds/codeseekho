export default {
  id: 'css-app-1',
  title: { en: 'Apps and games without a script 1', hi: 'Bina script ki apps aur games 1' },
  blocks: [
    { en: 'Checkboxes remember, `:has(:checked)` reads. Click everything in the finished one first.', hi: 'Checkbox yaad rakhte hain, `:has(:checked)` padhta hai. Pehle taiyaar wale mein sab click karo.' },
    { h: { en: 'Questions that open', hi: 'Khulte sawaal' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: a grid, \`10px\` between them, at most \`360px\` wide
- **\`.q details\`**: \`16px 20px\` air inside, corners \`16px\`, ground \`#f1f5f9\`
- **\`.q summary\`**: its children side by side, the first at the very left, the last at the very right, no points, weight \`700\`
- **\`.q summary::after\`**: content \`"+"\`, letters \`22px\` big, line height \`1\`, \`rotate\` changes in \`0.2s\`
- **\`.q [open]\`**: ground \`#e0e7ff\`
- **\`.q [open] summary::after\`**: turned by \`45deg\`
- **\`.q p\`**: outer distance \`10px 0 0\``, hi: `Design sheet:

- **\`.q\`**: ek grid, beech mein \`10px\`, zyada se zyada \`360px\` chauda
- **\`.q details\`**: andar \`16px 20px\` hawa, kone \`16px\`, zameen \`#f1f5f9\`
- **\`.q summary\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, bina points, motai \`700\`
- **\`.q summary::after\`**: content \`"+"\`, akshar \`22px\` bade, line height \`1\`, \`rotate\` \`0.2s\` mein badle
- **\`.q [open]\`**: zameen \`#e0e7ff\`
- **\`.q [open] summary::after\`**: \`45deg\` ghooma
- **\`.q p\`**: bahar \`10px 0 0\` doori` }, html: `<style data-cs>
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
  <details name="q" open>
    <summary>Is there parking?</summary>
    <p>For boats, yes.</p>
  </details>
  <details name="q">
    <summary>May I bring my dog?</summary>
    <p>If he pays for his own breakfast.</p>
  </details>
</div>`, starter: `.q {

}
.q details {

}
.q summary {

}
.q summary::after {

}
.q [open] {

}
.q [open] summary::after {

}
.q p {

}`, test: 'return sheet(".q {\\n  display: grid;\\n  gap: 10px;\\n  max-width: 360px;\\n}\\n.q details {\\n  padding: 16px 20px;\\n  border-radius: 16px;\\n  background: #f1f5f9;\\n}\\n.q summary {\\n  display: flex;\\n  justify-content: space-between;\\n  list-style: none;\\n  font-weight: 700;\\n}\\n.q summary::after {\\n  content: \\"+\\";\\n  font-size: 22px;\\n  line-height: 1;\\n  transition: rotate 0.2s;\\n}\\n.q [open] {\\n  background: #e0e7ff;\\n}\\n.q [open] summary::after {\\n  rotate: 45deg;\\n}\\n.q p {\\n  margin: 10px 0 0;\\n}");', solution: `.q {
  display: grid;
  gap: 10px;
  max-width: 360px;
}
.q details {
  padding: 16px 20px;
  border-radius: 16px;
  background: #f1f5f9;
}
.q summary {
  display: flex;
  justify-content: space-between;
  list-style: none;
  font-weight: 700;
}
.q summary::after {
  content: "+";
  font-size: 22px;
  line-height: 1;
  transition: rotate 0.2s;
}
.q [open] {
  background: #e0e7ff;
}
.q [open] summary::after {
  rotate: 45deg;
}
.q p {
  margin: 10px 0 0;
}`, hint: { en: 'Properties you need: `display`, `gap`, `max-width`, `padding`, `border-radius`, `background`, `justify-content`, `list-style`, `font-weight`, `content`, `font-size`, `line-height`, `transition`, `rotate`, `margin`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `padding`, `border-radius`, `background`, `justify-content`, `list-style`, `font-weight`, `content`, `font-size`, `line-height`, `transition`, `rotate`, `margin`' } } },
    { h: { en: 'Tabs with radio buttons', hi: 'Radio wale tabs' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: a grid, two equal columns, at most \`340px\` wide
- **\`.q input\`**: lies freely on its parent, opacity \`0\`
- **\`.q label\`**: \`12px\` air inside, line below \`3px solid #e2e8f0\`, text in the middle
- **\`.q label:has(:checked)\`**: border colour \`#b45309\`, letters \`#b45309\`, weight \`700\`
- **\`.q p\`**: not there at all, from the first to the last column
- **\`.q:has(label:nth-child(1) :checked) p:nth-of-type(1), .q:has(label:nth-child(2) :checked) p:nth-of-type(2)\`**: a line of its own (block)`, hi: `Design sheet:

- **\`.q\`**: ek grid, do barabar column, zyada se zyada \`340px\` chauda
- **\`.q input\`**: parent par aazaad, opacity \`0\`
- **\`.q label\`**: andar \`12px\` hawa, neeche line \`3px solid #e2e8f0\`, text beech mein
- **\`.q label:has(:checked)\`**: border ka rang \`#b45309\`, akshar \`#b45309\`, motai \`700\`
- **\`.q p\`**: bilkul gayab, pehle se aakhri column tak
- **\`.q:has(label:nth-child(1) :checked) p:nth-of-type(1), .q:has(label:nth-child(2) :checked) p:nth-of-type(2)\`**: apni alag line (block)` }, html: `<style data-cs>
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
    <input type="radio" name="t" checked>Tea</label>
    <label>
      <input type="radio" name="t">Rain</label>
      <p>Ginger, milk, patience.</p>
      <p>Loud on a tin roof.</p>
    </div>`, starter: '', test: 'return sheet(".q {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr;\\n  max-width: 340px;\\n}\\n.q input {\\n  position: absolute;\\n  opacity: 0;\\n}\\n.q label {\\n  padding: 12px;\\n  border-bottom: 3px solid #e2e8f0;\\n  text-align: center;\\n}\\n.q label:has(:checked) {\\n  border-color: #b45309;\\n  color: #b45309;\\n  font-weight: 700;\\n}\\n.q p {\\n  display: none;\\n  grid-column: 1 / -1;\\n}\\n.q:has(label:nth-child(1) :checked) p:nth-of-type(1), .q:has(label:nth-child(2) :checked) p:nth-of-type(2) {\\n  display: block;\\n}");', solution: `.q {
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 340px;
}
.q input {
  position: absolute;
  opacity: 0;
}
.q label {
  padding: 12px;
  border-bottom: 3px solid #e2e8f0;
  text-align: center;
}
.q label:has(:checked) {
  border-color: #b45309;
  color: #b45309;
  font-weight: 700;
}
.q p {
  display: none;
  grid-column: 1 / -1;
}
.q:has(label:nth-child(1) :checked) p:nth-of-type(1), .q:has(label:nth-child(2) :checked) p:nth-of-type(2) {
  display: block;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `max-width`, `position`, `opacity`, `padding`, `border-bottom`, `text-align`, `border-color`, `color`, `font-weight`, `grid-column`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `max-width`, `position`, `opacity`, `padding`, `border-bottom`, `text-align`, `border-color`, `color`, `font-weight`, `grid-column`' } } },
    { h: { en: 'Picture show with your finger', hi: 'Ungli se picture show' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: its children side by side, \`12px\` between them, at most \`360px\` wide, \`overflow-x: auto\`, \`scroll-snap-type: x mandatory\`, \`scrollbar-width: none\`
- **\`.q img\`**: flex \`0 0 86%\`, \`230px\` high, the picture fills its place without being squeezed, corners \`20px\`, \`scroll-snap-align: center\``, hi: `Design sheet:

- **\`.q\`**: bachche saath-saath, beech mein \`12px\`, zyada se zyada \`360px\` chauda, \`overflow-x: auto\`, \`scroll-snap-type: x mandatory\`, \`scrollbar-width: none\`
- **\`.q img\`**: flex \`0 0 86%\`, \`230px\` ooncha, picture bina dabe apni jagah bhare, kone \`20px\`, \`scroll-snap-align: center\`` }, html: `<style data-cs>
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
  <img src="photos/sea.jpg" alt="Sea">
  <img src="photos/peaks.jpg" alt="Peaks">
  <img src="photos/forest.jpg" alt="Forest">
</div>`, starter: '', test: 'return sheet(".q {\\n  display: flex;\\n  gap: 12px;\\n  max-width: 360px;\\n  overflow-x: auto;\\n  scroll-snap-type: x mandatory;\\n  scrollbar-width: none;\\n}\\n.q img {\\n  flex: 0 0 86%;\\n  height: 230px;\\n  object-fit: cover;\\n  border-radius: 20px;\\n  scroll-snap-align: center;\\n}");', solution: `.q {
  display: flex;
  gap: 12px;
  max-width: 360px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.q img {
  flex: 0 0 86%;
  height: 230px;
  object-fit: cover;
  border-radius: 20px;
  scroll-snap-align: center;
}`, hint: { en: 'Properties you need: `display`, `gap`, `max-width`, `overflow-x`, `scroll-snap-type`, `scrollbar-width`, `flex`, `height`, `object-fit`, `border-radius`, `scroll-snap-align`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `overflow-x`, `scroll-snap-type`, `scrollbar-width`, `flex`, `height`, `object-fit`, `border-radius`, `scroll-snap-align`' } } },
    { h: { en: 'Zoom on a tap', hi: 'Tap par zoom' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: a line of its own (block), \`fit-content\` wide
- **\`.q input\`**: lies freely on its parent, opacity \`0\`
- **\`.q img\`**: a line of its own (block), \`180px\` wide, \`180px\` high, the picture fills its place without being squeezed, corners \`20px\`, \`width\` changes in \`0.4s\`, \`height\` changes in \`0.4s\`
- **\`.q :checked + img\`**: \`320px\` wide, \`320px\` high`, hi: `Design sheet:

- **\`.q\`**: apni alag line (block), \`fit-content\` chauda
- **\`.q input\`**: parent par aazaad, opacity \`0\`
- **\`.q img\`**: apni alag line (block), \`180px\` chauda, \`180px\` ooncha, picture bina dabe apni jagah bhare, kone \`20px\`, \`width\` \`0.4s\` mein badle, \`height\` \`0.4s\` mein badle
- **\`.q :checked + img\`**: \`320px\` chauda, \`320px\` ooncha` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
  label, summary {
    cursor: pointer;
  }
}
</style>
<label class="q">
  <input type="checkbox">
  <img src="photos/cat.jpg" alt="Cat">
</label>`, starter: `.q {

}
.q input {

}
.q img {

}
.q :checked + img {

}`, test: 'return sheet(".q {\\n  display: block;\\n  width: fit-content;\\n}\\n.q input {\\n  position: absolute;\\n  opacity: 0;\\n}\\n.q img {\\n  display: block;\\n  width: 180px;\\n  height: 180px;\\n  object-fit: cover;\\n  border-radius: 20px;\\n  transition: width 0.4s, height 0.4s;\\n}\\n.q :checked + img {\\n  width: 320px;\\n  height: 320px;\\n}");', solution: `.q {
  display: block;
  width: fit-content;
}
.q input {
  position: absolute;
  opacity: 0;
}
.q img {
  display: block;
  width: 180px;
  height: 180px;
  object-fit: cover;
  border-radius: 20px;
  transition: width 0.4s, height 0.4s;
}
.q :checked + img {
  width: 320px;
  height: 320px;
}`, hint: { en: 'Properties you need: `display`, `width`, `position`, `opacity`, `height`, `object-fit`, `border-radius`, `transition`', hi: 'Ye properties lagengi: `display`, `width`, `position`, `opacity`, `height`, `object-fit`, `border-radius`, `transition`' } } },
    { h: { en: 'Traffic quiz: which is right?', hi: 'Quiz: kaunsa sahi?' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: a grid, \`10px\` between them, at most \`340px\` wide, \`20px\` air inside, no border, corners \`20px\`, ground \`#f8fafc\`
- **\`.q legend\`**: \`float: left\`, \`0 0 6px\` air inside, weight \`700\`
- **\`.q label\`**: \`14px 18px\` air inside, border \`2px solid #cbd5e1\`, corners \`14px\`, ground \`white\`
- **\`.q label:has(:checked)\`**: border colour \`#dc2626\`, ground \`#fef2f2\`
- **\`.q .ok:has(:checked)\`**: border colour \`#16a34a\`, ground \`#f0fdf4\`
- **\`.q label:has(:checked)::after\`**: content \`" ✗"\`
- **\`.q .ok:has(:checked)::after\`**: content \`" ✓"\``, hi: `Design sheet:

- **\`.q\`**: ek grid, beech mein \`10px\`, zyada se zyada \`340px\` chauda, andar \`20px\` hawa, bina border, kone \`20px\`, zameen \`#f8fafc\`
- **\`.q legend\`**: \`float: left\`, andar \`0 0 6px\` hawa, motai \`700\`
- **\`.q label\`**: andar \`14px 18px\` hawa, border \`2px solid #cbd5e1\`, kone \`14px\`, zameen \`white\`
- **\`.q label:has(:checked)\`**: border ka rang \`#dc2626\`, zameen \`#fef2f2\`
- **\`.q .ok:has(:checked)\`**: border ka rang \`#16a34a\`, zameen \`#f0fdf4\`
- **\`.q label:has(:checked)::after\`**: content \`" ✗"\`
- **\`.q .ok:has(:checked)::after\`**: content \`" ✓"\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
  label, summary {
    cursor: pointer;
  }
}
</style>
<fieldset class="q">
  <legend>What is the CSS word for the inner air?</legend>
  <label>
    <input type="radio" name="a">margin</label>
    <label class="ok">
      <input type="radio" name="a">padding</label>
    </fieldset>`, starter: '', test: 'return sheet(".q {\\n  display: grid;\\n  gap: 10px;\\n  max-width: 340px;\\n  padding: 20px;\\n  border: 0;\\n  border-radius: 20px;\\n  background: #f8fafc;\\n}\\n.q legend {\\n  float: left;\\n  padding: 0 0 6px;\\n  font-weight: 700;\\n}\\n.q label {\\n  padding: 14px 18px;\\n  border: 2px solid #cbd5e1;\\n  border-radius: 14px;\\n  background: white;\\n}\\n.q label:has(:checked) {\\n  border-color: #dc2626;\\n  background: #fef2f2;\\n}\\n.q .ok:has(:checked) {\\n  border-color: #16a34a;\\n  background: #f0fdf4;\\n}\\n.q label:has(:checked)::after {\\n  content: \\" ✗\\";\\n}\\n.q .ok:has(:checked)::after {\\n  content: \\" ✓\\";\\n}");', solution: `.q {
  display: grid;
  gap: 10px;
  max-width: 340px;
  padding: 20px;
  border: 0;
  border-radius: 20px;
  background: #f8fafc;
}
.q legend {
  float: left;
  padding: 0 0 6px;
  font-weight: 700;
}
.q label {
  padding: 14px 18px;
  border: 2px solid #cbd5e1;
  border-radius: 14px;
  background: white;
}
.q label:has(:checked) {
  border-color: #dc2626;
  background: #fef2f2;
}
.q .ok:has(:checked) {
  border-color: #16a34a;
  background: #f0fdf4;
}
.q label:has(:checked)::after {
  content: " ✗";
}
.q .ok:has(:checked)::after {
  content: " ✓";
}`, hint: { en: 'Properties you need: `display`, `gap`, `max-width`, `padding`, `border`, `border-radius`, `background`, `float`, `font-weight`, `border-color`, `content`', hi: 'Ye properties lagengi: `display`, `gap`, `max-width`, `padding`, `border`, `border-radius`, `background`, `float`, `font-weight`, `border-color`, `content`' } } },
    { h: { en: 'Night mode for the whole box', hi: 'Poore box ka night mode' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.q\`**: at most \`300px\` wide, \`24px\` air inside, corners \`24px\`, ground \`#fff7ed\`, letters \`#431407\`, \`background-color\` changes in \`0.4s\`, \`color\` changes in \`0.4s\`
- **\`.q:has(:checked)\`**: ground \`#0b1220\`, letters \`#cbd5f5\`
- **\`.q input\`**: \`20px\` wide, \`20px\` high, \`vertical-align: middle\`, colour of the tick \`#f59e0b\``, hi: `Design sheet:

- **\`.q\`**: zyada se zyada \`300px\` chauda, andar \`24px\` hawa, kone \`24px\`, zameen \`#fff7ed\`, akshar \`#431407\`, \`background-color\` \`0.4s\` mein badle, \`color\` \`0.4s\` mein badle
- **\`.q:has(:checked)\`**: zameen \`#0b1220\`, akshar \`#cbd5f5\`
- **\`.q input\`**: \`20px\` chauda, \`20px\` ooncha, \`vertical-align: middle\`, tick ka rang \`#f59e0b\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
  label, summary {
    cursor: pointer;
  }
}
</style>
<main class="q">
  <label>
    <input type="checkbox"> Night</label>
    <h3>Harbour</h3>
    <p>Boats sleep too.</p>
  </main>`, starter: '', test: 'return sheet(".q {\\n  max-width: 300px;\\n  padding: 24px;\\n  border-radius: 24px;\\n  background: #fff7ed;\\n  color: #431407;\\n  transition: background-color 0.4s, color 0.4s;\\n}\\n.q:has(:checked) {\\n  background-color: #0b1220;\\n  color: #cbd5f5;\\n}\\n.q input {\\n  width: 20px;\\n  height: 20px;\\n  vertical-align: middle;\\n  accent-color: #f59e0b;\\n}");', solution: `.q {
  max-width: 300px;
  padding: 24px;
  border-radius: 24px;
  background: #fff7ed;
  color: #431407;
  transition: background-color 0.4s, color 0.4s;
}
.q:has(:checked) {
  background-color: #0b1220;
  color: #cbd5f5;
}
.q input {
  width: 20px;
  height: 20px;
  vertical-align: middle;
  accent-color: #f59e0b;
}`, hint: { en: 'Properties you need: `max-width`, `padding`, `border-radius`, `background`, `color`, `transition`, `background-color`, `width`, `height`, `vertical-align`, `accent-color`', hi: 'Ye properties lagengi: `max-width`, `padding`, `border-radius`, `background`, `color`, `transition`, `background-color`, `width`, `height`, `vertical-align`, `accent-color`' } } },
  ],
};
