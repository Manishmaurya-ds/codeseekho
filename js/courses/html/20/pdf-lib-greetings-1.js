export default {
  id: 'pdf-lib-greetings-1',
  title: { en: 'PDFs: Invitations and greetings 1', hi: 'PDF: Invitation aur greetings 1' },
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
    { h: { en: 'Wedding invitation: Meera', hi: 'Shaadi ka invitation: Meera' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Wedding invitation.** Paper: 127 × 178mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`With their families\`, \`Meera\`, \`and\`, \`Kabir\`, \`ask you to their wedding\`, \`Saturday, 4 December 2027\`, \`Old mango garden, Lucknow\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Shaadi ka invitation.** Kaagaz: 127 × 178mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`With their families\`, \`Meera\`, \`and\`, \`Kabir\`, \`ask you to their wedding\`, \`Saturday, 4 December 2027\`, \`Old mango garden, Lucknow\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"With their families\\")","This text is missing: With their families","Ye text nahi mila: With their families"],["js:has(\\"Meera\\")","This text is missing: Meera","Ye text nahi mila: Meera"],["js:has(\\"and\\")","This text is missing: and","Ye text nahi mila: and"],["js:has(\\"Kabir\\")","This text is missing: Kabir","Ye text nahi mila: Kabir"],["js:has(\\"ask you to their wedding\\")","This text is missing: ask you to their wedding","Ye text nahi mila: ask you to their wedding"],["js:has(\\"Saturday, 4 December 2027\\")","This text is missing: Saturday, 4 December 2027","Ye text nahi mila: Saturday, 4 December 2027"],["js:has(\\"Old mango garden, Lucknow\\")","This text is missing: Old mango garden, Lucknow","Ye text nahi mila: Old mango garden, Lucknow"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*127mm\\\\s+178mm/","@page needs size: 127mm 178mm","@page ko size: 127mm 178mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 127mm 178mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 127mm; height: 177.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: Georgia, serif; text-align: center; padding: 18mm 12mm; box-shadow: inset 0 0 0 5mm #fffdf6, inset 0 0 0 5.6mm #a07a2c, inset 0 0 0 7mm #fffdf6, inset 0 0 0 7.2mm #a07a2c; line-height: 1.6; }
  h1 { font-size: 34pt; font-weight: 400; line-height: 1.1; color: #a07a2c; }
  h1 i { display: block; font-size: 15pt; }
  @media screen { body { zoom: 0.63; } }
</style>
<div class="sheet">
  <p>With their families</p>
  <h1>Meera<i>and</i>Kabir</h1>
  <p>ask you to their wedding</p>
  <p>Saturday, 4 December 2027<br>Old mango garden, Lucknow</p>
</div>` } },
    { h: { en: 'Wedding invitation: Zoya', hi: 'Shaadi ka invitation: Zoya' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Wedding invitation.** Paper: 127 × 178mm, no margin. Colours: ground \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, second \`#1b2a44\`.

- Text on it, in this order: \`With their families\`, \`Zoya\`, \`and\`, \`Imran\`, \`ask you to their wedding\`, \`Friday, 19 November 2027\`, \`Lake palace, Bhopal\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Shaadi ka invitation.** Kaagaz: 127 × 178mm, margin nahi. Rang: zameen \`#0f1a2b\`, text \`#f3ead7\`, accent \`#c9a45c\`, doosra \`#1b2a44\`.

- Uspar text, isi kram mein: \`With their families\`, \`Zoya\`, \`and\`, \`Imran\`, \`ask you to their wedding\`, \`Friday, 19 November 2027\`, \`Lake palace, Bhopal\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"With their families\\")","This text is missing: With their families","Ye text nahi mila: With their families"],["js:has(\\"Zoya\\")","This text is missing: Zoya","Ye text nahi mila: Zoya"],["js:has(\\"and\\")","This text is missing: and","Ye text nahi mila: and"],["js:has(\\"Imran\\")","This text is missing: Imran","Ye text nahi mila: Imran"],["js:has(\\"ask you to their wedding\\")","This text is missing: ask you to their wedding","Ye text nahi mila: ask you to their wedding"],["js:has(\\"Friday, 19 November 2027\\")","This text is missing: Friday, 19 November 2027","Ye text nahi mila: Friday, 19 November 2027"],["js:has(\\"Lake palace, Bhopal\\")","This text is missing: Lake palace, Bhopal","Ye text nahi mila: Lake palace, Bhopal"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*127mm\\\\s+178mm/","@page needs size: 127mm 178mm","@page ko size: 127mm 178mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the accent colour #c9a45c","Accent rang #c9a45c lagao"]]);`, solution: `<style>
  @page { size: 127mm 178mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 127mm; height: 177.8mm; overflow: hidden; background: #0f1a2b; color: #f3ead7; font-family: Georgia, serif; text-align: center; padding: 18mm 12mm; box-shadow: inset 0 0 0 5mm #0f1a2b, inset 0 0 0 5.6mm #c9a45c, inset 0 0 0 7mm #0f1a2b, inset 0 0 0 7.2mm #c9a45c; line-height: 1.6; }
  h1 { font-size: 34pt; font-weight: 400; line-height: 1.1; color: #c9a45c; }
  h1 i { display: block; font-size: 15pt; }
  @media screen { body { zoom: 0.63; } }
</style>
<div class="sheet">
  <p>With their families</p>
  <h1>Zoya<i>and</i>Imran</h1>
  <p>ask you to their wedding</p>
  <p>Friday, 19 November 2027<br>Lake palace, Bhopal</p>
</div>` } },
    { h: { en: 'Wedding invitation: Ira', hi: 'Shaadi ka invitation: Ira' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Wedding invitation.** Paper: 127 × 178mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`With their families\`, \`Ira\`, \`and\`, \`Joy\`, \`ask you to their wedding\`, \`Sunday, 13 February 2028\`, \`Grandfather's roof, Kolkata\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Shaadi ka invitation.** Kaagaz: 127 × 178mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`With their families\`, \`Ira\`, \`and\`, \`Joy\`, \`ask you to their wedding\`, \`Sunday, 13 February 2028\`, \`Grandfather's roof, Kolkata\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"With their families\\")","This text is missing: With their families","Ye text nahi mila: With their families"],["js:has(\\"Ira\\")","This text is missing: Ira","Ye text nahi mila: Ira"],["js:has(\\"and\\")","This text is missing: and","Ye text nahi mila: and"],["js:has(\\"Joy\\")","This text is missing: Joy","Ye text nahi mila: Joy"],["js:has(\\"ask you to their wedding\\")","This text is missing: ask you to their wedding","Ye text nahi mila: ask you to their wedding"],["js:has(\\"Sunday, 13 February 2028\\")","This text is missing: Sunday, 13 February 2028","Ye text nahi mila: Sunday, 13 February 2028"],["js:has(\\"Grandfather's roof, Kolkata\\")","This text is missing: Grandfather's roof, Kolkata","Ye text nahi mila: Grandfather's roof, Kolkata"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*127mm\\\\s+178mm/","@page needs size: 127mm 178mm","@page ko size: 127mm 178mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 127mm 178mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 127mm; height: 177.8mm; overflow: hidden; background: #fff0f3; color: #5a1230; font-family: Georgia, serif; text-align: center; padding: 18mm 12mm; box-shadow: inset 0 0 0 5mm #fff0f3, inset 0 0 0 5.6mm #d6336c, inset 0 0 0 7mm #fff0f3, inset 0 0 0 7.2mm #d6336c; line-height: 1.6; }
  h1 { font-size: 34pt; font-weight: 400; line-height: 1.1; color: #d6336c; }
  h1 i { display: block; font-size: 15pt; }
  @media screen { body { zoom: 0.63; } }
</style>
<div class="sheet">
  <p>With their families</p>
  <h1>Ira<i>and</i>Joy</h1>
  <p>ask you to their wedding</p>
  <p>Sunday, 13 February 2028<br>Grandfather's roof, Kolkata</p>
</div>` } },
    { h: { en: 'Birthday invitation: Tara is turning', hi: 'Birthday invitation: Tara is turning' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Birthday invitation.** Paper: 148 × 148mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`Tara is turning\`, \`Saturday at four\`, \`The house with the swing\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Birthday invitation.** Kaagaz: 148 × 148mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`Tara is turning\`, \`Saturday at four\`, \`The house with the swing\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Tara is turning\\")","This text is missing: Tara is turning","Ye text nahi mila: Tara is turning"],["js:has(\\"Saturday at four\\")","This text is missing: Saturday at four","Ye text nahi mila: Saturday at four"],["js:has(\\"The house with the swing\\")","This text is missing: The house with the swing","Ye text nahi mila: The house with the swing"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+148mm/","@page needs size: 148mm 148mm","@page ko size: 148mm 148mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 148mm 148mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 147.8mm; overflow: hidden; color: #3a3000; font-family: system-ui, sans-serif; text-align: center; padding: 10mm; background: radial-gradient(circle, #c98f00 1.6mm, transparent 1.8mm) 0 0 / 16mm 16mm, radial-gradient(circle, #3a3000 1mm, transparent 1.2mm) 8mm 8mm / 16mm 16mm, #fbe9a6; }
  strong { display: block; font-size: 120pt; line-height: 0.9; color: #c98f00; }
  h1, p { margin: 0 auto; background: #fff8df; width: 100mm; padding: 2mm; }
  h1 { font-size: 26pt; }
  p { font-size: 13pt; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <strong>7</strong>
  <h1>Tara is turning</h1>
  <p>Saturday at four<br>The house with the swing</p>
</div>` } },
    { h: { en: 'Birthday invitation: Dada makes it to', hi: 'Birthday invitation: Dada makes it to' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Birthday invitation.** Paper: 148 × 148mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`80\`, \`Dada makes it to\`, \`Sunday, all day\`, \`Bring your loudest song\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Birthday invitation.** Kaagaz: 148 × 148mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`80\`, \`Dada makes it to\`, \`Sunday, all day\`, \`Bring your loudest song\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"80\\")","This text is missing: 80","Ye text nahi mila: 80"],["js:has(\\"Dada makes it to\\")","This text is missing: Dada makes it to","Ye text nahi mila: Dada makes it to"],["js:has(\\"Sunday, all day\\")","This text is missing: Sunday, all day","Ye text nahi mila: Sunday, all day"],["js:has(\\"Bring your loudest song\\")","This text is missing: Bring your loudest song","Ye text nahi mila: Bring your loudest song"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+148mm/","@page needs size: 148mm 148mm","@page ko size: 148mm 148mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 148mm 148mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 147.8mm; overflow: hidden; color: #12403a; font-family: system-ui, sans-serif; text-align: center; padding: 10mm; background: radial-gradient(circle, #159a7c 1.6mm, transparent 1.8mm) 0 0 / 16mm 16mm, radial-gradient(circle, #12403a 1mm, transparent 1.2mm) 8mm 8mm / 16mm 16mm, #cdeee2; }
  strong { display: block; font-size: 120pt; line-height: 0.9; color: #159a7c; }
  h1, p { margin: 0 auto; background: #effaf5; width: 100mm; padding: 2mm; }
  h1 { font-size: 26pt; }
  p { font-size: 13pt; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <strong>80</strong>
  <h1>Dada makes it to</h1>
  <p>Sunday, all day<br>Bring your loudest song</p>
</div>` } },
    { h: { en: 'Birthday invitation: Nobody believes it', hi: 'Birthday invitation: Nobody believes it' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Birthday invitation.** Paper: 148 × 148mm, no margin. Colours: ground \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, second \`#dfd8ff\`.

- Text on it, in this order: \`30\`, \`Nobody believes it\`, \`Friday, late\`, \`Roof, flat 9\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Birthday invitation.** Kaagaz: 148 × 148mm, margin nahi. Rang: zameen \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, doosra \`#dfd8ff\`.

- Uspar text, isi kram mein: \`30\`, \`Nobody believes it\`, \`Friday, late\`, \`Roof, flat 9\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"30\\")","This text is missing: 30","Ye text nahi mila: 30"],["js:has(\\"Nobody believes it\\")","This text is missing: Nobody believes it","Ye text nahi mila: Nobody believes it"],["js:has(\\"Friday, late\\")","This text is missing: Friday, late","Ye text nahi mila: Friday, late"],["js:has(\\"Roof, flat 9\\")","This text is missing: Roof, flat 9","Ye text nahi mila: Roof, flat 9"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+148mm/","@page needs size: 148mm 148mm","@page ko size: 148mm 148mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#6a48f0')","Use the accent colour #6a48f0","Accent rang #6a48f0 lagao"]]);`, solution: `<style>
  @page { size: 148mm 148mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 147.8mm; overflow: hidden; color: #2e2466; font-family: system-ui, sans-serif; text-align: center; padding: 10mm; background: radial-gradient(circle, #6a48f0 1.6mm, transparent 1.8mm) 0 0 / 16mm 16mm, radial-gradient(circle, #2e2466 1mm, transparent 1.2mm) 8mm 8mm / 16mm 16mm, #dfd8ff; }
  strong { display: block; font-size: 120pt; line-height: 0.9; color: #6a48f0; }
  h1, p { margin: 0 auto; background: #f5f3ff; width: 100mm; padding: 2mm; }
  h1 { font-size: 26pt; }
  p { font-size: 13pt; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <strong>30</strong>
  <h1>Nobody believes it</h1>
  <p>Friday, late<br>Roof, flat 9</p>
</div>` } },
    { h: { en: 'Save the date: 14', hi: 'Save the date: 14' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Save the date.** Paper: 148 × 105mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`Save the date\`, \`14\`, \`11\`, \`27\`, \`Asha and Dev\`.
- Pictures: \`photos/larch.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Save the date.** Kaagaz: 148 × 105mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`Save the date\`, \`14\`, \`11\`, \`27\`, \`Asha and Dev\`.
- Pictures: \`photos/larch.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Save the date\\")","This text is missing: Save the date","Ye text nahi mila: Save the date"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"27\\")","This text is missing: 27","Ye text nahi mila: 27"],["js:has(\\"Asha and Dev\\")","This text is missing: Asha and Dev","Ye text nahi mila: Asha and Dev"],["js:SRC.includes('photos/larch.jpg')","Use the picture photos/larch.jpg","Picture photos/larch.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+105mm/","@page needs size: 148mm 105mm","@page ko size: 148mm 105mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 148mm 105mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 104.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: Georgia, serif; display: grid; grid-template-columns: 1fr 1fr; }
  .pic { background: url(photos/larch.jpg) center / cover; }
  main { display: grid; place-content: center; text-align: center; }
  h1 { font-size: 42pt; font-weight: 400; line-height: 1; margin: 4mm 0; color: #3f7a4d; }
  p { margin: 0; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main><p>Save the date</p><h1>14<br>11<br>27</h1><p>Asha and Dev</p></main>
</div>` } },
    { h: { en: 'Save the date: 02', hi: 'Save the date: 02' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Save the date.** Paper: 148 × 105mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`Save the date\`, \`02\`, \`28\`, \`Leela and Tom\`.
- Pictures: \`photos/hills.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Save the date.** Kaagaz: 148 × 105mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`Save the date\`, \`02\`, \`28\`, \`Leela and Tom\`.
- Pictures: \`photos/hills.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Save the date\\")","This text is missing: Save the date","Ye text nahi mila: Save the date"],["js:has(\\"02\\")","This text is missing: 02","Ye text nahi mila: 02"],["js:has(\\"28\\")","This text is missing: 28","Ye text nahi mila: 28"],["js:has(\\"Leela and Tom\\")","This text is missing: Leela and Tom","Ye text nahi mila: Leela and Tom"],["js:SRC.includes('photos/hills.jpg')","Use the picture photos/hills.jpg","Picture photos/hills.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+105mm/","@page needs size: 148mm 105mm","@page ko size: 148mm 105mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 148mm 105mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 104.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: Georgia, serif; display: grid; grid-template-columns: 1fr 1fr; }
  .pic { background: url(photos/hills.jpg) center / cover; }
  main { display: grid; place-content: center; text-align: center; }
  h1 { font-size: 42pt; font-weight: 400; line-height: 1; margin: 4mm 0; color: #a07a2c; }
  p { margin: 0; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main><p>Save the date</p><h1>02<br>02<br>28</h1><p>Leela and Tom</p></main>
</div>` } },
    { h: { en: 'Greeting card (fold it): You are my favourite star', hi: 'Greeting card (mod ke): You are my favourite star' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Greeting card (fold it).** Paper: 210 × 148mm, no margin. Colours: ground \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, second \`#28224a\`.

- Text on it, in this order: \`And I have looked at quite a few.\`, \`You are my favourite star\`.
- Pictures: \`photos/stars.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Greeting card (mod ke).** Kaagaz: 210 × 148mm, margin nahi. Rang: zameen \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, doosra \`#28224a\`.

- Uspar text, isi kram mein: \`And I have looked at quite a few.\`, \`You are my favourite star\`.
- Pictures: \`photos/stars.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"And I have looked at quite a few.\\")","This text is missing: And I have looked at quite a few.","Ye text nahi mila: And I have looked at quite a few."],["js:has(\\"You are my favourite star\\")","This text is missing: You are my favourite star","Ye text nahi mila: You are my favourite star"],["js:SRC.includes('photos/stars.jpg')","Use the picture photos/stars.jpg","Picture photos/stars.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+148mm/","@page needs size: 210mm 148mm","@page ko size: 210mm 148mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"]]);`, solution: `<style>
  @page { size: 210mm 148mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 147.8mm; overflow: hidden; background: #15122b; color: #f5efff; font-family: Georgia, serif; display: grid; grid-template-columns: 1fr 1fr; }
  .back { display: grid; place-content: center; text-align: center; padding: 12mm; font-size: 15pt; }
  .front { display: grid; place-content: end center; padding: 10mm; text-align: center; color: white; background: linear-gradient(transparent 50%, #15122b), url(photos/stars.jpg) center / cover; }
  h1 { font-size: 32pt; line-height: 1; margin: 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <section class="back"><p>And I have looked at quite a few.</p></section>
  <section class="front"><h1>You are my favourite star</h1></section>
</div>` } },
  ],
};
