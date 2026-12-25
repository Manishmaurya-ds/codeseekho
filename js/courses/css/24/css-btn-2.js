export default {
  id: 'css-btn-2',
  title: { en: 'Buttons 2', hi: 'Buttons 2' },
  blocks: [
    { en: 'Thirty buttons, each with its own character. The finished one stands above each task: press it, hold it, move the mouse over it. Then build it from the design sheet.', hi: 'Tees button, har ek ka apna kirdaar. Taiyaar wala har task ke upar hai: dabao, pakdo, mouse le jao. Phir design sheet se banao.' },
    { h: { en: 'Round button with a plus', hi: 'Plus wala gol button' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`64px\` wide, \`64px\` high, no border, round as a circle, ground \`#16a34a\`, letters \`white\`, font \`400 34px/1 system-ui\`, shadow \`0 12px 24px rgb(22 163 74 / 40%)\`, \`rotate\` changes in \`0.3s\`
- **\`.b:hover\`**: turned by \`90deg\``, hi: `Design sheet:

- **\`.b\`**: \`64px\` chauda, \`64px\` ooncha, bina border, gol, circle jaisa, zameen \`#16a34a\`, akshar \`white\`, font \`400 34px/1 system-ui\`, shadow \`0 12px 24px rgb(22 163 74 / 40%)\`, \`rotate\` \`0.3s\` mein badle
- **\`.b:hover\`**: \`90deg\` ghooma` }, html: '<button class="b" aria-label="Add">+</button>', starter: `.b {

}
.b:hover {

}`, test: 'return sheet(".b {\\n  width: 64px;\\n  height: 64px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #16a34a;\\n  color: white;\\n  font: 400 34px/1 system-ui;\\n  box-shadow: 0 12px 24px rgb(22 163 74 / 40%);\\n  transition: rotate 0.3s;\\n}\\n.b:hover {\\n  rotate: 90deg;\\n}");', solution: `.b {
  width: 64px;
  height: 64px;
  border: 0;
  border-radius: 50%;
  background: #16a34a;
  color: white;
  font: 400 34px/1 system-ui;
  box-shadow: 0 12px 24px rgb(22 163 74 / 40%);
  transition: rotate 0.3s;
}
.b:hover {
  rotate: 90deg;
}`, hint: { en: 'Properties you need: `width`, `height`, `border`, `border-radius`, `background`, `color`, `font`, `box-shadow`, `transition`, `rotate`', hi: 'Ye properties lagengi: `width`, `height`, `border`, `border-radius`, `background`, `color`, `font`, `box-shadow`, `transition`, `rotate`' } } },
    { h: { en: 'Two halves', hi: 'Do hisse' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: its children side by side, itself only as wide as needed, \`1px\` between them, corners \`12px\`, what sticks out is cut off, ground \`#93b4ff\`
- **\`.b button\`**: \`13px 18px\` air inside, no border, ground \`#2251e8\`, letters \`white\`, font \`600 16px system-ui\`
- **\`.b button:hover\`**: ground \`#163bb5\``, hi: `Design sheet:

- **\`.b\`**: bachche saath-saath, khud zaroorat jitna chauda, beech mein \`1px\`, kone \`12px\`, jo bahar nikle wo kata, zameen \`#93b4ff\`
- **\`.b button\`**: andar \`13px 18px\` hawa, bina border, zameen \`#2251e8\`, akshar \`white\`, font \`600 16px system-ui\`
- **\`.b button:hover\`**: zameen \`#163bb5\`` }, html: `<div class="b">
  <button>Save</button>
  <button aria-label="More">▾</button>
</div>`, starter: '', test: 'return sheet(".b {\\n  display: inline-flex;\\n  gap: 1px;\\n  border-radius: 12px;\\n  overflow: hidden;\\n  background: #93b4ff;\\n}\\n.b button {\\n  padding: 13px 18px;\\n  border: 0;\\n  background: #2251e8;\\n  color: white;\\n  font: 600 16px system-ui;\\n}\\n.b button:hover {\\n  background: #163bb5;\\n}");', solution: `.b {
  display: inline-flex;
  gap: 1px;
  border-radius: 12px;
  overflow: hidden;
  background: #93b4ff;
}
.b button {
  padding: 13px 18px;
  border: 0;
  background: #2251e8;
  color: white;
  font: 600 16px system-ui;
}
.b button:hover {
  background: #163bb5;
}`, hint: { en: 'Properties you need: `display`, `gap`, `border-radius`, `overflow`, `background`, `padding`, `border`, `color`, `font`', hi: 'Ye properties lagengi: `display`, `gap`, `border-radius`, `overflow`, `background`, `padding`, `border`, `color`, `font`' } } },
    { h: { en: 'Three in one bar', hi: 'Ek bar mein teen' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: its children side by side, itself only as wide as needed, \`4px\` between them, \`4px\` air inside, corners \`14px\`, ground \`#e8ebf3\`
- **\`.b button\`**: \`10px 18px\` air inside, no border, corners \`10px\`, a see-through ground, letters \`#55607a\`, font \`600 15px system-ui\`
- **\`.b .on\`**: ground \`white\`, letters \`#101828\`, shadow \`0 2px 6px rgb(16 24 40 / 15%)\``, hi: `Design sheet:

- **\`.b\`**: bachche saath-saath, khud zaroorat jitna chauda, beech mein \`4px\`, andar \`4px\` hawa, kone \`14px\`, zameen \`#e8ebf3\`
- **\`.b button\`**: andar \`10px 18px\` hawa, bina border, kone \`10px\`, paardarshi zameen, akshar \`#55607a\`, font \`600 15px system-ui\`
- **\`.b .on\`**: zameen \`white\`, akshar \`#101828\`, shadow \`0 2px 6px rgb(16 24 40 / 15%)\`` }, html: `<div class="b">
  <button class="on">Day</button>
  <button>Week</button>
  <button>Month</button>
</div>`, starter: '', test: 'return sheet(".b {\\n  display: inline-flex;\\n  gap: 4px;\\n  padding: 4px;\\n  border-radius: 14px;\\n  background: #e8ebf3;\\n}\\n.b button {\\n  padding: 10px 18px;\\n  border: 0;\\n  border-radius: 10px;\\n  background: transparent;\\n  color: #55607a;\\n  font: 600 15px system-ui;\\n}\\n.b .on {\\n  background: white;\\n  color: #101828;\\n  box-shadow: 0 2px 6px rgb(16 24 40 / 15%);\\n}");', solution: `.b {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: #e8ebf3;
}
.b button {
  padding: 10px 18px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: #55607a;
  font: 600 15px system-ui;
}
.b .on {
  background: white;
  color: #101828;
  box-shadow: 0 2px 6px rgb(16 24 40 / 15%);
}`, hint: { en: 'Properties you need: `display`, `gap`, `padding`, `border-radius`, `background`, `border`, `color`, `font`, `box-shadow`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `border-radius`, `background`, `border`, `color`, `font`, `box-shadow`' } } },
    { h: { en: 'Loading inside', hi: 'Andar loading' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: its children side by side, itself only as wide as needed, middle from top to bottom, \`10px\` between them, \`14px 24px\` air inside, no border, corners \`12px\`, ground \`#334155\`, letters \`white\`, font \`600 16px system-ui\`
- **\`.b i\`**: \`18px\` wide, \`18px\` high, border \`3px solid rgb(255 255 255 / 30%)\`, colour of the upper line \`white\`, round as a circle, animation \`spin 0.8s linear infinite\`
- \`@keyframes spin\`: \`to\` turned by \`1turn\``, hi: `Design sheet:

- **\`.b\`**: bachche saath-saath, khud zaroorat jitna chauda, upar-neeche se beech mein, beech mein \`10px\`, andar \`14px 24px\` hawa, bina border, kone \`12px\`, zameen \`#334155\`, akshar \`white\`, font \`600 16px system-ui\`
- **\`.b i\`**: \`18px\` chauda, \`18px\` ooncha, border \`3px solid rgb(255 255 255 / 30%)\`, upar ki line ka rang \`white\`, gol, circle jaisa, animation \`spin 0.8s linear infinite\`
- \`@keyframes spin\`: \`to\` \`1turn\` ghooma` }, html: `<button class="b">
  <i>
  </i>Sending</button>`, starter: `.b {

}
.b i {

}
@keyframes spin {
  to {

  }
}`, test: 'return sheet(".b {\\n  display: inline-flex;\\n  align-items: center;\\n  gap: 10px;\\n  padding: 14px 24px;\\n  border: 0;\\n  border-radius: 12px;\\n  background: #334155;\\n  color: white;\\n  font: 600 16px system-ui;\\n}\\n.b i {\\n  width: 18px;\\n  height: 18px;\\n  border: 3px solid rgb(255 255 255 / 30%);\\n  border-top-color: white;\\n  border-radius: 50%;\\n  animation: spin 0.8s linear infinite;\\n}\\n@keyframes spin {\\n  to {\\n    rotate: 1turn;\\n  }\\n}");', solution: `.b {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 24px;
  border: 0;
  border-radius: 12px;
  background: #334155;
  color: white;
  font: 600 16px system-ui;
}
.b i {
  width: 18px;
  height: 18px;
  border: 3px solid rgb(255 255 255 / 30%);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    rotate: 1turn;
  }
}`, hint: { en: 'Properties you need: `display`, `align-items`, `gap`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `width`, `height`, `border-top-color`, `animation`, `rotate`', hi: 'Ye properties lagengi: `display`, `align-items`, `gap`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `width`, `height`, `border-top-color`, `animation`, `rotate`' } } },
    { h: { en: 'A ticket to press', hi: 'Dabane wala ticket' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`16px 40px\` air inside, no border, ground \`#b91c1c\`, letters \`#fff3d6\`, font \`700 18px Georgia, serif\`, mask \`radial-gradient(circle 10px at 0 50%, transparent 98%, black) 0 0 / 51% 100% no-repeat, radial-gradient(circle 10px at 100% 50%, transparent 98%, black) 100% 0 / 51% 100% no-repeat\``, hi: `Design sheet:

- **\`.b\`**: andar \`16px 40px\` hawa, bina border, zameen \`#b91c1c\`, akshar \`#fff3d6\`, font \`700 18px Georgia, serif\`, mask \`radial-gradient(circle 10px at 0 50%, transparent 98%, black) 0 0 / 51% 100% no-repeat, radial-gradient(circle 10px at 100% 50%, transparent 98%, black) 100% 0 / 51% 100% no-repeat\`` }, html: '<button class="b">One seat, please</button>', starter: '', test: 'return sheet(".b {\\n  padding: 16px 40px;\\n  border: 0;\\n  background: #b91c1c;\\n  color: #fff3d6;\\n  font: 700 18px Georgia, serif;\\n  mask: radial-gradient(circle 10px at 0 50%, transparent 98%, black) 0 0 / 51% 100% no-repeat, radial-gradient(circle 10px at 100% 50%, transparent 98%, black) 100% 0 / 51% 100% no-repeat;\\n}");', solution: `.b {
  padding: 16px 40px;
  border: 0;
  background: #b91c1c;
  color: #fff3d6;
  font: 700 18px Georgia, serif;
  mask: radial-gradient(circle 10px at 0 50%, transparent 98%, black) 0 0 / 51% 100% no-repeat, radial-gradient(circle 10px at 100% 50%, transparent 98%, black) 100% 0 / 51% 100% no-repeat;
}`, hint: { en: 'Properties you need: `padding`, `border`, `background`, `color`, `font`, `mask`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`, `font`, `mask`' } } },
    { h: { en: 'Pulse for attention', hi: 'Dhyaan ke liye dhadkan' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`14px 26px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#dc2626\`, letters \`white\`, font \`700 16px system-ui\`, animation \`pulse 1.6s infinite\`
- \`@keyframes pulse\`: \`from\` shadow \`0 0 0 0 rgb(220 38 38 / 60%)\`; \`to\` shadow \`0 0 0 22px rgb(220 38 38 / 0%)\``, hi: `Design sheet:

- **\`.b\`**: andar \`14px 26px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#dc2626\`, akshar \`white\`, font \`700 16px system-ui\`, animation \`pulse 1.6s infinite\`
- \`@keyframes pulse\`: \`from\` shadow \`0 0 0 0 rgb(220 38 38 / 60%)\`; \`to\` shadow \`0 0 0 22px rgb(220 38 38 / 0%)\`` }, html: '<button class="b">Live now</button>', starter: '', test: 'return sheet(".b {\\n  padding: 14px 26px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #dc2626;\\n  color: white;\\n  font: 700 16px system-ui;\\n  animation: pulse 1.6s infinite;\\n}\\n@keyframes pulse {\\n  from {\\n    box-shadow: 0 0 0 0 rgb(220 38 38 / 60%);\\n  }\\n  to {\\n    box-shadow: 0 0 0 22px rgb(220 38 38 / 0%);\\n  }\\n}");', solution: `.b {
  padding: 14px 26px;
  border: 0;
  border-radius: 99px;
  background: #dc2626;
  color: white;
  font: 700 16px system-ui;
  animation: pulse 1.6s infinite;
}
@keyframes pulse {
  from {
    box-shadow: 0 0 0 0 rgb(220 38 38 / 60%);
  }
  to {
    box-shadow: 0 0 0 22px rgb(220 38 38 / 0%);
  }
}`, hint: { en: 'Properties you need: `padding`, `border`, `border-radius`, `background`, `color`, `font`, `animation`, `box-shadow`', hi: 'Ye properties lagengi: `padding`, `border`, `border-radius`, `background`, `color`, `font`, `animation`, `box-shadow`' } } },
    { h: { en: 'Letters slide up', hi: 'Akshar upar khisken' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: stands in the line but has width and height, what sticks out is cut off, \`0 26px\` air inside, corners \`12px\`, ground \`#0369a1\`, letters \`white\`, no underline, font \`600 18px/52px system-ui\`
- **\`.b span\`**: a line of its own (block), the reference for what lies on it, text in the middle, \`translate\` changes in \`0.3s\`
- **\`.b span::after\`**: content \`attr(data-t)\`, lies freely on its parent, \`100%\` from the top, \`0\` from the left, \`0\` from the right
- **\`.b:hover span\`**: moved by \`0 -100%\``, hi: `Design sheet:

- **\`.b\`**: line mein khada, par chaudai-oonchai ke saath, jo bahar nikle wo kata, andar \`0 26px\` hawa, kone \`12px\`, zameen \`#0369a1\`, akshar \`white\`, underline nahi, font \`600 18px/52px system-ui\`
- **\`.b span\`**: apni alag line (block), uske upar wali cheezon ka sandarbh, text beech mein, \`translate\` \`0.3s\` mein badle
- **\`.b span::after\`**: content \`attr(data-t)\`, parent par aazaad, upar se \`100%\`, left se \`0\`, right se \`0\`
- **\`.b:hover span\`**: \`0 -100%\` khiska` }, html: `<a class="b" href="#x">
  <span data-t="Let's go">Are you ready?</span>
</a>`, starter: `.b {

}
.b span {

}
.b span::after {

}
.b:hover span {

}`, test: 'return sheet(".b {\\n  display: inline-block;\\n  overflow: hidden;\\n  padding: 0 26px;\\n  border-radius: 12px;\\n  background: #0369a1;\\n  color: white;\\n  text-decoration: none;\\n  font: 600 18px/52px system-ui;\\n}\\n.b span {\\n  display: block;\\n  position: relative;\\n  text-align: center;\\n  transition: translate 0.3s;\\n}\\n.b span::after {\\n  content: attr(data-t);\\n  position: absolute;\\n  top: 100%;\\n  left: 0;\\n  right: 0;\\n}\\n.b:hover span {\\n  translate: 0 -100%;\\n}");', solution: `.b {
  display: inline-block;
  overflow: hidden;
  padding: 0 26px;
  border-radius: 12px;
  background: #0369a1;
  color: white;
  text-decoration: none;
  font: 600 18px/52px system-ui;
}
.b span {
  display: block;
  position: relative;
  text-align: center;
  transition: translate 0.3s;
}
.b span::after {
  content: attr(data-t);
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
}
.b:hover span {
  translate: 0 -100%;
}`, hint: { en: 'Properties you need: `display`, `overflow`, `padding`, `border-radius`, `background`, `color`, `text-decoration`, `font`, `position`, `text-align`, `transition`, `content`, `top`, `left`, `right`, `translate`', hi: 'Ye properties lagengi: `display`, `overflow`, `padding`, `border-radius`, `background`, `color`, `text-decoration`, `font`, `position`, `text-align`, `transition`, `content`, `top`, `left`, `right`, `translate`' } } },
    { h: { en: 'Paper with a folded corner', hi: 'Mude kone wala kaagaz' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`18px 34px 18px 24px\` air inside, no border, ground \`linear-gradient(225deg, transparent 18px, #fde68a 0)\`, letters \`#713f12\`, font \`600 18px Georgia, serif\``, hi: `Design sheet:

- **\`.b\`**: andar \`18px 34px 18px 24px\` hawa, bina border, zameen \`linear-gradient(225deg, transparent 18px, #fde68a 0)\`, akshar \`#713f12\`, font \`600 18px Georgia, serif\`` }, html: '<button class="b">Take a note</button>', starter: '', test: 'return sheet(".b {\\n  padding: 18px 34px 18px 24px;\\n  border: 0;\\n  background: linear-gradient(225deg, transparent 18px, #fde68a 0);\\n  color: #713f12;\\n  font: 600 18px Georgia, serif;\\n}");', solution: `.b {
  padding: 18px 34px 18px 24px;
  border: 0;
  background: linear-gradient(225deg, transparent 18px, #fde68a 0);
  color: #713f12;
  font: 600 18px Georgia, serif;
}`, hint: { en: 'Properties you need: `padding`, `border`, `background`, `color`, `font`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`, `font`' } } },
    { h: { en: 'Wooden sign', hi: 'Lakdi ka board' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: \`16px 44px 16px 26px\` air inside, no border, ground \`repeating-linear-gradient(2deg, #8b5a2b 0 6px, #7d4f24 6px 12px)\`, letters \`#fff1da\`, font \`700 18px Georgia, serif\`, cut out with \`polygon(0 0, 85% 0, 100% 50%, 85% 100%, 0 100%)\``, hi: `Design sheet:

- **\`.b\`**: andar \`16px 44px 16px 26px\` hawa, bina border, zameen \`repeating-linear-gradient(2deg, #8b5a2b 0 6px, #7d4f24 6px 12px)\`, akshar \`#fff1da\`, font \`700 18px Georgia, serif\`, \`polygon(0 0, 85% 0, 100% 50%, 85% 100%, 0 100%)\` se kata` }, html: '<button class="b">To the garden</button>', starter: '', test: 'return sheet(".b {\\n  padding: 16px 44px 16px 26px;\\n  border: 0;\\n  background: repeating-linear-gradient(2deg, #8b5a2b 0 6px, #7d4f24 6px 12px);\\n  color: #fff1da;\\n  font: 700 18px Georgia, serif;\\n  clip-path: polygon(0 0, 85% 0, 100% 50%, 85% 100%, 0 100%);\\n}");', solution: `.b {
  padding: 16px 44px 16px 26px;
  border: 0;
  background: repeating-linear-gradient(2deg, #8b5a2b 0 6px, #7d4f24 6px 12px);
  color: #fff1da;
  font: 700 18px Georgia, serif;
  clip-path: polygon(0 0, 85% 0, 100% 50%, 85% 100%, 0 100%);
}`, hint: { en: 'Properties you need: `padding`, `border`, `background`, `color`, `font`, `clip-path`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`, `font`, `clip-path`' } } },
    { h: { en: 'Dark pill with a dot', hi: 'Dot wali gehri capsule' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.b\`**: its children side by side, itself only as wide as needed, middle from top to bottom, \`10px\` between them, \`12px 22px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#18181b\`, letters \`#fafafa\`, font \`600 15px system-ui\`
- **\`.b::before\`**: content \`""\`, \`12px\` wide, \`12px\` high, round as a circle, ground \`#ef4444\`, animation \`blink 1s steps(2) infinite\`
- \`@keyframes blink\`: \`50%\` opacity \`0.2\``, hi: `Design sheet:

- **\`.b\`**: bachche saath-saath, khud zaroorat jitna chauda, upar-neeche se beech mein, beech mein \`10px\`, andar \`12px 22px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#18181b\`, akshar \`#fafafa\`, font \`600 15px system-ui\`
- **\`.b::before\`**: content \`""\`, \`12px\` chauda, \`12px\` ooncha, gol, circle jaisa, zameen \`#ef4444\`, animation \`blink 1s steps(2) infinite\`
- \`@keyframes blink\`: \`50%\` opacity \`0.2\`` }, html: '<button class="b">Recording</button>', starter: `.b {

}
.b::before {

}
@keyframes blink {
  50% {

  }
}`, test: 'return sheet(".b {\\n  display: inline-flex;\\n  align-items: center;\\n  gap: 10px;\\n  padding: 12px 22px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #18181b;\\n  color: #fafafa;\\n  font: 600 15px system-ui;\\n}\\n.b::before {\\n  content: \\"\\";\\n  width: 12px;\\n  height: 12px;\\n  border-radius: 50%;\\n  background: #ef4444;\\n  animation: blink 1s steps(2) infinite;\\n}\\n@keyframes blink {\\n  50% {\\n    opacity: 0.2;\\n  }\\n}");', solution: `.b {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 22px;
  border: 0;
  border-radius: 99px;
  background: #18181b;
  color: #fafafa;
  font: 600 15px system-ui;
}
.b::before {
  content: "";
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #ef4444;
  animation: blink 1s steps(2) infinite;
}
@keyframes blink {
  50% {
    opacity: 0.2;
  }
}`, hint: { en: 'Properties you need: `display`, `align-items`, `gap`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `content`, `width`, `height`, `animation`, `opacity`', hi: 'Ye properties lagengi: `display`, `align-items`, `gap`, `padding`, `border`, `border-radius`, `background`, `color`, `font`, `content`, `width`, `height`, `animation`, `opacity`' } } },
  ],
};
