export default {
  id: 'css-screen-weather-bank',
  title: { en: 'App screens: weather and money', hi: 'App screens: Mausam aur Paisa' },
  blocks: [
    { en: 'Screens of phone apps. Each one is a column (`.app`) with the same air between everything. Five apps for each kind: other colours, other corners, other letters, and the same skeleton underneath.', hi: 'Phone apps ki screens. Har ek column (`.app`) hai, sabke beech barabar hawa. Har kind ki paanch apps: alag rang, alag kone, alag akshar, neeche wahi dhaancha.' },
    { h: { en: 'Weather: Kochi', hi: 'Mausam: Kochi' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#ebf4ff\`, letters \`#10294d\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`header\`**: \`40px 20px\` air inside, corners \`30px\`, ground \`linear-gradient(150deg, #1c64d1, #10294d)\`, letters \`white\`, text in the middle
- **\`h1, header p\`**: no margin
- **\`h1\`**: letters \`24px\` big, weight \`500\`
- **\`strong\`**: a line of its own (block), letters \`92px\` big, weight \`200\`, line height \`1.1\`
- **\`ol\`**: a grid, \`8px\` between them, no margin, no padding, no points
- **\`li\`**: a grid, columns \`1fr auto 1fr\`, \`14px 18px\` air inside, corners \`22px\`, ground \`#ffffff\`
- **\`li b:last-child\`**: text on the right`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#ebf4ff\`, akshar \`#10294d\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: andar \`40px 20px\` hawa, kone \`30px\`, zameen \`linear-gradient(150deg, #1c64d1, #10294d)\`, akshar \`white\`, text beech mein
- **\`h1, header p\`**: bina margin
- **\`h1\`**: akshar \`24px\` bade, motai \`500\`
- **\`strong\`**: apni alag line (block), akshar \`92px\` bade, motai \`200\`, line height \`1.1\`
- **\`ol\`**: ek grid, beech mein \`8px\`, bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`1fr auto 1fr\`, andar \`14px 18px\` hawa, kone \`22px\`, zameen \`#ffffff\`
- **\`li b:last-child\`**: text right mein` }, html: `<main class="app">
  <header>
    <h1>Kochi</h1>
    <strong>29°</strong>
    <p>Rain at four, sun at five</p>
  </header>
  <ol>
    <li>
      <b>Fri</b>
      <span>🌧</span>
      <b>28°</b>
    </li>
    <li>
      <b>Sat</b>
      <span>🌦</span>
      <b>29°</b>
    </li>
    <li>
      <b>Sun</b>
      <span>☀️</span>
      <b>31°</b>
    </li>
  </ol>
</main>`, starter: `body {

}
.app {

}
header {

}
h1, header p {

}
h1 {

}
strong {

}
ol {

}
li {

}
li b:last-child {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #ebf4ff;\\n  color: #10294d;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  padding: 40px 20px;\\n  border-radius: 30px;\\n  background: linear-gradient(150deg, #1c64d1, #10294d);\\n  color: white;\\n  text-align: center;\\n}\\nh1, header p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 24px;\\n  font-weight: 500;\\n}\\nstrong {\\n  display: block;\\n  font-size: 92px;\\n  font-weight: 200;\\n  line-height: 1.1;\\n}\\nol {\\n  display: grid;\\n  gap: 8px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 1fr auto 1fr;\\n  padding: 14px 18px;\\n  border-radius: 22px;\\n  background: #ffffff;\\n}\\nli b:last-child {\\n  text-align: right;\\n}");', solution: `body {
  margin: 0;
  background: #ebf4ff;
  color: #10294d;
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
header {
  padding: 40px 20px;
  border-radius: 30px;
  background: linear-gradient(150deg, #1c64d1, #10294d);
  color: white;
  text-align: center;
}
h1, header p {
  margin: 0;
}
h1 {
  font-size: 24px;
  font-weight: 500;
}
strong {
  display: block;
  font-size: 92px;
  font-weight: 200;
  line-height: 1.1;
}
ol {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  padding: 14px 18px;
  border-radius: 22px;
  background: #ffffff;
}
li b:last-child {
  text-align: right;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `border-radius`, `text-align`, `font-size`, `font-weight`, `line-height`, `list-style`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `border-radius`, `text-align`, `font-size`, `font-weight`, `line-height`, `list-style`, `grid-template-columns`' } } },
    { h: { en: 'Weather: Leh', hi: 'Mausam: Leh' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#150f26\`, letters \`#f1ecff\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`header\`**: \`44px 20px\` air inside, corners \`18px\`, ground \`linear-gradient(160deg, #a98bff, #f1ecff)\`, letters \`#160a35\`, text in the middle
- **\`h1, header p\`**: no margin
- **\`h1\`**: letters \`24px\` big, weight \`500\`
- **\`strong\`**: a line of its own (block), letters \`95px\` big, weight \`200\`, line height \`1.1\`
- **\`ol\`**: a grid, \`8px\` between them, no margin, no padding, no points
- **\`li\`**: a grid, columns \`1fr auto 1fr\`, \`14px 18px\` air inside, corners \`10px\`, ground \`#221a3a\`
- **\`li b:last-child\`**: text on the right`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#150f26\`, akshar \`#f1ecff\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: andar \`44px 20px\` hawa, kone \`18px\`, zameen \`linear-gradient(160deg, #a98bff, #f1ecff)\`, akshar \`#160a35\`, text beech mein
- **\`h1, header p\`**: bina margin
- **\`h1\`**: akshar \`24px\` bade, motai \`500\`
- **\`strong\`**: apni alag line (block), akshar \`95px\` bade, motai \`200\`, line height \`1.1\`
- **\`ol\`**: ek grid, beech mein \`8px\`, bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`1fr auto 1fr\`, andar \`14px 18px\` hawa, kone \`10px\`, zameen \`#221a3a\`
- **\`li b:last-child\`**: text right mein` }, html: `<main class="app">
  <header>
    <h1>Leh</h1>
    <strong>3°</strong>
    <p>Clear. Very clear.</p>
  </header>
  <ol>
    <li>
      <b>Fri</b>
      <span>☀️</span>
      <b>5°</b>
    </li>
    <li>
      <b>Sat</b>
      <span>☀️</span>
      <b>4°</b>
    </li>
    <li>
      <b>Sun</b>
      <span>🌨</span>
      <b>-2°</b>
    </li>
  </ol>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #150f26;\\n  color: #f1ecff;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  padding: 44px 20px;\\n  border-radius: 18px;\\n  background: linear-gradient(160deg, #a98bff, #f1ecff);\\n  color: #160a35;\\n  text-align: center;\\n}\\nh1, header p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 24px;\\n  font-weight: 500;\\n}\\nstrong {\\n  display: block;\\n  font-size: 95px;\\n  font-weight: 200;\\n  line-height: 1.1;\\n}\\nol {\\n  display: grid;\\n  gap: 8px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 1fr auto 1fr;\\n  padding: 14px 18px;\\n  border-radius: 10px;\\n  background: #221a3a;\\n}\\nli b:last-child {\\n  text-align: right;\\n}");', solution: `body {
  margin: 0;
  background: #150f26;
  color: #f1ecff;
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
header {
  padding: 44px 20px;
  border-radius: 18px;
  background: linear-gradient(160deg, #a98bff, #f1ecff);
  color: #160a35;
  text-align: center;
}
h1, header p {
  margin: 0;
}
h1 {
  font-size: 24px;
  font-weight: 500;
}
strong {
  display: block;
  font-size: 95px;
  font-weight: 200;
  line-height: 1.1;
}
ol {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  padding: 14px 18px;
  border-radius: 10px;
  background: #221a3a;
}
li b:last-child {
  text-align: right;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `border-radius`, `text-align`, `font-size`, `font-weight`, `line-height`, `list-style`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `border-radius`, `text-align`, `font-size`, `font-weight`, `line-height`, `list-style`, `grid-template-columns`' } } },
    { h: { en: 'Weather: Shillong', hi: 'Mausam: Shillong' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef5ee\`, letters \`#16321f\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`header\`**: \`48px 20px\` air inside, corners \`38px\`, ground \`linear-gradient(170deg, #1f7a46, #16321f)\`, letters \`white\`, text in the middle
- **\`h1, header p\`**: no margin
- **\`h1\`**: letters \`24px\` big, weight \`500\`
- **\`strong\`**: a line of its own (block), letters \`98px\` big, weight \`200\`, line height \`1.1\`
- **\`ol\`**: a grid, \`8px\` between them, no margin, no padding, no points
- **\`li\`**: a grid, columns \`1fr auto 1fr\`, \`14px 18px\` air inside, corners \`30px\`, ground \`#ffffff\`
- **\`li b:last-child\`**: text on the right`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef5ee\`, akshar \`#16321f\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: andar \`48px 20px\` hawa, kone \`38px\`, zameen \`linear-gradient(170deg, #1f7a46, #16321f)\`, akshar \`white\`, text beech mein
- **\`h1, header p\`**: bina margin
- **\`h1\`**: akshar \`24px\` bade, motai \`500\`
- **\`strong\`**: apni alag line (block), akshar \`98px\` bade, motai \`200\`, line height \`1.1\`
- **\`ol\`**: ek grid, beech mein \`8px\`, bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`1fr auto 1fr\`, andar \`14px 18px\` hawa, kone \`30px\`, zameen \`#ffffff\`
- **\`li b:last-child\`**: text right mein` }, html: `<main class="app">
  <header>
    <h1>Shillong</h1>
    <strong>18°</strong>
    <p>The clouds are visiting</p>
  </header>
  <ol>
    <li>
      <b>Fri</b>
      <span>☁️</span>
      <b>17°</b>
    </li>
    <li>
      <b>Sat</b>
      <span>🌧</span>
      <b>16°</b>
    </li>
    <li>
      <b>Sun</b>
      <span>🌧</span>
      <b>16°</b>
    </li>
  </ol>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #eef5ee;\\n  color: #16321f;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  padding: 48px 20px;\\n  border-radius: 38px;\\n  background: linear-gradient(170deg, #1f7a46, #16321f);\\n  color: white;\\n  text-align: center;\\n}\\nh1, header p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 24px;\\n  font-weight: 500;\\n}\\nstrong {\\n  display: block;\\n  font-size: 98px;\\n  font-weight: 200;\\n  line-height: 1.1;\\n}\\nol {\\n  display: grid;\\n  gap: 8px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 1fr auto 1fr;\\n  padding: 14px 18px;\\n  border-radius: 30px;\\n  background: #ffffff;\\n}\\nli b:last-child {\\n  text-align: right;\\n}");`, solution: `body {
  margin: 0;
  background: #eef5ee;
  color: #16321f;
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
header {
  padding: 48px 20px;
  border-radius: 38px;
  background: linear-gradient(170deg, #1f7a46, #16321f);
  color: white;
  text-align: center;
}
h1, header p {
  margin: 0;
}
h1 {
  font-size: 24px;
  font-weight: 500;
}
strong {
  display: block;
  font-size: 98px;
  font-weight: 200;
  line-height: 1.1;
}
ol {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  padding: 14px 18px;
  border-radius: 30px;
  background: #ffffff;
}
li b:last-child {
  text-align: right;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `border-radius`, `text-align`, `font-size`, `font-weight`, `line-height`, `list-style`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `border-radius`, `text-align`, `font-size`, `font-weight`, `line-height`, `list-style`, `grid-template-columns`' } } },
    { h: { en: 'Weather: Jaisalmer', hi: 'Mausam: Jaisalmer' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eeeeec\`, letters \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`header\`**: \`52px 20px\` air inside, corners \`12px\`, ground \`linear-gradient(180deg, #d0381f, #222220)\`, letters \`white\`, text in the middle
- **\`h1, header p\`**: no margin
- **\`h1\`**: letters \`24px\` big, weight \`500\`
- **\`strong\`**: a line of its own (block), letters \`101px\` big, weight \`200\`, line height \`1.1\`
- **\`ol\`**: a grid, \`8px\` between them, no margin, no padding, no points
- **\`li\`**: a grid, columns \`1fr auto 1fr\`, \`14px 18px\` air inside, corners \`4px\`, ground \`#ffffff\`
- **\`li b:last-child\`**: text on the right`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eeeeec\`, akshar \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: andar \`52px 20px\` hawa, kone \`12px\`, zameen \`linear-gradient(180deg, #d0381f, #222220)\`, akshar \`white\`, text beech mein
- **\`h1, header p\`**: bina margin
- **\`h1\`**: akshar \`24px\` bade, motai \`500\`
- **\`strong\`**: apni alag line (block), akshar \`101px\` bade, motai \`200\`, line height \`1.1\`
- **\`ol\`**: ek grid, beech mein \`8px\`, bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`1fr auto 1fr\`, andar \`14px 18px\` hawa, kone \`4px\`, zameen \`#ffffff\`
- **\`li b:last-child\`**: text right mein` }, html: `<main class="app">
  <header>
    <h1>Jaisalmer</h1>
    <strong>42°</strong>
    <p>Stay inside, drink something</p>
  </header>
  <ol>
    <li>
      <b>Fri</b>
      <span>☀️</span>
      <b>43°</b>
    </li>
    <li>
      <b>Sat</b>
      <span>☀️</span>
      <b>44°</b>
    </li>
    <li>
      <b>Sun</b>
      <span>☀️</span>
      <b>44°</b>
    </li>
  </ol>
</main>`, starter: `body {

}
.app {

}
header {

}
h1, header p {

}
h1 {

}
strong {

}
ol {

}
li {

}
li b:last-child {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eeeeec;\\n  color: #222220;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  padding: 52px 20px;\\n  border-radius: 12px;\\n  background: linear-gradient(180deg, #d0381f, #222220);\\n  color: white;\\n  text-align: center;\\n}\\nh1, header p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 24px;\\n  font-weight: 500;\\n}\\nstrong {\\n  display: block;\\n  font-size: 101px;\\n  font-weight: 200;\\n  line-height: 1.1;\\n}\\nol {\\n  display: grid;\\n  gap: 8px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 1fr auto 1fr;\\n  padding: 14px 18px;\\n  border-radius: 4px;\\n  background: #ffffff;\\n}\\nli b:last-child {\\n  text-align: right;\\n}");', solution: `body {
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
header {
  padding: 52px 20px;
  border-radius: 12px;
  background: linear-gradient(180deg, #d0381f, #222220);
  color: white;
  text-align: center;
}
h1, header p {
  margin: 0;
}
h1 {
  font-size: 24px;
  font-weight: 500;
}
strong {
  display: block;
  font-size: 101px;
  font-weight: 200;
  line-height: 1.1;
}
ol {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  padding: 14px 18px;
  border-radius: 4px;
  background: #ffffff;
}
li b:last-child {
  text-align: right;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `border-radius`, `text-align`, `font-size`, `font-weight`, `line-height`, `list-style`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `border-radius`, `text-align`, `font-size`, `font-weight`, `line-height`, `list-style`, `grid-template-columns`' } } },
    { h: { en: 'Weather: Pune', hi: 'Mausam: Pune' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f5f6fa\`, letters \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`header\`**: \`56px 20px\` air inside, corners \`26px\`, ground \`linear-gradient(190deg, #4338ca, #171b2e)\`, letters \`white\`, text in the middle
- **\`h1, header p\`**: no margin
- **\`h1\`**: letters \`24px\` big, weight \`500\`
- **\`strong\`**: a line of its own (block), letters \`104px\` big, weight \`200\`, line height \`1.1\`
- **\`ol\`**: a grid, \`8px\` between them, no margin, no padding, no points
- **\`li\`**: a grid, columns \`1fr auto 1fr\`, \`14px 18px\` air inside, corners \`18px\`, ground \`#ffffff\`
- **\`li b:last-child\`**: text on the right`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f5f6fa\`, akshar \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: andar \`56px 20px\` hawa, kone \`26px\`, zameen \`linear-gradient(190deg, #4338ca, #171b2e)\`, akshar \`white\`, text beech mein
- **\`h1, header p\`**: bina margin
- **\`h1\`**: akshar \`24px\` bade, motai \`500\`
- **\`strong\`**: apni alag line (block), akshar \`104px\` bade, motai \`200\`, line height \`1.1\`
- **\`ol\`**: ek grid, beech mein \`8px\`, bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`1fr auto 1fr\`, andar \`14px 18px\` hawa, kone \`18px\`, zameen \`#ffffff\`
- **\`li b:last-child\`**: text right mein` }, html: `<main class="app">
  <header>
    <h1>Pune</h1>
    <strong>24°</strong>
    <p>A day to open the windows</p>
  </header>
  <ol>
    <li>
      <b>Fri</b>
      <span>⛅</span>
      <b>25°</b>
    </li>
    <li>
      <b>Sat</b>
      <span>☀️</span>
      <b>27°</b>
    </li>
    <li>
      <b>Sun</b>
      <span>☁️</span>
      <b>24°</b>
    </li>
  </ol>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f5f6fa;\\n  color: #171b2e;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  padding: 56px 20px;\\n  border-radius: 26px;\\n  background: linear-gradient(190deg, #4338ca, #171b2e);\\n  color: white;\\n  text-align: center;\\n}\\nh1, header p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 24px;\\n  font-weight: 500;\\n}\\nstrong {\\n  display: block;\\n  font-size: 104px;\\n  font-weight: 200;\\n  line-height: 1.1;\\n}\\nol {\\n  display: grid;\\n  gap: 8px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 1fr auto 1fr;\\n  padding: 14px 18px;\\n  border-radius: 18px;\\n  background: #ffffff;\\n}\\nli b:last-child {\\n  text-align: right;\\n}");', solution: `body {
  margin: 0;
  background: #f5f6fa;
  color: #171b2e;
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
header {
  padding: 56px 20px;
  border-radius: 26px;
  background: linear-gradient(190deg, #4338ca, #171b2e);
  color: white;
  text-align: center;
}
h1, header p {
  margin: 0;
}
h1 {
  font-size: 24px;
  font-weight: 500;
}
strong {
  display: block;
  font-size: 104px;
  font-weight: 200;
  line-height: 1.1;
}
ol {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  padding: 14px 18px;
  border-radius: 18px;
  background: #ffffff;
}
li b:last-child {
  text-align: right;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `border-radius`, `text-align`, `font-size`, `font-weight`, `line-height`, `list-style`, `grid-template-columns`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `border-radius`, `text-align`, `font-size`, `font-weight`, `line-height`, `list-style`, `grid-template-columns`' } } },
    { h: { en: 'Money: For the boat', hi: 'Paisa: For the boat' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f5f6fa\`, letters \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`.card\`**: a grid, the content spread from top to bottom, shape \`1.6\` (width to height), \`24px\` air inside, corners \`26px\`, ground \`linear-gradient(135deg, #4338ca, #171b2e)\`, letters \`white\`, shadow \`0 18px 40px rgb(0 0 0 / 25%)\`
- **\`.card strong\`**: letters \`40px\` big, line height \`1\`
- **\`.card span\`**: distance between the letters \`0.16em\`
- **\`h2\`**: outer distance \`6px 0 0\`, letters \`18px\` big
- **\`ul\`**: no margin, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`14px 2px\` air inside, line below \`1px solid #ffffff\`
- **\`li b\`**: all digits equally wide
- **\`.in\`**: letters \`#0f7a4a\`
- **\`.out\`**: letters \`#5e6680\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f5f6fa\`, akshar \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`.card\`**: ek grid, content upar se neeche tak phaila, shape \`1.6\` (chaudai aur oonchai), andar \`24px\` hawa, kone \`26px\`, zameen \`linear-gradient(135deg, #4338ca, #171b2e)\`, akshar \`white\`, shadow \`0 18px 40px rgb(0 0 0 / 25%)\`
- **\`.card strong\`**: akshar \`40px\` bade, line height \`1\`
- **\`.card span\`**: aksharon ke beech \`0.16em\`
- **\`h2\`**: bahar \`6px 0 0\` doori, akshar \`18px\` bade
- **\`ul\`**: bina margin, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`14px 2px\` hawa, neeche line \`1px solid #ffffff\`
- **\`li b\`**: saare digit barabar chaude
- **\`.in\`**: akshar \`#0f7a4a\`
- **\`.out\`**: akshar \`#5e6680\`` }, html: `<main class="app">
  <section class="card">
    <small>For the boat</small>
    <strong>₹48,200</strong>
    <span>0000 0000 0000</span>
  </section>
  <h2>Last days</h2>
  <ul>
    <li>
      <span>Leela, dinner</span>
      <b class="out">-₹640</b>
    </li>
    <li>
      <span>Salary</span>
      <b class="in">+₹41,000</b>
    </li>
    <li>
      <span>Rope, 30 m</span>
      <b class="out">-₹1,150</b>
    </li>
  </ul>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f5f6fa;\\n  color: #171b2e;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\n.card {\\n  display: grid;\\n  align-content: space-between;\\n  aspect-ratio: 1.6;\\n  padding: 24px;\\n  border-radius: 26px;\\n  background: linear-gradient(135deg, #4338ca, #171b2e);\\n  color: white;\\n  box-shadow: 0 18px 40px rgb(0 0 0 / 25%);\\n}\\n.card strong {\\n  font-size: 40px;\\n  line-height: 1;\\n}\\n.card span {\\n  letter-spacing: 0.16em;\\n}\\nh2 {\\n  margin: 6px 0 0;\\n  font-size: 18px;\\n}\\nul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 14px 2px;\\n  border-bottom: 1px solid #ffffff;\\n}\\nli b {\\n  font-variant-numeric: tabular-nums;\\n}\\n.in {\\n  color: #0f7a4a;\\n}\\n.out {\\n  color: #5e6680;\\n}");', solution: `body {
  margin: 0;
  background: #f5f6fa;
  color: #171b2e;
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
.card {
  display: grid;
  align-content: space-between;
  aspect-ratio: 1.6;
  padding: 24px;
  border-radius: 26px;
  background: linear-gradient(135deg, #4338ca, #171b2e);
  color: white;
  box-shadow: 0 18px 40px rgb(0 0 0 / 25%);
}
.card strong {
  font-size: 40px;
  line-height: 1;
}
.card span {
  letter-spacing: 0.16em;
}
h2 {
  margin: 6px 0 0;
  font-size: 18px;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  padding: 14px 2px;
  border-bottom: 1px solid #ffffff;
}
li b {
  font-variant-numeric: tabular-nums;
}
.in {
  color: #0f7a4a;
}
.out {
  color: #5e6680;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `align-content`, `aspect-ratio`, `border-radius`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `list-style`, `justify-content`, `border-bottom`, `font-variant-numeric`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `align-content`, `aspect-ratio`, `border-radius`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `list-style`, `justify-content`, `border-bottom`, `font-variant-numeric`' } } },
    { h: { en: 'Money: Garden club', hi: 'Paisa: Garden club' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef5ee\`, letters \`#16321f\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`.card\`**: a grid, the content spread from top to bottom, shape \`1.6\` (width to height), \`24px\` air inside, corners \`14px\`, ground \`linear-gradient(135deg, #1f7a46, #16321f)\`, letters \`white\`, shadow \`0 18px 40px rgb(0 0 0 / 25%)\`
- **\`.card strong\`**: letters \`41px\` big, line height \`1\`
- **\`.card span\`**: distance between the letters \`0.16em\`
- **\`h2\`**: outer distance \`6px 0 0\`, letters \`18px\` big
- **\`ul\`**: no margin, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`15px 2px\` air inside, line below \`1px solid #ffffff\`
- **\`li b\`**: all digits equally wide
- **\`.in\`**: letters \`#0f7a4a\`
- **\`.out\`**: letters \`#52705c\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef5ee\`, akshar \`#16321f\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`.card\`**: ek grid, content upar se neeche tak phaila, shape \`1.6\` (chaudai aur oonchai), andar \`24px\` hawa, kone \`14px\`, zameen \`linear-gradient(135deg, #1f7a46, #16321f)\`, akshar \`white\`, shadow \`0 18px 40px rgb(0 0 0 / 25%)\`
- **\`.card strong\`**: akshar \`41px\` bade, line height \`1\`
- **\`.card span\`**: aksharon ke beech \`0.16em\`
- **\`h2\`**: bahar \`6px 0 0\` doori, akshar \`18px\` bade
- **\`ul\`**: bina margin, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`15px 2px\` hawa, neeche line \`1px solid #ffffff\`
- **\`li b\`**: saare digit barabar chaude
- **\`.in\`**: akshar \`#0f7a4a\`
- **\`.out\`**: akshar \`#52705c\`` }, html: `<main class="app">
  <section class="card">
    <small>Garden club</small>
    <strong>₹7,315</strong>
    <span>0000 0000 0000</span>
  </section>
  <h2>Last days</h2>
  <ul>
    <li>
      <span>Members</span>
      <b class="in">+₹2,400</b>
    </li>
    <li>
      <span>Soil</span>
      <b class="out">-₹1,080</b>
    </li>
    <li>
      <span>Mint, again</span>
      <b class="out">-₹90</b>
    </li>
  </ul>
</main>`, starter: `body {

}
.app {

}
.card {

}
.card strong {

}
.card span {

}
h2 {

}
ul {

}
li {

}
li b {

}
.in {

}
.out {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eef5ee;\\n  color: #16321f;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\n.card {\\n  display: grid;\\n  align-content: space-between;\\n  aspect-ratio: 1.6;\\n  padding: 24px;\\n  border-radius: 14px;\\n  background: linear-gradient(135deg, #1f7a46, #16321f);\\n  color: white;\\n  box-shadow: 0 18px 40px rgb(0 0 0 / 25%);\\n}\\n.card strong {\\n  font-size: 41px;\\n  line-height: 1;\\n}\\n.card span {\\n  letter-spacing: 0.16em;\\n}\\nh2 {\\n  margin: 6px 0 0;\\n  font-size: 18px;\\n}\\nul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 15px 2px;\\n  border-bottom: 1px solid #ffffff;\\n}\\nli b {\\n  font-variant-numeric: tabular-nums;\\n}\\n.in {\\n  color: #0f7a4a;\\n}\\n.out {\\n  color: #52705c;\\n}");', solution: `body {
  margin: 0;
  background: #eef5ee;
  color: #16321f;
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
.card {
  display: grid;
  align-content: space-between;
  aspect-ratio: 1.6;
  padding: 24px;
  border-radius: 14px;
  background: linear-gradient(135deg, #1f7a46, #16321f);
  color: white;
  box-shadow: 0 18px 40px rgb(0 0 0 / 25%);
}
.card strong {
  font-size: 41px;
  line-height: 1;
}
.card span {
  letter-spacing: 0.16em;
}
h2 {
  margin: 6px 0 0;
  font-size: 18px;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  padding: 15px 2px;
  border-bottom: 1px solid #ffffff;
}
li b {
  font-variant-numeric: tabular-nums;
}
.in {
  color: #0f7a4a;
}
.out {
  color: #52705c;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `align-content`, `aspect-ratio`, `border-radius`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `list-style`, `justify-content`, `border-bottom`, `font-variant-numeric`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `align-content`, `aspect-ratio`, `border-radius`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `list-style`, `justify-content`, `border-bottom`, `font-variant-numeric`' } } },
    { h: { en: 'Money: Wedding of Meera', hi: 'Paisa: Wedding of Meera' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fdf0f3\`, letters \`#4a1329\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`.card\`**: a grid, the content spread from top to bottom, shape \`1.6\` (width to height), \`24px\` air inside, corners \`34px\`, ground \`linear-gradient(135deg, #c2255c, #4a1329)\`, letters \`white\`, shadow \`0 18px 40px rgb(0 0 0 / 25%)\`
- **\`.card strong\`**: letters \`42px\` big, line height \`1\`
- **\`.card span\`**: distance between the letters \`0.16em\`
- **\`h2\`**: outer distance \`6px 0 0\`, letters \`18px\` big
- **\`ul\`**: no margin, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`16px 2px\` air inside, line below \`1px solid #ffffff\`
- **\`li b\`**: all digits equally wide
- **\`.in\`**: letters \`#0f7a4a\`
- **\`.out\`**: letters \`#8a5367\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fdf0f3\`, akshar \`#4a1329\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`.card\`**: ek grid, content upar se neeche tak phaila, shape \`1.6\` (chaudai aur oonchai), andar \`24px\` hawa, kone \`34px\`, zameen \`linear-gradient(135deg, #c2255c, #4a1329)\`, akshar \`white\`, shadow \`0 18px 40px rgb(0 0 0 / 25%)\`
- **\`.card strong\`**: akshar \`42px\` bade, line height \`1\`
- **\`.card span\`**: aksharon ke beech \`0.16em\`
- **\`h2\`**: bahar \`6px 0 0\` doori, akshar \`18px\` bade
- **\`ul\`**: bina margin, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`16px 2px\` hawa, neeche line \`1px solid #ffffff\`
- **\`li b\`**: saare digit barabar chaude
- **\`.in\`**: akshar \`#0f7a4a\`
- **\`.out\`**: akshar \`#8a5367\`` }, html: `<main class="app">
  <section class="card">
    <small>Wedding of Meera</small>
    <strong>₹1,12,000</strong>
    <span>0000 0000 0000</span>
  </section>
  <h2>Last days</h2>
  <ul>
    <li>
      <span>Aunt Rita</span>
      <b class="in">+₹5,000</b>
    </li>
    <li>
      <span>Flowers</span>
      <b class="out">-₹18,000</b>
    </li>
    <li>
      <span>More flowers</span>
      <b class="out">-₹9,000</b>
    </li>
  </ul>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #fdf0f3;\\n  color: #4a1329;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\n.card {\\n  display: grid;\\n  align-content: space-between;\\n  aspect-ratio: 1.6;\\n  padding: 24px;\\n  border-radius: 34px;\\n  background: linear-gradient(135deg, #c2255c, #4a1329);\\n  color: white;\\n  box-shadow: 0 18px 40px rgb(0 0 0 / 25%);\\n}\\n.card strong {\\n  font-size: 42px;\\n  line-height: 1;\\n}\\n.card span {\\n  letter-spacing: 0.16em;\\n}\\nh2 {\\n  margin: 6px 0 0;\\n  font-size: 18px;\\n}\\nul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 16px 2px;\\n  border-bottom: 1px solid #ffffff;\\n}\\nli b {\\n  font-variant-numeric: tabular-nums;\\n}\\n.in {\\n  color: #0f7a4a;\\n}\\n.out {\\n  color: #8a5367;\\n}");`, solution: `body {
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
.card {
  display: grid;
  align-content: space-between;
  aspect-ratio: 1.6;
  padding: 24px;
  border-radius: 34px;
  background: linear-gradient(135deg, #c2255c, #4a1329);
  color: white;
  box-shadow: 0 18px 40px rgb(0 0 0 / 25%);
}
.card strong {
  font-size: 42px;
  line-height: 1;
}
.card span {
  letter-spacing: 0.16em;
}
h2 {
  margin: 6px 0 0;
  font-size: 18px;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  padding: 16px 2px;
  border-bottom: 1px solid #ffffff;
}
li b {
  font-variant-numeric: tabular-nums;
}
.in {
  color: #0f7a4a;
}
.out {
  color: #8a5367;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `align-content`, `aspect-ratio`, `border-radius`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `list-style`, `justify-content`, `border-bottom`, `font-variant-numeric`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `align-content`, `aspect-ratio`, `border-radius`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `list-style`, `justify-content`, `border-bottom`, `font-variant-numeric`' } } },
    { h: { en: 'Money: Do not touch', hi: 'Paisa: Do not touch' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0e1016\`, letters \`#f2f3f7\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`.card\`**: a grid, the content spread from top to bottom, shape \`1.6\` (width to height), \`24px\` air inside, corners \`8px\`, ground \`linear-gradient(135deg, #ffb545, #f2f3f7)\`, letters \`#201503\`, shadow \`0 18px 40px rgb(0 0 0 / 25%)\`
- **\`.card strong\`**: letters \`43px\` big, line height \`1\`
- **\`.card span\`**: distance between the letters \`0.16em\`
- **\`h2\`**: outer distance \`6px 0 0\`, letters \`18px\` big
- **\`ul\`**: no margin, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`17px 2px\` air inside, line below \`1px solid #1a1d27\`
- **\`li b\`**: all digits equally wide
- **\`.in\`**: letters \`#5fe0a6\`
- **\`.out\`**: letters \`#a0a6b8\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0e1016\`, akshar \`#f2f3f7\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`.card\`**: ek grid, content upar se neeche tak phaila, shape \`1.6\` (chaudai aur oonchai), andar \`24px\` hawa, kone \`8px\`, zameen \`linear-gradient(135deg, #ffb545, #f2f3f7)\`, akshar \`#201503\`, shadow \`0 18px 40px rgb(0 0 0 / 25%)\`
- **\`.card strong\`**: akshar \`43px\` bade, line height \`1\`
- **\`.card span\`**: aksharon ke beech \`0.16em\`
- **\`h2\`**: bahar \`6px 0 0\` doori, akshar \`18px\` bade
- **\`ul\`**: bina margin, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`17px 2px\` hawa, neeche line \`1px solid #1a1d27\`
- **\`li b\`**: saare digit barabar chaude
- **\`.in\`**: akshar \`#5fe0a6\`
- **\`.out\`**: akshar \`#a0a6b8\`` }, html: `<main class="app">
  <section class="card">
    <small>Do not touch</small>
    <strong>₹3,004</strong>
    <span>0000 0000 0000</span>
  </section>
  <h2>Last days</h2>
  <ul>
    <li>
      <span>Pizza</span>
      <b class="out">-₹420</b>
    </li>
    <li>
      <span>Found in a coat</span>
      <b class="in">+₹200</b>
    </li>
    <li>
      <span>Pizza</span>
      <b class="out">-₹420</b>
    </li>
  </ul>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #0e1016;\\n  color: #f2f3f7;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\n.card {\\n  display: grid;\\n  align-content: space-between;\\n  aspect-ratio: 1.6;\\n  padding: 24px;\\n  border-radius: 8px;\\n  background: linear-gradient(135deg, #ffb545, #f2f3f7);\\n  color: #201503;\\n  box-shadow: 0 18px 40px rgb(0 0 0 / 25%);\\n}\\n.card strong {\\n  font-size: 43px;\\n  line-height: 1;\\n}\\n.card span {\\n  letter-spacing: 0.16em;\\n}\\nh2 {\\n  margin: 6px 0 0;\\n  font-size: 18px;\\n}\\nul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 17px 2px;\\n  border-bottom: 1px solid #1a1d27;\\n}\\nli b {\\n  font-variant-numeric: tabular-nums;\\n}\\n.in {\\n  color: #5fe0a6;\\n}\\n.out {\\n  color: #a0a6b8;\\n}");', solution: `body {
  margin: 0;
  background: #0e1016;
  color: #f2f3f7;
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
.card {
  display: grid;
  align-content: space-between;
  aspect-ratio: 1.6;
  padding: 24px;
  border-radius: 8px;
  background: linear-gradient(135deg, #ffb545, #f2f3f7);
  color: #201503;
  box-shadow: 0 18px 40px rgb(0 0 0 / 25%);
}
.card strong {
  font-size: 43px;
  line-height: 1;
}
.card span {
  letter-spacing: 0.16em;
}
h2 {
  margin: 6px 0 0;
  font-size: 18px;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  padding: 17px 2px;
  border-bottom: 1px solid #1a1d27;
}
li b {
  font-variant-numeric: tabular-nums;
}
.in {
  color: #5fe0a6;
}
.out {
  color: #a0a6b8;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `align-content`, `aspect-ratio`, `border-radius`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `list-style`, `justify-content`, `border-bottom`, `font-variant-numeric`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `align-content`, `aspect-ratio`, `border-radius`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `list-style`, `justify-content`, `border-bottom`, `font-variant-numeric`' } } },
    { h: { en: 'Money: Band van', hi: 'Paisa: Band van' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0c1a1a\`, letters \`#e6f5f2\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`.card\`**: a grid, the content spread from top to bottom, shape \`1.6\` (width to height), \`24px\` air inside, corners \`22px\`, ground \`linear-gradient(135deg, #4fd1b8, #e6f5f2)\`, letters \`#04201b\`, shadow \`0 18px 40px rgb(0 0 0 / 25%)\`
- **\`.card strong\`**: letters \`44px\` big, line height \`1\`
- **\`.card span\`**: distance between the letters \`0.16em\`
- **\`h2\`**: outer distance \`6px 0 0\`, letters \`18px\` big
- **\`ul\`**: no margin, no padding, no points
- **\`li\`**: its children side by side, the first at the very left, the last at the very right, \`18px 2px\` air inside, line below \`1px solid #152a2a\`
- **\`li b\`**: all digits equally wide
- **\`.in\`**: letters \`#5fe0a6\`
- **\`.out\`**: letters \`#94b5af\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0c1a1a\`, akshar \`#e6f5f2\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`.card\`**: ek grid, content upar se neeche tak phaila, shape \`1.6\` (chaudai aur oonchai), andar \`24px\` hawa, kone \`22px\`, zameen \`linear-gradient(135deg, #4fd1b8, #e6f5f2)\`, akshar \`#04201b\`, shadow \`0 18px 40px rgb(0 0 0 / 25%)\`
- **\`.card strong\`**: akshar \`44px\` bade, line height \`1\`
- **\`.card span\`**: aksharon ke beech \`0.16em\`
- **\`h2\`**: bahar \`6px 0 0\` doori, akshar \`18px\` bade
- **\`ul\`**: bina margin, bina padding, bina points
- **\`li\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, andar \`18px 2px\` hawa, neeche line \`1px solid #152a2a\`
- **\`li b\`**: saare digit barabar chaude
- **\`.in\`**: akshar \`#5fe0a6\`
- **\`.out\`**: akshar \`#94b5af\`` }, html: `<main class="app">
  <section class="card">
    <small>Band van</small>
    <strong>₹22,750</strong>
    <span>0000 0000 0000</span>
  </section>
  <h2>Last days</h2>
  <ul>
    <li>
      <span>Red Room</span>
      <b class="in">+₹12,000</b>
    </li>
    <li>
      <span>Diesel</span>
      <b class="out">-₹3,300</b>
    </li>
    <li>
      <span>New string</span>
      <b class="out">-₹85</b>
    </li>
  </ul>
</main>`, starter: `body {

}
.app {

}
.card {

}
.card strong {

}
.card span {

}
h2 {

}
ul {

}
li {

}
li b {

}
.in {

}
.out {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #0c1a1a;\\n  color: #e6f5f2;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\n.card {\\n  display: grid;\\n  align-content: space-between;\\n  aspect-ratio: 1.6;\\n  padding: 24px;\\n  border-radius: 22px;\\n  background: linear-gradient(135deg, #4fd1b8, #e6f5f2);\\n  color: #04201b;\\n  box-shadow: 0 18px 40px rgb(0 0 0 / 25%);\\n}\\n.card strong {\\n  font-size: 44px;\\n  line-height: 1;\\n}\\n.card span {\\n  letter-spacing: 0.16em;\\n}\\nh2 {\\n  margin: 6px 0 0;\\n  font-size: 18px;\\n}\\nul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: flex;\\n  justify-content: space-between;\\n  padding: 18px 2px;\\n  border-bottom: 1px solid #152a2a;\\n}\\nli b {\\n  font-variant-numeric: tabular-nums;\\n}\\n.in {\\n  color: #5fe0a6;\\n}\\n.out {\\n  color: #94b5af;\\n}");', solution: `body {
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
.card {
  display: grid;
  align-content: space-between;
  aspect-ratio: 1.6;
  padding: 24px;
  border-radius: 22px;
  background: linear-gradient(135deg, #4fd1b8, #e6f5f2);
  color: #04201b;
  box-shadow: 0 18px 40px rgb(0 0 0 / 25%);
}
.card strong {
  font-size: 44px;
  line-height: 1;
}
.card span {
  letter-spacing: 0.16em;
}
h2 {
  margin: 6px 0 0;
  font-size: 18px;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  justify-content: space-between;
  padding: 18px 2px;
  border-bottom: 1px solid #152a2a;
}
li b {
  font-variant-numeric: tabular-nums;
}
.in {
  color: #5fe0a6;
}
.out {
  color: #94b5af;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `align-content`, `aspect-ratio`, `border-radius`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `list-style`, `justify-content`, `border-bottom`, `font-variant-numeric`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `align-content`, `aspect-ratio`, `border-radius`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `list-style`, `justify-content`, `border-bottom`, `font-variant-numeric`' } } },
  ],
};
