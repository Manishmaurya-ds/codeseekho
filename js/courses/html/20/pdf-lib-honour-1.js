export default {
  id: 'pdf-lib-honour-1',
  title: { en: 'PDFs: Certificates, bills, money 1', hi: 'PDF: Certificate, bill, paisa 1' },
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
    { h: { en: 'Certificate: Ananya Sharma', hi: 'Certificate: Ananya Sharma' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Certificate.** Paper: 297 × 210mm, no margin. Colours: ground \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, second \`#1b2a44\`.

- Text on it, in this order: \`Certificate\`, \`is given to\`, \`Ananya Sharma\`, \`for the first prize in the state mathematics contest\`, \`14 March 2027\`, \`Headmistress\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Certificate.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, doosra \`#1b2a44\`.

- Uspar text, isi kram mein: \`Certificate\`, \`is given to\`, \`Ananya Sharma\`, \`for the first prize in the state mathematics contest\`, \`14 March 2027\`, \`Headmistress\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Certificate\\")","This text is missing: Certificate","Ye text nahi mila: Certificate"],["js:has(\\"is given to\\")","This text is missing: is given to","Ye text nahi mila: is given to"],["js:has(\\"Ananya Sharma\\")","This text is missing: Ananya Sharma","Ye text nahi mila: Ananya Sharma"],["js:has(\\"for the first prize in the state mathematics contest\\")","This text is missing: for the first prize in the state mathematics contest","Ye text nahi mila: for the first prize in the state mathematics contest"],["js:has(\\"14 March 2027\\")","This text is missing: 14 March 2027","Ye text nahi mila: 14 March 2027"],["js:has(\\"Headmistress\\")","This text is missing: Headmistress","Ye text nahi mila: Headmistress"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the accent colour #c9a45c","Accent rang #c9a45c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #0f1a2b; color: #f3ead7; font-family: Georgia, serif; text-align: center; padding: 26mm; border: 3mm double #c9a45c; }
  h1 { font-size: 52pt; font-weight: 400; margin: 0; color: #c9a45c; }
  h2 { font-size: 38pt; font-style: italic; margin: 6mm 0; }
  footer { display: flex; justify-content: space-between; margin-top: 24mm; }
  footer span { border-top: 0.4mm solid #c9a45c; padding: 2mm 10mm; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Certificate</h1>
  <p>is given to</p>
  <h2>Ananya Sharma</h2>
  <p>for the first prize in the state mathematics contest</p>
  <footer><span>14 March 2027</span><span>Headmistress</span></footer>
</div>` } },
    { h: { en: 'Certificate: Farhan Ali', hi: 'Certificate: Farhan Ali' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Certificate.** Paper: 297 × 210mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`Certificate\`, \`is given to\`, \`Farhan Ali\`, \`for two hundred hours of help in the city library\`, \`2 May 2027\`, \`The librarian\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Certificate.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`Certificate\`, \`is given to\`, \`Farhan Ali\`, \`for two hundred hours of help in the city library\`, \`2 May 2027\`, \`The librarian\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Certificate\\")","This text is missing: Certificate","Ye text nahi mila: Certificate"],["js:has(\\"is given to\\")","This text is missing: is given to","Ye text nahi mila: is given to"],["js:has(\\"Farhan Ali\\")","This text is missing: Farhan Ali","Ye text nahi mila: Farhan Ali"],["js:has(\\"for two hundred hours of help in the city library\\")","This text is missing: for two hundred hours of help in the city library","Ye text nahi mila: for two hundred hours of help in the city library"],["js:has(\\"2 May 2027\\")","This text is missing: 2 May 2027","Ye text nahi mila: 2 May 2027"],["js:has(\\"The librarian\\")","This text is missing: The librarian","Ye text nahi mila: The librarian"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: Georgia, serif; text-align: center; padding: 26mm; border: 3mm double #a07a2c; }
  h1 { font-size: 52pt; font-weight: 400; margin: 0; color: #a07a2c; }
  h2 { font-size: 38pt; font-style: italic; margin: 6mm 0; }
  footer { display: flex; justify-content: space-between; margin-top: 24mm; }
  footer span { border-top: 0.4mm solid #a07a2c; padding: 2mm 10mm; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Certificate</h1>
  <p>is given to</p>
  <h2>Farhan Ali</h2>
  <p>for two hundred hours of help in the city library</p>
  <footer><span>2 May 2027</span><span>The librarian</span></footer>
</div>` } },
    { h: { en: 'Certificate: Team Lotus', hi: 'Certificate: Team Lotus' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Certificate.** Paper: 297 × 210mm, no margin. Colours: ground \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, second \`#efd9ea\`.

- Text on it, in this order: \`Certificate\`, \`is given to\`, \`Team Lotus\`, \`for the most beautiful dance of the spring festival\`, \`21 April 2027\`, \`The jury\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Certificate.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, doosra \`#efd9ea\`.

- Uspar text, isi kram mein: \`Certificate\`, \`is given to\`, \`Team Lotus\`, \`for the most beautiful dance of the spring festival\`, \`21 April 2027\`, \`The jury\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Certificate\\")","This text is missing: Certificate","Ye text nahi mila: Certificate"],["js:has(\\"is given to\\")","This text is missing: is given to","Ye text nahi mila: is given to"],["js:has(\\"Team Lotus\\")","This text is missing: Team Lotus","Ye text nahi mila: Team Lotus"],["js:has(\\"for the most beautiful dance of the spring festival\\")","This text is missing: for the most beautiful dance of the spring festival","Ye text nahi mila: for the most beautiful dance of the spring festival"],["js:has(\\"21 April 2027\\")","This text is missing: 21 April 2027","Ye text nahi mila: 21 April 2027"],["js:has(\\"The jury\\")","This text is missing: The jury","Ye text nahi mila: The jury"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b5338a')","Use the accent colour #b5338a","Accent rang #b5338a lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #f9f1f8; color: #4a1942; font-family: Georgia, serif; text-align: center; padding: 26mm; border: 3mm double #b5338a; }
  h1 { font-size: 52pt; font-weight: 400; margin: 0; color: #b5338a; }
  h2 { font-size: 38pt; font-style: italic; margin: 6mm 0; }
  footer { display: flex; justify-content: space-between; margin-top: 24mm; }
  footer span { border-top: 0.4mm solid #b5338a; padding: 2mm 10mm; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Certificate</h1>
  <p>is given to</p>
  <h2>Team Lotus</h2>
  <p>for the most beautiful dance of the spring festival</p>
  <footer><span>21 April 2027</span><span>The jury</span></footer>
</div>` } },
    { h: { en: 'Modern award: 1', hi: 'Modern award: 1' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Modern award.** Paper: 210 × 297mm, no margin. Colours: ground \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, second \`#1a1a2e\`.

- Text on it, in this order: \`Kabir Sen\`, \`Fastest typist of the school, 96 words a minute\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Modern award.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, doosra \`#1a1a2e\`.

- Uspar text, isi kram mein: \`Kabir Sen\`, \`Fastest typist of the school, 96 words a minute\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Kabir Sen\\")","This text is missing: Kabir Sen","Ye text nahi mila: Kabir Sen"],["js:has(\\"Fastest typist of the school, 96 words a minute\\")","This text is missing: Fastest typist of the school, 96 words a minute","Ye text nahi mila: Fastest typist of the school, 96 words a minute"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#39ff88')","Use the accent colour #39ff88","Accent rang #39ff88 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #0a0a14; color: #f4f4ff; font-family: system-ui, sans-serif; padding: 20mm; display: grid; align-content: space-between; }
  .no { font-size: 260pt; font-weight: 900; line-height: 0.8; color: #39ff88; }
  h1 { font-size: 40pt; margin: 0; }
  p { font-size: 16pt; max-width: 120mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div class="no">1</div>
  <h1>Kabir Sen</h1>
  <p>Fastest typist of the school, 96 words a minute</p>
</div>` } },
    { h: { en: 'Modern award: 3', hi: 'Modern award: 3' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Modern award.** Paper: 210 × 297mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`Bakery on Lake Road\`, \`Third place, best bread in the city\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Modern award.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`Bakery on Lake Road\`, \`Third place, best bread in the city\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Bakery on Lake Road\\")","This text is missing: Bakery on Lake Road","Ye text nahi mila: Bakery on Lake Road"],["js:has(\\"Third place, best bread in the city\\")","This text is missing: Third place, best bread in the city","Ye text nahi mila: Third place, best bread in the city"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#f0693c')","Use the accent colour #f0693c","Accent rang #f0693c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fff1e8; color: #5b2e20; font-family: system-ui, sans-serif; padding: 20mm; display: grid; align-content: space-between; }
  .no { font-size: 260pt; font-weight: 900; line-height: 0.8; color: #f0693c; }
  h1 { font-size: 40pt; margin: 0; }
  p { font-size: 16pt; max-width: 120mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div class="no">3</div>
  <h1>Bakery on Lake Road</h1>
  <p>Third place, best bread in the city</p>
</div>` } },
    { h: { en: 'Modern award: 10', hi: 'Modern award: 10' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Modern award.** Paper: 210 × 297mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`10\`, \`Leela Das\`, \`Ten years with us. Not one day late.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Modern award.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`10\`, \`Leela Das\`, \`Ten years with us. Not one day late.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"10\\")","This text is missing: 10","Ye text nahi mila: 10"],["js:has(\\"Leela Das\\")","This text is missing: Leela Das","Ye text nahi mila: Leela Das"],["js:has(\\"Ten years with us. Not one day late.\\")","This text is missing: Ten years with us. Not one day late.","Ye text nahi mila: Ten years with us. Not one day late."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #ffffff; color: #111111; font-family: system-ui, sans-serif; padding: 20mm; display: grid; align-content: space-between; }
  .no { font-size: 260pt; font-weight: 900; line-height: 0.8; color: #e1251b; }
  h1 { font-size: 40pt; margin: 0; }
  p { font-size: 16pt; max-width: 120mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div class="no">10</div>
  <h1>Leela Das</h1>
  <p>Ten years with us. Not one day late.</p>
</div>` } },
    { h: { en: 'Invoice: Studio Neem', hi: 'Invoice: Studio Neem' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Invoice.** Paper: 210 × 297mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Studio Neem\`, \`Invoice 2027-041\`, \`For: Lotus Books, Nashik\`, \`Work\`, \`Qty\`, \`Price\`, \`Sum\`, \`Logo\`, \`₹12,000\`, \`Pages\`, \`₹3,500\`, \`₹17,500\`, \`Total ₹29,500\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Invoice.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Studio Neem\`, \`Invoice 2027-041\`, \`For: Lotus Books, Nashik\`, \`Work\`, \`Qty\`, \`Price\`, \`Sum\`, \`Logo\`, \`₹12,000\`, \`Pages\`, \`₹3,500\`, \`₹17,500\`, \`Total ₹29,500\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Studio Neem\\")","This text is missing: Studio Neem","Ye text nahi mila: Studio Neem"],["js:has(\\"Invoice 2027-041\\")","This text is missing: Invoice 2027-041","Ye text nahi mila: Invoice 2027-041"],["js:has(\\"For: Lotus Books, Nashik\\")","This text is missing: For: Lotus Books, Nashik","Ye text nahi mila: For: Lotus Books, Nashik"],["js:has(\\"Work\\")","This text is missing: Work","Ye text nahi mila: Work"],["js:has(\\"Qty\\")","This text is missing: Qty","Ye text nahi mila: Qty"],["js:has(\\"Price\\")","This text is missing: Price","Ye text nahi mila: Price"],["js:has(\\"Sum\\")","This text is missing: Sum","Ye text nahi mila: Sum"],["js:has(\\"Logo\\")","This text is missing: Logo","Ye text nahi mila: Logo"],["js:has(\\"₹12,000\\")","This text is missing: ₹12,000","Ye text nahi mila: ₹12,000"],["js:has(\\"Pages\\")","This text is missing: Pages","Ye text nahi mila: Pages"],["js:has(\\"₹3,500\\")","This text is missing: ₹3,500","Ye text nahi mila: ₹3,500"],["js:has(\\"₹17,500\\")","This text is missing: ₹17,500","Ye text nahi mila: ₹17,500"],["js:has(\\"Total ₹29,500\\")","This text is missing: Total ₹29,500","Ye text nahi mila: Total ₹29,500"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; padding: 20mm; }
  header { display: flex; justify-content: space-between; align-items: end; border-bottom: 1mm solid #0f86b3; }
  h1 { margin: 0; font-size: 26pt; color: #0f86b3; }
  table { width: 100%; border-collapse: collapse; margin: 14mm 0; }
  th, td { padding: 4mm; text-align: left; border-bottom: 0.3mm solid #cfe7f2; }
  tr :not(:first-child) { text-align: right; }
  .sum { font-size: 20pt; text-align: right; background: #cfe7f2; padding: 5mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>Studio Neem</h1><p>Invoice 2027-041</p></header>
  <p>For: Lotus Books, Nashik</p>
  <table>
    <tr><th>Work</th><th>Qty</th><th>Price</th><th>Sum</th></tr>
    <tr><td>Logo</td><td>1</td><td>₹12,000</td><td>₹12,000</td></tr>
    <tr><td>Pages</td><td>5</td><td>₹3,500</td><td>₹17,500</td></tr>
  </table>
  <p class="sum">Total ₹29,500</p>
</div>` } },
    { h: { en: 'Invoice: Volt Repairs', hi: 'Invoice: Volt Repairs' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Invoice.** Paper: 210 × 297mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Volt Repairs\`, \`Invoice 118\`, \`For: Hotel Aruna\`, \`Work\`, \`Qty\`, \`Price\`, \`Sum\`, \`Lamp fixed\`, \`14\`, \`₹250\`, \`₹3,500\`, \`New cable, metres\`, \`60\`, \`₹45\`, \`₹2,700\`, \`Night work, hours\`, \`₹600\`, \`₹1,800\`, \`Total ₹8,000\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Invoice.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Volt Repairs\`, \`Invoice 118\`, \`For: Hotel Aruna\`, \`Work\`, \`Qty\`, \`Price\`, \`Sum\`, \`Lamp fixed\`, \`14\`, \`₹250\`, \`₹3,500\`, \`New cable, metres\`, \`60\`, \`₹45\`, \`₹2,700\`, \`Night work, hours\`, \`₹600\`, \`₹1,800\`, \`Total ₹8,000\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Volt Repairs\\")","This text is missing: Volt Repairs","Ye text nahi mila: Volt Repairs"],["js:has(\\"Invoice 118\\")","This text is missing: Invoice 118","Ye text nahi mila: Invoice 118"],["js:has(\\"For: Hotel Aruna\\")","This text is missing: For: Hotel Aruna","Ye text nahi mila: For: Hotel Aruna"],["js:has(\\"Work\\")","This text is missing: Work","Ye text nahi mila: Work"],["js:has(\\"Qty\\")","This text is missing: Qty","Ye text nahi mila: Qty"],["js:has(\\"Price\\")","This text is missing: Price","Ye text nahi mila: Price"],["js:has(\\"Sum\\")","This text is missing: Sum","Ye text nahi mila: Sum"],["js:has(\\"Lamp fixed\\")","This text is missing: Lamp fixed","Ye text nahi mila: Lamp fixed"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"₹250\\")","This text is missing: ₹250","Ye text nahi mila: ₹250"],["js:has(\\"₹3,500\\")","This text is missing: ₹3,500","Ye text nahi mila: ₹3,500"],["js:has(\\"New cable, metres\\")","This text is missing: New cable, metres","Ye text nahi mila: New cable, metres"],["js:has(\\"60\\")","This text is missing: 60","Ye text nahi mila: 60"],["js:has(\\"₹45\\")","This text is missing: ₹45","Ye text nahi mila: ₹45"],["js:has(\\"₹2,700\\")","This text is missing: ₹2,700","Ye text nahi mila: ₹2,700"],["js:has(\\"Night work, hours\\")","This text is missing: Night work, hours","Ye text nahi mila: Night work, hours"],["js:has(\\"₹600\\")","This text is missing: ₹600","Ye text nahi mila: ₹600"],["js:has(\\"₹1,800\\")","This text is missing: ₹1,800","Ye text nahi mila: ₹1,800"],["js:has(\\"Total ₹8,000\\")","This text is missing: Total ₹8,000","Ye text nahi mila: Total ₹8,000"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; padding: 20mm; }
  header { display: flex; justify-content: space-between; align-items: end; border-bottom: 1mm solid #466a86; }
  h1 { margin: 0; font-size: 26pt; color: #466a86; }
  table { width: 100%; border-collapse: collapse; margin: 14mm 0; }
  th, td { padding: 4mm; text-align: left; border-bottom: 0.3mm solid #dbe3ea; }
  tr :not(:first-child) { text-align: right; }
  .sum { font-size: 20pt; text-align: right; background: #dbe3ea; padding: 5mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>Volt Repairs</h1><p>Invoice 118</p></header>
  <p>For: Hotel Aruna</p>
  <table>
    <tr><th>Work</th><th>Qty</th><th>Price</th><th>Sum</th></tr>
    <tr><td>Lamp fixed</td><td>14</td><td>₹250</td><td>₹3,500</td></tr>
    <tr><td>New cable, metres</td><td>60</td><td>₹45</td><td>₹2,700</td></tr>
    <tr><td>Night work, hours</td><td>3</td><td>₹600</td><td>₹1,800</td></tr>
  </table>
  <p class="sum">Total ₹8,000</p>
</div>` } },
    { h: { en: 'Invoice: Green Balcony', hi: 'Invoice: Green Balcony' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Invoice.** Paper: 210 × 297mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Green Balcony\`, \`Invoice 77\`, \`For: Meera Pillai\`, \`Work\`, \`Qty\`, \`Price\`, \`Sum\`, \`Plants\`, \`18\`, \`₹220\`, \`₹3,960\`, \`Soil, bags\`, \`₹180\`, \`₹1,080\`, \`One day of work\`, \`₹1,500\`, \`Total ₹6,540\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Invoice.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Green Balcony\`, \`Invoice 77\`, \`For: Meera Pillai\`, \`Work\`, \`Qty\`, \`Price\`, \`Sum\`, \`Plants\`, \`18\`, \`₹220\`, \`₹3,960\`, \`Soil, bags\`, \`₹180\`, \`₹1,080\`, \`One day of work\`, \`₹1,500\`, \`Total ₹6,540\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Green Balcony\\")","This text is missing: Green Balcony","Ye text nahi mila: Green Balcony"],["js:has(\\"Invoice 77\\")","This text is missing: Invoice 77","Ye text nahi mila: Invoice 77"],["js:has(\\"For: Meera Pillai\\")","This text is missing: For: Meera Pillai","Ye text nahi mila: For: Meera Pillai"],["js:has(\\"Work\\")","This text is missing: Work","Ye text nahi mila: Work"],["js:has(\\"Qty\\")","This text is missing: Qty","Ye text nahi mila: Qty"],["js:has(\\"Price\\")","This text is missing: Price","Ye text nahi mila: Price"],["js:has(\\"Sum\\")","This text is missing: Sum","Ye text nahi mila: Sum"],["js:has(\\"Plants\\")","This text is missing: Plants","Ye text nahi mila: Plants"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],["js:has(\\"₹220\\")","This text is missing: ₹220","Ye text nahi mila: ₹220"],["js:has(\\"₹3,960\\")","This text is missing: ₹3,960","Ye text nahi mila: ₹3,960"],["js:has(\\"Soil, bags\\")","This text is missing: Soil, bags","Ye text nahi mila: Soil, bags"],["js:has(\\"₹180\\")","This text is missing: ₹180","Ye text nahi mila: ₹180"],["js:has(\\"₹1,080\\")","This text is missing: ₹1,080","Ye text nahi mila: ₹1,080"],["js:has(\\"One day of work\\")","This text is missing: One day of work","Ye text nahi mila: One day of work"],["js:has(\\"₹1,500\\")","This text is missing: ₹1,500","Ye text nahi mila: ₹1,500"],["js:has(\\"Total ₹6,540\\")","This text is missing: Total ₹6,540","Ye text nahi mila: Total ₹6,540"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: system-ui, sans-serif; padding: 20mm; }
  header { display: flex; justify-content: space-between; align-items: end; border-bottom: 1mm solid #3f7a4d; }
  h1 { margin: 0; font-size: 26pt; color: #3f7a4d; }
  table { width: 100%; border-collapse: collapse; margin: 14mm 0; }
  th, td { padding: 4mm; text-align: left; border-bottom: 0.3mm solid #dbe8d6; }
  tr :not(:first-child) { text-align: right; }
  .sum { font-size: 20pt; text-align: right; background: #dbe8d6; padding: 5mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>Green Balcony</h1><p>Invoice 77</p></header>
  <p>For: Meera Pillai</p>
  <table>
    <tr><th>Work</th><th>Qty</th><th>Price</th><th>Sum</th></tr>
    <tr><td>Plants</td><td>18</td><td>₹220</td><td>₹3,960</td></tr>
    <tr><td>Soil, bags</td><td>6</td><td>₹180</td><td>₹1,080</td></tr>
    <tr><td>One day of work</td><td>1</td><td>₹1,500</td><td>₹1,500</td></tr>
  </table>
  <p class="sum">Total ₹6,540</p>
</div>` } },
  ],
};
