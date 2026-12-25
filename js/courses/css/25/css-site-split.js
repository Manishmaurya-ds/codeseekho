export default {
  id: 'css-site-split',
  title: { en: 'Websites: text and photo side by side', hi: 'Websites: Text aur photo saath-saath' },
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
    { h: { en: 'Low Tide: a swimming group', hi: 'Low Tide: tairaki group' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef7fb\`, letters \`#0b3954\`, font \`17px/1.55 system-ui, sans-serif\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, \`20px 6vw\` air inside
- **\`header a\`**: letters \`#0f7ea8\`
- **\`.hero\`**: a grid, \`28px\` between them, middle from top to bottom, \`30px 6vw\` air inside
- **\`h1\`**: no margin, letters \`clamp(38px, 8vw, 68px)\` big, line height \`1.05\`
- **\`.hero img\`**: \`100%\` wide, shape \`4 / 3\` (width to height), the picture fills its place without being squeezed, corners \`24px\`
- **\`.go\`**: stands in the line but has width and height, \`15px 28px\` air inside, corners \`12px\`, ground \`#0f7ea8\`, letters \`#ffffff\`, no underline, weight \`700\`
- **\`.why\`**: a grid, as many equal columns as fit, each at least \`200px\` (\`auto-fit\`), \`16px\` between them, no margin, \`40px 6vw 70px\` air inside, no points
- **\`.why li\`**: \`22px\` air inside, line above \`3px solid #0f7ea8\`, ground \`#cfe7f2\`
- **\`.why b\`**: a line of its own (block), letters \`20px\` big
- From \`800px\` width on: **\`.hero\`**: two equal columns`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`17px/1.55 system-ui, sans-serif\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`20px 6vw\` hawa
- **\`header a\`**: akshar \`#0f7ea8\`
- **\`.hero\`**: ek grid, beech mein \`28px\`, upar-neeche se beech mein, andar \`30px 6vw\` hawa
- **\`h1\`**: bina margin, akshar \`clamp(38px, 8vw, 68px)\` bade, line height \`1.05\`
- **\`.hero img\`**: \`100%\` chauda, shape \`4 / 3\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`24px\`
- **\`.go\`**: line mein khada, par chaudai-oonchai ke saath, andar \`15px 28px\` hawa, kone \`12px\`, zameen \`#0f7ea8\`, akshar \`#ffffff\`, underline nahi, motai \`700\`
- **\`.why\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`200px\` (\`auto-fit\`), beech mein \`16px\`, bina margin, andar \`40px 6vw 70px\` hawa, bina points
- **\`.why li\`**: andar \`22px\` hawa, upar line \`3px solid #0f7ea8\`, zameen \`#cfe7f2\`
- **\`.why b\`**: apni alag line (block), akshar \`20px\` bade
- \`800px\` chaudai se: **\`.hero\`**: do barabar column` }, html: `<header>
  <b>Low Tide</b>
  <a href="#more">Reserve a morning</a>
</header>
<section class="hero">
  <div>
    <h1>Swim before work</h1>
    <p>Every morning at six, with towels and too much coffee.</p>
    <a class="go" href="#more">Reserve a morning</a>
  </div>
  <img src="photos/sea.jpg" alt="Calm sea">
</section>
<ul class="why" id="more">
  <li>
    <b>Warm</b>27 degrees until June</li>
  <li>
    <b>Safe</b>two trainers for ten people</li>
  <li>
    <b>Short</b>back at your desk by nine</li>
</ul>`, starter: `body {

}
header {

}
header a {

}
.hero {

}
h1 {

}
.hero img {

}
.go {

}
.why {

}
.why li {

}
.why b {

}
@media (min-width: 800px) {
  .hero {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 17px/1.55 system-ui, sans-serif;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 20px 6vw;\\n}\\nheader a {\\n  color: #0f7ea8;\\n}\\n.hero {\\n  display: grid;\\n  gap: 28px;\\n  align-items: center;\\n  padding: 30px 6vw;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(38px, 8vw, 68px);\\n  line-height: 1.05;\\n}\\n.hero img {\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n  border-radius: 24px;\\n}\\n.go {\\n  display: inline-block;\\n  padding: 15px 28px;\\n  border-radius: 12px;\\n  background: #0f7ea8;\\n  color: #ffffff;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n.why {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\\n  gap: 16px;\\n  margin: 0;\\n  padding: 40px 6vw 70px;\\n  list-style: none;\\n}\\n.why li {\\n  padding: 22px;\\n  border-top: 3px solid #0f7ea8;\\n  background: #cfe7f2;\\n}\\n.why b {\\n  display: block;\\n  font-size: 20px;\\n}\\n@media (min-width: 800px) {\\n  .hero {\\n    grid-template-columns: 1fr 1fr;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #eef7fb;
  color: #0b3954;
  font: 17px/1.55 system-ui, sans-serif;
}
header {
  display: flex;
  justify-content: space-between;
  padding: 20px 6vw;
}
header a {
  color: #0f7ea8;
}
.hero {
  display: grid;
  gap: 28px;
  align-items: center;
  padding: 30px 6vw;
}
h1 {
  margin: 0;
  font-size: clamp(38px, 8vw, 68px);
  line-height: 1.05;
}
.hero img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 24px;
}
.go {
  display: inline-block;
  padding: 15px 28px;
  border-radius: 12px;
  background: #0f7ea8;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
}
.why {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 0;
  padding: 40px 6vw 70px;
  list-style: none;
}
.why li {
  padding: 22px;
  border-top: 3px solid #0f7ea8;
  background: #cfe7f2;
}
.why b {
  display: block;
  font-size: 20px;
}
@media (min-width: 800px) {
  .hero {
    grid-template-columns: 1fr 1fr;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`' } } },
    { h: { en: 'Butterfield: a bakery', hi: 'Butterfield: bakery' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf5ea\`, letters \`#3b2a1a\`, font \`17px/1.55 Georgia, serif\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, \`20px 6vw\` air inside
- **\`header a\`**: letters \`#a8501f\`
- **\`.hero\`**: a grid, \`28px\` between them, middle from top to bottom, \`30px 6vw\` air inside
- **\`h1\`**: no margin, letters \`clamp(38px, 8vw, 70px)\` big, line height \`1.05\`
- **\`.hero img\`**: \`100%\` wide, shape \`1\` (width to height), the picture fills its place without being squeezed, corners \`0px\`
- **\`.go\`**: stands in the line but has width and height, \`15px 28px\` air inside, corners \`0px\`, ground \`#a8501f\`, letters \`#ffffff\`, no underline, weight \`700\`
- **\`.why\`**: a grid, as many equal columns as fit, each at least \`200px\` (\`auto-fit\`), \`16px\` between them, no margin, \`40px 6vw 70px\` air inside, no points
- **\`.why li\`**: \`22px\` air inside, line above \`3px solid #a8501f\`, ground \`#f0e0c8\`
- **\`.why b\`**: a line of its own (block), letters \`20px\` big
- From \`800px\` width on: **\`.hero\`**: columns \`1fr 1.2fr\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf5ea\`, akshar \`#3b2a1a\`, font \`17px/1.55 Georgia, serif\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`20px 6vw\` hawa
- **\`header a\`**: akshar \`#a8501f\`
- **\`.hero\`**: ek grid, beech mein \`28px\`, upar-neeche se beech mein, andar \`30px 6vw\` hawa
- **\`h1\`**: bina margin, akshar \`clamp(38px, 8vw, 70px)\` bade, line height \`1.05\`
- **\`.hero img\`**: \`100%\` chauda, shape \`1\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`0px\`
- **\`.go\`**: line mein khada, par chaudai-oonchai ke saath, andar \`15px 28px\` hawa, kone \`0px\`, zameen \`#a8501f\`, akshar \`#ffffff\`, underline nahi, motai \`700\`
- **\`.why\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`200px\` (\`auto-fit\`), beech mein \`16px\`, bina margin, andar \`40px 6vw 70px\` hawa, bina points
- **\`.why li\`**: andar \`22px\` hawa, upar line \`3px solid #a8501f\`, zameen \`#f0e0c8\`
- **\`.why b\`**: apni alag line (block), akshar \`20px\` bade
- \`800px\` chaudai se: **\`.hero\`**: column \`1fr 1.2fr\`` }, html: `<header>
  <b>Butterfield</b>
  <a href="#more">See what is left</a>
</header>
<section class="hero">
  <div>
    <h1>Twenty-seven layers, no secret</h1>
    <p>We fold the dough at two in the night so that you can break it at seven.</p>
    <a class="go" href="#more">See what is left</a>
  </div>
  <img src="photos/croissant.jpg" alt="Croissant on a board">
</section>
<ul class="why" id="more">
  <li>
    <b>Butter</b>from one farm</li>
  <li>
    <b>Time</b>two days</li>
  <li>
    <b>Shelf</b>empty by eleven</li>
</ul>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf5ea;\\n  color: #3b2a1a;\\n  font: 17px/1.55 Georgia, serif;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 20px 6vw;\\n}\\nheader a {\\n  color: #a8501f;\\n}\\n.hero {\\n  display: grid;\\n  gap: 28px;\\n  align-items: center;\\n  padding: 30px 6vw;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(38px, 8vw, 70px);\\n  line-height: 1.05;\\n}\\n.hero img {\\n  width: 100%;\\n  aspect-ratio: 1;\\n  object-fit: cover;\\n  border-radius: 0px;\\n}\\n.go {\\n  display: inline-block;\\n  padding: 15px 28px;\\n  border-radius: 0px;\\n  background: #a8501f;\\n  color: #ffffff;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n.why {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\\n  gap: 16px;\\n  margin: 0;\\n  padding: 40px 6vw 70px;\\n  list-style: none;\\n}\\n.why li {\\n  padding: 22px;\\n  border-top: 3px solid #a8501f;\\n  background: #f0e0c8;\\n}\\n.why b {\\n  display: block;\\n  font-size: 20px;\\n}\\n@media (min-width: 800px) {\\n  .hero {\\n    grid-template-columns: 1fr 1.2fr;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #fbf5ea;
  color: #3b2a1a;
  font: 17px/1.55 Georgia, serif;
}
header {
  display: flex;
  justify-content: space-between;
  padding: 20px 6vw;
}
header a {
  color: #a8501f;
}
.hero {
  display: grid;
  gap: 28px;
  align-items: center;
  padding: 30px 6vw;
}
h1 {
  margin: 0;
  font-size: clamp(38px, 8vw, 70px);
  line-height: 1.05;
}
.hero img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 0px;
}
.go {
  display: inline-block;
  padding: 15px 28px;
  border-radius: 0px;
  background: #a8501f;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
}
.why {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 0;
  padding: 40px 6vw 70px;
  list-style: none;
}
.why li {
  padding: 22px;
  border-top: 3px solid #a8501f;
  background: #f0e0c8;
}
.why b {
  display: block;
  font-size: 20px;
}
@media (min-width: 800px) {
  .hero {
    grid-template-columns: 1fr 1.2fr;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`' } } },
    { h: { en: 'Trailhead: guided walks', hi: 'Trailhead: guided walks' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f1f5ec\`, letters \`#1f3324\`, font \`17px/1.55 Verdana, sans-serif\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, \`20px 6vw\` air inside
- **\`header a\`**: letters \`#3c7a45\`
- **\`.hero\`**: a grid, \`28px\` between them, middle from top to bottom, \`30px 6vw\` air inside
- **\`h1\`**: no margin, letters \`clamp(38px, 8vw, 72px)\` big, line height \`1.05\`
- **\`.hero img\`**: \`100%\` wide, shape \`4 / 5\` (width to height), the picture fills its place without being squeezed, corners \`200px\`
- **\`.go\`**: stands in the line but has width and height, \`15px 28px\` air inside, ends round like a pill (\`99px\`), ground \`#3c7a45\`, letters \`#ffffff\`, no underline, weight \`700\`
- **\`.why\`**: a grid, as many equal columns as fit, each at least \`200px\` (\`auto-fit\`), \`16px\` between them, no margin, \`40px 6vw 70px\` air inside, no points
- **\`.why li\`**: \`22px\` air inside, line above \`3px solid #3c7a45\`, ground \`#d9e6d2\`
- **\`.why b\`**: a line of its own (block), letters \`20px\` big
- From \`800px\` width on: **\`.hero\`**: two equal columns`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f1f5ec\`, akshar \`#1f3324\`, font \`17px/1.55 Verdana, sans-serif\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`20px 6vw\` hawa
- **\`header a\`**: akshar \`#3c7a45\`
- **\`.hero\`**: ek grid, beech mein \`28px\`, upar-neeche se beech mein, andar \`30px 6vw\` hawa
- **\`h1\`**: bina margin, akshar \`clamp(38px, 8vw, 72px)\` bade, line height \`1.05\`
- **\`.hero img\`**: \`100%\` chauda, shape \`4 / 5\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`200px\`
- **\`.go\`**: line mein khada, par chaudai-oonchai ke saath, andar \`15px 28px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#3c7a45\`, akshar \`#ffffff\`, underline nahi, motai \`700\`
- **\`.why\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`200px\` (\`auto-fit\`), beech mein \`16px\`, bina margin, andar \`40px 6vw 70px\` hawa, bina points
- **\`.why li\`**: andar \`22px\` hawa, upar line \`3px solid #3c7a45\`, zameen \`#d9e6d2\`
- **\`.why b\`**: apni alag line (block), akshar \`20px\` bade
- \`800px\` chaudai se: **\`.hero\`**: do barabar column` }, html: `<header>
  <b>Trailhead</b>
  <a href="#more">Choose a walk</a>
</header>
<section class="hero">
  <div>
    <h1>Walk until the phone is quiet</h1>
    <p>Guided walks for people who sit too much, in groups of eight.</p>
    <a class="go" href="#more">Choose a walk</a>
  </div>
  <img src="photos/larch.jpg" alt="Yellow trees">
</section>
<ul class="why" id="more">
  <li>
    <b>Easy</b>four hours, one hill</li>
  <li>
    <b>Middle</b>a day, two hills</li>
  <li>
    <b>Long</b>three days, no signal</li>
</ul>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f1f5ec;\\n  color: #1f3324;\\n  font: 17px/1.55 Verdana, sans-serif;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 20px 6vw;\\n}\\nheader a {\\n  color: #3c7a45;\\n}\\n.hero {\\n  display: grid;\\n  gap: 28px;\\n  align-items: center;\\n  padding: 30px 6vw;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(38px, 8vw, 72px);\\n  line-height: 1.05;\\n}\\n.hero img {\\n  width: 100%;\\n  aspect-ratio: 4 / 5;\\n  object-fit: cover;\\n  border-radius: 200px;\\n}\\n.go {\\n  display: inline-block;\\n  padding: 15px 28px;\\n  border-radius: 99px;\\n  background: #3c7a45;\\n  color: #ffffff;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n.why {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\\n  gap: 16px;\\n  margin: 0;\\n  padding: 40px 6vw 70px;\\n  list-style: none;\\n}\\n.why li {\\n  padding: 22px;\\n  border-top: 3px solid #3c7a45;\\n  background: #d9e6d2;\\n}\\n.why b {\\n  display: block;\\n  font-size: 20px;\\n}\\n@media (min-width: 800px) {\\n  .hero {\\n    grid-template-columns: 1fr 1fr;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #f1f5ec;
  color: #1f3324;
  font: 17px/1.55 Verdana, sans-serif;
}
header {
  display: flex;
  justify-content: space-between;
  padding: 20px 6vw;
}
header a {
  color: #3c7a45;
}
.hero {
  display: grid;
  gap: 28px;
  align-items: center;
  padding: 30px 6vw;
}
h1 {
  margin: 0;
  font-size: clamp(38px, 8vw, 72px);
  line-height: 1.05;
}
.hero img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 200px;
}
.go {
  display: inline-block;
  padding: 15px 28px;
  border-radius: 99px;
  background: #3c7a45;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
}
.why {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 0;
  padding: 40px 6vw 70px;
  list-style: none;
}
.why li {
  padding: 22px;
  border-top: 3px solid #3c7a45;
  background: #d9e6d2;
}
.why b {
  display: block;
  font-size: 20px;
}
@media (min-width: 800px) {
  .hero {
    grid-template-columns: 1fr 1fr;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`' } } },
    { h: { en: 'Maison Dusk: a perfume house', hi: 'Maison Dusk: perfume house' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f7f1fa\`, letters \`#371645\`, font \`17px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, \`20px 6vw\` air inside
- **\`header a\`**: letters \`#8a35a8\`
- **\`.hero\`**: a grid, \`28px\` between them, middle from top to bottom, \`30px 6vw\` air inside
- **\`h1\`**: no margin, letters \`clamp(38px, 8vw, 74px)\` big, line height \`1.05\`
- **\`.hero img\`**: \`100%\` wide, shape \`3 / 2\` (width to height), the picture fills its place without being squeezed, corners \`40px\`
- **\`.go\`**: stands in the line but has width and height, \`15px 28px\` air inside, corners \`14px\`, ground \`#8a35a8\`, letters \`#ffffff\`, no underline, weight \`700\`
- **\`.why\`**: a grid, as many equal columns as fit, each at least \`200px\` (\`auto-fit\`), \`16px\` between them, no margin, \`40px 6vw 70px\` air inside, no points
- **\`.why li\`**: \`22px\` air inside, line above \`3px solid #8a35a8\`, ground \`#e8d6f0\`
- **\`.why b\`**: a line of its own (block), letters \`20px\` big
- From \`800px\` width on: **\`.hero\`**: columns \`1fr 1.2fr\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f7f1fa\`, akshar \`#371645\`, font \`17px/1.55 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`20px 6vw\` hawa
- **\`header a\`**: akshar \`#8a35a8\`
- **\`.hero\`**: ek grid, beech mein \`28px\`, upar-neeche se beech mein, andar \`30px 6vw\` hawa
- **\`h1\`**: bina margin, akshar \`clamp(38px, 8vw, 74px)\` bade, line height \`1.05\`
- **\`.hero img\`**: \`100%\` chauda, shape \`3 / 2\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`40px\`
- **\`.go\`**: line mein khada, par chaudai-oonchai ke saath, andar \`15px 28px\` hawa, kone \`14px\`, zameen \`#8a35a8\`, akshar \`#ffffff\`, underline nahi, motai \`700\`
- **\`.why\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`200px\` (\`auto-fit\`), beech mein \`16px\`, bina margin, andar \`40px 6vw 70px\` hawa, bina points
- **\`.why li\`**: andar \`22px\` hawa, upar line \`3px solid #8a35a8\`, zameen \`#e8d6f0\`
- **\`.why b\`**: apni alag line (block), akshar \`20px\` bade
- \`800px\` chaudai se: **\`.hero\`**: column \`1fr 1.2fr\`` }, html: `<header>
  <b>Maison Dusk</b>
  <a href="#more">Send me a sample</a>
</header>
<section class="hero">
  <div>
    <h1>A perfume that opens at night</h1>
    <p>Jasmine, cedar, and the air after a storm.</p>
    <a class="go" href="#more">Send me a sample</a>
  </div>
  <img src="photos/perfume.jpg" alt="Perfume bottle">
</section>
<ul class="why" id="more">
  <li>
    <b>First</b>green stem</li>
  <li>
    <b>Then</b>a lot of jasmine</li>
  <li>
    <b>Last</b>warm wood</li>
</ul>`, starter: `body {

}
header {

}
header a {

}
.hero {

}
h1 {

}
.hero img {

}
.go {

}
.why {

}
.why li {

}
.why b {

}
@media (min-width: 800px) {
  .hero {

  }
}`, test: `return sheet("body {\\n  margin: 0;\\n  background: #f7f1fa;\\n  color: #371645;\\n  font: 17px/1.55 'Palatino Linotype', Palatino, serif;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 20px 6vw;\\n}\\nheader a {\\n  color: #8a35a8;\\n}\\n.hero {\\n  display: grid;\\n  gap: 28px;\\n  align-items: center;\\n  padding: 30px 6vw;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(38px, 8vw, 74px);\\n  line-height: 1.05;\\n}\\n.hero img {\\n  width: 100%;\\n  aspect-ratio: 3 / 2;\\n  object-fit: cover;\\n  border-radius: 40px;\\n}\\n.go {\\n  display: inline-block;\\n  padding: 15px 28px;\\n  border-radius: 14px;\\n  background: #8a35a8;\\n  color: #ffffff;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n.why {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\\n  gap: 16px;\\n  margin: 0;\\n  padding: 40px 6vw 70px;\\n  list-style: none;\\n}\\n.why li {\\n  padding: 22px;\\n  border-top: 3px solid #8a35a8;\\n  background: #e8d6f0;\\n}\\n.why b {\\n  display: block;\\n  font-size: 20px;\\n}\\n@media (min-width: 800px) {\\n  .hero {\\n    grid-template-columns: 1fr 1.2fr;\\n  }\\n}");`, solution: `body {
  margin: 0;
  background: #f7f1fa;
  color: #371645;
  font: 17px/1.55 'Palatino Linotype', Palatino, serif;
}
header {
  display: flex;
  justify-content: space-between;
  padding: 20px 6vw;
}
header a {
  color: #8a35a8;
}
.hero {
  display: grid;
  gap: 28px;
  align-items: center;
  padding: 30px 6vw;
}
h1 {
  margin: 0;
  font-size: clamp(38px, 8vw, 74px);
  line-height: 1.05;
}
.hero img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: 40px;
}
.go {
  display: inline-block;
  padding: 15px 28px;
  border-radius: 14px;
  background: #8a35a8;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
}
.why {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 0;
  padding: 40px 6vw 70px;
  list-style: none;
}
.why li {
  padding: 22px;
  border-top: 3px solid #8a35a8;
  background: #e8d6f0;
}
.why b {
  display: block;
  font-size: 20px;
}
@media (min-width: 800px) {
  .hero {
    grid-template-columns: 1fr 1.2fr;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`' } } },
    { h: { en: 'Paperplane: an app for bills', hi: 'Paperplane: bill ki app' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f0f6ff\`, letters \`#10264f\`, font \`17px/1.55 'Trebuchet MS', sans-serif\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, \`20px 6vw\` air inside
- **\`header a\`**: letters \`#2459d6\`
- **\`.hero\`**: a grid, \`28px\` between them, middle from top to bottom, \`30px 6vw\` air inside
- **\`h1\`**: no margin, letters \`clamp(38px, 8vw, 76px)\` big, line height \`1.05\`
- **\`.hero img\`**: \`100%\` wide, shape \`4 / 3\` (width to height), the picture fills its place without being squeezed, corners \`24px\`
- **\`.go\`**: stands in the line but has width and height, \`15px 28px\` air inside, corners \`12px\`, ground \`#2459d6\`, letters \`#ffffff\`, no underline, weight \`700\`
- **\`.why\`**: a grid, as many equal columns as fit, each at least \`200px\` (\`auto-fit\`), \`16px\` between them, no margin, \`40px 6vw 70px\` air inside, no points
- **\`.why li\`**: \`22px\` air inside, line above \`3px solid #2459d6\`, ground \`#d5e3ff\`
- **\`.why b\`**: a line of its own (block), letters \`20px\` big
- From \`800px\` width on: **\`.hero\`**: two equal columns`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f0f6ff\`, akshar \`#10264f\`, font \`17px/1.55 'Trebuchet MS', sans-serif\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`20px 6vw\` hawa
- **\`header a\`**: akshar \`#2459d6\`
- **\`.hero\`**: ek grid, beech mein \`28px\`, upar-neeche se beech mein, andar \`30px 6vw\` hawa
- **\`h1\`**: bina margin, akshar \`clamp(38px, 8vw, 76px)\` bade, line height \`1.05\`
- **\`.hero img\`**: \`100%\` chauda, shape \`4 / 3\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`24px\`
- **\`.go\`**: line mein khada, par chaudai-oonchai ke saath, andar \`15px 28px\` hawa, kone \`12px\`, zameen \`#2459d6\`, akshar \`#ffffff\`, underline nahi, motai \`700\`
- **\`.why\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`200px\` (\`auto-fit\`), beech mein \`16px\`, bina margin, andar \`40px 6vw 70px\` hawa, bina points
- **\`.why li\`**: andar \`22px\` hawa, upar line \`3px solid #2459d6\`, zameen \`#d5e3ff\`
- **\`.why b\`**: apni alag line (block), akshar \`20px\` bade
- \`800px\` chaudai se: **\`.hero\`**: do barabar column` }, html: `<header>
  <b>Paperplane</b>
  <a href="#more">Try it for a month</a>
</header>
<section class="hero">
  <div>
    <h1>All your bills in one quiet place</h1>
    <p>We read them, sort them, and remind you before it costs extra.</p>
    <a class="go" href="#more">Try it for a month</a>
  </div>
  <img src="photos/laptop.jpg" alt="Laptop">
</section>
<ul class="why" id="more">
  <li>
    <b>Reads</b>photos and mails</li>
  <li>
    <b>Sorts</b>by house and month</li>
  <li>
    <b>Warns</b>three days before</li>
</ul>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #f0f6ff;\\n  color: #10264f;\\n  font: 17px/1.55 'Trebuchet MS', sans-serif;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 20px 6vw;\\n}\\nheader a {\\n  color: #2459d6;\\n}\\n.hero {\\n  display: grid;\\n  gap: 28px;\\n  align-items: center;\\n  padding: 30px 6vw;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(38px, 8vw, 76px);\\n  line-height: 1.05;\\n}\\n.hero img {\\n  width: 100%;\\n  aspect-ratio: 4 / 3;\\n  object-fit: cover;\\n  border-radius: 24px;\\n}\\n.go {\\n  display: inline-block;\\n  padding: 15px 28px;\\n  border-radius: 12px;\\n  background: #2459d6;\\n  color: #ffffff;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n.why {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\\n  gap: 16px;\\n  margin: 0;\\n  padding: 40px 6vw 70px;\\n  list-style: none;\\n}\\n.why li {\\n  padding: 22px;\\n  border-top: 3px solid #2459d6;\\n  background: #d5e3ff;\\n}\\n.why b {\\n  display: block;\\n  font-size: 20px;\\n}\\n@media (min-width: 800px) {\\n  .hero {\\n    grid-template-columns: 1fr 1fr;\\n  }\\n}");`, solution: `body {
  margin: 0;
  background: #f0f6ff;
  color: #10264f;
  font: 17px/1.55 'Trebuchet MS', sans-serif;
}
header {
  display: flex;
  justify-content: space-between;
  padding: 20px 6vw;
}
header a {
  color: #2459d6;
}
.hero {
  display: grid;
  gap: 28px;
  align-items: center;
  padding: 30px 6vw;
}
h1 {
  margin: 0;
  font-size: clamp(38px, 8vw, 76px);
  line-height: 1.05;
}
.hero img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 24px;
}
.go {
  display: inline-block;
  padding: 15px 28px;
  border-radius: 12px;
  background: #2459d6;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
}
.why {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 0;
  padding: 40px 6vw 70px;
  list-style: none;
}
.why li {
  padding: 22px;
  border-top: 3px solid #2459d6;
  background: #d5e3ff;
}
.why b {
  display: block;
  font-size: 20px;
}
@media (min-width: 800px) {
  .hero {
    grid-template-columns: 1fr 1fr;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`' } } },
    { h: { en: 'Slow Kitchen: a cooking course', hi: 'Slow Kitchen: cooking course' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf1eb\`, letters \`#4a2415\`, font \`17px/1.55 system-ui, sans-serif\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, \`20px 6vw\` air inside
- **\`header a\`**: letters \`#b34a25\`
- **\`.hero\`**: a grid, \`28px\` between them, middle from top to bottom, \`30px 6vw\` air inside
- **\`h1\`**: no margin, letters \`clamp(38px, 8vw, 78px)\` big, line height \`1.05\`
- **\`.hero img\`**: \`100%\` wide, shape \`1\` (width to height), the picture fills its place without being squeezed, corners \`0px\`
- **\`.go\`**: stands in the line but has width and height, \`15px 28px\` air inside, corners \`0px\`, ground \`#b34a25\`, letters \`#ffffff\`, no underline, weight \`700\`
- **\`.why\`**: a grid, as many equal columns as fit, each at least \`200px\` (\`auto-fit\`), \`16px\` between them, no margin, \`40px 6vw 70px\` air inside, no points
- **\`.why li\`**: \`22px\` air inside, line above \`3px solid #b34a25\`, ground \`#f2d8ca\`
- **\`.why b\`**: a line of its own (block), letters \`20px\` big
- From \`800px\` width on: **\`.hero\`**: columns \`1fr 1.2fr\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf1eb\`, akshar \`#4a2415\`, font \`17px/1.55 system-ui, sans-serif\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`20px 6vw\` hawa
- **\`header a\`**: akshar \`#b34a25\`
- **\`.hero\`**: ek grid, beech mein \`28px\`, upar-neeche se beech mein, andar \`30px 6vw\` hawa
- **\`h1\`**: bina margin, akshar \`clamp(38px, 8vw, 78px)\` bade, line height \`1.05\`
- **\`.hero img\`**: \`100%\` chauda, shape \`1\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`0px\`
- **\`.go\`**: line mein khada, par chaudai-oonchai ke saath, andar \`15px 28px\` hawa, kone \`0px\`, zameen \`#b34a25\`, akshar \`#ffffff\`, underline nahi, motai \`700\`
- **\`.why\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`200px\` (\`auto-fit\`), beech mein \`16px\`, bina margin, andar \`40px 6vw 70px\` hawa, bina points
- **\`.why li\`**: andar \`22px\` hawa, upar line \`3px solid #b34a25\`, zameen \`#f2d8ca\`
- **\`.why b\`**: apni alag line (block), akshar \`20px\` bade
- \`800px\` chaudai se: **\`.hero\`**: column \`1fr 1.2fr\`` }, html: `<header>
  <b>Slow Kitchen</b>
  <a href="#more">Join on Thursday</a>
</header>
<section class="hero">
  <div>
    <h1>Cook one thing well</h1>
    <p>A course with twelve evenings, one pan, and people who also burn onions.</p>
    <a class="go" href="#more">Join on Thursday</a>
  </div>
  <img src="photos/cookbook.jpg" alt="Cookbook on a dark table">
</section>
<ul class="why" id="more">
  <li>
    <b>Week 1</b>onions, honestly</li>
  <li>
    <b>Week 6</b>rice without fear</li>
  <li>
    <b>Week 12</b>guests</li>
</ul>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf1eb;\\n  color: #4a2415;\\n  font: 17px/1.55 system-ui, sans-serif;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 20px 6vw;\\n}\\nheader a {\\n  color: #b34a25;\\n}\\n.hero {\\n  display: grid;\\n  gap: 28px;\\n  align-items: center;\\n  padding: 30px 6vw;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(38px, 8vw, 78px);\\n  line-height: 1.05;\\n}\\n.hero img {\\n  width: 100%;\\n  aspect-ratio: 1;\\n  object-fit: cover;\\n  border-radius: 0px;\\n}\\n.go {\\n  display: inline-block;\\n  padding: 15px 28px;\\n  border-radius: 0px;\\n  background: #b34a25;\\n  color: #ffffff;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n.why {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\\n  gap: 16px;\\n  margin: 0;\\n  padding: 40px 6vw 70px;\\n  list-style: none;\\n}\\n.why li {\\n  padding: 22px;\\n  border-top: 3px solid #b34a25;\\n  background: #f2d8ca;\\n}\\n.why b {\\n  display: block;\\n  font-size: 20px;\\n}\\n@media (min-width: 800px) {\\n  .hero {\\n    grid-template-columns: 1fr 1.2fr;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #fbf1eb;
  color: #4a2415;
  font: 17px/1.55 system-ui, sans-serif;
}
header {
  display: flex;
  justify-content: space-between;
  padding: 20px 6vw;
}
header a {
  color: #b34a25;
}
.hero {
  display: grid;
  gap: 28px;
  align-items: center;
  padding: 30px 6vw;
}
h1 {
  margin: 0;
  font-size: clamp(38px, 8vw, 78px);
  line-height: 1.05;
}
.hero img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 0px;
}
.go {
  display: inline-block;
  padding: 15px 28px;
  border-radius: 0px;
  background: #b34a25;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
}
.why {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 0;
  padding: 40px 6vw 70px;
  list-style: none;
}
.why li {
  padding: 22px;
  border-top: 3px solid #b34a25;
  background: #f2d8ca;
}
.why b {
  display: block;
  font-size: 20px;
}
@media (min-width: 800px) {
  .hero {
    grid-template-columns: 1fr 1.2fr;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`' } } },
    { h: { en: 'Leaf and Water: natural skin care', hi: 'Leaf and Water: natural skin care' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eefaf5\`, letters \`#0f3d36\`, font \`17px/1.55 Georgia, serif\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, \`20px 6vw\` air inside
- **\`header a\`**: letters \`#0f7f69\`
- **\`.hero\`**: a grid, \`28px\` between them, middle from top to bottom, \`30px 6vw\` air inside
- **\`h1\`**: no margin, letters \`clamp(38px, 8vw, 80px)\` big, line height \`1.05\`
- **\`.hero img\`**: \`100%\` wide, shape \`4 / 5\` (width to height), the picture fills its place without being squeezed, corners \`200px\`
- **\`.go\`**: stands in the line but has width and height, \`15px 28px\` air inside, ends round like a pill (\`99px\`), ground \`#0f7f69\`, letters \`#ffffff\`, no underline, weight \`700\`
- **\`.why\`**: a grid, as many equal columns as fit, each at least \`200px\` (\`auto-fit\`), \`16px\` between them, no margin, \`40px 6vw 70px\` air inside, no points
- **\`.why li\`**: \`22px\` air inside, line above \`3px solid #0f7f69\`, ground \`#cdeee2\`
- **\`.why b\`**: a line of its own (block), letters \`20px\` big
- From \`800px\` width on: **\`.hero\`**: two equal columns`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eefaf5\`, akshar \`#0f3d36\`, font \`17px/1.55 Georgia, serif\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`20px 6vw\` hawa
- **\`header a\`**: akshar \`#0f7f69\`
- **\`.hero\`**: ek grid, beech mein \`28px\`, upar-neeche se beech mein, andar \`30px 6vw\` hawa
- **\`h1\`**: bina margin, akshar \`clamp(38px, 8vw, 80px)\` bade, line height \`1.05\`
- **\`.hero img\`**: \`100%\` chauda, shape \`4 / 5\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`200px\`
- **\`.go\`**: line mein khada, par chaudai-oonchai ke saath, andar \`15px 28px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#0f7f69\`, akshar \`#ffffff\`, underline nahi, motai \`700\`
- **\`.why\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`200px\` (\`auto-fit\`), beech mein \`16px\`, bina margin, andar \`40px 6vw 70px\` hawa, bina points
- **\`.why li\`**: andar \`22px\` hawa, upar line \`3px solid #0f7f69\`, zameen \`#cdeee2\`
- **\`.why b\`**: apni alag line (block), akshar \`20px\` bade
- \`800px\` chaudai se: **\`.hero\`**: do barabar column` }, html: `<header>
  <b>Leaf and Water</b>
  <a href="#more">Read the label</a>
</header>
<section class="hero">
  <div>
    <h1>Skin care with five ingredients</h1>
    <p>If you cannot pronounce it, it is not in the bottle.</p>
    <a class="go" href="#more">Read the label</a>
  </div>
  <img src="photos/serum.jpg" alt="Bottle of serum">
</section>
<ul class="why" id="more">
  <li>
    <b>Aloe</b>from our garden</li>
  <li>
    <b>Oil</b>cold pressed</li>
  <li>
    <b>Nothing</b>no perfume, no colour</li>
</ul>`, starter: `body {

}
header {

}
header a {

}
.hero {

}
h1 {

}
.hero img {

}
.go {

}
.why {

}
.why li {

}
.why b {

}
@media (min-width: 800px) {
  .hero {

  }
}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eefaf5;\\n  color: #0f3d36;\\n  font: 17px/1.55 Georgia, serif;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 20px 6vw;\\n}\\nheader a {\\n  color: #0f7f69;\\n}\\n.hero {\\n  display: grid;\\n  gap: 28px;\\n  align-items: center;\\n  padding: 30px 6vw;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(38px, 8vw, 80px);\\n  line-height: 1.05;\\n}\\n.hero img {\\n  width: 100%;\\n  aspect-ratio: 4 / 5;\\n  object-fit: cover;\\n  border-radius: 200px;\\n}\\n.go {\\n  display: inline-block;\\n  padding: 15px 28px;\\n  border-radius: 99px;\\n  background: #0f7f69;\\n  color: #ffffff;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n.why {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\\n  gap: 16px;\\n  margin: 0;\\n  padding: 40px 6vw 70px;\\n  list-style: none;\\n}\\n.why li {\\n  padding: 22px;\\n  border-top: 3px solid #0f7f69;\\n  background: #cdeee2;\\n}\\n.why b {\\n  display: block;\\n  font-size: 20px;\\n}\\n@media (min-width: 800px) {\\n  .hero {\\n    grid-template-columns: 1fr 1fr;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #eefaf5;
  color: #0f3d36;
  font: 17px/1.55 Georgia, serif;
}
header {
  display: flex;
  justify-content: space-between;
  padding: 20px 6vw;
}
header a {
  color: #0f7f69;
}
.hero {
  display: grid;
  gap: 28px;
  align-items: center;
  padding: 30px 6vw;
}
h1 {
  margin: 0;
  font-size: clamp(38px, 8vw, 80px);
  line-height: 1.05;
}
.hero img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 200px;
}
.go {
  display: inline-block;
  padding: 15px 28px;
  border-radius: 99px;
  background: #0f7f69;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
}
.why {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 0;
  padding: 40px 6vw 70px;
  list-style: none;
}
.why li {
  padding: 22px;
  border-top: 3px solid #0f7f69;
  background: #cdeee2;
}
.why b {
  display: block;
  font-size: 20px;
}
@media (min-width: 800px) {
  .hero {
    grid-template-columns: 1fr 1fr;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`' } } },
    { h: { en: 'Silence Works: headphones', hi: 'Silence Works: headphones' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#121317\`, letters \`#f1efe9\`, font \`17px/1.55 Verdana, sans-serif\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, \`20px 6vw\` air inside
- **\`header a\`**: letters \`#e8b04b\`
- **\`.hero\`**: a grid, \`28px\` between them, middle from top to bottom, \`30px 6vw\` air inside
- **\`h1\`**: no margin, letters \`clamp(38px, 8vw, 82px)\` big, line height \`1.05\`
- **\`.hero img\`**: \`100%\` wide, shape \`3 / 2\` (width to height), the picture fills its place without being squeezed, corners \`40px\`
- **\`.go\`**: stands in the line but has width and height, \`15px 28px\` air inside, corners \`14px\`, ground \`#e8b04b\`, letters \`#1a1303\`, no underline, weight \`700\`
- **\`.why\`**: a grid, as many equal columns as fit, each at least \`200px\` (\`auto-fit\`), \`16px\` between them, no margin, \`40px 6vw 70px\` air inside, no points
- **\`.why li\`**: \`22px\` air inside, line above \`3px solid #e8b04b\`, ground \`#24262d\`
- **\`.why b\`**: a line of its own (block), letters \`20px\` big
- From \`800px\` width on: **\`.hero\`**: columns \`1fr 1.2fr\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#121317\`, akshar \`#f1efe9\`, font \`17px/1.55 Verdana, sans-serif\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`20px 6vw\` hawa
- **\`header a\`**: akshar \`#e8b04b\`
- **\`.hero\`**: ek grid, beech mein \`28px\`, upar-neeche se beech mein, andar \`30px 6vw\` hawa
- **\`h1\`**: bina margin, akshar \`clamp(38px, 8vw, 82px)\` bade, line height \`1.05\`
- **\`.hero img\`**: \`100%\` chauda, shape \`3 / 2\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`40px\`
- **\`.go\`**: line mein khada, par chaudai-oonchai ke saath, andar \`15px 28px\` hawa, kone \`14px\`, zameen \`#e8b04b\`, akshar \`#1a1303\`, underline nahi, motai \`700\`
- **\`.why\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`200px\` (\`auto-fit\`), beech mein \`16px\`, bina margin, andar \`40px 6vw 70px\` hawa, bina points
- **\`.why li\`**: andar \`22px\` hawa, upar line \`3px solid #e8b04b\`, zameen \`#24262d\`
- **\`.why b\`**: apni alag line (block), akshar \`20px\` bade
- \`800px\` chaudai se: **\`.hero\`**: column \`1fr 1.2fr\`` }, html: `<header>
  <b>Silence Works</b>
  <a href="#more">Listen in the shop</a>
</header>
<section class="hero">
  <div>
    <h1>Hear less, notice more</h1>
    <p>Headphones that switch the train off and leave the birds on.</p>
    <a class="go" href="#more">Listen in the shop</a>
  </div>
  <img src="photos/headphones.jpg" alt="Headphones">
</section>
<ul class="why" id="more">
  <li>
    <b>40 h</b>with one charge</li>
  <li>
    <b>250 g</b>lighter than a book</li>
  <li>
    <b>5 years</b>we repair them</li>
</ul>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #121317;\\n  color: #f1efe9;\\n  font: 17px/1.55 Verdana, sans-serif;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 20px 6vw;\\n}\\nheader a {\\n  color: #e8b04b;\\n}\\n.hero {\\n  display: grid;\\n  gap: 28px;\\n  align-items: center;\\n  padding: 30px 6vw;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(38px, 8vw, 82px);\\n  line-height: 1.05;\\n}\\n.hero img {\\n  width: 100%;\\n  aspect-ratio: 3 / 2;\\n  object-fit: cover;\\n  border-radius: 40px;\\n}\\n.go {\\n  display: inline-block;\\n  padding: 15px 28px;\\n  border-radius: 14px;\\n  background: #e8b04b;\\n  color: #1a1303;\\n  text-decoration: none;\\n  font-weight: 700;\\n}\\n.why {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\\n  gap: 16px;\\n  margin: 0;\\n  padding: 40px 6vw 70px;\\n  list-style: none;\\n}\\n.why li {\\n  padding: 22px;\\n  border-top: 3px solid #e8b04b;\\n  background: #24262d;\\n}\\n.why b {\\n  display: block;\\n  font-size: 20px;\\n}\\n@media (min-width: 800px) {\\n  .hero {\\n    grid-template-columns: 1fr 1.2fr;\\n  }\\n}");', solution: `body {
  margin: 0;
  background: #121317;
  color: #f1efe9;
  font: 17px/1.55 Verdana, sans-serif;
}
header {
  display: flex;
  justify-content: space-between;
  padding: 20px 6vw;
}
header a {
  color: #e8b04b;
}
.hero {
  display: grid;
  gap: 28px;
  align-items: center;
  padding: 30px 6vw;
}
h1 {
  margin: 0;
  font-size: clamp(38px, 8vw, 82px);
  line-height: 1.05;
}
.hero img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: 40px;
}
.go {
  display: inline-block;
  padding: 15px 28px;
  border-radius: 14px;
  background: #e8b04b;
  color: #1a1303;
  text-decoration: none;
  font-weight: 700;
}
.why {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 0;
  padding: 40px 6vw 70px;
  list-style: none;
}
.why li {
  padding: 22px;
  border-top: 3px solid #e8b04b;
  background: #24262d;
}
.why b {
  display: block;
  font-size: 20px;
}
@media (min-width: 800px) {
  .hero {
    grid-template-columns: 1fr 1.2fr;
  }
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `justify-content`, `padding`, `gap`, `align-items`, `font-size`, `line-height`, `width`, `aspect-ratio`, `object-fit`, `border-radius`, `text-decoration`, `font-weight`, `grid-template-columns`, `list-style`, `border-top`' } } },
  ],
};
