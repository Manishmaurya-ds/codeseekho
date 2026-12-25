export default {
  id: 'css-site-glass',
  title: { en: 'Websites: panels of glass', hi: 'Websites: Kaanch ke panels' },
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
    { h: { en: 'Orbit: a glass dome hotel', hi: 'Orbit: kaanch ka hotel' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, letters \`white\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`.page\`**: a grid, \`18px\` between them, the content in the middle from top to bottom, at least \`100svh\` high, \`7vw\` air inside, padding and border count into the width, ground \`linear-gradient(140deg,rgb(76 29 149 / 65%),rgb(219 39 119 / 45%)),url(photos/stars.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 30%)\`, ground \`rgb(255 255 255 / 12%)\`, what lies behind it gets \`blur(12px)\`
- **\`main\`**: \`28px\` air inside, corners \`30px\`
- **\`h1\`**: outer distance \`10px 0\`, letters \`clamp(38px, 9vw, 74px)\` big, line height \`1.02\`
- **\`main a\`**: stands in the line but has width and height, \`14px 26px\` air inside, ends round like a pill (\`99px\`), ground \`white\`, letters \`#1e1b4b\`, no underline, weight \`700\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`190px\` (\`auto-fit\`), \`12px\` between them
- **\`article\`**: \`20px\` air inside, corners \`22px\`
- **\`article h2, article p\`**: no margin
- **\`article h2\`**: letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, akshar \`white\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`.page\`**: ek grid, beech mein \`18px\`, content upar-neeche se beech mein, kam se kam \`100svh\` ooncha, andar \`7vw\` hawa, padding aur border chaudai mein gine, zameen \`linear-gradient(140deg,rgb(76 29 149 / 65%),rgb(219 39 119 / 45%)),url(photos/stars.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 30%)\`, zameen \`rgb(255 255 255 / 12%)\`, peeche wali cheez par \`blur(12px)\`
- **\`main\`**: andar \`28px\` hawa, kone \`30px\`
- **\`h1\`**: bahar \`10px 0\` doori, akshar \`clamp(38px, 9vw, 74px)\` bade, line height \`1.02\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 26px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`white\`, akshar \`#1e1b4b\`, underline nahi, motai \`700\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`190px\` (\`auto-fit\`), beech mein \`12px\`
- **\`article\`**: andar \`20px\` hawa, kone \`22px\`
- **\`article h2, article p\`**: bina margin
- **\`article h2\`**: akshar \`20px\` bade` }, html: `<div class="page">
  <main>
    <b>Orbit</b>
    <h1>Sleep under the real sky</h1>
    <p>A glass dome in the desert, four beds, one telescope.</p>
    <a href="#go">Look for a free night</a>
  </main>
  <section>
    <article>
      <h2>18°</h2>
      <p>at night</p>
    </article>
    <article>
      <h2>4,000</h2>
      <p>stars without a lamp</p>
    </article>
    <article>
      <h2>1</h2>
      <p>fox, visits at two</p>
    </article>
  </section>
</div>`, starter: `body {

}
.page {

}
main, article {

}
main {

}
h1 {

}
main a {

}
section {

}
article {

}
article h2, article p {

}
article h2 {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  color: white;\\n  font: 17px/1.5 system-ui, sans-serif;\\n}\\n.page {\\n  display: grid;\\n  gap: 18px;\\n  align-content: center;\\n  min-height: 100svh;\\n  padding: 7vw;\\n  box-sizing: border-box;\\n  background: linear-gradient(140deg,rgb(76 29 149 / 65%),rgb(219 39 119 / 45%)),url(photos/stars.jpg) center / cover;\\n}\\nmain, article {\\n  border: 1px solid rgb(255 255 255 / 30%);\\n  background: rgb(255 255 255 / 12%);\\n  backdrop-filter: blur(12px);\\n}\\nmain {\\n  padding: 28px;\\n  border-radius: 30px;\\n}\\nh1 {\\n  margin: 10px 0;\\n  font-size: clamp(38px, 9vw, 74px);\\n  line-height: 1.02;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 26px;\\n  border-radius: 99px;\\n  background: white;\\n  color: #1e1b4b;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\\n  gap: 12px;\\n}\\narticle {\\n  padding: 20px;\\n  border-radius: 22px;\\n}\\narticle h2, article p {\\n  margin: 0;\\n}\\narticle h2 {\\n  font-size: 20px;\\n}");', solution: `body {
  margin: 0;
  color: white;
  font: 17px/1.5 system-ui, sans-serif;
}
.page {
  display: grid;
  gap: 18px;
  align-content: center;
  min-height: 100svh;
  padding: 7vw;
  box-sizing: border-box;
  background: linear-gradient(140deg,rgb(76 29 149 / 65%),rgb(219 39 119 / 45%)),url(photos/stars.jpg) center / cover;
}
main, article {
  border: 1px solid rgb(255 255 255 / 30%);
  background: rgb(255 255 255 / 12%);
  backdrop-filter: blur(12px);
}
main {
  padding: 28px;
  border-radius: 30px;
}
h1 {
  margin: 10px 0;
  font-size: clamp(38px, 9vw, 74px);
  line-height: 1.02;
}
main a {
  display: inline-block;
  padding: 14px 26px;
  border-radius: 99px;
  background: white;
  color: #1e1b4b;
  text-decoration: none;
  font-weight: 700;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
}
article {
  padding: 20px;
  border-radius: 22px;
}
article h2, article p {
  margin: 0;
}
article h2 {
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`' } } },
    { h: { en: 'Breathe: an app with forest sounds', hi: 'Breathe: jungle ki awaaz' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, letters \`white\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`.page\`**: a grid, \`19px\` between them, the content in the middle from top to bottom, at least \`100svh\` high, \`7vw\` air inside, padding and border count into the width, ground \`linear-gradient(145deg,rgb(6 78 59 / 70%),rgb(14 116 144 / 45%)),url(photos/forest.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 32%)\`, ground \`rgb(255 255 255 / 13%)\`, what lies behind it gets \`blur(13px)\`
- **\`main\`**: \`29px\` air inside, corners \`18px\`
- **\`h1\`**: outer distance \`10px 0\`, letters \`clamp(38px, 9vw, 75px)\` big, line height \`1.02\`
- **\`main a\`**: stands in the line but has width and height, \`14px 26px\` air inside, ends round like a pill (\`99px\`), ground \`white\`, letters \`#1e1b4b\`, no underline, weight \`700\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`190px\` (\`auto-fit\`), \`13px\` between them
- **\`article\`**: \`20px\` air inside, corners \`14px\`
- **\`article h2, article p\`**: no margin
- **\`article h2\`**: letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, akshar \`white\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`.page\`**: ek grid, beech mein \`19px\`, content upar-neeche se beech mein, kam se kam \`100svh\` ooncha, andar \`7vw\` hawa, padding aur border chaudai mein gine, zameen \`linear-gradient(145deg,rgb(6 78 59 / 70%),rgb(14 116 144 / 45%)),url(photos/forest.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 32%)\`, zameen \`rgb(255 255 255 / 13%)\`, peeche wali cheez par \`blur(13px)\`
- **\`main\`**: andar \`29px\` hawa, kone \`18px\`
- **\`h1\`**: bahar \`10px 0\` doori, akshar \`clamp(38px, 9vw, 75px)\` bade, line height \`1.02\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 26px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`white\`, akshar \`#1e1b4b\`, underline nahi, motai \`700\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`190px\` (\`auto-fit\`), beech mein \`13px\`
- **\`article\`**: andar \`20px\` hawa, kone \`14px\`
- **\`article h2, article p\`**: bina margin
- **\`article h2\`**: akshar \`20px\` bade` }, html: `<div class="page">
  <main>
    <b>Breathe</b>
    <h1>Ten minutes of forest</h1>
    <p>Sounds from one real place, recorded before sunrise.</p>
    <a href="#go">Press play</a>
  </main>
  <section>
    <article>
      <h2>Rain</h2>
      <p>on leaves, not on a roof</p>
    </article>
    <article>
      <h2>Birds</h2>
      <p>eleven kinds</p>
    </article>
    <article>
      <h2>Nobody</h2>
      <p>talks</p>
    </article>
  </section>
</div>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  color: white;\\n  font: 17px/1.5 'Trebuchet MS', sans-serif;\\n}\\n.page {\\n  display: grid;\\n  gap: 19px;\\n  align-content: center;\\n  min-height: 100svh;\\n  padding: 7vw;\\n  box-sizing: border-box;\\n  background: linear-gradient(145deg,rgb(6 78 59 / 70%),rgb(14 116 144 / 45%)),url(photos/forest.jpg) center / cover;\\n}\\nmain, article {\\n  border: 1px solid rgb(255 255 255 / 32%);\\n  background: rgb(255 255 255 / 13%);\\n  backdrop-filter: blur(13px);\\n}\\nmain {\\n  padding: 29px;\\n  border-radius: 18px;\\n}\\nh1 {\\n  margin: 10px 0;\\n  font-size: clamp(38px, 9vw, 75px);\\n  line-height: 1.02;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 26px;\\n  border-radius: 99px;\\n  background: white;\\n  color: #1e1b4b;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\\n  gap: 13px;\\n}\\narticle {\\n  padding: 20px;\\n  border-radius: 14px;\\n}\\narticle h2, article p {\\n  margin: 0;\\n}\\narticle h2 {\\n  font-size: 20px;\\n}");`, solution: `body {
  margin: 0;
  color: white;
  font: 17px/1.5 'Trebuchet MS', sans-serif;
}
.page {
  display: grid;
  gap: 19px;
  align-content: center;
  min-height: 100svh;
  padding: 7vw;
  box-sizing: border-box;
  background: linear-gradient(145deg,rgb(6 78 59 / 70%),rgb(14 116 144 / 45%)),url(photos/forest.jpg) center / cover;
}
main, article {
  border: 1px solid rgb(255 255 255 / 32%);
  background: rgb(255 255 255 / 13%);
  backdrop-filter: blur(13px);
}
main {
  padding: 29px;
  border-radius: 18px;
}
h1 {
  margin: 10px 0;
  font-size: clamp(38px, 9vw, 75px);
  line-height: 1.02;
}
main a {
  display: inline-block;
  padding: 14px 26px;
  border-radius: 99px;
  background: white;
  color: #1e1b4b;
  text-decoration: none;
  font-weight: 700;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 13px;
}
article {
  padding: 20px;
  border-radius: 14px;
}
article h2, article p {
  margin: 0;
}
article h2 {
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`' } } },
    { h: { en: 'Lumen: a smart house', hi: 'Lumen: smart ghar' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, letters \`white\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`.page\`**: a grid, \`20px\` between them, the content in the middle from top to bottom, at least \`100svh\` high, \`7vw\` air inside, padding and border count into the width, ground \`linear-gradient(150deg,rgb(30 27 75 / 70%),rgb(180 83 9 / 45%)),url(photos/villa.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 34%)\`, ground \`rgb(255 255 255 / 14%)\`, what lies behind it gets \`blur(14px)\`
- **\`main\`**: \`30px\` air inside, corners \`40px\`
- **\`h1\`**: outer distance \`10px 0\`, letters \`clamp(38px, 9vw, 76px)\` big, line height \`1.02\`
- **\`main a\`**: stands in the line but has width and height, \`14px 26px\` air inside, ends round like a pill (\`99px\`), ground \`white\`, letters \`#1e1b4b\`, no underline, weight \`700\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`190px\` (\`auto-fit\`), \`14px\` between them
- **\`article\`**: \`20px\` air inside, corners \`28px\`
- **\`article h2, article p\`**: no margin
- **\`article h2\`**: letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, akshar \`white\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`.page\`**: ek grid, beech mein \`20px\`, content upar-neeche se beech mein, kam se kam \`100svh\` ooncha, andar \`7vw\` hawa, padding aur border chaudai mein gine, zameen \`linear-gradient(150deg,rgb(30 27 75 / 70%),rgb(180 83 9 / 45%)),url(photos/villa.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 34%)\`, zameen \`rgb(255 255 255 / 14%)\`, peeche wali cheez par \`blur(14px)\`
- **\`main\`**: andar \`30px\` hawa, kone \`40px\`
- **\`h1\`**: bahar \`10px 0\` doori, akshar \`clamp(38px, 9vw, 76px)\` bade, line height \`1.02\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 26px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`white\`, akshar \`#1e1b4b\`, underline nahi, motai \`700\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`190px\` (\`auto-fit\`), beech mein \`14px\`
- **\`article\`**: andar \`20px\` hawa, kone \`28px\`
- **\`article h2, article p\`**: bina margin
- **\`article h2\`**: akshar \`20px\` bade` }, html: `<div class="page">
  <main>
    <b>Lumen</b>
    <h1>A house that turns itself off</h1>
    <p>It knows when you sleep, leave, or read, and does the rest.</p>
    <a href="#go">See how it works</a>
  </main>
  <section>
    <article>
      <h2>Light</h2>
      <p>follows the sun</p>
    </article>
    <article>
      <h2>Heat</h2>
      <p>only where you are</p>
    </article>
    <article>
      <h2>Quiet</h2>
      <p>after eleven</p>
    </article>
  </section>
</div>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  color: white;\\n  font: 17px/1.5 system-ui, sans-serif;\\n}\\n.page {\\n  display: grid;\\n  gap: 20px;\\n  align-content: center;\\n  min-height: 100svh;\\n  padding: 7vw;\\n  box-sizing: border-box;\\n  background: linear-gradient(150deg,rgb(30 27 75 / 70%),rgb(180 83 9 / 45%)),url(photos/villa.jpg) center / cover;\\n}\\nmain, article {\\n  border: 1px solid rgb(255 255 255 / 34%);\\n  background: rgb(255 255 255 / 14%);\\n  backdrop-filter: blur(14px);\\n}\\nmain {\\n  padding: 30px;\\n  border-radius: 40px;\\n}\\nh1 {\\n  margin: 10px 0;\\n  font-size: clamp(38px, 9vw, 76px);\\n  line-height: 1.02;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 26px;\\n  border-radius: 99px;\\n  background: white;\\n  color: #1e1b4b;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\\n  gap: 14px;\\n}\\narticle {\\n  padding: 20px;\\n  border-radius: 28px;\\n}\\narticle h2, article p {\\n  margin: 0;\\n}\\narticle h2 {\\n  font-size: 20px;\\n}");', solution: `body {
  margin: 0;
  color: white;
  font: 17px/1.5 system-ui, sans-serif;
}
.page {
  display: grid;
  gap: 20px;
  align-content: center;
  min-height: 100svh;
  padding: 7vw;
  box-sizing: border-box;
  background: linear-gradient(150deg,rgb(30 27 75 / 70%),rgb(180 83 9 / 45%)),url(photos/villa.jpg) center / cover;
}
main, article {
  border: 1px solid rgb(255 255 255 / 34%);
  background: rgb(255 255 255 / 14%);
  backdrop-filter: blur(14px);
}
main {
  padding: 30px;
  border-radius: 40px;
}
h1 {
  margin: 10px 0;
  font-size: clamp(38px, 9vw, 76px);
  line-height: 1.02;
}
main a {
  display: inline-block;
  padding: 14px 26px;
  border-radius: 99px;
  background: white;
  color: #1e1b4b;
  text-decoration: none;
  font-weight: 700;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 14px;
}
article {
  padding: 20px;
  border-radius: 28px;
}
article h2, article p {
  margin: 0;
}
article h2 {
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`' } } },
    { h: { en: 'Pulse: a city map', hi: 'Pulse: sheher ka map' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, letters \`white\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`.page\`**: a grid, \`21px\` between them, the content in the middle from top to bottom, at least \`100svh\` high, \`7vw\` air inside, padding and border count into the width, ground \`linear-gradient(155deg,rgb(15 23 42 / 70%),rgb(37 99 235 / 45%)),url(photos/city.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 36%)\`, ground \`rgb(255 255 255 / 15%)\`, what lies behind it gets \`blur(15px)\`
- **\`main\`**: \`31px\` air inside, corners \`10px\`
- **\`h1\`**: outer distance \`10px 0\`, letters \`clamp(38px, 9vw, 77px)\` big, line height \`1.02\`
- **\`main a\`**: stands in the line but has width and height, \`14px 26px\` air inside, ends round like a pill (\`99px\`), ground \`white\`, letters \`#1e1b4b\`, no underline, weight \`700\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`190px\` (\`auto-fit\`), \`15px\` between them
- **\`article\`**: \`20px\` air inside, corners \`8px\`
- **\`article h2, article p\`**: no margin
- **\`article h2\`**: letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, akshar \`white\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`.page\`**: ek grid, beech mein \`21px\`, content upar-neeche se beech mein, kam se kam \`100svh\` ooncha, andar \`7vw\` hawa, padding aur border chaudai mein gine, zameen \`linear-gradient(155deg,rgb(15 23 42 / 70%),rgb(37 99 235 / 45%)),url(photos/city.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 36%)\`, zameen \`rgb(255 255 255 / 15%)\`, peeche wali cheez par \`blur(15px)\`
- **\`main\`**: andar \`31px\` hawa, kone \`10px\`
- **\`h1\`**: bahar \`10px 0\` doori, akshar \`clamp(38px, 9vw, 77px)\` bade, line height \`1.02\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 26px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`white\`, akshar \`#1e1b4b\`, underline nahi, motai \`700\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`190px\` (\`auto-fit\`), beech mein \`15px\`
- **\`article\`**: andar \`20px\` hawa, kone \`8px\`
- **\`article h2, article p\`**: bina margin
- **\`article h2\`**: akshar \`20px\` bade` }, html: `<div class="page">
  <main>
    <b>Pulse</b>
    <h1>The city, right now</h1>
    <p>Buses, bridges, air and water on one map.</p>
    <a href="#go">Open the map</a>
  </main>
  <section>
    <article>
      <h2>42</h2>
      <p>is late by three minutes</p>
    </article>
    <article>
      <h2>Air</h2>
      <p>good until noon</p>
    </article>
    <article>
      <h2>Bridge</h2>
      <p>open at six</p>
    </article>
  </section>
</div>`, starter: `body {

}
.page {

}
main, article {

}
main {

}
h1 {

}
main a {

}
section {

}
article {

}
article h2, article p {

}
article h2 {

}`, test: `return sheet("body {\\n  margin: 0;\\n  color: white;\\n  font: 17px/1.5 'Trebuchet MS', sans-serif;\\n}\\n.page {\\n  display: grid;\\n  gap: 21px;\\n  align-content: center;\\n  min-height: 100svh;\\n  padding: 7vw;\\n  box-sizing: border-box;\\n  background: linear-gradient(155deg,rgb(15 23 42 / 70%),rgb(37 99 235 / 45%)),url(photos/city.jpg) center / cover;\\n}\\nmain, article {\\n  border: 1px solid rgb(255 255 255 / 36%);\\n  background: rgb(255 255 255 / 15%);\\n  backdrop-filter: blur(15px);\\n}\\nmain {\\n  padding: 31px;\\n  border-radius: 10px;\\n}\\nh1 {\\n  margin: 10px 0;\\n  font-size: clamp(38px, 9vw, 77px);\\n  line-height: 1.02;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 26px;\\n  border-radius: 99px;\\n  background: white;\\n  color: #1e1b4b;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\\n  gap: 15px;\\n}\\narticle {\\n  padding: 20px;\\n  border-radius: 8px;\\n}\\narticle h2, article p {\\n  margin: 0;\\n}\\narticle h2 {\\n  font-size: 20px;\\n}");`, solution: `body {
  margin: 0;
  color: white;
  font: 17px/1.5 'Trebuchet MS', sans-serif;
}
.page {
  display: grid;
  gap: 21px;
  align-content: center;
  min-height: 100svh;
  padding: 7vw;
  box-sizing: border-box;
  background: linear-gradient(155deg,rgb(15 23 42 / 70%),rgb(37 99 235 / 45%)),url(photos/city.jpg) center / cover;
}
main, article {
  border: 1px solid rgb(255 255 255 / 36%);
  background: rgb(255 255 255 / 15%);
  backdrop-filter: blur(15px);
}
main {
  padding: 31px;
  border-radius: 10px;
}
h1 {
  margin: 10px 0;
  font-size: clamp(38px, 9vw, 77px);
  line-height: 1.02;
}
main a {
  display: inline-block;
  padding: 14px 26px;
  border-radius: 99px;
  background: white;
  color: #1e1b4b;
  text-decoration: none;
  font-weight: 700;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 15px;
}
article {
  padding: 20px;
  border-radius: 8px;
}
article h2, article p {
  margin: 0;
}
article h2 {
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`' } } },
    { h: { en: 'Backstage: an app for bands', hi: 'Backstage: band ki app' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, letters \`white\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`.page\`**: a grid, \`22px\` between them, the content in the middle from top to bottom, at least \`100svh\` high, \`7vw\` air inside, padding and border count into the width, ground \`linear-gradient(160deg,rgb(76 29 149 / 65%),rgb(219 39 119 / 45%)),url(photos/guitar.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 38%)\`, ground \`rgb(255 255 255 / 16%)\`, what lies behind it gets \`blur(16px)\`
- **\`main\`**: \`32px\` air inside, corners \`30px\`
- **\`h1\`**: outer distance \`10px 0\`, letters \`clamp(38px, 9vw, 78px)\` big, line height \`1.02\`
- **\`main a\`**: stands in the line but has width and height, \`14px 26px\` air inside, ends round like a pill (\`99px\`), ground \`white\`, letters \`#1e1b4b\`, no underline, weight \`700\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`190px\` (\`auto-fit\`), \`16px\` between them
- **\`article\`**: \`20px\` air inside, corners \`22px\`
- **\`article h2, article p\`**: no margin
- **\`article h2\`**: letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, akshar \`white\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`.page\`**: ek grid, beech mein \`22px\`, content upar-neeche se beech mein, kam se kam \`100svh\` ooncha, andar \`7vw\` hawa, padding aur border chaudai mein gine, zameen \`linear-gradient(160deg,rgb(76 29 149 / 65%),rgb(219 39 119 / 45%)),url(photos/guitar.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 38%)\`, zameen \`rgb(255 255 255 / 16%)\`, peeche wali cheez par \`blur(16px)\`
- **\`main\`**: andar \`32px\` hawa, kone \`30px\`
- **\`h1\`**: bahar \`10px 0\` doori, akshar \`clamp(38px, 9vw, 78px)\` bade, line height \`1.02\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 26px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`white\`, akshar \`#1e1b4b\`, underline nahi, motai \`700\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`190px\` (\`auto-fit\`), beech mein \`16px\`
- **\`article\`**: andar \`20px\` hawa, kone \`22px\`
- **\`article h2, article p\`**: bina margin
- **\`article h2\`**: akshar \`20px\` bade` }, html: `<div class="page">
  <main>
    <b>Backstage</b>
    <h1>Your band, sorted</h1>
    <p>Dates, songs, who drives, who owes whom a pizza.</p>
    <a href="#go">Bring the band</a>
  </main>
  <section>
    <article>
      <h2>Songs</h2>
      <p>34, nine of them ready</p>
    </article>
    <article>
      <h2>Next</h2>
      <p>Friday, Red Room</p>
    </article>
    <article>
      <h2>Van</h2>
      <p>Omar drives</p>
    </article>
  </section>
</div>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  color: white;\\n  font: 17px/1.5 system-ui, sans-serif;\\n}\\n.page {\\n  display: grid;\\n  gap: 22px;\\n  align-content: center;\\n  min-height: 100svh;\\n  padding: 7vw;\\n  box-sizing: border-box;\\n  background: linear-gradient(160deg,rgb(76 29 149 / 65%),rgb(219 39 119 / 45%)),url(photos/guitar.jpg) center / cover;\\n}\\nmain, article {\\n  border: 1px solid rgb(255 255 255 / 38%);\\n  background: rgb(255 255 255 / 16%);\\n  backdrop-filter: blur(16px);\\n}\\nmain {\\n  padding: 32px;\\n  border-radius: 30px;\\n}\\nh1 {\\n  margin: 10px 0;\\n  font-size: clamp(38px, 9vw, 78px);\\n  line-height: 1.02;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 26px;\\n  border-radius: 99px;\\n  background: white;\\n  color: #1e1b4b;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\\n  gap: 16px;\\n}\\narticle {\\n  padding: 20px;\\n  border-radius: 22px;\\n}\\narticle h2, article p {\\n  margin: 0;\\n}\\narticle h2 {\\n  font-size: 20px;\\n}");', solution: `body {
  margin: 0;
  color: white;
  font: 17px/1.5 system-ui, sans-serif;
}
.page {
  display: grid;
  gap: 22px;
  align-content: center;
  min-height: 100svh;
  padding: 7vw;
  box-sizing: border-box;
  background: linear-gradient(160deg,rgb(76 29 149 / 65%),rgb(219 39 119 / 45%)),url(photos/guitar.jpg) center / cover;
}
main, article {
  border: 1px solid rgb(255 255 255 / 38%);
  background: rgb(255 255 255 / 16%);
  backdrop-filter: blur(16px);
}
main {
  padding: 32px;
  border-radius: 30px;
}
h1 {
  margin: 10px 0;
  font-size: clamp(38px, 9vw, 78px);
  line-height: 1.02;
}
main a {
  display: inline-block;
  padding: 14px 26px;
  border-radius: 99px;
  background: white;
  color: #1e1b4b;
  text-decoration: none;
  font-weight: 700;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 16px;
}
article {
  padding: 20px;
  border-radius: 22px;
}
article h2, article p {
  margin: 0;
}
article h2 {
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`' } } },
    { h: { en: 'Altitude: weather for mountains', hi: 'Altitude: pahadon ka mausam' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, letters \`white\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`.page\`**: a grid, \`23px\` between them, the content in the middle from top to bottom, at least \`100svh\` high, \`7vw\` air inside, padding and border count into the width, ground \`linear-gradient(165deg,rgb(6 78 59 / 70%),rgb(14 116 144 / 45%)),url(photos/peaks.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 40%)\`, ground \`rgb(255 255 255 / 17%)\`, what lies behind it gets \`blur(17px)\`
- **\`main\`**: \`33px\` air inside, corners \`18px\`
- **\`h1\`**: outer distance \`10px 0\`, letters \`clamp(38px, 9vw, 79px)\` big, line height \`1.02\`
- **\`main a\`**: stands in the line but has width and height, \`14px 26px\` air inside, ends round like a pill (\`99px\`), ground \`white\`, letters \`#1e1b4b\`, no underline, weight \`700\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`190px\` (\`auto-fit\`), \`17px\` between them
- **\`article\`**: \`20px\` air inside, corners \`14px\`
- **\`article h2, article p\`**: no margin
- **\`article h2\`**: letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, akshar \`white\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`.page\`**: ek grid, beech mein \`23px\`, content upar-neeche se beech mein, kam se kam \`100svh\` ooncha, andar \`7vw\` hawa, padding aur border chaudai mein gine, zameen \`linear-gradient(165deg,rgb(6 78 59 / 70%),rgb(14 116 144 / 45%)),url(photos/peaks.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 40%)\`, zameen \`rgb(255 255 255 / 17%)\`, peeche wali cheez par \`blur(17px)\`
- **\`main\`**: andar \`33px\` hawa, kone \`18px\`
- **\`h1\`**: bahar \`10px 0\` doori, akshar \`clamp(38px, 9vw, 79px)\` bade, line height \`1.02\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 26px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`white\`, akshar \`#1e1b4b\`, underline nahi, motai \`700\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`190px\` (\`auto-fit\`), beech mein \`17px\`
- **\`article\`**: andar \`20px\` hawa, kone \`14px\`
- **\`article h2, article p\`**: bina margin
- **\`article h2\`**: akshar \`20px\` bade` }, html: `<div class="page">
  <main>
    <b>Altitude</b>
    <h1>Know before you climb</h1>
    <p>Weather for each hour and each hundred metres.</p>
    <a href="#go">Check a mountain</a>
  </main>
  <section>
    <article>
      <h2>06:00</h2>
      <p>clear, minus four</p>
    </article>
    <article>
      <h2>11:00</h2>
      <p>clouds from the west</p>
    </article>
    <article>
      <h2>14:00</h2>
      <p>be down by now</p>
    </article>
  </section>
</div>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  color: white;\\n  font: 17px/1.5 'Trebuchet MS', sans-serif;\\n}\\n.page {\\n  display: grid;\\n  gap: 23px;\\n  align-content: center;\\n  min-height: 100svh;\\n  padding: 7vw;\\n  box-sizing: border-box;\\n  background: linear-gradient(165deg,rgb(6 78 59 / 70%),rgb(14 116 144 / 45%)),url(photos/peaks.jpg) center / cover;\\n}\\nmain, article {\\n  border: 1px solid rgb(255 255 255 / 40%);\\n  background: rgb(255 255 255 / 17%);\\n  backdrop-filter: blur(17px);\\n}\\nmain {\\n  padding: 33px;\\n  border-radius: 18px;\\n}\\nh1 {\\n  margin: 10px 0;\\n  font-size: clamp(38px, 9vw, 79px);\\n  line-height: 1.02;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 26px;\\n  border-radius: 99px;\\n  background: white;\\n  color: #1e1b4b;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\\n  gap: 17px;\\n}\\narticle {\\n  padding: 20px;\\n  border-radius: 14px;\\n}\\narticle h2, article p {\\n  margin: 0;\\n}\\narticle h2 {\\n  font-size: 20px;\\n}");`, solution: `body {
  margin: 0;
  color: white;
  font: 17px/1.5 'Trebuchet MS', sans-serif;
}
.page {
  display: grid;
  gap: 23px;
  align-content: center;
  min-height: 100svh;
  padding: 7vw;
  box-sizing: border-box;
  background: linear-gradient(165deg,rgb(6 78 59 / 70%),rgb(14 116 144 / 45%)),url(photos/peaks.jpg) center / cover;
}
main, article {
  border: 1px solid rgb(255 255 255 / 40%);
  background: rgb(255 255 255 / 17%);
  backdrop-filter: blur(17px);
}
main {
  padding: 33px;
  border-radius: 18px;
}
h1 {
  margin: 10px 0;
  font-size: clamp(38px, 9vw, 79px);
  line-height: 1.02;
}
main a {
  display: inline-block;
  padding: 14px 26px;
  border-radius: 99px;
  background: white;
  color: #1e1b4b;
  text-decoration: none;
  font-weight: 700;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 17px;
}
article {
  padding: 20px;
  border-radius: 14px;
}
article h2, article p {
  margin: 0;
}
article h2 {
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`' } } },
    { h: { en: 'Second: a calm clock app', hi: 'Second: shaant ghadi app' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, letters \`white\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`.page\`**: a grid, \`24px\` between them, the content in the middle from top to bottom, at least \`100svh\` high, \`7vw\` air inside, padding and border count into the width, ground \`linear-gradient(170deg,rgb(30 27 75 / 70%),rgb(180 83 9 / 45%)),url(photos/watch.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 42%)\`, ground \`rgb(255 255 255 / 18%)\`, what lies behind it gets \`blur(18px)\`
- **\`main\`**: \`34px\` air inside, corners \`40px\`
- **\`h1\`**: outer distance \`10px 0\`, letters \`clamp(38px, 9vw, 80px)\` big, line height \`1.02\`
- **\`main a\`**: stands in the line but has width and height, \`14px 26px\` air inside, ends round like a pill (\`99px\`), ground \`white\`, letters \`#1e1b4b\`, no underline, weight \`700\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`190px\` (\`auto-fit\`), \`18px\` between them
- **\`article\`**: \`20px\` air inside, corners \`28px\`
- **\`article h2, article p\`**: no margin
- **\`article h2\`**: letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, akshar \`white\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`.page\`**: ek grid, beech mein \`24px\`, content upar-neeche se beech mein, kam se kam \`100svh\` ooncha, andar \`7vw\` hawa, padding aur border chaudai mein gine, zameen \`linear-gradient(170deg,rgb(30 27 75 / 70%),rgb(180 83 9 / 45%)),url(photos/watch.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 42%)\`, zameen \`rgb(255 255 255 / 18%)\`, peeche wali cheez par \`blur(18px)\`
- **\`main\`**: andar \`34px\` hawa, kone \`40px\`
- **\`h1\`**: bahar \`10px 0\` doori, akshar \`clamp(38px, 9vw, 80px)\` bade, line height \`1.02\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 26px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`white\`, akshar \`#1e1b4b\`, underline nahi, motai \`700\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`190px\` (\`auto-fit\`), beech mein \`18px\`
- **\`article\`**: andar \`20px\` hawa, kone \`28px\`
- **\`article h2, article p\`**: bina margin
- **\`article h2\`**: akshar \`20px\` bade` }, html: `<div class="page">
  <main>
    <b>Second</b>
    <h1>Time, but calm</h1>
    <p>One hand, one circle, no numbers that shout.</p>
    <a href="#go">See the watch</a>
  </main>
  <section>
    <article>
      <h2>One hand</h2>
      <p>shows the hour</p>
    </article>
    <article>
      <h2>Colour</h2>
      <p>shows the light outside</p>
    </article>
    <article>
      <h2>Nothing</h2>
      <p>rings</p>
    </article>
  </section>
</div>`, starter: `body {

}
.page {

}
main, article {

}
main {

}
h1 {

}
main a {

}
section {

}
article {

}
article h2, article p {

}
article h2 {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  color: white;\\n  font: 17px/1.5 system-ui, sans-serif;\\n}\\n.page {\\n  display: grid;\\n  gap: 24px;\\n  align-content: center;\\n  min-height: 100svh;\\n  padding: 7vw;\\n  box-sizing: border-box;\\n  background: linear-gradient(170deg,rgb(30 27 75 / 70%),rgb(180 83 9 / 45%)),url(photos/watch.jpg) center / cover;\\n}\\nmain, article {\\n  border: 1px solid rgb(255 255 255 / 42%);\\n  background: rgb(255 255 255 / 18%);\\n  backdrop-filter: blur(18px);\\n}\\nmain {\\n  padding: 34px;\\n  border-radius: 40px;\\n}\\nh1 {\\n  margin: 10px 0;\\n  font-size: clamp(38px, 9vw, 80px);\\n  line-height: 1.02;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 26px;\\n  border-radius: 99px;\\n  background: white;\\n  color: #1e1b4b;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\\n  gap: 18px;\\n}\\narticle {\\n  padding: 20px;\\n  border-radius: 28px;\\n}\\narticle h2, article p {\\n  margin: 0;\\n}\\narticle h2 {\\n  font-size: 20px;\\n}");', solution: `body {
  margin: 0;
  color: white;
  font: 17px/1.5 system-ui, sans-serif;
}
.page {
  display: grid;
  gap: 24px;
  align-content: center;
  min-height: 100svh;
  padding: 7vw;
  box-sizing: border-box;
  background: linear-gradient(170deg,rgb(30 27 75 / 70%),rgb(180 83 9 / 45%)),url(photos/watch.jpg) center / cover;
}
main, article {
  border: 1px solid rgb(255 255 255 / 42%);
  background: rgb(255 255 255 / 18%);
  backdrop-filter: blur(18px);
}
main {
  padding: 34px;
  border-radius: 40px;
}
h1 {
  margin: 10px 0;
  font-size: clamp(38px, 9vw, 80px);
  line-height: 1.02;
}
main a {
  display: inline-block;
  padding: 14px 26px;
  border-radius: 99px;
  background: white;
  color: #1e1b4b;
  text-decoration: none;
  font-weight: 700;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 18px;
}
article {
  padding: 20px;
  border-radius: 28px;
}
article h2, article p {
  margin: 0;
}
article h2 {
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`' } } },
    { h: { en: 'Outside: a space show', hi: 'Outside: space show' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, letters \`white\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`.page\`**: a grid, \`25px\` between them, the content in the middle from top to bottom, at least \`100svh\` high, \`7vw\` air inside, padding and border count into the width, ground \`linear-gradient(175deg,rgb(15 23 42 / 70%),rgb(37 99 235 / 45%)),url(photos/spacewalk.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 44%)\`, ground \`rgb(255 255 255 / 19%)\`, what lies behind it gets \`blur(19px)\`
- **\`main\`**: \`35px\` air inside, corners \`10px\`
- **\`h1\`**: outer distance \`10px 0\`, letters \`clamp(38px, 9vw, 81px)\` big, line height \`1.02\`
- **\`main a\`**: stands in the line but has width and height, \`14px 26px\` air inside, ends round like a pill (\`99px\`), ground \`white\`, letters \`#1e1b4b\`, no underline, weight \`700\`
- **\`section\`**: a grid, as many equal columns as fit, each at least \`190px\` (\`auto-fit\`), \`19px\` between them
- **\`article\`**: \`20px\` air inside, corners \`8px\`
- **\`article h2, article p\`**: no margin
- **\`article h2\`**: letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, akshar \`white\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`.page\`**: ek grid, beech mein \`25px\`, content upar-neeche se beech mein, kam se kam \`100svh\` ooncha, andar \`7vw\` hawa, padding aur border chaudai mein gine, zameen \`linear-gradient(175deg,rgb(15 23 42 / 70%),rgb(37 99 235 / 45%)),url(photos/spacewalk.jpg) center / cover\`
- **\`main, article\`**: border \`1px solid rgb(255 255 255 / 44%)\`, zameen \`rgb(255 255 255 / 19%)\`, peeche wali cheez par \`blur(19px)\`
- **\`main\`**: andar \`35px\` hawa, kone \`10px\`
- **\`h1\`**: bahar \`10px 0\` doori, akshar \`clamp(38px, 9vw, 81px)\` bade, line height \`1.02\`
- **\`main a\`**: line mein khada, par chaudai-oonchai ke saath, andar \`14px 26px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`white\`, akshar \`#1e1b4b\`, underline nahi, motai \`700\`
- **\`section\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`190px\` (\`auto-fit\`), beech mein \`19px\`
- **\`article\`**: andar \`20px\` hawa, kone \`8px\`
- **\`article h2, article p\`**: bina margin
- **\`article h2\`**: akshar \`20px\` bade` }, html: `<div class="page">
  <main>
    <b>Outside</b>
    <h1>Join a walk in space</h1>
    <p>You sit on your sofa with a headset. They float. You hear them breathe.</p>
    <a href="#go">Take a seat</a>
  </main>
  <section>
    <article>
      <h2>Live</h2>
      <p>twice a month</p>
    </article>
    <article>
      <h2>400 km</h2>
      <p>above you</p>
    </article>
    <article>
      <h2>6 h</h2>
      <p>if you stay</p>
    </article>
  </section>
</div>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  color: white;\\n  font: 17px/1.5 'Trebuchet MS', sans-serif;\\n}\\n.page {\\n  display: grid;\\n  gap: 25px;\\n  align-content: center;\\n  min-height: 100svh;\\n  padding: 7vw;\\n  box-sizing: border-box;\\n  background: linear-gradient(175deg,rgb(15 23 42 / 70%),rgb(37 99 235 / 45%)),url(photos/spacewalk.jpg) center / cover;\\n}\\nmain, article {\\n  border: 1px solid rgb(255 255 255 / 44%);\\n  background: rgb(255 255 255 / 19%);\\n  backdrop-filter: blur(19px);\\n}\\nmain {\\n  padding: 35px;\\n  border-radius: 10px;\\n}\\nh1 {\\n  margin: 10px 0;\\n  font-size: clamp(38px, 9vw, 81px);\\n  line-height: 1.02;\\n}\\nmain a {\\n  display: inline-block;\\n  padding: 14px 26px;\\n  border-radius: 99px;\\n  background: white;\\n  color: #1e1b4b;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\nsection {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));\\n  gap: 19px;\\n}\\narticle {\\n  padding: 20px;\\n  border-radius: 8px;\\n}\\narticle h2, article p {\\n  margin: 0;\\n}\\narticle h2 {\\n  font-size: 20px;\\n}");`, solution: `body {
  margin: 0;
  color: white;
  font: 17px/1.5 'Trebuchet MS', sans-serif;
}
.page {
  display: grid;
  gap: 25px;
  align-content: center;
  min-height: 100svh;
  padding: 7vw;
  box-sizing: border-box;
  background: linear-gradient(175deg,rgb(15 23 42 / 70%),rgb(37 99 235 / 45%)),url(photos/spacewalk.jpg) center / cover;
}
main, article {
  border: 1px solid rgb(255 255 255 / 44%);
  background: rgb(255 255 255 / 19%);
  backdrop-filter: blur(19px);
}
main {
  padding: 35px;
  border-radius: 10px;
}
h1 {
  margin: 10px 0;
  font-size: clamp(38px, 9vw, 81px);
  line-height: 1.02;
}
main a {
  display: inline-block;
  padding: 14px 26px;
  border-radius: 99px;
  background: white;
  color: #1e1b4b;
  text-decoration: none;
  font-weight: 700;
}
section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 19px;
}
article {
  padding: 20px;
  border-radius: 8px;
}
article h2, article p {
  margin: 0;
}
article h2 {
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `color`, `font`, `display`, `gap`, `align-content`, `min-height`, `padding`, `box-sizing`, `background`, `border`, `backdrop-filter`, `border-radius`, `font-size`, `line-height`, `text-decoration`, `font-weight`, `grid-template-columns`' } } },
  ],
};
