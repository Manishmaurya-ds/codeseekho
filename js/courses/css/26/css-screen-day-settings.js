export default {
  id: 'css-screen-day-settings',
  title: { en: 'App screens: day plan and settings', hi: 'App screens: Din ka plan aur Settings' },
  blocks: [
    { en: 'Screens of phone apps. Each one is a column (`.app`) with the same air between everything. Five apps for each kind: other colours, other corners, other letters, and the same skeleton underneath.', hi: 'Phone apps ki screens. Har ek column (`.app`) hai, sabke beech barabar hawa. Har kind ki paanch apps: alag rang, alag kone, alag akshar, neeche wahi dhaancha.' },
    { h: { en: 'Day plan: Friday', hi: 'Din ka plan: Friday' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#ebf4ff\`, letters \`#10294d\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`30px\` big
- **\`ol\`**: no margin, no padding, no points
- **\`li\`**: a grid, columns \`64px 1fr\`, \`14px\` between them, at least \`calc(var(--h) * 52px)\` high
- **\`time\`**: \`4px\` air above, letters \`#526a8a\`, letters \`14px\` big, all digits equally wide
- **\`li div\`**: \`8px\` distance below, \`14px 18px\` air inside, line on the left \`5px solid #1c64d1\`, corners \`4px\`, ground \`#ffffff\`
- **\`li:nth-child(1) div\`**: border colour \`transparent\`, ground \`#1c64d1\`, letters \`#ffffff\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#ebf4ff\`, akshar \`#10294d\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`30px\` bade
- **\`ol\`**: bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`64px 1fr\`, beech mein \`14px\`, kam se kam \`calc(var(--h) * 52px)\` ooncha
- **\`time\`**: upar \`4px\` hawa, akshar \`#526a8a\`, akshar \`14px\` bade, saare digit barabar chaude
- **\`li div\`**: neeche \`8px\` doori, andar \`14px 18px\` hawa, left mein line \`5px solid #1c64d1\`, kone \`4px\`, zameen \`#ffffff\`
- **\`li:nth-child(1) div\`**: border ka rang \`transparent\`, zameen \`#1c64d1\`, akshar \`#ffffff\`` }, html: `<main class="app">
  <h1>Friday</h1>
  <ol>
    <li style="--h: 1">
      <time>06:00</time>
      <div>Swim</div>
    </li>
    <li style="--h: 2">
      <time>09:00</time>
      <div>Write, no phone</div>
    </li>
    <li style="--h: 1">
      <time>12:00</time>
      <div>Soup with Omar</div>
    </li>
    <li style="--h: 1">
      <time>15:00</time>
      <div>Send it</div>
    </li>
  </ol>
</main>`, starter: `body {

}
.app {

}
h1 {

}
ol {

}
li {

}
time {

}
li div {

}
li:nth-child(1) div {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #ebf4ff;\\n  color: #10294d;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 30px;\\n}\\nol {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 64px 1fr;\\n  gap: 14px;\\n  min-height: calc(var(--h) * 52px);\\n}\\ntime {\\n  padding-top: 4px;\\n  color: #526a8a;\\n  font-size: 14px;\\n  font-variant-numeric: tabular-nums;\\n}\\nli div {\\n  margin-bottom: 8px;\\n  padding: 14px 18px;\\n  border-left: 5px solid #1c64d1;\\n  border-radius: 4px;\\n  background: #ffffff;\\n}\\nli:nth-child(1) div {\\n  border-color: transparent;\\n  background: #1c64d1;\\n  color: #ffffff;\\n}");', solution: `body {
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
h1 {
  margin: 0;
  font-size: 30px;
}
ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 14px;
  min-height: calc(var(--h) * 52px);
}
time {
  padding-top: 4px;
  color: #526a8a;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
li div {
  margin-bottom: 8px;
  padding: 14px 18px;
  border-left: 5px solid #1c64d1;
  border-radius: 4px;
  background: #ffffff;
}
li:nth-child(1) div {
  border-color: transparent;
  background: #1c64d1;
  color: #ffffff;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `list-style`, `grid-template-columns`, `padding-top`, `font-variant-numeric`, `margin-bottom`, `border-left`, `border-radius`, `border-color`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `list-style`, `grid-template-columns`, `padding-top`, `font-variant-numeric`, `margin-bottom`, `border-left`, `border-radius`, `border-color`' } } },
    { h: { en: 'Day plan: Bakery', hi: 'Din ka plan: Bakery' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf4e9\`, letters \`#3a2714\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`31px\` big
- **\`ol\`**: no margin, no padding, no points
- **\`li\`**: a grid, columns \`64px 1fr\`, \`14px\` between them, at least \`calc(var(--h) * 55px)\` high
- **\`time\`**: \`4px\` air above, letters \`#7a6450\`, letters \`14px\` big, all digits equally wide
- **\`li div\`**: \`8px\` distance below, \`14px 18px\` air inside, line on the left \`5px solid #b4511d\`, corners \`0px\`, ground \`#ffffff\`
- **\`li:nth-child(2) div\`**: border colour \`transparent\`, ground \`#b4511d\`, letters \`#ffffff\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf4e9\`, akshar \`#3a2714\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`31px\` bade
- **\`ol\`**: bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`64px 1fr\`, beech mein \`14px\`, kam se kam \`calc(var(--h) * 55px)\` ooncha
- **\`time\`**: upar \`4px\` hawa, akshar \`#7a6450\`, akshar \`14px\` bade, saare digit barabar chaude
- **\`li div\`**: neeche \`8px\` doori, andar \`14px 18px\` hawa, left mein line \`5px solid #b4511d\`, kone \`0px\`, zameen \`#ffffff\`
- **\`li:nth-child(2) div\`**: border ka rang \`transparent\`, zameen \`#b4511d\`, akshar \`#ffffff\`` }, html: `<main class="app">
  <h1>Bakery</h1>
  <ol>
    <li style="--h: 2">
      <time>02:00</time>
      <div>Dough</div>
    </li>
    <li style="--h: 1">
      <time>05:00</time>
      <div>Oven</div>
    </li>
    <li style="--h: 2">
      <time>07:00</time>
      <div>Doors open</div>
    </li>
    <li style="--h: 1">
      <time>11:00</time>
      <div>Asleep</div>
    </li>
  </ol>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf4e9;\\n  color: #3a2714;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 31px;\\n}\\nol {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 64px 1fr;\\n  gap: 14px;\\n  min-height: calc(var(--h) * 55px);\\n}\\ntime {\\n  padding-top: 4px;\\n  color: #7a6450;\\n  font-size: 14px;\\n  font-variant-numeric: tabular-nums;\\n}\\nli div {\\n  margin-bottom: 8px;\\n  padding: 14px 18px;\\n  border-left: 5px solid #b4511d;\\n  border-radius: 0px;\\n  background: #ffffff;\\n}\\nli:nth-child(2) div {\\n  border-color: transparent;\\n  background: #b4511d;\\n  color: #ffffff;\\n}");', solution: `body {
  margin: 0;
  background: #fbf4e9;
  color: #3a2714;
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
  font-size: 31px;
}
ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 14px;
  min-height: calc(var(--h) * 55px);
}
time {
  padding-top: 4px;
  color: #7a6450;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
li div {
  margin-bottom: 8px;
  padding: 14px 18px;
  border-left: 5px solid #b4511d;
  border-radius: 0px;
  background: #ffffff;
}
li:nth-child(2) div {
  border-color: transparent;
  background: #b4511d;
  color: #ffffff;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `list-style`, `grid-template-columns`, `padding-top`, `font-variant-numeric`, `margin-bottom`, `border-left`, `border-radius`, `border-color`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `list-style`, `grid-template-columns`, `padding-top`, `font-variant-numeric`, `margin-bottom`, `border-left`, `border-radius`, `border-color`' } } },
    { h: { en: 'Day plan: On the hill', hi: 'Din ka plan: On the hill' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef5ee\`, letters \`#16321f\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`32px\` big
- **\`ol\`**: no margin, no padding, no points
- **\`li\`**: a grid, columns \`64px 1fr\`, \`14px\` between them, at least \`calc(var(--h) * 58px)\` high
- **\`time\`**: \`4px\` air above, letters \`#52705c\`, letters \`14px\` big, all digits equally wide
- **\`li div\`**: \`8px\` distance below, \`14px 18px\` air inside, line on the left \`5px solid #1f7a46\`, corners \`14px\`, ground \`#ffffff\`
- **\`li:nth-child(3) div\`**: border colour \`transparent\`, ground \`#1f7a46\`, letters \`#ffffff\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef5ee\`, akshar \`#16321f\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`32px\` bade
- **\`ol\`**: bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`64px 1fr\`, beech mein \`14px\`, kam se kam \`calc(var(--h) * 58px)\` ooncha
- **\`time\`**: upar \`4px\` hawa, akshar \`#52705c\`, akshar \`14px\` bade, saare digit barabar chaude
- **\`li div\`**: neeche \`8px\` doori, andar \`14px 18px\` hawa, left mein line \`5px solid #1f7a46\`, kone \`14px\`, zameen \`#ffffff\`
- **\`li:nth-child(3) div\`**: border ka rang \`transparent\`, zameen \`#1f7a46\`, akshar \`#ffffff\`` }, html: `<main class="app">
  <h1>On the hill</h1>
  <ol>
    <li style="--h: 1">
      <time>07:00</time>
      <div>Tea, boots</div>
    </li>
    <li style="--h: 2">
      <time>08:00</time>
      <div>Up</div>
    </li>
    <li style="--h: 1">
      <time>12:00</time>
      <div>Bread with a view</div>
    </li>
    <li style="--h: 2">
      <time>14:00</time>
      <div>Down, slowly</div>
    </li>
  </ol>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #eef5ee;\\n  color: #16321f;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 32px;\\n}\\nol {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 64px 1fr;\\n  gap: 14px;\\n  min-height: calc(var(--h) * 58px);\\n}\\ntime {\\n  padding-top: 4px;\\n  color: #52705c;\\n  font-size: 14px;\\n  font-variant-numeric: tabular-nums;\\n}\\nli div {\\n  margin-bottom: 8px;\\n  padding: 14px 18px;\\n  border-left: 5px solid #1f7a46;\\n  border-radius: 14px;\\n  background: #ffffff;\\n}\\nli:nth-child(3) div {\\n  border-color: transparent;\\n  background: #1f7a46;\\n  color: #ffffff;\\n}");`, solution: `body {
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
  font-size: 32px;
}
ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 14px;
  min-height: calc(var(--h) * 58px);
}
time {
  padding-top: 4px;
  color: #52705c;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
li div {
  margin-bottom: 8px;
  padding: 14px 18px;
  border-left: 5px solid #1f7a46;
  border-radius: 14px;
  background: #ffffff;
}
li:nth-child(3) div {
  border-color: transparent;
  background: #1f7a46;
  color: #ffffff;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `list-style`, `grid-template-columns`, `padding-top`, `font-variant-numeric`, `margin-bottom`, `border-left`, `border-radius`, `border-color`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `list-style`, `grid-template-columns`, `padding-top`, `font-variant-numeric`, `margin-bottom`, `border-left`, `border-radius`, `border-color`' } } },
    { h: { en: 'Day plan: Concert', hi: 'Din ka plan: Concert' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0e1016\`, letters \`#f2f3f7\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`33px\` big
- **\`ol\`**: no margin, no padding, no points
- **\`li\`**: a grid, columns \`64px 1fr\`, \`14px\` between them, at least \`calc(var(--h) * 61px)\` high
- **\`time\`**: \`4px\` air above, letters \`#a0a6b8\`, letters \`14px\` big, all digits equally wide
- **\`li div\`**: \`8px\` distance below, \`14px 18px\` air inside, line on the left \`5px solid #ffb545\`, corners \`4px\`, ground \`#1a1d27\`
- **\`li:nth-child(4) div\`**: border colour \`transparent\`, ground \`#ffb545\`, letters \`#201503\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0e1016\`, akshar \`#f2f3f7\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`33px\` bade
- **\`ol\`**: bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`64px 1fr\`, beech mein \`14px\`, kam se kam \`calc(var(--h) * 61px)\` ooncha
- **\`time\`**: upar \`4px\` hawa, akshar \`#a0a6b8\`, akshar \`14px\` bade, saare digit barabar chaude
- **\`li div\`**: neeche \`8px\` doori, andar \`14px 18px\` hawa, left mein line \`5px solid #ffb545\`, kone \`4px\`, zameen \`#1a1d27\`
- **\`li:nth-child(4) div\`**: border ka rang \`transparent\`, zameen \`#ffb545\`, akshar \`#201503\`` }, html: `<main class="app">
  <h1>Concert</h1>
  <ol>
    <li style="--h: 1">
      <time>16:00</time>
      <div>Van</div>
    </li>
    <li style="--h: 1">
      <time>18:00</time>
      <div>Sound check</div>
    </li>
    <li style="--h: 1">
      <time>20:00</time>
      <div>Nerves</div>
    </li>
    <li style="--h: 2">
      <time>21:00</time>
      <div>Play</div>
    </li>
  </ol>
</main>`, starter: `body {

}
.app {

}
h1 {

}
ol {

}
li {

}
time {

}
li div {

}
li:nth-child(4) div {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #0e1016;\\n  color: #f2f3f7;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 33px;\\n}\\nol {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 64px 1fr;\\n  gap: 14px;\\n  min-height: calc(var(--h) * 61px);\\n}\\ntime {\\n  padding-top: 4px;\\n  color: #a0a6b8;\\n  font-size: 14px;\\n  font-variant-numeric: tabular-nums;\\n}\\nli div {\\n  margin-bottom: 8px;\\n  padding: 14px 18px;\\n  border-left: 5px solid #ffb545;\\n  border-radius: 4px;\\n  background: #1a1d27;\\n}\\nli:nth-child(4) div {\\n  border-color: transparent;\\n  background: #ffb545;\\n  color: #201503;\\n}");', solution: `body {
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
h1 {
  margin: 0;
  font-size: 33px;
}
ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 14px;
  min-height: calc(var(--h) * 61px);
}
time {
  padding-top: 4px;
  color: #a0a6b8;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
li div {
  margin-bottom: 8px;
  padding: 14px 18px;
  border-left: 5px solid #ffb545;
  border-radius: 4px;
  background: #1a1d27;
}
li:nth-child(4) div {
  border-color: transparent;
  background: #ffb545;
  color: #201503;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `list-style`, `grid-template-columns`, `padding-top`, `font-variant-numeric`, `margin-bottom`, `border-left`, `border-radius`, `border-color`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `list-style`, `grid-template-columns`, `padding-top`, `font-variant-numeric`, `margin-bottom`, `border-left`, `border-radius`, `border-color`' } } },
    { h: { en: 'Day plan: Exam', hi: 'Din ka plan: Exam' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f5f6fa\`, letters \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`h1\`**: no margin, letters \`34px\` big
- **\`ol\`**: no margin, no padding, no points
- **\`li\`**: a grid, columns \`64px 1fr\`, \`14px\` between them, at least \`calc(var(--h) * 64px)\` high
- **\`time\`**: \`4px\` air above, letters \`#5e6680\`, letters \`14px\` big, all digits equally wide
- **\`li div\`**: \`8px\` distance below, \`14px 18px\` air inside, line on the left \`5px solid #4338ca\`, corners \`10px\`, ground \`#ffffff\`
- **\`li:nth-child(5) div\`**: border colour \`transparent\`, ground \`#4338ca\`, letters \`#ffffff\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f5f6fa\`, akshar \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`h1\`**: bina margin, akshar \`34px\` bade
- **\`ol\`**: bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`64px 1fr\`, beech mein \`14px\`, kam se kam \`calc(var(--h) * 64px)\` ooncha
- **\`time\`**: upar \`4px\` hawa, akshar \`#5e6680\`, akshar \`14px\` bade, saare digit barabar chaude
- **\`li div\`**: neeche \`8px\` doori, andar \`14px 18px\` hawa, left mein line \`5px solid #4338ca\`, kone \`10px\`, zameen \`#ffffff\`
- **\`li:nth-child(5) div\`**: border ka rang \`transparent\`, zameen \`#4338ca\`, akshar \`#ffffff\`` }, html: `<main class="app">
  <h1>Exam</h1>
  <ol>
    <li style="--h: 1">
      <time>08:00</time>
      <div>Breakfast, really</div>
    </li>
    <li style="--h: 2">
      <time>09:00</time>
      <div>Paper one</div>
    </li>
    <li style="--h: 1">
      <time>12:00</time>
      <div>Do not compare</div>
    </li>
    <li style="--h: 2">
      <time>13:00</time>
      <div>Paper two</div>
    </li>
    <li style="--h: 1">
      <time>16:00</time>
      <div>Done</div>
    </li>
  </ol>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f5f6fa;\\n  color: #171b2e;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 34px;\\n}\\nol {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 64px 1fr;\\n  gap: 14px;\\n  min-height: calc(var(--h) * 64px);\\n}\\ntime {\\n  padding-top: 4px;\\n  color: #5e6680;\\n  font-size: 14px;\\n  font-variant-numeric: tabular-nums;\\n}\\nli div {\\n  margin-bottom: 8px;\\n  padding: 14px 18px;\\n  border-left: 5px solid #4338ca;\\n  border-radius: 10px;\\n  background: #ffffff;\\n}\\nli:nth-child(5) div {\\n  border-color: transparent;\\n  background: #4338ca;\\n  color: #ffffff;\\n}");', solution: `body {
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
h1 {
  margin: 0;
  font-size: 34px;
}
ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 14px;
  min-height: calc(var(--h) * 64px);
}
time {
  padding-top: 4px;
  color: #5e6680;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
li div {
  margin-bottom: 8px;
  padding: 14px 18px;
  border-left: 5px solid #4338ca;
  border-radius: 10px;
  background: #ffffff;
}
li:nth-child(5) div {
  border-color: transparent;
  background: #4338ca;
  color: #ffffff;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `list-style`, `grid-template-columns`, `padding-top`, `font-variant-numeric`, `margin-bottom`, `border-left`, `border-radius`, `border-color`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `font-size`, `list-style`, `grid-template-columns`, `padding-top`, `font-variant-numeric`, `margin-bottom`, `border-left`, `border-radius`, `border-color`' } } },
    { h: { en: 'Settings: Asha Verma', hi: 'Settings: Asha Verma' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f5f6fa\`, letters \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`header\`**: a grid, middle from left to right, \`10px\` between them, \`16px 0\` air inside
- **\`header img\`**: \`92px\` wide, \`92px\` high, round as a circle, the picture fills its place without being squeezed
- **\`h1\`**: no margin, letters \`24px\` big
- **\`section\`**: what sticks out is cut off, corners \`22px\`, ground \`#ffffff\`
- **\`label\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`16px 20px\` air inside
- **\`label + label\`**: line above \`1px solid #f5f6fa\`
- **\`input\`**: without the look of the browser, the reference for what lies on it, \`52px\` wide, \`30px\` high, no margin, corners \`15px\`, ground \`#5e6680\`, \`background-color\` changes in \`0.25s\`
- **\`input::before\`**: content \`""\`, lies freely on its parent, \`3px\` from the top, \`3px\` from the left, \`24px\` wide, \`24px\` high, round as a circle, ground \`white\`, \`translate\` changes in \`0.25s\`
- **\`input:checked\`**: ground \`#4338ca\`
- **\`input:checked::before\`**: moved by \`22px 0\`
- **\`.app > button\`**: \`16px\` air inside, border \`2px solid #4338ca\`, corners \`22px\`, no ground, letters \`#4338ca\`, font \`700 16px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f5f6fa\`, akshar \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: ek grid, left-right se beech mein, beech mein \`10px\`, andar \`16px 0\` hawa
- **\`header img\`**: \`92px\` chauda, \`92px\` ooncha, gol, circle jaisa, picture bina dabe apni jagah bhare
- **\`h1\`**: bina margin, akshar \`24px\` bade
- **\`section\`**: jo bahar nikle wo kata, kone \`22px\`, zameen \`#ffffff\`
- **\`label\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`16px 20px\` hawa
- **\`label + label\`**: upar line \`1px solid #f5f6fa\`
- **\`input\`**: browser ke look ke bina, uske upar wali cheezon ka sandarbh, \`52px\` chauda, \`30px\` ooncha, bina margin, kone \`15px\`, zameen \`#5e6680\`, \`background-color\` \`0.25s\` mein badle
- **\`input::before\`**: content \`""\`, parent par aazaad, upar se \`3px\`, left se \`3px\`, \`24px\` chauda, \`24px\` ooncha, gol, circle jaisa, zameen \`white\`, \`translate\` \`0.25s\` mein badle
- **\`input:checked\`**: zameen \`#4338ca\`
- **\`input:checked::before\`**: \`22px 0\` khiska
- **\`.app > button\`**: andar \`16px\` hawa, border \`2px solid #4338ca\`, kone \`22px\`, bina zameen, akshar \`#4338ca\`, font \`700 16px system-ui\`` }, html: `<main class="app">
  <header>
    <img src="photos/peaks.jpg" alt="">
    <h1>Asha Verma</h1>
  </header>
  <section>
    <label>
      <span>Messages</span>
      <input type="checkbox" checked>
    </label>
    <label>
      <span>Sound at night</span>
      <input type="checkbox">
    </label>
    <label>
      <span>Large letters</span>
      <input type="checkbox" checked>
    </label>
  </section>
  <button>Log out</button>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #f5f6fa;\\n  color: #171b2e;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  display: grid;\\n  justify-items: center;\\n  gap: 10px;\\n  padding: 16px 0;\\n}\\nheader img {\\n  width: 92px;\\n  height: 92px;\\n  border-radius: 50%;\\n  object-fit: cover;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 24px;\\n}\\nsection {\\n  overflow: hidden;\\n  border-radius: 22px;\\n  background: #ffffff;\\n}\\nlabel {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 16px 20px;\\n}\\nlabel + label {\\n  border-top: 1px solid #f5f6fa;\\n}\\ninput {\\n  appearance: none;\\n  position: relative;\\n  width: 52px;\\n  height: 30px;\\n  margin: 0;\\n  border-radius: 15px;\\n  background: #5e6680;\\n  transition: background-color 0.25s;\\n}\\ninput::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: 3px;\\n  left: 3px;\\n  width: 24px;\\n  height: 24px;\\n  border-radius: 50%;\\n  background: white;\\n  transition: translate 0.25s;\\n}\\ninput:checked {\\n  background: #4338ca;\\n}\\ninput:checked::before {\\n  translate: 22px 0;\\n}\\n.app > button {\\n  padding: 16px;\\n  border: 2px solid #4338ca;\\n  border-radius: 22px;\\n  background: none;\\n  color: #4338ca;\\n  font: 700 16px system-ui;\\n}");', solution: `body {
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
header {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 16px 0;
}
header img {
  width: 92px;
  height: 92px;
  border-radius: 50%;
  object-fit: cover;
}
h1 {
  margin: 0;
  font-size: 24px;
}
section {
  overflow: hidden;
  border-radius: 22px;
  background: #ffffff;
}
label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
}
label + label {
  border-top: 1px solid #f5f6fa;
}
input {
  appearance: none;
  position: relative;
  width: 52px;
  height: 30px;
  margin: 0;
  border-radius: 15px;
  background: #5e6680;
  transition: background-color 0.25s;
}
input::before {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: white;
  transition: translate 0.25s;
}
input:checked {
  background: #4338ca;
}
input:checked::before {
  translate: 22px 0;
}
.app > button {
  padding: 16px;
  border: 2px solid #4338ca;
  border-radius: 22px;
  background: none;
  color: #4338ca;
  font: 700 16px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-items`, `width`, `height`, `border-radius`, `object-fit`, `font-size`, `overflow`, `justify-content`, `align-items`, `border-top`, `appearance`, `position`, `transition`, `content`, `top`, `left`, `translate`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-items`, `width`, `height`, `border-radius`, `object-fit`, `font-size`, `overflow`, `justify-content`, `align-items`, `border-top`, `appearance`, `position`, `transition`, `content`, `top`, `left`, `translate`, `border`' } } },
    { h: { en: 'Settings: Omar Khan', hi: 'Settings: Omar Khan' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0e1016\`, letters \`#f2f3f7\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`header\`**: a grid, middle from left to right, \`10px\` between them, \`16px 0\` air inside
- **\`header img\`**: \`96px\` wide, \`96px\` high, corners \`26px\`, the picture fills its place without being squeezed
- **\`h1\`**: no margin, letters \`24px\` big
- **\`section\`**: what sticks out is cut off, corners \`10px\`, ground \`#1a1d27\`
- **\`label\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`17px 20px\` air inside
- **\`label + label\`**: line above \`1px solid #0e1016\`
- **\`input\`**: without the look of the browser, the reference for what lies on it, \`52px\` wide, \`30px\` high, no margin, corners \`15px\`, ground \`#a0a6b8\`, \`background-color\` changes in \`0.25s\`
- **\`input::before\`**: content \`""\`, lies freely on its parent, \`3px\` from the top, \`3px\` from the left, \`24px\` wide, \`24px\` high, round as a circle, ground \`white\`, \`translate\` changes in \`0.25s\`
- **\`input:checked\`**: ground \`#ffb545\`
- **\`input:checked::before\`**: moved by \`22px 0\`
- **\`.app > button\`**: \`16px\` air inside, border \`2px solid #ffb545\`, corners \`10px\`, no ground, letters \`#ffb545\`, font \`700 16px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0e1016\`, akshar \`#f2f3f7\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: ek grid, left-right se beech mein, beech mein \`10px\`, andar \`16px 0\` hawa
- **\`header img\`**: \`96px\` chauda, \`96px\` ooncha, kone \`26px\`, picture bina dabe apni jagah bhare
- **\`h1\`**: bina margin, akshar \`24px\` bade
- **\`section\`**: jo bahar nikle wo kata, kone \`10px\`, zameen \`#1a1d27\`
- **\`label\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`17px 20px\` hawa
- **\`label + label\`**: upar line \`1px solid #0e1016\`
- **\`input\`**: browser ke look ke bina, uske upar wali cheezon ka sandarbh, \`52px\` chauda, \`30px\` ooncha, bina margin, kone \`15px\`, zameen \`#a0a6b8\`, \`background-color\` \`0.25s\` mein badle
- **\`input::before\`**: content \`""\`, parent par aazaad, upar se \`3px\`, left se \`3px\`, \`24px\` chauda, \`24px\` ooncha, gol, circle jaisa, zameen \`white\`, \`translate\` \`0.25s\` mein badle
- **\`input:checked\`**: zameen \`#ffb545\`
- **\`input:checked::before\`**: \`22px 0\` khiska
- **\`.app > button\`**: andar \`16px\` hawa, border \`2px solid #ffb545\`, kone \`10px\`, bina zameen, akshar \`#ffb545\`, font \`700 16px system-ui\`` }, html: `<main class="app">
  <header>
    <img src="photos/code.jpg" alt="">
    <h1>Omar Khan</h1>
  </header>
  <section>
    <label>
      <span>Dark mode</span>
      <input type="checkbox" checked>
    </label>
    <label>
      <span>Darker mode</span>
      <input type="checkbox" checked>
    </label>
    <label>
      <span>Light mode</span>
      <input type="checkbox">
    </label>
  </section>
  <button>Log out</button>
</main>`, starter: `body {

}
.app {

}
header {

}
header img {

}
h1 {

}
section {

}
label {

}
label + label {

}
input {

}
input::before {

}
input:checked {

}
input:checked::before {

}
.app > button {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #0e1016;\\n  color: #f2f3f7;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  display: grid;\\n  justify-items: center;\\n  gap: 10px;\\n  padding: 16px 0;\\n}\\nheader img {\\n  width: 96px;\\n  height: 96px;\\n  border-radius: 26px;\\n  object-fit: cover;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 24px;\\n}\\nsection {\\n  overflow: hidden;\\n  border-radius: 10px;\\n  background: #1a1d27;\\n}\\nlabel {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 17px 20px;\\n}\\nlabel + label {\\n  border-top: 1px solid #0e1016;\\n}\\ninput {\\n  appearance: none;\\n  position: relative;\\n  width: 52px;\\n  height: 30px;\\n  margin: 0;\\n  border-radius: 15px;\\n  background: #a0a6b8;\\n  transition: background-color 0.25s;\\n}\\ninput::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: 3px;\\n  left: 3px;\\n  width: 24px;\\n  height: 24px;\\n  border-radius: 50%;\\n  background: white;\\n  transition: translate 0.25s;\\n}\\ninput:checked {\\n  background: #ffb545;\\n}\\ninput:checked::before {\\n  translate: 22px 0;\\n}\\n.app > button {\\n  padding: 16px;\\n  border: 2px solid #ffb545;\\n  border-radius: 10px;\\n  background: none;\\n  color: #ffb545;\\n  font: 700 16px system-ui;\\n}");', solution: `body {
  margin: 0;
  background: #0e1016;
  color: #f2f3f7;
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
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 16px 0;
}
header img {
  width: 96px;
  height: 96px;
  border-radius: 26px;
  object-fit: cover;
}
h1 {
  margin: 0;
  font-size: 24px;
}
section {
  overflow: hidden;
  border-radius: 10px;
  background: #1a1d27;
}
label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 17px 20px;
}
label + label {
  border-top: 1px solid #0e1016;
}
input {
  appearance: none;
  position: relative;
  width: 52px;
  height: 30px;
  margin: 0;
  border-radius: 15px;
  background: #a0a6b8;
  transition: background-color 0.25s;
}
input::before {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: white;
  transition: translate 0.25s;
}
input:checked {
  background: #ffb545;
}
input:checked::before {
  translate: 22px 0;
}
.app > button {
  padding: 16px;
  border: 2px solid #ffb545;
  border-radius: 10px;
  background: none;
  color: #ffb545;
  font: 700 16px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-items`, `width`, `height`, `border-radius`, `object-fit`, `font-size`, `overflow`, `justify-content`, `align-items`, `border-top`, `appearance`, `position`, `transition`, `content`, `top`, `left`, `translate`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-items`, `width`, `height`, `border-radius`, `object-fit`, `font-size`, `overflow`, `justify-content`, `align-items`, `border-top`, `appearance`, `position`, `transition`, `content`, `top`, `left`, `translate`, `border`' } } },
    { h: { en: 'Settings: Garden group', hi: 'Settings: Garden group' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef5ee\`, letters \`#16321f\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`header\`**: a grid, middle from left to right, \`10px\` between them, \`16px 0\` air inside
- **\`header img\`**: \`100px\` wide, \`100px\` high, round as a circle, the picture fills its place without being squeezed
- **\`h1\`**: no margin, letters \`24px\` big
- **\`section\`**: what sticks out is cut off, corners \`30px\`, ground \`#ffffff\`
- **\`label\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`18px 20px\` air inside
- **\`label + label\`**: line above \`1px solid #eef5ee\`
- **\`input\`**: without the look of the browser, the reference for what lies on it, \`52px\` wide, \`30px\` high, no margin, corners \`15px\`, ground \`#52705c\`, \`background-color\` changes in \`0.25s\`
- **\`input::before\`**: content \`""\`, lies freely on its parent, \`3px\` from the top, \`3px\` from the left, \`24px\` wide, \`24px\` high, round as a circle, ground \`white\`, \`translate\` changes in \`0.25s\`
- **\`input:checked\`**: ground \`#1f7a46\`
- **\`input:checked::before\`**: moved by \`22px 0\`
- **\`.app > button\`**: \`16px\` air inside, border \`2px solid #1f7a46\`, corners \`30px\`, no ground, letters \`#1f7a46\`, font \`700 16px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef5ee\`, akshar \`#16321f\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: ek grid, left-right se beech mein, beech mein \`10px\`, andar \`16px 0\` hawa
- **\`header img\`**: \`100px\` chauda, \`100px\` ooncha, gol, circle jaisa, picture bina dabe apni jagah bhare
- **\`h1\`**: bina margin, akshar \`24px\` bade
- **\`section\`**: jo bahar nikle wo kata, kone \`30px\`, zameen \`#ffffff\`
- **\`label\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`18px 20px\` hawa
- **\`label + label\`**: upar line \`1px solid #eef5ee\`
- **\`input\`**: browser ke look ke bina, uske upar wali cheezon ka sandarbh, \`52px\` chauda, \`30px\` ooncha, bina margin, kone \`15px\`, zameen \`#52705c\`, \`background-color\` \`0.25s\` mein badle
- **\`input::before\`**: content \`""\`, parent par aazaad, upar se \`3px\`, left se \`3px\`, \`24px\` chauda, \`24px\` ooncha, gol, circle jaisa, zameen \`white\`, \`translate\` \`0.25s\` mein badle
- **\`input:checked\`**: zameen \`#1f7a46\`
- **\`input:checked::before\`**: \`22px 0\` khiska
- **\`.app > button\`**: andar \`16px\` hawa, border \`2px solid #1f7a46\`, kone \`30px\`, bina zameen, akshar \`#1f7a46\`, font \`700 16px system-ui\`` }, html: `<main class="app">
  <header>
    <img src="photos/larch.jpg" alt="">
    <h1>Garden group</h1>
  </header>
  <section>
    <label>
      <span>Remind me to water</span>
      <input type="checkbox" checked>
    </label>
    <label>
      <span>Remind the others</span>
      <input type="checkbox" checked>
    </label>
    <label>
      <span>Mint alarm</span>
      <input type="checkbox">
    </label>
  </section>
  <button>Log out</button>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #eef5ee;\\n  color: #16321f;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  display: grid;\\n  justify-items: center;\\n  gap: 10px;\\n  padding: 16px 0;\\n}\\nheader img {\\n  width: 100px;\\n  height: 100px;\\n  border-radius: 50%;\\n  object-fit: cover;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 24px;\\n}\\nsection {\\n  overflow: hidden;\\n  border-radius: 30px;\\n  background: #ffffff;\\n}\\nlabel {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 18px 20px;\\n}\\nlabel + label {\\n  border-top: 1px solid #eef5ee;\\n}\\ninput {\\n  appearance: none;\\n  position: relative;\\n  width: 52px;\\n  height: 30px;\\n  margin: 0;\\n  border-radius: 15px;\\n  background: #52705c;\\n  transition: background-color 0.25s;\\n}\\ninput::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: 3px;\\n  left: 3px;\\n  width: 24px;\\n  height: 24px;\\n  border-radius: 50%;\\n  background: white;\\n  transition: translate 0.25s;\\n}\\ninput:checked {\\n  background: #1f7a46;\\n}\\ninput:checked::before {\\n  translate: 22px 0;\\n}\\n.app > button {\\n  padding: 16px;\\n  border: 2px solid #1f7a46;\\n  border-radius: 30px;\\n  background: none;\\n  color: #1f7a46;\\n  font: 700 16px system-ui;\\n}");`, solution: `body {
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
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 16px 0;
}
header img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
}
h1 {
  margin: 0;
  font-size: 24px;
}
section {
  overflow: hidden;
  border-radius: 30px;
  background: #ffffff;
}
label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 20px;
}
label + label {
  border-top: 1px solid #eef5ee;
}
input {
  appearance: none;
  position: relative;
  width: 52px;
  height: 30px;
  margin: 0;
  border-radius: 15px;
  background: #52705c;
  transition: background-color 0.25s;
}
input::before {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: white;
  transition: translate 0.25s;
}
input:checked {
  background: #1f7a46;
}
input:checked::before {
  translate: 22px 0;
}
.app > button {
  padding: 16px;
  border: 2px solid #1f7a46;
  border-radius: 30px;
  background: none;
  color: #1f7a46;
  font: 700 16px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-items`, `width`, `height`, `border-radius`, `object-fit`, `font-size`, `overflow`, `justify-content`, `align-items`, `border-top`, `appearance`, `position`, `transition`, `content`, `top`, `left`, `translate`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-items`, `width`, `height`, `border-radius`, `object-fit`, `font-size`, `overflow`, `justify-content`, `align-items`, `border-top`, `appearance`, `position`, `transition`, `content`, `top`, `left`, `translate`, `border`' } } },
    { h: { en: 'Settings: Bakery', hi: 'Settings: Bakery' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf4e9\`, letters \`#3a2714\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`header\`**: a grid, middle from left to right, \`10px\` between them, \`16px 0\` air inside
- **\`header img\`**: \`104px\` wide, \`104px\` high, corners \`10px\`, the picture fills its place without being squeezed
- **\`h1\`**: no margin, letters \`24px\` big
- **\`section\`**: what sticks out is cut off, corners \`4px\`, ground \`#ffffff\`
- **\`label\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`19px 20px\` air inside
- **\`label + label\`**: line above \`1px solid #fbf4e9\`
- **\`input\`**: without the look of the browser, the reference for what lies on it, \`52px\` wide, \`30px\` high, no margin, corners \`15px\`, ground \`#7a6450\`, \`background-color\` changes in \`0.25s\`
- **\`input::before\`**: content \`""\`, lies freely on its parent, \`3px\` from the top, \`3px\` from the left, \`24px\` wide, \`24px\` high, round as a circle, ground \`white\`, \`translate\` changes in \`0.25s\`
- **\`input:checked\`**: ground \`#b4511d\`
- **\`input:checked::before\`**: moved by \`22px 0\`
- **\`.app > button\`**: \`16px\` air inside, border \`2px solid #b4511d\`, corners \`4px\`, no ground, letters \`#b4511d\`, font \`700 16px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf4e9\`, akshar \`#3a2714\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: ek grid, left-right se beech mein, beech mein \`10px\`, andar \`16px 0\` hawa
- **\`header img\`**: \`104px\` chauda, \`104px\` ooncha, kone \`10px\`, picture bina dabe apni jagah bhare
- **\`h1\`**: bina margin, akshar \`24px\` bade
- **\`section\`**: jo bahar nikle wo kata, kone \`4px\`, zameen \`#ffffff\`
- **\`label\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`19px 20px\` hawa
- **\`label + label\`**: upar line \`1px solid #fbf4e9\`
- **\`input\`**: browser ke look ke bina, uske upar wali cheezon ka sandarbh, \`52px\` chauda, \`30px\` ooncha, bina margin, kone \`15px\`, zameen \`#7a6450\`, \`background-color\` \`0.25s\` mein badle
- **\`input::before\`**: content \`""\`, parent par aazaad, upar se \`3px\`, left se \`3px\`, \`24px\` chauda, \`24px\` ooncha, gol, circle jaisa, zameen \`white\`, \`translate\` \`0.25s\` mein badle
- **\`input:checked\`**: zameen \`#b4511d\`
- **\`input:checked::before\`**: \`22px 0\` khiska
- **\`.app > button\`**: andar \`16px\` hawa, border \`2px solid #b4511d\`, kone \`4px\`, bina zameen, akshar \`#b4511d\`, font \`700 16px system-ui\`` }, html: `<main class="app">
  <header>
    <img src="photos/croissant.jpg" alt="">
    <h1>Bakery</h1>
  </header>
  <section>
    <label>
      <span>Wake me at two</span>
      <input type="checkbox" checked>
    </label>
    <label>
      <span>Show what is left</span>
      <input type="checkbox" checked>
    </label>
    <label>
      <span>Take orders on Sunday</span>
      <input type="checkbox">
    </label>
  </section>
  <button>Log out</button>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf4e9;\\n  color: #3a2714;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  display: grid;\\n  justify-items: center;\\n  gap: 10px;\\n  padding: 16px 0;\\n}\\nheader img {\\n  width: 104px;\\n  height: 104px;\\n  border-radius: 10px;\\n  object-fit: cover;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 24px;\\n}\\nsection {\\n  overflow: hidden;\\n  border-radius: 4px;\\n  background: #ffffff;\\n}\\nlabel {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 19px 20px;\\n}\\nlabel + label {\\n  border-top: 1px solid #fbf4e9;\\n}\\ninput {\\n  appearance: none;\\n  position: relative;\\n  width: 52px;\\n  height: 30px;\\n  margin: 0;\\n  border-radius: 15px;\\n  background: #7a6450;\\n  transition: background-color 0.25s;\\n}\\ninput::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: 3px;\\n  left: 3px;\\n  width: 24px;\\n  height: 24px;\\n  border-radius: 50%;\\n  background: white;\\n  transition: translate 0.25s;\\n}\\ninput:checked {\\n  background: #b4511d;\\n}\\ninput:checked::before {\\n  translate: 22px 0;\\n}\\n.app > button {\\n  padding: 16px;\\n  border: 2px solid #b4511d;\\n  border-radius: 4px;\\n  background: none;\\n  color: #b4511d;\\n  font: 700 16px system-ui;\\n}");', solution: `body {
  margin: 0;
  background: #fbf4e9;
  color: #3a2714;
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
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 16px 0;
}
header img {
  width: 104px;
  height: 104px;
  border-radius: 10px;
  object-fit: cover;
}
h1 {
  margin: 0;
  font-size: 24px;
}
section {
  overflow: hidden;
  border-radius: 4px;
  background: #ffffff;
}
label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 19px 20px;
}
label + label {
  border-top: 1px solid #fbf4e9;
}
input {
  appearance: none;
  position: relative;
  width: 52px;
  height: 30px;
  margin: 0;
  border-radius: 15px;
  background: #7a6450;
  transition: background-color 0.25s;
}
input::before {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: white;
  transition: translate 0.25s;
}
input:checked {
  background: #b4511d;
}
input:checked::before {
  translate: 22px 0;
}
.app > button {
  padding: 16px;
  border: 2px solid #b4511d;
  border-radius: 4px;
  background: none;
  color: #b4511d;
  font: 700 16px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-items`, `width`, `height`, `border-radius`, `object-fit`, `font-size`, `overflow`, `justify-content`, `align-items`, `border-top`, `appearance`, `position`, `transition`, `content`, `top`, `left`, `translate`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-items`, `width`, `height`, `border-radius`, `object-fit`, `font-size`, `overflow`, `justify-content`, `align-items`, `border-top`, `appearance`, `position`, `transition`, `content`, `top`, `left`, `translate`, `border`' } } },
    { h: { en: 'Settings: Mr Whiskers', hi: 'Settings: Mr Whiskers' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fdf0f3\`, letters \`#4a1329\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`header\`**: a grid, middle from left to right, \`10px\` between them, \`16px 0\` air inside
- **\`header img\`**: \`108px\` wide, \`108px\` high, corners \`40px\`, the picture fills its place without being squeezed
- **\`h1\`**: no margin, letters \`24px\` big
- **\`section\`**: what sticks out is cut off, corners \`18px\`, ground \`#ffffff\`
- **\`label\`**: its children side by side, the first at the very left, the last at the very right, middle from top to bottom, \`20px 20px\` air inside
- **\`label + label\`**: line above \`1px solid #fdf0f3\`
- **\`input\`**: without the look of the browser, the reference for what lies on it, \`52px\` wide, \`30px\` high, no margin, corners \`15px\`, ground \`#8a5367\`, \`background-color\` changes in \`0.25s\`
- **\`input::before\`**: content \`""\`, lies freely on its parent, \`3px\` from the top, \`3px\` from the left, \`24px\` wide, \`24px\` high, round as a circle, ground \`white\`, \`translate\` changes in \`0.25s\`
- **\`input:checked\`**: ground \`#c2255c\`
- **\`input:checked::before\`**: moved by \`22px 0\`
- **\`.app > button\`**: \`16px\` air inside, border \`2px solid #c2255c\`, corners \`18px\`, no ground, letters \`#c2255c\`, font \`700 16px system-ui\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fdf0f3\`, akshar \`#4a1329\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: ek grid, left-right se beech mein, beech mein \`10px\`, andar \`16px 0\` hawa
- **\`header img\`**: \`108px\` chauda, \`108px\` ooncha, kone \`40px\`, picture bina dabe apni jagah bhare
- **\`h1\`**: bina margin, akshar \`24px\` bade
- **\`section\`**: jo bahar nikle wo kata, kone \`18px\`, zameen \`#ffffff\`
- **\`label\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, andar \`20px 20px\` hawa
- **\`label + label\`**: upar line \`1px solid #fdf0f3\`
- **\`input\`**: browser ke look ke bina, uske upar wali cheezon ka sandarbh, \`52px\` chauda, \`30px\` ooncha, bina margin, kone \`15px\`, zameen \`#8a5367\`, \`background-color\` \`0.25s\` mein badle
- **\`input::before\`**: content \`""\`, parent par aazaad, upar se \`3px\`, left se \`3px\`, \`24px\` chauda, \`24px\` ooncha, gol, circle jaisa, zameen \`white\`, \`translate\` \`0.25s\` mein badle
- **\`input:checked\`**: zameen \`#c2255c\`
- **\`input:checked::before\`**: \`22px 0\` khiska
- **\`.app > button\`**: andar \`16px\` hawa, border \`2px solid #c2255c\`, kone \`18px\`, bina zameen, akshar \`#c2255c\`, font \`700 16px system-ui\`` }, html: `<main class="app">
  <header>
    <img src="photos/cat.jpg" alt="">
    <h1>Mr Whiskers</h1>
  </header>
  <section>
    <label>
      <span>Food at five</span>
      <input type="checkbox" checked>
    </label>
    <label>
      <span>Food at six</span>
      <input type="checkbox" checked>
    </label>
    <label>
      <span>Hoover</span>
      <input type="checkbox">
    </label>
  </section>
  <button>Log out</button>
</main>`, starter: `body {

}
.app {

}
header {

}
header img {

}
h1 {

}
section {

}
label {

}
label + label {

}
input {

}
input::before {

}
input:checked {

}
input:checked::before {

}
.app > button {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fdf0f3;\\n  color: #4a1329;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  display: grid;\\n  justify-items: center;\\n  gap: 10px;\\n  padding: 16px 0;\\n}\\nheader img {\\n  width: 108px;\\n  height: 108px;\\n  border-radius: 40px;\\n  object-fit: cover;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 24px;\\n}\\nsection {\\n  overflow: hidden;\\n  border-radius: 18px;\\n  background: #ffffff;\\n}\\nlabel {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  padding: 20px 20px;\\n}\\nlabel + label {\\n  border-top: 1px solid #fdf0f3;\\n}\\ninput {\\n  appearance: none;\\n  position: relative;\\n  width: 52px;\\n  height: 30px;\\n  margin: 0;\\n  border-radius: 15px;\\n  background: #8a5367;\\n  transition: background-color 0.25s;\\n}\\ninput::before {\\n  content: \\"\\";\\n  position: absolute;\\n  top: 3px;\\n  left: 3px;\\n  width: 24px;\\n  height: 24px;\\n  border-radius: 50%;\\n  background: white;\\n  transition: translate 0.25s;\\n}\\ninput:checked {\\n  background: #c2255c;\\n}\\ninput:checked::before {\\n  translate: 22px 0;\\n}\\n.app > button {\\n  padding: 16px;\\n  border: 2px solid #c2255c;\\n  border-radius: 18px;\\n  background: none;\\n  color: #c2255c;\\n  font: 700 16px system-ui;\\n}");', solution: `body {
  margin: 0;
  background: #fdf0f3;
  color: #4a1329;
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
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 16px 0;
}
header img {
  width: 108px;
  height: 108px;
  border-radius: 40px;
  object-fit: cover;
}
h1 {
  margin: 0;
  font-size: 24px;
}
section {
  overflow: hidden;
  border-radius: 18px;
  background: #ffffff;
}
label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 20px;
}
label + label {
  border-top: 1px solid #fdf0f3;
}
input {
  appearance: none;
  position: relative;
  width: 52px;
  height: 30px;
  margin: 0;
  border-radius: 15px;
  background: #8a5367;
  transition: background-color 0.25s;
}
input::before {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: white;
  transition: translate 0.25s;
}
input:checked {
  background: #c2255c;
}
input:checked::before {
  translate: 22px 0;
}
.app > button {
  padding: 16px;
  border: 2px solid #c2255c;
  border-radius: 18px;
  background: none;
  color: #c2255c;
  font: 700 16px system-ui;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-items`, `width`, `height`, `border-radius`, `object-fit`, `font-size`, `overflow`, `justify-content`, `align-items`, `border-top`, `appearance`, `position`, `transition`, `content`, `top`, `left`, `translate`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-items`, `width`, `height`, `border-radius`, `object-fit`, `font-size`, `overflow`, `justify-content`, `align-items`, `border-top`, `appearance`, `position`, `transition`, `content`, `top`, `left`, `translate`, `border`' } } },
  ],
};
