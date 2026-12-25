export default {
  id: 'css-art-1',
  title: { en: 'Pictures drawn with CSS 1', hi: 'CSS se bani pictures 1' },
  blocks: [
    { en: 'Nobody needs a moon made of CSS. But who can draw one with boxes, shadows and gradients can build every design.', hi: 'CSS ka chaand kisi ko nahi chahiye. Par jo box, shadow aur gradient se bana le, wo har design bana lega.' },
    { h: { en: 'Moon', hi: 'Chaand' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: \`150px\` wide, \`150px\` high, outer distance \`20px\`, round as a circle, ground \`radial-gradient(circle at 30% 35%, #cfcab6 0 14px, transparent 15px), radial-gradient(circle at 65% 60%, #cfcab6 0 20px, transparent 21px), radial-gradient(circle at 70% 25%, #d8d3c0 0 9px, transparent 10px), #f3efdd\`, shadow \`0 0 50px #f3e9b0, inset -16px -10px 30px rgb(0 0 0 / 25%)\``, hi: `Design sheet:

- **\`.a\`**: \`150px\` chauda, \`150px\` ooncha, bahar \`20px\` doori, gol, circle jaisa, zameen \`radial-gradient(circle at 30% 35%, #cfcab6 0 14px, transparent 15px), radial-gradient(circle at 65% 60%, #cfcab6 0 20px, transparent 21px), radial-gradient(circle at 70% 25%, #d8d3c0 0 9px, transparent 10px), #f3efdd\`, shadow \`0 0 50px #f3e9b0, inset -16px -10px 30px rgb(0 0 0 / 25%)\`` }, html: `<div class="a">
</div>`, starter: `.a {

}`, test: 'return sheet(".a {\\n  width: 150px;\\n  height: 150px;\\n  margin: 20px;\\n  border-radius: 50%;\\n  background: radial-gradient(circle at 30% 35%, #cfcab6 0 14px, transparent 15px), radial-gradient(circle at 65% 60%, #cfcab6 0 20px, transparent 21px), radial-gradient(circle at 70% 25%, #d8d3c0 0 9px, transparent 10px), #f3efdd;\\n  box-shadow: 0 0 50px #f3e9b0, inset -16px -10px 30px rgb(0 0 0 / 25%);\\n}");', solution: `.a {
  width: 150px;
  height: 150px;
  margin: 20px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 35%, #cfcab6 0 14px, transparent 15px), radial-gradient(circle at 65% 60%, #cfcab6 0 20px, transparent 21px), radial-gradient(circle at 70% 25%, #d8d3c0 0 9px, transparent 10px), #f3efdd;
  box-shadow: 0 0 50px #f3e9b0, inset -16px -10px 30px rgb(0 0 0 / 25%);
}`, hint: { en: 'Properties you need: `width`, `height`, `margin`, `border-radius`, `background`, `box-shadow`', hi: 'Ye properties lagengi: `width`, `height`, `margin`, `border-radius`, `background`, `box-shadow`' } } },
    { h: { en: 'Half moon from a shadow', hi: 'Shadow se aadha chaand' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: \`120px\` wide, \`120px\` high, outer distance \`20px 60px\`, round as a circle, shadow \`34px 14px 0 0 #fde68a\``, hi: `Design sheet:

- **\`.a\`**: \`120px\` chauda, \`120px\` ooncha, bahar \`20px 60px\` doori, gol, circle jaisa, shadow \`34px 14px 0 0 #fde68a\`` }, html: `<div class="a">
</div>`, starter: '', test: 'return sheet(".a {\\n  width: 120px;\\n  height: 120px;\\n  margin: 20px 60px;\\n  border-radius: 50%;\\n  box-shadow: 34px 14px 0 0 #fde68a;\\n}");', solution: `.a {
  width: 120px;
  height: 120px;
  margin: 20px 60px;
  border-radius: 50%;
  box-shadow: 34px 14px 0 0 #fde68a;
}`, hint: { en: 'Properties you need: `width`, `height`, `margin`, `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `width`, `height`, `margin`, `border-radius`, `box-shadow`' } } },
    { h: { en: 'Cup with steam', hi: 'Bhaap wala cup' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`130px\` wide, \`96px\` high, outer distance \`70px 60px 20px 20px\`, corners \`8px 8px 60px 60px\`, ground \`linear-gradient(90deg, #b91c1c, #ef4444 40%, #b91c1c)\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, \`-40px\` from the right, \`14px\` from the top, \`36px\` wide, \`42px\` high, border \`10px solid #b91c1c\`, line on the left \`0\`, corners \`0 30px 30px 0\`
- **\`.a i\`**: lies freely on its parent, \`-52px\` from the top, \`30px\` from the left, \`8px\` wide, \`40px\` high, corners \`8px\`, ground \`#cbd5e1\`, filter \`blur(3px)\`, animation \`s 2.4s ease-in-out infinite\`
- **\`.a i:nth-child(2)\`**: \`60px\` from the left, the animation waits \`0.5s\`
- **\`.a i:nth-child(3)\`**: \`90px\` from the left, the animation waits \`1s\`
- \`@keyframes s\`: \`from\` moved by \`0 14px\`, opacity \`0\`; \`50%\` opacity \`1\`; \`to\` moved by \`6px -14px\`, opacity \`0\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`130px\` chauda, \`96px\` ooncha, bahar \`70px 60px 20px 20px\` doori, kone \`8px 8px 60px 60px\`, zameen \`linear-gradient(90deg, #b91c1c, #ef4444 40%, #b91c1c)\`
- **\`.a::after\`**: content \`""\`, parent par aazaad, right se \`-40px\`, upar se \`14px\`, \`36px\` chauda, \`42px\` ooncha, border \`10px solid #b91c1c\`, left mein line \`0\`, kone \`0 30px 30px 0\`
- **\`.a i\`**: parent par aazaad, upar se \`-52px\`, left se \`30px\`, \`8px\` chauda, \`40px\` ooncha, kone \`8px\`, zameen \`#cbd5e1\`, filter \`blur(3px)\`, animation \`s 2.4s ease-in-out infinite\`
- **\`.a i:nth-child(2)\`**: left se \`60px\`, animation \`0.5s\` ruke
- **\`.a i:nth-child(3)\`**: left se \`90px\`, animation \`1s\` ruke
- \`@keyframes s\`: \`from\` \`0 14px\` khiska, opacity \`0\`; \`50%\` opacity \`1\`; \`to\` \`6px -14px\` khiska, opacity \`0\`` }, html: `<div class="a">
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  width: 130px;\\n  height: 96px;\\n  margin: 70px 60px 20px 20px;\\n  border-radius: 8px 8px 60px 60px;\\n  background: linear-gradient(90deg, #b91c1c, #ef4444 40%, #b91c1c);\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  right: -40px;\\n  top: 14px;\\n  width: 36px;\\n  height: 42px;\\n  border: 10px solid #b91c1c;\\n  border-left: 0;\\n  border-radius: 0 30px 30px 0;\\n}\\n.a i {\\n  position: absolute;\\n  top: -52px;\\n  left: 30px;\\n  width: 8px;\\n  height: 40px;\\n  border-radius: 8px;\\n  background: #cbd5e1;\\n  filter: blur(3px);\\n  animation: s 2.4s ease-in-out infinite;\\n}\\n.a i:nth-child(2) {\\n  left: 60px;\\n  animation-delay: 0.5s;\\n}\\n.a i:nth-child(3) {\\n  left: 90px;\\n  animation-delay: 1s;\\n}\\n@keyframes s {\\n  from {\\n    translate: 0 14px;\\n    opacity: 0;\\n  }\\n  50% {\\n    opacity: 1;\\n  }\\n  to {\\n    translate: 6px -14px;\\n    opacity: 0;\\n  }\\n}");', solution: `.a {
  position: relative;
  width: 130px;
  height: 96px;
  margin: 70px 60px 20px 20px;
  border-radius: 8px 8px 60px 60px;
  background: linear-gradient(90deg, #b91c1c, #ef4444 40%, #b91c1c);
}
.a::after {
  content: "";
  position: absolute;
  right: -40px;
  top: 14px;
  width: 36px;
  height: 42px;
  border: 10px solid #b91c1c;
  border-left: 0;
  border-radius: 0 30px 30px 0;
}
.a i {
  position: absolute;
  top: -52px;
  left: 30px;
  width: 8px;
  height: 40px;
  border-radius: 8px;
  background: #cbd5e1;
  filter: blur(3px);
  animation: s 2.4s ease-in-out infinite;
}
.a i:nth-child(2) {
  left: 60px;
  animation-delay: 0.5s;
}
.a i:nth-child(3) {
  left: 90px;
  animation-delay: 1s;
}
@keyframes s {
  from {
    translate: 0 14px;
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  to {
    translate: 6px -14px;
    opacity: 0;
  }
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `margin`, `border-radius`, `background`, `content`, `right`, `top`, `border`, `border-left`, `left`, `filter`, `animation`, `animation-delay`, `translate`, `opacity`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `margin`, `border-radius`, `background`, `content`, `right`, `top`, `border`, `border-left`, `left`, `filter`, `animation`, `animation-delay`, `translate`, `opacity`' } } },
    { h: { en: 'House with a light', hi: 'Roshni wala ghar' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`160px\` wide, \`120px\` high, outer distance \`100px 30px 10px\`, ground \`linear-gradient(90deg, transparent 96px, #7c2d12 96px 132px, transparent 0) 0 100% / 100% 70px no-repeat, #fde8d0\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, \`-20px\` from the left, \`100%\` from the bottom, \`200px\` wide, \`80px\` high, ground \`#9a3412\`, cut out with \`polygon(50% 0, 100% 100%, 0 100%)\`
- **\`.a i\`**: lies freely on its parent, \`22px\` from the left, \`36px\` from the top, \`44px\` wide, \`44px\` high, border \`5px solid #7c2d12\`, ground \`#fde047\`, shadow \`0 0 24px #fde047\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`160px\` chauda, \`120px\` ooncha, bahar \`100px 30px 10px\` doori, zameen \`linear-gradient(90deg, transparent 96px, #7c2d12 96px 132px, transparent 0) 0 100% / 100% 70px no-repeat, #fde8d0\`
- **\`.a::before\`**: content \`""\`, parent par aazaad, left se \`-20px\`, neeche se \`100%\`, \`200px\` chauda, \`80px\` ooncha, zameen \`#9a3412\`, \`polygon(50% 0, 100% 100%, 0 100%)\` se kata
- **\`.a i\`**: parent par aazaad, left se \`22px\`, upar se \`36px\`, \`44px\` chauda, \`44px\` ooncha, border \`5px solid #7c2d12\`, zameen \`#fde047\`, shadow \`0 0 24px #fde047\`` }, html: `<div class="a">
  <i>
  </i>
</div>`, starter: `.a {

}
.a::before {

}
.a i {

}`, test: 'return sheet(".a {\\n  position: relative;\\n  width: 160px;\\n  height: 120px;\\n  margin: 100px 30px 10px;\\n  background: linear-gradient(90deg, transparent 96px, #7c2d12 96px 132px, transparent 0) 0 100% / 100% 70px no-repeat, #fde8d0;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: -20px;\\n  bottom: 100%;\\n  width: 200px;\\n  height: 80px;\\n  background: #9a3412;\\n  clip-path: polygon(50% 0, 100% 100%, 0 100%);\\n}\\n.a i {\\n  position: absolute;\\n  left: 22px;\\n  top: 36px;\\n  width: 44px;\\n  height: 44px;\\n  border: 5px solid #7c2d12;\\n  background: #fde047;\\n  box-shadow: 0 0 24px #fde047;\\n}");', solution: `.a {
  position: relative;
  width: 160px;
  height: 120px;
  margin: 100px 30px 10px;
  background: linear-gradient(90deg, transparent 96px, #7c2d12 96px 132px, transparent 0) 0 100% / 100% 70px no-repeat, #fde8d0;
}
.a::before {
  content: "";
  position: absolute;
  left: -20px;
  bottom: 100%;
  width: 200px;
  height: 80px;
  background: #9a3412;
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}
.a i {
  position: absolute;
  left: 22px;
  top: 36px;
  width: 44px;
  height: 44px;
  border: 5px solid #7c2d12;
  background: #fde047;
  box-shadow: 0 0 24px #fde047;
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `margin`, `background`, `content`, `left`, `bottom`, `clip-path`, `top`, `border`, `box-shadow`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `margin`, `background`, `content`, `left`, `bottom`, `clip-path`, `top`, `border`, `box-shadow`' } } },
    { h: { en: 'Umbrella', hi: 'Chhaata' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`200px\` wide, \`210px\` high, outer distance \`20px\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, distance to the edges \`0 0 110px\`, corners \`200px 200px 0 0\`, ground \`repeating-linear-gradient(90deg, #be123c 0 40px, #f43f5e 40px 80px)\`, mask \`radial-gradient(circle 20px at 20px 100%, transparent 98%, black) 0 0 / 40px 100%\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, \`96px\` from the left, \`84px\` from the top, \`24px\` wide, \`110px\` high, border \`solid #1f2937\`, border width \`0 0 8px 8px\`, corners \`0 0 0 20px\`, padding and border count into the width`, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`200px\` chauda, \`210px\` ooncha, bahar \`20px\` doori
- **\`.a::before\`**: content \`""\`, parent par aazaad, kinaron se \`0 0 110px\`, kone \`200px 200px 0 0\`, zameen \`repeating-linear-gradient(90deg, #be123c 0 40px, #f43f5e 40px 80px)\`, mask \`radial-gradient(circle 20px at 20px 100%, transparent 98%, black) 0 0 / 40px 100%\`
- **\`.a::after\`**: content \`""\`, parent par aazaad, left se \`96px\`, upar se \`84px\`, \`24px\` chauda, \`110px\` ooncha, border \`solid #1f2937\`, border ki motai \`0 0 8px 8px\`, kone \`0 0 0 20px\`, padding aur border chaudai mein gine` }, html: `<div class="a">
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  width: 200px;\\n  height: 210px;\\n  margin: 20px;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: 0 0 110px;\\n  border-radius: 200px 200px 0 0;\\n  background: repeating-linear-gradient(90deg, #be123c 0 40px, #f43f5e 40px 80px);\\n  mask: radial-gradient(circle 20px at 20px 100%, transparent 98%, black) 0 0 / 40px 100%;\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 96px;\\n  top: 84px;\\n  width: 24px;\\n  height: 110px;\\n  border: solid #1f2937;\\n  border-width: 0 0 8px 8px;\\n  border-radius: 0 0 0 20px;\\n  box-sizing: border-box;\\n}");', solution: `.a {
  position: relative;
  width: 200px;
  height: 210px;
  margin: 20px;
}
.a::before {
  content: "";
  position: absolute;
  inset: 0 0 110px;
  border-radius: 200px 200px 0 0;
  background: repeating-linear-gradient(90deg, #be123c 0 40px, #f43f5e 40px 80px);
  mask: radial-gradient(circle 20px at 20px 100%, transparent 98%, black) 0 0 / 40px 100%;
}
.a::after {
  content: "";
  position: absolute;
  left: 96px;
  top: 84px;
  width: 24px;
  height: 110px;
  border: solid #1f2937;
  border-width: 0 0 8px 8px;
  border-radius: 0 0 0 20px;
  box-sizing: border-box;
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `margin`, `content`, `inset`, `border-radius`, `background`, `mask`, `left`, `top`, `border`, `border-width`, `box-sizing`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `margin`, `content`, `inset`, `border-radius`, `background`, `mask`, `left`, `top`, `border`, `border-width`, `box-sizing`' } } },
    { h: { en: 'Traffic light that works', hi: 'Chalti traffic light' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: a grid, \`12px\` between them, \`72px\` wide, \`16px\` air inside, corners \`20px\`, ground \`#1f2937\`
- **\`.a i\`**: \`72px\` high, round as a circle, ground \`#ef4444\`, animation \`l 6s infinite\`
- **\`.a i:nth-child(2)\`**: ground \`#f59e0b\`, the animation waits \`-4s\`
- **\`.a i:nth-child(3)\`**: ground \`#22c55e\`, the animation waits \`-2s\`
- \`@keyframes l\`: \`0%, 33%\` opacity \`1\`; \`34%, 100%\` opacity \`0.15\``, hi: `Design sheet:

- **\`.a\`**: ek grid, beech mein \`12px\`, \`72px\` chauda, andar \`16px\` hawa, kone \`20px\`, zameen \`#1f2937\`
- **\`.a i\`**: \`72px\` ooncha, gol, circle jaisa, zameen \`#ef4444\`, animation \`l 6s infinite\`
- **\`.a i:nth-child(2)\`**: zameen \`#f59e0b\`, animation \`-4s\` ruke
- **\`.a i:nth-child(3)\`**: zameen \`#22c55e\`, animation \`-2s\` ruke
- \`@keyframes l\`: \`0%, 33%\` opacity \`1\`; \`34%, 100%\` opacity \`0.15\`` }, html: `<div class="a">
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".a {\\n  display: grid;\\n  gap: 12px;\\n  width: 72px;\\n  padding: 16px;\\n  border-radius: 20px;\\n  background: #1f2937;\\n}\\n.a i {\\n  height: 72px;\\n  border-radius: 50%;\\n  background: #ef4444;\\n  animation: l 6s infinite;\\n}\\n.a i:nth-child(2) {\\n  background: #f59e0b;\\n  animation-delay: -4s;\\n}\\n.a i:nth-child(3) {\\n  background: #22c55e;\\n  animation-delay: -2s;\\n}\\n@keyframes l {\\n  0%, 33% {\\n    opacity: 1;\\n  }\\n  34%, 100% {\\n    opacity: 0.15;\\n  }\\n}");', solution: `.a {
  display: grid;
  gap: 12px;
  width: 72px;
  padding: 16px;
  border-radius: 20px;
  background: #1f2937;
}
.a i {
  height: 72px;
  border-radius: 50%;
  background: #ef4444;
  animation: l 6s infinite;
}
.a i:nth-child(2) {
  background: #f59e0b;
  animation-delay: -4s;
}
.a i:nth-child(3) {
  background: #22c55e;
  animation-delay: -2s;
}
@keyframes l {
  0%, 33% {
    opacity: 1;
  }
  34%, 100% {
    opacity: 0.15;
  }
}`, hint: { en: 'Properties you need: `display`, `gap`, `width`, `padding`, `border-radius`, `background`, `height`, `animation`, `animation-delay`, `opacity`', hi: 'Ye properties lagengi: `display`, `gap`, `width`, `padding`, `border-radius`, `background`, `height`, `animation`, `animation-delay`, `opacity`' } } },
    { h: { en: 'Mango', hi: 'Aam' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`150px\` wide, \`170px\` high, outer distance \`50px 20px 20px\`, corners \`60% 40% 55% 45% / 50% 60% 40% 50%\`, ground \`radial-gradient(circle at 35% 30%, #fff3b0, #fbbf24 35%, #f97316 80%)\`, turned by \`14deg\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, \`-36px\` from the top, \`70px\` from the left, \`70px\` wide, \`34px\` high, corners \`0 100% 0 100%\`, ground \`linear-gradient(#22c55e, #15803d)\`, turned by \`-18deg\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`150px\` chauda, \`170px\` ooncha, bahar \`50px 20px 20px\` doori, kone \`60% 40% 55% 45% / 50% 60% 40% 50%\`, zameen \`radial-gradient(circle at 35% 30%, #fff3b0, #fbbf24 35%, #f97316 80%)\`, \`14deg\` ghooma
- **\`.a::before\`**: content \`""\`, parent par aazaad, upar se \`-36px\`, left se \`70px\`, \`70px\` chauda, \`34px\` ooncha, kone \`0 100% 0 100%\`, zameen \`linear-gradient(#22c55e, #15803d)\`, \`-18deg\` ghooma` }, html: `<div class="a">
</div>`, starter: `.a {

}
.a::before {

}`, test: 'return sheet(".a {\\n  position: relative;\\n  width: 150px;\\n  height: 170px;\\n  margin: 50px 20px 20px;\\n  border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%;\\n  background: radial-gradient(circle at 35% 30%, #fff3b0, #fbbf24 35%, #f97316 80%);\\n  rotate: 14deg;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: -36px;\\n  left: 70px;\\n  width: 70px;\\n  height: 34px;\\n  border-radius: 0 100% 0 100%;\\n  background: linear-gradient(#22c55e, #15803d);\\n  rotate: -18deg;\\n}");', solution: `.a {
  position: relative;
  width: 150px;
  height: 170px;
  margin: 50px 20px 20px;
  border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%;
  background: radial-gradient(circle at 35% 30%, #fff3b0, #fbbf24 35%, #f97316 80%);
  rotate: 14deg;
}
.a::before {
  content: "";
  position: absolute;
  top: -36px;
  left: 70px;
  width: 70px;
  height: 34px;
  border-radius: 0 100% 0 100%;
  background: linear-gradient(#22c55e, #15803d);
  rotate: -18deg;
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `margin`, `border-radius`, `background`, `rotate`, `content`, `top`, `left`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `margin`, `border-radius`, `background`, `rotate`, `content`, `top`, `left`' } } },
    { h: { en: 'Lamp', hi: 'Lamp' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`140px\` wide, \`240px\` high, ground \`linear-gradient(#57534e, #57534e) 50% 0 / 6px 90px no-repeat\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, \`80px\` from the top, \`10px\` from the left, \`120px\` wide, \`60px\` high, corners \`120px 120px 0 0\`, ground \`#dc2626\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, \`140px\` from the top, \`0\` from the left, \`140px\` wide, \`100px\` high, ground \`linear-gradient(rgb(253 224 71 / 70%), transparent)\`, cut out with \`polygon(16% 0, 84% 0, 100% 100%, 0 100%)\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`140px\` chauda, \`240px\` ooncha, zameen \`linear-gradient(#57534e, #57534e) 50% 0 / 6px 90px no-repeat\`
- **\`.a::before\`**: content \`""\`, parent par aazaad, upar se \`80px\`, left se \`10px\`, \`120px\` chauda, \`60px\` ooncha, kone \`120px 120px 0 0\`, zameen \`#dc2626\`
- **\`.a::after\`**: content \`""\`, parent par aazaad, upar se \`140px\`, left se \`0\`, \`140px\` chauda, \`100px\` ooncha, zameen \`linear-gradient(rgb(253 224 71 / 70%), transparent)\`, \`polygon(16% 0, 84% 0, 100% 100%, 0 100%)\` se kata` }, html: `<div class="a">
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  width: 140px;\\n  height: 240px;\\n  background: linear-gradient(#57534e, #57534e) 50% 0 / 6px 90px no-repeat;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: 80px;\\n  left: 10px;\\n  width: 120px;\\n  height: 60px;\\n  border-radius: 120px 120px 0 0;\\n  background: #dc2626;\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  top: 140px;\\n  left: 0;\\n  width: 140px;\\n  height: 100px;\\n  background: linear-gradient(rgb(253 224 71 / 70%), transparent);\\n  clip-path: polygon(16% 0, 84% 0, 100% 100%, 0 100%);\\n}");', solution: `.a {
  position: relative;
  width: 140px;
  height: 240px;
  background: linear-gradient(#57534e, #57534e) 50% 0 / 6px 90px no-repeat;
}
.a::before {
  content: "";
  position: absolute;
  top: 80px;
  left: 10px;
  width: 120px;
  height: 60px;
  border-radius: 120px 120px 0 0;
  background: #dc2626;
}
.a::after {
  content: "";
  position: absolute;
  top: 140px;
  left: 0;
  width: 140px;
  height: 100px;
  background: linear-gradient(rgb(253 224 71 / 70%), transparent);
  clip-path: polygon(16% 0, 84% 0, 100% 100%, 0 100%);
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `background`, `content`, `top`, `left`, `border-radius`, `clip-path`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `background`, `content`, `top`, `left`, `border-radius`, `clip-path`' } } },
    { h: { en: 'Rocket between stars', hi: 'Taaron ke beech rocket' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: a grid, everything in the middle of its cell, both ways, \`280px\` high, ground \`radial-gradient(white 1px, transparent 2px) 0 0 / 50px 50px, #0b1030\`
- **\`.a\`**: the reference for what lies on it, \`60px\` wide, \`140px\` high, corners \`50% 50% 12px 12px / 60% 60% 12px 12px\`, ground \`radial-gradient(circle at 50% 38%, #0ea5e9 0 13px, #334155 14px 17px, transparent 18px), linear-gradient(90deg, #cbd5e1, white 45%, #94a3b8)\`, animation \`f 2s ease-in-out infinite alternate\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, distance to the edges \`auto -22px 0\`, \`52px\` high, ground \`#dc2626\`, cut out with \`polygon(0 100%, 22% 0, 22% 100%, 78% 100%, 78% 0, 100% 100%)\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, \`17px\` from the left, \`100%\` from the top, \`26px\` wide, \`46px\` high, corners \`0 0 50% 50%\`, ground \`linear-gradient(#fde047, #f97316, transparent)\`
- \`@keyframes f\`: \`to\` moved by \`0 -16px\``, hi: `Design sheet:

- **\`.p\`**: ek grid, sab apne cell ke beech, dono taraf se, \`280px\` ooncha, zameen \`radial-gradient(white 1px, transparent 2px) 0 0 / 50px 50px, #0b1030\`
- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`60px\` chauda, \`140px\` ooncha, kone \`50% 50% 12px 12px / 60% 60% 12px 12px\`, zameen \`radial-gradient(circle at 50% 38%, #0ea5e9 0 13px, #334155 14px 17px, transparent 18px), linear-gradient(90deg, #cbd5e1, white 45%, #94a3b8)\`, animation \`f 2s ease-in-out infinite alternate\`
- **\`.a::before\`**: content \`""\`, parent par aazaad, kinaron se \`auto -22px 0\`, \`52px\` ooncha, zameen \`#dc2626\`, \`polygon(0 100%, 22% 0, 22% 100%, 78% 100%, 78% 0, 100% 100%)\` se kata
- **\`.a::after\`**: content \`""\`, parent par aazaad, left se \`17px\`, upar se \`100%\`, \`26px\` chauda, \`46px\` ooncha, kone \`0 0 50% 50%\`, zameen \`linear-gradient(#fde047, #f97316, transparent)\`
- \`@keyframes f\`: \`to\` \`0 -16px\` khiska` }, html: `<div class="p">
  <div class="a">
  </div>
</div>`, starter: '', test: 'return sheet(".p {\\n  display: grid;\\n  place-items: center;\\n  height: 280px;\\n  background: radial-gradient(white 1px, transparent 2px) 0 0 / 50px 50px, #0b1030;\\n}\\n.a {\\n  position: relative;\\n  width: 60px;\\n  height: 140px;\\n  border-radius: 50% 50% 12px 12px / 60% 60% 12px 12px;\\n  background: radial-gradient(circle at 50% 38%, #0ea5e9 0 13px, #334155 14px 17px, transparent 18px), linear-gradient(90deg, #cbd5e1, white 45%, #94a3b8);\\n  animation: f 2s ease-in-out infinite alternate;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: auto -22px 0;\\n  height: 52px;\\n  background: #dc2626;\\n  clip-path: polygon(0 100%, 22% 0, 22% 100%, 78% 100%, 78% 0, 100% 100%);\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 17px;\\n  top: 100%;\\n  width: 26px;\\n  height: 46px;\\n  border-radius: 0 0 50% 50%;\\n  background: linear-gradient(#fde047, #f97316, transparent);\\n}\\n@keyframes f {\\n  to {\\n    translate: 0 -16px;\\n  }\\n}");', solution: `.p {
  display: grid;
  place-items: center;
  height: 280px;
  background: radial-gradient(white 1px, transparent 2px) 0 0 / 50px 50px, #0b1030;
}
.a {
  position: relative;
  width: 60px;
  height: 140px;
  border-radius: 50% 50% 12px 12px / 60% 60% 12px 12px;
  background: radial-gradient(circle at 50% 38%, #0ea5e9 0 13px, #334155 14px 17px, transparent 18px), linear-gradient(90deg, #cbd5e1, white 45%, #94a3b8);
  animation: f 2s ease-in-out infinite alternate;
}
.a::before {
  content: "";
  position: absolute;
  inset: auto -22px 0;
  height: 52px;
  background: #dc2626;
  clip-path: polygon(0 100%, 22% 0, 22% 100%, 78% 100%, 78% 0, 100% 100%);
}
.a::after {
  content: "";
  position: absolute;
  left: 17px;
  top: 100%;
  width: 26px;
  height: 46px;
  border-radius: 0 0 50% 50%;
  background: linear-gradient(#fde047, #f97316, transparent);
}
@keyframes f {
  to {
    translate: 0 -16px;
  }
}`, hint: { en: 'Properties you need: `display`, `place-items`, `height`, `background`, `position`, `width`, `border-radius`, `animation`, `content`, `inset`, `clip-path`, `left`, `top`, `translate`', hi: 'Ye properties lagengi: `display`, `place-items`, `height`, `background`, `position`, `width`, `border-radius`, `animation`, `content`, `inset`, `clip-path`, `left`, `top`, `translate`' } } },
    { h: { en: 'Fish', hi: 'Machhli' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`170px\` wide, \`90px\` high, outer distance \`30px 80px 30px 20px\`, corners \`60% 40% 40% 60% / 50%\`, ground \`radial-gradient(circle at 34px 34px, #111827 0 6px, white 7px 12px, transparent 13px), linear-gradient(#fb923c, #ea580c)\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, \`156px\` from the left, \`12px\` from the top, \`60px\` wide, \`66px\` high, ground \`#ea580c\`, cut out with \`polygon(0 50%, 100% 0, 76% 50%, 100% 100%)\`, the nail for turning at \`left\`, animation \`t 0.8s ease-in-out infinite alternate\`
- \`@keyframes t\`: \`from\` turned by \`y -30deg\`; \`to\` turned by \`y 30deg\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`170px\` chauda, \`90px\` ooncha, bahar \`30px 80px 30px 20px\` doori, kone \`60% 40% 40% 60% / 50%\`, zameen \`radial-gradient(circle at 34px 34px, #111827 0 6px, white 7px 12px, transparent 13px), linear-gradient(#fb923c, #ea580c)\`
- **\`.a::after\`**: content \`""\`, parent par aazaad, left se \`156px\`, upar se \`12px\`, \`60px\` chauda, \`66px\` ooncha, zameen \`#ea580c\`, \`polygon(0 50%, 100% 0, 76% 50%, 100% 100%)\` se kata, ghoomne ki keel \`left\` par, animation \`t 0.8s ease-in-out infinite alternate\`
- \`@keyframes t\`: \`from\` \`y -30deg\` ghooma; \`to\` \`y 30deg\` ghooma` }, html: `<div class="a">
</div>`, starter: `.a {

}
.a::after {

}
@keyframes t {
  from {

  }
  to {

  }
}`, test: 'return sheet(".a {\\n  position: relative;\\n  width: 170px;\\n  height: 90px;\\n  margin: 30px 80px 30px 20px;\\n  border-radius: 60% 40% 40% 60% / 50%;\\n  background: radial-gradient(circle at 34px 34px, #111827 0 6px, white 7px 12px, transparent 13px), linear-gradient(#fb923c, #ea580c);\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 156px;\\n  top: 12px;\\n  width: 60px;\\n  height: 66px;\\n  background: #ea580c;\\n  clip-path: polygon(0 50%, 100% 0, 76% 50%, 100% 100%);\\n  transform-origin: left;\\n  animation: t 0.8s ease-in-out infinite alternate;\\n}\\n@keyframes t {\\n  from {\\n    rotate: y -30deg;\\n  }\\n  to {\\n    rotate: y 30deg;\\n  }\\n}");', solution: `.a {
  position: relative;
  width: 170px;
  height: 90px;
  margin: 30px 80px 30px 20px;
  border-radius: 60% 40% 40% 60% / 50%;
  background: radial-gradient(circle at 34px 34px, #111827 0 6px, white 7px 12px, transparent 13px), linear-gradient(#fb923c, #ea580c);
}
.a::after {
  content: "";
  position: absolute;
  left: 156px;
  top: 12px;
  width: 60px;
  height: 66px;
  background: #ea580c;
  clip-path: polygon(0 50%, 100% 0, 76% 50%, 100% 100%);
  transform-origin: left;
  animation: t 0.8s ease-in-out infinite alternate;
}
@keyframes t {
  from {
    rotate: y -30deg;
  }
  to {
    rotate: y 30deg;
  }
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `margin`, `border-radius`, `background`, `content`, `left`, `top`, `clip-path`, `transform-origin`, `animation`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `margin`, `border-radius`, `background`, `content`, `left`, `top`, `clip-path`, `transform-origin`, `animation`, `rotate`' } } },
  ],
};
