export default {
  id: 'pdf-lib-food-1',
  title: { en: 'PDFs: Menus, recipes, labels 1', hi: 'PDF: Menu, recipe, label 1' },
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
    { h: { en: 'Restaurant menu: Banyan Kitchen', hi: 'Restaurant menu: Banyan Kitchen' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Restaurant menu.** Paper: 210 × 297mm, no margin. Colours: ground \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, second \`#eddccf\`.

- Text on it, in this order: \`Banyan Kitchen\`, \`Small\`, \`Pepper soup\`, \`140\`, \`Banana flower fritters\`, \`180\`, \`Big\`, \`Rice with seven things\`, \`320\`, \`Fish in a leaf\`, \`480\`, \`Sweet\`, \`Jackfruit payasam\`, \`160\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Restaurant menu.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, doosra \`#eddccf\`.

- Uspar text, isi kram mein: \`Banyan Kitchen\`, \`Small\`, \`Pepper soup\`, \`140\`, \`Banana flower fritters\`, \`180\`, \`Big\`, \`Rice with seven things\`, \`320\`, \`Fish in a leaf\`, \`480\`, \`Sweet\`, \`Jackfruit payasam\`, \`160\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Banyan Kitchen\\")","This text is missing: Banyan Kitchen","Ye text nahi mila: Banyan Kitchen"],["js:has(\\"Small\\")","This text is missing: Small","Ye text nahi mila: Small"],["js:has(\\"Pepper soup\\")","This text is missing: Pepper soup","Ye text nahi mila: Pepper soup"],["js:has(\\"140\\")","This text is missing: 140","Ye text nahi mila: 140"],["js:has(\\"Banana flower fritters\\")","This text is missing: Banana flower fritters","Ye text nahi mila: Banana flower fritters"],["js:has(\\"180\\")","This text is missing: 180","Ye text nahi mila: 180"],["js:has(\\"Big\\")","This text is missing: Big","Ye text nahi mila: Big"],["js:has(\\"Rice with seven things\\")","This text is missing: Rice with seven things","Ye text nahi mila: Rice with seven things"],["js:has(\\"320\\")","This text is missing: 320","Ye text nahi mila: 320"],["js:has(\\"Fish in a leaf\\")","This text is missing: Fish in a leaf","Ye text nahi mila: Fish in a leaf"],["js:has(\\"480\\")","This text is missing: 480","Ye text nahi mila: 480"],["js:has(\\"Sweet\\")","This text is missing: Sweet","Ye text nahi mila: Sweet"],["js:has(\\"Jackfruit payasam\\")","This text is missing: Jackfruit payasam","Ye text nahi mila: Jackfruit payasam"],["js:has(\\"160\\")","This text is missing: 160","Ye text nahi mila: 160"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a4343a')","Use the accent colour #a4343a","Accent rang #a4343a lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #faf6ee; color: #3b1f1b; font-family: Georgia, serif; padding: 22mm 30mm; }
  h1 { font-size: 46pt; font-weight: 400; text-align: center; margin: 0 0 12mm; color: #a4343a; }
  h2 { font-size: 16pt; font-variant: small-caps; text-align: center; }
  dl div { display: flex; justify-content: space-between; border-bottom: 0.3mm dotted #a4343a; padding: 2.5mm 0; font-size: 13pt; }
  dd { margin: 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Banyan Kitchen</h1>
  <section>
    <h2>Small</h2>
    <dl>
      <div><dt>Pepper soup</dt><dd>140</dd></div>
      <div><dt>Banana flower fritters</dt><dd>180</dd></div>
    </dl>
  </section>
  <section>
    <h2>Big</h2>
    <dl>
      <div><dt>Rice with seven things</dt><dd>320</dd></div>
      <div><dt>Fish in a leaf</dt><dd>480</dd></div>
    </dl>
  </section>
  <section>
    <h2>Sweet</h2>
    <dl>
      <div><dt>Jackfruit payasam</dt><dd>160</dd></div>
    </dl>
  </section>
</div>` } },
    { h: { en: 'Restaurant menu: Table Nineteen', hi: 'Restaurant menu: Table Nineteen' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Restaurant menu.** Paper: 210 × 297mm, no margin. Colours: ground \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, second \`#1b2a44\`.

- Text on it, in this order: \`Table Nineteen\`, \`First\`, \`Smoked tomato\`, \`one spoon\`, \`Bread, still loud\`, \`to share\`, \`Then\`, \`Lentils, 14 hours\`, \`a bowl\`, \`Mango and salt\`, \`to end\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Restaurant menu.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, doosra \`#1b2a44\`.

- Uspar text, isi kram mein: \`Table Nineteen\`, \`First\`, \`Smoked tomato\`, \`one spoon\`, \`Bread, still loud\`, \`to share\`, \`Then\`, \`Lentils, 14 hours\`, \`a bowl\`, \`Mango and salt\`, \`to end\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Table Nineteen\\")","This text is missing: Table Nineteen","Ye text nahi mila: Table Nineteen"],["js:has(\\"First\\")","This text is missing: First","Ye text nahi mila: First"],["js:has(\\"Smoked tomato\\")","This text is missing: Smoked tomato","Ye text nahi mila: Smoked tomato"],["js:has(\\"one spoon\\")","This text is missing: one spoon","Ye text nahi mila: one spoon"],["js:has(\\"Bread, still loud\\")","This text is missing: Bread, still loud","Ye text nahi mila: Bread, still loud"],["js:has(\\"to share\\")","This text is missing: to share","Ye text nahi mila: to share"],["js:has(\\"Then\\")","This text is missing: Then","Ye text nahi mila: Then"],["js:has(\\"Lentils, 14 hours\\")","This text is missing: Lentils, 14 hours","Ye text nahi mila: Lentils, 14 hours"],["js:has(\\"a bowl\\")","This text is missing: a bowl","Ye text nahi mila: a bowl"],["js:has(\\"Mango and salt\\")","This text is missing: Mango and salt","Ye text nahi mila: Mango and salt"],["js:has(\\"to end\\")","This text is missing: to end","Ye text nahi mila: to end"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the accent colour #c9a45c","Accent rang #c9a45c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #0f1a2b; color: #f3ead7; font-family: Georgia, serif; padding: 22mm 30mm; }
  h1 { font-size: 46pt; font-weight: 400; text-align: center; margin: 0 0 12mm; color: #c9a45c; }
  h2 { font-size: 16pt; font-variant: small-caps; text-align: center; }
  dl div { display: flex; justify-content: space-between; border-bottom: 0.3mm dotted #c9a45c; padding: 2.5mm 0; font-size: 13pt; }
  dd { margin: 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Table Nineteen</h1>
  <section>
    <h2>First</h2>
    <dl>
      <div><dt>Smoked tomato</dt><dd>one spoon</dd></div>
      <div><dt>Bread, still loud</dt><dd>to share</dd></div>
    </dl>
  </section>
  <section>
    <h2>Then</h2>
    <dl>
      <div><dt>Lentils, 14 hours</dt><dd>a bowl</dd></div>
      <div><dt>Mango and salt</dt><dd>to end</dd></div>
    </dl>
  </section>
</div>` } },
    { h: { en: 'Restaurant menu: Green Gram', hi: 'Restaurant menu: Green Gram' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Restaurant menu.** Paper: 210 × 297mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Green Gram\`, \`From the roof\`, \`Leaves of today\`, \`150\`, \`Beans, lemon\`, \`170\`, \`From the pot\`, \`Millet and pumpkin\`, \`240\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Restaurant menu.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Green Gram\`, \`From the roof\`, \`Leaves of today\`, \`150\`, \`Beans, lemon\`, \`170\`, \`From the pot\`, \`Millet and pumpkin\`, \`240\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Green Gram\\")","This text is missing: Green Gram","Ye text nahi mila: Green Gram"],["js:has(\\"From the roof\\")","This text is missing: From the roof","Ye text nahi mila: From the roof"],["js:has(\\"Leaves of today\\")","This text is missing: Leaves of today","Ye text nahi mila: Leaves of today"],["js:has(\\"150\\")","This text is missing: 150","Ye text nahi mila: 150"],["js:has(\\"Beans, lemon\\")","This text is missing: Beans, lemon","Ye text nahi mila: Beans, lemon"],["js:has(\\"170\\")","This text is missing: 170","Ye text nahi mila: 170"],["js:has(\\"From the pot\\")","This text is missing: From the pot","Ye text nahi mila: From the pot"],["js:has(\\"Millet and pumpkin\\")","This text is missing: Millet and pumpkin","Ye text nahi mila: Millet and pumpkin"],["js:has(\\"240\\")","This text is missing: 240","Ye text nahi mila: 240"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: Georgia, serif; padding: 22mm 30mm; }
  h1 { font-size: 46pt; font-weight: 400; text-align: center; margin: 0 0 12mm; color: #3f7a4d; }
  h2 { font-size: 16pt; font-variant: small-caps; text-align: center; }
  dl div { display: flex; justify-content: space-between; border-bottom: 0.3mm dotted #3f7a4d; padding: 2.5mm 0; font-size: 13pt; }
  dd { margin: 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Green Gram</h1>
  <section>
    <h2>From the roof</h2>
    <dl>
      <div><dt>Leaves of today</dt><dd>150</dd></div>
      <div><dt>Beans, lemon</dt><dd>170</dd></div>
    </dl>
  </section>
  <section>
    <h2>From the pot</h2>
    <dl>
      <div><dt>Millet and pumpkin</dt><dd>240</dd></div>
    </dl>
  </section>
</div>` } },
    { h: { en: 'Drinks card: After dark', hi: 'Drinks card: After dark' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Drinks card.** Paper: 99 × 150mm, no margin. Colours: ground \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, second \`#28224a\`.

- Text on it, in this order: \`After dark\`, \`Moonwater\`, \`coconut, lime, salt\`, \`160\`, \`Red shift\`, \`pomegranate, ginger\`, \`180\`, \`Slow orbit\`, \`cold tea, orange peel\`, \`140\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Drinks card.** Kaagaz: 99 × 150mm, margin nahi. Rang: zameen \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, doosra \`#28224a\`.

- Uspar text, isi kram mein: \`After dark\`, \`Moonwater\`, \`coconut, lime, salt\`, \`160\`, \`Red shift\`, \`pomegranate, ginger\`, \`180\`, \`Slow orbit\`, \`cold tea, orange peel\`, \`140\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"After dark\\")","This text is missing: After dark","Ye text nahi mila: After dark"],["js:has(\\"Moonwater\\")","This text is missing: Moonwater","Ye text nahi mila: Moonwater"],["js:has(\\"coconut, lime, salt\\")","This text is missing: coconut, lime, salt","Ye text nahi mila: coconut, lime, salt"],["js:has(\\"160\\")","This text is missing: 160","Ye text nahi mila: 160"],["js:has(\\"Red shift\\")","This text is missing: Red shift","Ye text nahi mila: Red shift"],["js:has(\\"pomegranate, ginger\\")","This text is missing: pomegranate, ginger","Ye text nahi mila: pomegranate, ginger"],["js:has(\\"180\\")","This text is missing: 180","Ye text nahi mila: 180"],["js:has(\\"Slow orbit\\")","This text is missing: Slow orbit","Ye text nahi mila: Slow orbit"],["js:has(\\"cold tea, orange peel\\")","This text is missing: cold tea, orange peel","Ye text nahi mila: cold tea, orange peel"],["js:has(\\"140\\")","This text is missing: 140","Ye text nahi mila: 140"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*99mm\\\\s+150mm/","@page needs size: 99mm 150mm","@page ko size: 99mm 150mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#ff9d5c')","Use the accent colour #ff9d5c","Accent rang #ff9d5c lagao"]]);`, solution: `<style>
  @page { size: 99mm 150mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 99mm; height: 149.8mm; overflow: hidden; background: #15122b; color: #f5efff; font-family: system-ui, sans-serif; padding: 10mm; text-align: center; }
  h1 { font-size: 26pt; line-height: 1; color: #ff9d5c; }
  ul { list-style: none; padding: 0; }
  li { margin: 8mm 0; }
  li strong { font-size: 14pt; }
  li b { color: #ff9d5c; }
  @media screen { body { zoom: 0.80; } }
</style>
<div class="sheet">
  <h1>After dark</h1>
  <ul>
    <li><strong>Moonwater</strong><br>coconut, lime, salt<br><b>160</b></li>
    <li><strong>Red shift</strong><br>pomegranate, ginger<br><b>180</b></li>
    <li><strong>Slow orbit</strong><br>cold tea, orange peel<br><b>140</b></li>
  </ul>
</div>` } },
    { h: { en: 'Drinks card: Cold and green', hi: 'Drinks card: Cold and green' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Drinks card.** Paper: 99 × 150mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`Cold and green\`, \`Cucumber fizz\`, \`mint, black salt\`, \`120\`, \`Raw mango\`, \`cumin, ice\`, \`110\`, \`Basil lemonade\`, \`from the roof\`, \`130\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Drinks card.** Kaagaz: 99 × 150mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`Cold and green\`, \`Cucumber fizz\`, \`mint, black salt\`, \`120\`, \`Raw mango\`, \`cumin, ice\`, \`110\`, \`Basil lemonade\`, \`from the roof\`, \`130\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Cold and green\\")","This text is missing: Cold and green","Ye text nahi mila: Cold and green"],["js:has(\\"Cucumber fizz\\")","This text is missing: Cucumber fizz","Ye text nahi mila: Cucumber fizz"],["js:has(\\"mint, black salt\\")","This text is missing: mint, black salt","Ye text nahi mila: mint, black salt"],["js:has(\\"120\\")","This text is missing: 120","Ye text nahi mila: 120"],["js:has(\\"Raw mango\\")","This text is missing: Raw mango","Ye text nahi mila: Raw mango"],["js:has(\\"cumin, ice\\")","This text is missing: cumin, ice","Ye text nahi mila: cumin, ice"],["js:has(\\"110\\")","This text is missing: 110","Ye text nahi mila: 110"],["js:has(\\"Basil lemonade\\")","This text is missing: Basil lemonade","Ye text nahi mila: Basil lemonade"],["js:has(\\"from the roof\\")","This text is missing: from the roof","Ye text nahi mila: from the roof"],["js:has(\\"130\\")","This text is missing: 130","Ye text nahi mila: 130"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*99mm\\\\s+150mm/","@page needs size: 99mm 150mm","@page ko size: 99mm 150mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 99mm 150mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 99mm; height: 149.8mm; overflow: hidden; background: #effaf5; color: #12403a; font-family: system-ui, sans-serif; padding: 10mm; text-align: center; }
  h1 { font-size: 26pt; line-height: 1; color: #159a7c; }
  ul { list-style: none; padding: 0; }
  li { margin: 8mm 0; }
  li strong { font-size: 14pt; }
  li b { color: #159a7c; }
  @media screen { body { zoom: 0.80; } }
</style>
<div class="sheet">
  <h1>Cold and green</h1>
  <ul>
    <li><strong>Cucumber fizz</strong><br>mint, black salt<br><b>120</b></li>
    <li><strong>Raw mango</strong><br>cumin, ice<br><b>110</b></li>
    <li><strong>Basil lemonade</strong><br>from the roof<br><b>130</b></li>
  </ul>
</div>` } },
    { h: { en: 'Table tent (fold it): Reserved', hi: 'Table tent (mod ke rakho): Reserved' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Table tent (fold it).** Paper: 105 × 210mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`Reserved\`, \`for somebody very hungry\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Table tent (mod ke rakho).** Kaagaz: 105 × 210mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`Reserved\`, \`for somebody very hungry\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Reserved\\")","This text is missing: Reserved","Ye text nahi mila: Reserved"],["js:has(\\"for somebody very hungry\\")","This text is missing: for somebody very hungry","Ye text nahi mila: for somebody very hungry"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*105mm\\\\s+210mm/","@page needs size: 105mm 210mm","@page ko size: 105mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#f0693c')","Use the accent colour #f0693c","Accent rang #f0693c lagao"]]);`, solution: `<style>
  @page { size: 105mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 105mm; height: 209.8mm; overflow: hidden; background: #fff1e8; color: #5b2e20; font-family: system-ui, sans-serif; display: grid; grid-template-rows: 1fr 1fr; }
  .sheet div { display: grid; place-content: center; text-align: center; padding: 8mm; }
  .up { transform: rotate(180deg); background: #f0693c; color: #fff1e8; }
  h1 { font-size: 30pt; line-height: 1; margin: 0; }
  @media screen { body { zoom: 0.76; } }
</style>
<div class="sheet">
  <div class="up"><h1>Reserved</h1><p>for somebody very hungry</p></div>
  <div><h1>Reserved</h1><p>for somebody very hungry</p></div>
</div>` } },
    { h: { en: 'Table tent (fold it): No Wi-Fi', hi: 'Table tent (mod ke rakho): No Wi-Fi' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Table tent (fold it).** Paper: 105 × 210mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`No Wi-Fi\`, \`Talk to each other. Pretend it is 1995.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Table tent (mod ke rakho).** Kaagaz: 105 × 210mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`No Wi-Fi\`, \`Talk to each other. Pretend it is 1995.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"No Wi-Fi\\")","This text is missing: No Wi-Fi","Ye text nahi mila: No Wi-Fi"],["js:has(\\"Talk to each other. Pretend it is 1995.\\")","This text is missing: Talk to each other. Pretend it is 1995.","Ye text nahi mila: Talk to each other. Pretend it is 1995."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*105mm\\\\s+210mm/","@page needs size: 105mm 210mm","@page ko size: 105mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 105mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 105mm; height: 209.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; display: grid; grid-template-rows: 1fr 1fr; }
  .sheet div { display: grid; place-content: center; text-align: center; padding: 8mm; }
  .up { transform: rotate(180deg); background: #0f86b3; color: #eef7fb; }
  h1 { font-size: 30pt; line-height: 1; margin: 0; }
  @media screen { body { zoom: 0.76; } }
</style>
<div class="sheet">
  <div class="up"><h1>No Wi-Fi</h1><p>Talk to each other. Pretend it is 1995.</p></div>
  <div><h1>No Wi-Fi</h1><p>Talk to each other. Pretend it is 1995.</p></div>
</div>` } },
    { h: { en: 'Table tent (fold it): Mango today', hi: 'Table tent (mod ke rakho): Mango today' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Table tent (fold it).** Paper: 105 × 210mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`Mango today\`, \`with chilli and salt, 90\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Table tent (mod ke rakho).** Kaagaz: 105 × 210mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`Mango today\`, \`with chilli and salt, 90\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Mango today\\")","This text is missing: Mango today","Ye text nahi mila: Mango today"],["js:has(\\"with chilli and salt, 90\\")","This text is missing: with chilli and salt, 90","Ye text nahi mila: with chilli and salt, 90"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*105mm\\\\s+210mm/","@page needs size: 105mm 210mm","@page ko size: 105mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 105mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 105mm; height: 209.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: system-ui, sans-serif; display: grid; grid-template-rows: 1fr 1fr; }
  .sheet div { display: grid; place-content: center; text-align: center; padding: 8mm; }
  .up { transform: rotate(180deg); background: #c98f00; color: #fff8df; }
  h1 { font-size: 30pt; line-height: 1; margin: 0; }
  @media screen { body { zoom: 0.76; } }
</style>
<div class="sheet">
  <div class="up"><h1>Mango today</h1><p>with chilli and salt, 90</p></div>
  <div><h1>Mango today</h1><p>with chilli and salt, 90</p></div>
</div>` } },
    { h: { en: 'Recipe card: Strawberry jam', hi: 'Recipe card: Strawberry jam' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Recipe card.** Paper: 148 × 210mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`Strawberry jam\`, \`40 minutes\`, \`1 kg strawberries\`, \`400 g sugar\`, \`1 lemon\`, \`black pepper\`, \`Cook fruit and sugar slowly.\`, \`Add lemon when it blinks.\`, \`One turn of pepper, then the jars.\`.
- Pictures: \`photos/strawberry.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Recipe card.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`Strawberry jam\`, \`40 minutes\`, \`1 kg strawberries\`, \`400 g sugar\`, \`1 lemon\`, \`black pepper\`, \`Cook fruit and sugar slowly.\`, \`Add lemon when it blinks.\`, \`One turn of pepper, then the jars.\`.
- Pictures: \`photos/strawberry.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Strawberry jam\\")","This text is missing: Strawberry jam","Ye text nahi mila: Strawberry jam"],["js:has(\\"40 minutes\\")","This text is missing: 40 minutes","Ye text nahi mila: 40 minutes"],["js:has(\\"1 kg strawberries\\")","This text is missing: 1 kg strawberries","Ye text nahi mila: 1 kg strawberries"],["js:has(\\"400 g sugar\\")","This text is missing: 400 g sugar","Ye text nahi mila: 400 g sugar"],["js:has(\\"1 lemon\\")","This text is missing: 1 lemon","Ye text nahi mila: 1 lemon"],["js:has(\\"black pepper\\")","This text is missing: black pepper","Ye text nahi mila: black pepper"],["js:has(\\"Cook fruit and sugar slowly.\\")","This text is missing: Cook fruit and sugar slowly.","Ye text nahi mila: Cook fruit and sugar slowly."],["js:has(\\"Add lemon when it blinks.\\")","This text is missing: Add lemon when it blinks.","Ye text nahi mila: Add lemon when it blinks."],["js:has(\\"One turn of pepper, then the jars.\\")","This text is missing: One turn of pepper, then the jars.","Ye text nahi mila: One turn of pepper, then the jars."],["js:SRC.includes('photos/strawberry.jpg')","Use the picture photos/strawberry.jpg","Picture photos/strawberry.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #fff0f3; color: #5a1230; font-family: Georgia, serif; }
  img { display: block; width: 100%; height: 70mm; object-fit: cover; }
  h1, .time, ul, ol { margin: 5mm 10mm 0; }
  h1 { font-size: 26pt; line-height: 1; }
  .time { color: #d6336c; font-weight: 700; }
  ul { columns: 2; padding-left: 5mm; }
  ol { padding-left: 5mm; }
  li { margin-bottom: 1.5mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <img src="photos/strawberry.jpg" alt="Strawberry jam">
  <h1>Strawberry jam</h1>
  <p class="time">40 minutes</p>
  <ul>
    <li>1 kg strawberries</li>
    <li>400 g sugar</li>
    <li>1 lemon</li>
    <li>black pepper</li>
  </ul>
  <ol>
    <li>Cook fruit and sugar slowly.</li>
    <li>Add lemon when it blinks.</li>
    <li>One turn of pepper, then the jars.</li>
  </ol>
</div>` } },
  ],
};
