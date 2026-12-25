export default {
  id: 'css-art-2',
  title: { en: 'Pictures drawn with CSS 2', hi: 'CSS se bani pictures 2' },
  blocks: [
    { en: 'Nobody needs a moon made of CSS. But who can draw one with boxes, shadows and gradients can build every design.', hi: 'CSS ka chaand kisi ko nahi chahiye. Par jo box, shadow aur gradient se bana le, wo har design bana lega.' },
    { h: { en: 'Ladybird', hi: 'Ladybug' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`130px\` wide, \`130px\` high, outer distance \`40px 20px 20px\`, round as a circle, ground \`linear-gradient(90deg, transparent 62px, #111827 62px 68px, transparent 0), radial-gradient(circle at 30% 35%, #111827 0 11px, transparent 12px), radial-gradient(circle at 72% 30%, #111827 0 11px, transparent 12px), radial-gradient(circle at 25% 70%, #111827 0 11px, transparent 12px), radial-gradient(circle at 74% 68%, #111827 0 11px, transparent 12px), #dc2626\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, layer \`-1\`, \`-26px\` from the top, \`33px\` from the left, \`64px\` wide, \`50px\` high, round as a circle, ground \`#111827\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`130px\` chauda, \`130px\` ooncha, bahar \`40px 20px 20px\` doori, gol, circle jaisa, zameen \`linear-gradient(90deg, transparent 62px, #111827 62px 68px, transparent 0), radial-gradient(circle at 30% 35%, #111827 0 11px, transparent 12px), radial-gradient(circle at 72% 30%, #111827 0 11px, transparent 12px), radial-gradient(circle at 25% 70%, #111827 0 11px, transparent 12px), radial-gradient(circle at 74% 68%, #111827 0 11px, transparent 12px), #dc2626\`
- **\`.a::before\`**: content \`""\`, parent par aazaad, layer \`-1\`, upar se \`-26px\`, left se \`33px\`, \`64px\` chauda, \`50px\` ooncha, gol, circle jaisa, zameen \`#111827\`` }, html: `<div class="a">
</div>`, starter: `.a {

}
.a::before {

}`, test: 'return sheet(".a {\\n  position: relative;\\n  width: 130px;\\n  height: 130px;\\n  margin: 40px 20px 20px;\\n  border-radius: 50%;\\n  background: linear-gradient(90deg, transparent 62px, #111827 62px 68px, transparent 0), radial-gradient(circle at 30% 35%, #111827 0 11px, transparent 12px), radial-gradient(circle at 72% 30%, #111827 0 11px, transparent 12px), radial-gradient(circle at 25% 70%, #111827 0 11px, transparent 12px), radial-gradient(circle at 74% 68%, #111827 0 11px, transparent 12px), #dc2626;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  z-index: -1;\\n  top: -26px;\\n  left: 33px;\\n  width: 64px;\\n  height: 50px;\\n  border-radius: 50%;\\n  background: #111827;\\n}");', solution: `.a {
  position: relative;
  width: 130px;
  height: 130px;
  margin: 40px 20px 20px;
  border-radius: 50%;
  background: linear-gradient(90deg, transparent 62px, #111827 62px 68px, transparent 0), radial-gradient(circle at 30% 35%, #111827 0 11px, transparent 12px), radial-gradient(circle at 72% 30%, #111827 0 11px, transparent 12px), radial-gradient(circle at 25% 70%, #111827 0 11px, transparent 12px), radial-gradient(circle at 74% 68%, #111827 0 11px, transparent 12px), #dc2626;
}
.a::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: -26px;
  left: 33px;
  width: 64px;
  height: 50px;
  border-radius: 50%;
  background: #111827;
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `margin`, `border-radius`, `background`, `content`, `z-index`, `top`, `left`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `margin`, `border-radius`, `background`, `content`, `z-index`, `top`, `left`' } } },
    { h: { en: 'Cactus in a pot', hi: 'Gamle mein cactus' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`120px\` wide, \`210px\` high
- **\`.a::before\`**: content \`""\`, lies freely on its parent, \`36px\` from the left, \`0\` from the top, \`48px\` wide, \`150px\` high, corners \`24px 24px 0 0\`, ground \`repeating-linear-gradient(90deg, #15803d 0 8px, #22a350 8px 16px)\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, \`14px\` from the left, \`136px\` from the top, \`92px\` wide, \`70px\` high, ground \`#c2410c\`, cut out with \`polygon(0 0, 100% 0, 84% 100%, 16% 100%)\`
- **\`.a i\`**: lies freely on its parent, \`2px\` from the left, \`50px\` from the top, \`26px\` wide, \`46px\` high, border \`14px solid #15803d\`, border width \`0 0 14px 14px\`, corners \`0 0 0 26px\`, padding and border count into the width`, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`120px\` chauda, \`210px\` ooncha
- **\`.a::before\`**: content \`""\`, parent par aazaad, left se \`36px\`, upar se \`0\`, \`48px\` chauda, \`150px\` ooncha, kone \`24px 24px 0 0\`, zameen \`repeating-linear-gradient(90deg, #15803d 0 8px, #22a350 8px 16px)\`
- **\`.a::after\`**: content \`""\`, parent par aazaad, left se \`14px\`, upar se \`136px\`, \`92px\` chauda, \`70px\` ooncha, zameen \`#c2410c\`, \`polygon(0 0, 100% 0, 84% 100%, 16% 100%)\` se kata
- **\`.a i\`**: parent par aazaad, left se \`2px\`, upar se \`50px\`, \`26px\` chauda, \`46px\` ooncha, border \`14px solid #15803d\`, border ki motai \`0 0 14px 14px\`, kone \`0 0 0 26px\`, padding aur border chaudai mein gine` }, html: `<div class="a">
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  width: 120px;\\n  height: 210px;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 36px;\\n  top: 0;\\n  width: 48px;\\n  height: 150px;\\n  border-radius: 24px 24px 0 0;\\n  background: repeating-linear-gradient(90deg, #15803d 0 8px, #22a350 8px 16px);\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 14px;\\n  top: 136px;\\n  width: 92px;\\n  height: 70px;\\n  background: #c2410c;\\n  clip-path: polygon(0 0, 100% 0, 84% 100%, 16% 100%);\\n}\\n.a i {\\n  position: absolute;\\n  left: 2px;\\n  top: 50px;\\n  width: 26px;\\n  height: 46px;\\n  border: 14px solid #15803d;\\n  border-width: 0 0 14px 14px;\\n  border-radius: 0 0 0 26px;\\n  box-sizing: border-box;\\n}");', solution: `.a {
  position: relative;
  width: 120px;
  height: 210px;
}
.a::before {
  content: "";
  position: absolute;
  left: 36px;
  top: 0;
  width: 48px;
  height: 150px;
  border-radius: 24px 24px 0 0;
  background: repeating-linear-gradient(90deg, #15803d 0 8px, #22a350 8px 16px);
}
.a::after {
  content: "";
  position: absolute;
  left: 14px;
  top: 136px;
  width: 92px;
  height: 70px;
  background: #c2410c;
  clip-path: polygon(0 0, 100% 0, 84% 100%, 16% 100%);
}
.a i {
  position: absolute;
  left: 2px;
  top: 50px;
  width: 26px;
  height: 46px;
  border: 14px solid #15803d;
  border-width: 0 0 14px 14px;
  border-radius: 0 0 0 26px;
  box-sizing: border-box;
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `content`, `left`, `top`, `border-radius`, `background`, `clip-path`, `border`, `border-width`, `box-sizing`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `content`, `left`, `top`, `border-radius`, `background`, `clip-path`, `border`, `border-width`, `box-sizing`' } } },
    { h: { en: 'Hot air balloon', hi: 'Garam hawa ka gubbara' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`300px\` high, \`20px\` air inside, padding and border count into the width, ground \`linear-gradient(#7dd3fc, #e0f2fe)\`
- **\`.a\`**: the reference for what lies on it, \`130px\` wide, \`150px\` high, in the middle of the page (automatic margin left and right), corners \`50% 50% 50% 50% / 45% 45% 65% 65%\`, ground \`repeating-linear-gradient(90deg, #e11d48 0 26px, #fbbf24 26px 52px)\`, animation \`f 4s ease-in-out infinite alternate\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, \`48px\` from the left, \`176px\` from the top, \`34px\` wide, \`28px\` high, corners \`0 0 8px 8px\`, ground \`#78350f\`, shadow \`inset 0 5px 0 #92400e\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, \`48px\` from the left, \`142px\` from the top, \`30px\` wide, \`36px\` high, border \`solid #78350f\`, border width \`0 2px\`
- \`@keyframes f\`: \`to\` moved by \`20px 26px\``, hi: `Design sheet:

- **\`.p\`**: \`300px\` ooncha, andar \`20px\` hawa, padding aur border chaudai mein gine, zameen \`linear-gradient(#7dd3fc, #e0f2fe)\`
- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`130px\` chauda, \`150px\` ooncha, page ke beech (left-right automatic margin), kone \`50% 50% 50% 50% / 45% 45% 65% 65%\`, zameen \`repeating-linear-gradient(90deg, #e11d48 0 26px, #fbbf24 26px 52px)\`, animation \`f 4s ease-in-out infinite alternate\`
- **\`.a::after\`**: content \`""\`, parent par aazaad, left se \`48px\`, upar se \`176px\`, \`34px\` chauda, \`28px\` ooncha, kone \`0 0 8px 8px\`, zameen \`#78350f\`, shadow \`inset 0 5px 0 #92400e\`
- **\`.a::before\`**: content \`""\`, parent par aazaad, left se \`48px\`, upar se \`142px\`, \`30px\` chauda, \`36px\` ooncha, border \`solid #78350f\`, border ki motai \`0 2px\`
- \`@keyframes f\`: \`to\` \`20px 26px\` khiska` }, html: `<div class="p">
  <div class="a">
  </div>
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 300px;\\n  padding: 20px;\\n  box-sizing: border-box;\\n  background: linear-gradient(#7dd3fc, #e0f2fe);\\n}\\n.a {\\n  position: relative;\\n  width: 130px;\\n  height: 150px;\\n  margin: 0 auto;\\n  border-radius: 50% 50% 50% 50% / 45% 45% 65% 65%;\\n  background: repeating-linear-gradient(90deg, #e11d48 0 26px, #fbbf24 26px 52px);\\n  animation: f 4s ease-in-out infinite alternate;\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 48px;\\n  top: 176px;\\n  width: 34px;\\n  height: 28px;\\n  border-radius: 0 0 8px 8px;\\n  background: #78350f;\\n  box-shadow: inset 0 5px 0 #92400e;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 48px;\\n  top: 142px;\\n  width: 30px;\\n  height: 36px;\\n  border: solid #78350f;\\n  border-width: 0 2px;\\n}\\n@keyframes f {\\n  to {\\n    translate: 20px 26px;\\n  }\\n}");', solution: `.p {
  height: 300px;
  padding: 20px;
  box-sizing: border-box;
  background: linear-gradient(#7dd3fc, #e0f2fe);
}
.a {
  position: relative;
  width: 130px;
  height: 150px;
  margin: 0 auto;
  border-radius: 50% 50% 50% 50% / 45% 45% 65% 65%;
  background: repeating-linear-gradient(90deg, #e11d48 0 26px, #fbbf24 26px 52px);
  animation: f 4s ease-in-out infinite alternate;
}
.a::after {
  content: "";
  position: absolute;
  left: 48px;
  top: 176px;
  width: 34px;
  height: 28px;
  border-radius: 0 0 8px 8px;
  background: #78350f;
  box-shadow: inset 0 5px 0 #92400e;
}
.a::before {
  content: "";
  position: absolute;
  left: 48px;
  top: 142px;
  width: 30px;
  height: 36px;
  border: solid #78350f;
  border-width: 0 2px;
}
@keyframes f {
  to {
    translate: 20px 26px;
  }
}`, hint: { en: 'Properties you need: `height`, `padding`, `box-sizing`, `background`, `position`, `width`, `margin`, `border-radius`, `animation`, `content`, `left`, `top`, `box-shadow`, `border`, `border-width`, `translate`', hi: 'Ye properties lagengi: `height`, `padding`, `box-sizing`, `background`, `position`, `width`, `margin`, `border-radius`, `animation`, `content`, `left`, `top`, `box-shadow`, `border`, `border-width`, `translate`' } } },
    { h: { en: 'Pencil', hi: 'Pencil' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: \`260px\` wide, \`34px\` high, outer distance \`30px 0\`, ground \`linear-gradient(#fbbf24 33%, #f59e0b 33% 66%, #d97706 66%) 34px 0 / 176px 100% no-repeat, linear-gradient(#f9a8d4, #ec4899) 0 0 / 24px 100% no-repeat, linear-gradient(#e5e7eb, #9ca3af) 24px 0 / 10px 100% no-repeat, linear-gradient(90deg, #fde8c8 80%, #111827 0) 210px 0 / 50px 100% no-repeat\`, cut out with \`polygon(0 0, 81% 0, 100% 50%, 81% 100%, 0 100%)\`, turned by \`-8deg\``, hi: `Design sheet:

- **\`.a\`**: \`260px\` chauda, \`34px\` ooncha, bahar \`30px 0\` doori, zameen \`linear-gradient(#fbbf24 33%, #f59e0b 33% 66%, #d97706 66%) 34px 0 / 176px 100% no-repeat, linear-gradient(#f9a8d4, #ec4899) 0 0 / 24px 100% no-repeat, linear-gradient(#e5e7eb, #9ca3af) 24px 0 / 10px 100% no-repeat, linear-gradient(90deg, #fde8c8 80%, #111827 0) 210px 0 / 50px 100% no-repeat\`, \`polygon(0 0, 81% 0, 100% 50%, 81% 100%, 0 100%)\` se kata, \`-8deg\` ghooma` }, html: `<div class="a">
</div>`, starter: `.a {

}`, test: 'return sheet(".a {\\n  width: 260px;\\n  height: 34px;\\n  margin: 30px 0;\\n  background: linear-gradient(#fbbf24 33%, #f59e0b 33% 66%, #d97706 66%) 34px 0 / 176px 100% no-repeat, linear-gradient(#f9a8d4, #ec4899) 0 0 / 24px 100% no-repeat, linear-gradient(#e5e7eb, #9ca3af) 24px 0 / 10px 100% no-repeat, linear-gradient(90deg, #fde8c8 80%, #111827 0) 210px 0 / 50px 100% no-repeat;\\n  clip-path: polygon(0 0, 81% 0, 100% 50%, 81% 100%, 0 100%);\\n  rotate: -8deg;\\n}");', solution: `.a {
  width: 260px;
  height: 34px;
  margin: 30px 0;
  background: linear-gradient(#fbbf24 33%, #f59e0b 33% 66%, #d97706 66%) 34px 0 / 176px 100% no-repeat, linear-gradient(#f9a8d4, #ec4899) 0 0 / 24px 100% no-repeat, linear-gradient(#e5e7eb, #9ca3af) 24px 0 / 10px 100% no-repeat, linear-gradient(90deg, #fde8c8 80%, #111827 0) 210px 0 / 50px 100% no-repeat;
  clip-path: polygon(0 0, 81% 0, 100% 50%, 81% 100%, 0 100%);
  rotate: -8deg;
}`, hint: { en: 'Properties you need: `width`, `height`, `margin`, `background`, `clip-path`, `rotate`', hi: 'Ye properties lagengi: `width`, `height`, `margin`, `background`, `clip-path`, `rotate`' } } },
    { h: { en: 'Heart from one square', hi: 'Ek chaukor se dil' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`100px\` wide, \`100px\` high, outer distance \`60px\`, ground \`#e11d48\`, turned by \`-45deg\`, animation \`b 1s infinite\`
- **\`.a::before, .a::after\`**: content \`""\`, lies freely on its parent, \`100px\` wide, \`100px\` high, round as a circle, ground \`#e11d48\`
- **\`.a::before\`**: \`-50px\` from the top, \`0\` from the left
- **\`.a::after\`**: \`50px\` from the left, \`0\` from the top
- \`@keyframes b\`: \`30%\` size times \`1.1\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`100px\` chauda, \`100px\` ooncha, bahar \`60px\` doori, zameen \`#e11d48\`, \`-45deg\` ghooma, animation \`b 1s infinite\`
- **\`.a::before, .a::after\`**: content \`""\`, parent par aazaad, \`100px\` chauda, \`100px\` ooncha, gol, circle jaisa, zameen \`#e11d48\`
- **\`.a::before\`**: upar se \`-50px\`, left se \`0\`
- **\`.a::after\`**: left se \`50px\`, upar se \`0\`
- \`@keyframes b\`: \`30%\` size \`1.1\` guna` }, html: `<div class="a">
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  width: 100px;\\n  height: 100px;\\n  margin: 60px;\\n  background: #e11d48;\\n  rotate: -45deg;\\n  animation: b 1s infinite;\\n}\\n.a::before, .a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  width: 100px;\\n  height: 100px;\\n  border-radius: 50%;\\n  background: #e11d48;\\n}\\n.a::before {\\n  top: -50px;\\n  left: 0;\\n}\\n.a::after {\\n  left: 50px;\\n  top: 0;\\n}\\n@keyframes b {\\n  30% {\\n    scale: 1.1;\\n  }\\n}");', solution: `.a {
  position: relative;
  width: 100px;
  height: 100px;
  margin: 60px;
  background: #e11d48;
  rotate: -45deg;
  animation: b 1s infinite;
}
.a::before, .a::after {
  content: "";
  position: absolute;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: #e11d48;
}
.a::before {
  top: -50px;
  left: 0;
}
.a::after {
  left: 50px;
  top: 0;
}
@keyframes b {
  30% {
    scale: 1.1;
  }
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `margin`, `background`, `rotate`, `animation`, `content`, `border-radius`, `top`, `left`, `scale`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `margin`, `background`, `rotate`, `animation`, `content`, `border-radius`, `top`, `left`, `scale`' } } },
    { h: { en: 'Watermelon slice', hi: 'Tarbooz ka tukda' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: \`220px\` wide, \`110px\` high, outer distance \`20px\`, corners \`0 0 220px 220px\`, ground \`radial-gradient(ellipse 4px 7px, #1f2937 90%, transparent) 0 6px / 44px 40px, radial-gradient(circle at 50% 0, #ef4444 0 86px, #fef2f2 87px 95px, #15803d 96px)\``, hi: `Design sheet:

- **\`.a\`**: \`220px\` chauda, \`110px\` ooncha, bahar \`20px\` doori, kone \`0 0 220px 220px\`, zameen \`radial-gradient(ellipse 4px 7px, #1f2937 90%, transparent) 0 6px / 44px 40px, radial-gradient(circle at 50% 0, #ef4444 0 86px, #fef2f2 87px 95px, #15803d 96px)\`` }, html: `<div class="a">
</div>`, starter: '', test: 'return sheet(".a {\\n  width: 220px;\\n  height: 110px;\\n  margin: 20px;\\n  border-radius: 0 0 220px 220px;\\n  background: radial-gradient(ellipse 4px 7px, #1f2937 90%, transparent) 0 6px / 44px 40px, radial-gradient(circle at 50% 0, #ef4444 0 86px, #fef2f2 87px 95px, #15803d 96px);\\n}");', solution: `.a {
  width: 220px;
  height: 110px;
  margin: 20px;
  border-radius: 0 0 220px 220px;
  background: radial-gradient(ellipse 4px 7px, #1f2937 90%, transparent) 0 6px / 44px 40px, radial-gradient(circle at 50% 0, #ef4444 0 86px, #fef2f2 87px 95px, #15803d 96px);
}`, hint: { en: 'Properties you need: `width`, `height`, `margin`, `border-radius`, `background`', hi: 'Ye properties lagengi: `width`, `height`, `margin`, `border-radius`, `background`' } } },
    { h: { en: 'Fried egg', hi: 'Anda' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: \`200px\` wide, \`170px\` high, corners \`58% 42% 48% 52% / 46% 55% 45% 54%\`, ground \`radial-gradient(circle at 44% 42%, #fff7c2 0 8px, transparent 24px), radial-gradient(circle at 50% 50%, #fbbf24 0 38px, transparent 40px), white\`, shadow \`0 10px 24px rgb(0 0 0 / 22%)\``, hi: `Design sheet:

- **\`.a\`**: \`200px\` chauda, \`170px\` ooncha, kone \`58% 42% 48% 52% / 46% 55% 45% 54%\`, zameen \`radial-gradient(circle at 44% 42%, #fff7c2 0 8px, transparent 24px), radial-gradient(circle at 50% 50%, #fbbf24 0 38px, transparent 40px), white\`, shadow \`0 10px 24px rgb(0 0 0 / 22%)\`` }, html: `<div class="a">
</div>`, starter: `.a {

}`, test: 'return sheet(".a {\\n  width: 200px;\\n  height: 170px;\\n  border-radius: 58% 42% 48% 52% / 46% 55% 45% 54%;\\n  background: radial-gradient(circle at 44% 42%, #fff7c2 0 8px, transparent 24px), radial-gradient(circle at 50% 50%, #fbbf24 0 38px, transparent 40px), white;\\n  box-shadow: 0 10px 24px rgb(0 0 0 / 22%);\\n}");', solution: `.a {
  width: 200px;
  height: 170px;
  border-radius: 58% 42% 48% 52% / 46% 55% 45% 54%;
  background: radial-gradient(circle at 44% 42%, #fff7c2 0 8px, transparent 24px), radial-gradient(circle at 50% 50%, #fbbf24 0 38px, transparent 40px), white;
  box-shadow: 0 10px 24px rgb(0 0 0 / 22%);
}`, hint: { en: 'Properties you need: `width`, `height`, `border-radius`, `background`, `box-shadow`', hi: 'Ye properties lagengi: `width`, `height`, `border-radius`, `background`, `box-shadow`' } } },
    { h: { en: 'Train on its rails', hi: 'Patri par train' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: what sticks out is cut off, \`70px 0 26px\` air inside, ground \`repeating-linear-gradient(90deg, #78350f 0 10px, transparent 10px 30px) 0 100% / 100% 12px repeat-x, linear-gradient(#475569, #475569) 0 calc(100% - 12px) / 100% 5px no-repeat, #dbeafe\`
- **\`.a\`**: the reference for what lies on it, \`220px\` wide, \`80px\` high, corners \`12px 50px 6px 6px\`, ground \`repeating-linear-gradient(90deg, transparent 0 14px, #e0f2fe 14px 44px) 0 16px / 180px 26px no-repeat, linear-gradient(#1d4ed8 70%, #fbbf24 0)\`, animation \`r 6s linear infinite\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, distance to the edges \`auto 0 -9px\`, \`18px\` high, ground \`radial-gradient(circle 9px, #111827 95%, transparent) 0 0 / 44px 18px\`
- \`@keyframes r\`: \`from\` moved by \`-230px 0\`; \`to\` moved by \`100vw 0\``, hi: `Design sheet:

- **\`.p\`**: jo bahar nikle wo kata, andar \`70px 0 26px\` hawa, zameen \`repeating-linear-gradient(90deg, #78350f 0 10px, transparent 10px 30px) 0 100% / 100% 12px repeat-x, linear-gradient(#475569, #475569) 0 calc(100% - 12px) / 100% 5px no-repeat, #dbeafe\`
- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`220px\` chauda, \`80px\` ooncha, kone \`12px 50px 6px 6px\`, zameen \`repeating-linear-gradient(90deg, transparent 0 14px, #e0f2fe 14px 44px) 0 16px / 180px 26px no-repeat, linear-gradient(#1d4ed8 70%, #fbbf24 0)\`, animation \`r 6s linear infinite\`
- **\`.a::after\`**: content \`""\`, parent par aazaad, kinaron se \`auto 0 -9px\`, \`18px\` ooncha, zameen \`radial-gradient(circle 9px, #111827 95%, transparent) 0 0 / 44px 18px\`
- \`@keyframes r\`: \`from\` \`-230px 0\` khiska; \`to\` \`100vw 0\` khiska` }, html: `<div class="p">
  <div class="a">
  </div>
</div>`, starter: '', test: 'return sheet(".p {\\n  overflow: hidden;\\n  padding: 70px 0 26px;\\n  background: repeating-linear-gradient(90deg, #78350f 0 10px, transparent 10px 30px) 0 100% / 100% 12px repeat-x, linear-gradient(#475569, #475569) 0 calc(100% - 12px) / 100% 5px no-repeat, #dbeafe;\\n}\\n.a {\\n  position: relative;\\n  width: 220px;\\n  height: 80px;\\n  border-radius: 12px 50px 6px 6px;\\n  background: repeating-linear-gradient(90deg, transparent 0 14px, #e0f2fe 14px 44px) 0 16px / 180px 26px no-repeat, linear-gradient(#1d4ed8 70%, #fbbf24 0);\\n  animation: r 6s linear infinite;\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: auto 0 -9px;\\n  height: 18px;\\n  background: radial-gradient(circle 9px, #111827 95%, transparent) 0 0 / 44px 18px;\\n}\\n@keyframes r {\\n  from {\\n    translate: -230px 0;\\n  }\\n  to {\\n    translate: 100vw 0;\\n  }\\n}");', solution: `.p {
  overflow: hidden;
  padding: 70px 0 26px;
  background: repeating-linear-gradient(90deg, #78350f 0 10px, transparent 10px 30px) 0 100% / 100% 12px repeat-x, linear-gradient(#475569, #475569) 0 calc(100% - 12px) / 100% 5px no-repeat, #dbeafe;
}
.a {
  position: relative;
  width: 220px;
  height: 80px;
  border-radius: 12px 50px 6px 6px;
  background: repeating-linear-gradient(90deg, transparent 0 14px, #e0f2fe 14px 44px) 0 16px / 180px 26px no-repeat, linear-gradient(#1d4ed8 70%, #fbbf24 0);
  animation: r 6s linear infinite;
}
.a::after {
  content: "";
  position: absolute;
  inset: auto 0 -9px;
  height: 18px;
  background: radial-gradient(circle 9px, #111827 95%, transparent) 0 0 / 44px 18px;
}
@keyframes r {
  from {
    translate: -230px 0;
  }
  to {
    translate: 100vw 0;
  }
}`, hint: { en: 'Properties you need: `overflow`, `padding`, `background`, `position`, `width`, `height`, `border-radius`, `animation`, `content`, `inset`, `translate`', hi: 'Ye properties lagengi: `overflow`, `padding`, `background`, `position`, `width`, `height`, `border-radius`, `animation`, `content`, `inset`, `translate`' } } },
    { h: { en: 'Clock that really runs', hi: 'Sach mein chalti ghadi' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`180px\` wide, \`180px\` high, border \`10px solid #1f2937\`, round as a circle, ground \`repeating-conic-gradient(#1f2937 0 1deg, transparent 1deg 30deg), white\`, padding and border count into the width
- **\`.a::before\`**: content \`""\`, lies freely on its parent, distance to the edges \`12px\`, round as a circle, ground \`white\`
- **\`.a i\`**: lies freely on its parent, \`50%\` from the left, \`50%\` from the bottom, \`6px\` wide, \`46px\` high, \`-3px\` distance on the left, corners \`3px\`, ground \`#1f2937\`, the nail for turning at \`bottom\`, animation \`t 43200s linear infinite\`
- **\`.a i:nth-child(2)\`**: \`64px\` high, \`animation-duration: 3600s\`
- **\`.a i:nth-child(3)\`**: \`2px\` wide, \`70px\` high, \`-1px\` distance on the left, ground \`#dc2626\`, \`animation-duration: 60s\`, \`animation-timing-function: steps(60)\`
- \`@keyframes t\`: \`to\` turned by \`1turn\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`180px\` chauda, \`180px\` ooncha, border \`10px solid #1f2937\`, gol, circle jaisa, zameen \`repeating-conic-gradient(#1f2937 0 1deg, transparent 1deg 30deg), white\`, padding aur border chaudai mein gine
- **\`.a::before\`**: content \`""\`, parent par aazaad, kinaron se \`12px\`, gol, circle jaisa, zameen \`white\`
- **\`.a i\`**: parent par aazaad, left se \`50%\`, neeche se \`50%\`, \`6px\` chauda, \`46px\` ooncha, left mein \`-3px\` doori, kone \`3px\`, zameen \`#1f2937\`, ghoomne ki keel \`bottom\` par, animation \`t 43200s linear infinite\`
- **\`.a i:nth-child(2)\`**: \`64px\` ooncha, \`animation-duration: 3600s\`
- **\`.a i:nth-child(3)\`**: \`2px\` chauda, \`70px\` ooncha, left mein \`-1px\` doori, zameen \`#dc2626\`, \`animation-duration: 60s\`, \`animation-timing-function: steps(60)\`
- \`@keyframes t\`: \`to\` \`1turn\` ghooma` }, html: `<div class="a">
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  width: 180px;\\n  height: 180px;\\n  border: 10px solid #1f2937;\\n  border-radius: 50%;\\n  background: repeating-conic-gradient(#1f2937 0 1deg, transparent 1deg 30deg), white;\\n  box-sizing: border-box;\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: 12px;\\n  border-radius: 50%;\\n  background: white;\\n}\\n.a i {\\n  position: absolute;\\n  left: 50%;\\n  bottom: 50%;\\n  width: 6px;\\n  height: 46px;\\n  margin-left: -3px;\\n  border-radius: 3px;\\n  background: #1f2937;\\n  transform-origin: bottom;\\n  animation: t 43200s linear infinite;\\n}\\n.a i:nth-child(2) {\\n  height: 64px;\\n  animation-duration: 3600s;\\n}\\n.a i:nth-child(3) {\\n  width: 2px;\\n  height: 70px;\\n  margin-left: -1px;\\n  background: #dc2626;\\n  animation-duration: 60s;\\n  animation-timing-function: steps(60);\\n}\\n@keyframes t {\\n  to {\\n    rotate: 1turn;\\n  }\\n}");', solution: `.a {
  position: relative;
  width: 180px;
  height: 180px;
  border: 10px solid #1f2937;
  border-radius: 50%;
  background: repeating-conic-gradient(#1f2937 0 1deg, transparent 1deg 30deg), white;
  box-sizing: border-box;
}
.a::before {
  content: "";
  position: absolute;
  inset: 12px;
  border-radius: 50%;
  background: white;
}
.a i {
  position: absolute;
  left: 50%;
  bottom: 50%;
  width: 6px;
  height: 46px;
  margin-left: -3px;
  border-radius: 3px;
  background: #1f2937;
  transform-origin: bottom;
  animation: t 43200s linear infinite;
}
.a i:nth-child(2) {
  height: 64px;
  animation-duration: 3600s;
}
.a i:nth-child(3) {
  width: 2px;
  height: 70px;
  margin-left: -1px;
  background: #dc2626;
  animation-duration: 60s;
  animation-timing-function: steps(60);
}
@keyframes t {
  to {
    rotate: 1turn;
  }
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `border`, `border-radius`, `background`, `box-sizing`, `content`, `inset`, `left`, `bottom`, `margin-left`, `transform-origin`, `animation`, `animation-duration`, `animation-timing-function`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `border`, `border-radius`, `background`, `box-sizing`, `content`, `inset`, `left`, `bottom`, `margin-left`, `transform-origin`, `animation`, `animation-duration`, `animation-timing-function`, `rotate`' } } },
    { h: { en: 'Candle', hi: 'Mombatti' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: a grid, \`place-items: end center\`, \`260px\` high, \`20px\` air below, padding and border count into the width, ground \`radial-gradient(circle at 50% 30%, #7c4a12, #1a1008 60%)\`
- **\`.a\`**: the reference for what lies on it, \`46px\` wide, \`130px\` high, corners \`8px\`, ground \`linear-gradient(90deg, #e7dcc4, #fffaf0 45%, #d8c9a8)\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, \`11px\` from the left, \`calc(100% + 8px)\` from the bottom, \`24px\` wide, \`48px\` high, corners \`50% 50% 50% 50% / 70% 70% 30% 30%\`, ground \`linear-gradient(#fde68a, #f97316)\`, shadow \`0 0 40px 12px rgb(253 186 116 / 60%)\`, the nail for turning at \`bottom\`, animation \`f 0.5s ease-in-out infinite alternate\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, \`21px\` from the left, \`100%\` from the bottom, \`4px\` wide, \`12px\` high, ground \`#292524\`
- \`@keyframes f\`: \`from\` size times \`1 0.94\`, turned by \`-2deg\`; \`to\` size times \`0.94 1.06\`, turned by \`3deg\``, hi: `Design sheet:

- **\`.p\`**: ek grid, \`place-items: end center\`, \`260px\` ooncha, neeche \`20px\` hawa, padding aur border chaudai mein gine, zameen \`radial-gradient(circle at 50% 30%, #7c4a12, #1a1008 60%)\`
- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`46px\` chauda, \`130px\` ooncha, kone \`8px\`, zameen \`linear-gradient(90deg, #e7dcc4, #fffaf0 45%, #d8c9a8)\`
- **\`.a::before\`**: content \`""\`, parent par aazaad, left se \`11px\`, neeche se \`calc(100% + 8px)\`, \`24px\` chauda, \`48px\` ooncha, kone \`50% 50% 50% 50% / 70% 70% 30% 30%\`, zameen \`linear-gradient(#fde68a, #f97316)\`, shadow \`0 0 40px 12px rgb(253 186 116 / 60%)\`, ghoomne ki keel \`bottom\` par, animation \`f 0.5s ease-in-out infinite alternate\`
- **\`.a::after\`**: content \`""\`, parent par aazaad, left se \`21px\`, neeche se \`100%\`, \`4px\` chauda, \`12px\` ooncha, zameen \`#292524\`
- \`@keyframes f\`: \`from\` size \`1 0.94\` guna, \`-2deg\` ghooma; \`to\` size \`0.94 1.06\` guna, \`3deg\` ghooma` }, html: `<div class="p">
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
@keyframes f {
  from {

  }
  to {

  }
}`, test: 'return sheet(".p {\\n  display: grid;\\n  place-items: end center;\\n  height: 260px;\\n  padding-bottom: 20px;\\n  box-sizing: border-box;\\n  background: radial-gradient(circle at 50% 30%, #7c4a12, #1a1008 60%);\\n}\\n.a {\\n  position: relative;\\n  width: 46px;\\n  height: 130px;\\n  border-radius: 8px;\\n  background: linear-gradient(90deg, #e7dcc4, #fffaf0 45%, #d8c9a8);\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 11px;\\n  bottom: calc(100% + 8px);\\n  width: 24px;\\n  height: 48px;\\n  border-radius: 50% 50% 50% 50% / 70% 70% 30% 30%;\\n  background: linear-gradient(#fde68a, #f97316);\\n  box-shadow: 0 0 40px 12px rgb(253 186 116 / 60%);\\n  transform-origin: bottom;\\n  animation: f 0.5s ease-in-out infinite alternate;\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 21px;\\n  bottom: 100%;\\n  width: 4px;\\n  height: 12px;\\n  background: #292524;\\n}\\n@keyframes f {\\n  from {\\n    scale: 1 0.94;\\n    rotate: -2deg;\\n  }\\n  to {\\n    scale: 0.94 1.06;\\n    rotate: 3deg;\\n  }\\n}");', solution: `.p {
  display: grid;
  place-items: end center;
  height: 260px;
  padding-bottom: 20px;
  box-sizing: border-box;
  background: radial-gradient(circle at 50% 30%, #7c4a12, #1a1008 60%);
}
.a {
  position: relative;
  width: 46px;
  height: 130px;
  border-radius: 8px;
  background: linear-gradient(90deg, #e7dcc4, #fffaf0 45%, #d8c9a8);
}
.a::before {
  content: "";
  position: absolute;
  left: 11px;
  bottom: calc(100% + 8px);
  width: 24px;
  height: 48px;
  border-radius: 50% 50% 50% 50% / 70% 70% 30% 30%;
  background: linear-gradient(#fde68a, #f97316);
  box-shadow: 0 0 40px 12px rgb(253 186 116 / 60%);
  transform-origin: bottom;
  animation: f 0.5s ease-in-out infinite alternate;
}
.a::after {
  content: "";
  position: absolute;
  left: 21px;
  bottom: 100%;
  width: 4px;
  height: 12px;
  background: #292524;
}
@keyframes f {
  from {
    scale: 1 0.94;
    rotate: -2deg;
  }
  to {
    scale: 0.94 1.06;
    rotate: 3deg;
  }
}`, hint: { en: 'Properties you need: `display`, `place-items`, `height`, `padding-bottom`, `box-sizing`, `background`, `position`, `width`, `border-radius`, `content`, `left`, `bottom`, `box-shadow`, `transform-origin`, `animation`, `scale`, `rotate`', hi: 'Ye properties lagengi: `display`, `place-items`, `height`, `padding-bottom`, `box-sizing`, `background`, `position`, `width`, `border-radius`, `content`, `left`, `bottom`, `box-shadow`, `transform-origin`, `animation`, `scale`, `rotate`' } } },
  ],
};
