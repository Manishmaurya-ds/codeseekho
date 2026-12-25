export default {
  id: 'pdf-lib-books-2',
  title: { en: 'PDFs: Books, magazines, newspapers 2', hi: 'PDF: Kitaab, magazine, akhbaar 2' },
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
    { h: { en: 'Bookmarks: Only one more page', hi: 'Bookmarks: Only one more page' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Bookmarks.** Paper: 210 × 170mm, no margin. Colours: ground \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, second \`#efd9ea\`.

- Text on it, in this order: \`Only one more page\`, \`You fell asleep here\`, \`Tea first, then chapter nine\`, \`Do not fold my ears\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Bookmarks.** Kaagaz: 210 × 170mm, margin nahi. Rang: zameen \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, doosra \`#efd9ea\`.

- Uspar text, isi kram mein: \`Only one more page\`, \`You fell asleep here\`, \`Tea first, then chapter nine\`, \`Do not fold my ears\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Only one more page\\")","This text is missing: Only one more page","Ye text nahi mila: Only one more page"],["js:has(\\"You fell asleep here\\")","This text is missing: You fell asleep here","Ye text nahi mila: You fell asleep here"],["js:has(\\"Tea first, then chapter nine\\")","This text is missing: Tea first, then chapter nine","Ye text nahi mila: Tea first, then chapter nine"],["js:has(\\"Do not fold my ears\\")","This text is missing: Do not fold my ears","Ye text nahi mila: Do not fold my ears"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+170mm/","@page needs size: 210mm 170mm","@page ko size: 210mm 170mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b5338a')","Use the accent colour #b5338a","Accent rang #b5338a lagao"]]);`, solution: `<style>
  @page { size: 210mm 170mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 169.8mm; overflow: hidden; background: #f9f1f8; color: #4a1942; font-family: Georgia, serif; display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; padding: 8mm; }
  .sheet div { padding: 8mm 5mm; background: linear-gradient(#b5338a, #4a1942); color: white; border-radius: 3mm; display: grid; align-content: end; }
  p { font-size: 16pt; line-height: 1.2; margin: 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><p>Only one more page</p></div>
  <div><p>You fell asleep here</p></div>
  <div><p>Tea first, then chapter nine</p></div>
  <div><p>Do not fold my ears</p></div>
</div>` } },
    { h: { en: 'Bookmarks: Wait. Who was that again?', hi: 'Bookmarks: Wait. Who was that again?' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Bookmarks.** Paper: 210 × 170mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Wait. Who was that again?\`, \`It gets better soon\`, \`I was here\`, \`The butler looks nervous\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Bookmarks.** Kaagaz: 210 × 170mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Wait. Who was that again?\`, \`It gets better soon\`, \`I was here\`, \`The butler looks nervous\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Wait. Who was that again?\\")","This text is missing: Wait. Who was that again?","Ye text nahi mila: Wait. Who was that again?"],["js:has(\\"It gets better soon\\")","This text is missing: It gets better soon","Ye text nahi mila: It gets better soon"],["js:has(\\"I was here\\")","This text is missing: I was here","Ye text nahi mila: I was here"],["js:has(\\"The butler looks nervous\\")","This text is missing: The butler looks nervous","Ye text nahi mila: The butler looks nervous"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+170mm/","@page needs size: 210mm 170mm","@page ko size: 210mm 170mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 170mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 169.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: Georgia, serif; display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; padding: 8mm; }
  .sheet div { padding: 8mm 5mm; background: linear-gradient(#0f86b3, #0b3954); color: white; border-radius: 3mm; display: grid; align-content: end; }
  p { font-size: 16pt; line-height: 1.2; margin: 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><p>Wait. Who was that again?</p></div>
  <div><p>It gets better soon</p></div>
  <div><p>I was here</p></div>
  <div><p>The butler looks nervous</p></div>
</div>` } },
    { h: { en: 'Magazine cover: Slow', hi: 'Magazine cover: Slow' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Magazine cover.** Paper: 210 × 280mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`Slow\`, \`The village that switched off its phones\`, \`Bread that takes three days\`, \`Letters to a stranger\`, \`Why trains are better\`, \`No. 14\`.
- Pictures: \`photos/hills-fog.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Magazine cover.** Kaagaz: 210 × 280mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`Slow\`, \`The village that switched off its phones\`, \`Bread that takes three days\`, \`Letters to a stranger\`, \`Why trains are better\`, \`No. 14\`.
- Pictures: \`photos/hills-fog.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Slow\\")","This text is missing: Slow","Ye text nahi mila: Slow"],["js:has(\\"The village that switched off its phones\\")","This text is missing: The village that switched off its phones","Ye text nahi mila: The village that switched off its phones"],["js:has(\\"Bread that takes three days\\")","This text is missing: Bread that takes three days","Ye text nahi mila: Bread that takes three days"],["js:has(\\"Letters to a stranger\\")","This text is missing: Letters to a stranger","Ye text nahi mila: Letters to a stranger"],["js:has(\\"Why trains are better\\")","This text is missing: Why trains are better","Ye text nahi mila: Why trains are better"],["js:has(\\"No. 14\\")","This text is missing: No. 14","Ye text nahi mila: No. 14"],["js:SRC.includes('photos/hills-fog.jpg')","Use the picture photos/hills-fog.jpg","Picture photos/hills-fog.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+280mm/","@page needs size: 210mm 280mm","@page ko size: 210mm 280mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#f0693c')","Use the accent colour #f0693c","Accent rang #f0693c lagao"]]);`, solution: `<style>
  @page { size: 210mm 280mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 279.8mm; overflow: hidden; font-family: Georgia, serif; position: relative; color: white; padding: 8mm 12mm; background: linear-gradient(rgb(0 0 0 / 10%), rgb(0 0 0 / 60%)), url(photos/hills-fog.jpg) center / cover; }
  header { font-size: 78pt; line-height: 1; text-align: center; }
  h1 { position: absolute; left: 12mm; bottom: 54mm; width: 130mm; font-size: 40pt; line-height: 1; margin: 0; }
  ul { position: absolute; left: 12mm; bottom: 12mm; list-style: none; padding: 0; margin: 0; font-size: 13pt; }
  footer { position: absolute; right: 12mm; bottom: 12mm; background: #f0693c; padding: 2mm 4mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header>Slow</header>
  <h1>The village that switched off its phones</h1>
  <ul>
    <li>Bread that takes three days</li>
    <li>Letters to a stranger</li>
    <li>Why trains are better</li>
  </ul>
  <footer>No. 14</footer>
</div>` } },
    { h: { en: 'Magazine cover: Object', hi: 'Magazine cover: Object' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Magazine cover.** Paper: 210 × 280mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`Object\`, \`A watch for eighty years\`, \`Tables without screws\`, \`The cup you drop\`, \`Colour is not a crime\`, \`No. 3\`.
- Pictures: \`photos/watch.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Magazine cover.** Kaagaz: 210 × 280mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`Object\`, \`A watch for eighty years\`, \`Tables without screws\`, \`The cup you drop\`, \`Colour is not a crime\`, \`No. 3\`.
- Pictures: \`photos/watch.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Object\\")","This text is missing: Object","Ye text nahi mila: Object"],["js:has(\\"A watch for eighty years\\")","This text is missing: A watch for eighty years","Ye text nahi mila: A watch for eighty years"],["js:has(\\"Tables without screws\\")","This text is missing: Tables without screws","Ye text nahi mila: Tables without screws"],["js:has(\\"The cup you drop\\")","This text is missing: The cup you drop","Ye text nahi mila: The cup you drop"],["js:has(\\"Colour is not a crime\\")","This text is missing: Colour is not a crime","Ye text nahi mila: Colour is not a crime"],["js:has(\\"No. 3\\")","This text is missing: No. 3","Ye text nahi mila: No. 3"],["js:SRC.includes('photos/watch.jpg')","Use the picture photos/watch.jpg","Picture photos/watch.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+280mm/","@page needs size: 210mm 280mm","@page ko size: 210mm 280mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 210mm 280mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 279.8mm; overflow: hidden; font-family: Georgia, serif; position: relative; color: white; padding: 8mm 12mm; background: linear-gradient(rgb(0 0 0 / 10%), rgb(0 0 0 / 60%)), url(photos/watch.jpg) center / cover; }
  header { font-size: 78pt; line-height: 1; text-align: center; }
  h1 { position: absolute; left: 12mm; bottom: 54mm; width: 130mm; font-size: 40pt; line-height: 1; margin: 0; }
  ul { position: absolute; left: 12mm; bottom: 12mm; list-style: none; padding: 0; margin: 0; font-size: 13pt; }
  footer { position: absolute; right: 12mm; bottom: 12mm; background: #e1251b; padding: 2mm 4mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header>Object</header>
  <h1>A watch for eighty years</h1>
  <ul>
    <li>Tables without screws</li>
    <li>The cup you drop</li>
    <li>Colour is not a crime</li>
  </ul>
  <footer>No. 3</footer>
</div>` } },
    { h: { en: 'Magazine cover: Orbit', hi: 'Magazine cover: Orbit' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Magazine cover.** Paper: 210 × 280mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Orbit\`, \`Who cleans the space station?\`, \`Dinner without gravity\`, \`A telescope on your roof\`, \`No. 61\`.
- Pictures: \`photos/spacewalk.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Magazine cover.** Kaagaz: 210 × 280mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Orbit\`, \`Who cleans the space station?\`, \`Dinner without gravity\`, \`A telescope on your roof\`, \`No. 61\`.
- Pictures: \`photos/spacewalk.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Orbit\\")","This text is missing: Orbit","Ye text nahi mila: Orbit"],["js:has(\\"Who cleans the space station?\\")","This text is missing: Who cleans the space station?","Ye text nahi mila: Who cleans the space station?"],["js:has(\\"Dinner without gravity\\")","This text is missing: Dinner without gravity","Ye text nahi mila: Dinner without gravity"],["js:has(\\"A telescope on your roof\\")","This text is missing: A telescope on your roof","Ye text nahi mila: A telescope on your roof"],["js:has(\\"No. 61\\")","This text is missing: No. 61","Ye text nahi mila: No. 61"],["js:SRC.includes('photos/spacewalk.jpg')","Use the picture photos/spacewalk.jpg","Picture photos/spacewalk.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+280mm/","@page needs size: 210mm 280mm","@page ko size: 210mm 280mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 280mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 279.8mm; overflow: hidden; font-family: Georgia, serif; position: relative; color: white; padding: 8mm 12mm; background: linear-gradient(rgb(0 0 0 / 10%), rgb(0 0 0 / 60%)), url(photos/spacewalk.jpg) center / cover; }
  header { font-size: 78pt; line-height: 1; text-align: center; }
  h1 { position: absolute; left: 12mm; bottom: 54mm; width: 130mm; font-size: 40pt; line-height: 1; margin: 0; }
  ul { position: absolute; left: 12mm; bottom: 12mm; list-style: none; padding: 0; margin: 0; font-size: 13pt; }
  footer { position: absolute; right: 12mm; bottom: 12mm; background: #0f86b3; padding: 2mm 4mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header>Orbit</header>
  <h1>Who cleans the space station?</h1>
  <ul>
    <li>Dinner without gravity</li>
    <li>A telescope on your roof</li>
  </ul>
  <footer>No. 61</footer>
</div>` } },
    { h: { en: 'Newspaper page: The Morning Kite', hi: 'Akhbaar ka page: The Morning Kite' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Newspaper page.** Paper: 297 × 420mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`The Morning Kite\`, \`Sunday, 7 February 2027, five rupees\`, \`Rain at last\`, \`The first drops fell at four in the afternoon, and the whole street came out to look at them. Children stood with open mouths. Shopkeepers forgot their shops.\`, \`By evening the lake had its voice back. Frogs that nobody had seen for two years began a concert without asking for a permit.\`, \`The mayor promised new drains. The frogs promised nothing.\`, \`Tomorrow: more rain, and a football match in the mud.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Akhbaar ka page.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`The Morning Kite\`, \`Sunday, 7 February 2027, five rupees\`, \`Rain at last\`, \`The first drops fell at four in the afternoon, and the whole street came out to look at them. Children stood with open mouths. Shopkeepers forgot their shops.\`, \`By evening the lake had its voice back. Frogs that nobody had seen for two years began a concert without asking for a permit.\`, \`The mayor promised new drains. The frogs promised nothing.\`, \`Tomorrow: more rain, and a football match in the mud.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"The Morning Kite\\")","This text is missing: The Morning Kite","Ye text nahi mila: The Morning Kite"],["js:has(\\"Sunday, 7 February 2027, five rupees\\")","This text is missing: Sunday, 7 February 2027, five rupees","Ye text nahi mila: Sunday, 7 February 2027, five rupees"],["js:has(\\"Rain at last\\")","This text is missing: Rain at last","Ye text nahi mila: Rain at last"],["js:has(\\"The first drops fell at four in the afternoon, and the whole street came out to look at them. Children stood with open mouths. Shopkeepers forgot their shops.\\")","This text is missing: The first drops fell at four in the afternoon, and the whole street came out to look at them. Children stood with open mouths. Shopkeepers forgot their shops.","Ye text nahi mila: The first drops fell at four in the afternoon, and the whole street came out to look at them. Children stood with open mouths. Shopkeepers forgot their shops."],["js:has(\\"By evening the lake had its voice back. Frogs that nobody had seen for two years began a concert without asking for a permit.\\")","This text is missing: By evening the lake had its voice back. Frogs that nobody had seen for two years began a concert without asking for a permit.","Ye text nahi mila: By evening the lake had its voice back. Frogs that nobody had seen for two years began a concert without asking for a permit."],["js:has(\\"The mayor promised new drains. The frogs promised nothing.\\")","This text is missing: The mayor promised new drains. The frogs promised nothing.","Ye text nahi mila: The mayor promised new drains. The frogs promised nothing."],["js:has(\\"Tomorrow: more rain, and a football match in the mud.\\")","This text is missing: Tomorrow: more rain, and a football match in the mud.","Ye text nahi mila: Tomorrow: more rain, and a football match in the mud."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: Georgia, serif; padding: 16mm; line-height: 1.5; }
  header { text-align: center; border-bottom: 1.4mm double #2b2620; }
  h1 { font-size: 80pt; line-height: 1; margin: 0; font-weight: 400; }
  h2 { font-size: 60pt; line-height: 1; margin: 10mm 0; }
  .text { columns: 3; column-gap: 10mm; column-rule: 0.3mm solid #a07a2c; text-align: justify; hyphens: auto; font-size: 21pt; }
  .text p { margin: 0 0 3mm; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <header><h1>The Morning Kite</h1><p>Sunday, 7 February 2027, five rupees</p></header>
  <h2>Rain at last</h2>
  <div class="text">
    <p>The first drops fell at four in the afternoon, and the whole street came out to look at them. Children stood with open mouths. Shopkeepers forgot their shops.</p>
    <p>By evening the lake had its voice back. Frogs that nobody had seen for two years began a concert without asking for a permit.</p>
    <p>The mayor promised new drains. The frogs promised nothing.</p>
    <p>Tomorrow: more rain, and a football match in the mud.</p>
  </div>
</div>` } },
    { h: { en: 'Newspaper page: School Times', hi: 'Akhbaar ka page: School Times' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Newspaper page.** Paper: 297 × 420mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`School Times\`, \`Class 9, printed in room 12\`, \`Lift says sorry\`, \`Our lift stopped again on Tuesday. This time it had a teacher inside, and he had a maths test with him. We waited politely.\`, \`The canteen has a new soup. Eleven of us have tried it. Ten say it is green.\`, \`Lost: one blue shoe. Found: two red ones.\`, \`The chess club needs a bishop.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Akhbaar ka page.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`School Times\`, \`Class 9, printed in room 12\`, \`Lift says sorry\`, \`Our lift stopped again on Tuesday. This time it had a teacher inside, and he had a maths test with him. We waited politely.\`, \`The canteen has a new soup. Eleven of us have tried it. Ten say it is green.\`, \`Lost: one blue shoe. Found: two red ones.\`, \`The chess club needs a bishop.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"School Times\\")","This text is missing: School Times","Ye text nahi mila: School Times"],["js:has(\\"Class 9, printed in room 12\\")","This text is missing: Class 9, printed in room 12","Ye text nahi mila: Class 9, printed in room 12"],["js:has(\\"Lift says sorry\\")","This text is missing: Lift says sorry","Ye text nahi mila: Lift says sorry"],["js:has(\\"Our lift stopped again on Tuesday. This time it had a teacher inside, and he had a maths test with him. We waited politely.\\")","This text is missing: Our lift stopped again on Tuesday. This time it had a teacher inside, and he had a maths test with him. We waited politely.","Ye text nahi mila: Our lift stopped again on Tuesday. This time it had a teacher inside, and he had a maths test with him. We waited politely."],["js:has(\\"The canteen has a new soup. Eleven of us have tried it. Ten say it is green.\\")","This text is missing: The canteen has a new soup. Eleven of us have tried it. Ten say it is green.","Ye text nahi mila: The canteen has a new soup. Eleven of us have tried it. Ten say it is green."],["js:has(\\"Lost: one blue shoe. Found: two red ones.\\")","This text is missing: Lost: one blue shoe. Found: two red ones.","Ye text nahi mila: Lost: one blue shoe. Found: two red ones."],["js:has(\\"The chess club needs a bishop.\\")","This text is missing: The chess club needs a bishop.","Ye text nahi mila: The chess club needs a bishop."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; background: #ffffff; color: #111111; font-family: Georgia, serif; padding: 16mm; line-height: 1.5; }
  header { text-align: center; border-bottom: 1.4mm double #111111; }
  h1 { font-size: 80pt; line-height: 1; margin: 0; font-weight: 400; }
  h2 { font-size: 60pt; line-height: 1; margin: 10mm 0; }
  .text { columns: 3; column-gap: 10mm; column-rule: 0.3mm solid #e1251b; text-align: justify; hyphens: auto; font-size: 21pt; }
  .text p { margin: 0 0 3mm; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <header><h1>School Times</h1><p>Class 9, printed in room 12</p></header>
  <h2>Lift says sorry</h2>
  <div class="text">
    <p>Our lift stopped again on Tuesday. This time it had a teacher inside, and he had a maths test with him. We waited politely.</p>
    <p>The canteen has a new soup. Eleven of us have tried it. Ten say it is green.</p>
    <p>Lost: one blue shoe. Found: two red ones.</p>
    <p>The chess club needs a bishop.</p>
  </div>
</div>` } },
    { h: { en: 'Newsletter: One Lakh Trees', hi: 'Newsletter: One Lakh Trees' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Newsletter.** Paper: 210 × 297mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`One Lakh Trees\`, \`Letter 9, monsoon 2027\`, \`We counted\`, \`48,200 trees are in the ground. 91 of 100 are alive, which is more than we hoped.\`, \`We were wrong\`, \`The hill behind the school is too dry for teak. We plant neem there now.\`, \`We need you\`, \`On Saturday at seven, with old shoes.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Newsletter.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`One Lakh Trees\`, \`Letter 9, monsoon 2027\`, \`We counted\`, \`48,200 trees are in the ground. 91 of 100 are alive, which is more than we hoped.\`, \`We were wrong\`, \`The hill behind the school is too dry for teak. We plant neem there now.\`, \`We need you\`, \`On Saturday at seven, with old shoes.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"One Lakh Trees\\")","This text is missing: One Lakh Trees","Ye text nahi mila: One Lakh Trees"],["js:has(\\"Letter 9, monsoon 2027\\")","This text is missing: Letter 9, monsoon 2027","Ye text nahi mila: Letter 9, monsoon 2027"],["js:has(\\"We counted\\")","This text is missing: We counted","Ye text nahi mila: We counted"],["js:has(\\"48,200 trees are in the ground. 91 of 100 are alive, which is more than we hoped.\\")","This text is missing: 48,200 trees are in the ground. 91 of 100 are alive, which is more than we hoped.","Ye text nahi mila: 48,200 trees are in the ground. 91 of 100 are alive, which is more than we hoped."],["js:has(\\"We were wrong\\")","This text is missing: We were wrong","Ye text nahi mila: We were wrong"],["js:has(\\"The hill behind the school is too dry for teak. We plant neem there now.\\")","This text is missing: The hill behind the school is too dry for teak. We plant neem there now.","Ye text nahi mila: The hill behind the school is too dry for teak. We plant neem there now."],["js:has(\\"We need you\\")","This text is missing: We need you","Ye text nahi mila: We need you"],["js:has(\\"On Saturday at seven, with old shoes.\\")","This text is missing: On Saturday at seven, with old shoes.","Ye text nahi mila: On Saturday at seven, with old shoes."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: system-ui, sans-serif; padding: 0 16mm; line-height: 1.5; }
  header { margin: 0 -16mm 10mm; padding: 16mm; background: #3f7a4d; color: white; }
  h1 { font-size: 44pt; line-height: 1; margin: 0; }
  article { display: grid; grid-template-columns: 55mm 1fr; gap: 8mm; padding: 6mm 0; border-bottom: 0.4mm solid #dbe8d6; }
  h2 { font-size: 15pt; margin: 0; line-height: 1.15; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>One Lakh Trees</h1><p>Letter 9, monsoon 2027</p></header>
  <article><h2>We counted</h2><p>48,200 trees are in the ground. 91 of 100 are alive, which is more than we hoped.</p></article>
  <article><h2>We were wrong</h2><p>The hill behind the school is too dry for teak. We plant neem there now.</p></article>
  <article><h2>We need you</h2><p>On Saturday at seven, with old shoes.</p></article>
</div>` } },
    { h: { en: 'Newsletter: Loop School', hi: 'Newsletter: Loop School' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Newsletter.** Paper: 210 × 297mm, no margin. Colours: ground \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, second \`#dfd8ff\`.

- Text on it, in this order: \`Loop School\`, \`Term letter, spring\`, \`New\`, \`A robot that waters the plants. It drowned two so far.\`, \`Thank you\`, \`To the grandmother who repaired nine chairs.\`, \`Dates\`, \`Show your game: 4 May at five.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Newsletter.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, doosra \`#dfd8ff\`.

- Uspar text, isi kram mein: \`Loop School\`, \`Term letter, spring\`, \`New\`, \`A robot that waters the plants. It drowned two so far.\`, \`Thank you\`, \`To the grandmother who repaired nine chairs.\`, \`Dates\`, \`Show your game: 4 May at five.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Loop School\\")","This text is missing: Loop School","Ye text nahi mila: Loop School"],["js:has(\\"Term letter, spring\\")","This text is missing: Term letter, spring","Ye text nahi mila: Term letter, spring"],["js:has(\\"New\\")","This text is missing: New","Ye text nahi mila: New"],["js:has(\\"A robot that waters the plants. It drowned two so far.\\")","This text is missing: A robot that waters the plants. It drowned two so far.","Ye text nahi mila: A robot that waters the plants. It drowned two so far."],["js:has(\\"Thank you\\")","This text is missing: Thank you","Ye text nahi mila: Thank you"],["js:has(\\"To the grandmother who repaired nine chairs.\\")","This text is missing: To the grandmother who repaired nine chairs.","Ye text nahi mila: To the grandmother who repaired nine chairs."],["js:has(\\"Dates\\")","This text is missing: Dates","Ye text nahi mila: Dates"],["js:has(\\"Show your game: 4 May at five.\\")","This text is missing: Show your game: 4 May at five.","Ye text nahi mila: Show your game: 4 May at five."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#6a48f0')","Use the accent colour #6a48f0","Accent rang #6a48f0 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f5f3ff; color: #2e2466; font-family: system-ui, sans-serif; padding: 0 16mm; line-height: 1.5; }
  header { margin: 0 -16mm 10mm; padding: 16mm; background: #6a48f0; color: white; }
  h1 { font-size: 44pt; line-height: 1; margin: 0; }
  article { display: grid; grid-template-columns: 55mm 1fr; gap: 8mm; padding: 6mm 0; border-bottom: 0.4mm solid #dfd8ff; }
  h2 { font-size: 15pt; margin: 0; line-height: 1.15; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>Loop School</h1><p>Term letter, spring</p></header>
  <article><h2>New</h2><p>A robot that waters the plants. It drowned two so far.</p></article>
  <article><h2>Thank you</h2><p>To the grandmother who repaired nine chairs.</p></article>
  <article><h2>Dates</h2><p>Show your game: 4 May at five.</p></article>
</div>` } },
  ],
};
