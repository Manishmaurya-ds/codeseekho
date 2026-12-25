export default {
  id: 'css-hero-2',
  title: { en: 'First screens 2', hi: 'Pehli screens 2' },
  blocks: [
    { en: 'The first screen decides in three seconds whether somebody stays. Twelve ways to say: here you are right.', hi: 'Pehli screen teen second mein tay karti hai ki koi rukega ya nahi. Baarah tareeke kehne ke: tum sahi jagah ho.' },
    { h: { en: 'Split in two colours', hi: 'Do rang mein banta' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: a grid, at least \`84svh\` high
- **\`.h div\`**: a grid, the content at the bottom, \`30px 7vw\` air inside
- **\`.h div:first-child\`**: ground \`#fde047\`, letters \`#422006\`
- **\`.h div:last-child\`**: ground \`#1e1b4b\`, letters \`#e0e7ff\`
- **\`.h h1\`**: no margin, letters \`clamp(64px, 16vw, 170px)\` big, line height \`0.9\`
- **\`.h p\`**: outer distance \`10px 0 0\`, letters \`20px\` big
- From \`700px\` width on: **\`.h\`**: two equal columns`, hi: `Design sheet:

- **\`.h\`**: ek grid, kam se kam \`84svh\` ooncha
- **\`.h div\`**: ek grid, content neeche, andar \`30px 7vw\` hawa
- **\`.h div:first-child\`**: zameen \`#fde047\`, akshar \`#422006\`
- **\`.h div:last-child\`**: zameen \`#1e1b4b\`, akshar \`#e0e7ff\`
- **\`.h h1\`**: bina margin, akshar \`clamp(64px, 16vw, 170px)\` bade, line height \`0.9\`
- **\`.h p\`**: bahar \`10px 0 0\` doori, akshar \`20px\` bade
- \`700px\` chaudai se: **\`.h\`**: do barabar column` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <div>
    <h1>Day</h1>
    <p>Bread, noise, children</p>
  </div>
  <div>
    <h1>Night</h1>
    <p>Soup, music, no children</p>
  </div>
</section>`, starter: `.h {

}
.h div {

}
.h div:first-child {

}
.h div:last-child {

}
.h h1 {

}
.h p {

}
@media (min-width: 700px) {
  .h {

  }
}`, test: 'return sheet(".h {\\n  display: grid;\\n  min-height: 84svh;\\n}\\n.h div {\\n  display: grid;\\n  align-content: end;\\n  padding: 30px 7vw;\\n}\\n.h div:first-child {\\n  background: #fde047;\\n  color: #422006;\\n}\\n.h div:last-child {\\n  background: #1e1b4b;\\n  color: #e0e7ff;\\n}\\n.h h1 {\\n  margin: 0;\\n  font-size: clamp(64px, 16vw, 170px);\\n  line-height: 0.9;\\n}\\n.h p {\\n  margin: 10px 0 0;\\n  font-size: 20px;\\n}\\n@media (min-width: 700px) {\\n  .h {\\n    grid-template-columns: 1fr 1fr;\\n  }\\n}");', solution: `.h {
  display: grid;
  min-height: 84svh;
}
.h div {
  display: grid;
  align-content: end;
  padding: 30px 7vw;
}
.h div:first-child {
  background: #fde047;
  color: #422006;
}
.h div:last-child {
  background: #1e1b4b;
  color: #e0e7ff;
}
.h h1 {
  margin: 0;
  font-size: clamp(64px, 16vw, 170px);
  line-height: 0.9;
}
.h p {
  margin: 10px 0 0;
  font-size: 20px;
}
@media (min-width: 700px) {
  .h {
    grid-template-columns: 1fr 1fr;
  }
}`, hint: { en: 'Properties you need: `display`, `min-height`, `align-content`, `padding`, `background`, `color`, `margin`, `font-size`, `line-height`, `grid-template-columns`', hi: 'Ye properties lagengi: `display`, `min-height`, `align-content`, `padding`, `background`, `color`, `margin`, `font-size`, `line-height`, `grid-template-columns`' } } },
    { h: { en: 'Search in the middle of a photo', hi: 'Photo ke beech search' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: a grid, columns \`100%\`, the content in the middle from top to bottom, \`26px\` between them, at least \`80svh\` high, \`20px\` air inside, padding and border count into the width, ground \`linear-gradient(rgb(10 20 30 / 45%),rgb(10 20 30 / 55%)),url(photos/villa.jpg) center / cover\`, letters \`white\`, text in the middle
- **\`.h h1\`**: at most \`14ch\` wide, in the middle of the page (automatic margin left and right), letters \`clamp(36px, 8vw, 72px)\` big, line height \`1.05\`
- **\`.h label\`**: its children side by side, \`min(100%, 460px)\` wide, in the middle of the page (automatic margin left and right), \`8px\` air inside, ends round like a pill (\`99px\`), ground \`white\`, padding and border count into the width
- **\`.h input\`**: flex \`1\`, at least \`0\` wide, \`12px 18px\` air inside, no border, no outline, no ground, the font of the page
- **\`.h button\`**: \`12px 26px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#c2410c\`, letters \`white\`, font \`700 17px system-ui\``, hi: `Design sheet:

- **\`.h\`**: ek grid, column \`100%\`, content upar-neeche se beech mein, beech mein \`26px\`, kam se kam \`80svh\` ooncha, andar \`20px\` hawa, padding aur border chaudai mein gine, zameen \`linear-gradient(rgb(10 20 30 / 45%),rgb(10 20 30 / 55%)),url(photos/villa.jpg) center / cover\`, akshar \`white\`, text beech mein
- **\`.h h1\`**: zyada se zyada \`14ch\` chauda, page ke beech (left-right automatic margin), akshar \`clamp(36px, 8vw, 72px)\` bade, line height \`1.05\`
- **\`.h label\`**: bachche saath-saath, \`min(100%, 460px)\` chauda, page ke beech (left-right automatic margin), andar \`8px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`white\`, padding aur border chaudai mein gine
- **\`.h input\`**: flex \`1\`, kam se kam \`0\` chauda, andar \`12px 18px\` hawa, bina border, outline nahi, bina zameen, page ka font
- **\`.h button\`**: andar \`12px 26px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#c2410c\`, akshar \`white\`, font \`700 17px system-ui\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <h1>Where do you want to wake up?</h1>
  <label>
    <input type="search" placeholder="A town, a hill, a beach">
    <button>Look</button>
  </label>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  grid-template-columns: 100%;\\n  align-content: center;\\n  gap: 26px;\\n  min-height: 80svh;\\n  padding: 20px;\\n  box-sizing: border-box;\\n  background: linear-gradient(rgb(10 20 30 / 45%),rgb(10 20 30 / 55%)),url(photos/villa.jpg) center / cover;\\n  color: white;\\n  text-align: center;\\n}\\n.h h1 {\\n  max-width: 14ch;\\n  margin: 0 auto;\\n  font-size: clamp(36px, 8vw, 72px);\\n  line-height: 1.05;\\n}\\n.h label {\\n  display: flex;\\n  width: min(100%, 460px);\\n  margin: 0 auto;\\n  padding: 8px;\\n  border-radius: 99px;\\n  background: white;\\n  box-sizing: border-box;\\n}\\n.h input {\\n  flex: 1;\\n  min-width: 0;\\n  padding: 12px 18px;\\n  border: 0;\\n  outline: 0;\\n  background: none;\\n  font: inherit;\\n}\\n.h button {\\n  padding: 12px 26px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #c2410c;\\n  color: white;\\n  font: 700 17px system-ui;\\n}");', solution: `.h {
  display: grid;
  grid-template-columns: 100%;
  align-content: center;
  gap: 26px;
  min-height: 80svh;
  padding: 20px;
  box-sizing: border-box;
  background: linear-gradient(rgb(10 20 30 / 45%),rgb(10 20 30 / 55%)),url(photos/villa.jpg) center / cover;
  color: white;
  text-align: center;
}
.h h1 {
  max-width: 14ch;
  margin: 0 auto;
  font-size: clamp(36px, 8vw, 72px);
  line-height: 1.05;
}
.h label {
  display: flex;
  width: min(100%, 460px);
  margin: 0 auto;
  padding: 8px;
  border-radius: 99px;
  background: white;
  box-sizing: border-box;
}
.h input {
  flex: 1;
  min-width: 0;
  padding: 12px 18px;
  border: 0;
  outline: 0;
  background: none;
  font: inherit;
}
.h button {
  padding: 12px 26px;
  border: 0;
  border-radius: 99px;
  background: #c2410c;
  color: white;
  font: 700 17px system-ui;
}`, hint: { en: 'Properties you need: `display`, `grid-template-columns`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `background`, `color`, `text-align`, `max-width`, `margin`, `font-size`, `line-height`, `width`, `border-radius`, `flex`, `min-width`, `border`, `outline`, `font`', hi: 'Ye properties lagengi: `display`, `grid-template-columns`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `background`, `color`, `text-align`, `max-width`, `margin`, `font-size`, `line-height`, `width`, `border-radius`, `flex`, `min-width`, `border`, `outline`, `font`' } } },
    { h: { en: 'Numbers that carry the page', hi: 'Number jo page uthayen' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: \`70px 6vw\` air inside, ground \`#14532d\`, letters \`#f0fdf4\`
- **\`.h h1\`**: outer distance \`0 0 50px\`, at most \`9ch\` wide, font \`400 clamp(46px, 11vw, 110px)/0.98 Georgia, serif\`
- **\`.h ul\`**: a grid, as many equal columns as fit, each at least \`150px\` (\`auto-fit\`), \`20px\` between them, no margin, no padding, no points
- **\`.h li\`**: \`20px 0\` air inside, line above \`1px solid rgb(240 253 244 / 40%)\`
- **\`.h b\`**: a line of its own (block), letters \`40px\` big, line height \`1.1\``, hi: `Design sheet:

- **\`.h\`**: andar \`70px 6vw\` hawa, zameen \`#14532d\`, akshar \`#f0fdf4\`
- **\`.h h1\`**: bahar \`0 0 50px\` doori, zyada se zyada \`9ch\` chauda, font \`400 clamp(46px, 11vw, 110px)/0.98 Georgia, serif\`
- **\`.h ul\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`150px\` (\`auto-fit\`), beech mein \`20px\`, bina margin, bina padding, bina points
- **\`.h li\`**: andar \`20px 0\` hawa, upar line \`1px solid rgb(240 253 244 / 40%)\`
- **\`.h b\`**: apni alag line (block), akshar \`40px\` bade, line height \`1.1\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <h1>Nine years, one oven</h1>
  <ul>
    <li>
      <b>61,000</b> loaves</li>
    <li>
      <b>3</b> bakers</li>
    <li>
      <b>1</b> fire, small</li>
  </ul>
</section>`, starter: '', test: 'return sheet(".h {\\n  padding: 70px 6vw;\\n  background: #14532d;\\n  color: #f0fdf4;\\n}\\n.h h1 {\\n  margin: 0 0 50px;\\n  max-width: 9ch;\\n  font: 400 clamp(46px, 11vw, 110px)/0.98 Georgia, serif;\\n}\\n.h ul {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\\n  gap: 20px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\n.h li {\\n  padding: 20px 0;\\n  border-top: 1px solid rgb(240 253 244 / 40%);\\n}\\n.h b {\\n  display: block;\\n  font-size: 40px;\\n  line-height: 1.1;\\n}");', solution: `.h {
  padding: 70px 6vw;
  background: #14532d;
  color: #f0fdf4;
}
.h h1 {
  margin: 0 0 50px;
  max-width: 9ch;
  font: 400 clamp(46px, 11vw, 110px)/0.98 Georgia, serif;
}
.h ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.h li {
  padding: 20px 0;
  border-top: 1px solid rgb(240 253 244 / 40%);
}
.h b {
  display: block;
  font-size: 40px;
  line-height: 1.1;
}`, hint: { en: 'Properties you need: `padding`, `background`, `color`, `margin`, `max-width`, `font`, `display`, `grid-template-columns`, `gap`, `list-style`, `border-top`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `margin`, `max-width`, `font`, `display`, `grid-template-columns`, `gap`, `list-style`, `border-top`, `font-size`, `line-height`' } } },
    { h: { en: 'Letters filled with a forest', hi: 'Jungle se bhare akshar' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: a grid, the whole content in the middle, both ways, at least \`80svh\` high, ground \`#f3f5ef\`, text in the middle
- **\`.h h1\`**: no margin, ground \`url(photos/larch.jpg) center / cover\`, the ground only shows inside the letters, see-through letters, letters \`clamp(60px, 17vw, 240px)\` big, weight \`900\`, line height \`0.95\`, distance between the letters \`-0.06em\`
- **\`.h p\`**: outer distance \`16px 0 0\`, letters \`#3f5140\`, letters \`20px\` big`, hi: `Design sheet:

- **\`.h\`**: ek grid, poora content beech mein, dono taraf se, kam se kam \`80svh\` ooncha, zameen \`#f3f5ef\`, text beech mein
- **\`.h h1\`**: bina margin, zameen \`url(photos/larch.jpg) center / cover\`, zameen sirf aksharon ke andar dikhe, paardarshi akshar, akshar \`clamp(60px, 17vw, 240px)\` bade, motai \`900\`, line height \`0.95\`, aksharon ke beech \`-0.06em\`
- **\`.h p\`**: bahar \`16px 0 0\` doori, akshar \`#3f5140\`, akshar \`20px\` bade` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <h1>Slow down</h1>
  <p>Six cabins, no reception</p>
</section>`, starter: `.h {

}
.h h1 {

}
.h p {

}`, test: 'return sheet(".h {\\n  display: grid;\\n  place-content: center;\\n  min-height: 80svh;\\n  background: #f3f5ef;\\n  text-align: center;\\n}\\n.h h1 {\\n  margin: 0;\\n  background: url(photos/larch.jpg) center / cover;\\n  background-clip: text;\\n  color: transparent;\\n  font-size: clamp(60px, 17vw, 240px);\\n  font-weight: 900;\\n  line-height: 0.95;\\n  letter-spacing: -0.06em;\\n}\\n.h p {\\n  margin: 16px 0 0;\\n  color: #3f5140;\\n  font-size: 20px;\\n}");', solution: `.h {
  display: grid;
  place-content: center;
  min-height: 80svh;
  background: #f3f5ef;
  text-align: center;
}
.h h1 {
  margin: 0;
  background: url(photos/larch.jpg) center / cover;
  background-clip: text;
  color: transparent;
  font-size: clamp(60px, 17vw, 240px);
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -0.06em;
}
.h p {
  margin: 16px 0 0;
  color: #3f5140;
  font-size: 20px;
}`, hint: { en: 'Properties you need: `display`, `place-content`, `min-height`, `background`, `text-align`, `margin`, `background-clip`, `color`, `font-size`, `font-weight`, `line-height`, `letter-spacing`', hi: 'Ye properties lagengi: `display`, `place-content`, `min-height`, `background`, `text-align`, `margin`, `background-clip`, `color`, `font-size`, `font-weight`, `line-height`, `letter-spacing`' } } },
    { h: { en: 'Cards rise from the lower edge', hi: 'Neeche se uthte cards' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: its children one below the other (flex), the first at the very left, the last at the very right, \`40px\` between them, what sticks out is cut off, at least \`80svh\` high, \`60px 6vw 0\` air inside, padding and border count into the width, ground \`#be123c\`, letters \`#fff1f2\`, text in the middle
- **\`.h h1\`**: in the middle of the page (automatic margin left and right), at most \`9ch\` wide, letters \`clamp(44px, 11vw, 104px)\` big, line height \`0.95\`
- **\`.h div\`**: its children side by side, pushed to the middle, \`12px\` between them
- **\`.h article\`**: \`150px\` wide, \`200px\` high, \`20px 14px\` air inside, padding and border count into the width, corners \`18px 18px 0 0\`, ground \`#fff1f2\`, letters \`#881337\`, weight \`700\`, moved by \`0 60px\`, \`translate\` changes in \`0.3s\`
- **\`.h article:nth-child(2)\`**: moved by \`0 20px\`
- **\`.h article:hover\`**: moved by \`0 0\``, hi: `Design sheet:

- **\`.h\`**: bachche ek ke neeche ek (flex), pehla bilkul left, aakhri bilkul right, beech mein \`40px\`, jo bahar nikle wo kata, kam se kam \`80svh\` ooncha, andar \`60px 6vw 0\` hawa, padding aur border chaudai mein gine, zameen \`#be123c\`, akshar \`#fff1f2\`, text beech mein
- **\`.h h1\`**: page ke beech (left-right automatic margin), zyada se zyada \`9ch\` chauda, akshar \`clamp(44px, 11vw, 104px)\` bade, line height \`0.95\`
- **\`.h div\`**: bachche saath-saath, beech mein, beech mein \`12px\`
- **\`.h article\`**: \`150px\` chauda, \`200px\` ooncha, andar \`20px 14px\` hawa, padding aur border chaudai mein gine, kone \`18px 18px 0 0\`, zameen \`#fff1f2\`, akshar \`#881337\`, motai \`700\`, \`0 60px\` khiska, \`translate\` \`0.3s\` mein badle
- **\`.h article:nth-child(2)\`**: \`0 20px\` khiska
- **\`.h article:hover\`**: \`0 0\` khiska` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <h1>Pick a card, cook it</h1>
  <div>
    <article>Lemon rice</article>
    <article>Tomato soup</article>
    <article>Burnt banana</article>
  </div>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: flex;\\n  flex-direction: column;\\n  justify-content: space-between;\\n  gap: 40px;\\n  overflow: hidden;\\n  min-height: 80svh;\\n  padding: 60px 6vw 0;\\n  box-sizing: border-box;\\n  background: #be123c;\\n  color: #fff1f2;\\n  text-align: center;\\n}\\n.h h1 {\\n  margin: 0 auto;\\n  max-width: 9ch;\\n  font-size: clamp(44px, 11vw, 104px);\\n  line-height: 0.95;\\n}\\n.h div {\\n  display: flex;\\n  justify-content: center;\\n  gap: 12px;\\n}\\n.h article {\\n  width: 150px;\\n  height: 200px;\\n  padding: 20px 14px;\\n  box-sizing: border-box;\\n  border-radius: 18px 18px 0 0;\\n  background: #fff1f2;\\n  color: #881337;\\n  font-weight: 700;\\n  translate: 0 60px;\\n  transition: translate 0.3s;\\n}\\n.h article:nth-child(2) {\\n  translate: 0 20px;\\n}\\n.h article:hover {\\n  translate: 0 0;\\n}");', solution: `.h {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
  overflow: hidden;
  min-height: 80svh;
  padding: 60px 6vw 0;
  box-sizing: border-box;
  background: #be123c;
  color: #fff1f2;
  text-align: center;
}
.h h1 {
  margin: 0 auto;
  max-width: 9ch;
  font-size: clamp(44px, 11vw, 104px);
  line-height: 0.95;
}
.h div {
  display: flex;
  justify-content: center;
  gap: 12px;
}
.h article {
  width: 150px;
  height: 200px;
  padding: 20px 14px;
  box-sizing: border-box;
  border-radius: 18px 18px 0 0;
  background: #fff1f2;
  color: #881337;
  font-weight: 700;
  translate: 0 60px;
  transition: translate 0.3s;
}
.h article:nth-child(2) {
  translate: 0 20px;
}
.h article:hover {
  translate: 0 0;
}`, hint: { en: 'Properties you need: `display`, `flex-direction`, `justify-content`, `gap`, `overflow`, `min-height`, `padding`, `box-sizing`, `background`, `color`, `text-align`, `margin`, `max-width`, `font-size`, `line-height`, `width`, `height`, `border-radius`, `font-weight`, `translate`, `transition`', hi: 'Ye properties lagengi: `display`, `flex-direction`, `justify-content`, `gap`, `overflow`, `min-height`, `padding`, `box-sizing`, `background`, `color`, `text-align`, `margin`, `max-width`, `font-size`, `line-height`, `width`, `height`, `border-radius`, `font-weight`, `translate`, `transition`' } } },
    { h: { en: 'A calm line that draws itself', hi: 'Khud banti shaant line' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.h\`**: a grid, the content in the middle from top to bottom, \`24px\` between them, at least \`76svh\` high, \`8vw\` air inside, padding and border count into the width, ground \`#0f1115\`, letters \`#e9e4d8\`
- **\`.h h1, .h p\`**: no margin
- **\`.h h1\`**: font \`300 clamp(40px, 9vw, 92px)/1.05 Georgia, serif\`
- **\`.h i\`**: \`1px\` high, ground \`#c9a35c\`, the nail for turning at \`left\`, animation \`d 1.6s ease-out backwards 0.3s\`
- **\`.h p\`**: letters \`#a9a393\`, animation \`a 1s ease-out backwards 1.4s\`
- \`@keyframes d\`: \`from\` size times \`0 1\`
- \`@keyframes a\`: \`from\` opacity \`0\`, moved by \`0 12px\``, hi: `Design sheet:

- **\`.h\`**: ek grid, content upar-neeche se beech mein, beech mein \`24px\`, kam se kam \`76svh\` ooncha, andar \`8vw\` hawa, padding aur border chaudai mein gine, zameen \`#0f1115\`, akshar \`#e9e4d8\`
- **\`.h h1, .h p\`**: bina margin
- **\`.h h1\`**: font \`300 clamp(40px, 9vw, 92px)/1.05 Georgia, serif\`
- **\`.h i\`**: \`1px\` ooncha, zameen \`#c9a35c\`, ghoomne ki keel \`left\` par, animation \`d 1.6s ease-out backwards 0.3s\`
- **\`.h p\`**: akshar \`#a9a393\`, animation \`a 1s ease-out backwards 1.4s\`
- \`@keyframes d\`: \`from\` size \`0 1\` guna
- \`@keyframes a\`: \`from\` opacity \`0\`, \`0 12px\` khiska` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
    font: 18px/1.5 system-ui;
  }
}
</style>
<section class="h">
  <h1>We repair clocks</h1>
  <i>
  </i>
  <p>Bring yours. Bring time, too.</p>
</section>`, starter: '', test: 'return sheet(".h {\\n  display: grid;\\n  align-content: center;\\n  gap: 24px;\\n  min-height: 76svh;\\n  padding: 8vw;\\n  box-sizing: border-box;\\n  background: #0f1115;\\n  color: #e9e4d8;\\n}\\n.h h1, .h p {\\n  margin: 0;\\n}\\n.h h1 {\\n  font: 300 clamp(40px, 9vw, 92px)/1.05 Georgia, serif;\\n}\\n.h i {\\n  height: 1px;\\n  background: #c9a35c;\\n  transform-origin: left;\\n  animation: d 1.6s ease-out backwards 0.3s;\\n}\\n.h p {\\n  color: #a9a393;\\n  animation: a 1s ease-out backwards 1.4s;\\n}\\n@keyframes d {\\n  from {\\n    scale: 0 1;\\n  }\\n}\\n@keyframes a {\\n  from {\\n    opacity: 0;\\n    translate: 0 12px;\\n  }\\n}");', solution: `.h {
  display: grid;
  align-content: center;
  gap: 24px;
  min-height: 76svh;
  padding: 8vw;
  box-sizing: border-box;
  background: #0f1115;
  color: #e9e4d8;
}
.h h1, .h p {
  margin: 0;
}
.h h1 {
  font: 300 clamp(40px, 9vw, 92px)/1.05 Georgia, serif;
}
.h i {
  height: 1px;
  background: #c9a35c;
  transform-origin: left;
  animation: d 1.6s ease-out backwards 0.3s;
}
.h p {
  color: #a9a393;
  animation: a 1s ease-out backwards 1.4s;
}
@keyframes d {
  from {
    scale: 0 1;
  }
}
@keyframes a {
  from {
    opacity: 0;
    translate: 0 12px;
  }
}`, hint: { en: 'Properties you need: `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `background`, `color`, `margin`, `font`, `height`, `transform-origin`, `animation`, `scale`, `opacity`, `translate`', hi: 'Ye properties lagengi: `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `background`, `color`, `margin`, `font`, `height`, `transform-origin`, `animation`, `scale`, `opacity`, `translate`' } } },
  ],
};
