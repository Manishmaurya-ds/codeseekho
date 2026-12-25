export default {
  id: 'pdf-lib-facts-2',
  title: { en: 'PDFs: Reports, charts, slides 2', hi: 'PDF: Report, chart, slides 2' },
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
    { h: { en: 'Report cover: Eleven streets, eleven ideas', hi: 'Report cover: Eleven streets, eleven ideas' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Report cover.** Paper: 210 × 297mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Eleven streets, eleven ideas\`, \`City planning in plain words\`, \`27\`.
- Pictures: \`photos/city.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Report cover.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Eleven streets, eleven ideas\`, \`City planning in plain words\`, \`27\`.
- Pictures: \`photos/city.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Eleven streets, eleven ideas\\")","This text is missing: Eleven streets, eleven ideas","Ye text nahi mila: Eleven streets, eleven ideas"],["js:has(\\"City planning in plain words\\")","This text is missing: City planning in plain words","Ye text nahi mila: City planning in plain words"],["js:has(\\"27\\")","This text is missing: 27","Ye text nahi mila: 27"],["js:SRC.includes('photos/city.jpg')","Use the picture photos/city.jpg","Picture photos/city.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; position: relative; overflow: hidden; }
  .pic { height: 160mm; background: url(photos/city.jpg) center / cover; clip-path: polygon(0 0, 100% 0, 100% 74%, 0 100%); }
  main { padding: 8mm 18mm; }
  h1 { font-size: 42pt; line-height: 1; margin: 0; }
  p { font-size: 15pt; }
  strong { position: absolute; right: 10mm; bottom: 4mm; font-size: 88pt; line-height: 1; color: #466a86; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main><h1>Eleven streets, eleven ideas</h1><p>City planning in plain words</p></main>
  <strong>27</strong>
</div>` } },
    { h: { en: 'Page of numbers: Library, week 22', hi: 'Numbers ka page: Library, week 22' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Page of numbers.** Paper: 297 × 210mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Library, week 22\`, \`1,204\`, \`visitors\`, \`388\`, \`books out\`, \`17\`, \`new readers\`, \`broken lamps\`, \`Novels\`, \`46\`, \`Children\`, \`38\`, \`Science\`, \`21\`, \`Cooking\`, \`12\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Numbers ka page.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Library, week 22\`, \`1,204\`, \`visitors\`, \`388\`, \`books out\`, \`17\`, \`new readers\`, \`broken lamps\`, \`Novels\`, \`46\`, \`Children\`, \`38\`, \`Science\`, \`21\`, \`Cooking\`, \`12\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Library, week 22\\")","This text is missing: Library, week 22","Ye text nahi mila: Library, week 22"],["js:has(\\"1,204\\")","This text is missing: 1,204","Ye text nahi mila: 1,204"],["js:has(\\"visitors\\")","This text is missing: visitors","Ye text nahi mila: visitors"],["js:has(\\"388\\")","This text is missing: 388","Ye text nahi mila: 388"],["js:has(\\"books out\\")","This text is missing: books out","Ye text nahi mila: books out"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"new readers\\")","This text is missing: new readers","Ye text nahi mila: new readers"],["js:has(\\"broken lamps\\")","This text is missing: broken lamps","Ye text nahi mila: broken lamps"],["js:has(\\"Novels\\")","This text is missing: Novels","Ye text nahi mila: Novels"],["js:has(\\"46\\")","This text is missing: 46","Ye text nahi mila: 46"],["js:has(\\"Children\\")","This text is missing: Children","Ye text nahi mila: Children"],["js:has(\\"38\\")","This text is missing: 38","Ye text nahi mila: 38"],["js:has(\\"Science\\")","This text is missing: Science","Ye text nahi mila: Science"],["js:has(\\"21\\")","This text is missing: 21","Ye text nahi mila: 21"],["js:has(\\"Cooking\\")","This text is missing: Cooking","Ye text nahi mila: Cooking"],["js:has(\\"12\\")","This text is missing: 12","Ye text nahi mila: 12"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 28pt; margin: 0 0 8mm; }
  .tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5mm; }
  .tiles div { background: #dbe3ea; border-radius: 4mm; padding: 6mm; }
  .tiles b { display: block; font-size: 28pt; color: #466a86; }
  .bars { margin-top: 8mm; }
  .bars p { display: flex; align-items: center; gap: 4mm; margin: 3mm 0; }
  .bars span { width: 40mm; }
  .bars i { height: 8mm; background: #466a86; border-radius: 1.5mm; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Library, week 22</h1>
  <div class="tiles">
    <div><b>1,204</b>visitors</div>
    <div><b>388</b>books out</div>
    <div><b>17</b>new readers</div>
    <div><b>2</b>broken lamps</div>
  </div>
  <div class="bars">
    <p><span>Novels</span><i style="width: 46%"></i>46</p>
    <p><span>Children</span><i style="width: 38%"></i>38</p>
    <p><span>Science</span><i style="width: 21%"></i>21</p>
    <p><span>Cooking</span><i style="width: 12%"></i>12</p>
  </div>
</div>` } },
    { h: { en: 'Page of numbers: Night bus, May', hi: 'Numbers ka page: Night bus, May' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Page of numbers.** Paper: 297 × 210mm, no margin. Colours: ground \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, second \`#28224a\`.

- Text on it, in this order: \`Night bus, May\`, \`9,310\`, \`riders\`, \`31\`, \`nights\`, \`lost umbrellas\`, \`accidents\`, \`Line 1\`, \`58\`, \`Line 2\`, \`33\`, \`Line 3\`, \`19\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Numbers ka page.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, doosra \`#28224a\`.

- Uspar text, isi kram mein: \`Night bus, May\`, \`9,310\`, \`riders\`, \`31\`, \`nights\`, \`lost umbrellas\`, \`accidents\`, \`Line 1\`, \`58\`, \`Line 2\`, \`33\`, \`Line 3\`, \`19\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Night bus, May\\")","This text is missing: Night bus, May","Ye text nahi mila: Night bus, May"],["js:has(\\"9,310\\")","This text is missing: 9,310","Ye text nahi mila: 9,310"],["js:has(\\"riders\\")","This text is missing: riders","Ye text nahi mila: riders"],["js:has(\\"31\\")","This text is missing: 31","Ye text nahi mila: 31"],["js:has(\\"nights\\")","This text is missing: nights","Ye text nahi mila: nights"],["js:has(\\"lost umbrellas\\")","This text is missing: lost umbrellas","Ye text nahi mila: lost umbrellas"],["js:has(\\"accidents\\")","This text is missing: accidents","Ye text nahi mila: accidents"],["js:has(\\"Line 1\\")","This text is missing: Line 1","Ye text nahi mila: Line 1"],["js:has(\\"58\\")","This text is missing: 58","Ye text nahi mila: 58"],["js:has(\\"Line 2\\")","This text is missing: Line 2","Ye text nahi mila: Line 2"],["js:has(\\"33\\")","This text is missing: 33","Ye text nahi mila: 33"],["js:has(\\"Line 3\\")","This text is missing: Line 3","Ye text nahi mila: Line 3"],["js:has(\\"19\\")","This text is missing: 19","Ye text nahi mila: 19"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#ff9d5c')","Use the accent colour #ff9d5c","Accent rang #ff9d5c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #15122b; color: #f5efff; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 28pt; margin: 0 0 8mm; }
  .tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5mm; }
  .tiles div { background: #28224a; border-radius: 4mm; padding: 6mm; }
  .tiles b { display: block; font-size: 28pt; color: #ff9d5c; }
  .bars { margin-top: 8mm; }
  .bars p { display: flex; align-items: center; gap: 4mm; margin: 3mm 0; }
  .bars span { width: 40mm; }
  .bars i { height: 8mm; background: #ff9d5c; border-radius: 1.5mm; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Night bus, May</h1>
  <div class="tiles">
    <div><b>9,310</b>riders</div>
    <div><b>31</b>nights</div>
    <div><b>4</b>lost umbrellas</div>
    <div><b>0</b>accidents</div>
  </div>
  <div class="bars">
    <p><span>Line 1</span><i style="width: 58%"></i>58</p>
    <p><span>Line 2</span><i style="width: 33%"></i>33</p>
    <p><span>Line 3</span><i style="width: 19%"></i>19</p>
  </div>
</div>` } },
    { h: { en: 'Slides: Water for Wadgaon', hi: 'Slides: Water for Wadgaon' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Slides.** Paper: 320 × 180mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Water for Wadgaon\`, \`3 km to the next well\`, \`One pump for 600 people\`, \`Ready before the summer\`.
- Pictures: \`photos/hills.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Slides.** Kaagaz: 320 × 180mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Water for Wadgaon\`, \`3 km to the next well\`, \`One pump for 600 people\`, \`Ready before the summer\`.
- Pictures: \`photos/hills.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Water for Wadgaon\\")","This text is missing: Water for Wadgaon","Ye text nahi mila: Water for Wadgaon"],["js:has(\\"3 km to the next well\\")","This text is missing: 3 km to the next well","Ye text nahi mila: 3 km to the next well"],["js:has(\\"One pump for 600 people\\")","This text is missing: One pump for 600 people","Ye text nahi mila: One pump for 600 people"],["js:has(\\"Ready before the summer\\")","This text is missing: Ready before the summer","Ye text nahi mila: Ready before the summer"],["js:SRC.includes('photos/hills.jpg')","Use the picture photos/hills.jpg","Picture photos/hills.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*320mm\\\\s+180mm/","@page needs size: 320mm 180mm","@page ko size: 320mm 180mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 320mm 180mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 320mm; height: 179.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1.2fr 1fr; }
  main { padding: 18mm; display: grid; align-content: center; }
  h1 { font-size: 46pt; line-height: 1; margin: 0; color: #0f86b3; }
  ul { font-size: 20pt; line-height: 1.7; padding-left: 8mm; }
  .pic { background: url(photos/hills.jpg) center / cover; }
  @media screen { body { zoom: 0.25; } }
</style>
<div class="sheet">
  <main><h1>Water for Wadgaon</h1>
  <ul>
    <li>3 km to the next well</li>
    <li>One pump for 600 people</li>
    <li>Ready before the summer</li>
  </ul></main>
  <div class="pic"></div>
</div>` } },
    { h: { en: 'Slides: Why pages are slow', hi: 'Slides: Why pages are slow' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Slides.** Paper: 320 × 180mm, no margin. Colours: ground \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, second \`#1a1a2e\`.

- Text on it, in this order: \`Why pages are slow\`, \`Pictures too big\`, \`Fonts too many\`, \`Scripts nobody uses\`.
- Pictures: \`photos/code.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Slides.** Kaagaz: 320 × 180mm, margin nahi. Rang: zameen \`#0a0a14\`, text \`#f4f4ff\`, accent \`#39ff88\`, doosra \`#1a1a2e\`.

- Uspar text, isi kram mein: \`Why pages are slow\`, \`Pictures too big\`, \`Fonts too many\`, \`Scripts nobody uses\`.
- Pictures: \`photos/code.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Why pages are slow\\")","This text is missing: Why pages are slow","Ye text nahi mila: Why pages are slow"],["js:has(\\"Pictures too big\\")","This text is missing: Pictures too big","Ye text nahi mila: Pictures too big"],["js:has(\\"Fonts too many\\")","This text is missing: Fonts too many","Ye text nahi mila: Fonts too many"],["js:has(\\"Scripts nobody uses\\")","This text is missing: Scripts nobody uses","Ye text nahi mila: Scripts nobody uses"],["js:SRC.includes('photos/code.jpg')","Use the picture photos/code.jpg","Picture photos/code.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*320mm\\\\s+180mm/","@page needs size: 320mm 180mm","@page ko size: 320mm 180mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#39ff88')","Use the accent colour #39ff88","Accent rang #39ff88 lagao"]]);`, solution: `<style>
  @page { size: 320mm 180mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 320mm; height: 179.8mm; overflow: hidden; background: #0a0a14; color: #f4f4ff; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1.2fr 1fr; }
  main { padding: 18mm; display: grid; align-content: center; }
  h1 { font-size: 46pt; line-height: 1; margin: 0; color: #39ff88; }
  ul { font-size: 20pt; line-height: 1.7; padding-left: 8mm; }
  .pic { background: url(photos/code.jpg) center / cover; }
  @media screen { body { zoom: 0.25; } }
</style>
<div class="sheet">
  <main><h1>Why pages are slow</h1>
  <ul>
    <li>Pictures too big</li>
    <li>Fonts too many</li>
    <li>Scripts nobody uses</li>
  </ul></main>
  <div class="pic"></div>
</div>` } },
    { h: { en: 'Slides: A cup with a crack', hi: 'Slides: A cup with a crack' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Slides.** Paper: 320 × 180mm, no margin. Colours: ground \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, second \`#f1d9cb\`.

- Text on it, in this order: \`A cup with a crack\`, \`Heat\`, \`Haste\`, \`Gold repairs both\`.
- Pictures: \`photos/cup.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Slides.** Kaagaz: 320 × 180mm, margin nahi. Rang: zameen \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, doosra \`#f1d9cb\`.

- Uspar text, isi kram mein: \`A cup with a crack\`, \`Heat\`, \`Haste\`, \`Gold repairs both\`.
- Pictures: \`photos/cup.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"A cup with a crack\\")","This text is missing: A cup with a crack","Ye text nahi mila: A cup with a crack"],["js:has(\\"Heat\\")","This text is missing: Heat","Ye text nahi mila: Heat"],["js:has(\\"Haste\\")","This text is missing: Haste","Ye text nahi mila: Haste"],["js:has(\\"Gold repairs both\\")","This text is missing: Gold repairs both","Ye text nahi mila: Gold repairs both"],["js:SRC.includes('photos/cup.jpg')","Use the picture photos/cup.jpg","Picture photos/cup.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*320mm\\\\s+180mm/","@page needs size: 320mm 180mm","@page ko size: 320mm 180mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b9512f')","Use the accent colour #b9512f","Accent rang #b9512f lagao"]]);`, solution: `<style>
  @page { size: 320mm 180mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 320mm; height: 179.8mm; overflow: hidden; background: #fbf2ec; color: #4d2a1c; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1.2fr 1fr; }
  main { padding: 18mm; display: grid; align-content: center; }
  h1 { font-size: 46pt; line-height: 1; margin: 0; color: #b9512f; }
  ul { font-size: 20pt; line-height: 1.7; padding-left: 8mm; }
  .pic { background: url(photos/cup.jpg) center / cover; }
  @media screen { body { zoom: 0.25; } }
</style>
<div class="sheet">
  <main><h1>A cup with a crack</h1>
  <ul>
    <li>Heat</li>
    <li>Haste</li>
    <li>Gold repairs both</li>
  </ul></main>
  <div class="pic"></div>
</div>` } },
    { h: { en: 'Instruction sheet: Tea for beginners', hi: 'Nirdesh sheet: Tea for beginners' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Instruction sheet.** Paper: 210 × 297mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`Tea for beginners\`, \`Fetch water. From the tap is fine.\`, \`Boil it with ginger.\`, \`Wait. Ask somebody how they are.\`, \`Drink slowly.\`, \`Careful: hot.\`.
- Pictures: \`pics/mountain.svg\`, \`pics/chai.svg\`, \`pics/cat.svg\`, \`pics/books.svg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Nirdesh sheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`Tea for beginners\`, \`Fetch water. From the tap is fine.\`, \`Boil it with ginger.\`, \`Wait. Ask somebody how they are.\`, \`Drink slowly.\`, \`Careful: hot.\`.
- Pictures: \`pics/mountain.svg\`, \`pics/chai.svg\`, \`pics/cat.svg\`, \`pics/books.svg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Tea for beginners\\")","This text is missing: Tea for beginners","Ye text nahi mila: Tea for beginners"],["js:has(\\"Fetch water. From the tap is fine.\\")","This text is missing: Fetch water. From the tap is fine.","Ye text nahi mila: Fetch water. From the tap is fine."],["js:has(\\"Boil it with ginger.\\")","This text is missing: Boil it with ginger.","Ye text nahi mila: Boil it with ginger."],["js:has(\\"Wait. Ask somebody how they are.\\")","This text is missing: Wait. Ask somebody how they are.","Ye text nahi mila: Wait. Ask somebody how they are."],["js:has(\\"Drink slowly.\\")","This text is missing: Drink slowly.","Ye text nahi mila: Drink slowly."],["js:has(\\"Careful: hot.\\")","This text is missing: Careful: hot.","Ye text nahi mila: Careful: hot."],["js:SRC.includes('pics/mountain.svg')","Use the picture pics/mountain.svg","Picture pics/mountain.svg lagao"],["js:SRC.includes('pics/chai.svg')","Use the picture pics/chai.svg","Picture pics/chai.svg lagao"],["js:SRC.includes('pics/cat.svg')","Use the picture pics/cat.svg","Picture pics/cat.svg lagao"],["js:SRC.includes('pics/books.svg')","Use the picture pics/books.svg","Picture pics/books.svg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#f0693c')","Use the accent colour #f0693c","Accent rang #f0693c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fff1e8; color: #5b2e20; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 32pt; line-height: 1; margin: 0 0 8mm; }
  .steps { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; }
  section { position: relative; border: 0.5mm solid #f0693c; border-radius: 5mm; padding: 6mm; text-align: center; }
  section img { height: 48mm; }
  section b { position: absolute; left: 5mm; top: 2mm; font-size: 28pt; color: #f0693c; }
  p { margin: 0; font-size: 13pt; }
  aside { margin-top: 8mm; padding: 6mm; background: #ffdcc8; border-left: 2mm solid #f0693c; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Tea for beginners</h1>
  <div class="steps">
    <section><b>1</b><img src="pics/mountain.svg" alt=""><p>Fetch water. From the tap is fine.</p></section>
    <section><b>2</b><img src="pics/chai.svg" alt=""><p>Boil it with ginger.</p></section>
    <section><b>3</b><img src="pics/cat.svg" alt=""><p>Wait. Ask somebody how they are.</p></section>
    <section><b>4</b><img src="pics/books.svg" alt=""><p>Drink slowly.</p></section>
  </div>
  <aside>Careful: hot.</aside>
</div>` } },
    { h: { en: 'Instruction sheet: Come to school by train', hi: 'Nirdesh sheet: Come to school by train' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Instruction sheet.** Paper: 210 × 297mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Come to school by train\`, \`Take the 7:40.\`, \`Third stop, big clock.\`, \`Ten minutes by bicycle.\`, \`You are early. Read.\`, \`The 8:10 is always late.\`.
- Pictures: \`pics/train.svg\`, \`pics/city.svg\`, \`pics/bike.svg\`, \`pics/books.svg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Nirdesh sheet.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Come to school by train\`, \`Take the 7:40.\`, \`Third stop, big clock.\`, \`Ten minutes by bicycle.\`, \`You are early. Read.\`, \`The 8:10 is always late.\`.
- Pictures: \`pics/train.svg\`, \`pics/city.svg\`, \`pics/bike.svg\`, \`pics/books.svg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Come to school by train\\")","This text is missing: Come to school by train","Ye text nahi mila: Come to school by train"],["js:has(\\"Take the 7:40.\\")","This text is missing: Take the 7:40.","Ye text nahi mila: Take the 7:40."],["js:has(\\"Third stop, big clock.\\")","This text is missing: Third stop, big clock.","Ye text nahi mila: Third stop, big clock."],["js:has(\\"Ten minutes by bicycle.\\")","This text is missing: Ten minutes by bicycle.","Ye text nahi mila: Ten minutes by bicycle."],["js:has(\\"You are early. Read.\\")","This text is missing: You are early. Read.","Ye text nahi mila: You are early. Read."],["js:has(\\"The 8:10 is always late.\\")","This text is missing: The 8:10 is always late.","Ye text nahi mila: The 8:10 is always late."],["js:SRC.includes('pics/train.svg')","Use the picture pics/train.svg","Picture pics/train.svg lagao"],["js:SRC.includes('pics/city.svg')","Use the picture pics/city.svg","Picture pics/city.svg lagao"],["js:SRC.includes('pics/bike.svg')","Use the picture pics/bike.svg","Picture pics/bike.svg lagao"],["js:SRC.includes('pics/books.svg')","Use the picture pics/books.svg","Picture pics/books.svg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 32pt; line-height: 1; margin: 0 0 8mm; }
  .steps { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; }
  section { position: relative; border: 0.5mm solid #0f86b3; border-radius: 5mm; padding: 6mm; text-align: center; }
  section img { height: 48mm; }
  section b { position: absolute; left: 5mm; top: 2mm; font-size: 28pt; color: #0f86b3; }
  p { margin: 0; font-size: 13pt; }
  aside { margin-top: 8mm; padding: 6mm; background: #cfe7f2; border-left: 2mm solid #0f86b3; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Come to school by train</h1>
  <div class="steps">
    <section><b>1</b><img src="pics/train.svg" alt=""><p>Take the 7:40.</p></section>
    <section><b>2</b><img src="pics/city.svg" alt=""><p>Third stop, big clock.</p></section>
    <section><b>3</b><img src="pics/bike.svg" alt=""><p>Ten minutes by bicycle.</p></section>
    <section><b>4</b><img src="pics/books.svg" alt=""><p>You are early. Read.</p></section>
  </div>
  <aside>The 8:10 is always late.</aside>
</div>` } },
  ],
};
