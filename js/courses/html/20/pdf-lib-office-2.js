export default {
  id: 'pdf-lib-office-2',
  title: { en: 'PDFs: Resume, letters, office 2', hi: 'PDF: Resume, letters, office 2' },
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
    { h: { en: 'Minutes of a meeting: Garden group, June', hi: 'Meeting ke minutes: Garden group, June' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Minutes of a meeting.** Paper: 210 × 297mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Garden group, June\`, \`Joy, Tara, Asha\`, \`What we said\`, \`Who\`, \`Until\`, \`Water tank leaks at the bottom.\`, \`Joy\`, \`Friday\`, \`Seeds for autumn.\`, \`Tara\`, \`1 July\`, \`Ask the school for old tyres.\`, \`Asha\`, \`soon\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Meeting ke minutes.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Garden group, June\`, \`Joy, Tara, Asha\`, \`What we said\`, \`Who\`, \`Until\`, \`Water tank leaks at the bottom.\`, \`Joy\`, \`Friday\`, \`Seeds for autumn.\`, \`Tara\`, \`1 July\`, \`Ask the school for old tyres.\`, \`Asha\`, \`soon\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Garden group, June\\")","This text is missing: Garden group, June","Ye text nahi mila: Garden group, June"],["js:has(\\"Joy, Tara, Asha\\")","This text is missing: Joy, Tara, Asha","Ye text nahi mila: Joy, Tara, Asha"],["js:has(\\"What we said\\")","This text is missing: What we said","Ye text nahi mila: What we said"],["js:has(\\"Who\\")","This text is missing: Who","Ye text nahi mila: Who"],["js:has(\\"Until\\")","This text is missing: Until","Ye text nahi mila: Until"],["js:has(\\"Water tank leaks at the bottom.\\")","This text is missing: Water tank leaks at the bottom.","Ye text nahi mila: Water tank leaks at the bottom."],["js:has(\\"Joy\\")","This text is missing: Joy","Ye text nahi mila: Joy"],["js:has(\\"Friday\\")","This text is missing: Friday","Ye text nahi mila: Friday"],["js:has(\\"Seeds for autumn.\\")","This text is missing: Seeds for autumn.","Ye text nahi mila: Seeds for autumn."],["js:has(\\"Tara\\")","This text is missing: Tara","Ye text nahi mila: Tara"],["js:has(\\"1 July\\")","This text is missing: 1 July","Ye text nahi mila: 1 July"],["js:has(\\"Ask the school for old tyres.\\")","This text is missing: Ask the school for old tyres.","Ye text nahi mila: Ask the school for old tyres."],["js:has(\\"Asha\\")","This text is missing: Asha","Ye text nahi mila: Asha"],["js:has(\\"soon\\")","This text is missing: soon","Ye text nahi mila: soon"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: system-ui, sans-serif; padding: 20mm; }
  h1 { font-size: 28pt; margin: 0; color: #3f7a4d; }
  table { width: 100%; border-collapse: collapse; margin-top: 10mm; }
  th { background: #3f7a4d; color: white; text-align: left; padding: 3mm; }
  td { padding: 4mm 3mm; border-bottom: 0.3mm solid #dbe8d6; vertical-align: top; }
  td:last-child { white-space: nowrap; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Garden group, June</h1>
  <p>Joy, Tara, Asha</p>
  <table>
    <tr><th>What we said</th><th>Who</th><th>Until</th></tr>
    <tr><td>Water tank leaks at the bottom.</td><td>Joy</td><td>Friday</td></tr>
    <tr><td>Seeds for autumn.</td><td>Tara</td><td>1 July</td></tr>
    <tr><td>Ask the school for old tyres.</td><td>Asha</td><td>soon</td></tr>
  </table>
</div>` } },
    { h: { en: 'Form to fill in: New reader', hi: 'Bharne ka form: New reader' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Form to fill in.** Paper: 210 × 297mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`New reader\`, \`Name\`, \`Address\`, \`Phone\`, \`Born on\`, \`A book you love\`, \`Signature: ______________________\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Bharne ka form.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`New reader\`, \`Name\`, \`Address\`, \`Phone\`, \`Born on\`, \`A book you love\`, \`Signature: ______________________\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"New reader\\")","This text is missing: New reader","Ye text nahi mila: New reader"],["js:has(\\"Name\\")","This text is missing: Name","Ye text nahi mila: Name"],["js:has(\\"Address\\")","This text is missing: Address","Ye text nahi mila: Address"],["js:has(\\"Phone\\")","This text is missing: Phone","Ye text nahi mila: Phone"],["js:has(\\"Born on\\")","This text is missing: Born on","Ye text nahi mila: Born on"],["js:has(\\"A book you love\\")","This text is missing: A book you love","Ye text nahi mila: A book you love"],["js:has(\\"Signature: ______________________\\")","This text is missing: Signature: ______________________","Ye text nahi mila: Signature: ______________________"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; padding: 20mm; }
  h1 { font-size: 28pt; margin: 0 0 10mm; color: #0f86b3; }
  label { display: block; font-size: 11pt; margin-bottom: 7mm; }
  label span { display: block; height: 11mm; border: 0.3mm solid #0f86b3; border-radius: 1.5mm; background: #cfe7f2; margin-top: 1.5mm; }
  footer { margin-top: 12mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>New reader</h1>
  <label>Name<span></span></label>
  <label>Address<span></span></label>
  <label>Phone<span></span></label>
  <label>Born on<span></span></label>
  <label>A book you love<span></span></label>
  <footer>Signature: ______________________</footer>
</div>` } },
    { h: { en: 'Form to fill in: Join the dance class', hi: 'Bharne ka form: Join the dance class' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Form to fill in.** Paper: 210 × 297mm, no margin. Colours: ground \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, second \`#efd9ea\`.

- Text on it, in this order: \`Join the dance class\`, \`Name\`, \`Shoe size\`, \`Left foot or right foot?\`, \`Who should we call if you fall?\`, \`Date and signature: ______________________\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Bharne ka form.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, doosra \`#efd9ea\`.

- Uspar text, isi kram mein: \`Join the dance class\`, \`Name\`, \`Shoe size\`, \`Left foot or right foot?\`, \`Who should we call if you fall?\`, \`Date and signature: ______________________\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Join the dance class\\")","This text is missing: Join the dance class","Ye text nahi mila: Join the dance class"],["js:has(\\"Name\\")","This text is missing: Name","Ye text nahi mila: Name"],["js:has(\\"Shoe size\\")","This text is missing: Shoe size","Ye text nahi mila: Shoe size"],["js:has(\\"Left foot or right foot?\\")","This text is missing: Left foot or right foot?","Ye text nahi mila: Left foot or right foot?"],["js:has(\\"Who should we call if you fall?\\")","This text is missing: Who should we call if you fall?","Ye text nahi mila: Who should we call if you fall?"],["js:has(\\"Date and signature: ______________________\\")","This text is missing: Date and signature: ______________________","Ye text nahi mila: Date and signature: ______________________"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b5338a')","Use the accent colour #b5338a","Accent rang #b5338a lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f9f1f8; color: #4a1942; font-family: system-ui, sans-serif; padding: 20mm; }
  h1 { font-size: 28pt; margin: 0 0 10mm; color: #b5338a; }
  label { display: block; font-size: 11pt; margin-bottom: 7mm; }
  label span { display: block; height: 11mm; border: 0.3mm solid #b5338a; border-radius: 1.5mm; background: #efd9ea; margin-top: 1.5mm; }
  footer { margin-top: 12mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Join the dance class</h1>
  <label>Name<span></span></label>
  <label>Shoe size<span></span></label>
  <label>Left foot or right foot?<span></span></label>
  <label>Who should we call if you fall?<span></span></label>
  <footer>Date and signature: ______________________</footer>
</div>` } },
    { h: { en: 'Labels for folders: Tax', hi: 'Folder ke labels: Tax' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Labels for folders.** Paper: 210 × 297mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Tax\`, \`2027\`, \`House\`, \`keep\`, \`Doctor\`, \`all\`, \`Letters\`, \`love\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Folder ke labels.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Tax\`, \`2027\`, \`House\`, \`keep\`, \`Doctor\`, \`all\`, \`Letters\`, \`love\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Tax\\")","This text is missing: Tax","Ye text nahi mila: Tax"],["js:has(\\"2027\\")","This text is missing: 2027","Ye text nahi mila: 2027"],["js:has(\\"House\\")","This text is missing: House","Ye text nahi mila: House"],["js:has(\\"keep\\")","This text is missing: keep","Ye text nahi mila: keep"],["js:has(\\"Doctor\\")","This text is missing: Doctor","Ye text nahi mila: Doctor"],["js:has(\\"all\\")","This text is missing: all","Ye text nahi mila: all"],["js:has(\\"Letters\\")","This text is missing: Letters","Ye text nahi mila: Letters"],["js:has(\\"love\\")","This text is missing: love","Ye text nahi mila: love"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; display: flex; gap: 6mm; padding: 12mm; }
  .sheet div { width: 40mm; height: 190mm; border: 0.3mm solid #1f2a36; border-top: 24mm solid #466a86; padding: 6mm 0; display: flex; flex-direction: column; align-items: center; justify-content: space-between; }
  h2 { writing-mode: vertical-rl; transform: rotate(180deg); font-size: 26pt; margin: 0; }
  b { font-size: 18pt; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><h2>Tax</h2><b>2027</b></div>
  <div><h2>House</h2><b>keep</b></div>
  <div><h2>Doctor</h2><b>all</b></div>
  <div><h2>Letters</h2><b>love</b></div>
</div>` } },
    { h: { en: 'Labels for folders: Recipes', hi: 'Folder ke labels: Recipes' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Labels for folders.** Paper: 210 × 297mm, no margin. Colours: ground \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, second \`#efd9ea\`.

- Text on it, in this order: \`Recipes\`, \`Songs\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Folder ke labels.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, doosra \`#efd9ea\`.

- Uspar text, isi kram mein: \`Recipes\`, \`Songs\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Recipes\\")","This text is missing: Recipes","Ye text nahi mila: Recipes"],["js:has(\\"Songs\\")","This text is missing: Songs","Ye text nahi mila: Songs"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b5338a')","Use the accent colour #b5338a","Accent rang #b5338a lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f9f1f8; color: #4a1942; font-family: system-ui, sans-serif; display: flex; gap: 6mm; padding: 12mm; }
  .sheet div { width: 40mm; height: 190mm; border: 0.3mm solid #4a1942; border-top: 24mm solid #b5338a; padding: 6mm 0; display: flex; flex-direction: column; align-items: center; justify-content: space-between; }
  h2 { writing-mode: vertical-rl; transform: rotate(180deg); font-size: 26pt; margin: 0; }
  b { font-size: 18pt; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><h2>Recipes</h2><b>1</b></div>
  <div><h2>Recipes</h2><b>2</b></div>
  <div><h2>Songs</h2><b>A-M</b></div>
</div>` } },
  ],
};
