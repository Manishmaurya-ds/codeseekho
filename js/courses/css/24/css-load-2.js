export default {
  id: 'css-load-2',
  title: { en: 'Loaders 2', hi: 'Loaders 2' },
  blocks: [
    { en: 'Waiting is shorter when something nice moves. Every loader is one or a few boxes and one `@keyframes`.', hi: 'Kuch sundar hilta rahe to intezaar chhota lagta hai. Har loader ek ya kuch box aur ek `@keyframes` hai.' },
    { h: { en: 'Writing dots in a chat', hi: 'Chat mein likhne ke dots' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: its children side by side, itself only as wide as needed, \`6px\` between them, \`16px 20px\` air inside, corners \`20px 20px 20px 4px\`, ground \`#e9edf5\`
- **\`.l i\`**: \`9px\` wide, \`9px\` high, round as a circle, ground \`#7b879d\`, animation \`a 1s ease-in-out infinite\`
- **\`.l i:nth-child(2)\`**: the animation waits \`0.15s\`
- **\`.l i:nth-child(3)\`**: the animation waits \`0.3s\`
- \`@keyframes a\`: \`50%\` moved by \`0 -6px\``, hi: `Design sheet:

- **\`.l\`**: bachche saath-saath, khud zaroorat jitna chauda, beech mein \`6px\`, andar \`16px 20px\` hawa, kone \`20px 20px 20px 4px\`, zameen \`#e9edf5\`
- **\`.l i\`**: \`9px\` chauda, \`9px\` ooncha, gol, circle jaisa, zameen \`#7b879d\`, animation \`a 1s ease-in-out infinite\`
- **\`.l i:nth-child(2)\`**: animation \`0.15s\` ruke
- **\`.l i:nth-child(3)\`**: animation \`0.3s\` ruke
- \`@keyframes a\`: \`50%\` \`0 -6px\` khiska` }, html: `<div class="l">
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
</div>`, starter: `.l {

}
.l i {

}
.l i:nth-child(2) {

}
.l i:nth-child(3) {

}
@keyframes a {
  50% {

  }
}`, test: 'return sheet(".l {\\n  display: inline-flex;\\n  gap: 6px;\\n  padding: 16px 20px;\\n  border-radius: 20px 20px 20px 4px;\\n  background: #e9edf5;\\n}\\n.l i {\\n  width: 9px;\\n  height: 9px;\\n  border-radius: 50%;\\n  background: #7b879d;\\n  animation: a 1s ease-in-out infinite;\\n}\\n.l i:nth-child(2) {\\n  animation-delay: 0.15s;\\n}\\n.l i:nth-child(3) {\\n  animation-delay: 0.3s;\\n}\\n@keyframes a {\\n  50% {\\n    translate: 0 -6px;\\n  }\\n}");', solution: `.l {
  display: inline-flex;
  gap: 6px;
  padding: 16px 20px;
  border-radius: 20px 20px 20px 4px;
  background: #e9edf5;
}
.l i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #7b879d;
  animation: a 1s ease-in-out infinite;
}
.l i:nth-child(2) {
  animation-delay: 0.15s;
}
.l i:nth-child(3) {
  animation-delay: 0.3s;
}
@keyframes a {
  50% {
    translate: 0 -6px;
  }
}`, hint: { en: 'Properties you need: `display`, `gap`, `padding`, `border-radius`, `background`, `width`, `height`, `animation`, `animation-delay`, `translate`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `border-radius`, `background`, `width`, `height`, `animation`, `animation-delay`, `translate`' } } },
    { h: { en: 'Nine squares wave', hi: 'Nau chaukor ki lehar' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: a grid, columns \`repeat(3, 18px)\`, \`5px\` between them
- **\`.l i\`**: \`18px\` high, corners \`4px\`, ground \`#e11d48\`, animation \`a 1.3s infinite\`
- **\`.l i:nth-child(3n + 2)\`**: the animation waits \`0.15s\`
- **\`.l i:nth-child(3n)\`**: the animation waits \`0.3s\`
- \`@keyframes a\`: \`0%, 70%, 100%\` size times \`1\`; \`35%\` size times \`0.2\``, hi: `Design sheet:

- **\`.l\`**: ek grid, column \`repeat(3, 18px)\`, beech mein \`5px\`
- **\`.l i\`**: \`18px\` ooncha, kone \`4px\`, zameen \`#e11d48\`, animation \`a 1.3s infinite\`
- **\`.l i:nth-child(3n + 2)\`**: animation \`0.15s\` ruke
- **\`.l i:nth-child(3n)\`**: animation \`0.3s\` ruke
- \`@keyframes a\`: \`0%, 70%, 100%\` size \`1\` guna; \`35%\` size \`0.2\` guna` }, html: `<div class="l">
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".l {\\n  display: grid;\\n  grid-template-columns: repeat(3, 18px);\\n  gap: 5px;\\n}\\n.l i {\\n  height: 18px;\\n  border-radius: 4px;\\n  background: #e11d48;\\n  animation: a 1.3s infinite;\\n}\\n.l i:nth-child(3n + 2) {\\n  animation-delay: 0.15s;\\n}\\n.l i:nth-child(3n) {\\n  animation-delay: 0.3s;\\n}\\n@keyframes a {\\n  0%, 70%, 100% {\\n    scale: 1;\\n  }\\n  35% {\\n    scale: 0.2;\\n  }\\n}");', solution: `.l {
  display: grid;
  grid-template-columns: repeat(3, 18px);
  gap: 5px;
}
.l i {
  height: 18px;
  border-radius: 4px;
  background: #e11d48;
  animation: a 1.3s infinite;
}
.l i:nth-child(3n + 2) {
  animation-delay: 0.15s;
}
.l i:nth-child(3n) {
  animation-delay: 0.3s;
}
@keyframes a {
  0%, 70%, 100% {
    scale: 1;
  }
  35% {
    scale: 0.2;
  }
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `gap`, `height`, `border-radius`, `background`, `animation`, `animation-delay`, `scale`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `height`, `border-radius`, `background`, `animation`, `animation-delay`, `scale`' } } },
    { h: { en: 'Hourglass', hi: 'Ret ghadi' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: \`52px\` wide, \`70px\` high, ground \`linear-gradient(#b45309, #f59e0b 50%, #b45309)\`, cut out with \`polygon(0 0, 100% 0, 50% 50%, 100% 100%, 0 100%, 50% 50%)\`, animation \`a 2.4s ease-in-out infinite\`
- \`@keyframes a\`: \`60%, 100%\` turned by \`180deg\``, hi: `Design sheet:

- **\`.l\`**: \`52px\` chauda, \`70px\` ooncha, zameen \`linear-gradient(#b45309, #f59e0b 50%, #b45309)\`, \`polygon(0 0, 100% 0, 50% 50%, 100% 100%, 0 100%, 50% 50%)\` se kata, animation \`a 2.4s ease-in-out infinite\`
- \`@keyframes a\`: \`60%, 100%\` \`180deg\` ghooma` }, html: `<div class="l">
</div>`, starter: '', test: 'return sheet(".l {\\n  width: 52px;\\n  height: 70px;\\n  background: linear-gradient(#b45309, #f59e0b 50%, #b45309);\\n  clip-path: polygon(0 0, 100% 0, 50% 50%, 100% 100%, 0 100%, 50% 50%);\\n  animation: a 2.4s ease-in-out infinite;\\n}\\n@keyframes a {\\n  60%, 100% {\\n    rotate: 180deg;\\n  }\\n}");', solution: `.l {
  width: 52px;
  height: 70px;
  background: linear-gradient(#b45309, #f59e0b 50%, #b45309);
  clip-path: polygon(0 0, 100% 0, 50% 50%, 100% 100%, 0 100%, 50% 50%);
  animation: a 2.4s ease-in-out infinite;
}
@keyframes a {
  60%, 100% {
    rotate: 180deg;
  }
}`, hint: { en: 'Properties you need: `width`, `height`, `background`, `clip-path`, `animation`, `rotate`', hi: 'Ye properties lagengi: `width`, `height`, `background`, `clip-path`, `animation`, `rotate`' } } },
    { h: { en: 'Grey bones of a page', hi: 'Page ke grey dhaanche' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: a grid, columns \`64px 1fr\`, \`10px 14px\` between them, at most \`300px\` wide
- **\`.l i, .l p\`**: no margin, \`14px\` high, corners \`7px\`, ground \`linear-gradient(90deg, #e5e7eb 25%, #f8fafc 50%, #e5e7eb 75%) 0 0 / 300% 100%\`, animation \`a 1.5s linear infinite\`
- **\`.l i\`**: two rows high, \`64px\` high, round as a circle
- \`@keyframes a\`: \`from\` the pattern starts at \`100% 0\`; \`to\` the pattern starts at \`0 0\``, hi: `Design sheet:

- **\`.l\`**: ek grid, column \`64px 1fr\`, beech mein \`10px 14px\`, zyada se zyada \`300px\` chauda
- **\`.l i, .l p\`**: bina margin, \`14px\` ooncha, kone \`7px\`, zameen \`linear-gradient(90deg, #e5e7eb 25%, #f8fafc 50%, #e5e7eb 75%) 0 0 / 300% 100%\`, animation \`a 1.5s linear infinite\`
- **\`.l i\`**: do row ooncha, \`64px\` ooncha, gol, circle jaisa
- \`@keyframes a\`: \`from\` pattern \`100% 0\` se shuru; \`to\` pattern \`0 0\` se shuru` }, html: `<div class="l">
  <i>
  </i>
  <p>
  </p>
  <p>
  </p>
</div>`, starter: `.l {

}
.l i, .l p {

}
.l i {

}
@keyframes a {
  from {

  }
  to {

  }
}`, test: 'return sheet(".l {\\n  display: grid;\\n  grid-template-columns: 64px 1fr;\\n  gap: 10px 14px;\\n  max-width: 300px;\\n}\\n.l i, .l p {\\n  margin: 0;\\n  height: 14px;\\n  border-radius: 7px;\\n  background: linear-gradient(90deg, #e5e7eb 25%, #f8fafc 50%, #e5e7eb 75%) 0 0 / 300% 100%;\\n  animation: a 1.5s linear infinite;\\n}\\n.l i {\\n  grid-row: span 2;\\n  height: 64px;\\n  border-radius: 50%;\\n}\\n@keyframes a {\\n  from {\\n    background-position: 100% 0;\\n  }\\n  to {\\n    background-position: 0 0;\\n  }\\n}");', solution: `.l {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 10px 14px;
  max-width: 300px;
}
.l i, .l p {
  margin: 0;
  height: 14px;
  border-radius: 7px;
  background: linear-gradient(90deg, #e5e7eb 25%, #f8fafc 50%, #e5e7eb 75%) 0 0 / 300% 100%;
  animation: a 1.5s linear infinite;
}
.l i {
  grid-row: span 2;
  height: 64px;
  border-radius: 50%;
}
@keyframes a {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0 0;
  }
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `gap`, `max-width`, `margin`, `height`, `border-radius`, `background`, `animation`, `grid-row`, `background-position`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `gap`, `max-width`, `margin`, `height`, `border-radius`, `background`, `animation`, `grid-row`, `background-position`' } } },
    { h: { en: 'Sun and planet', hi: 'Sooraj aur grah' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: the reference for what lies on it, \`110px\` wide, \`110px\` high, round as a circle, ground \`radial-gradient(#fbbf24 0 22px, transparent 23px), #111827\`
- **\`.l i\`**: lies freely on its parent, distance to the edges \`8px\`, border \`1px dashed #475569\`, round as a circle, animation \`a 3s linear infinite\`
- **\`.l i::after\`**: content \`""\`, lies freely on its parent, \`-8px\` from the top, \`50%\` from the left, \`16px\` wide, \`16px\` high, \`-8px\` distance on the left, round as a circle, ground \`#38bdf8\`
- \`@keyframes a\`: \`to\` turned by \`1turn\``, hi: `Design sheet:

- **\`.l\`**: uske upar wali cheezon ka sandarbh, \`110px\` chauda, \`110px\` ooncha, gol, circle jaisa, zameen \`radial-gradient(#fbbf24 0 22px, transparent 23px), #111827\`
- **\`.l i\`**: parent par aazaad, kinaron se \`8px\`, border \`1px dashed #475569\`, gol, circle jaisa, animation \`a 3s linear infinite\`
- **\`.l i::after\`**: content \`""\`, parent par aazaad, upar se \`-8px\`, left se \`50%\`, \`16px\` chauda, \`16px\` ooncha, left mein \`-8px\` doori, gol, circle jaisa, zameen \`#38bdf8\`
- \`@keyframes a\`: \`to\` \`1turn\` ghooma` }, html: `<div class="l">
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".l {\\n  position: relative;\\n  width: 110px;\\n  height: 110px;\\n  border-radius: 50%;\\n  background: radial-gradient(#fbbf24 0 22px, transparent 23px), #111827;\\n}\\n.l i {\\n  position: absolute;\\n  inset: 8px;\\n  border: 1px dashed #475569;\\n  border-radius: 50%;\\n  animation: a 3s linear infinite;\\n}\\n.l i::after {\\n  content: \\"\\";\\n  position: absolute;\\n  top: -8px;\\n  left: 50%;\\n  width: 16px;\\n  height: 16px;\\n  margin-left: -8px;\\n  border-radius: 50%;\\n  background: #38bdf8;\\n}\\n@keyframes a {\\n  to {\\n    rotate: 1turn;\\n  }\\n}");', solution: `.l {
  position: relative;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: radial-gradient(#fbbf24 0 22px, transparent 23px), #111827;
}
.l i {
  position: absolute;
  inset: 8px;
  border: 1px dashed #475569;
  border-radius: 50%;
  animation: a 3s linear infinite;
}
.l i::after {
  content: "";
  position: absolute;
  top: -8px;
  left: 50%;
  width: 16px;
  height: 16px;
  margin-left: -8px;
  border-radius: 50%;
  background: #38bdf8;
}
@keyframes a {
  to {
    rotate: 1turn;
  }
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `border-radius`, `background`, `inset`, `border`, `animation`, `content`, `top`, `left`, `margin-left`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `border-radius`, `background`, `inset`, `border`, `animation`, `content`, `top`, `left`, `margin-left`, `rotate`' } } },
    { h: { en: 'Percent ring', hi: 'Percent ring' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: a grid, everything in the middle of its cell, both ways, \`120px\` wide, \`120px\` high, round as a circle, ground \`radial-gradient(white 60%, transparent 62%), conic-gradient(#16a34a calc(var(--v) * 1%), #dcfce7 0)\`, letters \`#14532d\`, font \`800 26px system-ui\``, hi: `Design sheet:

- **\`.l\`**: ek grid, sab apne cell ke beech, dono taraf se, \`120px\` chauda, \`120px\` ooncha, gol, circle jaisa, zameen \`radial-gradient(white 60%, transparent 62%), conic-gradient(#16a34a calc(var(--v) * 1%), #dcfce7 0)\`, akshar \`#14532d\`, font \`800 26px system-ui\`` }, html: '<div class="l" style="--v: 72">72%</div>', starter: '', test: 'return sheet(".l {\\n  display: grid;\\n  place-items: center;\\n  width: 120px;\\n  height: 120px;\\n  border-radius: 50%;\\n  background: radial-gradient(white 60%, transparent 62%), conic-gradient(#16a34a calc(var(--v) * 1%), #dcfce7 0);\\n  color: #14532d;\\n  font: 800 26px system-ui;\\n}");', solution: `.l {
  display: grid;
  place-items: center;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: radial-gradient(white 60%, transparent 62%), conic-gradient(#16a34a calc(var(--v) * 1%), #dcfce7 0);
  color: #14532d;
  font: 800 26px system-ui;
}`, hint: { en: 'Properties you need: `display`, `place-items`, `width`, `height`, `border-radius`, `background`, `color`, `font`', hi: 'Ye properties lagengi: `display`, `place-items`, `width`, `height`, `border-radius`, `background`, `color`, `font`' } } },
    { h: { en: 'Paper plane flies', hi: 'Kaagaz ka jahaaz' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: what sticks out is cut off, \`240px\` wide, \`16px 0\` air inside, corners \`14px\`, ground \`linear-gradient(#bae6fd, #e0f2fe)\`
- **\`.l b\`**: a line of its own (block), \`40px\` wide, letters \`#0c4a6e\`, letters \`34px\` big, line height \`1\`, animation \`a 2.2s linear infinite\`
- \`@keyframes a\`: \`from\` moved by \`-40px 6px\`; \`50%\` moved by \`100px -4px\`; \`to\` moved by \`240px 6px\``, hi: `Design sheet:

- **\`.l\`**: jo bahar nikle wo kata, \`240px\` chauda, andar \`16px 0\` hawa, kone \`14px\`, zameen \`linear-gradient(#bae6fd, #e0f2fe)\`
- **\`.l b\`**: apni alag line (block), \`40px\` chauda, akshar \`#0c4a6e\`, akshar \`34px\` bade, line height \`1\`, animation \`a 2.2s linear infinite\`
- \`@keyframes a\`: \`from\` \`-40px 6px\` khiska; \`50%\` \`100px -4px\` khiska; \`to\` \`240px 6px\` khiska` }, html: `<div class="l">
  <b>✈</b>
</div>`, starter: `.l {

}
.l b {

}
@keyframes a {
  from {

  }
  50% {

  }
  to {

  }
}`, test: 'return sheet(".l {\\n  overflow: hidden;\\n  width: 240px;\\n  padding: 16px 0;\\n  border-radius: 14px;\\n  background: linear-gradient(#bae6fd, #e0f2fe);\\n}\\n.l b {\\n  display: block;\\n  width: 40px;\\n  color: #0c4a6e;\\n  font-size: 34px;\\n  line-height: 1;\\n  animation: a 2.2s linear infinite;\\n}\\n@keyframes a {\\n  from {\\n    translate: -40px 6px;\\n  }\\n  50% {\\n    translate: 100px -4px;\\n  }\\n  to {\\n    translate: 240px 6px;\\n  }\\n}");', solution: `.l {
  overflow: hidden;
  width: 240px;
  padding: 16px 0;
  border-radius: 14px;
  background: linear-gradient(#bae6fd, #e0f2fe);
}
.l b {
  display: block;
  width: 40px;
  color: #0c4a6e;
  font-size: 34px;
  line-height: 1;
  animation: a 2.2s linear infinite;
}
@keyframes a {
  from {
    translate: -40px 6px;
  }
  50% {
    translate: 100px -4px;
  }
  to {
    translate: 240px 6px;
  }
}`, hint: { en: 'Properties you need: `overflow`, `width`, `padding`, `border-radius`, `background`, `display`, `color`, `font-size`, `line-height`, `animation`, `translate`', hi: 'Ye properties lagengi: `overflow`, `width`, `padding`, `border-radius`, `background`, `display`, `color`, `font-size`, `line-height`, `animation`, `translate`' } } },
    { h: { en: 'Heart beat', hi: 'Dil ki dhadkan' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: \`fit-content\` wide, letters \`#dc2626\`, letters \`80px\` big, line height \`1\`, animation \`a 1.1s infinite\`
- \`@keyframes a\`: \`0%, 40%, 100%\` size times \`1\`; \`20%\` size times \`1.2\`; \`60%\` size times \`1.12\``, hi: `Design sheet:

- **\`.l\`**: \`fit-content\` chauda, akshar \`#dc2626\`, akshar \`80px\` bade, line height \`1\`, animation \`a 1.1s infinite\`
- \`@keyframes a\`: \`0%, 40%, 100%\` size \`1\` guna; \`20%\` size \`1.2\` guna; \`60%\` size \`1.12\` guna` }, html: '<div class="l">♥</div>', starter: '', test: 'return sheet(".l {\\n  width: fit-content;\\n  color: #dc2626;\\n  font-size: 80px;\\n  line-height: 1;\\n  animation: a 1.1s infinite;\\n}\\n@keyframes a {\\n  0%, 40%, 100% {\\n    scale: 1;\\n  }\\n  20% {\\n    scale: 1.2;\\n  }\\n  60% {\\n    scale: 1.12;\\n  }\\n}");', solution: `.l {
  width: fit-content;
  color: #dc2626;
  font-size: 80px;
  line-height: 1;
  animation: a 1.1s infinite;
}
@keyframes a {
  0%, 40%, 100% {
    scale: 1;
  }
  20% {
    scale: 1.2;
  }
  60% {
    scale: 1.12;
  }
}`, hint: { en: 'Properties you need: `width`, `color`, `font-size`, `line-height`, `animation`, `scale`', hi: 'Ye properties lagengi: `width`, `color`, `font-size`, `line-height`, `animation`, `scale`' } } },
    { h: { en: 'Letters of patience', hi: 'Sabr ke akshar' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: its children side by side, \`4px\` between them, letters \`#4338ca\`, font \`900 44px/1 system-ui\`
- **\`.l b\`**: animation \`a 1.2s ease-in-out infinite\`
- **\`.l b:nth-child(2)\`**: the animation waits \`0.1s\`
- **\`.l b:nth-child(3)\`**: the animation waits \`0.2s\`
- **\`.l b:nth-child(4)\`**: the animation waits \`0.3s\`
- \`@keyframes a\`: \`30%\` moved by \`0 -16px\`, letters \`#ec4899\``, hi: `Design sheet:

- **\`.l\`**: bachche saath-saath, beech mein \`4px\`, akshar \`#4338ca\`, font \`900 44px/1 system-ui\`
- **\`.l b\`**: animation \`a 1.2s ease-in-out infinite\`
- **\`.l b:nth-child(2)\`**: animation \`0.1s\` ruke
- **\`.l b:nth-child(3)\`**: animation \`0.2s\` ruke
- **\`.l b:nth-child(4)\`**: animation \`0.3s\` ruke
- \`@keyframes a\`: \`30%\` \`0 -16px\` khiska, akshar \`#ec4899\`` }, html: `<div class="l">
  <b>w</b>
  <b>a</b>
  <b>i</b>
  <b>t</b>
</div>`, starter: '', test: 'return sheet(".l {\\n  display: flex;\\n  gap: 4px;\\n  color: #4338ca;\\n  font: 900 44px/1 system-ui;\\n}\\n.l b {\\n  animation: a 1.2s ease-in-out infinite;\\n}\\n.l b:nth-child(2) {\\n  animation-delay: 0.1s;\\n}\\n.l b:nth-child(3) {\\n  animation-delay: 0.2s;\\n}\\n.l b:nth-child(4) {\\n  animation-delay: 0.3s;\\n}\\n@keyframes a {\\n  30% {\\n    translate: 0 -16px;\\n    color: #ec4899;\\n  }\\n}");', solution: `.l {
  display: flex;
  gap: 4px;
  color: #4338ca;
  font: 900 44px/1 system-ui;
}
.l b {
  animation: a 1.2s ease-in-out infinite;
}
.l b:nth-child(2) {
  animation-delay: 0.1s;
}
.l b:nth-child(3) {
  animation-delay: 0.2s;
}
.l b:nth-child(4) {
  animation-delay: 0.3s;
}
@keyframes a {
  30% {
    translate: 0 -16px;
    color: #ec4899;
  }
}`, hint: { en: 'Properties you need: `display`, `gap`, `color`, `font`, `animation`, `animation-delay`, `translate`', hi: 'Ye properties lagengi: `display`, `gap`, `color`, `font`, `animation`, `animation-delay`, `translate`' } } },
    { h: { en: 'Battery', hi: 'Battery' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: the reference for what lies on it, \`100px\` wide, \`48px\` high, \`5px\` air inside, border \`4px solid #1f2937\`, corners \`10px\`, padding and border count into the width
- **\`.l::before\`**: content \`""\`, a line of its own (block), \`100%\` high, corners \`4px\`, ground \`#22c55e\`, the nail for turning at \`left\`, animation \`a 2s steps(4) infinite\`
- **\`.l::after\`**: content \`""\`, lies freely on its parent, \`12px\` from the top, \`-12px\` from the right, \`7px\` wide, \`16px\` high, corners \`0 4px 4px 0\`, ground \`#1f2937\`
- \`@keyframes a\`: \`from\` size times \`0 1\``, hi: `Design sheet:

- **\`.l\`**: uske upar wali cheezon ka sandarbh, \`100px\` chauda, \`48px\` ooncha, andar \`5px\` hawa, border \`4px solid #1f2937\`, kone \`10px\`, padding aur border chaudai mein gine
- **\`.l::before\`**: content \`""\`, apni alag line (block), \`100%\` ooncha, kone \`4px\`, zameen \`#22c55e\`, ghoomne ki keel \`left\` par, animation \`a 2s steps(4) infinite\`
- **\`.l::after\`**: content \`""\`, parent par aazaad, upar se \`12px\`, right se \`-12px\`, \`7px\` chauda, \`16px\` ooncha, kone \`0 4px 4px 0\`, zameen \`#1f2937\`
- \`@keyframes a\`: \`from\` size \`0 1\` guna` }, html: `<div class="l">
</div>`, starter: `.l {

}
.l::before {

}
.l::after {

}
@keyframes a {
  from {

  }
}`, test: 'return sheet(".l {\\n  position: relative;\\n  width: 100px;\\n  height: 48px;\\n  padding: 5px;\\n  border: 4px solid #1f2937;\\n  border-radius: 10px;\\n  box-sizing: border-box;\\n}\\n.l::before {\\n  content: \\"\\";\\n  display: block;\\n  height: 100%;\\n  border-radius: 4px;\\n  background: #22c55e;\\n  transform-origin: left;\\n  animation: a 2s steps(4) infinite;\\n}\\n.l::after {\\n  content: \\"\\";\\n  position: absolute;\\n  top: 12px;\\n  right: -12px;\\n  width: 7px;\\n  height: 16px;\\n  border-radius: 0 4px 4px 0;\\n  background: #1f2937;\\n}\\n@keyframes a {\\n  from {\\n    scale: 0 1;\\n  }\\n}");', solution: `.l {
  position: relative;
  width: 100px;
  height: 48px;
  padding: 5px;
  border: 4px solid #1f2937;
  border-radius: 10px;
  box-sizing: border-box;
}
.l::before {
  content: "";
  display: block;
  height: 100%;
  border-radius: 4px;
  background: #22c55e;
  transform-origin: left;
  animation: a 2s steps(4) infinite;
}
.l::after {
  content: "";
  position: absolute;
  top: 12px;
  right: -12px;
  width: 7px;
  height: 16px;
  border-radius: 0 4px 4px 0;
  background: #1f2937;
}
@keyframes a {
  from {
    scale: 0 1;
  }
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `padding`, `border`, `border-radius`, `box-sizing`, `content`, `display`, `background`, `transform-origin`, `animation`, `top`, `right`, `scale`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `padding`, `border`, `border-radius`, `box-sizing`, `content`, `display`, `background`, `transform-origin`, `animation`, `top`, `right`, `scale`' } } },
  ],
};
