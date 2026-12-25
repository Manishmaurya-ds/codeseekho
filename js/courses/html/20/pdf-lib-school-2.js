export default {
  id: 'pdf-lib-school-2',
  title: { en: 'PDFs: For school 2', hi: 'PDF: School ke liye 2' },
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
    { h: { en: 'Cheat sheet: Flexbox on one page', hi: 'Cheat sheet: Flexbox on one page' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Cheat sheet.** Paper: 297 × 210mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Flexbox on one page\`, \`Parent\`, \`display: flex\`, \`on\`, \`gap\`, \`space between\`, \`flex-wrap: wrap\`, \`new line when full\`, \`Along the line\`, \`justify-content\`, \`start, center, space-between\`, \`Across\`, \`align-items\`, \`stretch, center, end\`, \`Child\`, \`flex: 1\`, \`take the rest\`, \`margin-left: auto\`, \`push to the right\`, \`order\`, \`another place\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Cheat sheet.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Flexbox on one page\`, \`Parent\`, \`display: flex\`, \`on\`, \`gap\`, \`space between\`, \`flex-wrap: wrap\`, \`new line when full\`, \`Along the line\`, \`justify-content\`, \`start, center, space-between\`, \`Across\`, \`align-items\`, \`stretch, center, end\`, \`Child\`, \`flex: 1\`, \`take the rest\`, \`margin-left: auto\`, \`push to the right\`, \`order\`, \`another place\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Flexbox on one page\\")","This text is missing: Flexbox on one page","Ye text nahi mila: Flexbox on one page"],["js:has(\\"Parent\\")","This text is missing: Parent","Ye text nahi mila: Parent"],["js:has(\\"display: flex\\")","This text is missing: display: flex","Ye text nahi mila: display: flex"],["js:has(\\"on\\")","This text is missing: on","Ye text nahi mila: on"],["js:has(\\"gap\\")","This text is missing: gap","Ye text nahi mila: gap"],["js:has(\\"space between\\")","This text is missing: space between","Ye text nahi mila: space between"],["js:has(\\"flex-wrap: wrap\\")","This text is missing: flex-wrap: wrap","Ye text nahi mila: flex-wrap: wrap"],["js:has(\\"new line when full\\")","This text is missing: new line when full","Ye text nahi mila: new line when full"],["js:has(\\"Along the line\\")","This text is missing: Along the line","Ye text nahi mila: Along the line"],["js:has(\\"justify-content\\")","This text is missing: justify-content","Ye text nahi mila: justify-content"],["js:has(\\"start, center, space-between\\")","This text is missing: start, center, space-between","Ye text nahi mila: start, center, space-between"],["js:has(\\"Across\\")","This text is missing: Across","Ye text nahi mila: Across"],["js:has(\\"align-items\\")","This text is missing: align-items","Ye text nahi mila: align-items"],["js:has(\\"stretch, center, end\\")","This text is missing: stretch, center, end","Ye text nahi mila: stretch, center, end"],["js:has(\\"Child\\")","This text is missing: Child","Ye text nahi mila: Child"],["js:has(\\"flex: 1\\")","This text is missing: flex: 1","Ye text nahi mila: flex: 1"],["js:has(\\"take the rest\\")","This text is missing: take the rest","Ye text nahi mila: take the rest"],["js:has(\\"margin-left: auto\\")","This text is missing: margin-left: auto","Ye text nahi mila: margin-left: auto"],["js:has(\\"push to the right\\")","This text is missing: push to the right","Ye text nahi mila: push to the right"],["js:has(\\"order\\")","This text is missing: order","Ye text nahi mila: order"],["js:has(\\"another place\\")","This text is missing: another place","Ye text nahi mila: another place"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; padding: 9mm; font-size: 15pt; line-height: 1.5; }
  h1 { font-size: 34pt; margin: 0 0 5mm; color: #466a86; }
  .grid { columns: 3; column-gap: 5mm; }
  section { break-inside: avoid; background: #dbe3ea; border-radius: 3mm; padding: 4mm; margin-bottom: 5mm; }
  h2 { font-size: 18pt; margin: 0 0 2mm; }
  dl { margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 1mm 4mm; }
  dt { font-family: monospace; color: #466a86; }
  dd { margin: 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Flexbox on one page</h1>
  <div class="grid">
    <section><h2>Parent</h2><dl><dt>display: flex</dt><dd>on</dd><dt>gap</dt><dd>space between</dd><dt>flex-wrap: wrap</dt><dd>new line when full</dd></dl></section>
    <section><h2>Along the line</h2><dl><dt>justify-content</dt><dd>start, center, space-between</dd></dl></section>
    <section><h2>Across</h2><dl><dt>align-items</dt><dd>stretch, center, end</dd></dl></section>
    <section><h2>Child</h2><dl><dt>flex: 1</dt><dd>take the rest</dd><dt>margin-left: auto</dt><dd>push to the right</dd><dt>order</dt><dd>another place</dd></dl></section>
  </div>
</div>` } },
    { h: { en: 'Cheat sheet: Kitchen numbers', hi: 'Cheat sheet: Kitchen numbers' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Cheat sheet.** Paper: 297 × 210mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`Kitchen numbers\`, \`Rice\`, \`1 cup\`, \`2 cups of water\`, \`12 min\`, \`then ten more, closed\`, \`Eggs\`, \`6 min\`, \`soft\`, \`10 min\`, \`hard\`, \`Oven\`, \`180 °C\`, \`cake\`, \`230 °C\`, \`bread\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Cheat sheet.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`Kitchen numbers\`, \`Rice\`, \`1 cup\`, \`2 cups of water\`, \`12 min\`, \`then ten more, closed\`, \`Eggs\`, \`6 min\`, \`soft\`, \`10 min\`, \`hard\`, \`Oven\`, \`180 °C\`, \`cake\`, \`230 °C\`, \`bread\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Kitchen numbers\\")","This text is missing: Kitchen numbers","Ye text nahi mila: Kitchen numbers"],["js:has(\\"Rice\\")","This text is missing: Rice","Ye text nahi mila: Rice"],["js:has(\\"1 cup\\")","This text is missing: 1 cup","Ye text nahi mila: 1 cup"],["js:has(\\"2 cups of water\\")","This text is missing: 2 cups of water","Ye text nahi mila: 2 cups of water"],["js:has(\\"12 min\\")","This text is missing: 12 min","Ye text nahi mila: 12 min"],["js:has(\\"then ten more, closed\\")","This text is missing: then ten more, closed","Ye text nahi mila: then ten more, closed"],["js:has(\\"Eggs\\")","This text is missing: Eggs","Ye text nahi mila: Eggs"],["js:has(\\"6 min\\")","This text is missing: 6 min","Ye text nahi mila: 6 min"],["js:has(\\"soft\\")","This text is missing: soft","Ye text nahi mila: soft"],["js:has(\\"10 min\\")","This text is missing: 10 min","Ye text nahi mila: 10 min"],["js:has(\\"hard\\")","This text is missing: hard","Ye text nahi mila: hard"],["js:has(\\"Oven\\")","This text is missing: Oven","Ye text nahi mila: Oven"],["js:has(\\"180 °C\\")","This text is missing: 180 °C","Ye text nahi mila: 180 °C"],["js:has(\\"cake\\")","This text is missing: cake","Ye text nahi mila: cake"],["js:has(\\"230 °C\\")","This text is missing: 230 °C","Ye text nahi mila: 230 °C"],["js:has(\\"bread\\")","This text is missing: bread","Ye text nahi mila: bread"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #effaf5; color: #12403a; font-family: system-ui, sans-serif; padding: 9mm; font-size: 15pt; line-height: 1.5; }
  h1 { font-size: 34pt; margin: 0 0 5mm; color: #159a7c; }
  .grid { columns: 3; column-gap: 5mm; }
  section { break-inside: avoid; background: #cdeee2; border-radius: 3mm; padding: 4mm; margin-bottom: 5mm; }
  h2 { font-size: 18pt; margin: 0 0 2mm; }
  dl { margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 1mm 4mm; }
  dt { font-family: monospace; color: #159a7c; }
  dd { margin: 0; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Kitchen numbers</h1>
  <div class="grid">
    <section><h2>Rice</h2><dl><dt>1 cup</dt><dd>2 cups of water</dd><dt>12 min</dt><dd>then ten more, closed</dd></dl></section>
    <section><h2>Eggs</h2><dl><dt>6 min</dt><dd>soft</dd><dt>10 min</dt><dd>hard</dd></dl></section>
    <section><h2>Oven</h2><dl><dt>180 °C</dt><dd>cake</dd><dt>230 °C</dt><dd>bread</dd></dl></section>
  </div>
</div>` } },
    { h: { en: 'Vocabulary sheet: 4', hi: 'Vocabulary sheet: 4' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Vocabulary sheet.** Paper: 210 × 297mm, no margin. Colours: ground \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, second \`#eddccf\`.

- Text on it, in this order: \`Day 4\`, \`6 new words\`, \`Frugal\`, \`FROO-gul\`, \`किफ़ायती\`, \`careful with money\`, \`Brisk\`, \`brisk\`, \`फुर्तीला\`, \`quick and fresh\`, \`Lucid\`, \`LOO-sid\`, \`स्पष्ट\`, \`easy to understand\`, \`Zeal\`, \`zeel\`, \`उत्साह\`, \`great energy\`, \`Novice\`, \`NOV-iss\`, \`नौसिखिया\`, \`a beginner\`, \`Vivid\`, \`VIV-id\`, \`सजीव\`, \`bright and alive\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Vocabulary sheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, doosra \`#eddccf\`.

- Uspar text, isi kram mein: \`Day 4\`, \`6 new words\`, \`Frugal\`, \`FROO-gul\`, \`किफ़ायती\`, \`careful with money\`, \`Brisk\`, \`brisk\`, \`फुर्तीला\`, \`quick and fresh\`, \`Lucid\`, \`LOO-sid\`, \`स्पष्ट\`, \`easy to understand\`, \`Zeal\`, \`zeel\`, \`उत्साह\`, \`great energy\`, \`Novice\`, \`NOV-iss\`, \`नौसिखिया\`, \`a beginner\`, \`Vivid\`, \`VIV-id\`, \`सजीव\`, \`bright and alive\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Day 4\\")","This text is missing: Day 4","Ye text nahi mila: Day 4"],["js:has(\\"6 new words\\")","This text is missing: 6 new words","Ye text nahi mila: 6 new words"],["js:has(\\"Frugal\\")","This text is missing: Frugal","Ye text nahi mila: Frugal"],["js:has(\\"FROO-gul\\")","This text is missing: FROO-gul","Ye text nahi mila: FROO-gul"],["js:has(\\"किफ़ायती\\")","This text is missing: किफ़ायती","Ye text nahi mila: किफ़ायती"],["js:has(\\"careful with money\\")","This text is missing: careful with money","Ye text nahi mila: careful with money"],["js:has(\\"Brisk\\")","This text is missing: Brisk","Ye text nahi mila: Brisk"],["js:has(\\"brisk\\")","This text is missing: brisk","Ye text nahi mila: brisk"],["js:has(\\"फुर्तीला\\")","This text is missing: फुर्तीला","Ye text nahi mila: फुर्तीला"],["js:has(\\"quick and fresh\\")","This text is missing: quick and fresh","Ye text nahi mila: quick and fresh"],["js:has(\\"Lucid\\")","This text is missing: Lucid","Ye text nahi mila: Lucid"],["js:has(\\"LOO-sid\\")","This text is missing: LOO-sid","Ye text nahi mila: LOO-sid"],["js:has(\\"स्पष्ट\\")","This text is missing: स्पष्ट","Ye text nahi mila: स्पष्ट"],["js:has(\\"easy to understand\\")","This text is missing: easy to understand","Ye text nahi mila: easy to understand"],["js:has(\\"Zeal\\")","This text is missing: Zeal","Ye text nahi mila: Zeal"],["js:has(\\"zeel\\")","This text is missing: zeel","Ye text nahi mila: zeel"],["js:has(\\"उत्साह\\")","This text is missing: उत्साह","Ye text nahi mila: उत्साह"],["js:has(\\"great energy\\")","This text is missing: great energy","Ye text nahi mila: great energy"],["js:has(\\"Novice\\")","This text is missing: Novice","Ye text nahi mila: Novice"],["js:has(\\"NOV-iss\\")","This text is missing: NOV-iss","Ye text nahi mila: NOV-iss"],["js:has(\\"नौसिखिया\\")","This text is missing: नौसिखिया","Ye text nahi mila: नौसिखिया"],["js:has(\\"a beginner\\")","This text is missing: a beginner","Ye text nahi mila: a beginner"],["js:has(\\"Vivid\\")","This text is missing: Vivid","Ye text nahi mila: Vivid"],["js:has(\\"VIV-id\\")","This text is missing: VIV-id","Ye text nahi mila: VIV-id"],["js:has(\\"सजीव\\")","This text is missing: सजीव","Ye text nahi mila: सजीव"],["js:has(\\"bright and alive\\")","This text is missing: bright and alive","Ye text nahi mila: bright and alive"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a4343a')","Use the accent colour #a4343a","Accent rang #a4343a lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #faf6ee; color: #3b1f1b; font-family: Georgia, serif; padding: 16mm; font-size: 14pt; }
  header { display: flex; justify-content: space-between; align-items: end; border-bottom: 1mm solid #3b1f1b; }
  h1 { font-size: 44pt; line-height: 1; margin: 0; color: #a4343a; }
  main { columns: 2; column-gap: 10mm; column-rule: 0.3mm solid #eddccf; margin-top: 8mm; }
  article { break-inside: avoid; margin-bottom: 12mm; }
  h2 { margin: 0; font-size: 24pt; }
  small { font-size: 10pt; background: #eddccf; color: #a4343a; padding: 0.8mm 2mm; border-radius: 1mm; }
  [lang="hi"] { font-weight: bold; }
  p { margin: 1mm 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>Day 4</h1><p>6 new words</p></header>
  <main>
    <article><h2>Frugal <small>FROO-gul</small></h2><p lang="hi">किफ़ायती</p><p>careful with money</p></article>
    <article><h2>Brisk <small>brisk</small></h2><p lang="hi">फुर्तीला</p><p>quick and fresh</p></article>
    <article><h2>Lucid <small>LOO-sid</small></h2><p lang="hi">स्पष्ट</p><p>easy to understand</p></article>
    <article><h2>Zeal <small>zeel</small></h2><p lang="hi">उत्साह</p><p>great energy</p></article>
    <article><h2>Novice <small>NOV-iss</small></h2><p lang="hi">नौसिखिया</p><p>a beginner</p></article>
    <article><h2>Vivid <small>VIV-id</small></h2><p lang="hi">सजीव</p><p>bright and alive</p></article>
  </main>
</div>` } },
    { h: { en: 'Vocabulary sheet: 5', hi: 'Vocabulary sheet: 5' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Vocabulary sheet.** Paper: 210 × 297mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Day 5\`, \`4 new words\`, \`Candid\`, \`KAN-did\`, \`स्पष्टवादी\`, \`open and honest\`, \`Meagre\`, \`MEE-ger\`, \`अल्प\`, \`too little\`, \`Humble\`, \`HUM-bul\`, \`विनम्र\`, \`not proud\`, \`Remote\`, \`ri-MOTE\`, \`दूरस्थ\`, \`far away\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Vocabulary sheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Day 5\`, \`4 new words\`, \`Candid\`, \`KAN-did\`, \`स्पष्टवादी\`, \`open and honest\`, \`Meagre\`, \`MEE-ger\`, \`अल्प\`, \`too little\`, \`Humble\`, \`HUM-bul\`, \`विनम्र\`, \`not proud\`, \`Remote\`, \`ri-MOTE\`, \`दूरस्थ\`, \`far away\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Day 5\\")","This text is missing: Day 5","Ye text nahi mila: Day 5"],["js:has(\\"4 new words\\")","This text is missing: 4 new words","Ye text nahi mila: 4 new words"],["js:has(\\"Candid\\")","This text is missing: Candid","Ye text nahi mila: Candid"],["js:has(\\"KAN-did\\")","This text is missing: KAN-did","Ye text nahi mila: KAN-did"],["js:has(\\"स्पष्टवादी\\")","This text is missing: स्पष्टवादी","Ye text nahi mila: स्पष्टवादी"],["js:has(\\"open and honest\\")","This text is missing: open and honest","Ye text nahi mila: open and honest"],["js:has(\\"Meagre\\")","This text is missing: Meagre","Ye text nahi mila: Meagre"],["js:has(\\"MEE-ger\\")","This text is missing: MEE-ger","Ye text nahi mila: MEE-ger"],["js:has(\\"अल्प\\")","This text is missing: अल्प","Ye text nahi mila: अल्प"],["js:has(\\"too little\\")","This text is missing: too little","Ye text nahi mila: too little"],["js:has(\\"Humble\\")","This text is missing: Humble","Ye text nahi mila: Humble"],["js:has(\\"HUM-bul\\")","This text is missing: HUM-bul","Ye text nahi mila: HUM-bul"],["js:has(\\"विनम्र\\")","This text is missing: विनम्र","Ye text nahi mila: विनम्र"],["js:has(\\"not proud\\")","This text is missing: not proud","Ye text nahi mila: not proud"],["js:has(\\"Remote\\")","This text is missing: Remote","Ye text nahi mila: Remote"],["js:has(\\"ri-MOTE\\")","This text is missing: ri-MOTE","Ye text nahi mila: ri-MOTE"],["js:has(\\"दूरस्थ\\")","This text is missing: दूरस्थ","Ye text nahi mila: दूरस्थ"],["js:has(\\"far away\\")","This text is missing: far away","Ye text nahi mila: far away"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: Georgia, serif; padding: 16mm; font-size: 14pt; }
  header { display: flex; justify-content: space-between; align-items: end; border-bottom: 1mm solid #0b3954; }
  h1 { font-size: 44pt; line-height: 1; margin: 0; color: #0f86b3; }
  main { columns: 2; column-gap: 10mm; column-rule: 0.3mm solid #cfe7f2; margin-top: 8mm; }
  article { break-inside: avoid; margin-bottom: 12mm; }
  h2 { margin: 0; font-size: 24pt; }
  small { font-size: 10pt; background: #cfe7f2; color: #0f86b3; padding: 0.8mm 2mm; border-radius: 1mm; }
  [lang="hi"] { font-weight: bold; }
  p { margin: 1mm 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>Day 5</h1><p>4 new words</p></header>
  <main>
    <article><h2>Candid <small>KAN-did</small></h2><p lang="hi">स्पष्टवादी</p><p>open and honest</p></article>
    <article><h2>Meagre <small>MEE-ger</small></h2><p lang="hi">अल्प</p><p>too little</p></article>
    <article><h2>Humble <small>HUM-bul</small></h2><p lang="hi">विनम्र</p><p>not proud</p></article>
    <article><h2>Remote <small>ri-MOTE</small></h2><p lang="hi">दूरस्थ</p><p>far away</p></article>
  </main>
</div>` } },
    { h: { en: 'Vocabulary sheet: 6', hi: 'Vocabulary sheet: 6' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Vocabulary sheet.** Paper: 210 × 297mm, no margin. Colours: ground \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, second \`#efd9ea\`.

- Text on it, in this order: \`Day 6\`, \`4 new words\`, \`Tranquil\`, \`TRANG-kwil\`, \`शांत\`, \`calm and quiet\`, \`Diligent\`, \`DIL-i-jent\`, \`परिश्रमी\`, \`working with care\`, \`Hostile\`, \`HOS-tile\`, \`शत्रुतापूर्ण\`, \`not friendly\`, \`Abundant\`, \`uh-BUN-dant\`, \`प्रचुर\`, \`more than enough\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Vocabulary sheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, doosra \`#efd9ea\`.

- Uspar text, isi kram mein: \`Day 6\`, \`4 new words\`, \`Tranquil\`, \`TRANG-kwil\`, \`शांत\`, \`calm and quiet\`, \`Diligent\`, \`DIL-i-jent\`, \`परिश्रमी\`, \`working with care\`, \`Hostile\`, \`HOS-tile\`, \`शत्रुतापूर्ण\`, \`not friendly\`, \`Abundant\`, \`uh-BUN-dant\`, \`प्रचुर\`, \`more than enough\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Day 6\\")","This text is missing: Day 6","Ye text nahi mila: Day 6"],["js:has(\\"4 new words\\")","This text is missing: 4 new words","Ye text nahi mila: 4 new words"],["js:has(\\"Tranquil\\")","This text is missing: Tranquil","Ye text nahi mila: Tranquil"],["js:has(\\"TRANG-kwil\\")","This text is missing: TRANG-kwil","Ye text nahi mila: TRANG-kwil"],["js:has(\\"शांत\\")","This text is missing: शांत","Ye text nahi mila: शांत"],["js:has(\\"calm and quiet\\")","This text is missing: calm and quiet","Ye text nahi mila: calm and quiet"],["js:has(\\"Diligent\\")","This text is missing: Diligent","Ye text nahi mila: Diligent"],["js:has(\\"DIL-i-jent\\")","This text is missing: DIL-i-jent","Ye text nahi mila: DIL-i-jent"],["js:has(\\"परिश्रमी\\")","This text is missing: परिश्रमी","Ye text nahi mila: परिश्रमी"],["js:has(\\"working with care\\")","This text is missing: working with care","Ye text nahi mila: working with care"],["js:has(\\"Hostile\\")","This text is missing: Hostile","Ye text nahi mila: Hostile"],["js:has(\\"HOS-tile\\")","This text is missing: HOS-tile","Ye text nahi mila: HOS-tile"],["js:has(\\"शत्रुतापूर्ण\\")","This text is missing: शत्रुतापूर्ण","Ye text nahi mila: शत्रुतापूर्ण"],["js:has(\\"not friendly\\")","This text is missing: not friendly","Ye text nahi mila: not friendly"],["js:has(\\"Abundant\\")","This text is missing: Abundant","Ye text nahi mila: Abundant"],["js:has(\\"uh-BUN-dant\\")","This text is missing: uh-BUN-dant","Ye text nahi mila: uh-BUN-dant"],["js:has(\\"प्रचुर\\")","This text is missing: प्रचुर","Ye text nahi mila: प्रचुर"],["js:has(\\"more than enough\\")","This text is missing: more than enough","Ye text nahi mila: more than enough"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b5338a')","Use the accent colour #b5338a","Accent rang #b5338a lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f9f1f8; color: #4a1942; font-family: Georgia, serif; padding: 16mm; font-size: 14pt; }
  header { display: flex; justify-content: space-between; align-items: end; border-bottom: 1mm solid #4a1942; }
  h1 { font-size: 44pt; line-height: 1; margin: 0; color: #b5338a; }
  main { columns: 2; column-gap: 10mm; column-rule: 0.3mm solid #efd9ea; margin-top: 8mm; }
  article { break-inside: avoid; margin-bottom: 12mm; }
  h2 { margin: 0; font-size: 24pt; }
  small { font-size: 10pt; background: #efd9ea; color: #b5338a; padding: 0.8mm 2mm; border-radius: 1mm; }
  [lang="hi"] { font-weight: bold; }
  p { margin: 1mm 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><h1>Day 6</h1><p>4 new words</p></header>
  <main>
    <article><h2>Tranquil <small>TRANG-kwil</small></h2><p lang="hi">शांत</p><p>calm and quiet</p></article>
    <article><h2>Diligent <small>DIL-i-jent</small></h2><p lang="hi">परिश्रमी</p><p>working with care</p></article>
    <article><h2>Hostile <small>HOS-tile</small></h2><p lang="hi">शत्रुतापूर्ण</p><p>not friendly</p></article>
    <article><h2>Abundant <small>uh-BUN-dant</small></h2><p lang="hi">प्रचुर</p><p>more than enough</p></article>
  </main>
</div>` } },
    { h: { en: 'Score sheet for games: Carrom', hi: 'Games ki score sheet: Carrom' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Score sheet for games.** Paper: 148 × 210mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Carrom\`, \`Us\`, \`Them\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Games ki score sheet.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Carrom\`, \`Us\`, \`Them\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Carrom\\")","This text is missing: Carrom","Ye text nahi mila: Carrom"],["js:has(\\"Us\\")","This text is missing: Us","Ye text nahi mila: Us"],["js:has(\\"Them\\")","This text is missing: Them","Ye text nahi mila: Them"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: system-ui, sans-serif; padding: 10mm; }
  h1 { font-size: 24pt; text-align: center; margin: 0 0 6mm; color: #3f7a4d; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; }
  th { background: #3f7a4d; color: white; padding: 3mm; }
  td { border: 0.3mm solid #3f7a4d; height: 11mm; }
  .sum td { background: #dbe8d6; padding-left: 2mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Carrom</h1>
  <table>
    <tr><th>Us</th><th>Them</th></tr>
    <tr><td></td><td></td></tr>
    <tr><td></td><td></td></tr>
    <tr><td></td><td></td></tr>
    <tr><td></td><td></td></tr>
    <tr><td></td><td></td></tr>
    <tr><td></td><td></td></tr>
    <tr><td></td><td></td></tr>
    <tr><td></td><td></td></tr>
    <tr><td></td><td></td></tr>
    <tr><td></td><td></td></tr>
    <tr><td></td><td></td></tr>
    <tr><td></td><td></td></tr>
    <tr class="sum"><td>=</td><td>=</td></tr>
  </table>
</div>` } },
    { h: { en: 'Score sheet for games: Word game', hi: 'Games ki score sheet: Word game' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Score sheet for games.** Paper: 148 × 210mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`Word game\`, \`Asha\`, \`Omar\`, \`Ira\`, \`Joy\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Games ki score sheet.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`Word game\`, \`Asha\`, \`Omar\`, \`Ira\`, \`Joy\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Word game\\")","This text is missing: Word game","Ye text nahi mila: Word game"],["js:has(\\"Asha\\")","This text is missing: Asha","Ye text nahi mila: Asha"],["js:has(\\"Omar\\")","This text is missing: Omar","Ye text nahi mila: Omar"],["js:has(\\"Ira\\")","This text is missing: Ira","Ye text nahi mila: Ira"],["js:has(\\"Joy\\")","This text is missing: Joy","Ye text nahi mila: Joy"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #fff0f3; color: #5a1230; font-family: system-ui, sans-serif; padding: 10mm; }
  h1 { font-size: 24pt; text-align: center; margin: 0 0 6mm; color: #d6336c; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; }
  th { background: #d6336c; color: white; padding: 3mm; }
  td { border: 0.3mm solid #d6336c; height: 11mm; }
  .sum td { background: #ffd3de; padding-left: 2mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Word game</h1>
  <table>
    <tr><th>Asha</th><th>Omar</th><th>Ira</th><th>Joy</th></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr class="sum"><td>=</td><td>=</td><td>=</td><td>=</td></tr>
  </table>
</div>` } },
  ],
};
