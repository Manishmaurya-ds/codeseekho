export default {
  id: 'css-site-list',
  title: { en: 'Websites: a list with dots between', hi: 'Websites: Beech mein dots wali list' },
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
    { h: { en: 'Kitchen Table: a restaurant menu', hi: 'Kitchen Table: restaurant menu' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf5ea\`, letters \`#3b2a1a\`, font \`19px/1.5 Georgia, serif\`
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`38vh\` high, the picture fills its place without being squeezed
- **\`main\`**: \`34px 7vw 70px\` air inside
- **\`.over\`**: no margin, letters \`#a8501f\`
- **\`h1\`**: outer distance \`6px 0 30px\`, letters \`clamp(36px, 8vw, 64px)\` big, line height \`1.05\`, weight \`400\`
- **\`ul\`**: outer distance \`0 0 30px\`, no padding, no points
- **\`li\`**: its children side by side, all letters on one line (baseline), \`10px\` between them, \`10px 0\` air inside
- **\`li i\`**: flex \`1\`, line below \`2px dotted #a8501f\`
- **\`li b\`**: letters \`#a8501f\`
- **\`main a\`**: stands in the line but has width and height, \`14px 0\` air inside, line below \`3px solid #a8501f\`, letters in the colour of the parent, no underline, weight \`700\`
- From \`860px\` width on: **\`body\`**: a grid, columns \`1fr 1.1fr\`
- From \`860px\` width on: **\`body > img\`**: sticks while scrolling, \`0\` from the top, \`100vh\` high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf5ea\`, akshar \`#3b2a1a\`, font \`19px/1.5 Georgia, serif\`
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`38vh\` ooncha, picture bina dabe apni jagah bhare
- **\`main\`**: andar \`34px 7vw 70px\` hawa
- **\`.over\`**: bina margin, akshar \`#a8501f\`
- **\`h1\`**: bahar \`6px 0 30px\` doori, akshar \`clamp(36px, 8vw, 64px)\` bade, line height \`1.05\`, motai \`400\`
- **\`ul\`**: bahar \`0 0 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, saare akshar ek line par (baseline), beech mein \`10px\`, andar \`10px 0\` hawa
- **\`li i\`**: flex \`1\`, neeche line \`2px dotted #a8501f\`
- **\`li b\`**: akshar \`#a8501f\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 0\` hawa, neeche line \`3px solid #a8501f\`, akshar parent ke rang mein, underline nahi, motai \`700\`
- \`860px\` chaudai se: **\`body\`**: ek grid, column \`1fr 1.1fr\`
- \`860px\` chaudai se: **\`body > img\`**: scroll par chipka, upar se \`0\`, \`100vh\` ooncha` }, html: `<img src="photos/cookbook.jpg" alt="Cookbook on a dark table">
<main>
  <p class="over">Kitchen Table</p>
  <h1>What we cook today</h1>
  <ul>
    <li>
      <span>Lemon rice</span>
      <i>
      </i>
      <b>₹180</b>
    </li>
    <li>
      <span>Fish with raw mango</span>
      <i>
      </i>
      <b>₹420</b>
    </li>
    <li>
      <span>Banana, burnt sugar</span>
      <i>
      </i>
      <b>₹150</b>
    </li>
  </ul>
  <p>Everything is made from what the market had at five in the morning.</p>
  <a href="#go">Keep a chair for me</a>
</main>`, starter: `body {

}
body > img {

}
main {

}
.over {

}
h1 {

}
ul {

}
li {

}
li i {

}
li b {

}
main a {

}
@media (min-width: 860px) {
  body {

  }
  body > img {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf5ea;\\n  color: #3b2a1a;\\n  font: 19px/1.5 Georgia, serif;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 38vh;\\n  object-fit: cover;\\n}\\nmain {\\n  padding: 34px 7vw 70px;\\n}\\n.over {\\n  margin: 0;\\n  color: #a8501f;\\n}\\nh1 {\\n  margin: 6px 0 30px;\\n  font-size: clamp(36px, 8vw, 64px);\\n  line-height: 1.05;\\n  font-weight: 400;\\n}\\nul {\\n  margin: 0 0 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  align-items: baseline;\\n  gap: 10px;\\n  padding: 10px 0;\\n}\\nli i {\\n  flex: 1;\\n  border-bottom: 2px dotted #a8501f;\\n}\\nli b {\\n  color: #a8501f;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 0;\\n  border-bottom: 3px solid #a8501f;\\n  color: inherit;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n@media (min-width: 860px) {\\n  body {\\n    display: grid;\\n    grid-template-columns: 1fr 1.1fr;\\n  }\\n  body > img {\\n    position: sticky;\\n    top: 0;\\n    height: 100vh;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #fbf5ea;
  color: #3b2a1a;
  font: 19px/1.5 Georgia, serif;
}
body > img {
  display: block;
  width: 100%;
  height: 38vh;
  object-fit: cover;
}
main {
  padding: 34px 7vw 70px;
}
.over {
  margin: 0;
  color: #a8501f;
}
h1 {
  margin: 6px 0 30px;
  font-size: clamp(36px, 8vw, 64px);
  line-height: 1.05;
  font-weight: 400;
}
ul {
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 10px 0;
}
li i {
  flex: 1;
  border-bottom: 2px dotted #a8501f;
}
li b {
  color: #a8501f;
}
main a {
  display: inline-block;
  padding: 14px 0;
  border-bottom: 3px solid #a8501f;
  color: inherit;
  text-decoration: none;
  font-weight: 700;
}
@media (min-width: 860px) {
  body {
    display: grid;
    grid-template-columns: 1fr 1.1fr;
  }
  body > img {
    position: sticky;
    top: 0;
    height: 100vh;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`' } } },
    { h: { en: 'Night Shift: a night cafe', hi: 'Night Shift: raat ka cafe' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#121317\`, letters \`#f1efe9\`, font \`19px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`39vh\` high, the picture fills its place without being squeezed
- **\`main\`**: \`35px 7vw 70px\` air inside
- **\`.over\`**: no margin, letters \`#e8b04b\`
- **\`h1\`**: outer distance \`6px 0 30px\`, letters \`clamp(36px, 8vw, 66px)\` big, line height \`1.05\`, weight \`600\`
- **\`ul\`**: outer distance \`0 0 30px\`, no padding, no points
- **\`li\`**: its children side by side, all letters on one line (baseline), \`10px\` between them, \`11px 0\` air inside
- **\`li i\`**: flex \`1\`, line below \`2px dotted #e8b04b\`
- **\`li b\`**: letters \`#e8b04b\`
- **\`main a\`**: stands in the line but has width and height, \`14px 0\` air inside, line below \`3px solid #e8b04b\`, letters in the colour of the parent, no underline, weight \`700\`
- From \`860px\` width on: **\`body\`**: a grid, columns \`1.2fr 1fr\`
- From \`860px\` width on: **\`body > img\`**: sticks while scrolling, \`0\` from the top, \`100vh\` high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#121317\`, akshar \`#f1efe9\`, font \`19px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`39vh\` ooncha, picture bina dabe apni jagah bhare
- **\`main\`**: andar \`35px 7vw 70px\` hawa
- **\`.over\`**: bina margin, akshar \`#e8b04b\`
- **\`h1\`**: bahar \`6px 0 30px\` doori, akshar \`clamp(36px, 8vw, 66px)\` bade, line height \`1.05\`, motai \`600\`
- **\`ul\`**: bahar \`0 0 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, saare akshar ek line par (baseline), beech mein \`10px\`, andar \`11px 0\` hawa
- **\`li i\`**: flex \`1\`, neeche line \`2px dotted #e8b04b\`
- **\`li b\`**: akshar \`#e8b04b\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 0\` hawa, neeche line \`3px solid #e8b04b\`, akshar parent ke rang mein, underline nahi, motai \`700\`
- \`860px\` chaudai se: **\`body\`**: ek grid, column \`1.2fr 1fr\`
- \`860px\` chaudai se: **\`body > img\`**: scroll par chipka, upar se \`0\`, \`100vh\` ooncha` }, html: `<img src="photos/coffee.jpg" alt="Eight cups of coffee">
<main>
  <p class="over">Night Shift</p>
  <h1>Coffee for people who are awake</h1>
  <ul>
    <li>
      <span>Double, no talk</span>
      <i>
      </i>
      <b>₹90</b>
    </li>
    <li>
      <span>Long, with a biscuit</span>
      <i>
      </i>
      <b>₹120</b>
    </li>
    <li>
      <span>Tea for the brave</span>
      <i>
      </i>
      <b>₹60</b>
    </li>
  </ul>
  <p>Open from ten in the evening until the last nurse has gone home.</p>
  <a href="#go">Come by</a>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #121317;\\n  color: #f1efe9;\\n  font: 19px/1.5 'Palatino Linotype', Palatino, serif;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 39vh;\\n  object-fit: cover;\\n}\\nmain {\\n  padding: 35px 7vw 70px;\\n}\\n.over {\\n  margin: 0;\\n  color: #e8b04b;\\n}\\nh1 {\\n  margin: 6px 0 30px;\\n  font-size: clamp(36px, 8vw, 66px);\\n  line-height: 1.05;\\n  font-weight: 600;\\n}\\nul {\\n  margin: 0 0 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  align-items: baseline;\\n  gap: 10px;\\n  padding: 11px 0;\\n}\\nli i {\\n  flex: 1;\\n  border-bottom: 2px dotted #e8b04b;\\n}\\nli b {\\n  color: #e8b04b;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 0;\\n  border-bottom: 3px solid #e8b04b;\\n  color: inherit;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n@media (min-width: 860px) {\\n  body {\\n    display: grid;\\n    grid-template-columns: 1.2fr 1fr;\\n  }\\n  body > img {\\n    position: sticky;\\n    top: 0;\\n    height: 100vh;\\n  }\\n}");`, solution: `body {
  margin: 0;
  background: #121317;
  color: #f1efe9;
  font: 19px/1.5 'Palatino Linotype', Palatino, serif;
}
body > img {
  display: block;
  width: 100%;
  height: 39vh;
  object-fit: cover;
}
main {
  padding: 35px 7vw 70px;
}
.over {
  margin: 0;
  color: #e8b04b;
}
h1 {
  margin: 6px 0 30px;
  font-size: clamp(36px, 8vw, 66px);
  line-height: 1.05;
  font-weight: 600;
}
ul {
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 11px 0;
}
li i {
  flex: 1;
  border-bottom: 2px dotted #e8b04b;
}
li b {
  color: #e8b04b;
}
main a {
  display: inline-block;
  padding: 14px 0;
  border-bottom: 3px solid #e8b04b;
  color: inherit;
  text-decoration: none;
  font-weight: 700;
}
@media (min-width: 860px) {
  body {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
  }
  body > img {
    position: sticky;
    top: 0;
    height: 100vh;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`' } } },
    { h: { en: 'Studio Fern: a beauty studio', hi: 'Studio Fern: beauty studio' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fff1f4\`, letters \`#571430\`, font \`19px/1.5 system-ui, sans-serif\`
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`40vh\` high, the picture fills its place without being squeezed
- **\`main\`**: \`36px 7vw 70px\` air inside
- **\`.over\`**: no margin, letters \`#c92a5f\`
- **\`h1\`**: outer distance \`6px 0 30px\`, letters \`clamp(36px, 8vw, 68px)\` big, line height \`1.05\`, weight \`400\`
- **\`ul\`**: outer distance \`0 0 30px\`, no padding, no points
- **\`li\`**: its children side by side, all letters on one line (baseline), \`10px\` between them, \`12px 0\` air inside
- **\`li i\`**: flex \`1\`, line below \`2px dotted #c92a5f\`
- **\`li b\`**: letters \`#c92a5f\`
- **\`main a\`**: stands in the line but has width and height, \`14px 0\` air inside, line below \`3px solid #c92a5f\`, letters in the colour of the parent, no underline, weight \`700\`
- From \`860px\` width on: **\`body\`**: a grid, columns \`1fr 1.1fr\`
- From \`860px\` width on: **\`body > img\`**: sticks while scrolling, \`0\` from the top, \`100vh\` high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fff1f4\`, akshar \`#571430\`, font \`19px/1.5 system-ui, sans-serif\`
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`40vh\` ooncha, picture bina dabe apni jagah bhare
- **\`main\`**: andar \`36px 7vw 70px\` hawa
- **\`.over\`**: bina margin, akshar \`#c92a5f\`
- **\`h1\`**: bahar \`6px 0 30px\` doori, akshar \`clamp(36px, 8vw, 68px)\` bade, line height \`1.05\`, motai \`400\`
- **\`ul\`**: bahar \`0 0 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, saare akshar ek line par (baseline), beech mein \`10px\`, andar \`12px 0\` hawa
- **\`li i\`**: flex \`1\`, neeche line \`2px dotted #c92a5f\`
- **\`li b\`**: akshar \`#c92a5f\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 0\` hawa, neeche line \`3px solid #c92a5f\`, akshar parent ke rang mein, underline nahi, motai \`700\`
- \`860px\` chaudai se: **\`body\`**: ek grid, column \`1fr 1.1fr\`
- \`860px\` chaudai se: **\`body > img\`**: scroll par chipka, upar se \`0\`, \`100vh\` ooncha` }, html: `<img src="photos/serum.jpg" alt="Bottle of serum">
<main>
  <p class="over">Studio Fern</p>
  <h1>Hands, face, silence</h1>
  <ul>
    <li>
      <span>Hands, forty minutes</span>
      <i>
      </i>
      <b>₹900</b>
    </li>
    <li>
      <span>Face, one hour</span>
      <i>
      </i>
      <b>₹1,600</b>
    </li>
    <li>
      <span>Only the chair and tea</span>
      <i>
      </i>
      <b>₹300</b>
    </li>
  </ul>
  <p>One treatment at a time, one person at a time.</p>
  <a href="#go">Choose an hour</a>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fff1f4;\\n  color: #571430;\\n  font: 19px/1.5 system-ui, sans-serif;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 40vh;\\n  object-fit: cover;\\n}\\nmain {\\n  padding: 36px 7vw 70px;\\n}\\n.over {\\n  margin: 0;\\n  color: #c92a5f;\\n}\\nh1 {\\n  margin: 6px 0 30px;\\n  font-size: clamp(36px, 8vw, 68px);\\n  line-height: 1.05;\\n  font-weight: 400;\\n}\\nul {\\n  margin: 0 0 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  align-items: baseline;\\n  gap: 10px;\\n  padding: 12px 0;\\n}\\nli i {\\n  flex: 1;\\n  border-bottom: 2px dotted #c92a5f;\\n}\\nli b {\\n  color: #c92a5f;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 0;\\n  border-bottom: 3px solid #c92a5f;\\n  color: inherit;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n@media (min-width: 860px) {\\n  body {\\n    display: grid;\\n    grid-template-columns: 1fr 1.1fr;\\n  }\\n  body > img {\\n    position: sticky;\\n    top: 0;\\n    height: 100vh;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #fff1f4;
  color: #571430;
  font: 19px/1.5 system-ui, sans-serif;
}
body > img {
  display: block;
  width: 100%;
  height: 40vh;
  object-fit: cover;
}
main {
  padding: 36px 7vw 70px;
}
.over {
  margin: 0;
  color: #c92a5f;
}
h1 {
  margin: 6px 0 30px;
  font-size: clamp(36px, 8vw, 68px);
  line-height: 1.05;
  font-weight: 400;
}
ul {
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 12px 0;
}
li i {
  flex: 1;
  border-bottom: 2px dotted #c92a5f;
}
li b {
  color: #c92a5f;
}
main a {
  display: inline-block;
  padding: 14px 0;
  border-bottom: 3px solid #c92a5f;
  color: inherit;
  text-decoration: none;
  font-weight: 700;
}
@media (min-width: 860px) {
  body {
    display: grid;
    grid-template-columns: 1fr 1.1fr;
  }
  body > img {
    position: sticky;
    top: 0;
    height: 100vh;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`' } } },
    { h: { en: 'Workshop 12: a repair shop', hi: 'Workshop 12: repair ki dukaan' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f1f5ec\`, letters \`#1f3324\`, font \`19px/1.5 Georgia, serif\`
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`41vh\` high, the picture fills its place without being squeezed
- **\`main\`**: \`37px 7vw 70px\` air inside
- **\`.over\`**: no margin, letters \`#3c7a45\`
- **\`h1\`**: outer distance \`6px 0 30px\`, letters \`clamp(36px, 8vw, 70px)\` big, line height \`1.05\`, weight \`600\`
- **\`ul\`**: outer distance \`0 0 30px\`, no padding, no points
- **\`li\`**: its children side by side, all letters on one line (baseline), \`10px\` between them, \`13px 0\` air inside
- **\`li i\`**: flex \`1\`, line below \`2px dotted #3c7a45\`
- **\`li b\`**: letters \`#3c7a45\`
- **\`main a\`**: stands in the line but has width and height, \`14px 0\` air inside, line below \`3px solid #3c7a45\`, letters in the colour of the parent, no underline, weight \`700\`
- From \`860px\` width on: **\`body\`**: a grid, columns \`1.2fr 1fr\`
- From \`860px\` width on: **\`body > img\`**: sticks while scrolling, \`0\` from the top, \`100vh\` high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f1f5ec\`, akshar \`#1f3324\`, font \`19px/1.5 Georgia, serif\`
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`41vh\` ooncha, picture bina dabe apni jagah bhare
- **\`main\`**: andar \`37px 7vw 70px\` hawa
- **\`.over\`**: bina margin, akshar \`#3c7a45\`
- **\`h1\`**: bahar \`6px 0 30px\` doori, akshar \`clamp(36px, 8vw, 70px)\` bade, line height \`1.05\`, motai \`600\`
- **\`ul\`**: bahar \`0 0 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, saare akshar ek line par (baseline), beech mein \`10px\`, andar \`13px 0\` hawa
- **\`li i\`**: flex \`1\`, neeche line \`2px dotted #3c7a45\`
- **\`li b\`**: akshar \`#3c7a45\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 0\` hawa, neeche line \`3px solid #3c7a45\`, akshar parent ke rang mein, underline nahi, motai \`700\`
- \`860px\` chaudai se: **\`body\`**: ek grid, column \`1.2fr 1fr\`
- \`860px\` chaudai se: **\`body > img\`**: scroll par chipka, upar se \`0\`, \`100vh\` ooncha` }, html: `<img src="photos/tools.jpg" alt="Tools on a wall">
<main>
  <p class="over">Workshop 12</p>
  <h1>What it costs to repair</h1>
  <ul>
    <li>
      <span>Lamp, new cable</span>
      <i>
      </i>
      <b>₹250</b>
    </li>
    <li>
      <span>Radio, sound is back</span>
      <i>
      </i>
      <b>₹700</b>
    </li>
    <li>
      <span>Chair, stops talking</span>
      <i>
      </i>
      <b>₹400</b>
    </li>
  </ul>
  <p>We tell you the price before we open it. Sometimes it only needs dust off.</p>
  <a href="#go">Bring it in</a>
</main>`, starter: `body {

}
body > img {

}
main {

}
.over {

}
h1 {

}
ul {

}
li {

}
li i {

}
li b {

}
main a {

}
@media (min-width: 860px) {
  body {

  }
  body > img {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #f1f5ec;\\n  color: #1f3324;\\n  font: 19px/1.5 Georgia, serif;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 41vh;\\n  object-fit: cover;\\n}\\nmain {\\n  padding: 37px 7vw 70px;\\n}\\n.over {\\n  margin: 0;\\n  color: #3c7a45;\\n}\\nh1 {\\n  margin: 6px 0 30px;\\n  font-size: clamp(36px, 8vw, 70px);\\n  line-height: 1.05;\\n  font-weight: 600;\\n}\\nul {\\n  margin: 0 0 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  align-items: baseline;\\n  gap: 10px;\\n  padding: 13px 0;\\n}\\nli i {\\n  flex: 1;\\n  border-bottom: 2px dotted #3c7a45;\\n}\\nli b {\\n  color: #3c7a45;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 0;\\n  border-bottom: 3px solid #3c7a45;\\n  color: inherit;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n@media (min-width: 860px) {\\n  body {\\n    display: grid;\\n    grid-template-columns: 1.2fr 1fr;\\n  }\\n  body > img {\\n    position: sticky;\\n    top: 0;\\n    height: 100vh;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #f1f5ec;
  color: #1f3324;
  font: 19px/1.5 Georgia, serif;
}
body > img {
  display: block;
  width: 100%;
  height: 41vh;
  object-fit: cover;
}
main {
  padding: 37px 7vw 70px;
}
.over {
  margin: 0;
  color: #3c7a45;
}
h1 {
  margin: 6px 0 30px;
  font-size: clamp(36px, 8vw, 70px);
  line-height: 1.05;
  font-weight: 600;
}
ul {
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 13px 0;
}
li i {
  flex: 1;
  border-bottom: 2px dotted #3c7a45;
}
li b {
  color: #3c7a45;
}
main a {
  display: inline-block;
  padding: 14px 0;
  border-bottom: 3px solid #3c7a45;
  color: inherit;
  text-decoration: none;
  font-weight: 700;
}
@media (min-width: 860px) {
  body {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
  }
  body > img {
    position: sticky;
    top: 0;
    height: 100vh;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`' } } },
    { h: { en: 'Harbour Boats: boats for rent', hi: 'Harbour Boats: kiraye ki naav' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef7fb\`, letters \`#0b3954\`, font \`19px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`42vh\` high, the picture fills its place without being squeezed
- **\`main\`**: \`38px 7vw 70px\` air inside
- **\`.over\`**: no margin, letters \`#0f7ea8\`
- **\`h1\`**: outer distance \`6px 0 30px\`, letters \`clamp(36px, 8vw, 72px)\` big, line height \`1.05\`, weight \`400\`
- **\`ul\`**: outer distance \`0 0 30px\`, no padding, no points
- **\`li\`**: its children side by side, all letters on one line (baseline), \`10px\` between them, \`14px 0\` air inside
- **\`li i\`**: flex \`1\`, line below \`2px dotted #0f7ea8\`
- **\`li b\`**: letters \`#0f7ea8\`
- **\`main a\`**: stands in the line but has width and height, \`14px 0\` air inside, line below \`3px solid #0f7ea8\`, letters in the colour of the parent, no underline, weight \`700\`
- From \`860px\` width on: **\`body\`**: a grid, columns \`1fr 1.1fr\`
- From \`860px\` width on: **\`body > img\`**: sticks while scrolling, \`0\` from the top, \`100vh\` high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`19px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`42vh\` ooncha, picture bina dabe apni jagah bhare
- **\`main\`**: andar \`38px 7vw 70px\` hawa
- **\`.over\`**: bina margin, akshar \`#0f7ea8\`
- **\`h1\`**: bahar \`6px 0 30px\` doori, akshar \`clamp(36px, 8vw, 72px)\` bade, line height \`1.05\`, motai \`400\`
- **\`ul\`**: bahar \`0 0 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, saare akshar ek line par (baseline), beech mein \`10px\`, andar \`14px 0\` hawa
- **\`li i\`**: flex \`1\`, neeche line \`2px dotted #0f7ea8\`
- **\`li b\`**: akshar \`#0f7ea8\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 0\` hawa, neeche line \`3px solid #0f7ea8\`, akshar parent ke rang mein, underline nahi, motai \`700\`
- \`860px\` chaudai se: **\`body\`**: ek grid, column \`1fr 1.1fr\`
- \`860px\` chaudai se: **\`body > img\`**: scroll par chipka, upar se \`0\`, \`100vh\` ooncha` }, html: `<img src="photos/sea.jpg" alt="Calm sea">
<main>
  <p class="over">Harbour Boats</p>
  <h1>Boats and hours</h1>
  <ul>
    <li>
      <span>Rowing boat, two hours</span>
      <i>
      </i>
      <b>₹500</b>
    </li>
    <li>
      <span>Sail, half a day</span>
      <i>
      </i>
      <b>₹2,400</b>
    </li>
    <li>
      <span>Captain who knows jokes</span>
      <i>
      </i>
      <b>₹900</b>
    </li>
  </ul>
  <p>Life jackets are included, courage is not.</p>
  <a href="#go">Reserve a boat</a>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 19px/1.5 'Palatino Linotype', Palatino, serif;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 42vh;\\n  object-fit: cover;\\n}\\nmain {\\n  padding: 38px 7vw 70px;\\n}\\n.over {\\n  margin: 0;\\n  color: #0f7ea8;\\n}\\nh1 {\\n  margin: 6px 0 30px;\\n  font-size: clamp(36px, 8vw, 72px);\\n  line-height: 1.05;\\n  font-weight: 400;\\n}\\nul {\\n  margin: 0 0 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  align-items: baseline;\\n  gap: 10px;\\n  padding: 14px 0;\\n}\\nli i {\\n  flex: 1;\\n  border-bottom: 2px dotted #0f7ea8;\\n}\\nli b {\\n  color: #0f7ea8;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 0;\\n  border-bottom: 3px solid #0f7ea8;\\n  color: inherit;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n@media (min-width: 860px) {\\n  body {\\n    display: grid;\\n    grid-template-columns: 1fr 1.1fr;\\n  }\\n  body > img {\\n    position: sticky;\\n    top: 0;\\n    height: 100vh;\\n  }\\n}");`, solution: `body {
  margin: 0;
  background: #eef7fb;
  color: #0b3954;
  font: 19px/1.5 'Palatino Linotype', Palatino, serif;
}
body > img {
  display: block;
  width: 100%;
  height: 42vh;
  object-fit: cover;
}
main {
  padding: 38px 7vw 70px;
}
.over {
  margin: 0;
  color: #0f7ea8;
}
h1 {
  margin: 6px 0 30px;
  font-size: clamp(36px, 8vw, 72px);
  line-height: 1.05;
  font-weight: 400;
}
ul {
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 14px 0;
}
li i {
  flex: 1;
  border-bottom: 2px dotted #0f7ea8;
}
li b {
  color: #0f7ea8;
}
main a {
  display: inline-block;
  padding: 14px 0;
  border-bottom: 3px solid #0f7ea8;
  color: inherit;
  text-decoration: none;
  font-weight: 700;
}
@media (min-width: 860px) {
  body {
    display: grid;
    grid-template-columns: 1fr 1.1fr;
  }
  body > img {
    position: sticky;
    top: 0;
    height: 100vh;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`' } } },
    { h: { en: 'Drawing Room: a drawing school', hi: 'Drawing Room: drawing school' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f7f1fa\`, letters \`#371645\`, font \`19px/1.5 system-ui, sans-serif\`
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`43vh\` high, the picture fills its place without being squeezed
- **\`main\`**: \`39px 7vw 70px\` air inside
- **\`.over\`**: no margin, letters \`#8a35a8\`
- **\`h1\`**: outer distance \`6px 0 30px\`, letters \`clamp(36px, 8vw, 74px)\` big, line height \`1.05\`, weight \`600\`
- **\`ul\`**: outer distance \`0 0 30px\`, no padding, no points
- **\`li\`**: its children side by side, all letters on one line (baseline), \`10px\` between them, \`15px 0\` air inside
- **\`li i\`**: flex \`1\`, line below \`2px dotted #8a35a8\`
- **\`li b\`**: letters \`#8a35a8\`
- **\`main a\`**: stands in the line but has width and height, \`14px 0\` air inside, line below \`3px solid #8a35a8\`, letters in the colour of the parent, no underline, weight \`700\`
- From \`860px\` width on: **\`body\`**: a grid, columns \`1.2fr 1fr\`
- From \`860px\` width on: **\`body > img\`**: sticks while scrolling, \`0\` from the top, \`100vh\` high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f7f1fa\`, akshar \`#371645\`, font \`19px/1.5 system-ui, sans-serif\`
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`43vh\` ooncha, picture bina dabe apni jagah bhare
- **\`main\`**: andar \`39px 7vw 70px\` hawa
- **\`.over\`**: bina margin, akshar \`#8a35a8\`
- **\`h1\`**: bahar \`6px 0 30px\` doori, akshar \`clamp(36px, 8vw, 74px)\` bade, line height \`1.05\`, motai \`600\`
- **\`ul\`**: bahar \`0 0 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, saare akshar ek line par (baseline), beech mein \`10px\`, andar \`15px 0\` hawa
- **\`li i\`**: flex \`1\`, neeche line \`2px dotted #8a35a8\`
- **\`li b\`**: akshar \`#8a35a8\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 0\` hawa, neeche line \`3px solid #8a35a8\`, akshar parent ke rang mein, underline nahi, motai \`700\`
- \`860px\` chaudai se: **\`body\`**: ek grid, column \`1.2fr 1fr\`
- \`860px\` chaudai se: **\`body > img\`**: scroll par chipka, upar se \`0\`, \`100vh\` ooncha` }, html: `<img src="photos/pencils.jpg" alt="Pencils">
<main>
  <p class="over">Drawing Room</p>
  <h1>Lessons and prices</h1>
  <ul>
    <li>
      <span>One evening</span>
      <i>
      </i>
      <b>₹600</b>
    </li>
    <li>
      <span>Ten evenings</span>
      <i>
      </i>
      <b>₹5,200</b>
    </li>
    <li>
      <span>Children, Saturday</span>
      <i>
      </i>
      <b>₹350</b>
    </li>
  </ul>
  <p>Paper and pencils are here. Bring old clothes.</p>
  <a href="#go">Sign up</a>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f7f1fa;\\n  color: #371645;\\n  font: 19px/1.5 system-ui, sans-serif;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 43vh;\\n  object-fit: cover;\\n}\\nmain {\\n  padding: 39px 7vw 70px;\\n}\\n.over {\\n  margin: 0;\\n  color: #8a35a8;\\n}\\nh1 {\\n  margin: 6px 0 30px;\\n  font-size: clamp(36px, 8vw, 74px);\\n  line-height: 1.05;\\n  font-weight: 600;\\n}\\nul {\\n  margin: 0 0 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  align-items: baseline;\\n  gap: 10px;\\n  padding: 15px 0;\\n}\\nli i {\\n  flex: 1;\\n  border-bottom: 2px dotted #8a35a8;\\n}\\nli b {\\n  color: #8a35a8;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 0;\\n  border-bottom: 3px solid #8a35a8;\\n  color: inherit;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n@media (min-width: 860px) {\\n  body {\\n    display: grid;\\n    grid-template-columns: 1.2fr 1fr;\\n  }\\n  body > img {\\n    position: sticky;\\n    top: 0;\\n    height: 100vh;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #f7f1fa;
  color: #371645;
  font: 19px/1.5 system-ui, sans-serif;
}
body > img {
  display: block;
  width: 100%;
  height: 43vh;
  object-fit: cover;
}
main {
  padding: 39px 7vw 70px;
}
.over {
  margin: 0;
  color: #8a35a8;
}
h1 {
  margin: 6px 0 30px;
  font-size: clamp(36px, 8vw, 74px);
  line-height: 1.05;
  font-weight: 600;
}
ul {
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 15px 0;
}
li i {
  flex: 1;
  border-bottom: 2px dotted #8a35a8;
}
li b {
  color: #8a35a8;
}
main a {
  display: inline-block;
  padding: 14px 0;
  border-bottom: 3px solid #8a35a8;
  color: inherit;
  text-decoration: none;
  font-weight: 700;
}
@media (min-width: 860px) {
  body {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
  }
  body > img {
    position: sticky;
    top: 0;
    height: 100vh;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`' } } },
    { h: { en: 'Photo Kiosk: a photo lab', hi: 'Photo Kiosk: photo lab' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf1eb\`, letters \`#4a2415\`, font \`19px/1.5 Georgia, serif\`
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`44vh\` high, the picture fills its place without being squeezed
- **\`main\`**: \`40px 7vw 70px\` air inside
- **\`.over\`**: no margin, letters \`#b34a25\`
- **\`h1\`**: outer distance \`6px 0 30px\`, letters \`clamp(36px, 8vw, 76px)\` big, line height \`1.05\`, weight \`400\`
- **\`ul\`**: outer distance \`0 0 30px\`, no padding, no points
- **\`li\`**: its children side by side, all letters on one line (baseline), \`10px\` between them, \`16px 0\` air inside
- **\`li i\`**: flex \`1\`, line below \`2px dotted #b34a25\`
- **\`li b\`**: letters \`#b34a25\`
- **\`main a\`**: stands in the line but has width and height, \`14px 0\` air inside, line below \`3px solid #b34a25\`, letters in the colour of the parent, no underline, weight \`700\`
- From \`860px\` width on: **\`body\`**: a grid, columns \`1fr 1.1fr\`
- From \`860px\` width on: **\`body > img\`**: sticks while scrolling, \`0\` from the top, \`100vh\` high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf1eb\`, akshar \`#4a2415\`, font \`19px/1.5 Georgia, serif\`
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`44vh\` ooncha, picture bina dabe apni jagah bhare
- **\`main\`**: andar \`40px 7vw 70px\` hawa
- **\`.over\`**: bina margin, akshar \`#b34a25\`
- **\`h1\`**: bahar \`6px 0 30px\` doori, akshar \`clamp(36px, 8vw, 76px)\` bade, line height \`1.05\`, motai \`400\`
- **\`ul\`**: bahar \`0 0 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, saare akshar ek line par (baseline), beech mein \`10px\`, andar \`16px 0\` hawa
- **\`li i\`**: flex \`1\`, neeche line \`2px dotted #b34a25\`
- **\`li b\`**: akshar \`#b34a25\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 0\` hawa, neeche line \`3px solid #b34a25\`, akshar parent ke rang mein, underline nahi, motai \`700\`
- \`860px\` chaudai se: **\`body\`**: ek grid, column \`1fr 1.1fr\`
- \`860px\` chaudai se: **\`body > img\`**: scroll par chipka, upar se \`0\`, \`100vh\` ooncha` }, html: `<img src="photos/cameras.jpg" alt="Old cameras">
<main>
  <p class="over">Photo Kiosk</p>
  <h1>Films, developed by hand</h1>
  <ul>
    <li>
      <span>Black and white</span>
      <i>
      </i>
      <b>₹380</b>
    </li>
    <li>
      <span>Colour</span>
      <i>
      </i>
      <b>₹450</b>
    </li>
    <li>
      <span>Found in a drawer</span>
      <i>
      </i>
      <b>₹520</b>
    </li>
  </ul>
  <p>Three days, or one if you ask nicely.</p>
  <a href="#go">Leave a film</a>
</main>`, starter: `body {

}
body > img {

}
main {

}
.over {

}
h1 {

}
ul {

}
li {

}
li i {

}
li b {

}
main a {

}
@media (min-width: 860px) {
  body {

  }
  body > img {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf1eb;\\n  color: #4a2415;\\n  font: 19px/1.5 Georgia, serif;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 44vh;\\n  object-fit: cover;\\n}\\nmain {\\n  padding: 40px 7vw 70px;\\n}\\n.over {\\n  margin: 0;\\n  color: #b34a25;\\n}\\nh1 {\\n  margin: 6px 0 30px;\\n  font-size: clamp(36px, 8vw, 76px);\\n  line-height: 1.05;\\n  font-weight: 400;\\n}\\nul {\\n  margin: 0 0 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  align-items: baseline;\\n  gap: 10px;\\n  padding: 16px 0;\\n}\\nli i {\\n  flex: 1;\\n  border-bottom: 2px dotted #b34a25;\\n}\\nli b {\\n  color: #b34a25;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 0;\\n  border-bottom: 3px solid #b34a25;\\n  color: inherit;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n@media (min-width: 860px) {\\n  body {\\n    display: grid;\\n    grid-template-columns: 1fr 1.1fr;\\n  }\\n  body > img {\\n    position: sticky;\\n    top: 0;\\n    height: 100vh;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #fbf1eb;
  color: #4a2415;
  font: 19px/1.5 Georgia, serif;
}
body > img {
  display: block;
  width: 100%;
  height: 44vh;
  object-fit: cover;
}
main {
  padding: 40px 7vw 70px;
}
.over {
  margin: 0;
  color: #b34a25;
}
h1 {
  margin: 6px 0 30px;
  font-size: clamp(36px, 8vw, 76px);
  line-height: 1.05;
  font-weight: 400;
}
ul {
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 16px 0;
}
li i {
  flex: 1;
  border-bottom: 2px dotted #b34a25;
}
li b {
  color: #b34a25;
}
main a {
  display: inline-block;
  padding: 14px 0;
  border-bottom: 3px solid #b34a25;
  color: inherit;
  text-decoration: none;
  font-weight: 700;
}
@media (min-width: 860px) {
  body {
    display: grid;
    grid-template-columns: 1fr 1.1fr;
  }
  body > img {
    position: sticky;
    top: 0;
    height: 100vh;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`' } } },
    { h: { en: 'Quiet Desk: a silent office', hi: 'Quiet Desk: shaant office' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#ffffff\`, letters \`#111111\`, font \`19px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`45vh\` high, the picture fills its place without being squeezed
- **\`main\`**: \`41px 7vw 70px\` air inside
- **\`.over\`**: no margin, letters \`#d7261b\`
- **\`h1\`**: outer distance \`6px 0 30px\`, letters \`clamp(36px, 8vw, 78px)\` big, line height \`1.05\`, weight \`600\`
- **\`ul\`**: outer distance \`0 0 30px\`, no padding, no points
- **\`li\`**: its children side by side, all letters on one line (baseline), \`10px\` between them, \`17px 0\` air inside
- **\`li i\`**: flex \`1\`, line below \`2px dotted #d7261b\`
- **\`li b\`**: letters \`#d7261b\`
- **\`main a\`**: stands in the line but has width and height, \`14px 0\` air inside, line below \`3px solid #d7261b\`, letters in the colour of the parent, no underline, weight \`700\`
- From \`860px\` width on: **\`body\`**: a grid, columns \`1.2fr 1fr\`
- From \`860px\` width on: **\`body > img\`**: sticks while scrolling, \`0\` from the top, \`100vh\` high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#ffffff\`, akshar \`#111111\`, font \`19px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`45vh\` ooncha, picture bina dabe apni jagah bhare
- **\`main\`**: andar \`41px 7vw 70px\` hawa
- **\`.over\`**: bina margin, akshar \`#d7261b\`
- **\`h1\`**: bahar \`6px 0 30px\` doori, akshar \`clamp(36px, 8vw, 78px)\` bade, line height \`1.05\`, motai \`600\`
- **\`ul\`**: bahar \`0 0 30px\` doori, bina padding, bina points
- **\`li\`**: bachche saath-saath, saare akshar ek line par (baseline), beech mein \`10px\`, andar \`17px 0\` hawa
- **\`li i\`**: flex \`1\`, neeche line \`2px dotted #d7261b\`
- **\`li b\`**: akshar \`#d7261b\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 0\` hawa, neeche line \`3px solid #d7261b\`, akshar parent ke rang mein, underline nahi, motai \`700\`
- \`860px\` chaudai se: **\`body\`**: ek grid, column \`1.2fr 1fr\`
- \`860px\` chaudai se: **\`body > img\`**: scroll par chipka, upar se \`0\`, \`100vh\` ooncha` }, html: `<img src="photos/desk.jpg" alt="Desk">
<main>
  <p class="over">Quiet Desk</p>
  <h1>Rent a table and an hour of peace</h1>
  <ul>
    <li>
      <span>An hour</span>
      <i>
      </i>
      <b>₹80</b>
    </li>
    <li>
      <span>A day with tea</span>
      <i>
      </i>
      <b>₹450</b>
    </li>
    <li>
      <span>A month, your own lamp</span>
      <i>
      </i>
      <b>₹7,900</b>
    </li>
  </ul>
  <p>No calls, no music. The rule is on the door and in our faces.</p>
  <a href="#go">Take a table</a>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #ffffff;\\n  color: #111111;\\n  font: 19px/1.5 'Palatino Linotype', Palatino, serif;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 45vh;\\n  object-fit: cover;\\n}\\nmain {\\n  padding: 41px 7vw 70px;\\n}\\n.over {\\n  margin: 0;\\n  color: #d7261b;\\n}\\nh1 {\\n  margin: 6px 0 30px;\\n  font-size: clamp(36px, 8vw, 78px);\\n  line-height: 1.05;\\n  font-weight: 600;\\n}\\nul {\\n  margin: 0 0 30px;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  align-items: baseline;\\n  gap: 10px;\\n  padding: 17px 0;\\n}\\nli i {\\n  flex: 1;\\n  border-bottom: 2px dotted #d7261b;\\n}\\nli b {\\n  color: #d7261b;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 0;\\n  border-bottom: 3px solid #d7261b;\\n  color: inherit;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n@media (min-width: 860px) {\\n  body {\\n    display: grid;\\n    grid-template-columns: 1.2fr 1fr;\\n  }\\n  body > img {\\n    position: sticky;\\n    top: 0;\\n    height: 100vh;\\n  }\\n}");`, solution: `body {
  margin: 0;
  background: #ffffff;
  color: #111111;
  font: 19px/1.5 'Palatino Linotype', Palatino, serif;
}
body > img {
  display: block;
  width: 100%;
  height: 45vh;
  object-fit: cover;
}
main {
  padding: 41px 7vw 70px;
}
.over {
  margin: 0;
  color: #d7261b;
}
h1 {
  margin: 6px 0 30px;
  font-size: clamp(36px, 8vw, 78px);
  line-height: 1.05;
  font-weight: 600;
}
ul {
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 17px 0;
}
li i {
  flex: 1;
  border-bottom: 2px dotted #d7261b;
}
li b {
  color: #d7261b;
}
main a {
  display: inline-block;
  padding: 14px 0;
  border-bottom: 3px solid #d7261b;
  color: inherit;
  text-decoration: none;
  font-weight: 700;
}
@media (min-width: 860px) {
  body {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
  }
  body > img {
    position: sticky;
    top: 0;
    height: 100vh;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `width`, `height`, `object-fit`, `padding`, `font-size`, `line-height`, `font-weight`, `list-style`, `align-items`, `gap`, `flex`, `border-bottom`, `text-decoration`, `grid-template-columns`, `position`, `top`' } } },
  ],
};
