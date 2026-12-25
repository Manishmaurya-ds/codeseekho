export default {
  id: 'css-pdf-study',
  title: { en: 'PDFs: words, learning cards, numbers', hi: 'PDF: shabd, learning card, number' },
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
    { h: { en: 'Word sheet: Day 21', hi: 'Shabd ki sheet: Day 21' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#f5f3ff\`, letters \`#2e2466\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, all stand at the bottom, outer distance \`-12mm -12mm 7mm\`, \`9mm 12mm\` air inside, ground \`#5f3fe0\`, letters \`#ffffff\`
- **\`h1\`**: no margin, letters \`26pt\` big, line height \`1\`
- **\`ol\`**: a grid, \`4mm\` between them, no margin, no padding, no points
- **\`li\`**: \`4mm 5mm\` air inside, corners \`3mm\`, ground \`#dfd8ff\`, never cut between two pages
- **\`h2, li p\`**: no margin
- **\`h2\`**: letters \`#5f3fe0\`, letters \`15pt\` big, line height \`1.2\`
- **\`li i\`**: not italic, weight \`700\`
- **\`li small\`**: letters \`10pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#f5f3ff\`, akshar \`#2e2466\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, sab neeche khade, bahar \`-12mm -12mm 7mm\` doori, andar \`9mm 12mm\` hawa, zameen \`#5f3fe0\`, akshar \`#ffffff\`
- **\`h1\`**: bina margin, akshar \`26pt\` bade, line height \`1\`
- **\`ol\`**: ek grid, beech mein \`4mm\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`4mm 5mm\` hawa, kone \`3mm\`, zameen \`#dfd8ff\`, do page ke beech kabhi na kate
- **\`h2, li p\`**: bina margin
- **\`h2\`**: akshar \`#5f3fe0\`, akshar \`15pt\` bade, line height \`1.2\`
- **\`li i\`**: tirchha nahi, motai \`700\`
- **\`li small\`**: akshar \`10pt\` bade` }, html: `<section class="sheet">
  <header>
    <h1>Day 21</h1>
    <span>Five words</span>
  </header>
  <ol>
    <li>
      <h2>Serene</h2>
      <p>calm <i lang="hi">शांत</i>
    </p>
    <small>The lake was serene before the bus came.</small>
  </li>
  <li>
    <h2>Vivid</h2>
    <p>very clear <i lang="hi">सजीव</i>
  </p>
  <small>I have a vivid memory of the soup.</small>
</li>
<li>
  <h2>Reluctant</h2>
  <p>not willing <i lang="hi">अनिच्छुक</i>
</p>
<small>The cat was reluctant to move.</small>
</li>
<li>
<h2>Brisk</h2>
<p>quick <i lang="hi">फुर्तीला</i>
</p>
<small>We took a brisk walk.</small>
</li>
<li>
<h2>Frugal</h2>
<p>spends little <i lang="hi">किफ़ायती</i>
</p>
<small>A frugal cook wastes nothing.</small>
</li>
</ol>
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
header {

}
h1 {

}
ol {

}
li {

}
h2, li p {

}
h2 {

}
li i {

}
li small {

}`, test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #f5f3ff;\\n  color: #2e2466;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: end;\\n  margin: -12mm -12mm 7mm;\\n  padding: 9mm 12mm;\\n  background: #5f3fe0;\\n  color: #ffffff;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 26pt;\\n  line-height: 1;\\n}\\nol {\\n  display: grid;\\n  gap: 4mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 4mm 5mm;\\n  border-radius: 3mm;\\n  background: #dfd8ff;\\n  break-inside: avoid;\\n}\\nh2, li p {\\n  margin: 0;\\n}\\nh2 {\\n  color: #5f3fe0;\\n  font-size: 15pt;\\n  line-height: 1.2;\\n}\\nli i {\\n  font-style: normal;\\n  font-weight: 700;\\n}\\nli small {\\n  font-size: 10pt;\\n}");', solution: `@page {
  size: 148mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #f5f3ff;
  color: #2e2466;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: end;
  margin: -12mm -12mm 7mm;
  padding: 9mm 12mm;
  background: #5f3fe0;
  color: #ffffff;
}
h1 {
  margin: 0;
  font-size: 26pt;
  line-height: 1;
}
ol {
  display: grid;
  gap: 4mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 4mm 5mm;
  border-radius: 3mm;
  background: #dfd8ff;
  break-inside: avoid;
}
h2, li p {
  margin: 0;
}
h2 {
  color: #5f3fe0;
  font-size: 15pt;
  line-height: 1.2;
}
li i {
  font-style: normal;
  font-weight: 700;
}
li small {
  font-size: 10pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-content`, `align-items`, `font-size`, `line-height`, `gap`, `list-style`, `border-radius`, `break-inside`, `font-style`, `font-weight`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-content`, `align-items`, `font-size`, `line-height`, `gap`, `list-style`, `border-radius`, `break-inside`, `font-style`, `font-weight`' } } },
    { h: { en: 'Word sheet: Day 22', hi: 'Shabd ki sheet: Day 22' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#effaf5\`, letters \`#12403a\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, all stand at the bottom, outer distance \`-12mm -12mm 7mm\`, \`9mm 12mm\` air inside, ground \`#0f7f66\`, letters \`#ffffff\`
- **\`h1\`**: no margin, letters \`26pt\` big, line height \`1\`
- **\`ol\`**: a grid, \`4.5mm\` between them, no margin, no padding, no points
- **\`li\`**: \`4.3mm 5mm\` air inside, corners \`0mm\`, ground \`#cdeee2\`, never cut between two pages
- **\`h2, li p\`**: no margin
- **\`h2\`**: letters \`#0f7f66\`, letters \`15pt\` big, line height \`1.2\`
- **\`li i\`**: not italic, weight \`700\`
- **\`li small\`**: letters \`10pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#effaf5\`, akshar \`#12403a\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, sab neeche khade, bahar \`-12mm -12mm 7mm\` doori, andar \`9mm 12mm\` hawa, zameen \`#0f7f66\`, akshar \`#ffffff\`
- **\`h1\`**: bina margin, akshar \`26pt\` bade, line height \`1\`
- **\`ol\`**: ek grid, beech mein \`4.5mm\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`4.3mm 5mm\` hawa, kone \`0mm\`, zameen \`#cdeee2\`, do page ke beech kabhi na kate
- **\`h2, li p\`**: bina margin
- **\`h2\`**: akshar \`#0f7f66\`, akshar \`15pt\` bade, line height \`1.2\`
- **\`li i\`**: tirchha nahi, motai \`700\`
- **\`li small\`**: akshar \`10pt\` bade` }, html: `<section class="sheet">
  <header>
    <h1>Day 22</h1>
    <span>Five words</span>
  </header>
  <ol>
    <li>
      <h2>Candid</h2>
      <p>honest <i lang="hi">स्पष्टवादी</i>
    </p>
    <small>Thank you for the candid answer.</small>
  </li>
  <li>
    <h2>Obscure</h2>
    <p>hardly known <i lang="hi">अस्पष्ट</i>
  </p>
  <small>He loves obscure films.</small>
</li>
<li>
  <h2>Diligent</h2>
  <p>hard-working <i lang="hi">मेहनती</i>
</p>
<small>A diligent student sleeps too.</small>
</li>
<li>
<h2>Trivial</h2>
<p>not important <i lang="hi">मामूली</i>
</p>
<small>Do not fight about trivial things.</small>
</li>
<li>
<h2>Eager</h2>
<p>wants it very much <i lang="hi">उत्सुक</i>
</p>
<small>She was eager to begin.</small>
</li>
</ol>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #effaf5;\\n  color: #12403a;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: end;\\n  margin: -12mm -12mm 7mm;\\n  padding: 9mm 12mm;\\n  background: #0f7f66;\\n  color: #ffffff;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 26pt;\\n  line-height: 1;\\n}\\nol {\\n  display: grid;\\n  gap: 4.5mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 4.3mm 5mm;\\n  border-radius: 0mm;\\n  background: #cdeee2;\\n  break-inside: avoid;\\n}\\nh2, li p {\\n  margin: 0;\\n}\\nh2 {\\n  color: #0f7f66;\\n  font-size: 15pt;\\n  line-height: 1.2;\\n}\\nli i {\\n  font-style: normal;\\n  font-weight: 700;\\n}\\nli small {\\n  font-size: 10pt;\\n}");', solution: `@page {
  size: 148mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #effaf5;
  color: #12403a;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: end;
  margin: -12mm -12mm 7mm;
  padding: 9mm 12mm;
  background: #0f7f66;
  color: #ffffff;
}
h1 {
  margin: 0;
  font-size: 26pt;
  line-height: 1;
}
ol {
  display: grid;
  gap: 4.5mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 4.3mm 5mm;
  border-radius: 0mm;
  background: #cdeee2;
  break-inside: avoid;
}
h2, li p {
  margin: 0;
}
h2 {
  color: #0f7f66;
  font-size: 15pt;
  line-height: 1.2;
}
li i {
  font-style: normal;
  font-weight: 700;
}
li small {
  font-size: 10pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-content`, `align-items`, `font-size`, `line-height`, `gap`, `list-style`, `border-radius`, `break-inside`, `font-style`, `font-weight`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-content`, `align-items`, `font-size`, `line-height`, `gap`, `list-style`, `border-radius`, `break-inside`, `font-style`, `font-weight`' } } },
    { h: { en: 'Word sheet: Day 23', hi: 'Shabd ki sheet: Day 23' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#fff1e8\`, letters \`#5b2e20\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, all stand at the bottom, outer distance \`-12mm -12mm 7mm\`, \`9mm 12mm\` air inside, ground \`#d4501f\`, letters \`#ffffff\`
- **\`h1\`**: no margin, letters \`26pt\` big, line height \`1\`
- **\`ol\`**: a grid, \`5mm\` between them, no margin, no padding, no points
- **\`li\`**: \`4.6mm 5mm\` air inside, corners \`5mm\`, ground \`#ffdcc8\`, never cut between two pages
- **\`h2, li p\`**: no margin
- **\`h2\`**: letters \`#d4501f\`, letters \`15pt\` big, line height \`1.2\`
- **\`li i\`**: not italic, weight \`700\`
- **\`li small\`**: letters \`10pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#fff1e8\`, akshar \`#5b2e20\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, sab neeche khade, bahar \`-12mm -12mm 7mm\` doori, andar \`9mm 12mm\` hawa, zameen \`#d4501f\`, akshar \`#ffffff\`
- **\`h1\`**: bina margin, akshar \`26pt\` bade, line height \`1\`
- **\`ol\`**: ek grid, beech mein \`5mm\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`4.6mm 5mm\` hawa, kone \`5mm\`, zameen \`#ffdcc8\`, do page ke beech kabhi na kate
- **\`h2, li p\`**: bina margin
- **\`h2\`**: akshar \`#d4501f\`, akshar \`15pt\` bade, line height \`1.2\`
- **\`li i\`**: tirchha nahi, motai \`700\`
- **\`li small\`**: akshar \`10pt\` bade` }, html: `<section class="sheet">
  <header>
    <h1>Day 23</h1>
    <span>Five words</span>
  </header>
  <ol>
    <li>
      <h2>Tedious</h2>
      <p>long and boring <i lang="hi">उबाऊ</i>
    </p>
    <small>Sorting screws is tedious.</small>
  </li>
  <li>
    <h2>Prudent</h2>
    <p>careful, wise <i lang="hi">समझदार</i>
  </p>
  <small>It is prudent to bring a jacket.</small>
</li>
<li>
  <h2>Lucid</h2>
  <p>easy to understand <i lang="hi">सुबोध</i>
</p>
<small>A lucid lesson.</small>
</li>
<li>
<h2>Hectic</h2>
<p>full of rush <i lang="hi">व्यस्त</i>
</p>
<small>A hectic Monday.</small>
</li>
<li>
<h2>Humble</h2>
<p>not proud <i lang="hi">विनम्र</i>
</p>
<small>The best cook was humble.</small>
</li>
</ol>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #fff1e8;\\n  color: #5b2e20;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: end;\\n  margin: -12mm -12mm 7mm;\\n  padding: 9mm 12mm;\\n  background: #d4501f;\\n  color: #ffffff;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 26pt;\\n  line-height: 1;\\n}\\nol {\\n  display: grid;\\n  gap: 5mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 4.6mm 5mm;\\n  border-radius: 5mm;\\n  background: #ffdcc8;\\n  break-inside: avoid;\\n}\\nh2, li p {\\n  margin: 0;\\n}\\nh2 {\\n  color: #d4501f;\\n  font-size: 15pt;\\n  line-height: 1.2;\\n}\\nli i {\\n  font-style: normal;\\n  font-weight: 700;\\n}\\nli small {\\n  font-size: 10pt;\\n}");', solution: `@page {
  size: 148mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #fff1e8;
  color: #5b2e20;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: end;
  margin: -12mm -12mm 7mm;
  padding: 9mm 12mm;
  background: #d4501f;
  color: #ffffff;
}
h1 {
  margin: 0;
  font-size: 26pt;
  line-height: 1;
}
ol {
  display: grid;
  gap: 5mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 4.6mm 5mm;
  border-radius: 5mm;
  background: #ffdcc8;
  break-inside: avoid;
}
h2, li p {
  margin: 0;
}
h2 {
  color: #d4501f;
  font-size: 15pt;
  line-height: 1.2;
}
li i {
  font-style: normal;
  font-weight: 700;
}
li small {
  font-size: 10pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-content`, `align-items`, `font-size`, `line-height`, `gap`, `list-style`, `border-radius`, `break-inside`, `font-style`, `font-weight`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-content`, `align-items`, `font-size`, `line-height`, `gap`, `list-style`, `border-radius`, `break-inside`, `font-style`, `font-weight`' } } },
    { h: { en: 'Word sheet: Day 24', hi: 'Shabd ki sheet: Day 24' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`12mm\` air inside, ground \`#f3f5f7\`, letters \`#1f2a36\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, all stand at the bottom, outer distance \`-12mm -12mm 7mm\`, \`9mm 12mm\` air inside, ground \`#3f6483\`, letters \`#ffffff\`
- **\`h1\`**: no margin, letters \`26pt\` big, line height \`1\`
- **\`ol\`**: a grid, \`5.5mm\` between them, no margin, no padding, no points
- **\`li\`**: \`4.9mm 5mm\` air inside, corners \`1mm\`, ground \`#dbe3ea\`, never cut between two pages
- **\`h2, li p\`**: no margin
- **\`h2\`**: letters \`#3f6483\`, letters \`15pt\` big, line height \`1.2\`
- **\`li i\`**: not italic, weight \`700\`
- **\`li small\`**: letters \`10pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`12mm\` hawa, zameen \`#f3f5f7\`, akshar \`#1f2a36\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, sab neeche khade, bahar \`-12mm -12mm 7mm\` doori, andar \`9mm 12mm\` hawa, zameen \`#3f6483\`, akshar \`#ffffff\`
- **\`h1\`**: bina margin, akshar \`26pt\` bade, line height \`1\`
- **\`ol\`**: ek grid, beech mein \`5.5mm\`, bina margin, bina padding, bina points
- **\`li\`**: andar \`4.9mm 5mm\` hawa, kone \`1mm\`, zameen \`#dbe3ea\`, do page ke beech kabhi na kate
- **\`h2, li p\`**: bina margin
- **\`h2\`**: akshar \`#3f6483\`, akshar \`15pt\` bade, line height \`1.2\`
- **\`li i\`**: tirchha nahi, motai \`700\`
- **\`li small\`**: akshar \`10pt\` bade` }, html: `<section class="sheet">
  <header>
    <h1>Day 24</h1>
    <span>Five words</span>
  </header>
  <ol>
    <li>
      <h2>Abundant</h2>
      <p>more than enough <i lang="hi">प्रचुर</i>
    </p>
    <small>Mangoes are abundant in May.</small>
  </li>
  <li>
    <h2>Fragile</h2>
    <p>breaks easily <i lang="hi">नाज़ुक</i>
  </p>
  <small>Fragile, like a promise.</small>
</li>
<li>
  <h2>Vague</h2>
  <p>not clear <i lang="hi">धुंधला</i>
</p>
<small>His plan was vague.</small>
</li>
<li>
<h2>Robust</h2>
<p>strong <i lang="hi">मज़बूत</i>
</p>
<small>A robust table.</small>
</li>
<li>
<h2>Subtle</h2>
<p>small, fine <i lang="hi">सूक्ष्म</i>
</p>
<small>A subtle smile.</small>
</li>
</ol>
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
header {

}
h1 {

}
ol {

}
li {

}
h2, li p {

}
h2 {

}
li i {

}
li small {

}`, test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 12mm;\\n  background: #f3f5f7;\\n  color: #1f2a36;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: end;\\n  margin: -12mm -12mm 7mm;\\n  padding: 9mm 12mm;\\n  background: #3f6483;\\n  color: #ffffff;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 26pt;\\n  line-height: 1;\\n}\\nol {\\n  display: grid;\\n  gap: 5.5mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  padding: 4.9mm 5mm;\\n  border-radius: 1mm;\\n  background: #dbe3ea;\\n  break-inside: avoid;\\n}\\nh2, li p {\\n  margin: 0;\\n}\\nh2 {\\n  color: #3f6483;\\n  font-size: 15pt;\\n  line-height: 1.2;\\n}\\nli i {\\n  font-style: normal;\\n  font-weight: 700;\\n}\\nli small {\\n  font-size: 10pt;\\n}");', solution: `@page {
  size: 148mm 210mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 12mm;
  background: #f3f5f7;
  color: #1f2a36;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: end;
  margin: -12mm -12mm 7mm;
  padding: 9mm 12mm;
  background: #3f6483;
  color: #ffffff;
}
h1 {
  margin: 0;
  font-size: 26pt;
  line-height: 1;
}
ol {
  display: grid;
  gap: 5.5mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  padding: 4.9mm 5mm;
  border-radius: 1mm;
  background: #dbe3ea;
  break-inside: avoid;
}
h2, li p {
  margin: 0;
}
h2 {
  color: #3f6483;
  font-size: 15pt;
  line-height: 1.2;
}
li i {
  font-style: normal;
  font-weight: 700;
}
li small {
  font-size: 10pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-content`, `align-items`, `font-size`, `line-height`, `gap`, `list-style`, `border-radius`, `break-inside`, `font-style`, `font-weight`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-content`, `align-items`, `font-size`, `line-height`, `gap`, `list-style`, `border-radius`, `break-inside`, `font-style`, `font-weight`' } } },
    { h: { en: 'Learning cards: CSS, first six', hi: 'Seekhne ke cards: CSS, first six' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`10mm\` air inside, ground \`#eef7fb\`, letters \`#0b3954\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 8mm\`, letters \`#0c74a0\`, letters \`24pt\` big
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: 76mm\`
- **\`article\`**: a grid, the content in the middle from top to bottom, middle from left to right, \`4mm\` between them, \`6mm\` air inside, border \`0.3mm dashed #0b3954\`, never cut between two pages, text in the middle
- **\`article b\`**: letters \`#0c74a0\`, letters \`26pt\` big, line height \`1.1\`
- **\`article span\`**: letters \`13pt\` big
- **\`article:nth-child(4n + 1)\`**: ground \`#cfe7f2\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`10mm\` hawa, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 8mm\` doori, akshar \`#0c74a0\`, akshar \`24pt\` bade
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: 76mm\`
- **\`article\`**: ek grid, content upar-neeche se beech mein, left-right se beech mein, beech mein \`4mm\`, andar \`6mm\` hawa, border \`0.3mm dashed #0b3954\`, do page ke beech kabhi na kate, text beech mein
- **\`article b\`**: akshar \`#0c74a0\`, akshar \`26pt\` bade, line height \`1.1\`
- **\`article span\`**: akshar \`13pt\` bade
- **\`article:nth-child(4n + 1)\`**: zameen \`#cfe7f2\`` }, html: `<section class="sheet">
  <h1>CSS, first six</h1>
  <main>
    <article>
      <b>margin</b>
      <span>air outside</span>
    </article>
    <article>
      <b>padding</b>
      <span>air inside</span>
    </article>
    <article>
      <b>gap</b>
      <span>air between</span>
    </article>
    <article>
      <b>flex</b>
      <span>one line</span>
    </article>
    <article>
      <b>grid</b>
      <span>lines and columns</span>
    </article>
    <article>
      <b>z-index</b>
      <span>who lies above</span>
    </article>
  </main>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 10mm;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 8mm;\\n  color: #0c74a0;\\n  font-size: 24pt;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr;\\n  grid-auto-rows: 76mm;\\n}\\narticle {\\n  display: grid;\\n  align-content: center;\\n  justify-items: center;\\n  gap: 4mm;\\n  padding: 6mm;\\n  border: 0.3mm dashed #0b3954;\\n  break-inside: avoid;\\n  text-align: center;\\n}\\narticle b {\\n  color: #0c74a0;\\n  font-size: 26pt;\\n  line-height: 1.1;\\n}\\narticle span {\\n  font-size: 13pt;\\n}\\narticle:nth-child(4n + 1) {\\n  background: #cfe7f2;\\n}");', solution: `@page {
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
  padding: 10mm;
  background: #eef7fb;
  color: #0b3954;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 8mm;
  color: #0c74a0;
  font-size: 24pt;
}
main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: 76mm;
}
article {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 4mm;
  padding: 6mm;
  border: 0.3mm dashed #0b3954;
  break-inside: avoid;
  text-align: center;
}
article b {
  color: #0c74a0;
  font-size: 26pt;
  line-height: 1.1;
}
article span {
  font-size: 13pt;
}
article:nth-child(4n + 1) {
  background: #cfe7f2;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `display`, `grid-template-columns`, `grid-auto-rows`, `align-content`, `justify-items`, `gap`, `border`, `break-inside`, `text-align`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `display`, `grid-template-columns`, `grid-auto-rows`, `align-content`, `justify-items`, `gap`, `border`, `break-inside`, `text-align`, `line-height`' } } },
    { h: { en: 'Learning cards: Six words for rain', hi: 'Seekhne ke cards: Six words for rain' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`10mm\` air inside, ground \`#fff0f3\`, letters \`#5a1230\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 8mm\`, letters \`#c92a5f\`, letters \`24pt\` big
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: 77mm\`
- **\`article\`**: a grid, the content in the middle from top to bottom, middle from left to right, \`4mm\` between them, \`6mm\` air inside, border \`0.3mm dashed #5a1230\`, never cut between two pages, text in the middle
- **\`article b\`**: letters \`#c92a5f\`, letters \`27pt\` big, line height \`1.1\`
- **\`article span\`**: letters \`13pt\` big
- **\`article:nth-child(even)\`**: ground \`#ffd3de\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`10mm\` hawa, zameen \`#fff0f3\`, akshar \`#5a1230\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 8mm\` doori, akshar \`#c92a5f\`, akshar \`24pt\` bade
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: 77mm\`
- **\`article\`**: ek grid, content upar-neeche se beech mein, left-right se beech mein, beech mein \`4mm\`, andar \`6mm\` hawa, border \`0.3mm dashed #5a1230\`, do page ke beech kabhi na kate, text beech mein
- **\`article b\`**: akshar \`#c92a5f\`, akshar \`27pt\` bade, line height \`1.1\`
- **\`article span\`**: akshar \`13pt\` bade
- **\`article:nth-child(even)\`**: zameen \`#ffd3de\`` }, html: `<section class="sheet">
  <h1>Six words for rain</h1>
  <main>
    <article>
      <b>drizzle</b>
      <span>very small drops</span>
    </article>
    <article>
      <b>shower</b>
      <span>short</span>
    </article>
    <article>
      <b>downpour</b>
      <span>suddenly a lot</span>
    </article>
    <article>
      <b>mist</b>
      <span>nearly fog</span>
    </article>
    <article>
      <b>hail</b>
      <span>ice, run</span>
    </article>
    <article>
      <b>monsoon</b>
      <span>months of it</span>
    </article>
  </main>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 10mm;\\n  background: #fff0f3;\\n  color: #5a1230;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 8mm;\\n  color: #c92a5f;\\n  font-size: 24pt;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr;\\n  grid-auto-rows: 77mm;\\n}\\narticle {\\n  display: grid;\\n  align-content: center;\\n  justify-items: center;\\n  gap: 4mm;\\n  padding: 6mm;\\n  border: 0.3mm dashed #5a1230;\\n  break-inside: avoid;\\n  text-align: center;\\n}\\narticle b {\\n  color: #c92a5f;\\n  font-size: 27pt;\\n  line-height: 1.1;\\n}\\narticle span {\\n  font-size: 13pt;\\n}\\narticle:nth-child(even) {\\n  background: #ffd3de;\\n}");', solution: `@page {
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
  padding: 10mm;
  background: #fff0f3;
  color: #5a1230;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 8mm;
  color: #c92a5f;
  font-size: 24pt;
}
main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: 77mm;
}
article {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 4mm;
  padding: 6mm;
  border: 0.3mm dashed #5a1230;
  break-inside: avoid;
  text-align: center;
}
article b {
  color: #c92a5f;
  font-size: 27pt;
  line-height: 1.1;
}
article span {
  font-size: 13pt;
}
article:nth-child(even) {
  background: #ffd3de;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `display`, `grid-template-columns`, `grid-auto-rows`, `align-content`, `justify-items`, `gap`, `border`, `break-inside`, `text-align`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `display`, `grid-template-columns`, `grid-auto-rows`, `align-content`, `justify-items`, `gap`, `border`, `break-inside`, `text-align`, `line-height`' } } },
    { h: { en: 'Learning cards: Leaves and trees', hi: 'Seekhne ke cards: Leaves and trees' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`10mm\` air inside, ground \`#f1f5ee\`, letters \`#1e3a2b\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 8mm\`, letters \`#35703f\`, letters \`24pt\` big
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: 78mm\`
- **\`article\`**: a grid, the content in the middle from top to bottom, middle from left to right, \`4mm\` between them, \`6mm\` air inside, border \`0.3mm dashed #1e3a2b\`, never cut between two pages, text in the middle
- **\`article b\`**: letters \`#35703f\`, letters \`28pt\` big, line height \`1.1\`
- **\`article span\`**: letters \`13pt\` big
- **\`article:nth-child(odd)\`**: ground \`#dbe8d6\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`10mm\` hawa, zameen \`#f1f5ee\`, akshar \`#1e3a2b\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 8mm\` doori, akshar \`#35703f\`, akshar \`24pt\` bade
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: 78mm\`
- **\`article\`**: ek grid, content upar-neeche se beech mein, left-right se beech mein, beech mein \`4mm\`, andar \`6mm\` hawa, border \`0.3mm dashed #1e3a2b\`, do page ke beech kabhi na kate, text beech mein
- **\`article b\`**: akshar \`#35703f\`, akshar \`28pt\` bade, line height \`1.1\`
- **\`article span\`**: akshar \`13pt\` bade
- **\`article:nth-child(odd)\`**: zameen \`#dbe8d6\`` }, html: `<section class="sheet">
  <h1>Leaves and trees</h1>
  <main>
    <article>
      <b>neem</b>
      <span>small teeth</span>
    </article>
    <article>
      <b>banyan</b>
      <span>roots from above</span>
    </article>
    <article>
      <b>peepal</b>
      <span>a heart with a tail</span>
    </article>
    <article>
      <b>mango</b>
      <span>long, dark</span>
    </article>
    <article>
      <b>teak</b>
      <span>as large as a plate</span>
    </article>
    <article>
      <b>ashok</b>
      <span>waves at the edge</span>
    </article>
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
h1 {

}
main {

}
article {

}
article b {

}
article span {

}
article:nth-child(odd) {

}`, test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 10mm;\\n  background: #f1f5ee;\\n  color: #1e3a2b;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 8mm;\\n  color: #35703f;\\n  font-size: 24pt;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr;\\n  grid-auto-rows: 78mm;\\n}\\narticle {\\n  display: grid;\\n  align-content: center;\\n  justify-items: center;\\n  gap: 4mm;\\n  padding: 6mm;\\n  border: 0.3mm dashed #1e3a2b;\\n  break-inside: avoid;\\n  text-align: center;\\n}\\narticle b {\\n  color: #35703f;\\n  font-size: 28pt;\\n  line-height: 1.1;\\n}\\narticle span {\\n  font-size: 13pt;\\n}\\narticle:nth-child(odd) {\\n  background: #dbe8d6;\\n}");', solution: `@page {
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
  padding: 10mm;
  background: #f1f5ee;
  color: #1e3a2b;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 8mm;
  color: #35703f;
  font-size: 24pt;
}
main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: 78mm;
}
article {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 4mm;
  padding: 6mm;
  border: 0.3mm dashed #1e3a2b;
  break-inside: avoid;
  text-align: center;
}
article b {
  color: #35703f;
  font-size: 28pt;
  line-height: 1.1;
}
article span {
  font-size: 13pt;
}
article:nth-child(odd) {
  background: #dbe8d6;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `display`, `grid-template-columns`, `grid-auto-rows`, `align-content`, `justify-items`, `gap`, `border`, `break-inside`, `text-align`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `display`, `grid-template-columns`, `grid-auto-rows`, `align-content`, `justify-items`, `gap`, `border`, `break-inside`, `text-align`, `line-height`' } } },
    { h: { en: 'Learning cards: Numbers in Hindi', hi: 'Seekhne ke cards: Numbers in Hindi' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`10mm\` air inside, ground \`#fffdf6\`, letters \`#2b2620\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 8mm\`, letters \`#8f6b20\`, letters \`24pt\` big
- **\`main\`**: a grid, two equal columns, \`grid-auto-rows: 79mm\`
- **\`article\`**: a grid, the content in the middle from top to bottom, middle from left to right, \`4mm\` between them, \`6mm\` air inside, border \`0.3mm dashed #2b2620\`, never cut between two pages, text in the middle
- **\`article b\`**: letters \`#8f6b20\`, letters \`29pt\` big, line height \`1.1\`
- **\`article span\`**: letters \`13pt\` big
- **\`article:nth-child(3n)\`**: ground \`#f3ead2\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`10mm\` hawa, zameen \`#fffdf6\`, akshar \`#2b2620\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 8mm\` doori, akshar \`#8f6b20\`, akshar \`24pt\` bade
- **\`main\`**: ek grid, do barabar column, \`grid-auto-rows: 79mm\`
- **\`article\`**: ek grid, content upar-neeche se beech mein, left-right se beech mein, beech mein \`4mm\`, andar \`6mm\` hawa, border \`0.3mm dashed #2b2620\`, do page ke beech kabhi na kate, text beech mein
- **\`article b\`**: akshar \`#8f6b20\`, akshar \`29pt\` bade, line height \`1.1\`
- **\`article span\`**: akshar \`13pt\` bade
- **\`article:nth-child(3n)\`**: zameen \`#f3ead2\`` }, html: `<section class="sheet">
  <h1>Numbers in Hindi</h1>
  <main>
    <article>
      <b>शून्य</b>
      <span>0</span>
    </article>
    <article>
      <b>दस</b>
      <span>10</span>
    </article>
    <article>
      <b>सौ</b>
      <span>100</span>
    </article>
    <article>
      <b>हज़ार</b>
      <span>1,000</span>
    </article>
    <article>
      <b>लाख</b>
      <span>100,000</span>
    </article>
    <article>
      <b>करोड़</b>
      <span>10,000,000</span>
    </article>
  </main>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 10mm;\\n  background: #fffdf6;\\n  color: #2b2620;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 8mm;\\n  color: #8f6b20;\\n  font-size: 24pt;\\n}\\nmain {\\n  display: grid;\\n  grid-template-columns: 1fr 1fr;\\n  grid-auto-rows: 79mm;\\n}\\narticle {\\n  display: grid;\\n  align-content: center;\\n  justify-items: center;\\n  gap: 4mm;\\n  padding: 6mm;\\n  border: 0.3mm dashed #2b2620;\\n  break-inside: avoid;\\n  text-align: center;\\n}\\narticle b {\\n  color: #8f6b20;\\n  font-size: 29pt;\\n  line-height: 1.1;\\n}\\narticle span {\\n  font-size: 13pt;\\n}\\narticle:nth-child(3n) {\\n  background: #f3ead2;\\n}");', solution: `@page {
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
  padding: 10mm;
  background: #fffdf6;
  color: #2b2620;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 8mm;
  color: #8f6b20;
  font-size: 24pt;
}
main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: 79mm;
}
article {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 4mm;
  padding: 6mm;
  border: 0.3mm dashed #2b2620;
  break-inside: avoid;
  text-align: center;
}
article b {
  color: #8f6b20;
  font-size: 29pt;
  line-height: 1.1;
}
article span {
  font-size: 13pt;
}
article:nth-child(3n) {
  background: #f3ead2;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `display`, `grid-template-columns`, `grid-auto-rows`, `align-content`, `justify-items`, `gap`, `border`, `break-inside`, `text-align`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `display`, `grid-template-columns`, `grid-auto-rows`, `align-content`, `justify-items`, `gap`, `border`, `break-inside`, `text-align`, `line-height`' } } },
    { h: { en: 'Picture with numbers: What a kitchen throws away', hi: 'Number wali picture: What a kitchen throws away' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#effaf5\`, letters \`#12403a\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 16mm\`, letters \`40pt\` big, line height \`1.02\`, distance between the letters \`-0.03em\`
- **\`ul\`**: a grid, \`9mm\` between them, no margin, no padding, no points
- **\`li\`**: a grid, columns \`1fr auto\`, \`2mm 6mm\` between them, all stand at the bottom
- **\`li span\`**: letters \`16pt\` big
- **\`li b\`**: letters \`#0f7f66\`, letters \`30pt\` big, line height \`1\`
- **\`li i\`**: from the first to the last column, \`9mm\` high, corners \`0mm\`, ground \`linear-gradient(#0f7f66, #0f7f66) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #cdeee2\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#effaf5\`, akshar \`#12403a\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 16mm\` doori, akshar \`40pt\` bade, line height \`1.02\`, aksharon ke beech \`-0.03em\`
- **\`ul\`**: ek grid, beech mein \`9mm\`, bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`1fr auto\`, beech mein \`2mm 6mm\`, sab neeche khade
- **\`li span\`**: akshar \`16pt\` bade
- **\`li b\`**: akshar \`#0f7f66\`, akshar \`30pt\` bade, line height \`1\`
- **\`li i\`**: pehle se aakhri column tak, \`9mm\` ooncha, kone \`0mm\`, zameen \`linear-gradient(#0f7f66, #0f7f66) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #cdeee2\`` }, html: `<section class="sheet">
  <h1>What a kitchen throws away</h1>
  <ul>
    <li style="--v: 32">
      <span>Bread</span>
      <b>32</b>
      <i>
      </i>
    </li>
    <li style="--v: 27">
      <span>Vegetables</span>
      <b>27</b>
      <i>
      </i>
    </li>
    <li style="--v: 14">
      <span>Rice</span>
      <b>14</b>
      <i>
      </i>
    </li>
    <li style="--v: 9">
      <span>Things nobody recognised</span>
      <b>9</b>
      <i>
      </i>
    </li>
  </ul>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #effaf5;\\n  color: #12403a;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 16mm;\\n  font-size: 40pt;\\n  line-height: 1.02;\\n  letter-spacing: -0.03em;\\n}\\nul {\\n  display: grid;\\n  gap: 9mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 1fr auto;\\n  gap: 2mm 6mm;\\n  align-items: end;\\n}\\nli span {\\n  font-size: 16pt;\\n}\\nli b {\\n  color: #0f7f66;\\n  font-size: 30pt;\\n  line-height: 1;\\n}\\nli i {\\n  grid-column: 1 / -1;\\n  height: 9mm;\\n  border-radius: 0mm;\\n  background: linear-gradient(#0f7f66, #0f7f66) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #cdeee2;\\n}");', solution: `@page {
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
  background: #effaf5;
  color: #12403a;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 16mm;
  font-size: 40pt;
  line-height: 1.02;
  letter-spacing: -0.03em;
}
ul {
  display: grid;
  gap: 9mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2mm 6mm;
  align-items: end;
}
li span {
  font-size: 16pt;
}
li b {
  color: #0f7f66;
  font-size: 30pt;
  line-height: 1;
}
li i {
  grid-column: 1 / -1;
  height: 9mm;
  border-radius: 0mm;
  background: linear-gradient(#0f7f66, #0f7f66) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #cdeee2;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `gap`, `list-style`, `grid-template-columns`, `align-items`, `grid-column`, `border-radius`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `gap`, `list-style`, `grid-template-columns`, `align-items`, `grid-column`, `border-radius`' } } },
    { h: { en: 'Picture with numbers: Why people open an app', hi: 'Number wali picture: Why people open an app' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#f5f3ff\`, letters \`#2e2466\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 16mm\`, letters \`41pt\` big, line height \`1.02\`, distance between the letters \`-0.03em\`
- **\`ul\`**: a grid, \`10mm\` between them, no margin, no padding, no points
- **\`li\`**: a grid, columns \`1fr auto\`, \`2mm 6mm\` between them, all stand at the bottom
- **\`li span\`**: letters \`16pt\` big
- **\`li b\`**: letters \`#5f3fe0\`, letters \`32pt\` big, line height \`1\`
- **\`li i\`**: from the first to the last column, \`10mm\` high, corners \`99mm\`, ground \`linear-gradient(#5f3fe0, #5f3fe0) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #dfd8ff\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#f5f3ff\`, akshar \`#2e2466\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 16mm\` doori, akshar \`41pt\` bade, line height \`1.02\`, aksharon ke beech \`-0.03em\`
- **\`ul\`**: ek grid, beech mein \`10mm\`, bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`1fr auto\`, beech mein \`2mm 6mm\`, sab neeche khade
- **\`li span\`**: akshar \`16pt\` bade
- **\`li b\`**: akshar \`#5f3fe0\`, akshar \`32pt\` bade, line height \`1\`
- **\`li i\`**: pehle se aakhri column tak, \`10mm\` ooncha, kone \`99mm\`, zameen \`linear-gradient(#5f3fe0, #5f3fe0) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #dfd8ff\`` }, html: `<section class="sheet">
  <h1>Why people open an app</h1>
  <ul>
    <li style="--v: 44">
      <span>A message</span>
      <b>44</b>
      <i>
      </i>
    </li>
    <li style="--v: 38">
      <span>Boredom</span>
      <b>38</b>
      <i>
      </i>
    </li>
    <li style="--v: 11">
      <span>The time</span>
      <b>11</b>
      <i>
      </i>
    </li>
    <li style="--v: 7">
      <span>They forgot why</span>
      <b>7</b>
      <i>
      </i>
    </li>
  </ul>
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
h1 {

}
ul {

}
li {

}
li span {

}
li b {

}
li i {

}`, test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #f5f3ff;\\n  color: #2e2466;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 16mm;\\n  font-size: 41pt;\\n  line-height: 1.02;\\n  letter-spacing: -0.03em;\\n}\\nul {\\n  display: grid;\\n  gap: 10mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 1fr auto;\\n  gap: 2mm 6mm;\\n  align-items: end;\\n}\\nli span {\\n  font-size: 16pt;\\n}\\nli b {\\n  color: #5f3fe0;\\n  font-size: 32pt;\\n  line-height: 1;\\n}\\nli i {\\n  grid-column: 1 / -1;\\n  height: 10mm;\\n  border-radius: 99mm;\\n  background: linear-gradient(#5f3fe0, #5f3fe0) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #dfd8ff;\\n}");', solution: `@page {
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
  background: #f5f3ff;
  color: #2e2466;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 16mm;
  font-size: 41pt;
  line-height: 1.02;
  letter-spacing: -0.03em;
}
ul {
  display: grid;
  gap: 10mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2mm 6mm;
  align-items: end;
}
li span {
  font-size: 16pt;
}
li b {
  color: #5f3fe0;
  font-size: 32pt;
  line-height: 1;
}
li i {
  grid-column: 1 / -1;
  height: 10mm;
  border-radius: 99mm;
  background: linear-gradient(#5f3fe0, #5f3fe0) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #dfd8ff;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `gap`, `list-style`, `grid-template-columns`, `align-items`, `grid-column`, `border-radius`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `gap`, `list-style`, `grid-template-columns`, `align-items`, `grid-column`, `border-radius`' } } },
    { h: { en: 'Picture with numbers: Who drinks what at six', hi: 'Number wali picture: Who drinks what at six' } },
    { result: 10 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#fff8df\`, letters \`#3a3000\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 16mm\`, letters \`42pt\` big, line height \`1.02\`, distance between the letters \`-0.03em\`
- **\`ul\`**: a grid, \`11mm\` between them, no margin, no padding, no points
- **\`li\`**: a grid, columns \`1fr auto\`, \`2mm 6mm\` between them, all stand at the bottom
- **\`li span\`**: letters \`16pt\` big
- **\`li b\`**: letters \`#e0a400\`, letters \`34pt\` big, line height \`1\`
- **\`li i\`**: from the first to the last column, \`11mm\` high, corners \`2mm\`, ground \`linear-gradient(#e0a400, #e0a400) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #fbe9a6\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#fff8df\`, akshar \`#3a3000\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 16mm\` doori, akshar \`42pt\` bade, line height \`1.02\`, aksharon ke beech \`-0.03em\`
- **\`ul\`**: ek grid, beech mein \`11mm\`, bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`1fr auto\`, beech mein \`2mm 6mm\`, sab neeche khade
- **\`li span\`**: akshar \`16pt\` bade
- **\`li b\`**: akshar \`#e0a400\`, akshar \`34pt\` bade, line height \`1\`
- **\`li i\`**: pehle se aakhri column tak, \`11mm\` ooncha, kone \`2mm\`, zameen \`linear-gradient(#e0a400, #e0a400) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #fbe9a6\`` }, html: `<section class="sheet">
  <h1>Who drinks what at six</h1>
  <ul>
    <li style="--v: 61">
      <span>Tea</span>
      <b>61</b>
      <i>
      </i>
    </li>
    <li style="--v: 24">
      <span>Coffee</span>
      <b>24</b>
      <i>
      </i>
    </li>
    <li style="--v: 12">
      <span>Water</span>
      <b>12</b>
      <i>
      </i>
    </li>
    <li style="--v: 3">
      <span>Nothing, asleep</span>
      <b>3</b>
      <i>
      </i>
    </li>
  </ul>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #fff8df;\\n  color: #3a3000;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 16mm;\\n  font-size: 42pt;\\n  line-height: 1.02;\\n  letter-spacing: -0.03em;\\n}\\nul {\\n  display: grid;\\n  gap: 11mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 1fr auto;\\n  gap: 2mm 6mm;\\n  align-items: end;\\n}\\nli span {\\n  font-size: 16pt;\\n}\\nli b {\\n  color: #e0a400;\\n  font-size: 34pt;\\n  line-height: 1;\\n}\\nli i {\\n  grid-column: 1 / -1;\\n  height: 11mm;\\n  border-radius: 2mm;\\n  background: linear-gradient(#e0a400, #e0a400) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #fbe9a6;\\n}");', solution: `@page {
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
  background: #fff8df;
  color: #3a3000;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 16mm;
  font-size: 42pt;
  line-height: 1.02;
  letter-spacing: -0.03em;
}
ul {
  display: grid;
  gap: 11mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2mm 6mm;
  align-items: end;
}
li span {
  font-size: 16pt;
}
li b {
  color: #e0a400;
  font-size: 34pt;
  line-height: 1;
}
li i {
  grid-column: 1 / -1;
  height: 11mm;
  border-radius: 2mm;
  background: linear-gradient(#e0a400, #e0a400) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #fbe9a6;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `gap`, `list-style`, `grid-template-columns`, `align-items`, `grid-column`, `border-radius`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `gap`, `list-style`, `grid-template-columns`, `align-items`, `grid-column`, `border-radius`' } } },
    { h: { en: 'Picture with numbers: Where the light goes', hi: 'Number wali picture: Where the light goes' } },
    { result: 11 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`210mm 297mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#15122b\`, letters \`#f5efff\`, font \`12pt/1.45 system-ui, sans-serif\`, colours also on paper
- **\`h1\`**: outer distance \`0 0 16mm\`, letters \`43pt\` big, line height \`1.02\`, distance between the letters \`-0.03em\`
- **\`ul\`**: a grid, \`12mm\` between them, no margin, no padding, no points
- **\`li\`**: a grid, columns \`1fr auto\`, \`2mm 6mm\` between them, all stand at the bottom
- **\`li span\`**: letters \`16pt\` big
- **\`li b\`**: letters \`#ff9d5c\`, letters \`36pt\` big, line height \`1\`
- **\`li i\`**: from the first to the last column, \`12mm\` high, corners \`4mm\`, ground \`linear-gradient(#ff9d5c, #ff9d5c) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #28224a\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`210mm 297mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#15122b\`, akshar \`#f5efff\`, font \`12pt/1.45 system-ui, sans-serif\`, rang kaagaz par bhi
- **\`h1\`**: bahar \`0 0 16mm\` doori, akshar \`43pt\` bade, line height \`1.02\`, aksharon ke beech \`-0.03em\`
- **\`ul\`**: ek grid, beech mein \`12mm\`, bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`1fr auto\`, beech mein \`2mm 6mm\`, sab neeche khade
- **\`li span\`**: akshar \`16pt\` bade
- **\`li b\`**: akshar \`#ff9d5c\`, akshar \`36pt\` bade, line height \`1\`
- **\`li i\`**: pehle se aakhri column tak, \`12mm\` ooncha, kone \`4mm\`, zameen \`linear-gradient(#ff9d5c, #ff9d5c) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #28224a\`` }, html: `<section class="sheet">
  <h1>Where the light goes</h1>
  <ul>
    <li style="--v: 48">
      <span>Street</span>
      <b>48</b>
      <i>
      </i>
    </li>
    <li style="--v: 29">
      <span>Shops</span>
      <b>29</b>
      <i>
      </i>
    </li>
    <li style="--v: 15">
      <span>Windows</span>
      <b>15</b>
      <i>
      </i>
    </li>
    <li style="--v: 8">
      <span>Up, for nobody</span>
      <b>8</b>
      <i>
      </i>
    </li>
  </ul>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 210mm 297mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #15122b;\\n  color: #f5efff;\\n  font: 12pt/1.45 system-ui, sans-serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0 0 16mm;\\n  font-size: 43pt;\\n  line-height: 1.02;\\n  letter-spacing: -0.03em;\\n}\\nul {\\n  display: grid;\\n  gap: 12mm;\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: 1fr auto;\\n  gap: 2mm 6mm;\\n  align-items: end;\\n}\\nli span {\\n  font-size: 16pt;\\n}\\nli b {\\n  color: #ff9d5c;\\n  font-size: 36pt;\\n  line-height: 1;\\n}\\nli i {\\n  grid-column: 1 / -1;\\n  height: 12mm;\\n  border-radius: 4mm;\\n  background: linear-gradient(#ff9d5c, #ff9d5c) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #28224a;\\n}");', solution: `@page {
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
  background: #15122b;
  color: #f5efff;
  font: 12pt/1.45 system-ui, sans-serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0 0 16mm;
  font-size: 43pt;
  line-height: 1.02;
  letter-spacing: -0.03em;
}
ul {
  display: grid;
  gap: 12mm;
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2mm 6mm;
  align-items: end;
}
li span {
  font-size: 16pt;
}
li b {
  color: #ff9d5c;
  font-size: 36pt;
  line-height: 1;
}
li i {
  grid-column: 1 / -1;
  height: 12mm;
  border-radius: 4mm;
  background: linear-gradient(#ff9d5c, #ff9d5c) 0 0 / calc(var(--v) * 1%) 100% no-repeat, #28224a;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `gap`, `list-style`, `grid-template-columns`, `align-items`, `grid-column`, `border-radius`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `letter-spacing`, `display`, `gap`, `list-style`, `grid-template-columns`, `align-items`, `grid-column`, `border-radius`' } } },
  ],
};
