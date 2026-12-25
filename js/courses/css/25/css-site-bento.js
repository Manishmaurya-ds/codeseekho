export default {
  id: 'css-site-bento',
  title: { en: 'Websites: boxes of all sizes', hi: 'Websites: Har size ke boxes' },
  blocks: [
    { en: `Real jobs come like this: a customer, a text, a photo, and a **design sheet**. The HTML is ready. The finished page stands above each task.

1. Look at the page first. Which boxes lie beside each other, which below?
2. Write the rules from top to bottom, one line of the sheet after the other. Press **Check** often: it names the first thing that is different.
3. Pull the preview narrow and wide. What changes, and at which width?
4. Eight customers with the same plan and different looks: at the eighth you will write it without the sheet. That is the aim.`, hi: `Asli kaam aise hi aata hai: customer, text, photo aur **design sheet**. HTML taiyaar hai. Taiyaar page har task ke upar hai.

1. Pehle page dekho. Kaunse box saath hain, kaunse neeche?
2. Rules upar se neeche likho, sheet ki ek-ek line. **Check** baar-baar dabao: wo pehla farak batata hai.
3. Preview patla aur chauda karo. Kya badalta hai, kis chaudai par?
4. Aath customer, ek plan, alag look: aathwe tak tum bina sheet likhoge. Yahi maqsad hai.` },
    { h: { en: 'Kite: a planner app', hi: 'Kite: planner app' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`6vw 4vw\` air inside, ground \`#d5e3ff\`, letters \`#10264f\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`h1\`**: outer distance \`0 auto 34px\`, at most \`15ch\` wide, text in the middle, letters \`clamp(36px, 8vw, 70px)\` big, line height \`1.04\`, distance between the letters \`-0.03em\`
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: minmax(150px, auto)\`, \`10px\` between them, at most \`1000px\` wide, in the middle of the page (automatic margin left and right)
- **\`section\`**: \`22px\` air inside, corners \`28px\`, ground \`#f0f6ff\`, what sticks out is cut off
- **\`section h2, section p\`**: no margin
- **\`section h2\`**: letters \`26px\` big, line height \`1.15\`
- **\`.big\`**: two columns wide, ground \`#10264f\`, letters \`#f0f6ff\`
- **\`.hot\`**: ground \`#2459d6\`, letters \`#ffffff\`
- **\`.pic\`**: no padding, two rows high
- **\`.pic img\`**: a line of its own (block), \`100%\` wide, \`100%\` high, the picture fills its place without being squeezed
- **\`.long\`**: two columns wide
- **\`.long a\`**: stands in the line but has width and height, \`14px\` distance above, \`12px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#2459d6\`, letters \`#ffffff\`, no underline
- From \`800px\` width on: **\`main\`**: four equal columns
- From \`800px\` width on: **\`.big\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`6vw 4vw\` hawa, zameen \`#d5e3ff\`, akshar \`#10264f\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`h1\`**: bahar \`0 auto 34px\` doori, zyada se zyada \`15ch\` chauda, text beech mein, akshar \`clamp(36px, 8vw, 70px)\` bade, line height \`1.04\`, aksharon ke beech \`-0.03em\`
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: minmax(150px, auto)\`, beech mein \`10px\`, zyada se zyada \`1000px\` chauda, page ke beech (left-right automatic margin)
- **\`section\`**: andar \`22px\` hawa, kone \`28px\`, zameen \`#f0f6ff\`, jo bahar nikle wo kata
- **\`section h2, section p\`**: bina margin
- **\`section h2\`**: akshar \`26px\` bade, line height \`1.15\`
- **\`.big\`**: do column chauda, zameen \`#10264f\`, akshar \`#f0f6ff\`
- **\`.hot\`**: zameen \`#2459d6\`, akshar \`#ffffff\`
- **\`.pic\`**: bina padding, do row ooncha
- **\`.pic img\`**: apni alag line (block), \`100%\` chauda, \`100%\` ooncha, picture bina dabe apni jagah bhare
- **\`.long\`**: do column chauda
- **\`.long a\`**: line mein khada, par chaudai-oonchai ke saath, upar \`14px\` doori, andar \`12px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#2459d6\`, akshar \`#ffffff\`, underline nahi
- \`800px\` chaudai se: **\`main\`**: chaar barabar column
- \`800px\` chaudai se: **\`.big\`**: do row ooncha` }, html: `<h1>Your week, on one small page</h1>
<main>
  <section class="big">
    <h2>14</h2>
    <p>things done this week</p>
  </section>
  <section class="pic">
    <img src="photos/code.jpg" alt="Code on a screen">
  </section>
  <section class="hot">
    <h2>2 h</h2>
    <p>saved each day</p>
  </section>
  <section>
    <h2>0</h2>
    <p>messages at night</p>
  </section>
  <section class="long">
    <b>Kite</b>
    <p>Kite puts mails, dates and things to do into one list and hides the rest.</p>
    <a href="#go">Start free</a>
  </section>
</main>`, starter: `body {

}
h1 {

}
main {

}
section {

}
section h2, section p {

}
section h2 {

}
.big {

}
.hot {

}
.pic {

}
.pic img {

}
.long {

}
.long a {

}
@media (min-width: 800px) {
  main {

  }
  .big {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  padding: 6vw 4vw;\\n  background: #d5e3ff;\\n  color: #10264f;\\n  font: 17px/1.5 system-ui, sans-serif;\\n}\\nh1 {\\n  margin: 0 auto 34px;\\n  max-width: 15ch;\\n  text-align: center;\\n  font-size: clamp(36px, 8vw, 70px);\\n  line-height: 1.04;\\n  letter-spacing: -0.03em;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  grid-auto-rows: minmax(150px, auto);\\n  gap: 10px;\\n  max-width: 1000px;\\n  margin: 0 auto;\\n}\\nsection {\\n  padding: 22px;\\n  border-radius: 28px;\\n  background: #f0f6ff;\\n  overflow: hidden;\\n}\\nsection h2, section p {\\n  margin: 0;\\n}\\nsection h2 {\\n  font-size: 26px;\\n  line-height: 1.15;\\n}\\n.big {\\n  grid-column: span 2;\\n  background: #10264f;\\n  color: #f0f6ff;\\n}\\n.hot {\\n  background: #2459d6;\\n  color: #ffffff;\\n}\\n.pic {\\n  padding: 0;\\n  grid-row: span 2;\\n}\\n.pic img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n}\\n.long {\\n  grid-column: span 2;\\n}\\n.long a {\\n  display: inline-block;\\n  margin-top: 14px;\\n  padding: 12px 22px;\\n  border-radius: 99px;\\n  background: #2459d6;\\n  color: #ffffff;\\n  text-decoration: none;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: repeat(4, 1fr);\\n  }\\n  .big {\\n    grid-row: span 2;\\n  }\\n}");', solution: `body {
  margin: 0;
  padding: 6vw 4vw;
  background: #d5e3ff;
  color: #10264f;
  font: 17px/1.5 system-ui, sans-serif;
}
h1 {
  margin: 0 auto 34px;
  max-width: 15ch;
  text-align: center;
  font-size: clamp(36px, 8vw, 70px);
  line-height: 1.04;
  letter-spacing: -0.03em;
}
main {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(150px, auto);
  gap: 10px;
  max-width: 1000px;
  margin: 0 auto;
}
section {
  padding: 22px;
  border-radius: 28px;
  background: #f0f6ff;
  overflow: hidden;
}
section h2, section p {
  margin: 0;
}
section h2 {
  font-size: 26px;
  line-height: 1.15;
}
.big {
  grid-column: span 2;
  background: #10264f;
  color: #f0f6ff;
}
.hot {
  background: #2459d6;
  color: #ffffff;
}
.pic {
  padding: 0;
  grid-row: span 2;
}
.pic img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.long {
  grid-column: span 2;
}
.long a {
  display: inline-block;
  margin-top: 14px;
  padding: 12px 22px;
  border-radius: 99px;
  background: #2459d6;
  color: #ffffff;
  text-decoration: none;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: repeat(4, 1fr);
  }
  .big {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`' } } },
    { h: { en: 'Pantry: a kitchen app', hi: 'Pantry: kitchen app' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`6vw 4vw\` air inside, ground \`#cdeee2\`, letters \`#0f3d36\`, font \`17px/1.5 Verdana, sans-serif\`
- **\`h1\`**: outer distance \`0 auto 34px\`, at most \`15ch\` wide, text in the middle, letters \`clamp(36px, 8vw, 71px)\` big, line height \`1.04\`, distance between the letters \`-0.03em\`
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: minmax(155px, auto)\`, \`13px\` between them, at most \`1000px\` wide, in the middle of the page (automatic margin left and right)
- **\`section\`**: \`22px\` air inside, corners \`14px\`, ground \`#eefaf5\`, what sticks out is cut off
- **\`section h2, section p\`**: no margin
- **\`section h2\`**: letters \`26px\` big, line height \`1.15\`
- **\`.big\`**: two columns wide, ground \`#0f3d36\`, letters \`#eefaf5\`
- **\`.hot\`**: ground \`#0f7f69\`, letters \`#ffffff\`
- **\`.pic\`**: no padding, two rows high
- **\`.pic img\`**: a line of its own (block), \`100%\` wide, \`100%\` high, the picture fills its place without being squeezed
- **\`.long\`**: two columns wide
- **\`.long a\`**: stands in the line but has width and height, \`14px\` distance above, \`12px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#0f7f69\`, letters \`#ffffff\`, no underline
- From \`800px\` width on: **\`main\`**: four equal columns
- From \`800px\` width on: **\`.big\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`6vw 4vw\` hawa, zameen \`#cdeee2\`, akshar \`#0f3d36\`, font \`17px/1.5 Verdana, sans-serif\`
- **\`h1\`**: bahar \`0 auto 34px\` doori, zyada se zyada \`15ch\` chauda, text beech mein, akshar \`clamp(36px, 8vw, 71px)\` bade, line height \`1.04\`, aksharon ke beech \`-0.03em\`
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: minmax(155px, auto)\`, beech mein \`13px\`, zyada se zyada \`1000px\` chauda, page ke beech (left-right automatic margin)
- **\`section\`**: andar \`22px\` hawa, kone \`14px\`, zameen \`#eefaf5\`, jo bahar nikle wo kata
- **\`section h2, section p\`**: bina margin
- **\`section h2\`**: akshar \`26px\` bade, line height \`1.15\`
- **\`.big\`**: do column chauda, zameen \`#0f3d36\`, akshar \`#eefaf5\`
- **\`.hot\`**: zameen \`#0f7f69\`, akshar \`#ffffff\`
- **\`.pic\`**: bina padding, do row ooncha
- **\`.pic img\`**: apni alag line (block), \`100%\` chauda, \`100%\` ooncha, picture bina dabe apni jagah bhare
- **\`.long\`**: do column chauda
- **\`.long a\`**: line mein khada, par chaudai-oonchai ke saath, upar \`14px\` doori, andar \`12px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#0f7f69\`, akshar \`#ffffff\`, underline nahi
- \`800px\` chaudai se: **\`main\`**: chaar barabar column
- \`800px\` chaudai se: **\`.big\`**: do row ooncha` }, html: `<h1>Know what is in your kitchen</h1>
<main>
  <section class="big">
    <h2>9 meals</h2>
    <p>from what you have</p>
  </section>
  <section class="pic">
    <img src="photos/flatlay.jpg" alt="Things on a table">
  </section>
  <section class="hot">
    <h2>1 list</h2>
    <p>for the whole family</p>
  </section>
  <section>
    <h2>₹1,900</h2>
    <p>not thrown away</p>
  </section>
  <section class="long">
    <b>Pantry</b>
    <p>Take a photo of the shelf. Pantry tells you what to cook before it goes bad.</p>
    <a href="#go">Get the app</a>
  </section>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  padding: 6vw 4vw;\\n  background: #cdeee2;\\n  color: #0f3d36;\\n  font: 17px/1.5 Verdana, sans-serif;\\n}\\nh1 {\\n  margin: 0 auto 34px;\\n  max-width: 15ch;\\n  text-align: center;\\n  font-size: clamp(36px, 8vw, 71px);\\n  line-height: 1.04;\\n  letter-spacing: -0.03em;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  grid-auto-rows: minmax(155px, auto);\\n  gap: 13px;\\n  max-width: 1000px;\\n  margin: 0 auto;\\n}\\nsection {\\n  padding: 22px;\\n  border-radius: 14px;\\n  background: #eefaf5;\\n  overflow: hidden;\\n}\\nsection h2, section p {\\n  margin: 0;\\n}\\nsection h2 {\\n  font-size: 26px;\\n  line-height: 1.15;\\n}\\n.big {\\n  grid-column: span 2;\\n  background: #0f3d36;\\n  color: #eefaf5;\\n}\\n.hot {\\n  background: #0f7f69;\\n  color: #ffffff;\\n}\\n.pic {\\n  padding: 0;\\n  grid-row: span 2;\\n}\\n.pic img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n}\\n.long {\\n  grid-column: span 2;\\n}\\n.long a {\\n  display: inline-block;\\n  margin-top: 14px;\\n  padding: 12px 22px;\\n  border-radius: 99px;\\n  background: #0f7f69;\\n  color: #ffffff;\\n  text-decoration: none;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: repeat(4, 1fr);\\n  }\\n  .big {\\n    grid-row: span 2;\\n  }\\n}");', solution: `body {
  margin: 0;
  padding: 6vw 4vw;
  background: #cdeee2;
  color: #0f3d36;
  font: 17px/1.5 Verdana, sans-serif;
}
h1 {
  margin: 0 auto 34px;
  max-width: 15ch;
  text-align: center;
  font-size: clamp(36px, 8vw, 71px);
  line-height: 1.04;
  letter-spacing: -0.03em;
}
main {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(155px, auto);
  gap: 13px;
  max-width: 1000px;
  margin: 0 auto;
}
section {
  padding: 22px;
  border-radius: 14px;
  background: #eefaf5;
  overflow: hidden;
}
section h2, section p {
  margin: 0;
}
section h2 {
  font-size: 26px;
  line-height: 1.15;
}
.big {
  grid-column: span 2;
  background: #0f3d36;
  color: #eefaf5;
}
.hot {
  background: #0f7f69;
  color: #ffffff;
}
.pic {
  padding: 0;
  grid-row: span 2;
}
.pic img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.long {
  grid-column: span 2;
}
.long a {
  display: inline-block;
  margin-top: 14px;
  padding: 12px 22px;
  border-radius: 99px;
  background: #0f7f69;
  color: #ffffff;
  text-decoration: none;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: repeat(4, 1fr);
  }
  .big {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`' } } },
    { h: { en: 'Tin Roof: a music app', hi: 'Tin Roof: music app' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`6vw 4vw\` air inside, ground \`#24262d\`, letters \`#f1efe9\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`h1\`**: outer distance \`0 auto 34px\`, at most \`15ch\` wide, text in the middle, letters \`clamp(36px, 8vw, 72px)\` big, line height \`1.04\`, distance between the letters \`-0.03em\`
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: minmax(160px, auto)\`, \`16px\` between them, at most \`1000px\` wide, in the middle of the page (automatic margin left and right)
- **\`section\`**: \`22px\` air inside, corners \`36px\`, ground \`#121317\`, what sticks out is cut off
- **\`section h2, section p\`**: no margin
- **\`section h2\`**: letters \`26px\` big, line height \`1.15\`
- **\`.big\`**: two columns wide, ground \`#f1efe9\`, letters \`#121317\`
- **\`.hot\`**: ground \`#e8b04b\`, letters \`#1a1303\`
- **\`.pic\`**: no padding, two rows high
- **\`.pic img\`**: a line of its own (block), \`100%\` wide, \`100%\` high, the picture fills its place without being squeezed
- **\`.long\`**: two columns wide
- **\`.long a\`**: stands in the line but has width and height, \`14px\` distance above, \`12px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#e8b04b\`, letters \`#1a1303\`, no underline
- From \`800px\` width on: **\`main\`**: four equal columns
- From \`800px\` width on: **\`.big\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`6vw 4vw\` hawa, zameen \`#24262d\`, akshar \`#f1efe9\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`h1\`**: bahar \`0 auto 34px\` doori, zyada se zyada \`15ch\` chauda, text beech mein, akshar \`clamp(36px, 8vw, 72px)\` bade, line height \`1.04\`, aksharon ke beech \`-0.03em\`
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: minmax(160px, auto)\`, beech mein \`16px\`, zyada se zyada \`1000px\` chauda, page ke beech (left-right automatic margin)
- **\`section\`**: andar \`22px\` hawa, kone \`36px\`, zameen \`#121317\`, jo bahar nikle wo kata
- **\`section h2, section p\`**: bina margin
- **\`section h2\`**: akshar \`26px\` bade, line height \`1.15\`
- **\`.big\`**: do column chauda, zameen \`#f1efe9\`, akshar \`#121317\`
- **\`.hot\`**: zameen \`#e8b04b\`, akshar \`#1a1303\`
- **\`.pic\`**: bina padding, do row ooncha
- **\`.pic img\`**: apni alag line (block), \`100%\` chauda, \`100%\` ooncha, picture bina dabe apni jagah bhare
- **\`.long\`**: do column chauda
- **\`.long a\`**: line mein khada, par chaudai-oonchai ke saath, upar \`14px\` doori, andar \`12px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#e8b04b\`, akshar \`#1a1303\`, underline nahi
- \`800px\` chaudai se: **\`main\`**: chaar barabar column
- \`800px\` chaudai se: **\`.big\`**: do row ooncha` }, html: `<h1>Music that knows your street</h1>
<main>
  <section class="big">
    <h2>212 bands</h2>
    <p>you have never heard of</p>
  </section>
  <section class="pic">
    <img src="photos/headphones.jpg" alt="Headphones">
  </section>
  <section class="hot">
    <h2>Friday</h2>
    <p>is the new list</p>
  </section>
  <section>
    <h2>Offline</h2>
    <p>for the train</p>
  </section>
  <section class="long">
    <b>Tin Roof</b>
    <p>Bands from ten kilometres around you, every Friday as one list.</p>
    <a href="#go">Listen now</a>
  </section>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  padding: 6vw 4vw;\\n  background: #24262d;\\n  color: #f1efe9;\\n  font: 17px/1.5 'Trebuchet MS', sans-serif;\\n}\\nh1 {\\n  margin: 0 auto 34px;\\n  max-width: 15ch;\\n  text-align: center;\\n  font-size: clamp(36px, 8vw, 72px);\\n  line-height: 1.04;\\n  letter-spacing: -0.03em;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  grid-auto-rows: minmax(160px, auto);\\n  gap: 16px;\\n  max-width: 1000px;\\n  margin: 0 auto;\\n}\\nsection {\\n  padding: 22px;\\n  border-radius: 36px;\\n  background: #121317;\\n  overflow: hidden;\\n}\\nsection h2, section p {\\n  margin: 0;\\n}\\nsection h2 {\\n  font-size: 26px;\\n  line-height: 1.15;\\n}\\n.big {\\n  grid-column: span 2;\\n  background: #f1efe9;\\n  color: #121317;\\n}\\n.hot {\\n  background: #e8b04b;\\n  color: #1a1303;\\n}\\n.pic {\\n  padding: 0;\\n  grid-row: span 2;\\n}\\n.pic img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n}\\n.long {\\n  grid-column: span 2;\\n}\\n.long a {\\n  display: inline-block;\\n  margin-top: 14px;\\n  padding: 12px 22px;\\n  border-radius: 99px;\\n  background: #e8b04b;\\n  color: #1a1303;\\n  text-decoration: none;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: repeat(4, 1fr);\\n  }\\n  .big {\\n    grid-row: span 2;\\n  }\\n}");`, solution: `body {
  margin: 0;
  padding: 6vw 4vw;
  background: #24262d;
  color: #f1efe9;
  font: 17px/1.5 'Trebuchet MS', sans-serif;
}
h1 {
  margin: 0 auto 34px;
  max-width: 15ch;
  text-align: center;
  font-size: clamp(36px, 8vw, 72px);
  line-height: 1.04;
  letter-spacing: -0.03em;
}
main {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(160px, auto);
  gap: 16px;
  max-width: 1000px;
  margin: 0 auto;
}
section {
  padding: 22px;
  border-radius: 36px;
  background: #121317;
  overflow: hidden;
}
section h2, section p {
  margin: 0;
}
section h2 {
  font-size: 26px;
  line-height: 1.15;
}
.big {
  grid-column: span 2;
  background: #f1efe9;
  color: #121317;
}
.hot {
  background: #e8b04b;
  color: #1a1303;
}
.pic {
  padding: 0;
  grid-row: span 2;
}
.pic img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.long {
  grid-column: span 2;
}
.long a {
  display: inline-block;
  margin-top: 14px;
  padding: 12px 22px;
  border-radius: 99px;
  background: #e8b04b;
  color: #1a1303;
  text-decoration: none;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: repeat(4, 1fr);
  }
  .big {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`' } } },
    { h: { en: 'Oven: an app for baking', hi: 'Oven: baking app' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`6vw 4vw\` air inside, ground \`#ffdcc6\`, letters \`#5a2a14\`, font \`17px/1.5 Georgia, serif\`
- **\`h1\`**: outer distance \`0 auto 34px\`, at most \`15ch\` wide, text in the middle, letters \`clamp(36px, 8vw, 73px)\` big, line height \`1.04\`, distance between the letters \`-0.03em\`
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: minmax(165px, auto)\`, \`19px\` between them, at most \`1000px\` wide, in the middle of the page (automatic margin left and right)
- **\`section\`**: \`22px\` air inside, corners \`6px\`, ground \`#fff3ea\`, what sticks out is cut off
- **\`section h2, section p\`**: no margin
- **\`section h2\`**: letters \`26px\` big, line height \`1.15\`
- **\`.big\`**: two columns wide, ground \`#5a2a14\`, letters \`#fff3ea\`
- **\`.hot\`**: ground \`#d9531e\`, letters \`#ffffff\`
- **\`.pic\`**: no padding, two rows high
- **\`.pic img\`**: a line of its own (block), \`100%\` wide, \`100%\` high, the picture fills its place without being squeezed
- **\`.long\`**: two columns wide
- **\`.long a\`**: stands in the line but has width and height, \`14px\` distance above, \`12px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#d9531e\`, letters \`#ffffff\`, no underline
- From \`800px\` width on: **\`main\`**: four equal columns
- From \`800px\` width on: **\`.big\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`6vw 4vw\` hawa, zameen \`#ffdcc6\`, akshar \`#5a2a14\`, font \`17px/1.5 Georgia, serif\`
- **\`h1\`**: bahar \`0 auto 34px\` doori, zyada se zyada \`15ch\` chauda, text beech mein, akshar \`clamp(36px, 8vw, 73px)\` bade, line height \`1.04\`, aksharon ke beech \`-0.03em\`
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: minmax(165px, auto)\`, beech mein \`19px\`, zyada se zyada \`1000px\` chauda, page ke beech (left-right automatic margin)
- **\`section\`**: andar \`22px\` hawa, kone \`6px\`, zameen \`#fff3ea\`, jo bahar nikle wo kata
- **\`section h2, section p\`**: bina margin
- **\`section h2\`**: akshar \`26px\` bade, line height \`1.15\`
- **\`.big\`**: do column chauda, zameen \`#5a2a14\`, akshar \`#fff3ea\`
- **\`.hot\`**: zameen \`#d9531e\`, akshar \`#ffffff\`
- **\`.pic\`**: bina padding, do row ooncha
- **\`.pic img\`**: apni alag line (block), \`100%\` chauda, \`100%\` ooncha, picture bina dabe apni jagah bhare
- **\`.long\`**: do column chauda
- **\`.long a\`**: line mein khada, par chaudai-oonchai ke saath, upar \`14px\` doori, andar \`12px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#d9531e\`, akshar \`#ffffff\`, underline nahi
- \`800px\` chaudai se: **\`main\`**: chaar barabar column
- \`800px\` chaudai se: **\`.big\`**: do row ooncha` }, html: `<h1>Bread on a schedule</h1>
<main>
  <section class="big">
    <h2>06:10</h2>
    <p>is the best time to start</p>
  </section>
  <section class="pic">
    <img src="photos/croissant.jpg" alt="Croissant on a board">
  </section>
  <section class="hot">
    <h2>72%</h2>
    <p>water, trust us</p>
  </section>
  <section>
    <h2>4 folds</h2>
    <p>then leave it alone</p>
  </section>
  <section class="long">
    <b>Oven</b>
    <p>Tell us when you want to eat. We tell you when to begin.</p>
    <a href="#go">Bake tomorrow</a>
  </section>
</main>`, starter: `body {

}
h1 {

}
main {

}
section {

}
section h2, section p {

}
section h2 {

}
.big {

}
.hot {

}
.pic {

}
.pic img {

}
.long {

}
.long a {

}
@media (min-width: 800px) {
  main {

  }
  .big {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  padding: 6vw 4vw;\\n  background: #ffdcc6;\\n  color: #5a2a14;\\n  font: 17px/1.5 Georgia, serif;\\n}\\nh1 {\\n  margin: 0 auto 34px;\\n  max-width: 15ch;\\n  text-align: center;\\n  font-size: clamp(36px, 8vw, 73px);\\n  line-height: 1.04;\\n  letter-spacing: -0.03em;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  grid-auto-rows: minmax(165px, auto);\\n  gap: 19px;\\n  max-width: 1000px;\\n  margin: 0 auto;\\n}\\nsection {\\n  padding: 22px;\\n  border-radius: 6px;\\n  background: #fff3ea;\\n  overflow: hidden;\\n}\\nsection h2, section p {\\n  margin: 0;\\n}\\nsection h2 {\\n  font-size: 26px;\\n  line-height: 1.15;\\n}\\n.big {\\n  grid-column: span 2;\\n  background: #5a2a14;\\n  color: #fff3ea;\\n}\\n.hot {\\n  background: #d9531e;\\n  color: #ffffff;\\n}\\n.pic {\\n  padding: 0;\\n  grid-row: span 2;\\n}\\n.pic img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n}\\n.long {\\n  grid-column: span 2;\\n}\\n.long a {\\n  display: inline-block;\\n  margin-top: 14px;\\n  padding: 12px 22px;\\n  border-radius: 99px;\\n  background: #d9531e;\\n  color: #ffffff;\\n  text-decoration: none;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: repeat(4, 1fr);\\n  }\\n  .big {\\n    grid-row: span 2;\\n  }\\n}");', solution: `body {
  margin: 0;
  padding: 6vw 4vw;
  background: #ffdcc6;
  color: #5a2a14;
  font: 17px/1.5 Georgia, serif;
}
h1 {
  margin: 0 auto 34px;
  max-width: 15ch;
  text-align: center;
  font-size: clamp(36px, 8vw, 73px);
  line-height: 1.04;
  letter-spacing: -0.03em;
}
main {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(165px, auto);
  gap: 19px;
  max-width: 1000px;
  margin: 0 auto;
}
section {
  padding: 22px;
  border-radius: 6px;
  background: #fff3ea;
  overflow: hidden;
}
section h2, section p {
  margin: 0;
}
section h2 {
  font-size: 26px;
  line-height: 1.15;
}
.big {
  grid-column: span 2;
  background: #5a2a14;
  color: #fff3ea;
}
.hot {
  background: #d9531e;
  color: #ffffff;
}
.pic {
  padding: 0;
  grid-row: span 2;
}
.pic img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.long {
  grid-column: span 2;
}
.long a {
  display: inline-block;
  margin-top: 14px;
  padding: 12px 22px;
  border-radius: 99px;
  background: #d9531e;
  color: #ffffff;
  text-decoration: none;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: repeat(4, 1fr);
  }
  .big {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`' } } },
    { h: { en: 'Letterbox: a letter club', hi: 'Letterbox: chitthi club' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`6vw 4vw\` air inside, ground \`#e8d6f0\`, letters \`#371645\`, font \`17px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`h1\`**: outer distance \`0 auto 34px\`, at most \`15ch\` wide, text in the middle, letters \`clamp(36px, 8vw, 74px)\` big, line height \`1.04\`, distance between the letters \`-0.03em\`
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: minmax(170px, auto)\`, \`10px\` between them, at most \`1000px\` wide, in the middle of the page (automatic margin left and right)
- **\`section\`**: \`22px\` air inside, corners \`28px\`, ground \`#f7f1fa\`, what sticks out is cut off
- **\`section h2, section p\`**: no margin
- **\`section h2\`**: letters \`26px\` big, line height \`1.15\`
- **\`.big\`**: two columns wide, ground \`#371645\`, letters \`#f7f1fa\`
- **\`.hot\`**: ground \`#8a35a8\`, letters \`#ffffff\`
- **\`.pic\`**: no padding, two rows high
- **\`.pic img\`**: a line of its own (block), \`100%\` wide, \`100%\` high, the picture fills its place without being squeezed
- **\`.long\`**: two columns wide
- **\`.long a\`**: stands in the line but has width and height, \`14px\` distance above, \`12px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#8a35a8\`, letters \`#ffffff\`, no underline
- From \`800px\` width on: **\`main\`**: four equal columns
- From \`800px\` width on: **\`.big\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`6vw 4vw\` hawa, zameen \`#e8d6f0\`, akshar \`#371645\`, font \`17px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`h1\`**: bahar \`0 auto 34px\` doori, zyada se zyada \`15ch\` chauda, text beech mein, akshar \`clamp(36px, 8vw, 74px)\` bade, line height \`1.04\`, aksharon ke beech \`-0.03em\`
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: minmax(170px, auto)\`, beech mein \`10px\`, zyada se zyada \`1000px\` chauda, page ke beech (left-right automatic margin)
- **\`section\`**: andar \`22px\` hawa, kone \`28px\`, zameen \`#f7f1fa\`, jo bahar nikle wo kata
- **\`section h2, section p\`**: bina margin
- **\`section h2\`**: akshar \`26px\` bade, line height \`1.15\`
- **\`.big\`**: do column chauda, zameen \`#371645\`, akshar \`#f7f1fa\`
- **\`.hot\`**: zameen \`#8a35a8\`, akshar \`#ffffff\`
- **\`.pic\`**: bina padding, do row ooncha
- **\`.pic img\`**: apni alag line (block), \`100%\` chauda, \`100%\` ooncha, picture bina dabe apni jagah bhare
- **\`.long\`**: do column chauda
- **\`.long a\`**: line mein khada, par chaudai-oonchai ke saath, upar \`14px\` doori, andar \`12px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#8a35a8\`, akshar \`#ffffff\`, underline nahi
- \`800px\` chaudai se: **\`main\`**: chaar barabar column
- \`800px\` chaudai se: **\`.big\`**: do row ooncha` }, html: `<h1>Write to ten people a year</h1>
<main>
  <section class="big">
    <h2>10 letters</h2>
    <p>a year</p>
  </section>
  <section class="pic">
    <img src="photos/stationery.jpg" alt="Paper and pens">
  </section>
  <section class="hot">
    <h2>41 countries</h2>
    <p>one language of paper</p>
  </section>
  <section>
    <h2>Slowly</h2>
    <p>is fine</p>
  </section>
  <section class="long">
    <b>Letterbox</b>
    <p>One letter a month, a real stamp, and nobody can see if you are online.</p>
    <a href="#go">Find a pen friend</a>
  </section>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  padding: 6vw 4vw;\\n  background: #e8d6f0;\\n  color: #371645;\\n  font: 17px/1.5 'Palatino Linotype', Palatino, serif;\\n}\\nh1 {\\n  margin: 0 auto 34px;\\n  max-width: 15ch;\\n  text-align: center;\\n  font-size: clamp(36px, 8vw, 74px);\\n  line-height: 1.04;\\n  letter-spacing: -0.03em;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  grid-auto-rows: minmax(170px, auto);\\n  gap: 10px;\\n  max-width: 1000px;\\n  margin: 0 auto;\\n}\\nsection {\\n  padding: 22px;\\n  border-radius: 28px;\\n  background: #f7f1fa;\\n  overflow: hidden;\\n}\\nsection h2, section p {\\n  margin: 0;\\n}\\nsection h2 {\\n  font-size: 26px;\\n  line-height: 1.15;\\n}\\n.big {\\n  grid-column: span 2;\\n  background: #371645;\\n  color: #f7f1fa;\\n}\\n.hot {\\n  background: #8a35a8;\\n  color: #ffffff;\\n}\\n.pic {\\n  padding: 0;\\n  grid-row: span 2;\\n}\\n.pic img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n}\\n.long {\\n  grid-column: span 2;\\n}\\n.long a {\\n  display: inline-block;\\n  margin-top: 14px;\\n  padding: 12px 22px;\\n  border-radius: 99px;\\n  background: #8a35a8;\\n  color: #ffffff;\\n  text-decoration: none;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: repeat(4, 1fr);\\n  }\\n  .big {\\n    grid-row: span 2;\\n  }\\n}");`, solution: `body {
  margin: 0;
  padding: 6vw 4vw;
  background: #e8d6f0;
  color: #371645;
  font: 17px/1.5 'Palatino Linotype', Palatino, serif;
}
h1 {
  margin: 0 auto 34px;
  max-width: 15ch;
  text-align: center;
  font-size: clamp(36px, 8vw, 74px);
  line-height: 1.04;
  letter-spacing: -0.03em;
}
main {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(170px, auto);
  gap: 10px;
  max-width: 1000px;
  margin: 0 auto;
}
section {
  padding: 22px;
  border-radius: 28px;
  background: #f7f1fa;
  overflow: hidden;
}
section h2, section p {
  margin: 0;
}
section h2 {
  font-size: 26px;
  line-height: 1.15;
}
.big {
  grid-column: span 2;
  background: #371645;
  color: #f7f1fa;
}
.hot {
  background: #8a35a8;
  color: #ffffff;
}
.pic {
  padding: 0;
  grid-row: span 2;
}
.pic img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.long {
  grid-column: span 2;
}
.long a {
  display: inline-block;
  margin-top: 14px;
  padding: 12px 22px;
  border-radius: 99px;
  background: #8a35a8;
  color: #ffffff;
  text-decoration: none;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: repeat(4, 1fr);
  }
  .big {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`' } } },
    { h: { en: 'Leaf: an app for notes', hi: 'Leaf: notes app' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`6vw 4vw\` air inside, ground \`#d9e6d2\`, letters \`#1f3324\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`h1\`**: outer distance \`0 auto 34px\`, at most \`15ch\` wide, text in the middle, letters \`clamp(36px, 8vw, 75px)\` big, line height \`1.04\`, distance between the letters \`-0.03em\`
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: minmax(175px, auto)\`, \`13px\` between them, at most \`1000px\` wide, in the middle of the page (automatic margin left and right)
- **\`section\`**: \`22px\` air inside, corners \`14px\`, ground \`#f1f5ec\`, what sticks out is cut off
- **\`section h2, section p\`**: no margin
- **\`section h2\`**: letters \`26px\` big, line height \`1.15\`
- **\`.big\`**: two columns wide, ground \`#1f3324\`, letters \`#f1f5ec\`
- **\`.hot\`**: ground \`#3c7a45\`, letters \`#ffffff\`
- **\`.pic\`**: no padding, two rows high
- **\`.pic img\`**: a line of its own (block), \`100%\` wide, \`100%\` high, the picture fills its place without being squeezed
- **\`.long\`**: two columns wide
- **\`.long a\`**: stands in the line but has width and height, \`14px\` distance above, \`12px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#3c7a45\`, letters \`#ffffff\`, no underline
- From \`800px\` width on: **\`main\`**: four equal columns
- From \`800px\` width on: **\`.big\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`6vw 4vw\` hawa, zameen \`#d9e6d2\`, akshar \`#1f3324\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`h1\`**: bahar \`0 auto 34px\` doori, zyada se zyada \`15ch\` chauda, text beech mein, akshar \`clamp(36px, 8vw, 75px)\` bade, line height \`1.04\`, aksharon ke beech \`-0.03em\`
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: minmax(175px, auto)\`, beech mein \`13px\`, zyada se zyada \`1000px\` chauda, page ke beech (left-right automatic margin)
- **\`section\`**: andar \`22px\` hawa, kone \`14px\`, zameen \`#f1f5ec\`, jo bahar nikle wo kata
- **\`section h2, section p\`**: bina margin
- **\`section h2\`**: akshar \`26px\` bade, line height \`1.15\`
- **\`.big\`**: do column chauda, zameen \`#1f3324\`, akshar \`#f1f5ec\`
- **\`.hot\`**: zameen \`#3c7a45\`, akshar \`#ffffff\`
- **\`.pic\`**: bina padding, do row ooncha
- **\`.pic img\`**: apni alag line (block), \`100%\` chauda, \`100%\` ooncha, picture bina dabe apni jagah bhare
- **\`.long\`**: do column chauda
- **\`.long a\`**: line mein khada, par chaudai-oonchai ke saath, upar \`14px\` doori, andar \`12px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#3c7a45\`, akshar \`#ffffff\`, underline nahi
- \`800px\` chaudai se: **\`main\`**: chaar barabar column
- \`800px\` chaudai se: **\`.big\`**: do row ooncha` }, html: `<h1>Notes that grow with you</h1>
<main>
  <section class="big">
    <h2>Search</h2>
    <p>finds half a word</p>
  </section>
  <section class="pic">
    <img src="photos/paper.jpg" alt="Paper">
  </section>
  <section class="hot">
    <h2>Print</h2>
    <p>gives you a book</p>
  </section>
  <section>
    <h2>Yours</h2>
    <p>stays on your phone</p>
  </section>
  <section class="long">
    <b>Leaf</b>
    <p>Every note can have children. After a year you own a tree.</p>
    <a href="#go">Plant the first</a>
  </section>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  padding: 6vw 4vw;\\n  background: #d9e6d2;\\n  color: #1f3324;\\n  font: 17px/1.5 system-ui, sans-serif;\\n}\\nh1 {\\n  margin: 0 auto 34px;\\n  max-width: 15ch;\\n  text-align: center;\\n  font-size: clamp(36px, 8vw, 75px);\\n  line-height: 1.04;\\n  letter-spacing: -0.03em;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  grid-auto-rows: minmax(175px, auto);\\n  gap: 13px;\\n  max-width: 1000px;\\n  margin: 0 auto;\\n}\\nsection {\\n  padding: 22px;\\n  border-radius: 14px;\\n  background: #f1f5ec;\\n  overflow: hidden;\\n}\\nsection h2, section p {\\n  margin: 0;\\n}\\nsection h2 {\\n  font-size: 26px;\\n  line-height: 1.15;\\n}\\n.big {\\n  grid-column: span 2;\\n  background: #1f3324;\\n  color: #f1f5ec;\\n}\\n.hot {\\n  background: #3c7a45;\\n  color: #ffffff;\\n}\\n.pic {\\n  padding: 0;\\n  grid-row: span 2;\\n}\\n.pic img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n}\\n.long {\\n  grid-column: span 2;\\n}\\n.long a {\\n  display: inline-block;\\n  margin-top: 14px;\\n  padding: 12px 22px;\\n  border-radius: 99px;\\n  background: #3c7a45;\\n  color: #ffffff;\\n  text-decoration: none;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: repeat(4, 1fr);\\n  }\\n  .big {\\n    grid-row: span 2;\\n  }\\n}");', solution: `body {
  margin: 0;
  padding: 6vw 4vw;
  background: #d9e6d2;
  color: #1f3324;
  font: 17px/1.5 system-ui, sans-serif;
}
h1 {
  margin: 0 auto 34px;
  max-width: 15ch;
  text-align: center;
  font-size: clamp(36px, 8vw, 75px);
  line-height: 1.04;
  letter-spacing: -0.03em;
}
main {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(175px, auto);
  gap: 13px;
  max-width: 1000px;
  margin: 0 auto;
}
section {
  padding: 22px;
  border-radius: 14px;
  background: #f1f5ec;
  overflow: hidden;
}
section h2, section p {
  margin: 0;
}
section h2 {
  font-size: 26px;
  line-height: 1.15;
}
.big {
  grid-column: span 2;
  background: #1f3324;
  color: #f1f5ec;
}
.hot {
  background: #3c7a45;
  color: #ffffff;
}
.pic {
  padding: 0;
  grid-row: span 2;
}
.pic img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.long {
  grid-column: span 2;
}
.long a {
  display: inline-block;
  margin-top: 14px;
  padding: 12px 22px;
  border-radius: 99px;
  background: #3c7a45;
  color: #ffffff;
  text-decoration: none;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: repeat(4, 1fr);
  }
  .big {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`' } } },
    { h: { en: 'Launchpad: an app for launches', hi: 'Launchpad: rocket launch app' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`6vw 4vw\` air inside, ground \`#1f2450\`, letters \`#e9ebff\`, font \`17px/1.5 Verdana, sans-serif\`
- **\`h1\`**: outer distance \`0 auto 34px\`, at most \`15ch\` wide, text in the middle, letters \`clamp(36px, 8vw, 76px)\` big, line height \`1.04\`, distance between the letters \`-0.03em\`
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: minmax(180px, auto)\`, \`16px\` between them, at most \`1000px\` wide, in the middle of the page (automatic margin left and right)
- **\`section\`**: \`22px\` air inside, corners \`36px\`, ground \`#0f1230\`, what sticks out is cut off
- **\`section h2, section p\`**: no margin
- **\`section h2\`**: letters \`26px\` big, line height \`1.15\`
- **\`.big\`**: two columns wide, ground \`#e9ebff\`, letters \`#0f1230\`
- **\`.hot\`**: ground \`#8ea2ff\`, letters \`#0d1030\`
- **\`.pic\`**: no padding, two rows high
- **\`.pic img\`**: a line of its own (block), \`100%\` wide, \`100%\` high, the picture fills its place without being squeezed
- **\`.long\`**: two columns wide
- **\`.long a\`**: stands in the line but has width and height, \`14px\` distance above, \`12px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#8ea2ff\`, letters \`#0d1030\`, no underline
- From \`800px\` width on: **\`main\`**: four equal columns
- From \`800px\` width on: **\`.big\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`6vw 4vw\` hawa, zameen \`#1f2450\`, akshar \`#e9ebff\`, font \`17px/1.5 Verdana, sans-serif\`
- **\`h1\`**: bahar \`0 auto 34px\` doori, zyada se zyada \`15ch\` chauda, text beech mein, akshar \`clamp(36px, 8vw, 76px)\` bade, line height \`1.04\`, aksharon ke beech \`-0.03em\`
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: minmax(180px, auto)\`, beech mein \`16px\`, zyada se zyada \`1000px\` chauda, page ke beech (left-right automatic margin)
- **\`section\`**: andar \`22px\` hawa, kone \`36px\`, zameen \`#0f1230\`, jo bahar nikle wo kata
- **\`section h2, section p\`**: bina margin
- **\`section h2\`**: akshar \`26px\` bade, line height \`1.15\`
- **\`.big\`**: do column chauda, zameen \`#e9ebff\`, akshar \`#0f1230\`
- **\`.hot\`**: zameen \`#8ea2ff\`, akshar \`#0d1030\`
- **\`.pic\`**: bina padding, do row ooncha
- **\`.pic img\`**: apni alag line (block), \`100%\` chauda, \`100%\` ooncha, picture bina dabe apni jagah bhare
- **\`.long\`**: do column chauda
- **\`.long a\`**: line mein khada, par chaudai-oonchai ke saath, upar \`14px\` doori, andar \`12px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#8ea2ff\`, akshar \`#0d1030\`, underline nahi
- \`800px\` chaudai se: **\`main\`**: chaar barabar column
- \`800px\` chaudai se: **\`.big\`**: do row ooncha` }, html: `<h1>See every rocket this month</h1>
<main>
  <section class="big">
    <h2>T-4 days</h2>
    <p>until the next one</p>
  </section>
  <section class="pic">
    <img src="photos/rocket.jpg" alt="Rocket at night">
  </section>
  <section class="hot">
    <h2>80%</h2>
    <p>chance of clear sky</p>
  </section>
  <section>
    <h2>3 hills</h2>
    <p>close to you</p>
  </section>
  <section class="long">
    <b>Launchpad</b>
    <p>Countdown, weather and the best hill to stand on.</p>
    <a href="#go">Remind me</a>
  </section>
</main>`, starter: `body {

}
h1 {

}
main {

}
section {

}
section h2, section p {

}
section h2 {

}
.big {

}
.hot {

}
.pic {

}
.pic img {

}
.long {

}
.long a {

}
@media (min-width: 800px) {
  main {

  }
  .big {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  padding: 6vw 4vw;\\n  background: #1f2450;\\n  color: #e9ebff;\\n  font: 17px/1.5 Verdana, sans-serif;\\n}\\nh1 {\\n  margin: 0 auto 34px;\\n  max-width: 15ch;\\n  text-align: center;\\n  font-size: clamp(36px, 8vw, 76px);\\n  line-height: 1.04;\\n  letter-spacing: -0.03em;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  grid-auto-rows: minmax(180px, auto);\\n  gap: 16px;\\n  max-width: 1000px;\\n  margin: 0 auto;\\n}\\nsection {\\n  padding: 22px;\\n  border-radius: 36px;\\n  background: #0f1230;\\n  overflow: hidden;\\n}\\nsection h2, section p {\\n  margin: 0;\\n}\\nsection h2 {\\n  font-size: 26px;\\n  line-height: 1.15;\\n}\\n.big {\\n  grid-column: span 2;\\n  background: #e9ebff;\\n  color: #0f1230;\\n}\\n.hot {\\n  background: #8ea2ff;\\n  color: #0d1030;\\n}\\n.pic {\\n  padding: 0;\\n  grid-row: span 2;\\n}\\n.pic img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n}\\n.long {\\n  grid-column: span 2;\\n}\\n.long a {\\n  display: inline-block;\\n  margin-top: 14px;\\n  padding: 12px 22px;\\n  border-radius: 99px;\\n  background: #8ea2ff;\\n  color: #0d1030;\\n  text-decoration: none;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: repeat(4, 1fr);\\n  }\\n  .big {\\n    grid-row: span 2;\\n  }\\n}");', solution: `body {
  margin: 0;
  padding: 6vw 4vw;
  background: #1f2450;
  color: #e9ebff;
  font: 17px/1.5 Verdana, sans-serif;
}
h1 {
  margin: 0 auto 34px;
  max-width: 15ch;
  text-align: center;
  font-size: clamp(36px, 8vw, 76px);
  line-height: 1.04;
  letter-spacing: -0.03em;
}
main {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(180px, auto);
  gap: 16px;
  max-width: 1000px;
  margin: 0 auto;
}
section {
  padding: 22px;
  border-radius: 36px;
  background: #0f1230;
  overflow: hidden;
}
section h2, section p {
  margin: 0;
}
section h2 {
  font-size: 26px;
  line-height: 1.15;
}
.big {
  grid-column: span 2;
  background: #e9ebff;
  color: #0f1230;
}
.hot {
  background: #8ea2ff;
  color: #0d1030;
}
.pic {
  padding: 0;
  grid-row: span 2;
}
.pic img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.long {
  grid-column: span 2;
}
.long a {
  display: inline-block;
  margin-top: 14px;
  padding: 12px 22px;
  border-radius: 99px;
  background: #8ea2ff;
  color: #0d1030;
  text-decoration: none;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: repeat(4, 1fr);
  }
  .big {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`' } } },
    { h: { en: 'Fixit: an app for repairs', hi: 'Fixit: repair app' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`6vw 4vw\` air inside, ground \`#f2d8ca\`, letters \`#4a2415\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`h1\`**: outer distance \`0 auto 34px\`, at most \`15ch\` wide, text in the middle, letters \`clamp(36px, 8vw, 77px)\` big, line height \`1.04\`, distance between the letters \`-0.03em\`
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: minmax(185px, auto)\`, \`19px\` between them, at most \`1000px\` wide, in the middle of the page (automatic margin left and right)
- **\`section\`**: \`22px\` air inside, corners \`6px\`, ground \`#fbf1eb\`, what sticks out is cut off
- **\`section h2, section p\`**: no margin
- **\`section h2\`**: letters \`26px\` big, line height \`1.15\`
- **\`.big\`**: two columns wide, ground \`#4a2415\`, letters \`#fbf1eb\`
- **\`.hot\`**: ground \`#b34a25\`, letters \`#ffffff\`
- **\`.pic\`**: no padding, two rows high
- **\`.pic img\`**: a line of its own (block), \`100%\` wide, \`100%\` high, the picture fills its place without being squeezed
- **\`.long\`**: two columns wide
- **\`.long a\`**: stands in the line but has width and height, \`14px\` distance above, \`12px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#b34a25\`, letters \`#ffffff\`, no underline
- From \`800px\` width on: **\`main\`**: four equal columns
- From \`800px\` width on: **\`.big\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`6vw 4vw\` hawa, zameen \`#f2d8ca\`, akshar \`#4a2415\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`h1\`**: bahar \`0 auto 34px\` doori, zyada se zyada \`15ch\` chauda, text beech mein, akshar \`clamp(36px, 8vw, 77px)\` bade, line height \`1.04\`, aksharon ke beech \`-0.03em\`
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: minmax(185px, auto)\`, beech mein \`19px\`, zyada se zyada \`1000px\` chauda, page ke beech (left-right automatic margin)
- **\`section\`**: andar \`22px\` hawa, kone \`6px\`, zameen \`#fbf1eb\`, jo bahar nikle wo kata
- **\`section h2, section p\`**: bina margin
- **\`section h2\`**: akshar \`26px\` bade, line height \`1.15\`
- **\`.big\`**: do column chauda, zameen \`#4a2415\`, akshar \`#fbf1eb\`
- **\`.hot\`**: zameen \`#b34a25\`, akshar \`#ffffff\`
- **\`.pic\`**: bina padding, do row ooncha
- **\`.pic img\`**: apni alag line (block), \`100%\` chauda, \`100%\` ooncha, picture bina dabe apni jagah bhare
- **\`.long\`**: do column chauda
- **\`.long a\`**: line mein khada, par chaudai-oonchai ke saath, upar \`14px\` doori, andar \`12px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#b34a25\`, akshar \`#ffffff\`, underline nahi
- \`800px\` chaudai se: **\`main\`**: chaar barabar column
- \`800px\` chaudai se: **\`.big\`**: do row ooncha` }, html: `<h1>Repair it with a neighbour</h1>
<main>
  <section class="big">
    <h2>3,400</h2>
    <p>things saved</p>
  </section>
  <section class="pic">
    <img src="photos/tools.jpg" alt="Tools on a wall">
  </section>
  <section class="hot">
    <h2>12 min</h2>
    <p>until the first answer</p>
  </section>
  <section>
    <h2>1 rule</h2>
    <p>put it back</p>
  </section>
  <section class="long">
    <b>Fixit</b>
    <p>Something is broken, somebody near you knows how. Coffee is the currency.</p>
    <a href="#go">Ask for help</a>
  </section>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  padding: 6vw 4vw;\\n  background: #f2d8ca;\\n  color: #4a2415;\\n  font: 17px/1.5 'Trebuchet MS', sans-serif;\\n}\\nh1 {\\n  margin: 0 auto 34px;\\n  max-width: 15ch;\\n  text-align: center;\\n  font-size: clamp(36px, 8vw, 77px);\\n  line-height: 1.04;\\n  letter-spacing: -0.03em;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  grid-auto-rows: minmax(185px, auto);\\n  gap: 19px;\\n  max-width: 1000px;\\n  margin: 0 auto;\\n}\\nsection {\\n  padding: 22px;\\n  border-radius: 6px;\\n  background: #fbf1eb;\\n  overflow: hidden;\\n}\\nsection h2, section p {\\n  margin: 0;\\n}\\nsection h2 {\\n  font-size: 26px;\\n  line-height: 1.15;\\n}\\n.big {\\n  grid-column: span 2;\\n  background: #4a2415;\\n  color: #fbf1eb;\\n}\\n.hot {\\n  background: #b34a25;\\n  color: #ffffff;\\n}\\n.pic {\\n  padding: 0;\\n  grid-row: span 2;\\n}\\n.pic img {\\n  display: block;\\n  width: 100%;\\n  height: 100%;\\n  object-fit: cover;\\n}\\n.long {\\n  grid-column: span 2;\\n}\\n.long a {\\n  display: inline-block;\\n  margin-top: 14px;\\n  padding: 12px 22px;\\n  border-radius: 99px;\\n  background: #b34a25;\\n  color: #ffffff;\\n  text-decoration: none;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: repeat(4, 1fr);\\n  }\\n  .big {\\n    grid-row: span 2;\\n  }\\n}");`, solution: `body {
  margin: 0;
  padding: 6vw 4vw;
  background: #f2d8ca;
  color: #4a2415;
  font: 17px/1.5 'Trebuchet MS', sans-serif;
}
h1 {
  margin: 0 auto 34px;
  max-width: 15ch;
  text-align: center;
  font-size: clamp(36px, 8vw, 77px);
  line-height: 1.04;
  letter-spacing: -0.03em;
}
main {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(185px, auto);
  gap: 19px;
  max-width: 1000px;
  margin: 0 auto;
}
section {
  padding: 22px;
  border-radius: 6px;
  background: #fbf1eb;
  overflow: hidden;
}
section h2, section p {
  margin: 0;
}
section h2 {
  font-size: 26px;
  line-height: 1.15;
}
.big {
  grid-column: span 2;
  background: #4a2415;
  color: #fbf1eb;
}
.hot {
  background: #b34a25;
  color: #ffffff;
}
.pic {
  padding: 0;
  grid-row: span 2;
}
.pic img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.long {
  grid-column: span 2;
}
.long a {
  display: inline-block;
  margin-top: 14px;
  padding: 12px 22px;
  border-radius: 99px;
  background: #b34a25;
  color: #ffffff;
  text-decoration: none;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: repeat(4, 1fr);
  }
  .big {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `max-width`, `text-align`, `font-size`, `line-height`, `letter-spacing`, `display`, `grid-template-columns`, `grid-auto-rows`, `gap`, `border-radius`, `overflow`, `grid-column`, `grid-row`, `width`, `height`, `object-fit`, `margin-top`, `text-decoration`' } } },
  ],
};
