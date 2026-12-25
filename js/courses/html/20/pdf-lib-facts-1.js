export default {
  id: 'pdf-lib-facts-1',
  title: { en: 'PDFs: Reports, charts, slides 1', hi: 'PDF: Report, chart, slides 1' },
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
    { h: { en: 'Infographic: One tap, one minute', hi: 'Infographic: One tap, one minute' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Infographic.** Paper: 210 × 230mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`One tap, one minute\`, \`12 l\`, \`of water run in one minute\`, \`buckets while you brush your teeth\`, \`finger is enough to stop it\`, \`Measured in our own bathroom\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Infographic.** Kaagaz: 210 × 230mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`One tap, one minute\`, \`12 l\`, \`of water run in one minute\`, \`buckets while you brush your teeth\`, \`finger is enough to stop it\`, \`Measured in our own bathroom\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"One tap, one minute\\")","This text is missing: One tap, one minute","Ye text nahi mila: One tap, one minute"],["js:has(\\"12 l\\")","This text is missing: 12 l","Ye text nahi mila: 12 l"],["js:has(\\"of water run in one minute\\")","This text is missing: of water run in one minute","Ye text nahi mila: of water run in one minute"],["js:has(\\"buckets while you brush your teeth\\")","This text is missing: buckets while you brush your teeth","Ye text nahi mila: buckets while you brush your teeth"],["js:has(\\"finger is enough to stop it\\")","This text is missing: finger is enough to stop it","Ye text nahi mila: finger is enough to stop it"],["js:has(\\"Measured in our own bathroom\\")","This text is missing: Measured in our own bathroom","Ye text nahi mila: Measured in our own bathroom"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+230mm/","@page needs size: 210mm 230mm","@page ko size: 210mm 230mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 230mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 229.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 52pt; line-height: 0.95; margin: 0 0 12mm; }
  section { display: grid; grid-template-columns: 90mm 1fr; align-items: center; gap: 8mm; padding: 7mm; border-radius: 6mm; margin-bottom: 6mm; }
  section:nth-of-type(odd) { background: #cfe7f2; }
  section:nth-of-type(even) { background: #0f86b3; color: white; }
  b { font-size: 58pt; line-height: 1; }
  p { font-size: 17pt; margin: 0; }
  footer { font-size: 10pt; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>One tap, one minute</h1>
  <section><b>12 l</b><p>of water run in one minute</p></section>
  <section><b>3</b><p>buckets while you brush your teeth</p></section>
  <section><b>1</b><p>finger is enough to stop it</p></section>
  <footer>Measured in our own bathroom</footer>
</div>` } },
    { h: { en: 'Infographic: A tree at work', hi: 'Infographic: A tree at work' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Infographic.** Paper: 210 × 230mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`A tree at work\`, \`24 h\`, \`it cleans the air\`, \`40\`, \`kinds of small animals live in it\`, \`days off\`, \`Ask the squirrel\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Infographic.** Kaagaz: 210 × 230mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`A tree at work\`, \`24 h\`, \`it cleans the air\`, \`40\`, \`kinds of small animals live in it\`, \`days off\`, \`Ask the squirrel\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"A tree at work\\")","This text is missing: A tree at work","Ye text nahi mila: A tree at work"],["js:has(\\"24 h\\")","This text is missing: 24 h","Ye text nahi mila: 24 h"],["js:has(\\"it cleans the air\\")","This text is missing: it cleans the air","Ye text nahi mila: it cleans the air"],["js:has(\\"40\\")","This text is missing: 40","Ye text nahi mila: 40"],["js:has(\\"kinds of small animals live in it\\")","This text is missing: kinds of small animals live in it","Ye text nahi mila: kinds of small animals live in it"],["js:has(\\"days off\\")","This text is missing: days off","Ye text nahi mila: days off"],["js:has(\\"Ask the squirrel\\")","This text is missing: Ask the squirrel","Ye text nahi mila: Ask the squirrel"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+230mm/","@page needs size: 210mm 230mm","@page ko size: 210mm 230mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 210mm 230mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 229.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 52pt; line-height: 0.95; margin: 0 0 12mm; }
  section { display: grid; grid-template-columns: 90mm 1fr; align-items: center; gap: 8mm; padding: 7mm; border-radius: 6mm; margin-bottom: 6mm; }
  section:nth-of-type(odd) { background: #dbe8d6; }
  section:nth-of-type(even) { background: #3f7a4d; color: white; }
  b { font-size: 58pt; line-height: 1; }
  p { font-size: 17pt; margin: 0; }
  footer { font-size: 10pt; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>A tree at work</h1>
  <section><b>24 h</b><p>it cleans the air</p></section>
  <section><b>40</b><p>kinds of small animals live in it</p></section>
  <section><b>0</b><p>days off</p></section>
  <footer>Ask the squirrel</footer>
</div>` } },
    { h: { en: 'Infographic: Our canteen', hi: 'Infographic: Our canteen' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Infographic.** Paper: 210 × 230mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`Our canteen\`, \`410\`, \`lunches a day\`, \`9 kg\`, \`left on the plates\`, \`4 kg\`, \`since we ask: big or small?\`, \`Counted in one week\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Infographic.** Kaagaz: 210 × 230mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`Our canteen\`, \`410\`, \`lunches a day\`, \`9 kg\`, \`left on the plates\`, \`4 kg\`, \`since we ask: big or small?\`, \`Counted in one week\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Our canteen\\")","This text is missing: Our canteen","Ye text nahi mila: Our canteen"],["js:has(\\"410\\")","This text is missing: 410","Ye text nahi mila: 410"],["js:has(\\"lunches a day\\")","This text is missing: lunches a day","Ye text nahi mila: lunches a day"],["js:has(\\"9 kg\\")","This text is missing: 9 kg","Ye text nahi mila: 9 kg"],["js:has(\\"left on the plates\\")","This text is missing: left on the plates","Ye text nahi mila: left on the plates"],["js:has(\\"4 kg\\")","This text is missing: 4 kg","Ye text nahi mila: 4 kg"],["js:has(\\"since we ask: big or small?\\")","This text is missing: since we ask: big or small?","Ye text nahi mila: since we ask: big or small?"],["js:has(\\"Counted in one week\\")","This text is missing: Counted in one week","Ye text nahi mila: Counted in one week"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+230mm/","@page needs size: 210mm 230mm","@page ko size: 210mm 230mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 210mm 230mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 229.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 52pt; line-height: 0.95; margin: 0 0 12mm; }
  section { display: grid; grid-template-columns: 90mm 1fr; align-items: center; gap: 8mm; padding: 7mm; border-radius: 6mm; margin-bottom: 6mm; }
  section:nth-of-type(odd) { background: #fbe9a6; }
  section:nth-of-type(even) { background: #c98f00; color: white; }
  b { font-size: 58pt; line-height: 1; }
  p { font-size: 17pt; margin: 0; }
  footer { font-size: 10pt; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Our canteen</h1>
  <section><b>410</b><p>lunches a day</p></section>
  <section><b>9 kg</b><p>left on the plates</p></section>
  <section><b>4 kg</b><p>since we ask: big or small?</p></section>
  <footer>Counted in one week</footer>
</div>` } },
    { h: { en: 'Timeline: The web in six steps', hi: 'Timeline: The web in six steps' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Timeline.** Paper: 420 × 148mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`The web in six steps\`, \`1989\`, \`An idea in Geneva\`, \`1991\`, \`The first page\`, \`1995\`, \`JavaScript, in ten days\`, \`1996\`, \`CSS begins\`, \`2007\`, \`The web in a pocket\`, \`2014\`, \`HTML5 is ready\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Timeline.** Kaagaz: 420 × 148mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`The web in six steps\`, \`1989\`, \`An idea in Geneva\`, \`1991\`, \`The first page\`, \`1995\`, \`JavaScript, in ten days\`, \`1996\`, \`CSS begins\`, \`2007\`, \`The web in a pocket\`, \`2014\`, \`HTML5 is ready\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"The web in six steps\\")","This text is missing: The web in six steps","Ye text nahi mila: The web in six steps"],["js:has(\\"1989\\")","This text is missing: 1989","Ye text nahi mila: 1989"],["js:has(\\"An idea in Geneva\\")","This text is missing: An idea in Geneva","Ye text nahi mila: An idea in Geneva"],["js:has(\\"1991\\")","This text is missing: 1991","Ye text nahi mila: 1991"],["js:has(\\"The first page\\")","This text is missing: The first page","Ye text nahi mila: The first page"],["js:has(\\"1995\\")","This text is missing: 1995","Ye text nahi mila: 1995"],["js:has(\\"JavaScript, in ten days\\")","This text is missing: JavaScript, in ten days","Ye text nahi mila: JavaScript, in ten days"],["js:has(\\"1996\\")","This text is missing: 1996","Ye text nahi mila: 1996"],["js:has(\\"CSS begins\\")","This text is missing: CSS begins","Ye text nahi mila: CSS begins"],["js:has(\\"2007\\")","This text is missing: 2007","Ye text nahi mila: 2007"],["js:has(\\"The web in a pocket\\")","This text is missing: The web in a pocket","Ye text nahi mila: The web in a pocket"],["js:has(\\"2014\\")","This text is missing: 2014","Ye text nahi mila: 2014"],["js:has(\\"HTML5 is ready\\")","This text is missing: HTML5 is ready","Ye text nahi mila: HTML5 is ready"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*420mm\\\\s+148mm/","@page needs size: 420mm 148mm","@page ko size: 420mm 148mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 420mm 148mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 420mm; height: 147.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 34pt; margin: 0 0 16mm; }
  ol { list-style: none; padding: 0; display: flex; border-top: 1mm solid #466a86; }
  li { flex: 1; padding: 8mm 6mm 0 0; position: relative; font-size: 13pt; }
  li::before { content: ""; position: absolute; top: -3mm; width: 5mm; height: 5mm; border-radius: 50%; background: #466a86; }
  b { display: block; font-size: 24pt; color: #466a86; }
  @media screen { body { zoom: 0.19; } }
</style>
<div class="sheet">
  <h1>The web in six steps</h1>
  <ol>
    <li><b>1989</b>An idea in Geneva</li>
    <li><b>1991</b>The first page</li>
    <li><b>1995</b>JavaScript, in ten days</li>
    <li><b>1996</b>CSS begins</li>
    <li><b>2007</b>The web in a pocket</li>
    <li><b>2014</b>HTML5 is ready</li>
  </ol>
</div>` } },
    { h: { en: 'Timeline: Our bakery', hi: 'Timeline: Our bakery' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Timeline.** Paper: 420 × 148mm, no margin. Colours: ground \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, second \`#f1d9cb\`.

- Text on it, in this order: \`Our bakery\`, \`1988\`, \`One oven, no sign\`, \`1997\`, \`A sign\`, \`2011\`, \`The flood, and new floors\`, \`2027\`, \`Grandson learns to fold\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Timeline.** Kaagaz: 420 × 148mm, margin nahi. Rang: zameen \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, doosra \`#f1d9cb\`.

- Uspar text, isi kram mein: \`Our bakery\`, \`1988\`, \`One oven, no sign\`, \`1997\`, \`A sign\`, \`2011\`, \`The flood, and new floors\`, \`2027\`, \`Grandson learns to fold\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Our bakery\\")","This text is missing: Our bakery","Ye text nahi mila: Our bakery"],["js:has(\\"1988\\")","This text is missing: 1988","Ye text nahi mila: 1988"],["js:has(\\"One oven, no sign\\")","This text is missing: One oven, no sign","Ye text nahi mila: One oven, no sign"],["js:has(\\"1997\\")","This text is missing: 1997","Ye text nahi mila: 1997"],["js:has(\\"A sign\\")","This text is missing: A sign","Ye text nahi mila: A sign"],["js:has(\\"2011\\")","This text is missing: 2011","Ye text nahi mila: 2011"],["js:has(\\"The flood, and new floors\\")","This text is missing: The flood, and new floors","Ye text nahi mila: The flood, and new floors"],["js:has(\\"2027\\")","This text is missing: 2027","Ye text nahi mila: 2027"],["js:has(\\"Grandson learns to fold\\")","This text is missing: Grandson learns to fold","Ye text nahi mila: Grandson learns to fold"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*420mm\\\\s+148mm/","@page needs size: 420mm 148mm","@page ko size: 420mm 148mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b9512f')","Use the accent colour #b9512f","Accent rang #b9512f lagao"]]);`, solution: `<style>
  @page { size: 420mm 148mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 420mm; height: 147.8mm; overflow: hidden; background: #fbf2ec; color: #4d2a1c; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 34pt; margin: 0 0 16mm; }
  ol { list-style: none; padding: 0; display: flex; border-top: 1mm solid #b9512f; }
  li { flex: 1; padding: 8mm 6mm 0 0; position: relative; font-size: 13pt; }
  li::before { content: ""; position: absolute; top: -3mm; width: 5mm; height: 5mm; border-radius: 50%; background: #b9512f; }
  b { display: block; font-size: 24pt; color: #b9512f; }
  @media screen { body { zoom: 0.19; } }
</style>
<div class="sheet">
  <h1>Our bakery</h1>
  <ol>
    <li><b>1988</b>One oven, no sign</li>
    <li><b>1997</b>A sign</li>
    <li><b>2011</b>The flood, and new floors</li>
    <li><b>2027</b>Grandson learns to fold</li>
  </ol>
</div>` } },
    { h: { en: 'Chart of a team: Leela, captain', hi: 'Team ka chart: Leela, captain' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Chart of a team.** Paper: 297 × 210mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Leela, captain\`, \`Kitchen\`, \`Omar\`, \`Zubin\`, \`Rosa\`, \`Garden\`, \`Joy\`, \`Tara\`, \`Guests\`, \`Asha\`, \`Ravi\`, \`Ira\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Team ka chart.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Leela, captain\`, \`Kitchen\`, \`Omar\`, \`Zubin\`, \`Rosa\`, \`Garden\`, \`Joy\`, \`Tara\`, \`Guests\`, \`Asha\`, \`Ravi\`, \`Ira\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Leela, captain\\")","This text is missing: Leela, captain","Ye text nahi mila: Leela, captain"],["js:has(\\"Kitchen\\")","This text is missing: Kitchen","Ye text nahi mila: Kitchen"],["js:has(\\"Omar\\")","This text is missing: Omar","Ye text nahi mila: Omar"],["js:has(\\"Zubin\\")","This text is missing: Zubin","Ye text nahi mila: Zubin"],["js:has(\\"Rosa\\")","This text is missing: Rosa","Ye text nahi mila: Rosa"],["js:has(\\"Garden\\")","This text is missing: Garden","Ye text nahi mila: Garden"],["js:has(\\"Joy\\")","This text is missing: Joy","Ye text nahi mila: Joy"],["js:has(\\"Tara\\")","This text is missing: Tara","Ye text nahi mila: Tara"],["js:has(\\"Guests\\")","This text is missing: Guests","Ye text nahi mila: Guests"],["js:has(\\"Asha\\")","This text is missing: Asha","Ye text nahi mila: Asha"],["js:has(\\"Ravi\\")","This text is missing: Ravi","Ye text nahi mila: Ravi"],["js:has(\\"Ira\\")","This text is missing: Ira","Ye text nahi mila: Ira"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; padding: 18mm 14mm; text-align: center; }
  .top { display: inline-block; background: #1f2a36; color: #f3f5f7; padding: 6mm 12mm; border-radius: 3mm; font-size: 18pt; font-weight: 700; }
  .row { display: flex; gap: 8mm; margin-top: 14mm; border-top: 0.6mm solid #466a86; }
  section { flex: 1; border-left: 0.6mm solid #466a86; padding: 8mm 0 0 5mm; }
  h2 { font-size: 14pt; margin: 0 0 4mm; background: #466a86; color: white; padding: 4mm; border-radius: 3mm; }
  p { background: #dbe3ea; padding: 3mm; margin: 0 0 3mm; border-radius: 2mm; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <div class="top">Leela, captain</div>
  <div class="row">
    <section><h2>Kitchen</h2><p>Omar</p><p>Zubin</p><p>Rosa</p></section>
    <section><h2>Garden</h2><p>Joy</p><p>Tara</p></section>
    <section><h2>Guests</h2><p>Asha</p><p>Ravi</p><p>Ira</p></section>
  </div>
</div>` } },
    { h: { en: 'Chart of a team: School newspaper', hi: 'Team ka chart: School newspaper' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Chart of a team.** Paper: 297 × 210mm, no margin. Colours: ground \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, second \`#dfd8ff\`.

- Text on it, in this order: \`School newspaper\`, \`Words\`, \`Nandini\`, \`Kabir\`, \`Pictures\`, \`Ilaria\`, \`Print\`, \`Farhan\`, \`Meera\`, \`Snacks\`, \`everybody\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Team ka chart.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, doosra \`#dfd8ff\`.

- Uspar text, isi kram mein: \`School newspaper\`, \`Words\`, \`Nandini\`, \`Kabir\`, \`Pictures\`, \`Ilaria\`, \`Print\`, \`Farhan\`, \`Meera\`, \`Snacks\`, \`everybody\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"School newspaper\\")","This text is missing: School newspaper","Ye text nahi mila: School newspaper"],["js:has(\\"Words\\")","This text is missing: Words","Ye text nahi mila: Words"],["js:has(\\"Nandini\\")","This text is missing: Nandini","Ye text nahi mila: Nandini"],["js:has(\\"Kabir\\")","This text is missing: Kabir","Ye text nahi mila: Kabir"],["js:has(\\"Pictures\\")","This text is missing: Pictures","Ye text nahi mila: Pictures"],["js:has(\\"Ilaria\\")","This text is missing: Ilaria","Ye text nahi mila: Ilaria"],["js:has(\\"Print\\")","This text is missing: Print","Ye text nahi mila: Print"],["js:has(\\"Farhan\\")","This text is missing: Farhan","Ye text nahi mila: Farhan"],["js:has(\\"Meera\\")","This text is missing: Meera","Ye text nahi mila: Meera"],["js:has(\\"Snacks\\")","This text is missing: Snacks","Ye text nahi mila: Snacks"],["js:has(\\"everybody\\")","This text is missing: everybody","Ye text nahi mila: everybody"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#6a48f0')","Use the accent colour #6a48f0","Accent rang #6a48f0 lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #f5f3ff; color: #2e2466; font-family: system-ui, sans-serif; padding: 18mm 14mm; text-align: center; }
  .top { display: inline-block; background: #2e2466; color: #f5f3ff; padding: 6mm 12mm; border-radius: 3mm; font-size: 18pt; font-weight: 700; }
  .row { display: flex; gap: 8mm; margin-top: 14mm; border-top: 0.6mm solid #6a48f0; }
  section { flex: 1; border-left: 0.6mm solid #6a48f0; padding: 8mm 0 0 5mm; }
  h2 { font-size: 14pt; margin: 0 0 4mm; background: #6a48f0; color: white; padding: 4mm; border-radius: 3mm; }
  p { background: #dfd8ff; padding: 3mm; margin: 0 0 3mm; border-radius: 2mm; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <div class="top">School newspaper</div>
  <div class="row">
    <section><h2>Words</h2><p>Nandini</p><p>Kabir</p></section>
    <section><h2>Pictures</h2><p>Ilaria</p></section>
    <section><h2>Print</h2><p>Farhan</p><p>Meera</p></section>
    <section><h2>Snacks</h2><p>everybody</p></section>
  </div>
</div>` } },
    { h: { en: 'Report cover: What grew this year', hi: 'Report cover: What grew this year' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Report cover.** Paper: 210 × 297mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`What grew this year\`, \`Hill Forest Trust\`, \`26\`.
- Pictures: \`photos/forest.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Report cover.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`What grew this year\`, \`Hill Forest Trust\`, \`26\`.
- Pictures: \`photos/forest.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"What grew this year\\")","This text is missing: What grew this year","Ye text nahi mila: What grew this year"],["js:has(\\"Hill Forest Trust\\")","This text is missing: Hill Forest Trust","Ye text nahi mila: Hill Forest Trust"],["js:has(\\"26\\")","This text is missing: 26","Ye text nahi mila: 26"],["js:SRC.includes('photos/forest.jpg')","Use the picture photos/forest.jpg","Picture photos/forest.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: system-ui, sans-serif; position: relative; overflow: hidden; }
  .pic { height: 160mm; background: url(photos/forest.jpg) center / cover; clip-path: polygon(0 0, 100% 0, 100% 74%, 0 100%); }
  main { padding: 8mm 18mm; }
  h1 { font-size: 42pt; line-height: 1; margin: 0; }
  p { font-size: 15pt; }
  strong { position: absolute; right: 10mm; bottom: 4mm; font-size: 88pt; line-height: 1; color: #3f7a4d; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main><h1>What grew this year</h1><p>Hill Forest Trust</p></main>
  <strong>26</strong>
</div>` } },
    { h: { en: 'Report cover: Clean water has witnesses', hi: 'Report cover: Clean water has witnesses' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Report cover.** Paper: 210 × 297mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Clean water has witnesses\`, \`River Watch, third report\`, \`27\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Report cover.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Clean water has witnesses\`, \`River Watch, third report\`, \`27\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Clean water has witnesses\\")","This text is missing: Clean water has witnesses","Ye text nahi mila: Clean water has witnesses"],["js:has(\\"River Watch, third report\\")","This text is missing: River Watch, third report","Ye text nahi mila: River Watch, third report"],["js:has(\\"27\\")","This text is missing: 27","Ye text nahi mila: 27"],["js:SRC.includes('photos/sea.jpg')","Use the picture photos/sea.jpg","Picture photos/sea.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; position: relative; overflow: hidden; }
  .pic { height: 160mm; background: url(photos/sea.jpg) center / cover; clip-path: polygon(0 0, 100% 0, 100% 74%, 0 100%); }
  main { padding: 8mm 18mm; }
  h1 { font-size: 42pt; line-height: 1; margin: 0; }
  p { font-size: 15pt; }
  strong { position: absolute; right: 10mm; bottom: 4mm; font-size: 88pt; line-height: 1; color: #0f86b3; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main><h1>Clean water has witnesses</h1><p>River Watch, third report</p></main>
  <strong>27</strong>
</div>` } },
  ],
};
