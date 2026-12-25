export default {
  id: 'pdf-lib-posters-3',
  title: { en: 'PDFs: Posters and flyers 3', hi: 'PDF: Poster aur flyer 3' },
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
    { h: { en: 'Poster with a sentence: Boil the water first.', hi: 'Ek vaakya ka poster: Boil the water first.' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Poster with a sentence.** Paper: 297 × 420mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`Boil the water first.\`, \`every grandmother\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Ek vaakya ka poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`Boil the water first.\`, \`every grandmother\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Boil the water first.\\")","This text is missing: Boil the water first.","Ye text nahi mila: Boil the water first."],["js:has(\\"every grandmother\\")","This text is missing: every grandmother","Ye text nahi mila: every grandmother"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: Georgia, serif; padding: 26mm; display: grid; align-content: center; position: relative; }
  p { font-size: 74pt; line-height: 1.02; margin: 0; text-wrap: balance; }
  .sheet::before { content: "\\201C"; position: absolute; left: 20mm; top: 6mm; font-size: 240pt; line-height: 1; color: #a07a2c; }
  footer { margin-top: 14mm; font-size: 20pt; color: #a07a2c; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <p>Boil the water first.</p>
  <footer>every grandmother</footer>
</div>` } },
    { h: { en: 'Poster with a sentence: It works on my machine.', hi: 'Ek vaakya ka poster: It works on my machine.' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Poster with a sentence.** Paper: 297 × 420mm, no margin. Colours: ground \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, second \`#1a1a2e\`.

- Text on it, in this order: \`It works on my machine.\`, \`every developer\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Ek vaakya ka poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, doosra \`#1a1a2e\`.

- Uspar text, isi kram mein: \`It works on my machine.\`, \`every developer\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"It works on my machine.\\")","This text is missing: It works on my machine.","Ye text nahi mila: It works on my machine."],["js:has(\\"every developer\\")","This text is missing: every developer","Ye text nahi mila: every developer"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#39ff88')","Use the accent colour #39ff88","Accent rang #39ff88 lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; background: #0a0a14; color: #f4f4ff; font-family: Georgia, serif; padding: 26mm; display: grid; align-content: center; position: relative; }
  p { font-size: 74pt; line-height: 1.02; margin: 0; text-wrap: balance; }
  .sheet::before { content: "\\201C"; position: absolute; left: 20mm; top: 6mm; font-size: 240pt; line-height: 1; color: #39ff88; }
  footer { margin-top: 14mm; font-size: 20pt; color: #39ff88; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <p>It works on my machine.</p>
  <footer>every developer</footer>
</div>` } },
    { h: { en: 'Poster with a sentence: Plant the tree you will not sit under.', hi: 'Ek vaakya ka poster: Plant the tree you will not sit under.' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Poster with a sentence.** Paper: 297 × 420mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Plant the tree you will not sit under.\`, \`an old saying\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Ek vaakya ka poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Plant the tree you will not sit under.\`, \`an old saying\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Plant the tree you will not sit under.\\")","This text is missing: Plant the tree you will not sit under.","Ye text nahi mila: Plant the tree you will not sit under."],["js:has(\\"an old saying\\")","This text is missing: an old saying","Ye text nahi mila: an old saying"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: Georgia, serif; padding: 26mm; display: grid; align-content: center; position: relative; }
  p { font-size: 74pt; line-height: 1.02; margin: 0; text-wrap: balance; }
  .sheet::before { content: "\\201C"; position: absolute; left: 20mm; top: 6mm; font-size: 240pt; line-height: 1; color: #3f7a4d; }
  footer { margin-top: 14mm; font-size: 20pt; color: #3f7a4d; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <p>Plant the tree you will not sit under.</p>
  <footer>an old saying</footer>
</div>` } },
    { h: { en: 'Poster with a sentence: One more page is a lie.', hi: 'Ek vaakya ka poster: One more page is a lie.' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Poster with a sentence.** Paper: 297 × 420mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`One more page is a lie.\`, \`every reader\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Ek vaakya ka poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`One more page is a lie.\`, \`every reader\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"One more page is a lie.\\")","This text is missing: One more page is a lie.","Ye text nahi mila: One more page is a lie."],["js:has(\\"every reader\\")","This text is missing: every reader","Ye text nahi mila: every reader"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; background: #fff0f3; color: #5a1230; font-family: Georgia, serif; padding: 26mm; display: grid; align-content: center; position: relative; }
  p { font-size: 74pt; line-height: 1.02; margin: 0; text-wrap: balance; }
  .sheet::before { content: "\\201C"; position: absolute; left: 20mm; top: 6mm; font-size: 240pt; line-height: 1; color: #d6336c; }
  footer { margin-top: 14mm; font-size: 20pt; color: #d6336c; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <p>One more page is a lie.</p>
  <footer>every reader</footer>
</div>` } },
  ],
};
