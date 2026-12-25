export default {
  id: 'css-pdf-way',
  title: { en: 'PDFs: tickets, passes, posters', hi: 'PDF: ticket, pass, poster' },
  blocks: [
    { en: `Paper has a fixed size. So the rules are strict, and that makes it easy:

1. \`@page\` gives the size, \`.sheet\` is exactly as large (0.2 mm less in height, so that no empty page follows).
2. Measures in \`mm\`, letters in \`pt\`.
3. \`print-color-adjust: exact\` brings the colours onto the paper.
4. \`zoom\` inside of \`@media screen\` only makes it small for your screen.

Press **Print / PDF** above the preview: that is your file.`, hi: `Kaagaz ka size fixed hai. Isliye niyam sakht, aur isse aasaan:

1. \`@page\` size deta hai, \`.sheet\` bilkul utni (height 0.2 mm kam, taaki khaali page na aaye).
2. Naap \`mm\` mein, akshar \`pt\` mein.
3. \`print-color-adjust: exact\` rang kaagaz tak laata hai.
4. \`@media screen\` ke andar \`zoom\` sirf screen ke liye chhota karta hai.

Preview ke upar **Print / PDF** dabao: wahi tumhari file hai.` },
    { h: { en: 'Ticket: Monsoon Loud', hi: 'Ticket: Monsoon Loud' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 74mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`73.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#fff8df\`, letters \`#3a3000\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`1fr 46mm\`
- **\`main\`**: a grid, the content spread from top to bottom, \`9mm 10mm\` air inside, ground \`#e0a400\`, letters \`#241d00\`
- **\`main p, h1\`**: no margin
- **\`h1\`**: letters \`34pt\` big, line height \`1\`, weight \`900\`
- **\`aside\`**: a grid, everything in the middle of its cell, both ways, line on the left \`0.7mm dashed #3a3000\`
- **\`aside span\`**: turned by \`-90deg\`, letters \`22pt\` big, weight \`700\`, distance between the letters \`0.1em\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 74mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`73.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#fff8df\`, akshar \`#3a3000\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`1fr 46mm\`
- **\`main\`**: ek grid, content upar se neeche tak phaila, andar \`9mm 10mm\` hawa, zameen \`#e0a400\`, akshar \`#241d00\`
- **\`main p, h1\`**: bina margin
- **\`h1\`**: akshar \`34pt\` bade, line height \`1\`, motai \`900\`
- **\`aside\`**: ek grid, sab apne cell ke beech, dono taraf se, left mein line \`0.7mm dashed #3a3000\`
- **\`aside span\`**: \`-90deg\` ghooma, akshar \`22pt\` bade, motai \`700\`, aksharon ke beech \`0.1em\`` }, html: `<section class="sheet">
  <main>
    <p>Monday, 21 June, 18:00</p>
    <h1>Monsoon Loud</h1>
    <b>Under the big roof</b>
  </main>
  <aside>
    <span>No. 0184</span>
  </aside>
</section>`, starter: `@page {

}
body {

}
@media screen {
  body {

  }
}
.sheet {

}
.sheet {

}
main {

}
main p, h1 {

}
h1 {

}
aside {

}
aside span {

}`, test: 'return sheet("@page {\\n  size: 210mm 74mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 73.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #fff8df;\\n  color: #3a3000;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 1fr 46mm;\\n}\\nmain {\\n  display: grid;\\n  align-content: space-between;\\n  padding: 9mm 10mm;\\n  background: #e0a400;\\n  color: #241d00;\\n}\\nmain p, h1 {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 34pt;\\n  line-height: 1;\\n  font-weight: 900;\\n}\\naside {\\n  display: grid;\\n  place-items: center;\\n  border-left: 0.7mm dashed #3a3000;\\n}\\naside span {\\n  rotate: -90deg;\\n  font-size: 22pt;\\n  font-weight: 700;\\n  letter-spacing: 0.1em;\\n}");', solution: `@page {
  size: 210mm 74mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  width: 210mm;
  height: 73.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0mm;
  background: #fff8df;
  color: #3a3000;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 1fr 46mm;
}
main {
  display: grid;
  align-content: space-between;
  padding: 9mm 10mm;
  background: #e0a400;
  color: #241d00;
}
main p, h1 {
  margin: 0;
}
h1 {
  font-size: 34pt;
  line-height: 1;
  font-weight: 900;
}
aside {
  display: grid;
  place-items: center;
  border-left: 0.7mm dashed #3a3000;
}
aside span {
  rotate: -90deg;
  font-size: 22pt;
  font-weight: 700;
  letter-spacing: 0.1em;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `align-content`, `font-size`, `line-height`, `font-weight`, `place-items`, `border-left`, `rotate`, `letter-spacing`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `align-content`, `font-size`, `line-height`, `font-weight`, `place-items`, `border-left`, `rotate`, `letter-spacing`' } } },
    { h: { en: 'Ticket: Four Thousand Stars', hi: 'Ticket: Four Thousand Stars' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 74mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`73.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#15122b\`, letters \`#f5efff\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`1fr 48mm\`
- **\`main\`**: a grid, the content spread from top to bottom, \`9mm 10mm\` air inside, ground \`#ff9d5c\`, letters \`#1f0f02\`
- **\`main p, h1\`**: no margin
- **\`h1\`**: letters \`35pt\` big, line height \`1\`, weight \`900\`
- **\`aside\`**: a grid, everything in the middle of its cell, both ways, line on the left \`0.7mm dashed #f5efff\`
- **\`aside span\`**: turned by \`-90deg\`, letters \`22pt\` big, weight \`700\`, distance between the letters \`0.1em\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 74mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`73.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#15122b\`, akshar \`#f5efff\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`1fr 48mm\`
- **\`main\`**: ek grid, content upar se neeche tak phaila, andar \`9mm 10mm\` hawa, zameen \`#ff9d5c\`, akshar \`#1f0f02\`
- **\`main p, h1\`**: bina margin
- **\`h1\`**: akshar \`35pt\` bade, line height \`1\`, motai \`900\`
- **\`aside\`**: ek grid, sab apne cell ke beech, dono taraf se, left mein line \`0.7mm dashed #f5efff\`
- **\`aside span\`**: \`-90deg\` ghooma, akshar \`22pt\` bade, motai \`700\`, aksharon ke beech \`0.1em\`` }, html: `<section class="sheet">
  <main>
    <p>New moon, 21:30</p>
    <h1>Four Thousand Stars</h1>
    <b>Blanket 7, bring socks</b>
  </main>
  <aside>
    <span>No. 0012</span>
  </aside>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 74mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 73.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #15122b;\\n  color: #f5efff;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 1fr 48mm;\\n}\\nmain {\\n  display: grid;\\n  align-content: space-between;\\n  padding: 9mm 10mm;\\n  background: #ff9d5c;\\n  color: #1f0f02;\\n}\\nmain p, h1 {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 35pt;\\n  line-height: 1;\\n  font-weight: 900;\\n}\\naside {\\n  display: grid;\\n  place-items: center;\\n  border-left: 0.7mm dashed #f5efff;\\n}\\naside span {\\n  rotate: -90deg;\\n  font-size: 22pt;\\n  font-weight: 700;\\n  letter-spacing: 0.1em;\\n}");', solution: `@page {
  size: 210mm 74mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  width: 210mm;
  height: 73.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0mm;
  background: #15122b;
  color: #f5efff;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 1fr 48mm;
}
main {
  display: grid;
  align-content: space-between;
  padding: 9mm 10mm;
  background: #ff9d5c;
  color: #1f0f02;
}
main p, h1 {
  margin: 0;
}
h1 {
  font-size: 35pt;
  line-height: 1;
  font-weight: 900;
}
aside {
  display: grid;
  place-items: center;
  border-left: 0.7mm dashed #f5efff;
}
aside span {
  rotate: -90deg;
  font-size: 22pt;
  font-weight: 700;
  letter-spacing: 0.1em;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `align-content`, `font-size`, `line-height`, `font-weight`, `place-items`, `border-left`, `rotate`, `letter-spacing`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `align-content`, `font-size`, `line-height`, `font-weight`, `place-items`, `border-left`, `rotate`, `letter-spacing`' } } },
    { h: { en: 'Ticket: Dance Until Sunday', hi: 'Ticket: Dance Until Sunday' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 74mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`73.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#fff0f3\`, letters \`#5a1230\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`1fr 50mm\`
- **\`main\`**: a grid, the content spread from top to bottom, \`9mm 10mm\` air inside, ground \`#c92a5f\`, letters \`#ffffff\`
- **\`main p, h1\`**: no margin
- **\`h1\`**: letters \`36pt\` big, line height \`1\`, weight \`900\`
- **\`aside\`**: a grid, everything in the middle of its cell, both ways, line on the left \`0.7mm dashed #5a1230\`
- **\`aside span\`**: turned by \`-90deg\`, letters \`22pt\` big, weight \`700\`, distance between the letters \`0.1em\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 74mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`73.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#fff0f3\`, akshar \`#5a1230\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`1fr 50mm\`
- **\`main\`**: ek grid, content upar se neeche tak phaila, andar \`9mm 10mm\` hawa, zameen \`#c92a5f\`, akshar \`#ffffff\`
- **\`main p, h1\`**: bina margin
- **\`h1\`**: akshar \`36pt\` bade, line height \`1\`, motai \`900\`
- **\`aside\`**: ek grid, sab apne cell ke beech, dono taraf se, left mein line \`0.7mm dashed #5a1230\`
- **\`aside span\`**: \`-90deg\` ghooma, akshar \`22pt\` bade, motai \`700\`, aksharon ke beech \`0.1em\`` }, html: `<section class="sheet">
  <main>
    <p>Saturday, 20:00</p>
    <h1>Dance Until Sunday</h1>
    <b>Floor only</b>
  </main>
  <aside>
    <span>No. 0555</span>
  </aside>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 74mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 73.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #fff0f3;\\n  color: #5a1230;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 1fr 50mm;\\n}\\nmain {\\n  display: grid;\\n  align-content: space-between;\\n  padding: 9mm 10mm;\\n  background: #c92a5f;\\n  color: #ffffff;\\n}\\nmain p, h1 {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 36pt;\\n  line-height: 1;\\n  font-weight: 900;\\n}\\naside {\\n  display: grid;\\n  place-items: center;\\n  border-left: 0.7mm dashed #5a1230;\\n}\\naside span {\\n  rotate: -90deg;\\n  font-size: 22pt;\\n  font-weight: 700;\\n  letter-spacing: 0.1em;\\n}");', solution: `@page {
  size: 210mm 74mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  width: 210mm;
  height: 73.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0mm;
  background: #fff0f3;
  color: #5a1230;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 1fr 50mm;
}
main {
  display: grid;
  align-content: space-between;
  padding: 9mm 10mm;
  background: #c92a5f;
  color: #ffffff;
}
main p, h1 {
  margin: 0;
}
h1 {
  font-size: 36pt;
  line-height: 1;
  font-weight: 900;
}
aside {
  display: grid;
  place-items: center;
  border-left: 0.7mm dashed #5a1230;
}
aside span {
  rotate: -90deg;
  font-size: 22pt;
  font-weight: 700;
  letter-spacing: 0.1em;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `align-content`, `font-size`, `line-height`, `font-weight`, `place-items`, `border-left`, `rotate`, `letter-spacing`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `align-content`, `font-size`, `line-height`, `font-weight`, `place-items`, `border-left`, `rotate`, `letter-spacing`' } } },
    { h: { en: 'Ticket: Night Run', hi: 'Ticket: Night Run' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 74mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`73.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#0a0a14\`, letters \`#f4f4ff\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`1fr 52mm\`
- **\`main\`**: a grid, the content spread from top to bottom, \`9mm 10mm\` air inside, ground \`#39ff88\`, letters \`#04140a\`
- **\`main p, h1\`**: no margin
- **\`h1\`**: letters \`37pt\` big, line height \`1\`, weight \`900\`
- **\`aside\`**: a grid, everything in the middle of its cell, both ways, line on the left \`0.7mm dashed #f4f4ff\`
- **\`aside span\`**: turned by \`-90deg\`, letters \`22pt\` big, weight \`700\`, distance between the letters \`0.1em\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 74mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`73.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#0a0a14\`, akshar \`#f4f4ff\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`1fr 52mm\`
- **\`main\`**: ek grid, content upar se neeche tak phaila, andar \`9mm 10mm\` hawa, zameen \`#39ff88\`, akshar \`#04140a\`
- **\`main p, h1\`**: bina margin
- **\`h1\`**: akshar \`37pt\` bade, line height \`1\`, motai \`900\`
- **\`aside\`**: ek grid, sab apne cell ke beech, dono taraf se, left mein line \`0.7mm dashed #f4f4ff\`
- **\`aside span\`**: \`-90deg\` ghooma, akshar \`22pt\` bade, motai \`700\`, aksharon ke beech \`0.1em\`` }, html: `<section class="sheet">
  <main>
    <p>Sunday, 21:00</p>
    <h1>Night Run</h1>
    <b>Start block C</b>
  </main>
  <aside>
    <span>No. 1402</span>
  </aside>
</section>`, starter: `@page {

}
body {

}
@media screen {
  body {

  }
}
.sheet {

}
.sheet {

}
main {

}
main p, h1 {

}
h1 {

}
aside {

}
aside span {

}`, test: 'return sheet("@page {\\n  size: 210mm 74mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 73.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #0a0a14;\\n  color: #f4f4ff;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 1fr 52mm;\\n}\\nmain {\\n  display: grid;\\n  align-content: space-between;\\n  padding: 9mm 10mm;\\n  background: #39ff88;\\n  color: #04140a;\\n}\\nmain p, h1 {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 37pt;\\n  line-height: 1;\\n  font-weight: 900;\\n}\\naside {\\n  display: grid;\\n  place-items: center;\\n  border-left: 0.7mm dashed #f4f4ff;\\n}\\naside span {\\n  rotate: -90deg;\\n  font-size: 22pt;\\n  font-weight: 700;\\n  letter-spacing: 0.1em;\\n}");', solution: `@page {
  size: 210mm 74mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  width: 210mm;
  height: 73.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0mm;
  background: #0a0a14;
  color: #f4f4ff;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 1fr 52mm;
}
main {
  display: grid;
  align-content: space-between;
  padding: 9mm 10mm;
  background: #39ff88;
  color: #04140a;
}
main p, h1 {
  margin: 0;
}
h1 {
  font-size: 37pt;
  line-height: 1;
  font-weight: 900;
}
aside {
  display: grid;
  place-items: center;
  border-left: 0.7mm dashed #f4f4ff;
}
aside span {
  rotate: -90deg;
  font-size: 22pt;
  font-weight: 700;
  letter-spacing: 0.1em;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `align-content`, `font-size`, `line-height`, `font-weight`, `place-items`, `border-left`, `rotate`, `letter-spacing`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `align-content`, `font-size`, `line-height`, `font-weight`, `place-items`, `border-left`, `rotate`, `letter-spacing`' } } },
    { h: { en: 'Boarding pass: COK', hi: 'Boarding pass: COK' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`200mm 80mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.44\`
- **\`.sheet\`**: \`200mm\` wide, \`79.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#eef7fb\`, letters \`#0b3954\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`1fr 50mm\`, corners \`4mm\`
- **\`main\`**: a grid, the content spread from top to bottom, \`8mm 10mm\` air inside
- **\`main p\`**: its children side by side, middle from top to bottom, \`5mm\` between them, no margin
- **\`main p b\`**: letters \`40pt\` big, line height \`1\`
- **\`main p i\`**: flex \`1\`, line above \`0.6mm dashed #0c74a0\`
- **\`main footer\`**: its children side by side, \`12mm\` between them, letters \`14pt\` big
- **\`aside\`**: a grid, the whole content in the middle, both ways, ground \`#0c74a0\`, letters \`#ffffff\`, text in the middle
- **\`aside b\`**: letters \`36pt\` big, line height \`1.1\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`200mm 80mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.44\`
- **\`.sheet\`**: \`200mm\` chauda, \`79.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`1fr 50mm\`, kone \`4mm\`
- **\`main\`**: ek grid, content upar se neeche tak phaila, andar \`8mm 10mm\` hawa
- **\`main p\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`5mm\`, bina margin
- **\`main p b\`**: akshar \`40pt\` bade, line height \`1\`
- **\`main p i\`**: flex \`1\`, upar line \`0.6mm dashed #0c74a0\`
- **\`main footer\`**: bachche saath-saath, beech mein \`12mm\`, akshar \`14pt\` bade
- **\`aside\`**: ek grid, poora content beech mein, dono taraf se, zameen \`#0c74a0\`, akshar \`#ffffff\`, text beech mein
- **\`aside b\`**: akshar \`36pt\` bade, line height \`1.1\`` }, html: `<section class="sheet">
  <main>
    <small>Asha Verma</small>
    <p>
      <b>COK</b>
      <i>
      </i>
      <b>BLR</b>
    </p>
    <footer>
      <span>Gate 3</span>
      <span>06:20</span>
    </footer>
  </main>
  <aside>
    <small>Seat</small>
    <b>14A</b>
  </aside>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 200mm 80mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.44;\\n  }\\n}\\n.sheet {\\n  width: 200mm;\\n  height: 79.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 1fr 50mm;\\n  border-radius: 4mm;\\n}\\nmain {\\n  display: grid;\\n  align-content: space-between;\\n  padding: 8mm 10mm;\\n}\\nmain p {\\n  display: flex;\\n  align-items: center;\\n  gap: 5mm;\\n  margin: 0;\\n}\\nmain p b {\\n  font-size: 40pt;\\n  line-height: 1;\\n}\\nmain p i {\\n  flex: 1;\\n  border-top: 0.6mm dashed #0c74a0;\\n}\\nmain footer {\\n  display: flex;\\n  gap: 12mm;\\n  font-size: 14pt;\\n}\\naside {\\n  display: grid;\\n  place-content: center;\\n  background: #0c74a0;\\n  color: #ffffff;\\n  text-align: center;\\n}\\naside b {\\n  font-size: 36pt;\\n  line-height: 1.1;\\n}");', solution: `@page {
  size: 200mm 80mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.44;
  }
}
.sheet {
  width: 200mm;
  height: 79.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0mm;
  background: #eef7fb;
  color: #0b3954;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 1fr 50mm;
  border-radius: 4mm;
}
main {
  display: grid;
  align-content: space-between;
  padding: 8mm 10mm;
}
main p {
  display: flex;
  align-items: center;
  gap: 5mm;
  margin: 0;
}
main p b {
  font-size: 40pt;
  line-height: 1;
}
main p i {
  flex: 1;
  border-top: 0.6mm dashed #0c74a0;
}
main footer {
  display: flex;
  gap: 12mm;
  font-size: 14pt;
}
aside {
  display: grid;
  place-content: center;
  background: #0c74a0;
  color: #ffffff;
  text-align: center;
}
aside b {
  font-size: 36pt;
  line-height: 1.1;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `border-radius`, `align-content`, `align-items`, `gap`, `font-size`, `line-height`, `flex`, `border-top`, `place-content`, `text-align`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `border-radius`, `align-content`, `align-items`, `gap`, `font-size`, `line-height`, `flex`, `border-top`, `place-content`, `text-align`' } } },
    { h: { en: 'Boarding pass: DEL', hi: 'Boarding pass: DEL' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`200mm 80mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.44\`
- **\`.sheet\`**: \`200mm\` wide, \`79.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#15122b\`, letters \`#f5efff\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`1fr 51mm\`, corners \`5mm\`
- **\`main\`**: a grid, the content spread from top to bottom, \`8mm 10mm\` air inside
- **\`main p\`**: its children side by side, middle from top to bottom, \`5mm\` between them, no margin
- **\`main p b\`**: letters \`42pt\` big, line height \`1\`
- **\`main p i\`**: flex \`1\`, line above \`0.6mm dotted #ff9d5c\`
- **\`main footer\`**: its children side by side, \`12mm\` between them, letters \`14pt\` big
- **\`aside\`**: a grid, the whole content in the middle, both ways, ground \`#ff9d5c\`, letters \`#1f0f02\`, text in the middle
- **\`aside b\`**: letters \`36pt\` big, line height \`1.1\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`200mm 80mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.44\`
- **\`.sheet\`**: \`200mm\` chauda, \`79.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#15122b\`, akshar \`#f5efff\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`1fr 51mm\`, kone \`5mm\`
- **\`main\`**: ek grid, content upar se neeche tak phaila, andar \`8mm 10mm\` hawa
- **\`main p\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`5mm\`, bina margin
- **\`main p b\`**: akshar \`42pt\` bade, line height \`1\`
- **\`main p i\`**: flex \`1\`, upar line \`0.6mm dotted #ff9d5c\`
- **\`main footer\`**: bachche saath-saath, beech mein \`12mm\`, akshar \`14pt\` bade
- **\`aside\`**: ek grid, poora content beech mein, dono taraf se, zameen \`#ff9d5c\`, akshar \`#1f0f02\`, text beech mein
- **\`aside b\`**: akshar \`36pt\` bade, line height \`1.1\`` }, html: `<section class="sheet">
  <main>
    <small>Kabir Sen</small>
    <p>
      <b>DEL</b>
      <i>
      </i>
      <b>IXL</b>
    </p>
    <footer>
      <span>Gate 3</span>
      <span>06:20</span>
    </footer>
  </main>
  <aside>
    <small>Seat</small>
    <b>2F</b>
  </aside>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 200mm 80mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.44;\\n  }\\n}\\n.sheet {\\n  width: 200mm;\\n  height: 79.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #15122b;\\n  color: #f5efff;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 1fr 51mm;\\n  border-radius: 5mm;\\n}\\nmain {\\n  display: grid;\\n  align-content: space-between;\\n  padding: 8mm 10mm;\\n}\\nmain p {\\n  display: flex;\\n  align-items: center;\\n  gap: 5mm;\\n  margin: 0;\\n}\\nmain p b {\\n  font-size: 42pt;\\n  line-height: 1;\\n}\\nmain p i {\\n  flex: 1;\\n  border-top: 0.6mm dotted #ff9d5c;\\n}\\nmain footer {\\n  display: flex;\\n  gap: 12mm;\\n  font-size: 14pt;\\n}\\naside {\\n  display: grid;\\n  place-content: center;\\n  background: #ff9d5c;\\n  color: #1f0f02;\\n  text-align: center;\\n}\\naside b {\\n  font-size: 36pt;\\n  line-height: 1.1;\\n}");', solution: `@page {
  size: 200mm 80mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.44;
  }
}
.sheet {
  width: 200mm;
  height: 79.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0mm;
  background: #15122b;
  color: #f5efff;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 1fr 51mm;
  border-radius: 5mm;
}
main {
  display: grid;
  align-content: space-between;
  padding: 8mm 10mm;
}
main p {
  display: flex;
  align-items: center;
  gap: 5mm;
  margin: 0;
}
main p b {
  font-size: 42pt;
  line-height: 1;
}
main p i {
  flex: 1;
  border-top: 0.6mm dotted #ff9d5c;
}
main footer {
  display: flex;
  gap: 12mm;
  font-size: 14pt;
}
aside {
  display: grid;
  place-content: center;
  background: #ff9d5c;
  color: #1f0f02;
  text-align: center;
}
aside b {
  font-size: 36pt;
  line-height: 1.1;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `border-radius`, `align-content`, `align-items`, `gap`, `font-size`, `line-height`, `flex`, `border-top`, `place-content`, `text-align`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `border-radius`, `align-content`, `align-items`, `gap`, `font-size`, `line-height`, `flex`, `border-top`, `place-content`, `text-align`' } } },
    { h: { en: 'Boarding pass: PNQ', hi: 'Boarding pass: PNQ' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`200mm 80mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.44\`
- **\`.sheet\`**: \`200mm\` wide, \`79.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#fff8df\`, letters \`#3a3000\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`1fr 52mm\`, corners \`6mm\`
- **\`main\`**: a grid, the content spread from top to bottom, \`8mm 10mm\` air inside
- **\`main p\`**: its children side by side, middle from top to bottom, \`5mm\` between them, no margin
- **\`main p b\`**: letters \`44pt\` big, line height \`1\`
- **\`main p i\`**: flex \`1\`, line above \`0.6mm solid #e0a400\`
- **\`main footer\`**: its children side by side, \`12mm\` between them, letters \`14pt\` big
- **\`aside\`**: a grid, the whole content in the middle, both ways, ground \`#e0a400\`, letters \`#241d00\`, text in the middle
- **\`aside b\`**: letters \`36pt\` big, line height \`1.1\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`200mm 80mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.44\`
- **\`.sheet\`**: \`200mm\` chauda, \`79.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#fff8df\`, akshar \`#3a3000\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`1fr 52mm\`, kone \`6mm\`
- **\`main\`**: ek grid, content upar se neeche tak phaila, andar \`8mm 10mm\` hawa
- **\`main p\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`5mm\`, bina margin
- **\`main p b\`**: akshar \`44pt\` bade, line height \`1\`
- **\`main p i\`**: flex \`1\`, upar line \`0.6mm solid #e0a400\`
- **\`main footer\`**: bachche saath-saath, beech mein \`12mm\`, akshar \`14pt\` bade
- **\`aside\`**: ek grid, poora content beech mein, dono taraf se, zameen \`#e0a400\`, akshar \`#241d00\`, text beech mein
- **\`aside b\`**: akshar \`36pt\` bade, line height \`1.1\`` }, html: `<section class="sheet">
  <main>
    <small>Farida and the Lifts</small>
    <p>
      <b>PNQ</b>
      <i>
      </i>
      <b>GOI</b>
    </p>
    <footer>
      <span>Gate 3</span>
      <span>06:20</span>
    </footer>
  </main>
  <aside>
    <small>Seat</small>
    <b>9C</b>
  </aside>
</section>`, starter: `@page {

}
body {

}
@media screen {
  body {

  }
}
.sheet {

}
.sheet {

}
main {

}
main p {

}
main p b {

}
main p i {

}
main footer {

}
aside {

}
aside b {

}`, test: 'return sheet("@page {\\n  size: 200mm 80mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.44;\\n  }\\n}\\n.sheet {\\n  width: 200mm;\\n  height: 79.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #fff8df;\\n  color: #3a3000;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 1fr 52mm;\\n  border-radius: 6mm;\\n}\\nmain {\\n  display: grid;\\n  align-content: space-between;\\n  padding: 8mm 10mm;\\n}\\nmain p {\\n  display: flex;\\n  align-items: center;\\n  gap: 5mm;\\n  margin: 0;\\n}\\nmain p b {\\n  font-size: 44pt;\\n  line-height: 1;\\n}\\nmain p i {\\n  flex: 1;\\n  border-top: 0.6mm solid #e0a400;\\n}\\nmain footer {\\n  display: flex;\\n  gap: 12mm;\\n  font-size: 14pt;\\n}\\naside {\\n  display: grid;\\n  place-content: center;\\n  background: #e0a400;\\n  color: #241d00;\\n  text-align: center;\\n}\\naside b {\\n  font-size: 36pt;\\n  line-height: 1.1;\\n}");', solution: `@page {
  size: 200mm 80mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.44;
  }
}
.sheet {
  width: 200mm;
  height: 79.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0mm;
  background: #fff8df;
  color: #3a3000;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 1fr 52mm;
  border-radius: 6mm;
}
main {
  display: grid;
  align-content: space-between;
  padding: 8mm 10mm;
}
main p {
  display: flex;
  align-items: center;
  gap: 5mm;
  margin: 0;
}
main p b {
  font-size: 44pt;
  line-height: 1;
}
main p i {
  flex: 1;
  border-top: 0.6mm solid #e0a400;
}
main footer {
  display: flex;
  gap: 12mm;
  font-size: 14pt;
}
aside {
  display: grid;
  place-content: center;
  background: #e0a400;
  color: #241d00;
  text-align: center;
}
aside b {
  font-size: 36pt;
  line-height: 1.1;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `border-radius`, `align-content`, `align-items`, `gap`, `font-size`, `line-height`, `flex`, `border-top`, `place-content`, `text-align`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `border-radius`, `align-content`, `align-items`, `gap`, `font-size`, `line-height`, `flex`, `border-top`, `place-content`, `text-align`' } } },
    { h: { en: 'Boarding pass: BOM', hi: 'Boarding pass: BOM' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`200mm 80mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.44\`
- **\`.sheet\`**: \`200mm\` wide, \`79.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#ffffff\`, letters \`#111111\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`1fr 53mm\`, corners \`7mm\`
- **\`main\`**: a grid, the content spread from top to bottom, \`8mm 10mm\` air inside
- **\`main p\`**: its children side by side, middle from top to bottom, \`5mm\` between them, no margin
- **\`main p b\`**: letters \`46pt\` big, line height \`1\`
- **\`main p i\`**: flex \`1\`, line above \`0.6mm dashed #d7261b\`
- **\`main footer\`**: its children side by side, \`12mm\` between them, letters \`14pt\` big
- **\`aside\`**: a grid, the whole content in the middle, both ways, ground \`#d7261b\`, letters \`#ffffff\`, text in the middle
- **\`aside b\`**: letters \`36pt\` big, line height \`1.1\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`200mm 80mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.44\`
- **\`.sheet\`**: \`200mm\` chauda, \`79.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#ffffff\`, akshar \`#111111\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`1fr 53mm\`, kone \`7mm\`
- **\`main\`**: ek grid, content upar se neeche tak phaila, andar \`8mm 10mm\` hawa
- **\`main p\`**: bachche saath-saath, upar-neeche se beech mein, beech mein \`5mm\`, bina margin
- **\`main p b\`**: akshar \`46pt\` bade, line height \`1\`
- **\`main p i\`**: flex \`1\`, upar line \`0.6mm dashed #d7261b\`
- **\`main footer\`**: bachche saath-saath, beech mein \`12mm\`, akshar \`14pt\` bade
- **\`aside\`**: ek grid, poora content beech mein, dono taraf se, zameen \`#d7261b\`, akshar \`#ffffff\`, text beech mein
- **\`aside b\`**: akshar \`36pt\` bade, line height \`1.1\`` }, html: `<section class="sheet">
  <main>
    <small>Mr Whiskers</small>
    <p>
      <b>BOM</b>
      <i>
      </i>
      <b>CCU</b>
    </p>
    <footer>
      <span>Gate 3</span>
      <span>06:20</span>
    </footer>
  </main>
  <aside>
    <small>Seat</small>
    <b>1A</b>
  </aside>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 200mm 80mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.44;\\n  }\\n}\\n.sheet {\\n  width: 200mm;\\n  height: 79.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #ffffff;\\n  color: #111111;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 1fr 53mm;\\n  border-radius: 7mm;\\n}\\nmain {\\n  display: grid;\\n  align-content: space-between;\\n  padding: 8mm 10mm;\\n}\\nmain p {\\n  display: flex;\\n  align-items: center;\\n  gap: 5mm;\\n  margin: 0;\\n}\\nmain p b {\\n  font-size: 46pt;\\n  line-height: 1;\\n}\\nmain p i {\\n  flex: 1;\\n  border-top: 0.6mm dashed #d7261b;\\n}\\nmain footer {\\n  display: flex;\\n  gap: 12mm;\\n  font-size: 14pt;\\n}\\naside {\\n  display: grid;\\n  place-content: center;\\n  background: #d7261b;\\n  color: #ffffff;\\n  text-align: center;\\n}\\naside b {\\n  font-size: 36pt;\\n  line-height: 1.1;\\n}");', solution: `@page {
  size: 200mm 80mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.44;
  }
}
.sheet {
  width: 200mm;
  height: 79.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0mm;
  background: #ffffff;
  color: #111111;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 1fr 53mm;
  border-radius: 7mm;
}
main {
  display: grid;
  align-content: space-between;
  padding: 8mm 10mm;
}
main p {
  display: flex;
  align-items: center;
  gap: 5mm;
  margin: 0;
}
main p b {
  font-size: 46pt;
  line-height: 1;
}
main p i {
  flex: 1;
  border-top: 0.6mm dashed #d7261b;
}
main footer {
  display: flex;
  gap: 12mm;
  font-size: 14pt;
}
aside {
  display: grid;
  place-content: center;
  background: #d7261b;
  color: #ffffff;
  text-align: center;
}
aside b {
  font-size: 36pt;
  line-height: 1.1;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `border-radius`, `align-content`, `align-items`, `gap`, `font-size`, `line-height`, `flex`, `border-top`, `place-content`, `text-align`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `border-radius`, `align-content`, `align-items`, `gap`, `font-size`, `line-height`, `flex`, `border-top`, `place-content`, `text-align`' } } },
    { h: { en: 'Poster: Rain Has Rhythm', hi: 'Poster: Rain Has Rhythm' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 420mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`419.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#fff8df\`, letters \`#3a3000\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: the reference for what lies on it, its children one below the other (flex)
- **\`h1\`**: the reference for what lies on it, layer \`1\`, no margin, letters \`118pt\` big, weight \`900\`, line height \`0.86\`, distance between the letters \`-0.04em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: text on the right
- **\`.o\`**: lies freely on its parent, \`20mm\` from the left, \`130mm\` from the top, \`170mm\` wide, \`170mm\` high, round as a circle, ground \`#e0a400\`, turned by \`0deg\`
- **\`.sheet > p\`**: the reference for what lies on it, at most \`150mm\` wide, outer distance \`auto 0 10mm\`, letters \`26pt\` big, weight \`600\`, line height \`1.2\`
- **\`footer\`**: the reference for what lies on it, \`6mm\` air above, line above \`1.5mm solid #3a3000\`, letters \`18pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 420mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`419.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#fff8df\`, akshar \`#3a3000\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: uske upar wali cheezon ka sandarbh, bachche ek ke neeche ek (flex)
- **\`h1\`**: uske upar wali cheezon ka sandarbh, layer \`1\`, bina margin, akshar \`118pt\` bade, motai \`900\`, line height \`0.86\`, aksharon ke beech \`-0.04em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: text right mein
- **\`.o\`**: parent par aazaad, left se \`20mm\`, upar se \`130mm\`, \`170mm\` chauda, \`170mm\` ooncha, gol, circle jaisa, zameen \`#e0a400\`, \`0deg\` ghooma
- **\`.sheet > p\`**: uske upar wali cheezon ka sandarbh, zyada se zyada \`150mm\` chauda, bahar \`auto 0 10mm\` doori, akshar \`26pt\` bade, motai \`600\`, line height \`1.2\`
- **\`footer\`**: uske upar wali cheezon ka sandarbh, upar \`6mm\` hawa, upar line \`1.5mm solid #3a3000\`, akshar \`18pt\` bade` }, html: `<section class="sheet">
  <h1>
    <span>Rain</span>
    <span>Has</span>
    <span>Rhythm</span>
  </h1>
  <div class="o">
  </div>
  <p>Three bands, one roof made of tin</p>
  <footer>21 June, the old market hall</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 297mm 420mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 419.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #fff8df;\\n  color: #3a3000;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  position: relative;\\n  display: flex;\\n  flex-direction: column;\\n}\\nh1 {\\n  position: relative;\\n  z-index: 1;\\n  margin: 0;\\n  font-size: 118pt;\\n  font-weight: 900;\\n  line-height: 0.86;\\n  letter-spacing: -0.04em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  text-align: right;\\n}\\n.o {\\n  position: absolute;\\n  left: 20mm;\\n  top: 130mm;\\n  width: 170mm;\\n  height: 170mm;\\n  border-radius: 50%;\\n  background: #e0a400;\\n  rotate: 0deg;\\n}\\n.sheet > p {\\n  position: relative;\\n  max-width: 150mm;\\n  margin: auto 0 10mm;\\n  font-size: 26pt;\\n  font-weight: 600;\\n  line-height: 1.2;\\n}\\nfooter {\\n  position: relative;\\n  padding-top: 6mm;\\n  border-top: 1.5mm solid #3a3000;\\n  font-size: 18pt;\\n}");', solution: `@page {
  size: 297mm 420mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  width: 297mm;
  height: 419.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 18mm;
  background: #fff8df;
  color: #3a3000;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  position: relative;
  display: flex;
  flex-direction: column;
}
h1 {
  position: relative;
  z-index: 1;
  margin: 0;
  font-size: 118pt;
  font-weight: 900;
  line-height: 0.86;
  letter-spacing: -0.04em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  text-align: right;
}
.o {
  position: absolute;
  left: 20mm;
  top: 130mm;
  width: 170mm;
  height: 170mm;
  border-radius: 50%;
  background: #e0a400;
  rotate: 0deg;
}
.sheet > p {
  position: relative;
  max-width: 150mm;
  margin: auto 0 10mm;
  font-size: 26pt;
  font-weight: 600;
  line-height: 1.2;
}
footer {
  position: relative;
  padding-top: 6mm;
  border-top: 1.5mm solid #3a3000;
  font-size: 18pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `position`, `display`, `flex-direction`, `z-index`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-align`, `left`, `top`, `border-radius`, `rotate`, `max-width`, `padding-top`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `position`, `display`, `flex-direction`, `z-index`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-align`, `left`, `top`, `border-radius`, `rotate`, `max-width`, `padding-top`, `border-top`' } } },
    { h: { en: 'Poster: Look Up More', hi: 'Poster: Look Up More' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 420mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`419.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#ffffff\`, letters \`#111111\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: the reference for what lies on it, its children one below the other (flex)
- **\`h1\`**: the reference for what lies on it, layer \`1\`, no margin, letters \`124pt\` big, weight \`900\`, line height \`0.86\`, distance between the letters \`-0.04em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: text on the right
- **\`.o\`**: lies freely on its parent, \`60mm\` from the left, \`90mm\` from the top, \`178mm\` wide, \`178mm\` high, sharp corners, ground \`#d7261b\`, turned by \`12deg\`
- **\`.sheet > p\`**: the reference for what lies on it, at most \`150mm\` wide, outer distance \`auto 0 10mm\`, letters \`26pt\` big, weight \`600\`, line height \`1.2\`
- **\`footer\`**: the reference for what lies on it, \`6mm\` air above, line above \`1.5mm solid #111111\`, letters \`18pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 420mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`419.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#ffffff\`, akshar \`#111111\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: uske upar wali cheezon ka sandarbh, bachche ek ke neeche ek (flex)
- **\`h1\`**: uske upar wali cheezon ka sandarbh, layer \`1\`, bina margin, akshar \`124pt\` bade, motai \`900\`, line height \`0.86\`, aksharon ke beech \`-0.04em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: text right mein
- **\`.o\`**: parent par aazaad, left se \`60mm\`, upar se \`90mm\`, \`178mm\` chauda, \`178mm\` ooncha, tez kone, zameen \`#d7261b\`, \`12deg\` ghooma
- **\`.sheet > p\`**: uske upar wali cheezon ka sandarbh, zyada se zyada \`150mm\` chauda, bahar \`auto 0 10mm\` doori, akshar \`26pt\` bade, motai \`600\`, line height \`1.2\`
- **\`footer\`**: uske upar wali cheezon ka sandarbh, upar \`6mm\` hawa, upar line \`1.5mm solid #111111\`, akshar \`18pt\` bade` }, html: `<section class="sheet">
  <h1>
    <span>Look</span>
    <span>Up</span>
    <span>More</span>
  </h1>
  <div class="o">
  </div>
  <p>Walks through a city that you think you know</p>
  <footer>Every Sunday at eight, old post office</footer>
</section>`, starter: `@page {

}
body {

}
@media screen {
  body {

  }
}
.sheet {

}
.sheet {

}
h1 {

}
h1 span {

}
h1 span:nth-child(even) {

}
.o {

}
.sheet > p {

}
footer {

}`, test: 'return sheet("@page {\\n  size: 297mm 420mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 419.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #ffffff;\\n  color: #111111;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  position: relative;\\n  display: flex;\\n  flex-direction: column;\\n}\\nh1 {\\n  position: relative;\\n  z-index: 1;\\n  margin: 0;\\n  font-size: 124pt;\\n  font-weight: 900;\\n  line-height: 0.86;\\n  letter-spacing: -0.04em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  text-align: right;\\n}\\n.o {\\n  position: absolute;\\n  left: 60mm;\\n  top: 90mm;\\n  width: 178mm;\\n  height: 178mm;\\n  border-radius: 0;\\n  background: #d7261b;\\n  rotate: 12deg;\\n}\\n.sheet > p {\\n  position: relative;\\n  max-width: 150mm;\\n  margin: auto 0 10mm;\\n  font-size: 26pt;\\n  font-weight: 600;\\n  line-height: 1.2;\\n}\\nfooter {\\n  position: relative;\\n  padding-top: 6mm;\\n  border-top: 1.5mm solid #111111;\\n  font-size: 18pt;\\n}");', solution: `@page {
  size: 297mm 420mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  width: 297mm;
  height: 419.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 18mm;
  background: #ffffff;
  color: #111111;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  position: relative;
  display: flex;
  flex-direction: column;
}
h1 {
  position: relative;
  z-index: 1;
  margin: 0;
  font-size: 124pt;
  font-weight: 900;
  line-height: 0.86;
  letter-spacing: -0.04em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  text-align: right;
}
.o {
  position: absolute;
  left: 60mm;
  top: 90mm;
  width: 178mm;
  height: 178mm;
  border-radius: 0;
  background: #d7261b;
  rotate: 12deg;
}
.sheet > p {
  position: relative;
  max-width: 150mm;
  margin: auto 0 10mm;
  font-size: 26pt;
  font-weight: 600;
  line-height: 1.2;
}
footer {
  position: relative;
  padding-top: 6mm;
  border-top: 1.5mm solid #111111;
  font-size: 18pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `position`, `display`, `flex-direction`, `z-index`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-align`, `left`, `top`, `border-radius`, `rotate`, `max-width`, `padding-top`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `position`, `display`, `flex-direction`, `z-index`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-align`, `left`, `top`, `border-radius`, `rotate`, `max-width`, `padding-top`, `border-top`' } } },
    { h: { en: 'Poster: Fix One Thing', hi: 'Poster: Fix One Thing' } },
    { result: 10 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 420mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`419.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#0a0a14\`, letters \`#f4f4ff\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: the reference for what lies on it, its children one below the other (flex)
- **\`h1\`**: the reference for what lies on it, layer \`1\`, no margin, letters \`130pt\` big, weight \`900\`, line height \`0.86\`, distance between the letters \`-0.04em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: text on the right
- **\`.o\`**: lies freely on its parent, \`90mm\` from the left, \`150mm\` from the top, \`186mm\` wide, \`186mm\` high, corners \`50% 50% 0 50%\`, ground \`#39ff88\`, turned by \`0deg\`
- **\`.sheet > p\`**: the reference for what lies on it, at most \`150mm\` wide, outer distance \`auto 0 10mm\`, letters \`26pt\` big, weight \`600\`, line height \`1.2\`
- **\`footer\`**: the reference for what lies on it, \`6mm\` air above, line above \`1.5mm solid #f4f4ff\`, letters \`18pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 420mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`419.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#0a0a14\`, akshar \`#f4f4ff\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: uske upar wali cheezon ka sandarbh, bachche ek ke neeche ek (flex)
- **\`h1\`**: uske upar wali cheezon ka sandarbh, layer \`1\`, bina margin, akshar \`130pt\` bade, motai \`900\`, line height \`0.86\`, aksharon ke beech \`-0.04em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: text right mein
- **\`.o\`**: parent par aazaad, left se \`90mm\`, upar se \`150mm\`, \`186mm\` chauda, \`186mm\` ooncha, kone \`50% 50% 0 50%\`, zameen \`#39ff88\`, \`0deg\` ghooma
- **\`.sheet > p\`**: uske upar wali cheezon ka sandarbh, zyada se zyada \`150mm\` chauda, bahar \`auto 0 10mm\` doori, akshar \`26pt\` bade, motai \`600\`, line height \`1.2\`
- **\`footer\`**: uske upar wali cheezon ka sandarbh, upar \`6mm\` hawa, upar line \`1.5mm solid #f4f4ff\`, akshar \`18pt\` bade` }, html: `<section class="sheet">
  <h1>
    <span>Fix</span>
    <span>One</span>
    <span>Thing</span>
  </h1>
  <div class="o">
  </div>
  <p>48 hours for the smallest problem of the city</p>
  <footer>2 and 3 October, City Library</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 297mm 420mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 419.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #0a0a14;\\n  color: #f4f4ff;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  position: relative;\\n  display: flex;\\n  flex-direction: column;\\n}\\nh1 {\\n  position: relative;\\n  z-index: 1;\\n  margin: 0;\\n  font-size: 130pt;\\n  font-weight: 900;\\n  line-height: 0.86;\\n  letter-spacing: -0.04em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  text-align: right;\\n}\\n.o {\\n  position: absolute;\\n  left: 90mm;\\n  top: 150mm;\\n  width: 186mm;\\n  height: 186mm;\\n  border-radius: 50% 50% 0 50%;\\n  background: #39ff88;\\n  rotate: 0deg;\\n}\\n.sheet > p {\\n  position: relative;\\n  max-width: 150mm;\\n  margin: auto 0 10mm;\\n  font-size: 26pt;\\n  font-weight: 600;\\n  line-height: 1.2;\\n}\\nfooter {\\n  position: relative;\\n  padding-top: 6mm;\\n  border-top: 1.5mm solid #f4f4ff;\\n  font-size: 18pt;\\n}");', solution: `@page {
  size: 297mm 420mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  width: 297mm;
  height: 419.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 18mm;
  background: #0a0a14;
  color: #f4f4ff;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  position: relative;
  display: flex;
  flex-direction: column;
}
h1 {
  position: relative;
  z-index: 1;
  margin: 0;
  font-size: 130pt;
  font-weight: 900;
  line-height: 0.86;
  letter-spacing: -0.04em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  text-align: right;
}
.o {
  position: absolute;
  left: 90mm;
  top: 150mm;
  width: 186mm;
  height: 186mm;
  border-radius: 50% 50% 0 50%;
  background: #39ff88;
  rotate: 0deg;
}
.sheet > p {
  position: relative;
  max-width: 150mm;
  margin: auto 0 10mm;
  font-size: 26pt;
  font-weight: 600;
  line-height: 1.2;
}
footer {
  position: relative;
  padding-top: 6mm;
  border-top: 1.5mm solid #f4f4ff;
  font-size: 18pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `position`, `display`, `flex-direction`, `z-index`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-align`, `left`, `top`, `border-radius`, `rotate`, `max-width`, `padding-top`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `position`, `display`, `flex-direction`, `z-index`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-align`, `left`, `top`, `border-radius`, `rotate`, `max-width`, `padding-top`, `border-top`' } } },
    { h: { en: 'Poster: Eat It Standing', hi: 'Poster: Eat It Standing' } },
    { result: 11 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 420mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`419.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#fff1e8\`, letters \`#5b2e20\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: the reference for what lies on it, its children one below the other (flex)
- **\`h1\`**: the reference for what lies on it, layer \`1\`, no margin, letters \`136pt\` big, weight \`900\`, line height \`0.86\`, distance between the letters \`-0.04em\`
- **\`h1 span\`**: a line of its own (block)
- **\`h1 span:nth-child(even)\`**: text on the right
- **\`.o\`**: lies freely on its parent, \`40mm\` from the left, \`126mm\` from the top, \`194mm\` wide, \`194mm\` high, corners \`30mm\`, ground \`#d4501f\`, turned by \`-18deg\`
- **\`.sheet > p\`**: the reference for what lies on it, at most \`150mm\` wide, outer distance \`auto 0 10mm\`, letters \`26pt\` big, weight \`600\`, line height \`1.2\`
- **\`footer\`**: the reference for what lies on it, \`6mm\` air above, line above \`1.5mm solid #5b2e20\`, letters \`18pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 420mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`419.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#fff1e8\`, akshar \`#5b2e20\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: uske upar wali cheezon ka sandarbh, bachche ek ke neeche ek (flex)
- **\`h1\`**: uske upar wali cheezon ka sandarbh, layer \`1\`, bina margin, akshar \`136pt\` bade, motai \`900\`, line height \`0.86\`, aksharon ke beech \`-0.04em\`
- **\`h1 span\`**: apni alag line (block)
- **\`h1 span:nth-child(even)\`**: text right mein
- **\`.o\`**: parent par aazaad, left se \`40mm\`, upar se \`126mm\`, \`194mm\` chauda, \`194mm\` ooncha, kone \`30mm\`, zameen \`#d4501f\`, \`-18deg\` ghooma
- **\`.sheet > p\`**: uske upar wali cheezon ka sandarbh, zyada se zyada \`150mm\` chauda, bahar \`auto 0 10mm\` doori, akshar \`26pt\` bade, motai \`600\`, line height \`1.2\`
- **\`footer\`**: uske upar wali cheezon ka sandarbh, upar \`6mm\` hawa, upar line \`1.5mm solid #5b2e20\`, akshar \`18pt\` bade` }, html: `<section class="sheet">
  <h1>
    <span>Eat</span>
    <span>It</span>
    <span>Standing</span>
  </h1>
  <div class="o">
  </div>
  <p>Sixty baskets of berries, no plastic</p>
  <footer>Red Market, first weekend of March</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 297mm 420mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 419.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #fff1e8;\\n  color: #5b2e20;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  position: relative;\\n  display: flex;\\n  flex-direction: column;\\n}\\nh1 {\\n  position: relative;\\n  z-index: 1;\\n  margin: 0;\\n  font-size: 136pt;\\n  font-weight: 900;\\n  line-height: 0.86;\\n  letter-spacing: -0.04em;\\n}\\nh1 span {\\n  display: block;\\n}\\nh1 span:nth-child(even) {\\n  text-align: right;\\n}\\n.o {\\n  position: absolute;\\n  left: 40mm;\\n  top: 126mm;\\n  width: 194mm;\\n  height: 194mm;\\n  border-radius: 30mm;\\n  background: #d4501f;\\n  rotate: -18deg;\\n}\\n.sheet > p {\\n  position: relative;\\n  max-width: 150mm;\\n  margin: auto 0 10mm;\\n  font-size: 26pt;\\n  font-weight: 600;\\n  line-height: 1.2;\\n}\\nfooter {\\n  position: relative;\\n  padding-top: 6mm;\\n  border-top: 1.5mm solid #5b2e20;\\n  font-size: 18pt;\\n}");', solution: `@page {
  size: 297mm 420mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  width: 297mm;
  height: 419.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 18mm;
  background: #fff1e8;
  color: #5b2e20;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  position: relative;
  display: flex;
  flex-direction: column;
}
h1 {
  position: relative;
  z-index: 1;
  margin: 0;
  font-size: 136pt;
  font-weight: 900;
  line-height: 0.86;
  letter-spacing: -0.04em;
}
h1 span {
  display: block;
}
h1 span:nth-child(even) {
  text-align: right;
}
.o {
  position: absolute;
  left: 40mm;
  top: 126mm;
  width: 194mm;
  height: 194mm;
  border-radius: 30mm;
  background: #d4501f;
  rotate: -18deg;
}
.sheet > p {
  position: relative;
  max-width: 150mm;
  margin: auto 0 10mm;
  font-size: 26pt;
  font-weight: 600;
  line-height: 1.2;
}
footer {
  position: relative;
  padding-top: 6mm;
  border-top: 1.5mm solid #5b2e20;
  font-size: 18pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `position`, `display`, `flex-direction`, `z-index`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-align`, `left`, `top`, `border-radius`, `rotate`, `max-width`, `padding-top`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `position`, `display`, `flex-direction`, `z-index`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-align`, `left`, `top`, `border-radius`, `rotate`, `max-width`, `padding-top`, `border-top`' } } },
  ],
};
