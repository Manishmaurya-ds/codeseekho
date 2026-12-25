export default {
  id: 'css-master-paper',
  title: { en: 'Master: Paper and PDF', hi: 'Master: Kaagaz aur PDF' },
  blocks: [
    { en: '`@page { size: A4; margin: 0 }`, a `.sheet` in `mm`, letters in `pt`, `print-color-adjust: exact` for the colours, `zoom` only `@media screen`. Then **Print / PDF**.', hi: '`@page { size: A4; margin: 0 }`, `mm` mein `.sheet`, `pt` mein akshar, rang ke liye `print-color-adjust: exact`, `zoom` sirf `@media screen`. Phir **Print / PDF**.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `@page {
  size: A5;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 31mm;
  background: #d9e6d2;
  color: #1f3324;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #1f3324;
  font-size: 45pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.3mm solid #3c7a45;
  padding-top: 4mm;
}`, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 Georgia, serif;
  }
}
</style>
<section class="sheet">
  <h1>What it costs to repair</h1>
  <p>We tell you the price before we open it. Sometimes it only needs dust off.</p>
  <footer>Workshop 12</footer>
</section>` },
    { how: { en: `- The paper (\`@page\`): paper size \`A5\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: its children one below the other (flex), \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, \`31mm\` air inside, ground \`#d9e6d2\`, letters \`#1f3324\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#1f3324\`, letters \`45pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`0.3mm solid #3c7a45\`, \`4mm\` air above`, hi: `- Kaagaz (\`@page\`): kaagaz ka size \`A5\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, andar \`31mm\` hawa, zameen \`#d9e6d2\`, akshar \`#1f3324\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#1f3324\`, akshar \`45pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`0.3mm solid #3c7a45\`, upar \`4mm\` hawa` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- The paper (\`@page\`): paper size \`A4\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: its children one below the other (flex), \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, \`10mm\` air inside, ground \`#f2d8ca\`, letters \`#4a2415\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#4a2415\`, letters \`24pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`0.3mm solid #b34a25\`, \`3mm\` air above`, hi: `Teen khaali jagah bharo. Plan:

- Kaagaz (\`@page\`): kaagaz ka size \`A4\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, andar \`10mm\` hawa, zameen \`#f2d8ca\`, akshar \`#4a2415\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#4a2415\`, akshar \`24pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`0.3mm solid #b34a25\`, upar \`3mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="sheet">
  <h1>Eat It Standing</h1>
  <p>one street, sixty baskets, no plastic</p>
  <footer>Red Market</footer>
</section>`, starter: `@page {
  size: A4;
  ___: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 210mm;
  height: 296.8mm;
  box-sizing: ___;
  padding: 10mm;
  background: #f2d8ca;
  color: #4a2415;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  ___: #4a2415;
  font-size: 24pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.3mm solid #b34a25;
  padding-top: 3mm;
}`, test: 'return sheet("@page {\\n  size: A4;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  padding: 10mm;\\n  background: #f2d8ca;\\n  color: #4a2415;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #4a2415;\\n  font-size: 24pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.3mm solid #b34a25;\\n  padding-top: 3mm;\\n}");', solution: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 10mm;
  background: #f2d8ca;
  color: #4a2415;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #4a2415;
  font-size: 24pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.3mm solid #b34a25;
  padding-top: 3mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- The paper (\`@page\`): paper size \`A5\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: its children one below the other (flex), \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, \`11mm\` air inside, ground \`#e8d6f0\`, letters \`#371645\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#371645\`, letters \`25pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`0.6mm solid #8a35a8\`, \`4mm\` air above`, hi: `Teen khaali jagah bharo. Plan:

- Kaagaz (\`@page\`): kaagaz ka size \`A5\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, andar \`11mm\` hawa, zameen \`#e8d6f0\`, akshar \`#371645\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#371645\`, akshar \`25pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`0.6mm solid #8a35a8\`, upar \`4mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 Georgia, serif;
  }
}
</style>
<section class="sheet">
  <h1>For people who still write</h1>
  <p>Pencils, sharpened by hand. Yes, we have a machine. No, we do not use it.</p>
  <footer>Paper and Lead</footer>
</section>`, starter: `@page {
  size: A5;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  display: ___;
  flex-direction: column;
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 11mm;
  ___: #e8d6f0;
  color: #371645;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #371645;
  font-size: 25pt;
}
.sheet footer {
  margin-top: ___;
  border-top: 0.6mm solid #8a35a8;
  padding-top: 4mm;
}`, test: 'return sheet("@page {\\n  size: A5;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  padding: 11mm;\\n  background: #e8d6f0;\\n  color: #371645;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #371645;\\n  font-size: 25pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.6mm solid #8a35a8;\\n  padding-top: 4mm;\\n}");', solution: `@page {
  size: A5;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 11mm;
  background: #e8d6f0;
  color: #371645;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #371645;
  font-size: 25pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.6mm solid #8a35a8;
  padding-top: 4mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- The paper (\`@page\`): paper size \`105mm 148mm\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.85\`
- **\`.sheet\`**: its children one below the other (flex), \`105mm\` wide, \`147.8mm\` high, padding and border count into the width, \`12mm\` air inside, ground \`#f0e0c8\`, letters \`#3b2a1a\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#3b2a1a\`, letters \`26pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`1mm solid #a8501f\`, \`5mm\` air above`, hi: `Teen khaali jagah bharo. Plan:

- Kaagaz (\`@page\`): kaagaz ka size \`105mm 148mm\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.85\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`105mm\` chauda, \`147.8mm\` ooncha, padding aur border chaudai mein gine, andar \`12mm\` hawa, zameen \`#f0e0c8\`, akshar \`#3b2a1a\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#3b2a1a\`, akshar \`26pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`1mm solid #a8501f\`, upar \`5mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="sheet">
  <h1>Twenty-seven layers, no secret</h1>
  <p>We fold the dough at two in the night so that you can break it at seven.</p>
  <footer>Butterfield</footer>
</section>`, starter: `@page {
  size: 105mm 148mm;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.85;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  ___: 105mm;
  height: 147.8mm;
  box-sizing: border-box;
  padding: 12mm;
  background: #f0e0c8;
  color: #3b2a1a;
  print-color-adjust: ___;
}
.sheet h1 {
  margin: 0;
  color: #3b2a1a;
  font-size: 26pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 1mm solid #a8501f;
  ___: 5mm;
}`, test: 'return sheet("@page {\\n  size: 105mm 148mm;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.85;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 105mm;\\n  height: 147.8mm;\\n  box-sizing: border-box;\\n  padding: 12mm;\\n  background: #f0e0c8;\\n  color: #3b2a1a;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #3b2a1a;\\n  font-size: 26pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 1mm solid #a8501f;\\n  padding-top: 5mm;\\n}");', solution: `@page {
  size: 105mm 148mm;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.85;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 105mm;
  height: 147.8mm;
  box-sizing: border-box;
  padding: 12mm;
  background: #f0e0c8;
  color: #3b2a1a;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #3b2a1a;
  font-size: 26pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 1mm solid #a8501f;
  padding-top: 5mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- The paper (\`@page\`): paper size \`A4 landscape\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: its children one below the other (flex), \`297mm\` wide, \`209.8mm\` high, padding and border count into the width, \`13mm\` air inside, ground \`#cdeee2\`, letters \`#0f3d36\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#0f3d36\`, letters \`27pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`0.3mm solid #0f7f69\`, \`6mm\` air above`, hi: `Teen khaali jagah bharo. Plan:

- Kaagaz (\`@page\`): kaagaz ka size \`A4 landscape\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`297mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, andar \`13mm\` hawa, zameen \`#cdeee2\`, akshar \`#0f3d36\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#0f3d36\`, akshar \`27pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`0.3mm solid #0f7f69\`, upar \`6mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 Georgia, serif;
  }
}
</style>
<section class="sheet">
  <h1>Skin care with five ingredients</h1>
  <p>If you cannot pronounce it, it is not in the bottle.</p>
  <footer>Leaf and Water</footer>
</section>`, starter: `@page {
  size: A4 landscape;
  margin: ___;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 297mm;
  height: 209.8mm;
  box-sizing: ___;
  padding: 13mm;
  background: #cdeee2;
  color: #0f3d36;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  ___: #0f3d36;
  font-size: 27pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.3mm solid #0f7f69;
  padding-top: 6mm;
}`, test: 'return sheet("@page {\\n  size: A4 landscape;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  padding: 13mm;\\n  background: #cdeee2;\\n  color: #0f3d36;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #0f3d36;\\n  font-size: 27pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.3mm solid #0f7f69;\\n  padding-top: 6mm;\\n}");', solution: `@page {
  size: A4 landscape;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 297mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 13mm;
  background: #cdeee2;
  color: #0f3d36;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #0f3d36;
  font-size: 27pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.3mm solid #0f7f69;
  padding-top: 6mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- The paper (\`@page\`): no margin
- **\`.sheet\`**: its children side by side, \`210mm\` wide, padding and border count into the width, ground \`#1f2450\`, colours also on paper
- **\`.sheet h1\`**: letters \`#e9ebff\`
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), \`3mm\` air above`, hi: `Ye lines abhi baaki hain:

- Kaagaz (\`@page\`): bina margin
- **\`.sheet\`**: bachche saath-saath, \`210mm\` chauda, padding aur border chaudai mein gine, zameen \`#1f2450\`, rang kaagaz par bhi
- **\`.sheet h1\`**: akshar \`#e9ebff\`
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar \`3mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="sheet">
  <h1>Come and see four thousand stars</h1>
  <p>No lamp for thirty kilometres. We bring blankets and a telescope.</p>
  <footer>Dark Valley</footer>
</section>`, starter: `@page {
  size: A4;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  flex-direction: column;
  height: 296.8mm;
  padding: 14mm;
  color: #e9ebff;
}
.sheet h1 {
  margin: 0;
  font-size: 28pt;
}
.sheet footer {
  border-top: 0.6mm solid #8ea2ff;
}`, test: 'return sheet("@page {\\n  size: A4;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  padding: 14mm;\\n  background: #1f2450;\\n  color: #e9ebff;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #e9ebff;\\n  font-size: 28pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.6mm solid #8ea2ff;\\n  padding-top: 3mm;\\n}");', solution: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 14mm;
  background: #1f2450;
  color: #e9ebff;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #e9ebff;
  font-size: 28pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.6mm solid #8ea2ff;
  padding-top: 3mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { exercise: { task: { en: `These lines are still missing:

- The paper (\`@page\`): paper size \`A5\`
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: its children one below the other (flex), \`209.8mm\` high, \`15mm\` air inside, letters \`#3b2a1a\`
- **\`.sheet h1\`**: no margin, letters \`29pt\` big
- **\`.sheet footer\`**: line above \`1mm solid #a8501f\``, hi: `Ye lines abhi baaki hain:

- Kaagaz (\`@page\`): kaagaz ka size \`A5\`
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`209.8mm\` ooncha, andar \`15mm\` hawa, akshar \`#3b2a1a\`
- **\`.sheet h1\`**: bina margin, akshar \`29pt\` bade
- **\`.sheet footer\`**: upar line \`1mm solid #a8501f\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 Georgia, serif;
  }
}
</style>
<section class="sheet">
  <h1>Eight cups on a round table</h1>
  <p>Nobody spoke for the first ten minutes. It was the best meeting of the year.</p>
  <footer>The Table, issue 9</footer>
</section>`, starter: `@page {
  margin: 0;
}
@media screen {
  body {
  }
}
.sheet {
  display: flex;
  width: 148mm;
  box-sizing: border-box;
  background: #f0e0c8;
  print-color-adjust: exact;
}
.sheet h1 {
  color: #3b2a1a;
}
.sheet footer {
  margin-top: auto;
  padding-top: 4mm;
}`, test: 'return sheet("@page {\\n  size: A5;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  padding: 15mm;\\n  background: #f0e0c8;\\n  color: #3b2a1a;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #3b2a1a;\\n  font-size: 29pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 1mm solid #a8501f;\\n  padding-top: 4mm;\\n}");', solution: `@page {
  size: A5;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 15mm;
  background: #f0e0c8;
  color: #3b2a1a;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #3b2a1a;
  font-size: 29pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 1mm solid #a8501f;
  padding-top: 4mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { exercise: { task: { en: `These lines are still missing:

- The paper (\`@page\`): no margin
- **\`.sheet\`**: its children side by side, \`105mm\` wide, padding and border count into the width, ground \`#cfe7f2\`, colours also on paper
- **\`.sheet h1\`**: letters \`#0b3954\`
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), \`5mm\` air above`, hi: `Ye lines abhi baaki hain:

- Kaagaz (\`@page\`): bina margin
- **\`.sheet\`**: bachche saath-saath, \`105mm\` chauda, padding aur border chaudai mein gine, zameen \`#cfe7f2\`, rang kaagaz par bhi
- **\`.sheet h1\`**: akshar \`#0b3954\`
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar \`5mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="sheet">
  <h1>Forty days without a harbour</h1>
  <p>Day one was fear, day two was soup, and from day three on we were at home.</p>
  <footer>Salt Diary</footer>
</section>`, starter: `@page {
  size: 105mm 148mm;
}
@media screen {
  body {
    zoom: 0.85;
  }
}
.sheet {
  flex-direction: column;
  height: 147.8mm;
  padding: 16mm;
  color: #0b3954;
}
.sheet h1 {
  margin: 0;
  font-size: 30pt;
}
.sheet footer {
  border-top: 0.3mm solid #0f7ea8;
}`, test: 'return sheet("@page {\\n  size: 105mm 148mm;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.85;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 105mm;\\n  height: 147.8mm;\\n  box-sizing: border-box;\\n  padding: 16mm;\\n  background: #cfe7f2;\\n  color: #0b3954;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #0b3954;\\n  font-size: 30pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.3mm solid #0f7ea8;\\n  padding-top: 5mm;\\n}");', solution: `@page {
  size: 105mm 148mm;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.85;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 105mm;
  height: 147.8mm;
  box-sizing: border-box;
  padding: 16mm;
  background: #cfe7f2;
  color: #0b3954;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #0b3954;
  font-size: 30pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.3mm solid #0f7ea8;
  padding-top: 5mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { exercise: { task: { en: `These lines are still missing:

- The paper (\`@page\`): paper size \`A4 landscape\`
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: its children one below the other (flex), \`209.8mm\` high, \`17mm\` air inside, letters \`#f1efe9\`
- **\`.sheet h1\`**: no margin, letters \`31pt\` big
- **\`.sheet footer\`**: line above \`0.6mm solid #e8b04b\``, hi: `Ye lines abhi baaki hain:

- Kaagaz (\`@page\`): kaagaz ka size \`A4 landscape\`
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`209.8mm\` ooncha, andar \`17mm\` hawa, akshar \`#f1efe9\`
- **\`.sheet h1\`**: bina margin, akshar \`31pt\` bade
- **\`.sheet footer\`**: upar line \`0.6mm solid #e8b04b\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 Georgia, serif;
  }
}
</style>
<section class="sheet">
  <h1>Music that knows your street</h1>
  <p>Bands from ten kilometres around you, every Friday as one list.</p>
  <footer>Tin Roof</footer>
</section>`, starter: `@page {
  margin: 0;
}
@media screen {
  body {
  }
}
.sheet {
  display: flex;
  width: 297mm;
  box-sizing: border-box;
  background: #24262d;
  print-color-adjust: exact;
}
.sheet h1 {
  color: #f1efe9;
}
.sheet footer {
  margin-top: auto;
  padding-top: 6mm;
}`, test: 'return sheet("@page {\\n  size: A4 landscape;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  padding: 17mm;\\n  background: #24262d;\\n  color: #f1efe9;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #f1efe9;\\n  font-size: 31pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.6mm solid #e8b04b;\\n  padding-top: 6mm;\\n}");', solution: `@page {
  size: A4 landscape;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 297mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 17mm;
  background: #24262d;
  color: #f1efe9;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #f1efe9;
  font-size: 31pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.6mm solid #e8b04b;
  padding-top: 6mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- The paper (\`@page\`): paper size \`A4\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: its children one below the other (flex), \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, \`18mm\` air inside, ground \`#f2d8ca\`, letters \`#4a2415\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#4a2415\`, letters \`32pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`1mm solid #b34a25\`, \`3mm\` air above`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- Kaagaz (\`@page\`): kaagaz ka size \`A4\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, andar \`18mm\` hawa, zameen \`#f2d8ca\`, akshar \`#4a2415\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#4a2415\`, akshar \`32pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`1mm solid #b34a25\`, upar \`3mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="sheet">
  <h1>Repair it with a neighbour</h1>
  <p>Something is broken, somebody near you knows how. Coffee is the currency.</p>
  <footer>Fixit</footer>
</section>`, starter: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding 18mm;
  background: #f2d8ca;
  color: #4a2415;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #4a2415;
  font-size: 32pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 1mm solid #b34a25;
  pading-top: 3mm;
}`, test: 'return sheet("@page {\\n  size: A4;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  padding: 18mm;\\n  background: #f2d8ca;\\n  color: #4a2415;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #4a2415;\\n  font-size: 32pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 1mm solid #b34a25;\\n  padding-top: 3mm;\\n}");', solution: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 18mm;
  background: #f2d8ca;
  color: #4a2415;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #4a2415;
  font-size: 32pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 1mm solid #b34a25;
  padding-top: 3mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- The paper (\`@page\`): paper size \`A5\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: its children one below the other (flex), \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, \`19mm\` air inside, ground \`#fbefad\`, letters \`#3a3204\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#3a3204\`, letters \`33pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`0.3mm solid #f2c200\`, \`4mm\` air above`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- Kaagaz (\`@page\`): kaagaz ka size \`A5\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, andar \`19mm\` hawa, zameen \`#fbefad\`, akshar \`#3a3204\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#3a3204\`, akshar \`33pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`0.3mm solid #f2c200\`, upar \`4mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 Georgia, serif;
  }
}
</style>
<section class="sheet">
  <h1>Lend a pencil, get a poem</h1>
  <p>You leave a pencil, somebody writes with it, you get what they wrote.</p>
  <footer>PENCIL BANK</footer>
</section>`, starter: `@page {
  size: "A5";
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 19mm;
  background = #fbefad;
  color: #3a3204;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #3a3204;
  font-size: 33pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.3mm solid #f2c200;
  padding-top: 4mm;
}`, test: 'return sheet("@page {\\n  size: A5;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  padding: 19mm;\\n  background: #fbefad;\\n  color: #3a3204;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #3a3204;\\n  font-size: 33pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.3mm solid #f2c200;\\n  padding-top: 4mm;\\n}");', solution: `@page {
  size: A5;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 19mm;
  background: #fbefad;
  color: #3a3204;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #3a3204;
  font-size: 33pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.3mm solid #f2c200;
  padding-top: 4mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- The paper (\`@page\`): paper size \`105mm 148mm\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.85\`
- **\`.sheet\`**: its children one below the other (flex), \`105mm\` wide, \`147.8mm\` high, padding and border count into the width, \`20mm\` air inside, ground \`#163530\`, letters \`#e4f3ec\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#e4f3ec\`, letters \`34pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`0.6mm solid #5fd3a2\`, \`5mm\` air above`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- Kaagaz (\`@page\`): kaagaz ka size \`105mm 148mm\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.85\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`105mm\` chauda, \`147.8mm\` ooncha, padding aur border chaudai mein gine, andar \`20mm\` hawa, zameen \`#163530\`, akshar \`#e4f3ec\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#e4f3ec\`, akshar \`34pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`0.6mm solid #5fd3a2\`, upar \`5mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="sheet">
  <h1>Ten minutes of forest</h1>
  <p>Sounds from one real place, recorded before sunrise.</p>
  <footer>Breathe</footer>
</section>`, starter: `@page {
  size: 105mm 148mm;
  margin 0;
}
@media screen {
  body {
    zoom: 0.85;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 105mm;
  height: 147.8mm;
  box-sizing: border-box;
  padding: 20mm;
  background: #163530;
  colors: #e4f3ec;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #e4f3ec;
  font-size: 34pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.6mm solid #5fd3a2;
  padding-top: 5mm;
}`, test: 'return sheet("@page {\\n  size: 105mm 148mm;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.85;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 105mm;\\n  height: 147.8mm;\\n  box-sizing: border-box;\\n  padding: 20mm;\\n  background: #163530;\\n  color: #e4f3ec;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #e4f3ec;\\n  font-size: 34pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.6mm solid #5fd3a2;\\n  padding-top: 5mm;\\n}");', solution: `@page {
  size: 105mm 148mm;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.85;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 105mm;
  height: 147.8mm;
  box-sizing: border-box;
  padding: 20mm;
  background: #163530;
  color: #e4f3ec;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #e4f3ec;
  font-size: 34pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.6mm solid #5fd3a2;
  padding-top: 5mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- The paper (\`@page\`): paper size \`A4 landscape\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: its children one below the other (flex), \`297mm\` wide, \`209.8mm\` high, padding and border count into the width, \`21mm\` air inside, ground \`#24262d\`, letters \`#f1efe9\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#f1efe9\`, letters \`35pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`1mm solid #e8b04b\`, \`6mm\` air above`, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- Kaagaz (\`@page\`): kaagaz ka size \`A4 landscape\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`297mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, andar \`21mm\` hawa, zameen \`#24262d\`, akshar \`#f1efe9\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#f1efe9\`, akshar \`35pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`1mm solid #e8b04b\`, upar \`6mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 Georgia, serif;
  }
}
</style>
<section class="sheet">
  <h1>Time, but calm</h1>
  <p>One hand, one circle, no numbers that shout.</p>
  <footer>Second</footer>
</section>`, starter: `@page {
  size: A4 landscape;
  margin: 0;
}
@media screen {
  body {
    zoom = 0.3;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 297mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 21mm;
  background: #24262d;
  color: #f1efe9;
  print-color-adjust: "exact";
}
.sheet h1 {
  margin: 0;
  color: #f1efe9;
  font-size: 35pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 1mm solid #e8b04b;
  padding-top: 6mm;
}`, test: 'return sheet("@page {\\n  size: A4 landscape;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  padding: 21mm;\\n  background: #24262d;\\n  color: #f1efe9;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #f1efe9;\\n  font-size: 35pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 1mm solid #e8b04b;\\n  padding-top: 6mm;\\n}");', solution: `@page {
  size: A4 landscape;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 297mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 21mm;
  background: #24262d;
  color: #f1efe9;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #f1efe9;
  font-size: 35pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 1mm solid #e8b04b;
  padding-top: 6mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- The paper (\`@page\`): paper size \`A4\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: its children one below the other (flex), \`210mm\` wide, \`296.8mm\` high, padding and border count into the width, \`22mm\` air inside, ground \`#d9e6d2\`, letters \`#1f3324\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#1f3324\`, letters \`36pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`0.3mm solid #3c7a45\`, \`3mm\` air above`, hi: `Sab likho:

- Kaagaz (\`@page\`): kaagaz ka size \`A4\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.42\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`210mm\` chauda, \`296.8mm\` ooncha, padding aur border chaudai mein gine, andar \`22mm\` hawa, zameen \`#d9e6d2\`, akshar \`#1f3324\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#1f3324\`, akshar \`36pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`0.3mm solid #3c7a45\`, upar \`3mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="sheet">
  <h1>What it costs to repair</h1>
  <p>We tell you the price before we open it. Sometimes it only needs dust off.</p>
  <footer>Workshop 12</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: A4;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  padding: 22mm;\\n  background: #d9e6d2;\\n  color: #1f3324;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #1f3324;\\n  font-size: 36pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.3mm solid #3c7a45;\\n  padding-top: 3mm;\\n}");', solution: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 22mm;
  background: #d9e6d2;
  color: #1f3324;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #1f3324;
  font-size: 36pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.3mm solid #3c7a45;
  padding-top: 3mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- The paper (\`@page\`): paper size \`A5\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: its children one below the other (flex), \`148mm\` wide, \`209.8mm\` high, padding and border count into the width, \`23mm\` air inside, ground \`#fbefad\`, letters \`#3a3204\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#3a3204\`, letters \`37pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`0.6mm solid #f2c200\`, \`4mm\` air above`, hi: `Sab likho:

- Kaagaz (\`@page\`): kaagaz ka size \`A5\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.6\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`148mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, andar \`23mm\` hawa, zameen \`#fbefad\`, akshar \`#3a3204\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#3a3204\`, akshar \`37pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`0.6mm solid #f2c200\`, upar \`4mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 Georgia, serif;
  }
}
</style>
<section class="sheet">
  <h1>Rain Has Rhythm</h1>
  <p>bring boots</p>
  <footer>Monsoon Loud</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: A5;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  padding: 23mm;\\n  background: #fbefad;\\n  color: #3a3204;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #3a3204;\\n  font-size: 37pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.6mm solid #f2c200;\\n  padding-top: 4mm;\\n}");', solution: `@page {
  size: A5;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 23mm;
  background: #fbefad;
  color: #3a3204;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #3a3204;
  font-size: 37pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.6mm solid #f2c200;
  padding-top: 4mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- The paper (\`@page\`): paper size \`105mm 148mm\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.85\`
- **\`.sheet\`**: its children one below the other (flex), \`105mm\` wide, \`147.8mm\` high, padding and border count into the width, \`24mm\` air inside, ground \`#e8d6f0\`, letters \`#371645\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#371645\`, letters \`38pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`1mm solid #8a35a8\`, \`5mm\` air above`, hi: `Sab likho:

- Kaagaz (\`@page\`): kaagaz ka size \`105mm 148mm\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.85\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`105mm\` chauda, \`147.8mm\` ooncha, padding aur border chaudai mein gine, andar \`24mm\` hawa, zameen \`#e8d6f0\`, akshar \`#371645\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#371645\`, akshar \`38pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`1mm solid #8a35a8\`, upar \`5mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="sheet">
  <h1>Cats Do Nothing</h1>
  <p>and thousands watch</p>
  <footer>Whisker Fest</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 105mm 148mm;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.85;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 105mm;\\n  height: 147.8mm;\\n  box-sizing: border-box;\\n  padding: 24mm;\\n  background: #e8d6f0;\\n  color: #371645;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #371645;\\n  font-size: 38pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 1mm solid #8a35a8;\\n  padding-top: 5mm;\\n}");', solution: `@page {
  size: 105mm 148mm;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.85;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 105mm;
  height: 147.8mm;
  box-sizing: border-box;
  padding: 24mm;
  background: #e8d6f0;
  color: #371645;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #371645;
  font-size: 38pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 1mm solid #8a35a8;
  padding-top: 5mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- The paper (\`@page\`): paper size \`A4 landscape\`, no margin
- Only on the screen: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: its children one below the other (flex), \`297mm\` wide, \`209.8mm\` high, padding and border count into the width, \`25mm\` air inside, ground \`#ffd6df\`, letters \`#571430\`, colours also on paper
- **\`.sheet h1\`**: no margin, letters \`#571430\`, letters \`39pt\` big
- **\`.sheet footer\`**: pushed to the bottom (automatic margin), line above \`0.3mm solid #c92a5f\`, \`6mm\` air above`, hi: `Sab likho:

- Kaagaz (\`@page\`): kaagaz ka size \`A4 landscape\`, bina margin
- Sirf screen par: **\`body\`**: zoom \`0.3\`
- **\`.sheet\`**: bachche ek ke neeche ek (flex), \`297mm\` chauda, \`209.8mm\` ooncha, padding aur border chaudai mein gine, andar \`25mm\` hawa, zameen \`#ffd6df\`, akshar \`#571430\`, rang kaagaz par bhi
- **\`.sheet h1\`**: bina margin, akshar \`#571430\`, akshar \`39pt\` bade
- **\`.sheet footer\`**: neeche dhakela (automatic margin), upar line \`0.3mm solid #c92a5f\`, upar \`6mm\` hawa` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 Georgia, serif;
  }
}
</style>
<section class="sheet">
  <h1>Soft things for loud days</h1>
  <p>Five ingredients at most. We counted.</p>
  <footer>Petal</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: A4 landscape;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  padding: 25mm;\\n  background: #ffd6df;\\n  color: #571430;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #571430;\\n  font-size: 39pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.3mm solid #c92a5f;\\n  padding-top: 6mm;\\n}");', solution: `@page {
  size: A4 landscape;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 297mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 25mm;
  background: #ffd6df;
  color: #571430;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #571430;
  font-size: 39pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.3mm solid #c92a5f;
  padding-top: 6mm;
}`, hint: { en: 'Properties: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`', hi: 'Ye properties lagengi: `size`, `margin`, `zoom`, `display`, `flex-direction`, `width`, `height`, `box-sizing`, `padding`, `background`, `color`, `print-color-adjust`, `font-size`, `margin-top`, `border-top`, `padding-top`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`@page\`, \`@media screen\`, \`.sheet\`, \`.sheet h1\`, \`.sheet footer\`

The numbers and colours, not in order: \`#24262d\`, \`#f1efe9\`, \`0\`, \`0.42\`, \`0.6mm solid #e8b04b\`, \`210mm\`, \`26mm\`, \`296.8mm\`, \`3mm\`, \`40pt\`, \`A4\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`@page\`, \`@media screen\`, \`.sheet\`, \`.sheet h1\`, \`.sheet footer\`

Number aur rang, bina kram ke: \`#24262d\`, \`#f1efe9\`, \`0\`, \`0.42\`, \`0.6mm solid #e8b04b\`, \`210mm\`, \`26mm\`, \`296.8mm\`, \`3mm\`, \`40pt\`, \`A4\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="sheet">
  <h1>Old sound, new cables</h1>
  <p>Played, repaired, played again.</p>
  <footer>Loud and Clear</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: A4;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.42;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  padding: 26mm;\\n  background: #24262d;\\n  color: #f1efe9;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #f1efe9;\\n  font-size: 40pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.6mm solid #e8b04b;\\n  padding-top: 3mm;\\n}");', solution: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.42;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 26mm;
  background: #24262d;
  color: #f1efe9;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #f1efe9;
  font-size: 40pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.6mm solid #e8b04b;
  padding-top: 3mm;
}`, hint: { en: 'First step: The paper (`@page`): paper size `A4`, no margin', hi: 'Pehla kadam: Kaagaz (`@page`): kaagaz ka size `A4`, bina margin' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`@page\`, \`@media screen\`, \`.sheet\`, \`.sheet h1\`, \`.sheet footer\`

The numbers and colours, not in order: \`#10264f\`, \`#d5e3ff\`, \`0\`, \`0.6\`, \`148mm\`, \`1mm solid #2459d6\`, \`209.8mm\`, \`27mm\`, \`41pt\`, \`4mm\`, \`A5\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`@page\`, \`@media screen\`, \`.sheet\`, \`.sheet h1\`, \`.sheet footer\`

Number aur rang, bina kram ke: \`#10264f\`, \`#d5e3ff\`, \`0\`, \`0.6\`, \`148mm\`, \`1mm solid #2459d6\`, \`209.8mm\`, \`27mm\`, \`41pt\`, \`4mm\`, \`A5\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 Georgia, serif;
  }
}
</style>
<section class="sheet">
  <h1>All your bills in one quiet place</h1>
  <p>We read them, sort them, and remind you before it costs extra.</p>
  <footer>Paperplane</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: A5;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.6;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 148mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  padding: 27mm;\\n  background: #d5e3ff;\\n  color: #10264f;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #10264f;\\n  font-size: 41pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 1mm solid #2459d6;\\n  padding-top: 4mm;\\n}");', solution: `@page {
  size: A5;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.6;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 148mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 27mm;
  background: #d5e3ff;
  color: #10264f;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #10264f;
  font-size: 41pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 1mm solid #2459d6;
  padding-top: 4mm;
}`, hint: { en: 'First step: The paper (`@page`): paper size `A5`, no margin', hi: 'Pehla kadam: Kaagaz (`@page`): kaagaz ka size `A5`, bina margin' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`@page\`, \`@media screen\`, \`.sheet\`, \`.sheet h1\`, \`.sheet footer\`

The numbers and colours, not in order: \`#1f3324\`, \`#d9e6d2\`, \`0\`, \`0.3mm solid #3c7a45\`, \`0.85\`, \`105mm\`, \`105mm 148mm\`, \`147.8mm\`, \`28mm\`, \`42pt\`, \`5mm\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`@page\`, \`@media screen\`, \`.sheet\`, \`.sheet h1\`, \`.sheet footer\`

Number aur rang, bina kram ke: \`#1f3324\`, \`#d9e6d2\`, \`0\`, \`0.3mm solid #3c7a45\`, \`0.85\`, \`105mm\`, \`105mm 148mm\`, \`147.8mm\`, \`28mm\`, \`42pt\`, \`5mm\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 system-ui, sans-serif;
  }
}
</style>
<section class="sheet">
  <h1>Seven days, one pair of boots</h1>
  <p>A walk through the valleys that have no road yet.</p>
  <footer>Two Passes</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: 105mm 148mm;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.85;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 105mm;\\n  height: 147.8mm;\\n  box-sizing: border-box;\\n  padding: 28mm;\\n  background: #d9e6d2;\\n  color: #1f3324;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #1f3324;\\n  font-size: 42pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.3mm solid #3c7a45;\\n  padding-top: 5mm;\\n}");', solution: `@page {
  size: 105mm 148mm;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.85;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 105mm;
  height: 147.8mm;
  box-sizing: border-box;
  padding: 28mm;
  background: #d9e6d2;
  color: #1f3324;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #1f3324;
  font-size: 42pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.3mm solid #3c7a45;
  padding-top: 5mm;
}`, hint: { en: 'First step: The paper (`@page`): paper size `105mm 148mm`, no margin', hi: 'Pehla kadam: Kaagaz (`@page`): kaagaz ka size `105mm 148mm`, bina margin' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`@page\`, \`@media screen\`, \`.sheet\`, \`.sheet h1\`, \`.sheet footer\`

The numbers and colours, not in order: \`#38151f\`, \`#f8e9ee\`, \`0\`, \`0.3\`, \`0.6mm solid #f0668e\`, \`209.8mm\`, \`297mm\`, \`29mm\`, \`43pt\`, \`6mm\`, \`A4 landscape\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`@page\`, \`@media screen\`, \`.sheet\`, \`.sheet h1\`, \`.sheet footer\`

Number aur rang, bina kram ke: \`#38151f\`, \`#f8e9ee\`, \`0\`, \`0.3\`, \`0.6mm solid #f0668e\`, \`209.8mm\`, \`297mm\`, \`29mm\`, \`43pt\`, \`6mm\`, \`A4 landscape\`` }, html: `<style data-cs>
@layer base {
  body {
    margin: 0;
  }
  .sheet {
    font: 14pt/1.5 Georgia, serif;
  }
}
</style>
<section class="sheet">
  <h1>Three strings are enough</h1>
  <p>Live music in a cellar for eighty people.</p>
  <footer>Red Room</footer>
</section>`, starter: '', test: 'return sheet("@page {\\n  size: A4 landscape;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.3;\\n  }\\n}\\n.sheet {\\n  display: flex;\\n  flex-direction: column;\\n  width: 297mm;\\n  height: 209.8mm;\\n  box-sizing: border-box;\\n  padding: 29mm;\\n  background: #38151f;\\n  color: #f8e9ee;\\n  print-color-adjust: exact;\\n}\\n.sheet h1 {\\n  margin: 0;\\n  color: #f8e9ee;\\n  font-size: 43pt;\\n}\\n.sheet footer {\\n  margin-top: auto;\\n  border-top: 0.6mm solid #f0668e;\\n  padding-top: 6mm;\\n}");', solution: `@page {
  size: A4 landscape;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.3;
  }
}
.sheet {
  display: flex;
  flex-direction: column;
  width: 297mm;
  height: 209.8mm;
  box-sizing: border-box;
  padding: 29mm;
  background: #38151f;
  color: #f8e9ee;
  print-color-adjust: exact;
}
.sheet h1 {
  margin: 0;
  color: #f8e9ee;
  font-size: 43pt;
}
.sheet footer {
  margin-top: auto;
  border-top: 0.6mm solid #f0668e;
  padding-top: 6mm;
}`, hint: { en: 'First step: The paper (`@page`): paper size `A4 landscape`, no margin', hi: 'Pehla kadam: Kaagaz (`@page`): kaagaz ka size `A4 landscape`, bina margin' } } },
  ],
};
