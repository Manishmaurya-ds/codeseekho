export default {
  id: 'pdf-lib-posters-2',
  title: { en: 'PDFs: Posters and flyers 2', hi: 'PDF: Poster aur flyer 2' },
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
    { h: { en: 'Film poster: Fog', hi: 'Film poster: Fog' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Film poster.** Paper: 270 × 400mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`IRA SEN RAVI DAS\`, \`Fog\`, \`The mountain knows your name.\`.
- Pictures: \`photos/peaks.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Film poster.** Kaagaz: 270 × 400mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`IRA SEN RAVI DAS\`, \`Fog\`, \`The mountain knows your name.\`.
- Pictures: \`photos/peaks.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"IRA SEN RAVI DAS\\")","This text is missing: IRA SEN RAVI DAS","Ye text nahi mila: IRA SEN RAVI DAS"],["js:has(\\"Fog\\")","This text is missing: Fog","Ye text nahi mila: Fog"],["js:has(\\"The mountain knows your name.\\")","This text is missing: The mountain knows your name.","Ye text nahi mila: The mountain knows your name."],["js:SRC.includes('photos/peaks.jpg')","Use the picture photos/peaks.jpg","Picture photos/peaks.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*270mm\\\\s+400mm/","@page needs size: 270mm 400mm","@page ko size: 270mm 400mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 270mm 400mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 270mm; height: 399.8mm; overflow: hidden; font-family: Georgia, serif; padding: 16mm; text-align: center; display: flex; flex-direction: column; justify-content: flex-end; color: white; background: linear-gradient(transparent 40%, #000000 92%), url(photos/peaks.jpg) center / cover; }
  .names { order: 3; font-size: 12pt; letter-spacing: 0.3em; }
  h1 { font-size: 84pt; line-height: 0.9; margin: 0; color: #0f86b3; }
  p { font-size: 18pt; }
  @media screen { body { zoom: 0.29; } }
</style>
<div class="sheet">
  <p class="names">IRA SEN  RAVI DAS</p>
  <h1>Fog</h1>
  <p>The mountain knows your name.</p>
</div>` } },
    { h: { en: 'Travel poster: LADAKH', hi: 'Travel poster: LADAKH' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Travel poster.** Paper: 297 × 420mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`LADAKH\`, \`closer to the sky\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Travel poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`LADAKH\`, \`closer to the sky\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"LADAKH\\")","This text is missing: LADAKH","Ye text nahi mila: LADAKH"],["js:has(\\"closer to the sky\\")","This text is missing: closer to the sky","Ye text nahi mila: closer to the sky"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#f0693c')","Use the accent colour #f0693c","Accent rang #f0693c lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; background: #fff1e8; color: #5b2e20; font-family: system-ui, sans-serif; padding: 14mm; text-align: center; }
  svg { display: block; width: 100%; }
  h1 { font-size: 76pt; line-height: 1; letter-spacing: 0.04em; margin: 8mm 0 0; }
  p { font-size: 18pt; margin: 2mm 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <svg viewBox="0 0 300 330"><rect width="300" height="330" fill="#ffdcc8"/><circle cx="210" cy="90" r="42" fill="#f0693c"/><path d="M0 210L70 120l50 60 60-90 120 130v110H0z" fill="#5b2e20" opacity="0.55"/><path d="M0 250Q80 200 160 245T300 235v95H0z" fill="#5b2e20"/></svg>
  <h1>LADAKH</h1>
  <p>closer to the sky</p>
</div>` } },
    { h: { en: 'Travel poster: KOVALAM', hi: 'Travel poster: KOVALAM' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Travel poster.** Paper: 297 × 420mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`KOVALAM\`, \`the sea does the talking\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Travel poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`KOVALAM\`, \`the sea does the talking\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"KOVALAM\\")","This text is missing: KOVALAM","Ye text nahi mila: KOVALAM"],["js:has(\\"the sea does the talking\\")","This text is missing: the sea does the talking","Ye text nahi mila: the sea does the talking"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; padding: 14mm; text-align: center; }
  svg { display: block; width: 100%; }
  h1 { font-size: 76pt; line-height: 1; letter-spacing: 0.04em; margin: 8mm 0 0; }
  p { font-size: 18pt; margin: 2mm 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <svg viewBox="0 0 300 330"><rect width="300" height="330" fill="#cfe7f2"/><circle cx="210" cy="90" r="42" fill="#0f86b3"/><path d="M0 210L70 120l50 60 60-90 120 130v110H0z" fill="#0b3954" opacity="0.55"/><path d="M0 250Q80 200 160 245T300 235v95H0z" fill="#0b3954"/></svg>
  <h1>KOVALAM</h1>
  <p>the sea does the talking</p>
</div>` } },
    { h: { en: 'Travel poster: JAISALMER', hi: 'Travel poster: JAISALMER' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Travel poster.** Paper: 297 × 420mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`JAISALMER\`, \`sand, stars, silence\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Travel poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`JAISALMER\`, \`sand, stars, silence\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"JAISALMER\\")","This text is missing: JAISALMER","Ye text nahi mila: JAISALMER"],["js:has(\\"sand, stars, silence\\")","This text is missing: sand, stars, silence","Ye text nahi mila: sand, stars, silence"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: system-ui, sans-serif; padding: 14mm; text-align: center; }
  svg { display: block; width: 100%; }
  h1 { font-size: 76pt; line-height: 1; letter-spacing: 0.04em; margin: 8mm 0 0; }
  p { font-size: 18pt; margin: 2mm 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <svg viewBox="0 0 300 330"><rect width="300" height="330" fill="#fbe9a6"/><circle cx="210" cy="90" r="42" fill="#c98f00"/><path d="M0 210L70 120l50 60 60-90 120 130v110H0z" fill="#3a3000" opacity="0.55"/><path d="M0 250Q80 200 160 245T300 235v95H0z" fill="#3a3000"/></svg>
  <h1>JAISALMER</h1>
  <p>sand, stars, silence</p>
</div>` } },
    { h: { en: 'Travel poster: SHILLONG', hi: 'Travel poster: SHILLONG' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Travel poster.** Paper: 297 × 420mm, no margin. Colours: ground \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, second \`#efd9ea\`.

- Text on it, in this order: \`SHILLONG\`, \`bring an umbrella and a guitar\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Travel poster.** Kaagaz: 297 × 420mm, margin nahi. Rang: zameen \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, doosra \`#efd9ea\`.

- Uspar text, isi kram mein: \`SHILLONG\`, \`bring an umbrella and a guitar\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"SHILLONG\\")","This text is missing: SHILLONG","Ye text nahi mila: SHILLONG"],["js:has(\\"bring an umbrella and a guitar\\")","This text is missing: bring an umbrella and a guitar","Ye text nahi mila: bring an umbrella and a guitar"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+420mm/","@page needs size: 297mm 420mm","@page ko size: 297mm 420mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b5338a')","Use the accent colour #b5338a","Accent rang #b5338a lagao"]]);`, solution: `<style>
  @page { size: 297mm 420mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 419.8mm; overflow: hidden; background: #f9f1f8; color: #4a1942; font-family: system-ui, sans-serif; padding: 14mm; text-align: center; }
  svg { display: block; width: 100%; }
  h1 { font-size: 76pt; line-height: 1; letter-spacing: 0.04em; margin: 8mm 0 0; }
  p { font-size: 18pt; margin: 2mm 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <svg viewBox="0 0 300 330"><rect width="300" height="330" fill="#efd9ea"/><circle cx="210" cy="90" r="42" fill="#b5338a"/><path d="M0 210L70 120l50 60 60-90 120 130v110H0z" fill="#4a1942" opacity="0.55"/><path d="M0 250Q80 200 160 245T300 235v95H0z" fill="#4a1942"/></svg>
  <h1>SHILLONG</h1>
  <p>bring an umbrella and a guitar</p>
</div>` } },
    { h: { en: 'Sale flyer: -40%', hi: 'Sale flyer: -40%' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sale flyer.** Paper: 148 × 210mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`-40%\`, \`on everything that is yellow\`, \`Raincoats\`, \`Lamps\`, \`Bananas, why not\`, \`Only until Saturday\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Sale flyer.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`-40%\`, \`on everything that is yellow\`, \`Raincoats\`, \`Lamps\`, \`Bananas, why not\`, \`Only until Saturday\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"-40%\\")","This text is missing: -40%","Ye text nahi mila: -40%"],["js:has(\\"on everything that is yellow\\")","This text is missing: on everything that is yellow","Ye text nahi mila: on everything that is yellow"],["js:has(\\"Raincoats\\")","This text is missing: Raincoats","Ye text nahi mila: Raincoats"],["js:has(\\"Lamps\\")","This text is missing: Lamps","Ye text nahi mila: Lamps"],["js:has(\\"Bananas, why not\\")","This text is missing: Bananas, why not","Ye text nahi mila: Bananas, why not"],["js:has(\\"Only until Saturday\\")","This text is missing: Only until Saturday","Ye text nahi mila: Only until Saturday"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; color: #3a3000; font-family: system-ui, sans-serif; padding: 10mm; background: radial-gradient(circle at 50% 25%, #fbe9a6, #fff8df 60%); text-align: center; }
  h1 { font-size: 90pt; line-height: 0.9; margin: 0; color: #c98f00; transform: rotate(-6deg); font-weight: 900; }
  h2 { font-size: 22pt; }
  ul { list-style: none; padding: 0; font-size: 14pt; line-height: 1.8; }
  footer { background: #c98f00; color: white; padding: 4mm; border-radius: 9mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>-40%</h1>
  <h2>on everything that is yellow</h2>
  <ul>
    <li>Raincoats</li>
    <li>Lamps</li>
    <li>Bananas, why not</li>
  </ul>
  <footer>Only until Saturday</footer>
</div>` } },
    { h: { en: 'Sale flyer: 2 = 1', hi: 'Sale flyer: 2 = 1' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sale flyer.** Paper: 148 × 210mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`Two haircuts, one price\`, \`Bring your mother\`, \`Bring your brother\`, \`Bring your enemy\`, \`Tuesday and Wednesday\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Sale flyer.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`Two haircuts, one price\`, \`Bring your mother\`, \`Bring your brother\`, \`Bring your enemy\`, \`Tuesday and Wednesday\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Two haircuts, one price\\")","This text is missing: Two haircuts, one price","Ye text nahi mila: Two haircuts, one price"],["js:has(\\"Bring your mother\\")","This text is missing: Bring your mother","Ye text nahi mila: Bring your mother"],["js:has(\\"Bring your brother\\")","This text is missing: Bring your brother","Ye text nahi mila: Bring your brother"],["js:has(\\"Bring your enemy\\")","This text is missing: Bring your enemy","Ye text nahi mila: Bring your enemy"],["js:has(\\"Tuesday and Wednesday\\")","This text is missing: Tuesday and Wednesday","Ye text nahi mila: Tuesday and Wednesday"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; color: #5a1230; font-family: system-ui, sans-serif; padding: 10mm; background: radial-gradient(circle at 50% 25%, #ffd3de, #fff0f3 60%); text-align: center; }
  h1 { font-size: 90pt; line-height: 0.9; margin: 0; color: #d6336c; transform: rotate(-6deg); font-weight: 900; }
  h2 { font-size: 22pt; }
  ul { list-style: none; padding: 0; font-size: 14pt; line-height: 1.8; }
  footer { background: #d6336c; color: white; padding: 4mm; border-radius: 9mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>2 = 1</h1>
  <h2>Two haircuts, one price</h2>
  <ul>
    <li>Bring your mother</li>
    <li>Bring your brother</li>
    <li>Bring your enemy</li>
  </ul>
  <footer>Tuesday and Wednesday</footer>
</div>` } },
    { h: { en: 'Lost and found notice: MISSING', hi: 'Khoya-paya notice: MISSING' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Lost and found notice.** Paper: 210 × 297mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`MISSING\`, \`Biscuit\`, \`Orange, proud, answers only to the word fish.\`, \`98300 00000\`.
- Pictures: \`photos/cat.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Khoya-paya notice.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`MISSING\`, \`Biscuit\`, \`Orange, proud, answers only to the word fish.\`, \`98300 00000\`.
- Pictures: \`photos/cat.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"MISSING\\")","This text is missing: MISSING","Ye text nahi mila: MISSING"],["js:has(\\"Biscuit\\")","This text is missing: Biscuit","Ye text nahi mila: Biscuit"],["js:has(\\"Orange, proud, answers only to the word fish.\\")","This text is missing: Orange, proud, answers only to the word fish.","Ye text nahi mila: Orange, proud, answers only to the word fish."],["js:has(\\"98300 00000\\")","This text is missing: 98300 00000","Ye text nahi mila: 98300 00000"],["js:SRC.includes('photos/cat.jpg')","Use the picture photos/cat.jpg","Picture photos/cat.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #ffffff; color: #111111; font-family: system-ui, sans-serif; padding: 14mm 14mm 0; text-align: center; position: relative; }
  h1 { font-size: 72pt; line-height: 1; margin: 0; color: #e1251b; }
  img { width: 120mm; height: 90mm; object-fit: cover; }
  h2 { font-size: 30pt; margin: 3mm 0; }
  p { font-size: 16pt; }
  .tear { position: absolute; inset: auto 0 0 0; display: grid; grid-template-columns: repeat(8, 1fr); }
  .tear span { writing-mode: vertical-rl; height: 46mm; border-left: 0.3mm dashed #999999; display: grid; place-items: center; width: 100%; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>MISSING</h1>
  <img src="photos/cat.jpg" alt="Biscuit">
  <h2>Biscuit</h2>
  <p>Orange, proud, answers only to the word fish.</p>
  <div class="tear"><span>98300 00000</span><span>98300 00000</span><span>98300 00000</span><span>98300 00000</span><span>98300 00000</span><span>98300 00000</span><span>98300 00000</span><span>98300 00000</span></div>
</div>` } },
    { h: { en: 'Lost and found notice: FOUND', hi: 'Khoya-paya notice: FOUND' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Lost and found notice.** Paper: 210 × 297mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`FOUND\`, \`Two old cameras\`, \`On the bench at the lake. There is still film inside.\`, \`98300 00001\`.
- Pictures: \`photos/cameras.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Khoya-paya notice.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`FOUND\`, \`Two old cameras\`, \`On the bench at the lake. There is still film inside.\`, \`98300 00001\`.
- Pictures: \`photos/cameras.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"FOUND\\")","This text is missing: FOUND","Ye text nahi mila: FOUND"],["js:has(\\"Two old cameras\\")","This text is missing: Two old cameras","Ye text nahi mila: Two old cameras"],["js:has(\\"On the bench at the lake. There is still film inside.\\")","This text is missing: On the bench at the lake. There is still film inside.","Ye text nahi mila: On the bench at the lake. There is still film inside."],["js:has(\\"98300 00001\\")","This text is missing: 98300 00001","Ye text nahi mila: 98300 00001"],["js:SRC.includes('photos/cameras.jpg')","Use the picture photos/cameras.jpg","Picture photos/cameras.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: system-ui, sans-serif; padding: 14mm 14mm 0; text-align: center; position: relative; }
  h1 { font-size: 72pt; line-height: 1; margin: 0; color: #c98f00; }
  img { width: 120mm; height: 90mm; object-fit: cover; }
  h2 { font-size: 30pt; margin: 3mm 0; }
  p { font-size: 16pt; }
  .tear { position: absolute; inset: auto 0 0 0; display: grid; grid-template-columns: repeat(8, 1fr); }
  .tear span { writing-mode: vertical-rl; height: 46mm; border-left: 0.3mm dashed #999999; display: grid; place-items: center; width: 100%; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>FOUND</h1>
  <img src="photos/cameras.jpg" alt="Two old cameras">
  <h2>Two old cameras</h2>
  <p>On the bench at the lake. There is still film inside.</p>
  <div class="tear"><span>98300 00001</span><span>98300 00001</span><span>98300 00001</span><span>98300 00001</span><span>98300 00001</span><span>98300 00001</span><span>98300 00001</span><span>98300 00001</span></div>
</div>` } },
  ],
};
