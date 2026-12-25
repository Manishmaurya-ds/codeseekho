export default {
  id: 'pdf-lib-plans-2',
  title: { en: 'PDFs: Calendars and planners 2', hi: 'PDF: Calendar aur planner 2' },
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
    { h: { en: 'Daily planner: Good morning', hi: 'Daily planner: Good morning' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Daily planner.** Paper: 148 × 210mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`Good morning\`, \`Three things, not ten\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Daily planner.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`Good morning\`, \`Three things, not ten\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Good morning\\")","This text is missing: Good morning","Ye text nahi mila: Good morning"],["js:has(\\"Three things, not ten\\")","This text is missing: Three things, not ten","Ye text nahi mila: Three things, not ten"],["js:has(\\"10\\")","This text is missing: 10","Ye text nahi mila: 10"],["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"12\\")","This text is missing: 12","Ye text nahi mila: 12"],["js:has(\\"13\\")","This text is missing: 13","Ye text nahi mila: 13"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],["js:has(\\"16\\")","This text is missing: 16","Ye text nahi mila: 16"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],["js:has(\\"19\\")","This text is missing: 19","Ye text nahi mila: 19"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: system-ui, sans-serif; padding: 10mm; }
  h1 { font-size: 24pt; margin: 0; color: #c98f00; }
  h2 { font-size: 11pt; }
  ol { margin: 0; padding-left: 6mm; }
  ol li { border-bottom: 0.3mm solid #c98f00; height: 9mm; }
  table { width: 100%; border-collapse: collapse; margin-top: 6mm; }
  tr { border-bottom: 0.2mm solid #fbe9a6; height: 8.6mm; }
  th { width: 12mm; text-align: left; font-weight: 400; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Good morning</h1>
  <h2>Three things, not ten</h2>
  <ol><li></li><li></li><li></li></ol>
  <table>
    <tr><th scope="row">7</th><td></td></tr>
    <tr><th scope="row">8</th><td></td></tr>
    <tr><th scope="row">9</th><td></td></tr>
    <tr><th scope="row">10</th><td></td></tr>
    <tr><th scope="row">11</th><td></td></tr>
    <tr><th scope="row">12</th><td></td></tr>
    <tr><th scope="row">13</th><td></td></tr>
    <tr><th scope="row">14</th><td></td></tr>
    <tr><th scope="row">15</th><td></td></tr>
    <tr><th scope="row">16</th><td></td></tr>
    <tr><th scope="row">17</th><td></td></tr>
    <tr><th scope="row">18</th><td></td></tr>
    <tr><th scope="row">19</th><td></td></tr>
  </table>
</div>` } },
    { h: { en: 'Daily planner: Today', hi: 'Daily planner: Today' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Daily planner.** Paper: 148 × 210mm, no margin. Colours: ground \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, second \`#ededed\`.

- Text on it, in this order: \`Today\`, \`If only this gets done, it was a good day\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Daily planner.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#ffffff\`, text \`#111111\`, accent \`#e1251b\`, doosra \`#ededed\`.

- Uspar text, isi kram mein: \`Today\`, \`If only this gets done, it was a good day\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Today\\")","This text is missing: Today","Ye text nahi mila: Today"],["js:has(\\"If only this gets done, it was a good day\\")","This text is missing: If only this gets done, it was a good day","Ye text nahi mila: If only this gets done, it was a good day"],["js:has(\\"10\\")","This text is missing: 10","Ye text nahi mila: 10"],["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"12\\")","This text is missing: 12","Ye text nahi mila: 12"],["js:has(\\"13\\")","This text is missing: 13","Ye text nahi mila: 13"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],["js:has(\\"16\\")","This text is missing: 16","Ye text nahi mila: 16"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],["js:has(\\"19\\")","This text is missing: 19","Ye text nahi mila: 19"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#e1251b')","Use the accent colour #e1251b","Accent rang #e1251b lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #ffffff; color: #111111; font-family: system-ui, sans-serif; padding: 10mm; }
  h1 { font-size: 24pt; margin: 0; color: #e1251b; }
  h2 { font-size: 11pt; }
  ol { margin: 0; padding-left: 6mm; }
  ol li { border-bottom: 0.3mm solid #e1251b; height: 9mm; }
  table { width: 100%; border-collapse: collapse; margin-top: 6mm; }
  tr { border-bottom: 0.2mm solid #ededed; height: 8.6mm; }
  th { width: 12mm; text-align: left; font-weight: 400; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Today</h1>
  <h2>If only this gets done, it was a good day</h2>
  <ol><li></li><li></li><li></li></ol>
  <table>
    <tr><th scope="row">7</th><td></td></tr>
    <tr><th scope="row">8</th><td></td></tr>
    <tr><th scope="row">9</th><td></td></tr>
    <tr><th scope="row">10</th><td></td></tr>
    <tr><th scope="row">11</th><td></td></tr>
    <tr><th scope="row">12</th><td></td></tr>
    <tr><th scope="row">13</th><td></td></tr>
    <tr><th scope="row">14</th><td></td></tr>
    <tr><th scope="row">15</th><td></td></tr>
    <tr><th scope="row">16</th><td></td></tr>
    <tr><th scope="row">17</th><td></td></tr>
    <tr><th scope="row">18</th><td></td></tr>
    <tr><th scope="row">19</th><td></td></tr>
  </table>
</div>` } },
    { h: { en: 'Habit tracker: January', hi: 'Habit tracker: January' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Habit tracker.** Paper: 297 × 210mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`January\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`, \`Water before tea\`, \`Twenty minutes outside\`, \`Write one line\`, \`No phone in bed\`, \`Call somebody\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Habit tracker.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`January\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`, \`Water before tea\`, \`Twenty minutes outside\`, \`Write one line\`, \`No phone in bed\`, \`Call somebody\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"January\\")","This text is missing: January","Ye text nahi mila: January"],["js:has(\\"10\\")","This text is missing: 10","Ye text nahi mila: 10"],["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"12\\")","This text is missing: 12","Ye text nahi mila: 12"],["js:has(\\"13\\")","This text is missing: 13","Ye text nahi mila: 13"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],["js:has(\\"16\\")","This text is missing: 16","Ye text nahi mila: 16"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],["js:has(\\"19\\")","This text is missing: 19","Ye text nahi mila: 19"],["js:has(\\"20\\")","This text is missing: 20","Ye text nahi mila: 20"],["js:has(\\"21\\")","This text is missing: 21","Ye text nahi mila: 21"],["js:has(\\"22\\")","This text is missing: 22","Ye text nahi mila: 22"],["js:has(\\"23\\")","This text is missing: 23","Ye text nahi mila: 23"],["js:has(\\"24\\")","This text is missing: 24","Ye text nahi mila: 24"],["js:has(\\"25\\")","This text is missing: 25","Ye text nahi mila: 25"],["js:has(\\"26\\")","This text is missing: 26","Ye text nahi mila: 26"],["js:has(\\"27\\")","This text is missing: 27","Ye text nahi mila: 27"],["js:has(\\"28\\")","This text is missing: 28","Ye text nahi mila: 28"],["js:has(\\"29\\")","This text is missing: 29","Ye text nahi mila: 29"],["js:has(\\"30\\")","This text is missing: 30","Ye text nahi mila: 30"],["js:has(\\"31\\")","This text is missing: 31","Ye text nahi mila: 31"],["js:has(\\"Water before tea\\")","This text is missing: Water before tea","Ye text nahi mila: Water before tea"],["js:has(\\"Twenty minutes outside\\")","This text is missing: Twenty minutes outside","Ye text nahi mila: Twenty minutes outside"],["js:has(\\"Write one line\\")","This text is missing: Write one line","Ye text nahi mila: Write one line"],["js:has(\\"No phone in bed\\")","This text is missing: No phone in bed","Ye text nahi mila: No phone in bed"],["js:has(\\"Call somebody\\")","This text is missing: Call somebody","Ye text nahi mila: Call somebody"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #effaf5; color: #12403a; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 32pt; margin: 0 0 8mm; color: #159a7c; }
  table { width: 100%; border-collapse: collapse; }
  th { font-size: 8pt; font-weight: 500; }
  th[scope] { text-align: left; font-size: 11pt; width: 48mm; }
  td { height: 14mm; text-align: center; }
  td i { display: inline-block; width: 5.4mm; height: 5.4mm; border-radius: 50%; border: 0.4mm solid #159a7c; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>January</h1>
  <table>
    <tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th><th>16</th><th>17</th><th>18</th><th>19</th><th>20</th><th>21</th><th>22</th><th>23</th><th>24</th><th>25</th><th>26</th><th>27</th><th>28</th><th>29</th><th>30</th><th>31</th></tr>
    <tr><th scope="row">Water before tea</th><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td></tr>
    <tr><th scope="row">Twenty minutes outside</th><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td></tr>
    <tr><th scope="row">Write one line</th><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td></tr>
    <tr><th scope="row">No phone in bed</th><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td></tr>
    <tr><th scope="row">Call somebody</th><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td></tr>
  </table>
</div>` } },
    { h: { en: 'Habit tracker: February', hi: 'Habit tracker: February' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Habit tracker.** Paper: 297 × 210mm, no margin. Colours: ground \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, second \`#ffd3de\`.

- Text on it, in this order: \`February\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`Stretch\`, \`Read ten pages\`, \`Something green\`, \`Eleven o'clock, lights out\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Habit tracker.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#fff0f3\`, text \`#5a1230\`, accent \`#d6336c\`, doosra \`#ffd3de\`.

- Uspar text, isi kram mein: \`February\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`Stretch\`, \`Read ten pages\`, \`Something green\`, \`Eleven o'clock, lights out\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"February\\")","This text is missing: February","Ye text nahi mila: February"],["js:has(\\"10\\")","This text is missing: 10","Ye text nahi mila: 10"],["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"12\\")","This text is missing: 12","Ye text nahi mila: 12"],["js:has(\\"13\\")","This text is missing: 13","Ye text nahi mila: 13"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],["js:has(\\"16\\")","This text is missing: 16","Ye text nahi mila: 16"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],["js:has(\\"19\\")","This text is missing: 19","Ye text nahi mila: 19"],["js:has(\\"20\\")","This text is missing: 20","Ye text nahi mila: 20"],["js:has(\\"21\\")","This text is missing: 21","Ye text nahi mila: 21"],["js:has(\\"22\\")","This text is missing: 22","Ye text nahi mila: 22"],["js:has(\\"23\\")","This text is missing: 23","Ye text nahi mila: 23"],["js:has(\\"24\\")","This text is missing: 24","Ye text nahi mila: 24"],["js:has(\\"25\\")","This text is missing: 25","Ye text nahi mila: 25"],["js:has(\\"26\\")","This text is missing: 26","Ye text nahi mila: 26"],["js:has(\\"27\\")","This text is missing: 27","Ye text nahi mila: 27"],["js:has(\\"28\\")","This text is missing: 28","Ye text nahi mila: 28"],["js:has(\\"Stretch\\")","This text is missing: Stretch","Ye text nahi mila: Stretch"],["js:has(\\"Read ten pages\\")","This text is missing: Read ten pages","Ye text nahi mila: Read ten pages"],["js:has(\\"Something green\\")","This text is missing: Something green","Ye text nahi mila: Something green"],["js:has(\\"Eleven o'clock, lights out\\")","This text is missing: Eleven o'clock, lights out","Ye text nahi mila: Eleven o'clock, lights out"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#d6336c')","Use the accent colour #d6336c","Accent rang #d6336c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #fff0f3; color: #5a1230; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 32pt; margin: 0 0 8mm; color: #d6336c; }
  table { width: 100%; border-collapse: collapse; }
  th { font-size: 8pt; font-weight: 500; }
  th[scope] { text-align: left; font-size: 11pt; width: 48mm; }
  td { height: 14mm; text-align: center; }
  td i { display: inline-block; width: 5.4mm; height: 5.4mm; border-radius: 50%; border: 0.4mm solid #d6336c; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>February</h1>
  <table>
    <tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th><th>16</th><th>17</th><th>18</th><th>19</th><th>20</th><th>21</th><th>22</th><th>23</th><th>24</th><th>25</th><th>26</th><th>27</th><th>28</th></tr>
    <tr><th scope="row">Stretch</th><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td></tr>
    <tr><th scope="row">Read ten pages</th><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td></tr>
    <tr><th scope="row">Something green</th><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td></tr>
    <tr><th scope="row">Eleven o'clock, lights out</th><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td><td><i></i></td></tr>
  </table>
</div>` } },
    { h: { en: 'Meal planner: What we eat', hi: 'Khaane ka planner: What we eat' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Meal planner.** Paper: 297 × 210mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`What we eat\`, \`Morning\`, \`Noon\`, \`Evening\`, \`Buy\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Khaane ka planner.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`What we eat\`, \`Morning\`, \`Noon\`, \`Evening\`, \`Buy\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"What we eat\\")","This text is missing: What we eat","Ye text nahi mila: What we eat"],["js:has(\\"Morning\\")","This text is missing: Morning","Ye text nahi mila: Morning"],["js:has(\\"Noon\\")","This text is missing: Noon","Ye text nahi mila: Noon"],["js:has(\\"Evening\\")","This text is missing: Evening","Ye text nahi mila: Evening"],["js:has(\\"Buy\\")","This text is missing: Buy","Ye text nahi mila: Buy"],["js:has(\\"Mon\\")","This text is missing: Mon","Ye text nahi mila: Mon"],["js:has(\\"Tue\\")","This text is missing: Tue","Ye text nahi mila: Tue"],["js:has(\\"Wed\\")","This text is missing: Wed","Ye text nahi mila: Wed"],["js:has(\\"Thu\\")","This text is missing: Thu","Ye text nahi mila: Thu"],["js:has(\\"Fri\\")","This text is missing: Fri","Ye text nahi mila: Fri"],["js:has(\\"Sat\\")","This text is missing: Sat","Ye text nahi mila: Sat"],["js:has(\\"Sun\\")","This text is missing: Sun","Ye text nahi mila: Sun"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: Georgia, serif; padding: 12mm; }
  h1 { font-size: 30pt; margin: 0 0 6mm; }
  table { width: 100%; border-collapse: separate; border-spacing: 2mm; }
  td { background: #dbe8d6; height: 18mm; border-radius: 2mm; }
  th { color: #3f7a4d; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>What we eat</h1>
  <table>
    <tr><th></th><th>Morning</th><th>Noon</th><th>Evening</th><th>Buy</th></tr>
    <tr><th scope="row">Mon</th><td></td><td></td><td></td><td></td></tr>
    <tr><th scope="row">Tue</th><td></td><td></td><td></td><td></td></tr>
    <tr><th scope="row">Wed</th><td></td><td></td><td></td><td></td></tr>
    <tr><th scope="row">Thu</th><td></td><td></td><td></td><td></td></tr>
    <tr><th scope="row">Fri</th><td></td><td></td><td></td><td></td></tr>
    <tr><th scope="row">Sat</th><td></td><td></td><td></td><td></td></tr>
    <tr><th scope="row">Sun</th><td></td><td></td><td></td><td></td></tr>
  </table>
</div>` } },
    { h: { en: 'Meal planner: Hungry children, calm parents', hi: 'Khaane ka planner: Hungry children, calm parents' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Meal planner.** Paper: 297 × 210mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`Hungry children, calm parents\`, \`Lunch box\`, \`After school\`, \`Dinner\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Khaane ka planner.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`Hungry children, calm parents\`, \`Lunch box\`, \`After school\`, \`Dinner\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Hungry children, calm parents\\")","This text is missing: Hungry children, calm parents","Ye text nahi mila: Hungry children, calm parents"],["js:has(\\"Lunch box\\")","This text is missing: Lunch box","Ye text nahi mila: Lunch box"],["js:has(\\"After school\\")","This text is missing: After school","Ye text nahi mila: After school"],["js:has(\\"Dinner\\")","This text is missing: Dinner","Ye text nahi mila: Dinner"],["js:has(\\"Mon\\")","This text is missing: Mon","Ye text nahi mila: Mon"],["js:has(\\"Tue\\")","This text is missing: Tue","Ye text nahi mila: Tue"],["js:has(\\"Wed\\")","This text is missing: Wed","Ye text nahi mila: Wed"],["js:has(\\"Thu\\")","This text is missing: Thu","Ye text nahi mila: Thu"],["js:has(\\"Fri\\")","This text is missing: Fri","Ye text nahi mila: Fri"],["js:has(\\"Sat\\")","This text is missing: Sat","Ye text nahi mila: Sat"],["js:has(\\"Sun\\")","This text is missing: Sun","Ye text nahi mila: Sun"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#f0693c')","Use the accent colour #f0693c","Accent rang #f0693c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #fff1e8; color: #5b2e20; font-family: Georgia, serif; padding: 12mm; }
  h1 { font-size: 30pt; margin: 0 0 6mm; }
  table { width: 100%; border-collapse: separate; border-spacing: 2mm; }
  td { background: #ffdcc8; height: 18mm; border-radius: 2mm; }
  th { color: #f0693c; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <h1>Hungry children, calm parents</h1>
  <table>
    <tr><th></th><th>Lunch box</th><th>After school</th><th>Dinner</th></tr>
    <tr><th scope="row">Mon</th><td></td><td></td><td></td></tr>
    <tr><th scope="row">Tue</th><td></td><td></td><td></td></tr>
    <tr><th scope="row">Wed</th><td></td><td></td><td></td></tr>
    <tr><th scope="row">Thu</th><td></td><td></td><td></td></tr>
    <tr><th scope="row">Fri</th><td></td><td></td><td></td></tr>
    <tr><th scope="row">Sat</th><td></td><td></td><td></td></tr>
    <tr><th scope="row">Sun</th><td></td><td></td><td></td></tr>
  </table>
</div>` } },
    { h: { en: 'Checklist: Before the night train', hi: 'Checklist: Before the night train' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Checklist.** Paper: 148 × 210mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`Before the night train\`, \`Ticket\`, \`Water\`, \`Charger\`, \`Book, thin\`, \`Warm socks\`, \`Something to share\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Checklist.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`Before the night train\`, \`Ticket\`, \`Water\`, \`Charger\`, \`Book, thin\`, \`Warm socks\`, \`Something to share\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Before the night train\\")","This text is missing: Before the night train","Ye text nahi mila: Before the night train"],["js:has(\\"Ticket\\")","This text is missing: Ticket","Ye text nahi mila: Ticket"],["js:has(\\"Water\\")","This text is missing: Water","Ye text nahi mila: Water"],["js:has(\\"Charger\\")","This text is missing: Charger","Ye text nahi mila: Charger"],["js:has(\\"Book, thin\\")","This text is missing: Book, thin","Ye text nahi mila: Book, thin"],["js:has(\\"Warm socks\\")","This text is missing: Warm socks","Ye text nahi mila: Warm socks"],["js:has(\\"Something to share\\")","This text is missing: Something to share","Ye text nahi mila: Something to share"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 28pt; line-height: 1; margin: 0 0 8mm; color: #0f86b3; }
  ul { list-style: none; padding: 0; font-size: 14pt; }
  li { display: flex; align-items: center; gap: 4mm; padding: 3mm 0; border-bottom: 0.2mm solid #cfe7f2; }
  li::before { content: ""; width: 6mm; height: 6mm; border: 0.6mm solid #0f86b3; border-radius: 1.2mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Before the night train</h1>
  <ul>
    <li>Ticket</li>
    <li>Water</li>
    <li>Charger</li>
    <li>Book, thin</li>
    <li>Warm socks</li>
    <li>Something to share</li>
  </ul>
</div>` } },
    { h: { en: 'Checklist: Before the site goes online', hi: 'Checklist: Before the site goes online' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Checklist.** Paper: 148 × 210mm, no margin. Colours: ground \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, second \`#eddccf\`.

- Text on it, in this order: \`Before the site goes online\`, \`Title and description\`, \`Works on a phone\`, \`Every picture has an alt\`, \`Links tested\`, \`Mail address right\`, \`Somebody else read it\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Checklist.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#faf6ee\`, text \`#3b1f1b\`, accent \`#a4343a\`, doosra \`#eddccf\`.

- Uspar text, isi kram mein: \`Before the site goes online\`, \`Title and description\`, \`Works on a phone\`, \`Every picture has an alt\`, \`Links tested\`, \`Mail address right\`, \`Somebody else read it\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Before the site goes online\\")","This text is missing: Before the site goes online","Ye text nahi mila: Before the site goes online"],["js:has(\\"Title and description\\")","This text is missing: Title and description","Ye text nahi mila: Title and description"],["js:has(\\"Works on a phone\\")","This text is missing: Works on a phone","Ye text nahi mila: Works on a phone"],["js:has(\\"Every picture has an alt\\")","This text is missing: Every picture has an alt","Ye text nahi mila: Every picture has an alt"],["js:has(\\"Links tested\\")","This text is missing: Links tested","Ye text nahi mila: Links tested"],["js:has(\\"Mail address right\\")","This text is missing: Mail address right","Ye text nahi mila: Mail address right"],["js:has(\\"Somebody else read it\\")","This text is missing: Somebody else read it","Ye text nahi mila: Somebody else read it"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#a4343a')","Use the accent colour #a4343a","Accent rang #a4343a lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #faf6ee; color: #3b1f1b; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 28pt; line-height: 1; margin: 0 0 8mm; color: #a4343a; }
  ul { list-style: none; padding: 0; font-size: 14pt; }
  li { display: flex; align-items: center; gap: 4mm; padding: 3mm 0; border-bottom: 0.2mm solid #eddccf; }
  li::before { content: ""; width: 6mm; height: 6mm; border: 0.6mm solid #a4343a; border-radius: 1.2mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Before the site goes online</h1>
  <ul>
    <li>Title and description</li>
    <li>Works on a phone</li>
    <li>Every picture has an alt</li>
    <li>Links tested</li>
    <li>Mail address right</li>
    <li>Somebody else read it</li>
  </ul>
</div>` } },
    { h: { en: 'Checklist: Moving day', hi: 'Checklist: Moving day' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Checklist.** Paper: 148 × 210mm, no margin. Colours: ground \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, second \`#dfd8ff\`.

- Text on it, in this order: \`Moving day\`, \`Keys\`, \`Kettle\`, \`Bed screws\`, \`Cat\`, \`Say goodbye to the neighbour\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Checklist.** Kaagaz: 148 × 210mm, margin nahi. Rang: zameen \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, doosra \`#dfd8ff\`.

- Uspar text, isi kram mein: \`Moving day\`, \`Keys\`, \`Kettle\`, \`Bed screws\`, \`Cat\`, \`Say goodbye to the neighbour\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Moving day\\")","This text is missing: Moving day","Ye text nahi mila: Moving day"],["js:has(\\"Keys\\")","This text is missing: Keys","Ye text nahi mila: Keys"],["js:has(\\"Kettle\\")","This text is missing: Kettle","Ye text nahi mila: Kettle"],["js:has(\\"Bed screws\\")","This text is missing: Bed screws","Ye text nahi mila: Bed screws"],["js:has(\\"Cat\\")","This text is missing: Cat","Ye text nahi mila: Cat"],["js:has(\\"Say goodbye to the neighbour\\")","This text is missing: Say goodbye to the neighbour","Ye text nahi mila: Say goodbye to the neighbour"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*148mm\\\\s+210mm/","@page needs size: 148mm 210mm","@page ko size: 148mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#6a48f0')","Use the accent colour #6a48f0","Accent rang #6a48f0 lagao"]]);`, solution: `<style>
  @page { size: 148mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 148mm; height: 209.8mm; overflow: hidden; background: #f5f3ff; color: #2e2466; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 28pt; line-height: 1; margin: 0 0 8mm; color: #6a48f0; }
  ul { list-style: none; padding: 0; font-size: 14pt; }
  li { display: flex; align-items: center; gap: 4mm; padding: 3mm 0; border-bottom: 0.2mm solid #dfd8ff; }
  li::before { content: ""; width: 6mm; height: 6mm; border: 0.6mm solid #6a48f0; border-radius: 1.2mm; }
  @media screen { body { zoom: 0.54; } }
</style>
<div class="sheet">
  <h1>Moving day</h1>
  <ul>
    <li>Keys</li>
    <li>Kettle</li>
    <li>Bed screws</li>
    <li>Cat</li>
    <li>Say goodbye to the neighbour</li>
  </ul>
</div>` } },
  ],
};
