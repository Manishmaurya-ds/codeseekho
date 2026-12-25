export default {
  id: 'css-art-3',
  title: { en: 'Pictures drawn with CSS 3', hi: 'CSS se bani pictures 3' },
  blocks: [
    { en: 'Nobody needs a moon made of CSS. But who can draw one with boxes, shadows and gradients can build every design.', hi: 'CSS ka chaand kisi ko nahi chahiye. Par jo box, shadow aur gradient se bana le, wo har design bana lega.' },
    { h: { en: 'Rainbow over hills', hi: 'Pahadon par indradhanush' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: \`220px\` high, ground \`radial-gradient(ellipse at 20% 130%, #15803d 0 45%, transparent 46%), radial-gradient(ellipse at 85% 140%, #166534 0 50%, transparent 51%), radial-gradient(circle at 50% 100%, transparent 0 100px, #8b5cf6 100px 110px, #3b82f6 110px 120px, #22c55e 120px 130px, #facc15 130px 140px, #f97316 140px 150px, #ef4444 150px 160px, transparent 160px), linear-gradient(#bfdbfe, #eff6ff)\``, hi: `Design sheet:

- **\`.a\`**: \`220px\` ooncha, zameen \`radial-gradient(ellipse at 20% 130%, #15803d 0 45%, transparent 46%), radial-gradient(ellipse at 85% 140%, #166534 0 50%, transparent 51%), radial-gradient(circle at 50% 100%, transparent 0 100px, #8b5cf6 100px 110px, #3b82f6 110px 120px, #22c55e 120px 130px, #facc15 130px 140px, #f97316 140px 150px, #ef4444 150px 160px, transparent 160px), linear-gradient(#bfdbfe, #eff6ff)\`` }, html: `<div class="a">
</div>`, starter: `.a {

}`, test: 'return sheet(".a {\\n  height: 220px;\\n  background: radial-gradient(ellipse at 20% 130%, #15803d 0 45%, transparent 46%), radial-gradient(ellipse at 85% 140%, #166534 0 50%, transparent 51%), radial-gradient(circle at 50% 100%, transparent 0 100px, #8b5cf6 100px 110px, #3b82f6 110px 120px, #22c55e 120px 130px, #facc15 130px 140px, #f97316 140px 150px, #ef4444 150px 160px, transparent 160px), linear-gradient(#bfdbfe, #eff6ff);\\n}");', solution: `.a {
  height: 220px;
  background: radial-gradient(ellipse at 20% 130%, #15803d 0 45%, transparent 46%), radial-gradient(ellipse at 85% 140%, #166534 0 50%, transparent 51%), radial-gradient(circle at 50% 100%, transparent 0 100px, #8b5cf6 100px 110px, #3b82f6 110px 120px, #22c55e 120px 130px, #facc15 130px 140px, #f97316 140px 150px, #ef4444 150px 160px, transparent 160px), linear-gradient(#bfdbfe, #eff6ff);
}`, hint: { en: 'Properties you need: `height`, `background`', hi: 'Ye properties lagengi: `height`, `background`' } } },
    { h: { en: 'Gift with a bow', hi: 'Ribbon wala gift' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`150px\` wide, \`120px\` high, outer distance \`60px 20px 10px\`, corners \`6px\`, ground \`linear-gradient(90deg, transparent 64px, #fde047 64px 86px, transparent 0), #7c3aed\`, shadow \`inset 0 26px 0 -2px rgb(0 0 0 / 14%)\`
- **\`.a::before, .a::after\`**: content \`""\`, lies freely on its parent, \`100%\` from the bottom, \`44px\` wide, \`34px\` high, border \`9px solid #fde047\`, padding and border count into the width
- **\`.a::before\`**: \`75px\` from the right, corners \`50% 50% 0 50%\`
- **\`.a::after\`**: \`75px\` from the left, corners \`50% 50% 50% 0\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`150px\` chauda, \`120px\` ooncha, bahar \`60px 20px 10px\` doori, kone \`6px\`, zameen \`linear-gradient(90deg, transparent 64px, #fde047 64px 86px, transparent 0), #7c3aed\`, shadow \`inset 0 26px 0 -2px rgb(0 0 0 / 14%)\`
- **\`.a::before, .a::after\`**: content \`""\`, parent par aazaad, neeche se \`100%\`, \`44px\` chauda, \`34px\` ooncha, border \`9px solid #fde047\`, padding aur border chaudai mein gine
- **\`.a::before\`**: right se \`75px\`, kone \`50% 50% 0 50%\`
- **\`.a::after\`**: left se \`75px\`, kone \`50% 50% 50% 0\`` }, html: `<div class="a">
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  width: 150px;\\n  height: 120px;\\n  margin: 60px 20px 10px;\\n  border-radius: 6px;\\n  background: linear-gradient(90deg, transparent 64px, #fde047 64px 86px, transparent 0), #7c3aed;\\n  box-shadow: inset 0 26px 0 -2px rgb(0 0 0 / 14%);\\n}\\n.a::before, .a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  bottom: 100%;\\n  width: 44px;\\n  height: 34px;\\n  border: 9px solid #fde047;\\n  box-sizing: border-box;\\n}\\n.a::before {\\n  right: 75px;\\n  border-radius: 50% 50% 0 50%;\\n}\\n.a::after {\\n  left: 75px;\\n  border-radius: 50% 50% 50% 0;\\n}");', solution: `.a {
  position: relative;
  width: 150px;
  height: 120px;
  margin: 60px 20px 10px;
  border-radius: 6px;
  background: linear-gradient(90deg, transparent 64px, #fde047 64px 86px, transparent 0), #7c3aed;
  box-shadow: inset 0 26px 0 -2px rgb(0 0 0 / 14%);
}
.a::before, .a::after {
  content: "";
  position: absolute;
  bottom: 100%;
  width: 44px;
  height: 34px;
  border: 9px solid #fde047;
  box-sizing: border-box;
}
.a::before {
  right: 75px;
  border-radius: 50% 50% 0 50%;
}
.a::after {
  left: 75px;
  border-radius: 50% 50% 50% 0;
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `margin`, `border-radius`, `background`, `box-shadow`, `content`, `bottom`, `border`, `box-sizing`, `right`, `left`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `margin`, `border-radius`, `background`, `box-shadow`, `content`, `bottom`, `border`, `box-sizing`, `right`, `left`' } } },
    { h: { en: 'Ice cream', hi: 'Ice cream' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`120px\` wide, \`150px\` high, outer distance \`90px 20px 10px\`, ground \`repeating-linear-gradient(45deg, rgb(120 53 15 / 40%) 0 3px, transparent 3px 16px) 0 0 / 100% 100%, repeating-linear-gradient(-45deg, rgb(120 53 15 / 40%) 0 3px, transparent 3px 16px), #f5b264\`, corners \`0 0 100% 100% / 0 0 100% 100%\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, \`-84px\` from the top, \`-4px\` from the left, \`128px\` wide, \`104px\` high, corners \`64px 64px 22px 22px\`, ground \`radial-gradient(circle at 35% 30%, #ffe4ef, #f9a8d4 60%, #ec4899)\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`120px\` chauda, \`150px\` ooncha, bahar \`90px 20px 10px\` doori, zameen \`repeating-linear-gradient(45deg, rgb(120 53 15 / 40%) 0 3px, transparent 3px 16px) 0 0 / 100% 100%, repeating-linear-gradient(-45deg, rgb(120 53 15 / 40%) 0 3px, transparent 3px 16px), #f5b264\`, kone \`0 0 100% 100% / 0 0 100% 100%\`
- **\`.a::before\`**: content \`""\`, parent par aazaad, upar se \`-84px\`, left se \`-4px\`, \`128px\` chauda, \`104px\` ooncha, kone \`64px 64px 22px 22px\`, zameen \`radial-gradient(circle at 35% 30%, #ffe4ef, #f9a8d4 60%, #ec4899)\`` }, html: `<div class="a">
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  width: 120px;\\n  height: 150px;\\n  margin: 90px 20px 10px;\\n  background: repeating-linear-gradient(45deg, rgb(120 53 15 / 40%) 0 3px, transparent 3px 16px) 0 0 / 100% 100%, repeating-linear-gradient(-45deg, rgb(120 53 15 / 40%) 0 3px, transparent 3px 16px), #f5b264;\\n  border-radius: 0 0 100% 100% / 0 0 100% 100%;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: -84px;\\n  left: -4px;\\n  width: 128px;\\n  height: 104px;\\n  border-radius: 64px 64px 22px 22px;\\n  background: radial-gradient(circle at 35% 30%, #ffe4ef, #f9a8d4 60%, #ec4899);\\n}");', solution: `.a {
  position: relative;
  width: 120px;
  height: 150px;
  margin: 90px 20px 10px;
  background: repeating-linear-gradient(45deg, rgb(120 53 15 / 40%) 0 3px, transparent 3px 16px) 0 0 / 100% 100%, repeating-linear-gradient(-45deg, rgb(120 53 15 / 40%) 0 3px, transparent 3px 16px), #f5b264;
  border-radius: 0 0 100% 100% / 0 0 100% 100%;
}
.a::before {
  content: "";
  position: absolute;
  top: -84px;
  left: -4px;
  width: 128px;
  height: 104px;
  border-radius: 64px 64px 22px 22px;
  background: radial-gradient(circle at 35% 30%, #ffe4ef, #f9a8d4 60%, #ec4899);
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `margin`, `background`, `border-radius`, `content`, `top`, `left`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `margin`, `background`, `border-radius`, `content`, `top`, `left`' } } },
    { h: { en: 'Sailing boat', hi: 'Paal wali naav' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: what sticks out is cut off, \`240px\` high, ground \`linear-gradient(#bae6fd 70%, #0369a1 70%)\`
- **\`.a\`**: the reference for what lies on it, \`150px\` wide, \`34px\` high, outer distance \`140px auto 0\`, ground \`#92400e\`, corners \`0 0 60px 60px\`, animation \`w 3s ease-in-out infinite alternate\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, \`78px\` from the left, \`42px\` from the bottom, \`62px\` wide, \`92px\` high, ground \`white\`, cut out with \`polygon(0 0, 100% 100%, 0 100%)\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, \`24px\` from the left, \`42px\` from the bottom, \`46px\` wide, \`76px\` high, ground \`#f87171\`, cut out with \`polygon(100% 0, 100% 100%, 0 100%)\`
- \`@keyframes w\`: \`from\` turned by \`-4deg\`; \`to\` turned by \`4deg\`, moved by \`10px 4px\``, hi: `Design sheet:

- **\`.p\`**: jo bahar nikle wo kata, \`240px\` ooncha, zameen \`linear-gradient(#bae6fd 70%, #0369a1 70%)\`
- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`150px\` chauda, \`34px\` ooncha, bahar \`140px auto 0\` doori, zameen \`#92400e\`, kone \`0 0 60px 60px\`, animation \`w 3s ease-in-out infinite alternate\`
- **\`.a::before\`**: content \`""\`, parent par aazaad, left se \`78px\`, neeche se \`42px\`, \`62px\` chauda, \`92px\` ooncha, zameen \`white\`, \`polygon(0 0, 100% 100%, 0 100%)\` se kata
- **\`.a::after\`**: content \`""\`, parent par aazaad, left se \`24px\`, neeche se \`42px\`, \`46px\` chauda, \`76px\` ooncha, zameen \`#f87171\`, \`polygon(100% 0, 100% 100%, 0 100%)\` se kata
- \`@keyframes w\`: \`from\` \`-4deg\` ghooma; \`to\` \`4deg\` ghooma, \`10px 4px\` khiska` }, html: `<div class="p">
  <div class="a">
  </div>
</div>`, starter: `.p {

}
.a {

}
.a::before {

}
.a::after {

}
@keyframes w {
  from {

  }
  to {

  }
}`, test: 'return sheet(".p {\\n  overflow: hidden;\\n  height: 240px;\\n  background: linear-gradient(#bae6fd 70%, #0369a1 70%);\\n}\\n.a {\\n  position: relative;\\n  width: 150px;\\n  height: 34px;\\n  margin: 140px auto 0;\\n  background: #92400e;\\n  border-radius: 0 0 60px 60px;\\n  animation: w 3s ease-in-out infinite alternate;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 78px;\\n  bottom: 42px;\\n  width: 62px;\\n  height: 92px;\\n  background: white;\\n  clip-path: polygon(0 0, 100% 100%, 0 100%);\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 24px;\\n  bottom: 42px;\\n  width: 46px;\\n  height: 76px;\\n  background: #f87171;\\n  clip-path: polygon(100% 0, 100% 100%, 0 100%);\\n}\\n@keyframes w {\\n  from {\\n    rotate: -4deg;\\n  }\\n  to {\\n    rotate: 4deg;\\n    translate: 10px 4px;\\n  }\\n}");', solution: `.p {
  overflow: hidden;
  height: 240px;
  background: linear-gradient(#bae6fd 70%, #0369a1 70%);
}
.a {
  position: relative;
  width: 150px;
  height: 34px;
  margin: 140px auto 0;
  background: #92400e;
  border-radius: 0 0 60px 60px;
  animation: w 3s ease-in-out infinite alternate;
}
.a::before {
  content: "";
  position: absolute;
  left: 78px;
  bottom: 42px;
  width: 62px;
  height: 92px;
  background: white;
  clip-path: polygon(0 0, 100% 100%, 0 100%);
}
.a::after {
  content: "";
  position: absolute;
  left: 24px;
  bottom: 42px;
  width: 46px;
  height: 76px;
  background: #f87171;
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
}
@keyframes w {
  from {
    rotate: -4deg;
  }
  to {
    rotate: 4deg;
    translate: 10px 4px;
  }
}`, hint: { en: 'Properties you need: `overflow`, `height`, `background`, `position`, `width`, `margin`, `border-radius`, `animation`, `content`, `left`, `bottom`, `clip-path`, `rotate`, `translate`', hi: 'Ye properties lagengi: `overflow`, `height`, `background`, `position`, `width`, `margin`, `border-radius`, `animation`, `content`, `left`, `bottom`, `clip-path`, `rotate`, `translate`' } } },
    { h: { en: 'Snowman', hi: 'Snowman' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`260px\` high, \`50px\` air above, padding and border count into the width, ground \`linear-gradient(#93c5fd 78%, white 78%)\`
- **\`.a\`**: the reference for what lies on it, \`70px\` wide, \`70px\` high, in the middle of the page (automatic margin left and right), round as a circle, ground \`radial-gradient(circle at 34% 40%, #111827 0 5px, transparent 6px), radial-gradient(circle at 66% 40%, #111827 0 5px, transparent 6px), white\`, shadow \`0 84px 0 24px white\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, \`33px\` from the left, \`34px\` from the top, \`40px\` wide, \`12px\` high, ground \`#f97316\`, cut out with \`polygon(0 0, 100% 50%, 0 100%)\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, \`6px\` from the left, \`-34px\` from the top, \`58px\` wide, \`40px\` high, ground \`linear-gradient(#111827 30px, #dc2626 0)\``, hi: `Design sheet:

- **\`.p\`**: \`260px\` ooncha, upar \`50px\` hawa, padding aur border chaudai mein gine, zameen \`linear-gradient(#93c5fd 78%, white 78%)\`
- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`70px\` chauda, \`70px\` ooncha, page ke beech (left-right automatic margin), gol, circle jaisa, zameen \`radial-gradient(circle at 34% 40%, #111827 0 5px, transparent 6px), radial-gradient(circle at 66% 40%, #111827 0 5px, transparent 6px), white\`, shadow \`0 84px 0 24px white\`
- **\`.a::before\`**: content \`""\`, parent par aazaad, left se \`33px\`, upar se \`34px\`, \`40px\` chauda, \`12px\` ooncha, zameen \`#f97316\`, \`polygon(0 0, 100% 50%, 0 100%)\` se kata
- **\`.a::after\`**: content \`""\`, parent par aazaad, left se \`6px\`, upar se \`-34px\`, \`58px\` chauda, \`40px\` ooncha, zameen \`linear-gradient(#111827 30px, #dc2626 0)\`` }, html: `<div class="p">
  <div class="a">
  </div>
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 260px;\\n  padding-top: 50px;\\n  box-sizing: border-box;\\n  background: linear-gradient(#93c5fd 78%, white 78%);\\n}\\n.a {\\n  position: relative;\\n  width: 70px;\\n  height: 70px;\\n  margin: 0 auto;\\n  border-radius: 50%;\\n  background: radial-gradient(circle at 34% 40%, #111827 0 5px, transparent 6px), radial-gradient(circle at 66% 40%, #111827 0 5px, transparent 6px), white;\\n  box-shadow: 0 84px 0 24px white;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 33px;\\n  top: 34px;\\n  width: 40px;\\n  height: 12px;\\n  background: #f97316;\\n  clip-path: polygon(0 0, 100% 50%, 0 100%);\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 6px;\\n  top: -34px;\\n  width: 58px;\\n  height: 40px;\\n  background: linear-gradient(#111827 30px, #dc2626 0);\\n}");', solution: `.p {
  height: 260px;
  padding-top: 50px;
  box-sizing: border-box;
  background: linear-gradient(#93c5fd 78%, white 78%);
}
.a {
  position: relative;
  width: 70px;
  height: 70px;
  margin: 0 auto;
  border-radius: 50%;
  background: radial-gradient(circle at 34% 40%, #111827 0 5px, transparent 6px), radial-gradient(circle at 66% 40%, #111827 0 5px, transparent 6px), white;
  box-shadow: 0 84px 0 24px white;
}
.a::before {
  content: "";
  position: absolute;
  left: 33px;
  top: 34px;
  width: 40px;
  height: 12px;
  background: #f97316;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}
.a::after {
  content: "";
  position: absolute;
  left: 6px;
  top: -34px;
  width: 58px;
  height: 40px;
  background: linear-gradient(#111827 30px, #dc2626 0);
}`, hint: { en: 'Properties you need: `height`, `padding-top`, `box-sizing`, `background`, `position`, `width`, `margin`, `border-radius`, `box-shadow`, `content`, `left`, `top`, `clip-path`', hi: 'Ye properties lagengi: `height`, `padding-top`, `box-sizing`, `background`, `position`, `width`, `margin`, `border-radius`, `box-shadow`, `content`, `left`, `top`, `clip-path`' } } },
    { h: { en: 'Flag in the wind', hi: 'Hawa mein jhanda' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: its children side by side, \`200px\` high, \`8px\` air on the left, line on the left \`8px solid #78716c\`
- **\`.a i\`**: \`30px\` wide, \`110px\` high, ground \`linear-gradient(#0f766e 50%, #fcd34d 0)\`, animation \`w 1.4s ease-in-out infinite alternate\`
- **\`.a i:nth-child(2)\`**: the animation waits \`-0.2s\`
- **\`.a i:nth-child(3)\`**: the animation waits \`-0.4s\`
- **\`.a i:nth-child(4)\`**: the animation waits \`-0.6s\`
- **\`.a i:nth-child(5)\`**: the animation waits \`-0.8s\`
- **\`.a i:nth-child(6)\`**: the animation waits \`-1s\`
- \`@keyframes w\`: \`from\` moved by \`0 -6px\`; \`to\` moved by \`0 8px\``, hi: `Design sheet:

- **\`.a\`**: bachche saath-saath, \`200px\` ooncha, left mein \`8px\` hawa, left mein line \`8px solid #78716c\`
- **\`.a i\`**: \`30px\` chauda, \`110px\` ooncha, zameen \`linear-gradient(#0f766e 50%, #fcd34d 0)\`, animation \`w 1.4s ease-in-out infinite alternate\`
- **\`.a i:nth-child(2)\`**: animation \`-0.2s\` ruke
- **\`.a i:nth-child(3)\`**: animation \`-0.4s\` ruke
- **\`.a i:nth-child(4)\`**: animation \`-0.6s\` ruke
- **\`.a i:nth-child(5)\`**: animation \`-0.8s\` ruke
- **\`.a i:nth-child(6)\`**: animation \`-1s\` ruke
- \`@keyframes w\`: \`from\` \`0 -6px\` khiska; \`to\` \`0 8px\` khiska` }, html: `<div class="a">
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
</div>`, starter: '', test: 'return sheet(".a {\\n  display: flex;\\n  height: 200px;\\n  padding-left: 8px;\\n  border-left: 8px solid #78716c;\\n}\\n.a i {\\n  width: 30px;\\n  height: 110px;\\n  background: linear-gradient(#0f766e 50%, #fcd34d 0);\\n  animation: w 1.4s ease-in-out infinite alternate;\\n}\\n.a i:nth-child(2) {\\n  animation-delay: -0.2s;\\n}\\n.a i:nth-child(3) {\\n  animation-delay: -0.4s;\\n}\\n.a i:nth-child(4) {\\n  animation-delay: -0.6s;\\n}\\n.a i:nth-child(5) {\\n  animation-delay: -0.8s;\\n}\\n.a i:nth-child(6) {\\n  animation-delay: -1s;\\n}\\n@keyframes w {\\n  from {\\n    translate: 0 -6px;\\n  }\\n  to {\\n    translate: 0 8px;\\n  }\\n}");', solution: `.a {
  display: flex;
  height: 200px;
  padding-left: 8px;
  border-left: 8px solid #78716c;
}
.a i {
  width: 30px;
  height: 110px;
  background: linear-gradient(#0f766e 50%, #fcd34d 0);
  animation: w 1.4s ease-in-out infinite alternate;
}
.a i:nth-child(2) {
  animation-delay: -0.2s;
}
.a i:nth-child(3) {
  animation-delay: -0.4s;
}
.a i:nth-child(4) {
  animation-delay: -0.6s;
}
.a i:nth-child(5) {
  animation-delay: -0.8s;
}
.a i:nth-child(6) {
  animation-delay: -1s;
}
@keyframes w {
  from {
    translate: 0 -6px;
  }
  to {
    translate: 0 8px;
  }
}`, hint: { en: 'Properties you need: `display`, `height`, `padding-left`, `border-left`, `width`, `background`, `animation`, `animation-delay`, `translate`', hi: 'Ye properties lagengi: `display`, `height`, `padding-left`, `border-left`, `width`, `background`, `animation`, `animation-delay`, `translate`' } } },
    { h: { en: 'Phone', hi: 'Phone' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`170px\` wide, \`340px\` high, \`10px\` air inside, padding and border count into the width, corners \`34px\`, ground \`#18181b\`, shadow \`0 24px 50px rgb(0 0 0 / 35%), inset 0 0 0 2px #52525b\`
- **\`.a img\`**: \`100%\` wide, \`100%\` high, corners \`25px\`, the picture fills its place without being squeezed
- **\`.a::before\`**: content \`""\`, lies freely on its parent, \`20px\` from the top, \`50%\` from the left, \`56px\` wide, \`16px\` high, ends round like a pill (\`99px\`), ground \`#18181b\`, moved by \`-50% 0\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`170px\` chauda, \`340px\` ooncha, andar \`10px\` hawa, padding aur border chaudai mein gine, kone \`34px\`, zameen \`#18181b\`, shadow \`0 24px 50px rgb(0 0 0 / 35%), inset 0 0 0 2px #52525b\`
- **\`.a img\`**: \`100%\` chauda, \`100%\` ooncha, kone \`25px\`, picture bina dabe apni jagah bhare
- **\`.a::before\`**: content \`""\`, parent par aazaad, upar se \`20px\`, left se \`50%\`, \`56px\` chauda, \`16px\` ooncha, dono sire capsule jaise gol (\`99px\`), zameen \`#18181b\`, \`-50% 0\` khiska` }, html: `<div class="a">
  <img src="photos/larch.jpg" alt="Autumn trees">
</div>`, starter: `.a {

}
.a img {

}
.a::before {

}`, test: 'return sheet(".a {\\n  position: relative;\\n  width: 170px;\\n  height: 340px;\\n  padding: 10px;\\n  box-sizing: border-box;\\n  border-radius: 34px;\\n  background: #18181b;\\n  box-shadow: 0 24px 50px rgb(0 0 0 / 35%), inset 0 0 0 2px #52525b;\\n}\\n.a img {\\n  width: 100%;\\n  height: 100%;\\n  border-radius: 25px;\\n  object-fit: cover;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: 20px;\\n  left: 50%;\\n  width: 56px;\\n  height: 16px;\\n  border-radius: 99px;\\n  background: #18181b;\\n  translate: -50% 0;\\n}");', solution: `.a {
  position: relative;
  width: 170px;
  height: 340px;
  padding: 10px;
  box-sizing: border-box;
  border-radius: 34px;
  background: #18181b;
  box-shadow: 0 24px 50px rgb(0 0 0 / 35%), inset 0 0 0 2px #52525b;
}
.a img {
  width: 100%;
  height: 100%;
  border-radius: 25px;
  object-fit: cover;
}
.a::before {
  content: "";
  position: absolute;
  top: 20px;
  left: 50%;
  width: 56px;
  height: 16px;
  border-radius: 99px;
  background: #18181b;
  translate: -50% 0;
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `padding`, `box-sizing`, `border-radius`, `background`, `box-shadow`, `object-fit`, `content`, `top`, `left`, `translate`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `padding`, `box-sizing`, `border-radius`, `background`, `box-shadow`, `object-fit`, `content`, `top`, `left`, `translate`' } } },
    { h: { en: 'Laptop with a page', hi: 'Page wala laptop' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`270px\` wide, outer distance \`10px 26px 40px\`
- **\`.a div\`**: a grid, everything in the middle of its cell, both ways, \`160px\` high, border \`10px solid #27272a\`, corners \`14px 14px 0 0\`, ground \`linear-gradient(135deg, #c4b5fd, #fbcfe8)\`, letters \`#4c1d95\`, font \`800 34px system-ui\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, \`-26px\` from the left, \`-26px\` from the right, \`100%\` from the top, \`14px\` high, corners \`0 0 14px 14px\`, ground \`linear-gradient(#d4d4d8, #a1a1aa)\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`270px\` chauda, bahar \`10px 26px 40px\` doori
- **\`.a div\`**: ek grid, sab apne cell ke beech, dono taraf se, \`160px\` ooncha, border \`10px solid #27272a\`, kone \`14px 14px 0 0\`, zameen \`linear-gradient(135deg, #c4b5fd, #fbcfe8)\`, akshar \`#4c1d95\`, font \`800 34px system-ui\`
- **\`.a::after\`**: content \`""\`, parent par aazaad, left se \`-26px\`, right se \`-26px\`, upar se \`100%\`, \`14px\` ooncha, kone \`0 0 14px 14px\`, zameen \`linear-gradient(#d4d4d8, #a1a1aa)\`` }, html: `<div class="a">
  <div>Hello</div>
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  width: 270px;\\n  margin: 10px 26px 40px;\\n}\\n.a div {\\n  display: grid;\\n  place-items: center;\\n  height: 160px;\\n  border: 10px solid #27272a;\\n  border-radius: 14px 14px 0 0;\\n  background: linear-gradient(135deg, #c4b5fd, #fbcfe8);\\n  color: #4c1d95;\\n  font: 800 34px system-ui;\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: -26px;\\n  right: -26px;\\n  top: 100%;\\n  height: 14px;\\n  border-radius: 0 0 14px 14px;\\n  background: linear-gradient(#d4d4d8, #a1a1aa);\\n}");', solution: `.a {
  position: relative;
  width: 270px;
  margin: 10px 26px 40px;
}
.a div {
  display: grid;
  place-items: center;
  height: 160px;
  border: 10px solid #27272a;
  border-radius: 14px 14px 0 0;
  background: linear-gradient(135deg, #c4b5fd, #fbcfe8);
  color: #4c1d95;
  font: 800 34px system-ui;
}
.a::after {
  content: "";
  position: absolute;
  left: -26px;
  right: -26px;
  top: 100%;
  height: 14px;
  border-radius: 0 0 14px 14px;
  background: linear-gradient(#d4d4d8, #a1a1aa);
}`, hint: { en: 'Properties you need: `position`, `width`, `margin`, `display`, `place-items`, `height`, `border`, `border-radius`, `background`, `color`, `font`, `content`, `left`, `right`, `top`', hi: 'Ye properties lagengi: `position`, `width`, `margin`, `display`, `place-items`, `height`, `border`, `border-radius`, `background`, `color`, `font`, `content`, `left`, `right`, `top`' } } },
  ],
};
