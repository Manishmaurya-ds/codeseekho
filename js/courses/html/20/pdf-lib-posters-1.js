export default {
  id: 'pdf-lib-posters-1',
  title: { en: 'PDFs: Posters and flyers 1', hi: 'PDF: Poster aur flyer 1' },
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
    { h: { en: 'Event poster: Night of Science', hi: 'Event poster: Night of Science' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Event poster.** Paper: 297 × 420mm, no margin. Colours: ground \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, second \`#28224a\`.

- Text on it, in this order: \`Night of Science\`, \`12 February, from six\`, \`All doors of the university\`.
- Pictures: \`photos/stars.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Event poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, doosra \`#28224a\`.

- Uspar text, isi kram mein: \`Night of Science\`, \`12 February, from six\`, \`All doors of the university\`.
- Pictures: \`photos/stars.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Night of Science\\")","This text is missing: Night of Science","Ye text nahi mila: Night of Science"],["js:has(\\"12 February, from six\\")","This text is missing: 12 February, from six","Ye text nahi mila: 12 February, from six"],["js:has(\\"All doors of the university\\")","This text is missing: All doors of the university","Ye text nahi mila: All doors of the university"],["js:SRC.includes('photos/stars.jpg')","Use the picture photos/stars.jpg","Picture photos/stars.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#ff9d5c')","Use the accent colour #ff9d5c","Accent rang #ff9d5c lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; font-family: system-ui, sans-serif; padding: 16mm; display: grid; align-content: space-between; color: white; background: linear-gradient(#ff9d5ccc, #15122bcc), url(photos/stars.jpg) center / cover; }
  h1 { font-size: 130pt; font-weight: 900; line-height: 0.86; letter-spacing: -0.04em; margin: 0; }
  p { font-size: 28pt; line-height: 1.2; margin: 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Night of Science</h1>
  <p>12 February, from six<br>All doors of the university</p>
</div>` } },
    { h: { en: 'Event poster: Dance till the tea is cold', hi: 'Event poster: Dance till the tea is cold' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Event poster.** Paper: 297 × 420mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`Dance till the tea is cold\`, \`Every Friday, 20:00\`, \`Old ice factory\`.
- Pictures: \`photos/guitar.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Event poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`Dance till the tea is cold\`, \`Every Friday, 20:00\`, \`Old ice factory\`.
- Pictures: \`photos/guitar.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Dance till the tea is cold\\")","This text is missing: Dance till the tea is cold","Ye text nahi mila: Dance till the tea is cold"],["js:has(\\"Every Friday, 20:00\\")","This text is missing: Every Friday, 20:00","Ye text nahi mila: Every Friday, 20:00"],["js:has(\\"Old ice factory\\")","This text is missing: Old ice factory","Ye text nahi mila: Old ice factory"],["js:SRC.includes('photos/guitar.jpg')","Use the picture photos/guitar.jpg","Picture photos/guitar.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; font-family: system-ui, sans-serif; padding: 16mm; display: grid; align-content: space-between; color: white; background: linear-gradient(#d6336ccc, #5a1230cc), url(photos/guitar.jpg) center / cover; }
  h1 { font-size: 130pt; font-weight: 900; line-height: 0.86; letter-spacing: -0.04em; margin: 0; }
  p { font-size: 28pt; line-height: 1.2; margin: 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Dance till the tea is cold</h1>
  <p>Every Friday, 20:00<br>Old ice factory</p>
</div>` } },
    { h: { en: 'Event poster: Swim to breakfast', hi: 'Event poster: Swim to breakfast' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Event poster.** Paper: 297 × 420mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Swim to breakfast\`, \`Sunday, 6:30\`, \`Fishermen's beach\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Event poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Swim to breakfast\`, \`Sunday, 6:30\`, \`Fishermen's beach\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Swim to breakfast\\")","This text is missing: Swim to breakfast","Ye text nahi mila: Swim to breakfast"],["js:has(\\"Sunday, 6:30\\")","This text is missing: Sunday, 6:30","Ye text nahi mila: Sunday, 6:30"],["js:has(\\"Fishermen's beach\\")","This text is missing: Fishermen's beach","Ye text nahi mila: Fishermen's beach"],["js:SRC.includes('photos/sea.jpg')","Use the picture photos/sea.jpg","Picture photos/sea.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; font-family: system-ui, sans-serif; padding: 16mm; display: grid; align-content: space-between; color: white; background: linear-gradient(#0f86b3cc, #0b3954cc), url(photos/sea.jpg) center / cover; }
  h1 { font-size: 130pt; font-weight: 900; line-height: 0.86; letter-spacing: -0.04em; margin: 0; }
  p { font-size: 28pt; line-height: 1.2; margin: 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Swim to breakfast</h1>
  <p>Sunday, 6:30<br>Fishermen's beach</p>
</div>` } },
    { h: { en: 'Event poster: Break it, build it', hi: 'Event poster: Break it, build it' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Event poster.** Paper: 297 × 420mm, no margin. Colours: ground \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, second \`#f1d9cb\`.

- Text on it, in this order: \`Break it, build it\`, \`6 and 7 March\`, \`Maker hall, gate 4\`.
- Pictures: \`photos/tools.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Event poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, doosra \`#f1d9cb\`.

- Uspar text, isi kram mein: \`Break it, build it\`, \`6 and 7 March\`, \`Maker hall, gate 4\`.
- Pictures: \`photos/tools.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Break it, build it\\")","This text is missing: Break it, build it","Ye text nahi mila: Break it, build it"],["js:has(\\"6 and 7 March\\")","This text is missing: 6 and 7 March","Ye text nahi mila: 6 and 7 March"],["js:has(\\"Maker hall, gate 4\\")","This text is missing: Maker hall, gate 4","Ye text nahi mila: Maker hall, gate 4"],["js:SRC.includes('photos/tools.jpg')","Use the picture photos/tools.jpg","Picture photos/tools.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b9512f')","Use the accent colour #b9512f","Accent rang #b9512f lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; font-family: system-ui, sans-serif; padding: 16mm; display: grid; align-content: space-between; color: white; background: linear-gradient(#b9512fcc, #4d2a1ccc), url(photos/tools.jpg) center / cover; }
  h1 { font-size: 130pt; font-weight: 900; line-height: 0.86; letter-spacing: -0.04em; margin: 0; }
  p { font-size: 28pt; line-height: 1.2; margin: 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Break it, build it</h1>
  <p>6 and 7 March<br>Maker hall, gate 4</p>
</div>` } },
    { h: { en: 'Poster in the Swiss style: chairs', hi: 'Swiss style poster: chairs' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Poster in the Swiss style.** Paper: 297 × 420mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`chairs\`, \`26\`, \`An exhibition of twenty-six chairs\`, \`nobody may sit on\`, \`3 to 30 April\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Swiss style poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`chairs\`, \`26\`, \`An exhibition of twenty-six chairs\`, \`nobody may sit on\`, \`3 to 30 April\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"chairs\\")","This text is missing: chairs","Ye text nahi mila: chairs"],["js:has(\\"26\\")","This text is missing: 26","Ye text nahi mila: 26"],["js:has(\\"An exhibition of twenty-six chairs\\")","This text is missing: An exhibition of twenty-six chairs","Ye text nahi mila: An exhibition of twenty-six chairs"],["js:has(\\"nobody may sit on\\")","This text is missing: nobody may sit on","Ye text nahi mila: nobody may sit on"],["js:has(\\"3 to 30 April\\")","This text is missing: 3 to 30 April","Ye text nahi mila: 3 to 30 April"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; font-family: Helvetica, Arial, sans-serif; padding: 14mm; display: grid; grid-template-columns: repeat(6, 1fr); grid-template-rows: auto 1fr auto; background: #e1251b; color: white; }
  h1 { grid-column: 1 / -1; font-size: 150pt; line-height: 0.85; letter-spacing: -0.06em; margin: 0; }
  strong { grid-column: 3 / -1; align-self: center; font-size: 340pt; line-height: 0.8; }
  p { grid-column: 3 / -1; font-size: 24pt; line-height: 1.15; margin: 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>chairs</h1>
  <strong>26</strong>
  <p>An exhibition of twenty-six chairs<br>nobody may sit on<br>3 to 30 April</p>
</div>` } },
    { h: { en: 'Poster in the Swiss style: water', hi: 'Swiss style poster: water' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Poster in the Swiss style.** Paper: 297 × 420mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`water\`, \`01\`, \`The first concert\`, \`for glasses, bowls and rain\`, \`18 July, 20:00\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Swiss style poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`water\`, \`01\`, \`The first concert\`, \`for glasses, bowls and rain\`, \`18 July, 20:00\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"water\\")","This text is missing: water","Ye text nahi mila: water"],["js:has(\\"01\\")","This text is missing: 01","Ye text nahi mila: 01"],["js:has(\\"The first concert\\")","This text is missing: The first concert","Ye text nahi mila: The first concert"],["js:has(\\"for glasses, bowls and rain\\")","This text is missing: for glasses, bowls and rain","Ye text nahi mila: for glasses, bowls and rain"],["js:has(\\"18 July, 20:00\\")","This text is missing: 18 July, 20:00","Ye text nahi mila: 18 July, 20:00"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; font-family: Helvetica, Arial, sans-serif; padding: 14mm; display: grid; grid-template-columns: repeat(6, 1fr); grid-template-rows: auto 1fr auto; background: #0f86b3; color: white; }
  h1 { grid-column: 1 / -1; font-size: 150pt; line-height: 0.85; letter-spacing: -0.06em; margin: 0; }
  strong { grid-column: 3 / -1; align-self: center; font-size: 340pt; line-height: 0.8; }
  p { grid-column: 3 / -1; font-size: 24pt; line-height: 1.15; margin: 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>water</h1>
  <strong>01</strong>
  <p>The first concert<br>for glasses, bowls and rain<br>18 July, 20:00</p>
</div>` } },
    { h: { en: 'Poster in the Swiss style: seeds', hi: 'Swiss style poster: seeds' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Poster in the Swiss style.** Paper: 297 × 420mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`seeds\`, \`99\`, \`Bring one, take one\`, \`Seed market\`, \`Saturday, 9 to 14\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Swiss style poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`seeds\`, \`99\`, \`Bring one, take one\`, \`Seed market\`, \`Saturday, 9 to 14\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"seeds\\")","This text is missing: seeds","Ye text nahi mila: seeds"],["js:has(\\"99\\")","This text is missing: 99","Ye text nahi mila: 99"],["js:has(\\"Bring one, take one\\")","This text is missing: Bring one, take one","Ye text nahi mila: Bring one, take one"],["js:has(\\"Seed market\\")","This text is missing: Seed market","Ye text nahi mila: Seed market"],["js:has(\\"Saturday, 9 to 14\\")","This text is missing: Saturday, 9 to 14","Ye text nahi mila: Saturday, 9 to 14"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; font-family: Helvetica, Arial, sans-serif; padding: 14mm; display: grid; grid-template-columns: repeat(6, 1fr); grid-template-rows: auto 1fr auto; background: #3f7a4d; color: white; }
  h1 { grid-column: 1 / -1; font-size: 150pt; line-height: 0.85; letter-spacing: -0.06em; margin: 0; }
  strong { grid-column: 3 / -1; align-self: center; font-size: 340pt; line-height: 0.8; }
  p { grid-column: 3 / -1; font-size: 24pt; line-height: 1.15; margin: 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>seeds</h1>
  <strong>99</strong>
  <p>Bring one, take one<br>Seed market<br>Saturday, 9 to 14</p>
</div>` } },
    { h: { en: 'Film poster: The Last Launch', hi: 'Film poster: The Last Launch' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Film poster.** Paper: 270 × 400mm, no margin. Colours: ground \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, second \`#28224a\`.

- Text on it, in this order: \`LEELA DAS KABIR SEN\`, \`The Last Launch\`, \`He counted down. Nobody counted on her.\`.
- Pictures: \`photos/rocket.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Film poster.** Kaagaz: 270 × 400mm, margin nahi. Rang: zameen \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, doosra \`#28224a\`.

- Uspar text, isi kram mein: \`LEELA DAS KABIR SEN\`, \`The Last Launch\`, \`He counted down. Nobody counted on her.\`.
- Pictures: \`photos/rocket.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"LEELA DAS KABIR SEN\\")","This text is missing: LEELA DAS KABIR SEN","Ye text nahi mila: LEELA DAS KABIR SEN"],["js:has(\\"The Last Launch\\")","This text is missing: The Last Launch","Ye text nahi mila: The Last Launch"],["js:has(\\"He counted down. Nobody counted on her.\\")","This text is missing: He counted down. Nobody counted on her.","Ye text nahi mila: He counted down. Nobody counted on her."],["js:SRC.includes('photos/rocket.jpg')","Use the picture photos/rocket.jpg","Picture photos/rocket.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*270mm\\\\s+400mm/","@page needs size: 270mm 400mm","@page ko size: 270mm 400mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#ff9d5c')","Use the accent colour #ff9d5c","Accent rang #ff9d5c lagao"]]);`, solution: `<style>
  @page { size: 270mm 400mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 270mm; height: 399.8mm; overflow: hidden; font-family: Georgia, serif; padding: 16mm; text-align: center; display: flex; flex-direction: column; justify-content: flex-end; color: white; background: linear-gradient(transparent 40%, #000000 92%), url(photos/rocket.jpg) center / cover; }
  .names { order: 3; font-size: 12pt; letter-spacing: 0.3em; }
  h1 { font-size: 84pt; line-height: 0.9; margin: 0; color: #ff9d5c; }
  p { font-size: 18pt; }
  @media screen { body { zoom: 0.29; } }
</style>
<div class="sheet">
  <p class="names">LEELA DAS  KABIR SEN</p>
  <h1>The Last Launch</h1>
  <p>He counted down. Nobody counted on her.</p>
</div>` } },
    { h: { en: 'Film poster: Red Line', hi: 'Film poster: Red Line' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Film poster.** Paper: 270 × 400mm, no margin. Colours: ground \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, second \`#eddccf\`.

- Text on it, in this order: \`ZOYA ALI OMAR KHAN\`, \`Red Line\`, \`Four wheels. One night. No brakes.\`.
- Pictures: \`photos/car.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Film poster.** Kaagaz: 270 × 400mm, margin nahi. Rang: zameen \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, doosra \`#eddccf\`.

- Uspar text, isi kram mein: \`ZOYA ALI OMAR KHAN\`, \`Red Line\`, \`Four wheels. One night. No brakes.\`.
- Pictures: \`photos/car.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"ZOYA ALI OMAR KHAN\\")","This text is missing: ZOYA ALI OMAR KHAN","Ye text nahi mila: ZOYA ALI OMAR KHAN"],["js:has(\\"Red Line\\")","This text is missing: Red Line","Ye text nahi mila: Red Line"],["js:has(\\"Four wheels. One night. No brakes.\\")","This text is missing: Four wheels. One night. No brakes.","Ye text nahi mila: Four wheels. One night. No brakes."],["js:SRC.includes('photos/car.jpg')","Use the picture photos/car.jpg","Picture photos/car.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*270mm\\\\s+400mm/","@page needs size: 270mm 400mm","@page ko size: 270mm 400mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a4343a')","Use the accent colour #a4343a","Accent rang #a4343a lagao"]]);`, solution: `<style>
  @page { size: 270mm 400mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 270mm; height: 399.8mm; overflow: hidden; font-family: Georgia, serif; padding: 16mm; text-align: center; display: flex; flex-direction: column; justify-content: flex-end; color: white; background: linear-gradient(transparent 40%, #000000 92%), url(photos/car.jpg) center / cover; }
  .names { order: 3; font-size: 12pt; letter-spacing: 0.3em; }
  h1 { font-size: 84pt; line-height: 0.9; margin: 0; color: #a4343a; }
  p { font-size: 18pt; }
  @media screen { body { zoom: 0.29; } }
</style>
<div class="sheet">
  <p class="names">ZOYA ALI  OMAR KHAN</p>
  <h1>Red Line</h1>
  <p>Four wheels. One night. No brakes.</p>
</div>` } },
  ],
};
