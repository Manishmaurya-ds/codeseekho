export default {
  id: 'css-scene',
  title: { en: 'Little films without a video', hi: 'Bina video ki filmein' },
  blocks: [
    { en: 'Weather, night, waves: everything moves, and the whole film weighs less than one kilobyte.', hi: 'Mausam, raat, lehrein: sab hilta hai, aur poori film ek kilobyte se halki.' },
    { h: { en: 'Rain on a window', hi: 'Khidki par baarish' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, what sticks out is cut off, \`240px\` high, corners \`18px\`, ground \`linear-gradient(#334155, #64748b)\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, distance to the edges \`-200px 0 0\`, ground \`linear-gradient(transparent 60%, rgb(255 255 255 / 60%)) 0 0, linear-gradient(transparent 60%, rgb(255 255 255 / 40%)) 18px 40px\`, size of the pattern \`37px 60px, 53px 80px\`, mask \`repeating-linear-gradient(90deg, black 0 2px, transparent 2px 18px)\`, animation \`r 0.6s linear infinite\`
- \`@keyframes r\`: \`to\` moved by \`0 160px\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`240px\` ooncha, kone \`18px\`, zameen \`linear-gradient(#334155, #64748b)\`
- **\`.a::before\`**: content \`""\`, parent par aazaad, kinaron se \`-200px 0 0\`, zameen \`linear-gradient(transparent 60%, rgb(255 255 255 / 60%)) 0 0, linear-gradient(transparent 60%, rgb(255 255 255 / 40%)) 18px 40px\`, pattern ka size \`37px 60px, 53px 80px\`, mask \`repeating-linear-gradient(90deg, black 0 2px, transparent 2px 18px)\`, animation \`r 0.6s linear infinite\`
- \`@keyframes r\`: \`to\` \`0 160px\` khiska` }, html: `<div class="a">
</div>`, starter: `.a {

}
.a::before {

}
@keyframes r {
  to {

  }
}`, test: 'return sheet(".a {\\n  position: relative;\\n  overflow: hidden;\\n  height: 240px;\\n  border-radius: 18px;\\n  background: linear-gradient(#334155, #64748b);\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: -200px 0 0;\\n  background: linear-gradient(transparent 60%, rgb(255 255 255 / 60%)) 0 0, linear-gradient(transparent 60%, rgb(255 255 255 / 40%)) 18px 40px;\\n  background-size: 37px 60px, 53px 80px;\\n  mask: repeating-linear-gradient(90deg, black 0 2px, transparent 2px 18px);\\n  animation: r 0.6s linear infinite;\\n}\\n@keyframes r {\\n  to {\\n    translate: 0 160px;\\n  }\\n}");', solution: `.a {
  position: relative;
  overflow: hidden;
  height: 240px;
  border-radius: 18px;
  background: linear-gradient(#334155, #64748b);
}
.a::before {
  content: "";
  position: absolute;
  inset: -200px 0 0;
  background: linear-gradient(transparent 60%, rgb(255 255 255 / 60%)) 0 0, linear-gradient(transparent 60%, rgb(255 255 255 / 40%)) 18px 40px;
  background-size: 37px 60px, 53px 80px;
  mask: repeating-linear-gradient(90deg, black 0 2px, transparent 2px 18px);
  animation: r 0.6s linear infinite;
}
@keyframes r {
  to {
    translate: 0 160px;
  }
}`, hint: { en: 'Properties you need: `position`, `overflow`, `height`, `border-radius`, `background`, `content`, `inset`, `background-size`, `mask`, `animation`, `translate`', hi: 'Ye properties lagengi: `position`, `overflow`, `height`, `border-radius`, `background`, `content`, `inset`, `background-size`, `mask`, `animation`, `translate`' } } },
    { h: { en: 'Sun goes down, moon comes up', hi: 'Sooraj dooba, chaand nikla' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, what sticks out is cut off, \`220px\` high, ground \`#7dd3fc\`, animation \`s 8s linear infinite alternate\`
- **\`.a i\`**: lies freely on its parent, \`50%\` from the left, \`110%\` from the top, \`360px\` wide, \`360px\` high, outer distance \`-180px 0 0 -180px\`, ground \`radial-gradient(circle at 50% 24px, #fde047 0 22px, transparent 23px), radial-gradient(circle at 50% calc(100% - 24px), #f8fafc 0 20px, transparent 21px)\`, animation \`t 8s linear infinite alternate\`
- \`@keyframes s\`: \`40%\` ground \`#fb923c\`; \`to\` ground \`#1e1b4b\`
- \`@keyframes t\`: \`to\` turned by \`180deg\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`220px\` ooncha, zameen \`#7dd3fc\`, animation \`s 8s linear infinite alternate\`
- **\`.a i\`**: parent par aazaad, left se \`50%\`, upar se \`110%\`, \`360px\` chauda, \`360px\` ooncha, bahar \`-180px 0 0 -180px\` doori, zameen \`radial-gradient(circle at 50% 24px, #fde047 0 22px, transparent 23px), radial-gradient(circle at 50% calc(100% - 24px), #f8fafc 0 20px, transparent 21px)\`, animation \`t 8s linear infinite alternate\`
- \`@keyframes s\`: \`40%\` zameen \`#fb923c\`; \`to\` zameen \`#1e1b4b\`
- \`@keyframes t\`: \`to\` \`180deg\` ghooma` }, html: `<div class="a">
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  overflow: hidden;\\n  height: 220px;\\n  background: #7dd3fc;\\n  animation: s 8s linear infinite alternate;\\n}\\n.a i {\\n  position: absolute;\\n  left: 50%;\\n  top: 110%;\\n  width: 360px;\\n  height: 360px;\\n  margin: -180px 0 0 -180px;\\n  background: radial-gradient(circle at 50% 24px, #fde047 0 22px, transparent 23px), radial-gradient(circle at 50% calc(100% - 24px), #f8fafc 0 20px, transparent 21px);\\n  animation: t 8s linear infinite alternate;\\n}\\n@keyframes s {\\n  40% {\\n    background-color: #fb923c;\\n  }\\n  to {\\n    background-color: #1e1b4b;\\n  }\\n}\\n@keyframes t {\\n  to {\\n    rotate: 180deg;\\n  }\\n}");', solution: `.a {
  position: relative;
  overflow: hidden;
  height: 220px;
  background: #7dd3fc;
  animation: s 8s linear infinite alternate;
}
.a i {
  position: absolute;
  left: 50%;
  top: 110%;
  width: 360px;
  height: 360px;
  margin: -180px 0 0 -180px;
  background: radial-gradient(circle at 50% 24px, #fde047 0 22px, transparent 23px), radial-gradient(circle at 50% calc(100% - 24px), #f8fafc 0 20px, transparent 21px);
  animation: t 8s linear infinite alternate;
}
@keyframes s {
  40% {
    background-color: #fb923c;
  }
  to {
    background-color: #1e1b4b;
  }
}
@keyframes t {
  to {
    rotate: 180deg;
  }
}`, hint: { en: 'Properties you need: `position`, `overflow`, `height`, `background`, `animation`, `left`, `top`, `width`, `margin`, `background-color`, `rotate`', hi: 'Ye properties lagengi: `position`, `overflow`, `height`, `background`, `animation`, `left`, `top`, `width`, `margin`, `background-color`, `rotate`' } } },
    { h: { en: 'Bubbles in a glass', hi: 'Glass mein bulbule' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, what sticks out is cut off, \`120px\` wide, \`220px\` high, border \`5px solid #cbd5e1\`, line above \`0\`, corners \`0 0 26px 26px\`, ground \`linear-gradient(transparent 20%, #f59e0b 20%, #fbbf24)\`
- **\`.a i\`**: lies freely on its parent, \`-14px\` from the bottom, \`24px\` from the left, \`12px\` wide, \`12px\` high, round as a circle, ground \`rgb(255 255 255 / 70%)\`, animation \`b 2.4s linear infinite\`
- **\`.a i:nth-child(2)\`**: \`52px\` from the left, the animation waits \`0.7s\`
- **\`.a i:nth-child(3)\`**: \`78px\` from the left, the animation waits \`1.3s\`
- **\`.a i:nth-child(4)\`**: \`38px\` from the left, the animation waits \`1.8s\`
- \`@keyframes b\`: \`to\` moved by \`4px -170px\`, opacity \`0\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`120px\` chauda, \`220px\` ooncha, border \`5px solid #cbd5e1\`, upar line \`0\`, kone \`0 0 26px 26px\`, zameen \`linear-gradient(transparent 20%, #f59e0b 20%, #fbbf24)\`
- **\`.a i\`**: parent par aazaad, neeche se \`-14px\`, left se \`24px\`, \`12px\` chauda, \`12px\` ooncha, gol, circle jaisa, zameen \`rgb(255 255 255 / 70%)\`, animation \`b 2.4s linear infinite\`
- **\`.a i:nth-child(2)\`**: left se \`52px\`, animation \`0.7s\` ruke
- **\`.a i:nth-child(3)\`**: left se \`78px\`, animation \`1.3s\` ruke
- **\`.a i:nth-child(4)\`**: left se \`38px\`, animation \`1.8s\` ruke
- \`@keyframes b\`: \`to\` \`4px -170px\` khiska, opacity \`0\`` }, html: `<div class="a">
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  overflow: hidden;\\n  width: 120px;\\n  height: 220px;\\n  border: 5px solid #cbd5e1;\\n  border-top: 0;\\n  border-radius: 0 0 26px 26px;\\n  background: linear-gradient(transparent 20%, #f59e0b 20%, #fbbf24);\\n}\\n.a i {\\n  position: absolute;\\n  bottom: -14px;\\n  left: 24px;\\n  width: 12px;\\n  height: 12px;\\n  border-radius: 50%;\\n  background: rgb(255 255 255 / 70%);\\n  animation: b 2.4s linear infinite;\\n}\\n.a i:nth-child(2) {\\n  left: 52px;\\n  animation-delay: 0.7s;\\n}\\n.a i:nth-child(3) {\\n  left: 78px;\\n  animation-delay: 1.3s;\\n}\\n.a i:nth-child(4) {\\n  left: 38px;\\n  animation-delay: 1.8s;\\n}\\n@keyframes b {\\n  to {\\n    translate: 4px -170px;\\n    opacity: 0;\\n  }\\n}");', solution: `.a {
  position: relative;
  overflow: hidden;
  width: 120px;
  height: 220px;
  border: 5px solid #cbd5e1;
  border-top: 0;
  border-radius: 0 0 26px 26px;
  background: linear-gradient(transparent 20%, #f59e0b 20%, #fbbf24);
}
.a i {
  position: absolute;
  bottom: -14px;
  left: 24px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgb(255 255 255 / 70%);
  animation: b 2.4s linear infinite;
}
.a i:nth-child(2) {
  left: 52px;
  animation-delay: 0.7s;
}
.a i:nth-child(3) {
  left: 78px;
  animation-delay: 1.3s;
}
.a i:nth-child(4) {
  left: 38px;
  animation-delay: 1.8s;
}
@keyframes b {
  to {
    translate: 4px -170px;
    opacity: 0;
  }
}`, hint: { en: 'Properties you need: `position`, `overflow`, `width`, `height`, `border`, `border-top`, `border-radius`, `background`, `bottom`, `left`, `animation`, `animation-delay`, `translate`, `opacity`', hi: 'Ye properties lagengi: `position`, `overflow`, `width`, `height`, `border`, `border-top`, `border-radius`, `background`, `bottom`, `left`, `animation`, `animation-delay`, `translate`, `opacity`' } } },
    { h: { en: 'Falling snow in three depths', hi: 'Teen gehraai mein barf' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: \`240px\` high, ground \`radial-gradient(white 3px, transparent 4px) 0 0 / 90px 90px, radial-gradient(white 2px, transparent 3px) 20px 30px / 60px 60px, radial-gradient(rgb(255 255 255 / 70%) 1px, transparent 2px) 10px 10px / 34px 34px, linear-gradient(#1e3a5f, #6b8fb5)\`, animation \`f 6s linear infinite\`
- \`@keyframes f\`: \`to\` the pattern starts at \`20px 360px, 30px 210px, 10px 146px, 0 0\``, hi: `Design sheet:

- **\`.a\`**: \`240px\` ooncha, zameen \`radial-gradient(white 3px, transparent 4px) 0 0 / 90px 90px, radial-gradient(white 2px, transparent 3px) 20px 30px / 60px 60px, radial-gradient(rgb(255 255 255 / 70%) 1px, transparent 2px) 10px 10px / 34px 34px, linear-gradient(#1e3a5f, #6b8fb5)\`, animation \`f 6s linear infinite\`
- \`@keyframes f\`: \`to\` pattern \`20px 360px, 30px 210px, 10px 146px, 0 0\` se shuru` }, html: `<div class="a">
</div>`, starter: `.a {

}
@keyframes f {
  to {

  }
}`, test: 'return sheet(".a {\\n  height: 240px;\\n  background: radial-gradient(white 3px, transparent 4px) 0 0 / 90px 90px, radial-gradient(white 2px, transparent 3px) 20px 30px / 60px 60px, radial-gradient(rgb(255 255 255 / 70%) 1px, transparent 2px) 10px 10px / 34px 34px, linear-gradient(#1e3a5f, #6b8fb5);\\n  animation: f 6s linear infinite;\\n}\\n@keyframes f {\\n  to {\\n    background-position: 20px 360px, 30px 210px, 10px 146px, 0 0;\\n  }\\n}");', solution: `.a {
  height: 240px;
  background: radial-gradient(white 3px, transparent 4px) 0 0 / 90px 90px, radial-gradient(white 2px, transparent 3px) 20px 30px / 60px 60px, radial-gradient(rgb(255 255 255 / 70%) 1px, transparent 2px) 10px 10px / 34px 34px, linear-gradient(#1e3a5f, #6b8fb5);
  animation: f 6s linear infinite;
}
@keyframes f {
  to {
    background-position: 20px 360px, 30px 210px, 10px 146px, 0 0;
  }
}`, hint: { en: 'Properties you need: `height`, `background`, `animation`, `background-position`', hi: 'Ye properties lagengi: `height`, `background`, `animation`, `background-position`' } } },
    { h: { en: 'Waves', hi: 'Lehrein' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, what sticks out is cut off, \`200px\` high, ground \`linear-gradient(#fde68a, #fdba74)\`
- **\`.a::before, .a::after\`**: content \`""\`, lies freely on its parent, \`0\` from the left, \`0\` from the bottom, \`200%\` wide, \`90px\` high, ground \`radial-gradient(ellipse at 50% 100%, #0284c7 0 68%, transparent 69%) 0 0 / 160px 90px\`, animation \`w 5s linear infinite\`
- **\`.a::after\`**: \`60px\` high, ground \`radial-gradient(ellipse at 50% 100%, #0c4a6e 0 68%, transparent 69%) 0 0 / 120px 60px\`, \`animation-duration: 3s\`, \`animation-direction: reverse\`
- \`@keyframes w\`: \`to\` moved by \`-480px 0\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`200px\` ooncha, zameen \`linear-gradient(#fde68a, #fdba74)\`
- **\`.a::before, .a::after\`**: content \`""\`, parent par aazaad, left se \`0\`, neeche se \`0\`, \`200%\` chauda, \`90px\` ooncha, zameen \`radial-gradient(ellipse at 50% 100%, #0284c7 0 68%, transparent 69%) 0 0 / 160px 90px\`, animation \`w 5s linear infinite\`
- **\`.a::after\`**: \`60px\` ooncha, zameen \`radial-gradient(ellipse at 50% 100%, #0c4a6e 0 68%, transparent 69%) 0 0 / 120px 60px\`, \`animation-duration: 3s\`, \`animation-direction: reverse\`
- \`@keyframes w\`: \`to\` \`-480px 0\` khiska` }, html: `<div class="a">
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  overflow: hidden;\\n  height: 200px;\\n  background: linear-gradient(#fde68a, #fdba74);\\n}\\n.a::before, .a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 0;\\n  bottom: 0;\\n  width: 200%;\\n  height: 90px;\\n  background: radial-gradient(ellipse at 50% 100%, #0284c7 0 68%, transparent 69%) 0 0 / 160px 90px;\\n  animation: w 5s linear infinite;\\n}\\n.a::after {\\n  height: 60px;\\n  background: radial-gradient(ellipse at 50% 100%, #0c4a6e 0 68%, transparent 69%) 0 0 / 120px 60px;\\n  animation-duration: 3s;\\n  animation-direction: reverse;\\n}\\n@keyframes w {\\n  to {\\n    translate: -480px 0;\\n  }\\n}");', solution: `.a {
  position: relative;
  overflow: hidden;
  height: 200px;
  background: linear-gradient(#fde68a, #fdba74);
}
.a::before, .a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 200%;
  height: 90px;
  background: radial-gradient(ellipse at 50% 100%, #0284c7 0 68%, transparent 69%) 0 0 / 160px 90px;
  animation: w 5s linear infinite;
}
.a::after {
  height: 60px;
  background: radial-gradient(ellipse at 50% 100%, #0c4a6e 0 68%, transparent 69%) 0 0 / 120px 60px;
  animation-duration: 3s;
  animation-direction: reverse;
}
@keyframes w {
  to {
    translate: -480px 0;
  }
}`, hint: { en: 'Properties you need: `position`, `overflow`, `height`, `background`, `content`, `left`, `bottom`, `width`, `animation`, `animation-duration`, `animation-direction`, `translate`', hi: 'Ye properties lagengi: `position`, `overflow`, `height`, `background`, `content`, `left`, `bottom`, `width`, `animation`, `animation-duration`, `animation-direction`, `translate`' } } },
    { h: { en: 'A road at night', hi: 'Raat ki sadak' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: \`230px\` high, the eye \`220px\` away, what sticks out is cut off, ground \`linear-gradient(#0f172a 40%, #1e293b 40%)\`
- **\`.a::before\`**: content \`""\`, a line of its own (block), \`220px\` wide, \`460px\` high, outer distance \`-60px auto 0\`, ground \`linear-gradient(white 50%, transparent 0) 50% 0 / 12px 80px repeat-y, #334155\`, transform \`rotateX(62deg)\`, animation \`r 0.7s linear infinite\`
- \`@keyframes r\`: \`to\` the pattern starts at \`50% 80px, 0 0\``, hi: `Design sheet:

- **\`.a\`**: \`230px\` ooncha, aankh \`220px\` door, jo bahar nikle wo kata, zameen \`linear-gradient(#0f172a 40%, #1e293b 40%)\`
- **\`.a::before\`**: content \`""\`, apni alag line (block), \`220px\` chauda, \`460px\` ooncha, bahar \`-60px auto 0\` doori, zameen \`linear-gradient(white 50%, transparent 0) 50% 0 / 12px 80px repeat-y, #334155\`, transform \`rotateX(62deg)\`, animation \`r 0.7s linear infinite\`
- \`@keyframes r\`: \`to\` pattern \`50% 80px, 0 0\` se shuru` }, html: `<div class="a">
</div>`, starter: '', test: 'return sheet(".a {\\n  height: 230px;\\n  perspective: 220px;\\n  overflow: hidden;\\n  background: linear-gradient(#0f172a 40%, #1e293b 40%);\\n}\\n.a::before {\\n  content: \\"\\";\\n  display: block;\\n  width: 220px;\\n  height: 460px;\\n  margin: -60px auto 0;\\n  background: linear-gradient(white 50%, transparent 0) 50% 0 / 12px 80px repeat-y, #334155;\\n  transform: rotateX(62deg);\\n  animation: r 0.7s linear infinite;\\n}\\n@keyframes r {\\n  to {\\n    background-position: 50% 80px, 0 0;\\n  }\\n}");', solution: `.a {
  height: 230px;
  perspective: 220px;
  overflow: hidden;
  background: linear-gradient(#0f172a 40%, #1e293b 40%);
}
.a::before {
  content: "";
  display: block;
  width: 220px;
  height: 460px;
  margin: -60px auto 0;
  background: linear-gradient(white 50%, transparent 0) 50% 0 / 12px 80px repeat-y, #334155;
  transform: rotateX(62deg);
  animation: r 0.7s linear infinite;
}
@keyframes r {
  to {
    background-position: 50% 80px, 0 0;
  }
}`, hint: { en: 'Properties you need: `height`, `perspective`, `overflow`, `background`, `content`, `display`, `width`, `margin`, `transform`, `animation`, `background-position`', hi: 'Ye properties lagengi: `height`, `perspective`, `overflow`, `background`, `content`, `display`, `width`, `margin`, `transform`, `animation`, `background-position`' } } },
    { h: { en: 'Fireworks', hi: 'Patakhe' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`240px\` high, ground \`#0a0a1f\`
- **\`.a i\`**: lies freely on its parent, \`30%\` from the left, \`40%\` from the top, \`6px\` wide, \`6px\` high, round as a circle, shadow \`0 -60px #fde047, 42px -42px #fb7185, 60px 0 #38bdf8, 42px 42px #a3e635, 0 60px #fde047, -42px 42px #fb7185, -60px 0 #38bdf8, -42px -42px #a3e635\`, animation \`e 2s ease-out infinite\`
- **\`.a i:last-child\`**: \`68%\` from the left, \`52%\` from the top, the animation waits \`1s\`
- \`@keyframes e\`: \`from\` size times \`0\`, opacity \`1\`; \`70%\` size times \`1\`, opacity \`1\`; \`to\` size times \`1.15\`, opacity \`0\`, moved by \`0 18px\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`240px\` ooncha, zameen \`#0a0a1f\`
- **\`.a i\`**: parent par aazaad, left se \`30%\`, upar se \`40%\`, \`6px\` chauda, \`6px\` ooncha, gol, circle jaisa, shadow \`0 -60px #fde047, 42px -42px #fb7185, 60px 0 #38bdf8, 42px 42px #a3e635, 0 60px #fde047, -42px 42px #fb7185, -60px 0 #38bdf8, -42px -42px #a3e635\`, animation \`e 2s ease-out infinite\`
- **\`.a i:last-child\`**: left se \`68%\`, upar se \`52%\`, animation \`1s\` ruke
- \`@keyframes e\`: \`from\` size \`0\` guna, opacity \`1\`; \`70%\` size \`1\` guna, opacity \`1\`; \`to\` size \`1.15\` guna, opacity \`0\`, \`0 18px\` khiska` }, html: `<div class="a">
  <i>
  </i>
  <i>
  </i>
</div>`, starter: `.a {

}
.a i {

}
.a i:last-child {

}
@keyframes e {
  from {

  }
  70% {

  }
  to {

  }
}`, test: 'return sheet(".a {\\n  position: relative;\\n  height: 240px;\\n  background: #0a0a1f;\\n}\\n.a i {\\n  position: absolute;\\n  left: 30%;\\n  top: 40%;\\n  width: 6px;\\n  height: 6px;\\n  border-radius: 50%;\\n  box-shadow: 0 -60px #fde047, 42px -42px #fb7185, 60px 0 #38bdf8, 42px 42px #a3e635, 0 60px #fde047, -42px 42px #fb7185, -60px 0 #38bdf8, -42px -42px #a3e635;\\n  animation: e 2s ease-out infinite;\\n}\\n.a i:last-child {\\n  left: 68%;\\n  top: 52%;\\n  animation-delay: 1s;\\n}\\n@keyframes e {\\n  from {\\n    scale: 0;\\n    opacity: 1;\\n  }\\n  70% {\\n    scale: 1;\\n    opacity: 1;\\n  }\\n  to {\\n    scale: 1.15;\\n    opacity: 0;\\n    translate: 0 18px;\\n  }\\n}");', solution: `.a {
  position: relative;
  height: 240px;
  background: #0a0a1f;
}
.a i {
  position: absolute;
  left: 30%;
  top: 40%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  box-shadow: 0 -60px #fde047, 42px -42px #fb7185, 60px 0 #38bdf8, 42px 42px #a3e635, 0 60px #fde047, -42px 42px #fb7185, -60px 0 #38bdf8, -42px -42px #a3e635;
  animation: e 2s ease-out infinite;
}
.a i:last-child {
  left: 68%;
  top: 52%;
  animation-delay: 1s;
}
@keyframes e {
  from {
    scale: 0;
    opacity: 1;
  }
  70% {
    scale: 1;
    opacity: 1;
  }
  to {
    scale: 1.15;
    opacity: 0;
    translate: 0 18px;
  }
}`, hint: { en: 'Properties you need: `position`, `height`, `background`, `left`, `top`, `width`, `border-radius`, `box-shadow`, `animation`, `animation-delay`, `scale`, `opacity`, `translate`', hi: 'Ye properties lagengi: `position`, `height`, `background`, `left`, `top`, `width`, `border-radius`, `box-shadow`, `animation`, `animation-delay`, `scale`, `opacity`, `translate`' } } },
    { h: { en: 'Clouds that pass', hi: 'Guzarte baadal' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, what sticks out is cut off, \`200px\` high, ground \`linear-gradient(#38bdf8, #e0f2fe)\`
- **\`.a i\`**: lies freely on its parent, \`50px\` from the top, \`0\` from the left, \`110px\` wide, \`36px\` high, corners \`40px\`, ground \`white\`, shadow \`24px -20px 0 6px white, 58px -12px 0 0 white\`, animation \`c 14s linear infinite\`
- **\`.a i:last-child\`**: \`120px\` from the top, size times \`0.6\`, opacity \`0.8\`, \`animation-duration: 22s\`, the animation waits \`-8s\`
- \`@keyframes c\`: \`from\` moved by \`-190px 0\`; \`to\` moved by \`100vw 0\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`200px\` ooncha, zameen \`linear-gradient(#38bdf8, #e0f2fe)\`
- **\`.a i\`**: parent par aazaad, upar se \`50px\`, left se \`0\`, \`110px\` chauda, \`36px\` ooncha, kone \`40px\`, zameen \`white\`, shadow \`24px -20px 0 6px white, 58px -12px 0 0 white\`, animation \`c 14s linear infinite\`
- **\`.a i:last-child\`**: upar se \`120px\`, size \`0.6\` guna, opacity \`0.8\`, \`animation-duration: 22s\`, animation \`-8s\` ruke
- \`@keyframes c\`: \`from\` \`-190px 0\` khiska; \`to\` \`100vw 0\` khiska` }, html: `<div class="a">
  <i>
  </i>
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  overflow: hidden;\\n  height: 200px;\\n  background: linear-gradient(#38bdf8, #e0f2fe);\\n}\\n.a i {\\n  position: absolute;\\n  top: 50px;\\n  left: 0;\\n  width: 110px;\\n  height: 36px;\\n  border-radius: 40px;\\n  background: white;\\n  box-shadow: 24px -20px 0 6px white, 58px -12px 0 0 white;\\n  animation: c 14s linear infinite;\\n}\\n.a i:last-child {\\n  top: 120px;\\n  scale: 0.6;\\n  opacity: 0.8;\\n  animation-duration: 22s;\\n  animation-delay: -8s;\\n}\\n@keyframes c {\\n  from {\\n    translate: -190px 0;\\n  }\\n  to {\\n    translate: 100vw 0;\\n  }\\n}");', solution: `.a {
  position: relative;
  overflow: hidden;
  height: 200px;
  background: linear-gradient(#38bdf8, #e0f2fe);
}
.a i {
  position: absolute;
  top: 50px;
  left: 0;
  width: 110px;
  height: 36px;
  border-radius: 40px;
  background: white;
  box-shadow: 24px -20px 0 6px white, 58px -12px 0 0 white;
  animation: c 14s linear infinite;
}
.a i:last-child {
  top: 120px;
  scale: 0.6;
  opacity: 0.8;
  animation-duration: 22s;
  animation-delay: -8s;
}
@keyframes c {
  from {
    translate: -190px 0;
  }
  to {
    translate: 100vw 0;
  }
}`, hint: { en: 'Properties you need: `position`, `overflow`, `height`, `background`, `top`, `left`, `width`, `border-radius`, `box-shadow`, `animation`, `scale`, `opacity`, `animation-duration`, `animation-delay`, `translate`', hi: 'Ye properties lagengi: `position`, `overflow`, `height`, `background`, `top`, `left`, `width`, `border-radius`, `box-shadow`, `animation`, `scale`, `opacity`, `animation-duration`, `animation-delay`, `translate`' } } },
    { h: { en: 'Record player', hi: 'Record player' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, \`260px\` wide, \`200px\` high, corners \`18px\`, ground \`linear-gradient(#a16207, #713f12)\`
- **\`.a::before\`**: content \`""\`, lies freely on its parent, \`16px\` from the left, \`16px\` from the top, \`168px\` wide, \`168px\` high, round as a circle, ground \`radial-gradient(#fafaf9 0 5px, #dc2626 6px 30px, transparent 31px), conic-gradient(#44403c, #0c0a09 15%, #0c0a09 50%, #44403c 60%, #0c0a09 75%), #0c0a09\`, animation \`d 2s linear infinite\`
- **\`.a i\`**: lies freely on its parent, \`30px\` from the right, \`20px\` from the top, \`8px\` wide, \`120px\` high, corners \`4px\`, ground \`#e7e5e4\`, the nail for turning at \`50% 8px\`, turned by \`24deg\`
- \`@keyframes d\`: \`to\` turned by \`1turn\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, \`260px\` chauda, \`200px\` ooncha, kone \`18px\`, zameen \`linear-gradient(#a16207, #713f12)\`
- **\`.a::before\`**: content \`""\`, parent par aazaad, left se \`16px\`, upar se \`16px\`, \`168px\` chauda, \`168px\` ooncha, gol, circle jaisa, zameen \`radial-gradient(#fafaf9 0 5px, #dc2626 6px 30px, transparent 31px), conic-gradient(#44403c, #0c0a09 15%, #0c0a09 50%, #44403c 60%, #0c0a09 75%), #0c0a09\`, animation \`d 2s linear infinite\`
- **\`.a i\`**: parent par aazaad, right se \`30px\`, upar se \`20px\`, \`8px\` chauda, \`120px\` ooncha, kone \`4px\`, zameen \`#e7e5e4\`, ghoomne ki keel \`50% 8px\` par, \`24deg\` ghooma
- \`@keyframes d\`: \`to\` \`1turn\` ghooma` }, html: `<div class="a">
  <i>
  </i>
</div>`, starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  width: 260px;\\n  height: 200px;\\n  border-radius: 18px;\\n  background: linear-gradient(#a16207, #713f12);\\n}\\n.a::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 16px;\\n  top: 16px;\\n  width: 168px;\\n  height: 168px;\\n  border-radius: 50%;\\n  background: radial-gradient(#fafaf9 0 5px, #dc2626 6px 30px, transparent 31px), conic-gradient(#44403c, #0c0a09 15%, #0c0a09 50%, #44403c 60%, #0c0a09 75%), #0c0a09;\\n  animation: d 2s linear infinite;\\n}\\n.a i {\\n  position: absolute;\\n  right: 30px;\\n  top: 20px;\\n  width: 8px;\\n  height: 120px;\\n  border-radius: 4px;\\n  background: #e7e5e4;\\n  transform-origin: 50% 8px;\\n  rotate: 24deg;\\n}\\n@keyframes d {\\n  to {\\n    rotate: 1turn;\\n  }\\n}");', solution: `.a {
  position: relative;
  width: 260px;
  height: 200px;
  border-radius: 18px;
  background: linear-gradient(#a16207, #713f12);
}
.a::before {
  content: "";
  position: absolute;
  left: 16px;
  top: 16px;
  width: 168px;
  height: 168px;
  border-radius: 50%;
  background: radial-gradient(#fafaf9 0 5px, #dc2626 6px 30px, transparent 31px), conic-gradient(#44403c, #0c0a09 15%, #0c0a09 50%, #44403c 60%, #0c0a09 75%), #0c0a09;
  animation: d 2s linear infinite;
}
.a i {
  position: absolute;
  right: 30px;
  top: 20px;
  width: 8px;
  height: 120px;
  border-radius: 4px;
  background: #e7e5e4;
  transform-origin: 50% 8px;
  rotate: 24deg;
}
@keyframes d {
  to {
    rotate: 1turn;
  }
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `border-radius`, `background`, `content`, `left`, `top`, `animation`, `right`, `transform-origin`, `rotate`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `border-radius`, `background`, `content`, `left`, `top`, `animation`, `right`, `transform-origin`, `rotate`' } } },
    { h: { en: 'Morning fog lifts', hi: 'Subah ka kohra uthe' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.a\`**: the reference for what lies on it, what sticks out is cut off, \`230px\` high, corners \`18px\`, ground \`url(photos/hills.jpg) center / cover\`
- **\`.a::after\`**: content \`""\`, lies freely on its parent, distance to the edges \`0 -60%\`, ground \`radial-gradient(closest-side, rgb(255 255 255 / 85%), transparent) 0 40% / 340px 160px, radial-gradient(closest-side, rgb(255 255 255 / 70%), transparent) 140px 90% / 420px 180px\`, animation \`f 12s ease-in-out infinite alternate\`
- \`@keyframes f\`: \`to\` moved by \`-90px -20px\`, opacity \`0.35\``, hi: `Design sheet:

- **\`.a\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`230px\` ooncha, kone \`18px\`, zameen \`url(photos/hills.jpg) center / cover\`
- **\`.a::after\`**: content \`""\`, parent par aazaad, kinaron se \`0 -60%\`, zameen \`radial-gradient(closest-side, rgb(255 255 255 / 85%), transparent) 0 40% / 340px 160px, radial-gradient(closest-side, rgb(255 255 255 / 70%), transparent) 140px 90% / 420px 180px\`, animation \`f 12s ease-in-out infinite alternate\`
- \`@keyframes f\`: \`to\` \`-90px -20px\` khiska, opacity \`0.35\`` }, html: `<div class="a">
</div>`, starter: `.a {

}
.a::after {

}
@keyframes f {
  to {

  }
}`, test: 'return sheet(".a {\\n  position: relative;\\n  overflow: hidden;\\n  height: 230px;\\n  border-radius: 18px;\\n  background: url(photos/hills.jpg) center / cover;\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  inset: 0 -60%;\\n  background: radial-gradient(closest-side, rgb(255 255 255 / 85%), transparent) 0 40% / 340px 160px, radial-gradient(closest-side, rgb(255 255 255 / 70%), transparent) 140px 90% / 420px 180px;\\n  animation: f 12s ease-in-out infinite alternate;\\n}\\n@keyframes f {\\n  to {\\n    translate: -90px -20px;\\n    opacity: 0.35;\\n  }\\n}");', solution: `.a {
  position: relative;
  overflow: hidden;
  height: 230px;
  border-radius: 18px;
  background: url(photos/hills.jpg) center / cover;
}
.a::after {
  content: "";
  position: absolute;
  inset: 0 -60%;
  background: radial-gradient(closest-side, rgb(255 255 255 / 85%), transparent) 0 40% / 340px 160px, radial-gradient(closest-side, rgb(255 255 255 / 70%), transparent) 140px 90% / 420px 180px;
  animation: f 12s ease-in-out infinite alternate;
}
@keyframes f {
  to {
    translate: -90px -20px;
    opacity: 0.35;
  }
}`, hint: { en: 'Properties you need: `position`, `overflow`, `height`, `border-radius`, `background`, `content`, `inset`, `animation`, `translate`, `opacity`', hi: 'Ye properties lagengi: `position`, `overflow`, `height`, `border-radius`, `background`, `content`, `inset`, `animation`, `translate`, `opacity`' } } },
  ],
};
