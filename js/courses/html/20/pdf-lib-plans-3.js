export default {
  id: 'pdf-lib-plans-3',
  title: { en: 'PDFs: Calendars and planners 3', hi: 'PDF: Calendar aur planner 3' },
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
    { h: { en: 'School timetable: Class 9 B', hi: 'School timetable: Class 9 B' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**School timetable.** Paper: 297 × 210mm, no margin. Colours: ground \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, second \`#dfd8ff\`.

- Text on it, in this order: \`Class 9 B\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`8:00\`, \`Maths\`, \`Hindi\`, \`English\`, \`Science\`, \`8:45\`, \`Art\`, \`9:45\`, \`Sport\`, \`10:30\`, \`History\`, \`Music\`, \`Library\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**School timetable.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, doosra \`#dfd8ff\`.

- Uspar text, isi kram mein: \`Class 9 B\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`8:00\`, \`Maths\`, \`Hindi\`, \`English\`, \`Science\`, \`8:45\`, \`Art\`, \`9:45\`, \`Sport\`, \`10:30\`, \`History\`, \`Music\`, \`Library\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Class 9 B\\")","This text is missing: Class 9 B","Ye text nahi mila: Class 9 B"],["js:has(\\"Mon\\")","This text is missing: Mon","Ye text nahi mila: Mon"],["js:has(\\"Tue\\")","This text is missing: Tue","Ye text nahi mila: Tue"],["js:has(\\"Wed\\")","This text is missing: Wed","Ye text nahi mila: Wed"],["js:has(\\"Thu\\")","This text is missing: Thu","Ye text nahi mila: Thu"],["js:has(\\"Fri\\")","This text is missing: Fri","Ye text nahi mila: Fri"],["js:has(\\"8:00\\")","This text is missing: 8:00","Ye text nahi mila: 8:00"],["js:has(\\"Maths\\")","This text is missing: Maths","Ye text nahi mila: Maths"],["js:has(\\"Hindi\\")","This text is missing: Hindi","Ye text nahi mila: Hindi"],["js:has(\\"English\\")","This text is missing: English","Ye text nahi mila: English"],["js:has(\\"Science\\")","This text is missing: Science","Ye text nahi mila: Science"],["js:has(\\"8:45\\")","This text is missing: 8:45","Ye text nahi mila: 8:45"],["js:has(\\"Art\\")","This text is missing: Art","Ye text nahi mila: Art"],["js:has(\\"9:45\\")","This text is missing: 9:45","Ye text nahi mila: 9:45"],["js:has(\\"Sport\\")","This text is missing: Sport","Ye text nahi mila: Sport"],["js:has(\\"10:30\\")","This text is missing: 10:30","Ye text nahi mila: 10:30"],["js:has(\\"History\\")","This text is missing: History","Ye text nahi mila: History"],["js:has(\\"Music\\")","This text is missing: Music","Ye text nahi mila: Music"],["js:has(\\"Library\\")","This text is missing: Library","Ye text nahi mila: Library"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#6a48f0')","Use the accent colour #6a48f0","Accent rang #6a48f0 lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #f5f3ff; color: #2e2466; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 30pt; margin: 0 0 6mm; }
  table { width: 100%; border-collapse: separate; border-spacing: 1.6mm; text-align: center; }
  td { background: #dfd8ff; height: 24mm; border-radius: 2.5mm; font-size: 14pt; }
  th { color: #6a48f0; }
  td:nth-child(even) { background: #6a48f0; color: white; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Class 9 B</h1>
  <table>
    <tr><th></th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th></tr>
    <tr><th scope="row">8:00</th><td>Maths</td><td>Hindi</td><td>Maths</td><td>English</td><td>Science</td></tr>
    <tr><th scope="row">8:45</th><td>English</td><td>Science</td><td>Art</td><td>Maths</td><td>Hindi</td></tr>
    <tr><th scope="row">9:45</th><td>Science</td><td>Maths</td><td>Sport</td><td>Hindi</td><td>English</td></tr>
    <tr><th scope="row">10:30</th><td>History</td><td>Music</td><td>Sport</td><td>Science</td><td>Library</td></tr>
  </table>
</div>` } },
    { h: { en: 'School timetable: My evening plan', hi: 'School timetable: My evening plan' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**School timetable.** Paper: 297 × 210mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`My evening plan\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`17:00\`, \`Walk\`, \`Swim\`, \`Nothing\`, \`18:00\`, \`Algebra\`, \`Physics\`, \`Chemistry\`, \`19:30\`, \`Essay\`, \`Biology\`, \`Cinema\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**School timetable.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`My evening plan\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`17:00\`, \`Walk\`, \`Swim\`, \`Nothing\`, \`18:00\`, \`Algebra\`, \`Physics\`, \`Chemistry\`, \`19:30\`, \`Essay\`, \`Biology\`, \`Cinema\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"My evening plan\\")","This text is missing: My evening plan","Ye text nahi mila: My evening plan"],["js:has(\\"Mon\\")","This text is missing: Mon","Ye text nahi mila: Mon"],["js:has(\\"Tue\\")","This text is missing: Tue","Ye text nahi mila: Tue"],["js:has(\\"Wed\\")","This text is missing: Wed","Ye text nahi mila: Wed"],["js:has(\\"Thu\\")","This text is missing: Thu","Ye text nahi mila: Thu"],["js:has(\\"Fri\\")","This text is missing: Fri","Ye text nahi mila: Fri"],["js:has(\\"17:00\\")","This text is missing: 17:00","Ye text nahi mila: 17:00"],["js:has(\\"Walk\\")","This text is missing: Walk","Ye text nahi mila: Walk"],["js:has(\\"Swim\\")","This text is missing: Swim","Ye text nahi mila: Swim"],["js:has(\\"Nothing\\")","This text is missing: Nothing","Ye text nahi mila: Nothing"],["js:has(\\"18:00\\")","This text is missing: 18:00","Ye text nahi mila: 18:00"],["js:has(\\"Algebra\\")","This text is missing: Algebra","Ye text nahi mila: Algebra"],["js:has(\\"Physics\\")","This text is missing: Physics","Ye text nahi mila: Physics"],["js:has(\\"Chemistry\\")","This text is missing: Chemistry","Ye text nahi mila: Chemistry"],["js:has(\\"19:30\\")","This text is missing: 19:30","Ye text nahi mila: 19:30"],["js:has(\\"Essay\\")","This text is missing: Essay","Ye text nahi mila: Essay"],["js:has(\\"Biology\\")","This text is missing: Biology","Ye text nahi mila: Biology"],["js:has(\\"Cinema\\")","This text is missing: Cinema","Ye text nahi mila: Cinema"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#f0693c')","Use the accent colour #f0693c","Accent rang #f0693c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #fff1e8; color: #5b2e20; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 30pt; margin: 0 0 6mm; }
  table { width: 100%; border-collapse: separate; border-spacing: 1.6mm; text-align: center; }
  td { background: #ffdcc8; height: 24mm; border-radius: 2.5mm; font-size: 14pt; }
  th { color: #f0693c; }
  td:nth-child(even) { background: #f0693c; color: white; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>My evening plan</h1>
  <table>
    <tr><th></th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th></tr>
    <tr><th scope="row">17:00</th><td>Walk</td><td>Walk</td><td>Swim</td><td>Walk</td><td>Nothing</td></tr>
    <tr><th scope="row">18:00</th><td>Algebra</td><td>Physics</td><td>Algebra</td><td>Chemistry</td><td>Nothing</td></tr>
    <tr><th scope="row">19:30</th><td>Essay</td><td>Algebra</td><td>Biology</td><td>Essay</td><td>Cinema</td></tr>
  </table>
</div>` } },
  ],
};
