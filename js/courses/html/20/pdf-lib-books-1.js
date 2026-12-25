export default {
  id: 'pdf-lib-books-1',
  title: { en: 'PDFs: Books, magazines, newspapers 1', hi: 'PDF: Kitaab, magazine, akhbaar 1' },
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
    { h: { en: 'Book cover: The Lighthouse Has a Cold', hi: 'Book cover: The Lighthouse Has a Cold' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Book cover.** Paper: 148 × 210mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`The Lighthouse Has a Cold\`, \`Nandini Rao\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Book cover.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`The Lighthouse Has a Cold\`, \`Nandini Rao\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"The Lighthouse Has a Cold\\")","This text is missing: The Lighthouse Has a Cold","Ye text nahi mila: The Lighthouse Has a Cold"],["js:has(\\"Nandini Rao\\")","This text is missing: Nandini Rao","Ye text nahi mila: Nandini Rao"],["js:SRC.includes('photos/sea.jpg')","Use the picture photos/sea.jpg","Picture photos/sea.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; font-family: Georgia, serif; padding: 14mm; display: grid; align-content: space-between; color: white; background: linear-gradient(#0f86b3, transparent 60%, #0b3954), url(photos/sea.jpg) center / cover; }
  h1 { font-size: 44pt; line-height: 1; margin: 0; }
  p { font-size: 16pt; margin: 0; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>The Lighthouse Has a Cold</h1>
  <p>Nandini Rao</p>
</div>` } },
    { h: { en: 'Book cover: Notes from a Quiet Forest', hi: 'Book cover: Notes from a Quiet Forest' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Book cover.** Paper: 148 × 210mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Notes from a Quiet Forest\`, \`Joy Mitra\`.
- Pictures: \`photos/larch.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Book cover.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Notes from a Quiet Forest\`, \`Joy Mitra\`.
- Pictures: \`photos/larch.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Notes from a Quiet Forest\\")","This text is missing: Notes from a Quiet Forest","Ye text nahi mila: Notes from a Quiet Forest"],["js:has(\\"Joy Mitra\\")","This text is missing: Joy Mitra","Ye text nahi mila: Joy Mitra"],["js:SRC.includes('photos/larch.jpg')","Use the picture photos/larch.jpg","Picture photos/larch.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; font-family: Georgia, serif; padding: 14mm; display: grid; align-content: space-between; color: white; background: linear-gradient(#3f7a4d, transparent 60%, #1e3a2b), url(photos/larch.jpg) center / cover; }
  h1 { font-size: 44pt; line-height: 1; margin: 0; }
  p { font-size: 16pt; margin: 0; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Notes from a Quiet Forest</h1>
  <p>Joy Mitra</p>
</div>` } },
    { h: { en: 'Book cover: Everybody Sleeps Except the Moon', hi: 'Book cover: Everybody Sleeps Except the Moon' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Book cover.** Paper: 148 × 210mm, no margin. Colours: ground \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, second \`#28224a\`.

- Text on it, in this order: \`Everybody Sleeps Except the Moon\`, \`Ira Sen\`.
- Pictures: \`photos/moon.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Book cover.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, doosra \`#28224a\`.

- Uspar text, isi kram mein: \`Everybody Sleeps Except the Moon\`, \`Ira Sen\`.
- Pictures: \`photos/moon.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Everybody Sleeps Except the Moon\\")","This text is missing: Everybody Sleeps Except the Moon","Ye text nahi mila: Everybody Sleeps Except the Moon"],["js:has(\\"Ira Sen\\")","This text is missing: Ira Sen","Ye text nahi mila: Ira Sen"],["js:SRC.includes('photos/moon.jpg')","Use the picture photos/moon.jpg","Picture photos/moon.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#ff9d5c')","Use the accent colour #ff9d5c","Accent rang #ff9d5c lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; font-family: Georgia, serif; padding: 14mm; display: grid; align-content: space-between; color: white; background: linear-gradient(#ff9d5c, transparent 60%, #15122b), url(photos/moon.jpg) center / cover; }
  h1 { font-size: 44pt; line-height: 1; margin: 0; }
  p { font-size: 16pt; margin: 0; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Everybody Sleeps Except the Moon</h1>
  <p>Ira Sen</p>
</div>` } },
    { h: { en: `Book cover: My Grandmother's Kitchen Lies`, hi: `Book cover: My Grandmother's Kitchen Lies` } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Book cover.** Paper: 148 × 210mm, no margin. Colours: ground \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, second \`#eddccf\`.

- Text on it, in this order: \`My Grandmother's Kitchen Lies\`, \`Zubin Irani\`.
- Pictures: \`photos/cookbook.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Book cover.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, doosra \`#eddccf\`.

- Uspar text, isi kram mein: \`My Grandmother's Kitchen Lies\`, \`Zubin Irani\`.
- Pictures: \`photos/cookbook.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"My Grandmother's Kitchen Lies\\")","This text is missing: My Grandmother's Kitchen Lies","Ye text nahi mila: My Grandmother's Kitchen Lies"],["js:has(\\"Zubin Irani\\")","This text is missing: Zubin Irani","Ye text nahi mila: Zubin Irani"],["js:SRC.includes('photos/cookbook.jpg')","Use the picture photos/cookbook.jpg","Picture photos/cookbook.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a4343a')","Use the accent colour #a4343a","Accent rang #a4343a lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; font-family: Georgia, serif; padding: 14mm; display: grid; align-content: space-between; color: white; background: linear-gradient(#a4343a, transparent 60%, #3b1f1b), url(photos/cookbook.jpg) center / cover; }
  h1 { font-size: 44pt; line-height: 1; margin: 0; }
  p { font-size: 16pt; margin: 0; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>My Grandmother's Kitchen Lies</h1>
  <p>Zubin Irani</p>
</div>` } },
    { h: { en: 'Book cover, only letters: How', hi: 'Sirf aksharon ka book cover: How' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Book cover, only letters.** Paper: 148 × 210mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`How\`, \`Not To\`, \`Hurry\`, \`Leela Das\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Sirf aksharon ka book cover.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`How\`, \`Not To\`, \`Hurry\`, \`Leela Das\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"How\\")","This text is missing: How","Ye text nahi mila: How"],["js:has(\\"Not To\\")","This text is missing: Not To","Ye text nahi mila: Not To"],["js:has(\\"Hurry\\")","This text is missing: Hurry","Ye text nahi mila: Hurry"],["js:has(\\"Leela Das\\")","This text is missing: Leela Das","Ye text nahi mila: Leela Das"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #ffffff; color: #111111; font-family: system-ui, sans-serif; padding: 10mm; position: relative; }
  h1 { margin: 0; font-size: 66pt; font-weight: 900; line-height: 0.88; letter-spacing: -0.05em; }
  h1 span { display: block; }
  h1 span:nth-child(2) { color: #e1251b; margin-left: 14mm; }
  p { position: absolute; left: 10mm; bottom: 10mm; font-size: 13pt; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1><span>How</span><span>Not To</span><span>Hurry</span></h1>
  <p>Leela Das</p>
</div>` } },
    { h: { en: 'Book cover, only letters: Zero', hi: 'Sirf aksharon ka book cover: Zero' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Book cover, only letters.** Paper: 148 × 210mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`Zero\`, \`Is A\`, \`Hero\`, \`Maths for the scared\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Sirf aksharon ka book cover.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`Zero\`, \`Is A\`, \`Hero\`, \`Maths for the scared\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Zero\\")","This text is missing: Zero","Ye text nahi mila: Zero"],["js:has(\\"Is A\\")","This text is missing: Is A","Ye text nahi mila: Is A"],["js:has(\\"Hero\\")","This text is missing: Hero","Ye text nahi mila: Hero"],["js:has(\\"Maths for the scared\\")","This text is missing: Maths for the scared","Ye text nahi mila: Maths for the scared"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: system-ui, sans-serif; padding: 10mm; position: relative; }
  h1 { margin: 0; font-size: 66pt; font-weight: 900; line-height: 0.88; letter-spacing: -0.05em; }
  h1 span { display: block; }
  h1 span:nth-child(2) { color: #c98f00; margin-left: 14mm; }
  p { position: absolute; left: 10mm; bottom: 10mm; font-size: 13pt; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1><span>Zero</span><span>Is A</span><span>Hero</span></h1>
  <p>Maths for the scared</p>
</div>` } },
    { h: { en: 'Book cover, only letters: Code', hi: 'Sirf aksharon ka book cover: Code' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Book cover, only letters.** Paper: 148 × 210mm, no margin. Colours: ground \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, second \`#1a1a2e\`.

- Text on it, in this order: \`Code\`, \`After\`, \`Dark\`, \`Zoya Ali\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Sirf aksharon ka book cover.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, doosra \`#1a1a2e\`.

- Uspar text, isi kram mein: \`Code\`, \`After\`, \`Dark\`, \`Zoya Ali\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Code\\")","This text is missing: Code","Ye text nahi mila: Code"],["js:has(\\"After\\")","This text is missing: After","Ye text nahi mila: After"],["js:has(\\"Dark\\")","This text is missing: Dark","Ye text nahi mila: Dark"],["js:has(\\"Zoya Ali\\")","This text is missing: Zoya Ali","Ye text nahi mila: Zoya Ali"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#39ff88')","Use the accent colour #39ff88","Accent rang #39ff88 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #0a0a14; color: #f4f4ff; font-family: system-ui, sans-serif; padding: 10mm; position: relative; }
  h1 { margin: 0; font-size: 66pt; font-weight: 900; line-height: 0.88; letter-spacing: -0.05em; }
  h1 span { display: block; }
  h1 span:nth-child(2) { color: #39ff88; margin-left: 14mm; }
  p { position: absolute; left: 10mm; bottom: 10mm; font-size: 13pt; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1><span>Code</span><span>After</span><span>Dark</span></h1>
  <p>Zoya Ali</p>
</div>` } },
    { h: { en: 'First page of a chapter: One', hi: 'Chapter ka pehla page: One' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**First page of a chapter.** Paper: 148 × 210mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`One\`, \`The lift stops\`, \`It was not the first time that the lift stopped between two floors, but it was the first time that it said sorry. Mr. Basu looked at the small brass grille and answered, because he had been brought up well.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Chapter ka pehla page.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`One\`, \`The lift stops\`, \`It was not the first time that the lift stopped between two floors, but it was the first time that it said sorry. Mr. Basu looked at the small brass grille and answered, because he had been brought up well.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"One\\")","This text is missing: One","Ye text nahi mila: One"],["js:has(\\"The lift stops\\")","This text is missing: The lift stops","Ye text nahi mila: The lift stops"],["js:has(\\"It was not the first time that the lift stopped between two floors, but it was the first time that it said sorry. Mr. Basu looked at the small brass grille and answered, because he had been brought up well.\\")","This text is missing: It was not the first time that the lift stopped between two floors, but it was the first time that it said sorry. Mr. Basu looked at the small brass grille and answered, because he had been brought up well.","Ye text nahi mila: It was not the first time that the lift stopped between two floors, but it was the first time that it said sorry. Mr. Basu looked at the small brass grille and answered, because he had been brought up well."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: Georgia, serif; padding: 24mm 18mm; line-height: 1.6; font-size: 11pt; }
  .no { font-size: 60pt; line-height: 1; margin: 0; color: #a07a2c; }
  h1 { font-size: 22pt; font-weight: 400; margin: 0 0 24mm; }
  .text { text-align: justify; hyphens: auto; }
  .text::first-letter { float: left; font-size: 46pt; line-height: 0.8; padding-right: 2mm; color: #a07a2c; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <p class="no">One</p>
  <h1>The lift stops</h1>
  <p class="text">It was not the first time that the lift stopped between two floors, but it was the first time that it said sorry. Mr. Basu looked at the small brass grille and answered, because he had been brought up well.</p>
</div>` } },
    { h: { en: 'First page of a chapter: Seven', hi: 'Chapter ka pehla page: Seven' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**First page of a chapter.** Paper: 148 × 210mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Seven\`, \`A letter without a stamp\`, \`Somebody had pushed it under the door while the house was asleep. The paper was blue, the writing leaned to the left, and it smelled of the sea, which was four hundred kilometres away.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Chapter ka pehla page.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Seven\`, \`A letter without a stamp\`, \`Somebody had pushed it under the door while the house was asleep. The paper was blue, the writing leaned to the left, and it smelled of the sea, which was four hundred kilometres away.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Seven\\")","This text is missing: Seven","Ye text nahi mila: Seven"],["js:has(\\"A letter without a stamp\\")","This text is missing: A letter without a stamp","Ye text nahi mila: A letter without a stamp"],["js:has(\\"Somebody had pushed it under the door while the house was asleep. The paper was blue, the writing leaned to the left, and it smelled of the sea, which was four hundred kilometres away.\\")","This text is missing: Somebody had pushed it under the door while the house was asleep. The paper was blue, the writing leaned to the left, and it smelled of the sea, which was four hundred kilometres away.","Ye text nahi mila: Somebody had pushed it under the door while the house was asleep. The paper was blue, the writing leaned to the left, and it smelled of the sea, which was four hundred kilometres away."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: Georgia, serif; padding: 24mm 18mm; line-height: 1.6; font-size: 11pt; }
  .no { font-size: 60pt; line-height: 1; margin: 0; color: #466a86; }
  h1 { font-size: 22pt; font-weight: 400; margin: 0 0 24mm; }
  .text { text-align: justify; hyphens: auto; }
  .text::first-letter { float: left; font-size: 46pt; line-height: 0.8; padding-right: 2mm; color: #466a86; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <p class="no">Seven</p>
  <h1>A letter without a stamp</h1>
  <p class="text">Somebody had pushed it under the door while the house was asleep. The paper was blue, the writing leaned to the left, and it smelled of the sea, which was four hundred kilometres away.</p>
</div>` } },
  ],
};
