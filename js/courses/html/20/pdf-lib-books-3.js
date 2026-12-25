export default {
  id: 'pdf-lib-books-3',
  title: { en: 'PDFs: Books, magazines, newspapers 3', hi: 'PDF: Kitaab, magazine, akhbaar 3' },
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
    { h: { en: 'Music album cover: NEON RAGA', hi: 'Album cover: NEON RAGA' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Music album cover.** Paper: 120 × 120mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`Songs for lifts\`, \`NEON RAGA\`.
- Pictures: \`photos/guitar.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Album cover.** Kaagaz: 120 × 120mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`Songs for lifts\`, \`NEON RAGA\`.
- Pictures: \`photos/guitar.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Songs for lifts\\")","This text is missing: Songs for lifts","Ye text nahi mila: Songs for lifts"],["js:has(\\"NEON RAGA\\")","This text is missing: NEON RAGA","Ye text nahi mila: NEON RAGA"],["js:SRC.includes('photos/guitar.jpg')","Use the picture photos/guitar.jpg","Picture photos/guitar.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*120mm\\\\s+120mm/","@page needs size: 120mm 120mm","@page ko size: 120mm 120mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 120mm 120mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 120mm; height: 119.8mm; overflow: hidden; font-family: system-ui, sans-serif; padding: 8mm; display: grid; align-content: space-between; background: url(photos/guitar.jpg) center / cover, #d6336c; background-blend-mode: luminosity; color: white; }
  h1 { font-size: 34pt; line-height: 0.9; font-weight: 900; margin: 0; }
  p { margin: 0; font-size: 12pt; letter-spacing: 0.2em; }
  @media screen { body { zoom: 0.66; } }
</style>
<div class="sheet">
  <h1>Songs for lifts</h1>
  <p>NEON RAGA</p>
</div>` } },
    { h: { en: 'Music album cover: LIGHTHOUSE NINE', hi: 'Album cover: LIGHTHOUSE NINE' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Music album cover.** Paper: 120 × 120mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Salt\`, \`LIGHTHOUSE NINE\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Album cover.** Kaagaz: 120 × 120mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Salt\`, \`LIGHTHOUSE NINE\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Salt\\")","This text is missing: Salt","Ye text nahi mila: Salt"],["js:has(\\"LIGHTHOUSE NINE\\")","This text is missing: LIGHTHOUSE NINE","Ye text nahi mila: LIGHTHOUSE NINE"],["js:SRC.includes('photos/sea.jpg')","Use the picture photos/sea.jpg","Picture photos/sea.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*120mm\\\\s+120mm/","@page needs size: 120mm 120mm","@page ko size: 120mm 120mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 120mm 120mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 120mm; height: 119.8mm; overflow: hidden; font-family: system-ui, sans-serif; padding: 8mm; display: grid; align-content: space-between; background: url(photos/sea.jpg) center / cover, #0f86b3; background-blend-mode: luminosity; color: white; }
  h1 { font-size: 34pt; line-height: 0.9; font-weight: 900; margin: 0; }
  p { margin: 0; font-size: 12pt; letter-spacing: 0.2em; }
  @media screen { body { zoom: 0.66; } }
</style>
<div class="sheet">
  <h1>Salt</h1>
  <p>LIGHTHOUSE NINE</p>
</div>` } },
    { h: { en: 'Music album cover: THE SLOW TRAINS', hi: 'Album cover: THE SLOW TRAINS' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Music album cover.** Paper: 120 × 120mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Late again\`, \`THE SLOW TRAINS\`.
- Pictures: \`photos/larch.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Album cover.** Kaagaz: 120 × 120mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Late again\`, \`THE SLOW TRAINS\`.
- Pictures: \`photos/larch.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Late again\\")","This text is missing: Late again","Ye text nahi mila: Late again"],["js:has(\\"THE SLOW TRAINS\\")","This text is missing: THE SLOW TRAINS","Ye text nahi mila: THE SLOW TRAINS"],["js:SRC.includes('photos/larch.jpg')","Use the picture photos/larch.jpg","Picture photos/larch.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*120mm\\\\s+120mm/","@page needs size: 120mm 120mm","@page ko size: 120mm 120mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 120mm 120mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 120mm; height: 119.8mm; overflow: hidden; font-family: system-ui, sans-serif; padding: 8mm; display: grid; align-content: space-between; background: url(photos/larch.jpg) center / cover, #3f7a4d; background-blend-mode: luminosity; color: white; }
  h1 { font-size: 34pt; line-height: 0.9; font-weight: 900; margin: 0; }
  p { margin: 0; font-size: 12pt; letter-spacing: 0.2em; }
  @media screen { body { zoom: 0.66; } }
</style>
<div class="sheet">
  <h1>Late again</h1>
  <p>THE SLOW TRAINS</p>
</div>` } },
    { h: { en: 'Music album cover: MIDNIGHT MANGO', hi: 'Album cover: MIDNIGHT MANGO' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Music album cover.** Paper: 120 × 120mm, no margin. Colours: ground \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, second \`#efd9ea\`.

- Text on it, in this order: \`Juice\`, \`MIDNIGHT MANGO\`.
- Pictures: \`photos/shapes.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Album cover.** Kaagaz: 120 × 120mm, margin nahi. Rang: zameen \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, doosra \`#efd9ea\`.

- Uspar text, isi kram mein: \`Juice\`, \`MIDNIGHT MANGO\`.
- Pictures: \`photos/shapes.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Juice\\")","This text is missing: Juice","Ye text nahi mila: Juice"],["js:has(\\"MIDNIGHT MANGO\\")","This text is missing: MIDNIGHT MANGO","Ye text nahi mila: MIDNIGHT MANGO"],["js:SRC.includes('photos/shapes.jpg')","Use the picture photos/shapes.jpg","Picture photos/shapes.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*120mm\\\\s+120mm/","@page needs size: 120mm 120mm","@page ko size: 120mm 120mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b5338a')","Use the accent colour #b5338a","Accent rang #b5338a lagao"]]);`, solution: `<style>
  @page { size: 120mm 120mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 120mm; height: 119.8mm; overflow: hidden; font-family: system-ui, sans-serif; padding: 8mm; display: grid; align-content: space-between; background: url(photos/shapes.jpg) center / cover, #b5338a; background-blend-mode: luminosity; color: white; }
  h1 { font-size: 34pt; line-height: 0.9; font-weight: 900; margin: 0; }
  p { margin: 0; font-size: 12pt; letter-spacing: 0.2em; }
  @media screen { body { zoom: 0.66; } }
</style>
<div class="sheet">
  <h1>Juice</h1>
  <p>MIDNIGHT MANGO</p>
</div>` } },
  ],
};
