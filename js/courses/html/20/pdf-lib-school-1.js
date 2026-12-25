export default {
  id: 'pdf-lib-school-1',
  title: { en: 'PDFs: For school 1', hi: 'PDF: School ke liye 1' },
  blocks: [
    { en: `Eighty kinds of printed things, each in its own colours. The finished sheet above each task is one good answer.

1. Write \`@page\` with the size first, then one \`.sheet\` that is exactly as big (0.2mm less in height, so no empty page follows).
2. All measures in mm, all letters in pt. So the screen can never surprise you.
3. Colours: ground, text, one accent, one second colour. Not more.
4. \`@media screen { body { zoom: 0.4; } }\` makes the sheet small enough for a phone, only on the screen.
5. **Print / PDF** above the preview saves it as a real file. Choose "no margins" and "background graphics" if your browser asks.`, hi: `Assi tarah ki chhapi hui cheezein, har ek apne rangon mein. Har task ke upar taiyaar sheet ek achha jawab hai.

1. Pehle size ke saath \`@page\`, phir ek \`.sheet\` jo bilkul utni hi badi ho (height mein 0.2mm kam, taaki khaali page na aaye).
2. Saare naap mm mein, saare akshar pt mein. Tab screen kabhi dhokha nahi degi.
3. Rang: zameen, text, ek accent, ek doosra rang. Zyada nahi.
4. \`@media screen { body { zoom: 0.4; } }\` sheet ko phone ke liye chhota karta hai, sirf screen par.
5. Preview ke upar **Print / PDF** use asli file banata hai. Browser poochhe to "no margins" aur "background graphics" chuno.` },
    { h: { en: 'Mark sheet: Sunrise Public School', hi: 'Marksheet: Sunrise Public School' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Mark sheet.** Paper: 210 × 297mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Sunrise Public School\`, \`Asha Verma, class 10, 2027\`, \`Subject\`, \`Marks\`, \`Maths\`, \`91\`, \`Science\`, \`88\`, \`English\`, \`76\`, \`Hindi\`, \`94\`, \`History\`, \`81\`, \`430 of 500, 86.0 %\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Marksheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Sunrise Public School\`, \`Asha Verma, class 10, 2027\`, \`Subject\`, \`Marks\`, \`Maths\`, \`91\`, \`Science\`, \`88\`, \`English\`, \`76\`, \`Hindi\`, \`94\`, \`History\`, \`81\`, \`430 of 500, 86.0 %\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Sunrise Public School\\")","This text is missing: Sunrise Public School","Ye text nahi mila: Sunrise Public School"],["js:has(\\"Asha Verma, class 10, 2027\\")","This text is missing: Asha Verma, class 10, 2027","Ye text nahi mila: Asha Verma, class 10, 2027"],["js:has(\\"Subject\\")","This text is missing: Subject","Ye text nahi mila: Subject"],["js:has(\\"Marks\\")","This text is missing: Marks","Ye text nahi mila: Marks"],["js:has(\\"Maths\\")","This text is missing: Maths","Ye text nahi mila: Maths"],["js:has(\\"91\\")","This text is missing: 91","Ye text nahi mila: 91"],["js:has(\\"Science\\")","This text is missing: Science","Ye text nahi mila: Science"],["js:has(\\"88\\")","This text is missing: 88","Ye text nahi mila: 88"],["js:has(\\"English\\")","This text is missing: English","Ye text nahi mila: English"],["js:has(\\"76\\")","This text is missing: 76","Ye text nahi mila: 76"],["js:has(\\"Hindi\\")","This text is missing: Hindi","Ye text nahi mila: Hindi"],["js:has(\\"94\\")","This text is missing: 94","Ye text nahi mila: 94"],["js:has(\\"History\\")","This text is missing: History","Ye text nahi mila: History"],["js:has(\\"81\\")","This text is missing: 81","Ye text nahi mila: 81"],["js:has(\\"430 of 500, 86.0 %\\")","This text is missing: 430 of 500, 86.0 %","Ye text nahi mila: 430 of 500, 86.0 %"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: Georgia, serif; padding: 18mm; border: 2mm solid #0f86b3; }
  header { text-align: center; }
  h1 { margin: 0; font-size: 28pt; color: #0f86b3; }
  table { width: 100%; border-collapse: collapse; margin: 12mm 0; font-size: 13pt; }
  td, th { padding: 4mm; text-align: left; border-bottom: 0.3mm solid #cfe7f2; }
  td:last-child { width: 60mm; }
  td i { display: block; height: 4mm; background: #0f86b3; }
  .sum { font-size: 18pt; text-align: center; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>Sunrise Public School</h1><p>Asha Verma, class 10, 2027</p></header>
  <table>
    <tr><th>Subject</th><th>Marks</th><th></th></tr>
    <tr><td>Maths</td><td>91</td><td><i style="width: 91%"></i></td></tr>
    <tr><td>Science</td><td>88</td><td><i style="width: 88%"></i></td></tr>
    <tr><td>English</td><td>76</td><td><i style="width: 76%"></i></td></tr>
    <tr><td>Hindi</td><td>94</td><td><i style="width: 94%"></i></td></tr>
    <tr><td>History</td><td>81</td><td><i style="width: 81%"></i></td></tr>
  </table>
  <p class="sum">430 of 500, 86.0 %</p>
</div>` } },
    { h: { en: 'Mark sheet: Hill School', hi: 'Marksheet: Hill School' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Mark sheet.** Paper: 210 × 297mm, no margin. Colours: ground \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, second \`#eddccf\`.

- Text on it, in this order: \`Hill School\`, \`Omar Khan, class 8, 2027\`, \`Subject\`, \`Marks\`, \`Maths\`, \`62\`, \`Science\`, \`71\`, \`Art\`, \`98\`, \`Sport\`, \`95\`, \`326 of 400, 81.5 %\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Marksheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, doosra \`#eddccf\`.

- Uspar text, isi kram mein: \`Hill School\`, \`Omar Khan, class 8, 2027\`, \`Subject\`, \`Marks\`, \`Maths\`, \`62\`, \`Science\`, \`71\`, \`Art\`, \`98\`, \`Sport\`, \`95\`, \`326 of 400, 81.5 %\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Hill School\\")","This text is missing: Hill School","Ye text nahi mila: Hill School"],["js:has(\\"Omar Khan, class 8, 2027\\")","This text is missing: Omar Khan, class 8, 2027","Ye text nahi mila: Omar Khan, class 8, 2027"],["js:has(\\"Subject\\")","This text is missing: Subject","Ye text nahi mila: Subject"],["js:has(\\"Marks\\")","This text is missing: Marks","Ye text nahi mila: Marks"],["js:has(\\"Maths\\")","This text is missing: Maths","Ye text nahi mila: Maths"],["js:has(\\"62\\")","This text is missing: 62","Ye text nahi mila: 62"],["js:has(\\"Science\\")","This text is missing: Science","Ye text nahi mila: Science"],["js:has(\\"71\\")","This text is missing: 71","Ye text nahi mila: 71"],["js:has(\\"Art\\")","This text is missing: Art","Ye text nahi mila: Art"],["js:has(\\"98\\")","This text is missing: 98","Ye text nahi mila: 98"],["js:has(\\"Sport\\")","This text is missing: Sport","Ye text nahi mila: Sport"],["js:has(\\"95\\")","This text is missing: 95","Ye text nahi mila: 95"],["js:has(\\"326 of 400, 81.5 %\\")","This text is missing: 326 of 400, 81.5 %","Ye text nahi mila: 326 of 400, 81.5 %"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a4343a')","Use the accent colour #a4343a","Accent rang #a4343a lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #faf6ee; color: #3b1f1b; font-family: Georgia, serif; padding: 18mm; border: 2mm solid #a4343a; }
  header { text-align: center; }
  h1 { margin: 0; font-size: 28pt; color: #a4343a; }
  table { width: 100%; border-collapse: collapse; margin: 12mm 0; font-size: 13pt; }
  td, th { padding: 4mm; text-align: left; border-bottom: 0.3mm solid #eddccf; }
  td:last-child { width: 60mm; }
  td i { display: block; height: 4mm; background: #a4343a; }
  .sum { font-size: 18pt; text-align: center; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>Hill School</h1><p>Omar Khan, class 8, 2027</p></header>
  <table>
    <tr><th>Subject</th><th>Marks</th><th></th></tr>
    <tr><td>Maths</td><td>62</td><td><i style="width: 62%"></i></td></tr>
    <tr><td>Science</td><td>71</td><td><i style="width: 71%"></i></td></tr>
    <tr><td>Art</td><td>98</td><td><i style="width: 98%"></i></td></tr>
    <tr><td>Sport</td><td>95</td><td><i style="width: 95%"></i></td></tr>
  </table>
  <p class="sum">326 of 400, 81.5 %</p>
</div>` } },
    { h: { en: 'Exam paper: Hill School', hi: 'Exam paper: Hill School' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Exam paper.** Paper: 210 × 297mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`Hill School\`, \`Science, class 7, one hour, 20 marks\`, \`Why is the sky dark at night?\`, \`Draw a leaf and name four parts.\`, \`What does a magnet do to iron, copper and wood?\`, \`How do you make salt water drinkable?\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Exam paper.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`Hill School\`, \`Science, class 7, one hour, 20 marks\`, \`Why is the sky dark at night?\`, \`Draw a leaf and name four parts.\`, \`What does a magnet do to iron, copper and wood?\`, \`How do you make salt water drinkable?\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Hill School\\")","This text is missing: Hill School","Ye text nahi mila: Hill School"],["js:has(\\"Science, class 7, one hour, 20 marks\\")","This text is missing: Science, class 7, one hour, 20 marks","Ye text nahi mila: Science, class 7, one hour, 20 marks"],["js:has(\\"Why is the sky dark at night?\\")","This text is missing: Why is the sky dark at night?","Ye text nahi mila: Why is the sky dark at night?"],["js:has(\\"Draw a leaf and name four parts.\\")","This text is missing: Draw a leaf and name four parts.","Ye text nahi mila: Draw a leaf and name four parts."],["js:has(\\"What does a magnet do to iron, copper and wood?\\")","This text is missing: What does a magnet do to iron, copper and wood?","Ye text nahi mila: What does a magnet do to iron, copper and wood?"],["js:has(\\"How do you make salt water drinkable?\\")","This text is missing: How do you make salt water drinkable?","Ye text nahi mila: How do you make salt water drinkable?"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #ffffff; color: #111111; font-family: Georgia, serif; padding: 20mm; font-size: 12pt; }
  header { text-align: center; border-bottom: 1mm double #111111; }
  h1 { font-size: 20pt; margin: 0; }
  li { margin: 0 0 24mm; padding-left: 3mm; }
  li b { float: right; color: #e1251b; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>Hill School</h1><p>Science, class 7, one hour, 20 marks</p></header>
  <ol>
    <li><span>Why is the sky dark at night?</span> <b>[5]</b></li>
    <li><span>Draw a leaf and name four parts.</span> <b>[5]</b></li>
    <li><span>What does a magnet do to iron, copper and wood?</span> <b>[6]</b></li>
    <li><span>How do you make salt water drinkable?</span> <b>[4]</b></li>
  </ol>
</div>` } },
    { h: { en: 'Exam paper: Loop School', hi: 'Exam paper: Loop School' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Exam paper.** Paper: 210 × 297mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Loop School\`, \`HTML, first test, 45 minutes\`, \`Write a page with a heading and a list of three things.\`, \`What is the difference between id and class?\`, \`Find the mistake:\`, \`<p>Hello<p>\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Exam paper.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Loop School\`, \`HTML, first test, 45 minutes\`, \`Write a page with a heading and a list of three things.\`, \`What is the difference between id and class?\`, \`Find the mistake:\`, \`<p>Hello<p>\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Loop School\\")","This text is missing: Loop School","Ye text nahi mila: Loop School"],["js:has(\\"HTML, first test, 45 minutes\\")","This text is missing: HTML, first test, 45 minutes","Ye text nahi mila: HTML, first test, 45 minutes"],["js:has(\\"Write a page with a heading and a list of three things.\\")","This text is missing: Write a page with a heading and a list of three things.","Ye text nahi mila: Write a page with a heading and a list of three things."],["js:has(\\"What is the difference between id and class?\\")","This text is missing: What is the difference between id and class?","Ye text nahi mila: What is the difference between id and class?"],["js:has(\\"Find the mistake:\\")","This text is missing: Find the mistake:","Ye text nahi mila: Find the mistake:"],["js:has(\\"\\u003cp>Hello\\u003cp>\\")","This text is missing: \\u003cp>Hello\\u003cp>","Ye text nahi mila: \\u003cp>Hello\\u003cp>"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: Georgia, serif; padding: 20mm; font-size: 12pt; }
  header { text-align: center; border-bottom: 1mm double #1f2a36; }
  h1 { font-size: 20pt; margin: 0; }
  li { margin: 0 0 24mm; padding-left: 3mm; }
  li b { float: right; color: #466a86; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>Loop School</h1><p>HTML, first test, 45 minutes</p></header>
  <ol>
    <li><span>Write a page with a heading and a list of three things.</span> <b>[5]</b></li>
    <li><span>What is the difference between id and class?</span> <b>[5]</b></li>
    <li><span>Find the mistake: <code>&lt;p&gt;Hello&lt;p&gt;</code></span> <b>[2]</b></li>
  </ol>
</div>` } },
    { h: { en: 'Flash cards: <a>', hi: 'Flash cards: <a>' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Flash cards.** Paper: 210 × 297mm, no margin. Colours: ground \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, second \`#dfd8ff\`.

- Text on it, in this order: \`<a>\`, \`a link\`, \`<img>\`, \`a picture, with alt\`, \`<ul>\`, \`a list with dots\`, \`<ol>\`, \`a list with numbers\`, \`<main>\`, \`the main content\`, \`<nav>\`, \`the menu\`, \`<form>\`, \`something to fill in\`, \`<footer>\`, \`the end of the page\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Flash cards.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, doosra \`#dfd8ff\`.

- Uspar text, isi kram mein: \`<a>\`, \`a link\`, \`<img>\`, \`a picture, with alt\`, \`<ul>\`, \`a list with dots\`, \`<ol>\`, \`a list with numbers\`, \`<main>\`, \`the main content\`, \`<nav>\`, \`the menu\`, \`<form>\`, \`something to fill in\`, \`<footer>\`, \`the end of the page\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"\\u003ca>\\")","This text is missing: \\u003ca>","Ye text nahi mila: \\u003ca>"],["js:has(\\"a link\\")","This text is missing: a link","Ye text nahi mila: a link"],["js:has(\\"\\u003cimg>\\")","This text is missing: \\u003cimg>","Ye text nahi mila: \\u003cimg>"],["js:has(\\"a picture, with alt\\")","This text is missing: a picture, with alt","Ye text nahi mila: a picture, with alt"],["js:has(\\"\\u003cul>\\")","This text is missing: \\u003cul>","Ye text nahi mila: \\u003cul>"],["js:has(\\"a list with dots\\")","This text is missing: a list with dots","Ye text nahi mila: a list with dots"],["js:has(\\"\\u003col>\\")","This text is missing: \\u003col>","Ye text nahi mila: \\u003col>"],["js:has(\\"a list with numbers\\")","This text is missing: a list with numbers","Ye text nahi mila: a list with numbers"],["js:has(\\"\\u003cmain>\\")","This text is missing: \\u003cmain>","Ye text nahi mila: \\u003cmain>"],["js:has(\\"the main content\\")","This text is missing: the main content","Ye text nahi mila: the main content"],["js:has(\\"\\u003cnav>\\")","This text is missing: \\u003cnav>","Ye text nahi mila: \\u003cnav>"],["js:has(\\"the menu\\")","This text is missing: the menu","Ye text nahi mila: the menu"],["js:has(\\"\\u003cform>\\")","This text is missing: \\u003cform>","Ye text nahi mila: \\u003cform>"],["js:has(\\"something to fill in\\")","This text is missing: something to fill in","Ye text nahi mila: something to fill in"],["js:has(\\"\\u003cfooter>\\")","This text is missing: \\u003cfooter>","Ye text nahi mila: \\u003cfooter>"],["js:has(\\"the end of the page\\")","This text is missing: the end of the page","Ye text nahi mila: the end of the page"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#6a48f0')","Use the accent colour #6a48f0","Accent rang #6a48f0 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f5f3ff; color: #2e2466; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(4, 1fr); }
  .sheet div { border: 0.2mm dashed #999999; display: grid; place-content: center; text-align: center; padding: 6mm; }
  h2 { font-size: 30pt; margin: 0; color: #6a48f0; }
  p { font-size: 14pt; margin: 2mm 0 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><h2>&lt;a&gt;</h2><p>a link</p></div>
  <div><h2>&lt;img&gt;</h2><p>a picture, with alt</p></div>
  <div><h2>&lt;ul&gt;</h2><p>a list with dots</p></div>
  <div><h2>&lt;ol&gt;</h2><p>a list with numbers</p></div>
  <div><h2>&lt;main&gt;</h2><p>the main content</p></div>
  <div><h2>&lt;nav&gt;</h2><p>the menu</p></div>
  <div><h2>&lt;form&gt;</h2><p>something to fill in</p></div>
  <div><h2>&lt;footer&gt;</h2><p>the end of the page</p></div>
</div>` } },
    { h: { en: 'Flash cards: Frugal', hi: 'Flash cards: Frugal' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Flash cards.** Paper: 210 × 297mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Frugal\`, \`careful with money\`, \`Brisk\`, \`quick and fresh\`, \`Lucid\`, \`easy to understand\`, \`Zeal\`, \`great energy\`, \`Novice\`, \`a beginner\`, \`Vivid\`, \`bright and alive\`, \`Meagre\`, \`too little\`, \`Candid\`, \`open and honest\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Flash cards.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Frugal\`, \`careful with money\`, \`Brisk\`, \`quick and fresh\`, \`Lucid\`, \`easy to understand\`, \`Zeal\`, \`great energy\`, \`Novice\`, \`a beginner\`, \`Vivid\`, \`bright and alive\`, \`Meagre\`, \`too little\`, \`Candid\`, \`open and honest\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Frugal\\")","This text is missing: Frugal","Ye text nahi mila: Frugal"],["js:has(\\"careful with money\\")","This text is missing: careful with money","Ye text nahi mila: careful with money"],["js:has(\\"Brisk\\")","This text is missing: Brisk","Ye text nahi mila: Brisk"],["js:has(\\"quick and fresh\\")","This text is missing: quick and fresh","Ye text nahi mila: quick and fresh"],["js:has(\\"Lucid\\")","This text is missing: Lucid","Ye text nahi mila: Lucid"],["js:has(\\"easy to understand\\")","This text is missing: easy to understand","Ye text nahi mila: easy to understand"],["js:has(\\"Zeal\\")","This text is missing: Zeal","Ye text nahi mila: Zeal"],["js:has(\\"great energy\\")","This text is missing: great energy","Ye text nahi mila: great energy"],["js:has(\\"Novice\\")","This text is missing: Novice","Ye text nahi mila: Novice"],["js:has(\\"a beginner\\")","This text is missing: a beginner","Ye text nahi mila: a beginner"],["js:has(\\"Vivid\\")","This text is missing: Vivid","Ye text nahi mila: Vivid"],["js:has(\\"bright and alive\\")","This text is missing: bright and alive","Ye text nahi mila: bright and alive"],["js:has(\\"Meagre\\")","This text is missing: Meagre","Ye text nahi mila: Meagre"],["js:has(\\"too little\\")","This text is missing: too little","Ye text nahi mila: too little"],["js:has(\\"Candid\\")","This text is missing: Candid","Ye text nahi mila: Candid"],["js:has(\\"open and honest\\")","This text is missing: open and honest","Ye text nahi mila: open and honest"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(4, 1fr); }
  .sheet div { border: 0.2mm dashed #999999; display: grid; place-content: center; text-align: center; padding: 6mm; }
  h2 { font-size: 30pt; margin: 0; color: #3f7a4d; }
  p { font-size: 14pt; margin: 2mm 0 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><h2>Frugal</h2><p>careful with money</p></div>
  <div><h2>Brisk</h2><p>quick and fresh</p></div>
  <div><h2>Lucid</h2><p>easy to understand</p></div>
  <div><h2>Zeal</h2><p>great energy</p></div>
  <div><h2>Novice</h2><p>a beginner</p></div>
  <div><h2>Vivid</h2><p>bright and alive</p></div>
  <div><h2>Meagre</h2><p>too little</p></div>
  <div><h2>Candid</h2><p>open and honest</p></div>
</div>` } },
    { h: { en: 'Flash cards: 7 × 8', hi: 'Flash cards: 7 × 8' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Flash cards.** Paper: 210 × 297mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`56\`, \`54\`, \`12 × 12\`, \`144\`, \`81\`, \`42\`, \`32\`, \`13 × 3\`, \`39\`, \`11 × 11\`, \`121\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Flash cards.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`56\`, \`54\`, \`12 × 12\`, \`144\`, \`81\`, \`42\`, \`32\`, \`13 × 3\`, \`39\`, \`11 × 11\`, \`121\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"56\\")","This text is missing: 56","Ye text nahi mila: 56"],["js:has(\\"54\\")","This text is missing: 54","Ye text nahi mila: 54"],["js:has(\\"12 × 12\\")","This text is missing: 12 × 12","Ye text nahi mila: 12 × 12"],["js:has(\\"144\\")","This text is missing: 144","Ye text nahi mila: 144"],["js:has(\\"81\\")","This text is missing: 81","Ye text nahi mila: 81"],["js:has(\\"42\\")","This text is missing: 42","Ye text nahi mila: 42"],["js:has(\\"32\\")","This text is missing: 32","Ye text nahi mila: 32"],["js:has(\\"13 × 3\\")","This text is missing: 13 × 3","Ye text nahi mila: 13 × 3"],["js:has(\\"39\\")","This text is missing: 39","Ye text nahi mila: 39"],["js:has(\\"11 × 11\\")","This text is missing: 11 × 11","Ye text nahi mila: 11 × 11"],["js:has(\\"121\\")","This text is missing: 121","Ye text nahi mila: 121"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#f0693c')","Use the accent colour #f0693c","Accent rang #f0693c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fff1e8; color: #5b2e20; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(4, 1fr); }
  .sheet div { border: 0.2mm dashed #999999; display: grid; place-content: center; text-align: center; padding: 6mm; }
  h2 { font-size: 30pt; margin: 0; color: #f0693c; }
  p { font-size: 14pt; margin: 2mm 0 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><h2>7 × 8</h2><p>56</p></div>
  <div><h2>6 × 9</h2><p>54</p></div>
  <div><h2>12 × 12</h2><p>144</p></div>
  <div><h2>9 × 9</h2><p>81</p></div>
  <div><h2>7 × 6</h2><p>42</p></div>
  <div><h2>8 × 4</h2><p>32</p></div>
  <div><h2>13 × 3</h2><p>39</p></div>
  <div><h2>11 × 11</h2><p>121</p></div>
</div>` } },
    { h: { en: 'Worksheet for children: Which is bigger?', hi: 'Bachchon ki worksheet: Which is bigger?' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Worksheet for children.** Paper: 210 × 297mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`Which is bigger?\`, \`Name: ______________________\`, \`7 ○ 12\`, \`30 ○ 13\`, \`45 ○ 54\`, \`99 ○ 100\`, \`18 ○ 81\`, \`60 ○ 59\`, \`22 ○ 20\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Bachchon ki worksheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`Which is bigger?\`, \`Name: ______________________\`, \`7 ○ 12\`, \`30 ○ 13\`, \`45 ○ 54\`, \`99 ○ 100\`, \`18 ○ 81\`, \`60 ○ 59\`, \`22 ○ 20\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Which is bigger?\\")","This text is missing: Which is bigger?","Ye text nahi mila: Which is bigger?"],["js:has(\\"Name: ______________________\\")","This text is missing: Name: ______________________","Ye text nahi mila: Name: ______________________"],["js:has(\\"7 ○ 12\\")","This text is missing: 7 ○ 12","Ye text nahi mila: 7 ○ 12"],["js:has(\\"30 ○ 13\\")","This text is missing: 30 ○ 13","Ye text nahi mila: 30 ○ 13"],["js:has(\\"45 ○ 54\\")","This text is missing: 45 ○ 54","Ye text nahi mila: 45 ○ 54"],["js:has(\\"99 ○ 100\\")","This text is missing: 99 ○ 100","Ye text nahi mila: 99 ○ 100"],["js:has(\\"18 ○ 81\\")","This text is missing: 18 ○ 81","Ye text nahi mila: 18 ○ 81"],["js:has(\\"60 ○ 59\\")","This text is missing: 60 ○ 59","Ye text nahi mila: 60 ○ 59"],["js:has(\\"22 ○ 20\\")","This text is missing: 22 ○ 20","Ye text nahi mila: 22 ○ 20"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; padding: 14mm; }
  h1 { font-size: 28pt; margin: 0; color: #c98f00; }
  .tasks { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; margin-top: 8mm; font-size: 22pt; }
  .tasks div { border: 0.8mm solid #c98f00; border-radius: 5mm; padding: 8mm; text-align: center; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Which is bigger?</h1>
  <p>Name: ______________________</p>
  <div class="tasks">
    <div>7 ○ 12</div>
    <div>30 ○ 13</div>
    <div>45 ○ 54</div>
    <div>99 ○ 100</div>
    <div>18 ○ 81</div>
    <div>60 ○ 59</div>
    <div>5 ○ 5</div>
    <div>22 ○ 20</div>
  </div>
</div>` } },
    { h: { en: 'Worksheet for children: Fill the gap', hi: 'Bachchon ki worksheet: Fill the gap' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Worksheet for children.** Paper: 210 × 297mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Fill the gap\`, \`Name: ______________________\`, \`f _ sh\`, \`b _ rd\`, \`g _ at\`, \`sn _ ke\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Bachchon ki worksheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Fill the gap\`, \`Name: ______________________\`, \`f _ sh\`, \`b _ rd\`, \`g _ at\`, \`sn _ ke\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Fill the gap\\")","This text is missing: Fill the gap","Ye text nahi mila: Fill the gap"],["js:has(\\"Name: ______________________\\")","This text is missing: Name: ______________________","Ye text nahi mila: Name: ______________________"],["js:has(\\"f _ sh\\")","This text is missing: f _ sh","Ye text nahi mila: f _ sh"],["js:has(\\"b _ rd\\")","This text is missing: b _ rd","Ye text nahi mila: b _ rd"],["js:has(\\"g _ at\\")","This text is missing: g _ at","Ye text nahi mila: g _ at"],["js:has(\\"sn _ ke\\")","This text is missing: sn _ ke","Ye text nahi mila: sn _ ke"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; padding: 14mm; }
  h1 { font-size: 28pt; margin: 0; color: #0f86b3; }
  .tasks { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; margin-top: 8mm; font-size: 22pt; }
  .tasks div { border: 0.8mm solid #0f86b3; border-radius: 5mm; padding: 8mm; text-align: center; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Fill the gap</h1>
  <p>Name: ______________________</p>
  <div class="tasks">
    <div>c _ t</div>
    <div>f _ sh</div>
    <div>b _ rd</div>
    <div>c _ w</div>
    <div>g _ at</div>
    <div>sn _ ke</div>
  </div>
</div>` } },
  ],
};
