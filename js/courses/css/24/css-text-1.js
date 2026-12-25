export default {
  id: 'css-text-1',
  title: { en: 'Letters with character 1', hi: 'Kirdaar wale akshar 1' },
  blocks: [
    { en: 'Titles as on posters, signs and books. The text stays real text: people can mark it, search it, and hear it read aloud.', hi: 'Poster, board aur kitaab jaise title. Text asli text rehta hai: log select, search aur sun sakte hain.' },
    { h: { en: 'Gradient title', hi: 'Gradient title' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: no margin, ground \`linear-gradient(90deg, #f97316, #ec4899, #8b5cf6)\`, the ground only shows inside the letters, see-through letters, font \`900 54px/1.05 system-ui\``, hi: `Design sheet:

- **\`.t\`**: bina margin, zameen \`linear-gradient(90deg, #f97316, #ec4899, #8b5cf6)\`, zameen sirf aksharon ke andar dikhe, paardarshi akshar, font \`900 54px/1.05 system-ui\`` }, html: '<h1 class="t">Sunrise at five</h1>', starter: `.t {

}`, test: 'return sheet(".t {\\n  margin: 0;\\n  background: linear-gradient(90deg, #f97316, #ec4899, #8b5cf6);\\n  background-clip: text;\\n  color: transparent;\\n  font: 900 54px/1.05 system-ui;\\n}");', solution: `.t {
  margin: 0;
  background: linear-gradient(90deg, #f97316, #ec4899, #8b5cf6);
  background-clip: text;
  color: transparent;
  font: 900 54px/1.05 system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `background-clip`, `color`, `font`', hi: 'Ye properties lagengi: `margin`, `background`, `background-clip`, `color`, `font`' } } },
    { h: { en: 'Cut out of paper', hi: 'Kaagaz se kata' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: no margin, \`20px\` air inside, ground \`#e9e2d3\`, letters \`#f4efe4\`, font \`900 90px/1 system-ui\`, shadow of the letters \`0 1px 2px rgb(0 0 0 / 25%), 0 8px 14px rgb(0 0 0 / 20%)\``, hi: `Design sheet:

- **\`.t\`**: bina margin, andar \`20px\` hawa, zameen \`#e9e2d3\`, akshar \`#f4efe4\`, font \`900 90px/1 system-ui\`, aksharon ki shadow \`0 1px 2px rgb(0 0 0 / 25%), 0 8px 14px rgb(0 0 0 / 20%)\`` }, html: '<h1 class="t">Paper</h1>', starter: '', test: 'return sheet(".t {\\n  margin: 0;\\n  padding: 20px;\\n  background: #e9e2d3;\\n  color: #f4efe4;\\n  font: 900 90px/1 system-ui;\\n  text-shadow: 0 1px 2px rgb(0 0 0 / 25%), 0 8px 14px rgb(0 0 0 / 20%);\\n}");', solution: `.t {
  margin: 0;
  padding: 20px;
  background: #e9e2d3;
  color: #f4efe4;
  font: 900 90px/1 system-ui;
  text-shadow: 0 1px 2px rgb(0 0 0 / 25%), 0 8px 14px rgb(0 0 0 / 20%);
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `text-shadow`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `text-shadow`' } } },
    { h: { en: 'Only the outline', hi: 'Sirf rekha' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: no margin, see-through letters, \`-webkit-text-stroke: 2px #0f766e\`, font \`900 92px/1 system-ui\``, hi: `Design sheet:

- **\`.t\`**: bina margin, paardarshi akshar, \`-webkit-text-stroke: 2px #0f766e\`, font \`900 92px/1 system-ui\`` }, html: '<h1 class="t">Hollow</h1>', starter: '', test: 'return sheet(".t {\\n  margin: 0;\\n  color: transparent;\\n  -webkit-text-stroke: 2px #0f766e;\\n  font: 900 92px/1 system-ui;\\n}");', solution: `.t {
  margin: 0;
  color: transparent;
  -webkit-text-stroke: 2px #0f766e;
  font: 900 92px/1 system-ui;
}`, hint: { en: 'Properties you need: `margin`, `color`, `-webkit-text-stroke`, `font`', hi: 'Ye properties lagengi: `margin`, `color`, `-webkit-text-stroke`, `font`' } } },
    { h: { en: 'Many shadows, one block', hi: 'Bahut shadow, ek block' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: no margin, letters \`#fde047\`, font \`900 88px/1 system-ui\`, shadow of the letters \`1px 1px 0 #b91c1c, 2px 2px 0 #b91c1c, 3px 3px 0 #b91c1c, 4px 4px 0 #b91c1c, 5px 5px 0 #b91c1c, 6px 6px 0 #b91c1c\``, hi: `Design sheet:

- **\`.t\`**: bina margin, akshar \`#fde047\`, font \`900 88px/1 system-ui\`, aksharon ki shadow \`1px 1px 0 #b91c1c, 2px 2px 0 #b91c1c, 3px 3px 0 #b91c1c, 4px 4px 0 #b91c1c, 5px 5px 0 #b91c1c, 6px 6px 0 #b91c1c\`` }, html: '<h1 class="t">BOOM</h1>', starter: `.t {

}`, test: 'return sheet(".t {\\n  margin: 0;\\n  color: #fde047;\\n  font: 900 88px/1 system-ui;\\n  text-shadow: 1px 1px 0 #b91c1c, 2px 2px 0 #b91c1c, 3px 3px 0 #b91c1c, 4px 4px 0 #b91c1c, 5px 5px 0 #b91c1c, 6px 6px 0 #b91c1c;\\n}");', solution: `.t {
  margin: 0;
  color: #fde047;
  font: 900 88px/1 system-ui;
  text-shadow: 1px 1px 0 #b91c1c, 2px 2px 0 #b91c1c, 3px 3px 0 #b91c1c, 4px 4px 0 #b91c1c, 5px 5px 0 #b91c1c, 6px 6px 0 #b91c1c;
}`, hint: { en: 'Properties you need: `margin`, `color`, `font`, `text-shadow`', hi: 'Ye properties lagengi: `margin`, `color`, `font`, `text-shadow`' } } },
    { h: { en: 'Neon sign', hi: 'Neon board' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: no margin, \`30px\` air inside, ground \`#0c0a1d\`, letters \`#e0f7ff\`, font \`400 84px/1 'Brush Script MT', cursive\`, shadow of the letters \`0 0 6px #22d3ee, 0 0 20px #22d3ee, 0 0 50px #0891b2\`, animation \`a 4s infinite\`
- \`@keyframes a\`: \`0%, 92%, 96%, 100%\` opacity \`1\`; \`94%, 98%\` opacity \`0.4\``, hi: `Design sheet:

- **\`.t\`**: bina margin, andar \`30px\` hawa, zameen \`#0c0a1d\`, akshar \`#e0f7ff\`, font \`400 84px/1 'Brush Script MT', cursive\`, aksharon ki shadow \`0 0 6px #22d3ee, 0 0 20px #22d3ee, 0 0 50px #0891b2\`, animation \`a 4s infinite\`
- \`@keyframes a\`: \`0%, 92%, 96%, 100%\` opacity \`1\`; \`94%, 98%\` opacity \`0.4\`` }, html: '<h1 class="t">Open</h1>', starter: '', test: `return sheet(".t {\\n  margin: 0;\\n  padding: 30px;\\n  background: #0c0a1d;\\n  color: #e0f7ff;\\n  font: 400 84px/1 'Brush Script MT', cursive;\\n  text-shadow: 0 0 6px #22d3ee, 0 0 20px #22d3ee, 0 0 50px #0891b2;\\n  animation: a 4s infinite;\\n}\\n@keyframes a {\\n  0%, 92%, 96%, 100% {\\n    opacity: 1;\\n  }\\n  94%, 98% {\\n    opacity: 0.4;\\n  }\\n}");`, solution: `.t {
  margin: 0;
  padding: 30px;
  background: #0c0a1d;
  color: #e0f7ff;
  font: 400 84px/1 'Brush Script MT', cursive;
  text-shadow: 0 0 6px #22d3ee, 0 0 20px #22d3ee, 0 0 50px #0891b2;
  animation: a 4s infinite;
}
@keyframes a {
  0%, 92%, 96%, 100% {
    opacity: 1;
  }
  94%, 98% {
    opacity: 0.4;
  }
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `text-shadow`, `animation`, `opacity`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `text-shadow`, `animation`, `opacity`' } } },
    { h: { en: 'Typewriter', hi: 'Typewriter' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: \`17ch\` wide, no margin, what sticks out is cut off, the text never breaks into a new line, line on the right \`3px solid #111827\`, font \`400 26px/1.4 'Courier New', monospace\`, animation \`a 3s steps(17), b 0.8s step-end infinite\`
- \`@keyframes a\`: \`from\` \`0\` wide
- \`@keyframes b\`: \`50%\` border colour \`transparent\``, hi: `Design sheet:

- **\`.t\`**: \`17ch\` chauda, bina margin, jo bahar nikle wo kata, text kabhi nayi line mein nahi toot-ta, right mein line \`3px solid #111827\`, font \`400 26px/1.4 'Courier New', monospace\`, animation \`a 3s steps(17), b 0.8s step-end infinite\`
- \`@keyframes a\`: \`from\` \`0\` chauda
- \`@keyframes b\`: \`50%\` border ka rang \`transparent\`` }, html: '<h1 class="t">The boat is late.</h1>', starter: '', test: `return sheet(".t {\\n  width: 17ch;\\n  margin: 0;\\n  overflow: hidden;\\n  white-space: nowrap;\\n  border-right: 3px solid #111827;\\n  font: 400 26px/1.4 'Courier New', monospace;\\n  animation: a 3s steps(17), b 0.8s step-end infinite;\\n}\\n@keyframes a {\\n  from {\\n    width: 0;\\n  }\\n}\\n@keyframes b {\\n  50% {\\n    border-color: transparent;\\n  }\\n}");`, solution: `.t {
  width: 17ch;
  margin: 0;
  overflow: hidden;
  white-space: nowrap;
  border-right: 3px solid #111827;
  font: 400 26px/1.4 'Courier New', monospace;
  animation: a 3s steps(17), b 0.8s step-end infinite;
}
@keyframes a {
  from {
    width: 0;
  }
}
@keyframes b {
  50% {
    border-color: transparent;
  }
}`, hint: { en: 'Properties you need: `width`, `margin`, `overflow`, `white-space`, `border-right`, `font`, `animation`, `border-color`', hi: 'Ye properties lagengi: `width`, `margin`, `overflow`, `white-space`, `border-right`, `font`, `animation`, `border-color`' } } },
    { h: { en: 'Marker pen', hi: 'Marker pen' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: at most \`320px\` wide, font \`24px/1.5 Georgia, serif\`
- **\`.t mark\`**: \`0 4px\` air inside, ground \`linear-gradient(100deg, transparent 2%, #fde047 6% 94%, transparent 98%)\`, letters in the colour of the parent`, hi: `Design sheet:

- **\`.t\`**: zyada se zyada \`320px\` chauda, font \`24px/1.5 Georgia, serif\`
- **\`.t mark\`**: andar \`0 4px\` hawa, zameen \`linear-gradient(100deg, transparent 2%, #fde047 6% 94%, transparent 98%)\`, akshar parent ke rang mein` }, html: '<p class="t">Never sell the <mark>only umbrella</mark> you have.</p>', starter: `.t {

}
.t mark {

}`, test: 'return sheet(".t {\\n  max-width: 320px;\\n  font: 24px/1.5 Georgia, serif;\\n}\\n.t mark {\\n  padding: 0 4px;\\n  background: linear-gradient(100deg, transparent 2%, #fde047 6% 94%, transparent 98%);\\n  color: inherit;\\n}");', solution: `.t {
  max-width: 320px;
  font: 24px/1.5 Georgia, serif;
}
.t mark {
  padding: 0 4px;
  background: linear-gradient(100deg, transparent 2%, #fde047 6% 94%, transparent 98%);
  color: inherit;
}`, hint: { en: 'Properties you need: `max-width`, `font`, `padding`, `background`, `color`', hi: 'Ye properties lagengi: `max-width`, `font`, `padding`, `background`, `color`' } } },
    { h: { en: 'Fire', hi: 'Aag' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: no margin, \`40px 20px 10px\` air inside, ground \`#120303\`, letters \`#fff7cc\`, font \`900 80px/1 system-ui\`, shadow of the letters \`0 0 8px #fff3a0, 0 -6px 14px #ffb300, 0 -14px 26px #ff5e00, 0 -26px 44px #c40000\``, hi: `Design sheet:

- **\`.t\`**: bina margin, andar \`40px 20px 10px\` hawa, zameen \`#120303\`, akshar \`#fff7cc\`, font \`900 80px/1 system-ui\`, aksharon ki shadow \`0 0 8px #fff3a0, 0 -6px 14px #ffb300, 0 -14px 26px #ff5e00, 0 -26px 44px #c40000\`` }, html: '<h1 class="t">Chilli</h1>', starter: '', test: 'return sheet(".t {\\n  margin: 0;\\n  padding: 40px 20px 10px;\\n  background: #120303;\\n  color: #fff7cc;\\n  font: 900 80px/1 system-ui;\\n  text-shadow: 0 0 8px #fff3a0, 0 -6px 14px #ffb300, 0 -14px 26px #ff5e00, 0 -26px 44px #c40000;\\n}");', solution: `.t {
  margin: 0;
  padding: 40px 20px 10px;
  background: #120303;
  color: #fff7cc;
  font: 900 80px/1 system-ui;
  text-shadow: 0 0 8px #fff3a0, 0 -6px 14px #ffb300, 0 -14px 26px #ff5e00, 0 -26px 44px #c40000;
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `text-shadow`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `text-shadow`' } } },
    { h: { en: 'Ice', hi: 'Barf' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: no margin, ground \`linear-gradient(#ffffff 20%, #9bd8ff 55%, #2b87c8)\`, the ground only shows inside the letters, see-through letters, font \`900 80px/1.1 system-ui\`, filter \`drop-shadow(0 3px 2px rgb(20 80 130 / 45%))\``, hi: `Design sheet:

- **\`.t\`**: bina margin, zameen \`linear-gradient(#ffffff 20%, #9bd8ff 55%, #2b87c8)\`, zameen sirf aksharon ke andar dikhe, paardarshi akshar, font \`900 80px/1.1 system-ui\`, filter \`drop-shadow(0 3px 2px rgb(20 80 130 / 45%))\`` }, html: '<h1 class="t">Frozen</h1>', starter: '', test: 'return sheet(".t {\\n  margin: 0;\\n  background: linear-gradient(#ffffff 20%, #9bd8ff 55%, #2b87c8);\\n  background-clip: text;\\n  color: transparent;\\n  font: 900 80px/1.1 system-ui;\\n  filter: drop-shadow(0 3px 2px rgb(20 80 130 / 45%));\\n}");', solution: `.t {
  margin: 0;
  background: linear-gradient(#ffffff 20%, #9bd8ff 55%, #2b87c8);
  background-clip: text;
  color: transparent;
  font: 900 80px/1.1 system-ui;
  filter: drop-shadow(0 3px 2px rgb(20 80 130 / 45%));
}`, hint: { en: 'Properties you need: `margin`, `background`, `background-clip`, `color`, `font`, `filter`', hi: 'Ye properties lagengi: `margin`, `background`, `background-clip`, `color`, `font`, `filter`' } } },
    { h: { en: 'Water in the letters', hi: 'Aksharon mein paani' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`.t\`**: no margin, ground \`linear-gradient(#0284c7, #0284c7) 0 100% / 100% 55% no-repeat\`, the ground only shows inside the letters, see-through letters, \`-webkit-text-stroke: 2px #0284c7\`, font \`900 100px/1.1 system-ui\`, animation \`a 3s ease-in-out infinite alternate\`
- \`@keyframes a\`: \`to\` size of the pattern \`100% 80%\``, hi: `Design sheet:

- **\`.t\`**: bina margin, zameen \`linear-gradient(#0284c7, #0284c7) 0 100% / 100% 55% no-repeat\`, zameen sirf aksharon ke andar dikhe, paardarshi akshar, \`-webkit-text-stroke: 2px #0284c7\`, font \`900 100px/1.1 system-ui\`, animation \`a 3s ease-in-out infinite alternate\`
- \`@keyframes a\`: \`to\` pattern ka size \`100% 80%\`` }, html: '<h1 class="t">Tide</h1>', starter: `.t {

}
@keyframes a {
  to {

  }
}`, test: 'return sheet(".t {\\n  margin: 0;\\n  background: linear-gradient(#0284c7, #0284c7) 0 100% / 100% 55% no-repeat;\\n  background-clip: text;\\n  color: transparent;\\n  -webkit-text-stroke: 2px #0284c7;\\n  font: 900 100px/1.1 system-ui;\\n  animation: a 3s ease-in-out infinite alternate;\\n}\\n@keyframes a {\\n  to {\\n    background-size: 100% 80%;\\n  }\\n}");', solution: `.t {
  margin: 0;
  background: linear-gradient(#0284c7, #0284c7) 0 100% / 100% 55% no-repeat;
  background-clip: text;
  color: transparent;
  -webkit-text-stroke: 2px #0284c7;
  font: 900 100px/1.1 system-ui;
  animation: a 3s ease-in-out infinite alternate;
}
@keyframes a {
  to {
    background-size: 100% 80%;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `background-clip`, `color`, `-webkit-text-stroke`, `font`, `animation`, `background-size`', hi: 'Ye properties lagengi: `margin`, `background`, `background-clip`, `color`, `-webkit-text-stroke`, `font`, `animation`, `background-size`' } } },
  ],
};
