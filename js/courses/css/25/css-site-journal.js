export default {
  id: 'css-site-journal',
  title: { en: 'Websites: three stories, different sizes', hi: 'Websites: Teen kahaniyan, alag size' },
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
    { h: { en: 'The Late Paper: a city newspaper', hi: 'The Late Paper: sheher ka akhbaar' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f3f4f6\`, letters \`#1f2733\`, font \`17px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: \`26px 5vw\` air inside, line below \`1px solid #1f2733\`, text in the middle, letters \`30px\` big, weight \`700\`
- **\`main\`**: a grid, \`30px\` between them, \`34px 5vw\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`190px\` high, the picture fills its place without being squeezed
- **\`article h2\`**: outer distance \`14px 0 6px\`, letters \`24px\` big, line height \`1.15\`
- **\`article p\`**: no margin
- **\`.lead img\`**: \`300px\` high
- **\`.lead h2\`**: letters \`clamp(32px, 7vw, 54px)\` big, letters \`#4a5f7d\`
- **\`footer\`**: \`30px 5vw 60px\` air inside, text in the middle
- **\`footer a\`**: \`14px 30px\` air inside, border \`2px solid #4a5f7d\`, corners \`0px\`, letters \`#4a5f7d\`, no underline, weight \`700\`
- **\`footer a:hover\`**: ground \`#4a5f7d\`, letters \`#ffffff\`
- From \`800px\` width on: **\`main\`**: columns \`2fr 1fr\`
- From \`800px\` width on: **\`.lead\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f3f4f6\`, akshar \`#1f2733\`, font \`17px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: andar \`26px 5vw\` hawa, neeche line \`1px solid #1f2733\`, text beech mein, akshar \`30px\` bade, motai \`700\`
- **\`main\`**: ek grid, beech mein \`30px\`, andar \`34px 5vw\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`190px\` ooncha, picture bina dabe apni jagah bhare
- **\`article h2\`**: bahar \`14px 0 6px\` doori, akshar \`24px\` bade, line height \`1.15\`
- **\`article p\`**: bina margin
- **\`.lead img\`**: \`300px\` ooncha
- **\`.lead h2\`**: akshar \`clamp(32px, 7vw, 54px)\` bade, akshar \`#4a5f7d\`
- **\`footer\`**: andar \`30px 5vw 60px\` hawa, text beech mein
- **\`footer a\`**: andar \`14px 30px\` hawa, border \`2px solid #4a5f7d\`, kone \`0px\`, akshar \`#4a5f7d\`, underline nahi, motai \`700\`
- **\`footer a:hover\`**: zameen \`#4a5f7d\`, akshar \`#ffffff\`
- \`800px\` chaudai se: **\`main\`**: column \`2fr 1fr\`
- \`800px\` chaudai se: **\`.lead\`**: do row ooncha` }, html: `<header>The Late Paper</header>
<main>
  <article class="lead">
    <img src="photos/city.jpg" alt="">
    <h2>The bridge opens, and nobody is ready</h2>
    <p>After nine years the bridge is done. The road on the other side is not.</p>
  </article>
  <article>
    <img src="photos/desk.jpg" alt="">
    <h2>The office with one chair</h2>
    <p>Nine people, very good meetings</p>
  </article>
  <article>
    <img src="photos/tools.jpg" alt="">
    <h2>He repairs what we throw away</h2>
    <p>And he remembers every owner</p>
  </article>
</main>
<footer>
  <a href="#go">All stories</a>
</footer>`, starter: `body {

}
header {

}
main {

}
article img {

}
article h2 {

}
article p {

}
.lead img {

}
.lead h2 {

}
footer {

}
footer a {

}
footer a:hover {

}
@media (min-width: 800px) {
  main {

  }
  .lead {

  }
}`, test: `return sheet("body {\\n  margin: 0;\\n  background: #f3f4f6;\\n  color: #1f2733;\\n  font: 17px/1.55 'Palatino Linotype', Palatino, serif;\\n}\\nheader {\\n  padding: 26px 5vw;\\n  border-bottom: 1px solid #1f2733;\\n  text-align: center;\\n  font-size: 30px;\\n  font-weight: 700;\\n}\\nmain {\\n  display: grid;\\n  gap: 30px;\\n  padding: 34px 5vw;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 190px;\\n  object-fit: cover;\\n}\\narticle h2 {\\n  margin: 14px 0 6px;\\n  font-size: 24px;\\n  line-height: 1.15;\\n}\\narticle p {\\n  margin: 0;\\n}\\n.lead img {\\n  height: 300px;\\n}\\n.lead h2 {\\n  font-size: clamp(32px, 7vw, 54px);\\n  color: #4a5f7d;\\n}\\nfooter {\\n  padding: 30px 5vw 60px;\\n  text-align: center;\\n}\\nfooter a {\\n  padding: 14px 30px;\\n  border: 2px solid #4a5f7d;\\n  border-radius: 0px;\\n  color: #4a5f7d;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nfooter a:hover {\\n  background: #4a5f7d;\\n  color: #ffffff;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: 2fr 1fr;\\n  }\\n  .lead {\\n    grid-row: span 2;\\n  }\\n}");`, solution: `body {
  margin: 0;
  background: #f3f4f6;
  color: #1f2733;
  font: 17px/1.55 'Palatino Linotype', Palatino, serif;
}
header {
  padding: 26px 5vw;
  border-bottom: 1px solid #1f2733;
  text-align: center;
  font-size: 30px;
  font-weight: 700;
}
main {
  display: grid;
  gap: 30px;
  padding: 34px 5vw;
}
article img {
  display: block;
  width: 100%;
  height: 190px;
  object-fit: cover;
}
article h2 {
  margin: 14px 0 6px;
  font-size: 24px;
  line-height: 1.15;
}
article p {
  margin: 0;
}
.lead img {
  height: 300px;
}
.lead h2 {
  font-size: clamp(32px, 7vw, 54px);
  color: #4a5f7d;
}
footer {
  padding: 30px 5vw 60px;
  text-align: center;
}
footer a {
  padding: 14px 30px;
  border: 2px solid #4a5f7d;
  border-radius: 0px;
  color: #4a5f7d;
  text-decoration: none;
  font-weight: 700;
}
footer a:hover {
  background: #4a5f7d;
  color: #ffffff;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: 2fr 1fr;
  }
  .lead {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`' } } },
    { h: { en: 'Salt: a food journal', hi: 'Salt: khaane ka journal' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf5ea\`, letters \`#3b2a1a\`, font \`17px/1.55 system-ui, sans-serif\`
- **\`header\`**: \`26px 5vw\` air inside, line below \`5px solid #3b2a1a\`, text in the middle, letters \`31px\` big, weight \`700\`
- **\`main\`**: a grid, \`31px\` between them, \`34px 5vw\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`196px\` high, the picture fills its place without being squeezed
- **\`article h2\`**: outer distance \`14px 0 6px\`, letters \`24px\` big, line height \`1.15\`
- **\`article p\`**: no margin
- **\`.lead img\`**: \`308px\` high
- **\`.lead h2\`**: letters \`clamp(32px, 7vw, 54px)\` big, letters \`#a8501f\`
- **\`footer\`**: \`30px 5vw 60px\` air inside, text in the middle
- **\`footer a\`**: \`14px 30px\` air inside, border \`2px solid #a8501f\`, ends round like a pill (\`99px\`), letters \`#a8501f\`, no underline, weight \`700\`
- **\`footer a:hover\`**: ground \`#a8501f\`, letters \`#ffffff\`
- From \`800px\` width on: **\`main\`**: columns \`1.6fr 1fr\`
- From \`800px\` width on: **\`.lead\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf5ea\`, akshar \`#3b2a1a\`, font \`17px/1.55 system-ui, sans-serif\`
- **\`header\`**: andar \`26px 5vw\` hawa, neeche line \`5px solid #3b2a1a\`, text beech mein, akshar \`31px\` bade, motai \`700\`
- **\`main\`**: ek grid, beech mein \`31px\`, andar \`34px 5vw\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`196px\` ooncha, picture bina dabe apni jagah bhare
- **\`article h2\`**: bahar \`14px 0 6px\` doori, akshar \`24px\` bade, line height \`1.15\`
- **\`article p\`**: bina margin
- **\`.lead img\`**: \`308px\` ooncha
- **\`.lead h2\`**: akshar \`clamp(32px, 7vw, 54px)\` bade, akshar \`#a8501f\`
- **\`footer\`**: andar \`30px 5vw 60px\` hawa, text beech mein
- **\`footer a\`**: andar \`14px 30px\` hawa, border \`2px solid #a8501f\`, dono sire capsule jaise gol (\`99px\`), akshar \`#a8501f\`, underline nahi, motai \`700\`
- **\`footer a:hover\`**: zameen \`#a8501f\`, akshar \`#ffffff\`
- \`800px\` chaudai se: **\`main\`**: column \`1.6fr 1fr\`
- \`800px\` chaudai se: **\`.lead\`**: do row ooncha` }, html: `<header>Salt</header>
<main>
  <article class="lead">
    <img src="photos/cookbook.jpg" alt="">
    <h2>Why grandmothers never measure</h2>
    <p>We gave six of them a scale. Five used it as a tray.</p>
  </article>
  <article>
    <img src="photos/coffee.jpg" alt="">
    <h2>Coffee is a clock</h2>
    <p>Three cities, three breaks</p>
  </article>
  <article>
    <img src="photos/croissant.jpg" alt="">
    <h2>The dough that travelled</h2>
    <p>By train, in a hat box</p>
  </article>
</main>
<footer>
  <a href="#go">All recipes</a>
</footer>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf5ea;\\n  color: #3b2a1a;\\n  font: 17px/1.55 system-ui, sans-serif;\\n}\\nheader {\\n  padding: 26px 5vw;\\n  border-bottom: 5px solid #3b2a1a;\\n  text-align: center;\\n  font-size: 31px;\\n  font-weight: 700;\\n}\\nmain {\\n  display: grid;\\n  gap: 31px;\\n  padding: 34px 5vw;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 196px;\\n  object-fit: cover;\\n}\\narticle h2 {\\n  margin: 14px 0 6px;\\n  font-size: 24px;\\n  line-height: 1.15;\\n}\\narticle p {\\n  margin: 0;\\n}\\n.lead img {\\n  height: 308px;\\n}\\n.lead h2 {\\n  font-size: clamp(32px, 7vw, 54px);\\n  color: #a8501f;\\n}\\nfooter {\\n  padding: 30px 5vw 60px;\\n  text-align: center;\\n}\\nfooter a {\\n  padding: 14px 30px;\\n  border: 2px solid #a8501f;\\n  border-radius: 99px;\\n  color: #a8501f;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nfooter a:hover {\\n  background: #a8501f;\\n  color: #ffffff;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: 1.6fr 1fr;\\n  }\\n  .lead {\\n    grid-row: span 2;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #fbf5ea;
  color: #3b2a1a;
  font: 17px/1.55 system-ui, sans-serif;
}
header {
  padding: 26px 5vw;
  border-bottom: 5px solid #3b2a1a;
  text-align: center;
  font-size: 31px;
  font-weight: 700;
}
main {
  display: grid;
  gap: 31px;
  padding: 34px 5vw;
}
article img {
  display: block;
  width: 100%;
  height: 196px;
  object-fit: cover;
}
article h2 {
  margin: 14px 0 6px;
  font-size: 24px;
  line-height: 1.15;
}
article p {
  margin: 0;
}
.lead img {
  height: 308px;
}
.lead h2 {
  font-size: clamp(32px, 7vw, 54px);
  color: #a8501f;
}
footer {
  padding: 30px 5vw 60px;
  text-align: center;
}
footer a {
  padding: 14px 30px;
  border: 2px solid #a8501f;
  border-radius: 99px;
  color: #a8501f;
  text-decoration: none;
  font-weight: 700;
}
footer a:hover {
  background: #a8501f;
  color: #ffffff;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: 1.6fr 1fr;
  }
  .lead {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`' } } },
    { h: { en: 'Field Notes: a nature paper', hi: 'Field Notes: prakriti paper' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f1f5ec\`, letters \`#1f3324\`, font \`17px/1.55 Georgia, serif\`
- **\`header\`**: \`26px 5vw\` air inside, line below \`1px solid #1f3324\`, text in the middle, letters \`32px\` big, weight \`700\`
- **\`main\`**: a grid, \`32px\` between them, \`34px 5vw\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`202px\` high, the picture fills its place without being squeezed
- **\`article h2\`**: outer distance \`14px 0 6px\`, letters \`24px\` big, line height \`1.15\`
- **\`article p\`**: no margin
- **\`.lead img\`**: \`316px\` high
- **\`.lead h2\`**: letters \`clamp(32px, 7vw, 54px)\` big, letters \`#3c7a45\`
- **\`footer\`**: \`30px 5vw 60px\` air inside, text in the middle
- **\`footer a\`**: \`14px 30px\` air inside, border \`2px solid #3c7a45\`, corners \`10px\`, letters \`#3c7a45\`, no underline, weight \`700\`
- **\`footer a:hover\`**: ground \`#3c7a45\`, letters \`#ffffff\`
- From \`800px\` width on: **\`main\`**: columns \`2fr 1fr\`
- From \`800px\` width on: **\`.lead\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f1f5ec\`, akshar \`#1f3324\`, font \`17px/1.55 Georgia, serif\`
- **\`header\`**: andar \`26px 5vw\` hawa, neeche line \`1px solid #1f3324\`, text beech mein, akshar \`32px\` bade, motai \`700\`
- **\`main\`**: ek grid, beech mein \`32px\`, andar \`34px 5vw\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`202px\` ooncha, picture bina dabe apni jagah bhare
- **\`article h2\`**: bahar \`14px 0 6px\` doori, akshar \`24px\` bade, line height \`1.15\`
- **\`article p\`**: bina margin
- **\`.lead img\`**: \`316px\` ooncha
- **\`.lead h2\`**: akshar \`clamp(32px, 7vw, 54px)\` bade, akshar \`#3c7a45\`
- **\`footer\`**: andar \`30px 5vw 60px\` hawa, text beech mein
- **\`footer a\`**: andar \`14px 30px\` hawa, border \`2px solid #3c7a45\`, kone \`10px\`, akshar \`#3c7a45\`, underline nahi, motai \`700\`
- **\`footer a:hover\`**: zameen \`#3c7a45\`, akshar \`#ffffff\`
- \`800px\` chaudai se: **\`main\`**: column \`2fr 1fr\`
- \`800px\` chaudai se: **\`.lead\`**: do row ooncha` }, html: `<header>Field Notes</header>
<main>
  <article class="lead">
    <img src="photos/forest.jpg" alt="">
    <h2>The forest that came back</h2>
    <p>Nobody planted it. Somebody only stopped mowing.</p>
  </article>
  <article>
    <img src="photos/larch.jpg" alt="">
    <h2>October, explained</h2>
    <p>Why some trees shout</p>
  </article>
  <article>
    <img src="photos/hills.jpg" alt="">
    <h2>The hill with two names</h2>
    <p>And two villages</p>
  </article>
</main>
<footer>
  <a href="#go">All notes</a>
</footer>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f1f5ec;\\n  color: #1f3324;\\n  font: 17px/1.55 Georgia, serif;\\n}\\nheader {\\n  padding: 26px 5vw;\\n  border-bottom: 1px solid #1f3324;\\n  text-align: center;\\n  font-size: 32px;\\n  font-weight: 700;\\n}\\nmain {\\n  display: grid;\\n  gap: 32px;\\n  padding: 34px 5vw;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 202px;\\n  object-fit: cover;\\n}\\narticle h2 {\\n  margin: 14px 0 6px;\\n  font-size: 24px;\\n  line-height: 1.15;\\n}\\narticle p {\\n  margin: 0;\\n}\\n.lead img {\\n  height: 316px;\\n}\\n.lead h2 {\\n  font-size: clamp(32px, 7vw, 54px);\\n  color: #3c7a45;\\n}\\nfooter {\\n  padding: 30px 5vw 60px;\\n  text-align: center;\\n}\\nfooter a {\\n  padding: 14px 30px;\\n  border: 2px solid #3c7a45;\\n  border-radius: 10px;\\n  color: #3c7a45;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nfooter a:hover {\\n  background: #3c7a45;\\n  color: #ffffff;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: 2fr 1fr;\\n  }\\n  .lead {\\n    grid-row: span 2;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #f1f5ec;
  color: #1f3324;
  font: 17px/1.55 Georgia, serif;
}
header {
  padding: 26px 5vw;
  border-bottom: 1px solid #1f3324;
  text-align: center;
  font-size: 32px;
  font-weight: 700;
}
main {
  display: grid;
  gap: 32px;
  padding: 34px 5vw;
}
article img {
  display: block;
  width: 100%;
  height: 202px;
  object-fit: cover;
}
article h2 {
  margin: 14px 0 6px;
  font-size: 24px;
  line-height: 1.15;
}
article p {
  margin: 0;
}
.lead img {
  height: 316px;
}
.lead h2 {
  font-size: clamp(32px, 7vw, 54px);
  color: #3c7a45;
}
footer {
  padding: 30px 5vw 60px;
  text-align: center;
}
footer a {
  padding: 14px 30px;
  border: 2px solid #3c7a45;
  border-radius: 10px;
  color: #3c7a45;
  text-decoration: none;
  font-weight: 700;
}
footer a:hover {
  background: #3c7a45;
  color: #ffffff;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: 2fr 1fr;
  }
  .lead {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`' } } },
    { h: { en: 'Far Away: a space journal', hi: 'Far Away: space journal' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0f1230\`, letters \`#e9ebff\`, font \`17px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: \`26px 5vw\` air inside, line below \`5px solid #e9ebff\`, text in the middle, letters \`33px\` big, weight \`700\`
- **\`main\`**: a grid, \`33px\` between them, \`34px 5vw\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`208px\` high, the picture fills its place without being squeezed
- **\`article h2\`**: outer distance \`14px 0 6px\`, letters \`24px\` big, line height \`1.15\`
- **\`article p\`**: no margin
- **\`.lead img\`**: \`324px\` high
- **\`.lead h2\`**: letters \`clamp(32px, 7vw, 54px)\` big, letters \`#8ea2ff\`
- **\`footer\`**: \`30px 5vw 60px\` air inside, text in the middle
- **\`footer a\`**: \`14px 30px\` air inside, border \`2px solid #8ea2ff\`, corners \`0px\`, letters \`#8ea2ff\`, no underline, weight \`700\`
- **\`footer a:hover\`**: ground \`#8ea2ff\`, letters \`#0d1030\`
- From \`800px\` width on: **\`main\`**: columns \`1.6fr 1fr\`
- From \`800px\` width on: **\`.lead\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0f1230\`, akshar \`#e9ebff\`, font \`17px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: andar \`26px 5vw\` hawa, neeche line \`5px solid #e9ebff\`, text beech mein, akshar \`33px\` bade, motai \`700\`
- **\`main\`**: ek grid, beech mein \`33px\`, andar \`34px 5vw\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`208px\` ooncha, picture bina dabe apni jagah bhare
- **\`article h2\`**: bahar \`14px 0 6px\` doori, akshar \`24px\` bade, line height \`1.15\`
- **\`article p\`**: bina margin
- **\`.lead img\`**: \`324px\` ooncha
- **\`.lead h2\`**: akshar \`clamp(32px, 7vw, 54px)\` bade, akshar \`#8ea2ff\`
- **\`footer\`**: andar \`30px 5vw 60px\` hawa, text beech mein
- **\`footer a\`**: andar \`14px 30px\` hawa, border \`2px solid #8ea2ff\`, kone \`0px\`, akshar \`#8ea2ff\`, underline nahi, motai \`700\`
- **\`footer a:hover\`**: zameen \`#8ea2ff\`, akshar \`#0d1030\`
- \`800px\` chaudai se: **\`main\`**: column \`1.6fr 1fr\`
- \`800px\` chaudai se: **\`.lead\`**: do row ooncha` }, html: `<header>Far Away</header>
<main>
  <article class="lead">
    <img src="photos/stars.jpg" alt="">
    <h2>Light that left before us</h2>
    <p>What you see tonight began its way when nobody could write.</p>
  </article>
  <article>
    <img src="photos/spacewalk.jpg" alt="">
    <h2>A walk outside</h2>
    <p>Six hours in a suit</p>
  </article>
  <article>
    <img src="photos/rocket.jpg" alt="">
    <h2>Four, three, two</h2>
    <p>Who presses the button?</p>
  </article>
</main>
<footer>
  <a href="#go">All letters</a>
</footer>`, starter: `body {

}
header {

}
main {

}
article img {

}
article h2 {

}
article p {

}
.lead img {

}
.lead h2 {

}
footer {

}
footer a {

}
footer a:hover {

}
@media (min-width: 800px) {
  main {

  }
  .lead {

  }
}`, test: `return sheet("body {\\n  margin: 0;\\n  background: #0f1230;\\n  color: #e9ebff;\\n  font: 17px/1.55 'Palatino Linotype', Palatino, serif;\\n}\\nheader {\\n  padding: 26px 5vw;\\n  border-bottom: 5px solid #e9ebff;\\n  text-align: center;\\n  font-size: 33px;\\n  font-weight: 700;\\n}\\nmain {\\n  display: grid;\\n  gap: 33px;\\n  padding: 34px 5vw;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 208px;\\n  object-fit: cover;\\n}\\narticle h2 {\\n  margin: 14px 0 6px;\\n  font-size: 24px;\\n  line-height: 1.15;\\n}\\narticle p {\\n  margin: 0;\\n}\\n.lead img {\\n  height: 324px;\\n}\\n.lead h2 {\\n  font-size: clamp(32px, 7vw, 54px);\\n  color: #8ea2ff;\\n}\\nfooter {\\n  padding: 30px 5vw 60px;\\n  text-align: center;\\n}\\nfooter a {\\n  padding: 14px 30px;\\n  border: 2px solid #8ea2ff;\\n  border-radius: 0px;\\n  color: #8ea2ff;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nfooter a:hover {\\n  background: #8ea2ff;\\n  color: #0d1030;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: 1.6fr 1fr;\\n  }\\n  .lead {\\n    grid-row: span 2;\\n  }\\n}");`, solution: `body {
  margin: 0;
  background: #0f1230;
  color: #e9ebff;
  font: 17px/1.55 'Palatino Linotype', Palatino, serif;
}
header {
  padding: 26px 5vw;
  border-bottom: 5px solid #e9ebff;
  text-align: center;
  font-size: 33px;
  font-weight: 700;
}
main {
  display: grid;
  gap: 33px;
  padding: 34px 5vw;
}
article img {
  display: block;
  width: 100%;
  height: 208px;
  object-fit: cover;
}
article h2 {
  margin: 14px 0 6px;
  font-size: 24px;
  line-height: 1.15;
}
article p {
  margin: 0;
}
.lead img {
  height: 324px;
}
.lead h2 {
  font-size: clamp(32px, 7vw, 54px);
  color: #8ea2ff;
}
footer {
  padding: 30px 5vw 60px;
  text-align: center;
}
footer a {
  padding: 14px 30px;
  border: 2px solid #8ea2ff;
  border-radius: 0px;
  color: #8ea2ff;
  text-decoration: none;
  font-weight: 700;
}
footer a:hover {
  background: #8ea2ff;
  color: #0d1030;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: 1.6fr 1fr;
  }
  .lead {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`' } } },
    { h: { en: 'Five Senses: a journal of senses', hi: 'Five Senses: indriyon ka journal' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fff1f4\`, letters \`#571430\`, font \`17px/1.55 system-ui, sans-serif\`
- **\`header\`**: \`26px 5vw\` air inside, line below \`1px solid #571430\`, text in the middle, letters \`34px\` big, weight \`700\`
- **\`main\`**: a grid, \`34px\` between them, \`34px 5vw\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`214px\` high, the picture fills its place without being squeezed
- **\`article h2\`**: outer distance \`14px 0 6px\`, letters \`24px\` big, line height \`1.15\`
- **\`article p\`**: no margin
- **\`.lead img\`**: \`332px\` high
- **\`.lead h2\`**: letters \`clamp(32px, 7vw, 54px)\` big, letters \`#c92a5f\`
- **\`footer\`**: \`30px 5vw 60px\` air inside, text in the middle
- **\`footer a\`**: \`14px 30px\` air inside, border \`2px solid #c92a5f\`, ends round like a pill (\`99px\`), letters \`#c92a5f\`, no underline, weight \`700\`
- **\`footer a:hover\`**: ground \`#c92a5f\`, letters \`#ffffff\`
- From \`800px\` width on: **\`main\`**: columns \`2fr 1fr\`
- From \`800px\` width on: **\`.lead\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fff1f4\`, akshar \`#571430\`, font \`17px/1.55 system-ui, sans-serif\`
- **\`header\`**: andar \`26px 5vw\` hawa, neeche line \`1px solid #571430\`, text beech mein, akshar \`34px\` bade, motai \`700\`
- **\`main\`**: ek grid, beech mein \`34px\`, andar \`34px 5vw\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`214px\` ooncha, picture bina dabe apni jagah bhare
- **\`article h2\`**: bahar \`14px 0 6px\` doori, akshar \`24px\` bade, line height \`1.15\`
- **\`article p\`**: bina margin
- **\`.lead img\`**: \`332px\` ooncha
- **\`.lead h2\`**: akshar \`clamp(32px, 7vw, 54px)\` bade, akshar \`#c92a5f\`
- **\`footer\`**: andar \`30px 5vw 60px\` hawa, text beech mein
- **\`footer a\`**: andar \`14px 30px\` hawa, border \`2px solid #c92a5f\`, dono sire capsule jaise gol (\`99px\`), akshar \`#c92a5f\`, underline nahi, motai \`700\`
- **\`footer a:hover\`**: zameen \`#c92a5f\`, akshar \`#ffffff\`
- \`800px\` chaudai se: **\`main\`**: column \`2fr 1fr\`
- \`800px\` chaudai se: **\`.lead\`**: do row ooncha` }, html: `<header>Five Senses</header>
<main>
  <article class="lead">
    <img src="photos/perfume.jpg" alt="">
    <h2>The smell of a street</h2>
    <p>A perfumer stood on a crossing for a year and took notes.</p>
  </article>
  <article>
    <img src="photos/strawberry.jpg" alt="">
    <h2>Red is a taste</h2>
    <p>Ask any child</p>
  </article>
  <article>
    <img src="photos/serum.jpg" alt="">
    <h2>What skin knows</h2>
    <p>More than we thought</p>
  </article>
</main>
<footer>
  <a href="#go">All senses</a>
</footer>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fff1f4;\\n  color: #571430;\\n  font: 17px/1.55 system-ui, sans-serif;\\n}\\nheader {\\n  padding: 26px 5vw;\\n  border-bottom: 1px solid #571430;\\n  text-align: center;\\n  font-size: 34px;\\n  font-weight: 700;\\n}\\nmain {\\n  display: grid;\\n  gap: 34px;\\n  padding: 34px 5vw;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 214px;\\n  object-fit: cover;\\n}\\narticle h2 {\\n  margin: 14px 0 6px;\\n  font-size: 24px;\\n  line-height: 1.15;\\n}\\narticle p {\\n  margin: 0;\\n}\\n.lead img {\\n  height: 332px;\\n}\\n.lead h2 {\\n  font-size: clamp(32px, 7vw, 54px);\\n  color: #c92a5f;\\n}\\nfooter {\\n  padding: 30px 5vw 60px;\\n  text-align: center;\\n}\\nfooter a {\\n  padding: 14px 30px;\\n  border: 2px solid #c92a5f;\\n  border-radius: 99px;\\n  color: #c92a5f;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nfooter a:hover {\\n  background: #c92a5f;\\n  color: #ffffff;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: 2fr 1fr;\\n  }\\n  .lead {\\n    grid-row: span 2;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #fff1f4;
  color: #571430;
  font: 17px/1.55 system-ui, sans-serif;
}
header {
  padding: 26px 5vw;
  border-bottom: 1px solid #571430;
  text-align: center;
  font-size: 34px;
  font-weight: 700;
}
main {
  display: grid;
  gap: 34px;
  padding: 34px 5vw;
}
article img {
  display: block;
  width: 100%;
  height: 214px;
  object-fit: cover;
}
article h2 {
  margin: 14px 0 6px;
  font-size: 24px;
  line-height: 1.15;
}
article p {
  margin: 0;
}
.lead img {
  height: 332px;
}
.lead h2 {
  font-size: clamp(32px, 7vw, 54px);
  color: #c92a5f;
}
footer {
  padding: 30px 5vw 60px;
  text-align: center;
}
footer a {
  padding: 14px 30px;
  border: 2px solid #c92a5f;
  border-radius: 99px;
  color: #c92a5f;
  text-decoration: none;
  font-weight: 700;
}
footer a:hover {
  background: #c92a5f;
  color: #ffffff;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: 2fr 1fr;
  }
  .lead {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`' } } },
    { h: { en: 'Machines: about machines', hi: 'Machines: machines ke baare mein' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#ffffff\`, letters \`#111111\`, font \`17px/1.55 Georgia, serif\`
- **\`header\`**: \`26px 5vw\` air inside, line below \`5px solid #111111\`, text in the middle, letters \`35px\` big, weight \`700\`
- **\`main\`**: a grid, \`35px\` between them, \`34px 5vw\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`220px\` high, the picture fills its place without being squeezed
- **\`article h2\`**: outer distance \`14px 0 6px\`, letters \`24px\` big, line height \`1.15\`
- **\`article p\`**: no margin
- **\`.lead img\`**: \`340px\` high
- **\`.lead h2\`**: letters \`clamp(32px, 7vw, 54px)\` big, letters \`#d7261b\`
- **\`footer\`**: \`30px 5vw 60px\` air inside, text in the middle
- **\`footer a\`**: \`14px 30px\` air inside, border \`2px solid #d7261b\`, corners \`10px\`, letters \`#d7261b\`, no underline, weight \`700\`
- **\`footer a:hover\`**: ground \`#d7261b\`, letters \`#ffffff\`
- From \`800px\` width on: **\`main\`**: columns \`1.6fr 1fr\`
- From \`800px\` width on: **\`.lead\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#ffffff\`, akshar \`#111111\`, font \`17px/1.55 Georgia, serif\`
- **\`header\`**: andar \`26px 5vw\` hawa, neeche line \`5px solid #111111\`, text beech mein, akshar \`35px\` bade, motai \`700\`
- **\`main\`**: ek grid, beech mein \`35px\`, andar \`34px 5vw\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`220px\` ooncha, picture bina dabe apni jagah bhare
- **\`article h2\`**: bahar \`14px 0 6px\` doori, akshar \`24px\` bade, line height \`1.15\`
- **\`article p\`**: bina margin
- **\`.lead img\`**: \`340px\` ooncha
- **\`.lead h2\`**: akshar \`clamp(32px, 7vw, 54px)\` bade, akshar \`#d7261b\`
- **\`footer\`**: andar \`30px 5vw 60px\` hawa, text beech mein
- **\`footer a\`**: andar \`14px 30px\` hawa, border \`2px solid #d7261b\`, kone \`10px\`, akshar \`#d7261b\`, underline nahi, motai \`700\`
- **\`footer a:hover\`**: zameen \`#d7261b\`, akshar \`#ffffff\`
- \`800px\` chaudai se: **\`main\`**: column \`1.6fr 1fr\`
- \`800px\` chaudai se: **\`.lead\`**: do row ooncha` }, html: `<header>Machines</header>
<main>
  <article class="lead">
    <img src="photos/car.jpg" alt="">
    <h2>He drove it once, in 1987</h2>
    <p>Then he covered it with a bed sheet and spoke about it for nineteen years.</p>
  </article>
  <article>
    <img src="photos/watch.jpg" alt="">
    <h2>A watch has 130 parts</h2>
    <p>And one enemy, dust</p>
  </article>
  <article>
    <img src="photos/cameras.jpg" alt="">
    <h2>Glass that remembers</h2>
    <p>Cameras without film</p>
  </article>
</main>
<footer>
  <a href="#go">All machines</a>
</footer>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #ffffff;\\n  color: #111111;\\n  font: 17px/1.55 Georgia, serif;\\n}\\nheader {\\n  padding: 26px 5vw;\\n  border-bottom: 5px solid #111111;\\n  text-align: center;\\n  font-size: 35px;\\n  font-weight: 700;\\n}\\nmain {\\n  display: grid;\\n  gap: 35px;\\n  padding: 34px 5vw;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 220px;\\n  object-fit: cover;\\n}\\narticle h2 {\\n  margin: 14px 0 6px;\\n  font-size: 24px;\\n  line-height: 1.15;\\n}\\narticle p {\\n  margin: 0;\\n}\\n.lead img {\\n  height: 340px;\\n}\\n.lead h2 {\\n  font-size: clamp(32px, 7vw, 54px);\\n  color: #d7261b;\\n}\\nfooter {\\n  padding: 30px 5vw 60px;\\n  text-align: center;\\n}\\nfooter a {\\n  padding: 14px 30px;\\n  border: 2px solid #d7261b;\\n  border-radius: 10px;\\n  color: #d7261b;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nfooter a:hover {\\n  background: #d7261b;\\n  color: #ffffff;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: 1.6fr 1fr;\\n  }\\n  .lead {\\n    grid-row: span 2;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #ffffff;
  color: #111111;
  font: 17px/1.55 Georgia, serif;
}
header {
  padding: 26px 5vw;
  border-bottom: 5px solid #111111;
  text-align: center;
  font-size: 35px;
  font-weight: 700;
}
main {
  display: grid;
  gap: 35px;
  padding: 34px 5vw;
}
article img {
  display: block;
  width: 100%;
  height: 220px;
  object-fit: cover;
}
article h2 {
  margin: 14px 0 6px;
  font-size: 24px;
  line-height: 1.15;
}
article p {
  margin: 0;
}
.lead img {
  height: 340px;
}
.lead h2 {
  font-size: clamp(32px, 7vw, 54px);
  color: #d7261b;
}
footer {
  padding: 30px 5vw 60px;
  text-align: center;
}
footer a {
  padding: 14px 30px;
  border: 2px solid #d7261b;
  border-radius: 10px;
  color: #d7261b;
  text-decoration: none;
  font-weight: 700;
}
footer a:hover {
  background: #d7261b;
  color: #ffffff;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: 1.6fr 1fr;
  }
  .lead {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`' } } },
    { h: { en: 'Shoreline: a coast journal', hi: 'Shoreline: kinare ka journal' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef7fb\`, letters \`#0b3954\`, font \`17px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: \`26px 5vw\` air inside, line below \`1px solid #0b3954\`, text in the middle, letters \`36px\` big, weight \`700\`
- **\`main\`**: a grid, \`36px\` between them, \`34px 5vw\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`226px\` high, the picture fills its place without being squeezed
- **\`article h2\`**: outer distance \`14px 0 6px\`, letters \`24px\` big, line height \`1.15\`
- **\`article p\`**: no margin
- **\`.lead img\`**: \`348px\` high
- **\`.lead h2\`**: letters \`clamp(32px, 7vw, 54px)\` big, letters \`#0f7ea8\`
- **\`footer\`**: \`30px 5vw 60px\` air inside, text in the middle
- **\`footer a\`**: \`14px 30px\` air inside, border \`2px solid #0f7ea8\`, corners \`0px\`, letters \`#0f7ea8\`, no underline, weight \`700\`
- **\`footer a:hover\`**: ground \`#0f7ea8\`, letters \`#ffffff\`
- From \`800px\` width on: **\`main\`**: columns \`2fr 1fr\`
- From \`800px\` width on: **\`.lead\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`17px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: andar \`26px 5vw\` hawa, neeche line \`1px solid #0b3954\`, text beech mein, akshar \`36px\` bade, motai \`700\`
- **\`main\`**: ek grid, beech mein \`36px\`, andar \`34px 5vw\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`226px\` ooncha, picture bina dabe apni jagah bhare
- **\`article h2\`**: bahar \`14px 0 6px\` doori, akshar \`24px\` bade, line height \`1.15\`
- **\`article p\`**: bina margin
- **\`.lead img\`**: \`348px\` ooncha
- **\`.lead h2\`**: akshar \`clamp(32px, 7vw, 54px)\` bade, akshar \`#0f7ea8\`
- **\`footer\`**: andar \`30px 5vw 60px\` hawa, text beech mein
- **\`footer a\`**: andar \`14px 30px\` hawa, border \`2px solid #0f7ea8\`, kone \`0px\`, akshar \`#0f7ea8\`, underline nahi, motai \`700\`
- **\`footer a:hover\`**: zameen \`#0f7ea8\`, akshar \`#ffffff\`
- \`800px\` chaudai se: **\`main\`**: column \`2fr 1fr\`
- \`800px\` chaudai se: **\`.lead\`**: do row ooncha` }, html: `<header>Shoreline</header>
<main>
  <article class="lead">
    <img src="photos/sea.jpg" alt="">
    <h2>Houses that wait for the tide</h2>
    <p>Twelve owners, one storm, and a list of things that float.</p>
  </article>
  <article>
    <img src="photos/villa.jpg" alt="">
    <h2>A pool above the sea</h2>
    <p>Is that allowed?</p>
  </article>
  <article>
    <img src="photos/hills-fog.jpg" alt="">
    <h2>The man who measures fog</h2>
    <p>Every day at seven</p>
  </article>
</main>
<footer>
  <a href="#go">All coasts</a>
</footer>`, starter: `body {

}
header {

}
main {

}
article img {

}
article h2 {

}
article p {

}
.lead img {

}
.lead h2 {

}
footer {

}
footer a {

}
footer a:hover {

}
@media (min-width: 800px) {
  main {

  }
  .lead {

  }
}`, test: `return sheet("body {\\n  margin: 0;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 17px/1.55 'Palatino Linotype', Palatino, serif;\\n}\\nheader {\\n  padding: 26px 5vw;\\n  border-bottom: 1px solid #0b3954;\\n  text-align: center;\\n  font-size: 36px;\\n  font-weight: 700;\\n}\\nmain {\\n  display: grid;\\n  gap: 36px;\\n  padding: 34px 5vw;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 226px;\\n  object-fit: cover;\\n}\\narticle h2 {\\n  margin: 14px 0 6px;\\n  font-size: 24px;\\n  line-height: 1.15;\\n}\\narticle p {\\n  margin: 0;\\n}\\n.lead img {\\n  height: 348px;\\n}\\n.lead h2 {\\n  font-size: clamp(32px, 7vw, 54px);\\n  color: #0f7ea8;\\n}\\nfooter {\\n  padding: 30px 5vw 60px;\\n  text-align: center;\\n}\\nfooter a {\\n  padding: 14px 30px;\\n  border: 2px solid #0f7ea8;\\n  border-radius: 0px;\\n  color: #0f7ea8;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nfooter a:hover {\\n  background: #0f7ea8;\\n  color: #ffffff;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: 2fr 1fr;\\n  }\\n  .lead {\\n    grid-row: span 2;\\n  }\\n}");`, solution: `body {
  margin: 0;
  background: #eef7fb;
  color: #0b3954;
  font: 17px/1.55 'Palatino Linotype', Palatino, serif;
}
header {
  padding: 26px 5vw;
  border-bottom: 1px solid #0b3954;
  text-align: center;
  font-size: 36px;
  font-weight: 700;
}
main {
  display: grid;
  gap: 36px;
  padding: 34px 5vw;
}
article img {
  display: block;
  width: 100%;
  height: 226px;
  object-fit: cover;
}
article h2 {
  margin: 14px 0 6px;
  font-size: 24px;
  line-height: 1.15;
}
article p {
  margin: 0;
}
.lead img {
  height: 348px;
}
.lead h2 {
  font-size: clamp(32px, 7vw, 54px);
  color: #0f7ea8;
}
footer {
  padding: 30px 5vw 60px;
  text-align: center;
}
footer a {
  padding: 14px 30px;
  border: 2px solid #0f7ea8;
  border-radius: 0px;
  color: #0f7ea8;
  text-decoration: none;
  font-weight: 700;
}
footer a:hover {
  background: #0f7ea8;
  color: #ffffff;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: 2fr 1fr;
  }
  .lead {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`' } } },
    { h: { en: 'Handmade: a journal of crafts', hi: 'Handmade: haath ke kaam' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f7f1fa\`, letters \`#371645\`, font \`17px/1.55 system-ui, sans-serif\`
- **\`header\`**: \`26px 5vw\` air inside, line below \`5px solid #371645\`, text in the middle, letters \`37px\` big, weight \`700\`
- **\`main\`**: a grid, \`37px\` between them, \`34px 5vw\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, \`232px\` high, the picture fills its place without being squeezed
- **\`article h2\`**: outer distance \`14px 0 6px\`, letters \`24px\` big, line height \`1.15\`
- **\`article p\`**: no margin
- **\`.lead img\`**: \`356px\` high
- **\`.lead h2\`**: letters \`clamp(32px, 7vw, 54px)\` big, letters \`#8a35a8\`
- **\`footer\`**: \`30px 5vw 60px\` air inside, text in the middle
- **\`footer a\`**: \`14px 30px\` air inside, border \`2px solid #8a35a8\`, ends round like a pill (\`99px\`), letters \`#8a35a8\`, no underline, weight \`700\`
- **\`footer a:hover\`**: ground \`#8a35a8\`, letters \`#ffffff\`
- From \`800px\` width on: **\`main\`**: columns \`1.6fr 1fr\`
- From \`800px\` width on: **\`.lead\`**: two rows high`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f7f1fa\`, akshar \`#371645\`, font \`17px/1.55 system-ui, sans-serif\`
- **\`header\`**: andar \`26px 5vw\` hawa, neeche line \`5px solid #371645\`, text beech mein, akshar \`37px\` bade, motai \`700\`
- **\`main\`**: ek grid, beech mein \`37px\`, andar \`34px 5vw\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, \`232px\` ooncha, picture bina dabe apni jagah bhare
- **\`article h2\`**: bahar \`14px 0 6px\` doori, akshar \`24px\` bade, line height \`1.15\`
- **\`article p\`**: bina margin
- **\`.lead img\`**: \`356px\` ooncha
- **\`.lead h2\`**: akshar \`clamp(32px, 7vw, 54px)\` bade, akshar \`#8a35a8\`
- **\`footer\`**: andar \`30px 5vw 60px\` hawa, text beech mein
- **\`footer a\`**: andar \`14px 30px\` hawa, border \`2px solid #8a35a8\`, dono sire capsule jaise gol (\`99px\`), akshar \`#8a35a8\`, underline nahi, motai \`700\`
- **\`footer a:hover\`**: zameen \`#8a35a8\`, akshar \`#ffffff\`
- \`800px\` chaudai se: **\`main\`**: column \`1.6fr 1fr\`
- \`800px\` chaudai se: **\`.lead\`**: do row ooncha` }, html: `<header>Handmade</header>
<main>
  <article class="lead">
    <img src="photos/pencils.jpg" alt="">
    <h2>She draws maps of places that closed</h2>
    <p>A cinema, a school, a shop for buttons. Her maps are the only ones.</p>
  </article>
  <article>
    <img src="photos/paper.jpg" alt="">
    <h2>Paper from old shirts</h2>
    <p>Yours, maybe</p>
  </article>
  <article>
    <img src="photos/stationery.jpg" alt="">
    <h2>The last pen doctor</h2>
    <p>Come before noon</p>
  </article>
</main>
<footer>
  <a href="#go">All hands</a>
</footer>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f7f1fa;\\n  color: #371645;\\n  font: 17px/1.55 system-ui, sans-serif;\\n}\\nheader {\\n  padding: 26px 5vw;\\n  border-bottom: 5px solid #371645;\\n  text-align: center;\\n  font-size: 37px;\\n  font-weight: 700;\\n}\\nmain {\\n  display: grid;\\n  gap: 37px;\\n  padding: 34px 5vw;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  height: 232px;\\n  object-fit: cover;\\n}\\narticle h2 {\\n  margin: 14px 0 6px;\\n  font-size: 24px;\\n  line-height: 1.15;\\n}\\narticle p {\\n  margin: 0;\\n}\\n.lead img {\\n  height: 356px;\\n}\\n.lead h2 {\\n  font-size: clamp(32px, 7vw, 54px);\\n  color: #8a35a8;\\n}\\nfooter {\\n  padding: 30px 5vw 60px;\\n  text-align: center;\\n}\\nfooter a {\\n  padding: 14px 30px;\\n  border: 2px solid #8a35a8;\\n  border-radius: 99px;\\n  color: #8a35a8;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nfooter a:hover {\\n  background: #8a35a8;\\n  color: #ffffff;\\n}\\n@media (min-width: 800px) {\\n  main {\\n    grid-template-columns: 1.6fr 1fr;\\n  }\\n  .lead {\\n    grid-row: span 2;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #f7f1fa;
  color: #371645;
  font: 17px/1.55 system-ui, sans-serif;
}
header {
  padding: 26px 5vw;
  border-bottom: 5px solid #371645;
  text-align: center;
  font-size: 37px;
  font-weight: 700;
}
main {
  display: grid;
  gap: 37px;
  padding: 34px 5vw;
}
article img {
  display: block;
  width: 100%;
  height: 232px;
  object-fit: cover;
}
article h2 {
  margin: 14px 0 6px;
  font-size: 24px;
  line-height: 1.15;
}
article p {
  margin: 0;
}
.lead img {
  height: 356px;
}
.lead h2 {
  font-size: clamp(32px, 7vw, 54px);
  color: #8a35a8;
}
footer {
  padding: 30px 5vw 60px;
  text-align: center;
}
footer a {
  padding: 14px 30px;
  border: 2px solid #8a35a8;
  border-radius: 99px;
  color: #8a35a8;
  text-decoration: none;
  font-weight: 700;
}
footer a:hover {
  background: #8a35a8;
  color: #ffffff;
}
@media (min-width: 800px) {
  main {
    grid-template-columns: 1.6fr 1fr;
  }
  .lead {
    grid-row: span 2;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `padding`, `border-bottom`, `text-align`, `font-size`, `font-weight`, `display`, `gap`, `width`, `height`, `object-fit`, `line-height`, `border`, `border-radius`, `text-decoration`, `grid-template-columns`, `grid-row`' } } },
  ],
};
