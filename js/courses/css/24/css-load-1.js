export default {
  id: 'css-load-1',
  title: { en: 'Loaders 1', hi: 'Loaders 1' },
  blocks: [
    { en: 'Waiting is shorter when something nice moves. Every loader is one or a few boxes and one `@keyframes`.', hi: 'Kuch sundar hilta rahe to intezaar chhota lagta hai. Har loader ek ya kuch box aur ek `@keyframes` hai.' },
    { h: { en: 'The classic ring', hi: 'Classic ring' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: \`54px\` wide, \`54px\` high, border \`6px solid #e2e8f0\`, colour of the upper line \`#2563eb\`, round as a circle, animation \`a 0.9s linear infinite\`
- \`@keyframes a\`: \`to\` turned by \`1turn\``, hi: `Design sheet:

- **\`.l\`**: \`54px\` chauda, \`54px\` ooncha, border \`6px solid #e2e8f0\`, upar ki line ka rang \`#2563eb\`, gol, circle jaisa, animation \`a 0.9s linear infinite\`
- \`@keyframes a\`: \`to\` \`1turn\` ghooma` }, html: `<div class="l">
</div>`, starter: `.l {

}
@keyframes a {
  to {

  }
}`, test: 'return sheet(".l {\\n  width: 54px;\\n  height: 54px;\\n  border: 6px solid #e2e8f0;\\n  border-top-color: #2563eb;\\n  border-radius: 50%;\\n  animation: a 0.9s linear infinite;\\n}\\n@keyframes a {\\n  to {\\n    rotate: 1turn;\\n  }\\n}");', solution: `.l {
  width: 54px;
  height: 54px;
  border: 6px solid #e2e8f0;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: a 0.9s linear infinite;
}
@keyframes a {
  to {
    rotate: 1turn;
  }
}`, hint: { en: 'Properties you need: `width`, `height`, `border`, `border-top-color`, `border-radius`, `animation`, `rotate`', hi: 'Ye properties lagengi: `width`, `height`, `border`, `border-top-color`, `border-radius`, `animation`, `rotate`' } } },
    { h: { en: 'Two rings against each other', hi: 'Ulte ghoomte do ring' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: the reference for what lies on it, \`70px\` wide, \`70px\` high, border \`5px solid transparent\`, colour of the upper line \`#db2777\`, round as a circle, animation \`a 1.2s linear infinite\`
- **\`.l::after\`**: content \`""\`, lies freely on its parent, distance to the edges \`7px\`, border \`5px solid transparent\`, colour of the upper line \`#0ea5e9\`, round as a circle, animation \`a 0.6s linear infinite reverse\`
- \`@keyframes a\`: \`to\` turned by \`1turn\``, hi: `Design sheet:

- **\`.l\`**: uske upar wali cheezon ka sandarbh, \`70px\` chauda, \`70px\` ooncha, border \`5px solid transparent\`, upar ki line ka rang \`#db2777\`, gol, circle jaisa, animation \`a 1.2s linear infinite\`
- **\`.l::after\`**: content \`""\`, parent par aazaad, kinaron se \`7px\`, border \`5px solid transparent\`, upar ki line ka rang \`#0ea5e9\`, gol, circle jaisa, animation \`a 0.6s linear infinite reverse\`
- \`@keyframes a\`: \`to\` \`1turn\` ghooma` }, html: `<div class="l">
</div>`, starter: '', test: 'return sheet(".l {\\n  position: relative;\\n  width: 70px;\\n  height: 70px;\\n  border: 5px solid transparent;\\n  border-top-color: #db2777;\\n  border-radius: 50%;\\n  animation: a 1.2s linear infinite;\\n}\\n.l::after {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: 7px;\\n  border: 5px solid transparent;\\n  border-top-color: #0ea5e9;\\n  border-radius: 50%;\\n  animation: a 0.6s linear infinite reverse;\\n}\\n@keyframes a {\\n  to {\\n    rotate: 1turn;\\n  }\\n}");', solution: `.l {
  position: relative;
  width: 70px;
  height: 70px;
  border: 5px solid transparent;
  border-top-color: #db2777;
  border-radius: 50%;
  animation: a 1.2s linear infinite;
}
.l::after {
  content: "";
  position: absolute;
  inset: 7px;
  border: 5px solid transparent;
  border-top-color: #0ea5e9;
  border-radius: 50%;
  animation: a 0.6s linear infinite reverse;
}
@keyframes a {
  to {
    rotate: 1turn;
  }
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `border`, `border-top-color`, `border-radius`, `animation`, `content`, `inset`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `border`, `border-top-color`, `border-radius`, `animation`, `content`, `inset`, `rotate`' } } },
    { h: { en: 'Bars of music', hi: 'Music ke bars' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: its children side by side, middle from top to bottom, \`6px\` between them, \`60px\` high
- **\`.l i\`**: \`9px\` wide, \`100%\` high, corners \`5px\`, ground \`#7c3aed\`, animation \`a 0.9s ease-in-out infinite alternate\`
- **\`.l i:nth-child(2)\`**: the animation waits \`0.2s\`
- **\`.l i:nth-child(3)\`**: the animation waits \`0.4s\`
- **\`.l i:nth-child(4)\`**: the animation waits \`0.6s\`
- \`@keyframes a\`: \`to\` size times \`1 0.25\``, hi: `Design sheet:

- **\`.l\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`6px\`, \`60px\` ooncha
- **\`.l i\`**: \`9px\` chauda, \`100%\` ooncha, kone \`5px\`, zameen \`#7c3aed\`, animation \`a 0.9s ease-in-out infinite alternate\`
- **\`.l i:nth-child(2)\`**: animation \`0.2s\` ruke
- **\`.l i:nth-child(3)\`**: animation \`0.4s\` ruke
- **\`.l i:nth-child(4)\`**: animation \`0.6s\` ruke
- \`@keyframes a\`: \`to\` size \`1 0.25\` guna` }, html: `<div class="l">
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".l {\\n  display: flex;\\n  align-items: center;\\n  gap: 6px;\\n  height: 60px;\\n}\\n.l i {\\n  width: 9px;\\n  height: 100%;\\n  border-radius: 5px;\\n  background: #7c3aed;\\n  animation: a 0.9s ease-in-out infinite alternate;\\n}\\n.l i:nth-child(2) {\\n  animation-delay: 0.2s;\\n}\\n.l i:nth-child(3) {\\n  animation-delay: 0.4s;\\n}\\n.l i:nth-child(4) {\\n  animation-delay: 0.6s;\\n}\\n@keyframes a {\\n  to {\\n    scale: 1 0.25;\\n  }\\n}");', solution: `.l {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 60px;
}
.l i {
  width: 9px;
  height: 100%;
  border-radius: 5px;
  background: #7c3aed;
  animation: a 0.9s ease-in-out infinite alternate;
}
.l i:nth-child(2) {
  animation-delay: 0.2s;
}
.l i:nth-child(3) {
  animation-delay: 0.4s;
}
.l i:nth-child(4) {
  animation-delay: 0.6s;
}
@keyframes a {
  to {
    scale: 1 0.25;
  }
}`, hint: { en: 'Properties you need: `display`, `align-items`, `gap`, `height`, `width`, `border-radius`, `background`, `animation`, `animation-delay`, `scale`', hi: 'Ye properties lagengi: `display`, `align-items`, `gap`, `height`, `width`, `border-radius`, `background`, `animation`, `animation-delay`, `scale`' } } },
    { h: { en: 'Ball that jumps', hi: 'Kudti ball' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: \`38px\` wide, \`38px\` high, \`70px\` distance above, round as a circle, ground \`radial-gradient(circle at 35% 30%, #fdba74, #ea580c)\`, animation \`a 0.5s cubic-bezier(0.2, 0.6, 0.4, 1) infinite alternate\`
- \`@keyframes a\`: \`to\` moved by \`0 -60px\``, hi: `Design sheet:

- **\`.l\`**: \`38px\` chauda, \`38px\` ooncha, upar \`70px\` doori, gol, circle jaisa, zameen \`radial-gradient(circle at 35% 30%, #fdba74, #ea580c)\`, animation \`a 0.5s cubic-bezier(0.2, 0.6, 0.4, 1) infinite alternate\`
- \`@keyframes a\`: \`to\` \`0 -60px\` khiska` }, html: `<div class="l">
</div>`, starter: `.l {

}
@keyframes a {
  to {

  }
}`, test: 'return sheet(".l {\\n  width: 38px;\\n  height: 38px;\\n  margin-top: 70px;\\n  border-radius: 50%;\\n  background: radial-gradient(circle at 35% 30%, #fdba74, #ea580c);\\n  animation: a 0.5s cubic-bezier(0.2, 0.6, 0.4, 1) infinite alternate;\\n}\\n@keyframes a {\\n  to {\\n    translate: 0 -60px;\\n  }\\n}");', solution: `.l {
  width: 38px;
  height: 38px;
  margin-top: 70px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fdba74, #ea580c);
  animation: a 0.5s cubic-bezier(0.2, 0.6, 0.4, 1) infinite alternate;
}
@keyframes a {
  to {
    translate: 0 -60px;
  }
}`, hint: { en: 'Properties you need: `width`, `height`, `margin-top`, `border-radius`, `background`, `animation`, `translate`', hi: 'Ye properties lagengi: `width`, `height`, `margin-top`, `border-radius`, `background`, `animation`, `translate`' } } },
    { h: { en: 'Dots that take turns', hi: 'Baari-baari dots' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: its children side by side, \`10px\` between them
- **\`.l i\`**: \`16px\` wide, \`16px\` high, round as a circle, ground \`#0d9488\`, animation \`a 1.2s infinite\`
- **\`.l i:nth-child(2)\`**: the animation waits \`0.2s\`
- **\`.l i:nth-child(3)\`**: the animation waits \`0.4s\`
- \`@keyframes a\`: \`0%, 60%, 100%\` opacity \`0.2\`; \`30%\` opacity \`1\``, hi: `Design sheet:

- **\`.l\`**: bachche saath-saath, beech mein \`10px\`
- **\`.l i\`**: \`16px\` chauda, \`16px\` ooncha, gol, circle jaisa, zameen \`#0d9488\`, animation \`a 1.2s infinite\`
- **\`.l i:nth-child(2)\`**: animation \`0.2s\` ruke
- **\`.l i:nth-child(3)\`**: animation \`0.4s\` ruke
- \`@keyframes a\`: \`0%, 60%, 100%\` opacity \`0.2\`; \`30%\` opacity \`1\`` }, html: `<div class="l">
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".l {\\n  display: flex;\\n  gap: 10px;\\n}\\n.l i {\\n  width: 16px;\\n  height: 16px;\\n  border-radius: 50%;\\n  background: #0d9488;\\n  animation: a 1.2s infinite;\\n}\\n.l i:nth-child(2) {\\n  animation-delay: 0.2s;\\n}\\n.l i:nth-child(3) {\\n  animation-delay: 0.4s;\\n}\\n@keyframes a {\\n  0%, 60%, 100% {\\n    opacity: 0.2;\\n  }\\n  30% {\\n    opacity: 1;\\n  }\\n}");', solution: `.l {
  display: flex;
  gap: 10px;
}
.l i {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #0d9488;
  animation: a 1.2s infinite;
}
.l i:nth-child(2) {
  animation-delay: 0.2s;
}
.l i:nth-child(3) {
  animation-delay: 0.4s;
}
@keyframes a {
  0%, 60%, 100% {
    opacity: 0.2;
  }
  30% {
    opacity: 1;
  }
}`, hint: { en: 'Properties you need: `display`, `gap`, `width`, `height`, `border-radius`, `background`, `animation`, `animation-delay`, `opacity`', hi: 'Ye properties lagengi: `display`, `gap`, `width`, `height`, `border-radius`, `background`, `animation`, `animation-delay`, `opacity`' } } },
    { h: { en: 'Square that folds', hi: 'Chaukor jo ghoome' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: \`50px\` wide, \`50px\` high, ground \`#f59e0b\`, animation \`a 1.6s ease-in-out infinite\`
- \`@keyframes a\`: \`25%\` transform \`perspective(200px) rotateX(180deg)\`; \`50%, 100%\` transform \`perspective(200px) rotateX(180deg) rotateY(180deg)\``, hi: `Design sheet:

- **\`.l\`**: \`50px\` chauda, \`50px\` ooncha, zameen \`#f59e0b\`, animation \`a 1.6s ease-in-out infinite\`
- \`@keyframes a\`: \`25%\` transform \`perspective(200px) rotateX(180deg)\`; \`50%, 100%\` transform \`perspective(200px) rotateX(180deg) rotateY(180deg)\`` }, html: `<div class="l">
</div>`, starter: '', test: 'return sheet(".l {\\n  width: 50px;\\n  height: 50px;\\n  background: #f59e0b;\\n  animation: a 1.6s ease-in-out infinite;\\n}\\n@keyframes a {\\n  25% {\\n    transform: perspective(200px) rotateX(180deg);\\n  }\\n  50%, 100% {\\n    transform: perspective(200px) rotateX(180deg) rotateY(180deg);\\n  }\\n}");', solution: `.l {
  width: 50px;
  height: 50px;
  background: #f59e0b;
  animation: a 1.6s ease-in-out infinite;
}
@keyframes a {
  25% {
    transform: perspective(200px) rotateX(180deg);
  }
  50%, 100% {
    transform: perspective(200px) rotateX(180deg) rotateY(180deg);
  }
}`, hint: { en: 'Properties you need: `width`, `height`, `background`, `animation`, `transform`', hi: 'Ye properties lagengi: `width`, `height`, `background`, `animation`, `transform`' } } },
    { h: { en: 'A cup that fills', hi: 'Bharta hua cup' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: the reference for what lies on it, what sticks out is cut off, \`64px\` wide, \`60px\` high, \`10px\` distance on the left, border \`5px solid #5b3418\`, corners \`4px 4px 24px 24px\`, ground \`white\`
- **\`.l::before\`**: content \`""\`, lies freely on its parent, covers everything from edge to edge, ground \`#8a5a34\`, animation \`a 2.4s ease-in-out infinite\`
- \`@keyframes a\`: \`from\` moved by \`0 100%\`; \`80%, to\` moved by \`0 0\``, hi: `Design sheet:

- **\`.l\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`64px\` chauda, \`60px\` ooncha, left mein \`10px\` doori, border \`5px solid #5b3418\`, kone \`4px 4px 24px 24px\`, zameen \`white\`
- **\`.l::before\`**: content \`""\`, parent par aazaad, kinare se kinare tak sab dhake, zameen \`#8a5a34\`, animation \`a 2.4s ease-in-out infinite\`
- \`@keyframes a\`: \`from\` \`0 100%\` khiska; \`80%, to\` \`0 0\` khiska` }, html: `<div class="l">
</div>`, starter: `.l {

}
.l::before {

}
@keyframes a {
  from {

  }
  80%, to {

  }
}`, test: 'return sheet(".l {\\n  position: relative;\\n  overflow: hidden;\\n  width: 64px;\\n  height: 60px;\\n  margin-left: 10px;\\n  border: 5px solid #5b3418;\\n  border-radius: 4px 4px 24px 24px;\\n  background: white;\\n}\\n.l::before {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: 0;\\n  background: #8a5a34;\\n  animation: a 2.4s ease-in-out infinite;\\n}\\n@keyframes a {\\n  from {\\n    translate: 0 100%;\\n  }\\n  80%, to {\\n    translate: 0 0;\\n  }\\n}");', solution: `.l {
  position: relative;
  overflow: hidden;
  width: 64px;
  height: 60px;
  margin-left: 10px;
  border: 5px solid #5b3418;
  border-radius: 4px 4px 24px 24px;
  background: white;
}
.l::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #8a5a34;
  animation: a 2.4s ease-in-out infinite;
}
@keyframes a {
  from {
    translate: 0 100%;
  }
  80%, to {
    translate: 0 0;
  }
}`, hint: { en: 'Properties you need: `position`, `overflow`, `width`, `height`, `margin-left`, `border`, `border-radius`, `background`, `content`, `inset`, `animation`, `translate`', hi: 'Ye properties lagengi: `position`, `overflow`, `width`, `height`, `margin-left`, `border`, `border-radius`, `background`, `content`, `inset`, `animation`, `translate`' } } },
    { h: { en: 'Radar', hi: 'Radar' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: \`110px\` wide, \`110px\` high, border \`2px solid #166534\`, round as a circle, ground \`conic-gradient(rgb(74 222 128 / 0%) 70%, rgb(74 222 128 / 90%)), radial-gradient(#052e16 0 100%)\`, animation \`a 2s linear infinite\`
- \`@keyframes a\`: \`to\` turned by \`1turn\``, hi: `Design sheet:

- **\`.l\`**: \`110px\` chauda, \`110px\` ooncha, border \`2px solid #166534\`, gol, circle jaisa, zameen \`conic-gradient(rgb(74 222 128 / 0%) 70%, rgb(74 222 128 / 90%)), radial-gradient(#052e16 0 100%)\`, animation \`a 2s linear infinite\`
- \`@keyframes a\`: \`to\` \`1turn\` ghooma` }, html: `<div class="l">
</div>`, starter: '', test: 'return sheet(".l {\\n  width: 110px;\\n  height: 110px;\\n  border: 2px solid #166534;\\n  border-radius: 50%;\\n  background: conic-gradient(rgb(74 222 128 / 0%) 70%, rgb(74 222 128 / 90%)), radial-gradient(#052e16 0 100%);\\n  animation: a 2s linear infinite;\\n}\\n@keyframes a {\\n  to {\\n    rotate: 1turn;\\n  }\\n}");', solution: `.l {
  width: 110px;
  height: 110px;
  border: 2px solid #166534;
  border-radius: 50%;
  background: conic-gradient(rgb(74 222 128 / 0%) 70%, rgb(74 222 128 / 90%)), radial-gradient(#052e16 0 100%);
  animation: a 2s linear infinite;
}
@keyframes a {
  to {
    rotate: 1turn;
  }
}`, hint: { en: 'Properties you need: `width`, `height`, `border`, `border-radius`, `background`, `animation`, `rotate`', hi: 'Ye properties lagengi: `width`, `height`, `border`, `border-radius`, `background`, `animation`, `rotate`' } } },
    { h: { en: 'Line that runs', hi: 'Daudti line' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: the reference for what lies on it, what sticks out is cut off, \`240px\` wide, \`6px\` high, corners \`3px\`, ground \`#dbeafe\`
- **\`.l::before\`**: content \`""\`, lies freely on its parent, covers everything from edge to edge, \`40%\` wide, corners \`3px\`, ground \`#2563eb\`, animation \`a 1.2s ease-in-out infinite\`
- \`@keyframes a\`: \`from\` moved by \`-100% 0\`; \`to\` moved by \`250% 0\``, hi: `Design sheet:

- **\`.l\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`240px\` chauda, \`6px\` ooncha, kone \`3px\`, zameen \`#dbeafe\`
- **\`.l::before\`**: content \`""\`, parent par aazaad, kinare se kinare tak sab dhake, \`40%\` chauda, kone \`3px\`, zameen \`#2563eb\`, animation \`a 1.2s ease-in-out infinite\`
- \`@keyframes a\`: \`from\` \`-100% 0\` khiska; \`to\` \`250% 0\` khiska` }, html: `<div class="l">
</div>`, starter: '', test: 'return sheet(".l {\\n  position: relative;\\n  overflow: hidden;\\n  width: 240px;\\n  height: 6px;\\n  border-radius: 3px;\\n  background: #dbeafe;\\n}\\n.l::before {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: 0;\\n  width: 40%;\\n  border-radius: 3px;\\n  background: #2563eb;\\n  animation: a 1.2s ease-in-out infinite;\\n}\\n@keyframes a {\\n  from {\\n    translate: -100% 0;\\n  }\\n  to {\\n    translate: 250% 0;\\n  }\\n}");', solution: `.l {
  position: relative;
  overflow: hidden;
  width: 240px;
  height: 6px;
  border-radius: 3px;
  background: #dbeafe;
}
.l::before {
  content: "";
  position: absolute;
  inset: 0;
  width: 40%;
  border-radius: 3px;
  background: #2563eb;
  animation: a 1.2s ease-in-out infinite;
}
@keyframes a {
  from {
    translate: -100% 0;
  }
  to {
    translate: 250% 0;
  }
}`, hint: { en: 'Properties you need: `position`, `overflow`, `width`, `height`, `border-radius`, `background`, `content`, `inset`, `animation`, `translate`', hi: 'Ye properties lagengi: `position`, `overflow`, `width`, `height`, `border-radius`, `background`, `content`, `inset`, `animation`, `translate`' } } },
    { h: { en: 'Growing circles in water', hi: 'Paani mein badhte gole' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.l\`**: a grid, everything in the middle of its cell, both ways, \`120px\` wide, \`120px\` high
- **\`.l i\`**: its place in the grid \`1 / 1\`, \`100px\` wide, \`100px\` high, border \`4px solid #0284c7\`, round as a circle, animation \`a 2s ease-out infinite\`
- **\`.l i:nth-child(2)\`**: the animation waits \`1s\`
- \`@keyframes a\`: \`from\` size times \`0\`, opacity \`1\`; \`to\` size times \`1\`, opacity \`0\``, hi: `Design sheet:

- **\`.l\`**: ek grid, sab apne cell ke beech, dono taraf se, \`120px\` chauda, \`120px\` ooncha
- **\`.l i\`**: grid mein jagah \`1 / 1\`, \`100px\` chauda, \`100px\` ooncha, border \`4px solid #0284c7\`, gol, circle jaisa, animation \`a 2s ease-out infinite\`
- **\`.l i:nth-child(2)\`**: animation \`1s\` ruke
- \`@keyframes a\`: \`from\` size \`0\` guna, opacity \`1\`; \`to\` size \`1\` guna, opacity \`0\`` }, html: `<div class="l">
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
@keyframes a {
  from {

  }
  to {

  }
}`, test: 'return sheet(".l {\\n  display: grid;\\n  place-items: center;\\n  width: 120px;\\n  height: 120px;\\n}\\n.l i {\\n  grid-area: 1 / 1;\\n  width: 100px;\\n  height: 100px;\\n  border: 4px solid #0284c7;\\n  border-radius: 50%;\\n  animation: a 2s ease-out infinite;\\n}\\n.l i:nth-child(2) {\\n  animation-delay: 1s;\\n}\\n@keyframes a {\\n  from {\\n    scale: 0;\\n    opacity: 1;\\n  }\\n  to {\\n    scale: 1;\\n    opacity: 0;\\n  }\\n}");', solution: `.l {
  display: grid;
  place-items: center;
  width: 120px;
  height: 120px;
}
.l i {
  grid-area: 1 / 1;
  width: 100px;
  height: 100px;
  border: 4px solid #0284c7;
  border-radius: 50%;
  animation: a 2s ease-out infinite;
}
.l i:nth-child(2) {
  animation-delay: 1s;
}
@keyframes a {
  from {
    scale: 0;
    opacity: 1;
  }
  to {
    scale: 1;
    opacity: 0;
  }
}`, hint: { en: 'Properties you need: `display`, `place-items`, `width`, `height`, `grid-area`, `border`, `border-radius`, `animation`, `animation-delay`, `scale`, `opacity`', hi: 'Ye properties lagengi: `display`, `place-items`, `width`, `height`, `grid-area`, `border`, `border-radius`, `animation`, `animation-delay`, `scale`, `opacity`' } } },
  ],
};
