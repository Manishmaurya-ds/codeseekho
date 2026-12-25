export default {
  id: 'pdf-lib-office-1',
  title: { en: 'PDFs: Resume, letters, office 1', hi: 'PDF: Resume, letters, office 1' },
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
    { h: { en: 'Resume, one column: Ravi Das', hi: 'Resume, ek column: Ravi Das' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Resume, one column.** Paper: 210 × 297mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`Ravi Das\`, \`Web developer\`, \`I make slow pages fast and explain how.\`, \`Work\`, \`Blue Kite, 2024 to today: 14 shop pages\`, \`Freelance, 2022 to 2024\`, \`School\`, \`BSc Computer Science, Calcutta, 2024\`, \`Languages\`, \`Bengali, Hindi, English\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Resume, ek column.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`Ravi Das\`, \`Web developer\`, \`I make slow pages fast and explain how.\`, \`Work\`, \`Blue Kite, 2024 to today: 14 shop pages\`, \`Freelance, 2022 to 2024\`, \`School\`, \`BSc Computer Science, Calcutta, 2024\`, \`Languages\`, \`Bengali, Hindi, English\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Ravi Das\\")","This text is missing: Ravi Das","Ye text nahi mila: Ravi Das"],["js:has(\\"Web developer\\")","This text is missing: Web developer","Ye text nahi mila: Web developer"],["js:has(\\"I make slow pages fast and explain how.\\")","This text is missing: I make slow pages fast and explain how.","Ye text nahi mila: I make slow pages fast and explain how."],["js:has(\\"Work\\")","This text is missing: Work","Ye text nahi mila: Work"],["js:has(\\"Blue Kite, 2024 to today: 14 shop pages\\")","This text is missing: Blue Kite, 2024 to today: 14 shop pages","Ye text nahi mila: Blue Kite, 2024 to today: 14 shop pages"],["js:has(\\"Freelance, 2022 to 2024\\")","This text is missing: Freelance, 2022 to 2024","Ye text nahi mila: Freelance, 2022 to 2024"],["js:has(\\"School\\")","This text is missing: School","Ye text nahi mila: School"],["js:has(\\"BSc Computer Science, Calcutta, 2024\\")","This text is missing: BSc Computer Science, Calcutta, 2024","Ye text nahi mila: BSc Computer Science, Calcutta, 2024"],["js:has(\\"Languages\\")","This text is missing: Languages","Ye text nahi mila: Languages"],["js:has(\\"Bengali, Hindi, English\\")","This text is missing: Bengali, Hindi, English","Ye text nahi mila: Bengali, Hindi, English"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: Georgia, serif; padding: 24mm; line-height: 1.5; }
  h1 { font-size: 36pt; font-weight: 400; margin: 0; }
  .job { color: #a07a2c; font-size: 15pt; }
  h2 { font-size: 13pt; border-bottom: 0.4mm solid #a07a2c; padding-bottom: 1mm; margin-top: 10mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Ravi Das</h1>
  <p class="job">Web developer</p>
  <p>I make slow pages fast and explain how.</p>
  <h2>Work</h2>
  <ul>
    <li>Blue Kite, 2024 to today: 14 shop pages</li>
    <li>Freelance, 2022 to 2024</li>
  </ul>
  <h2>School</h2>
  <ul>
    <li>BSc Computer Science, Calcutta, 2024</li>
  </ul>
  <h2>Languages</h2>
  <ul>
    <li>Bengali, Hindi, English</li>
  </ul>
</div>` } },
    { h: { en: 'Resume, one column: Dr. Leela Menon', hi: 'Resume, ek column: Dr. Leela Menon' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Resume, one column.** Paper: 210 × 297mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Dr. Leela Menon\`, \`Children's dentist\`, \`Calm hands, short sentences, no surprises.\`, \`Work\`, \`Smile Works, Kochi, since 2019\`, \`City hospital, 2015 to 2019\`, \`Training\`, \`Dental College, Trivandrum, 2015\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Resume, ek column.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Dr. Leela Menon\`, \`Children's dentist\`, \`Calm hands, short sentences, no surprises.\`, \`Work\`, \`Smile Works, Kochi, since 2019\`, \`City hospital, 2015 to 2019\`, \`Training\`, \`Dental College, Trivandrum, 2015\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Dr. Leela Menon\\")","This text is missing: Dr. Leela Menon","Ye text nahi mila: Dr. Leela Menon"],["js:has(\\"Children's dentist\\")","This text is missing: Children's dentist","Ye text nahi mila: Children's dentist"],["js:has(\\"Calm hands, short sentences, no surprises.\\")","This text is missing: Calm hands, short sentences, no surprises.","Ye text nahi mila: Calm hands, short sentences, no surprises."],["js:has(\\"Work\\")","This text is missing: Work","Ye text nahi mila: Work"],["js:has(\\"Smile Works, Kochi, since 2019\\")","This text is missing: Smile Works, Kochi, since 2019","Ye text nahi mila: Smile Works, Kochi, since 2019"],["js:has(\\"City hospital, 2015 to 2019\\")","This text is missing: City hospital, 2015 to 2019","Ye text nahi mila: City hospital, 2015 to 2019"],["js:has(\\"Training\\")","This text is missing: Training","Ye text nahi mila: Training"],["js:has(\\"Dental College, Trivandrum, 2015\\")","This text is missing: Dental College, Trivandrum, 2015","Ye text nahi mila: Dental College, Trivandrum, 2015"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: Georgia, serif; padding: 24mm; line-height: 1.5; }
  h1 { font-size: 36pt; font-weight: 400; margin: 0; }
  .job { color: #466a86; font-size: 15pt; }
  h2 { font-size: 13pt; border-bottom: 0.4mm solid #466a86; padding-bottom: 1mm; margin-top: 10mm; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Dr. Leela Menon</h1>
  <p class="job">Children's dentist</p>
  <p>Calm hands, short sentences, no surprises.</p>
  <h2>Work</h2>
  <ul>
    <li>Smile Works, Kochi, since 2019</li>
    <li>City hospital, 2015 to 2019</li>
  </ul>
  <h2>Training</h2>
  <ul>
    <li>Dental College, Trivandrum, 2015</li>
  </ul>
</div>` } },
    { h: { en: 'Resume with a side column: Asha Verma', hi: 'Side column wala resume: Asha Verma' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Resume with a side column.** Paper: 210 × 297mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Contact\`, \`asha@example.com\`, \`Tools\`, \`Pencil, ink, tablet\`, \`Speaks\`, \`Hindi, English\`, \`Asha Verma\`, \`Illustrator\`, \`2025\`, \`Forty posters for the city theatre\`, \`2024\`, \`A picture book about a lost kite\`, \`2023\`, \`First exhibition, in a bakery\`.
- Pictures: \`pics/asha.svg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Side column wala resume.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Contact\`, \`asha@example.com\`, \`Tools\`, \`Pencil, ink, tablet\`, \`Speaks\`, \`Hindi, English\`, \`Asha Verma\`, \`Illustrator\`, \`2025\`, \`Forty posters for the city theatre\`, \`2024\`, \`A picture book about a lost kite\`, \`2023\`, \`First exhibition, in a bakery\`.
- Pictures: \`pics/asha.svg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Contact\\")","This text is missing: Contact","Ye text nahi mila: Contact"],["js:has(\\"asha@example.com\\")","This text is missing: asha@example.com","Ye text nahi mila: asha@example.com"],["js:has(\\"Tools\\")","This text is missing: Tools","Ye text nahi mila: Tools"],["js:has(\\"Pencil, ink, tablet\\")","This text is missing: Pencil, ink, tablet","Ye text nahi mila: Pencil, ink, tablet"],["js:has(\\"Speaks\\")","This text is missing: Speaks","Ye text nahi mila: Speaks"],["js:has(\\"Hindi, English\\")","This text is missing: Hindi, English","Ye text nahi mila: Hindi, English"],["js:has(\\"Asha Verma\\")","This text is missing: Asha Verma","Ye text nahi mila: Asha Verma"],["js:has(\\"Illustrator\\")","This text is missing: Illustrator","Ye text nahi mila: Illustrator"],["js:has(\\"2025\\")","This text is missing: 2025","Ye text nahi mila: 2025"],["js:has(\\"Forty posters for the city theatre\\")","This text is missing: Forty posters for the city theatre","Ye text nahi mila: Forty posters for the city theatre"],["js:has(\\"2024\\")","This text is missing: 2024","Ye text nahi mila: 2024"],["js:has(\\"A picture book about a lost kite\\")","This text is missing: A picture book about a lost kite","Ye text nahi mila: A picture book about a lost kite"],["js:has(\\"2023\\")","This text is missing: 2023","Ye text nahi mila: 2023"],["js:has(\\"First exhibition, in a bakery\\")","This text is missing: First exhibition, in a bakery","Ye text nahi mila: First exhibition, in a bakery"],["js:SRC.includes('pics/asha.svg')","Use the picture pics/asha.svg","Picture pics/asha.svg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 68mm 1fr; }
  aside { background: #0b3954; color: #eef7fb; padding: 14mm 9mm; }
  aside img { width: 46mm; border-radius: 50%; background: white; }
  aside h2 { font-size: 11pt; color: #cfe7f2; }
  main { padding: 20mm 14mm; }
  h1 { font-size: 34pt; line-height: 1; margin: 0; }
  article { border-left: 1mm solid #0f86b3; padding: 2mm 6mm; margin: 8mm 0; }
  article b { display: block; color: #0f86b3; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <aside>
    <img src="pics/asha.svg" alt="Asha Verma">
    <h2>Contact</h2><p>asha@example.com</p>
    <h2>Tools</h2><p>Pencil, ink, tablet</p>
    <h2>Speaks</h2><p>Hindi, English</p>
  </aside>
  <main>
    <h1>Asha Verma</h1>
    <p>Illustrator</p>
    <article><b>2025</b> Forty posters for the city theatre</article>
    <article><b>2024</b> A picture book about a lost kite</article>
    <article><b>2023</b> First exhibition, in a bakery</article>
  </main>
</div>` } },
    { h: { en: 'Resume with a side column: Omar Khan', hi: 'Side column wala resume: Omar Khan' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Resume with a side column.** Paper: 210 × 297mm, no margin. Colours: ground \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, second \`#f1d9cb\`.

- Text on it, in this order: \`Contact\`, \`omar@example.com\`, \`Kitchens\`, \`Tandoor, wok, open fire\`, \`Omar Khan\`, \`Cook\`, \`2026\`, \`Head cook, Table Nineteen\`, \`2022\`, \`Night shift, railway hotel\`.
- Pictures: \`pics/ravi.svg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Side column wala resume.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, doosra \`#f1d9cb\`.

- Uspar text, isi kram mein: \`Contact\`, \`omar@example.com\`, \`Kitchens\`, \`Tandoor, wok, open fire\`, \`Omar Khan\`, \`Cook\`, \`2026\`, \`Head cook, Table Nineteen\`, \`2022\`, \`Night shift, railway hotel\`.
- Pictures: \`pics/ravi.svg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Contact\\")","This text is missing: Contact","Ye text nahi mila: Contact"],["js:has(\\"omar@example.com\\")","This text is missing: omar@example.com","Ye text nahi mila: omar@example.com"],["js:has(\\"Kitchens\\")","This text is missing: Kitchens","Ye text nahi mila: Kitchens"],["js:has(\\"Tandoor, wok, open fire\\")","This text is missing: Tandoor, wok, open fire","Ye text nahi mila: Tandoor, wok, open fire"],["js:has(\\"Omar Khan\\")","This text is missing: Omar Khan","Ye text nahi mila: Omar Khan"],["js:has(\\"Cook\\")","This text is missing: Cook","Ye text nahi mila: Cook"],["js:has(\\"2026\\")","This text is missing: 2026","Ye text nahi mila: 2026"],["js:has(\\"Head cook, Table Nineteen\\")","This text is missing: Head cook, Table Nineteen","Ye text nahi mila: Head cook, Table Nineteen"],["js:has(\\"2022\\")","This text is missing: 2022","Ye text nahi mila: 2022"],["js:has(\\"Night shift, railway hotel\\")","This text is missing: Night shift, railway hotel","Ye text nahi mila: Night shift, railway hotel"],["js:SRC.includes('pics/ravi.svg')","Use the picture pics/ravi.svg","Picture pics/ravi.svg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b9512f')","Use the accent colour #b9512f","Accent rang #b9512f lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fbf2ec; color: #4d2a1c; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 68mm 1fr; }
  aside { background: #4d2a1c; color: #fbf2ec; padding: 14mm 9mm; }
  aside img { width: 46mm; border-radius: 50%; background: white; }
  aside h2 { font-size: 11pt; color: #f1d9cb; }
  main { padding: 20mm 14mm; }
  h1 { font-size: 34pt; line-height: 1; margin: 0; }
  article { border-left: 1mm solid #b9512f; padding: 2mm 6mm; margin: 8mm 0; }
  article b { display: block; color: #b9512f; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <aside>
    <img src="pics/ravi.svg" alt="Omar Khan">
    <h2>Contact</h2><p>omar@example.com</p>
    <h2>Kitchens</h2><p>Tandoor, wok, open fire</p>
  </aside>
  <main>
    <h1>Omar Khan</h1>
    <p>Cook</p>
    <article><b>2026</b> Head cook, Table Nineteen</article>
    <article><b>2022</b> Night shift, railway hotel</article>
  </main>
</div>` } },
    { h: { en: 'Letter with letterhead: Straight Line Law', hi: 'Letterhead wala letter: Straight Line Law' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Letter with letterhead.** Paper: 210 × 297mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Straight Line Law\`, \`14 Lake Road, Kolkata\`, \`Dear Mrs. Bose,\`, \`Your house is yours. The court said so this morning.\`, \`There is nothing more to do, except to sleep well.\`, \`Yours,\`, \`Anil Roy\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Letterhead wala letter.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Straight Line Law\`, \`14 Lake Road, Kolkata\`, \`Dear Mrs. Bose,\`, \`Your house is yours. The court said so this morning.\`, \`There is nothing more to do, except to sleep well.\`, \`Yours,\`, \`Anil Roy\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Straight Line Law\\")","This text is missing: Straight Line Law","Ye text nahi mila: Straight Line Law"],["js:has(\\"14 Lake Road, Kolkata\\")","This text is missing: 14 Lake Road, Kolkata","Ye text nahi mila: 14 Lake Road, Kolkata"],["js:has(\\"Dear Mrs. Bose,\\")","This text is missing: Dear Mrs. Bose,","Ye text nahi mila: Dear Mrs. Bose,"],["js:has(\\"Your house is yours. The court said so this morning.\\")","This text is missing: Your house is yours. The court said so this morning.","Ye text nahi mila: Your house is yours. The court said so this morning."],["js:has(\\"There is nothing more to do, except to sleep well.\\")","This text is missing: There is nothing more to do, except to sleep well.","Ye text nahi mila: There is nothing more to do, except to sleep well."],["js:has(\\"Yours,\\")","This text is missing: Yours,","Ye text nahi mila: Yours,"],["js:has(\\"Anil Roy\\")","This text is missing: Anil Roy","Ye text nahi mila: Anil Roy"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: Georgia, serif; padding: 22mm; font-size: 12pt; line-height: 1.7; border-top: 8mm solid #466a86; }
  header { display: flex; justify-content: space-between; margin-bottom: 26mm; }
  header strong { font-size: 18pt; color: #466a86; }
  em { font-size: 22pt; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><strong>Straight Line Law</strong><span>14 Lake Road, Kolkata</span></header>
  <p>Dear Mrs. Bose,</p>
  <p>Your house is yours. The court said so this morning.</p>
  <p>There is nothing more to do, except to sleep well.</p>
  <p>Yours,<br><em>Anil Roy</em></p>
</div>` } },
    { h: { en: 'Letter with letterhead: Sunrise School', hi: 'Letterhead wala letter: Sunrise School' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Letter with letterhead.** Paper: 210 × 297mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`Sunrise School\`, \`Hill Street, Shimla\`, \`Dear parents of class 5,\`, \`On Friday we walk to the river. We leave at nine and are back by three.\`, \`Please send a hat, water and dry socks.\`, \`Yours,\`, \`Miss Tara\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Letterhead wala letter.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`Sunrise School\`, \`Hill Street, Shimla\`, \`Dear parents of class 5,\`, \`On Friday we walk to the river. We leave at nine and are back by three.\`, \`Please send a hat, water and dry socks.\`, \`Yours,\`, \`Miss Tara\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Sunrise School\\")","This text is missing: Sunrise School","Ye text nahi mila: Sunrise School"],["js:has(\\"Hill Street, Shimla\\")","This text is missing: Hill Street, Shimla","Ye text nahi mila: Hill Street, Shimla"],["js:has(\\"Dear parents of class 5,\\")","This text is missing: Dear parents of class 5,","Ye text nahi mila: Dear parents of class 5,"],["js:has(\\"On Friday we walk to the river. We leave at nine and are back by three.\\")","This text is missing: On Friday we walk to the river. We leave at nine and are back by three.","Ye text nahi mila: On Friday we walk to the river. We leave at nine and are back by three."],["js:has(\\"Please send a hat, water and dry socks.\\")","This text is missing: Please send a hat, water and dry socks.","Ye text nahi mila: Please send a hat, water and dry socks."],["js:has(\\"Yours,\\")","This text is missing: Yours,","Ye text nahi mila: Yours,"],["js:has(\\"Miss Tara\\")","This text is missing: Miss Tara","Ye text nahi mila: Miss Tara"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fff0f3; color: #5a1230; font-family: Georgia, serif; padding: 22mm; font-size: 12pt; line-height: 1.7; border-top: 8mm solid #d6336c; }
  header { display: flex; justify-content: space-between; margin-bottom: 26mm; }
  header strong { font-size: 18pt; color: #d6336c; }
  em { font-size: 22pt; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <header><strong>Sunrise School</strong><span>Hill Street, Shimla</span></header>
  <p>Dear parents of class 5,</p>
  <p>On Friday we walk to the river. We leave at nine and are back by three.</p>
  <p>Please send a hat, water and dry socks.</p>
  <p>Yours,<br><em>Miss Tara</em></p>
</div>` } },
    { h: { en: 'Agreement: Borrowing a bicycle', hi: 'Agreement: Borrowing a bicycle' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Agreement.** Paper: 210 × 297mm, no margin. Colours: ground \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, second \`#f3ead2\`.

- Text on it, in this order: \`Borrowing a bicycle\`, \`between\`, \`Asha Verma\`, \`and\`, \`Ravi Das\`, \`Ravi may use the bicycle until Sunday evening.\`, \`He brings it back clean and with air in both tyres.\`, \`If something breaks, both pay half.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Agreement.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fffdf6\`, text \`#2b2620\`, accent \`#a07a2c\`, doosra \`#f3ead2\`.

- Uspar text, isi kram mein: \`Borrowing a bicycle\`, \`between\`, \`Asha Verma\`, \`and\`, \`Ravi Das\`, \`Ravi may use the bicycle until Sunday evening.\`, \`He brings it back clean and with air in both tyres.\`, \`If something breaks, both pay half.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Borrowing a bicycle\\")","This text is missing: Borrowing a bicycle","Ye text nahi mila: Borrowing a bicycle"],["js:has(\\"between\\")","This text is missing: between","Ye text nahi mila: between"],["js:has(\\"Asha Verma\\")","This text is missing: Asha Verma","Ye text nahi mila: Asha Verma"],["js:has(\\"and\\")","This text is missing: and","Ye text nahi mila: and"],["js:has(\\"Ravi Das\\")","This text is missing: Ravi Das","Ye text nahi mila: Ravi Das"],["js:has(\\"Ravi may use the bicycle until Sunday evening.\\")","This text is missing: Ravi may use the bicycle until Sunday evening.","Ye text nahi mila: Ravi may use the bicycle until Sunday evening."],["js:has(\\"He brings it back clean and with air in both tyres.\\")","This text is missing: He brings it back clean and with air in both tyres.","Ye text nahi mila: He brings it back clean and with air in both tyres."],["js:has(\\"If something breaks, both pay half.\\")","This text is missing: If something breaks, both pay half.","Ye text nahi mila: If something breaks, both pay half."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a07a2c')","Use the accent colour #a07a2c","Accent rang #a07a2c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fffdf6; color: #2b2620; font-family: Georgia, serif; padding: 24mm; font-size: 12pt; line-height: 1.7; }
  h1 { font-size: 26pt; font-weight: 400; text-align: center; border-bottom: 0.5mm solid #a07a2c; padding-bottom: 5mm; }
  li { margin-bottom: 5mm; padding-left: 3mm; }
  .sign { display: flex; justify-content: space-between; margin-top: 36mm; }
  .sign span { border-top: 0.3mm solid black; width: 60mm; text-align: center; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Borrowing a bicycle</h1>
  <p>between <strong>Asha Verma</strong> and <strong>Ravi Das</strong></p>
  <ol>
    <li>Ravi may use the bicycle until Sunday evening.</li>
    <li>He brings it back clean and with air in both tyres.</li>
    <li>If something breaks, both pay half.</li>
  </ol>
  <div class="sign"><span>Asha Verma</span><span>Ravi Das</span></div>
</div>` } },
    { h: { en: 'Agreement: One page, one week', hi: 'Agreement: One page, one week' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Agreement.** Paper: 210 × 297mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`One page, one week\`, \`between\`, \`Studio Neem\`, \`and\`, \`Lotus Books\`, \`The studio makes one page with text and photos from the shop.\`, \`Two rounds of changes are included.\`, \`Half of the price is paid at the start, half when the page is online.\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Agreement.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`One page, one week\`, \`between\`, \`Studio Neem\`, \`and\`, \`Lotus Books\`, \`The studio makes one page with text and photos from the shop.\`, \`Two rounds of changes are included.\`, \`Half of the price is paid at the start, half when the page is online.\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"One page, one week\\")","This text is missing: One page, one week","Ye text nahi mila: One page, one week"],["js:has(\\"between\\")","This text is missing: between","Ye text nahi mila: between"],["js:has(\\"Studio Neem\\")","This text is missing: Studio Neem","Ye text nahi mila: Studio Neem"],["js:has(\\"and\\")","This text is missing: and","Ye text nahi mila: and"],["js:has(\\"Lotus Books\\")","This text is missing: Lotus Books","Ye text nahi mila: Lotus Books"],["js:has(\\"The studio makes one page with text and photos from the shop.\\")","This text is missing: The studio makes one page with text and photos from the shop.","Ye text nahi mila: The studio makes one page with text and photos from the shop."],["js:has(\\"Two rounds of changes are included.\\")","This text is missing: Two rounds of changes are included.","Ye text nahi mila: Two rounds of changes are included."],["js:has(\\"Half of the price is paid at the start, half when the page is online.\\")","This text is missing: Half of the price is paid at the start, half when the page is online.","Ye text nahi mila: Half of the price is paid at the start, half when the page is online."],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: Georgia, serif; padding: 24mm; font-size: 12pt; line-height: 1.7; }
  h1 { font-size: 26pt; font-weight: 400; text-align: center; border-bottom: 0.5mm solid #466a86; padding-bottom: 5mm; }
  li { margin-bottom: 5mm; padding-left: 3mm; }
  .sign { display: flex; justify-content: space-between; margin-top: 36mm; }
  .sign span { border-top: 0.3mm solid black; width: 60mm; text-align: center; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>One page, one week</h1>
  <p>between <strong>Studio Neem</strong> and <strong>Lotus Books</strong></p>
  <ol>
    <li>The studio makes one page with text and photos from the shop.</li>
    <li>Two rounds of changes are included.</li>
    <li>Half of the price is paid at the start, half when the page is online.</li>
  </ol>
  <div class="sign"><span>Studio Neem</span><span>Lotus Books</span></div>
</div>` } },
    { h: { en: 'Minutes of a meeting: Kitchen meeting, 3 May', hi: 'Meeting ke minutes: Kitchen meeting, 3 May' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Minutes of a meeting.** Paper: 210 × 297mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Kitchen meeting, 3 May\`, \`Leela, Omar, Rosa, the cat\`, \`What we said\`, \`Who\`, \`Until\`, \`The knife is blunt. Again.\`, \`Omar\`, \`4 May\`, \`New menu needs one dish without onion.\`, \`Rosa\`, \`10 May\`, \`Nobody feeds the cat twice.\`, \`all\`, \`now\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Meeting ke minutes.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Kitchen meeting, 3 May\`, \`Leela, Omar, Rosa, the cat\`, \`What we said\`, \`Who\`, \`Until\`, \`The knife is blunt. Again.\`, \`Omar\`, \`4 May\`, \`New menu needs one dish without onion.\`, \`Rosa\`, \`10 May\`, \`Nobody feeds the cat twice.\`, \`all\`, \`now\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Kitchen meeting, 3 May\\")","This text is missing: Kitchen meeting, 3 May","Ye text nahi mila: Kitchen meeting, 3 May"],["js:has(\\"Leela, Omar, Rosa, the cat\\")","This text is missing: Leela, Omar, Rosa, the cat","Ye text nahi mila: Leela, Omar, Rosa, the cat"],["js:has(\\"What we said\\")","This text is missing: What we said","Ye text nahi mila: What we said"],["js:has(\\"Who\\")","This text is missing: Who","Ye text nahi mila: Who"],["js:has(\\"Until\\")","This text is missing: Until","Ye text nahi mila: Until"],["js:has(\\"The knife is blunt. Again.\\")","This text is missing: The knife is blunt. Again.","Ye text nahi mila: The knife is blunt. Again."],["js:has(\\"Omar\\")","This text is missing: Omar","Ye text nahi mila: Omar"],["js:has(\\"4 May\\")","This text is missing: 4 May","Ye text nahi mila: 4 May"],["js:has(\\"New menu needs one dish without onion.\\")","This text is missing: New menu needs one dish without onion.","Ye text nahi mila: New menu needs one dish without onion."],["js:has(\\"Rosa\\")","This text is missing: Rosa","Ye text nahi mila: Rosa"],["js:has(\\"10 May\\")","This text is missing: 10 May","Ye text nahi mila: 10 May"],["js:has(\\"Nobody feeds the cat twice.\\")","This text is missing: Nobody feeds the cat twice.","Ye text nahi mila: Nobody feeds the cat twice."],["js:has(\\"all\\")","This text is missing: all","Ye text nahi mila: all"],["js:has(\\"now\\")","This text is missing: now","Ye text nahi mila: now"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; padding: 20mm; }
  h1 { font-size: 28pt; margin: 0; color: #466a86; }
  table { width: 100%; border-collapse: collapse; margin-top: 10mm; }
  th { background: #466a86; color: white; text-align: left; padding: 3mm; }
  td { padding: 4mm 3mm; border-bottom: 0.3mm solid #dbe3ea; vertical-align: top; }
  td:last-child { white-space: nowrap; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Kitchen meeting, 3 May</h1>
  <p>Leela, Omar, Rosa, the cat</p>
  <table>
    <tr><th>What we said</th><th>Who</th><th>Until</th></tr>
    <tr><td>The knife is blunt. Again.</td><td>Omar</td><td>4 May</td></tr>
    <tr><td>New menu needs one dish without onion.</td><td>Rosa</td><td>10 May</td></tr>
    <tr><td>Nobody feeds the cat twice.</td><td>all</td><td>now</td></tr>
  </table>
</div>` } },
  ],
};
