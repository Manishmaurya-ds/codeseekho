export default {
  id: 'pdf-lib-greetings-2',
  title: { en: 'PDFs: Invitations and greetings 2', hi: 'PDF: Invitation aur greetings 2' },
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
    { h: { en: 'Greeting card (fold it): Get well soon', hi: 'Greeting card (mod ke): Get well soon' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Greeting card (fold it).** Paper: 210 × 148mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`The plants ask for you every morning.\`, \`Get well soon\`.
- Pictures: \`photos/strawberry.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Greeting card (mod ke).** Kaagaz: 210 × 148mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`The plants ask for you every morning.\`, \`Get well soon\`.
- Pictures: \`photos/strawberry.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"The plants ask for you every morning.\\")","This text is missing: The plants ask for you every morning.","Ye text nahi mila: The plants ask for you every morning."],["js:has(\\"Get well soon\\")","This text is missing: Get well soon","Ye text nahi mila: Get well soon"],["js:SRC.includes('photos/strawberry.jpg')","Use the picture photos/strawberry.jpg","Picture photos/strawberry.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+148mm/","@page needs size: 210mm 148mm","@page ko size: 210mm 148mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"]]);`, solution: `<style>
  @page { size: 210mm 148mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 147.8mm; overflow: hidden; background: #fff1e8; color: #5b2e20; font-family: Georgia, serif; display: grid; grid-template-columns: 1fr 1fr; }
  .back { display: grid; place-content: center; text-align: center; padding: 12mm; font-size: 15pt; }
  .front { display: grid; place-content: end center; padding: 10mm; text-align: center; color: white; background: linear-gradient(transparent 50%, #5b2e20), url(photos/strawberry.jpg) center / cover; }
  h1 { font-size: 32pt; line-height: 1; margin: 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <section class="back"><p>The plants ask for you every morning.</p></section>
  <section class="front"><h1>Get well soon</h1></section>
</div>` } },
    { h: { en: 'Greeting card (fold it): Good luck out there', hi: 'Greeting card (mod ke): Good luck out there' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Greeting card (fold it).** Paper: 210 × 148mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`You always knew how to swim.\`, \`Good luck out there\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Greeting card (mod ke).** Kaagaz: 210 × 148mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`You always knew how to swim.\`, \`Good luck out there\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"You always knew how to swim.\\")","This text is missing: You always knew how to swim.","Ye text nahi mila: You always knew how to swim."],["js:has(\\"Good luck out there\\")","This text is missing: Good luck out there","Ye text nahi mila: Good luck out there"],["js:SRC.includes('photos/sea.jpg')","Use the picture photos/sea.jpg","Picture photos/sea.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+148mm/","@page needs size: 210mm 148mm","@page ko size: 210mm 148mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"]]);`, solution: `<style>
  @page { size: 210mm 148mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 147.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: Georgia, serif; display: grid; grid-template-columns: 1fr 1fr; }
  .back { display: grid; place-content: center; text-align: center; padding: 12mm; font-size: 15pt; }
  .front { display: grid; place-content: end center; padding: 10mm; text-align: center; color: white; background: linear-gradient(transparent 50%, #0b3954), url(photos/sea.jpg) center / cover; }
  h1 { font-size: 32pt; line-height: 1; margin: 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <section class="back"><p>You always knew how to swim.</p></section>
  <section class="front"><h1>Good luck out there</h1></section>
</div>` } },
    { h: { en: 'Thank-you card: Thank you', hi: 'Thank-you card: Thank you' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Thank-you card.** Paper: 148 × 105mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`Thank you\`, \`for the soup, the sofa and not asking\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Thank-you card.** Kaagaz: 148 × 105mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`Thank you\`, \`for the soup, the sofa and not asking\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Thank you\\")","This text is missing: Thank you","Ye text nahi mila: Thank you"],["js:has(\\"for the soup, the sofa and not asking\\")","This text is missing: for the soup, the sofa and not asking","Ye text nahi mila: for the soup, the sofa and not asking"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+105mm/","@page needs size: 148mm 105mm","@page ko size: 148mm 105mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 148mm 105mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 104.8mm; overflow: hidden; color: #5a1230; font-family: Georgia, serif; display: grid; place-content: center; text-align: center; padding: 12mm; background: linear-gradient(135deg, #ffd3de, #fff0f3 50%, #ffd3de); }
  h1 { font-size: 50pt; font-style: italic; font-weight: 400; line-height: 1; margin: 0; color: #d6336c; }
  p { font-size: 12pt; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Thank you</h1>
  <p>for the soup, the sofa and not asking</p>
</div>` } },
    { h: { en: 'Thank-you card: Shukriya', hi: 'Thank-you card: Shukriya' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Thank-you card.** Paper: 148 × 105mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`Shukriya\`, \`for forty years of good mornings\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Thank-you card.** Kaagaz: 148 × 105mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`Shukriya\`, \`for forty years of good mornings\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Shukriya\\")","This text is missing: Shukriya","Ye text nahi mila: Shukriya"],["js:has(\\"for forty years of good mornings\\")","This text is missing: for forty years of good mornings","Ye text nahi mila: for forty years of good mornings"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+105mm/","@page needs size: 148mm 105mm","@page ko size: 148mm 105mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 148mm 105mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 104.8mm; overflow: hidden; color: #12403a; font-family: Georgia, serif; display: grid; place-content: center; text-align: center; padding: 12mm; background: linear-gradient(135deg, #cdeee2, #effaf5 50%, #cdeee2); }
  h1 { font-size: 50pt; font-style: italic; font-weight: 400; line-height: 1; margin: 0; color: #159a7c; }
  p { font-size: 12pt; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Shukriya</h1>
  <p>for forty years of good mornings</p>
</div>` } },
    { h: { en: 'Thank-you card: Merci', hi: 'Thank-you card: Merci' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Thank-you card.** Paper: 148 × 105mm, no margin. Colours: ground \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, second \`#1b2a44\`.

- Text on it, in this order: \`Merci\`, \`for the lamp. It has not stopped shining.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Thank-you card.** Kaagaz: 148 × 105mm, margin nahi. Rang: zameen \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, doosra \`#1b2a44\`.

- Uspar text, isi kram mein: \`Merci\`, \`for the lamp. It has not stopped shining.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Merci\\")","This text is missing: Merci","Ye text nahi mila: Merci"],["js:has(\\"for the lamp. It has not stopped shining.\\")","This text is missing: for the lamp. It has not stopped shining.","Ye text nahi mila: for the lamp. It has not stopped shining."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+105mm/","@page needs size: 148mm 105mm","@page ko size: 148mm 105mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the accent colour #c9a45c","Accent rang #c9a45c lagao"]]);`, solution: `<style>
  @page { size: 148mm 105mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 104.8mm; overflow: hidden; color: #f3ead7; font-family: Georgia, serif; display: grid; place-content: center; text-align: center; padding: 12mm; background: linear-gradient(135deg, #1b2a44, #0f1a2b 50%, #1b2a44); }
  h1 { font-size: 50pt; font-style: italic; font-weight: 400; line-height: 1; margin: 0; color: #c9a45c; }
  p { font-size: 12pt; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Merci</h1>
  <p>for the lamp. It has not stopped shining.</p>
</div>` } },
    { h: { en: 'Postcard, front and back: Greetings from the sea', hi: 'Postcard, aage aur peeche: Greetings from the sea' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Postcard, front and back.** Paper: 148 × 210mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Greetings from the sea\`, \`It is blue. It moves. I am not coming back.\`, \`Dadi Kamla\`, \`14 Lake Road\`, \`Bhopal\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Postcard, aage aur peeche.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Greetings from the sea\`, \`It is blue. It moves. I am not coming back.\`, \`Dadi Kamla\`, \`14 Lake Road\`, \`Bhopal\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Greetings from the sea\\")","This text is missing: Greetings from the sea","Ye text nahi mila: Greetings from the sea"],["js:has(\\"It is blue. It moves. I am not coming back.\\")","This text is missing: It is blue. It moves. I am not coming back.","Ye text nahi mila: It is blue. It moves. I am not coming back."],["js:has(\\"Dadi Kamla\\")","This text is missing: Dadi Kamla","Ye text nahi mila: Dadi Kamla"],["js:has(\\"14 Lake Road\\")","This text is missing: 14 Lake Road","Ye text nahi mila: 14 Lake Road"],["js:has(\\"Bhopal\\")","This text is missing: Bhopal","Ye text nahi mila: Bhopal"],["js:SRC.includes('photos/sea.jpg')","Use the picture photos/sea.jpg","Picture photos/sea.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: Georgia, serif; display: grid; grid-template-rows: 1fr 1fr; }
  .front { background: url(photos/sea.jpg) center / cover; color: white; padding: 8mm; }
  h1 { margin: 0; font-size: 34pt; font-style: italic; }
  .back { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; padding: 8mm; }
  address { border-left: 0.3mm solid #0f86b3; padding: 34mm 0 0 8mm; font-style: normal; line-height: 2; }
  .back i { position: absolute; right: 8mm; top: 8mm; width: 20mm; height: 24mm; border: 0.4mm dashed #0f86b3; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <section class="front"><h1>Greetings from the sea</h1></section>
  <section class="back"><p>It is blue. It moves. I am not coming back.</p><address>Dadi Kamla<br>14 Lake Road<br>Bhopal</address><i></i></section>
</div>` } },
    { h: { en: 'Postcard, front and back: Greetings from the fog', hi: 'Postcard, aage aur peeche: Greetings from the fog' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Postcard, front and back.** Paper: 148 × 210mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Greetings from the fog\`, \`I am told that there are mountains.\`, \`Class 9 B\`, \`Hill School\`, \`Shimla\`.
- Pictures: \`photos/hills-fog.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Postcard, aage aur peeche.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Greetings from the fog\`, \`I am told that there are mountains.\`, \`Class 9 B\`, \`Hill School\`, \`Shimla\`.
- Pictures: \`photos/hills-fog.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Greetings from the fog\\")","This text is missing: Greetings from the fog","Ye text nahi mila: Greetings from the fog"],["js:has(\\"I am told that there are mountains.\\")","This text is missing: I am told that there are mountains.","Ye text nahi mila: I am told that there are mountains."],["js:has(\\"Class 9 B\\")","This text is missing: Class 9 B","Ye text nahi mila: Class 9 B"],["js:has(\\"Hill School\\")","This text is missing: Hill School","Ye text nahi mila: Hill School"],["js:has(\\"Shimla\\")","This text is missing: Shimla","Ye text nahi mila: Shimla"],["js:SRC.includes('photos/hills-fog.jpg')","Use the picture photos/hills-fog.jpg","Picture photos/hills-fog.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: Georgia, serif; display: grid; grid-template-rows: 1fr 1fr; }
  .front { background: url(photos/hills-fog.jpg) center / cover; color: white; padding: 8mm; }
  h1 { margin: 0; font-size: 34pt; font-style: italic; }
  .back { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; padding: 8mm; }
  address { border-left: 0.3mm solid #3f7a4d; padding: 34mm 0 0 8mm; font-style: normal; line-height: 2; }
  .back i { position: absolute; right: 8mm; top: 8mm; width: 20mm; height: 24mm; border: 0.4mm dashed #3f7a4d; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <section class="front"><h1>Greetings from the fog</h1></section>
  <section class="back"><p>I am told that there are mountains.</p><address>Class 9 B<br>Hill School<br>Shimla</address><i></i></section>
</div>` } },
  ],
};
