export default {
  id: 'pdf-lib-cards-2',
  title: { en: 'PDFs: Cards, badges, passes 2', hi: 'PDF: Card, badge, pass 2' },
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
    { h: { en: 'Loyalty card: Monsoon Mug', hi: 'Loyalty card: Monsoon Mug' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Loyalty card.** Paper: 90 × 55mm, no margin. Colours: ground \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, second \`#f1d9cb\`.

- Text on it, in this order: \`Monsoon Mug\`, \`The tenth coffee is ours\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Loyalty card.** Kaagaz: 90 × 55mm, margin nahi. Rang: zameen \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, doosra \`#f1d9cb\`.

- Uspar text, isi kram mein: \`Monsoon Mug\`, \`The tenth coffee is ours\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Monsoon Mug\\")","This text is missing: Monsoon Mug","Ye text nahi mila: Monsoon Mug"],["js:has(\\"The tenth coffee is ours\\")","This text is missing: The tenth coffee is ours","Ye text nahi mila: The tenth coffee is ours"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*90mm\\\\s+55mm/","@page needs size: 90mm 55mm","@page ko size: 90mm 55mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b9512f')","Use the accent colour #b9512f","Accent rang #b9512f lagao"]]);`, solution: `<style>
  @page { size: 90mm 55mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 90mm; height: 54.8mm; overflow: hidden; background: #fbf2ec; color: #4d2a1c; font-family: system-ui, sans-serif; padding: 6mm; text-align: center; }
  h1 { font-size: 13pt; margin: 0; }
  .dots { display: grid; grid-template-columns: repeat(5, 1fr); justify-items: center; gap: 2.5mm; margin: 4mm 0; }
  .dots i { width: 9mm; height: 9mm; border-radius: 50%; border: 0.5mm solid #b9512f; }
  .dots i:last-child { background: #b9512f; }
  p { font-size: 9pt; margin: 0; }
  @media screen { body { zoom: 0.88; } }
</style>
<div class="sheet">
  <h1>Monsoon Mug</h1>
  <div class="dots"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <p>The tenth coffee is ours</p>
</div>` } },
    { h: { en: 'Loyalty card: Bowl Bar', hi: 'Loyalty card: Bowl Bar' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Loyalty card.** Paper: 90 × 55mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`Bowl Bar\`, \`Ten bowls, one free\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Loyalty card.** Kaagaz: 90 × 55mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`Bowl Bar\`, \`Ten bowls, one free\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Bowl Bar\\")","This text is missing: Bowl Bar","Ye text nahi mila: Bowl Bar"],["js:has(\\"Ten bowls, one free\\")","This text is missing: Ten bowls, one free","Ye text nahi mila: Ten bowls, one free"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*90mm\\\\s+55mm/","@page needs size: 90mm 55mm","@page ko size: 90mm 55mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 90mm 55mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 90mm; height: 54.8mm; overflow: hidden; background: #effaf5; color: #12403a; font-family: system-ui, sans-serif; padding: 6mm; text-align: center; }
  h1 { font-size: 13pt; margin: 0; }
  .dots { display: grid; grid-template-columns: repeat(5, 1fr); justify-items: center; gap: 2.5mm; margin: 4mm 0; }
  .dots i { width: 9mm; height: 9mm; border-radius: 50%; border: 0.5mm solid #159a7c; }
  .dots i:last-child { background: #159a7c; }
  p { font-size: 9pt; margin: 0; }
  @media screen { body { zoom: 0.88; } }
</style>
<div class="sheet">
  <h1>Bowl Bar</h1>
  <div class="dots"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <p>Ten bowls, one free</p>
</div>` } },
    { h: { en: 'Loyalty card: Kite Season', hi: 'Loyalty card: Kite Season' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Loyalty card.** Paper: 90 × 55mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`Kite Season\`, \`The fifth kite is free\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Loyalty card.** Kaagaz: 90 × 55mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`Kite Season\`, \`The fifth kite is free\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Kite Season\\")","This text is missing: Kite Season","Ye text nahi mila: Kite Season"],["js:has(\\"The fifth kite is free\\")","This text is missing: The fifth kite is free","Ye text nahi mila: The fifth kite is free"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*90mm\\\\s+55mm/","@page needs size: 90mm 55mm","@page ko size: 90mm 55mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 90mm 55mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 90mm; height: 54.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: system-ui, sans-serif; padding: 6mm; text-align: center; }
  h1 { font-size: 13pt; margin: 0; }
  .dots { display: grid; grid-template-columns: repeat(5, 1fr); justify-items: center; gap: 2.5mm; margin: 4mm 0; }
  .dots i { width: 9mm; height: 9mm; border-radius: 50%; border: 0.5mm solid #c98f00; }
  .dots i:last-child { background: #c98f00; }
  p { font-size: 9pt; margin: 0; }
  @media screen { body { zoom: 0.88; } }
</style>
<div class="sheet">
  <h1>Kite Season</h1>
  <div class="dots"><i></i><i></i><i></i><i></i><i></i></div>
  <p>The fifth kite is free</p>
</div>` } },
    { h: { en: 'Gift voucher: Neroli Room', hi: 'Gift voucher: Neroli Room' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Gift voucher.** Paper: 210 × 99mm, no margin. Colours: ground \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, second \`#1b2a44\`.

- Text on it, in this order: \`₹2,000\`, \`Neroli Room\`, \`for a smell of your own\`, \`To: ______________ From: ______________\`, \`Until 31 December 2027\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Gift voucher.** Kaagaz: 210 × 99mm, margin nahi. Rang: zameen \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, doosra \`#1b2a44\`.

- Uspar text, isi kram mein: \`₹2,000\`, \`Neroli Room\`, \`for a smell of your own\`, \`To: ______________ From: ______________\`, \`Until 31 December 2027\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"₹2,000\\")","This text is missing: ₹2,000","Ye text nahi mila: ₹2,000"],["js:has(\\"Neroli Room\\")","This text is missing: Neroli Room","Ye text nahi mila: Neroli Room"],["js:has(\\"for a smell of your own\\")","This text is missing: for a smell of your own","Ye text nahi mila: for a smell of your own"],["js:has(\\"To: ______________ From: ______________\\")","This text is missing: To: ______________ From: ______________","Ye text nahi mila: To: ______________ From: ______________"],["js:has(\\"Until 31 December 2027\\")","This text is missing: Until 31 December 2027","Ye text nahi mila: Until 31 December 2027"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+99mm/","@page needs size: 210mm 99mm","@page ko size: 210mm 99mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the accent colour #c9a45c","Accent rang #c9a45c lagao"]]);`, solution: `<style>
  @page { size: 210mm 99mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 98.8mm; overflow: hidden; background: #0f1a2b; color: #f3ead7; font-family: Georgia, serif; display: grid; grid-template-columns: 80mm 1fr; align-items: center; padding: 10mm; outline: 0.5mm solid #c9a45c; outline-offset: -5mm; }
  h1 { font-size: 46pt; color: #c9a45c; text-align: center; margin: 0; }
  h2 { font-size: 22pt; margin: 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>₹2,000</h1>
  <div>
    <h2>Neroli Room</h2>
    <p>for a smell of your own</p>
    <p>To: ______________ &nbsp; From: ______________</p>
    <small>Until 31 December 2027</small>
  </div>
</div>` } },
    { h: { en: 'Gift voucher: Still Point', hi: 'Gift voucher: Still Point' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Gift voucher.** Paper: 210 × 99mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`1 hour\`, \`Still Point\`, \`of warm hands and warm stones\`, \`To: ______________ From: ______________\`, \`Until 30 June 2028\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Gift voucher.** Kaagaz: 210 × 99mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`1 hour\`, \`Still Point\`, \`of warm hands and warm stones\`, \`To: ______________ From: ______________\`, \`Until 30 June 2028\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"1 hour\\")","This text is missing: 1 hour","Ye text nahi mila: 1 hour"],["js:has(\\"Still Point\\")","This text is missing: Still Point","Ye text nahi mila: Still Point"],["js:has(\\"of warm hands and warm stones\\")","This text is missing: of warm hands and warm stones","Ye text nahi mila: of warm hands and warm stones"],["js:has(\\"To: ______________ From: ______________\\")","This text is missing: To: ______________ From: ______________","Ye text nahi mila: To: ______________ From: ______________"],["js:has(\\"Until 30 June 2028\\")","This text is missing: Until 30 June 2028","Ye text nahi mila: Until 30 June 2028"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+99mm/","@page needs size: 210mm 99mm","@page ko size: 210mm 99mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 210mm 99mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 98.8mm; overflow: hidden; background: #fff0f3; color: #5a1230; font-family: Georgia, serif; display: grid; grid-template-columns: 80mm 1fr; align-items: center; padding: 10mm; outline: 0.5mm solid #d6336c; outline-offset: -5mm; }
  h1 { font-size: 46pt; color: #d6336c; text-align: center; margin: 0; }
  h2 { font-size: 22pt; margin: 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>1 hour</h1>
  <div>
    <h2>Still Point</h2>
    <p>of warm hands and warm stones</p>
    <p>To: ______________ &nbsp; From: ______________</p>
    <small>Until 30 June 2028</small>
  </div>
</div>` } },
    { h: { en: 'Gift voucher: Slow Trails', hi: 'Gift voucher: Slow Trails' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Gift voucher.** Paper: 210 × 99mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`2 days\`, \`Slow Trails\`, \`of walking with somebody who knows the birds\`, \`To: ______________ From: ______________\`, \`Until 1 May 2028\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Gift voucher.** Kaagaz: 210 × 99mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`2 days\`, \`Slow Trails\`, \`of walking with somebody who knows the birds\`, \`To: ______________ From: ______________\`, \`Until 1 May 2028\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"2 days\\")","This text is missing: 2 days","Ye text nahi mila: 2 days"],["js:has(\\"Slow Trails\\")","This text is missing: Slow Trails","Ye text nahi mila: Slow Trails"],["js:has(\\"of walking with somebody who knows the birds\\")","This text is missing: of walking with somebody who knows the birds","Ye text nahi mila: of walking with somebody who knows the birds"],["js:has(\\"To: ______________ From: ______________\\")","This text is missing: To: ______________ From: ______________","Ye text nahi mila: To: ______________ From: ______________"],["js:has(\\"Until 1 May 2028\\")","This text is missing: Until 1 May 2028","Ye text nahi mila: Until 1 May 2028"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+99mm/","@page needs size: 210mm 99mm","@page ko size: 210mm 99mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 210mm 99mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 98.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: Georgia, serif; display: grid; grid-template-columns: 80mm 1fr; align-items: center; padding: 10mm; outline: 0.5mm solid #3f7a4d; outline-offset: -5mm; }
  h1 { font-size: 46pt; color: #3f7a4d; text-align: center; margin: 0; }
  h2 { font-size: 22pt; margin: 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>2 days</h1>
  <div>
    <h2>Slow Trails</h2>
    <p>of walking with somebody who knows the birds</p>
    <p>To: ______________ &nbsp; From: ______________</p>
    <small>Until 1 May 2028</small>
  </div>
</div>` } },
    { h: { en: 'Sheet of coupons: Casa Croissant', hi: 'Coupon ki sheet: Casa Croissant' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sheet of coupons.** Paper: 210 × 297mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`Casa Croissant\`, \`Two croissants, pay one\`, \`Free tea\`, \`with every loaf\`, \`-20 %\`, \`on cakes, only Tuesday\`, \`Day old\`, \`half price after five\`, \`Hello\`, \`a biscuit for new faces\`, \`Shh\`, \`a secret bun, ask for Rosa\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Coupon ki sheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`Casa Croissant\`, \`Two croissants, pay one\`, \`Free tea\`, \`with every loaf\`, \`-20 %\`, \`on cakes, only Tuesday\`, \`Day old\`, \`half price after five\`, \`Hello\`, \`a biscuit for new faces\`, \`Shh\`, \`a secret bun, ask for Rosa\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Casa Croissant\\")","This text is missing: Casa Croissant","Ye text nahi mila: Casa Croissant"],["js:has(\\"Two croissants, pay one\\")","This text is missing: Two croissants, pay one","Ye text nahi mila: Two croissants, pay one"],["js:has(\\"Free tea\\")","This text is missing: Free tea","Ye text nahi mila: Free tea"],["js:has(\\"with every loaf\\")","This text is missing: with every loaf","Ye text nahi mila: with every loaf"],["js:has(\\"-20 %\\")","This text is missing: -20 %","Ye text nahi mila: -20 %"],["js:has(\\"on cakes, only Tuesday\\")","This text is missing: on cakes, only Tuesday","Ye text nahi mila: on cakes, only Tuesday"],["js:has(\\"Day old\\")","This text is missing: Day old","Ye text nahi mila: Day old"],["js:has(\\"half price after five\\")","This text is missing: half price after five","Ye text nahi mila: half price after five"],["js:has(\\"Hello\\")","This text is missing: Hello","Ye text nahi mila: Hello"],["js:has(\\"a biscuit for new faces\\")","This text is missing: a biscuit for new faces","Ye text nahi mila: a biscuit for new faces"],["js:has(\\"Shh\\")","This text is missing: Shh","Ye text nahi mila: Shh"],["js:has(\\"a secret bun, ask for Rosa\\")","This text is missing: a secret bun, ask for Rosa","Ye text nahi mila: a secret bun, ask for Rosa"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#f0693c')","Use the accent colour #f0693c","Accent rang #f0693c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fff1e8; color: #5b2e20; font-family: system-ui, sans-serif; padding: 10mm; display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 66mm; gap: 4mm; }
  .sheet div { border: 0.6mm dashed #f0693c; border-radius: 4mm; padding: 7mm; display: grid; align-content: center; text-align: center; background: #ffdcc8; }
  h2 { font-size: 28pt; margin: 0; color: #f0693c; }
  p { margin: 1mm 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><small>Casa Croissant</small><h2>1 + 1</h2><p>Two croissants, pay one</p></div>
  <div><small>Casa Croissant</small><h2>Free tea</h2><p>with every loaf</p></div>
  <div><small>Casa Croissant</small><h2>-20 %</h2><p>on cakes, only Tuesday</p></div>
  <div><small>Casa Croissant</small><h2>Day old</h2><p>half price after five</p></div>
  <div><small>Casa Croissant</small><h2>Hello</h2><p>a biscuit for new faces</p></div>
  <div><small>Casa Croissant</small><h2>Shh</h2><p>a secret bun, ask for Rosa</p></div>
</div>` } },
    { h: { en: 'Sheet of coupons: Board and Biscuit', hi: 'Coupon ki sheet: Board and Biscuit' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sheet of coupons.** Paper: 210 × 297mm, no margin. Colours: ground \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, second \`#dfd8ff\`.

- Text on it, in this order: \`Board and Biscuit\`, \`2 hours\`, \`free on Monday\`, \`Biscuit\`, \`for the loser\`, \`Tea pot\`, \`when it rains\`, \`Bring one\`, \`get one game to borrow\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Coupon ki sheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, doosra \`#dfd8ff\`.

- Uspar text, isi kram mein: \`Board and Biscuit\`, \`2 hours\`, \`free on Monday\`, \`Biscuit\`, \`for the loser\`, \`Tea pot\`, \`when it rains\`, \`Bring one\`, \`get one game to borrow\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Board and Biscuit\\")","This text is missing: Board and Biscuit","Ye text nahi mila: Board and Biscuit"],["js:has(\\"2 hours\\")","This text is missing: 2 hours","Ye text nahi mila: 2 hours"],["js:has(\\"free on Monday\\")","This text is missing: free on Monday","Ye text nahi mila: free on Monday"],["js:has(\\"Biscuit\\")","This text is missing: Biscuit","Ye text nahi mila: Biscuit"],["js:has(\\"for the loser\\")","This text is missing: for the loser","Ye text nahi mila: for the loser"],["js:has(\\"Tea pot\\")","This text is missing: Tea pot","Ye text nahi mila: Tea pot"],["js:has(\\"when it rains\\")","This text is missing: when it rains","Ye text nahi mila: when it rains"],["js:has(\\"Bring one\\")","This text is missing: Bring one","Ye text nahi mila: Bring one"],["js:has(\\"get one game to borrow\\")","This text is missing: get one game to borrow","Ye text nahi mila: get one game to borrow"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#6a48f0')","Use the accent colour #6a48f0","Accent rang #6a48f0 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f5f3ff; color: #2e2466; font-family: system-ui, sans-serif; padding: 10mm; display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 66mm; gap: 4mm; }
  .sheet div { border: 0.6mm dashed #6a48f0; border-radius: 4mm; padding: 7mm; display: grid; align-content: center; text-align: center; background: #dfd8ff; }
  h2 { font-size: 28pt; margin: 0; color: #6a48f0; }
  p { margin: 1mm 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><small>Board and Biscuit</small><h2>2 hours</h2><p>free on Monday</p></div>
  <div><small>Board and Biscuit</small><h2>Biscuit</h2><p>for the loser</p></div>
  <div><small>Board and Biscuit</small><h2>Tea pot</h2><p>when it rains</p></div>
  <div><small>Board and Biscuit</small><h2>Bring one</h2><p>get one game to borrow</p></div>
</div>` } },
  ],
};
