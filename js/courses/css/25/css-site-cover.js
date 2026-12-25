export default {
  id: 'css-site-cover',
  title: { en: 'Websites: one photo, full screen', hi: 'Websites: Ek photo, poori screen' },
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
    { h: { en: 'House Tidewater: a small hotel', hi: 'House Tidewater: chhota hotel' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef7fb\`, letters \`#0b3954\`, font \`18px/1.55 Georgia, serif\`
- **\`.hero\`**: a grid, the content in the middle from top to bottom, \`14px\` between them, at least \`84svh\` high, \`7vw 7vw 90px\` air inside, padding and border count into the width, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/villa.jpg) center / cover\`
- **\`.hero h1\`**: no margin, at most \`12ch\` wide, letters \`clamp(44px, 11vw, 100px)\` big, line height \`0.98\`, weight \`400\`
- **\`.hero p\`**: no margin, at most \`34ch\` wide, letters \`20px\` big
- **\`main\`**: a grid, as many equal columns as fit, each at least \`230px\` (\`auto-fit\`), \`18px\` between them, \`-40px\` distance above, \`0 6vw 60px\` air inside
- **\`article\`**: \`26px\` air inside, corners \`18px\`, ground \`#eef7fb\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: no margin, letters \`#0f7ea8\`, letters \`22px\` big
- **\`article p\`**: outer distance \`8px 0 0\`
- **\`footer\`**: \`40px 7vw\` air inside, ground \`#0f7ea8\`, letters \`#ffffff\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`18px/1.55 Georgia, serif\`
- **\`.hero\`**: ek grid, content upar-neeche se beech mein, beech mein \`14px\`, kam se kam \`84svh\` ooncha, andar \`7vw 7vw 90px\` hawa, padding aur border chaudai mein gine, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/villa.jpg) center / cover\`
- **\`.hero h1\`**: bina margin, zyada se zyada \`12ch\` chauda, akshar \`clamp(44px, 11vw, 100px)\` bade, line height \`0.98\`, motai \`400\`
- **\`.hero p\`**: bina margin, zyada se zyada \`34ch\` chauda, akshar \`20px\` bade
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`230px\` (\`auto-fit\`), beech mein \`18px\`, upar \`-40px\` doori, andar \`0 6vw 60px\` hawa
- **\`article\`**: andar \`26px\` hawa, kone \`18px\`, zameen \`#eef7fb\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: bina margin, akshar \`#0f7ea8\`, akshar \`22px\` bade
- **\`article p\`**: bahar \`8px 0 0\` doori
- **\`footer\`**: andar \`40px 7vw\` hawa, zameen \`#0f7ea8\`, akshar \`#ffffff\`, akshar \`22px\` bade` }, html: `<section class="hero">
  <b>House Tidewater</b>
  <h1>The last house before the lighthouse</h1>
  <p>Eleven rooms, one long table, and a beach that nobody has found yet.</p>
</section>
<main>
  <article>
    <h2>Rooms</h2>
    <p>all with sea, two with a bathtub</p>
  </article>
  <article>
    <h2>Kitchen</h2>
    <p>fish until ten, stories until late</p>
  </article>
  <article>
    <h2>Way</h2>
    <p>forty minutes from the airport by boat</p>
  </article>
</main>
<footer>Write to us, we answer in the evening.</footer>`, starter: `body {

}
.hero {

}
.hero h1 {

}
.hero p {

}
main {

}
article {

}
article h2 {

}
article p {

}
footer {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 18px/1.55 Georgia, serif;\\n}\\n.hero {\\n  display: grid;\\n  align-content: center;\\n  gap: 14px;\\n  min-height: 84svh;\\n  padding: 7vw 7vw 90px;\\n  box-sizing: border-box;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/villa.jpg) center / cover;\\n}\\n.hero h1 {\\n  margin: 0;\\n  max-width: 12ch;\\n  font-size: clamp(44px, 11vw, 100px);\\n  line-height: 0.98;\\n  font-weight: 400;\\n}\\n.hero p {\\n  margin: 0;\\n  max-width: 34ch;\\n  font-size: 20px;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\\n  gap: 18px;\\n  margin-top: -40px;\\n  padding: 0 6vw 60px;\\n}\\narticle {\\n  padding: 26px;\\n  border-radius: 18px;\\n  background: #eef7fb;\\n  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);\\n}\\narticle h2 {\\n  margin: 0;\\n  color: #0f7ea8;\\n  font-size: 22px;\\n}\\narticle p {\\n  margin: 8px 0 0;\\n}\\nfooter {\\n  padding: 40px 7vw;\\n  background: #0f7ea8;\\n  color: #ffffff;\\n  font-size: 22px;\\n}");', solution: `body {
  margin: 0;
  background: #eef7fb;
  color: #0b3954;
  font: 18px/1.55 Georgia, serif;
}
.hero {
  display: grid;
  align-content: center;
  gap: 14px;
  min-height: 84svh;
  padding: 7vw 7vw 90px;
  box-sizing: border-box;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/villa.jpg) center / cover;
}
.hero h1 {
  margin: 0;
  max-width: 12ch;
  font-size: clamp(44px, 11vw, 100px);
  line-height: 0.98;
  font-weight: 400;
}
.hero p {
  margin: 0;
  max-width: 34ch;
  font-size: 20px;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 18px;
  margin-top: -40px;
  padding: 0 6vw 60px;
}
article {
  padding: 26px;
  border-radius: 18px;
  background: #eef7fb;
  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);
}
article h2 {
  margin: 0;
  color: #0f7ea8;
  font-size: 22px;
}
article p {
  margin: 8px 0 0;
}
footer {
  padding: 40px 7vw;
  background: #0f7ea8;
  color: #ffffff;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`' } } },
    { h: { en: 'Two Passes: a mountain trek', hi: 'Two Passes: pahadi trek' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f1f5ec\`, letters \`#1f3324\`, font \`18px/1.55 Verdana, sans-serif\`
- **\`.hero\`**: a grid, the content at the bottom, \`14px\` between them, at least \`88svh\` high, \`7vw 7vw 92px\` air inside, padding and border count into the width, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/peaks.jpg) center / cover\`
- **\`.hero h1\`**: no margin, at most \`12ch\` wide, letters \`clamp(44px, 11vw, 103px)\` big, line height \`0.98\`, weight \`800\`
- **\`.hero p\`**: no margin, at most \`34ch\` wide, letters \`20px\` big
- **\`main\`**: a grid, as many equal columns as fit, each at least \`230px\` (\`auto-fit\`), \`19px\` between them, \`-42px\` distance above, \`0 6vw 60px\` air inside
- **\`article\`**: \`26px\` air inside, corners \`4px\`, ground \`#f1f5ec\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: no margin, letters \`#3c7a45\`, letters \`22px\` big
- **\`article p\`**: outer distance \`8px 0 0\`
- **\`footer\`**: \`40px 7vw\` air inside, ground \`#3c7a45\`, letters \`#ffffff\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f1f5ec\`, akshar \`#1f3324\`, font \`18px/1.55 Verdana, sans-serif\`
- **\`.hero\`**: ek grid, content neeche, beech mein \`14px\`, kam se kam \`88svh\` ooncha, andar \`7vw 7vw 92px\` hawa, padding aur border chaudai mein gine, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/peaks.jpg) center / cover\`
- **\`.hero h1\`**: bina margin, zyada se zyada \`12ch\` chauda, akshar \`clamp(44px, 11vw, 103px)\` bade, line height \`0.98\`, motai \`800\`
- **\`.hero p\`**: bina margin, zyada se zyada \`34ch\` chauda, akshar \`20px\` bade
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`230px\` (\`auto-fit\`), beech mein \`19px\`, upar \`-42px\` doori, andar \`0 6vw 60px\` hawa
- **\`article\`**: andar \`26px\` hawa, kone \`4px\`, zameen \`#f1f5ec\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: bina margin, akshar \`#3c7a45\`, akshar \`22px\` bade
- **\`article p\`**: bahar \`8px 0 0\` doori
- **\`footer\`**: andar \`40px 7vw\` hawa, zameen \`#3c7a45\`, akshar \`#ffffff\`, akshar \`22px\` bade` }, html: `<section class="hero">
  <b>Two Passes</b>
  <h1>Seven days, one pair of boots</h1>
  <p>A walk through the valleys that have no road yet.</p>
</section>
<main>
  <article>
    <h2>Nights</h2>
    <p>five in houses, one in a tent</p>
  </article>
  <article>
    <h2>Weight</h2>
    <p>your bag travels by mule</p>
  </article>
  <article>
    <h2>Food</h2>
    <p>more than you can eat</p>
  </article>
</main>
<footer>Next group: 9 October, three places left.</footer>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f1f5ec;\\n  color: #1f3324;\\n  font: 18px/1.55 Verdana, sans-serif;\\n}\\n.hero {\\n  display: grid;\\n  align-content: end;\\n  gap: 14px;\\n  min-height: 88svh;\\n  padding: 7vw 7vw 92px;\\n  box-sizing: border-box;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/peaks.jpg) center / cover;\\n}\\n.hero h1 {\\n  margin: 0;\\n  max-width: 12ch;\\n  font-size: clamp(44px, 11vw, 103px);\\n  line-height: 0.98;\\n  font-weight: 800;\\n}\\n.hero p {\\n  margin: 0;\\n  max-width: 34ch;\\n  font-size: 20px;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\\n  gap: 19px;\\n  margin-top: -42px;\\n  padding: 0 6vw 60px;\\n}\\narticle {\\n  padding: 26px;\\n  border-radius: 4px;\\n  background: #f1f5ec;\\n  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);\\n}\\narticle h2 {\\n  margin: 0;\\n  color: #3c7a45;\\n  font-size: 22px;\\n}\\narticle p {\\n  margin: 8px 0 0;\\n}\\nfooter {\\n  padding: 40px 7vw;\\n  background: #3c7a45;\\n  color: #ffffff;\\n  font-size: 22px;\\n}");', solution: `body {
  margin: 0;
  background: #f1f5ec;
  color: #1f3324;
  font: 18px/1.55 Verdana, sans-serif;
}
.hero {
  display: grid;
  align-content: end;
  gap: 14px;
  min-height: 88svh;
  padding: 7vw 7vw 92px;
  box-sizing: border-box;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/peaks.jpg) center / cover;
}
.hero h1 {
  margin: 0;
  max-width: 12ch;
  font-size: clamp(44px, 11vw, 103px);
  line-height: 0.98;
  font-weight: 800;
}
.hero p {
  margin: 0;
  max-width: 34ch;
  font-size: 20px;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 19px;
  margin-top: -42px;
  padding: 0 6vw 60px;
}
article {
  padding: 26px;
  border-radius: 4px;
  background: #f1f5ec;
  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);
}
article h2 {
  margin: 0;
  color: #3c7a45;
  font-size: 22px;
}
article p {
  margin: 8px 0 0;
}
footer {
  padding: 40px 7vw;
  background: #3c7a45;
  color: #ffffff;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`' } } },
    { h: { en: 'City on Foot: walks in the city', hi: 'City on Foot: sheher ki sair' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#ffffff\`, letters \`#111111\`, font \`18px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`.hero\`**: a grid, the content in the middle from top to bottom, \`14px\` between them, at least \`92svh\` high, \`7vw 7vw 94px\` air inside, padding and border count into the width, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/city.jpg) center / cover\`
- **\`.hero h1\`**: no margin, at most \`12ch\` wide, letters \`clamp(44px, 11vw, 106px)\` big, line height \`0.98\`, weight \`400\`
- **\`.hero p\`**: no margin, at most \`34ch\` wide, letters \`20px\` big
- **\`main\`**: a grid, as many equal columns as fit, each at least \`230px\` (\`auto-fit\`), \`20px\` between them, \`-44px\` distance above, \`0 6vw 60px\` air inside
- **\`article\`**: \`26px\` air inside, corners \`26px\`, ground \`#ffffff\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: no margin, letters \`#d7261b\`, letters \`22px\` big
- **\`article p\`**: outer distance \`8px 0 0\`
- **\`footer\`**: \`40px 7vw\` air inside, ground \`#d7261b\`, letters \`#ffffff\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#ffffff\`, akshar \`#111111\`, font \`18px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`.hero\`**: ek grid, content upar-neeche se beech mein, beech mein \`14px\`, kam se kam \`92svh\` ooncha, andar \`7vw 7vw 94px\` hawa, padding aur border chaudai mein gine, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/city.jpg) center / cover\`
- **\`.hero h1\`**: bina margin, zyada se zyada \`12ch\` chauda, akshar \`clamp(44px, 11vw, 106px)\` bade, line height \`0.98\`, motai \`400\`
- **\`.hero p\`**: bina margin, zyada se zyada \`34ch\` chauda, akshar \`20px\` bade
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`230px\` (\`auto-fit\`), beech mein \`20px\`, upar \`-44px\` doori, andar \`0 6vw 60px\` hawa
- **\`article\`**: andar \`26px\` hawa, kone \`26px\`, zameen \`#ffffff\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: bina margin, akshar \`#d7261b\`, akshar \`22px\` bade
- **\`article p\`**: bahar \`8px 0 0\` doori
- **\`footer\`**: andar \`40px 7vw\` hawa, zameen \`#d7261b\`, akshar \`#ffffff\`, akshar \`22px\` bade` }, html: `<section class="hero">
  <b>City on Foot</b>
  <h1>Look up more often</h1>
  <p>Walks for people who think they know this city.</p>
</section>
<main>
  <article>
    <h2>Roofs</h2>
    <p>who lives above the shops</p>
  </article>
  <article>
    <h2>Signs</h2>
    <p>letters painted by one family</p>
  </article>
  <article>
    <h2>Trees</h2>
    <p>older than the station</p>
  </article>
</main>
<footer>Every Sunday at eight, at the old post office.</footer>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #ffffff;\\n  color: #111111;\\n  font: 18px/1.55 'Palatino Linotype', Palatino, serif;\\n}\\n.hero {\\n  display: grid;\\n  align-content: center;\\n  gap: 14px;\\n  min-height: 92svh;\\n  padding: 7vw 7vw 94px;\\n  box-sizing: border-box;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/city.jpg) center / cover;\\n}\\n.hero h1 {\\n  margin: 0;\\n  max-width: 12ch;\\n  font-size: clamp(44px, 11vw, 106px);\\n  line-height: 0.98;\\n  font-weight: 400;\\n}\\n.hero p {\\n  margin: 0;\\n  max-width: 34ch;\\n  font-size: 20px;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\\n  gap: 20px;\\n  margin-top: -44px;\\n  padding: 0 6vw 60px;\\n}\\narticle {\\n  padding: 26px;\\n  border-radius: 26px;\\n  background: #ffffff;\\n  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);\\n}\\narticle h2 {\\n  margin: 0;\\n  color: #d7261b;\\n  font-size: 22px;\\n}\\narticle p {\\n  margin: 8px 0 0;\\n}\\nfooter {\\n  padding: 40px 7vw;\\n  background: #d7261b;\\n  color: #ffffff;\\n  font-size: 22px;\\n}");`, solution: `body {
  margin: 0;
  background: #ffffff;
  color: #111111;
  font: 18px/1.55 'Palatino Linotype', Palatino, serif;
}
.hero {
  display: grid;
  align-content: center;
  gap: 14px;
  min-height: 92svh;
  padding: 7vw 7vw 94px;
  box-sizing: border-box;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/city.jpg) center / cover;
}
.hero h1 {
  margin: 0;
  max-width: 12ch;
  font-size: clamp(44px, 11vw, 106px);
  line-height: 0.98;
  font-weight: 400;
}
.hero p {
  margin: 0;
  max-width: 34ch;
  font-size: 20px;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 20px;
  margin-top: -44px;
  padding: 0 6vw 60px;
}
article {
  padding: 26px;
  border-radius: 26px;
  background: #ffffff;
  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);
}
article h2 {
  margin: 0;
  color: #d7261b;
  font-size: 22px;
}
article p {
  margin: 8px 0 0;
}
footer {
  padding: 40px 7vw;
  background: #d7261b;
  color: #ffffff;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`' } } },
    { h: { en: 'Dark Valley: star watching', hi: 'Dark Valley: taare dekhna' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0f1230\`, letters \`#e9ebff\`, font \`18px/1.55 'Trebuchet MS', sans-serif\`
- **\`.hero\`**: a grid, the content at the bottom, \`14px\` between them, at least \`96svh\` high, \`7vw 7vw 96px\` air inside, padding and border count into the width, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/stars.jpg) center / cover\`
- **\`.hero h1\`**: no margin, at most \`12ch\` wide, letters \`clamp(44px, 11vw, 109px)\` big, line height \`0.98\`, weight \`800\`
- **\`.hero p\`**: no margin, at most \`34ch\` wide, letters \`20px\` big
- **\`main\`**: a grid, as many equal columns as fit, each at least \`230px\` (\`auto-fit\`), \`21px\` between them, \`-46px\` distance above, \`0 6vw 60px\` air inside
- **\`article\`**: \`26px\` air inside, corners \`0px\`, ground \`#0f1230\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: no margin, letters \`#8ea2ff\`, letters \`22px\` big
- **\`article p\`**: outer distance \`8px 0 0\`
- **\`footer\`**: \`40px 7vw\` air inside, ground \`#8ea2ff\`, letters \`#0d1030\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0f1230\`, akshar \`#e9ebff\`, font \`18px/1.55 'Trebuchet MS', sans-serif\`
- **\`.hero\`**: ek grid, content neeche, beech mein \`14px\`, kam se kam \`96svh\` ooncha, andar \`7vw 7vw 96px\` hawa, padding aur border chaudai mein gine, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/stars.jpg) center / cover\`
- **\`.hero h1\`**: bina margin, zyada se zyada \`12ch\` chauda, akshar \`clamp(44px, 11vw, 109px)\` bade, line height \`0.98\`, motai \`800\`
- **\`.hero p\`**: bina margin, zyada se zyada \`34ch\` chauda, akshar \`20px\` bade
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`230px\` (\`auto-fit\`), beech mein \`21px\`, upar \`-46px\` doori, andar \`0 6vw 60px\` hawa
- **\`article\`**: andar \`26px\` hawa, kone \`0px\`, zameen \`#0f1230\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: bina margin, akshar \`#8ea2ff\`, akshar \`22px\` bade
- **\`article p\`**: bahar \`8px 0 0\` doori
- **\`footer\`**: andar \`40px 7vw\` hawa, zameen \`#8ea2ff\`, akshar \`#0d1030\`, akshar \`22px\` bade` }, html: `<section class="hero">
  <b>Dark Valley</b>
  <h1>Come and see four thousand stars</h1>
  <p>No lamp for thirty kilometres. We bring blankets and a telescope.</p>
</section>
<main>
  <article>
    <h2>May</h2>
    <p>Jupiter, high and bright</p>
  </article>
  <article>
    <h2>August</h2>
    <p>falling stars, make a list</p>
  </article>
  <article>
    <h2>December</h2>
    <p>Orion, and hot soup</p>
  </article>
</main>
<footer>New moon nights only.</footer>`, starter: `body {

}
.hero {

}
.hero h1 {

}
.hero p {

}
main {

}
article {

}
article h2 {

}
article p {

}
footer {

}`, test: `return sheet("body {\\n  margin: 0;\\n  background: #0f1230;\\n  color: #e9ebff;\\n  font: 18px/1.55 'Trebuchet MS', sans-serif;\\n}\\n.hero {\\n  display: grid;\\n  align-content: end;\\n  gap: 14px;\\n  min-height: 96svh;\\n  padding: 7vw 7vw 96px;\\n  box-sizing: border-box;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/stars.jpg) center / cover;\\n}\\n.hero h1 {\\n  margin: 0;\\n  max-width: 12ch;\\n  font-size: clamp(44px, 11vw, 109px);\\n  line-height: 0.98;\\n  font-weight: 800;\\n}\\n.hero p {\\n  margin: 0;\\n  max-width: 34ch;\\n  font-size: 20px;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\\n  gap: 21px;\\n  margin-top: -46px;\\n  padding: 0 6vw 60px;\\n}\\narticle {\\n  padding: 26px;\\n  border-radius: 0px;\\n  background: #0f1230;\\n  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);\\n}\\narticle h2 {\\n  margin: 0;\\n  color: #8ea2ff;\\n  font-size: 22px;\\n}\\narticle p {\\n  margin: 8px 0 0;\\n}\\nfooter {\\n  padding: 40px 7vw;\\n  background: #8ea2ff;\\n  color: #0d1030;\\n  font-size: 22px;\\n}");`, solution: `body {
  margin: 0;
  background: #0f1230;
  color: #e9ebff;
  font: 18px/1.55 'Trebuchet MS', sans-serif;
}
.hero {
  display: grid;
  align-content: end;
  gap: 14px;
  min-height: 96svh;
  padding: 7vw 7vw 96px;
  box-sizing: border-box;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/stars.jpg) center / cover;
}
.hero h1 {
  margin: 0;
  max-width: 12ch;
  font-size: clamp(44px, 11vw, 109px);
  line-height: 0.98;
  font-weight: 800;
}
.hero p {
  margin: 0;
  max-width: 34ch;
  font-size: 20px;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 21px;
  margin-top: -46px;
  padding: 0 6vw 60px;
}
article {
  padding: 26px;
  border-radius: 0px;
  background: #0f1230;
  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);
}
article h2 {
  margin: 0;
  color: #8ea2ff;
  font-size: 22px;
}
article p {
  margin: 8px 0 0;
}
footer {
  padding: 40px 7vw;
  background: #8ea2ff;
  color: #0d1030;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`' } } },
    { h: { en: 'Corner Seven: a cafe', hi: 'Corner Seven: cafe' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf1eb\`, letters \`#4a2415\`, font \`18px/1.55 system-ui, sans-serif\`
- **\`.hero\`**: a grid, the content in the middle from top to bottom, \`14px\` between them, at least \`84svh\` high, \`7vw 7vw 98px\` air inside, padding and border count into the width, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/cafe.jpg) center / cover\`
- **\`.hero h1\`**: no margin, at most \`12ch\` wide, letters \`clamp(44px, 11vw, 112px)\` big, line height \`0.98\`, weight \`400\`
- **\`.hero p\`**: no margin, at most \`34ch\` wide, letters \`20px\` big
- **\`main\`**: a grid, as many equal columns as fit, each at least \`230px\` (\`auto-fit\`), \`22px\` between them, \`-48px\` distance above, \`0 6vw 60px\` air inside
- **\`article\`**: \`26px\` air inside, corners \`18px\`, ground \`#fbf1eb\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: no margin, letters \`#b34a25\`, letters \`22px\` big
- **\`article p\`**: outer distance \`8px 0 0\`
- **\`footer\`**: \`40px 7vw\` air inside, ground \`#b34a25\`, letters \`#ffffff\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf1eb\`, akshar \`#4a2415\`, font \`18px/1.55 system-ui, sans-serif\`
- **\`.hero\`**: ek grid, content upar-neeche se beech mein, beech mein \`14px\`, kam se kam \`84svh\` ooncha, andar \`7vw 7vw 98px\` hawa, padding aur border chaudai mein gine, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/cafe.jpg) center / cover\`
- **\`.hero h1\`**: bina margin, zyada se zyada \`12ch\` chauda, akshar \`clamp(44px, 11vw, 112px)\` bade, line height \`0.98\`, motai \`400\`
- **\`.hero p\`**: bina margin, zyada se zyada \`34ch\` chauda, akshar \`20px\` bade
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`230px\` (\`auto-fit\`), beech mein \`22px\`, upar \`-48px\` doori, andar \`0 6vw 60px\` hawa
- **\`article\`**: andar \`26px\` hawa, kone \`18px\`, zameen \`#fbf1eb\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: bina margin, akshar \`#b34a25\`, akshar \`22px\` bade
- **\`article p\`**: bahar \`8px 0 0\` doori
- **\`footer\`**: andar \`40px 7vw\` hawa, zameen \`#b34a25\`, akshar \`#ffffff\`, akshar \`22px\` bade` }, html: `<section class="hero">
  <b>Corner Seven</b>
  <h1>Coffee, slowly</h1>
  <p>Eight tables, no music, and a cat with opinions.</p>
</section>
<main>
  <article>
    <h2>Filter</h2>
    <p>five minutes, worth it</p>
  </article>
  <article>
    <h2>Cake</h2>
    <p>one a day, never the same</p>
  </article>
  <article>
    <h2>Table 4</h2>
    <p>by the window, for letters</p>
  </article>
</main>
<footer>Open from seven until the cake is gone.</footer>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf1eb;\\n  color: #4a2415;\\n  font: 18px/1.55 system-ui, sans-serif;\\n}\\n.hero {\\n  display: grid;\\n  align-content: center;\\n  gap: 14px;\\n  min-height: 84svh;\\n  padding: 7vw 7vw 98px;\\n  box-sizing: border-box;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/cafe.jpg) center / cover;\\n}\\n.hero h1 {\\n  margin: 0;\\n  max-width: 12ch;\\n  font-size: clamp(44px, 11vw, 112px);\\n  line-height: 0.98;\\n  font-weight: 400;\\n}\\n.hero p {\\n  margin: 0;\\n  max-width: 34ch;\\n  font-size: 20px;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\\n  gap: 22px;\\n  margin-top: -48px;\\n  padding: 0 6vw 60px;\\n}\\narticle {\\n  padding: 26px;\\n  border-radius: 18px;\\n  background: #fbf1eb;\\n  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);\\n}\\narticle h2 {\\n  margin: 0;\\n  color: #b34a25;\\n  font-size: 22px;\\n}\\narticle p {\\n  margin: 8px 0 0;\\n}\\nfooter {\\n  padding: 40px 7vw;\\n  background: #b34a25;\\n  color: #ffffff;\\n  font-size: 22px;\\n}");', solution: `body {
  margin: 0;
  background: #fbf1eb;
  color: #4a2415;
  font: 18px/1.55 system-ui, sans-serif;
}
.hero {
  display: grid;
  align-content: center;
  gap: 14px;
  min-height: 84svh;
  padding: 7vw 7vw 98px;
  box-sizing: border-box;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/cafe.jpg) center / cover;
}
.hero h1 {
  margin: 0;
  max-width: 12ch;
  font-size: clamp(44px, 11vw, 112px);
  line-height: 0.98;
  font-weight: 400;
}
.hero p {
  margin: 0;
  max-width: 34ch;
  font-size: 20px;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 22px;
  margin-top: -48px;
  padding: 0 6vw 60px;
}
article {
  padding: 26px;
  border-radius: 18px;
  background: #fbf1eb;
  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);
}
article h2 {
  margin: 0;
  color: #b34a25;
  font-size: 22px;
}
article p {
  margin: 8px 0 0;
}
footer {
  padding: 40px 7vw;
  background: #b34a25;
  color: #ffffff;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`' } } },
    { h: { en: 'Moss and Fern: cabins in the forest', hi: 'Moss and Fern: jungle ke cabin' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0c1f1a\`, letters \`#e4f3ec\`, font \`18px/1.55 Georgia, serif\`
- **\`.hero\`**: a grid, the content at the bottom, \`14px\` between them, at least \`88svh\` high, \`7vw 7vw 100px\` air inside, padding and border count into the width, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/forest.jpg) center / cover\`
- **\`.hero h1\`**: no margin, at most \`12ch\` wide, letters \`clamp(44px, 11vw, 115px)\` big, line height \`0.98\`, weight \`800\`
- **\`.hero p\`**: no margin, at most \`34ch\` wide, letters \`20px\` big
- **\`main\`**: a grid, as many equal columns as fit, each at least \`230px\` (\`auto-fit\`), \`23px\` between them, \`-50px\` distance above, \`0 6vw 60px\` air inside
- **\`article\`**: \`26px\` air inside, corners \`4px\`, ground \`#0c1f1a\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: no margin, letters \`#5fd3a2\`, letters \`22px\` big
- **\`article p\`**: outer distance \`8px 0 0\`
- **\`footer\`**: \`40px 7vw\` air inside, ground \`#5fd3a2\`, letters \`#06231a\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0c1f1a\`, akshar \`#e4f3ec\`, font \`18px/1.55 Georgia, serif\`
- **\`.hero\`**: ek grid, content neeche, beech mein \`14px\`, kam se kam \`88svh\` ooncha, andar \`7vw 7vw 100px\` hawa, padding aur border chaudai mein gine, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/forest.jpg) center / cover\`
- **\`.hero h1\`**: bina margin, zyada se zyada \`12ch\` chauda, akshar \`clamp(44px, 11vw, 115px)\` bade, line height \`0.98\`, motai \`800\`
- **\`.hero p\`**: bina margin, zyada se zyada \`34ch\` chauda, akshar \`20px\` bade
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`230px\` (\`auto-fit\`), beech mein \`23px\`, upar \`-50px\` doori, andar \`0 6vw 60px\` hawa
- **\`article\`**: andar \`26px\` hawa, kone \`4px\`, zameen \`#0c1f1a\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: bina margin, akshar \`#5fd3a2\`, akshar \`22px\` bade
- **\`article p\`**: bahar \`8px 0 0\` doori
- **\`footer\`**: andar \`40px 7vw\` hawa, zameen \`#5fd3a2\`, akshar \`#06231a\`, akshar \`22px\` bade` }, html: `<section class="hero">
  <b>Moss and Fern</b>
  <h1>A forest that you may borrow</h1>
  <p>Six cabins between old trees. The wifi is at the gate and stays there.</p>
</section>
<main>
  <article>
    <h2>Cabin</h2>
    <p>stove, bed, silence</p>
  </article>
  <article>
    <h2>Walk</h2>
    <p>marked with blue stones</p>
  </article>
  <article>
    <h2>Night</h2>
    <p>you will hear the owl</p>
  </article>
</main>
<footer>Two nights at least, dogs welcome.</footer>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #0c1f1a;\\n  color: #e4f3ec;\\n  font: 18px/1.55 Georgia, serif;\\n}\\n.hero {\\n  display: grid;\\n  align-content: end;\\n  gap: 14px;\\n  min-height: 88svh;\\n  padding: 7vw 7vw 100px;\\n  box-sizing: border-box;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/forest.jpg) center / cover;\\n}\\n.hero h1 {\\n  margin: 0;\\n  max-width: 12ch;\\n  font-size: clamp(44px, 11vw, 115px);\\n  line-height: 0.98;\\n  font-weight: 800;\\n}\\n.hero p {\\n  margin: 0;\\n  max-width: 34ch;\\n  font-size: 20px;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\\n  gap: 23px;\\n  margin-top: -50px;\\n  padding: 0 6vw 60px;\\n}\\narticle {\\n  padding: 26px;\\n  border-radius: 4px;\\n  background: #0c1f1a;\\n  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);\\n}\\narticle h2 {\\n  margin: 0;\\n  color: #5fd3a2;\\n  font-size: 22px;\\n}\\narticle p {\\n  margin: 8px 0 0;\\n}\\nfooter {\\n  padding: 40px 7vw;\\n  background: #5fd3a2;\\n  color: #06231a;\\n  font-size: 22px;\\n}");', solution: `body {
  margin: 0;
  background: #0c1f1a;
  color: #e4f3ec;
  font: 18px/1.55 Georgia, serif;
}
.hero {
  display: grid;
  align-content: end;
  gap: 14px;
  min-height: 88svh;
  padding: 7vw 7vw 100px;
  box-sizing: border-box;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/forest.jpg) center / cover;
}
.hero h1 {
  margin: 0;
  max-width: 12ch;
  font-size: clamp(44px, 11vw, 115px);
  line-height: 0.98;
  font-weight: 800;
}
.hero p {
  margin: 0;
  max-width: 34ch;
  font-size: 20px;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 23px;
  margin-top: -50px;
  padding: 0 6vw 60px;
}
article {
  padding: 26px;
  border-radius: 4px;
  background: #0c1f1a;
  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);
}
article h2 {
  margin: 0;
  color: #5fd3a2;
  font-size: 22px;
}
article p {
  margin: 8px 0 0;
}
footer {
  padding: 40px 7vw;
  background: #5fd3a2;
  color: #06231a;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`' } } },
    { h: { en: 'Red Room: a music cellar', hi: 'Red Room: music club' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#1c0b12\`, letters \`#f8e9ee\`, font \`18px/1.55 Verdana, sans-serif\`
- **\`.hero\`**: a grid, the content in the middle from top to bottom, \`14px\` between them, at least \`92svh\` high, \`7vw 7vw 102px\` air inside, padding and border count into the width, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/guitar.jpg) center / cover\`
- **\`.hero h1\`**: no margin, at most \`12ch\` wide, letters \`clamp(44px, 11vw, 118px)\` big, line height \`0.98\`, weight \`400\`
- **\`.hero p\`**: no margin, at most \`34ch\` wide, letters \`20px\` big
- **\`main\`**: a grid, as many equal columns as fit, each at least \`230px\` (\`auto-fit\`), \`24px\` between them, \`-52px\` distance above, \`0 6vw 60px\` air inside
- **\`article\`**: \`26px\` air inside, corners \`26px\`, ground \`#1c0b12\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: no margin, letters \`#f0668e\`, letters \`22px\` big
- **\`article p\`**: outer distance \`8px 0 0\`
- **\`footer\`**: \`40px 7vw\` air inside, ground \`#f0668e\`, letters \`#24060f\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#1c0b12\`, akshar \`#f8e9ee\`, font \`18px/1.55 Verdana, sans-serif\`
- **\`.hero\`**: ek grid, content upar-neeche se beech mein, beech mein \`14px\`, kam se kam \`92svh\` ooncha, andar \`7vw 7vw 102px\` hawa, padding aur border chaudai mein gine, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/guitar.jpg) center / cover\`
- **\`.hero h1\`**: bina margin, zyada se zyada \`12ch\` chauda, akshar \`clamp(44px, 11vw, 118px)\` bade, line height \`0.98\`, motai \`400\`
- **\`.hero p\`**: bina margin, zyada se zyada \`34ch\` chauda, akshar \`20px\` bade
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`230px\` (\`auto-fit\`), beech mein \`24px\`, upar \`-52px\` doori, andar \`0 6vw 60px\` hawa
- **\`article\`**: andar \`26px\` hawa, kone \`26px\`, zameen \`#1c0b12\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: bina margin, akshar \`#f0668e\`, akshar \`22px\` bade
- **\`article p\`**: bahar \`8px 0 0\` doori
- **\`footer\`**: andar \`40px 7vw\` hawa, zameen \`#f0668e\`, akshar \`#24060f\`, akshar \`22px\` bade` }, html: `<section class="hero">
  <b>Red Room</b>
  <h1>Three strings are enough</h1>
  <p>Live music in a cellar for eighty people.</p>
</section>
<main>
  <article>
    <h2>Tue</h2>
    <p>open stage, be kind</p>
  </article>
  <article>
    <h2>Fri</h2>
    <p>blues with a lot of rain</p>
  </article>
  <article>
    <h2>Sat</h2>
    <p>whoever is in town</p>
  </article>
</main>
<footer>Doors open at eight, the band at some point.</footer>`, starter: `body {

}
.hero {

}
.hero h1 {

}
.hero p {

}
main {

}
article {

}
article h2 {

}
article p {

}
footer {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #1c0b12;\\n  color: #f8e9ee;\\n  font: 18px/1.55 Verdana, sans-serif;\\n}\\n.hero {\\n  display: grid;\\n  align-content: center;\\n  gap: 14px;\\n  min-height: 92svh;\\n  padding: 7vw 7vw 102px;\\n  box-sizing: border-box;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/guitar.jpg) center / cover;\\n}\\n.hero h1 {\\n  margin: 0;\\n  max-width: 12ch;\\n  font-size: clamp(44px, 11vw, 118px);\\n  line-height: 0.98;\\n  font-weight: 400;\\n}\\n.hero p {\\n  margin: 0;\\n  max-width: 34ch;\\n  font-size: 20px;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\\n  gap: 24px;\\n  margin-top: -52px;\\n  padding: 0 6vw 60px;\\n}\\narticle {\\n  padding: 26px;\\n  border-radius: 26px;\\n  background: #1c0b12;\\n  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);\\n}\\narticle h2 {\\n  margin: 0;\\n  color: #f0668e;\\n  font-size: 22px;\\n}\\narticle p {\\n  margin: 8px 0 0;\\n}\\nfooter {\\n  padding: 40px 7vw;\\n  background: #f0668e;\\n  color: #24060f;\\n  font-size: 22px;\\n}");', solution: `body {
  margin: 0;
  background: #1c0b12;
  color: #f8e9ee;
  font: 18px/1.55 Verdana, sans-serif;
}
.hero {
  display: grid;
  align-content: center;
  gap: 14px;
  min-height: 92svh;
  padding: 7vw 7vw 102px;
  box-sizing: border-box;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 15%),rgb(0 0 0 / 70%)),url(photos/guitar.jpg) center / cover;
}
.hero h1 {
  margin: 0;
  max-width: 12ch;
  font-size: clamp(44px, 11vw, 118px);
  line-height: 0.98;
  font-weight: 400;
}
.hero p {
  margin: 0;
  max-width: 34ch;
  font-size: 20px;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 24px;
  margin-top: -52px;
  padding: 0 6vw 60px;
}
article {
  padding: 26px;
  border-radius: 26px;
  background: #1c0b12;
  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);
}
article h2 {
  margin: 0;
  color: #f0668e;
  font-size: 22px;
}
article p {
  margin: 8px 0 0;
}
footer {
  padding: 40px 7vw;
  background: #f0668e;
  color: #24060f;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`' } } },
    { h: { en: 'Weather House: a weather station', hi: 'Weather House: mausam station' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f3f4f6\`, letters \`#1f2733\`, font \`18px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`.hero\`**: a grid, the content at the bottom, \`14px\` between them, at least \`96svh\` high, \`7vw 7vw 104px\` air inside, padding and border count into the width, letters \`white\`, ground \`linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/hills-fog.jpg) center / cover\`
- **\`.hero h1\`**: no margin, at most \`12ch\` wide, letters \`clamp(44px, 11vw, 121px)\` big, line height \`0.98\`, weight \`800\`
- **\`.hero p\`**: no margin, at most \`34ch\` wide, letters \`20px\` big
- **\`main\`**: a grid, as many equal columns as fit, each at least \`230px\` (\`auto-fit\`), \`25px\` between them, \`-54px\` distance above, \`0 6vw 60px\` air inside
- **\`article\`**: \`26px\` air inside, corners \`0px\`, ground \`#f3f4f6\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: no margin, letters \`#4a5f7d\`, letters \`22px\` big
- **\`article p\`**: outer distance \`8px 0 0\`
- **\`footer\`**: \`40px 7vw\` air inside, ground \`#4a5f7d\`, letters \`#ffffff\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f3f4f6\`, akshar \`#1f2733\`, font \`18px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`.hero\`**: ek grid, content neeche, beech mein \`14px\`, kam se kam \`96svh\` ooncha, andar \`7vw 7vw 104px\` hawa, padding aur border chaudai mein gine, akshar \`white\`, zameen \`linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/hills-fog.jpg) center / cover\`
- **\`.hero h1\`**: bina margin, zyada se zyada \`12ch\` chauda, akshar \`clamp(44px, 11vw, 121px)\` bade, line height \`0.98\`, motai \`800\`
- **\`.hero p\`**: bina margin, zyada se zyada \`34ch\` chauda, akshar \`20px\` bade
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`230px\` (\`auto-fit\`), beech mein \`25px\`, upar \`-54px\` doori, andar \`0 6vw 60px\` hawa
- **\`article\`**: andar \`26px\` hawa, kone \`0px\`, zameen \`#f3f4f6\`, shadow \`0 14px 40px rgb(0 0 0 / 18%)\`
- **\`article h2\`**: bina margin, akshar \`#4a5f7d\`, akshar \`22px\` bade
- **\`article p\`**: bahar \`8px 0 0\` doori
- **\`footer\`**: andar \`40px 7vw\` hawa, zameen \`#4a5f7d\`, akshar \`#ffffff\`, akshar \`22px\` bade` }, html: `<section class="hero">
  <b>Weather House</b>
  <h1>We measure the fog</h1>
  <p>A small station on a hill, and a room for guests who like clouds.</p>
</section>
<main>
  <article>
    <h2>Since 1931</h2>
    <p>every day at seven</p>
  </article>
  <article>
    <h2>Instruments</h2>
    <p>nine, all repaired twice</p>
  </article>
  <article>
    <h2>View</h2>
    <p>sometimes</p>
  </article>
</main>
<footer>Visitors on Saturdays, if they can find us.</footer>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #f3f4f6;\\n  color: #1f2733;\\n  font: 18px/1.55 'Palatino Linotype', Palatino, serif;\\n}\\n.hero {\\n  display: grid;\\n  align-content: end;\\n  gap: 14px;\\n  min-height: 96svh;\\n  padding: 7vw 7vw 104px;\\n  box-sizing: border-box;\\n  color: white;\\n  background: linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/hills-fog.jpg) center / cover;\\n}\\n.hero h1 {\\n  margin: 0;\\n  max-width: 12ch;\\n  font-size: clamp(44px, 11vw, 121px);\\n  line-height: 0.98;\\n  font-weight: 800;\\n}\\n.hero p {\\n  margin: 0;\\n  max-width: 34ch;\\n  font-size: 20px;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\\n  gap: 25px;\\n  margin-top: -54px;\\n  padding: 0 6vw 60px;\\n}\\narticle {\\n  padding: 26px;\\n  border-radius: 0px;\\n  background: #f3f4f6;\\n  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);\\n}\\narticle h2 {\\n  margin: 0;\\n  color: #4a5f7d;\\n  font-size: 22px;\\n}\\narticle p {\\n  margin: 8px 0 0;\\n}\\nfooter {\\n  padding: 40px 7vw;\\n  background: #4a5f7d;\\n  color: #ffffff;\\n  font-size: 22px;\\n}");`, solution: `body {
  margin: 0;
  background: #f3f4f6;
  color: #1f2733;
  font: 18px/1.55 'Palatino Linotype', Palatino, serif;
}
.hero {
  display: grid;
  align-content: end;
  gap: 14px;
  min-height: 96svh;
  padding: 7vw 7vw 104px;
  box-sizing: border-box;
  color: white;
  background: linear-gradient(rgb(0 0 0 / 35%),rgb(0 0 0 / 70%)),url(photos/hills-fog.jpg) center / cover;
}
.hero h1 {
  margin: 0;
  max-width: 12ch;
  font-size: clamp(44px, 11vw, 121px);
  line-height: 0.98;
  font-weight: 800;
}
.hero p {
  margin: 0;
  max-width: 34ch;
  font-size: 20px;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 25px;
  margin-top: -54px;
  padding: 0 6vw 60px;
}
article {
  padding: 26px;
  border-radius: 0px;
  background: #f3f4f6;
  box-shadow: 0 14px 40px rgb(0 0 0 / 18%);
}
article h2 {
  margin: 0;
  color: #4a5f7d;
  font-size: 22px;
}
article p {
  margin: 8px 0 0;
}
footer {
  padding: 40px 7vw;
  background: #4a5f7d;
  color: #ffffff;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `align-content`, `gap`, `min-height`, `padding`, `box-sizing`, `max-width`, `font-size`, `line-height`, `font-weight`, `grid-template-columns`, `margin-top`, `border-radius`, `box-shadow`' } } },
  ],
};
