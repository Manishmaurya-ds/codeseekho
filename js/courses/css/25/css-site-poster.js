export default {
  id: 'css-site-poster',
  title: { en: 'Websites: type as large as the page', hi: 'Websites: Page jitne bade akshar' },
  blocks: [
    { en: `Real jobs come like this: a customer, a text, a photo, and a **design sheet**. The HTML is ready. The finished page stands above each task.

1. Look at the page first. Which boxes lie beside each other, which below?
2. Write the rules from top to bottom, one line of the sheet after the other. Press **Check** often: it names the first thing that is different.
3. Pull the preview narrow and wide. What changes, and at which width?
4. Eight customers with the same plan and different looks: at the eighth you will write it without the sheet. That is the aim.`, hi: `Asli kaam aise hi aata hai: customer, text, photo aur **design sheet**. HTML taiyaar hai. Taiyaar page har task ke upar hai.

1. Pehle page dekho. Kaunse box saath hain, kaunse neeche?
2. Rules upar se neeche likho, sheet ki ek-ek line. **Check** baar-baar dabao: wo pehla farak batata hai.
3. Preview patla aur chauda karo. Kya badalta hai, kis chaudai par?
4. Aath customer, ek plan, alag look: aathwe tak tum bina sheet likhoge. Yahi maqsad hai.` },
    { h: { en: 'Monsoon Loud: a rain festival', hi: 'Monsoon Loud: baarish ka festival' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`overflow-x: clip\`, ground \`#f2c200\`, letters \`#2a2300\`, font \`18px/1.4 system-ui, sans-serif\`
- **\`h1\`**: no margin, \`5vw 5vw 3vw\` air inside, letters \`clamp(54px, 17vw, 200px)\` big, line height \`0.86\`, weight \`900\`, distance between the letters \`-0.05em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: \`0.3em\` distance on the left, see-through letters, \`-webkit-text-stroke: 2px #2a2300\`
- **\`.tape\`**: its children side by side, what sticks out is cut off (clip), ground \`#2a2300\`, letters \`#f2c200\`, turned by \`-2deg\`
- **\`.tape p\`**: flex \`none\`, no margin, \`12px 0\` air inside, \`white-space: pre\`, weight \`800\`, animation \`run 16s linear infinite\`
- \`@keyframes run\`: \`to\` moved by \`-100% 0\`
- **\`ol\`**: outer distance \`40px 5vw 30px\`, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`20px\` between them, \`14px 0\` air inside, line below \`2px solid #2a2300\`, letters \`clamp(20px, 5vw, 34px)\` big, weight \`700\`
- **\`.go\`**: a line of its own (block), \`26px 5vw\` air inside, ground \`#2a2300\`, letters \`#f2c200\`, text in the middle, no underline, font \`900 26px system-ui\`
- For people who do not like movement: **\`.tape p\`**: animation \`none\``, hi: `Design sheet:

- **\`body\`**: bina margin, \`overflow-x: clip\`, zameen \`#f2c200\`, akshar \`#2a2300\`, font \`18px/1.4 system-ui, sans-serif\`
- **\`h1\`**: bina margin, andar \`5vw 5vw 3vw\` hawa, akshar \`clamp(54px, 17vw, 200px)\` bade, line height \`0.86\`, motai \`900\`, aksharon ke beech \`-0.05em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: left mein \`0.3em\` doori, paardarshi akshar, \`-webkit-text-stroke: 2px #2a2300\`
- **\`.tape\`**: bachche saath-saath, jo bahar nikle wo kata (clip), zameen \`#2a2300\`, akshar \`#f2c200\`, \`-2deg\` ghooma
- **\`.tape p\`**: flex \`none\`, bina margin, andar \`12px 0\` hawa, \`white-space: pre\`, motai \`800\`, animation \`run 16s linear infinite\`
- \`@keyframes run\`: \`to\` \`-100% 0\` khiska
- **\`ol\`**: bahar \`40px 5vw 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, beech mein \`20px\`, andar \`14px 0\` hawa, neeche line \`2px solid #2a2300\`, akshar \`clamp(20px, 5vw, 34px)\` bade, motai \`700\`
- **\`.go\`**: apni alag line (block), andar \`26px 5vw\` hawa, zameen \`#2a2300\`, akshar \`#f2c200\`, text beech mein, underline nahi, font \`900 26px system-ui\`
- Jinhe hilna pasand nahi: **\`.tape p\`**: animation \`none\`` }, html: `<h1>
  <span>Rain</span> <span>Has</span> <span>Rhythm</span>
</h1>
<div class="tape">
  <p>Monsoon Loud · bring boots · Monsoon Loud · bring boots · </p>
  <p aria-hidden="true">Monsoon Loud · bring boots · Monsoon Loud · bring boots · </p>
</div>
<ol>
  <li>
    <b>18:00</b>
    <span>Tin Roof Trio</span>
  </li>
  <li>
    <b>19:30</b>
    <span>Farida and the Lifts</span>
  </li>
  <li>
    <b>21:00</b>
    <span>DJ Umbrella</span>
  </li>
</ol>
<a class="go" href="#go">Tickets at the gate</a>`, starter: `body {

}
h1 {

}
h1 span {

}
h1 span:nth-child(even) {

}
.tape {

}
.tape p {

}
@keyframes run {
  to {

  }
}
ol {

}
li {

}
.go {

}
@media (prefers-reduced-motion: reduce) {
  .tape p {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  overflow-x: clip;\\n  background: #f2c200;\\n  color: #2a2300;\\n  font: 18px/1.4 system-ui, sans-serif;\\n}\\nh1 {\\n  margin: 0;\\n  padding: 5vw 5vw 3vw;\\n  font-size: clamp(54px, 17vw, 200px);\\n  line-height: 0.86;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  margin-left: 0.3em;\\n  color: transparent;\\n  -webkit-text-stroke: 2px #2a2300;\\n}\\n.tape {\\n  display: flex;\\n  overflow: clip;\\n  background: #2a2300;\\n  color: #f2c200;\\n  rotate: -2deg;\\n}\\n.tape p {\\n  flex: none;\\n  margin: 0;\\n  padding: 12px 0;\\n  white-space: pre;\\n  font-weight: 800;\\n  animation: run 16s linear infinite;\\n}\\n@keyframes run {\\n  to {\\n    translate: -100% 0;\\n  }\\n}\\nol {\\n  margin: 40px 5vw 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  gap: 20px;\\n  padding: 14px 0;\\n  border-bottom: 2px solid #2a2300;\\n  font-size: clamp(20px, 5vw, 34px);\\n  font-weight: 700;\\n}\\n.go {\\n  display: block;\\n  padding: 26px 5vw;\\n  background: #2a2300;\\n  color: #f2c200;\\n  text-align: center;\\n  text-decoration: none;\\n  font: 900 26px system-ui;\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .tape p {\\n    animation: none;\\n  }\\n}");', solution: `body {
  margin: 0;
  overflow-x: clip;
  background: #f2c200;
  color: #2a2300;
  font: 18px/1.4 system-ui, sans-serif;
}
h1 {
  margin: 0;
  padding: 5vw 5vw 3vw;
  font-size: clamp(54px, 17vw, 200px);
  line-height: 0.86;
  font-weight: 900;
  letter-spacing: -0.05em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  margin-left: 0.3em;
  color: transparent;
  -webkit-text-stroke: 2px #2a2300;
}
.tape {
  display: flex;
  overflow: clip;
  background: #2a2300;
  color: #f2c200;
  rotate: -2deg;
}
.tape p {
  flex: none;
  margin: 0;
  padding: 12px 0;
  white-space: pre;
  font-weight: 800;
  animation: run 16s linear infinite;
}
@keyframes run {
  to {
    translate: -100% 0;
  }
}
ol {
  margin: 40px 5vw 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 14px 0;
  border-bottom: 2px solid #2a2300;
  font-size: clamp(20px, 5vw, 34px);
  font-weight: 700;
}
.go {
  display: block;
  padding: 26px 5vw;
  background: #2a2300;
  color: #f2c200;
  text-align: center;
  text-decoration: none;
  font: 900 26px system-ui;
}
@media (prefers-reduced-motion: reduce) {
  .tape p {
    animation: none;
  }
}`, hint: { en: 'Properties you need: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`' } } },
    { h: { en: 'Red Thread: a dance night', hi: 'Red Thread: dance night' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`overflow-x: clip\`, ground \`#c92a5f\`, letters \`#ffffff\`, font \`18px/1.4 Verdana, sans-serif\`
- **\`h1\`**: no margin, \`5vw 5vw 3vw\` air inside, letters \`clamp(54px, 17vw, 204px)\` big, line height \`0.86\`, weight \`900\`, distance between the letters \`-0.05em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: \`0.4em\` distance on the left, see-through letters, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: its children side by side, what sticks out is cut off (clip), ground \`#ffffff\`, letters \`#c92a5f\`, turned by \`2deg\`
- **\`.tape p\`**: flex \`none\`, no margin, \`12px 0\` air inside, \`white-space: pre\`, weight \`800\`, animation \`run 17s linear infinite\`
- \`@keyframes run\`: \`to\` moved by \`-100% 0\`
- **\`ol\`**: outer distance \`41px 5vw 30px\`, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`20px\` between them, \`14px 0\` air inside, line below \`3px solid #ffffff\`, letters \`clamp(20px, 5vw, 34px)\` big, weight \`700\`
- **\`.go\`**: a line of its own (block), \`26px 5vw\` air inside, ground \`#ffffff\`, letters \`#c92a5f\`, text in the middle, no underline, font \`900 26px system-ui\`
- For people who do not like movement: **\`.tape p\`**: animation \`none\``, hi: `Design sheet:

- **\`body\`**: bina margin, \`overflow-x: clip\`, zameen \`#c92a5f\`, akshar \`#ffffff\`, font \`18px/1.4 Verdana, sans-serif\`
- **\`h1\`**: bina margin, andar \`5vw 5vw 3vw\` hawa, akshar \`clamp(54px, 17vw, 204px)\` bade, line height \`0.86\`, motai \`900\`, aksharon ke beech \`-0.05em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: left mein \`0.4em\` doori, paardarshi akshar, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: bachche saath-saath, jo bahar nikle wo kata (clip), zameen \`#ffffff\`, akshar \`#c92a5f\`, \`2deg\` ghooma
- **\`.tape p\`**: flex \`none\`, bina margin, andar \`12px 0\` hawa, \`white-space: pre\`, motai \`800\`, animation \`run 17s linear infinite\`
- \`@keyframes run\`: \`to\` \`-100% 0\` khiska
- **\`ol\`**: bahar \`41px 5vw 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, beech mein \`20px\`, andar \`14px 0\` hawa, neeche line \`3px solid #ffffff\`, akshar \`clamp(20px, 5vw, 34px)\` bade, motai \`700\`
- **\`.go\`**: apni alag line (block), andar \`26px 5vw\` hawa, zameen \`#ffffff\`, akshar \`#c92a5f\`, text beech mein, underline nahi, font \`900 26px system-ui\`
- Jinhe hilna pasand nahi: **\`.tape p\`**: animation \`none\`` }, html: `<h1>
  <span>Dance</span> <span>Until</span> <span>Sunday</span>
</h1>
<div class="tape">
  <p>Red Thread · no shoes on the wooden floor · Red Thread · no shoes on the wooden floor · </p>
  <p aria-hidden="true">Red Thread · no shoes on the wooden floor · Red Thread · no shoes on the wooden floor · </p>
</div>
<ol>
  <li>
    <b>Fri</b>
    <span>Beginners, truly</span>
  </li>
  <li>
    <b>Sat</b>
    <span>Everybody</span>
  </li>
  <li>
    <b>Sun</b>
    <span>Only the feet hurt</span>
  </li>
</ol>
<a class="go" href="#go">Come and dance</a>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  overflow-x: clip;\\n  background: #c92a5f;\\n  color: #ffffff;\\n  font: 18px/1.4 Verdana, sans-serif;\\n}\\nh1 {\\n  margin: 0;\\n  padding: 5vw 5vw 3vw;\\n  font-size: clamp(54px, 17vw, 204px);\\n  line-height: 0.86;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  margin-left: 0.4em;\\n  color: transparent;\\n  -webkit-text-stroke: 2px #ffffff;\\n}\\n.tape {\\n  display: flex;\\n  overflow: clip;\\n  background: #ffffff;\\n  color: #c92a5f;\\n  rotate: 2deg;\\n}\\n.tape p {\\n  flex: none;\\n  margin: 0;\\n  padding: 12px 0;\\n  white-space: pre;\\n  font-weight: 800;\\n  animation: run 17s linear infinite;\\n}\\n@keyframes run {\\n  to {\\n    translate: -100% 0;\\n  }\\n}\\nol {\\n  margin: 41px 5vw 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  gap: 20px;\\n  padding: 14px 0;\\n  border-bottom: 3px solid #ffffff;\\n  font-size: clamp(20px, 5vw, 34px);\\n  font-weight: 700;\\n}\\n.go {\\n  display: block;\\n  padding: 26px 5vw;\\n  background: #ffffff;\\n  color: #c92a5f;\\n  text-align: center;\\n  text-decoration: none;\\n  font: 900 26px system-ui;\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .tape p {\\n    animation: none;\\n  }\\n}");', solution: `body {
  margin: 0;
  overflow-x: clip;
  background: #c92a5f;
  color: #ffffff;
  font: 18px/1.4 Verdana, sans-serif;
}
h1 {
  margin: 0;
  padding: 5vw 5vw 3vw;
  font-size: clamp(54px, 17vw, 204px);
  line-height: 0.86;
  font-weight: 900;
  letter-spacing: -0.05em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  margin-left: 0.4em;
  color: transparent;
  -webkit-text-stroke: 2px #ffffff;
}
.tape {
  display: flex;
  overflow: clip;
  background: #ffffff;
  color: #c92a5f;
  rotate: 2deg;
}
.tape p {
  flex: none;
  margin: 0;
  padding: 12px 0;
  white-space: pre;
  font-weight: 800;
  animation: run 17s linear infinite;
}
@keyframes run {
  to {
    translate: -100% 0;
  }
}
ol {
  margin: 41px 5vw 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 14px 0;
  border-bottom: 3px solid #ffffff;
  font-size: clamp(20px, 5vw, 34px);
  font-weight: 700;
}
.go {
  display: block;
  padding: 26px 5vw;
  background: #ffffff;
  color: #c92a5f;
  text-align: center;
  text-decoration: none;
  font: 900 26px system-ui;
}
@media (prefers-reduced-motion: reduce) {
  .tape p {
    animation: none;
  }
}`, hint: { en: 'Properties you need: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`' } } },
    { h: { en: 'Lift-off: a rocket evening', hi: 'Lift-off: rocket ki shaam' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`overflow-x: clip\`, ground \`#2459d6\`, letters \`#ffffff\`, font \`18px/1.4 system-ui, sans-serif\`
- **\`h1\`**: no margin, \`5vw 5vw 3vw\` air inside, letters \`clamp(54px, 17vw, 208px)\` big, line height \`0.86\`, weight \`900\`, distance between the letters \`-0.05em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: \`0.5em\` distance on the left, see-through letters, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: its children side by side, what sticks out is cut off (clip), ground \`#ffffff\`, letters \`#2459d6\`, turned by \`-1deg\`
- **\`.tape p\`**: flex \`none\`, no margin, \`12px 0\` air inside, \`white-space: pre\`, weight \`800\`, animation \`run 18s linear infinite\`
- \`@keyframes run\`: \`to\` moved by \`-100% 0\`
- **\`ol\`**: outer distance \`42px 5vw 30px\`, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`20px\` between them, \`14px 0\` air inside, line below \`4px solid #ffffff\`, letters \`clamp(20px, 5vw, 34px)\` big, weight \`700\`
- **\`.go\`**: a line of its own (block), \`26px 5vw\` air inside, ground \`#ffffff\`, letters \`#2459d6\`, text in the middle, no underline, font \`900 26px system-ui\`
- For people who do not like movement: **\`.tape p\`**: animation \`none\``, hi: `Design sheet:

- **\`body\`**: bina margin, \`overflow-x: clip\`, zameen \`#2459d6\`, akshar \`#ffffff\`, font \`18px/1.4 system-ui, sans-serif\`
- **\`h1\`**: bina margin, andar \`5vw 5vw 3vw\` hawa, akshar \`clamp(54px, 17vw, 208px)\` bade, line height \`0.86\`, motai \`900\`, aksharon ke beech \`-0.05em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: left mein \`0.5em\` doori, paardarshi akshar, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: bachche saath-saath, jo bahar nikle wo kata (clip), zameen \`#ffffff\`, akshar \`#2459d6\`, \`-1deg\` ghooma
- **\`.tape p\`**: flex \`none\`, bina margin, andar \`12px 0\` hawa, \`white-space: pre\`, motai \`800\`, animation \`run 18s linear infinite\`
- \`@keyframes run\`: \`to\` \`-100% 0\` khiska
- **\`ol\`**: bahar \`42px 5vw 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, beech mein \`20px\`, andar \`14px 0\` hawa, neeche line \`4px solid #ffffff\`, akshar \`clamp(20px, 5vw, 34px)\` bade, motai \`700\`
- **\`.go\`**: apni alag line (block), andar \`26px 5vw\` hawa, zameen \`#ffffff\`, akshar \`#2459d6\`, text beech mein, underline nahi, font \`900 26px system-ui\`
- Jinhe hilna pasand nahi: **\`.tape p\`**: animation \`none\`` }, html: `<h1>
  <span>Five</span> <span>Four</span> <span>Three</span>
</h1>
<div class="tape">
  <p>Lift-off · the hill opens at four · Lift-off · the hill opens at four · </p>
  <p aria-hidden="true">Lift-off · the hill opens at four · Lift-off · the hill opens at four · </p>
</div>
<ol>
  <li>
    <b>T-3 h</b>
    <span>Picnic</span>
  </li>
  <li>
    <b>T-1 h</b>
    <span>Quiet, please</span>
  </li>
  <li>
    <b>T+0</b>
    <span>Louder than you think</span>
  </li>
</ol>
<a class="go" href="#go">Stand on the hill</a>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  overflow-x: clip;\\n  background: #2459d6;\\n  color: #ffffff;\\n  font: 18px/1.4 system-ui, sans-serif;\\n}\\nh1 {\\n  margin: 0;\\n  padding: 5vw 5vw 3vw;\\n  font-size: clamp(54px, 17vw, 208px);\\n  line-height: 0.86;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  margin-left: 0.5em;\\n  color: transparent;\\n  -webkit-text-stroke: 2px #ffffff;\\n}\\n.tape {\\n  display: flex;\\n  overflow: clip;\\n  background: #ffffff;\\n  color: #2459d6;\\n  rotate: -1deg;\\n}\\n.tape p {\\n  flex: none;\\n  margin: 0;\\n  padding: 12px 0;\\n  white-space: pre;\\n  font-weight: 800;\\n  animation: run 18s linear infinite;\\n}\\n@keyframes run {\\n  to {\\n    translate: -100% 0;\\n  }\\n}\\nol {\\n  margin: 42px 5vw 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  gap: 20px;\\n  padding: 14px 0;\\n  border-bottom: 4px solid #ffffff;\\n  font-size: clamp(20px, 5vw, 34px);\\n  font-weight: 700;\\n}\\n.go {\\n  display: block;\\n  padding: 26px 5vw;\\n  background: #ffffff;\\n  color: #2459d6;\\n  text-align: center;\\n  text-decoration: none;\\n  font: 900 26px system-ui;\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .tape p {\\n    animation: none;\\n  }\\n}");', solution: `body {
  margin: 0;
  overflow-x: clip;
  background: #2459d6;
  color: #ffffff;
  font: 18px/1.4 system-ui, sans-serif;
}
h1 {
  margin: 0;
  padding: 5vw 5vw 3vw;
  font-size: clamp(54px, 17vw, 208px);
  line-height: 0.86;
  font-weight: 900;
  letter-spacing: -0.05em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  margin-left: 0.5em;
  color: transparent;
  -webkit-text-stroke: 2px #ffffff;
}
.tape {
  display: flex;
  overflow: clip;
  background: #ffffff;
  color: #2459d6;
  rotate: -1deg;
}
.tape p {
  flex: none;
  margin: 0;
  padding: 12px 0;
  white-space: pre;
  font-weight: 800;
  animation: run 18s linear infinite;
}
@keyframes run {
  to {
    translate: -100% 0;
  }
}
ol {
  margin: 42px 5vw 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 14px 0;
  border-bottom: 4px solid #ffffff;
  font-size: clamp(20px, 5vw, 34px);
  font-weight: 700;
}
.go {
  display: block;
  padding: 26px 5vw;
  background: #ffffff;
  color: #2459d6;
  text-align: center;
  text-decoration: none;
  font: 900 26px system-ui;
}
@media (prefers-reduced-motion: reduce) {
  .tape p {
    animation: none;
  }
}`, hint: { en: 'Properties you need: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`' } } },
    { h: { en: 'Bread Fair: a bread fair', hi: 'Bread Fair: bread ka mela' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`overflow-x: clip\`, ground \`#d9531e\`, letters \`#ffffff\`, font \`18px/1.4 Verdana, sans-serif\`
- **\`h1\`**: no margin, \`5vw 5vw 3vw\` air inside, letters \`clamp(54px, 17vw, 212px)\` big, line height \`0.86\`, weight \`900\`, distance between the letters \`-0.05em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: \`0.6em\` distance on the left, see-through letters, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: its children side by side, what sticks out is cut off (clip), ground \`#ffffff\`, letters \`#d9531e\`, turned by \`1deg\`
- **\`.tape p\`**: flex \`none\`, no margin, \`12px 0\` air inside, \`white-space: pre\`, weight \`800\`, animation \`run 19s linear infinite\`
- \`@keyframes run\`: \`to\` moved by \`-100% 0\`
- **\`ol\`**: outer distance \`43px 5vw 30px\`, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`20px\` between them, \`14px 0\` air inside, line below \`2px solid #ffffff\`, letters \`clamp(20px, 5vw, 34px)\` big, weight \`700\`
- **\`.go\`**: a line of its own (block), \`26px 5vw\` air inside, ground \`#ffffff\`, letters \`#d9531e\`, text in the middle, no underline, font \`900 26px system-ui\`
- For people who do not like movement: **\`.tape p\`**: animation \`none\``, hi: `Design sheet:

- **\`body\`**: bina margin, \`overflow-x: clip\`, zameen \`#d9531e\`, akshar \`#ffffff\`, font \`18px/1.4 Verdana, sans-serif\`
- **\`h1\`**: bina margin, andar \`5vw 5vw 3vw\` hawa, akshar \`clamp(54px, 17vw, 212px)\` bade, line height \`0.86\`, motai \`900\`, aksharon ke beech \`-0.05em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: left mein \`0.6em\` doori, paardarshi akshar, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: bachche saath-saath, jo bahar nikle wo kata (clip), zameen \`#ffffff\`, akshar \`#d9531e\`, \`1deg\` ghooma
- **\`.tape p\`**: flex \`none\`, bina margin, andar \`12px 0\` hawa, \`white-space: pre\`, motai \`800\`, animation \`run 19s linear infinite\`
- \`@keyframes run\`: \`to\` \`-100% 0\` khiska
- **\`ol\`**: bahar \`43px 5vw 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, beech mein \`20px\`, andar \`14px 0\` hawa, neeche line \`2px solid #ffffff\`, akshar \`clamp(20px, 5vw, 34px)\` bade, motai \`700\`
- **\`.go\`**: apni alag line (block), andar \`26px 5vw\` hawa, zameen \`#ffffff\`, akshar \`#d9531e\`, text beech mein, underline nahi, font \`900 26px system-ui\`
- Jinhe hilna pasand nahi: **\`.tape p\`**: animation \`none\`` }, html: `<h1>
  <span>Crust</span> <span>Is</span> <span>Culture</span>
</h1>
<div class="tape">
  <p>Bread Fair · forty ovens in one street · Bread Fair · forty ovens in one street · </p>
  <p aria-hidden="true">Bread Fair · forty ovens in one street · Bread Fair · forty ovens in one street · </p>
</div>
<ol>
  <li>
    <b>7:00</b>
    <span>First loaf</span>
  </li>
  <li>
    <b>11:00</b>
    <span>Children bake</span>
  </li>
  <li>
    <b>16:00</b>
    <span>The long table</span>
  </li>
</ol>
<a class="go" href="#go">Smell it first</a>`, starter: `body {

}
h1 {

}
h1 span {

}
h1 span:nth-child(even) {

}
.tape {

}
.tape p {

}
@keyframes run {
  to {

  }
}
ol {

}
li {

}
.go {

}
@media (prefers-reduced-motion: reduce) {
  .tape p {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  overflow-x: clip;\\n  background: #d9531e;\\n  color: #ffffff;\\n  font: 18px/1.4 Verdana, sans-serif;\\n}\\nh1 {\\n  margin: 0;\\n  padding: 5vw 5vw 3vw;\\n  font-size: clamp(54px, 17vw, 212px);\\n  line-height: 0.86;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  margin-left: 0.6em;\\n  color: transparent;\\n  -webkit-text-stroke: 2px #ffffff;\\n}\\n.tape {\\n  display: flex;\\n  overflow: clip;\\n  background: #ffffff;\\n  color: #d9531e;\\n  rotate: 1deg;\\n}\\n.tape p {\\n  flex: none;\\n  margin: 0;\\n  padding: 12px 0;\\n  white-space: pre;\\n  font-weight: 800;\\n  animation: run 19s linear infinite;\\n}\\n@keyframes run {\\n  to {\\n    translate: -100% 0;\\n  }\\n}\\nol {\\n  margin: 43px 5vw 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  gap: 20px;\\n  padding: 14px 0;\\n  border-bottom: 2px solid #ffffff;\\n  font-size: clamp(20px, 5vw, 34px);\\n  font-weight: 700;\\n}\\n.go {\\n  display: block;\\n  padding: 26px 5vw;\\n  background: #ffffff;\\n  color: #d9531e;\\n  text-align: center;\\n  text-decoration: none;\\n  font: 900 26px system-ui;\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .tape p {\\n    animation: none;\\n  }\\n}");', solution: `body {
  margin: 0;
  overflow-x: clip;
  background: #d9531e;
  color: #ffffff;
  font: 18px/1.4 Verdana, sans-serif;
}
h1 {
  margin: 0;
  padding: 5vw 5vw 3vw;
  font-size: clamp(54px, 17vw, 212px);
  line-height: 0.86;
  font-weight: 900;
  letter-spacing: -0.05em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  margin-left: 0.6em;
  color: transparent;
  -webkit-text-stroke: 2px #ffffff;
}
.tape {
  display: flex;
  overflow: clip;
  background: #ffffff;
  color: #d9531e;
  rotate: 1deg;
}
.tape p {
  flex: none;
  margin: 0;
  padding: 12px 0;
  white-space: pre;
  font-weight: 800;
  animation: run 19s linear infinite;
}
@keyframes run {
  to {
    translate: -100% 0;
  }
}
ol {
  margin: 43px 5vw 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 14px 0;
  border-bottom: 2px solid #ffffff;
  font-size: clamp(20px, 5vw, 34px);
  font-weight: 700;
}
.go {
  display: block;
  padding: 26px 5vw;
  background: #ffffff;
  color: #d9531e;
  text-align: center;
  text-decoration: none;
  font: 900 26px system-ui;
}
@media (prefers-reduced-motion: reduce) {
  .tape p {
    animation: none;
  }
}`, hint: { en: 'Properties you need: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`' } } },
    { h: { en: 'Hack the Drain: a hackathon', hi: 'Hack the Drain: hackathon' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`overflow-x: clip\`, ground \`#0f7f69\`, letters \`#ffffff\`, font \`18px/1.4 system-ui, sans-serif\`
- **\`h1\`**: no margin, \`5vw 5vw 3vw\` air inside, letters \`clamp(54px, 17vw, 216px)\` big, line height \`0.86\`, weight \`900\`, distance between the letters \`-0.05em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: \`0.7em\` distance on the left, see-through letters, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: its children side by side, what sticks out is cut off (clip), ground \`#ffffff\`, letters \`#0f7f69\`, turned by \`-2deg\`
- **\`.tape p\`**: flex \`none\`, no margin, \`12px 0\` air inside, \`white-space: pre\`, weight \`800\`, animation \`run 20s linear infinite\`
- \`@keyframes run\`: \`to\` moved by \`-100% 0\`
- **\`ol\`**: outer distance \`44px 5vw 30px\`, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`20px\` between them, \`14px 0\` air inside, line below \`3px solid #ffffff\`, letters \`clamp(20px, 5vw, 34px)\` big, weight \`700\`
- **\`.go\`**: a line of its own (block), \`26px 5vw\` air inside, ground \`#ffffff\`, letters \`#0f7f69\`, text in the middle, no underline, font \`900 26px system-ui\`
- For people who do not like movement: **\`.tape p\`**: animation \`none\``, hi: `Design sheet:

- **\`body\`**: bina margin, \`overflow-x: clip\`, zameen \`#0f7f69\`, akshar \`#ffffff\`, font \`18px/1.4 system-ui, sans-serif\`
- **\`h1\`**: bina margin, andar \`5vw 5vw 3vw\` hawa, akshar \`clamp(54px, 17vw, 216px)\` bade, line height \`0.86\`, motai \`900\`, aksharon ke beech \`-0.05em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: left mein \`0.7em\` doori, paardarshi akshar, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: bachche saath-saath, jo bahar nikle wo kata (clip), zameen \`#ffffff\`, akshar \`#0f7f69\`, \`-2deg\` ghooma
- **\`.tape p\`**: flex \`none\`, bina margin, andar \`12px 0\` hawa, \`white-space: pre\`, motai \`800\`, animation \`run 20s linear infinite\`
- \`@keyframes run\`: \`to\` \`-100% 0\` khiska
- **\`ol\`**: bahar \`44px 5vw 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, beech mein \`20px\`, andar \`14px 0\` hawa, neeche line \`3px solid #ffffff\`, akshar \`clamp(20px, 5vw, 34px)\` bade, motai \`700\`
- **\`.go\`**: apni alag line (block), andar \`26px 5vw\` hawa, zameen \`#ffffff\`, akshar \`#0f7f69\`, text beech mein, underline nahi, font \`900 26px system-ui\`
- Jinhe hilna pasand nahi: **\`.tape p\`**: animation \`none\`` }, html: `<h1>
  <span>Fix</span> <span>One</span> <span>Thing</span>
</h1>
<div class="tape">
  <p>Hack the Drain · 48 hours for the smallest problem of the city · Hack the Drain · 48 hours for the smallest problem of the city · </p>
  <p aria-hidden="true">Hack the Drain · 48 hours for the smallest problem of the city · Hack the Drain · 48 hours for the smallest problem of the city · </p>
</div>
<ol>
  <li>
    <b>Sat</b>
    <span>Find it</span>
  </li>
  <li>
    <b>Sun</b>
    <span>Fix it</span>
  </li>
  <li>
    <b>Mon</b>
    <span>It still works</span>
  </li>
</ol>
<a class="go" href="#go">Bring your team</a>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  overflow-x: clip;\\n  background: #0f7f69;\\n  color: #ffffff;\\n  font: 18px/1.4 system-ui, sans-serif;\\n}\\nh1 {\\n  margin: 0;\\n  padding: 5vw 5vw 3vw;\\n  font-size: clamp(54px, 17vw, 216px);\\n  line-height: 0.86;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  margin-left: 0.7em;\\n  color: transparent;\\n  -webkit-text-stroke: 2px #ffffff;\\n}\\n.tape {\\n  display: flex;\\n  overflow: clip;\\n  background: #ffffff;\\n  color: #0f7f69;\\n  rotate: -2deg;\\n}\\n.tape p {\\n  flex: none;\\n  margin: 0;\\n  padding: 12px 0;\\n  white-space: pre;\\n  font-weight: 800;\\n  animation: run 20s linear infinite;\\n}\\n@keyframes run {\\n  to {\\n    translate: -100% 0;\\n  }\\n}\\nol {\\n  margin: 44px 5vw 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  gap: 20px;\\n  padding: 14px 0;\\n  border-bottom: 3px solid #ffffff;\\n  font-size: clamp(20px, 5vw, 34px);\\n  font-weight: 700;\\n}\\n.go {\\n  display: block;\\n  padding: 26px 5vw;\\n  background: #ffffff;\\n  color: #0f7f69;\\n  text-align: center;\\n  text-decoration: none;\\n  font: 900 26px system-ui;\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .tape p {\\n    animation: none;\\n  }\\n}");', solution: `body {
  margin: 0;
  overflow-x: clip;
  background: #0f7f69;
  color: #ffffff;
  font: 18px/1.4 system-ui, sans-serif;
}
h1 {
  margin: 0;
  padding: 5vw 5vw 3vw;
  font-size: clamp(54px, 17vw, 216px);
  line-height: 0.86;
  font-weight: 900;
  letter-spacing: -0.05em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  margin-left: 0.7em;
  color: transparent;
  -webkit-text-stroke: 2px #ffffff;
}
.tape {
  display: flex;
  overflow: clip;
  background: #ffffff;
  color: #0f7f69;
  rotate: -2deg;
}
.tape p {
  flex: none;
  margin: 0;
  padding: 12px 0;
  white-space: pre;
  font-weight: 800;
  animation: run 20s linear infinite;
}
@keyframes run {
  to {
    translate: -100% 0;
  }
}
ol {
  margin: 44px 5vw 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 14px 0;
  border-bottom: 3px solid #ffffff;
  font-size: clamp(20px, 5vw, 34px);
  font-weight: 700;
}
.go {
  display: block;
  padding: 26px 5vw;
  background: #ffffff;
  color: #0f7f69;
  text-align: center;
  text-decoration: none;
  font: 900 26px system-ui;
}
@media (prefers-reduced-motion: reduce) {
  .tape p {
    animation: none;
  }
}`, hint: { en: 'Properties you need: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`' } } },
    { h: { en: 'Whisker Fest: a cat festival', hi: 'Whisker Fest: billi festival' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`overflow-x: clip\`, ground \`#8a35a8\`, letters \`#ffffff\`, font \`18px/1.4 Verdana, sans-serif\`
- **\`h1\`**: no margin, \`5vw 5vw 3vw\` air inside, letters \`clamp(54px, 17vw, 220px)\` big, line height \`0.86\`, weight \`900\`, distance between the letters \`-0.05em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: \`0.3em\` distance on the left, see-through letters, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: its children side by side, what sticks out is cut off (clip), ground \`#ffffff\`, letters \`#8a35a8\`, turned by \`2deg\`
- **\`.tape p\`**: flex \`none\`, no margin, \`12px 0\` air inside, \`white-space: pre\`, weight \`800\`, animation \`run 21s linear infinite\`
- \`@keyframes run\`: \`to\` moved by \`-100% 0\`
- **\`ol\`**: outer distance \`45px 5vw 30px\`, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`20px\` between them, \`14px 0\` air inside, line below \`4px solid #ffffff\`, letters \`clamp(20px, 5vw, 34px)\` big, weight \`700\`
- **\`.go\`**: a line of its own (block), \`26px 5vw\` air inside, ground \`#ffffff\`, letters \`#8a35a8\`, text in the middle, no underline, font \`900 26px system-ui\`
- For people who do not like movement: **\`.tape p\`**: animation \`none\``, hi: `Design sheet:

- **\`body\`**: bina margin, \`overflow-x: clip\`, zameen \`#8a35a8\`, akshar \`#ffffff\`, font \`18px/1.4 Verdana, sans-serif\`
- **\`h1\`**: bina margin, andar \`5vw 5vw 3vw\` hawa, akshar \`clamp(54px, 17vw, 220px)\` bade, line height \`0.86\`, motai \`900\`, aksharon ke beech \`-0.05em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: left mein \`0.3em\` doori, paardarshi akshar, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: bachche saath-saath, jo bahar nikle wo kata (clip), zameen \`#ffffff\`, akshar \`#8a35a8\`, \`2deg\` ghooma
- **\`.tape p\`**: flex \`none\`, bina margin, andar \`12px 0\` hawa, \`white-space: pre\`, motai \`800\`, animation \`run 21s linear infinite\`
- \`@keyframes run\`: \`to\` \`-100% 0\` khiska
- **\`ol\`**: bahar \`45px 5vw 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, beech mein \`20px\`, andar \`14px 0\` hawa, neeche line \`4px solid #ffffff\`, akshar \`clamp(20px, 5vw, 34px)\` bade, motai \`700\`
- **\`.go\`**: apni alag line (block), andar \`26px 5vw\` hawa, zameen \`#ffffff\`, akshar \`#8a35a8\`, text beech mein, underline nahi, font \`900 26px system-ui\`
- Jinhe hilna pasand nahi: **\`.tape p\`**: animation \`none\`` }, html: `<h1>
  <span>Cats</span> <span>Do</span> <span>Nothing</span>
</h1>
<div class="tape">
  <p>Whisker Fest · and thousands watch · Whisker Fest · and thousands watch · </p>
  <p aria-hidden="true">Whisker Fest · and thousands watch · Whisker Fest · and thousands watch · </p>
</div>
<ol>
  <li>
    <b>14:00</b>
    <span>Sleeping</span>
  </li>
  <li>
    <b>15:00</b>
    <span>Looking</span>
  </li>
  <li>
    <b>16:00</b>
    <span>Leaving</span>
  </li>
</ol>
<a class="go" href="#go">Do nothing with us</a>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  overflow-x: clip;\\n  background: #8a35a8;\\n  color: #ffffff;\\n  font: 18px/1.4 Verdana, sans-serif;\\n}\\nh1 {\\n  margin: 0;\\n  padding: 5vw 5vw 3vw;\\n  font-size: clamp(54px, 17vw, 220px);\\n  line-height: 0.86;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  margin-left: 0.3em;\\n  color: transparent;\\n  -webkit-text-stroke: 2px #ffffff;\\n}\\n.tape {\\n  display: flex;\\n  overflow: clip;\\n  background: #ffffff;\\n  color: #8a35a8;\\n  rotate: 2deg;\\n}\\n.tape p {\\n  flex: none;\\n  margin: 0;\\n  padding: 12px 0;\\n  white-space: pre;\\n  font-weight: 800;\\n  animation: run 21s linear infinite;\\n}\\n@keyframes run {\\n  to {\\n    translate: -100% 0;\\n  }\\n}\\nol {\\n  margin: 45px 5vw 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  gap: 20px;\\n  padding: 14px 0;\\n  border-bottom: 4px solid #ffffff;\\n  font-size: clamp(20px, 5vw, 34px);\\n  font-weight: 700;\\n}\\n.go {\\n  display: block;\\n  padding: 26px 5vw;\\n  background: #ffffff;\\n  color: #8a35a8;\\n  text-align: center;\\n  text-decoration: none;\\n  font: 900 26px system-ui;\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .tape p {\\n    animation: none;\\n  }\\n}");', solution: `body {
  margin: 0;
  overflow-x: clip;
  background: #8a35a8;
  color: #ffffff;
  font: 18px/1.4 Verdana, sans-serif;
}
h1 {
  margin: 0;
  padding: 5vw 5vw 3vw;
  font-size: clamp(54px, 17vw, 220px);
  line-height: 0.86;
  font-weight: 900;
  letter-spacing: -0.05em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  margin-left: 0.3em;
  color: transparent;
  -webkit-text-stroke: 2px #ffffff;
}
.tape {
  display: flex;
  overflow: clip;
  background: #ffffff;
  color: #8a35a8;
  rotate: 2deg;
}
.tape p {
  flex: none;
  margin: 0;
  padding: 12px 0;
  white-space: pre;
  font-weight: 800;
  animation: run 21s linear infinite;
}
@keyframes run {
  to {
    translate: -100% 0;
  }
}
ol {
  margin: 45px 5vw 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 14px 0;
  border-bottom: 4px solid #ffffff;
  font-size: clamp(20px, 5vw, 34px);
  font-weight: 700;
}
.go {
  display: block;
  padding: 26px 5vw;
  background: #ffffff;
  color: #8a35a8;
  text-align: center;
  text-decoration: none;
  font: 900 26px system-ui;
}
@media (prefers-reduced-motion: reduce) {
  .tape p {
    animation: none;
  }
}`, hint: { en: 'Properties you need: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`' } } },
    { h: { en: 'Night Run: a run at night', hi: 'Night Run: raat ki daud' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`overflow-x: clip\`, ground \`#d7261b\`, letters \`#ffffff\`, font \`18px/1.4 system-ui, sans-serif\`
- **\`h1\`**: no margin, \`5vw 5vw 3vw\` air inside, letters \`clamp(54px, 17vw, 224px)\` big, line height \`0.86\`, weight \`900\`, distance between the letters \`-0.05em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: \`0.4em\` distance on the left, see-through letters, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: its children side by side, what sticks out is cut off (clip), ground \`#ffffff\`, letters \`#d7261b\`, turned by \`-1deg\`
- **\`.tape p\`**: flex \`none\`, no margin, \`12px 0\` air inside, \`white-space: pre\`, weight \`800\`, animation \`run 22s linear infinite\`
- \`@keyframes run\`: \`to\` moved by \`-100% 0\`
- **\`ol\`**: outer distance \`46px 5vw 30px\`, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`20px\` between them, \`14px 0\` air inside, line below \`2px solid #ffffff\`, letters \`clamp(20px, 5vw, 34px)\` big, weight \`700\`
- **\`.go\`**: a line of its own (block), \`26px 5vw\` air inside, ground \`#ffffff\`, letters \`#d7261b\`, text in the middle, no underline, font \`900 26px system-ui\`
- For people who do not like movement: **\`.tape p\`**: animation \`none\``, hi: `Design sheet:

- **\`body\`**: bina margin, \`overflow-x: clip\`, zameen \`#d7261b\`, akshar \`#ffffff\`, font \`18px/1.4 system-ui, sans-serif\`
- **\`h1\`**: bina margin, andar \`5vw 5vw 3vw\` hawa, akshar \`clamp(54px, 17vw, 224px)\` bade, line height \`0.86\`, motai \`900\`, aksharon ke beech \`-0.05em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: left mein \`0.4em\` doori, paardarshi akshar, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: bachche saath-saath, jo bahar nikle wo kata (clip), zameen \`#ffffff\`, akshar \`#d7261b\`, \`-1deg\` ghooma
- **\`.tape p\`**: flex \`none\`, bina margin, andar \`12px 0\` hawa, \`white-space: pre\`, motai \`800\`, animation \`run 22s linear infinite\`
- \`@keyframes run\`: \`to\` \`-100% 0\` khiska
- **\`ol\`**: bahar \`46px 5vw 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, beech mein \`20px\`, andar \`14px 0\` hawa, neeche line \`2px solid #ffffff\`, akshar \`clamp(20px, 5vw, 34px)\` bade, motai \`700\`
- **\`.go\`**: apni alag line (block), andar \`26px 5vw\` hawa, zameen \`#ffffff\`, akshar \`#d7261b\`, text beech mein, underline nahi, font \`900 26px system-ui\`
- Jinhe hilna pasand nahi: **\`.tape p\`**: animation \`none\`` }, html: `<h1>
  <span>Ten</span> <span>Dark</span> <span>Kilometres</span>
</h1>
<div class="tape">
  <p>Night Run · lamps are given out at the start · Night Run · lamps are given out at the start · </p>
  <p aria-hidden="true">Night Run · lamps are given out at the start · Night Run · lamps are given out at the start · </p>
</div>
<ol>
  <li>
    <b>21:00</b>
    <span>Warm up</span>
  </li>
  <li>
    <b>21:30</b>
    <span>Lights off</span>
  </li>
  <li>
    <b>23:00</b>
    <span>Soup</span>
  </li>
</ol>
<a class="go" href="#go">Run with us</a>`, starter: `body {

}
h1 {

}
h1 span {

}
h1 span:nth-child(even) {

}
.tape {

}
.tape p {

}
@keyframes run {
  to {

  }
}
ol {

}
li {

}
.go {

}
@media (prefers-reduced-motion: reduce) {
  .tape p {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  overflow-x: clip;\\n  background: #d7261b;\\n  color: #ffffff;\\n  font: 18px/1.4 system-ui, sans-serif;\\n}\\nh1 {\\n  margin: 0;\\n  padding: 5vw 5vw 3vw;\\n  font-size: clamp(54px, 17vw, 224px);\\n  line-height: 0.86;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  margin-left: 0.4em;\\n  color: transparent;\\n  -webkit-text-stroke: 2px #ffffff;\\n}\\n.tape {\\n  display: flex;\\n  overflow: clip;\\n  background: #ffffff;\\n  color: #d7261b;\\n  rotate: -1deg;\\n}\\n.tape p {\\n  flex: none;\\n  margin: 0;\\n  padding: 12px 0;\\n  white-space: pre;\\n  font-weight: 800;\\n  animation: run 22s linear infinite;\\n}\\n@keyframes run {\\n  to {\\n    translate: -100% 0;\\n  }\\n}\\nol {\\n  margin: 46px 5vw 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  gap: 20px;\\n  padding: 14px 0;\\n  border-bottom: 2px solid #ffffff;\\n  font-size: clamp(20px, 5vw, 34px);\\n  font-weight: 700;\\n}\\n.go {\\n  display: block;\\n  padding: 26px 5vw;\\n  background: #ffffff;\\n  color: #d7261b;\\n  text-align: center;\\n  text-decoration: none;\\n  font: 900 26px system-ui;\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .tape p {\\n    animation: none;\\n  }\\n}");', solution: `body {
  margin: 0;
  overflow-x: clip;
  background: #d7261b;
  color: #ffffff;
  font: 18px/1.4 system-ui, sans-serif;
}
h1 {
  margin: 0;
  padding: 5vw 5vw 3vw;
  font-size: clamp(54px, 17vw, 224px);
  line-height: 0.86;
  font-weight: 900;
  letter-spacing: -0.05em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  margin-left: 0.4em;
  color: transparent;
  -webkit-text-stroke: 2px #ffffff;
}
.tape {
  display: flex;
  overflow: clip;
  background: #ffffff;
  color: #d7261b;
  rotate: -1deg;
}
.tape p {
  flex: none;
  margin: 0;
  padding: 12px 0;
  white-space: pre;
  font-weight: 800;
  animation: run 22s linear infinite;
}
@keyframes run {
  to {
    translate: -100% 0;
  }
}
ol {
  margin: 46px 5vw 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 14px 0;
  border-bottom: 2px solid #ffffff;
  font-size: clamp(20px, 5vw, 34px);
  font-weight: 700;
}
.go {
  display: block;
  padding: 26px 5vw;
  background: #ffffff;
  color: #d7261b;
  text-align: center;
  text-decoration: none;
  font: 900 26px system-ui;
}
@media (prefers-reduced-motion: reduce) {
  .tape p {
    animation: none;
  }
}`, hint: { en: 'Properties you need: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`' } } },
    { h: { en: 'Red Market: a berry market', hi: 'Red Market: berry market' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`overflow-x: clip\`, ground \`#b34a25\`, letters \`#ffffff\`, font \`18px/1.4 Verdana, sans-serif\`
- **\`h1\`**: no margin, \`5vw 5vw 3vw\` air inside, letters \`clamp(54px, 17vw, 228px)\` big, line height \`0.86\`, weight \`900\`, distance between the letters \`-0.05em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: \`0.5em\` distance on the left, see-through letters, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: its children side by side, what sticks out is cut off (clip), ground \`#ffffff\`, letters \`#b34a25\`, turned by \`1deg\`
- **\`.tape p\`**: flex \`none\`, no margin, \`12px 0\` air inside, \`white-space: pre\`, weight \`800\`, animation \`run 23s linear infinite\`
- \`@keyframes run\`: \`to\` moved by \`-100% 0\`
- **\`ol\`**: outer distance \`47px 5vw 30px\`, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`20px\` between them, \`14px 0\` air inside, line below \`3px solid #ffffff\`, letters \`clamp(20px, 5vw, 34px)\` big, weight \`700\`
- **\`.go\`**: a line of its own (block), \`26px 5vw\` air inside, ground \`#ffffff\`, letters \`#b34a25\`, text in the middle, no underline, font \`900 26px system-ui\`
- For people who do not like movement: **\`.tape p\`**: animation \`none\``, hi: `Design sheet:

- **\`body\`**: bina margin, \`overflow-x: clip\`, zameen \`#b34a25\`, akshar \`#ffffff\`, font \`18px/1.4 Verdana, sans-serif\`
- **\`h1\`**: bina margin, andar \`5vw 5vw 3vw\` hawa, akshar \`clamp(54px, 17vw, 228px)\` bade, line height \`0.86\`, motai \`900\`, aksharon ke beech \`-0.05em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: left mein \`0.5em\` doori, paardarshi akshar, \`-webkit-text-stroke: 2px #ffffff\`
- **\`.tape\`**: bachche saath-saath, jo bahar nikle wo kata (clip), zameen \`#ffffff\`, akshar \`#b34a25\`, \`1deg\` ghooma
- **\`.tape p\`**: flex \`none\`, bina margin, andar \`12px 0\` hawa, \`white-space: pre\`, motai \`800\`, animation \`run 23s linear infinite\`
- \`@keyframes run\`: \`to\` \`-100% 0\` khiska
- **\`ol\`**: bahar \`47px 5vw 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, beech mein \`20px\`, andar \`14px 0\` hawa, neeche line \`3px solid #ffffff\`, akshar \`clamp(20px, 5vw, 34px)\` bade, motai \`700\`
- **\`.go\`**: apni alag line (block), andar \`26px 5vw\` hawa, zameen \`#ffffff\`, akshar \`#b34a25\`, text beech mein, underline nahi, font \`900 26px system-ui\`
- Jinhe hilna pasand nahi: **\`.tape p\`**: animation \`none\`` }, html: `<h1>
  <span>Eat</span> <span>It</span> <span>Standing</span>
</h1>
<div class="tape">
  <p>Red Market · one street, sixty baskets, no plastic · Red Market · one street, sixty baskets, no plastic · </p>
  <p aria-hidden="true">Red Market · one street, sixty baskets, no plastic · Red Market · one street, sixty baskets, no plastic · </p>
</div>
<ol>
  <li>
    <b>Sat</b>
    <span>Until noon</span>
  </li>
  <li>
    <b>Sun</b>
    <span>Until empty</span>
  </li>
  <li>
    <b>Rain</b>
    <span>Also good</span>
  </li>
</ol>
<a class="go" href="#go">Bring a basket</a>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  overflow-x: clip;\\n  background: #b34a25;\\n  color: #ffffff;\\n  font: 18px/1.4 Verdana, sans-serif;\\n}\\nh1 {\\n  margin: 0;\\n  padding: 5vw 5vw 3vw;\\n  font-size: clamp(54px, 17vw, 228px);\\n  line-height: 0.86;\\n  font-weight: 900;\\n  letter-spacing: -0.05em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  margin-left: 0.5em;\\n  color: transparent;\\n  -webkit-text-stroke: 2px #ffffff;\\n}\\n.tape {\\n  display: flex;\\n  overflow: clip;\\n  background: #ffffff;\\n  color: #b34a25;\\n  rotate: 1deg;\\n}\\n.tape p {\\n  flex: none;\\n  margin: 0;\\n  padding: 12px 0;\\n  white-space: pre;\\n  font-weight: 800;\\n  animation: run 23s linear infinite;\\n}\\n@keyframes run {\\n  to {\\n    translate: -100% 0;\\n  }\\n}\\nol {\\n  margin: 47px 5vw 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  gap: 20px;\\n  padding: 14px 0;\\n  border-bottom: 3px solid #ffffff;\\n  font-size: clamp(20px, 5vw, 34px);\\n  font-weight: 700;\\n}\\n.go {\\n  display: block;\\n  padding: 26px 5vw;\\n  background: #ffffff;\\n  color: #b34a25;\\n  text-align: center;\\n  text-decoration: none;\\n  font: 900 26px system-ui;\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .tape p {\\n    animation: none;\\n  }\\n}");', solution: `body {
  margin: 0;
  overflow-x: clip;
  background: #b34a25;
  color: #ffffff;
  font: 18px/1.4 Verdana, sans-serif;
}
h1 {
  margin: 0;
  padding: 5vw 5vw 3vw;
  font-size: clamp(54px, 17vw, 228px);
  line-height: 0.86;
  font-weight: 900;
  letter-spacing: -0.05em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  margin-left: 0.5em;
  color: transparent;
  -webkit-text-stroke: 2px #ffffff;
}
.tape {
  display: flex;
  overflow: clip;
  background: #ffffff;
  color: #b34a25;
  rotate: 1deg;
}
.tape p {
  flex: none;
  margin: 0;
  padding: 12px 0;
  white-space: pre;
  font-weight: 800;
  animation: run 23s linear infinite;
}
@keyframes run {
  to {
    translate: -100% 0;
  }
}
ol {
  margin: 47px 5vw 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 14px 0;
  border-bottom: 3px solid #ffffff;
  font-size: clamp(20px, 5vw, 34px);
  font-weight: 700;
}
.go {
  display: block;
  padding: 26px 5vw;
  background: #ffffff;
  color: #b34a25;
  text-align: center;
  text-decoration: none;
  font: 900 26px system-ui;
}
@media (prefers-reduced-motion: reduce) {
  .tape p {
    animation: none;
  }
}`, hint: { en: 'Properties you need: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `overflow-x`, `background`, `color`, `font`, `padding`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `display`, `margin-left`, `-webkit-text-stroke`, `overflow`, `rotate`, `flex`, `white-space`, `animation`, `translate`, `list-style`, `justify-content`, `gap`, `border-bottom`, `text-align`, `text-decoration`' } } },
  ],
};
