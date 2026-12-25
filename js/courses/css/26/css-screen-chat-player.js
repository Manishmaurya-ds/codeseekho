export default {
  id: 'css-screen-chat-player',
  title: { en: 'App screens: chat and music player', hi: 'App screens: Chat aur Music player' },
  blocks: [
    { en: 'Screens of phone apps. Each one is a column (`.app`) with the same air between everything. Five apps for each kind: other colours, other corners, other letters, and the same skeleton underneath.', hi: 'Phone apps ki screens. Har ek column (`.app`) hai, sabke beech barabar hawa. Har kind ki paanch apps: alag rang, alag kone, alag akshar, neeche wahi dhaancha.' },
    { h: { en: 'Chat: Leela', hi: 'Chat: Leela' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#f5f6fa\`, letters \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`header\`**: a grid, \`12px\` air below, line below \`1px solid #5e6680\`
- **\`header b\`**: letters \`22px\` big
- **\`small\`**: letters \`#5e6680\`
- **\`p\`**: \`align-self: flex-start\`, at most \`78%\` wide, no margin, \`10px 16px\` air inside, corners \`22px\`, ground \`#ffffff\`
- **\`.me\`**: \`align-self: flex-end\`, ground \`#4338ca\`, letters \`#ffffff\`
- **\`form\`**: its children side by side, \`10px\` between them, pushed to the bottom (automatic margin)
- **\`input\`**: flex \`1\`, at least \`0\` wide, \`14px 18px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#ffffff\`, letters in the colour of the parent, the font of the page
- **\`form button\`**: \`50px\` wide, \`50px\` high, no border, round as a circle, ground \`#4338ca\`, letters \`#ffffff\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#f5f6fa\`, akshar \`#171b2e\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: ek grid, neeche \`12px\` hawa, neeche line \`1px solid #5e6680\`
- **\`header b\`**: akshar \`22px\` bade
- **\`small\`**: akshar \`#5e6680\`
- **\`p\`**: \`align-self: flex-start\`, zyada se zyada \`78%\` chauda, bina margin, andar \`10px 16px\` hawa, kone \`22px\`, zameen \`#ffffff\`
- **\`.me\`**: \`align-self: flex-end\`, zameen \`#4338ca\`, akshar \`#ffffff\`
- **\`form\`**: bachche saath-saath, beech mein \`10px\`, neeche dhakela (automatic margin)
- **\`input\`**: flex \`1\`, kam se kam \`0\` chauda, andar \`14px 18px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#ffffff\`, akshar parent ke rang mein, page ka font
- **\`form button\`**: \`50px\` chauda, \`50px\` ooncha, bina border, gol, circle jaisa, zameen \`#4338ca\`, akshar \`#ffffff\`, akshar \`22px\` bade` }, html: `<main class="app">
  <header>
    <b>Leela</b>
    <small>online</small>
  </header>
  <p>Is the soup ready?</p>
  <p class="me">It says no.</p>
  <p>The soup says no?</p>
  <p class="me">It bubbles. I take that as no.</p>
  <form>
    <input placeholder="Message" aria-label="Message">
    <button aria-label="Send">↑</button>
  </form>
</main>`, starter: `body {

}
.app {

}
header {

}
header b {

}
small {

}
p {

}
.me {

}
form {

}
input {

}
form button {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #f5f6fa;\\n  color: #171b2e;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  display: grid;\\n  padding-bottom: 12px;\\n  border-bottom: 1px solid #5e6680;\\n}\\nheader b {\\n  font-size: 22px;\\n}\\nsmall {\\n  color: #5e6680;\\n}\\np {\\n  align-self: flex-start;\\n  max-width: 78%;\\n  margin: 0;\\n  padding: 10px 16px;\\n  border-radius: 22px;\\n  background: #ffffff;\\n}\\n.me {\\n  align-self: flex-end;\\n  background: #4338ca;\\n  color: #ffffff;\\n}\\nform {\\n  display: flex;\\n  gap: 10px;\\n  margin-top: auto;\\n}\\ninput {\\n  flex: 1;\\n  min-width: 0;\\n  padding: 14px 18px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #ffffff;\\n  color: inherit;\\n  font: inherit;\\n}\\nform button {\\n  width: 50px;\\n  height: 50px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #4338ca;\\n  color: #ffffff;\\n  font-size: 22px;\\n}");', solution: `body {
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
  padding-bottom: 12px;
  border-bottom: 1px solid #5e6680;
}
header b {
  font-size: 22px;
}
small {
  color: #5e6680;
}
p {
  align-self: flex-start;
  max-width: 78%;
  margin: 0;
  padding: 10px 16px;
  border-radius: 22px;
  background: #ffffff;
}
.me {
  align-self: flex-end;
  background: #4338ca;
  color: #ffffff;
}
form {
  display: flex;
  gap: 10px;
  margin-top: auto;
}
input {
  flex: 1;
  min-width: 0;
  padding: 14px 18px;
  border: 0;
  border-radius: 99px;
  background: #ffffff;
  color: inherit;
  font: inherit;
}
form button {
  width: 50px;
  height: 50px;
  border: 0;
  border-radius: 50%;
  background: #4338ca;
  color: #ffffff;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `padding-bottom`, `border-bottom`, `font-size`, `align-self`, `border-radius`, `margin-top`, `flex`, `min-width`, `border`, `width`, `height`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `padding-bottom`, `border-bottom`, `font-size`, `align-self`, `border-radius`, `margin-top`, `flex`, `min-width`, `border`, `width`, `height`' } } },
    { h: { en: 'Chat: Bakery on the corner', hi: 'Chat: Bakery on the corner' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf4e9\`, letters \`#3a2714\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`header\`**: a grid, \`12px\` air below, line below \`1px solid #7a6450\`
- **\`header b\`**: letters \`22px\` big
- **\`small\`**: letters \`#7a6450\`
- **\`p\`**: \`align-self: flex-start\`, at most \`78%\` wide, no margin, \`11px 16px\` air inside, corners \`10px\`, ground \`#ffffff\`
- **\`.me\`**: \`align-self: flex-end\`, ground \`#b4511d\`, letters \`#ffffff\`
- **\`form\`**: its children side by side, \`10px\` between them, pushed to the bottom (automatic margin)
- **\`input\`**: flex \`1\`, at least \`0\` wide, \`14px 18px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#ffffff\`, letters in the colour of the parent, the font of the page
- **\`form button\`**: \`50px\` wide, \`50px\` high, no border, round as a circle, ground \`#b4511d\`, letters \`#ffffff\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf4e9\`, akshar \`#3a2714\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: ek grid, neeche \`12px\` hawa, neeche line \`1px solid #7a6450\`
- **\`header b\`**: akshar \`22px\` bade
- **\`small\`**: akshar \`#7a6450\`
- **\`p\`**: \`align-self: flex-start\`, zyada se zyada \`78%\` chauda, bina margin, andar \`11px 16px\` hawa, kone \`10px\`, zameen \`#ffffff\`
- **\`.me\`**: \`align-self: flex-end\`, zameen \`#b4511d\`, akshar \`#ffffff\`
- **\`form\`**: bachche saath-saath, beech mein \`10px\`, neeche dhakela (automatic margin)
- **\`input\`**: flex \`1\`, kam se kam \`0\` chauda, andar \`14px 18px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#ffffff\`, akshar parent ke rang mein, page ka font
- **\`form button\`**: \`50px\` chauda, \`50px\` ooncha, bina border, gol, circle jaisa, zameen \`#b4511d\`, akshar \`#ffffff\`, akshar \`22px\` bade` }, html: `<main class="app">
  <header>
    <b>Bakery on the corner</b>
    <small>online</small>
  </header>
  <p>Your bread is out of the oven.</p>
  <p class="me">I can smell it from here!</p>
  <p>You live nine kilometres away.</p>
  <form>
    <input placeholder="Message" aria-label="Message">
    <button aria-label="Send">↑</button>
  </form>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf4e9;\\n  color: #3a2714;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  display: grid;\\n  padding-bottom: 12px;\\n  border-bottom: 1px solid #7a6450;\\n}\\nheader b {\\n  font-size: 22px;\\n}\\nsmall {\\n  color: #7a6450;\\n}\\np {\\n  align-self: flex-start;\\n  max-width: 78%;\\n  margin: 0;\\n  padding: 11px 16px;\\n  border-radius: 10px;\\n  background: #ffffff;\\n}\\n.me {\\n  align-self: flex-end;\\n  background: #b4511d;\\n  color: #ffffff;\\n}\\nform {\\n  display: flex;\\n  gap: 10px;\\n  margin-top: auto;\\n}\\ninput {\\n  flex: 1;\\n  min-width: 0;\\n  padding: 14px 18px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #ffffff;\\n  color: inherit;\\n  font: inherit;\\n}\\nform button {\\n  width: 50px;\\n  height: 50px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #b4511d;\\n  color: #ffffff;\\n  font-size: 22px;\\n}");', solution: `body {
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
header {
  display: grid;
  padding-bottom: 12px;
  border-bottom: 1px solid #7a6450;
}
header b {
  font-size: 22px;
}
small {
  color: #7a6450;
}
p {
  align-self: flex-start;
  max-width: 78%;
  margin: 0;
  padding: 11px 16px;
  border-radius: 10px;
  background: #ffffff;
}
.me {
  align-self: flex-end;
  background: #b4511d;
  color: #ffffff;
}
form {
  display: flex;
  gap: 10px;
  margin-top: auto;
}
input {
  flex: 1;
  min-width: 0;
  padding: 14px 18px;
  border: 0;
  border-radius: 99px;
  background: #ffffff;
  color: inherit;
  font: inherit;
}
form button {
  width: 50px;
  height: 50px;
  border: 0;
  border-radius: 50%;
  background: #b4511d;
  color: #ffffff;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `padding-bottom`, `border-bottom`, `font-size`, `align-self`, `border-radius`, `margin-top`, `flex`, `min-width`, `border`, `width`, `height`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `padding-bottom`, `border-bottom`, `font-size`, `align-self`, `border-radius`, `margin-top`, `flex`, `min-width`, `border`, `width`, `height`' } } },
    { h: { en: 'Chat: Garden group', hi: 'Chat: Garden group' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eef5ee\`, letters \`#16321f\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`header\`**: a grid, \`12px\` air below, line below \`1px solid #52705c\`
- **\`header b\`**: letters \`22px\` big
- **\`small\`**: letters \`#52705c\`
- **\`p\`**: \`align-self: flex-start\`, at most \`78%\` wide, no margin, \`12px 16px\` air inside, corners \`30px\`, ground \`#ffffff\`
- **\`.me\`**: \`align-self: flex-end\`, ground \`#1f7a46\`, letters \`#ffffff\`
- **\`form\`**: its children side by side, \`10px\` between them, pushed to the bottom (automatic margin)
- **\`input\`**: flex \`1\`, at least \`0\` wide, \`14px 18px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#ffffff\`, letters in the colour of the parent, the font of the page
- **\`form button\`**: \`50px\` wide, \`50px\` high, no border, round as a circle, ground \`#1f7a46\`, letters \`#ffffff\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eef5ee\`, akshar \`#16321f\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: ek grid, neeche \`12px\` hawa, neeche line \`1px solid #52705c\`
- **\`header b\`**: akshar \`22px\` bade
- **\`small\`**: akshar \`#52705c\`
- **\`p\`**: \`align-self: flex-start\`, zyada se zyada \`78%\` chauda, bina margin, andar \`12px 16px\` hawa, kone \`30px\`, zameen \`#ffffff\`
- **\`.me\`**: \`align-self: flex-end\`, zameen \`#1f7a46\`, akshar \`#ffffff\`
- **\`form\`**: bachche saath-saath, beech mein \`10px\`, neeche dhakela (automatic margin)
- **\`input\`**: flex \`1\`, kam se kam \`0\` chauda, andar \`14px 18px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#ffffff\`, akshar parent ke rang mein, page ka font
- **\`form button\`**: \`50px\` chauda, \`50px\` ooncha, bina border, gol, circle jaisa, zameen \`#1f7a46\`, akshar \`#ffffff\`, akshar \`22px\` bade` }, html: `<main class="app">
  <header>
    <b>Garden group</b>
    <small>online</small>
  </header>
  <p>Who watered the mint?</p>
  <p class="me">Me.</p>
  <p>And me.</p>
  <p>And me. It is a pond now.</p>
  <form>
    <input placeholder="Message" aria-label="Message">
    <button aria-label="Send">↑</button>
  </form>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #eef5ee;\\n  color: #16321f;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  display: grid;\\n  padding-bottom: 12px;\\n  border-bottom: 1px solid #52705c;\\n}\\nheader b {\\n  font-size: 22px;\\n}\\nsmall {\\n  color: #52705c;\\n}\\np {\\n  align-self: flex-start;\\n  max-width: 78%;\\n  margin: 0;\\n  padding: 12px 16px;\\n  border-radius: 30px;\\n  background: #ffffff;\\n}\\n.me {\\n  align-self: flex-end;\\n  background: #1f7a46;\\n  color: #ffffff;\\n}\\nform {\\n  display: flex;\\n  gap: 10px;\\n  margin-top: auto;\\n}\\ninput {\\n  flex: 1;\\n  min-width: 0;\\n  padding: 14px 18px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #ffffff;\\n  color: inherit;\\n  font: inherit;\\n}\\nform button {\\n  width: 50px;\\n  height: 50px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #1f7a46;\\n  color: #ffffff;\\n  font-size: 22px;\\n}");`, solution: `body {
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
  padding-bottom: 12px;
  border-bottom: 1px solid #52705c;
}
header b {
  font-size: 22px;
}
small {
  color: #52705c;
}
p {
  align-self: flex-start;
  max-width: 78%;
  margin: 0;
  padding: 12px 16px;
  border-radius: 30px;
  background: #ffffff;
}
.me {
  align-self: flex-end;
  background: #1f7a46;
  color: #ffffff;
}
form {
  display: flex;
  gap: 10px;
  margin-top: auto;
}
input {
  flex: 1;
  min-width: 0;
  padding: 14px 18px;
  border: 0;
  border-radius: 99px;
  background: #ffffff;
  color: inherit;
  font: inherit;
}
form button {
  width: 50px;
  height: 50px;
  border: 0;
  border-radius: 50%;
  background: #1f7a46;
  color: #ffffff;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `padding-bottom`, `border-bottom`, `font-size`, `align-self`, `border-radius`, `margin-top`, `flex`, `min-width`, `border`, `width`, `height`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `padding-bottom`, `border-bottom`, `font-size`, `align-self`, `border-radius`, `margin-top`, `flex`, `min-width`, `border`, `width`, `height`' } } },
    { h: { en: 'Chat: Zoya', hi: 'Chat: Zoya' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fdf0f3\`, letters \`#4a1329\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`header\`**: a grid, \`12px\` air below, line below \`1px solid #8a5367\`
- **\`header b\`**: letters \`22px\` big
- **\`small\`**: letters \`#8a5367\`
- **\`p\`**: \`align-self: flex-start\`, at most \`78%\` wide, no margin, \`13px 16px\` air inside, corners \`4px\`, ground \`#ffffff\`
- **\`.me\`**: \`align-self: flex-end\`, ground \`#c2255c\`, letters \`#ffffff\`
- **\`form\`**: its children side by side, \`10px\` between them, pushed to the bottom (automatic margin)
- **\`input\`**: flex \`1\`, at least \`0\` wide, \`14px 18px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#ffffff\`, letters in the colour of the parent, the font of the page
- **\`form button\`**: \`50px\` wide, \`50px\` high, no border, round as a circle, ground \`#c2255c\`, letters \`#ffffff\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fdf0f3\`, akshar \`#4a1329\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: ek grid, neeche \`12px\` hawa, neeche line \`1px solid #8a5367\`
- **\`header b\`**: akshar \`22px\` bade
- **\`small\`**: akshar \`#8a5367\`
- **\`p\`**: \`align-self: flex-start\`, zyada se zyada \`78%\` chauda, bina margin, andar \`13px 16px\` hawa, kone \`4px\`, zameen \`#ffffff\`
- **\`.me\`**: \`align-self: flex-end\`, zameen \`#c2255c\`, akshar \`#ffffff\`
- **\`form\`**: bachche saath-saath, beech mein \`10px\`, neeche dhakela (automatic margin)
- **\`input\`**: flex \`1\`, kam se kam \`0\` chauda, andar \`14px 18px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#ffffff\`, akshar parent ke rang mein, page ka font
- **\`form button\`**: \`50px\` chauda, \`50px\` ooncha, bina border, gol, circle jaisa, zameen \`#c2255c\`, akshar \`#ffffff\`, akshar \`22px\` bade` }, html: `<main class="app">
  <header>
    <b>Zoya</b>
    <small>online</small>
  </header>
  <p>I drew your cat.</p>
  <p class="me">He looks angry.</p>
  <p>I drew him well.</p>
  <form>
    <input placeholder="Message" aria-label="Message">
    <button aria-label="Send">↑</button>
  </form>
</main>`, starter: `body {

}
.app {

}
header {

}
header b {

}
small {

}
p {

}
.me {

}
form {

}
input {

}
form button {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fdf0f3;\\n  color: #4a1329;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  display: grid;\\n  padding-bottom: 12px;\\n  border-bottom: 1px solid #8a5367;\\n}\\nheader b {\\n  font-size: 22px;\\n}\\nsmall {\\n  color: #8a5367;\\n}\\np {\\n  align-self: flex-start;\\n  max-width: 78%;\\n  margin: 0;\\n  padding: 13px 16px;\\n  border-radius: 4px;\\n  background: #ffffff;\\n}\\n.me {\\n  align-self: flex-end;\\n  background: #c2255c;\\n  color: #ffffff;\\n}\\nform {\\n  display: flex;\\n  gap: 10px;\\n  margin-top: auto;\\n}\\ninput {\\n  flex: 1;\\n  min-width: 0;\\n  padding: 14px 18px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #ffffff;\\n  color: inherit;\\n  font: inherit;\\n}\\nform button {\\n  width: 50px;\\n  height: 50px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #c2255c;\\n  color: #ffffff;\\n  font-size: 22px;\\n}");', solution: `body {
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
header {
  display: grid;
  padding-bottom: 12px;
  border-bottom: 1px solid #8a5367;
}
header b {
  font-size: 22px;
}
small {
  color: #8a5367;
}
p {
  align-self: flex-start;
  max-width: 78%;
  margin: 0;
  padding: 13px 16px;
  border-radius: 4px;
  background: #ffffff;
}
.me {
  align-self: flex-end;
  background: #c2255c;
  color: #ffffff;
}
form {
  display: flex;
  gap: 10px;
  margin-top: auto;
}
input {
  flex: 1;
  min-width: 0;
  padding: 14px 18px;
  border: 0;
  border-radius: 99px;
  background: #ffffff;
  color: inherit;
  font: inherit;
}
form button {
  width: 50px;
  height: 50px;
  border: 0;
  border-radius: 50%;
  background: #c2255c;
  color: #ffffff;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `padding-bottom`, `border-bottom`, `font-size`, `align-self`, `border-radius`, `margin-top`, `flex`, `min-width`, `border`, `width`, `height`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `padding-bottom`, `border-bottom`, `font-size`, `align-self`, `border-radius`, `margin-top`, `flex`, `min-width`, `border`, `width`, `height`' } } },
    { h: { en: 'Chat: Night Run', hi: 'Chat: Night Run' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0e1016\`, letters \`#f2f3f7\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`header\`**: a grid, \`12px\` air below, line below \`1px solid #a0a6b8\`
- **\`header b\`**: letters \`22px\` big
- **\`small\`**: letters \`#a0a6b8\`
- **\`p\`**: \`align-self: flex-start\`, at most \`78%\` wide, no margin, \`14px 16px\` air inside, corners \`18px\`, ground \`#1a1d27\`
- **\`.me\`**: \`align-self: flex-end\`, ground \`#ffb545\`, letters \`#201503\`
- **\`form\`**: its children side by side, \`10px\` between them, pushed to the bottom (automatic margin)
- **\`input\`**: flex \`1\`, at least \`0\` wide, \`14px 18px\` air inside, no border, ends round like a pill (\`99px\`), ground \`#1a1d27\`, letters in the colour of the parent, the font of the page
- **\`form button\`**: \`50px\` wide, \`50px\` high, no border, round as a circle, ground \`#ffb545\`, letters \`#201503\`, letters \`22px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0e1016\`, akshar \`#f2f3f7\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`header\`**: ek grid, neeche \`12px\` hawa, neeche line \`1px solid #a0a6b8\`
- **\`header b\`**: akshar \`22px\` bade
- **\`small\`**: akshar \`#a0a6b8\`
- **\`p\`**: \`align-self: flex-start\`, zyada se zyada \`78%\` chauda, bina margin, andar \`14px 16px\` hawa, kone \`18px\`, zameen \`#1a1d27\`
- **\`.me\`**: \`align-self: flex-end\`, zameen \`#ffb545\`, akshar \`#201503\`
- **\`form\`**: bachche saath-saath, beech mein \`10px\`, neeche dhakela (automatic margin)
- **\`input\`**: flex \`1\`, kam se kam \`0\` chauda, andar \`14px 18px\` hawa, bina border, dono sire capsule jaise gol (\`99px\`), zameen \`#1a1d27\`, akshar parent ke rang mein, page ka font
- **\`form button\`**: \`50px\` chauda, \`50px\` ooncha, bina border, gol, circle jaisa, zameen \`#ffb545\`, akshar \`#201503\`, akshar \`22px\` bade` }, html: `<main class="app">
  <header>
    <b>Night Run</b>
    <small>online</small>
  </header>
  <p>Start block C, 21:00.</p>
  <p class="me">I have no lamp.</p>
  <p>We have four hundred.</p>
  <p class="me">Then I come.</p>
  <form>
    <input placeholder="Message" aria-label="Message">
    <button aria-label="Send">↑</button>
  </form>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #0e1016;\\n  color: #f2f3f7;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\nheader {\\n  display: grid;\\n  padding-bottom: 12px;\\n  border-bottom: 1px solid #a0a6b8;\\n}\\nheader b {\\n  font-size: 22px;\\n}\\nsmall {\\n  color: #a0a6b8;\\n}\\np {\\n  align-self: flex-start;\\n  max-width: 78%;\\n  margin: 0;\\n  padding: 14px 16px;\\n  border-radius: 18px;\\n  background: #1a1d27;\\n}\\n.me {\\n  align-self: flex-end;\\n  background: #ffb545;\\n  color: #201503;\\n}\\nform {\\n  display: flex;\\n  gap: 10px;\\n  margin-top: auto;\\n}\\ninput {\\n  flex: 1;\\n  min-width: 0;\\n  padding: 14px 18px;\\n  border: 0;\\n  border-radius: 99px;\\n  background: #1a1d27;\\n  color: inherit;\\n  font: inherit;\\n}\\nform button {\\n  width: 50px;\\n  height: 50px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: #ffb545;\\n  color: #201503;\\n  font-size: 22px;\\n}");', solution: `body {
  margin: 0;
  background: #0e1016;
  color: #f2f3f7;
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
  padding-bottom: 12px;
  border-bottom: 1px solid #a0a6b8;
}
header b {
  font-size: 22px;
}
small {
  color: #a0a6b8;
}
p {
  align-self: flex-start;
  max-width: 78%;
  margin: 0;
  padding: 14px 16px;
  border-radius: 18px;
  background: #1a1d27;
}
.me {
  align-self: flex-end;
  background: #ffb545;
  color: #201503;
}
form {
  display: flex;
  gap: 10px;
  margin-top: auto;
}
input {
  flex: 1;
  min-width: 0;
  padding: 14px 18px;
  border: 0;
  border-radius: 99px;
  background: #1a1d27;
  color: inherit;
  font: inherit;
}
form button {
  width: 50px;
  height: 50px;
  border: 0;
  border-radius: 50%;
  background: #ffb545;
  color: #201503;
  font-size: 22px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `padding-bottom`, `border-bottom`, `font-size`, `align-self`, `border-radius`, `margin-top`, `flex`, `min-width`, `border`, `width`, `height`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `padding-bottom`, `border-bottom`, `font-size`, `align-self`, `border-radius`, `margin-top`, `flex`, `min-width`, `border`, `width`, `height`' } } },
    { h: { en: 'Music player: Tin Roof', hi: 'Music player: Tin Roof' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0e1016\`, letters \`#f2f3f7\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`16px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`20px\` air inside, padding and border count into the width
- **\`.app\`**: pushed to the middle, text in the middle
- **\`img\`**: \`100%\` wide, shape \`1\` (width to height), corners \`28px\`, the picture fills its place without being squeezed, shadow \`0 24px 50px rgb(0 0 0 / 35%)\`
- **\`h1, p\`**: no margin
- **\`h1\`**: \`12px\` distance above, letters \`28px\` big, line height \`1.1\`
- **\`p\`**: letters \`#a0a6b8\`
- **\`.bar\`**: \`6px\` high, corners \`3px\`, ground \`linear-gradient(#ffb545, #ffb545) 0 0 / var(--v) 100% no-repeat, #1a1d27\`
- **\`nav\`**: its children side by side, pushed to the middle, middle from top to bottom, \`22px\` between them
- **\`nav button\`**: \`54px\` wide, \`54px\` high, no border, round as a circle, no ground, letters in the colour of the parent, letters \`22px\` big
- **\`nav .big\`**: \`74px\` wide, \`74px\` high, ground \`#ffb545\`, letters \`#201503\`, letters \`26px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0e1016\`, akshar \`#f2f3f7\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`16px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`20px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: beech mein, text beech mein
- **\`img\`**: \`100%\` chauda, shape \`1\` (chaudai aur oonchai), kone \`28px\`, picture bina dabe apni jagah bhare, shadow \`0 24px 50px rgb(0 0 0 / 35%)\`
- **\`h1, p\`**: bina margin
- **\`h1\`**: upar \`12px\` doori, akshar \`28px\` bade, line height \`1.1\`
- **\`p\`**: akshar \`#a0a6b8\`
- **\`.bar\`**: \`6px\` ooncha, kone \`3px\`, zameen \`linear-gradient(#ffb545, #ffb545) 0 0 / var(--v) 100% no-repeat, #1a1d27\`
- **\`nav\`**: bachche saath-saath, beech mein, upar-neeche se beech mein, beech mein \`22px\`
- **\`nav button\`**: \`54px\` chauda, \`54px\` ooncha, bina border, gol, circle jaisa, bina zameen, akshar parent ke rang mein, akshar \`22px\` bade
- **\`nav .big\`**: \`74px\` chauda, \`74px\` ooncha, zameen \`#ffb545\`, akshar \`#201503\`, akshar \`26px\` bade` }, html: `<main class="app">
  <img src="photos/guitar.jpg" alt="">
  <h1>Tin Roof</h1>
  <p>Farida and the Lifts</p>
  <div class="bar" style="--v: 38%">
  </div>
  <nav>
    <button aria-label="Back">⏮</button>
    <button class="big" aria-label="Play">▶</button>
    <button aria-label="Next">⏭</button>
  </nav>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #0e1016;\\n  color: #f2f3f7;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 16px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 20px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  justify-content: center;\\n  text-align: center;\\n}\\nimg {\\n  width: 100%;\\n  aspect-ratio: 1;\\n  border-radius: 28px;\\n  object-fit: cover;\\n  box-shadow: 0 24px 50px rgb(0 0 0 / 35%);\\n}\\nh1, p {\\n  margin: 0;\\n}\\nh1 {\\n  margin-top: 12px;\\n  font-size: 28px;\\n  line-height: 1.1;\\n}\\np {\\n  color: #a0a6b8;\\n}\\n.bar {\\n  height: 6px;\\n  border-radius: 3px;\\n  background: linear-gradient(#ffb545, #ffb545) 0 0 / var(--v) 100% no-repeat, #1a1d27;\\n}\\nnav {\\n  display: flex;\\n  justify-content: center;\\n  align-items: center;\\n  gap: 22px;\\n}\\nnav button {\\n  width: 54px;\\n  height: 54px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: none;\\n  color: inherit;\\n  font-size: 22px;\\n}\\nnav .big {\\n  width: 74px;\\n  height: 74px;\\n  background: #ffb545;\\n  color: #201503;\\n  font-size: 26px;\\n}");', solution: `body {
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
.app {
  justify-content: center;
  text-align: center;
}
img {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 28px;
  object-fit: cover;
  box-shadow: 0 24px 50px rgb(0 0 0 / 35%);
}
h1, p {
  margin: 0;
}
h1 {
  margin-top: 12px;
  font-size: 28px;
  line-height: 1.1;
}
p {
  color: #a0a6b8;
}
.bar {
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(#ffb545, #ffb545) 0 0 / var(--v) 100% no-repeat, #1a1d27;
}
nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 22px;
}
nav button {
  width: 54px;
  height: 54px;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  font-size: 22px;
}
nav .big {
  width: 74px;
  height: 74px;
  background: #ffb545;
  color: #201503;
  font-size: 26px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-content`, `text-align`, `width`, `aspect-ratio`, `border-radius`, `object-fit`, `box-shadow`, `margin-top`, `font-size`, `line-height`, `height`, `align-items`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-content`, `text-align`, `width`, `aspect-ratio`, `border-radius`, `object-fit`, `box-shadow`, `margin-top`, `font-size`, `line-height`, `height`, `align-items`, `border`' } } },
    { h: { en: 'Music player: Orbit', hi: 'Music player: Orbit' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#150f26\`, letters \`#f1ecff\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`12px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`16px\` air inside, padding and border count into the width
- **\`.app\`**: pushed to the middle, text in the middle
- **\`img\`**: \`100%\` wide, shape \`1\` (width to height), corners \`16px\`, the picture fills its place without being squeezed, shadow \`0 24px 50px rgb(0 0 0 / 35%)\`
- **\`h1, p\`**: no margin
- **\`h1\`**: \`12px\` distance above, letters \`29px\` big, line height \`1.1\`
- **\`p\`**: letters \`#aea3cc\`
- **\`.bar\`**: \`6px\` high, corners \`3px\`, ground \`linear-gradient(#a98bff, #a98bff) 0 0 / var(--v) 100% no-repeat, #221a3a\`
- **\`nav\`**: its children side by side, pushed to the middle, middle from top to bottom, \`24px\` between them
- **\`nav button\`**: \`54px\` wide, \`54px\` high, no border, round as a circle, no ground, letters in the colour of the parent, letters \`22px\` big
- **\`nav .big\`**: \`76px\` wide, \`76px\` high, ground \`#a98bff\`, letters \`#160a35\`, letters \`26px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#150f26\`, akshar \`#f1ecff\`, font \`16px/1.45 Verdana, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`12px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`16px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: beech mein, text beech mein
- **\`img\`**: \`100%\` chauda, shape \`1\` (chaudai aur oonchai), kone \`16px\`, picture bina dabe apni jagah bhare, shadow \`0 24px 50px rgb(0 0 0 / 35%)\`
- **\`h1, p\`**: bina margin
- **\`h1\`**: upar \`12px\` doori, akshar \`29px\` bade, line height \`1.1\`
- **\`p\`**: akshar \`#aea3cc\`
- **\`.bar\`**: \`6px\` ooncha, kone \`3px\`, zameen \`linear-gradient(#a98bff, #a98bff) 0 0 / var(--v) 100% no-repeat, #221a3a\`
- **\`nav\`**: bachche saath-saath, beech mein, upar-neeche se beech mein, beech mein \`24px\`
- **\`nav button\`**: \`54px\` chauda, \`54px\` ooncha, bina border, gol, circle jaisa, bina zameen, akshar parent ke rang mein, akshar \`22px\` bade
- **\`nav .big\`**: \`76px\` chauda, \`76px\` ooncha, zameen \`#a98bff\`, akshar \`#160a35\`, akshar \`26px\` bade` }, html: `<main class="app">
  <img src="photos/stars.jpg" alt="">
  <h1>Orbit</h1>
  <p>DJ Umbrella</p>
  <div class="bar" style="--v: 62%">
  </div>
  <nav>
    <button aria-label="Back">⏮</button>
    <button class="big" aria-label="Play">▶</button>
    <button aria-label="Next">⏭</button>
  </nav>
</main>`, starter: `body {

}
.app {

}
.app {

}
img {

}
h1, p {

}
h1 {

}
p {

}
.bar {

}
nav {

}
nav button {

}
nav .big {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #150f26;\\n  color: #f1ecff;\\n  font: 16px/1.45 Verdana, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 16px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  justify-content: center;\\n  text-align: center;\\n}\\nimg {\\n  width: 100%;\\n  aspect-ratio: 1;\\n  border-radius: 16px;\\n  object-fit: cover;\\n  box-shadow: 0 24px 50px rgb(0 0 0 / 35%);\\n}\\nh1, p {\\n  margin: 0;\\n}\\nh1 {\\n  margin-top: 12px;\\n  font-size: 29px;\\n  line-height: 1.1;\\n}\\np {\\n  color: #aea3cc;\\n}\\n.bar {\\n  height: 6px;\\n  border-radius: 3px;\\n  background: linear-gradient(#a98bff, #a98bff) 0 0 / var(--v) 100% no-repeat, #221a3a;\\n}\\nnav {\\n  display: flex;\\n  justify-content: center;\\n  align-items: center;\\n  gap: 24px;\\n}\\nnav button {\\n  width: 54px;\\n  height: 54px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: none;\\n  color: inherit;\\n  font-size: 22px;\\n}\\nnav .big {\\n  width: 76px;\\n  height: 76px;\\n  background: #a98bff;\\n  color: #160a35;\\n  font-size: 26px;\\n}");', solution: `body {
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
.app {
  justify-content: center;
  text-align: center;
}
img {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 16px;
  object-fit: cover;
  box-shadow: 0 24px 50px rgb(0 0 0 / 35%);
}
h1, p {
  margin: 0;
}
h1 {
  margin-top: 12px;
  font-size: 29px;
  line-height: 1.1;
}
p {
  color: #aea3cc;
}
.bar {
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(#a98bff, #a98bff) 0 0 / var(--v) 100% no-repeat, #221a3a;
}
nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
}
nav button {
  width: 54px;
  height: 54px;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  font-size: 22px;
}
nav .big {
  width: 76px;
  height: 76px;
  background: #a98bff;
  color: #160a35;
  font-size: 26px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-content`, `text-align`, `width`, `aspect-ratio`, `border-radius`, `object-fit`, `box-shadow`, `margin-top`, `font-size`, `line-height`, `height`, `align-items`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-content`, `text-align`, `width`, `aspect-ratio`, `border-radius`, `object-fit`, `box-shadow`, `margin-top`, `font-size`, `line-height`, `height`, `align-items`, `border`' } } },
    { h: { en: 'Music player: Low Tide', hi: 'Music player: Low Tide' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#0c1a1a\`, letters \`#e6f5f2\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`18px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`24px\` air inside, padding and border count into the width
- **\`.app\`**: pushed to the middle, text in the middle
- **\`img\`**: \`100%\` wide, shape \`1\` (width to height), corners \`36px\`, the picture fills its place without being squeezed, shadow \`0 24px 50px rgb(0 0 0 / 35%)\`
- **\`h1, p\`**: no margin
- **\`h1\`**: \`12px\` distance above, letters \`30px\` big, line height \`1.1\`
- **\`p\`**: letters \`#94b5af\`
- **\`.bar\`**: \`6px\` high, corners \`3px\`, ground \`linear-gradient(#4fd1b8, #4fd1b8) 0 0 / var(--v) 100% no-repeat, #152a2a\`
- **\`nav\`**: its children side by side, pushed to the middle, middle from top to bottom, \`26px\` between them
- **\`nav button\`**: \`54px\` wide, \`54px\` high, no border, round as a circle, no ground, letters in the colour of the parent, letters \`22px\` big
- **\`nav .big\`**: \`78px\` wide, \`78px\` high, ground \`#4fd1b8\`, letters \`#04201b\`, letters \`26px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#0c1a1a\`, akshar \`#e6f5f2\`, font \`16px/1.45 'Trebuchet MS', sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`18px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`24px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: beech mein, text beech mein
- **\`img\`**: \`100%\` chauda, shape \`1\` (chaudai aur oonchai), kone \`36px\`, picture bina dabe apni jagah bhare, shadow \`0 24px 50px rgb(0 0 0 / 35%)\`
- **\`h1, p\`**: bina margin
- **\`h1\`**: upar \`12px\` doori, akshar \`30px\` bade, line height \`1.1\`
- **\`p\`**: akshar \`#94b5af\`
- **\`.bar\`**: \`6px\` ooncha, kone \`3px\`, zameen \`linear-gradient(#4fd1b8, #4fd1b8) 0 0 / var(--v) 100% no-repeat, #152a2a\`
- **\`nav\`**: bachche saath-saath, beech mein, upar-neeche se beech mein, beech mein \`26px\`
- **\`nav button\`**: \`54px\` chauda, \`54px\` ooncha, bina border, gol, circle jaisa, bina zameen, akshar parent ke rang mein, akshar \`22px\` bade
- **\`nav .big\`**: \`78px\` chauda, \`78px\` ooncha, zameen \`#4fd1b8\`, akshar \`#04201b\`, akshar \`26px\` bade` }, html: `<main class="app">
  <img src="photos/sea.jpg" alt="">
  <h1>Low Tide</h1>
  <p>Four Fishermen</p>
  <div class="bar" style="--v: 14%">
  </div>
  <nav>
    <button aria-label="Back">⏮</button>
    <button class="big" aria-label="Play">▶</button>
    <button aria-label="Next">⏭</button>
  </nav>
</main>`, starter: '', test: `return sheet("body {\\n  margin: 0;\\n  background: #0c1a1a;\\n  color: #e6f5f2;\\n  font: 16px/1.45 'Trebuchet MS', sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 18px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 24px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  justify-content: center;\\n  text-align: center;\\n}\\nimg {\\n  width: 100%;\\n  aspect-ratio: 1;\\n  border-radius: 36px;\\n  object-fit: cover;\\n  box-shadow: 0 24px 50px rgb(0 0 0 / 35%);\\n}\\nh1, p {\\n  margin: 0;\\n}\\nh1 {\\n  margin-top: 12px;\\n  font-size: 30px;\\n  line-height: 1.1;\\n}\\np {\\n  color: #94b5af;\\n}\\n.bar {\\n  height: 6px;\\n  border-radius: 3px;\\n  background: linear-gradient(#4fd1b8, #4fd1b8) 0 0 / var(--v) 100% no-repeat, #152a2a;\\n}\\nnav {\\n  display: flex;\\n  justify-content: center;\\n  align-items: center;\\n  gap: 26px;\\n}\\nnav button {\\n  width: 54px;\\n  height: 54px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: none;\\n  color: inherit;\\n  font-size: 22px;\\n}\\nnav .big {\\n  width: 78px;\\n  height: 78px;\\n  background: #4fd1b8;\\n  color: #04201b;\\n  font-size: 26px;\\n}");`, solution: `body {
  margin: 0;
  background: #0c1a1a;
  color: #e6f5f2;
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
  justify-content: center;
  text-align: center;
}
img {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 36px;
  object-fit: cover;
  box-shadow: 0 24px 50px rgb(0 0 0 / 35%);
}
h1, p {
  margin: 0;
}
h1 {
  margin-top: 12px;
  font-size: 30px;
  line-height: 1.1;
}
p {
  color: #94b5af;
}
.bar {
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(#4fd1b8, #4fd1b8) 0 0 / var(--v) 100% no-repeat, #152a2a;
}
nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 26px;
}
nav button {
  width: 54px;
  height: 54px;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  font-size: 22px;
}
nav .big {
  width: 78px;
  height: 78px;
  background: #4fd1b8;
  color: #04201b;
  font-size: 26px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-content`, `text-align`, `width`, `aspect-ratio`, `border-radius`, `object-fit`, `box-shadow`, `margin-top`, `font-size`, `line-height`, `height`, `align-items`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-content`, `text-align`, `width`, `aspect-ratio`, `border-radius`, `object-fit`, `box-shadow`, `margin-top`, `font-size`, `line-height`, `height`, `align-items`, `border`' } } },
    { h: { en: 'Music player: Red Garage', hi: 'Music player: Red Garage' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#eeeeec\`, letters \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: its children one below the other (flex), \`14px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`18px\` air inside, padding and border count into the width
- **\`.app\`**: pushed to the middle, text in the middle
- **\`img\`**: \`100%\` wide, shape \`1\` (width to height), corners \`10px\`, the picture fills its place without being squeezed, shadow \`0 24px 50px rgb(0 0 0 / 35%)\`
- **\`h1, p\`**: no margin
- **\`h1\`**: \`12px\` distance above, letters \`31px\` big, line height \`1.1\`
- **\`p\`**: letters \`#66665f\`
- **\`.bar\`**: \`6px\` high, corners \`3px\`, ground \`linear-gradient(#d0381f, #d0381f) 0 0 / var(--v) 100% no-repeat, #ffffff\`
- **\`nav\`**: its children side by side, pushed to the middle, middle from top to bottom, \`28px\` between them
- **\`nav button\`**: \`54px\` wide, \`54px\` high, no border, round as a circle, no ground, letters in the colour of the parent, letters \`22px\` big
- **\`nav .big\`**: \`80px\` wide, \`80px\` high, ground \`#d0381f\`, letters \`#ffffff\`, letters \`26px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#eeeeec\`, akshar \`#222220\`, font \`16px/1.45 Georgia, serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`14px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`18px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: beech mein, text beech mein
- **\`img\`**: \`100%\` chauda, shape \`1\` (chaudai aur oonchai), kone \`10px\`, picture bina dabe apni jagah bhare, shadow \`0 24px 50px rgb(0 0 0 / 35%)\`
- **\`h1, p\`**: bina margin
- **\`h1\`**: upar \`12px\` doori, akshar \`31px\` bade, line height \`1.1\`
- **\`p\`**: akshar \`#66665f\`
- **\`.bar\`**: \`6px\` ooncha, kone \`3px\`, zameen \`linear-gradient(#d0381f, #d0381f) 0 0 / var(--v) 100% no-repeat, #ffffff\`
- **\`nav\`**: bachche saath-saath, beech mein, upar-neeche se beech mein, beech mein \`28px\`
- **\`nav button\`**: \`54px\` chauda, \`54px\` ooncha, bina border, gol, circle jaisa, bina zameen, akshar parent ke rang mein, akshar \`22px\` bade
- **\`nav .big\`**: \`80px\` chauda, \`80px\` ooncha, zameen \`#d0381f\`, akshar \`#ffffff\`, akshar \`26px\` bade` }, html: `<main class="app">
  <img src="photos/car.jpg" alt="">
  <h1>Red Garage</h1>
  <p>Nineteen Years</p>
  <div class="bar" style="--v: 81%">
  </div>
  <nav>
    <button aria-label="Back">⏮</button>
    <button class="big" aria-label="Play">▶</button>
    <button aria-label="Next">⏭</button>
  </nav>
</main>`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  background: #eeeeec;\\n  color: #222220;\\n  font: 16px/1.45 Georgia, serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 14px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 18px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  justify-content: center;\\n  text-align: center;\\n}\\nimg {\\n  width: 100%;\\n  aspect-ratio: 1;\\n  border-radius: 10px;\\n  object-fit: cover;\\n  box-shadow: 0 24px 50px rgb(0 0 0 / 35%);\\n}\\nh1, p {\\n  margin: 0;\\n}\\nh1 {\\n  margin-top: 12px;\\n  font-size: 31px;\\n  line-height: 1.1;\\n}\\np {\\n  color: #66665f;\\n}\\n.bar {\\n  height: 6px;\\n  border-radius: 3px;\\n  background: linear-gradient(#d0381f, #d0381f) 0 0 / var(--v) 100% no-repeat, #ffffff;\\n}\\nnav {\\n  display: flex;\\n  justify-content: center;\\n  align-items: center;\\n  gap: 28px;\\n}\\nnav button {\\n  width: 54px;\\n  height: 54px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: none;\\n  color: inherit;\\n  font-size: 22px;\\n}\\nnav .big {\\n  width: 80px;\\n  height: 80px;\\n  background: #d0381f;\\n  color: #ffffff;\\n  font-size: 26px;\\n}");', solution: `body {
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
  justify-content: center;
  text-align: center;
}
img {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 10px;
  object-fit: cover;
  box-shadow: 0 24px 50px rgb(0 0 0 / 35%);
}
h1, p {
  margin: 0;
}
h1 {
  margin-top: 12px;
  font-size: 31px;
  line-height: 1.1;
}
p {
  color: #66665f;
}
.bar {
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(#d0381f, #d0381f) 0 0 / var(--v) 100% no-repeat, #ffffff;
}
nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 28px;
}
nav button {
  width: 54px;
  height: 54px;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  font-size: 22px;
}
nav .big {
  width: 80px;
  height: 80px;
  background: #d0381f;
  color: #ffffff;
  font-size: 26px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-content`, `text-align`, `width`, `aspect-ratio`, `border-radius`, `object-fit`, `box-shadow`, `margin-top`, `font-size`, `line-height`, `height`, `align-items`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-content`, `text-align`, `width`, `aspect-ratio`, `border-radius`, `object-fit`, `box-shadow`, `margin-top`, `font-size`, `line-height`, `height`, `align-items`, `border`' } } },
    { h: { en: 'Music player: Butter', hi: 'Music player: Butter' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, ground \`#fbf4e9\`, letters \`#3a2714\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: its children one below the other (flex), \`20px\` between them, at most \`430px\` wide, at least \`100svh\` high, in the middle of the page (automatic margin left and right), \`22px\` air inside, padding and border count into the width
- **\`.app\`**: pushed to the middle, text in the middle
- **\`img\`**: \`100%\` wide, shape \`1\` (width to height), corners \`24px\`, the picture fills its place without being squeezed, shadow \`0 24px 50px rgb(0 0 0 / 35%)\`
- **\`h1, p\`**: no margin
- **\`h1\`**: \`12px\` distance above, letters \`32px\` big, line height \`1.1\`
- **\`p\`**: letters \`#7a6450\`
- **\`.bar\`**: \`6px\` high, corners \`3px\`, ground \`linear-gradient(#b4511d, #b4511d) 0 0 / var(--v) 100% no-repeat, #ffffff\`
- **\`nav\`**: its children side by side, pushed to the middle, middle from top to bottom, \`30px\` between them
- **\`nav button\`**: \`54px\` wide, \`54px\` high, no border, round as a circle, no ground, letters in the colour of the parent, letters \`22px\` big
- **\`nav .big\`**: \`82px\` wide, \`82px\` high, ground \`#b4511d\`, letters \`#ffffff\`, letters \`26px\` big`, hi: `Design sheet:

- **\`body\`**: bina margin, zameen \`#fbf4e9\`, akshar \`#3a2714\`, font \`16px/1.45 system-ui, sans-serif\`
- **\`.app\`**: bachche ek ke neeche ek (flex), beech mein \`20px\`, zyada se zyada \`430px\` chauda, kam se kam \`100svh\` ooncha, page ke beech (left-right automatic margin), andar \`22px\` hawa, padding aur border chaudai mein gine
- **\`.app\`**: beech mein, text beech mein
- **\`img\`**: \`100%\` chauda, shape \`1\` (chaudai aur oonchai), kone \`24px\`, picture bina dabe apni jagah bhare, shadow \`0 24px 50px rgb(0 0 0 / 35%)\`
- **\`h1, p\`**: bina margin
- **\`h1\`**: upar \`12px\` doori, akshar \`32px\` bade, line height \`1.1\`
- **\`p\`**: akshar \`#7a6450\`
- **\`.bar\`**: \`6px\` ooncha, kone \`3px\`, zameen \`linear-gradient(#b4511d, #b4511d) 0 0 / var(--v) 100% no-repeat, #ffffff\`
- **\`nav\`**: bachche saath-saath, beech mein, upar-neeche se beech mein, beech mein \`30px\`
- **\`nav button\`**: \`54px\` chauda, \`54px\` ooncha, bina border, gol, circle jaisa, bina zameen, akshar parent ke rang mein, akshar \`22px\` bade
- **\`nav .big\`**: \`82px\` chauda, \`82px\` ooncha, zameen \`#b4511d\`, akshar \`#ffffff\`, akshar \`26px\` bade` }, html: `<main class="app">
  <img src="photos/croissant.jpg" alt="">
  <h1>Butter</h1>
  <p>The Early Shift</p>
  <div class="bar" style="--v: 50%">
  </div>
  <nav>
    <button aria-label="Back">⏮</button>
    <button class="big" aria-label="Play">▶</button>
    <button aria-label="Next">⏭</button>
  </nav>
</main>`, starter: `body {

}
.app {

}
.app {

}
img {

}
h1, p {

}
h1 {

}
p {

}
.bar {

}
nav {

}
nav button {

}
nav .big {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  background: #fbf4e9;\\n  color: #3a2714;\\n  font: 16px/1.45 system-ui, sans-serif;\\n}\\n.app {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 20px;\\n  max-width: 430px;\\n  min-height: 100svh;\\n  margin: 0 auto;\\n  padding: 22px;\\n  box-sizing: border-box;\\n}\\n.app {\\n  justify-content: center;\\n  text-align: center;\\n}\\nimg {\\n  width: 100%;\\n  aspect-ratio: 1;\\n  border-radius: 24px;\\n  object-fit: cover;\\n  box-shadow: 0 24px 50px rgb(0 0 0 / 35%);\\n}\\nh1, p {\\n  margin: 0;\\n}\\nh1 {\\n  margin-top: 12px;\\n  font-size: 32px;\\n  line-height: 1.1;\\n}\\np {\\n  color: #7a6450;\\n}\\n.bar {\\n  height: 6px;\\n  border-radius: 3px;\\n  background: linear-gradient(#b4511d, #b4511d) 0 0 / var(--v) 100% no-repeat, #ffffff;\\n}\\nnav {\\n  display: flex;\\n  justify-content: center;\\n  align-items: center;\\n  gap: 30px;\\n}\\nnav button {\\n  width: 54px;\\n  height: 54px;\\n  border: 0;\\n  border-radius: 50%;\\n  background: none;\\n  color: inherit;\\n  font-size: 22px;\\n}\\nnav .big {\\n  width: 82px;\\n  height: 82px;\\n  background: #b4511d;\\n  color: #ffffff;\\n  font-size: 26px;\\n}");', solution: `body {
  margin: 0;
  background: #fbf4e9;
  color: #3a2714;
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
  justify-content: center;
  text-align: center;
}
img {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 24px;
  object-fit: cover;
  box-shadow: 0 24px 50px rgb(0 0 0 / 35%);
}
h1, p {
  margin: 0;
}
h1 {
  margin-top: 12px;
  font-size: 32px;
  line-height: 1.1;
}
p {
  color: #7a6450;
}
.bar {
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(#b4511d, #b4511d) 0 0 / var(--v) 100% no-repeat, #ffffff;
}
nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
}
nav button {
  width: 54px;
  height: 54px;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  font-size: 22px;
}
nav .big {
  width: 82px;
  height: 82px;
  background: #b4511d;
  color: #ffffff;
  font-size: 26px;
}`, hint: { en: 'Properties you need: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-content`, `text-align`, `width`, `aspect-ratio`, `border-radius`, `object-fit`, `box-shadow`, `margin-top`, `font-size`, `line-height`, `height`, `align-items`, `border`', hi: 'Ye properties lagengi: `margin`, `background`, `color`, `font`, `display`, `flex-direction`, `gap`, `max-width`, `min-height`, `padding`, `box-sizing`, `justify-content`, `text-align`, `width`, `aspect-ratio`, `border-radius`, `object-fit`, `box-shadow`, `margin-top`, `font-size`, `line-height`, `height`, `align-items`, `border`' } } },
  ],
};
