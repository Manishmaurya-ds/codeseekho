export default {
  id: 'css-site-person',
  title: { en: 'Websites: a page about one person', hi: 'Websites: Ek insaan ka page' },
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
    { h: { en: 'Leela Nair: a food writer', hi: 'Leela Nair: khaane ki lekhika' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, at least \`100svh\` high, a grid, everything in the middle of its cell, both ways, ground \`radial-gradient(circle at 20% 10%, #f0e0c8, #fbf5ea 60%)\`, letters \`#3b2a1a\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`main\`**: a grid, middle from left to right, \`12px\` between them, \`min(100% - 36px, 380px)\` wide, \`40px 0\` air inside, text in the middle
- **\`main > img\`**: \`110px\` wide, \`110px\` high, border \`5px solid #a8501f\`, round as a circle, the picture fills its place without being squeezed
- **\`h1, main > p\`**: no margin
- **\`h1\`**: letters \`32px\` big, line height \`1.1\`
- **\`nav\`**: a grid, \`10px\` between them, \`100%\` wide, \`14px\` distance above
- **\`nav a\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px\` between them, \`18px 22px\` air inside, corners \`18px\`, ground \`#a8501f\`, letters \`#ffffff\`, no underline, \`scale\` changes in \`0.2s\`
- **\`nav a:hover\`**: size times \`1.03\`
- **\`nav span\`**: letters \`14px\` big
- **\`small\`**: \`10px\` distance above, letters \`14px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, kam se kam \`100svh\` ooncha, ek grid, sab apne cell ke beech, dono taraf se, zameen \`radial-gradient(circle at 20% 10%, #f0e0c8, #fbf5ea 60%)\`, akshar \`#3b2a1a\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`main\`**: ek grid, left-right se beech mein, beech mein \`12px\`, \`min(100% - 36px, 380px)\` chauda, andar \`40px 0\` hawa, text beech mein
- **\`main > img\`**: \`110px\` chauda, \`110px\` ooncha, border \`5px solid #a8501f\`, gol, circle jaisa, picture bina dabe apni jagah bhare
- **\`h1, main > p\`**: bina margin
- **\`h1\`**: akshar \`32px\` bade, line height \`1.1\`
- **\`nav\`**: ek grid, beech mein \`10px\`, \`100%\` chauda, upar \`14px\` doori
- **\`nav a\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, beech mein \`14px\`, andar \`18px 22px\` hawa, kone \`18px\`, zameen \`#a8501f\`, akshar \`#ffffff\`, underline nahi, \`scale\` \`0.2s\` mein badle
- **\`nav a:hover\`**: size \`1.03\` guna
- **\`nav span\`**: akshar \`14px\` bade
- **\`small\`**: upar \`10px\` doori, akshar \`14px\` bade` }, html: `<main>
  <img src="photos/cookbook.jpg" alt="Cookbook on a dark table">
  <h1>Leela Nair</h1>
  <p>I write about food and get hungry</p>
  <nav>
    <a href="#x">
      <b>My book</b>
      <span>Slow Kitchen</span>
    </a>
    <a href="#x">
      <b>My letter</b>
      <span>4,100 readers</span>
    </a>
    <a href="#x">
      <b>Cook with me</b>
      <span>Thursdays</span>
    </a>
  </nav>
  <small>New letter every second Sunday</small>
</main>`, starter: `body {

}
main {

}
main > img {

}
h1, main > p {

}
h1 {

}
nav {

}
nav a {

}
nav a:hover {

}
nav span {

}
small {

}`, test: `return sheet("body {\\n  margin: 0;\\n  min-height: 100svh;\\n  display: grid;\\n  place-items: center;\\n  background: radial-gradient(circle at 20% 10%, #f0e0c8, #fbf5ea 60%);\\n  color: #3b2a1a;\\n  font: 17px/1.5 'Trebuchet MS', sans-serif;\\n}\\nmain {\\n  display: grid;\\n  justify-items: center;\\n  gap: 12px;\\n  width: min(100% - 36px, 380px);\\n  padding: 40px 0;\\n  text-align: center;\\n}\\nmain > img {\\n  width: 110px;\\n  height: 110px;\\n  border: 5px solid #a8501f;\\n  border-radius: 50%;\\n  object-fit: cover;\\n}\\nh1, main > p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 32px;\\n  line-height: 1.1;\\n}\\nnav {\\n  display: grid;\\n  gap: 10px;\\n  width: 100%;\\n  margin-top: 14px;\\n}\\nnav a {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 18px 22px;\\n  border-radius: 18px;\\n  background: #a8501f;\\n  color: #ffffff;\\n  text-decoration: none;\\n  transition: scale 0.2s;\\n}\\nnav a:hover {\\n  scale: 1.03;\\n}\\nnav span {\\n  font-size: 14px;\\n}\\nsmall {\\n  margin-top: 10px;\\n  font-size: 14px;\\n}");`, solution: `body {
  margin: 0;
  min-height: 100svh;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 20% 10%, #f0e0c8, #fbf5ea 60%);
  color: #3b2a1a;
  font: 17px/1.5 'Trebuchet MS', sans-serif;
}
main {
  display: grid;
  justify-items: center;
  gap: 12px;
  width: min(100% - 36px, 380px);
  padding: 40px 0;
  text-align: center;
}
main > img {
  width: 110px;
  height: 110px;
  border: 5px solid #a8501f;
  border-radius: 50%;
  object-fit: cover;
}
h1, main > p {
  margin: 0;
}
h1 {
  font-size: 32px;
  line-height: 1.1;
}
nav {
  display: grid;
  gap: 10px;
  width: 100%;
  margin-top: 14px;
}
nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 18px 22px;
  border-radius: 18px;
  background: #a8501f;
  color: #ffffff;
  text-decoration: none;
  transition: scale 0.2s;
}
nav a:hover {
  scale: 1.03;
}
nav span {
  font-size: 14px;
}
small {
  margin-top: 10px;
  font-size: 14px;
}`, hint: { en: 'Properties you need: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`', hi: 'Ye properties lagengi: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`' } } },
    { h: { en: 'Omar Khan: a web developer', hi: 'Omar Khan: web developer' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, at least \`100svh\` high, a grid, everything in the middle of its cell, both ways, ground \`radial-gradient(circle at 80% 0%, #d5e3ff, #f0f6ff 60%)\`, letters \`#10264f\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`main\`**: a grid, middle from left to right, \`12px\` between them, \`min(100% - 36px, 385px)\` wide, \`40px 0\` air inside, text in the middle
- **\`main > img\`**: \`114px\` wide, \`114px\` high, border \`5px solid #2459d6\`, corners \`34px\`, the picture fills its place without being squeezed
- **\`h1, main > p\`**: no margin
- **\`h1\`**: letters \`32px\` big, line height \`1.1\`
- **\`nav\`**: a grid, \`11px\` between them, \`100%\` wide, \`14px\` distance above
- **\`nav a\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px\` between them, \`18px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#2459d6\`, letters \`#ffffff\`, no underline, \`scale\` changes in \`0.2s\`
- **\`nav a:hover\`**: size times \`1.03\`
- **\`nav span\`**: letters \`14px\` big
- **\`small\`**: \`10px\` distance above, letters \`14px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, kam se kam \`100svh\` ooncha, ek grid, sab apne cell ke beech, dono taraf se, zameen \`radial-gradient(circle at 80% 0%, #d5e3ff, #f0f6ff 60%)\`, akshar \`#10264f\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`main\`**: ek grid, left-right se beech mein, beech mein \`12px\`, \`min(100% - 36px, 385px)\` chauda, andar \`40px 0\` hawa, text beech mein
- **\`main > img\`**: \`114px\` chauda, \`114px\` ooncha, border \`5px solid #2459d6\`, kone \`34px\`, picture bina dabe apni jagah bhare
- **\`h1, main > p\`**: bina margin
- **\`h1\`**: akshar \`32px\` bade, line height \`1.1\`
- **\`nav\`**: ek grid, beech mein \`11px\`, \`100%\` chauda, upar \`14px\` doori
- **\`nav a\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, beech mein \`14px\`, andar \`18px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#2459d6\`, akshar \`#ffffff\`, underline nahi, \`scale\` \`0.2s\` mein badle
- **\`nav a:hover\`**: size \`1.03\` guna
- **\`nav span\`**: akshar \`14px\` bade
- **\`small\`**: upar \`10px\` doori, akshar \`14px\` bade` }, html: `<main>
  <img src="photos/code.jpg" alt="Code on a screen">
  <h1>Omar Khan</h1>
  <p>I build small tools for small shops</p>
  <nav>
    <a href="#x">
      <b>Work</b>
      <span>nine shops</span>
    </a>
    <a href="#x">
      <b>Code</b>
      <span>open to all</span>
    </a>
    <a href="#x">
      <b>Talk to me</b>
      <span>20 minutes</span>
    </a>
  </nav>
  <small>Free from March, answers in one day</small>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  min-height: 100svh;\\n  display: grid;\\n  place-items: center;\\n  background: radial-gradient(circle at 80% 0%, #d5e3ff, #f0f6ff 60%);\\n  color: #10264f;\\n  font: 17px/1.5 system-ui, sans-serif;\\n}\\nmain {\\n  display: grid;\\n  justify-items: center;\\n  gap: 12px;\\n  width: min(100% - 36px, 385px);\\n  padding: 40px 0;\\n  text-align: center;\\n}\\nmain > img {\\n  width: 114px;\\n  height: 114px;\\n  border: 5px solid #2459d6;\\n  border-radius: 34px;\\n  object-fit: cover;\\n}\\nh1, main > p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 32px;\\n  line-height: 1.1;\\n}\\nnav {\\n  display: grid;\\n  gap: 11px;\\n  width: 100%;\\n  margin-top: 14px;\\n}\\nnav a {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 18px 22px;\\n  border-radius: 99px;\\n  background: #2459d6;\\n  color: #ffffff;\\n  text-decoration: none;\\n  transition: scale 0.2s;\\n}\\nnav a:hover {\\n  scale: 1.03;\\n}\\nnav span {\\n  font-size: 14px;\\n}\\nsmall {\\n  margin-top: 10px;\\n  font-size: 14px;\\n}");', solution: `body {
  margin: 0;
  min-height: 100svh;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 80% 0%, #d5e3ff, #f0f6ff 60%);
  color: #10264f;
  font: 17px/1.5 system-ui, sans-serif;
}
main {
  display: grid;
  justify-items: center;
  gap: 12px;
  width: min(100% - 36px, 385px);
  padding: 40px 0;
  text-align: center;
}
main > img {
  width: 114px;
  height: 114px;
  border: 5px solid #2459d6;
  border-radius: 34px;
  object-fit: cover;
}
h1, main > p {
  margin: 0;
}
h1 {
  font-size: 32px;
  line-height: 1.1;
}
nav {
  display: grid;
  gap: 11px;
  width: 100%;
  margin-top: 14px;
}
nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 18px 22px;
  border-radius: 99px;
  background: #2459d6;
  color: #ffffff;
  text-decoration: none;
  transition: scale 0.2s;
}
nav a:hover {
  scale: 1.03;
}
nav span {
  font-size: 14px;
}
small {
  margin-top: 10px;
  font-size: 14px;
}`, hint: { en: 'Properties you need: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`', hi: 'Ye properties lagengi: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`' } } },
    { h: { en: 'Farida: a singer', hi: 'Farida: gaayika' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, at least \`100svh\` high, a grid, everything in the middle of its cell, both ways, ground \`radial-gradient(circle at 20% 10%, #e8d6f0, #f7f1fa 60%)\`, letters \`#371645\`, font \`17px/1.5 Georgia, serif\`
- **\`main\`**: a grid, middle from left to right, \`12px\` between them, \`min(100% - 36px, 390px)\` wide, \`40px 0\` air inside, text in the middle
- **\`main > img\`**: \`118px\` wide, \`118px\` high, border \`5px solid #8a35a8\`, corners \`50% 50% 10px 50%\`, the picture fills its place without being squeezed
- **\`h1, main > p\`**: no margin
- **\`h1\`**: letters \`32px\` big, line height \`1.1\`
- **\`nav\`**: a grid, \`12px\` between them, \`100%\` wide, \`14px\` distance above
- **\`nav a\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px\` between them, \`18px 22px\` air inside, corners \`6px\`, ground \`#8a35a8\`, letters \`#ffffff\`, no underline, \`scale\` changes in \`0.2s\`
- **\`nav a:hover\`**: size times \`1.03\`
- **\`nav span\`**: letters \`14px\` big
- **\`small\`**: \`10px\` distance above, letters \`14px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, kam se kam \`100svh\` ooncha, ek grid, sab apne cell ke beech, dono taraf se, zameen \`radial-gradient(circle at 20% 10%, #e8d6f0, #f7f1fa 60%)\`, akshar \`#371645\`, font \`17px/1.5 Georgia, serif\`
- **\`main\`**: ek grid, left-right se beech mein, beech mein \`12px\`, \`min(100% - 36px, 390px)\` chauda, andar \`40px 0\` hawa, text beech mein
- **\`main > img\`**: \`118px\` chauda, \`118px\` ooncha, border \`5px solid #8a35a8\`, kone \`50% 50% 10px 50%\`, picture bina dabe apni jagah bhare
- **\`h1, main > p\`**: bina margin
- **\`h1\`**: akshar \`32px\` bade, line height \`1.1\`
- **\`nav\`**: ek grid, beech mein \`12px\`, \`100%\` chauda, upar \`14px\` doori
- **\`nav a\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, beech mein \`14px\`, andar \`18px 22px\` hawa, kone \`6px\`, zameen \`#8a35a8\`, akshar \`#ffffff\`, underline nahi, \`scale\` \`0.2s\` mein badle
- **\`nav a:hover\`**: size \`1.03\` guna
- **\`nav span\`**: akshar \`14px\` bade
- **\`small\`**: upar \`10px\` doori, akshar \`14px\` bade` }, html: `<main>
  <img src="photos/guitar.jpg" alt="Guitar player">
  <h1>Farida</h1>
  <p>I sing, the Lifts play</p>
  <nav>
    <a href="#x">
      <b>Listen</b>
      <span>Tin Roof, new</span>
    </a>
    <a href="#x">
      <b>Dates</b>
      <span>eleven towns</span>
    </a>
    <a href="#x">
      <b>Shirts</b>
      <span>two colours</span>
    </a>
  </nav>
  <small>Next: Friday, Red Room, nine o'clock</small>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  min-height: 100svh;\\n  display: grid;\\n  place-items: center;\\n  background: radial-gradient(circle at 20% 10%, #e8d6f0, #f7f1fa 60%);\\n  color: #371645;\\n  font: 17px/1.5 Georgia, serif;\\n}\\nmain {\\n  display: grid;\\n  justify-items: center;\\n  gap: 12px;\\n  width: min(100% - 36px, 390px);\\n  padding: 40px 0;\\n  text-align: center;\\n}\\nmain > img {\\n  width: 118px;\\n  height: 118px;\\n  border: 5px solid #8a35a8;\\n  border-radius: 50% 50% 10px 50%;\\n  object-fit: cover;\\n}\\nh1, main > p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 32px;\\n  line-height: 1.1;\\n}\\nnav {\\n  display: grid;\\n  gap: 12px;\\n  width: 100%;\\n  margin-top: 14px;\\n}\\nnav a {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 18px 22px;\\n  border-radius: 6px;\\n  background: #8a35a8;\\n  color: #ffffff;\\n  text-decoration: none;\\n  transition: scale 0.2s;\\n}\\nnav a:hover {\\n  scale: 1.03;\\n}\\nnav span {\\n  font-size: 14px;\\n}\\nsmall {\\n  margin-top: 10px;\\n  font-size: 14px;\\n}");', solution: `body {
  margin: 0;
  min-height: 100svh;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 20% 10%, #e8d6f0, #f7f1fa 60%);
  color: #371645;
  font: 17px/1.5 Georgia, serif;
}
main {
  display: grid;
  justify-items: center;
  gap: 12px;
  width: min(100% - 36px, 390px);
  padding: 40px 0;
  text-align: center;
}
main > img {
  width: 118px;
  height: 118px;
  border: 5px solid #8a35a8;
  border-radius: 50% 50% 10px 50%;
  object-fit: cover;
}
h1, main > p {
  margin: 0;
}
h1 {
  font-size: 32px;
  line-height: 1.1;
}
nav {
  display: grid;
  gap: 12px;
  width: 100%;
  margin-top: 14px;
}
nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 18px 22px;
  border-radius: 6px;
  background: #8a35a8;
  color: #ffffff;
  text-decoration: none;
  transition: scale 0.2s;
}
nav a:hover {
  scale: 1.03;
}
nav span {
  font-size: 14px;
}
small {
  margin-top: 10px;
  font-size: 14px;
}`, hint: { en: 'Properties you need: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`', hi: 'Ye properties lagengi: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`' } } },
    { h: { en: 'Kabir Sen: a mountain guide', hi: 'Kabir Sen: pahadi guide' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, at least \`100svh\` high, a grid, everything in the middle of its cell, both ways, ground \`radial-gradient(circle at 80% 0%, #d9e6d2, #f1f5ec 60%)\`, letters \`#1f3324\`, font \`17px/1.5 Verdana, sans-serif\`
- **\`main\`**: a grid, middle from left to right, \`12px\` between them, \`min(100% - 36px, 395px)\` wide, \`40px 0\` air inside, text in the middle
- **\`main > img\`**: \`122px\` wide, \`122px\` high, border \`5px solid #3c7a45\`, corners \`12px\`, the picture fills its place without being squeezed
- **\`h1, main > p\`**: no margin
- **\`h1\`**: letters \`32px\` big, line height \`1.1\`
- **\`nav\`**: a grid, \`13px\` between them, \`100%\` wide, \`14px\` distance above
- **\`nav a\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px\` between them, \`18px 22px\` air inside, corners \`26px\`, ground \`#3c7a45\`, letters \`#ffffff\`, no underline, \`scale\` changes in \`0.2s\`
- **\`nav a:hover\`**: size times \`1.03\`
- **\`nav span\`**: letters \`14px\` big
- **\`small\`**: \`10px\` distance above, letters \`14px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, kam se kam \`100svh\` ooncha, ek grid, sab apne cell ke beech, dono taraf se, zameen \`radial-gradient(circle at 80% 0%, #d9e6d2, #f1f5ec 60%)\`, akshar \`#1f3324\`, font \`17px/1.5 Verdana, sans-serif\`
- **\`main\`**: ek grid, left-right se beech mein, beech mein \`12px\`, \`min(100% - 36px, 395px)\` chauda, andar \`40px 0\` hawa, text beech mein
- **\`main > img\`**: \`122px\` chauda, \`122px\` ooncha, border \`5px solid #3c7a45\`, kone \`12px\`, picture bina dabe apni jagah bhare
- **\`h1, main > p\`**: bina margin
- **\`h1\`**: akshar \`32px\` bade, line height \`1.1\`
- **\`nav\`**: ek grid, beech mein \`13px\`, \`100%\` chauda, upar \`14px\` doori
- **\`nav a\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, beech mein \`14px\`, andar \`18px 22px\` hawa, kone \`26px\`, zameen \`#3c7a45\`, akshar \`#ffffff\`, underline nahi, \`scale\` \`0.2s\` mein badle
- **\`nav a:hover\`**: size \`1.03\` guna
- **\`nav span\`**: akshar \`14px\` bade
- **\`small\`**: upar \`10px\` doori, akshar \`14px\` bade` }, html: `<main>
  <img src="photos/larch.jpg" alt="Yellow trees">
  <h1>Kabir Sen</h1>
  <p>I take people up hills and down again</p>
  <nav>
    <a href="#x">
      <b>Easy walks</b>
      <span>Saturdays</span>
    </a>
    <a href="#x">
      <b>Two passes</b>
      <span>October</span>
    </a>
    <a href="#x">
      <b>What to pack</b>
      <span>a list</span>
    </a>
  </nav>
  <small>Mountain guide since 2009</small>
</main>`, starter: `body {

}
main {

}
main > img {

}
h1, main > p {

}
h1 {

}
nav {

}
nav a {

}
nav a:hover {

}
nav span {

}
small {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  min-height: 100svh;\\n  display: grid;\\n  place-items: center;\\n  background: radial-gradient(circle at 80% 0%, #d9e6d2, #f1f5ec 60%);\\n  color: #1f3324;\\n  font: 17px/1.5 Verdana, sans-serif;\\n}\\nmain {\\n  display: grid;\\n  justify-items: center;\\n  gap: 12px;\\n  width: min(100% - 36px, 395px);\\n  padding: 40px 0;\\n  text-align: center;\\n}\\nmain > img {\\n  width: 122px;\\n  height: 122px;\\n  border: 5px solid #3c7a45;\\n  border-radius: 12px;\\n  object-fit: cover;\\n}\\nh1, main > p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 32px;\\n  line-height: 1.1;\\n}\\nnav {\\n  display: grid;\\n  gap: 13px;\\n  width: 100%;\\n  margin-top: 14px;\\n}\\nnav a {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 18px 22px;\\n  border-radius: 26px;\\n  background: #3c7a45;\\n  color: #ffffff;\\n  text-decoration: none;\\n  transition: scale 0.2s;\\n}\\nnav a:hover {\\n  scale: 1.03;\\n}\\nnav span {\\n  font-size: 14px;\\n}\\nsmall {\\n  margin-top: 10px;\\n  font-size: 14px;\\n}");', solution: `body {
  margin: 0;
  min-height: 100svh;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 80% 0%, #d9e6d2, #f1f5ec 60%);
  color: #1f3324;
  font: 17px/1.5 Verdana, sans-serif;
}
main {
  display: grid;
  justify-items: center;
  gap: 12px;
  width: min(100% - 36px, 395px);
  padding: 40px 0;
  text-align: center;
}
main > img {
  width: 122px;
  height: 122px;
  border: 5px solid #3c7a45;
  border-radius: 12px;
  object-fit: cover;
}
h1, main > p {
  margin: 0;
}
h1 {
  font-size: 32px;
  line-height: 1.1;
}
nav {
  display: grid;
  gap: 13px;
  width: 100%;
  margin-top: 14px;
}
nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 18px 22px;
  border-radius: 26px;
  background: #3c7a45;
  color: #ffffff;
  text-decoration: none;
  transition: scale 0.2s;
}
nav a:hover {
  scale: 1.03;
}
nav span {
  font-size: 14px;
}
small {
  margin-top: 10px;
  font-size: 14px;
}`, hint: { en: 'Properties you need: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`', hi: 'Ye properties lagengi: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`' } } },
    { h: { en: 'Ira Sen: a pilot', hi: 'Ira Sen: pilot' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, at least \`100svh\` high, a grid, everything in the middle of its cell, both ways, ground \`radial-gradient(circle at 20% 10%, #1f2450, #0f1230 60%)\`, letters \`#e9ebff\`, font \`17px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`main\`**: a grid, middle from left to right, \`12px\` between them, \`min(100% - 36px, 400px)\` wide, \`40px 0\` air inside, text in the middle
- **\`main > img\`**: \`126px\` wide, \`126px\` high, border \`5px solid #8ea2ff\`, round as a circle, the picture fills its place without being squeezed
- **\`h1, main > p\`**: no margin
- **\`h1\`**: letters \`32px\` big, line height \`1.1\`
- **\`nav\`**: a grid, \`10px\` between them, \`100%\` wide, \`14px\` distance above
- **\`nav a\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px\` between them, \`18px 22px\` air inside, corners \`18px\`, ground \`#8ea2ff\`, letters \`#0d1030\`, no underline, \`scale\` changes in \`0.2s\`
- **\`nav a:hover\`**: size times \`1.03\`
- **\`nav span\`**: letters \`14px\` big
- **\`small\`**: \`10px\` distance above, letters \`14px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, kam se kam \`100svh\` ooncha, ek grid, sab apne cell ke beech, dono taraf se, zameen \`radial-gradient(circle at 20% 10%, #1f2450, #0f1230 60%)\`, akshar \`#e9ebff\`, font \`17px/1.5 'Palatino Linotype', Palatino, serif\`
- **\`main\`**: ek grid, left-right se beech mein, beech mein \`12px\`, \`min(100% - 36px, 400px)\` chauda, andar \`40px 0\` hawa, text beech mein
- **\`main > img\`**: \`126px\` chauda, \`126px\` ooncha, border \`5px solid #8ea2ff\`, gol, circle jaisa, picture bina dabe apni jagah bhare
- **\`h1, main > p\`**: bina margin
- **\`h1\`**: akshar \`32px\` bade, line height \`1.1\`
- **\`nav\`**: ek grid, beech mein \`10px\`, \`100%\` chauda, upar \`14px\` doori
- **\`nav a\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, beech mein \`14px\`, andar \`18px 22px\` hawa, kone \`18px\`, zameen \`#8ea2ff\`, akshar \`#0d1030\`, underline nahi, \`scale\` \`0.2s\` mein badle
- **\`nav a:hover\`**: size \`1.03\` guna
- **\`nav span\`**: akshar \`14px\` bade
- **\`small\`**: upar \`10px\` doori, akshar \`14px\` bade` }, html: `<main>
  <img src="photos/stars.jpg" alt="Galaxies">
  <h1>Ira Sen</h1>
  <p>Pilot by day, stars by night</p>
  <nav>
    <a href="#x">
      <b>Gallery</b>
      <span>60 nights</span>
    </a>
    <a href="#x">
      <b>Prints</b>
      <span>signed</span>
    </a>
    <a href="#x">
      <b>Ask a pilot</b>
      <span>no, it is not boring</span>
    </a>
  </nav>
  <small>Photos from 11 kilometres up</small>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  min-height: 100svh;\\n  display: grid;\\n  place-items: center;\\n  background: radial-gradient(circle at 20% 10%, #1f2450, #0f1230 60%);\\n  color: #e9ebff;\\n  font: 17px/1.5 'Palatino Linotype', Palatino, serif;\\n}\\nmain {\\n  display: grid;\\n  justify-items: center;\\n  gap: 12px;\\n  width: min(100% - 36px, 400px);\\n  padding: 40px 0;\\n  text-align: center;\\n}\\nmain > img {\\n  width: 126px;\\n  height: 126px;\\n  border: 5px solid #8ea2ff;\\n  border-radius: 50%;\\n  object-fit: cover;\\n}\\nh1, main > p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 32px;\\n  line-height: 1.1;\\n}\\nnav {\\n  display: grid;\\n  gap: 10px;\\n  width: 100%;\\n  margin-top: 14px;\\n}\\nnav a {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 18px 22px;\\n  border-radius: 18px;\\n  background: #8ea2ff;\\n  color: #0d1030;\\n  text-decoration: none;\\n  transition: scale 0.2s;\\n}\\nnav a:hover {\\n  scale: 1.03;\\n}\\nnav span {\\n  font-size: 14px;\\n}\\nsmall {\\n  margin-top: 10px;\\n  font-size: 14px;\\n}");`, solution: `body {
  margin: 0;
  min-height: 100svh;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 20% 10%, #1f2450, #0f1230 60%);
  color: #e9ebff;
  font: 17px/1.5 'Palatino Linotype', Palatino, serif;
}
main {
  display: grid;
  justify-items: center;
  gap: 12px;
  width: min(100% - 36px, 400px);
  padding: 40px 0;
  text-align: center;
}
main > img {
  width: 126px;
  height: 126px;
  border: 5px solid #8ea2ff;
  border-radius: 50%;
  object-fit: cover;
}
h1, main > p {
  margin: 0;
}
h1 {
  font-size: 32px;
  line-height: 1.1;
}
nav {
  display: grid;
  gap: 10px;
  width: 100%;
  margin-top: 14px;
}
nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 18px 22px;
  border-radius: 18px;
  background: #8ea2ff;
  color: #0d1030;
  text-decoration: none;
  transition: scale 0.2s;
}
nav a:hover {
  scale: 1.03;
}
nav span {
  font-size: 14px;
}
small {
  margin-top: 10px;
  font-size: 14px;
}`, hint: { en: 'Properties you need: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`', hi: 'Ye properties lagengi: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`' } } },
    { h: { en: 'Mr Whiskers: a famous cat', hi: 'Mr Whiskers: mashhoor billi' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, at least \`100svh\` high, a grid, everything in the middle of its cell, both ways, ground \`radial-gradient(circle at 80% 0%, #ffd6df, #fff1f4 60%)\`, letters \`#571430\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`main\`**: a grid, middle from left to right, \`12px\` between them, \`min(100% - 36px, 405px)\` wide, \`40px 0\` air inside, text in the middle
- **\`main > img\`**: \`130px\` wide, \`130px\` high, border \`5px solid #c92a5f\`, corners \`34px\`, the picture fills its place without being squeezed
- **\`h1, main > p\`**: no margin
- **\`h1\`**: letters \`32px\` big, line height \`1.1\`
- **\`nav\`**: a grid, \`11px\` between them, \`100%\` wide, \`14px\` distance above
- **\`nav a\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px\` between them, \`18px 22px\` air inside, ends round like a pill (\`99px\`), ground \`#c92a5f\`, letters \`#ffffff\`, no underline, \`scale\` changes in \`0.2s\`
- **\`nav a:hover\`**: size times \`1.03\`
- **\`nav span\`**: letters \`14px\` big
- **\`small\`**: \`10px\` distance above, letters \`14px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, kam se kam \`100svh\` ooncha, ek grid, sab apne cell ke beech, dono taraf se, zameen \`radial-gradient(circle at 80% 0%, #ffd6df, #fff1f4 60%)\`, akshar \`#571430\`, font \`17px/1.5 'Trebuchet MS', sans-serif\`
- **\`main\`**: ek grid, left-right se beech mein, beech mein \`12px\`, \`min(100% - 36px, 405px)\` chauda, andar \`40px 0\` hawa, text beech mein
- **\`main > img\`**: \`130px\` chauda, \`130px\` ooncha, border \`5px solid #c92a5f\`, kone \`34px\`, picture bina dabe apni jagah bhare
- **\`h1, main > p\`**: bina margin
- **\`h1\`**: akshar \`32px\` bade, line height \`1.1\`
- **\`nav\`**: ek grid, beech mein \`11px\`, \`100%\` chauda, upar \`14px\` doori
- **\`nav a\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, beech mein \`14px\`, andar \`18px 22px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#c92a5f\`, akshar \`#ffffff\`, underline nahi, \`scale\` \`0.2s\` mein badle
- **\`nav a:hover\`**: size \`1.03\` guna
- **\`nav span\`**: akshar \`14px\` bade
- **\`small\`**: upar \`10px\` doori, akshar \`14px\` bade` }, html: `<main>
  <img src="photos/cat.jpg" alt="Cat">
  <h1>Mr Whiskers</h1>
  <p>Head of security, retired</p>
  <nav>
    <a href="#x">
      <b>My day</b>
      <span>asleep</span>
    </a>
    <a href="#x">
      <b>My enemies</b>
      <span>one, a hoover</span>
    </a>
    <a href="#x">
      <b>Fan mail</b>
      <span>fish only</span>
    </a>
  </nav>
  <small>Office hours: when the sun is on the sofa</small>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  min-height: 100svh;\\n  display: grid;\\n  place-items: center;\\n  background: radial-gradient(circle at 80% 0%, #ffd6df, #fff1f4 60%);\\n  color: #571430;\\n  font: 17px/1.5 'Trebuchet MS', sans-serif;\\n}\\nmain {\\n  display: grid;\\n  justify-items: center;\\n  gap: 12px;\\n  width: min(100% - 36px, 405px);\\n  padding: 40px 0;\\n  text-align: center;\\n}\\nmain > img {\\n  width: 130px;\\n  height: 130px;\\n  border: 5px solid #c92a5f;\\n  border-radius: 34px;\\n  object-fit: cover;\\n}\\nh1, main > p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 32px;\\n  line-height: 1.1;\\n}\\nnav {\\n  display: grid;\\n  gap: 11px;\\n  width: 100%;\\n  margin-top: 14px;\\n}\\nnav a {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 18px 22px;\\n  border-radius: 99px;\\n  background: #c92a5f;\\n  color: #ffffff;\\n  text-decoration: none;\\n  transition: scale 0.2s;\\n}\\nnav a:hover {\\n  scale: 1.03;\\n}\\nnav span {\\n  font-size: 14px;\\n}\\nsmall {\\n  margin-top: 10px;\\n  font-size: 14px;\\n}");`, solution: `body {
  margin: 0;
  min-height: 100svh;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 80% 0%, #ffd6df, #fff1f4 60%);
  color: #571430;
  font: 17px/1.5 'Trebuchet MS', sans-serif;
}
main {
  display: grid;
  justify-items: center;
  gap: 12px;
  width: min(100% - 36px, 405px);
  padding: 40px 0;
  text-align: center;
}
main > img {
  width: 130px;
  height: 130px;
  border: 5px solid #c92a5f;
  border-radius: 34px;
  object-fit: cover;
}
h1, main > p {
  margin: 0;
}
h1 {
  font-size: 32px;
  line-height: 1.1;
}
nav {
  display: grid;
  gap: 11px;
  width: 100%;
  margin-top: 14px;
}
nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 18px 22px;
  border-radius: 99px;
  background: #c92a5f;
  color: #ffffff;
  text-decoration: none;
  transition: scale 0.2s;
}
nav a:hover {
  scale: 1.03;
}
nav span {
  font-size: 14px;
}
small {
  margin-top: 10px;
  font-size: 14px;
}`, hint: { en: 'Properties you need: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`', hi: 'Ye properties lagengi: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`' } } },
    { h: { en: 'Zoya Ali: an illustrator', hi: 'Zoya Ali: illustrator' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, at least \`100svh\` high, a grid, everything in the middle of its cell, both ways, ground \`radial-gradient(circle at 20% 10%, #f2d8ca, #fbf1eb 60%)\`, letters \`#4a2415\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`main\`**: a grid, middle from left to right, \`12px\` between them, \`min(100% - 36px, 410px)\` wide, \`40px 0\` air inside, text in the middle
- **\`main > img\`**: \`134px\` wide, \`134px\` high, border \`5px solid #b34a25\`, corners \`50% 50% 10px 50%\`, the picture fills its place without being squeezed
- **\`h1, main > p\`**: no margin
- **\`h1\`**: letters \`32px\` big, line height \`1.1\`
- **\`nav\`**: a grid, \`12px\` between them, \`100%\` wide, \`14px\` distance above
- **\`nav a\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px\` between them, \`18px 22px\` air inside, corners \`6px\`, ground \`#b34a25\`, letters \`#ffffff\`, no underline, \`scale\` changes in \`0.2s\`
- **\`nav a:hover\`**: size times \`1.03\`
- **\`nav span\`**: letters \`14px\` big
- **\`small\`**: \`10px\` distance above, letters \`14px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, kam se kam \`100svh\` ooncha, ek grid, sab apne cell ke beech, dono taraf se, zameen \`radial-gradient(circle at 20% 10%, #f2d8ca, #fbf1eb 60%)\`, akshar \`#4a2415\`, font \`17px/1.5 system-ui, sans-serif\`
- **\`main\`**: ek grid, left-right se beech mein, beech mein \`12px\`, \`min(100% - 36px, 410px)\` chauda, andar \`40px 0\` hawa, text beech mein
- **\`main > img\`**: \`134px\` chauda, \`134px\` ooncha, border \`5px solid #b34a25\`, kone \`50% 50% 10px 50%\`, picture bina dabe apni jagah bhare
- **\`h1, main > p\`**: bina margin
- **\`h1\`**: akshar \`32px\` bade, line height \`1.1\`
- **\`nav\`**: ek grid, beech mein \`12px\`, \`100%\` chauda, upar \`14px\` doori
- **\`nav a\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, beech mein \`14px\`, andar \`18px 22px\` hawa, kone \`6px\`, zameen \`#b34a25\`, akshar \`#ffffff\`, underline nahi, \`scale\` \`0.2s\` mein badle
- **\`nav a:hover\`**: size \`1.03\` guna
- **\`nav span\`**: akshar \`14px\` bade
- **\`small\`**: upar \`10px\` doori, akshar \`14px\` bade` }, html: `<main>
  <img src="photos/pencils.jpg" alt="Pencils">
  <h1>Zoya Ali</h1>
  <p>I draw what you describe badly</p>
  <nav>
    <a href="#x">
      <b>Book covers</b>
      <span>twelve</span>
    </a>
    <a href="#x">
      <b>Your pet</b>
      <span>from a photo</span>
    </a>
    <a href="#x">
      <b>Classes</b>
      <span>Saturdays</span>
    </a>
  </nav>
  <small>Commissions open until the pencil is gone</small>
</main>`, starter: `body {

}
main {

}
main > img {

}
h1, main > p {

}
h1 {

}
nav {

}
nav a {

}
nav a:hover {

}
nav span {

}
small {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  min-height: 100svh;\\n  display: grid;\\n  place-items: center;\\n  background: radial-gradient(circle at 20% 10%, #f2d8ca, #fbf1eb 60%);\\n  color: #4a2415;\\n  font: 17px/1.5 system-ui, sans-serif;\\n}\\nmain {\\n  display: grid;\\n  justify-items: center;\\n  gap: 12px;\\n  width: min(100% - 36px, 410px);\\n  padding: 40px 0;\\n  text-align: center;\\n}\\nmain > img {\\n  width: 134px;\\n  height: 134px;\\n  border: 5px solid #b34a25;\\n  border-radius: 50% 50% 10px 50%;\\n  object-fit: cover;\\n}\\nh1, main > p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 32px;\\n  line-height: 1.1;\\n}\\nnav {\\n  display: grid;\\n  gap: 12px;\\n  width: 100%;\\n  margin-top: 14px;\\n}\\nnav a {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 18px 22px;\\n  border-radius: 6px;\\n  background: #b34a25;\\n  color: #ffffff;\\n  text-decoration: none;\\n  transition: scale 0.2s;\\n}\\nnav a:hover {\\n  scale: 1.03;\\n}\\nnav span {\\n  font-size: 14px;\\n}\\nsmall {\\n  margin-top: 10px;\\n  font-size: 14px;\\n}");', solution: `body {
  margin: 0;
  min-height: 100svh;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 20% 10%, #f2d8ca, #fbf1eb 60%);
  color: #4a2415;
  font: 17px/1.5 system-ui, sans-serif;
}
main {
  display: grid;
  justify-items: center;
  gap: 12px;
  width: min(100% - 36px, 410px);
  padding: 40px 0;
  text-align: center;
}
main > img {
  width: 134px;
  height: 134px;
  border: 5px solid #b34a25;
  border-radius: 50% 50% 10px 50%;
  object-fit: cover;
}
h1, main > p {
  margin: 0;
}
h1 {
  font-size: 32px;
  line-height: 1.1;
}
nav {
  display: grid;
  gap: 12px;
  width: 100%;
  margin-top: 14px;
}
nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 18px 22px;
  border-radius: 6px;
  background: #b34a25;
  color: #ffffff;
  text-decoration: none;
  transition: scale 0.2s;
}
nav a:hover {
  scale: 1.03;
}
nav span {
  font-size: 14px;
}
small {
  margin-top: 10px;
  font-size: 14px;
}`, hint: { en: 'Properties you need: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`', hi: 'Ye properties lagengi: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`' } } },
    { h: { en: `Joy D'Souza: an office coach`, hi: `Joy D'Souza: office coach` } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, at least \`100svh\` high, a grid, everything in the middle of its cell, both ways, ground \`radial-gradient(circle at 80% 0%, #dde2e9, #f3f4f6 60%)\`, letters \`#1f2733\`, font \`17px/1.5 Georgia, serif\`
- **\`main\`**: a grid, middle from left to right, \`12px\` between them, \`min(100% - 36px, 415px)\` wide, \`40px 0\` air inside, text in the middle
- **\`main > img\`**: \`138px\` wide, \`138px\` high, border \`5px solid #4a5f7d\`, corners \`12px\`, the picture fills its place without being squeezed
- **\`h1, main > p\`**: no margin
- **\`h1\`**: letters \`32px\` big, line height \`1.1\`
- **\`nav\`**: a grid, \`13px\` between them, \`100%\` wide, \`14px\` distance above
- **\`nav a\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`14px\` between them, \`18px 22px\` air inside, corners \`26px\`, ground \`#4a5f7d\`, letters \`#ffffff\`, no underline, \`scale\` changes in \`0.2s\`
- **\`nav a:hover\`**: size times \`1.03\`
- **\`nav span\`**: letters \`14px\` big
- **\`small\`**: \`10px\` distance above, letters \`14px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, kam se kam \`100svh\` ooncha, ek grid, sab apne cell ke beech, dono taraf se, zameen \`radial-gradient(circle at 80% 0%, #dde2e9, #f3f4f6 60%)\`, akshar \`#1f2733\`, font \`17px/1.5 Georgia, serif\`
- **\`main\`**: ek grid, left-right se beech mein, beech mein \`12px\`, \`min(100% - 36px, 415px)\` chauda, andar \`40px 0\` hawa, text beech mein
- **\`main > img\`**: \`138px\` chauda, \`138px\` ooncha, border \`5px solid #4a5f7d\`, kone \`12px\`, picture bina dabe apni jagah bhare
- **\`h1, main > p\`**: bina margin
- **\`h1\`**: akshar \`32px\` bade, line height \`1.1\`
- **\`nav\`**: ek grid, beech mein \`13px\`, \`100%\` chauda, upar \`14px\` doori
- **\`nav a\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, beech mein \`14px\`, andar \`18px 22px\` hawa, kone \`26px\`, zameen \`#4a5f7d\`, akshar \`#ffffff\`, underline nahi, \`scale\` \`0.2s\` mein badle
- **\`nav a:hover\`**: size \`1.03\` guna
- **\`nav span\`**: akshar \`14px\` bade
- **\`small\`**: upar \`10px\` doori, akshar \`14px\` bade` }, html: `<main>
  <img src="photos/desk.jpg" alt="Desk">
  <h1>Joy D'Souza</h1>
  <p>I help people to end long meetings</p>
  <nav>
    <a href="#x">
      <b>One hour</b>
      <span>online</span>
    </a>
    <a href="#x">
      <b>One day</b>
      <span>with your team</span>
    </a>
    <a href="#x">
      <b>One sentence</b>
      <span>free: "What do we decide?"</span>
    </a>
  </nav>
  <small>Coach, former chair of nine committees</small>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  min-height: 100svh;\\n  display: grid;\\n  place-items: center;\\n  background: radial-gradient(circle at 80% 0%, #dde2e9, #f3f4f6 60%);\\n  color: #1f2733;\\n  font: 17px/1.5 Georgia, serif;\\n}\\nmain {\\n  display: grid;\\n  justify-items: center;\\n  gap: 12px;\\n  width: min(100% - 36px, 415px);\\n  padding: 40px 0;\\n  text-align: center;\\n}\\nmain > img {\\n  width: 138px;\\n  height: 138px;\\n  border: 5px solid #4a5f7d;\\n  border-radius: 12px;\\n  object-fit: cover;\\n}\\nh1, main > p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 32px;\\n  line-height: 1.1;\\n}\\nnav {\\n  display: grid;\\n  gap: 13px;\\n  width: 100%;\\n  margin-top: 14px;\\n}\\nnav a {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 18px 22px;\\n  border-radius: 26px;\\n  background: #4a5f7d;\\n  color: #ffffff;\\n  text-decoration: none;\\n  transition: scale 0.2s;\\n}\\nnav a:hover {\\n  scale: 1.03;\\n}\\nnav span {\\n  font-size: 14px;\\n}\\nsmall {\\n  margin-top: 10px;\\n  font-size: 14px;\\n}");', solution: `body {
  margin: 0;
  min-height: 100svh;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 80% 0%, #dde2e9, #f3f4f6 60%);
  color: #1f2733;
  font: 17px/1.5 Georgia, serif;
}
main {
  display: grid;
  justify-items: center;
  gap: 12px;
  width: min(100% - 36px, 415px);
  padding: 40px 0;
  text-align: center;
}
main > img {
  width: 138px;
  height: 138px;
  border: 5px solid #4a5f7d;
  border-radius: 12px;
  object-fit: cover;
}
h1, main > p {
  margin: 0;
}
h1 {
  font-size: 32px;
  line-height: 1.1;
}
nav {
  display: grid;
  gap: 13px;
  width: 100%;
  margin-top: 14px;
}
nav a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 18px 22px;
  border-radius: 26px;
  background: #4a5f7d;
  color: #ffffff;
  text-decoration: none;
  transition: scale 0.2s;
}
nav a:hover {
  scale: 1.03;
}
nav span {
  font-size: 14px;
}
small {
  margin-top: 10px;
  font-size: 14px;
}`, hint: { en: 'Properties you need: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`', hi: 'Ye properties lagengi: `margin`, `min-height`, `display`, `place-items`, `background`, `color`, `font`, `justify-items`, `gap`, `width`, `padding`, `text-align`, `height`, `border`, `border-radius`, `object-fit`, `font-size`, `line-height`, `margin-top`, `justify-content`, `align-items`, `text-decoration`, `transition`, `scale`' } } },
  ],
};
