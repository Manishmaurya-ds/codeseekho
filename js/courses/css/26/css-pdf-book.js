export default {
  id: 'css-pdf-book',
  title: { en: 'PDFs: pages of books, bookmarks', hi: 'PDF: kitaab ke page, bookmark' },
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
    { h: { en: 'Page of a book: The lift that only went up', hi: 'Kitaab ka page: The lift that only went up' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`130mm 200mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.68\`
- **\`.sheet\`**: \`130mm\` wide, \`199.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#fffdf6\`, letters \`#2b2620\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: letters \`11.5pt\` big, line height \`1.65\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, letters \`#8f6b20\`, letters \`9pt\` big, italic
- **\`h1\`**: outer distance \`20mm 0 10mm\`, text in the middle, letters \`22pt\` big, weight \`400\`, line height \`1.2\`
- **\`.sheet p\`**: no margin, text straight on both sides, \`hyphens: auto\`, \`widows: 2\`, \`orphans: 2\`
- **\`.sheet p + p\`**: first line pushed in by \`6mm\`
- **\`h1 + p::first-letter\`**: \`float: left\`, \`2mm\` distance on the right, letters \`#8f6b20\`, letters \`46pt\` big, line height \`0.8\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`130mm 200mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.68\`
- **\`.sheet\`**: \`130mm\` chauda, \`199.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#fffdf6\`, akshar \`#2b2620\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: akshar \`11.5pt\` bade, line height \`1.65\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, akshar \`#8f6b20\`, akshar \`9pt\` bade, tirchhe akshar
- **\`h1\`**: bahar \`20mm 0 10mm\` doori, text beech mein, akshar \`22pt\` bade, motai \`400\`, line height \`1.2\`
- **\`.sheet p\`**: bina margin, text dono taraf seedha, \`hyphens: auto\`, \`widows: 2\`, \`orphans: 2\`
- **\`.sheet p + p\`**: pehli line \`6mm\` andar
- **\`h1 + p::first-letter\`**: \`float: left\`, right mein \`2mm\` doori, akshar \`#8f6b20\`, akshar \`46pt\` bade, line height \`0.8\`` }, html: `<section class="sheet">
  <header>
    <span>The lift that only went up</span>
    <span>7</span>
  </header>
  <h1>The fourth floor</h1>
  <p>Nobody had ever seen the lift go down. People said it slept on the roof, next to the pigeons.</p>
  <p>On Thursday it stopped between two floors, and the door opened by itself.</p>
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
.sheet p {

}
.sheet p + p {

}
h1 + p::first-letter {

}`, test: 'return sheet("@page {\\n  size: 130mm 200mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.68;\\n  }\\n}\\n.sheet {\\n  width: 130mm;\\n  height: 199.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #fffdf6;\\n  color: #2b2620;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  font-size: 11.5pt;\\n  line-height: 1.65;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  color: #8f6b20;\\n  font-size: 9pt;\\n  font-style: italic;\\n}\\nh1 {\\n  margin: 20mm 0 10mm;\\n  text-align: center;\\n  font-size: 22pt;\\n  font-weight: 400;\\n  line-height: 1.2;\\n}\\n.sheet p {\\n  margin: 0;\\n  text-align: justify;\\n  hyphens: auto;\\n  widows: 2;\\n  orphans: 2;\\n}\\n.sheet p + p {\\n  text-indent: 6mm;\\n}\\nh1 + p::first-letter {\\n  float: left;\\n  margin-right: 2mm;\\n  color: #8f6b20;\\n  font-size: 46pt;\\n  line-height: 0.8;\\n}");', solution: `@page {
  size: 130mm 200mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.68;
  }
}
.sheet {
  width: 130mm;
  height: 199.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 18mm;
  background: #fffdf6;
  color: #2b2620;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  font-size: 11.5pt;
  line-height: 1.65;
}
header {
  display: flex;
  justify-content: space-between;
  color: #8f6b20;
  font-size: 9pt;
  font-style: italic;
}
h1 {
  margin: 20mm 0 10mm;
  text-align: center;
  font-size: 22pt;
  font-weight: 400;
  line-height: 1.2;
}
.sheet p {
  margin: 0;
  text-align: justify;
  hyphens: auto;
  widows: 2;
  orphans: 2;
}
.sheet p + p {
  text-indent: 6mm;
}
h1 + p::first-letter {
  float: left;
  margin-right: 2mm;
  color: #8f6b20;
  font-size: 46pt;
  line-height: 0.8;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `display`, `justify-content`, `font-style`, `text-align`, `font-weight`, `hyphens`, `widows`, `orphans`, `text-indent`, `float`, `margin-right`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `display`, `justify-content`, `font-style`, `text-align`, `font-weight`, `hyphens`, `widows`, `orphans`, `text-indent`, `float`, `margin-right`' } } },
    { h: { en: 'Page of a book: Salt and Rust', hi: 'Kitaab ka page: Salt and Rust' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`130mm 200mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.68\`
- **\`.sheet\`**: \`130mm\` wide, \`199.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#ffffff\`, letters \`#111111\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: letters \`11.5pt\` big, line height \`1.65\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, letters \`#d7261b\`, letters \`9pt\` big, italic
- **\`h1\`**: outer distance \`22mm 0 10mm\`, text in the middle, letters \`23pt\` big, weight \`400\`, line height \`1.2\`
- **\`.sheet p\`**: no margin, text straight on both sides, \`hyphens: auto\`, \`widows: 2\`, \`orphans: 2\`
- **\`.sheet p + p\`**: first line pushed in by \`6mm\`
- **\`h1 + p::first-letter\`**: \`float: left\`, \`2mm\` distance on the right, letters \`#d7261b\`, letters \`47pt\` big, line height \`0.8\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`130mm 200mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.68\`
- **\`.sheet\`**: \`130mm\` chauda, \`199.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#ffffff\`, akshar \`#111111\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: akshar \`11.5pt\` bade, line height \`1.65\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, akshar \`#d7261b\`, akshar \`9pt\` bade, tirchhe akshar
- **\`h1\`**: bahar \`22mm 0 10mm\` doori, text beech mein, akshar \`23pt\` bade, motai \`400\`, line height \`1.2\`
- **\`.sheet p\`**: bina margin, text dono taraf seedha, \`hyphens: auto\`, \`widows: 2\`, \`orphans: 2\`
- **\`.sheet p + p\`**: pehli line \`6mm\` andar
- **\`h1 + p::first-letter\`**: \`float: left\`, right mein \`2mm\` doori, akshar \`#d7261b\`, akshar \`47pt\` bade, line height \`0.8\`` }, html: `<section class="sheet">
  <header>
    <span>Salt and Rust</span>
    <span>112</span>
  </header>
  <h1>Low water</h1>
  <p>The boat had been painted eleven times, and each time in the colour that was left over.</p>
  <p>So it was green below, blue above, and honest nowhere.</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 130mm 200mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.68;\\n  }\\n}\\n.sheet {\\n  width: 130mm;\\n  height: 199.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #ffffff;\\n  color: #111111;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  font-size: 11.5pt;\\n  line-height: 1.65;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  color: #d7261b;\\n  font-size: 9pt;\\n  font-style: italic;\\n}\\nh1 {\\n  margin: 22mm 0 10mm;\\n  text-align: center;\\n  font-size: 23pt;\\n  font-weight: 400;\\n  line-height: 1.2;\\n}\\n.sheet p {\\n  margin: 0;\\n  text-align: justify;\\n  hyphens: auto;\\n  widows: 2;\\n  orphans: 2;\\n}\\n.sheet p + p {\\n  text-indent: 6mm;\\n}\\nh1 + p::first-letter {\\n  float: left;\\n  margin-right: 2mm;\\n  color: #d7261b;\\n  font-size: 47pt;\\n  line-height: 0.8;\\n}");', solution: `@page {
  size: 130mm 200mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.68;
  }
}
.sheet {
  width: 130mm;
  height: 199.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 18mm;
  background: #ffffff;
  color: #111111;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  font-size: 11.5pt;
  line-height: 1.65;
}
header {
  display: flex;
  justify-content: space-between;
  color: #d7261b;
  font-size: 9pt;
  font-style: italic;
}
h1 {
  margin: 22mm 0 10mm;
  text-align: center;
  font-size: 23pt;
  font-weight: 400;
  line-height: 1.2;
}
.sheet p {
  margin: 0;
  text-align: justify;
  hyphens: auto;
  widows: 2;
  orphans: 2;
}
.sheet p + p {
  text-indent: 6mm;
}
h1 + p::first-letter {
  float: left;
  margin-right: 2mm;
  color: #d7261b;
  font-size: 47pt;
  line-height: 0.8;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `display`, `justify-content`, `font-style`, `text-align`, `font-weight`, `hyphens`, `widows`, `orphans`, `text-indent`, `float`, `margin-right`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `display`, `justify-content`, `font-style`, `text-align`, `font-weight`, `hyphens`, `widows`, `orphans`, `text-indent`, `float`, `margin-right`' } } },
    { h: { en: 'Page of a book: Slow Kitchen', hi: 'Kitaab ka page: Slow Kitchen' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`130mm 200mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.68\`
- **\`.sheet\`**: \`130mm\` wide, \`199.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#fff1e8\`, letters \`#5b2e20\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: letters \`11.5pt\` big, line height \`1.65\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, letters \`#d4501f\`, letters \`9pt\` big, italic
- **\`h1\`**: outer distance \`24mm 0 10mm\`, text in the middle, letters \`24pt\` big, weight \`400\`, line height \`1.2\`
- **\`.sheet p\`**: no margin, text straight on both sides, \`hyphens: auto\`, \`widows: 2\`, \`orphans: 2\`
- **\`.sheet p + p\`**: first line pushed in by \`6mm\`
- **\`h1 + p::first-letter\`**: \`float: left\`, \`2mm\` distance on the right, letters \`#d4501f\`, letters \`48pt\` big, line height \`0.8\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`130mm 200mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.68\`
- **\`.sheet\`**: \`130mm\` chauda, \`199.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#fff1e8\`, akshar \`#5b2e20\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: akshar \`11.5pt\` bade, line height \`1.65\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, akshar \`#d4501f\`, akshar \`9pt\` bade, tirchhe akshar
- **\`h1\`**: bahar \`24mm 0 10mm\` doori, text beech mein, akshar \`24pt\` bade, motai \`400\`, line height \`1.2\`
- **\`.sheet p\`**: bina margin, text dono taraf seedha, \`hyphens: auto\`, \`widows: 2\`, \`orphans: 2\`
- **\`.sheet p + p\`**: pehli line \`6mm\` andar
- **\`h1 + p::first-letter\`**: \`float: left\`, right mein \`2mm\` doori, akshar \`#d4501f\`, akshar \`48pt\` bade, line height \`0.8\`` }, html: `<section class="sheet">
  <header>
    <span>Slow Kitchen</span>
    <span>31</span>
  </header>
  <h1>Onions, honestly</h1>
  <p>The first hour is always onions. You cut them, you cry, and you learn that both are fine.</p>
  <p>Fast heat makes them bitter, and people too.</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 130mm 200mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.68;\\n  }\\n}\\n.sheet {\\n  width: 130mm;\\n  height: 199.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #fff1e8;\\n  color: #5b2e20;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  font-size: 11.5pt;\\n  line-height: 1.65;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  color: #d4501f;\\n  font-size: 9pt;\\n  font-style: italic;\\n}\\nh1 {\\n  margin: 24mm 0 10mm;\\n  text-align: center;\\n  font-size: 24pt;\\n  font-weight: 400;\\n  line-height: 1.2;\\n}\\n.sheet p {\\n  margin: 0;\\n  text-align: justify;\\n  hyphens: auto;\\n  widows: 2;\\n  orphans: 2;\\n}\\n.sheet p + p {\\n  text-indent: 6mm;\\n}\\nh1 + p::first-letter {\\n  float: left;\\n  margin-right: 2mm;\\n  color: #d4501f;\\n  font-size: 48pt;\\n  line-height: 0.8;\\n}");', solution: `@page {
  size: 130mm 200mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.68;
  }
}
.sheet {
  width: 130mm;
  height: 199.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 18mm;
  background: #fff1e8;
  color: #5b2e20;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  font-size: 11.5pt;
  line-height: 1.65;
}
header {
  display: flex;
  justify-content: space-between;
  color: #d4501f;
  font-size: 9pt;
  font-style: italic;
}
h1 {
  margin: 24mm 0 10mm;
  text-align: center;
  font-size: 24pt;
  font-weight: 400;
  line-height: 1.2;
}
.sheet p {
  margin: 0;
  text-align: justify;
  hyphens: auto;
  widows: 2;
  orphans: 2;
}
.sheet p + p {
  text-indent: 6mm;
}
h1 + p::first-letter {
  float: left;
  margin-right: 2mm;
  color: #d4501f;
  font-size: 48pt;
  line-height: 0.8;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `display`, `justify-content`, `font-style`, `text-align`, `font-weight`, `hyphens`, `widows`, `orphans`, `text-indent`, `float`, `margin-right`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `display`, `justify-content`, `font-style`, `text-align`, `font-weight`, `hyphens`, `widows`, `orphans`, `text-indent`, `float`, `margin-right`' } } },
    { h: { en: 'Page of a book: Field Notes', hi: 'Kitaab ka page: Field Notes' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`130mm 200mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.68\`
- **\`.sheet\`**: \`130mm\` wide, \`199.8mm\` high, padding and border count into the width, what sticks out is cut off, \`18mm\` air inside, ground \`#f1f5ee\`, letters \`#1e3a2b\`, font \`12pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: letters \`11.5pt\` big, line height \`1.65\`
- **\`header\`**: its children side by side, the first at the very left, the last at the very right, letters \`#35703f\`, letters \`9pt\` big, italic
- **\`h1\`**: outer distance \`26mm 0 10mm\`, text in the middle, letters \`25pt\` big, weight \`400\`, line height \`1.2\`
- **\`.sheet p\`**: no margin, text straight on both sides, \`hyphens: auto\`, \`widows: 2\`, \`orphans: 2\`
- **\`.sheet p + p\`**: first line pushed in by \`6mm\`
- **\`h1 + p::first-letter\`**: \`float: left\`, \`2mm\` distance on the right, letters \`#35703f\`, letters \`49pt\` big, line height \`0.8\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`130mm 200mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.68\`
- **\`.sheet\`**: \`130mm\` chauda, \`199.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`18mm\` hawa, zameen \`#f1f5ee\`, akshar \`#1e3a2b\`, font \`12pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: akshar \`11.5pt\` bade, line height \`1.65\`
- **\`header\`**: bachche saath-saath, pehla bilkul left, aakhri bilkul right, akshar \`#35703f\`, akshar \`9pt\` bade, tirchhe akshar
- **\`h1\`**: bahar \`26mm 0 10mm\` doori, text beech mein, akshar \`25pt\` bade, motai \`400\`, line height \`1.2\`
- **\`.sheet p\`**: bina margin, text dono taraf seedha, \`hyphens: auto\`, \`widows: 2\`, \`orphans: 2\`
- **\`.sheet p + p\`**: pehli line \`6mm\` andar
- **\`h1 + p::first-letter\`**: \`float: left\`, right mein \`2mm\` doori, akshar \`#35703f\`, akshar \`49pt\` bade, line height \`0.8\`` }, html: `<section class="sheet">
  <header>
    <span>Field Notes</span>
    <span>58</span>
  </header>
  <h1>October</h1>
  <p>Some trees shout before they sleep. The larch is one of them.</p>
  <p>It stands on the slope and turns so yellow that the birds look twice.</p>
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
.sheet p {

}
.sheet p + p {

}
h1 + p::first-letter {

}`, test: 'return sheet("@page {\\n  size: 130mm 200mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.68;\\n  }\\n}\\n.sheet {\\n  width: 130mm;\\n  height: 199.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 18mm;\\n  background: #f1f5ee;\\n  color: #1e3a2b;\\n  font: 12pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  font-size: 11.5pt;\\n  line-height: 1.65;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n  color: #35703f;\\n  font-size: 9pt;\\n  font-style: italic;\\n}\\nh1 {\\n  margin: 26mm 0 10mm;\\n  text-align: center;\\n  font-size: 25pt;\\n  font-weight: 400;\\n  line-height: 1.2;\\n}\\n.sheet p {\\n  margin: 0;\\n  text-align: justify;\\n  hyphens: auto;\\n  widows: 2;\\n  orphans: 2;\\n}\\n.sheet p + p {\\n  text-indent: 6mm;\\n}\\nh1 + p::first-letter {\\n  float: left;\\n  margin-right: 2mm;\\n  color: #35703f;\\n  font-size: 49pt;\\n  line-height: 0.8;\\n}");', solution: `@page {
  size: 130mm 200mm;
  margin: 0;
}
body {
  margin: 0;
}
@media screen {
  body {
    zoom: 0.68;
  }
}
.sheet {
  width: 130mm;
  height: 199.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 18mm;
  background: #f1f5ee;
  color: #1e3a2b;
  font: 12pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  font-size: 11.5pt;
  line-height: 1.65;
}
header {
  display: flex;
  justify-content: space-between;
  color: #35703f;
  font-size: 9pt;
  font-style: italic;
}
h1 {
  margin: 26mm 0 10mm;
  text-align: center;
  font-size: 25pt;
  font-weight: 400;
  line-height: 1.2;
}
.sheet p {
  margin: 0;
  text-align: justify;
  hyphens: auto;
  widows: 2;
  orphans: 2;
}
.sheet p + p {
  text-indent: 6mm;
}
h1 + p::first-letter {
  float: left;
  margin-right: 2mm;
  color: #35703f;
  font-size: 49pt;
  line-height: 0.8;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `display`, `justify-content`, `font-style`, `text-align`, `font-weight`, `hyphens`, `widows`, `orphans`, `text-indent`, `float`, `margin-right`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `font-size`, `line-height`, `display`, `justify-content`, `font-style`, `text-align`, `font-weight`, `hyphens`, `widows`, `orphans`, `text-indent`, `float`, `margin-right`' } } },
    { h: { en: 'Bookmark: One more page', hi: 'Bookmark: One more page' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`55mm 180mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`55mm\` wide, \`179.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#fff0f3\`, letters \`#5a1230\`, font \`9pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, the content spread from top to bottom, ground \`linear-gradient(#fff0f3 60%, #c92a5f)\`, corners \`0 0 27mm 27mm\`
- **\`.sheet b\`**: letters \`#c92a5f\`, letters \`26pt\` big, line height \`1.1\`
- **\`.sheet p\`**: outer distance \`0 0 14mm\`, letters \`#ffffff\`, text in the middle`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`55mm 180mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`55mm\` chauda, \`179.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#fff0f3\`, akshar \`#5a1230\`, font \`9pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, content upar se neeche tak phaila, zameen \`linear-gradient(#fff0f3 60%, #c92a5f)\`, kone \`0 0 27mm 27mm\`
- **\`.sheet b\`**: akshar \`#c92a5f\`, akshar \`26pt\` bade, line height \`1.1\`
- **\`.sheet p\`**: bahar \`0 0 14mm\` doori, akshar \`#ffffff\`, text beech mein` }, html: `<section class="sheet">
  <b>One more page</b>
  <p>said nobody, ever, only once</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 55mm 180mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.9;\\n  }\\n}\\n.sheet {\\n  width: 55mm;\\n  height: 179.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #fff0f3;\\n  color: #5a1230;\\n  font: 9pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  align-content: space-between;\\n  background: linear-gradient(#fff0f3 60%, #c92a5f);\\n  border-radius: 0 0 27mm 27mm;\\n}\\n.sheet b {\\n  color: #c92a5f;\\n  font-size: 26pt;\\n  line-height: 1.1;\\n}\\n.sheet p {\\n  margin: 0 0 14mm;\\n  color: #ffffff;\\n  text-align: center;\\n}");', solution: `@page {
  size: 55mm 180mm;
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
  width: 55mm;
  height: 179.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 7mm;
  background: #fff0f3;
  color: #5a1230;
  font: 9pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  align-content: space-between;
  background: linear-gradient(#fff0f3 60%, #c92a5f);
  border-radius: 0 0 27mm 27mm;
}
.sheet b {
  color: #c92a5f;
  font-size: 26pt;
  line-height: 1.1;
}
.sheet p {
  margin: 0 0 14mm;
  color: #ffffff;
  text-align: center;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `border-radius`, `font-size`, `line-height`, `text-align`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `border-radius`, `font-size`, `line-height`, `text-align`' } } },
    { h: { en: 'Bookmark: Quiet', hi: 'Bookmark: Quiet' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`55mm 180mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`55mm\` wide, \`179.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#0f1a2b\`, letters \`#f3ead7\`, font \`9pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, middle from left to right, the content spread from top to bottom, \`border-block: 4mm solid #d1ab5e\`
- **\`.sheet b\`**: \`writing-mode: vertical-rl\`, letters \`#d1ab5e\`, letters \`40pt\` big, line height \`1.1\`
- **\`.sheet p\`**: no margin, text in the middle`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`55mm 180mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`55mm\` chauda, \`179.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#0f1a2b\`, akshar \`#f3ead7\`, font \`9pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, left-right se beech mein, content upar se neeche tak phaila, \`border-block: 4mm solid #d1ab5e\`
- **\`.sheet b\`**: \`writing-mode: vertical-rl\`, akshar \`#d1ab5e\`, akshar \`40pt\` bade, line height \`1.1\`
- **\`.sheet p\`**: bina margin, text beech mein` }, html: `<section class="sheet">
  <b>Quiet</b>
  <p>somebody is reading here</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 55mm 180mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.9;\\n  }\\n}\\n.sheet {\\n  width: 55mm;\\n  height: 179.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #0f1a2b;\\n  color: #f3ead7;\\n  font: 9pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  justify-items: center;\\n  align-content: space-between;\\n  border-block: 4mm solid #d1ab5e;\\n}\\n.sheet b {\\n  writing-mode: vertical-rl;\\n  color: #d1ab5e;\\n  font-size: 40pt;\\n  line-height: 1.1;\\n}\\n.sheet p {\\n  margin: 0;\\n  text-align: center;\\n}");', solution: `@page {
  size: 55mm 180mm;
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
  width: 55mm;
  height: 179.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 7mm;
  background: #0f1a2b;
  color: #f3ead7;
  font: 9pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  justify-items: center;
  align-content: space-between;
  border-block: 4mm solid #d1ab5e;
}
.sheet b {
  writing-mode: vertical-rl;
  color: #d1ab5e;
  font-size: 40pt;
  line-height: 1.1;
}
.sheet p {
  margin: 0;
  text-align: center;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-items`, `align-content`, `border-block`, `writing-mode`, `font-size`, `line-height`, `text-align`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `justify-items`, `align-content`, `border-block`, `writing-mode`, `font-size`, `line-height`, `text-align`' } } },
    { h: { en: 'Bookmark: Here I was', hi: 'Bookmark: Here I was' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`55mm 180mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`55mm\` wide, \`179.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#eef7fb\`, letters \`#0b3954\`, font \`9pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, the content at the bottom, ground \`repeating-radial-gradient(circle at 50% 0, #cfe7f2 0 4mm, #eef7fb 4mm 8mm)\`
- **\`.sheet b\`**: letters \`#0c74a0\`, letters \`28pt\` big, line height \`1.05\`
- **\`.sheet p\`**: outer distance \`3mm 0 0\``, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`55mm 180mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`55mm\` chauda, \`179.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#eef7fb\`, akshar \`#0b3954\`, font \`9pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, content neeche, zameen \`repeating-radial-gradient(circle at 50% 0, #cfe7f2 0 4mm, #eef7fb 4mm 8mm)\`
- **\`.sheet b\`**: akshar \`#0c74a0\`, akshar \`28pt\` bade, line height \`1.05\`
- **\`.sheet p\`**: bahar \`3mm 0 0\` doori` }, html: `<section class="sheet">
  <b>Here I was</b>
  <p>before the soup boiled over</p>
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
.sheet p {

}`, test: 'return sheet("@page {\\n  size: 55mm 180mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.9;\\n  }\\n}\\n.sheet {\\n  width: 55mm;\\n  height: 179.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #eef7fb;\\n  color: #0b3954;\\n  font: 9pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  align-content: end;\\n  background: repeating-radial-gradient(circle at 50% 0, #cfe7f2 0 4mm, #eef7fb 4mm 8mm);\\n}\\n.sheet b {\\n  color: #0c74a0;\\n  font-size: 28pt;\\n  line-height: 1.05;\\n}\\n.sheet p {\\n  margin: 3mm 0 0;\\n}");', solution: `@page {
  size: 55mm 180mm;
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
  width: 55mm;
  height: 179.8mm;
  box-sizing: border-box;
  overflow: hidden;
  padding: 7mm;
  background: #eef7fb;
  color: #0b3954;
  font: 9pt/1.45 Georgia, serif;
  print-color-adjust: exact;
}
.sheet {
  display: grid;
  align-content: end;
  background: repeating-radial-gradient(circle at 50% 0, #cfe7f2 0 4mm, #eef7fb 4mm 8mm);
}
.sheet b {
  color: #0c74a0;
  font-size: 28pt;
  line-height: 1.05;
}
.sheet p {
  margin: 3mm 0 0;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `font-size`, `line-height`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `font-size`, `line-height`' } } },
    { h: { en: 'Bookmark: Chapter 7, the good one', hi: 'Bookmark: Chapter 7, the good one' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- The paper (\`@page\`): paper size \`55mm 180mm\`, no margin
- **\`body\`**: no margin
- Only on the screen: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`55mm\` wide, \`179.8mm\` high, padding and border count into the width, what sticks out is cut off, \`7mm\` air inside, ground \`#f1f5ee\`, letters \`#1e3a2b\`, font \`9pt/1.45 Georgia, serif\`, colours also on paper
- **\`.sheet\`**: a grid, the content in the middle from top to bottom, \`6mm\` between them, line on the left \`9mm solid #35703f\`
- **\`.sheet b\`**: letters \`22pt\` big, line height \`1.15\`
- **\`.sheet p\`**: no margin, italic`, hi: `Design sheet:

- Kaagaz (\`@page\`): kaagaz ka size \`55mm 180mm\`, bina margin
- **\`body\`**: bina margin
- Sirf screen par: **\`body\`**: zoom \`0.9\`
- **\`.sheet\`**: \`55mm\` chauda, \`179.8mm\` ooncha, padding aur border chaudai mein gine, jo bahar nikle wo kata, andar \`7mm\` hawa, zameen \`#f1f5ee\`, akshar \`#1e3a2b\`, font \`9pt/1.45 Georgia, serif\`, rang kaagaz par bhi
- **\`.sheet\`**: ek grid, content upar-neeche se beech mein, beech mein \`6mm\`, left mein line \`9mm solid #35703f\`
- **\`.sheet b\`**: akshar \`22pt\` bade, line height \`1.15\`
- **\`.sheet p\`**: bina margin, tirchhe akshar` }, html: `<section class="sheet">
  <b>Chapter 7, the good one</b>
  <p>do not tell me how it ends</p>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 55mm 180mm;\\n  margin: 0;\\n}\\nbody {\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.9;\\n  }\\n}\\n.sheet {\\n  width: 55mm;\\n  height: 179.8mm;\\n  box-sizing: border-box;\\n  overflow: hidden;\\n  padding: 7mm;\\n  background: #f1f5ee;\\n  color: #1e3a2b;\\n  font: 9pt/1.45 Georgia, serif;\\n  print-color-adjust: exact;\\n}\\n.sheet {\\n  display: grid;\\n  align-content: center;\\n  gap: 6mm;\\n  border-left: 9mm solid #35703f;\\n}\\n.sheet b {\\n  font-size: 22pt;\\n  line-height: 1.15;\\n}\\n.sheet p {\\n  margin: 0;\\n  font-style: italic;\\n}");', solution: `@page {
  size: 55mm 180mm;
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
  width: 55mm;
  height: 179.8mm;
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
  align-content: center;
  gap: 6mm;
  border-left: 9mm solid #35703f;
}
.sheet b {
  font-size: 22pt;
  line-height: 1.15;
}
.sheet p {
  margin: 0;
  font-style: italic;
}`, hint: { en: 'Properties you need: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `gap`, `border-left`, `font-size`, `line-height`, `font-style`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `width`, `height`, `box-sizing`, `overflow`, `padding`, `background`, `color`, `font`, `print-color-adjust`, `display`, `align-content`, `gap`, `border-left`, `font-size`, `line-height`, `font-style`' } } },
  ],
};
