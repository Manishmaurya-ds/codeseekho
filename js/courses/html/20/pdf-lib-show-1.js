export default {
  id: 'pdf-lib-show-1',
  title: { en: 'PDFs: Products, houses, photos, fun 1', hi: 'PDF: Product, ghar, photo, masti 1' },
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
    { h: { en: 'Data sheet of a product: Raag One', hi: 'Product ki data sheet: Raag One' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Data sheet of a product.** Paper: 210 × 297mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Raag One\`, \`Headphones for people who like the room\`, \`Weight\`, \`218 g\`, \`One charge\`, \`40 hours\`, \`Microphones\`, \`Cushions\`, \`washable\`.
- Pictures: \`photos/headphones.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Product ki data sheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Raag One\`, \`Headphones for people who like the room\`, \`Weight\`, \`218 g\`, \`One charge\`, \`40 hours\`, \`Microphones\`, \`Cushions\`, \`washable\`.
- Pictures: \`photos/headphones.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Raag One\\")","This text is missing: Raag One","Ye text nahi mila: Raag One"],["js:has(\\"Headphones for people who like the room\\")","This text is missing: Headphones for people who like the room","Ye text nahi mila: Headphones for people who like the room"],["js:has(\\"Weight\\")","This text is missing: Weight","Ye text nahi mila: Weight"],["js:has(\\"218 g\\")","This text is missing: 218 g","Ye text nahi mila: 218 g"],["js:has(\\"One charge\\")","This text is missing: One charge","Ye text nahi mila: One charge"],["js:has(\\"40 hours\\")","This text is missing: 40 hours","Ye text nahi mila: 40 hours"],["js:has(\\"Microphones\\")","This text is missing: Microphones","Ye text nahi mila: Microphones"],["js:has(\\"Cushions\\")","This text is missing: Cushions","Ye text nahi mila: Cushions"],["js:has(\\"washable\\")","This text is missing: washable","Ye text nahi mila: washable"],["js:SRC.includes('photos/headphones.jpg')","Use the picture photos/headphones.jpg","Picture photos/headphones.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; }
  img { display: block; width: 100%; height: 120mm; object-fit: cover; }
  h1, p, table { margin: 8mm 18mm 0; }
  h1 { font-size: 40pt; line-height: 1; }
  p { color: #466a86; font-size: 15pt; }
  table { width: 174mm; border-collapse: collapse; }
  td, th { text-align: left; padding: 4mm 0; border-top: 0.3mm solid #466a86; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <img src="photos/headphones.jpg" alt="Raag One">
  <h1>Raag One</h1>
  <p>Headphones for people who like the room</p>
  <table>
    <tr><th scope="row">Weight</th><td>218 g</td></tr>
    <tr><th scope="row">One charge</th><td>40 hours</td></tr>
    <tr><th scope="row">Microphones</th><td>6</td></tr>
    <tr><th scope="row">Cushions</th><td>washable</td></tr>
  </table>
</div>` } },
    { h: { en: 'Data sheet of a product: Vayu GT', hi: 'Product ki data sheet: Vayu GT' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Data sheet of a product.** Paper: 210 × 297mm, no margin. Colours: ground \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, second \`#28224a\`.

- Text on it, in this order: \`Vayu GT\`, \`The wind has a new shape\`, \`Range\`, \`612 km\`, \`0 to 100\`, \`3 seconds\`, \`Charging\`, \`18 minutes\`, \`Seats\`, \`4, two for children\`.
- Pictures: \`photos/car.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Product ki data sheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, doosra \`#28224a\`.

- Uspar text, isi kram mein: \`Vayu GT\`, \`The wind has a new shape\`, \`Range\`, \`612 km\`, \`0 to 100\`, \`3 seconds\`, \`Charging\`, \`18 minutes\`, \`Seats\`, \`4, two for children\`.
- Pictures: \`photos/car.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Vayu GT\\")","This text is missing: Vayu GT","Ye text nahi mila: Vayu GT"],["js:has(\\"The wind has a new shape\\")","This text is missing: The wind has a new shape","Ye text nahi mila: The wind has a new shape"],["js:has(\\"Range\\")","This text is missing: Range","Ye text nahi mila: Range"],["js:has(\\"612 km\\")","This text is missing: 612 km","Ye text nahi mila: 612 km"],["js:has(\\"0 to 100\\")","This text is missing: 0 to 100","Ye text nahi mila: 0 to 100"],["js:has(\\"3 seconds\\")","This text is missing: 3 seconds","Ye text nahi mila: 3 seconds"],["js:has(\\"Charging\\")","This text is missing: Charging","Ye text nahi mila: Charging"],["js:has(\\"18 minutes\\")","This text is missing: 18 minutes","Ye text nahi mila: 18 minutes"],["js:has(\\"Seats\\")","This text is missing: Seats","Ye text nahi mila: Seats"],["js:has(\\"4, two for children\\")","This text is missing: 4, two for children","Ye text nahi mila: 4, two for children"],["js:SRC.includes('photos/car.jpg')","Use the picture photos/car.jpg","Picture photos/car.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#ff9d5c')","Use the accent colour #ff9d5c","Accent rang #ff9d5c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #15122b; color: #f5efff; font-family: system-ui, sans-serif; }
  img { display: block; width: 100%; height: 120mm; object-fit: cover; }
  h1, p, table { margin: 8mm 18mm 0; }
  h1 { font-size: 40pt; line-height: 1; }
  p { color: #ff9d5c; font-size: 15pt; }
  table { width: 174mm; border-collapse: collapse; }
  td, th { text-align: left; padding: 4mm 0; border-top: 0.3mm solid #ff9d5c; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <img src="photos/car.jpg" alt="Vayu GT">
  <h1>Vayu GT</h1>
  <p>The wind has a new shape</p>
  <table>
    <tr><th scope="row">Range</th><td>612 km</td></tr>
    <tr><th scope="row">0 to 100</th><td>3 seconds</td></tr>
    <tr><th scope="row">Charging</th><td>18 minutes</td></tr>
    <tr><th scope="row">Seats</th><td>4, two for children</td></tr>
  </table>
</div>` } },
    { h: { en: 'Data sheet of a product: Meridian 40', hi: 'Product ki data sheet: Meridian 40' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Data sheet of a product.** Paper: 210 × 297mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`Meridian 40\`, \`Tells one thing for eighty years\`, \`Case\`, \`40 mm, steel\`, \`Movement\`, \`by hand, 42 hours\`, \`Glass\`, \`sapphire\`.
- Pictures: \`photos/watch.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Product ki data sheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`Meridian 40\`, \`Tells one thing for eighty years\`, \`Case\`, \`40 mm, steel\`, \`Movement\`, \`by hand, 42 hours\`, \`Glass\`, \`sapphire\`.
- Pictures: \`photos/watch.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Meridian 40\\")","This text is missing: Meridian 40","Ye text nahi mila: Meridian 40"],["js:has(\\"Tells one thing for eighty years\\")","This text is missing: Tells one thing for eighty years","Ye text nahi mila: Tells one thing for eighty years"],["js:has(\\"Case\\")","This text is missing: Case","Ye text nahi mila: Case"],["js:has(\\"40 mm, steel\\")","This text is missing: 40 mm, steel","Ye text nahi mila: 40 mm, steel"],["js:has(\\"Movement\\")","This text is missing: Movement","Ye text nahi mila: Movement"],["js:has(\\"by hand, 42 hours\\")","This text is missing: by hand, 42 hours","Ye text nahi mila: by hand, 42 hours"],["js:has(\\"Glass\\")","This text is missing: Glass","Ye text nahi mila: Glass"],["js:has(\\"sapphire\\")","This text is missing: sapphire","Ye text nahi mila: sapphire"],["js:SRC.includes('photos/watch.jpg')","Use the picture photos/watch.jpg","Picture photos/watch.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: system-ui, sans-serif; }
  img { display: block; width: 100%; height: 120mm; object-fit: cover; }
  h1, p, table { margin: 8mm 18mm 0; }
  h1 { font-size: 40pt; line-height: 1; }
  p { color: #a07a2c; font-size: 15pt; }
  table { width: 174mm; border-collapse: collapse; }
  td, th { text-align: left; padding: 4mm 0; border-top: 0.3mm solid #a07a2c; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <img src="photos/watch.jpg" alt="Meridian 40">
  <h1>Meridian 40</h1>
  <p>Tells one thing for eighty years</p>
  <table>
    <tr><th scope="row">Case</th><td>40 mm, steel</td></tr>
    <tr><th scope="row">Movement</th><td>by hand, 42 hours</td></tr>
    <tr><th scope="row">Glass</th><td>sapphire</td></tr>
  </table>
</div>` } },
    { h: { en: 'Brochure of a house: Villa with a long pool', hi: 'Ghar ka brochure: Villa with a long pool' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Brochure of a house.** Paper: 297 × 210mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`Villa with a long pool\`, \`₹3.1 crore\`, \`4 rooms, 310 m²\`, \`Built in 2024\`, \`Sea in 300 steps\`.
- Pictures: \`photos/villa.jpg\`, \`photos/room.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Ghar ka brochure.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`Villa with a long pool\`, \`₹3.1 crore\`, \`4 rooms, 310 m²\`, \`Built in 2024\`, \`Sea in 300 steps\`.
- Pictures: \`photos/villa.jpg\`, \`photos/room.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Villa with a long pool\\")","This text is missing: Villa with a long pool","Ye text nahi mila: Villa with a long pool"],["js:has(\\"₹3.1 crore\\")","This text is missing: ₹3.1 crore","Ye text nahi mila: ₹3.1 crore"],["js:has(\\"4 rooms, 310 m²\\")","This text is missing: 4 rooms, 310 m²","Ye text nahi mila: 4 rooms, 310 m²"],["js:has(\\"Built in 2024\\")","This text is missing: Built in 2024","Ye text nahi mila: Built in 2024"],["js:has(\\"Sea in 300 steps\\")","This text is missing: Sea in 300 steps","Ye text nahi mila: Sea in 300 steps"],["js:SRC.includes('photos/villa.jpg')","Use the picture photos/villa.jpg","Picture photos/villa.jpg lagao"],["js:SRC.includes('photos/room.jpg')","Use the picture photos/room.jpg","Picture photos/room.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: Georgia, serif; display: grid; grid-template-columns: 1.5fr 1fr; grid-template-rows: 1fr 80mm; gap: 4mm; padding: 4mm; }
  .big { grid-row: 1 / 3; background: url(photos/villa.jpg) center / cover; }
  .small { background: url(photos/room.jpg) center / cover; }
  main { padding: 8mm; }
  h1 { font-size: 30pt; line-height: 1; margin: 0; }
  strong { font-size: 18pt; color: #a07a2c; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <div class="big"></div>
  <main><h1>Villa with a long pool</h1><strong>₹3.1 crore</strong>
  <ul>
    <li>4 rooms, 310 m²</li>
    <li>Built in 2024</li>
    <li>Sea in 300 steps</li>
  </ul></main>
  <div class="small"></div>
</div>` } },
    { h: { en: 'Brochure of a house: House at the forest', hi: 'Ghar ka brochure: House at the forest' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Brochure of a house.** Paper: 297 × 210mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`House at the forest\`, \`₹2.2 crore\`, \`3 rooms and a stove\`, \`Own well\`, \`Neighbours: owls\`.
- Pictures: \`photos/forest.jpg\`, \`photos/larch.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Ghar ka brochure.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`House at the forest\`, \`₹2.2 crore\`, \`3 rooms and a stove\`, \`Own well\`, \`Neighbours: owls\`.
- Pictures: \`photos/forest.jpg\`, \`photos/larch.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"House at the forest\\")","This text is missing: House at the forest","Ye text nahi mila: House at the forest"],["js:has(\\"₹2.2 crore\\")","This text is missing: ₹2.2 crore","Ye text nahi mila: ₹2.2 crore"],["js:has(\\"3 rooms and a stove\\")","This text is missing: 3 rooms and a stove","Ye text nahi mila: 3 rooms and a stove"],["js:has(\\"Own well\\")","This text is missing: Own well","Ye text nahi mila: Own well"],["js:has(\\"Neighbours: owls\\")","This text is missing: Neighbours: owls","Ye text nahi mila: Neighbours: owls"],["js:SRC.includes('photos/forest.jpg')","Use the picture photos/forest.jpg","Picture photos/forest.jpg lagao"],["js:SRC.includes('photos/larch.jpg')","Use the picture photos/larch.jpg","Picture photos/larch.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: Georgia, serif; display: grid; grid-template-columns: 1.5fr 1fr; grid-template-rows: 1fr 80mm; gap: 4mm; padding: 4mm; }
  .big { grid-row: 1 / 3; background: url(photos/forest.jpg) center / cover; }
  .small { background: url(photos/larch.jpg) center / cover; }
  main { padding: 8mm; }
  h1 { font-size: 30pt; line-height: 1; margin: 0; }
  strong { font-size: 18pt; color: #3f7a4d; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <div class="big"></div>
  <main><h1>House at the forest</h1><strong>₹2.2 crore</strong>
  <ul>
    <li>3 rooms and a stove</li>
    <li>Own well</li>
    <li>Neighbours: owls</li>
  </ul></main>
  <div class="small"></div>
</div>` } },
    { h: { en: 'Floor plan: Flat above the park, 62 m²', hi: 'Floor plan: Flat above the park, 62 m²' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Floor plan.** Paper: 210 × 210mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Flat above the park, 62 m²\`, \`Living\`, \`Kitchen\`, \`Bath\`, \`Hall\`, \`Bed\`, \`Balcony\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Floor plan.** Kaagaz: 210 × 210mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Flat above the park, 62 m²\`, \`Living\`, \`Kitchen\`, \`Bath\`, \`Hall\`, \`Bed\`, \`Balcony\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Flat above the park, 62 m²\\")","This text is missing: Flat above the park, 62 m²","Ye text nahi mila: Flat above the park, 62 m²"],["js:has(\\"Living\\")","This text is missing: Living","Ye text nahi mila: Living"],["js:has(\\"Kitchen\\")","This text is missing: Kitchen","Ye text nahi mila: Kitchen"],["js:has(\\"Bath\\")","This text is missing: Bath","Ye text nahi mila: Bath"],["js:has(\\"Hall\\")","This text is missing: Hall","Ye text nahi mila: Hall"],["js:has(\\"Bed\\")","This text is missing: Bed","Ye text nahi mila: Bed"],["js:has(\\"Balcony\\")","This text is missing: Balcony","Ye text nahi mila: Balcony"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+210mm/","@page needs size: 210mm 210mm","@page ko size: 210mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"]]);`, solution: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 209.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 24pt; margin: 0 0 6mm; }
  svg { width: 100%; }
  rect { fill: #dbe3ea; stroke: #1f2a36; stroke-width: 2; }
  text { font-size: 7px; text-anchor: middle; dominant-baseline: middle; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Flat above the park, 62 m²</h1>
  <svg viewBox="0 0 200 150">
    <rect x="5" y="5" width="110" height="80"/><text x="60" y="45">Living</text>
    <rect x="115" y="5" width="80" height="50"/><text x="155" y="30">Kitchen</text>
    <rect x="115" y="55" width="40" height="30"/><text x="135" y="70">Bath</text>
    <rect x="155" y="55" width="40" height="30"/><text x="175" y="70">Hall</text>
    <rect x="5" y="85" width="110" height="60"/><text x="60" y="115">Bed</text>
    <rect x="115" y="85" width="80" height="60"/><text x="155" y="115">Balcony</text>
  </svg>
</div>` } },
    { h: { en: 'Floor plan: Our classroom', hi: 'Floor plan: Our classroom' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Floor plan.** Paper: 210 × 210mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`Our classroom\`, \`Board\`, \`Teacher\`, \`Row 1\`, \`Row 2\`, \`Reading corner\`, \`Plants\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Floor plan.** Kaagaz: 210 × 210mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`Our classroom\`, \`Board\`, \`Teacher\`, \`Row 1\`, \`Row 2\`, \`Reading corner\`, \`Plants\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Our classroom\\")","This text is missing: Our classroom","Ye text nahi mila: Our classroom"],["js:has(\\"Board\\")","This text is missing: Board","Ye text nahi mila: Board"],["js:has(\\"Teacher\\")","This text is missing: Teacher","Ye text nahi mila: Teacher"],["js:has(\\"Row 1\\")","This text is missing: Row 1","Ye text nahi mila: Row 1"],["js:has(\\"Row 2\\")","This text is missing: Row 2","Ye text nahi mila: Row 2"],["js:has(\\"Reading corner\\")","This text is missing: Reading corner","Ye text nahi mila: Reading corner"],["js:has(\\"Plants\\")","This text is missing: Plants","Ye text nahi mila: Plants"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+210mm/","@page needs size: 210mm 210mm","@page ko size: 210mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"]]);`, solution: `<style>
  @page { size: 210mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 209.8mm; overflow: hidden; background: #effaf5; color: #12403a; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 24pt; margin: 0 0 6mm; }
  svg { width: 100%; }
  rect { fill: #cdeee2; stroke: #12403a; stroke-width: 2; }
  text { font-size: 7px; text-anchor: middle; dominant-baseline: middle; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Our classroom</h1>
  <svg viewBox="0 0 200 150">
    <rect x="40" y="5" width="120" height="14"/><text x="100" y="12">Board</text>
    <rect x="80" y="30" width="40" height="18"/><text x="100" y="39">Teacher</text>
    <rect x="10" y="62" width="180" height="18"/><text x="100" y="71">Row 1</text>
    <rect x="10" y="90" width="180" height="18"/><text x="100" y="99">Row 2</text>
    <rect x="10" y="118" width="80" height="27"/><text x="50" y="131.5">Reading corner</text>
    <rect x="100" y="118" width="90" height="27"/><text x="145" y="131.5">Plants</text>
  </svg>
</div>` } },
    { h: { en: 'Page of photos: One week by the sea', hi: 'Photos ka page: One week by the sea' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Page of photos.** Paper: 297 × 210mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`One week by the sea\`.
- Pictures: \`photos/sea.jpg\`, \`photos/cafe.jpg\`, \`photos/croissant.jpg\`, \`photos/hills.jpg\`, \`photos/cup.jpg\`, \`photos/cat.jpg\`, \`photos/desk.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Photos ka page.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`One week by the sea\`.
- Pictures: \`photos/sea.jpg\`, \`photos/cafe.jpg\`, \`photos/croissant.jpg\`, \`photos/hills.jpg\`, \`photos/cup.jpg\`, \`photos/cat.jpg\`, \`photos/desk.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"One week by the sea\\")","This text is missing: One week by the sea","Ye text nahi mila: One week by the sea"],["js:SRC.includes('photos/sea.jpg')","Use the picture photos/sea.jpg","Picture photos/sea.jpg lagao"],["js:SRC.includes('photos/cafe.jpg')","Use the picture photos/cafe.jpg","Picture photos/cafe.jpg lagao"],["js:SRC.includes('photos/croissant.jpg')","Use the picture photos/croissant.jpg","Picture photos/croissant.jpg lagao"],["js:SRC.includes('photos/hills.jpg')","Use the picture photos/hills.jpg","Picture photos/hills.jpg lagao"],["js:SRC.includes('photos/cup.jpg')","Use the picture photos/cup.jpg","Picture photos/cup.jpg lagao"],["js:SRC.includes('photos/cat.jpg')","Use the picture photos/cat.jpg","Picture photos/cat.jpg lagao"],["js:SRC.includes('photos/desk.jpg')","Use the picture photos/desk.jpg","Picture photos/desk.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: Georgia, serif; display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(3, 1fr); gap: 3mm; padding: 6mm; }
  img { width: 100%; height: 100%; object-fit: cover; min-height: 0; }
  img:nth-child(1) { grid-column: span 2; grid-row: span 2; }
  img:nth-child(4) { grid-row: span 2; }
  h1 { margin: 0; display: grid; place-content: center; text-align: center; color: #a07a2c; font-size: 26pt; line-height: 1; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <img src="photos/sea.jpg" alt="">
  <img src="photos/cafe.jpg" alt="">
  <img src="photos/croissant.jpg" alt="">
  <img src="photos/hills.jpg" alt="">
  <img src="photos/cup.jpg" alt="">
  <img src="photos/cat.jpg" alt="">
  <img src="photos/desk.jpg" alt="">
  <h1>One week by the sea</h1>
</div>` } },
    { h: { en: 'Page of photos: Things that shine', hi: 'Photos ka page: Things that shine' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Page of photos.** Paper: 297 × 210mm, no margin. Colours: ground \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, second \`#1b2a44\`.

- Text on it, in this order: \`Things that shine\`.
- Pictures: \`photos/ring.jpg\`, \`photos/watch.jpg\`, \`photos/perfume.jpg\`, \`photos/headphones.jpg\`, \`photos/car.jpg\`, \`photos/stars.jpg\`, \`photos/serum.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Photos ka page.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, doosra \`#1b2a44\`.

- Uspar text, isi kram mein: \`Things that shine\`.
- Pictures: \`photos/ring.jpg\`, \`photos/watch.jpg\`, \`photos/perfume.jpg\`, \`photos/headphones.jpg\`, \`photos/car.jpg\`, \`photos/stars.jpg\`, \`photos/serum.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Things that shine\\")","This text is missing: Things that shine","Ye text nahi mila: Things that shine"],["js:SRC.includes('photos/ring.jpg')","Use the picture photos/ring.jpg","Picture photos/ring.jpg lagao"],["js:SRC.includes('photos/watch.jpg')","Use the picture photos/watch.jpg","Picture photos/watch.jpg lagao"],["js:SRC.includes('photos/perfume.jpg')","Use the picture photos/perfume.jpg","Picture photos/perfume.jpg lagao"],["js:SRC.includes('photos/headphones.jpg')","Use the picture photos/headphones.jpg","Picture photos/headphones.jpg lagao"],["js:SRC.includes('photos/car.jpg')","Use the picture photos/car.jpg","Picture photos/car.jpg lagao"],["js:SRC.includes('photos/stars.jpg')","Use the picture photos/stars.jpg","Picture photos/stars.jpg lagao"],["js:SRC.includes('photos/serum.jpg')","Use the picture photos/serum.jpg","Picture photos/serum.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the accent colour #c9a45c","Accent rang #c9a45c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #0f1a2b; color: #f3ead7; font-family: Georgia, serif; display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(3, 1fr); gap: 3mm; padding: 6mm; }
  img { width: 100%; height: 100%; object-fit: cover; min-height: 0; }
  img:nth-child(1) { grid-column: span 2; grid-row: span 2; }
  img:nth-child(4) { grid-row: span 2; }
  h1 { margin: 0; display: grid; place-content: center; text-align: center; color: #c9a45c; font-size: 26pt; line-height: 1; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <img src="photos/ring.jpg" alt="">
  <img src="photos/watch.jpg" alt="">
  <img src="photos/perfume.jpg" alt="">
  <img src="photos/headphones.jpg" alt="">
  <img src="photos/car.jpg" alt="">
  <img src="photos/stars.jpg" alt="">
  <img src="photos/serum.jpg" alt="">
  <h1>Things that shine</h1>
</div>` } },
  ],
};
