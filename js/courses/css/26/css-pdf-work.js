export default {
  id: 'css-pdf-work',
  title: { en: 'PDFs: resume, reports, cards', hi: 'PDF: resume, report, card' },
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
    { h: { en: 'Resume with a side: Asha Verma', hi: 'Side wala resume: Asha Verma' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#eef7fb\`, letters \`#0b3954\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`68mm 1fr\`
- **\`aside\`**: \`20mm 10mm\` air inside, ground \`#0c74a0\`, letters \`#ffffff\`
- **\`aside h1\`**: no margin, letters \`28pt\` big, line height \`1.05\`
- **\`aside h2\`**: outer distance \`16mm 0 4mm\`, letters \`13pt\` big
- **\`aside ul\`**: no margin, no padding, no points
- **\`aside li\`**: \`2.5mm 0\` air inside, line above \`0.2mm solid #ffffff\`
- **\`main\`**: \`20mm 14mm\` air inside
- **\`main h2\`**: outer distance \`0 0 8mm\`, letters \`#0c74a0\`, letters \`20pt\` big
- **\`main section\`**: the reference for what lies on it, \`0 0 9mm 8mm\` air inside, line on the left \`0.6mm solid #0c74a0\`
- **\`main section::before\`**: content \`""\`, lies freely on its parent, \`-2.3mm\` from the left, \`1mm\` from the top, \`4mm\` wide, \`4mm\` high, round as a circle, ground \`#0c74a0\`
- **\`main span\`**: \`float: right\`
- **\`main p\`**: outer distance \`1mm 0 0\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`68mm 1fr\`
- **\`aside\`**: andar \`20mm 10mm\` hawa, zameen \`#0c74a0\`, akshar \`#ffffff\`
- **\`aside h1\`**: bina margin, akshar \`28pt\` bade, line height \`1.05\`
- **\`aside h2\`**: bahar \`16mm 0 4mm\` doori, akshar \`13pt\` bade
- **\`aside ul\`**: bina margin, bina padding, bina points
- **\`aside li\`**: andar \`2.5mm 0\` hawa, upar line \`0.2mm solid #ffffff\`
- **\`main\`**: andar \`20mm 14mm\` hawa
- **\`main h2\`**: bahar \`0 0 8mm\` doori, akshar \`#0c74a0\`, akshar \`20pt\` bade
- **\`main section\`**: uske upar wali cheezon ka sandarbh, andar \`0 0 9mm 8mm\` hawa, left mein line \`0.6mm solid #0c74a0\`
- **\`main section::before\`**: content \`""\`, parent par aazaad, left se \`-2.3mm\`, upar se \`1mm\`, \`4mm\` chauda, \`4mm\` ooncha, gol, circle jaisa, zameen \`#0c74a0\`
- **\`main span\`**: \`float: right\`
- **\`main p\`**: bahar \`1mm 0 0\` doori` }, html: `<section class="sheet">
  <aside>
    <h1>Asha Verma</h1>
    <p>Data analyst</p>
    <h2>Good at</h2>
    <ul>
      <li>Python and SQL</li>
      <li>Clear charts</li>
      <li>Asking why</li>
    </ul>
  </aside>
  <main>
    <h2>Work</h2>
    <section>
      <b>Harbour Office</b>
      <span>2025 to today</span>
      <p>Found out why the ferry is late: the bridge.</p>
    </section>
    <section>
      <b>City Library</b>
      <span>2023 to 2025</span>
      <p>Counted 91,000 books. Two were missing.</p>
    </section>
  </main>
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
aside {

}
aside h1 {

}
aside h2 {

}
aside ul {

}
aside li {

}
main {

}
main h2 {

}
main section {

}
main section::before {

}
main span {

}
main p {

}`, test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 68mm 1fr;\\n}\\naside {\\n  padding: 20mm 10mm;\\n  background: #0c74a0;\\n  color: #ffffff;\\n}\\naside h1 {\\n  margin: 0;\\n  font-size: 28pt;\\n  line-height: 1.05;\\n}\\naside h2 {\\n  margin: 16mm 0 4mm;\\n  font-size: 13pt;\\n}\\naside ul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\naside li {\\n  padding: 2.5mm 0;\\n  border-top: 0.2mm solid #ffffff;\\n}\\nmain {\\n  padding: 20mm 14mm;\\n}\\nmain h2 {\\n  margin: 0 0 8mm;\\n  color: #0c74a0;\\n  font-size: 20pt;\\n}\\nmain section {\\n  position: relative;\\n  padding: 0 0 9mm 8mm;\\n  border-left: 0.6mm solid #0c74a0;\\n}\\nmain section::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: -2.3mm;\\n  top: 1mm;\\n  width: 4mm;\\n  height: 4mm;\\n  border-radius: 50%;\\n  background: #0c74a0;\\n}\\nmain span {\\n  float: right;\\n}\\nmain p {\\n  margin: 1mm 0 0;\\n}");', solution: `@page {
  size: 210mm 297mm;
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
  height: 296.8mm;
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
  grid-template-columns: 68mm 1fr;
}
aside {
  padding: 20mm 10mm;
  background: #0c74a0;
  color: #ffffff;
}
aside h1 {
  margin: 0;
  font-size: 28pt;
  line-height: 1.05;
}
aside h2 {
  margin: 16mm 0 4mm;
  font-size: 13pt;
}
aside ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
aside li {
  padding: 2.5mm 0;
  border-top: 0.2mm solid #ffffff;
}
main {
  padding: 20mm 14mm;
}
main h2 {
  margin: 0 0 8mm;
  color: #0c74a0;
  font-size: 20pt;
}
main section {
  position: relative;
  padding: 0 0 9mm 8mm;
  border-left: 0.6mm solid #0c74a0;
}
main section::before {
  content: "";
  position: absolute;
  left: -2.3mm;
  top: 1mm;
  width: 4mm;
  height: 4mm;
  border-radius: 50%;
  background: #0c74a0;
}
main span {
  float: right;
}
main p {
  margin: 1mm 0 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `font-size`, `line-height`, `list-style`, `border-top`, `position`, `border-left`, `content`, `left`, `top`, `border-radius`, `float`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `font-size`, `line-height`, `list-style`, `border-top`, `position`, `border-left`, `content`, `left`, `top`, `border-radius`, `float`' } } },
    { h: { en: 'Resume with a side: Omar Khan', hi: 'Side wala resume: Omar Khan' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#faf6ee\`, letters \`#3b1f1b\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`70mm 1fr\`
- **\`aside\`**: \`20mm 10mm\` air inside, ground \`#a4343a\`, letters \`#ffffff\`
- **\`aside h1\`**: no margin, letters \`28pt\` big, line height \`1.05\`
- **\`aside h2\`**: outer distance \`16mm 0 4mm\`, letters \`13pt\` big
- **\`aside ul\`**: no margin, no padding, no points
- **\`aside li\`**: \`2.5mm 0\` air inside, line above \`0.2mm solid #ffffff\`
- **\`main\`**: \`20mm 14mm\` air inside
- **\`main h2\`**: outer distance \`0 0 8mm\`, letters \`#a4343a\`, letters \`20pt\` big
- **\`main section\`**: the reference for what lies on it, \`0 0 9mm 8mm\` air inside, line on the left \`0.6mm solid #a4343a\`
- **\`main section::before\`**: content \`""\`, lies freely on its parent, \`-2.3mm\` from the left, \`1mm\` from the top, \`4mm\` wide, \`4mm\` high, round as a circle, ground \`#a4343a\`
- **\`main span\`**: \`float: right\`
- **\`main p\`**: outer distance \`1mm 0 0\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#faf6ee\`, akshar \`#3b1f1b\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`70mm 1fr\`
- **\`aside\`**: andar \`20mm 10mm\` hawa, zameen \`#a4343a\`, akshar \`#ffffff\`
- **\`aside h1\`**: bina margin, akshar \`28pt\` bade, line height \`1.05\`
- **\`aside h2\`**: bahar \`16mm 0 4mm\` doori, akshar \`13pt\` bade
- **\`aside ul\`**: bina margin, bina padding, bina points
- **\`aside li\`**: andar \`2.5mm 0\` hawa, upar line \`0.2mm solid #ffffff\`
- **\`main\`**: andar \`20mm 14mm\` hawa
- **\`main h2\`**: bahar \`0 0 8mm\` doori, akshar \`#a4343a\`, akshar \`20pt\` bade
- **\`main section\`**: uske upar wali cheezon ka sandarbh, andar \`0 0 9mm 8mm\` hawa, left mein line \`0.6mm solid #a4343a\`
- **\`main section::before\`**: content \`""\`, parent par aazaad, left se \`-2.3mm\`, upar se \`1mm\`, \`4mm\` chauda, \`4mm\` ooncha, gol, circle jaisa, zameen \`#a4343a\`
- **\`main span\`**: \`float: right\`
- **\`main p\`**: bahar \`1mm 0 0\` doori` }, html: `<section class="sheet">
  <aside>
    <h1>Omar Khan</h1>
    <p>Web developer</p>
    <h2>Good at</h2>
    <ul>
      <li>HTML, CSS, JavaScript</li>
      <li>Fast pages</li>
      <li>Kind reviews</li>
    </ul>
  </aside>
  <main>
    <h2>Work</h2>
    <section>
      <b>Kite</b>
      <span>2024 to today</span>
      <p>Made the start page three seconds faster.</p>
    </section>
    <section>
      <b>Own shop</b>
      <span>2021 to 2024</span>
      <p>Built nine shops. Eight still open.</p>
    </section>
  </main>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #faf6ee;\\n  color: #3b1f1b;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 70mm 1fr;\\n}\\naside {\\n  padding: 20mm 10mm;\\n  background: #a4343a;\\n  color: #ffffff;\\n}\\naside h1 {\\n  margin: 0;\\n  font-size: 28pt;\\n  line-height: 1.05;\\n}\\naside h2 {\\n  margin: 16mm 0 4mm;\\n  font-size: 13pt;\\n}\\naside ul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\naside li {\\n  padding: 2.5mm 0;\\n  border-top: 0.2mm solid #ffffff;\\n}\\nmain {\\n  padding: 20mm 14mm;\\n}\\nmain h2 {\\n  margin: 0 0 8mm;\\n  color: #a4343a;\\n  font-size: 20pt;\\n}\\nmain section {\\n  position: relative;\\n  padding: 0 0 9mm 8mm;\\n  border-left: 0.6mm solid #a4343a;\\n}\\nmain section::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: -2.3mm;\\n  top: 1mm;\\n  width: 4mm;\\n  height: 4mm;\\n  border-radius: 50%;\\n  background: #a4343a;\\n}\\nmain span {\\n  float: right;\\n}\\nmain p {\\n  margin: 1mm 0 0;\\n}");', solution: `@page {
  size: 210mm 297mm;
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
  height: 296.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0mm;
  background: #faf6ee;
  color: #3b1f1b;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 70mm 1fr;
}
aside {
  padding: 20mm 10mm;
  background: #a4343a;
  color: #ffffff;
}
aside h1 {
  margin: 0;
  font-size: 28pt;
  line-height: 1.05;
}
aside h2 {
  margin: 16mm 0 4mm;
  font-size: 13pt;
}
aside ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
aside li {
  padding: 2.5mm 0;
  border-top: 0.2mm solid #ffffff;
}
main {
  padding: 20mm 14mm;
}
main h2 {
  margin: 0 0 8mm;
  color: #a4343a;
  font-size: 20pt;
}
main section {
  position: relative;
  padding: 0 0 9mm 8mm;
  border-left: 0.6mm solid #a4343a;
}
main section::before {
  content: "";
  position: absolute;
  left: -2.3mm;
  top: 1mm;
  width: 4mm;
  height: 4mm;
  border-radius: 50%;
  background: #a4343a;
}
main span {
  float: right;
}
main p {
  margin: 1mm 0 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `font-size`, `line-height`, `list-style`, `border-top`, `position`, `border-left`, `content`, `left`, `top`, `border-radius`, `float`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `font-size`, `line-height`, `list-style`, `border-top`, `position`, `border-left`, `content`, `left`, `top`, `border-radius`, `float`' } } },
    { h: { en: 'Resume with a side: Kabir Sen', hi: 'Side wala resume: Kabir Sen' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#f1f5ee\`, letters \`#1e3a2b\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`72mm 1fr\`
- **\`aside\`**: \`20mm 10mm\` air inside, ground \`#35703f\`, letters \`#ffffff\`
- **\`aside h1\`**: no margin, letters \`28pt\` big, line height \`1.05\`
- **\`aside h2\`**: outer distance \`16mm 0 4mm\`, letters \`13pt\` big
- **\`aside ul\`**: no margin, no padding, no points
- **\`aside li\`**: \`2.5mm 0\` air inside, line above \`0.2mm solid #ffffff\`
- **\`main\`**: \`20mm 14mm\` air inside
- **\`main h2\`**: outer distance \`0 0 8mm\`, letters \`#35703f\`, letters \`20pt\` big
- **\`main section\`**: the reference for what lies on it, \`0 0 9mm 8mm\` air inside, line on the left \`0.6mm solid #35703f\`
- **\`main section::before\`**: content \`""\`, lies freely on its parent, \`-2.3mm\` from the left, \`1mm\` from the top, \`4mm\` wide, \`4mm\` high, round as a circle, ground \`#35703f\`
- **\`main span\`**: \`float: right\`
- **\`main p\`**: outer distance \`1mm 0 0\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#f1f5ee\`, akshar \`#1e3a2b\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`72mm 1fr\`
- **\`aside\`**: andar \`20mm 10mm\` hawa, zameen \`#35703f\`, akshar \`#ffffff\`
- **\`aside h1\`**: bina margin, akshar \`28pt\` bade, line height \`1.05\`
- **\`aside h2\`**: bahar \`16mm 0 4mm\` doori, akshar \`13pt\` bade
- **\`aside ul\`**: bina margin, bina padding, bina points
- **\`aside li\`**: andar \`2.5mm 0\` hawa, upar line \`0.2mm solid #ffffff\`
- **\`main\`**: andar \`20mm 14mm\` hawa
- **\`main h2\`**: bahar \`0 0 8mm\` doori, akshar \`#35703f\`, akshar \`20pt\` bade
- **\`main section\`**: uske upar wali cheezon ka sandarbh, andar \`0 0 9mm 8mm\` hawa, left mein line \`0.6mm solid #35703f\`
- **\`main section::before\`**: content \`""\`, parent par aazaad, left se \`-2.3mm\`, upar se \`1mm\`, \`4mm\` chauda, \`4mm\` ooncha, gol, circle jaisa, zameen \`#35703f\`
- **\`main span\`**: \`float: right\`
- **\`main p\`**: bahar \`1mm 0 0\` doori` }, html: `<section class="sheet">
  <aside>
    <h1>Kabir Sen</h1>
    <p>Mountain guide</p>
    <h2>Good at</h2>
    <ul>
      <li>First aid</li>
      <li>Weather</li>
      <li>Jokes at 4,000 metres</li>
    </ul>
  </aside>
  <main>
    <h2>Work</h2>
    <section>
      <b>Two Passes</b>
      <span>2015 to today</span>
      <p>211 tours, everybody came back.</p>
    </section>
    <section>
      <b>Village school</b>
      <span>2009 to 2015</span>
      <p>Taught sport and maps.</p>
    </section>
  </main>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #f1f5ee;\\n  color: #1e3a2b;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 72mm 1fr;\\n}\\naside {\\n  padding: 20mm 10mm;\\n  background: #35703f;\\n  color: #ffffff;\\n}\\naside h1 {\\n  margin: 0;\\n  font-size: 28pt;\\n  line-height: 1.05;\\n}\\naside h2 {\\n  margin: 16mm 0 4mm;\\n  font-size: 13pt;\\n}\\naside ul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\naside li {\\n  padding: 2.5mm 0;\\n  border-top: 0.2mm solid #ffffff;\\n}\\nmain {\\n  padding: 20mm 14mm;\\n}\\nmain h2 {\\n  margin: 0 0 8mm;\\n  color: #35703f;\\n  font-size: 20pt;\\n}\\nmain section {\\n  position: relative;\\n  padding: 0 0 9mm 8mm;\\n  border-left: 0.6mm solid #35703f;\\n}\\nmain section::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: -2.3mm;\\n  top: 1mm;\\n  width: 4mm;\\n  height: 4mm;\\n  border-radius: 50%;\\n  background: #35703f;\\n}\\nmain span {\\n  float: right;\\n}\\nmain p {\\n  margin: 1mm 0 0;\\n}");', solution: `@page {
  size: 210mm 297mm;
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
  height: 296.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0mm;
  background: #f1f5ee;
  color: #1e3a2b;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 72mm 1fr;
}
aside {
  padding: 20mm 10mm;
  background: #35703f;
  color: #ffffff;
}
aside h1 {
  margin: 0;
  font-size: 28pt;
  line-height: 1.05;
}
aside h2 {
  margin: 16mm 0 4mm;
  font-size: 13pt;
}
aside ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
aside li {
  padding: 2.5mm 0;
  border-top: 0.2mm solid #ffffff;
}
main {
  padding: 20mm 14mm;
}
main h2 {
  margin: 0 0 8mm;
  color: #35703f;
  font-size: 20pt;
}
main section {
  position: relative;
  padding: 0 0 9mm 8mm;
  border-left: 0.6mm solid #35703f;
}
main section::before {
  content: "";
  position: absolute;
  left: -2.3mm;
  top: 1mm;
  width: 4mm;
  height: 4mm;
  border-radius: 50%;
  background: #35703f;
}
main span {
  float: right;
}
main p {
  margin: 1mm 0 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `font-size`, `line-height`, `list-style`, `border-top`, `position`, `border-left`, `content`, `left`, `top`, `border-radius`, `float`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `font-size`, `line-height`, `list-style`, `border-top`, `position`, `border-left`, `content`, `left`, `top`, `border-radius`, `float`' } } },
    { h: { en: 'Resume with a side: Zoya Ali', hi: 'Side wala resume: Zoya Ali' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`0mm\` air inside, ground \`#f9f1f8\`, letters \`#4a1942\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`74mm 1fr\`
- **\`aside\`**: \`20mm 10mm\` air inside, ground \`#a02c7c\`, letters \`#ffffff\`
- **\`aside h1\`**: no margin, letters \`28pt\` big, line height \`1.05\`
- **\`aside h2\`**: outer distance \`16mm 0 4mm\`, letters \`13pt\` big
- **\`aside ul\`**: no margin, no padding, no points
- **\`aside li\`**: \`2.5mm 0\` air inside, line above \`0.2mm solid #ffffff\`
- **\`main\`**: \`20mm 14mm\` air inside
- **\`main h2\`**: outer distance \`0 0 8mm\`, letters \`#a02c7c\`, letters \`20pt\` big
- **\`main section\`**: the reference for what lies on it, \`0 0 9mm 8mm\` air inside, line on the left \`0.6mm solid #a02c7c\`
- **\`main section::before\`**: content \`""\`, lies freely on its parent, \`-2.3mm\` from the left, \`1mm\` from the top, \`4mm\` wide, \`4mm\` high, round as a circle, ground \`#a02c7c\`
- **\`main span\`**: \`float: right\`
- **\`main p\`**: outer distance \`1mm 0 0\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`0mm\` hawa, zameen \`#f9f1f8\`, akshar \`#4a1942\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`74mm 1fr\`
- **\`aside\`**: andar \`20mm 10mm\` hawa, zameen \`#a02c7c\`, akshar \`#ffffff\`
- **\`aside h1\`**: bina margin, akshar \`28pt\` bade, line height \`1.05\`
- **\`aside h2\`**: bahar \`16mm 0 4mm\` doori, akshar \`13pt\` bade
- **\`aside ul\`**: bina margin, bina padding, bina points
- **\`aside li\`**: andar \`2.5mm 0\` hawa, upar line \`0.2mm solid #ffffff\`
- **\`main\`**: andar \`20mm 14mm\` hawa
- **\`main h2\`**: bahar \`0 0 8mm\` doori, akshar \`#a02c7c\`, akshar \`20pt\` bade
- **\`main section\`**: uske upar wali cheezon ka sandarbh, andar \`0 0 9mm 8mm\` hawa, left mein line \`0.6mm solid #a02c7c\`
- **\`main section::before\`**: content \`""\`, parent par aazaad, left se \`-2.3mm\`, upar se \`1mm\`, \`4mm\` chauda, \`4mm\` ooncha, gol, circle jaisa, zameen \`#a02c7c\`
- **\`main span\`**: \`float: right\`
- **\`main p\`**: bahar \`1mm 0 0\` doori` }, html: `<section class="sheet">
  <aside>
    <h1>Zoya Ali</h1>
    <p>Illustrator</p>
    <h2>Good at</h2>
    <ul>
      <li>Ink and pencil</li>
      <li>Book covers</li>
      <li>Deadlines, mostly</li>
    </ul>
  </aside>
  <main>
    <h2>Work</h2>
    <section>
      <b>Paper and Lead</b>
      <span>2022 to today</span>
      <p>Twelve covers, one prize.</p>
    </section>
    <section>
      <b>Drawing Room</b>
      <span>2019 to 2022</span>
      <p>Thirty children every Saturday.</p>
    </section>
  </main>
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
aside {

}
aside h1 {

}
aside h2 {

}
aside ul {

}
aside li {

}
main {

}
main h2 {

}
main section {

}
main section::before {

}
main span {

}
main p {

}`, test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 0mm;\\n  background: #f9f1f8;\\n  color: #4a1942;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 74mm 1fr;\\n}\\naside {\\n  padding: 20mm 10mm;\\n  background: #a02c7c;\\n  color: #ffffff;\\n}\\naside h1 {\\n  margin: 0;\\n  font-size: 28pt;\\n  line-height: 1.05;\\n}\\naside h2 {\\n  margin: 16mm 0 4mm;\\n  font-size: 13pt;\\n}\\naside ul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\naside li {\\n  padding: 2.5mm 0;\\n  border-top: 0.2mm solid #ffffff;\\n}\\nmain {\\n  padding: 20mm 14mm;\\n}\\nmain h2 {\\n  margin: 0 0 8mm;\\n  color: #a02c7c;\\n  font-size: 20pt;\\n}\\nmain section {\\n  position: relative;\\n  padding: 0 0 9mm 8mm;\\n  border-left: 0.6mm solid #a02c7c;\\n}\\nmain section::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: -2.3mm;\\n  top: 1mm;\\n  width: 4mm;\\n  height: 4mm;\\n  border-radius: 50%;\\n  background: #a02c7c;\\n}\\nmain span {\\n  float: right;\\n}\\nmain p {\\n  margin: 1mm 0 0;\\n}");', solution: `@page {
  size: 210mm 297mm;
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
  height: 296.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0mm;
  background: #f9f1f8;
  color: #4a1942;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 74mm 1fr;
}
aside {
  padding: 20mm 10mm;
  background: #a02c7c;
  color: #ffffff;
}
aside h1 {
  margin: 0;
  font-size: 28pt;
  line-height: 1.05;
}
aside h2 {
  margin: 16mm 0 4mm;
  font-size: 13pt;
}
aside ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
aside li {
  padding: 2.5mm 0;
  border-top: 0.2mm solid #ffffff;
}
main {
  padding: 20mm 14mm;
}
main h2 {
  margin: 0 0 8mm;
  color: #a02c7c;
  font-size: 20pt;
}
main section {
  position: relative;
  padding: 0 0 9mm 8mm;
  border-left: 0.6mm solid #a02c7c;
}
main section::before {
  content: "";
  position: absolute;
  left: -2.3mm;
  top: 1mm;
  width: 4mm;
  height: 4mm;
  border-radius: 50%;
  background: #a02c7c;
}
main span {
  float: right;
}
main p {
  margin: 1mm 0 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `font-size`, `line-height`, `list-style`, `border-top`, `position`, `border-left`, `content`, `left`, `top`, `border-radius`, `float`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `font-size`, `line-height`, `list-style`, `border-top`, `position`, `border-left`, `content`, `left`, `top`, `border-radius`, `float`' } } },
    { h: { en: 'Report cover: A quiet year with loud weeks', hi: 'Report ka cover: A quiet year with loud weeks' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`20mm\` air inside, ground \`#eef7fb\`, letters \`#0b3954\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), ground \`linear-gradient(160deg, #0c74a0 55%, #eef7fb 55.2%)\`
- **\`.sheet b\`**: letters \`#ffffff\`, letters \`14pt\` big
- **\`h1\`**: outer distance \`60mm 0 0\`, at most \`150mm\` wide, letters \`#ffffff\`, letters \`52pt\` big, line height \`1\`, distance between the letters \`-0.03em\`
- **\`.sheet p\`**: outer distance \`auto 0 0\`, letters \`16pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`20mm\` hawa, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), zameen \`linear-gradient(160deg, #0c74a0 55%, #eef7fb 55.2%)\`
- **\`.sheet b\`**: akshar \`#ffffff\`, akshar \`14pt\` bade
- **\`h1\`**: bahar \`60mm 0 0\` doori, zyada se zyada \`150mm\` chauda, akshar \`#ffffff\`, akshar \`52pt\` bade, line height \`1\`, aksharon ke beech \`-0.03em\`
- **\`.sheet p\`**: bahar \`auto 0 0\` doori, akshar \`16pt\` bade` }, html: `<section class="sheet">
  <b>Harbour Office</b>
  <h1>A quiet year with loud weeks</h1>
  <p>Annual report 2027</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 20mm;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  background: linear-gradient(160deg, #0c74a0 55%, #eef7fb 55.2%);\\n}\\n.sheet b {\\n  color: #ffffff;\\n  font-size: 14pt;\\n}\\nh1 {\\n  margin: 60mm 0 0;\\n  max-width: 150mm;\\n  color: #ffffff;\\n  font-size: 52pt;\\n  line-height: 1;\\n  letter-spacing: -0.03em;\\n}\\n.sheet p {\\n  margin: auto 0 0;\\n  font-size: 16pt;\\n}");', solution: `@page {
  size: 210mm 297mm;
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
  height: 296.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 20mm;
  background: #eef7fb;
  color: #0b3954;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  background: linear-gradient(160deg, #0c74a0 55%, #eef7fb 55.2%);
}
.sheet b {
  color: #ffffff;
  font-size: 14pt;
}
h1 {
  margin: 60mm 0 0;
  max-width: 150mm;
  color: #ffffff;
  font-size: 52pt;
  line-height: 1;
  letter-spacing: -0.03em;
}
.sheet p {
  margin: auto 0 0;
  font-size: 16pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `max-width`, `line-height`, `letter-spacing`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `max-width`, `line-height`, `letter-spacing`' } } },
    { h: { en: 'Report cover: Who reads at night?', hi: 'Report ka cover: Who reads at night?' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`20mm\` air inside, ground \`#fff0f3\`, letters \`#5a1230\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), ground \`radial-gradient(circle at 100% 0, #c92a5f 0 120mm, #fff0f3 120.3mm)\`
- **\`.sheet b\`**: letters \`#5a1230\`, letters \`14pt\` big
- **\`h1\`**: outer distance \`110mm 0 0\`, at most \`150mm\` wide, letters \`#5a1230\`, letters \`53pt\` big, line height \`1\`, distance between the letters \`-0.03em\`
- **\`.sheet p\`**: outer distance \`auto 0 0\`, letters \`16pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`20mm\` hawa, zameen \`#fff0f3\`, akshar \`#5a1230\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), zameen \`radial-gradient(circle at 100% 0, #c92a5f 0 120mm, #fff0f3 120.3mm)\`
- **\`.sheet b\`**: akshar \`#5a1230\`, akshar \`14pt\` bade
- **\`h1\`**: bahar \`110mm 0 0\` doori, zyada se zyada \`150mm\` chauda, akshar \`#5a1230\`, akshar \`53pt\` bade, line height \`1\`, aksharon ke beech \`-0.03em\`
- **\`.sheet p\`**: bahar \`auto 0 0\` doori, akshar \`16pt\` bade` }, html: `<section class="sheet">
  <b>City Library</b>
  <h1>Who reads at night?</h1>
  <p>9,100 readers, 41 questions</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 20mm;\\n  background: #fff0f3;\\n  color: #5a1230;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  background: radial-gradient(circle at 100% 0, #c92a5f 0 120mm, #fff0f3 120.3mm);\\n}\\n.sheet b {\\n  color: #5a1230;\\n  font-size: 14pt;\\n}\\nh1 {\\n  margin: 110mm 0 0;\\n  max-width: 150mm;\\n  color: #5a1230;\\n  font-size: 53pt;\\n  line-height: 1;\\n  letter-spacing: -0.03em;\\n}\\n.sheet p {\\n  margin: auto 0 0;\\n  font-size: 16pt;\\n}");', solution: `@page {
  size: 210mm 297mm;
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
  height: 296.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 20mm;
  background: #fff0f3;
  color: #5a1230;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at 100% 0, #c92a5f 0 120mm, #fff0f3 120.3mm);
}
.sheet b {
  color: #5a1230;
  font-size: 14pt;
}
h1 {
  margin: 110mm 0 0;
  max-width: 150mm;
  color: #5a1230;
  font-size: 53pt;
  line-height: 1;
  letter-spacing: -0.03em;
}
.sheet p {
  margin: auto 0 0;
  font-size: 16pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `max-width`, `line-height`, `letter-spacing`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `max-width`, `line-height`, `letter-spacing`' } } },
    { h: { en: 'Report cover: Trees that came back', hi: 'Report ka cover: Trees that came back' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`20mm\` air inside, ground \`#f1f5ee\`, letters \`#1e3a2b\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), ground \`linear-gradient(#35703f 0 0) 0 0 / 24mm 100% no-repeat, #f1f5ee\`, \`36mm\` air on the left
- **\`.sheet b\`**: letters \`#1e3a2b\`, letters \`14pt\` big
- **\`h1\`**: outer distance \`80mm 0 0\`, at most \`150mm\` wide, letters \`#35703f\`, letters \`54pt\` big, line height \`1\`, distance between the letters \`-0.03em\`
- **\`.sheet p\`**: outer distance \`auto 0 0\`, letters \`16pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`20mm\` hawa, zameen \`#f1f5ee\`, akshar \`#1e3a2b\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), zameen \`linear-gradient(#35703f 0 0) 0 0 / 24mm 100% no-repeat, #f1f5ee\`, left mein \`36mm\` hawa
- **\`.sheet b\`**: akshar \`#1e3a2b\`, akshar \`14pt\` bade
- **\`h1\`**: bahar \`80mm 0 0\` doori, zyada se zyada \`150mm\` chauda, akshar \`#35703f\`, akshar \`54pt\` bade, line height \`1\`, aksharon ke beech \`-0.03em\`
- **\`.sheet p\`**: bahar \`auto 0 0\` doori, akshar \`16pt\` bade` }, html: `<section class="sheet">
  <b>Field Notes</b>
  <h1>Trees that came back</h1>
  <p>Twelve years in one valley</p>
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
.sheet b {

}
h1 {

}
.sheet p {

}`, test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 20mm;\\n  background: #f1f5ee;\\n  color: #1e3a2b;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  background: linear-gradient(#35703f 0 0) 0 0 / 24mm 100% no-repeat, #f1f5ee;\\n  padding-left: 36mm;\\n}\\n.sheet b {\\n  color: #1e3a2b;\\n  font-size: 14pt;\\n}\\nh1 {\\n  margin: 80mm 0 0;\\n  max-width: 150mm;\\n  color: #35703f;\\n  font-size: 54pt;\\n  line-height: 1;\\n  letter-spacing: -0.03em;\\n}\\n.sheet p {\\n  margin: auto 0 0;\\n  font-size: 16pt;\\n}");', solution: `@page {
  size: 210mm 297mm;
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
  height: 296.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 20mm;
  background: #f1f5ee;
  color: #1e3a2b;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  background: linear-gradient(#35703f 0 0) 0 0 / 24mm 100% no-repeat, #f1f5ee;
  padding-left: 36mm;
}
.sheet b {
  color: #1e3a2b;
  font-size: 14pt;
}
h1 {
  margin: 80mm 0 0;
  max-width: 150mm;
  color: #35703f;
  font-size: 54pt;
  line-height: 1;
  letter-spacing: -0.03em;
}
.sheet p {
  margin: auto 0 0;
  font-size: 16pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `padding-left`, `font-size`, `max-width`, `line-height`, `letter-spacing`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `padding-left`, `font-size`, `max-width`, `line-height`, `letter-spacing`' } } },
    { h: { en: 'Report cover: Fewer meetings', hi: 'Report ka cover: Fewer meetings' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`20mm\` air inside, ground \`#f3f5f7\`, letters \`#1f2a36\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), ground \`repeating-linear-gradient(90deg, #dbe3ea 0 3mm, #f3f5f7 3mm 12mm)\`
- **\`.sheet b\`**: letters \`#3f6483\`, letters \`14pt\` big
- **\`h1\`**: outer distance \`90mm 0 0\`, at most \`150mm\` wide, letters \`#1f2a36\`, letters \`55pt\` big, line height \`1\`, distance between the letters \`-0.03em\`
- **\`.sheet p\`**: outer distance \`auto 0 0\`, letters \`16pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`20mm\` hawa, zameen \`#f3f5f7\`, akshar \`#1f2a36\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), zameen \`repeating-linear-gradient(90deg, #dbe3ea 0 3mm, #f3f5f7 3mm 12mm)\`
- **\`.sheet b\`**: akshar \`#3f6483\`, akshar \`14pt\` bade
- **\`h1\`**: bahar \`90mm 0 0\` doori, zyada se zyada \`150mm\` chauda, akshar \`#1f2a36\`, akshar \`55pt\` bade, line height \`1\`, aksharon ke beech \`-0.03em\`
- **\`.sheet p\`**: bahar \`auto 0 0\` doori, akshar \`16pt\` bade` }, html: `<section class="sheet">
  <b>Quiet Desk</b>
  <h1>Fewer meetings</h1>
  <p>What happened when we stopped</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 20mm;\\n  background: #f3f5f7;\\n  color: #1f2a36;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  background: repeating-linear-gradient(90deg, #dbe3ea 0 3mm, #f3f5f7 3mm 12mm);\\n}\\n.sheet b {\\n  color: #3f6483;\\n  font-size: 14pt;\\n}\\nh1 {\\n  margin: 90mm 0 0;\\n  max-width: 150mm;\\n  color: #1f2a36;\\n  font-size: 55pt;\\n  line-height: 1;\\n  letter-spacing: -0.03em;\\n}\\n.sheet p {\\n  margin: auto 0 0;\\n  font-size: 16pt;\\n}");', solution: `@page {
  size: 210mm 297mm;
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
  height: 296.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 20mm;
  background: #f3f5f7;
  color: #1f2a36;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  background: repeating-linear-gradient(90deg, #dbe3ea 0 3mm, #f3f5f7 3mm 12mm);
}
.sheet b {
  color: #3f6483;
  font-size: 14pt;
}
h1 {
  margin: 90mm 0 0;
  max-width: 150mm;
  color: #1f2a36;
  font-size: 55pt;
  line-height: 1;
  letter-spacing: -0.03em;
}
.sheet p {
  margin: auto 0 0;
  font-size: 16pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `max-width`, `line-height`, `letter-spacing`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `max-width`, `line-height`, `letter-spacing`' } } },
    { h: { en: 'Business card: Zoya Ali', hi: 'Business card: Zoya Ali' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`90mm 55mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`90mm\` wide, \`54.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#ffffff\`, letters \`#111111\`, font \`9pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, the content spread from top to bottom, line below \`3mm solid #d7261b\`
- **\`h1, .sheet p\`**: no margin
- **\`h1\`**: letters \`16pt\` big, line height \`1.1\`
- **\`.sheet p\`**: letters \`#d7261b\`, weight \`600\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`90mm 55mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`90mm\` chauda, \`54.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#ffffff\`, akshar \`#111111\`, font \`9pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, content upar se neeche tak phaila, neeche line \`3mm solid #d7261b\`
- **\`h1, .sheet p\`**: bina margin
- **\`h1\`**: akshar \`16pt\` bade, line height \`1.1\`
- **\`.sheet p\`**: akshar \`#d7261b\`, motai \`600\`` }, html: `<section class="sheet">
  <h1>Zoya Ali</h1>
  <p>Illustrator</p>
  <small>zoya@example.com</small>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 90mm 55mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.9;\\n  }\\n}\\n.sheet {\\n  width: 90mm;\\n  height: 54.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #ffffff;\\n  color: #111111;\\n  font: 9pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  align-content: space-between;\\n  border-bottom: 3mm solid #d7261b;\\n}\\nh1, .sheet p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 16pt;\\n  line-height: 1.1;\\n}\\n.sheet p {\\n  color: #d7261b;\\n  font-weight: 600;\\n}");', solution: `@page {
  size: 90mm 55mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.9;
  }
}
.sheet {
  width: 90mm;
  height: 54.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 7mm;
  background: #ffffff;
  color: #111111;
  font: 9pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  align-content: space-between;
  border-bottom: 3mm solid #d7261b;
}
h1, .sheet p {
  margin: 0;
}
h1 {
  font-size: 16pt;
  line-height: 1.1;
}
.sheet p {
  color: #d7261b;
  font-weight: 600;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `border-bottom`, `font-size`, `line-height`, `font-weight`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `border-bottom`, `font-size`, `line-height`, `font-weight`' } } },
    { h: { en: 'Business card: Omar Khan', hi: 'Business card: Omar Khan' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`90mm 55mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`90mm\` wide, \`54.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#f5f3ff\`, letters \`#2e2466\`, font \`9pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, the content at the bottom, ground \`linear-gradient(135deg, #dfd8ff, #f5f3ff 60%)\`
- **\`h1, .sheet p\`**: no margin
- **\`h1\`**: letters \`20pt\` big, weight \`300\`, line height \`1.1\`
- **\`.sheet p\`**: \`auto\` distance below, letters \`#5f3fe0\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`90mm 55mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`90mm\` chauda, \`54.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#f5f3ff\`, akshar \`#2e2466\`, font \`9pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, content neeche, zameen \`linear-gradient(135deg, #dfd8ff, #f5f3ff 60%)\`
- **\`h1, .sheet p\`**: bina margin
- **\`h1\`**: akshar \`20pt\` bade, motai \`300\`, line height \`1.1\`
- **\`.sheet p\`**: neeche \`auto\` doori, akshar \`#5f3fe0\`` }, html: `<section class="sheet">
  <h1>Omar Khan</h1>
  <p>Small tools for small shops</p>
  <small>omar@example.com</small>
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
h1, .sheet p {

}
h1 {

}
.sheet p {

}`, test: 'return sheet("@page {\\n  size: 90mm 55mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.9;\\n  }\\n}\\n.sheet {\\n  width: 90mm;\\n  height: 54.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #f5f3ff;\\n  color: #2e2466;\\n  font: 9pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  align-content: end;\\n  background: linear-gradient(135deg, #dfd8ff, #f5f3ff 60%);\\n}\\nh1, .sheet p {\\n  margin: 0;\\n}\\nh1 {\\n  font-size: 20pt;\\n  font-weight: 300;\\n  line-height: 1.1;\\n}\\n.sheet p {\\n  margin-bottom: auto;\\n  color: #5f3fe0;\\n}");', solution: `@page {
  size: 90mm 55mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.9;
  }
}
.sheet {
  width: 90mm;
  height: 54.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 7mm;
  background: #f5f3ff;
  color: #2e2466;
  font: 9pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  align-content: end;
  background: linear-gradient(135deg, #dfd8ff, #f5f3ff 60%);
}
h1, .sheet p {
  margin: 0;
}
h1 {
  font-size: 20pt;
  font-weight: 300;
  line-height: 1.1;
}
.sheet p {
  margin-bottom: auto;
  color: #5f3fe0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `font-size`, `font-weight`, `line-height`, `margin-bottom`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `font-size`, `font-weight`, `line-height`, `margin-bottom`' } } },
    { h: { en: 'Business card: Ira Sen', hi: 'Business card: Ira Sen' } },
    { result: 10 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`90mm 55mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`90mm\` wide, \`54.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#0f1a2b\`, letters \`#f3ead7\`, font \`9pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, the whole content in the middle, both ways, text in the middle, border \`1mm solid #d1ab5e\`
- **\`h1, .sheet p\`**: no margin
- **\`h1\`**: letters \`#d1ab5e\`, font \`italic 18pt/1.2 Georgia, serif\`
- **\`.sheet small\`**: \`3mm\` distance above, letters \`7pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`90mm 55mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`90mm\` chauda, \`54.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#0f1a2b\`, akshar \`#f3ead7\`, font \`9pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, poora content beech mein, dono taraf se, text beech mein, border \`1mm solid #d1ab5e\`
- **\`h1, .sheet p\`**: bina margin
- **\`h1\`**: akshar \`#d1ab5e\`, font \`italic 18pt/1.2 Georgia, serif\`
- **\`.sheet small\`**: upar \`3mm\` doori, akshar \`7pt\` bade` }, html: `<section class="sheet">
  <h1>Ira Sen</h1>
  <p>Pilot, photos of the night</p>
  <small>ira@example.com</small>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 90mm 55mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.9;\\n  }\\n}\\n.sheet {\\n  width: 90mm;\\n  height: 54.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #0f1a2b;\\n  color: #f3ead7;\\n  font: 9pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  place-content: center;\\n  text-align: center;\\n  border: 1mm solid #d1ab5e;\\n}\\nh1, .sheet p {\\n  margin: 0;\\n}\\nh1 {\\n  color: #d1ab5e;\\n  font: italic 18pt/1.2 Georgia, serif;\\n}\\n.sheet small {\\n  margin-top: 3mm;\\n  font-size: 7pt;\\n}");', solution: `@page {
  size: 90mm 55mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.9;
  }
}
.sheet {
  width: 90mm;
  height: 54.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 7mm;
  background: #0f1a2b;
  color: #f3ead7;
  font: 9pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  place-content: center;
  text-align: center;
  border: 1mm solid #d1ab5e;
}
h1, .sheet p {
  margin: 0;
}
h1 {
  color: #d1ab5e;
  font: italic 18pt/1.2 Georgia, serif;
}
.sheet small {
  margin-top: 3mm;
  font-size: 7pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `place-content`, `text-align`, `border`, `margin-top`, `font-size`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `place-content`, `text-align`, `border`, `margin-top`, `font-size`' } } },
    { h: { en: 'Business card: Kabir Sen', hi: 'Business card: Kabir Sen' } },
    { result: 11 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`90mm 55mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`90mm\` wide, \`54.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#fff8df\`, letters \`#3a3000\`, font \`9pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`1fr auto\`, all stand at the bottom, line on the left \`14mm solid #e0a400\`
- **\`h1, .sheet p\`**: from the first to the last column, no margin
- **\`h1\`**: \`align-self: start\`, letters \`17pt\` big, weight \`900\`, line height \`1\`
- **\`.sheet small\`**: letters \`8pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`90mm 55mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`90mm\` chauda, \`54.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#fff8df\`, akshar \`#3a3000\`, font \`9pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`1fr auto\`, sab neeche khade, left mein line \`14mm solid #e0a400\`
- **\`h1, .sheet p\`**: pehle se aakhri column tak, bina margin
- **\`h1\`**: \`align-self: start\`, akshar \`17pt\` bade, motai \`900\`, line height \`1\`
- **\`.sheet small\`**: akshar \`8pt\` bade` }, html: `<section class="sheet">
  <h1>Kabir Sen</h1>
  <p>Mountain guide</p>
  <small>Ask for the easy way</small>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 90mm 55mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.9;\\n  }\\n}\\n.sheet {\\n  width: 90mm;\\n  height: 54.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #fff8df;\\n  color: #3a3000;\\n  font: 9pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 1fr auto;\\n  align-items: end;\\n  border-left: 14mm solid #e0a400;\\n}\\nh1, .sheet p {\\n  grid-column: 1 / -1;\\n  margin: 0;\\n}\\nh1 {\\n  align-self: start;\\n  font-size: 17pt;\\n  font-weight: 900;\\n  line-height: 1;\\n}\\n.sheet small {\\n  font-size: 8pt;\\n}");', solution: `@page {
  size: 90mm 55mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.9;
  }
}
.sheet {
  width: 90mm;
  height: 54.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 7mm;
  background: #fff8df;
  color: #3a3000;
  font: 9pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: end;
  border-left: 14mm solid #e0a400;
}
h1, .sheet p {
  grid-column: 1 / -1;
  margin: 0;
}
h1 {
  align-self: start;
  font-size: 17pt;
  font-weight: 900;
  line-height: 1;
}
.sheet small {
  font-size: 8pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `align-items`, `border-left`, `grid-column`, `align-self`, `font-size`, `font-weight`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `align-items`, `border-left`, `grid-column`, `align-self`, `font-size`, `font-weight`, `line-height`' } } },
  ],
};
