export default {
  id: 'pdf-lib-cards-1',
  title: { en: 'PDFs: Cards, badges, passes 1', hi: 'PDF: Card, badge, pass 1' },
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
    { h: { en: 'Business card: Farida Khan', hi: 'Business card: Farida Khan' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Business card.** Paper: 90 × 55mm, no margin. Colours: ground \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, second \`#1b2a44\`.

- Text on it, in this order: \`Farida Khan\`, \`Watchmaker\`, \`farida@example.com\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Business card.** Kaagaz: 90 × 55mm, margin nahi. Rang: zameen \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, doosra \`#1b2a44\`.

- Uspar text, isi kram mein: \`Farida Khan\`, \`Watchmaker\`, \`farida@example.com\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Farida Khan\\")","This text is missing: Farida Khan","Ye text nahi mila: Farida Khan"],["js:has(\\"Watchmaker\\")","This text is missing: Watchmaker","Ye text nahi mila: Watchmaker"],["js:has(\\"farida@example.com\\")","This text is missing: farida@example.com","Ye text nahi mila: farida@example.com"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*90mm\\\\s+55mm/","@page needs size: 90mm 55mm","@page ko size: 90mm 55mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the accent colour #c9a45c","Accent rang #c9a45c lagao"]]);`, solution: `<style>
  @page { size: 90mm 55mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 90mm; height: 54.8mm; overflow: hidden; background: #0f1a2b; color: #f3ead7; font-family: system-ui, sans-serif; padding: 7mm; position: relative; }
  h1 { font-size: 15pt; margin: 0; }
  p { margin: 1mm 0; color: #c9a45c; font-size: 9pt; }
  footer { position: absolute; left: 7mm; bottom: 6mm; font-size: 8pt; }
  .sheet::after { content: ""; position: absolute; right: 0; top: 0; width: 16mm; height: 100%; background: #c9a45c; }
  @media screen { body { zoom: 0.88; } }
</style>
<div class="sheet">
  <h1>Farida Khan</h1>
  <p>Watchmaker</p>
  <footer>farida@example.com</footer>
</div>` } },
    { h: { en: 'Business card: Joy Mitra', hi: 'Business card: Joy Mitra' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Business card.** Paper: 90 × 55mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`Joy Mitra\`, \`Plant doctor\`, \`joy@example.com\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Business card.** Kaagaz: 90 × 55mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`Joy Mitra\`, \`Plant doctor\`, \`joy@example.com\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Joy Mitra\\")","This text is missing: Joy Mitra","Ye text nahi mila: Joy Mitra"],["js:has(\\"Plant doctor\\")","This text is missing: Plant doctor","Ye text nahi mila: Plant doctor"],["js:has(\\"joy@example.com\\")","This text is missing: joy@example.com","Ye text nahi mila: joy@example.com"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*90mm\\\\s+55mm/","@page needs size: 90mm 55mm","@page ko size: 90mm 55mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 90mm 55mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 90mm; height: 54.8mm; overflow: hidden; background: #effaf5; color: #12403a; font-family: system-ui, sans-serif; padding: 7mm; position: relative; }
  h1 { font-size: 15pt; margin: 0; }
  p { margin: 1mm 0; color: #159a7c; font-size: 9pt; }
  footer { position: absolute; left: 7mm; bottom: 6mm; font-size: 8pt; }
  .sheet::after { content: ""; position: absolute; right: 0; top: 0; width: 16mm; height: 100%; background: #159a7c; }
  @media screen { body { zoom: 0.88; } }
</style>
<div class="sheet">
  <h1>Joy Mitra</h1>
  <p>Plant doctor</p>
  <footer>joy@example.com</footer>
</div>` } },
    { h: { en: 'Business card: Zoya Ali', hi: 'Business card: Zoya Ali' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Business card.** Paper: 90 × 55mm, no margin. Colours: ground \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, second \`#1a1a2e\`.

- Text on it, in this order: \`Zoya Ali\`, \`Sound engineer\`, \`zoya@example.com\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Business card.** Kaagaz: 90 × 55mm, margin nahi. Rang: zameen \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, doosra \`#1a1a2e\`.

- Uspar text, isi kram mein: \`Zoya Ali\`, \`Sound engineer\`, \`zoya@example.com\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Zoya Ali\\")","This text is missing: Zoya Ali","Ye text nahi mila: Zoya Ali"],["js:has(\\"Sound engineer\\")","This text is missing: Sound engineer","Ye text nahi mila: Sound engineer"],["js:has(\\"zoya@example.com\\")","This text is missing: zoya@example.com","Ye text nahi mila: zoya@example.com"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*90mm\\\\s+55mm/","@page needs size: 90mm 55mm","@page ko size: 90mm 55mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#39ff88')","Use the accent colour #39ff88","Accent rang #39ff88 lagao"]]);`, solution: `<style>
  @page { size: 90mm 55mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 90mm; height: 54.8mm; overflow: hidden; background: #0a0a14; color: #f4f4ff; font-family: system-ui, sans-serif; padding: 7mm; position: relative; }
  h1 { font-size: 15pt; margin: 0; }
  p { margin: 1mm 0; color: #39ff88; font-size: 9pt; }
  footer { position: absolute; left: 7mm; bottom: 6mm; font-size: 8pt; }
  .sheet::after { content: ""; position: absolute; right: 0; top: 0; width: 16mm; height: 100%; background: #39ff88; }
  @media screen { body { zoom: 0.88; } }
</style>
<div class="sheet">
  <h1>Zoya Ali</h1>
  <p>Sound engineer</p>
  <footer>zoya@example.com</footer>
</div>` } },
    { h: { en: 'Business card: Paul Dsouza', hi: 'Business card: Paul Dsouza' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Business card.** Paper: 90 × 55mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`Paul Dsouza\`, \`Architect\`, \`paul@example.com\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Business card.** Kaagaz: 90 × 55mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`Paul Dsouza\`, \`Architect\`, \`paul@example.com\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Paul Dsouza\\")","This text is missing: Paul Dsouza","Ye text nahi mila: Paul Dsouza"],["js:has(\\"Architect\\")","This text is missing: Architect","Ye text nahi mila: Architect"],["js:has(\\"paul@example.com\\")","This text is missing: paul@example.com","Ye text nahi mila: paul@example.com"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*90mm\\\\s+55mm/","@page needs size: 90mm 55mm","@page ko size: 90mm 55mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 90mm 55mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 90mm; height: 54.8mm; overflow: hidden; background: #ffffff; color: #111111; font-family: system-ui, sans-serif; padding: 7mm; position: relative; }
  h1 { font-size: 15pt; margin: 0; }
  p { margin: 1mm 0; color: #e1251b; font-size: 9pt; }
  footer { position: absolute; left: 7mm; bottom: 6mm; font-size: 8pt; }
  .sheet::after { content: ""; position: absolute; right: 0; top: 0; width: 16mm; height: 100%; background: #e1251b; }
  @media screen { body { zoom: 0.88; } }
</style>
<div class="sheet">
  <h1>Paul Dsouza</h1>
  <p>Architect</p>
  <footer>paul@example.com</footer>
</div>` } },
    { h: { en: 'ID card: City Library', hi: 'ID card: City Library' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**ID card.** Paper: 54 × 86mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`City Library\`, \`Asha Verma\`, \`Reader\`, \`No. 20417\`.
- Pictures: \`pics/asha.svg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**ID card.** Kaagaz: 54 × 86mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`City Library\`, \`Asha Verma\`, \`Reader\`, \`No. 20417\`.
- Pictures: \`pics/asha.svg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"City Library\\")","This text is missing: City Library","Ye text nahi mila: City Library"],["js:has(\\"Asha Verma\\")","This text is missing: Asha Verma","Ye text nahi mila: Asha Verma"],["js:has(\\"Reader\\")","This text is missing: Reader","Ye text nahi mila: Reader"],["js:has(\\"No. 20417\\")","This text is missing: No. 20417","Ye text nahi mila: No. 20417"],["js:SRC.includes('pics/asha.svg')","Use the picture pics/asha.svg","Picture pics/asha.svg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*54mm\\\\s+86mm/","@page needs size: 54mm 86mm","@page ko size: 54mm 86mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 54mm 86mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 54mm; height: 85.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; text-align: center; }
  header { background: #0f86b3; color: white; padding: 5mm 2mm 14mm; font-size: 9pt; font-weight: 700; }
  img { width: 26mm; height: 26mm; object-fit: cover; border-radius: 50%; border: 1mm solid white; margin-top: -12mm; background: #cfe7f2; }
  h1 { font-size: 12pt; margin: 2mm 0 0; }
  p { font-size: 8pt; margin: 0; }
  footer { font: 9pt monospace; margin-top: 6mm; }
  @media screen { body { zoom: 0.90; } }
</style>
<div class="sheet">
  <header>City Library</header>
  <img src="pics/asha.svg" alt="">
  <h1>Asha Verma</h1>
  <p>Reader</p>
  <footer>No. 20417</footer>
</div>` } },
    { h: { en: 'ID card: Night of Science', hi: 'ID card: Night of Science' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**ID card.** Paper: 54 × 86mm, no margin. Colours: ground \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, second \`#eddccf\`.

- Text on it, in this order: \`Night of Science\`, \`Ravi Das\`, \`Helper\`, \`Crew 08\`.
- Pictures: \`pics/ravi.svg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**ID card.** Kaagaz: 54 × 86mm, margin nahi. Rang: zameen \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, doosra \`#eddccf\`.

- Uspar text, isi kram mein: \`Night of Science\`, \`Ravi Das\`, \`Helper\`, \`Crew 08\`.
- Pictures: \`pics/ravi.svg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Night of Science\\")","This text is missing: Night of Science","Ye text nahi mila: Night of Science"],["js:has(\\"Ravi Das\\")","This text is missing: Ravi Das","Ye text nahi mila: Ravi Das"],["js:has(\\"Helper\\")","This text is missing: Helper","Ye text nahi mila: Helper"],["js:has(\\"Crew 08\\")","This text is missing: Crew 08","Ye text nahi mila: Crew 08"],["js:SRC.includes('pics/ravi.svg')","Use the picture pics/ravi.svg","Picture pics/ravi.svg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*54mm\\\\s+86mm/","@page needs size: 54mm 86mm","@page ko size: 54mm 86mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a4343a')","Use the accent colour #a4343a","Accent rang #a4343a lagao"]]);`, solution: `<style>
  @page { size: 54mm 86mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 54mm; height: 85.8mm; overflow: hidden; background: #faf6ee; color: #3b1f1b; font-family: system-ui, sans-serif; text-align: center; }
  header { background: #a4343a; color: white; padding: 5mm 2mm 14mm; font-size: 9pt; font-weight: 700; }
  img { width: 26mm; height: 26mm; object-fit: cover; border-radius: 50%; border: 1mm solid white; margin-top: -12mm; background: #eddccf; }
  h1 { font-size: 12pt; margin: 2mm 0 0; }
  p { font-size: 8pt; margin: 0; }
  footer { font: 9pt monospace; margin-top: 6mm; }
  @media screen { body { zoom: 0.90; } }
</style>
<div class="sheet">
  <header>Night of Science</header>
  <img src="pics/ravi.svg" alt="">
  <h1>Ravi Das</h1>
  <p>Helper</p>
  <footer>Crew 08</footer>
</div>` } },
    { h: { en: 'ID card: Hill School', hi: 'ID card: Hill School' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**ID card.** Paper: 54 × 86mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Hill School\`, \`Asha Verma\`, \`Class 11 B\`, \`Roll 23\`.
- Pictures: \`pics/asha.svg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**ID card.** Kaagaz: 54 × 86mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Hill School\`, \`Asha Verma\`, \`Class 11 B\`, \`Roll 23\`.
- Pictures: \`pics/asha.svg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Hill School\\")","This text is missing: Hill School","Ye text nahi mila: Hill School"],["js:has(\\"Asha Verma\\")","This text is missing: Asha Verma","Ye text nahi mila: Asha Verma"],["js:has(\\"Class 11 B\\")","This text is missing: Class 11 B","Ye text nahi mila: Class 11 B"],["js:has(\\"Roll 23\\")","This text is missing: Roll 23","Ye text nahi mila: Roll 23"],["js:SRC.includes('pics/asha.svg')","Use the picture pics/asha.svg","Picture pics/asha.svg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*54mm\\\\s+86mm/","@page needs size: 54mm 86mm","@page ko size: 54mm 86mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 54mm 86mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 54mm; height: 85.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: system-ui, sans-serif; text-align: center; }
  header { background: #3f7a4d; color: white; padding: 5mm 2mm 14mm; font-size: 9pt; font-weight: 700; }
  img { width: 26mm; height: 26mm; object-fit: cover; border-radius: 50%; border: 1mm solid white; margin-top: -12mm; background: #dbe8d6; }
  h1 { font-size: 12pt; margin: 2mm 0 0; }
  p { font-size: 8pt; margin: 0; }
  footer { font: 9pt monospace; margin-top: 6mm; }
  @media screen { body { zoom: 0.90; } }
</style>
<div class="sheet">
  <header>Hill School</header>
  <img src="pics/asha.svg" alt="">
  <h1>Asha Verma</h1>
  <p>Class 11 B</p>
  <footer>Roll 23</footer>
</div>` } },
    { h: { en: 'Name badge: Maker Weekend', hi: 'Naam ka badge: Maker Weekend' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Name badge.** Paper: 100 × 70mm, no margin. Colours: ground \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, second \`#dfd8ff\`.

- Text on it, in this order: \`Maker Weekend\`, \`Kabir\`, \`breaks things in Pune\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Naam ka badge.** Kaagaz: 100 × 70mm, margin nahi. Rang: zameen \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, doosra \`#dfd8ff\`.

- Uspar text, isi kram mein: \`Maker Weekend\`, \`Kabir\`, \`breaks things in Pune\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Maker Weekend\\")","This text is missing: Maker Weekend","Ye text nahi mila: Maker Weekend"],["js:has(\\"Kabir\\")","This text is missing: Kabir","Ye text nahi mila: Kabir"],["js:has(\\"breaks things in Pune\\")","This text is missing: breaks things in Pune","Ye text nahi mila: breaks things in Pune"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*100mm\\\\s+70mm/","@page needs size: 100mm 70mm","@page ko size: 100mm 70mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#6a48f0')","Use the accent colour #6a48f0","Accent rang #6a48f0 lagao"]]);`, solution: `<style>
  @page { size: 100mm 70mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 100mm; height: 69.8mm; overflow: hidden; background: #f5f3ff; color: #2e2466; font-family: system-ui, sans-serif; padding: 8mm; display: grid; align-content: center; text-align: center; border-bottom: 9mm solid #6a48f0; }
  .ev { font-size: 9pt; color: #6a48f0; font-weight: 700; }
  h1 { font-size: 30pt; margin: 2mm 0; }
  p { margin: 0; }
  @media screen { body { zoom: 0.79; } }
</style>
<div class="sheet">
  <p class="ev">Maker Weekend</p>
  <h1>Kabir</h1>
  <p>breaks things in Pune</p>
</div>` } },
    { h: { en: 'Name badge: First Book Fair', hi: 'Naam ka badge: First Book Fair' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Name badge.** Paper: 100 × 70mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`First Book Fair\`, \`Nandini\`, \`writes at night\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Naam ka badge.** Kaagaz: 100 × 70mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`First Book Fair\`, \`Nandini\`, \`writes at night\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"First Book Fair\\")","This text is missing: First Book Fair","Ye text nahi mila: First Book Fair"],["js:has(\\"Nandini\\")","This text is missing: Nandini","Ye text nahi mila: Nandini"],["js:has(\\"writes at night\\")","This text is missing: writes at night","Ye text nahi mila: writes at night"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*100mm\\\\s+70mm/","@page needs size: 100mm 70mm","@page ko size: 100mm 70mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#f0693c')","Use the accent colour #f0693c","Accent rang #f0693c lagao"]]);`, solution: `<style>
  @page { size: 100mm 70mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 100mm; height: 69.8mm; overflow: hidden; background: #fff1e8; color: #5b2e20; font-family: system-ui, sans-serif; padding: 8mm; display: grid; align-content: center; text-align: center; border-bottom: 9mm solid #f0693c; }
  .ev { font-size: 9pt; color: #f0693c; font-weight: 700; }
  h1 { font-size: 30pt; margin: 2mm 0; }
  p { margin: 0; }
  @media screen { body { zoom: 0.79; } }
</style>
<div class="sheet">
  <p class="ev">First Book Fair</p>
  <h1>Nandini</h1>
  <p>writes at night</p>
</div>` } },
  ],
};
