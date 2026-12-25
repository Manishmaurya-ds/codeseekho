export default {
  id: 'css-pdf-honour',
  title: { en: 'PDFs: certificates, bills, letters', hi: 'PDF: certificate, bill, letter' },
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
    { h: { en: 'Certificate: Asha Verma', hi: 'Certificate: Asha Verma' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`16mm\` air inside, ground \`#0f1a2b\`, letters \`#f3ead7\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.in\`**: a grid, the content in the middle from top to bottom, middle from left to right, \`100%\` high, padding and border count into the width, \`14mm\` air inside, border \`2mm double #d1ab5e\`, text in the middle
- **\`.in p\`**: no margin, letters \`16pt\` big
- **\`h1\`**: outer distance \`8mm 0\`, letters \`#d1ab5e\`, letters \`54pt\` big, weight \`400\`, italic, line height \`1.05\`
- **\`footer\`**: its children side by side, the first at the very left, the last at the very right, \`100%\` wide, \`20mm\` distance above
- **\`footer span\`**: \`2mm 12mm\` air inside, line above \`0.3mm solid #f3ead7\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`16mm\` hawa, zameen \`#0f1a2b\`, akshar \`#f3ead7\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.in\`**: ek grid, content upar-neeche se beech mein, left-right se beech mein, \`100%\` ooncha, padding aur border chaudai mein gine, andar \`14mm\` hawa, border \`2mm double #d1ab5e\`, text beech mein
- **\`.in p\`**: bina margin, akshar \`16pt\` bade
- **\`h1\`**: bahar \`8mm 0\` doori, akshar \`#d1ab5e\`, akshar \`54pt\` bade, motai \`400\`, tirchhe akshar, line height \`1.05\`
- **\`footer\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, \`100%\` chauda, upar \`20mm\` doori
- **\`footer span\`**: andar \`2mm 12mm\` hawa, upar line \`0.3mm solid #f3ead7\`` }, html: `<section class="sheet">
  <div class="in">
    <p>This paper says that</p>
    <h1>Asha Verma</h1>
    <p>swam one kilometre without complaining</p>
    <footer>
      <span>The trainer</span>
      <span>9 May 2027</span>
    </footer>
  </div>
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
.in {

}
.in p {

}
h1 {

}
footer {

}
footer span {

}`, test: 'return sheet("@page {\\n  size: 297mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 16mm;\\n  background: #0f1a2b;\\n  color: #f3ead7;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.in {\\n  display: grid;\\n  align-content: center;\\n  justify-items: center;\\n  height: 100%;\\n  box-sizing: border-box;\\n  padding: 14mm;\\n  border: 2mm double #d1ab5e;\\n  text-align: center;\\n}\\n.in p {\\n  margin: 0;\\n  font-size: 16pt;\\n}\\nh1 {\\n  margin: 8mm 0;\\n  color: #d1ab5e;\\n  font-size: 54pt;\\n  font-weight: 400;\\n  font-style: italic;\\n  line-height: 1.05;\\n}\\nfooter {\\n  display: flex;\\n  justify-content: space-between;\\n  width: 100%;\\n  margin-top: 20mm;\\n}\\nfooter span {\\n  padding: 2mm 12mm;\\n  border-top: 0.3mm solid #f3ead7;\\n}");', solution: `@page {
  size: 297mm 210mm;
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
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 16mm;
  background: #0f1a2b;
  color: #f3ead7;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.in {
  display: grid;
  align-content: center;
  justify-items: center;
  height: 100%;
  box-sizing: border-box;
  padding: 14mm;
  border: 2mm double #d1ab5e;
  text-align: center;
}
.in p {
  margin: 0;
  font-size: 16pt;
}
h1 {
  margin: 8mm 0;
  color: #d1ab5e;
  font-size: 54pt;
  font-weight: 400;
  font-style: italic;
  line-height: 1.05;
}
footer {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 20mm;
}
footer span {
  padding: 2mm 12mm;
  border-top: 0.3mm solid #f3ead7;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `justify-items`, `border`, `text-align`, `font-size`, `font-weight`, `font-style`, `line-height`, `justify-content`, `margin-top`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `justify-items`, `border`, `text-align`, `font-size`, `font-weight`, `font-style`, `line-height`, `justify-content`, `margin-top`, `border-top`' } } },
    { h: { en: 'Certificate: Omar Khan', hi: 'Certificate: Omar Khan' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`16mm\` air inside, ground \`#fffdf6\`, letters \`#2b2620\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.in\`**: a grid, the content in the middle from top to bottom, middle from left to right, \`100%\` high, padding and border count into the width, \`14mm\` air inside, border \`1mm solid #8f6b20\`, text in the middle
- **\`.in p\`**: no margin, letters \`16pt\` big
- **\`h1\`**: outer distance \`8mm 0\`, letters \`#8f6b20\`, letters \`56pt\` big, weight \`400\`, italic, line height \`1.05\`
- **\`footer\`**: its children side by side, the first at the very left, the last at the very right, \`100%\` wide, \`21mm\` distance above
- **\`footer span\`**: \`2mm 12mm\` air inside, line above \`0.3mm solid #2b2620\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`16mm\` hawa, zameen \`#fffdf6\`, akshar \`#2b2620\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.in\`**: ek grid, content upar-neeche se beech mein, left-right se beech mein, \`100%\` ooncha, padding aur border chaudai mein gine, andar \`14mm\` hawa, border \`1mm solid #8f6b20\`, text beech mein
- **\`.in p\`**: bina margin, akshar \`16pt\` bade
- **\`h1\`**: bahar \`8mm 0\` doori, akshar \`#8f6b20\`, akshar \`56pt\` bade, motai \`400\`, tirchhe akshar, line height \`1.05\`
- **\`footer\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, \`100%\` chauda, upar \`21mm\` doori
- **\`footer span\`**: andar \`2mm 12mm\` hawa, upar line \`0.3mm solid #2b2620\`` }, html: `<section class="sheet">
  <div class="in">
    <p>This paper says that</p>
    <h1>Omar Khan</h1>
    <p>read forty-one books in one year, two of them twice</p>
    <footer>
      <span>The library</span>
      <span>9 May 2027</span>
    </footer>
  </div>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 297mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 16mm;\\n  background: #fffdf6;\\n  color: #2b2620;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.in {\\n  display: grid;\\n  align-content: center;\\n  justify-items: center;\\n  height: 100%;\\n  box-sizing: border-box;\\n  padding: 14mm;\\n  border: 1mm solid #8f6b20;\\n  text-align: center;\\n}\\n.in p {\\n  margin: 0;\\n  font-size: 16pt;\\n}\\nh1 {\\n  margin: 8mm 0;\\n  color: #8f6b20;\\n  font-size: 56pt;\\n  font-weight: 400;\\n  font-style: italic;\\n  line-height: 1.05;\\n}\\nfooter {\\n  display: flex;\\n  justify-content: space-between;\\n  width: 100%;\\n  margin-top: 21mm;\\n}\\nfooter span {\\n  padding: 2mm 12mm;\\n  border-top: 0.3mm solid #2b2620;\\n}");', solution: `@page {
  size: 297mm 210mm;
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
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 16mm;
  background: #fffdf6;
  color: #2b2620;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.in {
  display: grid;
  align-content: center;
  justify-items: center;
  height: 100%;
  box-sizing: border-box;
  padding: 14mm;
  border: 1mm solid #8f6b20;
  text-align: center;
}
.in p {
  margin: 0;
  font-size: 16pt;
}
h1 {
  margin: 8mm 0;
  color: #8f6b20;
  font-size: 56pt;
  font-weight: 400;
  font-style: italic;
  line-height: 1.05;
}
footer {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 21mm;
}
footer span {
  padding: 2mm 12mm;
  border-top: 0.3mm solid #2b2620;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `justify-items`, `border`, `text-align`, `font-size`, `font-weight`, `font-style`, `line-height`, `justify-content`, `margin-top`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `justify-items`, `border`, `text-align`, `font-size`, `font-weight`, `font-style`, `line-height`, `justify-content`, `margin-top`, `border-top`' } } },
    { h: { en: 'Certificate: Class 7 B', hi: 'Certificate: Class 7 B' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`16mm\` air inside, ground \`#f5f3ff\`, letters \`#2e2466\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.in\`**: a grid, the content in the middle from top to bottom, middle from left to right, \`100%\` high, padding and border count into the width, \`14mm\` air inside, border \`3mm double #5f3fe0\`, text in the middle
- **\`.in p\`**: no margin, letters \`16pt\` big
- **\`h1\`**: outer distance \`8mm 0\`, letters \`#5f3fe0\`, letters \`58pt\` big, weight \`400\`, italic, line height \`1.05\`
- **\`footer\`**: its children side by side, the first at the very left, the last at the very right, \`100%\` wide, \`22mm\` distance above
- **\`footer span\`**: \`2mm 12mm\` air inside, line above \`0.3mm solid #2e2466\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`16mm\` hawa, zameen \`#f5f3ff\`, akshar \`#2e2466\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.in\`**: ek grid, content upar-neeche se beech mein, left-right se beech mein, \`100%\` ooncha, padding aur border chaudai mein gine, andar \`14mm\` hawa, border \`3mm double #5f3fe0\`, text beech mein
- **\`.in p\`**: bina margin, akshar \`16pt\` bade
- **\`h1\`**: bahar \`8mm 0\` doori, akshar \`#5f3fe0\`, akshar \`58pt\` bade, motai \`400\`, tirchhe akshar, line height \`1.05\`
- **\`footer\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, \`100%\` chauda, upar \`22mm\` doori
- **\`footer span\`**: andar \`2mm 12mm\` hawa, upar line \`0.3mm solid #2e2466\`` }, html: `<section class="sheet">
  <div class="in">
    <p>This paper says that</p>
    <h1>Class 7 B</h1>
    <p>kept a garden alive through the whole summer</p>
    <footer>
      <span>The headmistress</span>
      <span>9 May 2027</span>
    </footer>
  </div>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 297mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 16mm;\\n  background: #f5f3ff;\\n  color: #2e2466;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.in {\\n  display: grid;\\n  align-content: center;\\n  justify-items: center;\\n  height: 100%;\\n  box-sizing: border-box;\\n  padding: 14mm;\\n  border: 3mm double #5f3fe0;\\n  text-align: center;\\n}\\n.in p {\\n  margin: 0;\\n  font-size: 16pt;\\n}\\nh1 {\\n  margin: 8mm 0;\\n  color: #5f3fe0;\\n  font-size: 58pt;\\n  font-weight: 400;\\n  font-style: italic;\\n  line-height: 1.05;\\n}\\nfooter {\\n  display: flex;\\n  justify-content: space-between;\\n  width: 100%;\\n  margin-top: 22mm;\\n}\\nfooter span {\\n  padding: 2mm 12mm;\\n  border-top: 0.3mm solid #2e2466;\\n}");', solution: `@page {
  size: 297mm 210mm;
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
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 16mm;
  background: #f5f3ff;
  color: #2e2466;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.in {
  display: grid;
  align-content: center;
  justify-items: center;
  height: 100%;
  box-sizing: border-box;
  padding: 14mm;
  border: 3mm double #5f3fe0;
  text-align: center;
}
.in p {
  margin: 0;
  font-size: 16pt;
}
h1 {
  margin: 8mm 0;
  color: #5f3fe0;
  font-size: 58pt;
  font-weight: 400;
  font-style: italic;
  line-height: 1.05;
}
footer {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 22mm;
}
footer span {
  padding: 2mm 12mm;
  border-top: 0.3mm solid #2e2466;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `justify-items`, `border`, `text-align`, `font-size`, `font-weight`, `font-style`, `line-height`, `justify-content`, `margin-top`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `justify-items`, `border`, `text-align`, `font-size`, `font-weight`, `font-style`, `line-height`, `justify-content`, `margin-top`, `border-top`' } } },
    { h: { en: 'Certificate: Leela Nair', hi: 'Certificate: Leela Nair' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`297mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`16mm\` air inside, ground \`#effaf5\`, letters \`#12403a\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.in\`**: a grid, the content in the middle from top to bottom, middle from left to right, \`100%\` high, padding and border count into the width, \`14mm\` air inside, border \`1mm dashed #0f7f66\`, text in the middle
- **\`.in p\`**: no margin, letters \`16pt\` big
- **\`h1\`**: outer distance \`8mm 0\`, letters \`#0f7f66\`, letters \`60pt\` big, weight \`400\`, italic, line height \`1.05\`
- **\`footer\`**: its children side by side, the first at the very left, the last at the very right, \`100%\` wide, \`23mm\` distance above
- **\`footer span\`**: \`2mm 12mm\` air inside, line above \`0.3mm solid #12403a\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`297mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: \`297mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`16mm\` hawa, zameen \`#effaf5\`, akshar \`#12403a\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.in\`**: ek grid, content upar-neeche se beech mein, left-right se beech mein, \`100%\` ooncha, padding aur border chaudai mein gine, andar \`14mm\` hawa, border \`1mm dashed #0f7f66\`, text beech mein
- **\`.in p\`**: bina margin, akshar \`16pt\` bade
- **\`h1\`**: bahar \`8mm 0\` doori, akshar \`#0f7f66\`, akshar \`60pt\` bade, motai \`400\`, tirchhe akshar, line height \`1.05\`
- **\`footer\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, \`100%\` chauda, upar \`23mm\` doori
- **\`footer span\`**: andar \`2mm 12mm\` hawa, upar line \`0.3mm solid #12403a\`` }, html: `<section class="sheet">
  <div class="in">
    <p>This paper says that</p>
    <h1>Leela Nair</h1>
    <p>cooked for ninety people and sat down last</p>
    <footer>
      <span>The village</span>
      <span>9 May 2027</span>
    </footer>
  </div>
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
.in {

}
.in p {

}
h1 {

}
footer {

}
footer span {

}`, test: 'return sheet("@page {\\n  size: 297mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 16mm;\\n  background: #effaf5;\\n  color: #12403a;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.in {\\n  display: grid;\\n  align-content: center;\\n  justify-items: center;\\n  height: 100%;\\n  box-sizing: border-box;\\n  padding: 14mm;\\n  border: 1mm dashed #0f7f66;\\n  text-align: center;\\n}\\n.in p {\\n  margin: 0;\\n  font-size: 16pt;\\n}\\nh1 {\\n  margin: 8mm 0;\\n  color: #0f7f66;\\n  font-size: 60pt;\\n  font-weight: 400;\\n  font-style: italic;\\n  line-height: 1.05;\\n}\\nfooter {\\n  display: flex;\\n  justify-content: space-between;\\n  width: 100%;\\n  margin-top: 23mm;\\n}\\nfooter span {\\n  padding: 2mm 12mm;\\n  border-top: 0.3mm solid #12403a;\\n}");', solution: `@page {
  size: 297mm 210mm;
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
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 16mm;
  background: #effaf5;
  color: #12403a;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.in {
  display: grid;
  align-content: center;
  justify-items: center;
  height: 100%;
  box-sizing: border-box;
  padding: 14mm;
  border: 1mm dashed #0f7f66;
  text-align: center;
}
.in p {
  margin: 0;
  font-size: 16pt;
}
h1 {
  margin: 8mm 0;
  color: #0f7f66;
  font-size: 60pt;
  font-weight: 400;
  font-style: italic;
  line-height: 1.05;
}
footer {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 23mm;
}
footer span {
  padding: 2mm 12mm;
  border-top: 0.3mm solid #12403a;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `justify-items`, `border`, `text-align`, `font-size`, `font-weight`, `font-style`, `line-height`, `justify-content`, `margin-top`, `border-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `justify-items`, `border`, `text-align`, `font-size`, `font-weight`, `font-style`, `line-height`, `justify-content`, `margin-top`, `border-top`' } } },
    { h: { en: 'Invoice: Kiln Street', hi: 'Bill: Kiln Street' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#fff1e8\`, letters \`#5b2e20\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), line above \`8mm solid #d4501f\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, all letters on one line (baseline)
- **\`h1\`**: no margin, letters \`26pt\` big
- **\`.to\`**: outer distance \`16mm 0 10mm\`, letters \`14pt\` big
- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`3.5mm 2mm\` air inside, line below \`0.3mm solid #ffdcc8\`, text on the left
- **\`th\`**: letters \`#d4501f\`
- **\`th:nth-child(n + 2), td:nth-child(n + 2)\`**: text on the right, all digits equally wide
- **\`.sum\`**: its children side by side, the first at the very left, the last at the very right, outer distance \`10mm 0\`, \`6mm\` air inside, ground \`#d4501f\`, letters \`#ffffff\`, letters \`18pt\` big
- **\`footer\`**: pushed to the bottom (automatic margin)`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#fff1e8\`, akshar \`#5b2e20\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), upar line \`8mm solid #d4501f\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, saare akshar ek line par (baseline)
- **\`h1\`**: bina margin, akshar \`26pt\` bade
- **\`.to\`**: bahar \`16mm 0 10mm\` doori, akshar \`14pt\` bade
- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`3.5mm 2mm\` hawa, neeche line \`0.3mm solid #ffdcc8\`, text left mein
- **\`th\`**: akshar \`#d4501f\`
- **\`th:nth-child(n + 2), td:nth-child(n + 2)\`**: text right mein, saare digit barabar chaude
- **\`.sum\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, bahar \`10mm 0\` doori, andar \`6mm\` hawa, zameen \`#d4501f\`, akshar \`#ffffff\`, akshar \`18pt\` bade
- **\`footer\`**: neeche dhakela (automatic margin)` }, html: `<section class="sheet">
  <header>
    <h1>Kiln Street</h1>
    <p>No. 118</p>
  </header>
  <p class="to">For Hotel Tidewater</p>
  <table>
    <tr>
      <th>What</th>
      <th>Pieces</th>
      <th>Sum</th>
    </tr>
    <tr>
      <td>Morning cups</td>
      <td>40</td>
      <td>₹14,000</td>
    </tr>
    <tr>
      <td>Water jugs</td>
      <td>6</td>
      <td>₹5,400</td>
    </tr>
  </table>
  <p class="sum">
    <span>Please pay</span>
    <b>₹19,400</b>
  </p>
  <footer>Within fourteen days, with a thank you.</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #fff1e8;\\n  color: #5b2e20;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  border-top: 8mm solid #d4501f;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: baseline;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 26pt;\\n}\\n.to {\\n  margin: 16mm 0 10mm;\\n  font-size: 14pt;\\n}\\ntable {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 3.5mm 2mm;\\n  border-bottom: 0.3mm solid #ffdcc8;\\n  text-align: left;\\n}\\nth {\\n  color: #d4501f;\\n}\\nth:nth-child(n + 2), td:nth-child(n + 2) {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\n.sum {\\n  display: flex;\\n  justify-content: space-between;\\n  margin: 10mm 0;\\n  padding: 6mm;\\n  background: #d4501f;\\n  color: #ffffff;\\n  font-size: 18pt;\\n}\\nfooter {\\n  margin-top: auto;\\n}");', solution: `@page {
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
  padding: 18mm;
  background: #fff1e8;
  color: #5b2e20;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  border-top: 8mm solid #d4501f;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
h1 {
  margin: 0;
  font-size: 26pt;
}
.to {
  margin: 16mm 0 10mm;
  font-size: 14pt;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 3.5mm 2mm;
  border-bottom: 0.3mm solid #ffdcc8;
  text-align: left;
}
th {
  color: #d4501f;
}
th:nth-child(n + 2), td:nth-child(n + 2) {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.sum {
  display: flex;
  justify-content: space-between;
  margin: 10mm 0;
  padding: 6mm;
  background: #d4501f;
  color: #ffffff;
  font-size: 18pt;
}
footer {
  margin-top: auto;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `border-top`, `justify-content`, `align-items`, `font-size`, `border-collapse`, `border-bottom`, `text-align`, `font-variant-numeric`, `margin-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `border-top`, `justify-content`, `align-items`, `font-size`, `border-collapse`, `border-bottom`, `text-align`, `font-variant-numeric`, `margin-top`' } } },
    { h: { en: 'Invoice: Volt Repairs', hi: 'Bill: Volt Repairs' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#f3f5f7\`, letters \`#1f2a36\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), line above \`10mm solid #3f6483\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, all letters on one line (baseline)
- **\`h1\`**: no margin, letters \`27pt\` big
- **\`.to\`**: outer distance \`16mm 0 10mm\`, letters \`14pt\` big
- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`3.5mm 2mm\` air inside, line below \`0.3mm solid #dbe3ea\`, text on the left
- **\`th\`**: letters \`#3f6483\`
- **\`th:nth-child(n + 2), td:nth-child(n + 2)\`**: text on the right, all digits equally wide
- **\`.sum\`**: its children side by side, the first at the very left, the last at the very right, outer distance \`10mm 0\`, \`6mm\` air inside, ground \`#3f6483\`, letters \`#ffffff\`, letters \`18pt\` big
- **\`footer\`**: pushed to the bottom (automatic margin)`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#f3f5f7\`, akshar \`#1f2a36\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), upar line \`10mm solid #3f6483\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, saare akshar ek line par (baseline)
- **\`h1\`**: bina margin, akshar \`27pt\` bade
- **\`.to\`**: bahar \`16mm 0 10mm\` doori, akshar \`14pt\` bade
- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`3.5mm 2mm\` hawa, neeche line \`0.3mm solid #dbe3ea\`, text left mein
- **\`th\`**: akshar \`#3f6483\`
- **\`th:nth-child(n + 2), td:nth-child(n + 2)\`**: text right mein, saare digit barabar chaude
- **\`.sum\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, bahar \`10mm 0\` doori, andar \`6mm\` hawa, zameen \`#3f6483\`, akshar \`#ffffff\`, akshar \`18pt\` bade
- **\`footer\`**: neeche dhakela (automatic margin)` }, html: `<section class="sheet">
  <header>
    <h1>Volt Repairs</h1>
    <p>No. 77</p>
  </header>
  <p class="to">For the Red Room</p>
  <table>
    <tr>
      <th>What</th>
      <th>Pieces</th>
      <th>Sum</th>
    </tr>
    <tr>
      <td>Lamps fixed</td>
      <td>14</td>
      <td>₹3,500</td>
    </tr>
    <tr>
      <td>New cable</td>
      <td>60 m</td>
      <td>₹2,700</td>
    </tr>
    <tr>
      <td>Night hours</td>
      <td>3</td>
      <td>₹1,800</td>
    </tr>
  </table>
  <p class="sum">
    <span>Please pay</span>
    <b>₹8,000</b>
  </p>
  <footer>Within fourteen days, with a thank you.</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #f3f5f7;\\n  color: #1f2a36;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  border-top: 10mm solid #3f6483;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: baseline;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 27pt;\\n}\\n.to {\\n  margin: 16mm 0 10mm;\\n  font-size: 14pt;\\n}\\ntable {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 3.5mm 2mm;\\n  border-bottom: 0.3mm solid #dbe3ea;\\n  text-align: left;\\n}\\nth {\\n  color: #3f6483;\\n}\\nth:nth-child(n + 2), td:nth-child(n + 2) {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\n.sum {\\n  display: flex;\\n  justify-content: space-between;\\n  margin: 10mm 0;\\n  padding: 6mm;\\n  background: #3f6483;\\n  color: #ffffff;\\n  font-size: 18pt;\\n}\\nfooter {\\n  margin-top: auto;\\n}");', solution: `@page {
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
  padding: 18mm;
  background: #f3f5f7;
  color: #1f2a36;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  border-top: 10mm solid #3f6483;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
h1 {
  margin: 0;
  font-size: 27pt;
}
.to {
  margin: 16mm 0 10mm;
  font-size: 14pt;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 3.5mm 2mm;
  border-bottom: 0.3mm solid #dbe3ea;
  text-align: left;
}
th {
  color: #3f6483;
}
th:nth-child(n + 2), td:nth-child(n + 2) {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.sum {
  display: flex;
  justify-content: space-between;
  margin: 10mm 0;
  padding: 6mm;
  background: #3f6483;
  color: #ffffff;
  font-size: 18pt;
}
footer {
  margin-top: auto;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `border-top`, `justify-content`, `align-items`, `font-size`, `border-collapse`, `border-bottom`, `text-align`, `font-variant-numeric`, `margin-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `border-top`, `justify-content`, `align-items`, `font-size`, `border-collapse`, `border-bottom`, `text-align`, `font-variant-numeric`, `margin-top`' } } },
    { h: { en: 'Invoice: Green Balcony', hi: 'Bill: Green Balcony' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#f1f5ee\`, letters \`#1e3a2b\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), line above \`12mm solid #35703f\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, all letters on one line (baseline)
- **\`h1\`**: no margin, letters \`28pt\` big
- **\`.to\`**: outer distance \`16mm 0 10mm\`, letters \`14pt\` big
- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`3.5mm 2mm\` air inside, line below \`0.3mm solid #dbe8d6\`, text on the left
- **\`th\`**: letters \`#35703f\`
- **\`th:nth-child(n + 2), td:nth-child(n + 2)\`**: text on the right, all digits equally wide
- **\`.sum\`**: its children side by side, the first at the very left, the last at the very right, outer distance \`10mm 0\`, \`6mm\` air inside, ground \`#35703f\`, letters \`#ffffff\`, letters \`18pt\` big
- **\`footer\`**: pushed to the bottom (automatic margin)`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#f1f5ee\`, akshar \`#1e3a2b\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), upar line \`12mm solid #35703f\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, saare akshar ek line par (baseline)
- **\`h1\`**: bina margin, akshar \`28pt\` bade
- **\`.to\`**: bahar \`16mm 0 10mm\` doori, akshar \`14pt\` bade
- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`3.5mm 2mm\` hawa, neeche line \`0.3mm solid #dbe8d6\`, text left mein
- **\`th\`**: akshar \`#35703f\`
- **\`th:nth-child(n + 2), td:nth-child(n + 2)\`**: text right mein, saare digit barabar chaude
- **\`.sum\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, bahar \`10mm 0\` doori, andar \`6mm\` hawa, zameen \`#35703f\`, akshar \`#ffffff\`, akshar \`18pt\` bade
- **\`footer\`**: neeche dhakela (automatic margin)` }, html: `<section class="sheet">
  <header>
    <h1>Green Balcony</h1>
    <p>No. 9</p>
  </header>
  <p class="to">For Meera Pillai</p>
  <table>
    <tr>
      <th>What</th>
      <th>Pieces</th>
      <th>Sum</th>
    </tr>
    <tr>
      <td>Plants</td>
      <td>18</td>
      <td>₹3,960</td>
    </tr>
    <tr>
      <td>One day of work</td>
      <td>1</td>
      <td>₹1,500</td>
    </tr>
  </table>
  <p class="sum">
    <span>Please pay</span>
    <b>₹5,460</b>
  </p>
  <footer>Within fourteen days, with a thank you.</footer>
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
header {

}
h1 {

}
.to {

}
table {

}
th, td {

}
th {

}
th:nth-child(n + 2), td:nth-child(n + 2) {

}
.sum {

}
footer {

}`, test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #f1f5ee;\\n  color: #1e3a2b;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  border-top: 12mm solid #35703f;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: baseline;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 28pt;\\n}\\n.to {\\n  margin: 16mm 0 10mm;\\n  font-size: 14pt;\\n}\\ntable {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 3.5mm 2mm;\\n  border-bottom: 0.3mm solid #dbe8d6;\\n  text-align: left;\\n}\\nth {\\n  color: #35703f;\\n}\\nth:nth-child(n + 2), td:nth-child(n + 2) {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\n.sum {\\n  display: flex;\\n  justify-content: space-between;\\n  margin: 10mm 0;\\n  padding: 6mm;\\n  background: #35703f;\\n  color: #ffffff;\\n  font-size: 18pt;\\n}\\nfooter {\\n  margin-top: auto;\\n}");', solution: `@page {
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
  padding: 18mm;
  background: #f1f5ee;
  color: #1e3a2b;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  border-top: 12mm solid #35703f;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
h1 {
  margin: 0;
  font-size: 28pt;
}
.to {
  margin: 16mm 0 10mm;
  font-size: 14pt;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 3.5mm 2mm;
  border-bottom: 0.3mm solid #dbe8d6;
  text-align: left;
}
th {
  color: #35703f;
}
th:nth-child(n + 2), td:nth-child(n + 2) {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.sum {
  display: flex;
  justify-content: space-between;
  margin: 10mm 0;
  padding: 6mm;
  background: #35703f;
  color: #ffffff;
  font-size: 18pt;
}
footer {
  margin-top: auto;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `border-top`, `justify-content`, `align-items`, `font-size`, `border-collapse`, `border-bottom`, `text-align`, `font-variant-numeric`, `margin-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `border-top`, `justify-content`, `align-items`, `font-size`, `border-collapse`, `border-bottom`, `text-align`, `font-variant-numeric`, `margin-top`' } } },
    { h: { en: 'Invoice: Paper and Lead', hi: 'Bill: Paper and Lead' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#ffffff\`, letters \`#111111\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), line above \`14mm solid #d7261b\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, all letters on one line (baseline)
- **\`h1\`**: no margin, letters \`29pt\` big
- **\`.to\`**: outer distance \`16mm 0 10mm\`, letters \`14pt\` big
- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`3.5mm 2mm\` air inside, line below \`0.3mm solid #ededed\`, text on the left
- **\`th\`**: letters \`#d7261b\`
- **\`th:nth-child(n + 2), td:nth-child(n + 2)\`**: text on the right, all digits equally wide
- **\`.sum\`**: its children side by side, the first at the very left, the last at the very right, outer distance \`10mm 0\`, \`6mm\` air inside, ground \`#d7261b\`, letters \`#ffffff\`, letters \`18pt\` big
- **\`footer\`**: pushed to the bottom (automatic margin)`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#ffffff\`, akshar \`#111111\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), upar line \`14mm solid #d7261b\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, saare akshar ek line par (baseline)
- **\`h1\`**: bina margin, akshar \`29pt\` bade
- **\`.to\`**: bahar \`16mm 0 10mm\` doori, akshar \`14pt\` bade
- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`3.5mm 2mm\` hawa, neeche line \`0.3mm solid #ededed\`, text left mein
- **\`th\`**: akshar \`#d7261b\`
- **\`th:nth-child(n + 2), td:nth-child(n + 2)\`**: text right mein, saare digit barabar chaude
- **\`.sum\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, bahar \`10mm 0\` doori, andar \`6mm\` hawa, zameen \`#d7261b\`, akshar \`#ffffff\`, akshar \`18pt\` bade
- **\`footer\`**: neeche dhakela (automatic margin)` }, html: `<section class="sheet">
  <header>
    <h1>Paper and Lead</h1>
    <p>No. 402</p>
  </header>
  <p class="to">For School on the Hill</p>
  <table>
    <tr>
      <th>What</th>
      <th>Pieces</th>
      <th>Sum</th>
    </tr>
    <tr>
      <td>Pencils</td>
      <td>300</td>
      <td>₹10,500</td>
    </tr>
    <tr>
      <td>Letter sets</td>
      <td>20</td>
      <td>₹8,400</td>
    </tr>
  </table>
  <p class="sum">
    <span>Please pay</span>
    <b>₹18,900</b>
  </p>
  <footer>Within fourteen days, with a thank you.</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #ffffff;\\n  color: #111111;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  border-top: 14mm solid #d7261b;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: baseline;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 29pt;\\n}\\n.to {\\n  margin: 16mm 0 10mm;\\n  font-size: 14pt;\\n}\\ntable {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 3.5mm 2mm;\\n  border-bottom: 0.3mm solid #ededed;\\n  text-align: left;\\n}\\nth {\\n  color: #d7261b;\\n}\\nth:nth-child(n + 2), td:nth-child(n + 2) {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\n.sum {\\n  display: flex;\\n  justify-content: space-between;\\n  margin: 10mm 0;\\n  padding: 6mm;\\n  background: #d7261b;\\n  color: #ffffff;\\n  font-size: 18pt;\\n}\\nfooter {\\n  margin-top: auto;\\n}");', solution: `@page {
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
  padding: 18mm;
  background: #ffffff;
  color: #111111;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  border-top: 14mm solid #d7261b;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
h1 {
  margin: 0;
  font-size: 29pt;
}
.to {
  margin: 16mm 0 10mm;
  font-size: 14pt;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 3.5mm 2mm;
  border-bottom: 0.3mm solid #ededed;
  text-align: left;
}
th {
  color: #d7261b;
}
th:nth-child(n + 2), td:nth-child(n + 2) {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.sum {
  display: flex;
  justify-content: space-between;
  margin: 10mm 0;
  padding: 6mm;
  background: #d7261b;
  color: #ffffff;
  font-size: 18pt;
}
footer {
  margin-top: auto;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `border-top`, `justify-content`, `align-items`, `font-size`, `border-collapse`, `border-bottom`, `text-align`, `font-variant-numeric`, `margin-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `border-top`, `justify-content`, `align-items`, `font-size`, `border-collapse`, `border-bottom`, `text-align`, `font-variant-numeric`, `margin-top`' } } },
    { h: { en: 'Letter paper: Kiln Street', hi: 'Letter paper: Kiln Street' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`22mm\` air inside, ground \`#fffdf6\`, letters \`#2b2620\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), letters \`13pt\` big, line height \`1.7\`
- **\`header\`**: \`26mm\` distance below, \`4mm\` air below, line below \`0.3mm solid #8f6b20\`, letters \`#8f6b20\`, text on the left, letters \`22pt\` big
- **\`.sheet p\`**: outer distance \`0 0 5mm\`, \`hyphens: auto\`
- **\`.by\`**: \`12mm\` distance above, letters \`#8f6b20\`, letters \`20pt\` big, italic
- **\`footer\`**: pushed to the bottom (automatic margin), text in the middle, font \`9pt system-ui\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`22mm\` hawa, zameen \`#fffdf6\`, akshar \`#2b2620\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), akshar \`13pt\` bade, line height \`1.7\`
- **\`header\`**: neeche \`26mm\` doori, neeche \`4mm\` hawa, neeche line \`0.3mm solid #8f6b20\`, akshar \`#8f6b20\`, text left mein, akshar \`22pt\` bade
- **\`.sheet p\`**: bahar \`0 0 5mm\` doori, \`hyphens: auto\`
- **\`.by\`**: upar \`12mm\` doori, akshar \`#8f6b20\`, akshar \`20pt\` bade, tirchhe akshar
- **\`footer\`**: neeche dhakela (automatic margin), text beech mein, font \`9pt system-ui\`` }, html: `<section class="sheet">
  <header>Kiln Street</header>
  <p>Dear Mr Rao,</p>
  <p>your cup has arrived in one piece, and we are as surprised as you are.</p>
  <p>If the handle comes off, bring both halves. We are good with halves.</p>
  <p class="by">The kiln</p>
  <footer>Kiln Street, Lake Road 7</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 22mm;\\n  background: #fffdf6;\\n  color: #2b2620;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  font-size: 13pt;\\n  line-height: 1.7;\\n}\\nheader {\\n  margin-bottom: 26mm;\\n  padding-bottom: 4mm;\\n  border-bottom: 0.3mm solid #8f6b20;\\n  color: #8f6b20;\\n  text-align: left;\\n  font-size: 22pt;\\n}\\n.sheet p {\\n  margin: 0 0 5mm;\\n  hyphens: auto;\\n}\\n.by {\\n  margin-top: 12mm;\\n  color: #8f6b20;\\n  font-size: 20pt;\\n  font-style: italic;\\n}\\nfooter {\\n  margin-top: auto;\\n  text-align: center;\\n  font: 9pt system-ui;\\n}");', solution: `@page {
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
  padding: 22mm;
  background: #fffdf6;
  color: #2b2620;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  font-size: 13pt;
  line-height: 1.7;
}
header {
  margin-bottom: 26mm;
  padding-bottom: 4mm;
  border-bottom: 0.3mm solid #8f6b20;
  color: #8f6b20;
  text-align: left;
  font-size: 22pt;
}
.sheet p {
  margin: 0 0 5mm;
  hyphens: auto;
}
.by {
  margin-top: 12mm;
  color: #8f6b20;
  font-size: 20pt;
  font-style: italic;
}
footer {
  margin-top: auto;
  text-align: center;
  font: 9pt system-ui;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `margin-bottom`, `padding-bottom`, `border-bottom`, `text-align`, `hyphens`, `margin-top`, `font-style`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `margin-bottom`, `padding-bottom`, `border-bottom`, `text-align`, `hyphens`, `margin-top`, `font-style`' } } },
    { h: { en: 'Letter paper: Tidewater', hi: 'Letter paper: Tidewater' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`22mm\` air inside, ground \`#eef7fb\`, letters \`#0b3954\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), letters \`13pt\` big, line height \`1.7\`
- **\`header\`**: \`28mm\` distance below, \`4mm\` air below, line below \`1mm solid #0c74a0\`, letters \`#0c74a0\`, text on the right, letters \`23pt\` big
- **\`.sheet p\`**: outer distance \`0 0 5mm\`, \`hyphens: auto\`
- **\`.by\`**: \`12mm\` distance above, letters \`#0c74a0\`, letters \`20pt\` big, italic
- **\`footer\`**: pushed to the bottom (automatic margin), text in the middle, font \`9pt system-ui\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`22mm\` hawa, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), akshar \`13pt\` bade, line height \`1.7\`
- **\`header\`**: neeche \`28mm\` doori, neeche \`4mm\` hawa, neeche line \`1mm solid #0c74a0\`, akshar \`#0c74a0\`, text right mein, akshar \`23pt\` bade
- **\`.sheet p\`**: bahar \`0 0 5mm\` doori, \`hyphens: auto\`
- **\`.by\`**: upar \`12mm\` doori, akshar \`#0c74a0\`, akshar \`20pt\` bade, tirchhe akshar
- **\`footer\`**: neeche dhakela (automatic margin), text beech mein, font \`9pt system-ui\`` }, html: `<section class="sheet">
  <header>Tidewater</header>
  <p>Dear guests,</p>
  <p>the sea is warm, the lift is not working, and the cook is in love. Come anyway.</p>
  <p>We have kept the room at the end for you.</p>
  <p class="by">Your hosts</p>
  <footer>Tidewater, Lake Road 7</footer>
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
header {

}
.sheet p {

}
.by {

}
footer {

}`, test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 22mm;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  font-size: 13pt;\\n  line-height: 1.7;\\n}\\nheader {\\n  margin-bottom: 28mm;\\n  padding-bottom: 4mm;\\n  border-bottom: 1mm solid #0c74a0;\\n  color: #0c74a0;\\n  text-align: right;\\n  font-size: 23pt;\\n}\\n.sheet p {\\n  margin: 0 0 5mm;\\n  hyphens: auto;\\n}\\n.by {\\n  margin-top: 12mm;\\n  color: #0c74a0;\\n  font-size: 20pt;\\n  font-style: italic;\\n}\\nfooter {\\n  margin-top: auto;\\n  text-align: center;\\n  font: 9pt system-ui;\\n}");', solution: `@page {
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
  padding: 22mm;
  background: #eef7fb;
  color: #0b3954;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  font-size: 13pt;
  line-height: 1.7;
}
header {
  margin-bottom: 28mm;
  padding-bottom: 4mm;
  border-bottom: 1mm solid #0c74a0;
  color: #0c74a0;
  text-align: right;
  font-size: 23pt;
}
.sheet p {
  margin: 0 0 5mm;
  hyphens: auto;
}
.by {
  margin-top: 12mm;
  color: #0c74a0;
  font-size: 20pt;
  font-style: italic;
}
footer {
  margin-top: auto;
  text-align: center;
  font: 9pt system-ui;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `margin-bottom`, `padding-bottom`, `border-bottom`, `text-align`, `hyphens`, `margin-top`, `font-style`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `margin-bottom`, `padding-bottom`, `border-bottom`, `text-align`, `hyphens`, `margin-top`, `font-style`' } } },
    { h: { en: 'Letter paper: Maison Dusk', hi: 'Letter paper: Maison Dusk' } },
    { result: 10 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`22mm\` air inside, ground \`#f9f1f8\`, letters \`#4a1942\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), letters \`13pt\` big, line height \`1.7\`
- **\`header\`**: \`30mm\` distance below, \`4mm\` air below, line below \`0.3mm double #a02c7c\`, letters \`#a02c7c\`, text in the middle, letters \`24pt\` big
- **\`.sheet p\`**: outer distance \`0 0 5mm\`, \`hyphens: auto\`
- **\`.by\`**: \`12mm\` distance above, letters \`#a02c7c\`, letters \`20pt\` big, italic
- **\`footer\`**: pushed to the bottom (automatic margin), text in the middle, font \`9pt system-ui\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`22mm\` hawa, zameen \`#f9f1f8\`, akshar \`#4a1942\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), akshar \`13pt\` bade, line height \`1.7\`
- **\`header\`**: neeche \`30mm\` doori, neeche \`4mm\` hawa, neeche line \`0.3mm double #a02c7c\`, akshar \`#a02c7c\`, text beech mein, akshar \`24pt\` bade
- **\`.sheet p\`**: bahar \`0 0 5mm\` doori, \`hyphens: auto\`
- **\`.by\`**: upar \`12mm\` doori, akshar \`#a02c7c\`, akshar \`20pt\` bade, tirchhe akshar
- **\`footer\`**: neeche dhakela (automatic margin), text beech mein, font \`9pt system-ui\`` }, html: `<section class="sheet">
  <header>Maison Dusk</header>
  <p>Dear Leela,</p>
  <p>you asked what the last note is. It is cedar, and a little smoke.</p>
  <p>We made one bottle too many. It has your name on it.</p>
  <p class="by">Dusk</p>
  <footer>Maison Dusk, Lake Road 7</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 22mm;\\n  background: #f9f1f8;\\n  color: #4a1942;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  font-size: 13pt;\\n  line-height: 1.7;\\n}\\nheader {\\n  margin-bottom: 30mm;\\n  padding-bottom: 4mm;\\n  border-bottom: 0.3mm double #a02c7c;\\n  color: #a02c7c;\\n  text-align: center;\\n  font-size: 24pt;\\n}\\n.sheet p {\\n  margin: 0 0 5mm;\\n  hyphens: auto;\\n}\\n.by {\\n  margin-top: 12mm;\\n  color: #a02c7c;\\n  font-size: 20pt;\\n  font-style: italic;\\n}\\nfooter {\\n  margin-top: auto;\\n  text-align: center;\\n  font: 9pt system-ui;\\n}");', solution: `@page {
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
  padding: 22mm;
  background: #f9f1f8;
  color: #4a1942;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  font-size: 13pt;
  line-height: 1.7;
}
header {
  margin-bottom: 30mm;
  padding-bottom: 4mm;
  border-bottom: 0.3mm double #a02c7c;
  color: #a02c7c;
  text-align: center;
  font-size: 24pt;
}
.sheet p {
  margin: 0 0 5mm;
  hyphens: auto;
}
.by {
  margin-top: 12mm;
  color: #a02c7c;
  font-size: 20pt;
  font-style: italic;
}
footer {
  margin-top: auto;
  text-align: center;
  font: 9pt system-ui;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `margin-bottom`, `padding-bottom`, `border-bottom`, `text-align`, `hyphens`, `margin-top`, `font-style`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `margin-bottom`, `padding-bottom`, `border-bottom`, `text-align`, `hyphens`, `margin-top`, `font-style`' } } },
    { h: { en: 'Letter paper: City Library', hi: 'Letter paper: City Library' } },
    { result: 11 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`22mm\` air inside, ground \`#faf6ee\`, letters \`#3b1f1b\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: its children one below the other (flex), letters \`13pt\` big, line height \`1.7\`
- **\`header\`**: \`32mm\` distance below, \`4mm\` air below, line below \`2mm solid #a4343a\`, letters \`#a4343a\`, text on the left, letters \`25pt\` big
- **\`.sheet p\`**: outer distance \`0 0 5mm\`, \`hyphens: auto\`
- **\`.by\`**: \`12mm\` distance above, letters \`#a4343a\`, letters \`20pt\` big, italic
- **\`footer\`**: pushed to the bottom (automatic margin), text in the middle, font \`9pt system-ui\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`22mm\` hawa, zameen \`#faf6ee\`, akshar \`#3b1f1b\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: bachche ek ke neeche ek (flex), akshar \`13pt\` bade, line height \`1.7\`
- **\`header\`**: neeche \`32mm\` doori, neeche \`4mm\` hawa, neeche line \`2mm solid #a4343a\`, akshar \`#a4343a\`, text left mein, akshar \`25pt\` bade
- **\`.sheet p\`**: bahar \`0 0 5mm\` doori, \`hyphens: auto\`
- **\`.by\`**: upar \`12mm\` doori, akshar \`#a4343a\`, akshar \`20pt\` bade, tirchhe akshar
- **\`footer\`**: neeche dhakela (automatic margin), text beech mein, font \`9pt system-ui\`` }, html: `<section class="sheet">
  <header>City Library</header>
  <p>Dear reader,</p>
  <p>your book is late by nineteen years. We are not angry.</p>
  <p>Please tell us only one thing: was it good?</p>
  <p class="by">The library</p>
  <footer>City Library, Lake Road 7</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 22mm;\\n  background: #faf6ee;\\n  color: #3b1f1b;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  font-size: 13pt;\\n  line-height: 1.7;\\n}\\nheader {\\n  margin-bottom: 32mm;\\n  padding-bottom: 4mm;\\n  border-bottom: 2mm solid #a4343a;\\n  color: #a4343a;\\n  text-align: left;\\n  font-size: 25pt;\\n}\\n.sheet p {\\n  margin: 0 0 5mm;\\n  hyphens: auto;\\n}\\n.by {\\n  margin-top: 12mm;\\n  color: #a4343a;\\n  font-size: 20pt;\\n  font-style: italic;\\n}\\nfooter {\\n  margin-top: auto;\\n  text-align: center;\\n  font: 9pt system-ui;\\n}");', solution: `@page {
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
  padding: 22mm;
  background: #faf6ee;
  color: #3b1f1b;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: flex;
  flex-direction: column;
  font-size: 13pt;
  line-height: 1.7;
}
header {
  margin-bottom: 32mm;
  padding-bottom: 4mm;
  border-bottom: 2mm solid #a4343a;
  color: #a4343a;
  text-align: left;
  font-size: 25pt;
}
.sheet p {
  margin: 0 0 5mm;
  hyphens: auto;
}
.by {
  margin-top: 12mm;
  color: #a4343a;
  font-size: 20pt;
  font-style: italic;
}
footer {
  margin-top: auto;
  text-align: center;
  font: 9pt system-ui;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `margin-bottom`, `padding-bottom`, `border-bottom`, `text-align`, `hyphens`, `margin-top`, `font-style`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `flex-direction`, `font-size`, `line-height`, `margin-bottom`, `padding-bottom`, `border-bottom`, `text-align`, `hyphens`, `margin-top`, `font-style`' } } },
  ],
};
