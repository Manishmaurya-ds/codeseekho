export default {
  id: 'pdf-lib-food-2',
  title: { en: 'PDFs: Menus, recipes, labels 2', hi: 'PDF: Menu, recipe, label 2' },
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
    { h: { en: 'Recipe card: Ginger chai', hi: 'Recipe card: Ginger chai' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Recipe card.** Paper: 148 × 210mm, no margin. Colours: ground \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, second \`#f1d9cb\`.

- Text on it, in this order: \`Ginger chai\`, \`9 minutes\`, \`2 cups water\`, \`1 cup milk\`, \`ginger\`, \`2 spoons tea\`, \`sugar\`, \`Crush the ginger, boil it hard.\`, \`Tea in, count to sixty.\`, \`Milk in, let it rise three times.\`.
- Pictures: \`photos/cup.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Recipe card.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, doosra \`#f1d9cb\`.

- Uspar text, isi kram mein: \`Ginger chai\`, \`9 minutes\`, \`2 cups water\`, \`1 cup milk\`, \`ginger\`, \`2 spoons tea\`, \`sugar\`, \`Crush the ginger, boil it hard.\`, \`Tea in, count to sixty.\`, \`Milk in, let it rise three times.\`.
- Pictures: \`photos/cup.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Ginger chai\\")","This text is missing: Ginger chai","Ye text nahi mila: Ginger chai"],["js:has(\\"9 minutes\\")","This text is missing: 9 minutes","Ye text nahi mila: 9 minutes"],["js:has(\\"2 cups water\\")","This text is missing: 2 cups water","Ye text nahi mila: 2 cups water"],["js:has(\\"1 cup milk\\")","This text is missing: 1 cup milk","Ye text nahi mila: 1 cup milk"],["js:has(\\"ginger\\")","This text is missing: ginger","Ye text nahi mila: ginger"],["js:has(\\"2 spoons tea\\")","This text is missing: 2 spoons tea","Ye text nahi mila: 2 spoons tea"],["js:has(\\"sugar\\")","This text is missing: sugar","Ye text nahi mila: sugar"],["js:has(\\"Crush the ginger, boil it hard.\\")","This text is missing: Crush the ginger, boil it hard.","Ye text nahi mila: Crush the ginger, boil it hard."],["js:has(\\"Tea in, count to sixty.\\")","This text is missing: Tea in, count to sixty.","Ye text nahi mila: Tea in, count to sixty."],["js:has(\\"Milk in, let it rise three times.\\")","This text is missing: Milk in, let it rise three times.","Ye text nahi mila: Milk in, let it rise three times."],["js:SRC.includes('photos/cup.jpg')","Use the picture photos/cup.jpg","Picture photos/cup.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b9512f')","Use the accent colour #b9512f","Accent rang #b9512f lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #fbf2ec; color: #4d2a1c; font-family: Georgia, serif; }
  img { display: block; width: 100%; height: 70mm; object-fit: cover; }
  h1, .time, ul, ol { margin: 5mm 10mm 0; }
  h1 { font-size: 26pt; line-height: 1; }
  .time { color: #b9512f; font-weight: 700; }
  ul { columns: 2; padding-left: 5mm; }
  ol { padding-left: 5mm; }
  li { margin-bottom: 1.5mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <img src="photos/cup.jpg" alt="Ginger chai">
  <h1>Ginger chai</h1>
  <p class="time">9 minutes</p>
  <ul>
    <li>2 cups water</li>
    <li>1 cup milk</li>
    <li>ginger</li>
    <li>2 spoons tea</li>
    <li>sugar</li>
  </ul>
  <ol>
    <li>Crush the ginger, boil it hard.</li>
    <li>Tea in, count to sixty.</li>
    <li>Milk in, let it rise three times.</li>
  </ol>
</div>` } },
    { h: { en: 'Recipe card: Butter croissant', hi: 'Recipe card: Butter croissant' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Recipe card.** Paper: 148 × 210mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`Butter croissant\`, \`three days\`, \`500 g flour\`, \`300 g butter\`, \`milk\`, \`yeast\`, \`patience\`, \`Day one: dough, then sleep.\`, \`Day two: fold in the butter, three times.\`, \`Day three: roll, wait, bake.\`.
- Pictures: \`photos/croissant.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Recipe card.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`Butter croissant\`, \`three days\`, \`500 g flour\`, \`300 g butter\`, \`milk\`, \`yeast\`, \`patience\`, \`Day one: dough, then sleep.\`, \`Day two: fold in the butter, three times.\`, \`Day three: roll, wait, bake.\`.
- Pictures: \`photos/croissant.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Butter croissant\\")","This text is missing: Butter croissant","Ye text nahi mila: Butter croissant"],["js:has(\\"three days\\")","This text is missing: three days","Ye text nahi mila: three days"],["js:has(\\"500 g flour\\")","This text is missing: 500 g flour","Ye text nahi mila: 500 g flour"],["js:has(\\"300 g butter\\")","This text is missing: 300 g butter","Ye text nahi mila: 300 g butter"],["js:has(\\"milk\\")","This text is missing: milk","Ye text nahi mila: milk"],["js:has(\\"yeast\\")","This text is missing: yeast","Ye text nahi mila: yeast"],["js:has(\\"patience\\")","This text is missing: patience","Ye text nahi mila: patience"],["js:has(\\"Day one: dough, then sleep.\\")","This text is missing: Day one: dough, then sleep.","Ye text nahi mila: Day one: dough, then sleep."],["js:has(\\"Day two: fold in the butter, three times.\\")","This text is missing: Day two: fold in the butter, three times.","Ye text nahi mila: Day two: fold in the butter, three times."],["js:has(\\"Day three: roll, wait, bake.\\")","This text is missing: Day three: roll, wait, bake.","Ye text nahi mila: Day three: roll, wait, bake."],["js:SRC.includes('photos/croissant.jpg')","Use the picture photos/croissant.jpg","Picture photos/croissant.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: Georgia, serif; }
  img { display: block; width: 100%; height: 70mm; object-fit: cover; }
  h1, .time, ul, ol { margin: 5mm 10mm 0; }
  h1 { font-size: 26pt; line-height: 1; }
  .time { color: #c98f00; font-weight: 700; }
  ul { columns: 2; padding-left: 5mm; }
  ol { padding-left: 5mm; }
  li { margin-bottom: 1.5mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <img src="photos/croissant.jpg" alt="Butter croissant">
  <h1>Butter croissant</h1>
  <p class="time">three days</p>
  <ul>
    <li>500 g flour</li>
    <li>300 g butter</li>
    <li>milk</li>
    <li>yeast</li>
    <li>patience</li>
  </ul>
  <ol>
    <li>Day one: dough, then sleep.</li>
    <li>Day two: fold in the butter, three times.</li>
    <li>Day three: roll, wait, bake.</li>
  </ol>
</div>` } },
    { h: { en: 'Bottle label: Orange Blossom', hi: 'Bottle ka label: Orange Blossom' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Bottle label.** Paper: 90 × 110mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`Water of flowers\`, \`Orange Blossom\`, \`100 ml, pressed in March\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Bottle ka label.** Kaagaz: 90 × 110mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`Water of flowers\`, \`Orange Blossom\`, \`100 ml, pressed in March\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Water of flowers\\")","This text is missing: Water of flowers","Ye text nahi mila: Water of flowers"],["js:has(\\"Orange Blossom\\")","This text is missing: Orange Blossom","Ye text nahi mila: Orange Blossom"],["js:has(\\"100 ml, pressed in March\\")","This text is missing: 100 ml, pressed in March","Ye text nahi mila: 100 ml, pressed in March"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*90mm\\\\s+110mm/","@page needs size: 90mm 110mm","@page ko size: 90mm 110mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 90mm 110mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 90mm; height: 109.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: Georgia, serif; padding: 9mm; text-align: center; display: grid; align-content: space-between; box-shadow: inset 0 0 0 2mm #fffdf6, inset 0 0 0 2.6mm #a07a2c; }
  h1 { font-size: 28pt; line-height: 1; margin: 0; color: #a07a2c; }
  p { margin: 0; font-size: 9pt; }
  @media screen { body { zoom: 0.88; } }
</style>
<div class="sheet">
  <p>Water of flowers</p>
  <h1>Orange Blossom</h1>
  <p>100 ml, pressed in March</p>
</div>` } },
    { h: { en: `Bottle label: Grandfather's Fire`, hi: `Bottle ka label: Grandfather's Fire` } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Bottle label.** Paper: 90 × 110mm, no margin. Colours: ground \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, second \`#eddccf\`.

- Text on it, in this order: \`Chilli oil\`, \`Grandfather's Fire\`, \`Hot. Then hotter. Then sorry.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Bottle ka label.** Kaagaz: 90 × 110mm, margin nahi. Rang: zameen \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, doosra \`#eddccf\`.

- Uspar text, isi kram mein: \`Chilli oil\`, \`Grandfather's Fire\`, \`Hot. Then hotter. Then sorry.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Chilli oil\\")","This text is missing: Chilli oil","Ye text nahi mila: Chilli oil"],["js:has(\\"Grandfather's Fire\\")","This text is missing: Grandfather's Fire","Ye text nahi mila: Grandfather's Fire"],["js:has(\\"Hot. Then hotter. Then sorry.\\")","This text is missing: Hot. Then hotter. Then sorry.","Ye text nahi mila: Hot. Then hotter. Then sorry."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*90mm\\\\s+110mm/","@page needs size: 90mm 110mm","@page ko size: 90mm 110mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a4343a')","Use the accent colour #a4343a","Accent rang #a4343a lagao"]]);`, solution: `<style>
  @page { size: 90mm 110mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 90mm; height: 109.8mm; overflow: hidden; background: #faf6ee; color: #3b1f1b; font-family: Georgia, serif; padding: 9mm; text-align: center; display: grid; align-content: space-between; box-shadow: inset 0 0 0 2mm #faf6ee, inset 0 0 0 2.6mm #a4343a; }
  h1 { font-size: 28pt; line-height: 1; margin: 0; color: #a4343a; }
  p { margin: 0; font-size: 9pt; }
  @media screen { body { zoom: 0.88; } }
</style>
<div class="sheet">
  <p>Chilli oil</p>
  <h1>Grandfather's Fire</h1>
  <p>Hot. Then hotter. Then sorry.</p>
</div>` } },
    { h: { en: 'Bottle label: Hill Honey', hi: 'Bottle ka label: Hill Honey' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Bottle label.** Paper: 90 × 110mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`From 1,900 metres\`, \`Hill Honey\`, \`250 g, nothing added, nothing taken\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Bottle ka label.** Kaagaz: 90 × 110mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`From 1,900 metres\`, \`Hill Honey\`, \`250 g, nothing added, nothing taken\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"From 1,900 metres\\")","This text is missing: From 1,900 metres","Ye text nahi mila: From 1,900 metres"],["js:has(\\"Hill Honey\\")","This text is missing: Hill Honey","Ye text nahi mila: Hill Honey"],["js:has(\\"250 g, nothing added, nothing taken\\")","This text is missing: 250 g, nothing added, nothing taken","Ye text nahi mila: 250 g, nothing added, nothing taken"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*90mm\\\\s+110mm/","@page needs size: 90mm 110mm","@page ko size: 90mm 110mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 90mm 110mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 90mm; height: 109.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: Georgia, serif; padding: 9mm; text-align: center; display: grid; align-content: space-between; box-shadow: inset 0 0 0 2mm #f1f5ee, inset 0 0 0 2.6mm #3f7a4d; }
  h1 { font-size: 28pt; line-height: 1; margin: 0; color: #3f7a4d; }
  p { margin: 0; font-size: 9pt; }
  @media screen { body { zoom: 0.88; } }
</style>
<div class="sheet">
  <p>From 1,900 metres</p>
  <h1>Hill Honey</h1>
  <p>250 g, nothing added, nothing taken</p>
</div>` } },
    { h: { en: 'Round jar labels: Berry', hi: 'Gol jar labels: Berry' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Round jar labels.** Paper: 210 × 297mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`Berry\`, \`summer 2027\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Gol jar labels.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`Berry\`, \`summer 2027\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Berry\\")","This text is missing: Berry","Ye text nahi mila: Berry"],["js:has(\\"summer 2027\\")","This text is missing: summer 2027","Ye text nahi mila: summer 2027"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fff0f3; color: #5a1230; font-family: system-ui, sans-serif; padding: 12mm; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6mm; align-content: start; }
  .sheet div { aspect-ratio: 1; border-radius: 50%; background: #d6336c; color: #fff0f3; display: grid; place-content: center; text-align: center; }
  h2 { margin: 0; font-size: 15pt; }
  p { margin: 0; font-size: 8pt; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><h2>Berry</h2><p>summer 2027</p></div>
  <div><h2>Berry</h2><p>summer 2027</p></div>
  <div><h2>Berry</h2><p>summer 2027</p></div>
  <div><h2>Berry</h2><p>summer 2027</p></div>
  <div><h2>Berry</h2><p>summer 2027</p></div>
  <div><h2>Berry</h2><p>summer 2027</p></div>
  <div><h2>Berry</h2><p>summer 2027</p></div>
  <div><h2>Berry</h2><p>summer 2027</p></div>
  <div><h2>Berry</h2><p>summer 2027</p></div>
  <div><h2>Berry</h2><p>summer 2027</p></div>
  <div><h2>Berry</h2><p>summer 2027</p></div>
  <div><h2>Berry</h2><p>summer 2027</p></div>
</div>` } },
    { h: { en: 'Round jar labels: Lemon pickle', hi: 'Gol jar labels: Lemon pickle' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Round jar labels.** Paper: 210 × 297mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`Lemon pickle\`, \`open after 14 days\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Gol jar labels.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`Lemon pickle\`, \`open after 14 days\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Lemon pickle\\")","This text is missing: Lemon pickle","Ye text nahi mila: Lemon pickle"],["js:has(\\"open after 14 days\\")","This text is missing: open after 14 days","Ye text nahi mila: open after 14 days"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: system-ui, sans-serif; padding: 12mm; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6mm; align-content: start; }
  .sheet div { aspect-ratio: 1; border-radius: 50%; background: #c98f00; color: #fff8df; display: grid; place-content: center; text-align: center; }
  h2 { margin: 0; font-size: 15pt; }
  p { margin: 0; font-size: 8pt; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
  <div><h2>Lemon pickle</h2><p>open after 14 days</p></div>
</div>` } },
    { h: { en: 'Round jar labels: Mint salt', hi: 'Gol jar labels: Mint salt' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Round jar labels.** Paper: 210 × 297mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`Mint salt\`, \`for everything\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Gol jar labels.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`Mint salt\`, \`for everything\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Mint salt\\")","This text is missing: Mint salt","Ye text nahi mila: Mint salt"],["js:has(\\"for everything\\")","This text is missing: for everything","Ye text nahi mila: for everything"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #effaf5; color: #12403a; font-family: system-ui, sans-serif; padding: 12mm; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6mm; align-content: start; }
  .sheet div { aspect-ratio: 1; border-radius: 50%; background: #159a7c; color: #effaf5; display: grid; place-content: center; text-align: center; }
  h2 { margin: 0; font-size: 15pt; }
  p { margin: 0; font-size: 8pt; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><h2>Mint salt</h2><p>for everything</p></div>
  <div><h2>Mint salt</h2><p>for everything</p></div>
  <div><h2>Mint salt</h2><p>for everything</p></div>
  <div><h2>Mint salt</h2><p>for everything</p></div>
  <div><h2>Mint salt</h2><p>for everything</p></div>
  <div><h2>Mint salt</h2><p>for everything</p></div>
  <div><h2>Mint salt</h2><p>for everything</p></div>
  <div><h2>Mint salt</h2><p>for everything</p></div>
  <div><h2>Mint salt</h2><p>for everything</p></div>
</div>` } },
    { h: { en: 'Price tags: Kiln and Clay', hi: 'Price tags: Kiln and Clay' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Price tags.** Paper: 210 × 297mm, no margin. Colours: ground \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, second \`#f1d9cb\`.

- Text on it, in this order: \`Morning cup\`, \`₹350\`, \`Kiln and Clay\`, \`Soup bowl\`, \`₹480\`, \`Water jug\`, \`₹900\`, \`Small plate\`, \`₹260\`, \`Oil lamp\`, \`₹120\`, \`Tea pot\`, \`₹1,450\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Price tags.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, doosra \`#f1d9cb\`.

- Uspar text, isi kram mein: \`Morning cup\`, \`₹350\`, \`Kiln and Clay\`, \`Soup bowl\`, \`₹480\`, \`Water jug\`, \`₹900\`, \`Small plate\`, \`₹260\`, \`Oil lamp\`, \`₹120\`, \`Tea pot\`, \`₹1,450\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Morning cup\\")","This text is missing: Morning cup","Ye text nahi mila: Morning cup"],["js:has(\\"₹350\\")","This text is missing: ₹350","Ye text nahi mila: ₹350"],["js:has(\\"Kiln and Clay\\")","This text is missing: Kiln and Clay","Ye text nahi mila: Kiln and Clay"],["js:has(\\"Soup bowl\\")","This text is missing: Soup bowl","Ye text nahi mila: Soup bowl"],["js:has(\\"₹480\\")","This text is missing: ₹480","Ye text nahi mila: ₹480"],["js:has(\\"Water jug\\")","This text is missing: Water jug","Ye text nahi mila: Water jug"],["js:has(\\"₹900\\")","This text is missing: ₹900","Ye text nahi mila: ₹900"],["js:has(\\"Small plate\\")","This text is missing: Small plate","Ye text nahi mila: Small plate"],["js:has(\\"₹260\\")","This text is missing: ₹260","Ye text nahi mila: ₹260"],["js:has(\\"Oil lamp\\")","This text is missing: Oil lamp","Ye text nahi mila: Oil lamp"],["js:has(\\"₹120\\")","This text is missing: ₹120","Ye text nahi mila: ₹120"],["js:has(\\"Tea pot\\")","This text is missing: Tea pot","Ye text nahi mila: Tea pot"],["js:has(\\"₹1,450\\")","This text is missing: ₹1,450","Ye text nahi mila: ₹1,450"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b9512f')","Use the accent colour #b9512f","Accent rang #b9512f lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fbf2ec; color: #4d2a1c; font-family: system-ui, sans-serif; padding: 10mm; display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; align-content: start; }
  .sheet div { height: 82mm; background: #f1d9cb; clip-path: polygon(25% 0, 75% 0, 100% 16%, 100% 100%, 0 100%, 0 16%); padding: 6mm; text-align: center; }
  i { display: block; width: 6mm; height: 6mm; border-radius: 50%; background: white; margin: 0 auto 8mm; }
  h2 { font-size: 14pt; margin: 0; }
  b { display: block; font-size: 24pt; color: #b9512f; margin: 4mm 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><i></i><h2>Morning cup</h2><b>₹350</b><small>Kiln and Clay</small></div>
  <div><i></i><h2>Soup bowl</h2><b>₹480</b><small>Kiln and Clay</small></div>
  <div><i></i><h2>Water jug</h2><b>₹900</b><small>Kiln and Clay</small></div>
  <div><i></i><h2>Small plate</h2><b>₹260</b><small>Kiln and Clay</small></div>
  <div><i></i><h2>Oil lamp</h2><b>₹120</b><small>Kiln and Clay</small></div>
  <div><i></i><h2>Tea pot</h2><b>₹1,450</b><small>Kiln and Clay</small></div>
</div>` } },
  ],
};
