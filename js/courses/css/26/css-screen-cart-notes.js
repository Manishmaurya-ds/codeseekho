export default {
  id: 'css-screen-cart-notes',
  title: { en: 'App screens: bag and notes', hi: 'App screens: Bag aur Notes' },
  blocks: [
    { en: 'Screens of phone apps. Each one is a column (`.app`) with the same air between everything. Five apps for each kind: other colours, other corners, other letters, and the same skeleton underneath.', hi: 'Phone apps ki screens. Har ek column (`.app`) hai, sabke beech barabar hawa. Har kind ki paanch apps: alag rang, alag kone, alag akshar, neeche wahi dhaancha.' },
    { h: { en: 'Bag: Kiln Street', hi: 'Bag: Kiln Street' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf4e9\`, letters \`#3a2714\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`28px\` big
- **\`article\`**: its children side by side, middle from top to bottom, \`14px\` between them, \`12px\` air inside, corners \`22px\`, ground \`#ffffff\`
- **\`article img\`**: \`72px\` wide, \`72px\` high, corners \`16px\`, the picture fills its place without being squeezed
- **\`article div\`**: flex \`1\`
- **\`article b, article span\`**: a line of its own (block)
- **\`article span\`**: letters \`#b4511d\`, weight \`700\`
- **\`article button\`**: \`40px\` wide, \`40px\` high, no border, round as a circle, ground \`#fbf4e9\`, letters in the colour of the parent, letters \`20px\` big
- **\`footer\`**: its children side by side, the first at the very left, the last at the very right, pushed to the bottom (automatic margin), \`20px 24px\` air inside, corners \`22px\`, ground \`#b4511d\`, letters \`#ffffff\`, letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf4e9\`, akshar \`#3a2714\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`28px\` bade
- **\`article\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`14px\`, andar \`12px\` hawa, kone \`22px\`, zameen \`#ffffff\`
- **\`article img\`**: \`72px\` chauda, \`72px\` ooncha, kone \`16px\`, picture bina dabe apni jagah bhare
- **\`article div\`**: flex \`1\`
- **\`article b, article span\`**: apni alag line (block)
- **\`article span\`**: akshar \`#b4511d\`, motai \`700\`
- **\`article button\`**: \`40px\` chauda, \`40px\` ooncha, bina border, gol, circle jaisa, zameen \`#fbf4e9\`, akshar parent ke rang mein, akshar \`20px\` bade
- **\`footer\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, neeche dhakela (automatic margin), andar \`20px 24px\` hawa, kone \`22px\`, zameen \`#b4511d\`, akshar \`#ffffff\`, akshar \`20px\` bade` }, html: `<main class="app">
  <h1>Kiln Street</h1>
  <article>
    <img src="photos/cup.jpg" alt="">
    <div>
      <b>Morning cup</b>
      <span>₹350</span>
    </div>
    <button aria-label="Remove">×</button>
  </article>
  <article>
    <img src="photos/beans.jpg" alt="">
    <div>
      <b>Monsoon beans</b>
      <span>₹640</span>
    </div>
    <button aria-label="Remove">×</button>
  </article>
  <footer>
    <span>Together</span>
    <b>₹990</b>
  </footer>
</main>`, starter: `body {

}
.app {

}
h1 {

}
article {

}
article img {

}
article div {

}
article b, article span {

}
article span {

}
article button {

}
footer {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf4e9;\\n  color: #3a2714;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 28px;\\n}\\narticle {\\n  display: flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 12px;\\n  border-radius: 22px;\\n  background: #ffffff;\\n}\\narticle img {\\n  width: 72px;\\n  height: 72px;\\n  border-radius: 16px;\\n  object-fit: cover;\\n}\\narticle div {\\n  flex: 1;\\n}\\narticle b, article span {\\n  display: block;\\n}\\narticle span {\\n  color: #b4511d;\\n  font-weight: 700;\\n}\\narticle button {\\n  width: 40px;\\n  height: 40px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #fbf4e9;\\n  color: inherit;\\n  font-size: 20px;\\n}\\nfooter {\\n  display: flex;\\n  justify-content: space-between;\\n  margin-top: auto;\\n  padding: 20px 24px;\\n  border-radius: 22px;\\n  background: #b4511d;\\n  color: #ffffff;\\n  font-size: 20px;\\n}");', solution: `body {
  margin: 0;
  background: #fbf4e9;
  color: #3a2714;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 430px;
  min-height: 100svh;
  margin: 0 auto;
  padding: 20px;
  box-sizing: border-box;
}
h1 {
  margin: 0;
  font-size: 28px;
}
article {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  border-radius: 22px;
  background: #ffffff;
}
article img {
  width: 72px;
  height: 72px;
  border-radius: 16px;
  object-fit: cover;
}
article div {
  flex: 1;
}
article b, article span {
  display: block;
}
article span {
  color: #b4511d;
  font-weight: 700;
}
article button {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: #fbf4e9;
  color: inherit;
  font-size: 20px;
}
footer {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding: 20px 24px;
  border-radius: 22px;
  background: #b4511d;
  color: #ffffff;
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `align-items`, `border-radius`, `width`, `height`, `object-fit`, `flex`, `font-weight`, `border`, `justify-content`, `margin-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `align-items`, `border-radius`, `width`, `height`, `object-fit`, `flex`, `font-weight`, `border`, `justify-content`, `margin-top`' } } },
    { h: { en: 'Bag: Second Life', hi: 'Bag: Second Life' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eeeeec\`, letters \`#222220\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`29px\` big
- **\`article\`**: its children side by side, middle from top to bottom, \`14px\` between them, \`12px\` air inside, corners \`10px\`, ground \`#ffffff\`
- **\`article img\`**: \`75px\` wide, \`75px\` high, corners \`4px\`, the picture fills its place without being squeezed
- **\`article div\`**: flex \`1\`
- **\`article b, article span\`**: a line of its own (block)
- **\`article span\`**: letters \`#d0381f\`, weight \`700\`
- **\`article button\`**: \`40px\` wide, \`40px\` high, no border, round as a circle, ground \`#eeeeec\`, letters in the colour of the parent, letters \`20px\` big
- **\`footer\`**: its children side by side, the first at the very left, the last at the very right, pushed to the bottom (automatic margin), \`20px 24px\` air inside, corners \`10px\`, ground \`#d0381f\`, letters \`#ffffff\`, letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eeeeec\`, akshar \`#222220\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`29px\` bade
- **\`article\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`14px\`, andar \`12px\` hawa, kone \`10px\`, zameen \`#ffffff\`
- **\`article img\`**: \`75px\` chauda, \`75px\` ooncha, kone \`4px\`, picture bina dabe apni jagah bhare
- **\`article div\`**: flex \`1\`
- **\`article b, article span\`**: apni alag line (block)
- **\`article span\`**: akshar \`#d0381f\`, motai \`700\`
- **\`article button\`**: \`40px\` chauda, \`40px\` ooncha, bina border, gol, circle jaisa, zameen \`#eeeeec\`, akshar parent ke rang mein, akshar \`20px\` bade
- **\`footer\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, neeche dhakela (automatic margin), andar \`20px 24px\` hawa, kone \`10px\`, zameen \`#d0381f\`, akshar \`#ffffff\`, akshar \`20px\` bade` }, html: `<main class="app">
  <h1>Second Life</h1>
  <article>
    <img src="photos/headphones.jpg" alt="">
    <div>
      <b>Headphones</b>
      <span>₹4,100</span>
    </div>
    <button aria-label="Remove">×</button>
  </article>
  <article>
    <img src="photos/cameras.jpg" alt="">
    <div>
      <b>Two cameras</b>
      <span>₹7,500</span>
    </div>
    <button aria-label="Remove">×</button>
  </article>
  <footer>
    <span>Together</span>
    <b>₹11,600</b>
  </footer>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #eeeeec;\\n  color: #222220;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 29px;\\n}\\narticle {\\n  display: flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 12px;\\n  border-radius: 10px;\\n  background: #ffffff;\\n}\\narticle img {\\n  width: 75px;\\n  height: 75px;\\n  border-radius: 4px;\\n  object-fit: cover;\\n}\\narticle div {\\n  flex: 1;\\n}\\narticle b, article span {\\n  display: block;\\n}\\narticle span {\\n  color: #d0381f;\\n  font-weight: 700;\\n}\\narticle button {\\n  width: 40px;\\n  height: 40px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #eeeeec;\\n  color: inherit;\\n  font-size: 20px;\\n}\\nfooter {\\n  display: flex;\\n  justify-content: space-between;\\n  margin-top: auto;\\n  padding: 20px 24px;\\n  border-radius: 10px;\\n  background: #d0381f;\\n  color: #ffffff;\\n  font-size: 20px;\\n}");', solution: `body {
  margin: 0;
  background: #eeeeec;
  color: #222220;
  font: 16px/1.45 Verdana, sans-serif;
}
.app {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 430px;
  min-height: 100svh;
  margin: 0 auto;
  padding: 16px;
  box-sizing: border-box;
}
h1 {
  margin: 0;
  font-size: 29px;
}
article {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  border-radius: 10px;
  background: #ffffff;
}
article img {
  width: 75px;
  height: 75px;
  border-radius: 4px;
  object-fit: cover;
}
article div {
  flex: 1;
}
article b, article span {
  display: block;
}
article span {
  color: #d0381f;
  font-weight: 700;
}
article button {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: #eeeeec;
  color: inherit;
  font-size: 20px;
}
footer {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding: 20px 24px;
  border-radius: 10px;
  background: #d0381f;
  color: #ffffff;
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `align-items`, `border-radius`, `width`, `height`, `object-fit`, `flex`, `font-weight`, `border`, `justify-content`, `margin-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `align-items`, `border-radius`, `width`, `height`, `object-fit`, `flex`, `font-weight`, `border`, `justify-content`, `margin-top`' } } },
    { h: { en: 'Bag: Petal', hi: 'Bag: Petal' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fdf0f3\`, letters \`#4a1329\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`30px\` big
- **\`article\`**: its children side by side, middle from top to bottom, \`14px\` between them, \`12px\` air inside, corners \`30px\`, ground \`#ffffff\`
- **\`article img\`**: \`78px\` wide, \`78px\` high, corners \`24px\`, the picture fills its place without being squeezed
- **\`article div\`**: flex \`1\`
- **\`article b, article span\`**: a line of its own (block)
- **\`article span\`**: letters \`#c2255c\`, weight \`700\`
- **\`article button\`**: \`40px\` wide, \`40px\` high, no border, round as a circle, ground \`#fdf0f3\`, letters in the colour of the parent, letters \`20px\` big
- **\`footer\`**: its children side by side, the first at the very left, the last at the very right, pushed to the bottom (automatic margin), \`20px 24px\` air inside, corners \`30px\`, ground \`#c2255c\`, letters \`#ffffff\`, letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fdf0f3\`, akshar \`#4a1329\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`30px\` bade
- **\`article\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`14px\`, andar \`12px\` hawa, kone \`30px\`, zameen \`#ffffff\`
- **\`article img\`**: \`78px\` chauda, \`78px\` ooncha, kone \`24px\`, picture bina dabe apni jagah bhare
- **\`article div\`**: flex \`1\`
- **\`article b, article span\`**: apni alag line (block)
- **\`article span\`**: akshar \`#c2255c\`, motai \`700\`
- **\`article button\`**: \`40px\` chauda, \`40px\` ooncha, bina border, gol, circle jaisa, zameen \`#fdf0f3\`, akshar parent ke rang mein, akshar \`20px\` bade
- **\`footer\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, neeche dhakela (automatic margin), andar \`20px 24px\` hawa, kone \`30px\`, zameen \`#c2255c\`, akshar \`#ffffff\`, akshar \`20px\` bade` }, html: `<main class="app">
  <h1>Petal</h1>
  <article>
    <img src="photos/serum.jpg" alt="">
    <div>
      <b>Serum</b>
      <span>₹890</span>
    </div>
    <button aria-label="Remove">×</button>
  </article>
  <article>
    <img src="photos/perfume.jpg" alt="">
    <div>
      <b>Dusk</b>
      <span>₹3,200</span>
    </div>
    <button aria-label="Remove">×</button>
  </article>
  <footer>
    <span>Together</span>
    <b>₹4,090</b>
  </footer>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #fdf0f3;\\n  color: #4a1329;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 30px;\\n}\\narticle {\\n  display: flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 12px;\\n  border-radius: 30px;\\n  background: #ffffff;\\n}\\narticle img {\\n  width: 78px;\\n  height: 78px;\\n  border-radius: 24px;\\n  object-fit: cover;\\n}\\narticle div {\\n  flex: 1;\\n}\\narticle b, article span {\\n  display: block;\\n}\\narticle span {\\n  color: #c2255c;\\n  font-weight: 700;\\n}\\narticle button {\\n  width: 40px;\\n  height: 40px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #fdf0f3;\\n  color: inherit;\\n  font-size: 20px;\\n}\\nfooter {\\n  display: flex;\\n  justify-content: space-between;\\n  margin-top: auto;\\n  padding: 20px 24px;\\n  border-radius: 30px;\\n  background: #c2255c;\\n  color: #ffffff;\\n  font-size: 20px;\\n}");`, solution: `body {
  margin: 0;
  background: #fdf0f3;
  color: #4a1329;
  font: 16px/1.45 'Trebuchet MS', sans-serif;
}
.app {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 430px;
  min-height: 100svh;
  margin: 0 auto;
  padding: 24px;
  box-sizing: border-box;
}
h1 {
  margin: 0;
  font-size: 30px;
}
article {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  border-radius: 30px;
  background: #ffffff;
}
article img {
  width: 78px;
  height: 78px;
  border-radius: 24px;
  object-fit: cover;
}
article div {
  flex: 1;
}
article b, article span {
  display: block;
}
article span {
  color: #c2255c;
  font-weight: 700;
}
article button {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: #fdf0f3;
  color: inherit;
  font-size: 20px;
}
footer {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding: 20px 24px;
  border-radius: 30px;
  background: #c2255c;
  color: #ffffff;
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `align-items`, `border-radius`, `width`, `height`, `object-fit`, `flex`, `font-weight`, `border`, `justify-content`, `margin-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `align-items`, `border-radius`, `width`, `height`, `object-fit`, `flex`, `font-weight`, `border`, `justify-content`, `margin-top`' } } },
    { h: { en: 'Bag: Paper and Lead', hi: 'Bag: Paper and Lead' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f5f6fa\`, letters \`#171b2e\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`31px\` big
- **\`article\`**: its children side by side, middle from top to bottom, \`14px\` between them, \`12px\` air inside, corners \`4px\`, ground \`#ffffff\`
- **\`article img\`**: \`81px\` wide, \`81px\` high, corners \`2px\`, the picture fills its place without being squeezed
- **\`article div\`**: flex \`1\`
- **\`article b, article span\`**: a line of its own (block)
- **\`article span\`**: letters \`#4338ca\`, weight \`700\`
- **\`article button\`**: \`40px\` wide, \`40px\` high, no border, round as a circle, ground \`#f5f6fa\`, letters in the colour of the parent, letters \`20px\` big
- **\`footer\`**: its children side by side, the first at the very left, the last at the very right, pushed to the bottom (automatic margin), \`20px 24px\` air inside, corners \`4px\`, ground \`#4338ca\`, letters \`#ffffff\`, letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f5f6fa\`, akshar \`#171b2e\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`31px\` bade
- **\`article\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`14px\`, andar \`12px\` hawa, kone \`4px\`, zameen \`#ffffff\`
- **\`article img\`**: \`81px\` chauda, \`81px\` ooncha, kone \`2px\`, picture bina dabe apni jagah bhare
- **\`article div\`**: flex \`1\`
- **\`article b, article span\`**: apni alag line (block)
- **\`article span\`**: akshar \`#4338ca\`, motai \`700\`
- **\`article button\`**: \`40px\` chauda, \`40px\` ooncha, bina border, gol, circle jaisa, zameen \`#f5f6fa\`, akshar parent ke rang mein, akshar \`20px\` bade
- **\`footer\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, neeche dhakela (automatic margin), andar \`20px 24px\` hawa, kone \`4px\`, zameen \`#4338ca\`, akshar \`#ffffff\`, akshar \`20px\` bade` }, html: `<main class="app">
  <h1>Paper and Lead</h1>
  <article>
    <img src="photos/pencils.jpg" alt="">
    <div>
      <b>Twelve colours</b>
      <span>₹240</span>
    </div>
    <button aria-label="Remove">×</button>
  </article>
  <article>
    <img src="photos/stationery.jpg" alt="">
    <div>
      <b>Letter set</b>
      <span>₹420</span>
    </div>
    <button aria-label="Remove">×</button>
  </article>
  <footer>
    <span>Together</span>
    <b>₹660</b>
  </footer>
</main>`, starter: `body {

}
.app {

}
h1 {

}
article {

}
article img {

}
article div {

}
article b, article span {

}
article span {

}
article button {

}
footer {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #f5f6fa;\\n  color: #171b2e;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 31px;\\n}\\narticle {\\n  display: flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 12px;\\n  border-radius: 4px;\\n  background: #ffffff;\\n}\\narticle img {\\n  width: 81px;\\n  height: 81px;\\n  border-radius: 2px;\\n  object-fit: cover;\\n}\\narticle div {\\n  flex: 1;\\n}\\narticle b, article span {\\n  display: block;\\n}\\narticle span {\\n  color: #4338ca;\\n  font-weight: 700;\\n}\\narticle button {\\n  width: 40px;\\n  height: 40px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #f5f6fa;\\n  color: inherit;\\n  font-size: 20px;\\n}\\nfooter {\\n  display: flex;\\n  justify-content: space-between;\\n  margin-top: auto;\\n  padding: 20px 24px;\\n  border-radius: 4px;\\n  background: #4338ca;\\n  color: #ffffff;\\n  font-size: 20px;\\n}");', solution: `body {
  margin: 0;
  background: #f5f6fa;
  color: #171b2e;
  font: 16px/1.45 Georgia, serif;
}
.app {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 430px;
  min-height: 100svh;
  margin: 0 auto;
  padding: 18px;
  box-sizing: border-box;
}
h1 {
  margin: 0;
  font-size: 31px;
}
article {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  border-radius: 4px;
  background: #ffffff;
}
article img {
  width: 81px;
  height: 81px;
  border-radius: 2px;
  object-fit: cover;
}
article div {
  flex: 1;
}
article b, article span {
  display: block;
}
article span {
  color: #4338ca;
  font-weight: 700;
}
article button {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: #f5f6fa;
  color: inherit;
  font-size: 20px;
}
footer {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding: 20px 24px;
  border-radius: 4px;
  background: #4338ca;
  color: #ffffff;
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `align-items`, `border-radius`, `width`, `height`, `object-fit`, `flex`, `font-weight`, `border`, `justify-content`, `margin-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `align-items`, `border-radius`, `width`, `height`, `object-fit`, `flex`, `font-weight`, `border`, `justify-content`, `margin-top`' } } },
    { h: { en: 'Bag: Grain and Berry', hi: 'Bag: Grain and Berry' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef5ee\`, letters \`#16321f\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`32px\` big
- **\`article\`**: its children side by side, middle from top to bottom, \`14px\` between them, \`12px\` air inside, corners \`18px\`, ground \`#ffffff\`
- **\`article img\`**: \`84px\` wide, \`84px\` high, corners \`12px\`, the picture fills its place without being squeezed
- **\`article div\`**: flex \`1\`
- **\`article b, article span\`**: a line of its own (block)
- **\`article span\`**: letters \`#1f7a46\`, weight \`700\`
- **\`article button\`**: \`40px\` wide, \`40px\` high, no border, round as a circle, ground \`#eef5ee\`, letters in the colour of the parent, letters \`20px\` big
- **\`footer\`**: its children side by side, the first at the very left, the last at the very right, pushed to the bottom (automatic margin), \`20px 24px\` air inside, corners \`18px\`, ground \`#1f7a46\`, letters \`#ffffff\`, letters \`20px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef5ee\`, akshar \`#16321f\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`32px\` bade
- **\`article\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`14px\`, andar \`12px\` hawa, kone \`18px\`, zameen \`#ffffff\`
- **\`article img\`**: \`84px\` chauda, \`84px\` ooncha, kone \`12px\`, picture bina dabe apni jagah bhare
- **\`article div\`**: flex \`1\`
- **\`article b, article span\`**: apni alag line (block)
- **\`article span\`**: akshar \`#1f7a46\`, motai \`700\`
- **\`article button\`**: \`40px\` chauda, \`40px\` ooncha, bina border, gol, circle jaisa, zameen \`#eef5ee\`, akshar parent ke rang mein, akshar \`20px\` bade
- **\`footer\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, neeche dhakela (automatic margin), andar \`20px 24px\` hawa, kone \`18px\`, zameen \`#1f7a46\`, akshar \`#ffffff\`, akshar \`20px\` bade` }, html: `<main class="app">
  <h1>Grain and Berry</h1>
  <article>
    <img src="photos/sacks.jpg" alt="">
    <div>
      <b>Rice, 5 kg</b>
      <span>₹480</span>
    </div>
    <button aria-label="Remove">×</button>
  </article>
  <article>
    <img src="photos/blueberry.jpg" alt="">
    <div>
      <b>Berries</b>
      <span>₹190</span>
    </div>
    <button aria-label="Remove">×</button>
  </article>
  <footer>
    <span>Together</span>
    <b>₹670</b>
  </footer>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #eef5ee;\\n  color: #16321f;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 32px;\\n}\\narticle {\\n  display: flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 12px;\\n  border-radius: 18px;\\n  background: #ffffff;\\n}\\narticle img {\\n  width: 84px;\\n  height: 84px;\\n  border-radius: 12px;\\n  object-fit: cover;\\n}\\narticle div {\\n  flex: 1;\\n}\\narticle b, article span {\\n  display: block;\\n}\\narticle span {\\n  color: #1f7a46;\\n  font-weight: 700;\\n}\\narticle button {\\n  width: 40px;\\n  height: 40px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #eef5ee;\\n  color: inherit;\\n  font-size: 20px;\\n}\\nfooter {\\n  display: flex;\\n  justify-content: space-between;\\n  margin-top: auto;\\n  padding: 20px 24px;\\n  border-radius: 18px;\\n  background: #1f7a46;\\n  color: #ffffff;\\n  font-size: 20px;\\n}");', solution: `body {
  margin: 0;
  background: #eef5ee;
  color: #16321f;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 430px;
  min-height: 100svh;
  margin: 0 auto;
  padding: 22px;
  box-sizing: border-box;
}
h1 {
  margin: 0;
  font-size: 32px;
}
article {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  border-radius: 18px;
  background: #ffffff;
}
article img {
  width: 84px;
  height: 84px;
  border-radius: 12px;
  object-fit: cover;
}
article div {
  flex: 1;
}
article b, article span {
  display: block;
}
article span {
  color: #1f7a46;
  font-weight: 700;
}
article button {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: #eef5ee;
  color: inherit;
  font-size: 20px;
}
footer {
  display: flex;
  justify-content: space-between;
  margin-top: auto;
  padding: 20px 24px;
  border-radius: 18px;
  background: #1f7a46;
  color: #ffffff;
  font-size: 20px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `align-items`, `border-radius`, `width`, `height`, `object-fit`, `flex`, `font-weight`, `border`, `justify-content`, `margin-top`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `align-items`, `border-radius`, `width`, `height`, `object-fit`, `flex`, `font-weight`, `border`, `justify-content`, `margin-top`' } } },
    { h: { en: 'Notes: Ideas', hi: 'Notes: Ideas' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fff8dc\`, letters \`#332a05\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`32px\` big
- **\`section\`**: text in \`2\` columns, \`12px\` between the columns
- **\`article\`**: never cut between two pages, \`12px\` distance below, \`16px\` air inside, corners \`22px\`, ground \`#ffffff\`
- **\`article:nth-child(3n + 1)\`**: ground \`#f0b400\`, letters \`#2a2100\`
- **\`article p\`**: outer distance \`6px 0 0\`, letters \`15px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fff8dc\`, akshar \`#332a05\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`32px\` bade
- **\`section\`**: text \`2\` column mein, column ke beech \`12px\`
- **\`article\`**: do page ke beech kabhi na kate, neeche \`12px\` doori, andar \`16px\` hawa, kone \`22px\`, zameen \`#ffffff\`
- **\`article:nth-child(3n + 1)\`**: zameen \`#f0b400\`, akshar \`#2a2100\`
- **\`article p\`**: bahar \`6px 0 0\` doori, akshar \`15px\` bade` }, html: `<main class="app">
  <h1>Ideas</h1>
  <section>
    <article>
      <b>A cup without a handle</b>
      <p>Would anybody buy it? Everybody would.</p>
    </article>
    <article>
      <b>Name for the cat</b>
      <p>Not Mr Whiskers. Mr Whiskers.</p>
    </article>
    <article>
      <b>Shop hours</b>
      <p>Until it is empty.</p>
    </article>
    <article>
      <b>Call Leela</b>
      <p>About the soup.</p>
    </article>
  </section>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fff8dc;\\n  color: #332a05;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 32px;\\n}\\nsection {\\n  columns: 2;\\n  column-gap: 12px;\\n}\\narticle {\\n  break-inside: avoid;\\n  margin-bottom: 12px;\\n  padding: 16px;\\n  border-radius: 22px;\\n  background: #ffffff;\\n}\\narticle:nth-child(3n + 1) {\\n  background: #f0b400;\\n  color: #2a2100;\\n}\\narticle p {\\n  margin: 6px 0 0;\\n  font-size: 15px;\\n}");', solution: `body {
  margin: 0;
  background: #fff8dc;
  color: #332a05;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 430px;
  min-height: 100svh;
  margin: 0 auto;
  padding: 20px;
  box-sizing: border-box;
}
h1 {
  margin: 0;
  font-size: 32px;
}
section {
  columns: 2;
  column-gap: 12px;
}
article {
  break-inside: avoid;
  margin-bottom: 12px;
  padding: 16px;
  border-radius: 22px;
  background: #ffffff;
}
article:nth-child(3n + 1) {
  background: #f0b400;
  color: #2a2100;
}
article p {
  margin: 6px 0 0;
  font-size: 15px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `columns`, `column-gap`, `break-inside`, `margin-bottom`, `border-radius`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `columns`, `column-gap`, `break-inside`, `margin-bottom`, `border-radius`' } } },
    { h: { en: 'Notes: Class notes', hi: 'Notes: Class notes' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f5f6fa\`, letters \`#171b2e\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`33px\` big
- **\`section\`**: text in \`2\` columns, \`12px\` between the columns
- **\`article\`**: never cut between two pages, \`12px\` distance below, \`16px\` air inside, corners \`10px\`, ground \`#ffffff\`
- **\`article:nth-child(3n + 1)\`**: ground \`#4338ca\`, letters \`#ffffff\`
- **\`article p\`**: outer distance \`6px 0 0\`, letters \`15px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f5f6fa\`, akshar \`#171b2e\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`33px\` bade
- **\`section\`**: text \`2\` column mein, column ke beech \`12px\`
- **\`article\`**: do page ke beech kabhi na kate, neeche \`12px\` doori, andar \`16px\` hawa, kone \`10px\`, zameen \`#ffffff\`
- **\`article:nth-child(3n + 1)\`**: zameen \`#4338ca\`, akshar \`#ffffff\`
- **\`article p\`**: bahar \`6px 0 0\` doori, akshar \`15px\` bade` }, html: `<main class="app">
  <h1>Class notes</h1>
  <section>
    <article>
      <b>Grid</b>
      <p>Lines first, then things.</p>
    </article>
    <article>
      <b>Flex</b>
      <p>One direction. Do not fight it.</p>
    </article>
    <article>
      <b>Cascade</b>
      <p>Layers, weight, order.</p>
    </article>
    <article>
      <b>Ask</b>
      <p>Why is it called float?</p>
    </article>
  </section>
</main>`, starter: `body {

}
.app {

}
h1 {

}
section {

}
article {

}
article:nth-child(3n + 1) {

}
article p {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #f5f6fa;\\n  color: #171b2e;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 33px;\\n}\\nsection {\\n  columns: 2;\\n  column-gap: 12px;\\n}\\narticle {\\n  break-inside: avoid;\\n  margin-bottom: 12px;\\n  padding: 16px;\\n  border-radius: 10px;\\n  background: #ffffff;\\n}\\narticle:nth-child(3n + 1) {\\n  background: #4338ca;\\n  color: #ffffff;\\n}\\narticle p {\\n  margin: 6px 0 0;\\n  font-size: 15px;\\n}");', solution: `body {
  margin: 0;
  background: #f5f6fa;
  color: #171b2e;
  font: 16px/1.45 Verdana, sans-serif;
}
.app {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 430px;
  min-height: 100svh;
  margin: 0 auto;
  padding: 16px;
  box-sizing: border-box;
}
h1 {
  margin: 0;
  font-size: 33px;
}
section {
  columns: 2;
  column-gap: 12px;
}
article {
  break-inside: avoid;
  margin-bottom: 12px;
  padding: 16px;
  border-radius: 10px;
  background: #ffffff;
}
article:nth-child(3n + 1) {
  background: #4338ca;
  color: #ffffff;
}
article p {
  margin: 6px 0 0;
  font-size: 15px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `columns`, `column-gap`, `break-inside`, `margin-bottom`, `border-radius`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `columns`, `column-gap`, `break-inside`, `margin-bottom`, `border-radius`' } } },
    { h: { en: 'Notes: Songs', hi: 'Notes: Songs' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#150f26\`, letters \`#f1ecff\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`34px\` big
- **\`section\`**: text in \`2\` columns, \`12px\` between the columns
- **\`article\`**: never cut between two pages, \`12px\` distance below, \`16px\` air inside, corners \`30px\`, ground \`#221a3a\`
- **\`article:nth-child(3n + 1)\`**: ground \`#a98bff\`, letters \`#160a35\`
- **\`article p\`**: outer distance \`6px 0 0\`, letters \`15px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#150f26\`, akshar \`#f1ecff\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`34px\` bade
- **\`section\`**: text \`2\` column mein, column ke beech \`12px\`
- **\`article\`**: do page ke beech kabhi na kate, neeche \`12px\` doori, andar \`16px\` hawa, kone \`30px\`, zameen \`#221a3a\`
- **\`article:nth-child(3n + 1)\`**: zameen \`#a98bff\`, akshar \`#160a35\`
- **\`article p\`**: bahar \`6px 0 0\` doori, akshar \`15px\` bade` }, html: `<main class="app">
  <h1>Songs</h1>
  <section>
    <article>
      <b>Tin Roof</b>
      <p>Needs a slower end.</p>
    </article>
    <article>
      <b>Orbit</b>
      <p>No words. Good.</p>
    </article>
    <article>
      <b>Red Garage</b>
      <p>Ask Omar for the car sound.</p>
    </article>
  </section>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #150f26;\\n  color: #f1ecff;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 34px;\\n}\\nsection {\\n  columns: 2;\\n  column-gap: 12px;\\n}\\narticle {\\n  break-inside: avoid;\\n  margin-bottom: 12px;\\n  padding: 16px;\\n  border-radius: 30px;\\n  background: #221a3a;\\n}\\narticle:nth-child(3n + 1) {\\n  background: #a98bff;\\n  color: #160a35;\\n}\\narticle p {\\n  margin: 6px 0 0;\\n  font-size: 15px;\\n}");`, solution: `body {
  margin: 0;
  background: #150f26;
  color: #f1ecff;
  font: 16px/1.45 'Trebuchet MS', sans-serif;
}
.app {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 430px;
  min-height: 100svh;
  margin: 0 auto;
  padding: 24px;
  box-sizing: border-box;
}
h1 {
  margin: 0;
  font-size: 34px;
}
section {
  columns: 2;
  column-gap: 12px;
}
article {
  break-inside: avoid;
  margin-bottom: 12px;
  padding: 16px;
  border-radius: 30px;
  background: #221a3a;
}
article:nth-child(3n + 1) {
  background: #a98bff;
  color: #160a35;
}
article p {
  margin: 6px 0 0;
  font-size: 15px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `columns`, `column-gap`, `break-inside`, `margin-bottom`, `border-radius`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `columns`, `column-gap`, `break-inside`, `margin-bottom`, `border-radius`' } } },
    { h: { en: 'Notes: Repairs', hi: 'Notes: Repairs' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eeeeec\`, letters \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`35px\` big
- **\`section\`**: text in \`2\` columns, \`12px\` between the columns
- **\`article\`**: never cut between two pages, \`12px\` distance below, \`16px\` air inside, corners \`4px\`, ground \`#ffffff\`
- **\`article:nth-child(3n + 1)\`**: ground \`#d0381f\`, letters \`#ffffff\`
- **\`article p\`**: outer distance \`6px 0 0\`, letters \`15px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eeeeec\`, akshar \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`35px\` bade
- **\`section\`**: text \`2\` column mein, column ke beech \`12px\`
- **\`article\`**: do page ke beech kabhi na kate, neeche \`12px\` doori, andar \`16px\` hawa, kone \`4px\`, zameen \`#ffffff\`
- **\`article:nth-child(3n + 1)\`**: zameen \`#d0381f\`, akshar \`#ffffff\`
- **\`article p\`**: bahar \`6px 0 0\` doori, akshar \`15px\` bade` }, html: `<main class="app">
  <h1>Repairs</h1>
  <section>
    <article>
      <b>Lamp 14</b>
      <p>New cable.</p>
    </article>
    <article>
      <b>Radio</b>
      <p>Only dust.</p>
    </article>
    <article>
      <b>Chair</b>
      <p>Talks when it rains.</p>
    </article>
    <article>
      <b>Clock</b>
      <p>Runs backwards. Keep it.</p>
    </article>
  </section>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #eeeeec;\\n  color: #222220;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 35px;\\n}\\nsection {\\n  columns: 2;\\n  column-gap: 12px;\\n}\\narticle {\\n  break-inside: avoid;\\n  margin-bottom: 12px;\\n  padding: 16px;\\n  border-radius: 4px;\\n  background: #ffffff;\\n}\\narticle:nth-child(3n + 1) {\\n  background: #d0381f;\\n  color: #ffffff;\\n}\\narticle p {\\n  margin: 6px 0 0;\\n  font-size: 15px;\\n}");', solution: `body {
  margin: 0;
  background: #eeeeec;
  color: #222220;
  font: 16px/1.45 Georgia, serif;
}
.app {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 430px;
  min-height: 100svh;
  margin: 0 auto;
  padding: 18px;
  box-sizing: border-box;
}
h1 {
  margin: 0;
  font-size: 35px;
}
section {
  columns: 2;
  column-gap: 12px;
}
article {
  break-inside: avoid;
  margin-bottom: 12px;
  padding: 16px;
  border-radius: 4px;
  background: #ffffff;
}
article:nth-child(3n + 1) {
  background: #d0381f;
  color: #ffffff;
}
article p {
  margin: 6px 0 0;
  font-size: 15px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `columns`, `column-gap`, `break-inside`, `margin-bottom`, `border-radius`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `columns`, `column-gap`, `break-inside`, `margin-bottom`, `border-radius`' } } },
    { h: { en: 'Notes: Garden', hi: 'Notes: Garden' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0c1a1a\`, letters \`#e6f5f2\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`36px\` big
- **\`section\`**: text in \`2\` columns, \`12px\` between the columns
- **\`article\`**: never cut between two pages, \`12px\` distance below, \`16px\` air inside, corners \`18px\`, ground \`#152a2a\`
- **\`article:nth-child(3n + 1)\`**: ground \`#4fd1b8\`, letters \`#04201b\`
- **\`article p\`**: outer distance \`6px 0 0\`, letters \`15px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0c1a1a\`, akshar \`#e6f5f2\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`36px\` bade
- **\`section\`**: text \`2\` column mein, column ke beech \`12px\`
- **\`article\`**: do page ke beech kabhi na kate, neeche \`12px\` doori, andar \`16px\` hawa, kone \`18px\`, zameen \`#152a2a\`
- **\`article:nth-child(3n + 1)\`**: zameen \`#4fd1b8\`, akshar \`#04201b\`
- **\`article p\`**: bahar \`6px 0 0\` doori, akshar \`15px\` bade` }, html: `<main class="app">
  <h1>Garden</h1>
  <section>
    <article>
      <b>Mint</b>
      <p>Too much water.</p>
    </article>
    <article>
      <b>Beans</b>
      <p>Up the string, finally.</p>
    </article>
    <article>
      <b>Owl</b>
      <p>Tuesday, 2 a.m.</p>
    </article>
  </section>
</main>`, starter: `body {

}
.app {

}
h1 {

}
section {

}
article {

}
article:nth-child(3n + 1) {

}
article p {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #0c1a1a;\\n  color: #e6f5f2;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 36px;\\n}\\nsection {\\n  columns: 2;\\n  column-gap: 12px;\\n}\\narticle {\\n  break-inside: avoid;\\n  margin-bottom: 12px;\\n  padding: 16px;\\n  border-radius: 18px;\\n  background: #152a2a;\\n}\\narticle:nth-child(3n + 1) {\\n  background: #4fd1b8;\\n  color: #04201b;\\n}\\narticle p {\\n  margin: 6px 0 0;\\n  font-size: 15px;\\n}");', solution: `body {
  margin: 0;
  background: #0c1a1a;
  color: #e6f5f2;
  font: 16px/1.45 system-ui, sans-serif;
}
.app {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 430px;
  min-height: 100svh;
  margin: 0 auto;
  padding: 22px;
  box-sizing: border-box;
}
h1 {
  margin: 0;
  font-size: 36px;
}
section {
  columns: 2;
  column-gap: 12px;
}
article {
  break-inside: avoid;
  margin-bottom: 12px;
  padding: 16px;
  border-radius: 18px;
  background: #152a2a;
}
article:nth-child(3n + 1) {
  background: #4fd1b8;
  color: #04201b;
}
article p {
  margin: 6px 0 0;
  font-size: 15px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `columns`, `column-gap`, `break-inside`, `margin-bottom`, `border-radius`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `columns`, `column-gap`, `break-inside`, `margin-bottom`, `border-radius`' } } },
  ],
};
