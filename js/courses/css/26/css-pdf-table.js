export default {
  id: 'css-pdf-table',
  title: { en: 'PDFs: menus, recipes, labels', hi: 'PDF: menu, recipe, label' },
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
    { h: { en: 'Menu: Kitchen Table', hi: 'Menu: Kitchen Table' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`14mm\` air inside, ground \`#fffdf6\`, letters \`#2b2620\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`h1\`**: no margin, letters \`#8f6b20\`, text in the middle, letters \`32pt\` big, weight \`400\`, line height \`1.1\`
- **\`.sheet > p\`**: outer distance \`2mm 0 12mm\`, text in the middle, italic
- **\`ul\`**: no margin, no padding, no points
- **\`li\`**: a grid, columns \`auto 1fr auto\`, \`0 2mm\` between them, \`6mm\` distance below, letters \`13pt\` big
- **\`li i\`**: line below \`0.4mm dotted #8f6b20\`
- **\`li span\`**: letters \`#8f6b20\`, weight \`700\`
- **\`li small\`**: from the first to the last column, letters \`10pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`14mm\` hawa, zameen \`#fffdf6\`, akshar \`#2b2620\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`h1\`**: bina margin, akshar \`#8f6b20\`, text beech mein, akshar \`32pt\` bade, motai \`400\`, line height \`1.1\`
- **\`.sheet > p\`**: bahar \`2mm 0 12mm\` doori, text beech mein, tirchhe akshar
- **\`ul\`**: bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`auto 1fr auto\`, beech mein \`0 2mm\`, neeche \`6mm\` doori, akshar \`13pt\` bade
- **\`li i\`**: neeche line \`0.4mm dotted #8f6b20\`
- **\`li span\`**: akshar \`#8f6b20\`, motai \`700\`
- **\`li small\`**: pehle se aakhri column tak, akshar \`10pt\` bade` }, html: `<section class="sheet">
  <h1>Kitchen Table</h1>
  <p>what the market had at five</p>
  <ul>
    <li>
      <b>Lemon rice</b>
      <i>
      </i>
      <span>180</span>
      <small>peanuts, curry leaves</small>
    </li>
    <li>
      <b>Fish, raw mango</b>
      <i>
      </i>
      <span>420</span>
      <small>the net was lucky</small>
    </li>
    <li>
      <b>Burnt banana</b>
      <i>
      </i>
      <span>150</span>
      <small>sorry, not sorry</small>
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
.sheet > p {

}
ul {

}
li {

}
li i {

}
li span {

}
li small {

}`, test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 14mm;\\n  background: #fffdf6;\\n  color: #2b2620;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0;\\n  color: #8f6b20;\\n  text-align: center;\\n  font-size: 32pt;\\n  font-weight: 400;\\n  line-height: 1.1;\\n}\\n.sheet > p {\\n  margin: 2mm 0 12mm;\\n  text-align: center;\\n  font-style: italic;\\n}\\nul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: auto 1fr auto;\\n  gap: 0 2mm;\\n  margin-bottom: 6mm;\\n  font-size: 13pt;\\n}\\nli i {\\n  border-bottom: 0.4mm dotted #8f6b20;\\n}\\nli span {\\n  color: #8f6b20;\\n  font-weight: 700;\\n}\\nli small {\\n  grid-column: 1 / -1;\\n  font-size: 10pt;\\n}");', solution: `@page {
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
  padding: 14mm;
  background: #fffdf6;
  color: #2b2620;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0;
  color: #8f6b20;
  text-align: center;
  font-size: 32pt;
  font-weight: 400;
  line-height: 1.1;
}
.sheet > p {
  margin: 2mm 0 12mm;
  text-align: center;
  font-style: italic;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0 2mm;
  margin-bottom: 6mm;
  font-size: 13pt;
}
li i {
  border-bottom: 0.4mm dotted #8f6b20;
}
li span {
  color: #8f6b20;
  font-weight: 700;
}
li small {
  grid-column: 1 / -1;
  font-size: 10pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `text-align`, `font-size`, `font-weight`, `line-height`, `font-style`, `list-style`, `display`, `grid-template-columns`, `gap`, `margin-bottom`, `border-bottom`, `grid-column`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `text-align`, `font-size`, `font-weight`, `line-height`, `font-style`, `list-style`, `display`, `grid-template-columns`, `gap`, `margin-bottom`, `border-bottom`, `grid-column`' } } },
    { h: { en: 'Menu: Night Shift', hi: 'Menu: Night Shift' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`14mm\` air inside, ground \`#0f1a2b\`, letters \`#f3ead7\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`h1\`**: no margin, letters \`#d1ab5e\`, text in the middle, letters \`34pt\` big, weight \`400\`, line height \`1.1\`
- **\`.sheet > p\`**: outer distance \`2mm 0 12mm\`, text in the middle, italic
- **\`ul\`**: no margin, no padding, no points
- **\`li\`**: a grid, columns \`auto 1fr auto\`, \`0 2mm\` between them, \`7mm\` distance below, letters \`13pt\` big
- **\`li i\`**: line below \`0.4mm dotted #d1ab5e\`
- **\`li span\`**: letters \`#d1ab5e\`, weight \`700\`
- **\`li small\`**: from the first to the last column, letters \`10pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`14mm\` hawa, zameen \`#0f1a2b\`, akshar \`#f3ead7\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`h1\`**: bina margin, akshar \`#d1ab5e\`, text beech mein, akshar \`34pt\` bade, motai \`400\`, line height \`1.1\`
- **\`.sheet > p\`**: bahar \`2mm 0 12mm\` doori, text beech mein, tirchhe akshar
- **\`ul\`**: bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`auto 1fr auto\`, beech mein \`0 2mm\`, neeche \`7mm\` doori, akshar \`13pt\` bade
- **\`li i\`**: neeche line \`0.4mm dotted #d1ab5e\`
- **\`li span\`**: akshar \`#d1ab5e\`, motai \`700\`
- **\`li small\`**: pehle se aakhri column tak, akshar \`10pt\` bade` }, html: `<section class="sheet">
  <h1>Night Shift</h1>
  <p>for people who are awake</p>
  <ul>
    <li>
      <b>Double, no talk</b>
      <i>
      </i>
      <span>90</span>
      <small>two minutes</small>
    </li>
    <li>
      <b>Long, with biscuit</b>
      <i>
      </i>
      <span>120</span>
      <small>for reading</small>
    </li>
    <li>
      <b>Tea for the brave</b>
      <i>
      </i>
      <span>60</span>
      <small>ginger, a lot</small>
    </li>
  </ul>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 14mm;\\n  background: #0f1a2b;\\n  color: #f3ead7;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0;\\n  color: #d1ab5e;\\n  text-align: center;\\n  font-size: 34pt;\\n  font-weight: 400;\\n  line-height: 1.1;\\n}\\n.sheet > p {\\n  margin: 2mm 0 12mm;\\n  text-align: center;\\n  font-style: italic;\\n}\\nul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: auto 1fr auto;\\n  gap: 0 2mm;\\n  margin-bottom: 7mm;\\n  font-size: 13pt;\\n}\\nli i {\\n  border-bottom: 0.4mm dotted #d1ab5e;\\n}\\nli span {\\n  color: #d1ab5e;\\n  font-weight: 700;\\n}\\nli small {\\n  grid-column: 1 / -1;\\n  font-size: 10pt;\\n}");', solution: `@page {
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
  padding: 14mm;
  background: #0f1a2b;
  color: #f3ead7;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0;
  color: #d1ab5e;
  text-align: center;
  font-size: 34pt;
  font-weight: 400;
  line-height: 1.1;
}
.sheet > p {
  margin: 2mm 0 12mm;
  text-align: center;
  font-style: italic;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0 2mm;
  margin-bottom: 7mm;
  font-size: 13pt;
}
li i {
  border-bottom: 0.4mm dotted #d1ab5e;
}
li span {
  color: #d1ab5e;
  font-weight: 700;
}
li small {
  grid-column: 1 / -1;
  font-size: 10pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `text-align`, `font-size`, `font-weight`, `line-height`, `font-style`, `list-style`, `display`, `grid-template-columns`, `gap`, `margin-bottom`, `border-bottom`, `grid-column`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `text-align`, `font-size`, `font-weight`, `line-height`, `font-style`, `list-style`, `display`, `grid-template-columns`, `gap`, `margin-bottom`, `border-bottom`, `grid-column`' } } },
    { h: { en: 'Menu: Leaf Bar', hi: 'Menu: Leaf Bar' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`14mm\` air inside, ground \`#effaf5\`, letters \`#12403a\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`h1\`**: no margin, letters \`#0f7f66\`, text in the middle, letters \`36pt\` big, weight \`400\`, line height \`1.1\`
- **\`.sheet > p\`**: outer distance \`2mm 0 12mm\`, text in the middle, italic
- **\`ul\`**: no margin, no padding, no points
- **\`li\`**: a grid, columns \`auto 1fr auto\`, \`0 2mm\` between them, \`8mm\` distance below, letters \`13pt\` big
- **\`li i\`**: line below \`0.4mm dotted #0f7f66\`
- **\`li span\`**: letters \`#0f7f66\`, weight \`700\`
- **\`li small\`**: from the first to the last column, letters \`10pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`14mm\` hawa, zameen \`#effaf5\`, akshar \`#12403a\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`h1\`**: bina margin, akshar \`#0f7f66\`, text beech mein, akshar \`36pt\` bade, motai \`400\`, line height \`1.1\`
- **\`.sheet > p\`**: bahar \`2mm 0 12mm\` doori, text beech mein, tirchhe akshar
- **\`ul\`**: bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`auto 1fr auto\`, beech mein \`0 2mm\`, neeche \`8mm\` doori, akshar \`13pt\` bade
- **\`li i\`**: neeche line \`0.4mm dotted #0f7f66\`
- **\`li span\`**: akshar \`#0f7f66\`, motai \`700\`
- **\`li small\`**: pehle se aakhri column tak, akshar \`10pt\` bade` }, html: `<section class="sheet">
  <h1>Leaf Bar</h1>
  <p>cold, green, quick</p>
  <ul>
    <li>
      <b>Mint and lime</b>
      <i>
      </i>
      <span>110</span>
      <small>ice from today</small>
    </li>
    <li>
      <b>Cucumber cooler</b>
      <i>
      </i>
      <span>130</span>
      <small>with salt</small>
    </li>
    <li>
      <b>Coconut, whole</b>
      <i>
      </i>
      <span>80</span>
      <small>you get a spoon</small>
    </li>
  </ul>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 14mm;\\n  background: #effaf5;\\n  color: #12403a;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0;\\n  color: #0f7f66;\\n  text-align: center;\\n  font-size: 36pt;\\n  font-weight: 400;\\n  line-height: 1.1;\\n}\\n.sheet > p {\\n  margin: 2mm 0 12mm;\\n  text-align: center;\\n  font-style: italic;\\n}\\nul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: auto 1fr auto;\\n  gap: 0 2mm;\\n  margin-bottom: 8mm;\\n  font-size: 13pt;\\n}\\nli i {\\n  border-bottom: 0.4mm dotted #0f7f66;\\n}\\nli span {\\n  color: #0f7f66;\\n  font-weight: 700;\\n}\\nli small {\\n  grid-column: 1 / -1;\\n  font-size: 10pt;\\n}");', solution: `@page {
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
  padding: 14mm;
  background: #effaf5;
  color: #12403a;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0;
  color: #0f7f66;
  text-align: center;
  font-size: 36pt;
  font-weight: 400;
  line-height: 1.1;
}
.sheet > p {
  margin: 2mm 0 12mm;
  text-align: center;
  font-style: italic;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0 2mm;
  margin-bottom: 8mm;
  font-size: 13pt;
}
li i {
  border-bottom: 0.4mm dotted #0f7f66;
}
li span {
  color: #0f7f66;
  font-weight: 700;
}
li small {
  grid-column: 1 / -1;
  font-size: 10pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `text-align`, `font-size`, `font-weight`, `line-height`, `font-style`, `list-style`, `display`, `grid-template-columns`, `gap`, `margin-bottom`, `border-bottom`, `grid-column`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `text-align`, `font-size`, `font-weight`, `line-height`, `font-style`, `list-style`, `display`, `grid-template-columns`, `gap`, `margin-bottom`, `border-bottom`, `grid-column`' } } },
    { h: { en: 'Menu: Oven', hi: 'Menu: Oven' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 210mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, what sticks out is cut off, \`14mm\` air inside, ground \`#fff1e8\`, letters \`#5b2e20\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`h1\`**: no margin, letters \`#d4501f\`, text in the middle, letters \`38pt\` big, weight \`400\`, line height \`1.1\`
- **\`.sheet > p\`**: outer distance \`2mm 0 12mm\`, text in the middle, italic
- **\`ul\`**: no margin, no padding, no points
- **\`li\`**: a grid, columns \`auto 1fr auto\`, \`0 2mm\` between them, \`9mm\` distance below, letters \`13pt\` big
- **\`li i\`**: line below \`0.4mm dotted #d4501f\`
- **\`li span\`**: letters \`#d4501f\`, weight \`700\`
- **\`li small\`**: from the first to the last column, letters \`10pt\` big`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 210mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`14mm\` hawa, zameen \`#fff1e8\`, akshar \`#5b2e20\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`h1\`**: bina margin, akshar \`#d4501f\`, text beech mein, akshar \`38pt\` bade, motai \`400\`, line height \`1.1\`
- **\`.sheet > p\`**: bahar \`2mm 0 12mm\` doori, text beech mein, tirchhe akshar
- **\`ul\`**: bina margin, bina padding, bina points
- **\`li\`**: ek grid, column \`auto 1fr auto\`, beech mein \`0 2mm\`, neeche \`9mm\` doori, akshar \`13pt\` bade
- **\`li i\`**: neeche line \`0.4mm dotted #d4501f\`
- **\`li span\`**: akshar \`#d4501f\`, motai \`700\`
- **\`li small\`**: pehle se aakhri column tak, akshar \`10pt\` bade` }, html: `<section class="sheet">
  <h1>Oven</h1>
  <p>until it is gone</p>
  <ul>
    <li>
      <b>Croissant</b>
      <i>
      </i>
      <span>70</span>
      <small>27 layers</small>
    </li>
    <li>
      <b>Walnut loaf</b>
      <i>
      </i>
      <span>210</span>
      <small>weighs a kilo</small>
    </li>
    <li>
      <b>Broken cookies</b>
      <i>
      </i>
      <span>40</span>
      <small>same taste</small>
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
.sheet > p {

}
ul {

}
li {

}
li i {

}
li span {

}
li small {

}`, test: 'return sheet("@page {\\n  size: 148mm 210mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 14mm;\\n  background: #fff1e8;\\n  color: #5b2e20;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\nh1 {\\n  margin: 0;\\n  color: #d4501f;\\n  text-align: center;\\n  font-size: 38pt;\\n  font-weight: 400;\\n  line-height: 1.1;\\n}\\n.sheet > p {\\n  margin: 2mm 0 12mm;\\n  text-align: center;\\n  font-style: italic;\\n}\\nul {\\n  margin: 0;\\n  padding: 0;\\n  list-style: none;\\n}\\nli {\\n  display: grid;\\n  grid-template-columns: auto 1fr auto;\\n  gap: 0 2mm;\\n  margin-bottom: 9mm;\\n  font-size: 13pt;\\n}\\nli i {\\n  border-bottom: 0.4mm dotted #d4501f;\\n}\\nli span {\\n  color: #d4501f;\\n  font-weight: 700;\\n}\\nli small {\\n  grid-column: 1 / -1;\\n  font-size: 10pt;\\n}");', solution: `@page {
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
  padding: 14mm;
  background: #fff1e8;
  color: #5b2e20;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
h1 {
  margin: 0;
  color: #d4501f;
  text-align: center;
  font-size: 38pt;
  font-weight: 400;
  line-height: 1.1;
}
.sheet > p {
  margin: 2mm 0 12mm;
  text-align: center;
  font-style: italic;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 0 2mm;
  margin-bottom: 9mm;
  font-size: 13pt;
}
li i {
  border-bottom: 0.4mm dotted #d4501f;
}
li span {
  color: #d4501f;
  font-weight: 700;
}
li small {
  grid-column: 1 / -1;
  font-size: 10pt;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `text-align`, `font-size`, `font-weight`, `line-height`, `font-style`, `list-style`, `display`, `grid-template-columns`, `gap`, `margin-bottom`, `border-bottom`, `grid-column`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `text-align`, `font-size`, `font-weight`, `line-height`, `font-style`, `list-style`, `display`, `grid-template-columns`, `gap`, `margin-bottom`, `border-bottom`, `grid-column`' } } },
    { h: { en: 'Recipe card: Lemon rice', hi: 'Recipe card: Lemon rice' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 105mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`104.8mm\` high, padding and border count into the width, what sticks out is cut off, \`9mm\` air inside, ground \`#fff1e8\`, letters \`#5b2e20\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`44mm 1fr\`, \`grid-template-rows: auto 1fr\`, \`6mm 8mm\` between them, line on the left \`4mm solid #d4501f\`
- **\`header\`**: from the first to the last column, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, line below \`0.4mm solid #d4501f\`, \`3mm\` air below
- **\`h1\`**: no margin, letters \`22pt\` big, line height \`1.1\`
- **\`header b\`**: \`1.5mm 4mm\` air inside, ends round like a pill (\`99px\`), ground \`#d4501f\`, letters \`#ffffff\`, letters \`11pt\` big
- **\`ul\`**: no margin, \`4mm\` air inside, ground \`#ffdcc8\`, no points, letters \`11pt\` big
- **\`li\`**: \`1mm 0\` air inside
- **\`.sheet > p\`**: no margin`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 105mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`104.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`9mm\` hawa, zameen \`#fff1e8\`, akshar \`#5b2e20\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`44mm 1fr\`, \`grid-template-rows: auto 1fr\`, beech mein \`6mm 8mm\`, left mein line \`4mm solid #d4501f\`
- **\`header\`**: pehle se aakhri column tak, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, neeche line \`0.4mm solid #d4501f\`, neeche \`3mm\` hawa
- **\`h1\`**: bina margin, akshar \`22pt\` bade, line height \`1.1\`
- **\`header b\`**: andar \`1.5mm 4mm\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#d4501f\`, akshar \`#ffffff\`, akshar \`11pt\` bade
- **\`ul\`**: bina margin, andar \`4mm\` hawa, zameen \`#ffdcc8\`, bina points, akshar \`11pt\` bade
- **\`li\`**: andar \`1mm 0\` hawa
- **\`.sheet > p\`**: bina margin` }, html: `<section class="sheet">
  <header>
    <h1>Lemon rice</h1>
    <b>15 min</b>
  </header>
  <ul>
    <li>Cooked rice, 300 g</li>
    <li>Two lemons</li>
    <li>Peanuts</li>
    <li>Mustard seeds</li>
  </ul>
  <p>Heat the oil, wait until the seeds jump. Peanuts, then rice, then the lemons. Eat it cold the next morning too.</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 148mm 105mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 104.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 9mm;\\n  background: #fff1e8;\\n  color: #5b2e20;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 44mm 1fr;\\n  grid-template-rows: auto 1fr;\\n  gap: 6mm 8mm;\\n  border-left: 4mm solid #d4501f;\\n}\\nheader {\\n  grid-column: 1 / -1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  border-bottom: 0.4mm solid #d4501f;\\n  padding-bottom: 3mm;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 22pt;\\n  line-height: 1.1;\\n}\\nheader b {\\n  padding: 1.5mm 4mm;\\n  border-radius: 99px;\\n  background: #d4501f;\\n  color: #ffffff;\\n  font-size: 11pt;\\n}\\nul {\\n  margin: 0;\\n  padding: 4mm;\\n  background: #ffdcc8;\\n  list-style: none;\\n  font-size: 11pt;\\n}\\nli {\\n  padding: 1mm 0;\\n}\\n.sheet > p {\\n  margin: 0;\\n}");', solution: `@page {
  size: 148mm 105mm;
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
  height: 104.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 9mm;
  background: #fff1e8;
  color: #5b2e20;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 44mm 1fr;
  grid-template-rows: auto 1fr;
  gap: 6mm 8mm;
  border-left: 4mm solid #d4501f;
}
header {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 0.4mm solid #d4501f;
  padding-bottom: 3mm;
}
h1 {
  margin: 0;
  font-size: 22pt;
  line-height: 1.1;
}
header b {
  padding: 1.5mm 4mm;
  border-radius: 99px;
  background: #d4501f;
  color: #ffffff;
  font-size: 11pt;
}
ul {
  margin: 0;
  padding: 4mm;
  background: #ffdcc8;
  list-style: none;
  font-size: 11pt;
}
li {
  padding: 1mm 0;
}
.sheet > p {
  margin: 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `grid-template-rows`, `gap`, `border-left`, `grid-column`, `justify-content`, `align-items`, `border-bottom`, `padding-bottom`, `font-size`, `line-height`, `border-radius`, `list-style`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `grid-template-rows`, `gap`, `border-left`, `grid-column`, `justify-content`, `align-items`, `border-bottom`, `padding-bottom`, `font-size`, `line-height`, `border-radius`, `list-style`' } } },
    { h: { en: 'Recipe card: Green chutney', hi: 'Recipe card: Green chutney' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 105mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`104.8mm\` high, padding and border count into the width, what sticks out is cut off, \`9mm\` air inside, ground \`#f1f5ee\`, letters \`#1e3a2b\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`45mm 1fr\`, \`grid-template-rows: auto 1fr\`, \`6mm 8mm\` between them, line on the left \`5mm solid #35703f\`
- **\`header\`**: from the first to the last column, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, line below \`0.4mm solid #35703f\`, \`3mm\` air below
- **\`h1\`**: no margin, letters \`22pt\` big, line height \`1.1\`
- **\`header b\`**: \`1.5mm 4mm\` air inside, ends round like a pill (\`99px\`), ground \`#35703f\`, letters \`#ffffff\`, letters \`11pt\` big
- **\`ul\`**: no margin, \`4mm\` air inside, ground \`#dbe8d6\`, no points, letters \`11pt\` big
- **\`li\`**: \`1mm 0\` air inside
- **\`.sheet > p\`**: no margin`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 105mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`104.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`9mm\` hawa, zameen \`#f1f5ee\`, akshar \`#1e3a2b\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`45mm 1fr\`, \`grid-template-rows: auto 1fr\`, beech mein \`6mm 8mm\`, left mein line \`5mm solid #35703f\`
- **\`header\`**: pehle se aakhri column tak, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, neeche line \`0.4mm solid #35703f\`, neeche \`3mm\` hawa
- **\`h1\`**: bina margin, akshar \`22pt\` bade, line height \`1.1\`
- **\`header b\`**: andar \`1.5mm 4mm\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#35703f\`, akshar \`#ffffff\`, akshar \`11pt\` bade
- **\`ul\`**: bina margin, andar \`4mm\` hawa, zameen \`#dbe8d6\`, bina points, akshar \`11pt\` bade
- **\`li\`**: andar \`1mm 0\` hawa
- **\`.sheet > p\`**: bina margin` }, html: `<section class="sheet">
  <header>
    <h1>Green chutney</h1>
    <b>8 min</b>
  </header>
  <ul>
    <li>Coriander, a bunch</li>
    <li>Mint, half of it</li>
    <li>One chilli</li>
    <li>Salt, lime</li>
  </ul>
  <p>Everything into the mixer with three spoons of water. Stop before it is smooth.</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 148mm 105mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 104.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 9mm;\\n  background: #f1f5ee;\\n  color: #1e3a2b;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 45mm 1fr;\\n  grid-template-rows: auto 1fr;\\n  gap: 6mm 8mm;\\n  border-left: 5mm solid #35703f;\\n}\\nheader {\\n  grid-column: 1 / -1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  border-bottom: 0.4mm solid #35703f;\\n  padding-bottom: 3mm;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 22pt;\\n  line-height: 1.1;\\n}\\nheader b {\\n  padding: 1.5mm 4mm;\\n  border-radius: 99px;\\n  background: #35703f;\\n  color: #ffffff;\\n  font-size: 11pt;\\n}\\nul {\\n  margin: 0;\\n  padding: 4mm;\\n  background: #dbe8d6;\\n  list-style: none;\\n  font-size: 11pt;\\n}\\nli {\\n  padding: 1mm 0;\\n}\\n.sheet > p {\\n  margin: 0;\\n}");', solution: `@page {
  size: 148mm 105mm;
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
  height: 104.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 9mm;
  background: #f1f5ee;
  color: #1e3a2b;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 45mm 1fr;
  grid-template-rows: auto 1fr;
  gap: 6mm 8mm;
  border-left: 5mm solid #35703f;
}
header {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 0.4mm solid #35703f;
  padding-bottom: 3mm;
}
h1 {
  margin: 0;
  font-size: 22pt;
  line-height: 1.1;
}
header b {
  padding: 1.5mm 4mm;
  border-radius: 99px;
  background: #35703f;
  color: #ffffff;
  font-size: 11pt;
}
ul {
  margin: 0;
  padding: 4mm;
  background: #dbe8d6;
  list-style: none;
  font-size: 11pt;
}
li {
  padding: 1mm 0;
}
.sheet > p {
  margin: 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `grid-template-rows`, `gap`, `border-left`, `grid-column`, `justify-content`, `align-items`, `border-bottom`, `padding-bottom`, `font-size`, `line-height`, `border-radius`, `list-style`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `grid-template-rows`, `gap`, `border-left`, `grid-column`, `justify-content`, `align-items`, `border-bottom`, `padding-bottom`, `font-size`, `line-height`, `border-radius`, `list-style`' } } },
    { h: { en: 'Recipe card: Berry in a glass', hi: 'Recipe card: Berry in a glass' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 105mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`104.8mm\` high, padding and border count into the width, what sticks out is cut off, \`9mm\` air inside, ground \`#fff0f3\`, letters \`#5a1230\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`46mm 1fr\`, \`grid-template-rows: auto 1fr\`, \`6mm 8mm\` between them, line on the left \`6mm solid #c92a5f\`
- **\`header\`**: from the first to the last column, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, line below \`0.4mm solid #c92a5f\`, \`3mm\` air below
- **\`h1\`**: no margin, letters \`22pt\` big, line height \`1.1\`
- **\`header b\`**: \`1.5mm 4mm\` air inside, ends round like a pill (\`99px\`), ground \`#c92a5f\`, letters \`#ffffff\`, letters \`11pt\` big
- **\`ul\`**: no margin, \`4mm\` air inside, ground \`#ffd3de\`, no points, letters \`11pt\` big
- **\`li\`**: \`1mm 0\` air inside
- **\`.sheet > p\`**: no margin`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 105mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`104.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`9mm\` hawa, zameen \`#fff0f3\`, akshar \`#5a1230\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`46mm 1fr\`, \`grid-template-rows: auto 1fr\`, beech mein \`6mm 8mm\`, left mein line \`6mm solid #c92a5f\`
- **\`header\`**: pehle se aakhri column tak, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, neeche line \`0.4mm solid #c92a5f\`, neeche \`3mm\` hawa
- **\`h1\`**: bina margin, akshar \`22pt\` bade, line height \`1.1\`
- **\`header b\`**: andar \`1.5mm 4mm\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#c92a5f\`, akshar \`#ffffff\`, akshar \`11pt\` bade
- **\`ul\`**: bina margin, andar \`4mm\` hawa, zameen \`#ffd3de\`, bina points, akshar \`11pt\` bade
- **\`li\`**: andar \`1mm 0\` hawa
- **\`.sheet > p\`**: bina margin` }, html: `<section class="sheet">
  <header>
    <h1>Berry in a glass</h1>
    <b>5 min</b>
  </header>
  <ul>
    <li>Strawberries</li>
    <li>Cream</li>
    <li>One biscuit</li>
    <li>No patience</li>
  </ul>
  <p>Crush the biscuit, stack everything, do not take a photo, eat.</p>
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
header b {

}
ul {

}
li {

}
.sheet > p {

}`, test: 'return sheet("@page {\\n  size: 148mm 105mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 104.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 9mm;\\n  background: #fff0f3;\\n  color: #5a1230;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 46mm 1fr;\\n  grid-template-rows: auto 1fr;\\n  gap: 6mm 8mm;\\n  border-left: 6mm solid #c92a5f;\\n}\\nheader {\\n  grid-column: 1 / -1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  border-bottom: 0.4mm solid #c92a5f;\\n  padding-bottom: 3mm;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 22pt;\\n  line-height: 1.1;\\n}\\nheader b {\\n  padding: 1.5mm 4mm;\\n  border-radius: 99px;\\n  background: #c92a5f;\\n  color: #ffffff;\\n  font-size: 11pt;\\n}\\nul {\\n  margin: 0;\\n  padding: 4mm;\\n  background: #ffd3de;\\n  list-style: none;\\n  font-size: 11pt;\\n}\\nli {\\n  padding: 1mm 0;\\n}\\n.sheet > p {\\n  margin: 0;\\n}");', solution: `@page {
  size: 148mm 105mm;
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
  height: 104.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 9mm;
  background: #fff0f3;
  color: #5a1230;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 46mm 1fr;
  grid-template-rows: auto 1fr;
  gap: 6mm 8mm;
  border-left: 6mm solid #c92a5f;
}
header {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 0.4mm solid #c92a5f;
  padding-bottom: 3mm;
}
h1 {
  margin: 0;
  font-size: 22pt;
  line-height: 1.1;
}
header b {
  padding: 1.5mm 4mm;
  border-radius: 99px;
  background: #c92a5f;
  color: #ffffff;
  font-size: 11pt;
}
ul {
  margin: 0;
  padding: 4mm;
  background: #ffd3de;
  list-style: none;
  font-size: 11pt;
}
li {
  padding: 1mm 0;
}
.sheet > p {
  margin: 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `grid-template-rows`, `gap`, `border-left`, `grid-column`, `justify-content`, `align-items`, `border-bottom`, `padding-bottom`, `font-size`, `line-height`, `border-radius`, `list-style`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `grid-template-rows`, `gap`, `border-left`, `grid-column`, `justify-content`, `align-items`, `border-bottom`, `padding-bottom`, `font-size`, `line-height`, `border-radius`, `list-style`' } } },
    { h: { en: 'Recipe card: Tomato soup', hi: 'Recipe card: Tomato soup' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`148mm 105mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` wide, \`104.8mm\` high, padding and border count into the width, what sticks out is cut off, \`9mm\` air inside, ground \`#faf6ee\`, letters \`#3b1f1b\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, columns \`47mm 1fr\`, \`grid-template-rows: auto 1fr\`, \`6mm 8mm\` between them, line on the left \`7mm solid #a4343a\`
- **\`header\`**: from the first to the last column, its children side by side, the first at the very left, the last at the very right, middle from top to bottom, line below \`0.4mm solid #a4343a\`, \`3mm\` air below
- **\`h1\`**: no margin, letters \`22pt\` big, line height \`1.1\`
- **\`header b\`**: \`1.5mm 4mm\` air inside, ends round like a pill (\`99px\`), ground \`#a4343a\`, letters \`#ffffff\`, letters \`11pt\` big
- **\`ul\`**: no margin, \`4mm\` air inside, ground \`#eddccf\`, no points, letters \`11pt\` big
- **\`li\`**: \`1mm 0\` air inside
- **\`.sheet > p\`**: no margin`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`148mm 105mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: \`148mm\` chauda, \`104.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`9mm\` hawa, zameen \`#faf6ee\`, akshar \`#3b1f1b\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, column \`47mm 1fr\`, \`grid-template-rows: auto 1fr\`, beech mein \`6mm 8mm\`, left mein line \`7mm solid #a4343a\`
- **\`header\`**: pehle se aakhri column tak, bachche saath-saath, pehla bilkul left, aakhri bilkul right, upar-neeche se beech mein, neeche line \`0.4mm solid #a4343a\`, neeche \`3mm\` hawa
- **\`h1\`**: bina margin, akshar \`22pt\` bade, line height \`1.1\`
- **\`header b\`**: andar \`1.5mm 4mm\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#a4343a\`, akshar \`#ffffff\`, akshar \`11pt\` bade
- **\`ul\`**: bina margin, andar \`4mm\` hawa, zameen \`#eddccf\`, bina points, akshar \`11pt\` bade
- **\`li\`**: andar \`1mm 0\` hawa
- **\`.sheet > p\`**: bina margin` }, html: `<section class="sheet">
  <header>
    <h1>Tomato soup</h1>
    <b>30 min</b>
  </header>
  <ul>
    <li>Tomatoes, 1 kg</li>
    <li>Two onions</li>
    <li>Butter</li>
    <li>Old bread</li>
  </ul>
  <p>Slowly brown the onions. Tomatoes, salt, twenty minutes. The old bread makes it thick.</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 148mm 105mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  width: 148mm;\\n  height: 104.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 9mm;\\n  background: #faf6ee;\\n  color: #3b1f1b;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  grid-template-columns: 47mm 1fr;\\n  grid-template-rows: auto 1fr;\\n  gap: 6mm 8mm;\\n  border-left: 7mm solid #a4343a;\\n}\\nheader {\\n  grid-column: 1 / -1;\\n  display: flex;\\n  justify-content: space-between;\\n  align-items: center;\\n  border-bottom: 0.4mm solid #a4343a;\\n  padding-bottom: 3mm;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 22pt;\\n  line-height: 1.1;\\n}\\nheader b {\\n  padding: 1.5mm 4mm;\\n  border-radius: 99px;\\n  background: #a4343a;\\n  color: #ffffff;\\n  font-size: 11pt;\\n}\\nul {\\n  margin: 0;\\n  padding: 4mm;\\n  background: #eddccf;\\n  list-style: none;\\n  font-size: 11pt;\\n}\\nli {\\n  padding: 1mm 0;\\n}\\n.sheet > p {\\n  margin: 0;\\n}");', solution: `@page {
  size: 148mm 105mm;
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
  height: 104.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 9mm;
  background: #faf6ee;
  color: #3b1f1b;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  grid-template-columns: 47mm 1fr;
  grid-template-rows: auto 1fr;
  gap: 6mm 8mm;
  border-left: 7mm solid #a4343a;
}
header {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 0.4mm solid #a4343a;
  padding-bottom: 3mm;
}
h1 {
  margin: 0;
  font-size: 22pt;
  line-height: 1.1;
}
header b {
  padding: 1.5mm 4mm;
  border-radius: 99px;
  background: #a4343a;
  color: #ffffff;
  font-size: 11pt;
}
ul {
  margin: 0;
  padding: 4mm;
  background: #eddccf;
  list-style: none;
  font-size: 11pt;
}
li {
  padding: 1mm 0;
}
.sheet > p {
  margin: 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `grid-template-rows`, `gap`, `border-left`, `grid-column`, `justify-content`, `align-items`, `border-bottom`, `padding-bottom`, `font-size`, `line-height`, `border-radius`, `list-style`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `grid-template-columns`, `grid-template-rows`, `gap`, `border-left`, `grid-column`, `justify-content`, `align-items`, `border-bottom`, `padding-bottom`, `font-size`, `line-height`, `border-radius`, `list-style`' } } },
    { h: { en: 'Label: Orange, Pepper', hi: 'Label: Orange, Pepper' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`100mm 70mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.89\`
- **\`.sheet\`**: \`100mm\` wide, \`69.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#fff1e8\`, letters \`#5b2e20\`, font \`9pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, middle from left to right, the content in the middle from top to bottom, \`2mm\` between them, corners \`0mm\`, shadow \`inset 0 0 0 2mm #fff1e8, inset 0 0 0 2.6mm #d4501f\`, text in the middle
- **\`.sheet p, h1\`**: no margin
- **\`h1\`**: letters \`#d4501f\`, letters \`22pt\` big, line height \`1.1\`
- **\`.sheet b\`**: \`1mm 5mm\` air inside, ends round like a pill (\`99px\`), ground \`#d4501f\`, letters \`#ffffff\`, font \`700 8pt system-ui\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`100mm 70mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.89\`
- **\`.sheet\`**: \`100mm\` chauda, \`69.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#fff1e8\`, akshar \`#5b2e20\`, font \`9pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, left-right se beech mein, content upar-neeche se beech mein, beech mein \`2mm\`, kone \`0mm\`, shadow \`inset 0 0 0 2mm #fff1e8, inset 0 0 0 2.6mm #d4501f\`, text beech mein
- **\`.sheet p, h1\`**: bina margin
- **\`h1\`**: akshar \`#d4501f\`, akshar \`22pt\` bade, line height \`1.1\`
- **\`.sheet b\`**: andar \`1mm 5mm\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#d4501f\`, akshar \`#ffffff\`, font \`700 8pt system-ui\`` }, html: `<section class="sheet">
  <p>marmalade, open slowly</p>
  <h1>Orange, Pepper</h1>
  <b>Jar 14 of 60</b>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 100mm 70mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.89;\\n  }\\n}\\n.sheet {\\n  width: 100mm;\\n  height: 69.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #fff1e8;\\n  color: #5b2e20;\\n  font: 9pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  justify-items: center;\\n  align-content: center;\\n  gap: 2mm;\\n  border-radius: 0mm;\\n  box-shadow: inset 0 0 0 2mm #fff1e8, inset 0 0 0 2.6mm #d4501f;\\n  text-align: center;\\n}\\n.sheet p, h1 {\\n  margin: 0;\\n}\\nh1 {\\n  color: #d4501f;\\n  font-size: 22pt;\\n  line-height: 1.1;\\n}\\n.sheet b {\\n  padding: 1mm 5mm;\\n  border-radius: 99px;\\n  background: #d4501f;\\n  color: #ffffff;\\n  font: 700 8pt system-ui;\\n}");', solution: `@page {
  size: 100mm 70mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.89;
  }
}
.sheet {
  width: 100mm;
  height: 69.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 7mm;
  background: #fff1e8;
  color: #5b2e20;
  font: 9pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 2mm;
  border-radius: 0mm;
  box-shadow: inset 0 0 0 2mm #fff1e8, inset 0 0 0 2.6mm #d4501f;
  text-align: center;
}
.sheet p, h1 {
  margin: 0;
}
h1 {
  color: #d4501f;
  font-size: 22pt;
  line-height: 1.1;
}
.sheet b {
  padding: 1mm 5mm;
  border-radius: 99px;
  background: #d4501f;
  color: #ffffff;
  font: 700 8pt system-ui;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-items`, `align-content`, `gap`, `border-radius`, `box-shadow`, `text-align`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-items`, `align-content`, `gap`, `border-radius`, `box-shadow`, `text-align`, `font-size`, `line-height`' } } },
    { h: { en: 'Label: Lime Pickle', hi: 'Label: Lime Pickle' } },
    { result: 9 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`100mm 70mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.89\`
- **\`.sheet\`**: \`100mm\` wide, \`69.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#f1f5ee\`, letters \`#1e3a2b\`, font \`9pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, middle from left to right, the content in the middle from top to bottom, \`2mm\` between them, corners \`6mm\`, shadow \`inset 0 0 0 3mm #f1f5ee, inset 0 0 0 3.6mm #35703f\`, text in the middle
- **\`.sheet p, h1\`**: no margin
- **\`h1\`**: letters \`#35703f\`, letters \`23pt\` big, line height \`1.1\`
- **\`.sheet b\`**: \`1mm 5mm\` air inside, ends round like a pill (\`99px\`), ground \`#35703f\`, letters \`#ffffff\`, font \`700 8pt system-ui\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`100mm 70mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.89\`
- **\`.sheet\`**: \`100mm\` chauda, \`69.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#f1f5ee\`, akshar \`#1e3a2b\`, font \`9pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, left-right se beech mein, content upar-neeche se beech mein, beech mein \`2mm\`, kone \`6mm\`, shadow \`inset 0 0 0 3mm #f1f5ee, inset 0 0 0 3.6mm #35703f\`, text beech mein
- **\`.sheet p, h1\`**: bina margin
- **\`h1\`**: akshar \`#35703f\`, akshar \`23pt\` bade, line height \`1.1\`
- **\`.sheet b\`**: andar \`1mm 5mm\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#35703f\`, akshar \`#ffffff\`, font \`700 8pt system-ui\`` }, html: `<section class="sheet">
  <p>nine weeks in the sun</p>
  <h1>Lime Pickle</h1>
  <b>Hot, really</b>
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
.sheet p, h1 {

}
h1 {

}
.sheet b {

}`, test: 'return sheet("@page {\\n  size: 100mm 70mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.89;\\n  }\\n}\\n.sheet {\\n  width: 100mm;\\n  height: 69.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #f1f5ee;\\n  color: #1e3a2b;\\n  font: 9pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  justify-items: center;\\n  align-content: center;\\n  gap: 2mm;\\n  border-radius: 6mm;\\n  box-shadow: inset 0 0 0 3mm #f1f5ee, inset 0 0 0 3.6mm #35703f;\\n  text-align: center;\\n}\\n.sheet p, h1 {\\n  margin: 0;\\n}\\nh1 {\\n  color: #35703f;\\n  font-size: 23pt;\\n  line-height: 1.1;\\n}\\n.sheet b {\\n  padding: 1mm 5mm;\\n  border-radius: 99px;\\n  background: #35703f;\\n  color: #ffffff;\\n  font: 700 8pt system-ui;\\n}");', solution: `@page {
  size: 100mm 70mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.89;
  }
}
.sheet {
  width: 100mm;
  height: 69.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 7mm;
  background: #f1f5ee;
  color: #1e3a2b;
  font: 9pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 2mm;
  border-radius: 6mm;
  box-shadow: inset 0 0 0 3mm #f1f5ee, inset 0 0 0 3.6mm #35703f;
  text-align: center;
}
.sheet p, h1 {
  margin: 0;
}
h1 {
  color: #35703f;
  font-size: 23pt;
  line-height: 1.1;
}
.sheet b {
  padding: 1mm 5mm;
  border-radius: 99px;
  background: #35703f;
  color: #ffffff;
  font: 700 8pt system-ui;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-items`, `align-content`, `gap`, `border-radius`, `box-shadow`, `text-align`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-items`, `align-content`, `gap`, `border-radius`, `box-shadow`, `text-align`, `font-size`, `line-height`' } } },
    { h: { en: 'Label: Dusk', hi: 'Label: Dusk' } },
    { result: 10 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`100mm 70mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.89\`
- **\`.sheet\`**: \`100mm\` wide, \`69.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#f9f1f8\`, letters \`#4a1942\`, font \`9pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, middle from left to right, the content in the middle from top to bottom, \`2mm\` between them, corners \`35mm\`, shadow \`inset 0 0 0 4mm #f9f1f8, inset 0 0 0 4.6mm #a02c7c\`, text in the middle
- **\`.sheet p, h1\`**: no margin
- **\`h1\`**: letters \`#a02c7c\`, letters \`24pt\` big, line height \`1.1\`
- **\`.sheet b\`**: \`1mm 5mm\` air inside, ends round like a pill (\`99px\`), ground \`#a02c7c\`, letters \`#ffffff\`, font \`700 8pt system-ui\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`100mm 70mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.89\`
- **\`.sheet\`**: \`100mm\` chauda, \`69.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#f9f1f8\`, akshar \`#4a1942\`, font \`9pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, left-right se beech mein, content upar-neeche se beech mein, beech mein \`2mm\`, kone \`35mm\`, shadow \`inset 0 0 0 4mm #f9f1f8, inset 0 0 0 4.6mm #a02c7c\`, text beech mein
- **\`.sheet p, h1\`**: bina margin
- **\`h1\`**: akshar \`#a02c7c\`, akshar \`24pt\` bade, line height \`1.1\`
- **\`.sheet b\`**: andar \`1mm 5mm\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#a02c7c\`, akshar \`#ffffff\`, font \`700 8pt system-ui\`` }, html: `<section class="sheet">
  <p>jasmine, cedar, storm</p>
  <h1>Dusk</h1>
  <b>50 ml</b>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 100mm 70mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.89;\\n  }\\n}\\n.sheet {\\n  width: 100mm;\\n  height: 69.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #f9f1f8;\\n  color: #4a1942;\\n  font: 9pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  justify-items: center;\\n  align-content: center;\\n  gap: 2mm;\\n  border-radius: 35mm;\\n  box-shadow: inset 0 0 0 4mm #f9f1f8, inset 0 0 0 4.6mm #a02c7c;\\n  text-align: center;\\n}\\n.sheet p, h1 {\\n  margin: 0;\\n}\\nh1 {\\n  color: #a02c7c;\\n  font-size: 24pt;\\n  line-height: 1.1;\\n}\\n.sheet b {\\n  padding: 1mm 5mm;\\n  border-radius: 99px;\\n  background: #a02c7c;\\n  color: #ffffff;\\n  font: 700 8pt system-ui;\\n}");', solution: `@page {
  size: 100mm 70mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.89;
  }
}
.sheet {
  width: 100mm;
  height: 69.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 7mm;
  background: #f9f1f8;
  color: #4a1942;
  font: 9pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 2mm;
  border-radius: 35mm;
  box-shadow: inset 0 0 0 4mm #f9f1f8, inset 0 0 0 4.6mm #a02c7c;
  text-align: center;
}
.sheet p, h1 {
  margin: 0;
}
h1 {
  color: #a02c7c;
  font-size: 24pt;
  line-height: 1.1;
}
.sheet b {
  padding: 1mm 5mm;
  border-radius: 99px;
  background: #a02c7c;
  color: #ffffff;
  font: 700 8pt system-ui;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-items`, `align-content`, `gap`, `border-radius`, `box-shadow`, `text-align`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-items`, `align-content`, `gap`, `border-radius`, `box-shadow`, `text-align`, `font-size`, `line-height`' } } },
    { h: { en: 'Label: Tomato, Basil', hi: 'Label: Tomato, Basil' } },
    { result: 11 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`100mm 70mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.89\`
- **\`.sheet\`**: \`100mm\` wide, \`69.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#faf6ee\`, letters \`#3b1f1b\`, font \`9pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, middle from left to right, the content in the middle from top to bottom, \`2mm\` between them, corners \`2mm\`, shadow \`inset 0 0 0 5mm #faf6ee, inset 0 0 0 5.6mm #a4343a\`, text in the middle
- **\`.sheet p, h1\`**: no margin
- **\`h1\`**: letters \`#a4343a\`, letters \`25pt\` big, line height \`1.1\`
- **\`.sheet b\`**: \`1mm 5mm\` air inside, ends round like a pill (\`99px\`), ground \`#a4343a\`, letters \`#ffffff\`, font \`700 8pt system-ui\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`100mm 70mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.89\`
- **\`.sheet\`**: \`100mm\` chauda, \`69.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#faf6ee\`, akshar \`#3b1f1b\`, font \`9pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, left-right se beech mein, content upar-neeche se beech mein, beech mein \`2mm\`, kone \`2mm\`, shadow \`inset 0 0 0 5mm #faf6ee, inset 0 0 0 5.6mm #a4343a\`, text beech mein
- **\`.sheet p, h1\`**: bina margin
- **\`h1\`**: akshar \`#a4343a\`, akshar \`25pt\` bade, line height \`1.1\`
- **\`.sheet b\`**: andar \`1mm 5mm\` hawa, dono sire capsule jaise gol (\`99px\`), zameen \`#a4343a\`, akshar \`#ffffff\`, font \`700 8pt system-ui\`` }, html: `<section class="sheet">
  <p>a summer in a bottle</p>
  <h1>Tomato, Basil</h1>
  <b>August 2027</b>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 100mm 70mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.89;\\n  }\\n}\\n.sheet {\\n  width: 100mm;\\n  height: 69.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #faf6ee;\\n  color: #3b1f1b;\\n  font: 9pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  justify-items: center;\\n  align-content: center;\\n  gap: 2mm;\\n  border-radius: 2mm;\\n  box-shadow: inset 0 0 0 5mm #faf6ee, inset 0 0 0 5.6mm #a4343a;\\n  text-align: center;\\n}\\n.sheet p, h1 {\\n  margin: 0;\\n}\\nh1 {\\n  color: #a4343a;\\n  font-size: 25pt;\\n  line-height: 1.1;\\n}\\n.sheet b {\\n  padding: 1mm 5mm;\\n  border-radius: 99px;\\n  background: #a4343a;\\n  color: #ffffff;\\n  font: 700 8pt system-ui;\\n}");', solution: `@page {
  size: 100mm 70mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.89;
  }
}
.sheet {
  width: 100mm;
  height: 69.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 7mm;
  background: #faf6ee;
  color: #3b1f1b;
  font: 9pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 2mm;
  border-radius: 2mm;
  box-shadow: inset 0 0 0 5mm #faf6ee, inset 0 0 0 5.6mm #a4343a;
  text-align: center;
}
.sheet p, h1 {
  margin: 0;
}
h1 {
  color: #a4343a;
  font-size: 25pt;
  line-height: 1.1;
}
.sheet b {
  padding: 1mm 5mm;
  border-radius: 99px;
  background: #a4343a;
  color: #ffffff;
  font: 700 8pt system-ui;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-items`, `align-content`, `gap`, `border-radius`, `box-shadow`, `text-align`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-items`, `align-content`, `gap`, `border-radius`, `box-shadow`, `text-align`, `font-size`, `line-height`' } } },
  ],
};
