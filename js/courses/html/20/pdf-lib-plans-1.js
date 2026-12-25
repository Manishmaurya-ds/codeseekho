export default {
  id: 'pdf-lib-plans-1',
  title: { en: 'PDFs: Calendars and planners 1', hi: 'PDF: Calendar aur planner 1' },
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
    { h: { en: 'Calendar page: January 2027', hi: 'Calendar page: January 2027' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Calendar page.** Paper: 297 × 210mm, no margin. Colours: ground \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, second \`#cfe7f2\`.

- Text on it, in this order: \`January 2027\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Calendar page.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#eef7fb\`, text \`#0b3954\`, accent \`#0f86b3\`, doosra \`#cfe7f2\`.

- Uspar text, isi kram mein: \`January 2027\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`.
- Pictures: \`photos/sea.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"January 2027\\")","This text is missing: January 2027","Ye text nahi mila: January 2027"],["js:has(\\"Mon\\")","This text is missing: Mon","Ye text nahi mila: Mon"],["js:has(\\"Tue\\")","This text is missing: Tue","Ye text nahi mila: Tue"],["js:has(\\"Wed\\")","This text is missing: Wed","Ye text nahi mila: Wed"],["js:has(\\"Thu\\")","This text is missing: Thu","Ye text nahi mila: Thu"],["js:has(\\"Fri\\")","This text is missing: Fri","Ye text nahi mila: Fri"],["js:has(\\"Sat\\")","This text is missing: Sat","Ye text nahi mila: Sat"],["js:has(\\"Sun\\")","This text is missing: Sun","Ye text nahi mila: Sun"],["js:has(\\"10\\")","This text is missing: 10","Ye text nahi mila: 10"],["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"12\\")","This text is missing: 12","Ye text nahi mila: 12"],["js:has(\\"13\\")","This text is missing: 13","Ye text nahi mila: 13"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],["js:has(\\"16\\")","This text is missing: 16","Ye text nahi mila: 16"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],["js:has(\\"19\\")","This text is missing: 19","Ye text nahi mila: 19"],["js:has(\\"20\\")","This text is missing: 20","Ye text nahi mila: 20"],["js:has(\\"21\\")","This text is missing: 21","Ye text nahi mila: 21"],["js:has(\\"22\\")","This text is missing: 22","Ye text nahi mila: 22"],["js:has(\\"23\\")","This text is missing: 23","Ye text nahi mila: 23"],["js:has(\\"24\\")","This text is missing: 24","Ye text nahi mila: 24"],["js:has(\\"25\\")","This text is missing: 25","Ye text nahi mila: 25"],["js:has(\\"26\\")","This text is missing: 26","Ye text nahi mila: 26"],["js:has(\\"27\\")","This text is missing: 27","Ye text nahi mila: 27"],["js:has(\\"28\\")","This text is missing: 28","Ye text nahi mila: 28"],["js:has(\\"29\\")","This text is missing: 29","Ye text nahi mila: 29"],["js:has(\\"30\\")","This text is missing: 30","Ye text nahi mila: 30"],["js:has(\\"31\\")","This text is missing: 31","Ye text nahi mila: 31"],["js:SRC.includes('photos/sea.jpg')","Use the picture photos/sea.jpg","Picture photos/sea.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#0f86b3')","Use the accent colour #0f86b3","Accent rang #0f86b3 lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #eef7fb; color: #0b3954; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1fr 1.3fr; }
  .pic { background: url(photos/sea.jpg) center / cover; }
  main { padding: 14mm; }
  h1 { font-size: 34pt; margin: 0 0 8mm; color: #0f86b3; }
  table { width: 100%; border-collapse: collapse; text-align: center; }
  td, th { height: 20mm; font-size: 15pt; }
  td { border-top: 0.3mm solid #cfe7f2; }
  td:last-child { color: #0f86b3; font-weight: 700; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main>
    <h1>January 2027</h1>
    <table>
      <tr><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th><th>Sun</th></tr>
      <tr><td></td><td></td><td></td><td></td><td>1</td><td>2</td><td>3</td></tr>
      <tr><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
      <tr><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td></tr>
      <tr><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td></tr>
      <tr><td>25</td><td>26</td><td>27</td><td>28</td><td>29</td><td>30</td><td>31</td></tr>
    </table>
  </main>
</div>` } },
    { h: { en: 'Calendar page: June 2027', hi: 'Calendar page: June 2027' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Calendar page.** Paper: 297 × 210mm, no margin. Colours: ground \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, second \`#dbe8d6\`.

- Text on it, in this order: \`June 2027\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`.
- Pictures: \`photos/larch.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Calendar page.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#f1f5ee\`, text \`#1e3a2b\`, accent \`#3f7a4d\`, doosra \`#dbe8d6\`.

- Uspar text, isi kram mein: \`June 2027\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`.
- Pictures: \`photos/larch.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"June 2027\\")","This text is missing: June 2027","Ye text nahi mila: June 2027"],["js:has(\\"Mon\\")","This text is missing: Mon","Ye text nahi mila: Mon"],["js:has(\\"Tue\\")","This text is missing: Tue","Ye text nahi mila: Tue"],["js:has(\\"Wed\\")","This text is missing: Wed","Ye text nahi mila: Wed"],["js:has(\\"Thu\\")","This text is missing: Thu","Ye text nahi mila: Thu"],["js:has(\\"Fri\\")","This text is missing: Fri","Ye text nahi mila: Fri"],["js:has(\\"Sat\\")","This text is missing: Sat","Ye text nahi mila: Sat"],["js:has(\\"Sun\\")","This text is missing: Sun","Ye text nahi mila: Sun"],["js:has(\\"10\\")","This text is missing: 10","Ye text nahi mila: 10"],["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"12\\")","This text is missing: 12","Ye text nahi mila: 12"],["js:has(\\"13\\")","This text is missing: 13","Ye text nahi mila: 13"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],["js:has(\\"16\\")","This text is missing: 16","Ye text nahi mila: 16"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],["js:has(\\"19\\")","This text is missing: 19","Ye text nahi mila: 19"],["js:has(\\"20\\")","This text is missing: 20","Ye text nahi mila: 20"],["js:has(\\"21\\")","This text is missing: 21","Ye text nahi mila: 21"],["js:has(\\"22\\")","This text is missing: 22","Ye text nahi mila: 22"],["js:has(\\"23\\")","This text is missing: 23","Ye text nahi mila: 23"],["js:has(\\"24\\")","This text is missing: 24","Ye text nahi mila: 24"],["js:has(\\"25\\")","This text is missing: 25","Ye text nahi mila: 25"],["js:has(\\"26\\")","This text is missing: 26","Ye text nahi mila: 26"],["js:has(\\"27\\")","This text is missing: 27","Ye text nahi mila: 27"],["js:has(\\"28\\")","This text is missing: 28","Ye text nahi mila: 28"],["js:has(\\"29\\")","This text is missing: 29","Ye text nahi mila: 29"],["js:has(\\"30\\")","This text is missing: 30","Ye text nahi mila: 30"],["js:SRC.includes('photos/larch.jpg')","Use the picture photos/larch.jpg","Picture photos/larch.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#3f7a4d')","Use the accent colour #3f7a4d","Accent rang #3f7a4d lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #f1f5ee; color: #1e3a2b; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1fr 1.3fr; }
  .pic { background: url(photos/larch.jpg) center / cover; }
  main { padding: 14mm; }
  h1 { font-size: 34pt; margin: 0 0 8mm; color: #3f7a4d; }
  table { width: 100%; border-collapse: collapse; text-align: center; }
  td, th { height: 20mm; font-size: 15pt; }
  td { border-top: 0.3mm solid #dbe8d6; }
  td:last-child { color: #3f7a4d; font-weight: 700; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main>
    <h1>June 2027</h1>
    <table>
      <tr><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th><th>Sun</th></tr>
      <tr><td></td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr>
      <tr><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td></tr>
      <tr><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td></tr>
      <tr><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td><td>26</td><td>27</td></tr>
      <tr><td>28</td><td>29</td><td>30</td><td></td><td></td><td></td><td></td></tr>
    </table>
  </main>
</div>` } },
    { h: { en: 'Calendar page: October 2027', hi: 'Calendar page: October 2027' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Calendar page.** Paper: 297 × 210mm, no margin. Colours: ground \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, second \`#28224a\`.

- Text on it, in this order: \`October 2027\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`.
- Pictures: \`photos/moon.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Calendar page.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#15122b\`, text \`#f5efff\`, accent \`#ff9d5c\`, doosra \`#28224a\`.

- Uspar text, isi kram mein: \`October 2027\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`.
- Pictures: \`photos/moon.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"October 2027\\")","This text is missing: October 2027","Ye text nahi mila: October 2027"],["js:has(\\"Mon\\")","This text is missing: Mon","Ye text nahi mila: Mon"],["js:has(\\"Tue\\")","This text is missing: Tue","Ye text nahi mila: Tue"],["js:has(\\"Wed\\")","This text is missing: Wed","Ye text nahi mila: Wed"],["js:has(\\"Thu\\")","This text is missing: Thu","Ye text nahi mila: Thu"],["js:has(\\"Fri\\")","This text is missing: Fri","Ye text nahi mila: Fri"],["js:has(\\"Sat\\")","This text is missing: Sat","Ye text nahi mila: Sat"],["js:has(\\"Sun\\")","This text is missing: Sun","Ye text nahi mila: Sun"],["js:has(\\"10\\")","This text is missing: 10","Ye text nahi mila: 10"],["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"12\\")","This text is missing: 12","Ye text nahi mila: 12"],["js:has(\\"13\\")","This text is missing: 13","Ye text nahi mila: 13"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],["js:has(\\"16\\")","This text is missing: 16","Ye text nahi mila: 16"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],["js:has(\\"19\\")","This text is missing: 19","Ye text nahi mila: 19"],["js:has(\\"20\\")","This text is missing: 20","Ye text nahi mila: 20"],["js:has(\\"21\\")","This text is missing: 21","Ye text nahi mila: 21"],["js:has(\\"22\\")","This text is missing: 22","Ye text nahi mila: 22"],["js:has(\\"23\\")","This text is missing: 23","Ye text nahi mila: 23"],["js:has(\\"24\\")","This text is missing: 24","Ye text nahi mila: 24"],["js:has(\\"25\\")","This text is missing: 25","Ye text nahi mila: 25"],["js:has(\\"26\\")","This text is missing: 26","Ye text nahi mila: 26"],["js:has(\\"27\\")","This text is missing: 27","Ye text nahi mila: 27"],["js:has(\\"28\\")","This text is missing: 28","Ye text nahi mila: 28"],["js:has(\\"29\\")","This text is missing: 29","Ye text nahi mila: 29"],["js:has(\\"30\\")","This text is missing: 30","Ye text nahi mila: 30"],["js:has(\\"31\\")","This text is missing: 31","Ye text nahi mila: 31"],["js:SRC.includes('photos/moon.jpg')","Use the picture photos/moon.jpg","Picture photos/moon.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#ff9d5c')","Use the accent colour #ff9d5c","Accent rang #ff9d5c lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #15122b; color: #f5efff; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1fr 1.3fr; }
  .pic { background: url(photos/moon.jpg) center / cover; }
  main { padding: 14mm; }
  h1 { font-size: 34pt; margin: 0 0 8mm; color: #ff9d5c; }
  table { width: 100%; border-collapse: collapse; text-align: center; }
  td, th { height: 20mm; font-size: 15pt; }
  td { border-top: 0.3mm solid #28224a; }
  td:last-child { color: #ff9d5c; font-weight: 700; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main>
    <h1>October 2027</h1>
    <table>
      <tr><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th><th>Sun</th></tr>
      <tr><td></td><td></td><td></td><td></td><td>1</td><td>2</td><td>3</td></tr>
      <tr><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr>
      <tr><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td></tr>
      <tr><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td></tr>
      <tr><td>25</td><td>26</td><td>27</td><td>28</td><td>29</td><td>30</td><td>31</td></tr>
    </table>
  </main>
</div>` } },
    { h: { en: 'Calendar page: December 2027', hi: 'Calendar page: December 2027' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Calendar page.** Paper: 297 × 210mm, no margin. Colours: ground \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, second \`#f1d9cb\`.

- Text on it, in this order: \`December 2027\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`.
- Pictures: \`photos/coffee.jpg\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Calendar page.** Kaagaz: 297 × 210mm, margin nahi. Rang: zameen \`#fbf2ec\`, text \`#4d2a1c\`, accent \`#b9512f\`, doosra \`#f1d9cb\`.

- Uspar text, isi kram mein: \`December 2027\`, \`Mon\`, \`Tue\`, \`Wed\`, \`Thu\`, \`Fri\`, \`Sat\`, \`Sun\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`.
- Pictures: \`photos/coffee.jpg\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"December 2027\\")","This text is missing: December 2027","Ye text nahi mila: December 2027"],["js:has(\\"Mon\\")","This text is missing: Mon","Ye text nahi mila: Mon"],["js:has(\\"Tue\\")","This text is missing: Tue","Ye text nahi mila: Tue"],["js:has(\\"Wed\\")","This text is missing: Wed","Ye text nahi mila: Wed"],["js:has(\\"Thu\\")","This text is missing: Thu","Ye text nahi mila: Thu"],["js:has(\\"Fri\\")","This text is missing: Fri","Ye text nahi mila: Fri"],["js:has(\\"Sat\\")","This text is missing: Sat","Ye text nahi mila: Sat"],["js:has(\\"Sun\\")","This text is missing: Sun","Ye text nahi mila: Sun"],["js:has(\\"10\\")","This text is missing: 10","Ye text nahi mila: 10"],["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"12\\")","This text is missing: 12","Ye text nahi mila: 12"],["js:has(\\"13\\")","This text is missing: 13","Ye text nahi mila: 13"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],["js:has(\\"16\\")","This text is missing: 16","Ye text nahi mila: 16"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],["js:has(\\"19\\")","This text is missing: 19","Ye text nahi mila: 19"],["js:has(\\"20\\")","This text is missing: 20","Ye text nahi mila: 20"],["js:has(\\"21\\")","This text is missing: 21","Ye text nahi mila: 21"],["js:has(\\"22\\")","This text is missing: 22","Ye text nahi mila: 22"],["js:has(\\"23\\")","This text is missing: 23","Ye text nahi mila: 23"],["js:has(\\"24\\")","This text is missing: 24","Ye text nahi mila: 24"],["js:has(\\"25\\")","This text is missing: 25","Ye text nahi mila: 25"],["js:has(\\"26\\")","This text is missing: 26","Ye text nahi mila: 26"],["js:has(\\"27\\")","This text is missing: 27","Ye text nahi mila: 27"],["js:has(\\"28\\")","This text is missing: 28","Ye text nahi mila: 28"],["js:has(\\"29\\")","This text is missing: 29","Ye text nahi mila: 29"],["js:has(\\"30\\")","This text is missing: 30","Ye text nahi mila: 30"],["js:has(\\"31\\")","This text is missing: 31","Ye text nahi mila: 31"],["js:SRC.includes('photos/coffee.jpg')","Use the picture photos/coffee.jpg","Picture photos/coffee.jpg lagao"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*297mm\\\\s+210mm/","@page needs size: 297mm 210mm","@page ko size: 297mm 210mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b9512f')","Use the accent colour #b9512f","Accent rang #b9512f lagao"]]);`, solution: `<style>
  @page { size: 297mm 210mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 297mm; height: 209.8mm; overflow: hidden; background: #fbf2ec; color: #4d2a1c; font-family: system-ui, sans-serif; display: grid; grid-template-columns: 1fr 1.3fr; }
  .pic { background: url(photos/coffee.jpg) center / cover; }
  main { padding: 14mm; }
  h1 { font-size: 34pt; margin: 0 0 8mm; color: #b9512f; }
  table { width: 100%; border-collapse: collapse; text-align: center; }
  td, th { height: 20mm; font-size: 15pt; }
  td { border-top: 0.3mm solid #f1d9cb; }
  td:last-child { color: #b9512f; font-weight: 700; }
  @media screen { body { zoom: 0.27; } }
</style>
<div class="sheet">
  <div class="pic"></div>
  <main>
    <h1>December 2027</h1>
    <table>
      <tr><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th><th>Sun</th></tr>
      <tr><td></td><td></td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
      <tr><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td></tr>
      <tr><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td></tr>
      <tr><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td><td>26</td></tr>
      <tr><td>27</td><td>28</td><td>29</td><td>30</td><td>31</td><td></td><td></td></tr>
    </table>
  </main>
</div>` } },
    { h: { en: 'Year on one page: 2027', hi: 'Ek page par saal: 2027' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Year on one page.** Paper: 420 × 297mm, no margin. Colours: ground \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, second \`#cdeee2\`.

- Text on it, in this order: \`2027, the year I sleep enough\`, \`Jan\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`, \`Feb\`, \`Mar\`, \`Apr\`, \`May\`, \`Jun\`, \`Jul\`, \`Aug\`, \`Sep\`, \`Oct\`, \`Nov\`, \`Dec\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Ek page par saal.** Kaagaz: 420 × 297mm, margin nahi. Rang: zameen \`#effaf5\`, text \`#12403a\`, accent \`#159a7c\`, doosra \`#cdeee2\`.

- Uspar text, isi kram mein: \`2027, the year I sleep enough\`, \`Jan\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`, \`Feb\`, \`Mar\`, \`Apr\`, \`May\`, \`Jun\`, \`Jul\`, \`Aug\`, \`Sep\`, \`Oct\`, \`Nov\`, \`Dec\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"2027, the year I sleep enough\\")","This text is missing: 2027, the year I sleep enough","Ye text nahi mila: 2027, the year I sleep enough"],["js:has(\\"Jan\\")","This text is missing: Jan","Ye text nahi mila: Jan"],["js:has(\\"10\\")","This text is missing: 10","Ye text nahi mila: 10"],["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"12\\")","This text is missing: 12","Ye text nahi mila: 12"],["js:has(\\"13\\")","This text is missing: 13","Ye text nahi mila: 13"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],["js:has(\\"16\\")","This text is missing: 16","Ye text nahi mila: 16"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],["js:has(\\"19\\")","This text is missing: 19","Ye text nahi mila: 19"],["js:has(\\"20\\")","This text is missing: 20","Ye text nahi mila: 20"],["js:has(\\"21\\")","This text is missing: 21","Ye text nahi mila: 21"],["js:has(\\"22\\")","This text is missing: 22","Ye text nahi mila: 22"],["js:has(\\"23\\")","This text is missing: 23","Ye text nahi mila: 23"],["js:has(\\"24\\")","This text is missing: 24","Ye text nahi mila: 24"],["js:has(\\"25\\")","This text is missing: 25","Ye text nahi mila: 25"],["js:has(\\"26\\")","This text is missing: 26","Ye text nahi mila: 26"],["js:has(\\"27\\")","This text is missing: 27","Ye text nahi mila: 27"],["js:has(\\"28\\")","This text is missing: 28","Ye text nahi mila: 28"],["js:has(\\"29\\")","This text is missing: 29","Ye text nahi mila: 29"],["js:has(\\"30\\")","This text is missing: 30","Ye text nahi mila: 30"],["js:has(\\"31\\")","This text is missing: 31","Ye text nahi mila: 31"],["js:has(\\"Feb\\")","This text is missing: Feb","Ye text nahi mila: Feb"],["js:has(\\"Mar\\")","This text is missing: Mar","Ye text nahi mila: Mar"],["js:has(\\"Apr\\")","This text is missing: Apr","Ye text nahi mila: Apr"],["js:has(\\"May\\")","This text is missing: May","Ye text nahi mila: May"],["js:has(\\"Jun\\")","This text is missing: Jun","Ye text nahi mila: Jun"],["js:has(\\"Jul\\")","This text is missing: Jul","Ye text nahi mila: Jul"],["js:has(\\"Aug\\")","This text is missing: Aug","Ye text nahi mila: Aug"],["js:has(\\"Sep\\")","This text is missing: Sep","Ye text nahi mila: Sep"],["js:has(\\"Oct\\")","This text is missing: Oct","Ye text nahi mila: Oct"],["js:has(\\"Nov\\")","This text is missing: Nov","Ye text nahi mila: Nov"],["js:has(\\"Dec\\")","This text is missing: Dec","Ye text nahi mila: Dec"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*420mm\\\\s+297mm/","@page needs size: 420mm 297mm","@page ko size: 420mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#159a7c')","Use the accent colour #159a7c","Accent rang #159a7c lagao"]]);`, solution: `<style>
  @page { size: 420mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 420mm; height: 296.8mm; overflow: hidden; background: #effaf5; color: #12403a; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 40pt; margin: 0 0 6mm; color: #159a7c; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; }
  td, th { height: 18mm; vertical-align: top; padding: 1mm; font-size: 9pt; border: 0.2mm solid #159a7c; }
  .we { background: #cdeee2; }
  @media screen { body { zoom: 0.19; } }
</style>
<div class="sheet">
  <h1>2027, the year I sleep enough</h1>
  <table>
    <tr><th scope="row">Jan</th><td>1</td><td class="we">2</td><td class="we">3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td class="we">9</td><td class="we">10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td class="we">16</td><td class="we">17</td><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td class="we">23</td><td class="we">24</td><td>25</td><td>26</td><td>27</td><td>28</td><td>29</td><td class="we">30</td><td class="we">31</td></tr>
    <tr><th scope="row">Feb</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td class="we">6</td><td class="we">7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td class="we">13</td><td class="we">14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td class="we">20</td><td class="we">21</td><td>22</td><td>23</td><td>24</td><td>25</td><td>26</td><td class="we">27</td><td class="we">28</td><td></td><td></td><td></td></tr>
    <tr><th scope="row">Mar</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td class="we">6</td><td class="we">7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td class="we">13</td><td class="we">14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td class="we">20</td><td class="we">21</td><td>22</td><td>23</td><td>24</td><td>25</td><td>26</td><td class="we">27</td><td class="we">28</td><td>29</td><td>30</td><td>31</td></tr>
    <tr><th scope="row">Apr</th><td>1</td><td>2</td><td class="we">3</td><td class="we">4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td class="we">10</td><td class="we">11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td class="we">17</td><td class="we">18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td><td class="we">24</td><td class="we">25</td><td>26</td><td>27</td><td>28</td><td>29</td><td>30</td><td></td></tr>
    <tr><th scope="row">May</th><td class="we">1</td><td class="we">2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td class="we">8</td><td class="we">9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td class="we">15</td><td class="we">16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>21</td><td class="we">22</td><td class="we">23</td><td>24</td><td>25</td><td>26</td><td>27</td><td>28</td><td class="we">29</td><td class="we">30</td><td>31</td></tr>
    <tr><th scope="row">Jun</th><td>1</td><td>2</td><td>3</td><td>4</td><td class="we">5</td><td class="we">6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td class="we">12</td><td class="we">13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td class="we">19</td><td class="we">20</td><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td><td class="we">26</td><td class="we">27</td><td>28</td><td>29</td><td>30</td><td></td></tr>
    <tr><th scope="row">Jul</th><td>1</td><td>2</td><td class="we">3</td><td class="we">4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td class="we">10</td><td class="we">11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td class="we">17</td><td class="we">18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td><td class="we">24</td><td class="we">25</td><td>26</td><td>27</td><td>28</td><td>29</td><td>30</td><td class="we">31</td></tr>
    <tr><th scope="row">Aug</th><td class="we">1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td class="we">7</td><td class="we">8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td><td class="we">14</td><td class="we">15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td><td class="we">21</td><td class="we">22</td><td>23</td><td>24</td><td>25</td><td>26</td><td>27</td><td class="we">28</td><td class="we">29</td><td>30</td><td>31</td></tr>
    <tr><th scope="row">Sep</th><td>1</td><td>2</td><td>3</td><td class="we">4</td><td class="we">5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td class="we">11</td><td class="we">12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td class="we">18</td><td class="we">19</td><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td><td class="we">25</td><td class="we">26</td><td>27</td><td>28</td><td>29</td><td>30</td><td></td></tr>
    <tr><th scope="row">Oct</th><td>1</td><td class="we">2</td><td class="we">3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td class="we">9</td><td class="we">10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td class="we">16</td><td class="we">17</td><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td class="we">23</td><td class="we">24</td><td>25</td><td>26</td><td>27</td><td>28</td><td>29</td><td class="we">30</td><td class="we">31</td></tr>
    <tr><th scope="row">Nov</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td class="we">6</td><td class="we">7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td class="we">13</td><td class="we">14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td class="we">20</td><td class="we">21</td><td>22</td><td>23</td><td>24</td><td>25</td><td>26</td><td class="we">27</td><td class="we">28</td><td>29</td><td>30</td><td></td></tr>
    <tr><th scope="row">Dec</th><td>1</td><td>2</td><td>3</td><td class="we">4</td><td class="we">5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td class="we">11</td><td class="we">12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td class="we">18</td><td class="we">19</td><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td><td class="we">25</td><td class="we">26</td><td>27</td><td>28</td><td>29</td><td>30</td><td>31</td></tr>
  </table>
</div>` } },
    { h: { en: 'Year on one page: 2028', hi: 'Ek page par saal: 2028' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Year on one page.** Paper: 420 × 297mm, no margin. Colours: ground \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, second \`#fbe9a6\`.

- Text on it, in this order: \`2028, one more day than usual\`, \`Jan\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`, \`Feb\`, \`Mar\`, \`Apr\`, \`May\`, \`Jun\`, \`Jul\`, \`Aug\`, \`Sep\`, \`Oct\`, \`Nov\`, \`Dec\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Ek page par saal.** Kaagaz: 420 × 297mm, margin nahi. Rang: zameen \`#fff8df\`, text \`#3a3000\`, accent \`#c98f00\`, doosra \`#fbe9a6\`.

- Uspar text, isi kram mein: \`2028, one more day than usual\`, \`Jan\`, \`10\`, \`11\`, \`12\`, \`13\`, \`14\`, \`15\`, \`16\`, \`17\`, \`18\`, \`19\`, \`20\`, \`21\`, \`22\`, \`23\`, \`24\`, \`25\`, \`26\`, \`27\`, \`28\`, \`29\`, \`30\`, \`31\`, \`Feb\`, \`Mar\`, \`Apr\`, \`May\`, \`Jun\`, \`Jul\`, \`Aug\`, \`Sep\`, \`Oct\`, \`Nov\`, \`Dec\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"2028, one more day than usual\\")","This text is missing: 2028, one more day than usual","Ye text nahi mila: 2028, one more day than usual"],["js:has(\\"Jan\\")","This text is missing: Jan","Ye text nahi mila: Jan"],["js:has(\\"10\\")","This text is missing: 10","Ye text nahi mila: 10"],["js:has(\\"11\\")","This text is missing: 11","Ye text nahi mila: 11"],["js:has(\\"12\\")","This text is missing: 12","Ye text nahi mila: 12"],["js:has(\\"13\\")","This text is missing: 13","Ye text nahi mila: 13"],["js:has(\\"14\\")","This text is missing: 14","Ye text nahi mila: 14"],["js:has(\\"15\\")","This text is missing: 15","Ye text nahi mila: 15"],["js:has(\\"16\\")","This text is missing: 16","Ye text nahi mila: 16"],["js:has(\\"17\\")","This text is missing: 17","Ye text nahi mila: 17"],["js:has(\\"18\\")","This text is missing: 18","Ye text nahi mila: 18"],["js:has(\\"19\\")","This text is missing: 19","Ye text nahi mila: 19"],["js:has(\\"20\\")","This text is missing: 20","Ye text nahi mila: 20"],["js:has(\\"21\\")","This text is missing: 21","Ye text nahi mila: 21"],["js:has(\\"22\\")","This text is missing: 22","Ye text nahi mila: 22"],["js:has(\\"23\\")","This text is missing: 23","Ye text nahi mila: 23"],["js:has(\\"24\\")","This text is missing: 24","Ye text nahi mila: 24"],["js:has(\\"25\\")","This text is missing: 25","Ye text nahi mila: 25"],["js:has(\\"26\\")","This text is missing: 26","Ye text nahi mila: 26"],["js:has(\\"27\\")","This text is missing: 27","Ye text nahi mila: 27"],["js:has(\\"28\\")","This text is missing: 28","Ye text nahi mila: 28"],["js:has(\\"29\\")","This text is missing: 29","Ye text nahi mila: 29"],["js:has(\\"30\\")","This text is missing: 30","Ye text nahi mila: 30"],["js:has(\\"31\\")","This text is missing: 31","Ye text nahi mila: 31"],["js:has(\\"Feb\\")","This text is missing: Feb","Ye text nahi mila: Feb"],["js:has(\\"Mar\\")","This text is missing: Mar","Ye text nahi mila: Mar"],["js:has(\\"Apr\\")","This text is missing: Apr","Ye text nahi mila: Apr"],["js:has(\\"May\\")","This text is missing: May","Ye text nahi mila: May"],["js:has(\\"Jun\\")","This text is missing: Jun","Ye text nahi mila: Jun"],["js:has(\\"Jul\\")","This text is missing: Jul","Ye text nahi mila: Jul"],["js:has(\\"Aug\\")","This text is missing: Aug","Ye text nahi mila: Aug"],["js:has(\\"Sep\\")","This text is missing: Sep","Ye text nahi mila: Sep"],["js:has(\\"Oct\\")","This text is missing: Oct","Ye text nahi mila: Oct"],["js:has(\\"Nov\\")","This text is missing: Nov","Ye text nahi mila: Nov"],["js:has(\\"Dec\\")","This text is missing: Dec","Ye text nahi mila: Dec"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*420mm\\\\s+297mm/","@page needs size: 420mm 297mm","@page ko size: 420mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#c98f00')","Use the accent colour #c98f00","Accent rang #c98f00 lagao"]]);`, solution: `<style>
  @page { size: 420mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 420mm; height: 296.8mm; overflow: hidden; background: #fff8df; color: #3a3000; font-family: system-ui, sans-serif; padding: 14mm; }
  h1 { font-size: 40pt; margin: 0 0 6mm; color: #c98f00; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; }
  td, th { height: 18mm; vertical-align: top; padding: 1mm; font-size: 9pt; border: 0.2mm solid #c98f00; }
  .we { background: #fbe9a6; }
  @media screen { body { zoom: 0.19; } }
</style>
<div class="sheet">
  <h1>2028, one more day than usual</h1>
  <table>
    <tr><th scope="row">Jan</th><td class="we">1</td><td class="we">2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td class="we">8</td><td class="we">9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td class="we">15</td><td class="we">16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>21</td><td class="we">22</td><td class="we">23</td><td>24</td><td>25</td><td>26</td><td>27</td><td>28</td><td class="we">29</td><td class="we">30</td><td>31</td></tr>
    <tr><th scope="row">Feb</th><td>1</td><td>2</td><td>3</td><td>4</td><td class="we">5</td><td class="we">6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td class="we">12</td><td class="we">13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td class="we">19</td><td class="we">20</td><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td><td class="we">26</td><td class="we">27</td><td>28</td><td>29</td><td></td><td></td></tr>
    <tr><th scope="row">Mar</th><td>1</td><td>2</td><td>3</td><td class="we">4</td><td class="we">5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td class="we">11</td><td class="we">12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td class="we">18</td><td class="we">19</td><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td><td class="we">25</td><td class="we">26</td><td>27</td><td>28</td><td>29</td><td>30</td><td>31</td></tr>
    <tr><th scope="row">Apr</th><td class="we">1</td><td class="we">2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td class="we">8</td><td class="we">9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td class="we">15</td><td class="we">16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>21</td><td class="we">22</td><td class="we">23</td><td>24</td><td>25</td><td>26</td><td>27</td><td>28</td><td class="we">29</td><td class="we">30</td><td></td></tr>
    <tr><th scope="row">May</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td class="we">6</td><td class="we">7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td class="we">13</td><td class="we">14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td class="we">20</td><td class="we">21</td><td>22</td><td>23</td><td>24</td><td>25</td><td>26</td><td class="we">27</td><td class="we">28</td><td>29</td><td>30</td><td>31</td></tr>
    <tr><th scope="row">Jun</th><td>1</td><td>2</td><td class="we">3</td><td class="we">4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td class="we">10</td><td class="we">11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td class="we">17</td><td class="we">18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td><td class="we">24</td><td class="we">25</td><td>26</td><td>27</td><td>28</td><td>29</td><td>30</td><td></td></tr>
    <tr><th scope="row">Jul</th><td class="we">1</td><td class="we">2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td class="we">8</td><td class="we">9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td class="we">15</td><td class="we">16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>21</td><td class="we">22</td><td class="we">23</td><td>24</td><td>25</td><td>26</td><td>27</td><td>28</td><td class="we">29</td><td class="we">30</td><td>31</td></tr>
    <tr><th scope="row">Aug</th><td>1</td><td>2</td><td>3</td><td>4</td><td class="we">5</td><td class="we">6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td class="we">12</td><td class="we">13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td class="we">19</td><td class="we">20</td><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td><td class="we">26</td><td class="we">27</td><td>28</td><td>29</td><td>30</td><td>31</td></tr>
    <tr><th scope="row">Sep</th><td>1</td><td class="we">2</td><td class="we">3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td class="we">9</td><td class="we">10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td class="we">16</td><td class="we">17</td><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td class="we">23</td><td class="we">24</td><td>25</td><td>26</td><td>27</td><td>28</td><td>29</td><td class="we">30</td><td></td></tr>
    <tr><th scope="row">Oct</th><td class="we">1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td class="we">7</td><td class="we">8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td><td class="we">14</td><td class="we">15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td><td class="we">21</td><td class="we">22</td><td>23</td><td>24</td><td>25</td><td>26</td><td>27</td><td class="we">28</td><td class="we">29</td><td>30</td><td>31</td></tr>
    <tr><th scope="row">Nov</th><td>1</td><td>2</td><td>3</td><td class="we">4</td><td class="we">5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td class="we">11</td><td class="we">12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td class="we">18</td><td class="we">19</td><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td><td class="we">25</td><td class="we">26</td><td>27</td><td>28</td><td>29</td><td>30</td><td></td></tr>
    <tr><th scope="row">Dec</th><td>1</td><td class="we">2</td><td class="we">3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td class="we">9</td><td class="we">10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td class="we">16</td><td class="we">17</td><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td class="we">23</td><td class="we">24</td><td>25</td><td>26</td><td>27</td><td>28</td><td>29</td><td class="we">30</td><td class="we">31</td></tr>
  </table>
</div>` } },
    { h: { en: 'Weekly planner: This week, slowly', hi: 'Weekly planner: This week, slowly' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Weekly planner.** Paper: 210 × 297mm, no margin. Colours: ground \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, second \`#dfd8ff\`.

- Text on it, in this order: \`This week, slowly\`, \`Monday\`, \`Tuesday\`, \`Wednesday\`, \`Thursday\`, \`Friday\`, \`Saturday\`, \`Sunday\`, \`Buy\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Weekly planner.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f5f3ff\`, text \`#2e2466\`, accent \`#6a48f0\`, doosra \`#dfd8ff\`.

- Uspar text, isi kram mein: \`This week, slowly\`, \`Monday\`, \`Tuesday\`, \`Wednesday\`, \`Thursday\`, \`Friday\`, \`Saturday\`, \`Sunday\`, \`Buy\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"This week, slowly\\")","This text is missing: This week, slowly","Ye text nahi mila: This week, slowly"],["js:has(\\"Monday\\")","This text is missing: Monday","Ye text nahi mila: Monday"],["js:has(\\"Tuesday\\")","This text is missing: Tuesday","Ye text nahi mila: Tuesday"],["js:has(\\"Wednesday\\")","This text is missing: Wednesday","Ye text nahi mila: Wednesday"],["js:has(\\"Thursday\\")","This text is missing: Thursday","Ye text nahi mila: Thursday"],["js:has(\\"Friday\\")","This text is missing: Friday","Ye text nahi mila: Friday"],["js:has(\\"Saturday\\")","This text is missing: Saturday","Ye text nahi mila: Saturday"],["js:has(\\"Sunday\\")","This text is missing: Sunday","Ye text nahi mila: Sunday"],["js:has(\\"Buy\\")","This text is missing: Buy","Ye text nahi mila: Buy"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#6a48f0')","Use the accent colour #6a48f0","Accent rang #6a48f0 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f5f3ff; color: #2e2466; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 28pt; margin: 0 0 6mm; }
  .week { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 58mm; gap: 5mm; }
  section { background: repeating-linear-gradient(transparent 0 7.7mm, #dfd8ff 7.7mm 8mm); border-top: 1.4mm solid #6a48f0; }
  h2 { font-size: 11pt; margin: 1.5mm 0; color: #6a48f0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>This week, slowly</h1>
  <div class="week">
    <section><h2>Monday</h2></section>
    <section><h2>Tuesday</h2></section>
    <section><h2>Wednesday</h2></section>
    <section><h2>Thursday</h2></section>
    <section><h2>Friday</h2></section>
    <section><h2>Saturday</h2></section>
    <section><h2>Sunday</h2></section>
    <section><h2>Buy</h2></section>
  </div>
</div>` } },
    { h: { en: 'Weekly planner: Week no. ____', hi: 'Weekly planner: Week no. ____' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Weekly planner.** Paper: 210 × 297mm, no margin. Colours: ground \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, second \`#dbe3ea\`.

- Text on it, in this order: \`Week no. ____\`, \`Monday\`, \`Tuesday\`, \`Wednesday\`, \`Thursday\`, \`Friday\`, \`Saturday\`, \`Sunday\`, \`Waiting for\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Weekly planner.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f3f5f7\`, text \`#1f2a36\`, accent \`#466a86\`, doosra \`#dbe3ea\`.

- Uspar text, isi kram mein: \`Week no. ____\`, \`Monday\`, \`Tuesday\`, \`Wednesday\`, \`Thursday\`, \`Friday\`, \`Saturday\`, \`Sunday\`, \`Waiting for\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Week no. ____\\")","This text is missing: Week no. ____","Ye text nahi mila: Week no. ____"],["js:has(\\"Monday\\")","This text is missing: Monday","Ye text nahi mila: Monday"],["js:has(\\"Tuesday\\")","This text is missing: Tuesday","Ye text nahi mila: Tuesday"],["js:has(\\"Wednesday\\")","This text is missing: Wednesday","Ye text nahi mila: Wednesday"],["js:has(\\"Thursday\\")","This text is missing: Thursday","Ye text nahi mila: Thursday"],["js:has(\\"Friday\\")","This text is missing: Friday","Ye text nahi mila: Friday"],["js:has(\\"Saturday\\")","This text is missing: Saturday","Ye text nahi mila: Saturday"],["js:has(\\"Sunday\\")","This text is missing: Sunday","Ye text nahi mila: Sunday"],["js:has(\\"Waiting for\\")","This text is missing: Waiting for","Ye text nahi mila: Waiting for"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#466a86')","Use the accent colour #466a86","Accent rang #466a86 lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f3f5f7; color: #1f2a36; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 28pt; margin: 0 0 6mm; }
  .week { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 58mm; gap: 5mm; }
  section { background: repeating-linear-gradient(transparent 0 7.7mm, #dbe3ea 7.7mm 8mm); border-top: 1.4mm solid #466a86; }
  h2 { font-size: 11pt; margin: 1.5mm 0; color: #466a86; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Week no. ____</h1>
  <div class="week">
    <section><h2>Monday</h2></section>
    <section><h2>Tuesday</h2></section>
    <section><h2>Wednesday</h2></section>
    <section><h2>Thursday</h2></section>
    <section><h2>Friday</h2></section>
    <section><h2>Saturday</h2></section>
    <section><h2>Sunday</h2></section>
    <section><h2>Waiting for</h2></section>
  </div>
</div>` } },
    { h: { en: 'Weekly planner: Seven chances', hi: 'Weekly planner: Seven chances' } },
    { result: 8, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Weekly planner.** Paper: 210 × 297mm, no margin. Colours: ground \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, second \`#ffdcc8\`.

- Text on it, in this order: \`Seven chances\`, \`Monday\`, \`Tuesday\`, \`Wednesday\`, \`Thursday\`, \`Friday\`, \`Saturday\`, \`Sunday\`, \`Call back\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Weekly planner.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#fff1e8\`, text \`#5b2e20\`, accent \`#f0693c\`, doosra \`#ffdcc8\`.

- Uspar text, isi kram mein: \`Seven chances\`, \`Monday\`, \`Tuesday\`, \`Wednesday\`, \`Thursday\`, \`Friday\`, \`Saturday\`, \`Sunday\`, \`Call back\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Seven chances\\")","This text is missing: Seven chances","Ye text nahi mila: Seven chances"],["js:has(\\"Monday\\")","This text is missing: Monday","Ye text nahi mila: Monday"],["js:has(\\"Tuesday\\")","This text is missing: Tuesday","Ye text nahi mila: Tuesday"],["js:has(\\"Wednesday\\")","This text is missing: Wednesday","Ye text nahi mila: Wednesday"],["js:has(\\"Thursday\\")","This text is missing: Thursday","Ye text nahi mila: Thursday"],["js:has(\\"Friday\\")","This text is missing: Friday","Ye text nahi mila: Friday"],["js:has(\\"Saturday\\")","This text is missing: Saturday","Ye text nahi mila: Saturday"],["js:has(\\"Sunday\\")","This text is missing: Sunday","Ye text nahi mila: Sunday"],["js:has(\\"Call back\\")","This text is missing: Call back","Ye text nahi mila: Call back"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#f0693c')","Use the accent colour #f0693c","Accent rang #f0693c lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #fff1e8; color: #5b2e20; font-family: system-ui, sans-serif; padding: 12mm; }
  h1 { font-size: 28pt; margin: 0 0 6mm; }
  .week { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 58mm; gap: 5mm; }
  section { background: repeating-linear-gradient(transparent 0 7.7mm, #ffdcc8 7.7mm 8mm); border-top: 1.4mm solid #f0693c; }
  h2 { font-size: 11pt; margin: 1.5mm 0; color: #f0693c; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <h1>Seven chances</h1>
  <div class="week">
    <section><h2>Monday</h2></section>
    <section><h2>Tuesday</h2></section>
    <section><h2>Wednesday</h2></section>
    <section><h2>Thursday</h2></section>
    <section><h2>Friday</h2></section>
    <section><h2>Saturday</h2></section>
    <section><h2>Sunday</h2></section>
    <section><h2>Call back</h2></section>
  </div>
</div>` } },
  ],
};
