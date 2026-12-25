export default {
  id: 'pdf-lib-show-2',
  title: { en: 'PDFs: Products, houses, photos, fun 2', hi: 'PDF: Product, ghar, photo, masti 2' },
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
    { h: { en: 'Portfolio page: 04', hi: 'Portfolio page: 04' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Portfolio page.** Paper: 297 × 210mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`04\`, \`A room for two windows\`, \`Forty square metres, one wooden bed, light from the east until eleven.\`.
- Pictures: \`photos/room.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Portfolio page.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`04\`, \`A room for two windows\`, \`Forty square metres, one wooden bed, light from the east until eleven.\`.
- Pictures: \`photos/room.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"04\\")","This text is missing: 04","Ye text nahi mila: 04"],["js:has(\\"A room for two windows\\")","This text is missing: A room for two windows","Ye text nahi mila: A room for two windows"],["js:has(\\"Forty square metres, one wooden bed, light from the east until eleven.\\")","This text is missing: Forty square metres, one wooden bed, light from the east until eleven.","Ye text nahi mila: Forty square metres, one wooden bed, light from the east until eleven."],["js:SRC.includes('photos/room.jpg')","Use the picture photos/room.jpg","Picture photos/room.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #ffffff; color: #111111; font-family: system-ui, sans-serif; position: relative; }
  .pic { position: absolute; inset: 0 0 0 100mm; background: url(photos/room.jpg) center / cover; }
  main { position: absolute; left: 14mm; bottom: 14mm; width: 120mm; padding: 10mm; background: #ffffff; }
  b { color: #e1251b; font-size: 14pt; }
  h1 { font-size: 36pt; line-height: 1; margin: 3mm 0; }
  p { margin: 0; line-height: 1.6; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main><b>04</b><h1>A room for two windows</h1><p>Forty square metres, one wooden bed, light from the east until eleven.</p></main>
</div>` } },
    { h: { en: 'Portfolio page: 11', hi: 'Portfolio page: 11' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Portfolio page.** Paper: 297 × 210mm, no margin. Colours: ground \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, second \`#f1d9cb\`.

- Text on it, in this order: \`11\`, \`Cups for a cafe\`, \`Six hundred pieces, no two the same. The cafe lost nine in the first year.\`.
- Pictures: \`photos/cup.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Portfolio page.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, doosra \`#f1d9cb\`.

- Uspar text, isi kram mein: \`11\`, \`Cups for a cafe\`, \`Six hundred pieces, no two the same. The cafe lost nine in the first year.\`.
- Pictures: \`photos/cup.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"Cups for a cafe\\")","This text is missing: Cups for a cafe","Ye text nahi mila: Cups for a cafe"],["js:has(\\"Six hundred pieces, no two the same. The cafe lost nine in the first year.\\")","This text is missing: Six hundred pieces, no two the same. The cafe lost nine in the first year.","Ye text nahi mila: Six hundred pieces, no two the same. The cafe lost nine in the first year."],["js:SRC.includes('photos/cup.jpg')","Use the picture photos/cup.jpg","Picture photos/cup.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b9512f')","Use the accent colour #b9512f","Accent rang #b9512f lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #fbf2ec; color: #4d2a1c; font-family: system-ui, sans-serif; position: relative; }
  .pic { position: absolute; inset: 0 0 0 100mm; background: url(photos/cup.jpg) center / cover; }
  main { position: absolute; left: 14mm; bottom: 14mm; width: 120mm; padding: 10mm; background: #fbf2ec; }
  b { color: #b9512f; font-size: 14pt; }
  h1 { font-size: 36pt; line-height: 1; margin: 3mm 0; }
  p { margin: 0; line-height: 1.6; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main><b>11</b><h1>Cups for a cafe</h1><p>Six hundred pieces, no two the same. The cafe lost nine in the first year.</p></main>
</div>` } },
    { h: { en: 'Portfolio page: 02', hi: 'Portfolio page: 02' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Portfolio page.** Paper: 297 × 210mm, no margin. Colours: ground \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, second \`#28224a\`.

- Text on it, in this order: \`02\`, \`Red Line, the car\`, \`A clay model, then a drawing, then a film. In that order.\`.
- Pictures: \`photos/car.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Portfolio page.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, doosra \`#28224a\`.

- Uspar text, isi kram mein: \`02\`, \`Red Line, the car\`, \`A clay model, then a drawing, then a film. In that order.\`.
- Pictures: \`photos/car.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"02\\")","This text is missing: 02","Ye text nahi mila: 02"],["js:has(\\"Red Line, the car\\")","This text is missing: Red Line, the car","Ye text nahi mila: Red Line, the car"],["js:has(\\"A clay model, then a drawing, then a film. In that order.\\")","This text is missing: A clay model, then a drawing, then a film. In that order.","Ye text nahi mila: A clay model, then a drawing, then a film. In that order."],["js:SRC.includes('photos/car.jpg')","Use the picture photos/car.jpg","Picture photos/car.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#ff9d5c')","Use the accent colour #ff9d5c","Accent rang #ff9d5c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #15122b; color: #f5efff; font-family: system-ui, sans-serif; position: relative; }
  .pic { position: absolute; inset: 0 0 0 100mm; background: url(photos/car.jpg) center / cover; }
  main { position: absolute; left: 14mm; bottom: 14mm; width: 120mm; padding: 10mm; background: #15122b; }
  b { color: #ff9d5c; font-size: 14pt; }
  h1 { font-size: 36pt; line-height: 1; margin: 3mm 0; }
  p { margin: 0; line-height: 1.6; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main><b>02</b><h1>Red Line, the car</h1><p>A clay model, then a drawing, then a film. In that order.</p></main>
</div>` } },
    { h: { en: 'Comic page: The cat has a plan', hi: 'Comic page: The cat has a plan' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Comic page.** Paper: 210 × 297mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`The cat has a plan\`, \`Today I will do nothing.\`, \`First, tea.\`, \`I shall leave everything behind.\`, \`Too high.\`, \`Too wet.\`, \`Home. Perfect. Nothing done.\`.
- Pictures: \`pics/cat.svg\`, \`pics/chai.svg\`, \`pics/train.svg\`, \`pics/mountain.svg\`, \`pics/beach.svg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Comic page.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`The cat has a plan\`, \`Today I will do nothing.\`, \`First, tea.\`, \`I shall leave everything behind.\`, \`Too high.\`, \`Too wet.\`, \`Home. Perfect. Nothing done.\`.
- Pictures: \`pics/cat.svg\`, \`pics/chai.svg\`, \`pics/train.svg\`, \`pics/mountain.svg\`, \`pics/beach.svg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"The cat has a plan\\")","This text is missing: The cat has a plan","Ye text nahi mila: The cat has a plan"],["js:has(\\"Today I will do nothing.\\")","This text is missing: Today I will do nothing.","Ye text nahi mila: Today I will do nothing."],["js:has(\\"First, tea.\\")","This text is missing: First, tea.","Ye text nahi mila: First, tea."],["js:has(\\"I shall leave everything behind.\\")","This text is missing: I shall leave everything behind.","Ye text nahi mila: I shall leave everything behind."],["js:has(\\"Too high.\\")","This text is missing: Too high.","Ye text nahi mila: Too high."],["js:has(\\"Too wet.\\")","This text is missing: Too wet.","Ye text nahi mila: Too wet."],["js:has(\\"Home. Perfect. Nothing done.\\")","This text is missing: Home. Perfect. Nothing done.","Ye text nahi mila: Home. Perfect. Nothing done."],["js:SRC.includes('pics/cat.svg')","Use the picture pics/cat.svg","Picture pics/cat.svg lagao"],["js:SRC.includes('pics/chai.svg')","Use the picture pics/chai.svg","Picture pics/chai.svg lagao"],["js:SRC.includes('pics/train.svg')","Use the picture pics/train.svg","Picture pics/train.svg lagao"],["js:SRC.includes('pics/mountain.svg')","Use the picture pics/mountain.svg","Picture pics/mountain.svg lagao"],["js:SRC.includes('pics/beach.svg')","Use the picture pics/beach.svg","Picture pics/beach.svg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; padding: 12mm; }
  h1 { font-size: 34pt; margin: 0 0 6mm; color: #c98f00; }
  .strip { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
  .panel { border: 1mm solid black; height: 76mm; position: relative; overflow: hidden; background: #fbe9a6; text-align: center; }
  .panel img { height: 100%; }
  .panel p { position: absolute; left: 3mm; top: 3mm; max-width: 70mm; margin: 0; padding: 2mm 4mm; background: white; border: 0.6mm solid black; border-radius: 6mm; text-align: left; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>The cat has a plan</h1>
  <div class="strip">
    <div class="panel"><img src="pics/cat.svg" alt=""><p>Today I will do nothing.</p></div>
    <div class="panel"><img src="pics/chai.svg" alt=""><p>First, tea.</p></div>
    <div class="panel"><img src="pics/train.svg" alt=""><p>I shall leave everything behind.</p></div>
    <div class="panel"><img src="pics/mountain.svg" alt=""><p>Too high.</p></div>
    <div class="panel"><img src="pics/beach.svg" alt=""><p>Too wet.</p></div>
    <div class="panel"><img src="pics/cat.svg" alt=""><p>Home. Perfect. Nothing done.</p></div>
  </div>
</div>` } },
    { h: { en: 'Comic page: The mango of destiny', hi: 'Comic page: The mango of destiny' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Comic page.** Paper: 210 × 297mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`The mango of destiny\`, \`Nobody knows my power.\`, \`Ooh, a mango.\`, \`That one is mine.\`, \`It begins.\`.
- Pictures: \`pics/mango.svg\`, \`pics/ravi.svg\`, \`pics/asha.svg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Comic page.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`The mango of destiny\`, \`Nobody knows my power.\`, \`Ooh, a mango.\`, \`That one is mine.\`, \`It begins.\`.
- Pictures: \`pics/mango.svg\`, \`pics/ravi.svg\`, \`pics/asha.svg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"The mango of destiny\\")","This text is missing: The mango of destiny","Ye text nahi mila: The mango of destiny"],["js:has(\\"Nobody knows my power.\\")","This text is missing: Nobody knows my power.","Ye text nahi mila: Nobody knows my power."],["js:has(\\"Ooh, a mango.\\")","This text is missing: Ooh, a mango.","Ye text nahi mila: Ooh, a mango."],["js:has(\\"That one is mine.\\")","This text is missing: That one is mine.","Ye text nahi mila: That one is mine."],["js:has(\\"It begins.\\")","This text is missing: It begins.","Ye text nahi mila: It begins."],["js:SRC.includes('pics/mango.svg')","Use the picture pics/mango.svg","Picture pics/mango.svg lagao"],["js:SRC.includes('pics/ravi.svg')","Use the picture pics/ravi.svg","Picture pics/ravi.svg lagao"],["js:SRC.includes('pics/asha.svg')","Use the picture pics/asha.svg","Picture pics/asha.svg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: "Comic Sans MS", "Trebuchet MS", sans-serif; padding: 12mm; }
  h1 { font-size: 34pt; margin: 0 0 6mm; color: #0f86b3; }
  .strip { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
  .panel { border: 1mm solid black; height: 76mm; position: relative; overflow: hidden; background: #cfe7f2; text-align: center; }
  .panel img { height: 100%; }
  .panel p { position: absolute; left: 3mm; top: 3mm; max-width: 70mm; margin: 0; padding: 2mm 4mm; background: white; border: 0.6mm solid black; border-radius: 6mm; text-align: left; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>The mango of destiny</h1>
  <div class="strip">
    <div class="panel"><img src="pics/mango.svg" alt=""><p>Nobody knows my power.</p></div>
    <div class="panel"><img src="pics/ravi.svg" alt=""><p>Ooh, a mango.</p></div>
    <div class="panel"><img src="pics/asha.svg" alt=""><p>That one is mine.</p></div>
    <div class="panel"><img src="pics/mango.svg" alt=""><p>It begins.</p></div>
  </div>
</div>` } },
    { h: { en: 'Sheet of stickers: Hello', hi: 'Sticker sheet: Hello' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sheet of stickers.** Paper: 148 × 210mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`Hello\`, \`Mine\`, \`Do not open\`, \`Tea first\`, \`Handle with songs\`, \`Oh well\`, \`Good human\`, \`Later\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Sticker sheet.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`Hello\`, \`Mine\`, \`Do not open\`, \`Tea first\`, \`Handle with songs\`, \`Oh well\`, \`Good human\`, \`Later\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Hello\\")","This text is missing: Hello","Ye text nahi mila: Hello"],["js:has(\\"Mine\\")","This text is missing: Mine","Ye text nahi mila: Mine"],["js:has(\\"Do not open\\")","This text is missing: Do not open","Ye text nahi mila: Do not open"],["js:has(\\"Tea first\\")","This text is missing: Tea first","Ye text nahi mila: Tea first"],["js:has(\\"Handle with songs\\")","This text is missing: Handle with songs","Ye text nahi mila: Handle with songs"],["js:has(\\"Oh well\\")","This text is missing: Oh well","Ye text nahi mila: Oh well"],["js:has(\\"Good human\\")","This text is missing: Good human","Ye text nahi mila: Good human"],["js:has(\\"Later\\")","This text is missing: Later","Ye text nahi mila: Later"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #fff0f3; color: #5a1230; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1fr 1fr; gap: 7mm; padding: 10mm; align-content: start; }
  b { aspect-ratio: 1.4; display: grid; place-items: center; text-align: center; font-size: 17pt; line-height: 1.05; font-weight: 900; background: #d6336c; color: #fff0f3; border: 1.6mm solid white; border-radius: 9mm; box-shadow: 0 0.6mm 2mm rgb(0 0 0 / 40%); padding: 3mm; }
  b:nth-child(3n) { background: #5a1230; border-radius: 50%; }
  b:nth-child(4n) { transform: rotate(-6deg); }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <b>Hello</b>
  <b>Mine</b>
  <b>Do not open</b>
  <b>Tea first</b>
  <b>Handle with songs</b>
  <b>Oh well</b>
  <b>Good human</b>
  <b>Later</b>
</div>` } },
    { h: { en: 'Sheet of stickers: 404', hi: 'Sticker sheet: 404' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sheet of stickers.** Paper: 148 × 210mm, no margin. Colours: ground \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, second \`#1a1a2e\`.

- Text on it, in this order: \`404\`, \`It works\`, \`undefined\`, \`Ship it\`, \`</work>\`, \`Have you saved?\`, \`Bug or feature\`, \`OK\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Sticker sheet.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, doosra \`#1a1a2e\`.

- Uspar text, isi kram mein: \`404\`, \`It works\`, \`undefined\`, \`Ship it\`, \`</work>\`, \`Have you saved?\`, \`Bug or feature\`, \`OK\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"404\\")","This text is missing: 404","Ye text nahi mila: 404"],["js:has(\\"It works\\")","This text is missing: It works","Ye text nahi mila: It works"],["js:has(\\"undefined\\")","This text is missing: undefined","Ye text nahi mila: undefined"],["js:has(\\"Ship it\\")","This text is missing: Ship it","Ye text nahi mila: Ship it"],["js:has(\\"\\u003c/work>\\")","This text is missing: \\u003c/work>","Ye text nahi mila: \\u003c/work>"],["js:has(\\"Have you saved?\\")","This text is missing: Have you saved?","Ye text nahi mila: Have you saved?"],["js:has(\\"Bug or feature\\")","This text is missing: Bug or feature","Ye text nahi mila: Bug or feature"],["js:has(\\"OK\\")","This text is missing: OK","Ye text nahi mila: OK"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#39ff88')","Use the accent colour #39ff88","Accent rang #39ff88 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #0a0a14; color: #f4f4ff; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1fr 1fr; gap: 7mm; padding: 10mm; align-content: start; }
  b { aspect-ratio: 1.4; display: grid; place-items: center; text-align: center; font-size: 17pt; line-height: 1.05; font-weight: 900; background: #39ff88; color: #0a0a14; border: 1.6mm solid white; border-radius: 9mm; box-shadow: 0 0.6mm 2mm rgb(0 0 0 / 40%); padding: 3mm; }
  b:nth-child(3n) { background: #f4f4ff; border-radius: 50%; }
  b:nth-child(4n) { transform: rotate(-6deg); }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <b>404</b>
  <b>It works</b>
  <b>undefined</b>
  <b>Ship it</b>
  <b>&lt;/work&gt;</b>
  <b>Have you saved?</b>
  <b>Bug or feature</b>
  <b>OK</b>
</div>` } },
  ],
};
