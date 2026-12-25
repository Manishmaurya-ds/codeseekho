export default {
  id: 'css-site-brutal',
  title: { en: 'Websites: thick lines, loud colours', hi: 'Websites: Moti lines, tez rang' },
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
    { h: { en: 'SHAPE CLUB: a drawing class', hi: 'SHAPE CLUB: drawing class' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`14px\` air inside, ground \`#ffe45c\`, letters \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: \`12px 18px\` air inside, border \`3px solid #111111\`, ground \`#111111\`, letters \`white\`, weight \`900\`
- **\`main\`**: outer distance \`20px 0\`, \`26px 20px\` air inside, border \`3px solid #111111\`, ground \`white\`, shadow \`8px 8px 0 #111111\`
- **\`h1\`**: no margin, letters \`clamp(40px, 12vw, 104px)\` big, line height \`0.92\`, weight \`900\`, distance between the letters \`-0.04em\`
- **\`button\`**: \`16px 24px\` air inside, border \`3px solid #111111\`, ground \`#ff5c39\`, letters \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` changes in \`0.1s\`, \`box-shadow\` changes in \`0.1s\`
- **\`button:hover\`**: moved by \`5px 5px\`, shadow \`0 0 0 #111111\`
- **\`ol\`**: a grid, as many equal columns as fit, each at least \`220px\` (\`auto-fit\`), \`12px\` between them, no margin, no padding, no points
- **\`li\`**: \`18px\` air inside, border \`3px solid #111111\`, ground \`white\`
- **\`li:nth-child(2)\`**: ground \`#b8a4ff\`
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`240px\` high, \`20px\` distance above, border \`3px solid #111111\`, padding and border count into the width, the picture fills its place without being squeezed, filter \`grayscale(1) contrast(1.2)\``, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`14px\` hawa, zameen \`#ffe45c\`, akshar \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: andar \`12px 18px\` hawa, border \`3px solid #111111\`, zameen \`#111111\`, akshar \`white\`, motai \`900\`
- **\`main\`**: bahar \`20px 0\` doori, andar \`26px 20px\` hawa, border \`3px solid #111111\`, zameen \`white\`, shadow \`8px 8px 0 #111111\`
- **\`h1\`**: bina margin, akshar \`clamp(40px, 12vw, 104px)\` bade, line height \`0.92\`, motai \`900\`, aksharon ke beech \`-0.04em\`
- **\`button\`**: andar \`16px 24px\` hawa, border \`3px solid #111111\`, zameen \`#ff5c39\`, akshar \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` \`0.1s\` mein badle, \`box-shadow\` \`0.1s\` mein badle
- **\`button:hover\`**: \`5px 5px\` khiska, shadow \`0 0 0 #111111\`
- **\`ol\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`220px\` (\`auto-fit\`), beech mein \`12px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`18px\` hawa, border \`3px solid #111111\`, zameen \`white\`
- **\`li:nth-child(2)\`**: zameen \`#b8a4ff\`
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`240px\` ooncha, upar \`20px\` doori, border \`3px solid #111111\`, padding aur border chaudai mein gine, picture bina dabe apni jagah bhare, filter \`grayscale(1) contrast(1.2)\`` }, html: `<header>SHAPE CLUB</header>
<main>
  <h1>Draw bad circles</h1>
  <p>A drawing class for people who say they cannot draw. We do not teach. We draw.</p>
  <button>I come on Monday</button>
</main>
<ol>
  <li>
    <b>Monday</b> circles</li>
  <li>
    <b>Tuesday</b> worse circles</li>
  <li>
    <b>Friday</b> one good circle</li>
</ol>
<img src="photos/shapes.jpg" alt="Shapes">`, starter: `body {

}
header {

}
main {

}
h1 {

}
button {

}
button:hover {

}
ol {

}
li {

}
li:nth-child(2) {

}
li b {

}
body > img {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  padding: 14px;\\n  background: #ffe45c;\\n  color: #111111;\\n  font: 500 18px/1.45 system-ui, sans-serif;\\n}\\nheader {\\n  padding: 12px 18px;\\n  border: 3px solid #111111;\\n  background: #111111;\\n  color: white;\\n  font-weight: 900;\\n}\\nmain {\\n  margin: 20px 0;\\n  padding: 26px 20px;\\n  border: 3px solid #111111;\\n  background: white;\\n  box-shadow: 8px 8px 0 #111111;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(40px, 12vw, 104px);\\n  line-height: 0.92;\\n  font-weight: 900;\\n  letter-spacing: -0.04em;\\n}\\nbutton {\\n  padding: 16px 24px;\\n  border: 3px solid #111111;\\n  background: #ff5c39;\\n  color: #111111;\\n  font: 900 18px system-ui;\\n  box-shadow: 5px 5px 0 #111111;\\n  transition: translate 0.1s, box-shadow 0.1s;\\n}\\nbutton:hover {\\n  translate: 5px 5px;\\n  box-shadow: 0 0 0 #111111;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\\n  gap: 12px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 18px;\\n  border: 3px solid #111111;\\n  background: white;\\n}\\nli:nth-child(2) {\\n  background: #b8a4ff;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 240px;\\n  margin-top: 20px;\\n  border: 3px solid #111111;\\n  box-sizing: border-box;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.2);\\n}");', solution: `body {
  margin: 0;
  padding: 14px;
  background: #ffe45c;
  color: #111111;
  font: 500 18px/1.45 system-ui, sans-serif;
}
header {
  padding: 12px 18px;
  border: 3px solid #111111;
  background: #111111;
  color: white;
  font-weight: 900;
}
main {
  margin: 20px 0;
  padding: 26px 20px;
  border: 3px solid #111111;
  background: white;
  box-shadow: 8px 8px 0 #111111;
}
h1 {
  margin: 0;
  font-size: clamp(40px, 12vw, 104px);
  line-height: 0.92;
  font-weight: 900;
  letter-spacing: -0.04em;
}
button {
  padding: 16px 24px;
  border: 3px solid #111111;
  background: #ff5c39;
  color: #111111;
  font: 900 18px system-ui;
  box-shadow: 5px 5px 0 #111111;
  transition: translate 0.1s, box-shadow 0.1s;
}
button:hover {
  translate: 5px 5px;
  box-shadow: 0 0 0 #111111;
}
ol {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 18px;
  border: 3px solid #111111;
  background: white;
}
li:nth-child(2) {
  background: #b8a4ff;
}
li b {
  display: block;
  font-size: 22px;
}
body > img {
  display: block;
  width: 100%;
  height: 240px;
  margin-top: 20px;
  border: 3px solid #111111;
  box-sizing: border-box;
  object-fit: cover;
  filter: grayscale(1) contrast(1.2);
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`' } } },
    { h: { en: 'WALK WALK WALK: a street action', hi: 'WALK WALK WALK: sadak ka action' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`15px\` air inside, ground \`#b8f2ff\`, letters \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: \`12px 18px\` air inside, border \`3px solid #111111\`, ground \`#111111\`, letters \`white\`, weight \`900\`
- **\`main\`**: outer distance \`21px 0\`, \`26px 20px\` air inside, border \`3px solid #111111\`, ground \`white\`, shadow \`10px 10px 0 #111111\`
- **\`h1\`**: no margin, letters \`clamp(40px, 12vw, 106px)\` big, line height \`0.92\`, weight \`900\`, distance between the letters \`-0.04em\`
- **\`button\`**: \`16px 24px\` air inside, border \`3px solid #111111\`, ground \`#ffd400\`, letters \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` changes in \`0.1s\`, \`box-shadow\` changes in \`0.1s\`
- **\`button:hover\`**: moved by \`5px 5px\`, shadow \`0 0 0 #111111\`
- **\`ol\`**: a grid, as many equal columns as fit, each at least \`220px\` (\`auto-fit\`), \`13px\` between them, no margin, no padding, no points
- **\`li\`**: \`18px\` air inside, border \`3px solid #111111\`, ground \`white\`
- **\`li:nth-child(2)\`**: ground \`#ff9d6e\`
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`250px\` high, \`21px\` distance above, border \`3px solid #111111\`, padding and border count into the width, the picture fills its place without being squeezed, filter \`grayscale(1) contrast(1.2)\``, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`15px\` hawa, zameen \`#b8f2ff\`, akshar \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: andar \`12px 18px\` hawa, border \`3px solid #111111\`, zameen \`#111111\`, akshar \`white\`, motai \`900\`
- **\`main\`**: bahar \`21px 0\` doori, andar \`26px 20px\` hawa, border \`3px solid #111111\`, zameen \`white\`, shadow \`10px 10px 0 #111111\`
- **\`h1\`**: bina margin, akshar \`clamp(40px, 12vw, 106px)\` bade, line height \`0.92\`, motai \`900\`, aksharon ke beech \`-0.04em\`
- **\`button\`**: andar \`16px 24px\` hawa, border \`3px solid #111111\`, zameen \`#ffd400\`, akshar \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` \`0.1s\` mein badle, \`box-shadow\` \`0.1s\` mein badle
- **\`button:hover\`**: \`5px 5px\` khiska, shadow \`0 0 0 #111111\`
- **\`ol\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`220px\` (\`auto-fit\`), beech mein \`13px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`18px\` hawa, border \`3px solid #111111\`, zameen \`white\`
- **\`li:nth-child(2)\`**: zameen \`#ff9d6e\`
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`250px\` ooncha, upar \`21px\` doori, border \`3px solid #111111\`, padding aur border chaudai mein gine, picture bina dabe apni jagah bhare, filter \`grayscale(1) contrast(1.2)\`` }, html: `<header>WALK WALK WALK</header>
<main>
  <h1>Give the street back</h1>
  <p>One Sunday a month without cars. Bring chairs.</p>
  <button>Bring a chair</button>
</main>
<ol>
  <li>
    <b>10:00</b> cars out</li>
  <li>
    <b>11:00</b> chairs in</li>
  <li>
    <b>20:00</b> nobody wants to go home</li>
</ol>
<img src="photos/city.jpg" alt="Crossing from above">`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  padding: 15px;\\n  background: #b8f2ff;\\n  color: #111111;\\n  font: 500 18px/1.45 system-ui, sans-serif;\\n}\\nheader {\\n  padding: 12px 18px;\\n  border: 3px solid #111111;\\n  background: #111111;\\n  color: white;\\n  font-weight: 900;\\n}\\nmain {\\n  margin: 21px 0;\\n  padding: 26px 20px;\\n  border: 3px solid #111111;\\n  background: white;\\n  box-shadow: 10px 10px 0 #111111;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(40px, 12vw, 106px);\\n  line-height: 0.92;\\n  font-weight: 900;\\n  letter-spacing: -0.04em;\\n}\\nbutton {\\n  padding: 16px 24px;\\n  border: 3px solid #111111;\\n  background: #ffd400;\\n  color: #111111;\\n  font: 900 18px system-ui;\\n  box-shadow: 5px 5px 0 #111111;\\n  transition: translate 0.1s, box-shadow 0.1s;\\n}\\nbutton:hover {\\n  translate: 5px 5px;\\n  box-shadow: 0 0 0 #111111;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\\n  gap: 13px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 18px;\\n  border: 3px solid #111111;\\n  background: white;\\n}\\nli:nth-child(2) {\\n  background: #ff9d6e;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 250px;\\n  margin-top: 21px;\\n  border: 3px solid #111111;\\n  box-sizing: border-box;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.2);\\n}");', solution: `body {
  margin: 0;
  padding: 15px;
  background: #b8f2ff;
  color: #111111;
  font: 500 18px/1.45 system-ui, sans-serif;
}
header {
  padding: 12px 18px;
  border: 3px solid #111111;
  background: #111111;
  color: white;
  font-weight: 900;
}
main {
  margin: 21px 0;
  padding: 26px 20px;
  border: 3px solid #111111;
  background: white;
  box-shadow: 10px 10px 0 #111111;
}
h1 {
  margin: 0;
  font-size: clamp(40px, 12vw, 106px);
  line-height: 0.92;
  font-weight: 900;
  letter-spacing: -0.04em;
}
button {
  padding: 16px 24px;
  border: 3px solid #111111;
  background: #ffd400;
  color: #111111;
  font: 900 18px system-ui;
  box-shadow: 5px 5px 0 #111111;
  transition: translate 0.1s, box-shadow 0.1s;
}
button:hover {
  translate: 5px 5px;
  box-shadow: 0 0 0 #111111;
}
ol {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 13px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 18px;
  border: 3px solid #111111;
  background: white;
}
li:nth-child(2) {
  background: #ff9d6e;
}
li b {
  display: block;
  font-size: 22px;
}
body > img {
  display: block;
  width: 100%;
  height: 250px;
  margin-top: 21px;
  border: 3px solid #111111;
  box-sizing: border-box;
  object-fit: cover;
  filter: grayscale(1) contrast(1.2);
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`' } } },
    { h: { en: 'CALL YOUR MOTHER: a funny service', hi: 'CALL YOUR MOTHER: mazedaar service' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`16px\` air inside, ground \`#ffc2dd\`, letters \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: \`12px 18px\` air inside, border \`3px solid #111111\`, ground \`#111111\`, letters \`white\`, weight \`900\`
- **\`main\`**: outer distance \`22px 0\`, \`26px 20px\` air inside, border \`3px solid #111111\`, ground \`white\`, shadow \`12px 12px 0 #111111\`
- **\`h1\`**: no margin, letters \`clamp(40px, 12vw, 108px)\` big, line height \`0.92\`, weight \`900\`, distance between the letters \`-0.04em\`
- **\`button\`**: \`16px 24px\` air inside, border \`3px solid #111111\`, ground \`#7c5cff\`, letters \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` changes in \`0.1s\`, \`box-shadow\` changes in \`0.1s\`
- **\`button:hover\`**: moved by \`5px 5px\`, shadow \`0 0 0 #111111\`
- **\`ol\`**: a grid, as many equal columns as fit, each at least \`220px\` (\`auto-fit\`), \`14px\` between them, no margin, no padding, no points
- **\`li\`**: \`18px\` air inside, border \`3px solid #111111\`, ground \`white\`
- **\`li:nth-child(2)\`**: ground \`#fff27a\`
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`260px\` high, \`22px\` distance above, border \`3px solid #111111\`, padding and border count into the width, the picture fills its place without being squeezed, filter \`grayscale(1) contrast(1.2)\``, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`16px\` hawa, zameen \`#ffc2dd\`, akshar \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: andar \`12px 18px\` hawa, border \`3px solid #111111\`, zameen \`#111111\`, akshar \`white\`, motai \`900\`
- **\`main\`**: bahar \`22px 0\` doori, andar \`26px 20px\` hawa, border \`3px solid #111111\`, zameen \`white\`, shadow \`12px 12px 0 #111111\`
- **\`h1\`**: bina margin, akshar \`clamp(40px, 12vw, 108px)\` bade, line height \`0.92\`, motai \`900\`, aksharon ke beech \`-0.04em\`
- **\`button\`**: andar \`16px 24px\` hawa, border \`3px solid #111111\`, zameen \`#7c5cff\`, akshar \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` \`0.1s\` mein badle, \`box-shadow\` \`0.1s\` mein badle
- **\`button:hover\`**: \`5px 5px\` khiska, shadow \`0 0 0 #111111\`
- **\`ol\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`220px\` (\`auto-fit\`), beech mein \`14px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`18px\` hawa, border \`3px solid #111111\`, zameen \`white\`
- **\`li:nth-child(2)\`**: zameen \`#fff27a\`
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`260px\` ooncha, upar \`22px\` doori, border \`3px solid #111111\`, padding aur border chaudai mein gine, picture bina dabe apni jagah bhare, filter \`grayscale(1) contrast(1.2)\`` }, html: `<header>CALL YOUR MOTHER</header>
<main>
  <h1>She is waiting</h1>
  <p>A service that calls you until you call her.</p>
  <button>I promise</button>
</main>
<ol>
  <li>
    <b>Reminder one</b> friendly</li>
  <li>
    <b>Reminder two</b> less friendly</li>
  <li>
    <b>Reminder three</b> she calls you</li>
</ol>
<img src="photos/telephone.jpg" alt="Old telephone">`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  padding: 16px;\\n  background: #ffc2dd;\\n  color: #111111;\\n  font: 500 18px/1.45 system-ui, sans-serif;\\n}\\nheader {\\n  padding: 12px 18px;\\n  border: 3px solid #111111;\\n  background: #111111;\\n  color: white;\\n  font-weight: 900;\\n}\\nmain {\\n  margin: 22px 0;\\n  padding: 26px 20px;\\n  border: 3px solid #111111;\\n  background: white;\\n  box-shadow: 12px 12px 0 #111111;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(40px, 12vw, 108px);\\n  line-height: 0.92;\\n  font-weight: 900;\\n  letter-spacing: -0.04em;\\n}\\nbutton {\\n  padding: 16px 24px;\\n  border: 3px solid #111111;\\n  background: #7c5cff;\\n  color: #111111;\\n  font: 900 18px system-ui;\\n  box-shadow: 5px 5px 0 #111111;\\n  transition: translate 0.1s, box-shadow 0.1s;\\n}\\nbutton:hover {\\n  translate: 5px 5px;\\n  box-shadow: 0 0 0 #111111;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\\n  gap: 14px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 18px;\\n  border: 3px solid #111111;\\n  background: white;\\n}\\nli:nth-child(2) {\\n  background: #fff27a;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 260px;\\n  margin-top: 22px;\\n  border: 3px solid #111111;\\n  box-sizing: border-box;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.2);\\n}");', solution: `body {
  margin: 0;
  padding: 16px;
  background: #ffc2dd;
  color: #111111;
  font: 500 18px/1.45 system-ui, sans-serif;
}
header {
  padding: 12px 18px;
  border: 3px solid #111111;
  background: #111111;
  color: white;
  font-weight: 900;
}
main {
  margin: 22px 0;
  padding: 26px 20px;
  border: 3px solid #111111;
  background: white;
  box-shadow: 12px 12px 0 #111111;
}
h1 {
  margin: 0;
  font-size: clamp(40px, 12vw, 108px);
  line-height: 0.92;
  font-weight: 900;
  letter-spacing: -0.04em;
}
button {
  padding: 16px 24px;
  border: 3px solid #111111;
  background: #7c5cff;
  color: #111111;
  font: 900 18px system-ui;
  box-shadow: 5px 5px 0 #111111;
  transition: translate 0.1s, box-shadow 0.1s;
}
button:hover {
  translate: 5px 5px;
  box-shadow: 0 0 0 #111111;
}
ol {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 18px;
  border: 3px solid #111111;
  background: white;
}
li:nth-child(2) {
  background: #fff27a;
}
li b {
  display: block;
  font-size: 22px;
}
body > img {
  display: block;
  width: 100%;
  height: 260px;
  margin-top: 22px;
  border: 3px solid #111111;
  box-sizing: border-box;
  object-fit: cover;
  filter: grayscale(1) contrast(1.2);
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`' } } },
    { h: { en: 'RICE NOT NICE: a rice shop', hi: 'RICE NOT NICE: chawal ki dukaan' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`17px\` air inside, ground \`#c8f7a6\`, letters \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: \`12px 18px\` air inside, border \`3px solid #111111\`, ground \`#111111\`, letters \`white\`, weight \`900\`
- **\`main\`**: outer distance \`23px 0\`, \`26px 20px\` air inside, border \`3px solid #111111\`, ground \`white\`, shadow \`14px 14px 0 #111111\`
- **\`h1\`**: no margin, letters \`clamp(40px, 12vw, 110px)\` big, line height \`0.92\`, weight \`900\`, distance between the letters \`-0.04em\`
- **\`button\`**: \`16px 24px\` air inside, border \`3px solid #111111\`, ground \`#ff7ab8\`, letters \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` changes in \`0.1s\`, \`box-shadow\` changes in \`0.1s\`
- **\`button:hover\`**: moved by \`5px 5px\`, shadow \`0 0 0 #111111\`
- **\`ol\`**: a grid, as many equal columns as fit, each at least \`220px\` (\`auto-fit\`), \`15px\` between them, no margin, no padding, no points
- **\`li\`**: \`18px\` air inside, border \`3px solid #111111\`, ground \`white\`
- **\`li:nth-child(2)\`**: ground \`#ffb0d0\`
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`270px\` high, \`23px\` distance above, border \`3px solid #111111\`, padding and border count into the width, the picture fills its place without being squeezed, filter \`grayscale(1) contrast(1.2)\``, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`17px\` hawa, zameen \`#c8f7a6\`, akshar \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: andar \`12px 18px\` hawa, border \`3px solid #111111\`, zameen \`#111111\`, akshar \`white\`, motai \`900\`
- **\`main\`**: bahar \`23px 0\` doori, andar \`26px 20px\` hawa, border \`3px solid #111111\`, zameen \`white\`, shadow \`14px 14px 0 #111111\`
- **\`h1\`**: bina margin, akshar \`clamp(40px, 12vw, 110px)\` bade, line height \`0.92\`, motai \`900\`, aksharon ke beech \`-0.04em\`
- **\`button\`**: andar \`16px 24px\` hawa, border \`3px solid #111111\`, zameen \`#ff7ab8\`, akshar \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` \`0.1s\` mein badle, \`box-shadow\` \`0.1s\` mein badle
- **\`button:hover\`**: \`5px 5px\` khiska, shadow \`0 0 0 #111111\`
- **\`ol\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`220px\` (\`auto-fit\`), beech mein \`15px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`18px\` hawa, border \`3px solid #111111\`, zameen \`white\`
- **\`li:nth-child(2)\`**: zameen \`#ffb0d0\`
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`270px\` ooncha, upar \`23px\` doori, border \`3px solid #111111\`, padding aur border chaudai mein gine, picture bina dabe apni jagah bhare, filter \`grayscale(1) contrast(1.2)\`` }, html: `<header>RICE NOT NICE</header>
<main>
  <h1>Honest rice, ugly bags</h1>
  <p>We spend nothing on the bag. Look at it.</p>
  <button>Take a bag</button>
</main>
<ol>
  <li>
    <b>1 kg</b> ₹90</li>
  <li>
    <b>5 kg</b> ₹430</li>
  <li>
    <b>25 kg</b> bring a friend</li>
</ol>
<img src="photos/sacks.jpg" alt="Sacks">`, starter: `body {

}
header {

}
main {

}
h1 {

}
button {

}
button:hover {

}
ol {

}
li {

}
li:nth-child(2) {

}
li b {

}
body > img {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  padding: 17px;\\n  background: #c8f7a6;\\n  color: #111111;\\n  font: 500 18px/1.45 system-ui, sans-serif;\\n}\\nheader {\\n  padding: 12px 18px;\\n  border: 3px solid #111111;\\n  background: #111111;\\n  color: white;\\n  font-weight: 900;\\n}\\nmain {\\n  margin: 23px 0;\\n  padding: 26px 20px;\\n  border: 3px solid #111111;\\n  background: white;\\n  box-shadow: 14px 14px 0 #111111;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(40px, 12vw, 110px);\\n  line-height: 0.92;\\n  font-weight: 900;\\n  letter-spacing: -0.04em;\\n}\\nbutton {\\n  padding: 16px 24px;\\n  border: 3px solid #111111;\\n  background: #ff7ab8;\\n  color: #111111;\\n  font: 900 18px system-ui;\\n  box-shadow: 5px 5px 0 #111111;\\n  transition: translate 0.1s, box-shadow 0.1s;\\n}\\nbutton:hover {\\n  translate: 5px 5px;\\n  box-shadow: 0 0 0 #111111;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\\n  gap: 15px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 18px;\\n  border: 3px solid #111111;\\n  background: white;\\n}\\nli:nth-child(2) {\\n  background: #ffb0d0;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 270px;\\n  margin-top: 23px;\\n  border: 3px solid #111111;\\n  box-sizing: border-box;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.2);\\n}");', solution: `body {
  margin: 0;
  padding: 17px;
  background: #c8f7a6;
  color: #111111;
  font: 500 18px/1.45 system-ui, sans-serif;
}
header {
  padding: 12px 18px;
  border: 3px solid #111111;
  background: #111111;
  color: white;
  font-weight: 900;
}
main {
  margin: 23px 0;
  padding: 26px 20px;
  border: 3px solid #111111;
  background: white;
  box-shadow: 14px 14px 0 #111111;
}
h1 {
  margin: 0;
  font-size: clamp(40px, 12vw, 110px);
  line-height: 0.92;
  font-weight: 900;
  letter-spacing: -0.04em;
}
button {
  padding: 16px 24px;
  border: 3px solid #111111;
  background: #ff7ab8;
  color: #111111;
  font: 900 18px system-ui;
  box-shadow: 5px 5px 0 #111111;
  transition: translate 0.1s, box-shadow 0.1s;
}
button:hover {
  translate: 5px 5px;
  box-shadow: 0 0 0 #111111;
}
ol {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 15px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 18px;
  border: 3px solid #111111;
  background: white;
}
li:nth-child(2) {
  background: #ffb0d0;
}
li b {
  display: block;
  font-size: 22px;
}
body > img {
  display: block;
  width: 100%;
  height: 270px;
  margin-top: 23px;
  border: 3px solid #111111;
  box-sizing: border-box;
  object-fit: cover;
  filter: grayscale(1) contrast(1.2);
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`' } } },
    { h: { en: 'PENCIL BANK: a pencil exchange', hi: 'PENCIL BANK: pencil exchange' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`18px\` air inside, ground \`#ffe45c\`, letters \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: \`12px 18px\` air inside, border \`3px solid #111111\`, ground \`#111111\`, letters \`white\`, weight \`900\`
- **\`main\`**: outer distance \`24px 0\`, \`26px 20px\` air inside, border \`3px solid #111111\`, ground \`white\`, shadow \`8px 8px 0 #111111\`
- **\`h1\`**: no margin, letters \`clamp(40px, 12vw, 112px)\` big, line height \`0.92\`, weight \`900\`, distance between the letters \`-0.04em\`
- **\`button\`**: \`16px 24px\` air inside, border \`3px solid #111111\`, ground \`#ff5c39\`, letters \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` changes in \`0.1s\`, \`box-shadow\` changes in \`0.1s\`
- **\`button:hover\`**: moved by \`5px 5px\`, shadow \`0 0 0 #111111\`
- **\`ol\`**: a grid, as many equal columns as fit, each at least \`220px\` (\`auto-fit\`), \`16px\` between them, no margin, no padding, no points
- **\`li\`**: \`18px\` air inside, border \`3px solid #111111\`, ground \`white\`
- **\`li:nth-child(2)\`**: ground \`#b8a4ff\`
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`280px\` high, \`24px\` distance above, border \`3px solid #111111\`, padding and border count into the width, the picture fills its place without being squeezed, filter \`grayscale(1) contrast(1.2)\``, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`18px\` hawa, zameen \`#ffe45c\`, akshar \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: andar \`12px 18px\` hawa, border \`3px solid #111111\`, zameen \`#111111\`, akshar \`white\`, motai \`900\`
- **\`main\`**: bahar \`24px 0\` doori, andar \`26px 20px\` hawa, border \`3px solid #111111\`, zameen \`white\`, shadow \`8px 8px 0 #111111\`
- **\`h1\`**: bina margin, akshar \`clamp(40px, 12vw, 112px)\` bade, line height \`0.92\`, motai \`900\`, aksharon ke beech \`-0.04em\`
- **\`button\`**: andar \`16px 24px\` hawa, border \`3px solid #111111\`, zameen \`#ff5c39\`, akshar \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` \`0.1s\` mein badle, \`box-shadow\` \`0.1s\` mein badle
- **\`button:hover\`**: \`5px 5px\` khiska, shadow \`0 0 0 #111111\`
- **\`ol\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`220px\` (\`auto-fit\`), beech mein \`16px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`18px\` hawa, border \`3px solid #111111\`, zameen \`white\`
- **\`li:nth-child(2)\`**: zameen \`#b8a4ff\`
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`280px\` ooncha, upar \`24px\` doori, border \`3px solid #111111\`, padding aur border chaudai mein gine, picture bina dabe apni jagah bhare, filter \`grayscale(1) contrast(1.2)\`` }, html: `<header>PENCIL BANK</header>
<main>
  <h1>Lend a pencil, get a poem</h1>
  <p>You leave a pencil, somebody writes with it, you get what they wrote.</p>
  <button>Open an account</button>
</main>
<ol>
  <li>
    <b>Saved</b> 8,112 pencils</li>
  <li>
    <b>Returned</b> 3</li>
  <li>
    <b>Poems</b> 940, two of them good</li>
</ol>
<img src="photos/pencils.jpg" alt="Pencils">`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  padding: 18px;\\n  background: #ffe45c;\\n  color: #111111;\\n  font: 500 18px/1.45 system-ui, sans-serif;\\n}\\nheader {\\n  padding: 12px 18px;\\n  border: 3px solid #111111;\\n  background: #111111;\\n  color: white;\\n  font-weight: 900;\\n}\\nmain {\\n  margin: 24px 0;\\n  padding: 26px 20px;\\n  border: 3px solid #111111;\\n  background: white;\\n  box-shadow: 8px 8px 0 #111111;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(40px, 12vw, 112px);\\n  line-height: 0.92;\\n  font-weight: 900;\\n  letter-spacing: -0.04em;\\n}\\nbutton {\\n  padding: 16px 24px;\\n  border: 3px solid #111111;\\n  background: #ff5c39;\\n  color: #111111;\\n  font: 900 18px system-ui;\\n  box-shadow: 5px 5px 0 #111111;\\n  transition: translate 0.1s, box-shadow 0.1s;\\n}\\nbutton:hover {\\n  translate: 5px 5px;\\n  box-shadow: 0 0 0 #111111;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\\n  gap: 16px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 18px;\\n  border: 3px solid #111111;\\n  background: white;\\n}\\nli:nth-child(2) {\\n  background: #b8a4ff;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 280px;\\n  margin-top: 24px;\\n  border: 3px solid #111111;\\n  box-sizing: border-box;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.2);\\n}");', solution: `body {
  margin: 0;
  padding: 18px;
  background: #ffe45c;
  color: #111111;
  font: 500 18px/1.45 system-ui, sans-serif;
}
header {
  padding: 12px 18px;
  border: 3px solid #111111;
  background: #111111;
  color: white;
  font-weight: 900;
}
main {
  margin: 24px 0;
  padding: 26px 20px;
  border: 3px solid #111111;
  background: white;
  box-shadow: 8px 8px 0 #111111;
}
h1 {
  margin: 0;
  font-size: clamp(40px, 12vw, 112px);
  line-height: 0.92;
  font-weight: 900;
  letter-spacing: -0.04em;
}
button {
  padding: 16px 24px;
  border: 3px solid #111111;
  background: #ff5c39;
  color: #111111;
  font: 900 18px system-ui;
  box-shadow: 5px 5px 0 #111111;
  transition: translate 0.1s, box-shadow 0.1s;
}
button:hover {
  translate: 5px 5px;
  box-shadow: 0 0 0 #111111;
}
ol {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 18px;
  border: 3px solid #111111;
  background: white;
}
li:nth-child(2) {
  background: #b8a4ff;
}
li b {
  display: block;
  font-size: 22px;
}
body > img {
  display: block;
  width: 100%;
  height: 280px;
  margin-top: 24px;
  border: 3px solid #111111;
  box-sizing: border-box;
  object-fit: cover;
  filter: grayscale(1) contrast(1.2);
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`' } } },
    { h: { en: 'BUG ZOO: an evening for coders', hi: 'BUG ZOO: coders ki shaam' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`19px\` air inside, ground \`#b8f2ff\`, letters \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: \`12px 18px\` air inside, border \`3px solid #111111\`, ground \`#111111\`, letters \`white\`, weight \`900\`
- **\`main\`**: outer distance \`25px 0\`, \`26px 20px\` air inside, border \`3px solid #111111\`, ground \`white\`, shadow \`10px 10px 0 #111111\`
- **\`h1\`**: no margin, letters \`clamp(40px, 12vw, 114px)\` big, line height \`0.92\`, weight \`900\`, distance between the letters \`-0.04em\`
- **\`button\`**: \`16px 24px\` air inside, border \`3px solid #111111\`, ground \`#ffd400\`, letters \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` changes in \`0.1s\`, \`box-shadow\` changes in \`0.1s\`
- **\`button:hover\`**: moved by \`5px 5px\`, shadow \`0 0 0 #111111\`
- **\`ol\`**: a grid, as many equal columns as fit, each at least \`220px\` (\`auto-fit\`), \`17px\` between them, no margin, no padding, no points
- **\`li\`**: \`18px\` air inside, border \`3px solid #111111\`, ground \`white\`
- **\`li:nth-child(2)\`**: ground \`#ff9d6e\`
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`290px\` high, \`25px\` distance above, border \`3px solid #111111\`, padding and border count into the width, the picture fills its place without being squeezed, filter \`grayscale(1) contrast(1.2)\``, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`19px\` hawa, zameen \`#b8f2ff\`, akshar \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: andar \`12px 18px\` hawa, border \`3px solid #111111\`, zameen \`#111111\`, akshar \`white\`, motai \`900\`
- **\`main\`**: bahar \`25px 0\` doori, andar \`26px 20px\` hawa, border \`3px solid #111111\`, zameen \`white\`, shadow \`10px 10px 0 #111111\`
- **\`h1\`**: bina margin, akshar \`clamp(40px, 12vw, 114px)\` bade, line height \`0.92\`, motai \`900\`, aksharon ke beech \`-0.04em\`
- **\`button\`**: andar \`16px 24px\` hawa, border \`3px solid #111111\`, zameen \`#ffd400\`, akshar \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` \`0.1s\` mein badle, \`box-shadow\` \`0.1s\` mein badle
- **\`button:hover\`**: \`5px 5px\` khiska, shadow \`0 0 0 #111111\`
- **\`ol\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`220px\` (\`auto-fit\`), beech mein \`17px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`18px\` hawa, border \`3px solid #111111\`, zameen \`white\`
- **\`li:nth-child(2)\`**: zameen \`#ff9d6e\`
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`290px\` ooncha, upar \`25px\` doori, border \`3px solid #111111\`, padding aur border chaudai mein gine, picture bina dabe apni jagah bhare, filter \`grayscale(1) contrast(1.2)\`` }, html: `<header>BUG ZOO</header>
<main>
  <h1>Show us your worst code</h1>
  <p>Once a month, on a big screen, with popcorn and without names.</p>
  <button>Send a bug</button>
</main>
<ol>
  <li>
    <b>Rule 1</b> nobody laughs alone</li>
  <li>
    <b>Rule 2</b> explain it</li>
  <li>
    <b>Rule 3</b> never fix it on stage</li>
</ol>
<img src="photos/code.jpg" alt="Code on a screen">`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  padding: 19px;\\n  background: #b8f2ff;\\n  color: #111111;\\n  font: 500 18px/1.45 system-ui, sans-serif;\\n}\\nheader {\\n  padding: 12px 18px;\\n  border: 3px solid #111111;\\n  background: #111111;\\n  color: white;\\n  font-weight: 900;\\n}\\nmain {\\n  margin: 25px 0;\\n  padding: 26px 20px;\\n  border: 3px solid #111111;\\n  background: white;\\n  box-shadow: 10px 10px 0 #111111;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(40px, 12vw, 114px);\\n  line-height: 0.92;\\n  font-weight: 900;\\n  letter-spacing: -0.04em;\\n}\\nbutton {\\n  padding: 16px 24px;\\n  border: 3px solid #111111;\\n  background: #ffd400;\\n  color: #111111;\\n  font: 900 18px system-ui;\\n  box-shadow: 5px 5px 0 #111111;\\n  transition: translate 0.1s, box-shadow 0.1s;\\n}\\nbutton:hover {\\n  translate: 5px 5px;\\n  box-shadow: 0 0 0 #111111;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\\n  gap: 17px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 18px;\\n  border: 3px solid #111111;\\n  background: white;\\n}\\nli:nth-child(2) {\\n  background: #ff9d6e;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 290px;\\n  margin-top: 25px;\\n  border: 3px solid #111111;\\n  box-sizing: border-box;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.2);\\n}");', solution: `body {
  margin: 0;
  padding: 19px;
  background: #b8f2ff;
  color: #111111;
  font: 500 18px/1.45 system-ui, sans-serif;
}
header {
  padding: 12px 18px;
  border: 3px solid #111111;
  background: #111111;
  color: white;
  font-weight: 900;
}
main {
  margin: 25px 0;
  padding: 26px 20px;
  border: 3px solid #111111;
  background: white;
  box-shadow: 10px 10px 0 #111111;
}
h1 {
  margin: 0;
  font-size: clamp(40px, 12vw, 114px);
  line-height: 0.92;
  font-weight: 900;
  letter-spacing: -0.04em;
}
button {
  padding: 16px 24px;
  border: 3px solid #111111;
  background: #ffd400;
  color: #111111;
  font: 900 18px system-ui;
  box-shadow: 5px 5px 0 #111111;
  transition: translate 0.1s, box-shadow 0.1s;
}
button:hover {
  translate: 5px 5px;
  box-shadow: 0 0 0 #111111;
}
ol {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 17px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 18px;
  border: 3px solid #111111;
  background: white;
}
li:nth-child(2) {
  background: #ff9d6e;
}
li b {
  display: block;
  font-size: 22px;
}
body > img {
  display: block;
  width: 100%;
  height: 290px;
  margin-top: 25px;
  border: 3px solid #111111;
  box-sizing: border-box;
  object-fit: cover;
  filter: grayscale(1) contrast(1.2);
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`' } } },
    { h: { en: 'CAT COURT: a funny court', hi: 'CAT COURT: mazedaar adaalat' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`20px\` air inside, ground \`#ffc2dd\`, letters \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: \`12px 18px\` air inside, border \`3px solid #111111\`, ground \`#111111\`, letters \`white\`, weight \`900\`
- **\`main\`**: outer distance \`26px 0\`, \`26px 20px\` air inside, border \`3px solid #111111\`, ground \`white\`, shadow \`12px 12px 0 #111111\`
- **\`h1\`**: no margin, letters \`clamp(40px, 12vw, 116px)\` big, line height \`0.92\`, weight \`900\`, distance between the letters \`-0.04em\`
- **\`button\`**: \`16px 24px\` air inside, border \`3px solid #111111\`, ground \`#7c5cff\`, letters \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` changes in \`0.1s\`, \`box-shadow\` changes in \`0.1s\`
- **\`button:hover\`**: moved by \`5px 5px\`, shadow \`0 0 0 #111111\`
- **\`ol\`**: a grid, as many equal columns as fit, each at least \`220px\` (\`auto-fit\`), \`18px\` between them, no margin, no padding, no points
- **\`li\`**: \`18px\` air inside, border \`3px solid #111111\`, ground \`white\`
- **\`li:nth-child(2)\`**: ground \`#fff27a\`
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`300px\` high, \`26px\` distance above, border \`3px solid #111111\`, padding and border count into the width, the picture fills its place without being squeezed, filter \`grayscale(1) contrast(1.2)\``, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`20px\` hawa, zameen \`#ffc2dd\`, akshar \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: andar \`12px 18px\` hawa, border \`3px solid #111111\`, zameen \`#111111\`, akshar \`white\`, motai \`900\`
- **\`main\`**: bahar \`26px 0\` doori, andar \`26px 20px\` hawa, border \`3px solid #111111\`, zameen \`white\`, shadow \`12px 12px 0 #111111\`
- **\`h1\`**: bina margin, akshar \`clamp(40px, 12vw, 116px)\` bade, line height \`0.92\`, motai \`900\`, aksharon ke beech \`-0.04em\`
- **\`button\`**: andar \`16px 24px\` hawa, border \`3px solid #111111\`, zameen \`#7c5cff\`, akshar \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` \`0.1s\` mein badle, \`box-shadow\` \`0.1s\` mein badle
- **\`button:hover\`**: \`5px 5px\` khiska, shadow \`0 0 0 #111111\`
- **\`ol\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`220px\` (\`auto-fit\`), beech mein \`18px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`18px\` hawa, border \`3px solid #111111\`, zameen \`white\`
- **\`li:nth-child(2)\`**: zameen \`#fff27a\`
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`300px\` ooncha, upar \`26px\` doori, border \`3px solid #111111\`, padding aur border chaudai mein gine, picture bina dabe apni jagah bhare, filter \`grayscale(1) contrast(1.2)\`` }, html: `<header>CAT COURT</header>
<main>
  <h1>Your cat against you</h1>
  <p>Bring the case, bring the cat, bring the vase in pieces.</p>
  <button>File a case</button>
</main>
<ol>
  <li>
    <b>Judge</b> also a cat</li>
  <li>
    <b>Appeal</b> refused</li>
  <li>
    <b>Costs</b> one fish</li>
</ol>
<img src="photos/cat.jpg" alt="Cat">`, starter: `body {

}
header {

}
main {

}
h1 {

}
button {

}
button:hover {

}
ol {

}
li {

}
li:nth-child(2) {

}
li b {

}
body > img {

}`, test: 'return sheet("body {\\n  margin: 0;\\n  padding: 20px;\\n  background: #ffc2dd;\\n  color: #111111;\\n  font: 500 18px/1.45 system-ui, sans-serif;\\n}\\nheader {\\n  padding: 12px 18px;\\n  border: 3px solid #111111;\\n  background: #111111;\\n  color: white;\\n  font-weight: 900;\\n}\\nmain {\\n  margin: 26px 0;\\n  padding: 26px 20px;\\n  border: 3px solid #111111;\\n  background: white;\\n  box-shadow: 12px 12px 0 #111111;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(40px, 12vw, 116px);\\n  line-height: 0.92;\\n  font-weight: 900;\\n  letter-spacing: -0.04em;\\n}\\nbutton {\\n  padding: 16px 24px;\\n  border: 3px solid #111111;\\n  background: #7c5cff;\\n  color: #111111;\\n  font: 900 18px system-ui;\\n  box-shadow: 5px 5px 0 #111111;\\n  transition: translate 0.1s, box-shadow 0.1s;\\n}\\nbutton:hover {\\n  translate: 5px 5px;\\n  box-shadow: 0 0 0 #111111;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\\n  gap: 18px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 18px;\\n  border: 3px solid #111111;\\n  background: white;\\n}\\nli:nth-child(2) {\\n  background: #fff27a;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 300px;\\n  margin-top: 26px;\\n  border: 3px solid #111111;\\n  box-sizing: border-box;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.2);\\n}");', solution: `body {
  margin: 0;
  padding: 20px;
  background: #ffc2dd;
  color: #111111;
  font: 500 18px/1.45 system-ui, sans-serif;
}
header {
  padding: 12px 18px;
  border: 3px solid #111111;
  background: #111111;
  color: white;
  font-weight: 900;
}
main {
  margin: 26px 0;
  padding: 26px 20px;
  border: 3px solid #111111;
  background: white;
  box-shadow: 12px 12px 0 #111111;
}
h1 {
  margin: 0;
  font-size: clamp(40px, 12vw, 116px);
  line-height: 0.92;
  font-weight: 900;
  letter-spacing: -0.04em;
}
button {
  padding: 16px 24px;
  border: 3px solid #111111;
  background: #7c5cff;
  color: #111111;
  font: 900 18px system-ui;
  box-shadow: 5px 5px 0 #111111;
  transition: translate 0.1s, box-shadow 0.1s;
}
button:hover {
  translate: 5px 5px;
  box-shadow: 0 0 0 #111111;
}
ol {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 18px;
  border: 3px solid #111111;
  background: white;
}
li:nth-child(2) {
  background: #fff27a;
}
li b {
  display: block;
  font-size: 22px;
}
body > img {
  display: block;
  width: 100%;
  height: 300px;
  margin-top: 26px;
  border: 3px solid #111111;
  box-sizing: border-box;
  object-fit: cover;
  filter: grayscale(1) contrast(1.2);
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`' } } },
    { h: { en: 'FREE TEA: free tea in the street', hi: 'FREE TEA: muft chai' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`body\`**: no margin, \`21px\` air inside, ground \`#c8f7a6\`, letters \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: \`12px 18px\` air inside, border \`3px solid #111111\`, ground \`#111111\`, letters \`white\`, weight \`900\`
- **\`main\`**: outer distance \`27px 0\`, \`26px 20px\` air inside, border \`3px solid #111111\`, ground \`white\`, shadow \`14px 14px 0 #111111\`
- **\`h1\`**: no margin, letters \`clamp(40px, 12vw, 118px)\` big, line height \`0.92\`, weight \`900\`, distance between the letters \`-0.04em\`
- **\`button\`**: \`16px 24px\` air inside, border \`3px solid #111111\`, ground \`#ff7ab8\`, letters \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` changes in \`0.1s\`, \`box-shadow\` changes in \`0.1s\`
- **\`button:hover\`**: moved by \`5px 5px\`, shadow \`0 0 0 #111111\`
- **\`ol\`**: a grid, as many equal columns as fit, each at least \`220px\` (\`auto-fit\`), \`19px\` between them, no margin, no padding, no points
- **\`li\`**: \`18px\` air inside, border \`3px solid #111111\`, ground \`white\`
- **\`li:nth-child(2)\`**: ground \`#ffb0d0\`
- **\`li b\`**: a line of its own (block), letters \`22px\` big
- **\`body > img\`**: a line of its own (block), \`100%\` wide, \`310px\` high, \`27px\` distance above, border \`3px solid #111111\`, padding and border count into the width, the picture fills its place without being squeezed, filter \`grayscale(1) contrast(1.2)\``, hi: `Design sheet:

- **\`body\`**: bina margin, andar \`21px\` hawa, zameen \`#c8f7a6\`, akshar \`#111111\`, font \`500 18px/1.45 system-ui, sans-serif\`
- **\`header\`**: andar \`12px 18px\` hawa, border \`3px solid #111111\`, zameen \`#111111\`, akshar \`white\`, motai \`900\`
- **\`main\`**: bahar \`27px 0\` doori, andar \`26px 20px\` hawa, border \`3px solid #111111\`, zameen \`white\`, shadow \`14px 14px 0 #111111\`
- **\`h1\`**: bina margin, akshar \`clamp(40px, 12vw, 118px)\` bade, line height \`0.92\`, motai \`900\`, aksharon ke beech \`-0.04em\`
- **\`button\`**: andar \`16px 24px\` hawa, border \`3px solid #111111\`, zameen \`#ff7ab8\`, akshar \`#111111\`, font \`900 18px system-ui\`, shadow \`5px 5px 0 #111111\`, \`translate\` \`0.1s\` mein badle, \`box-shadow\` \`0.1s\` mein badle
- **\`button:hover\`**: \`5px 5px\` khiska, shadow \`0 0 0 #111111\`
- **\`ol\`**: ek grid, jitne aayen utne barabar column, har ek kam se kam \`220px\` (\`auto-fit\`), beech mein \`19px\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`18px\` hawa, border \`3px solid #111111\`, zameen \`white\`
- **\`li:nth-child(2)\`**: zameen \`#ffb0d0\`
- **\`li b\`**: apni alag line (block), akshar \`22px\` bade
- **\`body > img\`**: apni alag line (block), \`100%\` chauda, \`310px\` ooncha, upar \`27px\` doori, border \`3px solid #111111\`, padding aur border chaudai mein gine, picture bina dabe apni jagah bhare, filter \`grayscale(1) contrast(1.2)\`` }, html: `<header>FREE TEA</header>
<main>
  <h1>There is no catch</h1>
  <p>Really. A table, a pot, a street. Sit down.</p>
  <button>Sit down</button>
</main>
<ol>
  <li>
    <b>Since</b> 2019</li>
  <li>
    <b>Cups given</b> 61,000</li>
  <li>
    <b>Cups stolen</b> 12</li>
</ol>
<img src="photos/cup.jpg" alt="Cup of tea">`, starter: '', test: 'return sheet("body {\\n  margin: 0;\\n  padding: 21px;\\n  background: #c8f7a6;\\n  color: #111111;\\n  font: 500 18px/1.45 system-ui, sans-serif;\\n}\\nheader {\\n  padding: 12px 18px;\\n  border: 3px solid #111111;\\n  background: #111111;\\n  color: white;\\n  font-weight: 900;\\n}\\nmain {\\n  margin: 27px 0;\\n  padding: 26px 20px;\\n  border: 3px solid #111111;\\n  background: white;\\n  box-shadow: 14px 14px 0 #111111;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: clamp(40px, 12vw, 118px);\\n  line-height: 0.92;\\n  font-weight: 900;\\n  letter-spacing: -0.04em;\\n}\\nbutton {\\n  padding: 16px 24px;\\n  border: 3px solid #111111;\\n  background: #ff7ab8;\\n  color: #111111;\\n  font: 900 18px system-ui;\\n  box-shadow: 5px 5px 0 #111111;\\n  transition: translate 0.1s, box-shadow 0.1s;\\n}\\nbutton:hover {\\n  translate: 5px 5px;\\n  box-shadow: 0 0 0 #111111;\\n}\\nol {\\n  display: grid;\\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\\n  gap: 19px;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 18px;\\n  border: 3px solid #111111;\\n  background: white;\\n}\\nli:nth-child(2) {\\n  background: #ffb0d0;\\n}\\nli b {\\n  display: block;\\n  font-size: 22px;\\n}\\nbody > img {\\n  display: block;\\n  width: 100%;\\n  height: 310px;\\n  margin-top: 27px;\\n  border: 3px solid #111111;\\n  box-sizing: border-box;\\n  object-fit: cover;\\n  filter: grayscale(1) contrast(1.2);\\n}");', solution: `body {
  margin: 0;
  padding: 21px;
  background: #c8f7a6;
  color: #111111;
  font: 500 18px/1.45 system-ui, sans-serif;
}
header {
  padding: 12px 18px;
  border: 3px solid #111111;
  background: #111111;
  color: white;
  font-weight: 900;
}
main {
  margin: 27px 0;
  padding: 26px 20px;
  border: 3px solid #111111;
  background: white;
  box-shadow: 14px 14px 0 #111111;
}
h1 {
  margin: 0;
  font-size: clamp(40px, 12vw, 118px);
  line-height: 0.92;
  font-weight: 900;
  letter-spacing: -0.04em;
}
button {
  padding: 16px 24px;
  border: 3px solid #111111;
  background: #ff7ab8;
  color: #111111;
  font: 900 18px system-ui;
  box-shadow: 5px 5px 0 #111111;
  transition: translate 0.1s, box-shadow 0.1s;
}
button:hover {
  translate: 5px 5px;
  box-shadow: 0 0 0 #111111;
}
ol {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 19px;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 18px;
  border: 3px solid #111111;
  background: white;
}
li:nth-child(2) {
  background: #ffb0d0;
}
li b {
  display: block;
  font-size: 22px;
}
body > img {
  display: block;
  width: 100%;
  height: 310px;
  margin-top: 27px;
  border: 3px solid #111111;
  box-sizing: border-box;
  object-fit: cover;
  filter: grayscale(1) contrast(1.2);
}`, hint: { en: 'Properties you need: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`', hi: 'Ye properties lagengi: `margin`, `padding`, `background`, `color`, `font`, `border`, `font-weight`, `box-shadow`, `font-size`, `line-height`, `letter-spacing`, `transition`, `translate`, `display`, `grid-template-columns`, `gap`, `list-style`, `width`, `height`, `margin-top`, `box-sizing`, `object-fit`, `filter`' } } },
  ],
};
