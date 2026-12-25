export default {
  id: 'css-hint',
  title: { en: 'Badges, hints, ribbons', hi: 'Badges, hints, ribbons' },
  blocks: [
    { en: 'Small things with one message each.', hi: 'Chhoti cheezein, har ek ka ek message.' },
    { h: { en: 'Bubble above a word', hi: 'Shabd ke upar bubble' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: the reference for what lies on it, line below \`2px dotted #7c3aed\`
- **\`.h::after\`**: content \`attr(data-t)\`, lies freely on its parent, \`calc(100% + 10px)\` from the bottom, \`50%\` from the left, moved by \`-50% 6px\`, \`8px 14px\` air inside, corners \`10px\`, ground \`#4c1d95\`, letters \`white\`, letters \`14px\` big, the text never breaks into a new line, opacity \`0\`, \`opacity\` changes in \`0.2s\`, \`translate\` changes in \`0.2s\`
- **\`.h:hover::after\`**: opacity \`1\`, moved by \`-50% 0\`
- **\`p\`**: \`60px\` distance above`, hi: `Design sheet:

- **\`.h\`**: uske upar wali cheezon ka sandarbh, neeche line \`2px dotted #7c3aed\`
- **\`.h::after\`**: content \`attr(data-t)\`, parent par aazaad, neeche se \`calc(100% + 10px)\`, left se \`50%\`, \`-50% 6px\` khiska, andar \`8px 14px\` hawa, kone \`10px\`, zameen \`#4c1d95\`, akshar \`white\`, akshar \`14px\` bade, text kabhi nayi line mein nahi toot-ta, opacity \`0\`, \`opacity\` \`0.2s\` mein badle, \`translate\` \`0.2s\` mein badle
- **\`.h:hover::after\`**: opacity \`1\`, \`-50% 0\` khiska
- **\`p\`**: upar \`60px\` doori` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
}
</style>
<p>The <span class="h" data-t="It opens at dusk">jasmine</span> is late today.</p>`, starter: `.h {

}
.h::after {

}
.h:hover::after {

}
p {

}`, test: 'return sheet(".h {\\n  position: relative;\\n  border-bottom: 2px dotted #7c3aed;\\n}\\n.h::after {\\n  content: attr(data-t);\\n  position: absolute;\\n  bottom: calc(100% + 10px);\\n  left: 50%;\\n  translate: -50% 6px;\\n  padding: 8px 14px;\\n  border-radius: 10px;\\n  background: #4c1d95;\\n  color: white;\\n  font-size: 14px;\\n  white-space: nowrap;\\n  opacity: 0;\\n  transition: opacity 0.2s, translate 0.2s;\\n}\\n.h:hover::after {\\n  opacity: 1;\\n  translate: -50% 0;\\n}\\np {\\n  margin-top: 60px;\\n}");', solution: `.h {
  position: relative;
  border-bottom: 2px dotted #7c3aed;
}
.h::after {
  content: attr(data-t);
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  translate: -50% 6px;
  padding: 8px 14px;
  border-radius: 10px;
  background: #4c1d95;
  color: white;
  font-size: 14px;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.2s, translate 0.2s;
}
.h:hover::after {
  opacity: 1;
  translate: -50% 0;
}
p {
  margin-top: 60px;
}`, hint: { en: 'Properties you need: `position`, `border-bottom`, `content`, `bottom`, `left`, `translate`, `padding`, `border-radius`, `background`, `color`, `font-size`, `white-space`, `opacity`, `transition`, `margin-top`', hi: 'Ye properties lagengi: `position`, `border-bottom`, `content`, `bottom`, `left`, `translate`, `padding`, `border-radius`, `background`, `color`, `font-size`, `white-space`, `opacity`, `transition`, `margin-top`' } } },
    { h: { en: 'Ribbon over a corner', hi: 'Kone par ribbon' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: the reference for what lies on it, what sticks out is cut off, \`240px\` wide, \`240px\` high, corners \`18px\`
- **\`.h img\`**: \`100%\` wide, \`100%\` high, the picture fills its place without being squeezed
- **\`.h b\`**: lies freely on its parent, \`26px\` from the top, \`-44px\` from the right, \`160px\` wide, \`6px 0\` air inside, ground \`#e11d48\`, letters \`white\`, text in the middle, turned by \`45deg\``, hi: `Design sheet:

- **\`.h\`**: uske upar wali cheezon ka sandarbh, jo bahar nikle wo kata, \`240px\` chauda, \`240px\` ooncha, kone \`18px\`
- **\`.h img\`**: \`100%\` chauda, \`100%\` ooncha, picture bina dabe apni jagah bhare
- **\`.h b\`**: parent par aazaad, upar se \`26px\`, right se \`-44px\`, \`160px\` chauda, andar \`6px 0\` hawa, zameen \`#e11d48\`, akshar \`white\`, text beech mein, \`45deg\` ghooma` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
}
</style>
<div class="h">
  <img src="photos/perfume.jpg" alt="Perfume">
  <b>New</b>
</div>`, starter: '', test: 'return sheet(".h {\\n  position: relative;\\n  overflow: hidden;\\n  width: 240px;\\n  height: 240px;\\n  border-radius: 18px;\\n}\\n.h img {\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n}\\n.h b {\\n  position: absolute;\\n  top: 26px;\\n  right: -44px;\\n  width: 160px;\\n  padding: 6px 0;\\n  background: #e11d48;\\n  color: white;\\n  text-align: center;\\n  rotate: 45deg;\\n}");', solution: `.h {
  position: relative;
  overflow: hidden;
  width: 240px;
  height: 240px;
  border-radius: 18px;
}
.h img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.h b {
  position: absolute;
  top: 26px;
  right: -44px;
  width: 160px;
  padding: 6px 0;
  background: #e11d48;
  color: white;
  text-align: center;
  rotate: 45deg;
}`, hint: { en: 'Properties you need: `position`, `overflow`, `width`, `height`, `border-radius`, `object-fit`, `top`, `right`, `padding`, `background`, `color`, `text-align`, `rotate`', hi: 'Ye properties lagengi: `position`, `overflow`, `width`, `height`, `border-radius`, `object-fit`, `top`, `right`, `padding`, `background`, `color`, `text-align`, `rotate`' } } },
    { h: { en: 'Flag with a cut', hi: 'Kata hua jhanda' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: stands in the line but has width and height, \`12px 40px 12px 18px\` air inside, ground \`#1d4ed8\`, letters \`white\`, cut out with \`polygon(0 0, 100% 0, calc(100% - 20px) 50%, 100% 100%, 0 100%)\``, hi: `Design sheet:

- **\`.h\`**: line mein khada, par chaudai-oonchai ke saath, andar \`12px 40px 12px 18px\` hawa, zameen \`#1d4ed8\`, akshar \`white\`, \`polygon(0 0, 100% 0, calc(100% - 20px) 50%, 100% 100%, 0 100%)\` se kata` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
}
</style>
<b class="h">Offer of the week</b>`, starter: '', test: 'return sheet(".h {\\n  display: inline-block;\\n  padding: 12px 40px 12px 18px;\\n  background: #1d4ed8;\\n  color: white;\\n  clip-path: polygon(0 0, 100% 0, calc(100% - 20px) 50%, 100% 100%, 0 100%);\\n}");', solution: `.h {
  display: inline-block;
  padding: 12px 40px 12px 18px;
  background: #1d4ed8;
  color: white;
  clip-path: polygon(0 0, 100% 0, calc(100% - 20px) 50%, 100% 100%, 0 100%);
}`, hint: { en: 'Properties you need: `display`, `padding`, `background`, `color`, `clip-path`', hi: 'Ye properties lagengi: `display`, `padding`, `background`, `color`, `clip-path`' } } },
    { h: { en: 'States with dots', hi: 'Dot wali haalat' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: its children side by side, what does not fit goes to the next line, \`10px\` between them
- **\`.h span\`**: \`6px 14px\` air inside, ends round like a pill (\`99px\`), ground \`#f3f4f6\`, letters \`15px\` big
- **\`.h span::before\`**: content \`""\`, stands in the line but has width and height, \`10px\` wide, \`10px\` high, \`8px\` distance on the right, round as a circle, ground \`#6b7280\`
- **\`.h .on::before\`**: ground \`#16a34a\`
- **\`.h .soon::before\`**: ground \`#f59e0b\`
- **\`.h .off::before\`**: ground \`#dc2626\``, hi: `Design sheet:

- **\`.h\`**: bachche saath-saath, jo na aaye wo agli line mein, beech mein \`10px\`
- **\`.h span\`**: andar \`6px 14px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#f3f4f6\`, akshar \`15px\` bade
- **\`.h span::before\`**: content \`""\`, line mein khada, par chaudai-oonchai ke saath, \`10px\` chauda, \`10px\` ooncha, right mein \`8px\` doori, gol, circle jaisa, zameen \`#6b7280\`
- **\`.h .on::before\`**: zameen \`#16a34a\`
- **\`.h .soon::before\`**: zameen \`#f59e0b\`
- **\`.h .off::before\`**: zameen \`#dc2626\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
}
</style>
<div class="h">
  <span class="on">Open</span>
  <span class="soon">Opens at nine</span>
  <span class="off">Closed</span>
</div>`, starter: `.h {

}
.h span {

}
.h span::before {

}
.h .on::before {

}
.h .soon::before {

}
.h .off::before {

}`, test: 'return sheet(".h {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 10px;\\n}\\n.h span {\\n  padding: 6px 14px;\\n  border-radius: 99px;\\n  background: #f3f4f6;\\n  font-size: 15px;\\n}\\n.h span::before {\\n  content: \\"\\";\\n  display: inline-block;\\n  width: 10px;\\n  height: 10px;\\n  margin-right: 8px;\\n  border-radius: 50%;\\n  background: #6b7280;\\n}\\n.h .on::before {\\n  background: #16a34a;\\n}\\n.h .soon::before {\\n  background: #f59e0b;\\n}\\n.h .off::before {\\n  background: #dc2626;\\n}");', solution: `.h {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.h span {
  padding: 6px 14px;
  border-radius: 99px;
  background: #f3f4f6;
  font-size: 15px;
}
.h span::before {
  content: "";
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 8px;
  border-radius: 50%;
  background: #6b7280;
}
.h .on::before {
  background: #16a34a;
}
.h .soon::before {
  background: #f59e0b;
}
.h .off::before {
  background: #dc2626;
}`, hint: { en: 'Properties you need: `display`, `flex-wrap`, `gap`, `padding`, `border-radius`, `background`, `font-size`, `content`, `width`, `height`, `margin-right`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `gap`, `padding`, `border-radius`, `background`, `font-size`, `content`, `width`, `height`, `margin-right`' } } },
    { h: { en: 'Number on a bell', hi: 'Ghanti par number' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: the reference for what lies on it, \`60px\` wide, \`60px\` high, no border, corners \`18px\`, ground \`#eef2ff\`, letters \`26px\` big
- **\`.h b\`**: lies freely on its parent, \`-6px\` from the top, \`-6px\` from the right, at least \`24px\` wide, \`2px 0\` air inside, border \`3px solid white\`, ends round like a pill (\`99px\`), ground \`#e11d48\`, letters \`white\`, font \`700 14px/1.3 system-ui\``, hi: `Design sheet:

- **\`.h\`**: uske upar wali cheezon ka sandarbh, \`60px\` chauda, \`60px\` ooncha, bina border, kone \`18px\`, zameen \`#eef2ff\`, akshar \`26px\` bade
- **\`.h b\`**: parent par aazaad, upar se \`-6px\`, right se \`-6px\`, kam se kam \`24px\` chauda, andar \`2px 0\` hawa, border \`3px solid white\`, dono sire capsule jaise gol (\`99px\`), zameen \`#e11d48\`, akshar \`white\`, font \`700 14px/1.3 system-ui\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
}
</style>
<button class="h" aria-label="3 messages">🔔<b>3</b>
</button>`, starter: '', test: 'return sheet(".h {\\n  position: relative;\\n  width: 60px;\\n  height: 60px;\\n  border: 0;\\n  border-radius: 18px;\\n  background: #eef2ff;\\n  font-size: 26px;\\n}\\n.h b {\\n  position: absolute;\\n  top: -6px;\\n  right: -6px;\\n  min-width: 24px;\\n  padding: 2px 0;\\n  border: 3px solid white;\\n  border-radius: 99px;\\n  background: #e11d48;\\n  color: white;\\n  font: 700 14px/1.3 system-ui;\\n}");', solution: `.h {
  position: relative;
  width: 60px;
  height: 60px;
  border: 0;
  border-radius: 18px;
  background: #eef2ff;
  font-size: 26px;
}
.h b {
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 24px;
  padding: 2px 0;
  border: 3px solid white;
  border-radius: 99px;
  background: #e11d48;
  color: white;
  font: 700 14px/1.3 system-ui;
}`, hint: { en: 'Properties you need: `position`, `width`, `height`, `border`, `border-radius`, `background`, `font-size`, `top`, `right`, `min-width`, `padding`, `color`, `font`', hi: 'Ye properties lagengi: `position`, `width`, `height`, `border`, `border-radius`, `background`, `font-size`, `top`, `right`, `min-width`, `padding`, `color`, `font`' } } },
    { h: { en: 'Message with a colour bar', hi: 'Rangeen patti wala message' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: at most \`340px\` wide, no margin, \`16px 18px\` air inside, line on the left \`6px solid #d97706\`, corners \`4px 14px 14px 4px\`, ground \`#fffbeb\`, letters \`#78350f\``, hi: `Design sheet:

- **\`.h\`**: zyada se zyada \`340px\` chauda, bina margin, andar \`16px 18px\` hawa, left mein line \`6px solid #d97706\`, kone \`4px 14px 14px 4px\`, zameen \`#fffbeb\`, akshar \`#78350f\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
}
</style>
<p class="h">The lift sleeps until Friday. The stairs are awake.</p>`, starter: '', test: 'return sheet(".h {\\n  max-width: 340px;\\n  margin: 0;\\n  padding: 16px 18px;\\n  border-left: 6px solid #d97706;\\n  border-radius: 4px 14px 14px 4px;\\n  background: #fffbeb;\\n  color: #78350f;\\n}");', solution: `.h {
  max-width: 340px;
  margin: 0;
  padding: 16px 18px;
  border-left: 6px solid #d97706;
  border-radius: 4px 14px 14px 4px;
  background: #fffbeb;
  color: #78350f;
}`, hint: { en: 'Properties you need: `max-width`, `margin`, `padding`, `border-left`, `border-radius`, `background`, `color`', hi: 'Ye properties lagengi: `max-width`, `margin`, `padding`, `border-left`, `border-radius`, `background`, `color`' } } },
    { h: { en: 'Seal of quality', hi: 'Quality ki mohar' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: a grid, everything in the middle of its cell, both ways, \`150px\` wide, \`150px\` high, ground \`#b45309\`, letters \`#fff7ed\`, text in the middle, font \`700 20px/1.15 Georgia, serif\`, cut out with \`polygon(50% 0, 61% 11%, 75% 7%, 80% 20%, 93% 25%, 89% 39%, 100% 50%, 89% 61%, 93% 75%, 80% 80%, 75% 93%, 61% 89%, 50% 100%, 39% 89%, 25% 93%, 20% 80%, 7% 75%, 11% 61%, 0 50%, 11% 39%, 7% 25%, 20% 20%, 25% 7%, 39% 11%)\`, turned by \`-8deg\``, hi: `Design sheet:

- **\`.h\`**: ek grid, sab apne cell ke beech, dono taraf se, \`150px\` chauda, \`150px\` ooncha, zameen \`#b45309\`, akshar \`#fff7ed\`, text beech mein, font \`700 20px/1.15 Georgia, serif\`, \`polygon(50% 0, 61% 11%, 75% 7%, 80% 20%, 93% 25%, 89% 39%, 100% 50%, 89% 61%, 93% 75%, 80% 80%, 75% 93%, 61% 89%, 50% 100%, 39% 89%, 25% 93%, 20% 80%, 7% 75%, 11% 61%, 0 50%, 11% 39%, 7% 25%, 20% 20%, 25% 7%, 39% 11%)\` se kata, \`-8deg\` ghooma` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
}
</style>
<div class="h">Baked at<br>four</div>`, starter: `.h {

}`, test: 'return sheet(".h {\\n  display: grid;\\n  place-items: center;\\n  width: 150px;\\n  height: 150px;\\n  background: #b45309;\\n  color: #fff7ed;\\n  text-align: center;\\n  font: 700 20px/1.15 Georgia, serif;\\n  clip-path: polygon(50% 0, 61% 11%, 75% 7%, 80% 20%, 93% 25%, 89% 39%, 100% 50%, 89% 61%, 93% 75%, 80% 80%, 75% 93%, 61% 89%, 50% 100%, 39% 89%, 25% 93%, 20% 80%, 7% 75%, 11% 61%, 0 50%, 11% 39%, 7% 25%, 20% 20%, 25% 7%, 39% 11%);\\n  rotate: -8deg;\\n}");', solution: `.h {
  display: grid;
  place-items: center;
  width: 150px;
  height: 150px;
  background: #b45309;
  color: #fff7ed;
  text-align: center;
  font: 700 20px/1.15 Georgia, serif;
  clip-path: polygon(50% 0, 61% 11%, 75% 7%, 80% 20%, 93% 25%, 89% 39%, 100% 50%, 89% 61%, 93% 75%, 80% 80%, 75% 93%, 61% 89%, 50% 100%, 39% 89%, 25% 93%, 20% 80%, 7% 75%, 11% 61%, 0 50%, 11% 39%, 7% 25%, 20% 20%, 25% 7%, 39% 11%);
  rotate: -8deg;
}`, hint: { en: 'Properties you need: `display`, `place-items`, `width`, `height`, `background`, `color`, `text-align`, `font`, `clip-path`, `rotate`', hi: 'Ye properties lagengi: `display`, `place-items`, `width`, `height`, `background`, `color`, `text-align`, `font`, `clip-path`, `rotate`' } } },
    { h: { en: 'Toast from below', hi: 'Neeche se toast' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, at most \`320px\` wide, \`14px 20px\` air inside, corners \`14px\`, ground \`#1f2937\`, letters \`white\`, animation \`a 0.4s ease-out\`
- **\`.h button\`**: no border, no ground, letters \`#93c5fd\`, font \`700 15px system-ui\`
- \`@keyframes a\`: \`from\` moved by \`0 80px\`, opacity \`0\``, hi: `Design sheet:

- **\`.h\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, zyada se zyada \`320px\` chauda, andar \`14px 20px\` hawa, kone \`14px\`, zameen \`#1f2937\`, akshar \`white\`, animation \`a 0.4s ease-out\`
- **\`.h button\`**: bina border, bina zameen, akshar \`#93c5fd\`, font \`700 15px system-ui\`
- \`@keyframes a\`: \`from\` \`0 80px\` khiska, opacity \`0\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
}
</style>
<div class="h">Photo saved<button>Undo</button>
</div>`, starter: '', test: 'return sheet(".h {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  max-width: 320px;\\n  padding: 14px 20px;\\n  border-radius: 14px;\\n  background: #1f2937;\\n  color: white;\\n  animation: a 0.4s ease-out;\\n}\\n.h button {\\n  border: 0;\\n  background: none;\\n  color: #93c5fd;\\n  font: 700 15px system-ui;\\n}\\n@keyframes a {\\n  from {\\n    translate: 0 80px;\\n    opacity: 0;\\n  }\\n}");', solution: `.h {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 320px;
  padding: 14px 20px;
  border-radius: 14px;
  background: #1f2937;
  color: white;
  animation: a 0.4s ease-out;
}
.h button {
  border: 0;
  background: none;
  color: #93c5fd;
  font: 700 15px system-ui;
}
@keyframes a {
  from {
    translate: 0 80px;
    opacity: 0;
  }
}`, hint: { en: 'Properties you need: `display`, `justify-content`, `align-items`, `max-width`, `padding`, `border-radius`, `background`, `color`, `animation`, `border`, `font`, `translate`, `opacity`', hi: 'Ye properties lagengi: `display`, `justify-content`, `align-items`, `max-width`, `padding`, `border-radius`, `background`, `color`, `animation`, `border`, `font`, `translate`, `opacity`' } } },
    { h: { en: 'Tags of a blog', hi: 'Blog ke tags' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: its children side by side, what does not fit goes to the next line, \`8px\` between them
- **\`.h a\`**: \`6px 14px\` air inside, corners \`8px\`, ground \`#e0f2fe\`, letters \`#075985\`, no underline, \`background-color\` changes in \`0.2s\`
- **\`.h a:hover\`**: ground \`#075985\`, letters \`#e0f2fe\``, hi: `Design sheet:

- **\`.h\`**: bachche saath-saath, jo na aaye wo agli line mein, beech mein \`8px\`
- **\`.h a\`**: andar \`6px 14px\` hawa, kone \`8px\`, zameen \`#e0f2fe\`, akshar \`#075985\`, underline nahi, \`background-color\` \`0.2s\` mein badle
- **\`.h a:hover\`**: zameen \`#075985\`, akshar \`#e0f2fe\`` }, html: `<style data-cs>
@layer base {
  body {
    font: 17px/1.4 system-ui;
  }
}
</style>
<div class="h">
  <a href="#1">#rain</a>
  <a href="#2">#soup</a>
  <a href="#3">#trains</a>
</div>`, starter: '', test: 'return sheet(".h {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 8px;\\n}\\n.h a {\\n  padding: 6px 14px;\\n  border-radius: 8px;\\n  background: #e0f2fe;\\n  color: #075985;\\n  text-decoration: none;\\n  transition: background-color 0.2s;\\n}\\n.h a:hover {\\n  background-color: #075985;\\n  color: #e0f2fe;\\n}");', solution: `.h {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.h a {
  padding: 6px 14px;
  border-radius: 8px;
  background: #e0f2fe;
  color: #075985;
  text-decoration: none;
  transition: background-color 0.2s;
}
.h a:hover {
  background-color: #075985;
  color: #e0f2fe;
}`, hint: { en: 'Properties you need: `display`, `flex-wrap`, `gap`, `padding`, `border-radius`, `background`, `color`, `text-decoration`, `transition`, `background-color`', hi: 'Ye properties lagengi: `display`, `flex-wrap`, `gap`, `padding`, `border-radius`, `background`, `color`, `text-decoration`, `transition`, `background-color`' } } },
  ],
};
