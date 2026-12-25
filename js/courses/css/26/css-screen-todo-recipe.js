export default {
  id: 'css-screen-todo-recipe',
  title: { en: 'App screens: to-do and recipe', hi: 'App screens: To-do aur Recipe' },
  blocks: [
    { en: 'Screens of phone apps. Each one is a column (`.app`) with the same air between everything. Five apps for each kind: other colours, other corners, other letters, and the same skeleton underneath.', hi: 'Phone apps ki screens. Har ek column (`.app`) hai, sabke beech barabar hawa. Har kind ki paanch apps: alag rang, alag kone, alag akshar, neeche wahi dhaancha.' },
    { h: { en: 'To-do: Thursday', hi: 'To-do: Thursday' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf4e9\`, letters \`#3a2714\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`.app\`**: the reference for what lies on it
- **\`h1\`**: no margin, letters \`36px\` big, line height \`1.1\`
- **\`ul\`**: a grid, \`10px\` between them, no margin, no padding, no points
- **\`li label\`**: its children side by side, middle from top to bottom, \`14px\` between them, \`16px 18px\` air inside, corners \`22px\`, ground \`#ffffff\`, the hand as pointer, \`opacity\` changes in \`0.25s\`
- **\`li label:has(:checked)\`**: opacity \`0.5\`, crossed out
- **\`li input\`**: \`22px\` wide, \`22px\` high, colour of the tick \`#b4511d\`
- **\`.app > button\`**: stays on the screen, \`20px\` from the right, \`22px\` from the bottom, \`62px\` wide, \`62px\` high, no border, round as a circle, ground \`#b4511d\`, letters \`#ffffff\`, letters \`32px\` big, line height \`1\`, shadow \`0 12px 26px rgb(0 0 0 / 30%)\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf4e9\`, akshar \`#3a2714\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: uske upar wali cheezon ka sandarbh
- **\`h1\`**: bina margin, akshar \`36px\` bade, line height \`1.1\`
- **\`ul\`**: ek grid, beech mein \`10px\`, bina margin, bina padding, bina points
- **\`li label\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`14px\`, andar \`16px 18px\` hawa, kone \`22px\`, zameen \`#ffffff\`, pointer haath ban jaaye, \`opacity\` \`0.25s\` mein badle
- **\`li label:has(:checked)\`**: opacity \`0.5\`, kata hua
- **\`li input\`**: \`22px\` chauda, \`22px\` ooncha, tick ka rang \`#b4511d\`
- **\`.app > button\`**: screen par tika, right se \`20px\`, neeche se \`22px\`, \`62px\` chauda, \`62px\` ooncha, bina border, gol, circle jaisa, zameen \`#b4511d\`, akshar \`#ffffff\`, akshar \`32px\` bade, line height \`1\`, shadow \`0 12px 26px rgb(0 0 0 / 30%)\`` }, html: `<main class="app">
  <h1>Thursday</h1>
  <ul>
    <li>
      <label>
        <input type="checkbox" checked> Bread</label>
      </li>
      <li>
        <label>
          <input type="checkbox" checked> Call the bank</label>
        </li>
        <li>
          <label>
            <input type="checkbox"> Call the bank again</label>
          </li>
          <li>
            <label>
              <input type="checkbox"> Rest</label>
            </li>
          </ul>
          <button aria-label="Add">+</button>
        </main>`, starter: `body {

}
.app {

}
.app {

}
h1 {

}
ul {

}
li label {

}
li label:has(:checked) {

}
li input {

}
.app > button {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf4e9;\\n  color: #3a2714;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  position: relative;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 36px;\\n  line-height: 1.1;\\n}\\nul {\\n  display: grid;\\n  gap: 10px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli label {\\n  display: flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 16px 18px;\\n  border-radius: 22px;\\n  background: #ffffff;\\n  cursor: pointer;\\n  transition: opacity 0.25s;\\n}\\nli label:has(:checked) {\\n  opacity: 0.5;\\n  text-decoration: line-through;\\n}\\nli input {\\n  width: 22px;\\n  height: 22px;\\n  accent-color: #b4511d;\\n}\\n.app > button {\\n  position: fixed;\\n  right: 20px;\\n  bottom: 22px;\\n  width: 62px;\\n  height: 62px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #b4511d;\\n  color: #ffffff;\\n  font-size: 32px;\\n  line-height: 1;\\n  box-shadow: 0 12px 26px rgb(0 0 0 / 30%);\\n}");', solution: `body {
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
.app {
  position: relative;
}
h1 {
  margin: 0;
  font-size: 36px;
  line-height: 1.1;
}
ul {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li label {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 22px;
  background: #ffffff;
  cursor: pointer;
  transition: opacity 0.25s;
}
li label:has(:checked) {
  opacity: 0.5;
  text-decoration: line-through;
}
li input {
  width: 22px;
  height: 22px;
  accent-color: #b4511d;
}
.app > button {
  position: fixed;
  right: 20px;
  bottom: 22px;
  width: 62px;
  height: 62px;
  border: 0;
  border-radius: 50%;
  background: #b4511d;
  color: #ffffff;
  font-size: 32px;
  line-height: 1;
  box-shadow: 0 12px 26px rgb(0 0 0 / 30%);
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `font-size`, `line-height`, `list-style`, `align-items`, `border-radius`, `cursor`, `transition`, `opacity`, `text-decoration`, `width`, `height`, `accent-color`, `right`, `bottom`, `border`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `font-size`, `line-height`, `list-style`, `align-items`, `border-radius`, `cursor`, `transition`, `opacity`, `text-decoration`, `width`, `height`, `accent-color`, `right`, `bottom`, `border`, `box-shadow`' } } },
    { h: { en: 'To-do: Before the trip', hi: 'To-do: Before the trip' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#ebf4ff\`, letters \`#10294d\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`.app\`**: the reference for what lies on it
- **\`h1\`**: no margin, letters \`37px\` big, line height \`1.1\`
- **\`ul\`**: a grid, \`10px\` between them, no margin, no padding, no points
- **\`li label\`**: its children side by side, middle from top to bottom, \`14px\` between them, \`17px 18px\` air inside, corners \`10px\`, ground \`#ffffff\`, the hand as pointer, \`opacity\` changes in \`0.25s\`
- **\`li label:has(:checked)\`**: opacity \`0.5\`, crossed out
- **\`li input\`**: \`22px\` wide, \`22px\` high, colour of the tick \`#1c64d1\`
- **\`.app > button\`**: stays on the screen, \`21px\` from the right, \`23px\` from the bottom, \`62px\` wide, \`62px\` high, no border, corners \`18px\`, ground \`#1c64d1\`, letters \`#ffffff\`, letters \`32px\` big, line height \`1\`, shadow \`0 12px 26px rgb(0 0 0 / 30%)\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#ebf4ff\`, akshar \`#10294d\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: uske upar wali cheezon ka sandarbh
- **\`h1\`**: bina margin, akshar \`37px\` bade, line height \`1.1\`
- **\`ul\`**: ek grid, beech mein \`10px\`, bina margin, bina padding, bina points
- **\`li label\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`14px\`, andar \`17px 18px\` hawa, kone \`10px\`, zameen \`#ffffff\`, pointer haath ban jaaye, \`opacity\` \`0.25s\` mein badle
- **\`li label:has(:checked)\`**: opacity \`0.5\`, kata hua
- **\`li input\`**: \`22px\` chauda, \`22px\` ooncha, tick ka rang \`#1c64d1\`
- **\`.app > button\`**: screen par tika, right se \`21px\`, neeche se \`23px\`, \`62px\` chauda, \`62px\` ooncha, bina border, kone \`18px\`, zameen \`#1c64d1\`, akshar \`#ffffff\`, akshar \`32px\` bade, line height \`1\`, shadow \`0 12px 26px rgb(0 0 0 / 30%)\`` }, html: `<main class="app">
  <h1>Before the trip</h1>
  <ul>
    <li>
      <label>
        <input type="checkbox" checked> Passport</label>
      </li>
      <li>
        <label>
          <input type="checkbox"> Water the plants</label>
        </li>
        <li>
          <label>
            <input type="checkbox"> Key to Omar</label>
          </li>
          <li>
            <label>
              <input type="checkbox"> Really the passport</label>
            </li>
          </ul>
          <button aria-label="Add">+</button>
        </main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #ebf4ff;\\n  color: #10294d;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  position: relative;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 37px;\\n  line-height: 1.1;\\n}\\nul {\\n  display: grid;\\n  gap: 10px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli label {\\n  display: flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 17px 18px;\\n  border-radius: 10px;\\n  background: #ffffff;\\n  cursor: pointer;\\n  transition: opacity 0.25s;\\n}\\nli label:has(:checked) {\\n  opacity: 0.5;\\n  text-decoration: line-through;\\n}\\nli input {\\n  width: 22px;\\n  height: 22px;\\n  accent-color: #1c64d1;\\n}\\n.app > button {\\n  position: fixed;\\n  right: 21px;\\n  bottom: 23px;\\n  width: 62px;\\n  height: 62px;\\n  border: 0;\\n  border-radius: 18px;\\n  background: #1c64d1;\\n  color: #ffffff;\\n  font-size: 32px;\\n  line-height: 1;\\n  box-shadow: 0 12px 26px rgb(0 0 0 / 30%);\\n}");', solution: `body {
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
.app {
  position: relative;
}
h1 {
  margin: 0;
  font-size: 37px;
  line-height: 1.1;
}
ul {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li label {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 17px 18px;
  border-radius: 10px;
  background: #ffffff;
  cursor: pointer;
  transition: opacity 0.25s;
}
li label:has(:checked) {
  opacity: 0.5;
  text-decoration: line-through;
}
li input {
  width: 22px;
  height: 22px;
  accent-color: #1c64d1;
}
.app > button {
  position: fixed;
  right: 21px;
  bottom: 23px;
  width: 62px;
  height: 62px;
  border: 0;
  border-radius: 18px;
  background: #1c64d1;
  color: #ffffff;
  font-size: 32px;
  line-height: 1;
  box-shadow: 0 12px 26px rgb(0 0 0 / 30%);
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `font-size`, `line-height`, `list-style`, `align-items`, `border-radius`, `cursor`, `transition`, `opacity`, `text-decoration`, `width`, `height`, `accent-color`, `right`, `bottom`, `border`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `font-size`, `line-height`, `list-style`, `align-items`, `border-radius`, `cursor`, `transition`, `opacity`, `text-decoration`, `width`, `height`, `accent-color`, `right`, `bottom`, `border`, `box-shadow`' } } },
    { h: { en: 'To-do: Exam plan', hi: 'To-do: Exam plan' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#150f26\`, letters \`#f1ecff\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`.app\`**: the reference for what lies on it
- **\`h1\`**: no margin, letters \`38px\` big, line height \`1.1\`
- **\`ul\`**: a grid, \`10px\` between them, no margin, no padding, no points
- **\`li label\`**: its children side by side, middle from top to bottom, \`14px\` between them, \`18px 18px\` air inside, corners \`30px\`, ground \`#221a3a\`, the hand as pointer, \`opacity\` changes in \`0.25s\`
- **\`li label:has(:checked)\`**: opacity \`0.5\`, crossed out
- **\`li input\`**: \`22px\` wide, \`22px\` high, colour of the tick \`#a98bff\`
- **\`.app > button\`**: stays on the screen, \`22px\` from the right, \`24px\` from the bottom, \`62px\` wide, \`62px\` high, no border, round as a circle, ground \`#a98bff\`, letters \`#160a35\`, letters \`32px\` big, line height \`1\`, shadow \`0 12px 26px rgb(0 0 0 / 30%)\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#150f26\`, akshar \`#f1ecff\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: uske upar wali cheezon ka sandarbh
- **\`h1\`**: bina margin, akshar \`38px\` bade, line height \`1.1\`
- **\`ul\`**: ek grid, beech mein \`10px\`, bina margin, bina padding, bina points
- **\`li label\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`14px\`, andar \`18px 18px\` hawa, kone \`30px\`, zameen \`#221a3a\`, pointer haath ban jaaye, \`opacity\` \`0.25s\` mein badle
- **\`li label:has(:checked)\`**: opacity \`0.5\`, kata hua
- **\`li input\`**: \`22px\` chauda, \`22px\` ooncha, tick ka rang \`#a98bff\`
- **\`.app > button\`**: screen par tika, right se \`22px\`, neeche se \`24px\`, \`62px\` chauda, \`62px\` ooncha, bina border, gol, circle jaisa, zameen \`#a98bff\`, akshar \`#160a35\`, akshar \`32px\` bade, line height \`1\`, shadow \`0 12px 26px rgb(0 0 0 / 30%)\`` }, html: `<main class="app">
  <h1>Exam plan</h1>
  <ul>
    <li>
      <label>
        <input type="checkbox"> Grid, once more</label>
      </li>
      <li>
        <label>
          <input type="checkbox"> Two old papers</label>
        </li>
        <li>
          <label>
            <input type="checkbox"> Sleep before eleven</label>
          </li>
        </ul>
        <button aria-label="Add">+</button>
      </main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #150f26;\\n  color: #f1ecff;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  position: relative;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 38px;\\n  line-height: 1.1;\\n}\\nul {\\n  display: grid;\\n  gap: 10px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli label {\\n  display: flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 18px 18px;\\n  border-radius: 30px;\\n  background: #221a3a;\\n  cursor: pointer;\\n  transition: opacity 0.25s;\\n}\\nli label:has(:checked) {\\n  opacity: 0.5;\\n  text-decoration: line-through;\\n}\\nli input {\\n  width: 22px;\\n  height: 22px;\\n  accent-color: #a98bff;\\n}\\n.app > button {\\n  position: fixed;\\n  right: 22px;\\n  bottom: 24px;\\n  width: 62px;\\n  height: 62px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #a98bff;\\n  color: #160a35;\\n  font-size: 32px;\\n  line-height: 1;\\n  box-shadow: 0 12px 26px rgb(0 0 0 / 30%);\\n}");`, solution: `body {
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
.app {
  position: relative;
}
h1 {
  margin: 0;
  font-size: 38px;
  line-height: 1.1;
}
ul {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li label {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 18px;
  border-radius: 30px;
  background: #221a3a;
  cursor: pointer;
  transition: opacity 0.25s;
}
li label:has(:checked) {
  opacity: 0.5;
  text-decoration: line-through;
}
li input {
  width: 22px;
  height: 22px;
  accent-color: #a98bff;
}
.app > button {
  position: fixed;
  right: 22px;
  bottom: 24px;
  width: 62px;
  height: 62px;
  border: 0;
  border-radius: 50%;
  background: #a98bff;
  color: #160a35;
  font-size: 32px;
  line-height: 1;
  box-shadow: 0 12px 26px rgb(0 0 0 / 30%);
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `font-size`, `line-height`, `list-style`, `align-items`, `border-radius`, `cursor`, `transition`, `opacity`, `text-decoration`, `width`, `height`, `accent-color`, `right`, `bottom`, `border`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `font-size`, `line-height`, `list-style`, `align-items`, `border-radius`, `cursor`, `transition`, `opacity`, `text-decoration`, `width`, `height`, `accent-color`, `right`, `bottom`, `border`, `box-shadow`' } } },
    { h: { en: 'To-do: Repair day', hi: 'To-do: Repair day' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eeeeec\`, letters \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`.app\`**: the reference for what lies on it
- **\`h1\`**: no margin, letters \`39px\` big, line height \`1.1\`
- **\`ul\`**: a grid, \`10px\` between them, no margin, no padding, no points
- **\`li label\`**: its children side by side, middle from top to bottom, \`14px\` between them, \`19px 18px\` air inside, corners \`4px\`, ground \`#ffffff\`, the hand as pointer, \`opacity\` changes in \`0.25s\`
- **\`li label:has(:checked)\`**: opacity \`0.5\`, crossed out
- **\`li input\`**: \`22px\` wide, \`22px\` high, colour of the tick \`#d0381f\`
- **\`.app > button\`**: stays on the screen, \`23px\` from the right, \`25px\` from the bottom, \`62px\` wide, \`62px\` high, no border, corners \`8px\`, ground \`#d0381f\`, letters \`#ffffff\`, letters \`32px\` big, line height \`1\`, shadow \`0 12px 26px rgb(0 0 0 / 30%)\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eeeeec\`, akshar \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: uske upar wali cheezon ka sandarbh
- **\`h1\`**: bina margin, akshar \`39px\` bade, line height \`1.1\`
- **\`ul\`**: ek grid, beech mein \`10px\`, bina margin, bina padding, bina points
- **\`li label\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`14px\`, andar \`19px 18px\` hawa, kone \`4px\`, zameen \`#ffffff\`, pointer haath ban jaaye, \`opacity\` \`0.25s\` mein badle
- **\`li label:has(:checked)\`**: opacity \`0.5\`, kata hua
- **\`li input\`**: \`22px\` chauda, \`22px\` ooncha, tick ka rang \`#d0381f\`
- **\`.app > button\`**: screen par tika, right se \`23px\`, neeche se \`25px\`, \`62px\` chauda, \`62px\` ooncha, bina border, kone \`8px\`, zameen \`#d0381f\`, akshar \`#ffffff\`, akshar \`32px\` bade, line height \`1\`, shadow \`0 12px 26px rgb(0 0 0 / 30%)\`` }, html: `<main class="app">
  <h1>Repair day</h1>
  <ul>
    <li>
      <label>
        <input type="checkbox" checked> The lamp</label>
      </li>
      <li>
        <label>
          <input type="checkbox" checked> The chair that talks</label>
        </li>
        <li>
          <label>
            <input type="checkbox"> The other lamp</label>
          </li>
        </ul>
        <button aria-label="Add">+</button>
      </main>`, starter: `body {

}
.app {

}
.app {

}
h1 {

}
ul {

}
li label {

}
li label:has(:checked) {

}
li input {

}
.app > button {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eeeeec;\\n  color: #222220;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  position: relative;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 39px;\\n  line-height: 1.1;\\n}\\nul {\\n  display: grid;\\n  gap: 10px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli label {\\n  display: flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 19px 18px;\\n  border-radius: 4px;\\n  background: #ffffff;\\n  cursor: pointer;\\n  transition: opacity 0.25s;\\n}\\nli label:has(:checked) {\\n  opacity: 0.5;\\n  text-decoration: line-through;\\n}\\nli input {\\n  width: 22px;\\n  height: 22px;\\n  accent-color: #d0381f;\\n}\\n.app > button {\\n  position: fixed;\\n  right: 23px;\\n  bottom: 25px;\\n  width: 62px;\\n  height: 62px;\\n  border: 0;\\n  border-radius: 8px;\\n  background: #d0381f;\\n  color: #ffffff;\\n  font-size: 32px;\\n  line-height: 1;\\n  box-shadow: 0 12px 26px rgb(0 0 0 / 30%);\\n}");', solution: `body {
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
  position: relative;
}
h1 {
  margin: 0;
  font-size: 39px;
  line-height: 1.1;
}
ul {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li label {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 19px 18px;
  border-radius: 4px;
  background: #ffffff;
  cursor: pointer;
  transition: opacity 0.25s;
}
li label:has(:checked) {
  opacity: 0.5;
  text-decoration: line-through;
}
li input {
  width: 22px;
  height: 22px;
  accent-color: #d0381f;
}
.app > button {
  position: fixed;
  right: 23px;
  bottom: 25px;
  width: 62px;
  height: 62px;
  border: 0;
  border-radius: 8px;
  background: #d0381f;
  color: #ffffff;
  font-size: 32px;
  line-height: 1;
  box-shadow: 0 12px 26px rgb(0 0 0 / 30%);
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `font-size`, `line-height`, `list-style`, `align-items`, `border-radius`, `cursor`, `transition`, `opacity`, `text-decoration`, `width`, `height`, `accent-color`, `right`, `bottom`, `border`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `font-size`, `line-height`, `list-style`, `align-items`, `border-radius`, `cursor`, `transition`, `opacity`, `text-decoration`, `width`, `height`, `accent-color`, `right`, `bottom`, `border`, `box-shadow`' } } },
    { h: { en: 'To-do: Sunday', hi: 'To-do: Sunday' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fff8dc\`, letters \`#332a05\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`.app\`**: the reference for what lies on it
- **\`h1\`**: no margin, letters \`40px\` big, line height \`1.1\`
- **\`ul\`**: a grid, \`10px\` between them, no margin, no padding, no points
- **\`li label\`**: its children side by side, middle from top to bottom, \`14px\` between them, \`20px 18px\` air inside, corners \`18px\`, ground \`#ffffff\`, the hand as pointer, \`opacity\` changes in \`0.25s\`
- **\`li label:has(:checked)\`**: opacity \`0.5\`, crossed out
- **\`li input\`**: \`22px\` wide, \`22px\` high, colour of the tick \`#f0b400\`
- **\`.app > button\`**: stays on the screen, \`24px\` from the right, \`26px\` from the bottom, \`62px\` wide, \`62px\` high, no border, corners \`22px\`, ground \`#f0b400\`, letters \`#2a2100\`, letters \`32px\` big, line height \`1\`, shadow \`0 12px 26px rgb(0 0 0 / 30%)\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fff8dc\`, akshar \`#332a05\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: uske upar wali cheezon ka sandarbh
- **\`h1\`**: bina margin, akshar \`40px\` bade, line height \`1.1\`
- **\`ul\`**: ek grid, beech mein \`10px\`, bina margin, bina padding, bina points
- **\`li label\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`14px\`, andar \`20px 18px\` hawa, kone \`18px\`, zameen \`#ffffff\`, pointer haath ban jaaye, \`opacity\` \`0.25s\` mein badle
- **\`li label:has(:checked)\`**: opacity \`0.5\`, kata hua
- **\`li input\`**: \`22px\` chauda, \`22px\` ooncha, tick ka rang \`#f0b400\`
- **\`.app > button\`**: screen par tika, right se \`24px\`, neeche se \`26px\`, \`62px\` chauda, \`62px\` ooncha, bina border, kone \`22px\`, zameen \`#f0b400\`, akshar \`#2a2100\`, akshar \`32px\` bade, line height \`1\`, shadow \`0 12px 26px rgb(0 0 0 / 30%)\`` }, html: `<main class="app">
  <h1>Sunday</h1>
  <ul>
    <li>
      <label>
        <input type="checkbox" checked> Nothing</label>
      </li>
      <li>
        <label>
          <input type="checkbox"> More of it</label>
        </li>
        <li>
          <label>
            <input type="checkbox"> Soup</label>
          </li>
        </ul>
        <button aria-label="Add">+</button>
      </main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fff8dc;\\n  color: #332a05;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  position: relative;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 40px;\\n  line-height: 1.1;\\n}\\nul {\\n  display: grid;\\n  gap: 10px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli label {\\n  display: flex;\\n  align-items: center;\\n  gap: 14px;\\n  padding: 20px 18px;\\n  border-radius: 18px;\\n  background: #ffffff;\\n  cursor: pointer;\\n  transition: opacity 0.25s;\\n}\\nli label:has(:checked) {\\n  opacity: 0.5;\\n  text-decoration: line-through;\\n}\\nli input {\\n  width: 22px;\\n  height: 22px;\\n  accent-color: #f0b400;\\n}\\n.app > button {\\n  position: fixed;\\n  right: 24px;\\n  bottom: 26px;\\n  width: 62px;\\n  height: 62px;\\n  border: 0;\\n  border-radius: 22px;\\n  background: #f0b400;\\n  color: #2a2100;\\n  font-size: 32px;\\n  line-height: 1;\\n  box-shadow: 0 12px 26px rgb(0 0 0 / 30%);\\n}");', solution: `body {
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
  position: relative;
}
h1 {
  margin: 0;
  font-size: 40px;
  line-height: 1.1;
}
ul {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li label {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px 18px;
  border-radius: 18px;
  background: #ffffff;
  cursor: pointer;
  transition: opacity 0.25s;
}
li label:has(:checked) {
  opacity: 0.5;
  text-decoration: line-through;
}
li input {
  width: 22px;
  height: 22px;
  accent-color: #f0b400;
}
.app > button {
  position: fixed;
  right: 24px;
  bottom: 26px;
  width: 62px;
  height: 62px;
  border: 0;
  border-radius: 22px;
  background: #f0b400;
  color: #2a2100;
  font-size: 32px;
  line-height: 1;
  box-shadow: 0 12px 26px rgb(0 0 0 / 30%);
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `font-size`, `line-height`, `list-style`, `align-items`, `border-radius`, `cursor`, `transition`, `opacity`, `text-decoration`, `width`, `height`, `accent-color`, `right`, `bottom`, `border`, `box-shadow`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `position`, `font-size`, `line-height`, `list-style`, `align-items`, `border-radius`, `cursor`, `transition`, `opacity`, `text-decoration`, `width`, `height`, `accent-color`, `right`, `bottom`, `border`, `box-shadow`' } } },
    { h: { en: 'Recipe: Croissant, the long way', hi: 'Recipe: Croissant, the long way' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf4e9\`, letters \`#3a2714\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`.app\`**: no padding, \`0\` between them
- **\`.app > img\`**: \`100%\` wide, \`280px\` high, the picture fills its place without being squeezed
- **\`section\`**: flex \`1\`, \`-28px\` distance above, \`28px 24px\` air inside, corners \`30px 30px 0 0\`, ground \`#ffffff\`
- **\`h1\`**: no margin, letters \`30px\` big, line height \`1.1\`
- **\`section p\`**: its children side by side, what does not fit goes to the next line, \`8px\` between them
- **\`section span\`**: \`6px 14px\` air inside, ends round like a pill (\`99px\`), ground \`#b4511d\`, letters \`#ffffff\`, letters \`14px\` big
- **\`ol\`**: no margin, no padding, no points, \`counter-reset: s\`
- **\`li\`**: its children side by side, \`14px\` between them, \`12px 0\` air inside, \`counter-increment: s\`
- **\`li::before\`**: content \`counter(s)\`, flex \`none\`, a grid, everything in the middle of its cell, both ways, \`32px\` wide, \`32px\` high, round as a circle, ground \`#fbf4e9\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf4e9\`, akshar \`#3a2714\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: bina padding, beech mein \`0\`
- **\`.app > img\`**: \`100%\` chauda, \`280px\` ooncha, picture bina dabe apni jagah bhare
- **\`section\`**: flex \`1\`, upar \`-28px\` doori, andar \`28px 24px\` hawa, kone \`30px 30px 0 0\`, zameen \`#ffffff\`
- **\`h1\`**: bina margin, akshar \`30px\` bade, line height \`1.1\`
- **\`section p\`**: bachche saath-saath, jo na aaye wo agli line mein, beech mein \`8px\`
- **\`section span\`**: andar \`6px 14px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#b4511d\`, akshar \`#ffffff\`, akshar \`14px\` bade
- **\`ol\`**: bina margin, bina padding, bina points, \`counter-reset: s\`
- **\`li\`**: bachche saath-saath, beech mein \`14px\`, andar \`12px 0\` hawa, \`counter-increment: s\`
- **\`li::before\`**: content \`counter(s)\`, flex \`none\`, ek grid, sab apne cell ke beech, dono taraf se, \`32px\` chauda, \`32px\` ooncha, gol, circle jaisa, zameen \`#fbf4e9\`, motai \`700\`` }, html: `<main class="app">
  <img src="photos/croissant.jpg" alt="Croissant, the long way">
  <section>
    <h1>Croissant, the long way</h1>
    <p>
      <span>2 days</span>
      <span>27 layers</span>
    </p>
    <ol>
      <li>Cold butter, cold hands, cold room.</li>
      <li>Fold it like a letter, three times.</li>
      <li>Forget it until tomorrow.</li>
    </ol>
  </section>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf4e9;\\n  color: #3a2714;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  padding: 0;\\n  gap: 0;\\n}\\n.app > img {\\n  width: 100%;\\n  height: 280px;\\n  object-fit: cover;\\n}\\nsection {\\n  flex: 1;\\n  margin-top: -28px;\\n  padding: 28px 24px;\\n  border-radius: 30px 30px 0 0;\\n  background: #ffffff;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 30px;\\n  line-height: 1.1;\\n}\\nsection p {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 8px;\\n}\\nsection span {\\n  padding: 6px 14px;\\n  border-radius: 99px;\\n  background: #b4511d;\\n  color: #ffffff;\\n  font-size: 14px;\\n}\\nol {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n  counter-reset: s;\\n}\\nli {\\n  display: flex;\\n  gap: 14px;\\n  padding: 12px 0;\\n  counter-increment: s;\\n}\\nli::before {\\n  content: counter(s);\\n  flex: none;\\n  display: grid;\\n  place-items: center;\\n  width: 32px;\\n  height: 32px;\\n  border-radius: 50%;\\n  background: #fbf4e9;\\n  font-weight: 700;\\n}");', solution: `body {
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
.app {
  padding: 0;
  gap: 0;
}
.app > img {
  width: 100%;
  height: 280px;
  object-fit: cover;
}
section {
  flex: 1;
  margin-top: -28px;
  padding: 28px 24px;
  border-radius: 30px 30px 0 0;
  background: #ffffff;
}
h1 {
  margin: 0;
  font-size: 30px;
  line-height: 1.1;
}
section p {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
section span {
  padding: 6px 14px;
  border-radius: 99px;
  background: #b4511d;
  color: #ffffff;
  font-size: 14px;
}
ol {
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: s;
}
li {
  display: flex;
  gap: 14px;
  padding: 12px 0;
  counter-increment: s;
}
li::before {
  content: counter(s);
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #fbf4e9;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `width`, `height`, `object-fit`, `flex`, `margin-top`, `border-radius`, `font-size`, `line-height`, `flex-wrap`, `list-style`, `counter-reset`, `counter-increment`, `content`, `place-items`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `width`, `height`, `object-fit`, `flex`, `margin-top`, `border-radius`, `font-size`, `line-height`, `flex-wrap`, `list-style`, `counter-reset`, `counter-increment`, `content`, `place-items`, `font-weight`' } } },
    { h: { en: 'Recipe: Berries in a glass', hi: 'Recipe: Berries in a glass' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fdf0f3\`, letters \`#4a1329\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`.app\`**: no padding, \`0\` between them
- **\`.app > img\`**: \`100%\` wide, \`290px\` high, the picture fills its place without being squeezed
- **\`section\`**: flex \`1\`, \`-29px\` distance above, \`28px 24px\` air inside, corners \`18px 18px 0 0\`, ground \`#ffffff\`
- **\`h1\`**: no margin, letters \`31px\` big, line height \`1.1\`
- **\`section p\`**: its children side by side, what does not fit goes to the next line, \`8px\` between them
- **\`section span\`**: \`6px 14px\` air inside, ends round like a pill (\`99px\`), ground \`#c2255c\`, letters \`#ffffff\`, letters \`14px\` big
- **\`ol\`**: no margin, no padding, no points, \`counter-reset: s\`
- **\`li\`**: its children side by side, \`14px\` between them, \`12px 0\` air inside, \`counter-increment: s\`
- **\`li::before\`**: content \`counter(s)\`, flex \`none\`, a grid, everything in the middle of its cell, both ways, \`32px\` wide, \`32px\` high, round as a circle, ground \`#fdf0f3\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fdf0f3\`, akshar \`#4a1329\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: bina padding, beech mein \`0\`
- **\`.app > img\`**: \`100%\` chauda, \`290px\` ooncha, picture bina dabe apni jagah bhare
- **\`section\`**: flex \`1\`, upar \`-29px\` doori, andar \`28px 24px\` hawa, kone \`18px 18px 0 0\`, zameen \`#ffffff\`
- **\`h1\`**: bina margin, akshar \`31px\` bade, line height \`1.1\`
- **\`section p\`**: bachche saath-saath, jo na aaye wo agli line mein, beech mein \`8px\`
- **\`section span\`**: andar \`6px 14px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#c2255c\`, akshar \`#ffffff\`, akshar \`14px\` bade
- **\`ol\`**: bina margin, bina padding, bina points, \`counter-reset: s\`
- **\`li\`**: bachche saath-saath, beech mein \`14px\`, andar \`12px 0\` hawa, \`counter-increment: s\`
- **\`li::before\`**: content \`counter(s)\`, flex \`none\`, ek grid, sab apne cell ke beech, dono taraf se, \`32px\` chauda, \`32px\` ooncha, gol, circle jaisa, zameen \`#fdf0f3\`, motai \`700\`` }, html: `<main class="app">
  <img src="photos/strawberry.jpg" alt="Berries in a glass">
  <section>
    <h1>Berries in a glass</h1>
    <p>
      <span>5 min</span>
      <span>no oven</span>
    </p>
    <ol>
      <li>Crush the biscuits.</li>
      <li>Cream, berries, cream.</li>
      <li>Eat standing.</li>
    </ol>
  </section>
</main>`, starter: `body {

}
.app {

}
.app {

}
.app > img {

}
section {

}
h1 {

}
section p {

}
section span {

}
ol {

}
li {

}
li::before {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fdf0f3;\\n  color: #4a1329;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  padding: 0;\\n  gap: 0;\\n}\\n.app > img {\\n  width: 100%;\\n  height: 290px;\\n  object-fit: cover;\\n}\\nsection {\\n  flex: 1;\\n  margin-top: -29px;\\n  padding: 28px 24px;\\n  border-radius: 18px 18px 0 0;\\n  background: #ffffff;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 31px;\\n  line-height: 1.1;\\n}\\nsection p {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 8px;\\n}\\nsection span {\\n  padding: 6px 14px;\\n  border-radius: 99px;\\n  background: #c2255c;\\n  color: #ffffff;\\n  font-size: 14px;\\n}\\nol {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n  counter-reset: s;\\n}\\nli {\\n  display: flex;\\n  gap: 14px;\\n  padding: 12px 0;\\n  counter-increment: s;\\n}\\nli::before {\\n  content: counter(s);\\n  flex: none;\\n  display: grid;\\n  place-items: center;\\n  width: 32px;\\n  height: 32px;\\n  border-radius: 50%;\\n  background: #fdf0f3;\\n  font-weight: 700;\\n}");', solution: `body {
  margin: 0;
  background: #fdf0f3;
  color: #4a1329;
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
.app > img {
  width: 100%;
  height: 290px;
  object-fit: cover;
}
section {
  flex: 1;
  margin-top: -29px;
  padding: 28px 24px;
  border-radius: 18px 18px 0 0;
  background: #ffffff;
}
h1 {
  margin: 0;
  font-size: 31px;
  line-height: 1.1;
}
section p {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
section span {
  padding: 6px 14px;
  border-radius: 99px;
  background: #c2255c;
  color: #ffffff;
  font-size: 14px;
}
ol {
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: s;
}
li {
  display: flex;
  gap: 14px;
  padding: 12px 0;
  counter-increment: s;
}
li::before {
  content: counter(s);
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #fdf0f3;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `width`, `height`, `object-fit`, `flex`, `margin-top`, `border-radius`, `font-size`, `line-height`, `flex-wrap`, `list-style`, `counter-reset`, `counter-increment`, `content`, `place-items`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `width`, `height`, `object-fit`, `flex`, `margin-top`, `border-radius`, `font-size`, `line-height`, `flex-wrap`, `list-style`, `counter-reset`, `counter-increment`, `content`, `place-items`, `font-weight`' } } },
    { h: { en: 'Recipe: Blue breakfast', hi: 'Recipe: Blue breakfast' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#ebf4ff\`, letters \`#10294d\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`.app\`**: no padding, \`0\` between them
- **\`.app > img\`**: \`100%\` wide, \`300px\` high, the picture fills its place without being squeezed
- **\`section\`**: flex \`1\`, \`-30px\` distance above, \`28px 24px\` air inside, corners \`38px 38px 0 0\`, ground \`#ffffff\`
- **\`h1\`**: no margin, letters \`32px\` big, line height \`1.1\`
- **\`section p\`**: its children side by side, what does not fit goes to the next line, \`8px\` between them
- **\`section span\`**: \`6px 14px\` air inside, ends round like a pill (\`99px\`), ground \`#1c64d1\`, letters \`#ffffff\`, letters \`14px\` big
- **\`ol\`**: no margin, no padding, no points, \`counter-reset: s\`
- **\`li\`**: its children side by side, \`14px\` between them, \`12px 0\` air inside, \`counter-increment: s\`
- **\`li::before\`**: content \`counter(s)\`, flex \`none\`, a grid, everything in the middle of its cell, both ways, \`32px\` wide, \`32px\` high, round as a circle, ground \`#ebf4ff\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#ebf4ff\`, akshar \`#10294d\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: bina padding, beech mein \`0\`
- **\`.app > img\`**: \`100%\` chauda, \`300px\` ooncha, picture bina dabe apni jagah bhare
- **\`section\`**: flex \`1\`, upar \`-30px\` doori, andar \`28px 24px\` hawa, kone \`38px 38px 0 0\`, zameen \`#ffffff\`
- **\`h1\`**: bina margin, akshar \`32px\` bade, line height \`1.1\`
- **\`section p\`**: bachche saath-saath, jo na aaye wo agli line mein, beech mein \`8px\`
- **\`section span\`**: andar \`6px 14px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#1c64d1\`, akshar \`#ffffff\`, akshar \`14px\` bade
- **\`ol\`**: bina margin, bina padding, bina points, \`counter-reset: s\`
- **\`li\`**: bachche saath-saath, beech mein \`14px\`, andar \`12px 0\` hawa, \`counter-increment: s\`
- **\`li::before\`**: content \`counter(s)\`, flex \`none\`, ek grid, sab apne cell ke beech, dono taraf se, \`32px\` chauda, \`32px\` ooncha, gol, circle jaisa, zameen \`#ebf4ff\`, motai \`700\`` }, html: `<main class="app">
  <img src="photos/blueberry.jpg" alt="Blue breakfast">
  <section>
    <h1>Blue breakfast</h1>
    <p>
      <span>10 min</span>
      <span>for two</span>
    </p>
    <ol>
      <li>Warm milk, slow oats.</li>
      <li>Berries on top, not in it.</li>
      <li>Honey, one spoon.</li>
    </ol>
  </section>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #ebf4ff;\\n  color: #10294d;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  padding: 0;\\n  gap: 0;\\n}\\n.app > img {\\n  width: 100%;\\n  height: 300px;\\n  object-fit: cover;\\n}\\nsection {\\n  flex: 1;\\n  margin-top: -30px;\\n  padding: 28px 24px;\\n  border-radius: 38px 38px 0 0;\\n  background: #ffffff;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 32px;\\n  line-height: 1.1;\\n}\\nsection p {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 8px;\\n}\\nsection span {\\n  padding: 6px 14px;\\n  border-radius: 99px;\\n  background: #1c64d1;\\n  color: #ffffff;\\n  font-size: 14px;\\n}\\nol {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n  counter-reset: s;\\n}\\nli {\\n  display: flex;\\n  gap: 14px;\\n  padding: 12px 0;\\n  counter-increment: s;\\n}\\nli::before {\\n  content: counter(s);\\n  flex: none;\\n  display: grid;\\n  place-items: center;\\n  width: 32px;\\n  height: 32px;\\n  border-radius: 50%;\\n  background: #ebf4ff;\\n  font-weight: 700;\\n}");`, solution: `body {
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
.app > img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}
section {
  flex: 1;
  margin-top: -30px;
  padding: 28px 24px;
  border-radius: 38px 38px 0 0;
  background: #ffffff;
}
h1 {
  margin: 0;
  font-size: 32px;
  line-height: 1.1;
}
section p {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
section span {
  padding: 6px 14px;
  border-radius: 99px;
  background: #1c64d1;
  color: #ffffff;
  font-size: 14px;
}
ol {
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: s;
}
li {
  display: flex;
  gap: 14px;
  padding: 12px 0;
  counter-increment: s;
}
li::before {
  content: counter(s);
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #ebf4ff;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `width`, `height`, `object-fit`, `flex`, `margin-top`, `border-radius`, `font-size`, `line-height`, `flex-wrap`, `list-style`, `counter-reset`, `counter-increment`, `content`, `place-items`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `width`, `height`, `object-fit`, `flex`, `margin-top`, `border-radius`, `font-size`, `line-height`, `flex-wrap`, `list-style`, `counter-reset`, `counter-increment`, `content`, `place-items`, `font-weight`' } } },
    { h: { en: 'Recipe: Eight kinds of coffee', hi: 'Recipe: Eight kinds of coffee' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eeeeec\`, letters \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`.app\`**: no padding, \`0\` between them
- **\`.app > img\`**: \`100%\` wide, \`310px\` high, the picture fills its place without being squeezed
- **\`section\`**: flex \`1\`, \`-31px\` distance above, \`28px 24px\` air inside, corners \`12px 12px 0 0\`, ground \`#ffffff\`
- **\`h1\`**: no margin, letters \`33px\` big, line height \`1.1\`
- **\`section p\`**: its children side by side, what does not fit goes to the next line, \`8px\` between them
- **\`section span\`**: \`6px 14px\` air inside, ends round like a pill (\`99px\`), ground \`#d0381f\`, letters \`#ffffff\`, letters \`14px\` big
- **\`ol\`**: no margin, no padding, no points, \`counter-reset: s\`
- **\`li\`**: its children side by side, \`14px\` between them, \`12px 0\` air inside, \`counter-increment: s\`
- **\`li::before\`**: content \`counter(s)\`, flex \`none\`, a grid, everything in the middle of its cell, both ways, \`32px\` wide, \`32px\` high, round as a circle, ground \`#eeeeec\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eeeeec\`, akshar \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: bina padding, beech mein \`0\`
- **\`.app > img\`**: \`100%\` chauda, \`310px\` ooncha, picture bina dabe apni jagah bhare
- **\`section\`**: flex \`1\`, upar \`-31px\` doori, andar \`28px 24px\` hawa, kone \`12px 12px 0 0\`, zameen \`#ffffff\`
- **\`h1\`**: bina margin, akshar \`33px\` bade, line height \`1.1\`
- **\`section p\`**: bachche saath-saath, jo na aaye wo agli line mein, beech mein \`8px\`
- **\`section span\`**: andar \`6px 14px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#d0381f\`, akshar \`#ffffff\`, akshar \`14px\` bade
- **\`ol\`**: bina margin, bina padding, bina points, \`counter-reset: s\`
- **\`li\`**: bachche saath-saath, beech mein \`14px\`, andar \`12px 0\` hawa, \`counter-increment: s\`
- **\`li::before\`**: content \`counter(s)\`, flex \`none\`, ek grid, sab apne cell ke beech, dono taraf se, \`32px\` chauda, \`32px\` ooncha, gol, circle jaisa, zameen \`#eeeeec\`, motai \`700\`` }, html: `<main class="app">
  <img src="photos/coffee.jpg" alt="Eight kinds of coffee">
  <section>
    <h1>Eight kinds of coffee</h1>
    <p>
      <span>20 min</span>
      <span>for eight</span>
    </p>
    <ol>
      <li>Ask each one how strong.</li>
      <li>Forget half of the answers.</li>
      <li>Nobody will notice.</li>
    </ol>
  </section>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #eeeeec;\\n  color: #222220;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  padding: 0;\\n  gap: 0;\\n}\\n.app > img {\\n  width: 100%;\\n  height: 310px;\\n  object-fit: cover;\\n}\\nsection {\\n  flex: 1;\\n  margin-top: -31px;\\n  padding: 28px 24px;\\n  border-radius: 12px 12px 0 0;\\n  background: #ffffff;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 33px;\\n  line-height: 1.1;\\n}\\nsection p {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 8px;\\n}\\nsection span {\\n  padding: 6px 14px;\\n  border-radius: 99px;\\n  background: #d0381f;\\n  color: #ffffff;\\n  font-size: 14px;\\n}\\nol {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n  counter-reset: s;\\n}\\nli {\\n  display: flex;\\n  gap: 14px;\\n  padding: 12px 0;\\n  counter-increment: s;\\n}\\nli::before {\\n  content: counter(s);\\n  flex: none;\\n  display: grid;\\n  place-items: center;\\n  width: 32px;\\n  height: 32px;\\n  border-radius: 50%;\\n  background: #eeeeec;\\n  font-weight: 700;\\n}");', solution: `body {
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
.app > img {
  width: 100%;
  height: 310px;
  object-fit: cover;
}
section {
  flex: 1;
  margin-top: -31px;
  padding: 28px 24px;
  border-radius: 12px 12px 0 0;
  background: #ffffff;
}
h1 {
  margin: 0;
  font-size: 33px;
  line-height: 1.1;
}
section p {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
section span {
  padding: 6px 14px;
  border-radius: 99px;
  background: #d0381f;
  color: #ffffff;
  font-size: 14px;
}
ol {
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: s;
}
li {
  display: flex;
  gap: 14px;
  padding: 12px 0;
  counter-increment: s;
}
li::before {
  content: counter(s);
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #eeeeec;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `width`, `height`, `object-fit`, `flex`, `margin-top`, `border-radius`, `font-size`, `line-height`, `flex-wrap`, `list-style`, `counter-reset`, `counter-increment`, `content`, `place-items`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `width`, `height`, `object-fit`, `flex`, `margin-top`, `border-radius`, `font-size`, `line-height`, `flex-wrap`, `list-style`, `counter-reset`, `counter-increment`, `content`, `place-items`, `font-weight`' } } },
    { h: { en: 'Recipe: Tea that waits', hi: 'Recipe: Tea that waits' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef5ee\`, letters \`#16321f\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`.app\`**: no padding, \`0\` between them
- **\`.app > img\`**: \`100%\` wide, \`320px\` high, the picture fills its place without being squeezed
- **\`section\`**: flex \`1\`, \`-32px\` distance above, \`28px 24px\` air inside, corners \`26px 26px 0 0\`, ground \`#ffffff\`
- **\`h1\`**: no margin, letters \`34px\` big, line height \`1.1\`
- **\`section p\`**: its children side by side, what does not fit goes to the next line, \`8px\` between them
- **\`section span\`**: \`6px 14px\` air inside, ends round like a pill (\`99px\`), ground \`#1f7a46\`, letters \`#ffffff\`, letters \`14px\` big
- **\`ol\`**: no margin, no padding, no points, \`counter-reset: s\`
- **\`li\`**: its children side by side, \`14px\` between them, \`12px 0\` air inside, \`counter-increment: s\`
- **\`li::before\`**: content \`counter(s)\`, flex \`none\`, a grid, everything in the middle of its cell, both ways, \`32px\` wide, \`32px\` high, round as a circle, ground \`#eef5ee\`, weight \`700\``, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef5ee\`, akshar \`#16321f\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: bina padding, beech mein \`0\`
- **\`.app > img\`**: \`100%\` chauda, \`320px\` ooncha, picture bina dabe apni jagah bhare
- **\`section\`**: flex \`1\`, upar \`-32px\` doori, andar \`28px 24px\` hawa, kone \`26px 26px 0 0\`, zameen \`#ffffff\`
- **\`h1\`**: bina margin, akshar \`34px\` bade, line height \`1.1\`
- **\`section p\`**: bachche saath-saath, jo na aaye wo agli line mein, beech mein \`8px\`
- **\`section span\`**: andar \`6px 14px\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#1f7a46\`, akshar \`#ffffff\`, akshar \`14px\` bade
- **\`ol\`**: bina margin, bina padding, bina points, \`counter-reset: s\`
- **\`li\`**: bachche saath-saath, beech mein \`14px\`, andar \`12px 0\` hawa, \`counter-increment: s\`
- **\`li::before\`**: content \`counter(s)\`, flex \`none\`, ek grid, sab apne cell ke beech, dono taraf se, \`32px\` chauda, \`32px\` ooncha, gol, circle jaisa, zameen \`#eef5ee\`, motai \`700\`` }, html: `<main class="app">
  <img src="photos/cup.jpg" alt="Tea that waits">
  <section>
    <h1>Tea that waits</h1>
    <p>
      <span>4 min</span>
      <span>patience</span>
    </p>
    <ol>
      <li>Water, just before it boils.</li>
      <li>Leaves, four minutes.</li>
      <li>Now sit down.</li>
    </ol>
  </section>
</main>`, starter: `body {

}
.app {

}
.app {

}
.app > img {

}
section {

}
h1 {

}
section p {

}
section span {

}
ol {

}
li {

}
li::before {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #eef5ee;\\n  color: #16321f;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  padding: 0;\\n  gap: 0;\\n}\\n.app > img {\\n  width: 100%;\\n  height: 320px;\\n  object-fit: cover;\\n}\\nsection {\\n  flex: 1;\\n  margin-top: -32px;\\n  padding: 28px 24px;\\n  border-radius: 26px 26px 0 0;\\n  background: #ffffff;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 34px;\\n  line-height: 1.1;\\n}\\nsection p {\\n  display: flex;\\n  flex-wrap: wrap;\\n  gap: 8px;\\n}\\nsection span {\\n  padding: 6px 14px;\\n  border-radius: 99px;\\n  background: #1f7a46;\\n  color: #ffffff;\\n  font-size: 14px;\\n}\\nol {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n  counter-reset: s;\\n}\\nli {\\n  display: flex;\\n  gap: 14px;\\n  padding: 12px 0;\\n  counter-increment: s;\\n}\\nli::before {\\n  content: counter(s);\\n  flex: none;\\n  display: grid;\\n  place-items: center;\\n  width: 32px;\\n  height: 32px;\\n  border-radius: 50%;\\n  background: #eef5ee;\\n  font-weight: 700;\\n}");', solution: `body {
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
.app {
  padding: 0;
  gap: 0;
}
.app > img {
  width: 100%;
  height: 320px;
  object-fit: cover;
}
section {
  flex: 1;
  margin-top: -32px;
  padding: 28px 24px;
  border-radius: 26px 26px 0 0;
  background: #ffffff;
}
h1 {
  margin: 0;
  font-size: 34px;
  line-height: 1.1;
}
section p {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
section span {
  padding: 6px 14px;
  border-radius: 99px;
  background: #1f7a46;
  color: #ffffff;
  font-size: 14px;
}
ol {
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: s;
}
li {
  display: flex;
  gap: 14px;
  padding: 12px 0;
  counter-increment: s;
}
li::before {
  content: counter(s);
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #eef5ee;
  font-weight: 700;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `width`, `height`, `object-fit`, `flex`, `margin-top`, `border-radius`, `font-size`, `line-height`, `flex-wrap`, `list-style`, `counter-reset`, `counter-increment`, `content`, `place-items`, `font-weight`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `width`, `height`, `object-fit`, `flex`, `margin-top`, `border-radius`, `font-size`, `line-height`, `flex-wrap`, `list-style`, `counter-reset`, `counter-increment`, `content`, `place-items`, `font-weight`' } } },
  ],
};
