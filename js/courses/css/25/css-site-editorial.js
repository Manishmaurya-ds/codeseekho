export default {
  id: 'css-site-editorial',
  title: { en: 'Websites: like a printed magazine', hi: 'Websites: Chhapi magazine jaisa' },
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
    { h: { en: 'The Table, issue 9: a food magazine', hi: 'The Table, issue 9: khaane ki magazine' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf5ea\`, letters \`#3b2a1a\`, font \`19px/1.65 Georgia, serif\`
- **\`article\`**: at most \`880px\` wide, in the middle of the page (automatic margin left and right), \`8vh 22px\` air inside
- **\`header\`**: line above \`1px solid #3b2a1a\`, \`14px\` air above
- **\`header p\`**: no margin, letters \`#a8501f\`
- **\`h1\`**: outer distance \`20px 0 40px\`, letters \`clamp(42px, 10vw, 92px)\` big, line height \`1\`, weight \`400\`, distance between the letters \`-0.02em\`, lines of nearly the same length
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`46vh\` high, the picture fills its place without being squeezed
- **\`.text\`**: text in \`2 260px\` columns, \`30px\` between the columns, outer distance \`40px 0\`
- **\`.text p\`**: outer distance \`0 0 12px\`
- **\`.text p:first-child::first-letter\`**: \`float: left\`, \`10px\` distance on the right, letters \`#a8501f\`, letters \`66px\` big, line height \`0.8\`
- **\`blockquote\`**: no margin, \`34px 0\` air inside, \`border-block: 1px solid #3b2a1a\`, text in the middle, letters \`clamp(26px, 5vw, 40px)\` big, line height \`1.2\`, italic`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf5ea\`, akshar \`#3b2a1a\`, font \`19px/1.65 Georgia, serif\`
- **\`article\`**: zyada se zyada \`880px\` chauda, page ke beech (left-right automatic margin), andar \`8vh 22px\` hawa
- **\`header\`**: upar line \`1px solid #3b2a1a\`, upar \`14px\` hawa
- **\`header p\`**: bina margin, akshar \`#a8501f\`
- **\`h1\`**: bahar \`20px 0 40px\` doori, akshar \`clamp(42px, 10vw, 92px)\` bade, line height \`1\`, motai \`400\`, aksharon ke beech \`-0.02em\`, lagbhag barabar lines
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`46vh\` ooncha, picture bina dabe apni jagah bhare
- **\`.text\`**: text \`2 260px\` column mein, column ke beech \`30px\`, bahar \`40px 0\` doori
- **\`.text p\`**: bahar \`0 0 12px\` doori
- **\`.text p:first-child::first-letter\`**: \`float: left\`, right mein \`10px\` doori, akshar \`#a8501f\`, akshar \`66px\` bade, line height \`0.8\`
- **\`blockquote\`**: bina margin, andar \`34px 0\` hawa, \`border-block: 1px solid #3b2a1a\`, text beech mein, akshar \`clamp(26px, 5vw, 40px)\` bade, line height \`1.2\`, tirchhe akshar` }, html: `<article>
  <header>
    <p>The Table, issue 9</p>
    <h1>Eight cups on a round table</h1>
  </header>
  <img src="photos/coffee.jpg" alt="Eight cups of coffee">
  <div class="text">
    <p>Nobody spoke for the first ten minutes. It was the best meeting of the year.</p>
    <p>The table is from an old boat, you can still see the holes.</p>
    <p>The cups do not match, that is the point.</p>
    <p>We asked eight people for one story, we got eleven.</p>
  </div>
  <blockquote>Whoever pours the tea leads the meeting.</blockquote>
</article>`, starter: `body {

}
article {

}
header {

}
header p {

}
h1 {

}
article img {

}
.text {

}
.text p {

}
.text p:first-child::first-letter {

}
blockquote {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf5ea;\\n  color: #3b2a1a;\\n  font: 19px/1.65 Georgia, serif;\\n}\\narticle {\\n  max-width: 880px;\\n  margin: 0 auto;\\n  padding: 8vh 22px;\\n}\\nheader {\\n  border-top: 1px solid #3b2a1a;\\n  padding-top: 14px;\\n}\\nheader p {\\n  margin: 0;\\n  color: #a8501f;\\n}\\nh1 {\\n  margin: 20px 0 40px;\\n  font-size: clamp(42px, 10vw, 92px);\\n  line-height: 1;\\n  font-weight: 400;\\n  letter-spacing: -0.02em;\\n  text-wrap: balance;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 46vh;\\n  object-fit: cover;\\n}\\n.text {\\n  columns: 2 260px;\\n  column-gap: 30px;\\n  margin: 40px 0;\\n}\\n.text p {\\n  margin: 0 0 12px;\\n}\\n.text p:first-child::first-letter {\\n  float: left;\\n  margin-right: 10px;\\n  color: #a8501f;\\n  font-size: 66px;\\n  line-height: 0.8;\\n}\\nblockquote {\\n  margin: 0;\\n  padding: 34px 0;\\n  border-block: 1px solid #3b2a1a;\\n  text-align: center;\\n  font-size: clamp(26px, 5vw, 40px);\\n  line-height: 1.2;\\n  font-style: italic;\\n}");', solution: `body {
  margin: 0;
  background: #fbf5ea;
  color: #3b2a1a;
  font: 19px/1.65 Georgia, serif;
}
article {
  max-width: 880px;
  margin: 0 auto;
  padding: 8vh 22px;
}
header {
  border-top: 1px solid #3b2a1a;
  padding-top: 14px;
}
header p {
  margin: 0;
  color: #a8501f;
}
h1 {
  margin: 20px 0 40px;
  font-size: clamp(42px, 10vw, 92px);
  line-height: 1;
  font-weight: 400;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
article img {
  display: block;
  width: 100%;
  height: 46vh;
  object-fit: cover;
}
.text {
  columns: 2 260px;
  column-gap: 30px;
  margin: 40px 0;
}
.text p {
  margin: 0 0 12px;
}
.text p:first-child::first-letter {
  float: left;
  margin-right: 10px;
  color: #a8501f;
  font-size: 66px;
  line-height: 0.8;
}
blockquote {
  margin: 0;
  padding: 34px 0;
  border-block: 1px solid #3b2a1a;
  text-align: center;
  font-size: clamp(26px, 5vw, 40px);
  line-height: 1.2;
  font-style: italic;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`' } } },
    { h: { en: 'Night Drive: a car magazine', hi: 'Night Drive: car magazine' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#ffffff\`, letters \`#111111\`, font \`19px/1.65 'Palatino Linotype', Palatino, serif\`
- **\`article\`**: at most \`890px\` wide, in the middle of the page (automatic margin left and right), \`8vh 22px\` air inside
- **\`header\`**: line above \`4px solid #111111\`, \`14px\` air above
- **\`header p\`**: no margin, letters \`#d7261b\`
- **\`h1\`**: outer distance \`20px 0 40px\`, letters \`clamp(42px, 10vw, 94px)\` big, line height \`1\`, weight \`400\`, distance between the letters \`-0.02em\`, lines of nearly the same length
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`47vh\` high, the picture fills its place without being squeezed
- **\`.text\`**: text in \`2 260px\` columns, \`32px\` between the columns, outer distance \`40px 0\`
- **\`.text p\`**: outer distance \`0 0 12px\`
- **\`.text p:first-child::first-letter\`**: \`float: left\`, \`10px\` distance on the right, letters \`#d7261b\`, letters \`67px\` big, line height \`0.8\`
- **\`blockquote\`**: no margin, \`34px 0\` air inside, \`border-block: 1px solid #111111\`, text in the middle, letters \`clamp(26px, 5vw, 40px)\` big, line height \`1.2\`, italic`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#ffffff\`, akshar \`#111111\`, font \`19px/1.65 'Palatino Linotype', Palatino, serif\`
- **\`article\`**: zyada se zyada \`890px\` chauda, page ke beech (left-right automatic margin), andar \`8vh 22px\` hawa
- **\`header\`**: upar line \`4px solid #111111\`, upar \`14px\` hawa
- **\`header p\`**: bina margin, akshar \`#d7261b\`
- **\`h1\`**: bahar \`20px 0 40px\` doori, akshar \`clamp(42px, 10vw, 94px)\` bade, line height \`1\`, motai \`400\`, aksharon ke beech \`-0.02em\`, lagbhag barabar lines
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`47vh\` ooncha, picture bina dabe apni jagah bhare
- **\`.text\`**: text \`2 260px\` column mein, column ke beech \`32px\`, bahar \`40px 0\` doori
- **\`.text p\`**: bahar \`0 0 12px\` doori
- **\`.text p:first-child::first-letter\`**: \`float: left\`, right mein \`10px\` doori, akshar \`#d7261b\`, akshar \`67px\` bade, line height \`0.8\`
- **\`blockquote\`**: bina margin, andar \`34px 0\` hawa, \`border-block: 1px solid #111111\`, text beech mein, akshar \`clamp(26px, 5vw, 40px)\` bade, line height \`1.2\`, tirchhe akshar` }, html: `<article>
  <header>
    <p>Night Drive</p>
    <h1>The car that nobody was allowed to drive</h1>
  </header>
  <img src="photos/car.jpg" alt="Red car in the dark">
  <div class="text">
    <p>It stood in a garage for nineteen years, covered with a bed sheet.</p>
    <p>The engine started at the first try, nobody believed it.</p>
    <p>The seats still smell of 1987, in a good way.</p>
    <p>The owner does not sell, please stop asking.</p>
  </div>
  <blockquote>He sold the house and kept the garage.</blockquote>
</article>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #ffffff;\\n  color: #111111;\\n  font: 19px/1.65 'Palatino Linotype', Palatino, serif;\\n}\\narticle {\\n  max-width: 890px;\\n  margin: 0 auto;\\n  padding: 8vh 22px;\\n}\\nheader {\\n  border-top: 4px solid #111111;\\n  padding-top: 14px;\\n}\\nheader p {\\n  margin: 0;\\n  color: #d7261b;\\n}\\nh1 {\\n  margin: 20px 0 40px;\\n  font-size: clamp(42px, 10vw, 94px);\\n  line-height: 1;\\n  font-weight: 400;\\n  letter-spacing: -0.02em;\\n  text-wrap: balance;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 47vh;\\n  object-fit: cover;\\n}\\n.text {\\n  columns: 2 260px;\\n  column-gap: 32px;\\n  margin: 40px 0;\\n}\\n.text p {\\n  margin: 0 0 12px;\\n}\\n.text p:first-child::first-letter {\\n  float: left;\\n  margin-right: 10px;\\n  color: #d7261b;\\n  font-size: 67px;\\n  line-height: 0.8;\\n}\\nblockquote {\\n  margin: 0;\\n  padding: 34px 0;\\n  border-block: 1px solid #111111;\\n  text-align: center;\\n  font-size: clamp(26px, 5vw, 40px);\\n  line-height: 1.2;\\n  font-style: italic;\\n}");`, solution: `body {
  margin: 0;
  background: #ffffff;
  color: #111111;
  font: 19px/1.65 'Palatino Linotype', Palatino, serif;
}
article {
  max-width: 890px;
  margin: 0 auto;
  padding: 8vh 22px;
}
header {
  border-top: 4px solid #111111;
  padding-top: 14px;
}
header p {
  margin: 0;
  color: #d7261b;
}
h1 {
  margin: 20px 0 40px;
  font-size: clamp(42px, 10vw, 94px);
  line-height: 1;
  font-weight: 400;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
article img {
  display: block;
  width: 100%;
  height: 47vh;
  object-fit: cover;
}
.text {
  columns: 2 260px;
  column-gap: 32px;
  margin: 40px 0;
}
.text p {
  margin: 0 0 12px;
}
.text p:first-child::first-letter {
  float: left;
  margin-right: 10px;
  color: #d7261b;
  font-size: 67px;
  line-height: 0.8;
}
blockquote {
  margin: 0;
  padding: 34px 0;
  border-block: 1px solid #111111;
  text-align: center;
  font-size: clamp(26px, 5vw, 40px);
  line-height: 1.2;
  font-style: italic;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`' } } },
    { h: { en: 'Green Letters: a nature journal', hi: 'Green Letters: prakriti journal' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f1f5ec\`, letters \`#1f3324\`, font \`19px/1.65 Georgia, serif\`
- **\`article\`**: at most \`900px\` wide, in the middle of the page (automatic margin left and right), \`8vh 22px\` air inside
- **\`header\`**: line above \`8px solid #1f3324\`, \`14px\` air above
- **\`header p\`**: no margin, letters \`#3c7a45\`
- **\`h1\`**: outer distance \`20px 0 40px\`, letters \`clamp(42px, 10vw, 96px)\` big, line height \`1\`, weight \`400\`, distance between the letters \`-0.02em\`, lines of nearly the same length
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`48vh\` high, the picture fills its place without being squeezed
- **\`.text\`**: text in \`2 260px\` columns, \`34px\` between the columns, outer distance \`40px 0\`
- **\`.text p\`**: outer distance \`0 0 12px\`
- **\`.text p:first-child::first-letter\`**: \`float: left\`, \`10px\` distance on the right, letters \`#3c7a45\`, letters \`68px\` big, line height \`0.8\`
- **\`blockquote\`**: no margin, \`34px 0\` air inside, \`border-block: 1px solid #1f3324\`, text in the middle, letters \`clamp(26px, 5vw, 40px)\` big, line height \`1.2\`, italic`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f1f5ec\`, akshar \`#1f3324\`, font \`19px/1.65 Georgia, serif\`
- **\`article\`**: zyada se zyada \`900px\` chauda, page ke beech (left-right automatic margin), andar \`8vh 22px\` hawa
- **\`header\`**: upar line \`8px solid #1f3324\`, upar \`14px\` hawa
- **\`header p\`**: bina margin, akshar \`#3c7a45\`
- **\`h1\`**: bahar \`20px 0 40px\` doori, akshar \`clamp(42px, 10vw, 96px)\` bade, line height \`1\`, motai \`400\`, aksharon ke beech \`-0.02em\`, lagbhag barabar lines
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`48vh\` ooncha, picture bina dabe apni jagah bhare
- **\`.text\`**: text \`2 260px\` column mein, column ke beech \`34px\`, bahar \`40px 0\` doori
- **\`.text p\`**: bahar \`0 0 12px\` doori
- **\`.text p:first-child::first-letter\`**: \`float: left\`, right mein \`10px\` doori, akshar \`#3c7a45\`, akshar \`68px\` bade, line height \`0.8\`
- **\`blockquote\`**: bina margin, andar \`34px 0\` hawa, \`border-block: 1px solid #1f3324\`, text beech mein, akshar \`clamp(26px, 5vw, 40px)\` bade, line height \`1.2\`, tirchhe akshar` }, html: `<article>
  <header>
    <p>Green Letters</p>
    <h1>Twelve trees that everybody walks past</h1>
  </header>
  <img src="photos/larch.jpg" alt="Yellow trees">
  <div class="text">
    <p>A botanist and a postman made a list. The postman knew more.</p>
    <p>The oldest one stands behind the bank, nobody watered it.</p>
    <p>Two of them bloom at night, bring a lamp.</p>
    <p>One is missing since March, we asked the city why.</p>
  </div>
  <blockquote>Trees are slow news.</blockquote>
</article>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f1f5ec;\\n  color: #1f3324;\\n  font: 19px/1.65 Georgia, serif;\\n}\\narticle {\\n  max-width: 900px;\\n  margin: 0 auto;\\n  padding: 8vh 22px;\\n}\\nheader {\\n  border-top: 8px solid #1f3324;\\n  padding-top: 14px;\\n}\\nheader p {\\n  margin: 0;\\n  color: #3c7a45;\\n}\\nh1 {\\n  margin: 20px 0 40px;\\n  font-size: clamp(42px, 10vw, 96px);\\n  line-height: 1;\\n  font-weight: 400;\\n  letter-spacing: -0.02em;\\n  text-wrap: balance;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 48vh;\\n  object-fit: cover;\\n}\\n.text {\\n  columns: 2 260px;\\n  column-gap: 34px;\\n  margin: 40px 0;\\n}\\n.text p {\\n  margin: 0 0 12px;\\n}\\n.text p:first-child::first-letter {\\n  float: left;\\n  margin-right: 10px;\\n  color: #3c7a45;\\n  font-size: 68px;\\n  line-height: 0.8;\\n}\\nblockquote {\\n  margin: 0;\\n  padding: 34px 0;\\n  border-block: 1px solid #1f3324;\\n  text-align: center;\\n  font-size: clamp(26px, 5vw, 40px);\\n  line-height: 1.2;\\n  font-style: italic;\\n}");', solution: `body {
  margin: 0;
  background: #f1f5ec;
  color: #1f3324;
  font: 19px/1.65 Georgia, serif;
}
article {
  max-width: 900px;
  margin: 0 auto;
  padding: 8vh 22px;
}
header {
  border-top: 8px solid #1f3324;
  padding-top: 14px;
}
header p {
  margin: 0;
  color: #3c7a45;
}
h1 {
  margin: 20px 0 40px;
  font-size: clamp(42px, 10vw, 96px);
  line-height: 1;
  font-weight: 400;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
article img {
  display: block;
  width: 100%;
  height: 48vh;
  object-fit: cover;
}
.text {
  columns: 2 260px;
  column-gap: 34px;
  margin: 40px 0;
}
.text p {
  margin: 0 0 12px;
}
.text p:first-child::first-letter {
  float: left;
  margin-right: 10px;
  color: #3c7a45;
  font-size: 68px;
  line-height: 0.8;
}
blockquote {
  margin: 0;
  padding: 34px 0;
  border-block: 1px solid #1f3324;
  text-align: center;
  font-size: clamp(26px, 5vw, 40px);
  line-height: 1.2;
  font-style: italic;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`' } } },
    { h: { en: 'Small Red Things: a summer story', hi: 'Small Red Things: garmi ki kahani' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fff1f4\`, letters \`#571430\`, font \`19px/1.65 'Palatino Linotype', Palatino, serif\`
- **\`article\`**: at most \`910px\` wide, in the middle of the page (automatic margin left and right), \`8vh 22px\` air inside
- **\`header\`**: line above \`1px solid #571430\`, \`14px\` air above
- **\`header p\`**: no margin, letters \`#c92a5f\`
- **\`h1\`**: outer distance \`20px 0 40px\`, letters \`clamp(42px, 10vw, 98px)\` big, line height \`1\`, weight \`400\`, distance between the letters \`-0.02em\`, lines of nearly the same length
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`49vh\` high, the picture fills its place without being squeezed
- **\`.text\`**: text in \`2 260px\` columns, \`36px\` between the columns, outer distance \`40px 0\`
- **\`.text p\`**: outer distance \`0 0 12px\`
- **\`.text p:first-child::first-letter\`**: \`float: left\`, \`10px\` distance on the right, letters \`#c92a5f\`, letters \`69px\` big, line height \`0.8\`
- **\`blockquote\`**: no margin, \`34px 0\` air inside, \`border-block: 1px solid #571430\`, text in the middle, letters \`clamp(26px, 5vw, 40px)\` big, line height \`1.2\`, italic`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fff1f4\`, akshar \`#571430\`, font \`19px/1.65 'Palatino Linotype', Palatino, serif\`
- **\`article\`**: zyada se zyada \`910px\` chauda, page ke beech (left-right automatic margin), andar \`8vh 22px\` hawa
- **\`header\`**: upar line \`1px solid #571430\`, upar \`14px\` hawa
- **\`header p\`**: bina margin, akshar \`#c92a5f\`
- **\`h1\`**: bahar \`20px 0 40px\` doori, akshar \`clamp(42px, 10vw, 98px)\` bade, line height \`1\`, motai \`400\`, aksharon ke beech \`-0.02em\`, lagbhag barabar lines
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`49vh\` ooncha, picture bina dabe apni jagah bhare
- **\`.text\`**: text \`2 260px\` column mein, column ke beech \`36px\`, bahar \`40px 0\` doori
- **\`.text p\`**: bahar \`0 0 12px\` doori
- **\`.text p:first-child::first-letter\`**: \`float: left\`, right mein \`10px\` doori, akshar \`#c92a5f\`, akshar \`69px\` bade, line height \`0.8\`
- **\`blockquote\`**: bina margin, andar \`34px 0\` hawa, \`border-block: 1px solid #571430\`, text beech mein, akshar \`clamp(26px, 5vw, 40px)\` bade, line height \`1.2\`, tirchhe akshar` }, html: `<article>
  <header>
    <p>Small Red Things</p>
    <h1>A summer that lasted eleven days</h1>
  </header>
  <img src="photos/strawberry.jpg" alt="Strawberries">
  <div class="text">
    <p>This year the berries came late and left early, and we ate standing.</p>
    <p>Pick them before nine, the sun takes the sugar.</p>
    <p>Do not stack them, they remember it.</p>
    <p>Eat the ugly ones first, they are the best.</p>
  </div>
  <blockquote>Never wash them before the photo.</blockquote>
</article>`, starter: `body {

}
article {

}
header {

}
header p {

}
h1 {

}
article img {

}
.text {

}
.text p {

}
.text p:first-child::first-letter {

}
blockquote {

}`, test: `return sheet("body {\\n  margin: 0;\\n  background: #fff1f4;\\n  color: #571430;\\n  font: 19px/1.65 'Palatino Linotype', Palatino, serif;\\n}\\narticle {\\n  max-width: 910px;\\n  margin: 0 auto;\\n  padding: 8vh 22px;\\n}\\nheader {\\n  border-top: 1px solid #571430;\\n  padding-top: 14px;\\n}\\nheader p {\\n  margin: 0;\\n  color: #c92a5f;\\n}\\nh1 {\\n  margin: 20px 0 40px;\\n  font-size: clamp(42px, 10vw, 98px);\\n  line-height: 1;\\n  font-weight: 400;\\n  letter-spacing: -0.02em;\\n  text-wrap: balance;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 49vh;\\n  object-fit: cover;\\n}\\n.text {\\n  columns: 2 260px;\\n  column-gap: 36px;\\n  margin: 40px 0;\\n}\\n.text p {\\n  margin: 0 0 12px;\\n}\\n.text p:first-child::first-letter {\\n  float: left;\\n  margin-right: 10px;\\n  color: #c92a5f;\\n  font-size: 69px;\\n  line-height: 0.8;\\n}\\nblockquote {\\n  margin: 0;\\n  padding: 34px 0;\\n  border-block: 1px solid #571430;\\n  text-align: center;\\n  font-size: clamp(26px, 5vw, 40px);\\n  line-height: 1.2;\\n  font-style: italic;\\n}");`, solution: `body {
  margin: 0;
  background: #fff1f4;
  color: #571430;
  font: 19px/1.65 'Palatino Linotype', Palatino, serif;
}
article {
  max-width: 910px;
  margin: 0 auto;
  padding: 8vh 22px;
}
header {
  border-top: 1px solid #571430;
  padding-top: 14px;
}
header p {
  margin: 0;
  color: #c92a5f;
}
h1 {
  margin: 20px 0 40px;
  font-size: clamp(42px, 10vw, 98px);
  line-height: 1;
  font-weight: 400;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
article img {
  display: block;
  width: 100%;
  height: 49vh;
  object-fit: cover;
}
.text {
  columns: 2 260px;
  column-gap: 36px;
  margin: 40px 0;
}
.text p {
  margin: 0 0 12px;
}
.text p:first-child::first-letter {
  float: left;
  margin-right: 10px;
  color: #c92a5f;
  font-size: 69px;
  line-height: 0.8;
}
blockquote {
  margin: 0;
  padding: 34px 0;
  border-block: 1px solid #571430;
  text-align: center;
  font-size: clamp(26px, 5vw, 40px);
  line-height: 1.2;
  font-style: italic;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`' } } },
    { h: { en: 'Hold the Line: a reportage', hi: 'Hold the Line: reportage' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f3f4f6\`, letters \`#1f2733\`, font \`19px/1.65 Georgia, serif\`
- **\`article\`**: at most \`920px\` wide, in the middle of the page (automatic margin left and right), \`8vh 22px\` air inside
- **\`header\`**: line above \`4px solid #1f2733\`, \`14px\` air above
- **\`header p\`**: no margin, letters \`#4a5f7d\`
- **\`h1\`**: outer distance \`20px 0 40px\`, letters \`clamp(42px, 10vw, 100px)\` big, line height \`1\`, weight \`400\`, distance between the letters \`-0.02em\`, lines of nearly the same length
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`50vh\` high, the picture fills its place without being squeezed
- **\`.text\`**: text in \`2 260px\` columns, \`38px\` between the columns, outer distance \`40px 0\`
- **\`.text p\`**: outer distance \`0 0 12px\`
- **\`.text p:first-child::first-letter\`**: \`float: left\`, \`10px\` distance on the right, letters \`#4a5f7d\`, letters \`70px\` big, line height \`0.8\`
- **\`blockquote\`**: no margin, \`34px 0\` air inside, \`border-block: 1px solid #1f2733\`, text in the middle, letters \`clamp(26px, 5vw, 40px)\` big, line height \`1.2\`, italic`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f3f4f6\`, akshar \`#1f2733\`, font \`19px/1.65 Georgia, serif\`
- **\`article\`**: zyada se zyada \`920px\` chauda, page ke beech (left-right automatic margin), andar \`8vh 22px\` hawa
- **\`header\`**: upar line \`4px solid #1f2733\`, upar \`14px\` hawa
- **\`header p\`**: bina margin, akshar \`#4a5f7d\`
- **\`h1\`**: bahar \`20px 0 40px\` doori, akshar \`clamp(42px, 10vw, 100px)\` bade, line height \`1\`, motai \`400\`, aksharon ke beech \`-0.02em\`, lagbhag barabar lines
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`50vh\` ooncha, picture bina dabe apni jagah bhare
- **\`.text\`**: text \`2 260px\` column mein, column ke beech \`38px\`, bahar \`40px 0\` doori
- **\`.text p\`**: bahar \`0 0 12px\` doori
- **\`.text p:first-child::first-letter\`**: \`float: left\`, right mein \`10px\` doori, akshar \`#4a5f7d\`, akshar \`70px\` bade, line height \`0.8\`
- **\`blockquote\`**: bina margin, andar \`34px 0\` hawa, \`border-block: 1px solid #1f2733\`, text beech mein, akshar \`clamp(26px, 5vw, 40px)\` bade, line height \`1.2\`, tirchhe akshar` }, html: `<article>
  <header>
    <p>Hold the Line</p>
    <h1>The last telephone that still rings</h1>
  </header>
  <img src="photos/telephone.jpg" alt="Old telephone">
  <div class="text">
    <p>In a hotel by the river stands an old telephone. It rings on Thursdays.</p>
    <p>The number is known by nine people, we called them all.</p>
    <p>It is never a wrong number, that is the strange part.</p>
    <p>The bill is paid in cash, since 1974.</p>
  </div>
  <blockquote>Somebody always picks up.</blockquote>
</article>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f3f4f6;\\n  color: #1f2733;\\n  font: 19px/1.65 Georgia, serif;\\n}\\narticle {\\n  max-width: 920px;\\n  margin: 0 auto;\\n  padding: 8vh 22px;\\n}\\nheader {\\n  border-top: 4px solid #1f2733;\\n  padding-top: 14px;\\n}\\nheader p {\\n  margin: 0;\\n  color: #4a5f7d;\\n}\\nh1 {\\n  margin: 20px 0 40px;\\n  font-size: clamp(42px, 10vw, 100px);\\n  line-height: 1;\\n  font-weight: 400;\\n  letter-spacing: -0.02em;\\n  text-wrap: balance;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 50vh;\\n  object-fit: cover;\\n}\\n.text {\\n  columns: 2 260px;\\n  column-gap: 38px;\\n  margin: 40px 0;\\n}\\n.text p {\\n  margin: 0 0 12px;\\n}\\n.text p:first-child::first-letter {\\n  float: left;\\n  margin-right: 10px;\\n  color: #4a5f7d;\\n  font-size: 70px;\\n  line-height: 0.8;\\n}\\nblockquote {\\n  margin: 0;\\n  padding: 34px 0;\\n  border-block: 1px solid #1f2733;\\n  text-align: center;\\n  font-size: clamp(26px, 5vw, 40px);\\n  line-height: 1.2;\\n  font-style: italic;\\n}");', solution: `body {
  margin: 0;
  background: #f3f4f6;
  color: #1f2733;
  font: 19px/1.65 Georgia, serif;
}
article {
  max-width: 920px;
  margin: 0 auto;
  padding: 8vh 22px;
}
header {
  border-top: 4px solid #1f2733;
  padding-top: 14px;
}
header p {
  margin: 0;
  color: #4a5f7d;
}
h1 {
  margin: 20px 0 40px;
  font-size: clamp(42px, 10vw, 100px);
  line-height: 1;
  font-weight: 400;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
article img {
  display: block;
  width: 100%;
  height: 50vh;
  object-fit: cover;
}
.text {
  columns: 2 260px;
  column-gap: 38px;
  margin: 40px 0;
}
.text p {
  margin: 0 0 12px;
}
.text p:first-child::first-letter {
  float: left;
  margin-right: 10px;
  color: #4a5f7d;
  font-size: 70px;
  line-height: 0.8;
}
blockquote {
  margin: 0;
  padding: 34px 0;
  border-block: 1px solid #1f2733;
  text-align: center;
  font-size: clamp(26px, 5vw, 40px);
  line-height: 1.2;
  font-style: italic;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`' } } },
    { h: { en: 'Salt Diary: a travel diary', hi: 'Salt Diary: safar ki diary' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef7fb\`, letters \`#0b3954\`, font \`19px/1.65 'Palatino Linotype', Palatino, serif\`
- **\`article\`**: at most \`930px\` wide, in the middle of the page (automatic margin left and right), \`8vh 22px\` air inside
- **\`header\`**: line above \`8px solid #0b3954\`, \`14px\` air above
- **\`header p\`**: no margin, letters \`#0f7ea8\`
- **\`h1\`**: outer distance \`20px 0 40px\`, letters \`clamp(42px, 10vw, 102px)\` big, line height \`1\`, weight \`400\`, distance between the letters \`-0.02em\`, lines of nearly the same length
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`51vh\` high, the picture fills its place without being squeezed
- **\`.text\`**: text in \`2 260px\` columns, \`40px\` between the columns, outer distance \`40px 0\`
- **\`.text p\`**: outer distance \`0 0 12px\`
- **\`.text p:first-child::first-letter\`**: \`float: left\`, \`10px\` distance on the right, letters \`#0f7ea8\`, letters \`71px\` big, line height \`0.8\`
- **\`blockquote\`**: no margin, \`34px 0\` air inside, \`border-block: 1px solid #0b3954\`, text in the middle, letters \`clamp(26px, 5vw, 40px)\` big, line height \`1.2\`, italic`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`19px/1.65 'Palatino Linotype', Palatino, serif\`
- **\`article\`**: zyada se zyada \`930px\` chauda, page ke beech (left-right automatic margin), andar \`8vh 22px\` hawa
- **\`header\`**: upar line \`8px solid #0b3954\`, upar \`14px\` hawa
- **\`header p\`**: bina margin, akshar \`#0f7ea8\`
- **\`h1\`**: bahar \`20px 0 40px\` doori, akshar \`clamp(42px, 10vw, 102px)\` bade, line height \`1\`, motai \`400\`, aksharon ke beech \`-0.02em\`, lagbhag barabar lines
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`51vh\` ooncha, picture bina dabe apni jagah bhare
- **\`.text\`**: text \`2 260px\` column mein, column ke beech \`40px\`, bahar \`40px 0\` doori
- **\`.text p\`**: bahar \`0 0 12px\` doori
- **\`.text p:first-child::first-letter\`**: \`float: left\`, right mein \`10px\` doori, akshar \`#0f7ea8\`, akshar \`71px\` bade, line height \`0.8\`
- **\`blockquote\`**: bina margin, andar \`34px 0\` hawa, \`border-block: 1px solid #0b3954\`, text beech mein, akshar \`clamp(26px, 5vw, 40px)\` bade, line height \`1.2\`, tirchhe akshar` }, html: `<article>
  <header>
    <p>Salt Diary</p>
    <h1>Forty days without a harbour</h1>
  </header>
  <img src="photos/sea.jpg" alt="Calm sea">
  <div class="text">
    <p>Day one was fear, day two was soup, and from day three on we were at home.</p>
    <p>Water is for drinking, you wash with salt.</p>
    <p>Sleep comes in small pieces, four of them.</p>
    <p>Land smells first, then you see it.</p>
  </div>
  <blockquote>The sea does not care about your plans.</blockquote>
</article>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 19px/1.65 'Palatino Linotype', Palatino, serif;\\n}\\narticle {\\n  max-width: 930px;\\n  margin: 0 auto;\\n  padding: 8vh 22px;\\n}\\nheader {\\n  border-top: 8px solid #0b3954;\\n  padding-top: 14px;\\n}\\nheader p {\\n  margin: 0;\\n  color: #0f7ea8;\\n}\\nh1 {\\n  margin: 20px 0 40px;\\n  font-size: clamp(42px, 10vw, 102px);\\n  line-height: 1;\\n  font-weight: 400;\\n  letter-spacing: -0.02em;\\n  text-wrap: balance;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 51vh;\\n  object-fit: cover;\\n}\\n.text {\\n  columns: 2 260px;\\n  column-gap: 40px;\\n  margin: 40px 0;\\n}\\n.text p {\\n  margin: 0 0 12px;\\n}\\n.text p:first-child::first-letter {\\n  float: left;\\n  margin-right: 10px;\\n  color: #0f7ea8;\\n  font-size: 71px;\\n  line-height: 0.8;\\n}\\nblockquote {\\n  margin: 0;\\n  padding: 34px 0;\\n  border-block: 1px solid #0b3954;\\n  text-align: center;\\n  font-size: clamp(26px, 5vw, 40px);\\n  line-height: 1.2;\\n  font-style: italic;\\n}");`, solution: `body {
  margin: 0;
  background: #eef7fb;
  color: #0b3954;
  font: 19px/1.65 'Palatino Linotype', Palatino, serif;
}
article {
  max-width: 930px;
  margin: 0 auto;
  padding: 8vh 22px;
}
header {
  border-top: 8px solid #0b3954;
  padding-top: 14px;
}
header p {
  margin: 0;
  color: #0f7ea8;
}
h1 {
  margin: 20px 0 40px;
  font-size: clamp(42px, 10vw, 102px);
  line-height: 1;
  font-weight: 400;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
article img {
  display: block;
  width: 100%;
  height: 51vh;
  object-fit: cover;
}
.text {
  columns: 2 260px;
  column-gap: 40px;
  margin: 40px 0;
}
.text p {
  margin: 0 0 12px;
}
.text p:first-child::first-letter {
  float: left;
  margin-right: 10px;
  color: #0f7ea8;
  font-size: 71px;
  line-height: 0.8;
}
blockquote {
  margin: 0;
  padding: 34px 0;
  border-block: 1px solid #0b3954;
  text-align: center;
  font-size: clamp(26px, 5vw, 40px);
  line-height: 1.2;
  font-style: italic;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`' } } },
    { h: { en: 'Old Glass: about old cameras', hi: 'Old Glass: purane camere' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f7f1fa\`, letters \`#371645\`, font \`19px/1.65 Georgia, serif\`
- **\`article\`**: at most \`940px\` wide, in the middle of the page (automatic margin left and right), \`8vh 22px\` air inside
- **\`header\`**: line above \`1px solid #371645\`, \`14px\` air above
- **\`header p\`**: no margin, letters \`#8a35a8\`
- **\`h1\`**: outer distance \`20px 0 40px\`, letters \`clamp(42px, 10vw, 104px)\` big, line height \`1\`, weight \`400\`, distance between the letters \`-0.02em\`, lines of nearly the same length
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`52vh\` high, the picture fills its place without being squeezed
- **\`.text\`**: text in \`2 260px\` columns, \`42px\` between the columns, outer distance \`40px 0\`
- **\`.text p\`**: outer distance \`0 0 12px\`
- **\`.text p:first-child::first-letter\`**: \`float: left\`, \`10px\` distance on the right, letters \`#8a35a8\`, letters \`72px\` big, line height \`0.8\`
- **\`blockquote\`**: no margin, \`34px 0\` air inside, \`border-block: 1px solid #371645\`, text in the middle, letters \`clamp(26px, 5vw, 40px)\` big, line height \`1.2\`, italic`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f7f1fa\`, akshar \`#371645\`, font \`19px/1.65 Georgia, serif\`
- **\`article\`**: zyada se zyada \`940px\` chauda, page ke beech (left-right automatic margin), andar \`8vh 22px\` hawa
- **\`header\`**: upar line \`1px solid #371645\`, upar \`14px\` hawa
- **\`header p\`**: bina margin, akshar \`#8a35a8\`
- **\`h1\`**: bahar \`20px 0 40px\` doori, akshar \`clamp(42px, 10vw, 104px)\` bade, line height \`1\`, motai \`400\`, aksharon ke beech \`-0.02em\`, lagbhag barabar lines
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`52vh\` ooncha, picture bina dabe apni jagah bhare
- **\`.text\`**: text \`2 260px\` column mein, column ke beech \`42px\`, bahar \`40px 0\` doori
- **\`.text p\`**: bahar \`0 0 12px\` doori
- **\`.text p:first-child::first-letter\`**: \`float: left\`, right mein \`10px\` doori, akshar \`#8a35a8\`, akshar \`72px\` bade, line height \`0.8\`
- **\`blockquote\`**: bina margin, andar \`34px 0\` hawa, \`border-block: 1px solid #371645\`, text beech mein, akshar \`clamp(26px, 5vw, 40px)\` bade, line height \`1.2\`, tirchhe akshar` }, html: `<article>
  <header>
    <p>Old Glass</p>
    <h1>Cameras that saw more than we did</h1>
  </header>
  <img src="photos/cameras.jpg" alt="Old cameras">
  <div class="text">
    <p>A collector shows his shelf, and every camera has a missing person in it.</p>
    <p>The smallest one belonged to a doctor, he photographed hands.</p>
    <p>The heaviest one fell from a roof, it still works.</p>
    <p>The best one is empty, he likes it that way.</p>
  </div>
  <blockquote>Film makes you honest: you have twelve tries.</blockquote>
</article>`, starter: `body {

}
article {

}
header {

}
header p {

}
h1 {

}
article img {

}
.text {

}
.text p {

}
.text p:first-child::first-letter {

}
blockquote {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #f7f1fa;\\n  color: #371645;\\n  font: 19px/1.65 Georgia, serif;\\n}\\narticle {\\n  max-width: 940px;\\n  margin: 0 auto;\\n  padding: 8vh 22px;\\n}\\nheader {\\n  border-top: 1px solid #371645;\\n  padding-top: 14px;\\n}\\nheader p {\\n  margin: 0;\\n  color: #8a35a8;\\n}\\nh1 {\\n  margin: 20px 0 40px;\\n  font-size: clamp(42px, 10vw, 104px);\\n  line-height: 1;\\n  font-weight: 400;\\n  letter-spacing: -0.02em;\\n  text-wrap: balance;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 52vh;\\n  object-fit: cover;\\n}\\n.text {\\n  columns: 2 260px;\\n  column-gap: 42px;\\n  margin: 40px 0;\\n}\\n.text p {\\n  margin: 0 0 12px;\\n}\\n.text p:first-child::first-letter {\\n  float: left;\\n  margin-right: 10px;\\n  color: #8a35a8;\\n  font-size: 72px;\\n  line-height: 0.8;\\n}\\nblockquote {\\n  margin: 0;\\n  padding: 34px 0;\\n  border-block: 1px solid #371645;\\n  text-align: center;\\n  font-size: clamp(26px, 5vw, 40px);\\n  line-height: 1.2;\\n  font-style: italic;\\n}");', solution: `body {
  margin: 0;
  background: #f7f1fa;
  color: #371645;
  font: 19px/1.65 Georgia, serif;
}
article {
  max-width: 940px;
  margin: 0 auto;
  padding: 8vh 22px;
}
header {
  border-top: 1px solid #371645;
  padding-top: 14px;
}
header p {
  margin: 0;
  color: #8a35a8;
}
h1 {
  margin: 20px 0 40px;
  font-size: clamp(42px, 10vw, 104px);
  line-height: 1;
  font-weight: 400;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
article img {
  display: block;
  width: 100%;
  height: 52vh;
  object-fit: cover;
}
.text {
  columns: 2 260px;
  column-gap: 42px;
  margin: 40px 0;
}
.text p {
  margin: 0 0 12px;
}
.text p:first-child::first-letter {
  float: left;
  margin-right: 10px;
  color: #8a35a8;
  font-size: 72px;
  line-height: 0.8;
}
blockquote {
  margin: 0;
  padding: 34px 0;
  border-block: 1px solid #371645;
  text-align: center;
  font-size: clamp(26px, 5vw, 40px);
  line-height: 1.2;
  font-style: italic;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`' } } },
    { h: { en: 'Good Hands: about a workshop', hi: 'Good Hands: workshop ki kahani' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf1eb\`, letters \`#4a2415\`, font \`19px/1.65 'Palatino Linotype', Palatino, serif\`
- **\`article\`**: at most \`950px\` wide, in the middle of the page (automatic margin left and right), \`8vh 22px\` air inside
- **\`header\`**: line above \`4px solid #4a2415\`, \`14px\` air above
- **\`header p\`**: no margin, letters \`#b34a25\`
- **\`h1\`**: outer distance \`20px 0 40px\`, letters \`clamp(42px, 10vw, 106px)\` big, line height \`1\`, weight \`400\`, distance between the letters \`-0.02em\`, lines of nearly the same length
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`53vh\` high, the picture fills its place without being squeezed
- **\`.text\`**: text in \`2 260px\` columns, \`44px\` between the columns, outer distance \`40px 0\`
- **\`.text p\`**: outer distance \`0 0 12px\`
- **\`.text p:first-child::first-letter\`**: \`float: left\`, \`10px\` distance on the right, letters \`#b34a25\`, letters \`73px\` big, line height \`0.8\`
- **\`blockquote\`**: no margin, \`34px 0\` air inside, \`border-block: 1px solid #4a2415\`, text in the middle, letters \`clamp(26px, 5vw, 40px)\` big, line height \`1.2\`, italic`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf1eb\`, akshar \`#4a2415\`, font \`19px/1.65 'Palatino Linotype', Palatino, serif\`
- **\`article\`**: zyada se zyada \`950px\` chauda, page ke beech (left-right automatic margin), andar \`8vh 22px\` hawa
- **\`header\`**: upar line \`4px solid #4a2415\`, upar \`14px\` hawa
- **\`header p\`**: bina margin, akshar \`#b34a25\`
- **\`h1\`**: bahar \`20px 0 40px\` doori, akshar \`clamp(42px, 10vw, 106px)\` bade, line height \`1\`, motai \`400\`, aksharon ke beech \`-0.02em\`, lagbhag barabar lines
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`53vh\` ooncha, picture bina dabe apni jagah bhare
- **\`.text\`**: text \`2 260px\` column mein, column ke beech \`44px\`, bahar \`40px 0\` doori
- **\`.text p\`**: bahar \`0 0 12px\` doori
- **\`.text p:first-child::first-letter\`**: \`float: left\`, right mein \`10px\` doori, akshar \`#b34a25\`, akshar \`73px\` bade, line height \`0.8\`
- **\`blockquote\`**: bina margin, andar \`34px 0\` hawa, \`border-block: 1px solid #4a2415\`, text beech mein, akshar \`clamp(26px, 5vw, 40px)\` bade, line height \`1.2\`, tirchhe akshar` }, html: `<article>
  <header>
    <p>Good Hands</p>
    <h1>What a hammer knows</h1>
  </header>
  <img src="photos/tools.jpg" alt="Tools on a wall">
  <div class="text">
    <p>A workshop with four hundred tools and one rule: put it back.</p>
    <p>Every nail has a name, written by three generations.</p>
    <p>Apprentices sweep for a year, then they understand.</p>
    <p>The oldest saw is the sharpest, ask why.</p>
  </div>
  <blockquote>A tool is a sentence that somebody finished before you.</blockquote>
</article>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #fbf1eb;\\n  color: #4a2415;\\n  font: 19px/1.65 'Palatino Linotype', Palatino, serif;\\n}\\narticle {\\n  max-width: 950px;\\n  margin: 0 auto;\\n  padding: 8vh 22px;\\n}\\nheader {\\n  border-top: 4px solid #4a2415;\\n  padding-top: 14px;\\n}\\nheader p {\\n  margin: 0;\\n  color: #b34a25;\\n}\\nh1 {\\n  margin: 20px 0 40px;\\n  font-size: clamp(42px, 10vw, 106px);\\n  line-height: 1;\\n  font-weight: 400;\\n  letter-spacing: -0.02em;\\n  text-wrap: balance;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 53vh;\\n  object-fit: cover;\\n}\\n.text {\\n  columns: 2 260px;\\n  column-gap: 44px;\\n  margin: 40px 0;\\n}\\n.text p {\\n  margin: 0 0 12px;\\n}\\n.text p:first-child::first-letter {\\n  float: left;\\n  margin-right: 10px;\\n  color: #b34a25;\\n  font-size: 73px;\\n  line-height: 0.8;\\n}\\nblockquote {\\n  margin: 0;\\n  padding: 34px 0;\\n  border-block: 1px solid #4a2415;\\n  text-align: center;\\n  font-size: clamp(26px, 5vw, 40px);\\n  line-height: 1.2;\\n  font-style: italic;\\n}");`, solution: `body {
  margin: 0;
  background: #fbf1eb;
  color: #4a2415;
  font: 19px/1.65 'Palatino Linotype', Palatino, serif;
}
article {
  max-width: 950px;
  margin: 0 auto;
  padding: 8vh 22px;
}
header {
  border-top: 4px solid #4a2415;
  padding-top: 14px;
}
header p {
  margin: 0;
  color: #b34a25;
}
h1 {
  margin: 20px 0 40px;
  font-size: clamp(42px, 10vw, 106px);
  line-height: 1;
  font-weight: 400;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
article img {
  display: block;
  width: 100%;
  height: 53vh;
  object-fit: cover;
}
.text {
  columns: 2 260px;
  column-gap: 44px;
  margin: 40px 0;
}
.text p {
  margin: 0 0 12px;
}
.text p:first-child::first-letter {
  float: left;
  margin-right: 10px;
  color: #b34a25;
  font-size: 73px;
  line-height: 0.8;
}
blockquote {
  margin: 0;
  padding: 34px 0;
  border-block: 1px solid #4a2415;
  text-align: center;
  font-size: clamp(26px, 5vw, 40px);
  line-height: 1.2;
  font-style: italic;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `max-width`, `padding`, `border-top`, `padding-top`, `font-size`, `line-height`, `font-weight`, `letter-spacing`, `text-wrap`, `display`, `width`, `height`, `object-fit`, `columns`, `column-gap`, `float`, `margin-right`, `border-block`, `text-align`, `font-style`' } } },
  ],
};
