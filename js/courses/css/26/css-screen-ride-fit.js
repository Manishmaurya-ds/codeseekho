export default {
  id: 'css-screen-ride-fit',
  title: { en: 'App screens: ride and move', hi: 'App screens: Safar aur Move' },
  blocks: [
    { en: 'Screens of phone apps. Each one is a column (`.app`) with the same air between everything. Five apps for each kind: other colours, other corners, other letters, and the same skeleton underneath.', hi: 'Phone apps ki screens. Har ek column (`.app`) hai, sabke beech barabar hawa. Har kind ki paanch apps: alag rang, alag kone, alag akshar, neeche wahi dhaancha.' },
    { h: { en: 'Ride: Old post office', hi: 'Safar: Old post office' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f5f6fa\`, letters \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`.app\`**: no padding, \`0\` between them
- **\`.map\`**: the reference for what lies on it, flex \`1\`, at least \`300px\` high, ground \`linear-gradient(35deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(120deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #f5f6fa\`
- **\`.map i\`**: lies freely on its parent, \`22%\` from the left, \`24%\` from the top, \`26px\` wide, \`26px\` high, border \`6px solid #4338ca\`, round as a circle, ground \`white\`, padding and border count into the width
- **\`.map i:last-child\`**: \`70%\` from the left, \`62%\` from the top, border colour \`#171b2e\`, corners \`6px\`
- **\`section\`**: \`26px 24px 30px\` air inside, corners \`28px 28px 0 0\`, ground \`#ffffff\`, shadow \`0 -14px 40px rgb(0 0 0 / 16%)\`
- **\`h1\`**: no margin, letters \`30px\` big
- **\`dl\`**: a grid, columns \`auto 1fr\`, \`8px 18px\` between them, outer distance \`16px 0 22px\`
- **\`dt\`**: letters \`#5e6680\`
- **\`dd\`**: no margin, weight \`600\`
- **\`section button\`**: \`100%\` wide, \`17px\` air inside, no border, corners \`22px\`, ground \`#4338ca\`, letters \`#ffffff\`, font \`700 17px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f5f6fa\`, akshar \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: bina padding, beech mein \`0\`
- **\`.map\`**: uske upar wali cheezon ka sandarbh, flex \`1\`, kam se kam \`300px\` ooncha, zameen \`linear-gradient(35deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(120deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #f5f6fa\`
- **\`.map i\`**: parent par aazaad, left se \`22%\`, upar se \`24%\`, \`26px\` chauda, \`26px\` ooncha, border \`6px solid #4338ca\`, gol, circle jaisa, zameen \`white\`, padding aur border chaudai mein gine
- **\`.map i:last-child\`**: left se \`70%\`, upar se \`62%\`, border ka rang \`#171b2e\`, kone \`6px\`
- **\`section\`**: andar \`26px 24px 30px\` hawa, kone \`28px 28px 0 0\`, zameen \`#ffffff\`, shadow \`0 -14px 40px rgb(0 0 0 / 16%)\`
- **\`h1\`**: bina margin, akshar \`30px\` bade
- **\`dl\`**: ek grid, column \`auto 1fr\`, beech mein \`8px 18px\`, bahar \`16px 0 22px\` doori
- **\`dt\`**: akshar \`#5e6680\`
- **\`dd\`**: bina margin, motai \`600\`
- **\`section button\`**: \`100%\` chauda, andar \`17px\` hawa, bina border, kone \`22px\`, zameen \`#4338ca\`, akshar \`#ffffff\`, font \`700 17px system-ui\`` }, html: `<main class="app">
  <div class="map">
    <i>
    </i>
    <i>
    </i>
  </div>
  <section>
    <h1>12 minutes</h1>
    <dl>
      <dt>From</dt>
      <dd>Old post office</dd>
      <dt>To</dt>
      <dd>Red Room</dd>
    </dl>
    <button>Book for ₹90</button>
  </section>
</main>`, starter: `body {

}
.app {

}
.app {

}
.map {

}
.map i {

}
.map i:last-child {

}
section {

}
h1 {

}
dl {

}
dt {

}
dd {

}
section button {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #f5f6fa;\\n  color: #171b2e;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  padding: 0;\\n  gap: 0;\\n}\\n.map {\\n  position: relative;\\n  flex: 1;\\n  min-height: 300px;\\n  background: linear-gradient(35deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(120deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #f5f6fa;\\n}\\n.map i {\\n  position: absolute;\\n  left: 22%;\\n  top: 24%;\\n  width: 26px;\\n  height: 26px;\\n  border: 6px solid #4338ca;\\n  border-radius: 50%;\\n  background: white;\\n  box-sizing: border-box;\\n}\\n.map i:last-child {\\n  left: 70%;\\n  top: 62%;\\n  border-color: #171b2e;\\n  border-radius: 6px;\\n}\\nsection {\\n  padding: 26px 24px 30px;\\n  border-radius: 28px 28px 0 0;\\n  background: #ffffff;\\n  box-shadow: 0 -14px 40px rgb(0 0 0 / 16%);\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 30px;\\n}\\ndl {\\n  display: grid;\\n  grid-template-columns: auto 1fr;\\n  gap: 8px 18px;\\n  margin: 16px 0 22px;\\n}\\ndt {\\n  color: #5e6680;\\n}\\ndd {\\n  margin: 0;\\n  font-weight: 600;\\n}\\nsection button {\\n  width: 100%;\\n  padding: 17px;\\n  border: 0;\\n  border-radius: 22px;\\n  background: #4338ca;\\n  color: #ffffff;\\n  font: 700 17px system-ui;\\n}");', solution: `body {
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
.app {
  padding: 0;
  gap: 0;
}
.map {
  position: relative;
  flex: 1;
  min-height: 300px;
  background: linear-gradient(35deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(120deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #f5f6fa;
}
.map i {
  position: absolute;
  left: 22%;
  top: 24%;
  width: 26px;
  height: 26px;
  border: 6px solid #4338ca;
  border-radius: 50%;
  background: white;
  box-sizing: border-box;
}
.map i:last-child {
  left: 70%;
  top: 62%;
  border-color: #171b2e;
  border-radius: 6px;
}
section {
  padding: 26px 24px 30px;
  border-radius: 28px 28px 0 0;
  background: #ffffff;
  box-shadow: 0 -14px 40px rgb(0 0 0 / 16%);
}
h1 {
  margin: 0;
  font-size: 30px;
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 18px;
  margin: 16px 0 22px;
}
dt {
  color: #5e6680;
}
dd {
  margin: 0;
  font-weight: 600;
}
section button {
  width: 100%;
  padding: 17px;
  border: 0;
  border-radius: 22px;
  background: #4338ca;
  color: #ffffff;
  font: 700 17px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `flex`, `left`, `top`, `width`, `height`, `border`, `border-radius`, `border-color`, `box-shadow`, `font-size`, `grid-template-columns`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `flex`, `left`, `top`, `width`, `height`, `border`, `border-radius`, `border-color`, `box-shadow`, `font-size`, `grid-template-columns`, `font-weight`' } } },
    { h: { en: 'Ride: Lake Road 7', hi: 'Safar: Lake Road 7' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef5ee\`, letters \`#16321f\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`.app\`**: no padding, \`0\` between them
- **\`.map\`**: the reference for what lies on it, flex \`1\`, at least \`300px\` high, ground \`linear-gradient(60deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(150deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #eef5ee\`
- **\`.map i\`**: lies freely on its parent, \`26%\` from the left, \`27%\` from the top, \`26px\` wide, \`26px\` high, border \`6px solid #1f7a46\`, round as a circle, ground \`white\`, padding and border count into the width
- **\`.map i:last-child\`**: \`67%\` from the left, \`60%\` from the top, border colour \`#16321f\`, corners \`6px\`
- **\`section\`**: \`26px 24px 30px\` air inside, corners \`16px 16px 0 0\`, ground \`#ffffff\`, shadow \`0 -14px 40px rgb(0 0 0 / 16%)\`
- **\`h1\`**: no margin, letters \`31px\` big
- **\`dl\`**: a grid, columns \`auto 1fr\`, \`8px 18px\` between them, outer distance \`16px 0 22px\`
- **\`dt\`**: letters \`#52705c\`
- **\`dd\`**: no margin, weight \`600\`
- **\`section button\`**: \`100%\` wide, \`17px\` air inside, no border, corners \`10px\`, ground \`#1f7a46\`, letters \`#ffffff\`, font \`700 17px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef5ee\`, akshar \`#16321f\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: bina padding, beech mein \`0\`
- **\`.map\`**: uske upar wali cheezon ka sandarbh, flex \`1\`, kam se kam \`300px\` ooncha, zameen \`linear-gradient(60deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(150deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #eef5ee\`
- **\`.map i\`**: parent par aazaad, left se \`26%\`, upar se \`27%\`, \`26px\` chauda, \`26px\` ooncha, border \`6px solid #1f7a46\`, gol, circle jaisa, zameen \`white\`, padding aur border chaudai mein gine
- **\`.map i:last-child\`**: left se \`67%\`, upar se \`60%\`, border ka rang \`#16321f\`, kone \`6px\`
- **\`section\`**: andar \`26px 24px 30px\` hawa, kone \`16px 16px 0 0\`, zameen \`#ffffff\`, shadow \`0 -14px 40px rgb(0 0 0 / 16%)\`
- **\`h1\`**: bina margin, akshar \`31px\` bade
- **\`dl\`**: ek grid, column \`auto 1fr\`, beech mein \`8px 18px\`, bahar \`16px 0 22px\` doori
- **\`dt\`**: akshar \`#52705c\`
- **\`dd\`**: bina margin, motai \`600\`
- **\`section button\`**: \`100%\` chauda, andar \`17px\` hawa, bina border, kone \`10px\`, zameen \`#1f7a46\`, akshar \`#ffffff\`, font \`700 17px system-ui\`` }, html: `<main class="app">
  <div class="map">
    <i>
    </i>
    <i>
    </i>
  </div>
  <section>
    <h1>25 minutes, uphill</h1>
    <dl>
      <dt>From</dt>
      <dd>Lake Road 7</dd>
      <dt>To</dt>
      <dd>The garden</dd>
    </dl>
    <button>Book for ₹60</button>
  </section>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #eef5ee;\\n  color: #16321f;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  padding: 0;\\n  gap: 0;\\n}\\n.map {\\n  position: relative;\\n  flex: 1;\\n  min-height: 300px;\\n  background: linear-gradient(60deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(150deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #eef5ee;\\n}\\n.map i {\\n  position: absolute;\\n  left: 26%;\\n  top: 27%;\\n  width: 26px;\\n  height: 26px;\\n  border: 6px solid #1f7a46;\\n  border-radius: 50%;\\n  background: white;\\n  box-sizing: border-box;\\n}\\n.map i:last-child {\\n  left: 67%;\\n  top: 60%;\\n  border-color: #16321f;\\n  border-radius: 6px;\\n}\\nsection {\\n  padding: 26px 24px 30px;\\n  border-radius: 16px 16px 0 0;\\n  background: #ffffff;\\n  box-shadow: 0 -14px 40px rgb(0 0 0 / 16%);\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 31px;\\n}\\ndl {\\n  display: grid;\\n  grid-template-columns: auto 1fr;\\n  gap: 8px 18px;\\n  margin: 16px 0 22px;\\n}\\ndt {\\n  color: #52705c;\\n}\\ndd {\\n  margin: 0;\\n  font-weight: 600;\\n}\\nsection button {\\n  width: 100%;\\n  padding: 17px;\\n  border: 0;\\n  border-radius: 10px;\\n  background: #1f7a46;\\n  color: #ffffff;\\n  font: 700 17px system-ui;\\n}");', solution: `body {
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
.app {
  padding: 0;
  gap: 0;
}
.map {
  position: relative;
  flex: 1;
  min-height: 300px;
  background: linear-gradient(60deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(150deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #eef5ee;
}
.map i {
  position: absolute;
  left: 26%;
  top: 27%;
  width: 26px;
  height: 26px;
  border: 6px solid #1f7a46;
  border-radius: 50%;
  background: white;
  box-sizing: border-box;
}
.map i:last-child {
  left: 67%;
  top: 60%;
  border-color: #16321f;
  border-radius: 6px;
}
section {
  padding: 26px 24px 30px;
  border-radius: 16px 16px 0 0;
  background: #ffffff;
  box-shadow: 0 -14px 40px rgb(0 0 0 / 16%);
}
h1 {
  margin: 0;
  font-size: 31px;
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 18px;
  margin: 16px 0 22px;
}
dt {
  color: #52705c;
}
dd {
  margin: 0;
  font-weight: 600;
}
section button {
  width: 100%;
  padding: 17px;
  border: 0;
  border-radius: 10px;
  background: #1f7a46;
  color: #ffffff;
  font: 700 17px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `flex`, `left`, `top`, `width`, `height`, `border`, `border-radius`, `border-color`, `box-shadow`, `font-size`, `grid-template-columns`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `flex`, `left`, `top`, `width`, `height`, `border`, `border-radius`, `border-color`, `box-shadow`, `font-size`, `grid-template-columns`, `font-weight`' } } },
    { h: { en: 'Ride: Ferry pier', hi: 'Safar: Ferry pier' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#ebf4ff\`, letters \`#10294d\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`.app\`**: no padding, \`0\` between them
- **\`.map\`**: the reference for what lies on it, flex \`1\`, at least \`300px\` high, ground \`linear-gradient(20deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(110deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #ebf4ff\`
- **\`.map i\`**: lies freely on its parent, \`30%\` from the left, \`30%\` from the top, \`26px\` wide, \`26px\` high, border \`6px solid #1c64d1\`, round as a circle, ground \`white\`, padding and border count into the width
- **\`.map i:last-child\`**: \`64%\` from the left, \`58%\` from the top, border colour \`#10294d\`, corners \`6px\`
- **\`section\`**: \`26px 24px 30px\` air inside, corners \`36px 36px 0 0\`, ground \`#ffffff\`, shadow \`0 -14px 40px rgb(0 0 0 / 16%)\`
- **\`h1\`**: no margin, letters \`32px\` big
- **\`dl\`**: a grid, columns \`auto 1fr\`, \`8px 18px\` between them, outer distance \`16px 0 22px\`
- **\`dt\`**: letters \`#526a8a\`
- **\`dd\`**: no margin, weight \`600\`
- **\`section button\`**: \`100%\` wide, \`17px\` air inside, no border, corners \`30px\`, ground \`#1c64d1\`, letters \`#ffffff\`, font \`700 17px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#ebf4ff\`, akshar \`#10294d\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: bina padding, beech mein \`0\`
- **\`.map\`**: uske upar wali cheezon ka sandarbh, flex \`1\`, kam se kam \`300px\` ooncha, zameen \`linear-gradient(20deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(110deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #ebf4ff\`
- **\`.map i\`**: parent par aazaad, left se \`30%\`, upar se \`30%\`, \`26px\` chauda, \`26px\` ooncha, border \`6px solid #1c64d1\`, gol, circle jaisa, zameen \`white\`, padding aur border chaudai mein gine
- **\`.map i:last-child\`**: left se \`64%\`, upar se \`58%\`, border ka rang \`#10294d\`, kone \`6px\`
- **\`section\`**: andar \`26px 24px 30px\` hawa, kone \`36px 36px 0 0\`, zameen \`#ffffff\`, shadow \`0 -14px 40px rgb(0 0 0 / 16%)\`
- **\`h1\`**: bina margin, akshar \`32px\` bade
- **\`dl\`**: ek grid, column \`auto 1fr\`, beech mein \`8px 18px\`, bahar \`16px 0 22px\` doori
- **\`dt\`**: akshar \`#526a8a\`
- **\`dd\`**: bina margin, motai \`600\`
- **\`section button\`**: \`100%\` chauda, andar \`17px\` hawa, bina border, kone \`30px\`, zameen \`#1c64d1\`, akshar \`#ffffff\`, font \`700 17px system-ui\`` }, html: `<main class="app">
  <div class="map">
    <i>
    </i>
    <i>
    </i>
  </div>
  <section>
    <h1>40 minutes by boat</h1>
    <dl>
      <dt>From</dt>
      <dd>Ferry pier</dd>
      <dt>To</dt>
      <dd>House Tidewater</dd>
    </dl>
    <button>Book for ₹250</button>
  </section>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #ebf4ff;\\n  color: #10294d;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  padding: 0;\\n  gap: 0;\\n}\\n.map {\\n  position: relative;\\n  flex: 1;\\n  min-height: 300px;\\n  background: linear-gradient(20deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(110deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #ebf4ff;\\n}\\n.map i {\\n  position: absolute;\\n  left: 30%;\\n  top: 30%;\\n  width: 26px;\\n  height: 26px;\\n  border: 6px solid #1c64d1;\\n  border-radius: 50%;\\n  background: white;\\n  box-sizing: border-box;\\n}\\n.map i:last-child {\\n  left: 64%;\\n  top: 58%;\\n  border-color: #10294d;\\n  border-radius: 6px;\\n}\\nsection {\\n  padding: 26px 24px 30px;\\n  border-radius: 36px 36px 0 0;\\n  background: #ffffff;\\n  box-shadow: 0 -14px 40px rgb(0 0 0 / 16%);\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 32px;\\n}\\ndl {\\n  display: grid;\\n  grid-template-columns: auto 1fr;\\n  gap: 8px 18px;\\n  margin: 16px 0 22px;\\n}\\ndt {\\n  color: #526a8a;\\n}\\ndd {\\n  margin: 0;\\n  font-weight: 600;\\n}\\nsection button {\\n  width: 100%;\\n  padding: 17px;\\n  border: 0;\\n  border-radius: 30px;\\n  background: #1c64d1;\\n  color: #ffffff;\\n  font: 700 17px system-ui;\\n}");`, solution: `body {
  margin: 0;
  background: #ebf4ff;
  color: #10294d;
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
.app {
  padding: 0;
  gap: 0;
}
.map {
  position: relative;
  flex: 1;
  min-height: 300px;
  background: linear-gradient(20deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(110deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #ebf4ff;
}
.map i {
  position: absolute;
  left: 30%;
  top: 30%;
  width: 26px;
  height: 26px;
  border: 6px solid #1c64d1;
  border-radius: 50%;
  background: white;
  box-sizing: border-box;
}
.map i:last-child {
  left: 64%;
  top: 58%;
  border-color: #10294d;
  border-radius: 6px;
}
section {
  padding: 26px 24px 30px;
  border-radius: 36px 36px 0 0;
  background: #ffffff;
  box-shadow: 0 -14px 40px rgb(0 0 0 / 16%);
}
h1 {
  margin: 0;
  font-size: 32px;
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 18px;
  margin: 16px 0 22px;
}
dt {
  color: #526a8a;
}
dd {
  margin: 0;
  font-weight: 600;
}
section button {
  width: 100%;
  padding: 17px;
  border: 0;
  border-radius: 30px;
  background: #1c64d1;
  color: #ffffff;
  font: 700 17px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `flex`, `left`, `top`, `width`, `height`, `border`, `border-radius`, `border-color`, `box-shadow`, `font-size`, `grid-template-columns`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `flex`, `left`, `top`, `width`, `height`, `border`, `border-radius`, `border-color`, `box-shadow`, `font-size`, `grid-template-columns`, `font-weight`' } } },
    { h: { en: 'Ride: Station', hi: 'Safar: Station' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eeeeec\`, letters \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`.app\`**: no padding, \`0\` between them
- **\`.map\`**: the reference for what lies on it, flex \`1\`, at least \`300px\` high, ground \`linear-gradient(75deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(165deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #eeeeec\`
- **\`.map i\`**: lies freely on its parent, \`34%\` from the left, \`33%\` from the top, \`26px\` wide, \`26px\` high, border \`6px solid #d0381f\`, round as a circle, ground \`white\`, padding and border count into the width
- **\`.map i:last-child\`**: \`61%\` from the left, \`56%\` from the top, border colour \`#222220\`, corners \`6px\`
- **\`section\`**: \`26px 24px 30px\` air inside, corners \`10px 10px 0 0\`, ground \`#ffffff\`, shadow \`0 -14px 40px rgb(0 0 0 / 16%)\`
- **\`h1\`**: no margin, letters \`33px\` big
- **\`dl\`**: a grid, columns \`auto 1fr\`, \`8px 18px\` between them, outer distance \`16px 0 22px\`
- **\`dt\`**: letters \`#66665f\`
- **\`dd\`**: no margin, weight \`600\`
- **\`section button\`**: \`100%\` wide, \`17px\` air inside, no border, corners \`4px\`, ground \`#d0381f\`, letters \`#ffffff\`, font \`700 17px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eeeeec\`, akshar \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: bina padding, beech mein \`0\`
- **\`.map\`**: uske upar wali cheezon ka sandarbh, flex \`1\`, kam se kam \`300px\` ooncha, zameen \`linear-gradient(75deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(165deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #eeeeec\`
- **\`.map i\`**: parent par aazaad, left se \`34%\`, upar se \`33%\`, \`26px\` chauda, \`26px\` ooncha, border \`6px solid #d0381f\`, gol, circle jaisa, zameen \`white\`, padding aur border chaudai mein gine
- **\`.map i:last-child\`**: left se \`61%\`, upar se \`56%\`, border ka rang \`#222220\`, kone \`6px\`
- **\`section\`**: andar \`26px 24px 30px\` hawa, kone \`10px 10px 0 0\`, zameen \`#ffffff\`, shadow \`0 -14px 40px rgb(0 0 0 / 16%)\`
- **\`h1\`**: bina margin, akshar \`33px\` bade
- **\`dl\`**: ek grid, column \`auto 1fr\`, beech mein \`8px 18px\`, bahar \`16px 0 22px\` doori
- **\`dt\`**: akshar \`#66665f\`
- **\`dd\`**: bina margin, motai \`600\`
- **\`section button\`**: \`100%\` chauda, andar \`17px\` hawa, bina border, kone \`4px\`, zameen \`#d0381f\`, akshar \`#ffffff\`, font \`700 17px system-ui\`` }, html: `<main class="app">
  <div class="map">
    <i>
    </i>
    <i>
    </i>
  </div>
  <section>
    <h1>18 minutes</h1>
    <dl>
      <dt>From</dt>
      <dd>Station</dd>
      <dt>To</dt>
      <dd>Home, finally</dd>
    </dl>
    <button>Book for ₹140</button>
  </section>
</main>`, starter: `body {

}
.app {

}
.app {

}
.map {

}
.map i {

}
.map i:last-child {

}
section {

}
h1 {

}
dl {

}
dt {

}
dd {

}
section button {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eeeeec;\\n  color: #222220;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  padding: 0;\\n  gap: 0;\\n}\\n.map {\\n  position: relative;\\n  flex: 1;\\n  min-height: 300px;\\n  background: linear-gradient(75deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(165deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #eeeeec;\\n}\\n.map i {\\n  position: absolute;\\n  left: 34%;\\n  top: 33%;\\n  width: 26px;\\n  height: 26px;\\n  border: 6px solid #d0381f;\\n  border-radius: 50%;\\n  background: white;\\n  box-sizing: border-box;\\n}\\n.map i:last-child {\\n  left: 61%;\\n  top: 56%;\\n  border-color: #222220;\\n  border-radius: 6px;\\n}\\nsection {\\n  padding: 26px 24px 30px;\\n  border-radius: 10px 10px 0 0;\\n  background: #ffffff;\\n  box-shadow: 0 -14px 40px rgb(0 0 0 / 16%);\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 33px;\\n}\\ndl {\\n  display: grid;\\n  grid-template-columns: auto 1fr;\\n  gap: 8px 18px;\\n  margin: 16px 0 22px;\\n}\\ndt {\\n  color: #66665f;\\n}\\ndd {\\n  margin: 0;\\n  font-weight: 600;\\n}\\nsection button {\\n  width: 100%;\\n  padding: 17px;\\n  border: 0;\\n  border-radius: 4px;\\n  background: #d0381f;\\n  color: #ffffff;\\n  font: 700 17px system-ui;\\n}");', solution: `body {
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
.app {
  padding: 0;
  gap: 0;
}
.map {
  position: relative;
  flex: 1;
  min-height: 300px;
  background: linear-gradient(75deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(165deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #eeeeec;
}
.map i {
  position: absolute;
  left: 34%;
  top: 33%;
  width: 26px;
  height: 26px;
  border: 6px solid #d0381f;
  border-radius: 50%;
  background: white;
  box-sizing: border-box;
}
.map i:last-child {
  left: 61%;
  top: 56%;
  border-color: #222220;
  border-radius: 6px;
}
section {
  padding: 26px 24px 30px;
  border-radius: 10px 10px 0 0;
  background: #ffffff;
  box-shadow: 0 -14px 40px rgb(0 0 0 / 16%);
}
h1 {
  margin: 0;
  font-size: 33px;
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 18px;
  margin: 16px 0 22px;
}
dt {
  color: #66665f;
}
dd {
  margin: 0;
  font-weight: 600;
}
section button {
  width: 100%;
  padding: 17px;
  border: 0;
  border-radius: 4px;
  background: #d0381f;
  color: #ffffff;
  font: 700 17px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `flex`, `left`, `top`, `width`, `height`, `border`, `border-radius`, `border-color`, `box-shadow`, `font-size`, `grid-template-columns`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `flex`, `left`, `top`, `width`, `height`, `border`, `border-radius`, `border-color`, `box-shadow`, `font-size`, `grid-template-columns`, `font-weight`' } } },
    { h: { en: 'Ride: Red Market', hi: 'Safar: Red Market' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fff8dc\`, letters \`#332a05\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`.app\`**: no padding, \`0\` between them
- **\`.map\`**: the reference for what lies on it, flex \`1\`, at least \`300px\` high, ground \`linear-gradient(50deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(140deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #fff8dc\`
- **\`.map i\`**: lies freely on its parent, \`38%\` from the left, \`36%\` from the top, \`26px\` wide, \`26px\` high, border \`6px solid #f0b400\`, round as a circle, ground \`white\`, padding and border count into the width
- **\`.map i:last-child\`**: \`58%\` from the left, \`54%\` from the top, border colour \`#332a05\`, corners \`6px\`
- **\`section\`**: \`26px 24px 30px\` air inside, corners \`24px 24px 0 0\`, ground \`#ffffff\`, shadow \`0 -14px 40px rgb(0 0 0 / 16%)\`
- **\`h1\`**: no margin, letters \`34px\` big
- **\`dl\`**: a grid, columns \`auto 1fr\`, \`8px 18px\` between them, outer distance \`16px 0 22px\`
- **\`dt\`**: letters \`#75683a\`
- **\`dd\`**: no margin, weight \`600\`
- **\`section button\`**: \`100%\` wide, \`17px\` air inside, no border, corners \`18px\`, ground \`#f0b400\`, letters \`#2a2100\`, font \`700 17px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fff8dc\`, akshar \`#332a05\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: bina padding, beech mein \`0\`
- **\`.map\`**: uske upar wali cheezon ka sandarbh, flex \`1\`, kam se kam \`300px\` ooncha, zameen \`linear-gradient(50deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(140deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #fff8dc\`
- **\`.map i\`**: parent par aazaad, left se \`38%\`, upar se \`36%\`, \`26px\` chauda, \`26px\` ooncha, border \`6px solid #f0b400\`, gol, circle jaisa, zameen \`white\`, padding aur border chaudai mein gine
- **\`.map i:last-child\`**: left se \`58%\`, upar se \`54%\`, border ka rang \`#332a05\`, kone \`6px\`
- **\`section\`**: andar \`26px 24px 30px\` hawa, kone \`24px 24px 0 0\`, zameen \`#ffffff\`, shadow \`0 -14px 40px rgb(0 0 0 / 16%)\`
- **\`h1\`**: bina margin, akshar \`34px\` bade
- **\`dl\`**: ek grid, column \`auto 1fr\`, beech mein \`8px 18px\`, bahar \`16px 0 22px\` doori
- **\`dt\`**: akshar \`#75683a\`
- **\`dd\`**: bina margin, motai \`600\`
- **\`section button\`**: \`100%\` chauda, andar \`17px\` hawa, bina border, kone \`18px\`, zameen \`#f0b400\`, akshar \`#2a2100\`, font \`700 17px system-ui\`` }, html: `<main class="app">
  <div class="map">
    <i>
    </i>
    <i>
    </i>
  </div>
  <section>
    <h1>7 minutes, with baskets</h1>
    <dl>
      <dt>From</dt>
      <dd>Red Market</dd>
      <dt>To</dt>
      <dd>Kitchen Table</dd>
    </dl>
    <button>Book for ₹45</button>
  </section>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fff8dc;\\n  color: #332a05;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  padding: 0;\\n  gap: 0;\\n}\\n.map {\\n  position: relative;\\n  flex: 1;\\n  min-height: 300px;\\n  background: linear-gradient(50deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(140deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #fff8dc;\\n}\\n.map i {\\n  position: absolute;\\n  left: 38%;\\n  top: 36%;\\n  width: 26px;\\n  height: 26px;\\n  border: 6px solid #f0b400;\\n  border-radius: 50%;\\n  background: white;\\n  box-sizing: border-box;\\n}\\n.map i:last-child {\\n  left: 58%;\\n  top: 54%;\\n  border-color: #332a05;\\n  border-radius: 6px;\\n}\\nsection {\\n  padding: 26px 24px 30px;\\n  border-radius: 24px 24px 0 0;\\n  background: #ffffff;\\n  box-shadow: 0 -14px 40px rgb(0 0 0 / 16%);\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 34px;\\n}\\ndl {\\n  display: grid;\\n  grid-template-columns: auto 1fr;\\n  gap: 8px 18px;\\n  margin: 16px 0 22px;\\n}\\ndt {\\n  color: #75683a;\\n}\\ndd {\\n  margin: 0;\\n  font-weight: 600;\\n}\\nsection button {\\n  width: 100%;\\n  padding: 17px;\\n  border: 0;\\n  border-radius: 18px;\\n  background: #f0b400;\\n  color: #2a2100;\\n  font: 700 17px system-ui;\\n}");', solution: `body {
  margin: 0;
  background: #fff8dc;
  color: #332a05;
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
.app {
  padding: 0;
  gap: 0;
}
.map {
  position: relative;
  flex: 1;
  min-height: 300px;
  background: linear-gradient(50deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), linear-gradient(140deg, transparent 48.5%, #ffffff 48.5% 51.5%, transparent 51.5%), repeating-linear-gradient(90deg, rgb(128 128 128 / 14%) 0 2px, transparent 2px 60px), #fff8dc;
}
.map i {
  position: absolute;
  left: 38%;
  top: 36%;
  width: 26px;
  height: 26px;
  border: 6px solid #f0b400;
  border-radius: 50%;
  background: white;
  box-sizing: border-box;
}
.map i:last-child {
  left: 58%;
  top: 54%;
  border-color: #332a05;
  border-radius: 6px;
}
section {
  padding: 26px 24px 30px;
  border-radius: 24px 24px 0 0;
  background: #ffffff;
  box-shadow: 0 -14px 40px rgb(0 0 0 / 16%);
}
h1 {
  margin: 0;
  font-size: 34px;
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 18px;
  margin: 16px 0 22px;
}
dt {
  color: #75683a;
}
dd {
  margin: 0;
  font-weight: 600;
}
section button {
  width: 100%;
  padding: 17px;
  border: 0;
  border-radius: 18px;
  background: #f0b400;
  color: #2a2100;
  font: 700 17px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `flex`, `left`, `top`, `width`, `height`, `border`, `border-radius`, `border-color`, `box-shadow`, `font-size`, `grid-template-columns`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `flex`, `left`, `top`, `width`, `height`, `border`, `border-radius`, `border-color`, `box-shadow`, `font-size`, `grid-template-columns`, `font-weight`' } } },
    { h: { en: 'Move: Night Run', hi: 'Move: Night Run' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0e1016\`, letters \`#f2f3f7\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`28px\` big, line height \`1.15\`
- **\`.ring\`**: a grid, everything in the middle of its cell, both ways, \`align-self: center\`, \`210px\` wide, \`210px\` high, round as a circle, ground \`radial-gradient(#0e1016 60%, transparent 60.6%), conic-gradient(#ffb545 var(--v), #1a1d27 0)\`
- **\`.ring b\`**: letters \`44px\` big
- **\`ul\`**: a grid, three equal columns, \`10px\` between them, no margin, no padding, no points
- **\`li\`**: \`16px 8px\` air inside, corners \`22px\`, ground \`#1a1d27\`, text in the middle
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`li span\`**: letters \`#a0a6b8\`, letters \`14px\` big
- **\`.app > button\`**: pushed to the bottom (automatic margin), \`18px\` air inside, no border, corners \`22px\`, ground \`#ffb545\`, letters \`#201503\`, font \`800 19px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0e1016\`, akshar \`#f2f3f7\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`28px\` bade, line height \`1.15\`
- **\`.ring\`**: ek grid, sab apne cell ke beech, dono taraf se, \`align-self: center\`, \`210px\` chauda, \`210px\` ooncha, gol, circle jaisa, zameen \`radial-gradient(#0e1016 60%, transparent 60.6%), conic-gradient(#ffb545 var(--v), #1a1d27 0)\`
- **\`.ring b\`**: akshar \`44px\` bade
- **\`ul\`**: ek grid, teen barabar column, beech mein \`10px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`16px 8px\` hawa, kone \`22px\`, zameen \`#1a1d27\`, text beech mein
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`li span\`**: akshar \`#a0a6b8\`, akshar \`14px\` bade
- **\`.app > button\`**: neeche dhakela (automatic margin), andar \`18px\` hawa, bina border, kone \`22px\`, zameen \`#ffb545\`, akshar \`#201503\`, font \`800 19px system-ui\`` }, html: `<main class="app">
  <h1>Night Run</h1>
  <div class="ring" style="--v: 64%">
    <b>64%</b>
  </div>
  <ul>
    <li>
      <b>6.4</b>
      <span>km</span>
    </li>
    <li>
      <b>38</b>
      <span>min</span>
    </li>
    <li>
      <b>2</b>
      <span>hills</span>
    </li>
  </ul>
  <button>Start</button>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #0e1016;\\n  color: #f2f3f7;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 28px;\\n  line-height: 1.15;\\n}\\n.ring {\\n  display: grid;\\n  place-items: center;\\n  align-self: center;\\n  width: 210px;\\n  height: 210px;\\n  border-radius: 50%;\\n  background: radial-gradient(#0e1016 60%, transparent 60.6%), conic-gradient(#ffb545 var(--v), #1a1d27 0);\\n}\\n.ring b {\\n  font-size: 44px;\\n}\\nul {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 10px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 16px 8px;\\n  border-radius: 22px;\\n  background: #1a1d27;\\n  text-align: center;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nli span {\\n  color: #a0a6b8;\\n  font-size: 14px;\\n}\\n.app > button {\\n  margin-top: auto;\\n  padding: 18px;\\n  border: 0;\\n  border-radius: 22px;\\n  background: #ffb545;\\n  color: #201503;\\n  font: 800 19px system-ui;\\n}");', solution: `body {
  margin: 0;
  background: #0e1016;
  color: #f2f3f7;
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
  line-height: 1.15;
}
.ring {
  display: grid;
  place-items: center;
  align-self: center;
  width: 210px;
  height: 210px;
  border-radius: 50%;
  background: radial-gradient(#0e1016 60%, transparent 60.6%), conic-gradient(#ffb545 var(--v), #1a1d27 0);
}
.ring b {
  font-size: 44px;
}
ul {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 16px 8px;
  border-radius: 22px;
  background: #1a1d27;
  text-align: center;
}
li b {
  display: block;
  font-size: 22px;
}
li span {
  color: #a0a6b8;
  font-size: 14px;
}
.app > button {
  margin-top: auto;
  padding: 18px;
  border: 0;
  border-radius: 22px;
  background: #ffb545;
  color: #201503;
  font: 800 19px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `line-height`, `place-items`, `align-self`, `width`, `height`, `border-radius`, `grid-template-columns`, `list-style`, `text-align`, `margin-top`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `line-height`, `place-items`, `align-self`, `width`, `height`, `border-radius`, `grid-template-columns`, `list-style`, `text-align`, `margin-top`, `border`' } } },
    { h: { en: 'Move: Swim before work', hi: 'Move: Swim before work' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#ebf4ff\`, letters \`#10294d\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`29px\` big, line height \`1.15\`
- **\`.ring\`**: a grid, everything in the middle of its cell, both ways, \`align-self: center\`, \`216px\` wide, \`216px\` high, round as a circle, ground \`radial-gradient(#ebf4ff 61%, transparent 61.6%), conic-gradient(#1c64d1 var(--v), #ffffff 0)\`
- **\`.ring b\`**: letters \`45px\` big
- **\`ul\`**: a grid, three equal columns, \`10px\` between them, no margin, no padding, no points
- **\`li\`**: \`16px 8px\` air inside, corners \`10px\`, ground \`#ffffff\`, text in the middle
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`li span\`**: letters \`#526a8a\`, letters \`14px\` big
- **\`.app > button\`**: pushed to the bottom (automatic margin), \`18px\` air inside, no border, corners \`10px\`, ground \`#1c64d1\`, letters \`#ffffff\`, font \`800 19px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#ebf4ff\`, akshar \`#10294d\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`29px\` bade, line height \`1.15\`
- **\`.ring\`**: ek grid, sab apne cell ke beech, dono taraf se, \`align-self: center\`, \`216px\` chauda, \`216px\` ooncha, gol, circle jaisa, zameen \`radial-gradient(#ebf4ff 61%, transparent 61.6%), conic-gradient(#1c64d1 var(--v), #ffffff 0)\`
- **\`.ring b\`**: akshar \`45px\` bade
- **\`ul\`**: ek grid, teen barabar column, beech mein \`10px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`16px 8px\` hawa, kone \`10px\`, zameen \`#ffffff\`, text beech mein
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`li span\`**: akshar \`#526a8a\`, akshar \`14px\` bade
- **\`.app > button\`**: neeche dhakela (automatic margin), andar \`18px\` hawa, bina border, kone \`10px\`, zameen \`#1c64d1\`, akshar \`#ffffff\`, font \`800 19px system-ui\`` }, html: `<main class="app">
  <h1>Swim before work</h1>
  <div class="ring" style="--v: 80%">
    <b>80%</b>
  </div>
  <ul>
    <li>
      <b>32</b>
      <span>lanes</span>
    </li>
    <li>
      <b>41</b>
      <span>min</span>
    </li>
    <li>
      <b>3</b>
      <span>jokes</span>
    </li>
  </ul>
  <button>Start</button>
</main>`, starter: `body {

}
.app {

}
h1 {

}
.ring {

}
.ring b {

}
ul {

}
li {

}
li b {

}
li span {

}
.app > button {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #ebf4ff;\\n  color: #10294d;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 29px;\\n  line-height: 1.15;\\n}\\n.ring {\\n  display: grid;\\n  place-items: center;\\n  align-self: center;\\n  width: 216px;\\n  height: 216px;\\n  border-radius: 50%;\\n  background: radial-gradient(#ebf4ff 61%, transparent 61.6%), conic-gradient(#1c64d1 var(--v), #ffffff 0);\\n}\\n.ring b {\\n  font-size: 45px;\\n}\\nul {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 10px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 16px 8px;\\n  border-radius: 10px;\\n  background: #ffffff;\\n  text-align: center;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nli span {\\n  color: #526a8a;\\n  font-size: 14px;\\n}\\n.app > button {\\n  margin-top: auto;\\n  padding: 18px;\\n  border: 0;\\n  border-radius: 10px;\\n  background: #1c64d1;\\n  color: #ffffff;\\n  font: 800 19px system-ui;\\n}");', solution: `body {
  margin: 0;
  background: #ebf4ff;
  color: #10294d;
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
  line-height: 1.15;
}
.ring {
  display: grid;
  place-items: center;
  align-self: center;
  width: 216px;
  height: 216px;
  border-radius: 50%;
  background: radial-gradient(#ebf4ff 61%, transparent 61.6%), conic-gradient(#1c64d1 var(--v), #ffffff 0);
}
.ring b {
  font-size: 45px;
}
ul {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 16px 8px;
  border-radius: 10px;
  background: #ffffff;
  text-align: center;
}
li b {
  display: block;
  font-size: 22px;
}
li span {
  color: #526a8a;
  font-size: 14px;
}
.app > button {
  margin-top: auto;
  padding: 18px;
  border: 0;
  border-radius: 10px;
  background: #1c64d1;
  color: #ffffff;
  font: 800 19px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `line-height`, `place-items`, `align-self`, `width`, `height`, `border-radius`, `grid-template-columns`, `list-style`, `text-align`, `margin-top`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `line-height`, `place-items`, `align-self`, `width`, `height`, `border-radius`, `grid-template-columns`, `list-style`, `text-align`, `margin-top`, `border`' } } },
    { h: { en: 'Move: Two Passes, day 3', hi: 'Move: Two Passes, day 3' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef5ee\`, letters \`#16321f\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`30px\` big, line height \`1.15\`
- **\`.ring\`**: a grid, everything in the middle of its cell, both ways, \`align-self: center\`, \`222px\` wide, \`222px\` high, round as a circle, ground \`radial-gradient(#eef5ee 62%, transparent 62.6%), conic-gradient(#1f7a46 var(--v), #ffffff 0)\`
- **\`.ring b\`**: letters \`46px\` big
- **\`ul\`**: a grid, three equal columns, \`10px\` between them, no margin, no padding, no points
- **\`li\`**: \`16px 8px\` air inside, corners \`30px\`, ground \`#ffffff\`, text in the middle
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`li span\`**: letters \`#52705c\`, letters \`14px\` big
- **\`.app > button\`**: pushed to the bottom (automatic margin), \`18px\` air inside, no border, corners \`30px\`, ground \`#1f7a46\`, letters \`#ffffff\`, font \`800 19px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef5ee\`, akshar \`#16321f\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`30px\` bade, line height \`1.15\`
- **\`.ring\`**: ek grid, sab apne cell ke beech, dono taraf se, \`align-self: center\`, \`222px\` chauda, \`222px\` ooncha, gol, circle jaisa, zameen \`radial-gradient(#eef5ee 62%, transparent 62.6%), conic-gradient(#1f7a46 var(--v), #ffffff 0)\`
- **\`.ring b\`**: akshar \`46px\` bade
- **\`ul\`**: ek grid, teen barabar column, beech mein \`10px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`16px 8px\` hawa, kone \`30px\`, zameen \`#ffffff\`, text beech mein
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`li span\`**: akshar \`#52705c\`, akshar \`14px\` bade
- **\`.app > button\`**: neeche dhakela (automatic margin), andar \`18px\` hawa, bina border, kone \`30px\`, zameen \`#1f7a46\`, akshar \`#ffffff\`, font \`800 19px system-ui\`` }, html: `<main class="app">
  <h1>Two Passes, day 3</h1>
  <div class="ring" style="--v: 45%">
    <b>45%</b>
  </div>
  <ul>
    <li>
      <b>9</b>
      <span>km</span>
    </li>
    <li>
      <b>710 m</b>
      <span>up</span>
    </li>
    <li>
      <b>2</b>
      <span>soup</span>
    </li>
  </ul>
  <button>Start</button>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #eef5ee;\\n  color: #16321f;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 30px;\\n  line-height: 1.15;\\n}\\n.ring {\\n  display: grid;\\n  place-items: center;\\n  align-self: center;\\n  width: 222px;\\n  height: 222px;\\n  border-radius: 50%;\\n  background: radial-gradient(#eef5ee 62%, transparent 62.6%), conic-gradient(#1f7a46 var(--v), #ffffff 0);\\n}\\n.ring b {\\n  font-size: 46px;\\n}\\nul {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 10px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 16px 8px;\\n  border-radius: 30px;\\n  background: #ffffff;\\n  text-align: center;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nli span {\\n  color: #52705c;\\n  font-size: 14px;\\n}\\n.app > button {\\n  margin-top: auto;\\n  padding: 18px;\\n  border: 0;\\n  border-radius: 30px;\\n  background: #1f7a46;\\n  color: #ffffff;\\n  font: 800 19px system-ui;\\n}");`, solution: `body {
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
h1 {
  margin: 0;
  font-size: 30px;
  line-height: 1.15;
}
.ring {
  display: grid;
  place-items: center;
  align-self: center;
  width: 222px;
  height: 222px;
  border-radius: 50%;
  background: radial-gradient(#eef5ee 62%, transparent 62.6%), conic-gradient(#1f7a46 var(--v), #ffffff 0);
}
.ring b {
  font-size: 46px;
}
ul {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 16px 8px;
  border-radius: 30px;
  background: #ffffff;
  text-align: center;
}
li b {
  display: block;
  font-size: 22px;
}
li span {
  color: #52705c;
  font-size: 14px;
}
.app > button {
  margin-top: auto;
  padding: 18px;
  border: 0;
  border-radius: 30px;
  background: #1f7a46;
  color: #ffffff;
  font: 800 19px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `line-height`, `place-items`, `align-self`, `width`, `height`, `border-radius`, `grid-template-columns`, `list-style`, `text-align`, `margin-top`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `line-height`, `place-items`, `align-self`, `width`, `height`, `border-radius`, `grid-template-columns`, `list-style`, `text-align`, `margin-top`, `border`' } } },
    { h: { en: 'Move: Dance class', hi: 'Move: Dance class' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fdf0f3\`, letters \`#4a1329\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`31px\` big, line height \`1.15\`
- **\`.ring\`**: a grid, everything in the middle of its cell, both ways, \`align-self: center\`, \`228px\` wide, \`228px\` high, round as a circle, ground \`radial-gradient(#fdf0f3 63%, transparent 63.6%), conic-gradient(#c2255c var(--v), #ffffff 0)\`
- **\`.ring b\`**: letters \`47px\` big
- **\`ul\`**: a grid, three equal columns, \`10px\` between them, no margin, no padding, no points
- **\`li\`**: \`16px 8px\` air inside, corners \`4px\`, ground \`#ffffff\`, text in the middle
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`li span\`**: letters \`#8a5367\`, letters \`14px\` big
- **\`.app > button\`**: pushed to the bottom (automatic margin), \`18px\` air inside, no border, corners \`4px\`, ground \`#c2255c\`, letters \`#ffffff\`, font \`800 19px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fdf0f3\`, akshar \`#4a1329\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`31px\` bade, line height \`1.15\`
- **\`.ring\`**: ek grid, sab apne cell ke beech, dono taraf se, \`align-self: center\`, \`228px\` chauda, \`228px\` ooncha, gol, circle jaisa, zameen \`radial-gradient(#fdf0f3 63%, transparent 63.6%), conic-gradient(#c2255c var(--v), #ffffff 0)\`
- **\`.ring b\`**: akshar \`47px\` bade
- **\`ul\`**: ek grid, teen barabar column, beech mein \`10px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`16px 8px\` hawa, kone \`4px\`, zameen \`#ffffff\`, text beech mein
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`li span\`**: akshar \`#8a5367\`, akshar \`14px\` bade
- **\`.app > button\`**: neeche dhakela (automatic margin), andar \`18px\` hawa, bina border, kone \`4px\`, zameen \`#c2255c\`, akshar \`#ffffff\`, font \`800 19px system-ui\`` }, html: `<main class="app">
  <h1>Dance class</h1>
  <div class="ring" style="--v: 30%">
    <b>30%</b>
  </div>
  <ul>
    <li>
      <b>4</b>
      <span>songs</span>
    </li>
    <li>
      <b>18</b>
      <span>min</span>
    </li>
    <li>
      <b>61</b>
      <span>turns</span>
    </li>
  </ul>
  <button>Start</button>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fdf0f3;\\n  color: #4a1329;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 31px;\\n  line-height: 1.15;\\n}\\n.ring {\\n  display: grid;\\n  place-items: center;\\n  align-self: center;\\n  width: 228px;\\n  height: 228px;\\n  border-radius: 50%;\\n  background: radial-gradient(#fdf0f3 63%, transparent 63.6%), conic-gradient(#c2255c var(--v), #ffffff 0);\\n}\\n.ring b {\\n  font-size: 47px;\\n}\\nul {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 10px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 16px 8px;\\n  border-radius: 4px;\\n  background: #ffffff;\\n  text-align: center;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nli span {\\n  color: #8a5367;\\n  font-size: 14px;\\n}\\n.app > button {\\n  margin-top: auto;\\n  padding: 18px;\\n  border: 0;\\n  border-radius: 4px;\\n  background: #c2255c;\\n  color: #ffffff;\\n  font: 800 19px system-ui;\\n}");', solution: `body {
  margin: 0;
  background: #fdf0f3;
  color: #4a1329;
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
  line-height: 1.15;
}
.ring {
  display: grid;
  place-items: center;
  align-self: center;
  width: 228px;
  height: 228px;
  border-radius: 50%;
  background: radial-gradient(#fdf0f3 63%, transparent 63.6%), conic-gradient(#c2255c var(--v), #ffffff 0);
}
.ring b {
  font-size: 47px;
}
ul {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 16px 8px;
  border-radius: 4px;
  background: #ffffff;
  text-align: center;
}
li b {
  display: block;
  font-size: 22px;
}
li span {
  color: #8a5367;
  font-size: 14px;
}
.app > button {
  margin-top: auto;
  padding: 18px;
  border: 0;
  border-radius: 4px;
  background: #c2255c;
  color: #ffffff;
  font: 800 19px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `line-height`, `place-items`, `align-self`, `width`, `height`, `border-radius`, `grid-template-columns`, `list-style`, `text-align`, `margin-top`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `line-height`, `place-items`, `align-self`, `width`, `height`, `border-radius`, `grid-template-columns`, `list-style`, `text-align`, `margin-top`, `border`' } } },
    { h: { en: 'Move: Stretch, slowly', hi: 'Move: Stretch, slowly' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#150f26\`, letters \`#f1ecff\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`32px\` big, line height \`1.15\`
- **\`.ring\`**: a grid, everything in the middle of its cell, both ways, \`align-self: center\`, \`234px\` wide, \`234px\` high, round as a circle, ground \`radial-gradient(#150f26 64%, transparent 64.6%), conic-gradient(#a98bff var(--v), #221a3a 0)\`
- **\`.ring b\`**: letters \`48px\` big
- **\`ul\`**: a grid, three equal columns, \`10px\` between them, no margin, no padding, no points
- **\`li\`**: \`16px 8px\` air inside, corners \`18px\`, ground \`#221a3a\`, text in the middle
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`li span\`**: letters \`#aea3cc\`, letters \`14px\` big
- **\`.app > button\`**: pushed to the bottom (automatic margin), \`18px\` air inside, no border, corners \`18px\`, ground \`#a98bff\`, letters \`#160a35\`, font \`800 19px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#150f26\`, akshar \`#f1ecff\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`32px\` bade, line height \`1.15\`
- **\`.ring\`**: ek grid, sab apne cell ke beech, dono taraf se, \`align-self: center\`, \`234px\` chauda, \`234px\` ooncha, gol, circle jaisa, zameen \`radial-gradient(#150f26 64%, transparent 64.6%), conic-gradient(#a98bff var(--v), #221a3a 0)\`
- **\`.ring b\`**: akshar \`48px\` bade
- **\`ul\`**: ek grid, teen barabar column, beech mein \`10px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`16px 8px\` hawa, kone \`18px\`, zameen \`#221a3a\`, text beech mein
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`li span\`**: akshar \`#aea3cc\`, akshar \`14px\` bade
- **\`.app > button\`**: neeche dhakela (automatic margin), andar \`18px\` hawa, bina border, kone \`18px\`, zameen \`#a98bff\`, akshar \`#160a35\`, font \`800 19px system-ui\`` }, html: `<main class="app">
  <h1>Stretch, slowly</h1>
  <div class="ring" style="--v: 92%">
    <b>92%</b>
  </div>
  <ul>
    <li>
      <b>11</b>
      <span>parts</span>
    </li>
    <li>
      <b>15</b>
      <span>min</span>
    </li>
    <li>
      <b>1</b>
      <span>ouch</span>
    </li>
  </ul>
  <button>Start</button>
</main>`, starter: `body {

}
.app {

}
h1 {

}
.ring {

}
.ring b {

}
ul {

}
li {

}
li b {

}
li span {

}
.app > button {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #150f26;\\n  color: #f1ecff;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 32px;\\n  line-height: 1.15;\\n}\\n.ring {\\n  display: grid;\\n  place-items: center;\\n  align-self: center;\\n  width: 234px;\\n  height: 234px;\\n  border-radius: 50%;\\n  background: radial-gradient(#150f26 64%, transparent 64.6%), conic-gradient(#a98bff var(--v), #221a3a 0);\\n}\\n.ring b {\\n  font-size: 48px;\\n}\\nul {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 10px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 16px 8px;\\n  border-radius: 18px;\\n  background: #221a3a;\\n  text-align: center;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nli span {\\n  color: #aea3cc;\\n  font-size: 14px;\\n}\\n.app > button {\\n  margin-top: auto;\\n  padding: 18px;\\n  border: 0;\\n  border-radius: 18px;\\n  background: #a98bff;\\n  color: #160a35;\\n  font: 800 19px system-ui;\\n}");', solution: `body {
  margin: 0;
  background: #150f26;
  color: #f1ecff;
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
  line-height: 1.15;
}
.ring {
  display: grid;
  place-items: center;
  align-self: center;
  width: 234px;
  height: 234px;
  border-radius: 50%;
  background: radial-gradient(#150f26 64%, transparent 64.6%), conic-gradient(#a98bff var(--v), #221a3a 0);
}
.ring b {
  font-size: 48px;
}
ul {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 16px 8px;
  border-radius: 18px;
  background: #221a3a;
  text-align: center;
}
li b {
  display: block;
  font-size: 22px;
}
li span {
  color: #aea3cc;
  font-size: 14px;
}
.app > button {
  margin-top: auto;
  padding: 18px;
  border: 0;
  border-radius: 18px;
  background: #a98bff;
  color: #160a35;
  font: 800 19px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `line-height`, `place-items`, `align-self`, `width`, `height`, `border-radius`, `grid-template-columns`, `list-style`, `text-align`, `margin-top`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `line-height`, `place-items`, `align-self`, `width`, `height`, `border-radius`, `grid-template-columns`, `list-style`, `text-align`, `margin-top`, `border`' } } },
  ],
};
