export default {
  id: 'css-site-shop',
  title: { en: 'Websites: a shelf in the net', hi: 'Websites: Net ki dukaan' },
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
    { h: { en: 'Kiln Street: a shop for cups', hi: 'Kiln Street: cup ki dukaan' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf5ea\`, letters \`#3b2a1a\`, font \`16px/1.5 system-ui, sans-serif\`
- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px 5vw\` air inside, ground \`#fbf5ea\`, line below \`1px solid #f0e0c8\`
- **\`header button\`**: \`10px 18px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#3b2a1a\`, letters \`#fbf5ea\`, font \`600 15px system-ui\`
- **\`.top\`**: outer distance \`0 5vw\`, \`44px 26px\` air inside, corners \`30px\`, ground \`#f0e0c8\`
- **\`.top h1\`**: no margin, at most \`14ch\` wide, letters \`clamp(34px, 8vw, 62px)\` big, line height \`1.04\`
- **\`main\`**: a grid, as many equal columns as fit, each at least \`200px\` (\`auto-fill\`), \`20px\` between them, \`40px 5vw 80px\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, shape \`1\` (width to height), the picture fills its place without being squeezed, corners \`22px\`, \`filter\` changes in \`0.3s\`
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: outer distance \`12px 0 0\`, letters \`18px\` big
- **\`article p\`**: no margin, letters \`#a8501f\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf5ea\`, akshar \`#3b2a1a\`, font \`16px/1.5 system-ui, sans-serif\`
- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`14px 5vw\` hawa, zameen \`#fbf5ea\`, neeche line \`1px solid #f0e0c8\`
- **\`header button\`**: andar \`10px 18px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#3b2a1a\`, akshar \`#fbf5ea\`, font \`600 15px system-ui\`
- **\`.top\`**: bahar \`0 5vw\` doori, andar \`44px 26px\` hawa, kone \`30px\`, zameen \`#f0e0c8\`
- **\`.top h1\`**: bina margin, zyada se zyada \`14ch\` chauda, akshar \`clamp(34px, 8vw, 62px)\` bade, line height \`1.04\`
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`200px\` (\`auto-fill\`), beech mein \`20px\`, andar \`40px 5vw 80px\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, shape \`1\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`22px\`, \`filter\` \`0.3s\` mein badle
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: bahar \`12px 0 0\` doori, akshar \`18px\` bade
- **\`article p\`**: bina margin, akshar \`#a8501f\`, motai \`700\`` }, html: `<header>
  <b>Kiln Street</b>
  <button>Bag (2)</button>
</header>
<section class="top">
  <h1>Things for slow mornings</h1>
  <p>Everything in this shop was made by somebody whose name we know.</p>
</section>
<main>
  <article>
    <img src="photos/cup.jpg" alt="Morning cup">
    <h2>Morning cup</h2>
    <p>₹350</p>
  </article>
  <article>
    <img src="photos/beans.jpg" alt="Monsoon beans">
    <h2>Monsoon beans</h2>
    <p>₹640</p>
  </article>
  <article>
    <img src="photos/cookbook.jpg" alt="The slow kitchen">
    <h2>The slow kitchen</h2>
    <p>₹780</p>
  </article>
</main>`, starter: `body {

}
header {

}
header button {

}
.top {

}
.top h1 {

}
main {

}
article img {

}
article:hover img {

}
article h2 {

}
article p {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf5ea;\\n  color: #3b2a1a;\\n  font: 16px/1.5 system-ui, sans-serif;\\n}\\nheader {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 14px 5vw;\\n  background: #fbf5ea;\\n  border-bottom: 1px solid #f0e0c8;\\n}\\nheader button {\\n  padding: 10px 18px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #3b2a1a;\\n  color: #fbf5ea;\\n  font: 600 15px system-ui;\\n}\\n.top {\\n  margin: 0 5vw;\\n  padding: 44px 26px;\\n  border-radius: 30px;\\n  background: #f0e0c8;\\n}\\n.top h1 {\\n  margin: 0;\\n  max-width: 14ch;\\n  font-size: clamp(34px, 8vw, 62px);\\n  line-height: 1.04;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\\n  gap: 20px;\\n  padding: 40px 5vw 80px;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 1;\\n  object-fit: cover;\\n  border-radius: 22px;\\n  transition: filter 0.3s;\\n}\\narticle:hover img {\\n  filter: brightness(0.86);\\n}\\narticle h2 {\\n  margin: 12px 0 0;\\n  font-size: 18px;\\n}\\narticle p {\\n  margin: 0;\\n  color: #a8501f;\\n  font-weight: 700;\\n}");', solution: `body {
  margin: 0;
  background: #fbf5ea;
  color: #3b2a1a;
  font: 16px/1.5 system-ui, sans-serif;
}
header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 5vw;
  background: #fbf5ea;
  border-bottom: 1px solid #f0e0c8;
}
header button {
  padding: 10px 18px;
  border: 0;
  border-radius: 99px;
  background: #3b2a1a;
  color: #fbf5ea;
  font: 600 15px system-ui;
}
.top {
  margin: 0 5vw;
  padding: 44px 26px;
  border-radius: 30px;
  background: #f0e0c8;
}
.top h1 {
  margin: 0;
  max-width: 14ch;
  font-size: clamp(34px, 8vw, 62px);
  line-height: 1.04;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  padding: 40px 5vw 80px;
}
article img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 22px;
  transition: filter 0.3s;
}
article:hover img {
  filter: brightness(0.86);
}
article h2 {
  margin: 12px 0 0;
  font-size: 18px;
}
article p {
  margin: 0;
  color: #a8501f;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`' } } },
    { h: { en: 'Meridian: watches and rings', hi: 'Meridian: ghadi aur ring' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f3f4f6\`, letters \`#1f2733\`, font \`16px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px 5vw\` air inside, ground \`#f3f4f6\`, line below \`1px solid #dde2e9\`
- **\`header button\`**: \`10px 18px\` air inside, no border, corners \`8px\`, ground \`#1f2733\`, letters \`#f3f4f6\`, font \`600 15px system-ui\`
- **\`.top\`**: outer distance \`0 5vw\`, \`46px 26px\` air inside, corners \`0px\`, ground \`#dde2e9\`
- **\`.top h1\`**: no margin, at most \`14ch\` wide, letters \`clamp(34px, 8vw, 63px)\` big, line height \`1.04\`
- **\`main\`**: a grid, as many equal columns as fit, each at least \`205px\` (\`auto-fill\`), \`21px\` between them, \`40px 5vw 80px\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, shape \`4 / 5\` (width to height), the picture fills its place without being squeezed, corners \`0px\`, \`filter\` changes in \`0.3s\`
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: outer distance \`12px 0 0\`, letters \`18px\` big
- **\`article p\`**: no margin, letters \`#4a5f7d\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f3f4f6\`, akshar \`#1f2733\`, font \`16px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`14px 5vw\` hawa, zameen \`#f3f4f6\`, neeche line \`1px solid #dde2e9\`
- **\`header button\`**: andar \`10px 18px\` hawa, bina border, kone \`8px\`, zameen \`#1f2733\`, akshar \`#f3f4f6\`, font \`600 15px system-ui\`
- **\`.top\`**: bahar \`0 5vw\` doori, andar \`46px 26px\` hawa, kone \`0px\`, zameen \`#dde2e9\`
- **\`.top h1\`**: bina margin, zyada se zyada \`14ch\` chauda, akshar \`clamp(34px, 8vw, 63px)\` bade, line height \`1.04\`
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`205px\` (\`auto-fill\`), beech mein \`21px\`, andar \`40px 5vw 80px\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, shape \`4 / 5\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`0px\`, \`filter\` \`0.3s\` mein badle
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: bahar \`12px 0 0\` doori, akshar \`18px\` bade
- **\`article p\`**: bina margin, akshar \`#4a5f7d\`, motai \`700\`` }, html: `<header>
  <b>Meridian</b>
  <button>Bag (0)</button>
</header>
<section class="top">
  <h1>Small things that stay</h1>
  <p>Bought once, repaired often, given to somebody later.</p>
</section>
<main>
  <article>
    <img src="photos/watch.jpg" alt="Watch, black">
    <h2>Watch, black</h2>
    <p>₹18,400</p>
  </article>
  <article>
    <img src="photos/ring.jpg" alt="Ring, one line">
    <h2>Ring, one line</h2>
    <p>₹9,200</p>
  </article>
  <article>
    <img src="photos/perfume.jpg" alt="Night Jasmine">
    <h2>Night Jasmine</h2>
    <p>₹6,400</p>
  </article>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #f3f4f6;\\n  color: #1f2733;\\n  font: 16px/1.5 'Palatino Linotype', Palatino, serif;\\n}\\nheader {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 14px 5vw;\\n  background: #f3f4f6;\\n  border-bottom: 1px solid #dde2e9;\\n}\\nheader button {\\n  padding: 10px 18px;\\n  border: 0;\\n  border-radius: 8px;\\n  background: #1f2733;\\n  color: #f3f4f6;\\n  font: 600 15px system-ui;\\n}\\n.top {\\n  margin: 0 5vw;\\n  padding: 46px 26px;\\n  border-radius: 0px;\\n  background: #dde2e9;\\n}\\n.top h1 {\\n  margin: 0;\\n  max-width: 14ch;\\n  font-size: clamp(34px, 8vw, 63px);\\n  line-height: 1.04;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fill, minmax(205px, 1fr));\\n  gap: 21px;\\n  padding: 40px 5vw 80px;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 5;\\n  object-fit: cover;\\n  border-radius: 0px;\\n  transition: filter 0.3s;\\n}\\narticle:hover img {\\n  filter: brightness(0.86);\\n}\\narticle h2 {\\n  margin: 12px 0 0;\\n  font-size: 18px;\\n}\\narticle p {\\n  margin: 0;\\n  color: #4a5f7d;\\n  font-weight: 700;\\n}");`, solution: `body {
  margin: 0;
  background: #f3f4f6;
  color: #1f2733;
  font: 16px/1.5 'Palatino Linotype', Palatino, serif;
}
header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 5vw;
  background: #f3f4f6;
  border-bottom: 1px solid #dde2e9;
}
header button {
  padding: 10px 18px;
  border: 0;
  border-radius: 8px;
  background: #1f2733;
  color: #f3f4f6;
  font: 600 15px system-ui;
}
.top {
  margin: 0 5vw;
  padding: 46px 26px;
  border-radius: 0px;
  background: #dde2e9;
}
.top h1 {
  margin: 0;
  max-width: 14ch;
  font-size: clamp(34px, 8vw, 63px);
  line-height: 1.04;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(205px, 1fr));
  gap: 21px;
  padding: 40px 5vw 80px;
}
article img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 0px;
  transition: filter 0.3s;
}
article:hover img {
  filter: brightness(0.86);
}
article h2 {
  margin: 12px 0 0;
  font-size: 18px;
}
article p {
  margin: 0;
  color: #4a5f7d;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`' } } },
    { h: { en: 'Petal: skin care', hi: 'Petal: skin care' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fff1f4\`, letters \`#571430\`, font \`16px/1.5 Georgia, serif\`
- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px 5vw\` air inside, ground \`#fff1f4\`, line below \`1px solid #ffd6df\`
- **\`header button\`**: \`10px 18px\` air inside, no border, corners \`0px\`, ground \`#571430\`, letters \`#fff1f4\`, font \`600 15px system-ui\`
- **\`.top\`**: outer distance \`0 5vw\`, \`48px 26px\` air inside, corners \`18px\`, ground \`#ffd6df\`
- **\`.top h1\`**: no margin, at most \`14ch\` wide, letters \`clamp(34px, 8vw, 64px)\` big, line height \`1.04\`
- **\`main\`**: a grid, as many equal columns as fit, each at least \`210px\` (\`auto-fill\`), \`22px\` between them, \`40px 5vw 80px\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, shape \`3 / 4\` (width to height), the picture fills its place without being squeezed, corners \`12px\`, \`filter\` changes in \`0.3s\`
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: outer distance \`12px 0 0\`, letters \`18px\` big
- **\`article p\`**: no margin, letters \`#c92a5f\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fff1f4\`, akshar \`#571430\`, font \`16px/1.5 Georgia, serif\`
- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`14px 5vw\` hawa, zameen \`#fff1f4\`, neeche line \`1px solid #ffd6df\`
- **\`header button\`**: andar \`10px 18px\` hawa, bina border, kone \`0px\`, zameen \`#571430\`, akshar \`#fff1f4\`, font \`600 15px system-ui\`
- **\`.top\`**: bahar \`0 5vw\` doori, andar \`48px 26px\` hawa, kone \`18px\`, zameen \`#ffd6df\`
- **\`.top h1\`**: bina margin, zyada se zyada \`14ch\` chauda, akshar \`clamp(34px, 8vw, 64px)\` bade, line height \`1.04\`
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`210px\` (\`auto-fill\`), beech mein \`22px\`, andar \`40px 5vw 80px\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, shape \`3 / 4\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`12px\`, \`filter\` \`0.3s\` mein badle
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: bahar \`12px 0 0\` doori, akshar \`18px\` bade
- **\`article p\`**: bina margin, akshar \`#c92a5f\`, motai \`700\`` }, html: `<header>
  <b>Petal</b>
  <button>Bag (1)</button>
</header>
<section class="top">
  <h1>Soft things for loud days</h1>
  <p>Five ingredients at most. We counted.</p>
</section>
<main>
  <article>
    <img src="photos/serum.jpg" alt="Serum">
    <h2>Serum</h2>
    <p>₹890</p>
  </article>
  <article>
    <img src="photos/perfume.jpg" alt="Dusk">
    <h2>Dusk</h2>
    <p>₹3,200</p>
  </article>
  <article>
    <img src="photos/strawberry.jpg" alt="Berry balm">
    <h2>Berry balm</h2>
    <p>₹260</p>
  </article>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fff1f4;\\n  color: #571430;\\n  font: 16px/1.5 Georgia, serif;\\n}\\nheader {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 14px 5vw;\\n  background: #fff1f4;\\n  border-bottom: 1px solid #ffd6df;\\n}\\nheader button {\\n  padding: 10px 18px;\\n  border: 0;\\n  border-radius: 0px;\\n  background: #571430;\\n  color: #fff1f4;\\n  font: 600 15px system-ui;\\n}\\n.top {\\n  margin: 0 5vw;\\n  padding: 48px 26px;\\n  border-radius: 18px;\\n  background: #ffd6df;\\n}\\n.top h1 {\\n  margin: 0;\\n  max-width: 14ch;\\n  font-size: clamp(34px, 8vw, 64px);\\n  line-height: 1.04;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));\\n  gap: 22px;\\n  padding: 40px 5vw 80px;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 3 / 4;\\n  object-fit: cover;\\n  border-radius: 12px;\\n  transition: filter 0.3s;\\n}\\narticle:hover img {\\n  filter: brightness(0.86);\\n}\\narticle h2 {\\n  margin: 12px 0 0;\\n  font-size: 18px;\\n}\\narticle p {\\n  margin: 0;\\n  color: #c92a5f;\\n  font-weight: 700;\\n}");', solution: `body {
  margin: 0;
  background: #fff1f4;
  color: #571430;
  font: 16px/1.5 Georgia, serif;
}
header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 5vw;
  background: #fff1f4;
  border-bottom: 1px solid #ffd6df;
}
header button {
  padding: 10px 18px;
  border: 0;
  border-radius: 0px;
  background: #571430;
  color: #fff1f4;
  font: 600 15px system-ui;
}
.top {
  margin: 0 5vw;
  padding: 48px 26px;
  border-radius: 18px;
  background: #ffd6df;
}
.top h1 {
  margin: 0;
  max-width: 14ch;
  font-size: clamp(34px, 8vw, 64px);
  line-height: 1.04;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 22px;
  padding: 40px 5vw 80px;
}
article img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 12px;
  transition: filter 0.3s;
}
article:hover img {
  filter: brightness(0.86);
}
article h2 {
  margin: 12px 0 0;
  font-size: 18px;
}
article p {
  margin: 0;
  color: #c92a5f;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`' } } },
    { h: { en: 'Second Life: repaired electronics', hi: 'Second Life: repaired electronics' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f0f6ff\`, letters \`#10264f\`, font \`16px/1.5 'Trebuchet MS', sans-serif\`
- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px 5vw\` air inside, ground \`#f0f6ff\`, line below \`1px solid #d5e3ff\`
- **\`header button\`**: \`10px 18px\` air inside, no border, corners \`14px\`, ground \`#10264f\`, letters \`#f0f6ff\`, font \`600 15px system-ui\`
- **\`.top\`**: outer distance \`0 5vw\`, \`50px 26px\` air inside, corners \`44px\`, ground \`#d5e3ff\`
- **\`.top h1\`**: no margin, at most \`14ch\` wide, letters \`clamp(34px, 8vw, 65px)\` big, line height \`1.04\`
- **\`main\`**: a grid, as many equal columns as fit, each at least \`215px\` (\`auto-fill\`), \`23px\` between them, \`40px 5vw 80px\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, shape \`5 / 4\` (width to height), the picture fills its place without being squeezed, corners \`30px\`, \`filter\` changes in \`0.3s\`
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: outer distance \`12px 0 0\`, letters \`18px\` big
- **\`article p\`**: no margin, letters \`#2459d6\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f0f6ff\`, akshar \`#10264f\`, font \`16px/1.5 'Trebuchet MS', sans-serif\`
- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`14px 5vw\` hawa, zameen \`#f0f6ff\`, neeche line \`1px solid #d5e3ff\`
- **\`header button\`**: andar \`10px 18px\` hawa, bina border, kone \`14px\`, zameen \`#10264f\`, akshar \`#f0f6ff\`, font \`600 15px system-ui\`
- **\`.top\`**: bahar \`0 5vw\` doori, andar \`50px 26px\` hawa, kone \`44px\`, zameen \`#d5e3ff\`
- **\`.top h1\`**: bina margin, zyada se zyada \`14ch\` chauda, akshar \`clamp(34px, 8vw, 65px)\` bade, line height \`1.04\`
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`215px\` (\`auto-fill\`), beech mein \`23px\`, andar \`40px 5vw 80px\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, shape \`5 / 4\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`30px\`, \`filter\` \`0.3s\` mein badle
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: bahar \`12px 0 0\` doori, akshar \`18px\` bade
- **\`article p\`**: bina margin, akshar \`#2459d6\`, motai \`700\`` }, html: `<header>
  <b>Second Life</b>
  <button>Bag (3)</button>
</header>
<section class="top">
  <h1>Repaired, tested, loved again</h1>
  <p>Every machine has a small card with what was broken.</p>
</section>
<main>
  <article>
    <img src="photos/headphones.jpg" alt="Headphones">
    <h2>Headphones</h2>
    <p>₹4,100</p>
  </article>
  <article>
    <img src="photos/laptop.jpg" alt="Laptop">
    <h2>Laptop</h2>
    <p>₹22,000</p>
  </article>
  <article>
    <img src="photos/cameras.jpg" alt="Two cameras">
    <h2>Two cameras</h2>
    <p>₹7,500</p>
  </article>
</main>`, starter: `body {

}
header {

}
header button {

}
.top {

}
.top h1 {

}
main {

}
article img {

}
article:hover img {

}
article h2 {

}
article p {

}`, test: `return sheet("body {\\n  margin: 0;\\n  background: #f0f6ff;\\n  color: #10264f;\\n  font: 16px/1.5 'Trebuchet MS', sans-serif;\\n}\\nheader {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 14px 5vw;\\n  background: #f0f6ff;\\n  border-bottom: 1px solid #d5e3ff;\\n}\\nheader button {\\n  padding: 10px 18px;\\n  border: 0;\\n  border-radius: 14px;\\n  background: #10264f;\\n  color: #f0f6ff;\\n  font: 600 15px system-ui;\\n}\\n.top {\\n  margin: 0 5vw;\\n  padding: 50px 26px;\\n  border-radius: 44px;\\n  background: #d5e3ff;\\n}\\n.top h1 {\\n  margin: 0;\\n  max-width: 14ch;\\n  font-size: clamp(34px, 8vw, 65px);\\n  line-height: 1.04;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));\\n  gap: 23px;\\n  padding: 40px 5vw 80px;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 5 / 4;\\n  object-fit: cover;\\n  border-radius: 30px;\\n  transition: filter 0.3s;\\n}\\narticle:hover img {\\n  filter: brightness(0.86);\\n}\\narticle h2 {\\n  margin: 12px 0 0;\\n  font-size: 18px;\\n}\\narticle p {\\n  margin: 0;\\n  color: #2459d6;\\n  font-weight: 700;\\n}");`, solution: `body {
  margin: 0;
  background: #f0f6ff;
  color: #10264f;
  font: 16px/1.5 'Trebuchet MS', sans-serif;
}
header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 5vw;
  background: #f0f6ff;
  border-bottom: 1px solid #d5e3ff;
}
header button {
  padding: 10px 18px;
  border: 0;
  border-radius: 14px;
  background: #10264f;
  color: #f0f6ff;
  font: 600 15px system-ui;
}
.top {
  margin: 0 5vw;
  padding: 50px 26px;
  border-radius: 44px;
  background: #d5e3ff;
}
.top h1 {
  margin: 0;
  max-width: 14ch;
  font-size: clamp(34px, 8vw, 65px);
  line-height: 1.04;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
  gap: 23px;
  padding: 40px 5vw 80px;
}
article img {
  display: block;
  width: 100%;
  aspect-ratio: 5 / 4;
  object-fit: cover;
  border-radius: 30px;
  transition: filter 0.3s;
}
article:hover img {
  filter: brightness(0.86);
}
article h2 {
  margin: 12px 0 0;
  font-size: 18px;
}
article p {
  margin: 0;
  color: #2459d6;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`' } } },
    { h: { en: 'Paper and Lead: a paper shop', hi: 'Paper and Lead: kaagaz ki dukaan' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f7f1fa\`, letters \`#371645\`, font \`16px/1.5 Verdana, sans-serif\`
- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px 5vw\` air inside, ground \`#f7f1fa\`, line below \`1px solid #e8d6f0\`
- **\`header button\`**: \`10px 18px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#371645\`, letters \`#f7f1fa\`, font \`600 15px system-ui\`
- **\`.top\`**: outer distance \`0 5vw\`, \`52px 26px\` air inside, corners \`30px\`, ground \`#e8d6f0\`
- **\`.top h1\`**: no margin, at most \`14ch\` wide, letters \`clamp(34px, 8vw, 66px)\` big, line height \`1.04\`
- **\`main\`**: a grid, as many equal columns as fit, each at least \`220px\` (\`auto-fill\`), \`24px\` between them, \`40px 5vw 80px\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, shape \`1\` (width to height), the picture fills its place without being squeezed, corners \`22px\`, \`filter\` changes in \`0.3s\`
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: outer distance \`12px 0 0\`, letters \`18px\` big
- **\`article p\`**: no margin, letters \`#8a35a8\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f7f1fa\`, akshar \`#371645\`, font \`16px/1.5 Verdana, sans-serif\`
- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`14px 5vw\` hawa, zameen \`#f7f1fa\`, neeche line \`1px solid #e8d6f0\`
- **\`header button\`**: andar \`10px 18px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#371645\`, akshar \`#f7f1fa\`, font \`600 15px system-ui\`
- **\`.top\`**: bahar \`0 5vw\` doori, andar \`52px 26px\` hawa, kone \`30px\`, zameen \`#e8d6f0\`
- **\`.top h1\`**: bina margin, zyada se zyada \`14ch\` chauda, akshar \`clamp(34px, 8vw, 66px)\` bade, line height \`1.04\`
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`220px\` (\`auto-fill\`), beech mein \`24px\`, andar \`40px 5vw 80px\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, shape \`1\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`22px\`, \`filter\` \`0.3s\` mein badle
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: bahar \`12px 0 0\` doori, akshar \`18px\` bade
- **\`article p\`**: bina margin, akshar \`#8a35a8\`, motai \`700\`` }, html: `<header>
  <b>Paper and Lead</b>
  <button>Bag (5)</button>
</header>
<section class="top">
  <h1>For people who still write</h1>
  <p>Pencils, sharpened by hand. Yes, we have a machine. No, we do not use it.</p>
</section>
<main>
  <article>
    <img src="photos/pencils.jpg" alt="Twelve colours">
    <h2>Twelve colours</h2>
    <p>₹240</p>
  </article>
  <article>
    <img src="photos/stationery.jpg" alt="Letter set">
    <h2>Letter set</h2>
    <p>₹420</p>
  </article>
  <article>
    <img src="photos/pencil.jpg" alt="One good pencil">
    <h2>One good pencil</h2>
    <p>₹35</p>
  </article>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f7f1fa;\\n  color: #371645;\\n  font: 16px/1.5 Verdana, sans-serif;\\n}\\nheader {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 14px 5vw;\\n  background: #f7f1fa;\\n  border-bottom: 1px solid #e8d6f0;\\n}\\nheader button {\\n  padding: 10px 18px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #371645;\\n  color: #f7f1fa;\\n  font: 600 15px system-ui;\\n}\\n.top {\\n  margin: 0 5vw;\\n  padding: 52px 26px;\\n  border-radius: 30px;\\n  background: #e8d6f0;\\n}\\n.top h1 {\\n  margin: 0;\\n  max-width: 14ch;\\n  font-size: clamp(34px, 8vw, 66px);\\n  line-height: 1.04;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\\n  gap: 24px;\\n  padding: 40px 5vw 80px;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 1;\\n  object-fit: cover;\\n  border-radius: 22px;\\n  transition: filter 0.3s;\\n}\\narticle:hover img {\\n  filter: brightness(0.86);\\n}\\narticle h2 {\\n  margin: 12px 0 0;\\n  font-size: 18px;\\n}\\narticle p {\\n  margin: 0;\\n  color: #8a35a8;\\n  font-weight: 700;\\n}");', solution: `body {
  margin: 0;
  background: #f7f1fa;
  color: #371645;
  font: 16px/1.5 Verdana, sans-serif;
}
header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 5vw;
  background: #f7f1fa;
  border-bottom: 1px solid #e8d6f0;
}
header button {
  padding: 10px 18px;
  border: 0;
  border-radius: 99px;
  background: #371645;
  color: #f7f1fa;
  font: 600 15px system-ui;
}
.top {
  margin: 0 5vw;
  padding: 52px 26px;
  border-radius: 30px;
  background: #e8d6f0;
}
.top h1 {
  margin: 0;
  max-width: 14ch;
  font-size: clamp(34px, 8vw, 66px);
  line-height: 1.04;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
  padding: 40px 5vw 80px;
}
article img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 22px;
  transition: filter 0.3s;
}
article:hover img {
  filter: brightness(0.86);
}
article h2 {
  margin: 12px 0 0;
  font-size: 18px;
}
article p {
  margin: 0;
  color: #8a35a8;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`' } } },
    { h: { en: 'Grain and Berry: a food shop', hi: 'Grain and Berry: khaane ki dukaan' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f1f5ec\`, letters \`#1f3324\`, font \`16px/1.5 system-ui, sans-serif\`
- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px 5vw\` air inside, ground \`#f1f5ec\`, line below \`1px solid #d9e6d2\`
- **\`header button\`**: \`10px 18px\` air inside, no border, corners \`8px\`, ground \`#1f3324\`, letters \`#f1f5ec\`, font \`600 15px system-ui\`
- **\`.top\`**: outer distance \`0 5vw\`, \`54px 26px\` air inside, corners \`0px\`, ground \`#d9e6d2\`
- **\`.top h1\`**: no margin, at most \`14ch\` wide, letters \`clamp(34px, 8vw, 67px)\` big, line height \`1.04\`
- **\`main\`**: a grid, as many equal columns as fit, each at least \`225px\` (\`auto-fill\`), \`25px\` between them, \`40px 5vw 80px\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, shape \`4 / 5\` (width to height), the picture fills its place without being squeezed, corners \`0px\`, \`filter\` changes in \`0.3s\`
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: outer distance \`12px 0 0\`, letters \`18px\` big
- **\`article p\`**: no margin, letters \`#3c7a45\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f1f5ec\`, akshar \`#1f3324\`, font \`16px/1.5 system-ui, sans-serif\`
- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`14px 5vw\` hawa, zameen \`#f1f5ec\`, neeche line \`1px solid #d9e6d2\`
- **\`header button\`**: andar \`10px 18px\` hawa, bina border, kone \`8px\`, zameen \`#1f3324\`, akshar \`#f1f5ec\`, font \`600 15px system-ui\`
- **\`.top\`**: bahar \`0 5vw\` doori, andar \`54px 26px\` hawa, kone \`0px\`, zameen \`#d9e6d2\`
- **\`.top h1\`**: bina margin, zyada se zyada \`14ch\` chauda, akshar \`clamp(34px, 8vw, 67px)\` bade, line height \`1.04\`
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`225px\` (\`auto-fill\`), beech mein \`25px\`, andar \`40px 5vw 80px\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, shape \`4 / 5\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`0px\`, \`filter\` \`0.3s\` mein badle
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: bahar \`12px 0 0\` doori, akshar \`18px\` bade
- **\`article p\`**: bina margin, akshar \`#3c7a45\`, motai \`700\`` }, html: `<header>
  <b>Grain and Berry</b>
  <button>Bag (4)</button>
</header>
<section class="top">
  <h1>Food without a story on the bag</h1>
  <p>The story is on a card in the bag. You read it while it cooks.</p>
</section>
<main>
  <article>
    <img src="photos/sacks.jpg" alt="Rice, 5 kg">
    <h2>Rice, 5 kg</h2>
    <p>₹480</p>
  </article>
  <article>
    <img src="photos/beans.jpg" alt="Beans">
    <h2>Beans</h2>
    <p>₹210</p>
  </article>
  <article>
    <img src="photos/blueberry.jpg" alt="Berries">
    <h2>Berries</h2>
    <p>₹190</p>
  </article>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f1f5ec;\\n  color: #1f3324;\\n  font: 16px/1.5 system-ui, sans-serif;\\n}\\nheader {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 14px 5vw;\\n  background: #f1f5ec;\\n  border-bottom: 1px solid #d9e6d2;\\n}\\nheader button {\\n  padding: 10px 18px;\\n  border: 0;\\n  border-radius: 8px;\\n  background: #1f3324;\\n  color: #f1f5ec;\\n  font: 600 15px system-ui;\\n}\\n.top {\\n  margin: 0 5vw;\\n  padding: 54px 26px;\\n  border-radius: 0px;\\n  background: #d9e6d2;\\n}\\n.top h1 {\\n  margin: 0;\\n  max-width: 14ch;\\n  font-size: clamp(34px, 8vw, 67px);\\n  line-height: 1.04;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fill, minmax(225px, 1fr));\\n  gap: 25px;\\n  padding: 40px 5vw 80px;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 4 / 5;\\n  object-fit: cover;\\n  border-radius: 0px;\\n  transition: filter 0.3s;\\n}\\narticle:hover img {\\n  filter: brightness(0.86);\\n}\\narticle h2 {\\n  margin: 12px 0 0;\\n  font-size: 18px;\\n}\\narticle p {\\n  margin: 0;\\n  color: #3c7a45;\\n  font-weight: 700;\\n}");', solution: `body {
  margin: 0;
  background: #f1f5ec;
  color: #1f3324;
  font: 16px/1.5 system-ui, sans-serif;
}
header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 5vw;
  background: #f1f5ec;
  border-bottom: 1px solid #d9e6d2;
}
header button {
  padding: 10px 18px;
  border: 0;
  border-radius: 8px;
  background: #1f3324;
  color: #f1f5ec;
  font: 600 15px system-ui;
}
.top {
  margin: 0 5vw;
  padding: 54px 26px;
  border-radius: 0px;
  background: #d9e6d2;
}
.top h1 {
  margin: 0;
  max-width: 14ch;
  font-size: clamp(34px, 8vw, 67px);
  line-height: 1.04;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(225px, 1fr));
  gap: 25px;
  padding: 40px 5vw 80px;
}
article img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 0px;
  transition: filter 0.3s;
}
article:hover img {
  filter: brightness(0.86);
}
article h2 {
  margin: 12px 0 0;
  font-size: 18px;
}
article p {
  margin: 0;
  color: #3c7a45;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`' } } },
    { h: { en: 'Morning Box: breakfast by bike', hi: 'Morning Box: cycle se nashta' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf1eb\`, letters \`#4a2415\`, font \`16px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px 5vw\` air inside, ground \`#fbf1eb\`, line below \`1px solid #f2d8ca\`
- **\`header button\`**: \`10px 18px\` air inside, no border, corners \`0px\`, ground \`#4a2415\`, letters \`#fbf1eb\`, font \`600 15px system-ui\`
- **\`.top\`**: outer distance \`0 5vw\`, \`56px 26px\` air inside, corners \`18px\`, ground \`#f2d8ca\`
- **\`.top h1\`**: no margin, at most \`14ch\` wide, letters \`clamp(34px, 8vw, 68px)\` big, line height \`1.04\`
- **\`main\`**: a grid, as many equal columns as fit, each at least \`230px\` (\`auto-fill\`), \`26px\` between them, \`40px 5vw 80px\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, shape \`3 / 4\` (width to height), the picture fills its place without being squeezed, corners \`12px\`, \`filter\` changes in \`0.3s\`
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: outer distance \`12px 0 0\`, letters \`18px\` big
- **\`article p\`**: no margin, letters \`#b34a25\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf1eb\`, akshar \`#4a2415\`, font \`16px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`14px 5vw\` hawa, zameen \`#fbf1eb\`, neeche line \`1px solid #f2d8ca\`
- **\`header button\`**: andar \`10px 18px\` hawa, bina border, kone \`0px\`, zameen \`#4a2415\`, akshar \`#fbf1eb\`, font \`600 15px system-ui\`
- **\`.top\`**: bahar \`0 5vw\` doori, andar \`56px 26px\` hawa, kone \`18px\`, zameen \`#f2d8ca\`
- **\`.top h1\`**: bina margin, zyada se zyada \`14ch\` chauda, akshar \`clamp(34px, 8vw, 68px)\` bade, line height \`1.04\`
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`230px\` (\`auto-fill\`), beech mein \`26px\`, andar \`40px 5vw 80px\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, shape \`3 / 4\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`12px\`, \`filter\` \`0.3s\` mein badle
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: bahar \`12px 0 0\` doori, akshar \`18px\` bade
- **\`article p\`**: bina margin, akshar \`#b34a25\`, motai \`700\`` }, html: `<header>
  <b>Morning Box</b>
  <button>Order (1)</button>
</header>
<section class="top">
  <h1>Breakfast that rings the bell</h1>
  <p>We hang it on your door at half past six and run away.</p>
</section>
<main>
  <article>
    <img src="photos/croissant.jpg" alt="Croissants">
    <h2>Croissants</h2>
    <p>₹260</p>
  </article>
  <article>
    <img src="photos/coffee.jpg" alt="Coffee for two">
    <h2>Coffee for two</h2>
    <p>₹180</p>
  </article>
  <article>
    <img src="photos/cookbook.jpg" alt="Everything">
    <h2>Everything</h2>
    <p>₹560</p>
  </article>
</main>`, starter: `body {

}
header {

}
header button {

}
.top {

}
.top h1 {

}
main {

}
article img {

}
article:hover img {

}
article h2 {

}
article p {

}`, test: `return sheet("body {\\n  margin: 0;\\n  background: #fbf1eb;\\n  color: #4a2415;\\n  font: 16px/1.5 'Palatino Linotype', Palatino, serif;\\n}\\nheader {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 14px 5vw;\\n  background: #fbf1eb;\\n  border-bottom: 1px solid #f2d8ca;\\n}\\nheader button {\\n  padding: 10px 18px;\\n  border: 0;\\n  border-radius: 0px;\\n  background: #4a2415;\\n  color: #fbf1eb;\\n  font: 600 15px system-ui;\\n}\\n.top {\\n  margin: 0 5vw;\\n  padding: 56px 26px;\\n  border-radius: 18px;\\n  background: #f2d8ca;\\n}\\n.top h1 {\\n  margin: 0;\\n  max-width: 14ch;\\n  font-size: clamp(34px, 8vw, 68px);\\n  line-height: 1.04;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));\\n  gap: 26px;\\n  padding: 40px 5vw 80px;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 3 / 4;\\n  object-fit: cover;\\n  border-radius: 12px;\\n  transition: filter 0.3s;\\n}\\narticle:hover img {\\n  filter: brightness(0.86);\\n}\\narticle h2 {\\n  margin: 12px 0 0;\\n  font-size: 18px;\\n}\\narticle p {\\n  margin: 0;\\n  color: #b34a25;\\n  font-weight: 700;\\n}");`, solution: `body {
  margin: 0;
  background: #fbf1eb;
  color: #4a2415;
  font: 16px/1.5 'Palatino Linotype', Palatino, serif;
}
header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 5vw;
  background: #fbf1eb;
  border-bottom: 1px solid #f2d8ca;
}
header button {
  padding: 10px 18px;
  border: 0;
  border-radius: 0px;
  background: #4a2415;
  color: #fbf1eb;
  font: 600 15px system-ui;
}
.top {
  margin: 0 5vw;
  padding: 56px 26px;
  border-radius: 18px;
  background: #f2d8ca;
}
.top h1 {
  margin: 0;
  max-width: 14ch;
  font-size: clamp(34px, 8vw, 68px);
  line-height: 1.04;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 26px;
  padding: 40px 5vw 80px;
}
article img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 12px;
  transition: filter 0.3s;
}
article:hover img {
  filter: brightness(0.86);
}
article h2 {
  margin: 12px 0 0;
  font-size: 18px;
}
article p {
  margin: 0;
  color: #b34a25;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`' } } },
    { h: { en: 'Loud and Clear: music things', hi: 'Loud and Clear: music ka samaan' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#121317\`, letters \`#f1efe9\`, font \`16px/1.5 Georgia, serif\`
- **\`header\`**: sticks while scrolling, \`0\` from the top, layer \`1\`, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px 5vw\` air inside, ground \`#121317\`, line below \`1px solid #24262d\`
- **\`header button\`**: \`10px 18px\` air inside, no border, corners \`14px\`, ground \`#f1efe9\`, letters \`#121317\`, font \`600 15px system-ui\`
- **\`.top\`**: outer distance \`0 5vw\`, \`58px 26px\` air inside, corners \`44px\`, ground \`#24262d\`
- **\`.top h1\`**: no margin, at most \`14ch\` wide, letters \`clamp(34px, 8vw, 69px)\` big, line height \`1.04\`
- **\`main\`**: a grid, as many equal columns as fit, each at least \`235px\` (\`auto-fill\`), \`27px\` between them, \`40px 5vw 80px\` air inside
- **\`article img\`**: a line of its own (block), \`100%\` wide, shape \`5 / 4\` (width to height), the picture fills its place without being squeezed, corners \`30px\`, \`filter\` changes in \`0.3s\`
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: outer distance \`12px 0 0\`, letters \`18px\` big
- **\`article p\`**: no margin, letters \`#e8b04b\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#121317\`, akshar \`#f1efe9\`, font \`16px/1.5 Georgia, serif\`
- **\`header\`**: scroll par chipka, upar se \`0\`, layer \`1\`, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`14px 5vw\` hawa, zameen \`#121317\`, neeche line \`1px solid #24262d\`
- **\`header button\`**: andar \`10px 18px\` hawa, bina border, kone \`14px\`, zameen \`#f1efe9\`, akshar \`#121317\`, font \`600 15px system-ui\`
- **\`.top\`**: bahar \`0 5vw\` doori, andar \`58px 26px\` hawa, kone \`44px\`, zameen \`#24262d\`
- **\`.top h1\`**: bina margin, zyada se zyada \`14ch\` chauda, akshar \`clamp(34px, 8vw, 69px)\` bade, line height \`1.04\`
- **\`main\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`235px\` (\`auto-fill\`), beech mein \`27px\`, andar \`40px 5vw 80px\` hawa
- **\`article img\`**: apni alag line (block), \`100%\` chauda, shape \`5 / 4\` (chaudai aur oonchai), picture bina dabe apni jagah bhare, kone \`30px\`, \`filter\` \`0.3s\` mein badle
- **\`article:hover img\`**: filter \`brightness(0.86)\`
- **\`article h2\`**: bahar \`12px 0 0\` doori, akshar \`18px\` bade
- **\`article p\`**: bina margin, akshar \`#e8b04b\`, motai \`700\`` }, html: `<header>
  <b>Loud and Clear</b>
  <button>Bag (2)</button>
</header>
<section class="top">
  <h1>Old sound, new cables</h1>
  <p>Played, repaired, played again.</p>
</section>
<main>
  <article>
    <img src="photos/guitar.jpg" alt="Red guitar">
    <h2>Red guitar</h2>
    <p>₹31,000</p>
  </article>
  <article>
    <img src="photos/headphones.jpg" alt="Studio ears">
    <h2>Studio ears</h2>
    <p>₹8,900</p>
  </article>
  <article>
    <img src="photos/telephone.jpg" alt="Telephone, rings">
    <h2>Telephone, rings</h2>
    <p>₹2,700</p>
  </article>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #121317;\\n  color: #f1efe9;\\n  font: 16px/1.5 Georgia, serif;\\n}\\nheader {\\n  position: sticky;\\n  top: 0;\\n  z-index: 1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 14px 5vw;\\n  background: #121317;\\n  border-bottom: 1px solid #24262d;\\n}\\nheader button {\\n  padding: 10px 18px;\\n  border: 0;\\n  border-radius: 14px;\\n  background: #f1efe9;\\n  color: #121317;\\n  font: 600 15px system-ui;\\n}\\n.top {\\n  margin: 0 5vw;\\n  padding: 58px 26px;\\n  border-radius: 44px;\\n  background: #24262d;\\n}\\n.top h1 {\\n  margin: 0;\\n  max-width: 14ch;\\n  font-size: clamp(34px, 8vw, 69px);\\n  line-height: 1.04;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));\\n  gap: 27px;\\n  padding: 40px 5vw 80px;\\n}\\narticle img {\\n  display: block;\\n  width: 100%;\\n  aspect-ratio: 5 / 4;\\n  object-fit: cover;\\n  border-radius: 30px;\\n  transition: filter 0.3s;\\n}\\narticle:hover img {\\n  filter: brightness(0.86);\\n}\\narticle h2 {\\n  margin: 12px 0 0;\\n  font-size: 18px;\\n}\\narticle p {\\n  margin: 0;\\n  color: #e8b04b;\\n  font-weight: 700;\\n}");', solution: `body {
  margin: 0;
  background: #121317;
  color: #f1efe9;
  font: 16px/1.5 Georgia, serif;
}
header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 5vw;
  background: #121317;
  border-bottom: 1px solid #24262d;
}
header button {
  padding: 10px 18px;
  border: 0;
  border-radius: 14px;
  background: #f1efe9;
  color: #121317;
  font: 600 15px system-ui;
}
.top {
  margin: 0 5vw;
  padding: 58px 26px;
  border-radius: 44px;
  background: #24262d;
}
.top h1 {
  margin: 0;
  max-width: 14ch;
  font-size: clamp(34px, 8vw, 69px);
  line-height: 1.04;
}
main {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));
  gap: 27px;
  padding: 40px 5vw 80px;
}
article img {
  display: block;
  width: 100%;
  aspect-ratio: 5 / 4;
  object-fit: cover;
  border-radius: 30px;
  transition: filter 0.3s;
}
article:hover img {
  filter: brightness(0.86);
}
article h2 {
  margin: 12px 0 0;
  font-size: 18px;
}
article p {
  margin: 0;
  color: #e8b04b;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `position`, `top`, `z-index`, `display`, `justify-content`, `align-items`, `padding`, `border-bottom`, `border`, `border-radius`, `max-width`, `font-size`, `line-height`, `grid-template-columns`, `gap`, `width`, `aspect-ratio`, `object-fit`, `transition`, `filter`, `font-weight`' } } },
  ],
};
