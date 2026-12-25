export default {
  id: 'pdf-lib-honour-2',
  title: { en: 'PDFs: Certificates, bills, money 2', hi: 'PDF: Certificate, bill, paisa 2' },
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
    { h: { en: 'Shop receipt: Gupta General Store', hi: 'Dukaan ki receipt: Gupta General Store' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Shop receipt.** Paper: 80 × 115mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`Gupta General Store\`, \`Soap 3 x\`, \`₹90\`, \`Tea 250 g\`, \`₹110\`, \`Rice 5 kg\`, \`₹340\`, \`₹540\`, \`Thank you, come again\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Dukaan ki receipt.** Kaagaz: 80 × 115mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`Gupta General Store\`, \`Soap 3 x\`, \`₹90\`, \`Tea 250 g\`, \`₹110\`, \`Rice 5 kg\`, \`₹340\`, \`₹540\`, \`Thank you, come again\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Gupta General Store\\")","This text is missing: Gupta General Store","Ye text nahi mila: Gupta General Store"],["js:has(\\"Soap 3 x\\")","This text is missing: Soap 3 x","Ye text nahi mila: Soap 3 x"],["js:has(\\"₹90\\")","This text is missing: ₹90","Ye text nahi mila: ₹90"],["js:has(\\"Tea 250 g\\")","This text is missing: Tea 250 g","Ye text nahi mila: Tea 250 g"],["js:has(\\"₹110\\")","This text is missing: ₹110","Ye text nahi mila: ₹110"],["js:has(\\"Rice 5 kg\\")","This text is missing: Rice 5 kg","Ye text nahi mila: Rice 5 kg"],["js:has(\\"₹340\\")","This text is missing: ₹340","Ye text nahi mila: ₹340"],["js:has(\\"₹540\\")","This text is missing: ₹540","Ye text nahi mila: ₹540"],["js:has(\\"Thank you, come again\\")","This text is missing: Thank you, come again","Ye text nahi mila: Thank you, come again"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*80mm\\\\s+115mm/","@page needs size: 80mm 115mm","@page ko size: 80mm 115mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 80mm 115mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 80mm; height: 114.8mm; overflow: hidden; background: #ffffff; color: #111111; font: 11pt monospace; padding: 6mm; text-align: center; }
  h1 { font-size: 15pt; }
  table { width: 100%; text-align: left; border-top: 0.4mm dashed #e1251b; border-bottom: 0.4mm dashed #e1251b; }
  td:last-child { text-align: right; }
  .sum { font-size: 20pt; font-weight: 700; }
  @media screen { body { zoom: 0.90; } }
</style>
<div class="sheet">
  <h1>Gupta General Store</h1>
  <table>
    <tr><td>Soap 3 x</td><td>₹90</td></tr>
    <tr><td>Tea 250 g</td><td>₹110</td></tr>
    <tr><td>Rice 5 kg</td><td>₹340</td></tr>
  </table>
  <p class="sum">₹540</p>
  <p>Thank you, come again</p>
</div>` } },
    { h: { en: 'Shop receipt: Filmi Snacks', hi: 'Dukaan ki receipt: Filmi Snacks' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Shop receipt.** Paper: 80 × 115mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`Filmi Snacks\`, \`Popcorn\`, \`₹120\`, \`Cola\`, \`₹60\`, \`Samosa 2 x\`, \`₹50\`, \`₹230\`, \`Thank you, come again\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Dukaan ki receipt.** Kaagaz: 80 × 115mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`Filmi Snacks\`, \`Popcorn\`, \`₹120\`, \`Cola\`, \`₹60\`, \`Samosa 2 x\`, \`₹50\`, \`₹230\`, \`Thank you, come again\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Filmi Snacks\\")","This text is missing: Filmi Snacks","Ye text nahi mila: Filmi Snacks"],["js:has(\\"Popcorn\\")","This text is missing: Popcorn","Ye text nahi mila: Popcorn"],["js:has(\\"₹120\\")","This text is missing: ₹120","Ye text nahi mila: ₹120"],["js:has(\\"Cola\\")","This text is missing: Cola","Ye text nahi mila: Cola"],["js:has(\\"₹60\\")","This text is missing: ₹60","Ye text nahi mila: ₹60"],["js:has(\\"Samosa 2 x\\")","This text is missing: Samosa 2 x","Ye text nahi mila: Samosa 2 x"],["js:has(\\"₹50\\")","This text is missing: ₹50","Ye text nahi mila: ₹50"],["js:has(\\"₹230\\")","This text is missing: ₹230","Ye text nahi mila: ₹230"],["js:has(\\"Thank you, come again\\")","This text is missing: Thank you, come again","Ye text nahi mila: Thank you, come again"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*80mm\\\\s+115mm/","@page needs size: 80mm 115mm","@page ko size: 80mm 115mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 80mm 115mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 80mm; height: 114.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font: 11pt monospace; padding: 6mm; text-align: center; }
  h1 { font-size: 15pt; }
  table { width: 100%; text-align: left; border-top: 0.4mm dashed #c98f00; border-bottom: 0.4mm dashed #c98f00; }
  td:last-child { text-align: right; }
  .sum { font-size: 20pt; font-weight: 700; }
  @media screen { body { zoom: 0.90; } }
</style>
<div class="sheet">
  <h1>Filmi Snacks</h1>
  <table>
    <tr><td>Popcorn</td><td>₹120</td></tr>
    <tr><td>Cola</td><td>₹60</td></tr>
    <tr><td>Samosa 2 x</td><td>₹50</td></tr>
  </table>
  <p class="sum">₹230</p>
  <p>Thank you, come again</p>
</div>` } },
    { h: { en: 'Quotation: Bench Seven', hi: 'Quotation: Bench Seven' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Quotation.** Paper: 210 × 297mm, no margin. Colours: ground \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, second \`#f1d9cb\`.

- Text on it, in this order: \`Bench Seven\`, \`A table for ten\`, \`Wood\`, \`one walnut tree\`, \`₹38,000\`, \`Work\`, \`eleven days\`, \`₹33,000\`, \`Delivery\`, \`up to the third floor\`, \`₹4,000\`, \`Valid until 30 June 2027\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Quotation.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, doosra \`#f1d9cb\`.

- Uspar text, isi kram mein: \`Bench Seven\`, \`A table for ten\`, \`Wood\`, \`one walnut tree\`, \`₹38,000\`, \`Work\`, \`eleven days\`, \`₹33,000\`, \`Delivery\`, \`up to the third floor\`, \`₹4,000\`, \`Valid until 30 June 2027\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Bench Seven\\")","This text is missing: Bench Seven","Ye text nahi mila: Bench Seven"],["js:has(\\"A table for ten\\")","This text is missing: A table for ten","Ye text nahi mila: A table for ten"],["js:has(\\"Wood\\")","This text is missing: Wood","Ye text nahi mila: Wood"],["js:has(\\"one walnut tree\\")","This text is missing: one walnut tree","Ye text nahi mila: one walnut tree"],["js:has(\\"₹38,000\\")","This text is missing: ₹38,000","Ye text nahi mila: ₹38,000"],["js:has(\\"Work\\")","This text is missing: Work","Ye text nahi mila: Work"],["js:has(\\"eleven days\\")","This text is missing: eleven days","Ye text nahi mila: eleven days"],["js:has(\\"₹33,000\\")","This text is missing: ₹33,000","Ye text nahi mila: ₹33,000"],["js:has(\\"Delivery\\")","This text is missing: Delivery","Ye text nahi mila: Delivery"],["js:has(\\"up to the third floor\\")","This text is missing: up to the third floor","Ye text nahi mila: up to the third floor"],["js:has(\\"₹4,000\\")","This text is missing: ₹4,000","Ye text nahi mila: ₹4,000"],["js:has(\\"Valid until 30 June 2027\\")","This text is missing: Valid until 30 June 2027","Ye text nahi mila: Valid until 30 June 2027"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b9512f')","Use the accent colour #b9512f","Accent rang #b9512f lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fbf2ec; color: #4d2a1c; font-family: Georgia, serif; padding: 0 20mm; }
  header { margin: 0 -20mm; padding: 12mm 20mm; background: #4d2a1c; color: #fbf2ec; font-size: 18pt; }
  h1 { font-size: 32pt; color: #b9512f; }
  li { padding: 5mm 0; border-bottom: 0.3mm solid #f1d9cb; }
  li b { float: right; }
  footer { margin-top: 12mm; font-style: italic; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header>Bench Seven</header>
  <h1>A table for ten</h1>
  <ol>
    <li><strong>Wood</strong> one walnut tree <b>₹38,000</b></li>
    <li><strong>Work</strong> eleven days <b>₹33,000</b></li>
    <li><strong>Delivery</strong> up to the third floor <b>₹4,000</b></li>
  </ol>
  <footer>Valid until 30 June 2027</footer>
</div>` } },
    { h: { en: 'Quotation: Loop School', hi: 'Quotation: Loop School' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Quotation.** Paper: 210 × 297mm, no margin. Colours: ground \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, second \`#dfd8ff\`.

- Text on it, in this order: \`Loop School\`, \`Coding club for class 8\`, \`Teacher\`, \`one evening a week\`, \`₹24,000\`, \`Kits\`, \`twenty small computers\`, \`₹30,000\`, \`Valid until 1 July 2027\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Quotation.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, doosra \`#dfd8ff\`.

- Uspar text, isi kram mein: \`Loop School\`, \`Coding club for class 8\`, \`Teacher\`, \`one evening a week\`, \`₹24,000\`, \`Kits\`, \`twenty small computers\`, \`₹30,000\`, \`Valid until 1 July 2027\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Loop School\\")","This text is missing: Loop School","Ye text nahi mila: Loop School"],["js:has(\\"Coding club for class 8\\")","This text is missing: Coding club for class 8","Ye text nahi mila: Coding club for class 8"],["js:has(\\"Teacher\\")","This text is missing: Teacher","Ye text nahi mila: Teacher"],["js:has(\\"one evening a week\\")","This text is missing: one evening a week","Ye text nahi mila: one evening a week"],["js:has(\\"₹24,000\\")","This text is missing: ₹24,000","Ye text nahi mila: ₹24,000"],["js:has(\\"Kits\\")","This text is missing: Kits","Ye text nahi mila: Kits"],["js:has(\\"twenty small computers\\")","This text is missing: twenty small computers","Ye text nahi mila: twenty small computers"],["js:has(\\"₹30,000\\")","This text is missing: ₹30,000","Ye text nahi mila: ₹30,000"],["js:has(\\"Valid until 1 July 2027\\")","This text is missing: Valid until 1 July 2027","Ye text nahi mila: Valid until 1 July 2027"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#6a48f0')","Use the accent colour #6a48f0","Accent rang #6a48f0 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f5f3ff; color: #2e2466; font-family: Georgia, serif; padding: 0 20mm; }
  header { margin: 0 -20mm; padding: 12mm 20mm; background: #2e2466; color: #f5f3ff; font-size: 18pt; }
  h1 { font-size: 32pt; color: #6a48f0; }
  li { padding: 5mm 0; border-bottom: 0.3mm solid #dfd8ff; }
  li b { float: right; }
  footer { margin-top: 12mm; font-style: italic; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header>Loop School</header>
  <h1>Coding club for class 8</h1>
  <ol>
    <li><strong>Teacher</strong> one evening a week <b>₹24,000</b></li>
    <li><strong>Kits</strong> twenty small computers <b>₹30,000</b></li>
  </ol>
  <footer>Valid until 1 July 2027</footer>
</div>` } },
    { h: { en: 'Monthly budget: Money in March', hi: 'Mahine ka budget: Money in March' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Monthly budget.** Paper: 210 × 297mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`Money in March\`, \`What\`, \`Plan\`, \`Real\`, \`Rent\`, \`₹9,000\`, \`Food\`, \`₹5,500\`, \`Bus and train\`, \`₹1,200\`, \`Phone\`, \`₹399\`, \`Fun\`, \`₹1,500\`, \`Later\`, \`₹3,000\`, \`All\`, \`₹20,599\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Mahine ka budget.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`Money in March\`, \`What\`, \`Plan\`, \`Real\`, \`Rent\`, \`₹9,000\`, \`Food\`, \`₹5,500\`, \`Bus and train\`, \`₹1,200\`, \`Phone\`, \`₹399\`, \`Fun\`, \`₹1,500\`, \`Later\`, \`₹3,000\`, \`All\`, \`₹20,599\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Money in March\\")","This text is missing: Money in March","Ye text nahi mila: Money in March"],["js:has(\\"What\\")","This text is missing: What","Ye text nahi mila: What"],["js:has(\\"Plan\\")","This text is missing: Plan","Ye text nahi mila: Plan"],["js:has(\\"Real\\")","This text is missing: Real","Ye text nahi mila: Real"],["js:has(\\"Rent\\")","This text is missing: Rent","Ye text nahi mila: Rent"],["js:has(\\"₹9,000\\")","This text is missing: ₹9,000","Ye text nahi mila: ₹9,000"],["js:has(\\"Food\\")","This text is missing: Food","Ye text nahi mila: Food"],["js:has(\\"₹5,500\\")","This text is missing: ₹5,500","Ye text nahi mila: ₹5,500"],["js:has(\\"Bus and train\\")","This text is missing: Bus and train","Ye text nahi mila: Bus and train"],["js:has(\\"₹1,200\\")","This text is missing: ₹1,200","Ye text nahi mila: ₹1,200"],["js:has(\\"Phone\\")","This text is missing: Phone","Ye text nahi mila: Phone"],["js:has(\\"₹399\\")","This text is missing: ₹399","Ye text nahi mila: ₹399"],["js:has(\\"Fun\\")","This text is missing: Fun","Ye text nahi mila: Fun"],["js:has(\\"₹1,500\\")","This text is missing: ₹1,500","Ye text nahi mila: ₹1,500"],["js:has(\\"Later\\")","This text is missing: Later","Ye text nahi mila: Later"],["js:has(\\"₹3,000\\")","This text is missing: ₹3,000","Ye text nahi mila: ₹3,000"],["js:has(\\"All\\")","This text is missing: All","Ye text nahi mila: All"],["js:has(\\"₹20,599\\")","This text is missing: ₹20,599","Ye text nahi mila: ₹20,599"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #effaf5; color: #12403a; font-family: system-ui, sans-serif; padding: 18mm; }
  h1 { font-size: 34pt; margin: 0 0 8mm; }
  table { width: 100%; border-collapse: collapse; font-size: 13pt; }
  td, th { padding: 4mm; text-align: left; border-bottom: 0.3mm solid #159a7c; }
  tr:nth-child(even) { background: #cdeee2; }
  .sum { font-weight: 700; color: #159a7c; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Money in March</h1>
  <table>
    <tr><th>What</th><th>Plan</th><th>Real</th></tr>
    <tr><td>Rent</td><td>₹9,000</td><td></td></tr>
    <tr><td>Food</td><td>₹5,500</td><td></td></tr>
    <tr><td>Bus and train</td><td>₹1,200</td><td></td></tr>
    <tr><td>Phone</td><td>₹399</td><td></td></tr>
    <tr><td>Fun</td><td>₹1,500</td><td></td></tr>
    <tr><td>Later</td><td>₹3,000</td><td></td></tr>
    <tr class="sum"><td>All</td><td>₹20,599</td><td></td></tr>
  </table>
</div>` } },
    { h: { en: 'Monthly budget: Class trip', hi: 'Mahine ka budget: Class trip' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Monthly budget.** Paper: 210 × 297mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Class trip\`, \`What\`, \`Plan\`, \`Real\`, \`Bus\`, \`₹14,000\`, \`Lunch\`, \`₹8,200\`, \`Tickets\`, \`₹4,100\`, \`First aid\`, \`₹600\`, \`All\`, \`₹26,900\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Mahine ka budget.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Class trip\`, \`What\`, \`Plan\`, \`Real\`, \`Bus\`, \`₹14,000\`, \`Lunch\`, \`₹8,200\`, \`Tickets\`, \`₹4,100\`, \`First aid\`, \`₹600\`, \`All\`, \`₹26,900\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Class trip\\")","This text is missing: Class trip","Ye text nahi mila: Class trip"],["js:has(\\"What\\")","This text is missing: What","Ye text nahi mila: What"],["js:has(\\"Plan\\")","This text is missing: Plan","Ye text nahi mila: Plan"],["js:has(\\"Real\\")","This text is missing: Real","Ye text nahi mila: Real"],["js:has(\\"Bus\\")","This text is missing: Bus","Ye text nahi mila: Bus"],["js:has(\\"₹14,000\\")","This text is missing: ₹14,000","Ye text nahi mila: ₹14,000"],["js:has(\\"Lunch\\")","This text is missing: Lunch","Ye text nahi mila: Lunch"],["js:has(\\"₹8,200\\")","This text is missing: ₹8,200","Ye text nahi mila: ₹8,200"],["js:has(\\"Tickets\\")","This text is missing: Tickets","Ye text nahi mila: Tickets"],["js:has(\\"₹4,100\\")","This text is missing: ₹4,100","Ye text nahi mila: ₹4,100"],["js:has(\\"First aid\\")","This text is missing: First aid","Ye text nahi mila: First aid"],["js:has(\\"₹600\\")","This text is missing: ₹600","Ye text nahi mila: ₹600"],["js:has(\\"All\\")","This text is missing: All","Ye text nahi mila: All"],["js:has(\\"₹26,900\\")","This text is missing: ₹26,900","Ye text nahi mila: ₹26,900"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; padding: 18mm; }
  h1 { font-size: 34pt; margin: 0 0 8mm; }
  table { width: 100%; border-collapse: collapse; font-size: 13pt; }
  td, th { padding: 4mm; text-align: left; border-bottom: 0.3mm solid #466a86; }
  tr:nth-child(even) { background: #dbe3ea; }
  .sum { font-weight: 700; color: #466a86; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Class trip</h1>
  <table>
    <tr><th>What</th><th>Plan</th><th>Real</th></tr>
    <tr><td>Bus</td><td>₹14,000</td><td></td></tr>
    <tr><td>Lunch</td><td>₹8,200</td><td></td></tr>
    <tr><td>Tickets</td><td>₹4,100</td><td></td></tr>
    <tr><td>First aid</td><td>₹600</td><td></td></tr>
    <tr class="sum"><td>All</td><td>₹26,900</td><td></td></tr>
  </table>
</div>` } },
  ],
};
