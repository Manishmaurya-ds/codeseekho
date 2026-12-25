export default {
  id: 'practice-documents',
  title: { en: 'Practice: documents for paper', hi: 'Practice: kaagaz ke documents' },
  blocks: [
    { en: `Real documents that people need all the time, each in a few lines. Together with the PDF chapter you can now make almost everything that a print shop makes. Press **Print / PDF** after each one.

**The pattern is always the same:** paper with \`@page\`, a box with the exact size, colours kept.`, hi: `Asli documents jo logon ko hamesha chahiye, har ek kuch lines mein. PDF chapter ke saath ab tum lagbhag sab bana sakte ho jo print shop banata hai. Har ek ke baad **Print / PDF** dabao.

**Pattern hamesha same:** \`@page\` se kaagaz, exact size ka dabba, rang rakhe.` },
    { title: { en: 'A gift tag', hi: 'Gift tag' }, code: `<style>
  @page { size: 60mm 90mm; margin: 0; }
  body { margin: 0; }
  .tag { width: 60mm; height: 89.8mm; box-sizing: border-box; padding: 18mm 6mm 6mm; text-align: center; background: #b3156b; color: white; font-family: Georgia, serif; clip-path: polygon(30% 0, 70% 0, 100% 14%, 100% 100%, 0 100%, 0 14%); print-color-adjust: exact; -webkit-print-color-adjust: exact; }
</style>
<div class="tag"><h2>For Tara</h2><p>with love</p></div>` },
    { how: { en: '`clip-path` cuts the two upper corners. The points are given in percent: left to right, top to bottom.', hi: '`clip-path` upar ke do kone kaatta hai. Points percent mein: left se right, upar se neeche.' } },
    { exercise: { task: { en: 'An envelope: paper 220mm × 110mm, no margin. The address `.to` stands 110mm from the left and 55mm from the top (`position: absolute`).', hi: 'Lifafa: kaagaz 220mm × 110mm, margin 0. Address `.to` left se 110mm, upar se 55mm (`position: absolute`).' }, starter: `<style>

</style>
<address class="to">Mrs. Das<br>Lake Road 4<br>Siliguri 734001</address>`, test: 'return same("\\u003cstyle>\\n  @page { size: 220mm 110mm; margin: 0; }\\n  .to { position: absolute; left: 110mm; top: 55mm; }\\n\\u003c/style>\\n\\u003caddress class=\\"to\\">Mrs. Das\\u003cbr>Lake Road 4\\u003cbr>Siliguri 734001\\u003c/address>");', solution: `<style>
  @page { size: 220mm 110mm; margin: 0; }
  .to { position: absolute; left: 110mm; top: 55mm; }
</style>
<address class="to">Mrs. Das<br>Lake Road 4<br>Siliguri 734001</address>` } },
    { exercise: { task: { en: 'A bookmark: 50mm × 180mm, gradient from `#134e5e` to `#71b280`, text `white`, 6mm of padding, `border-box`, colours kept (`.bm`).', hi: 'Bookmark: 50mm × 180mm, gradient `#134e5e` se `#71b280`, text `white`, padding 6mm, `border-box`, rang rakhe (`.bm`).' }, starter: `<style>

</style>
<div class="bm">Page by page</div>`, test: 'return same("\\u003cstyle>\\n  .bm { width: 50mm; height: 180mm; box-sizing: border-box; padding: 6mm; color: white; background: linear-gradient(#134e5e, #71b280); print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"bm\\">Page by page\\u003c/div>");', solution: `<style>
  .bm { width: 50mm; height: 180mm; box-sizing: border-box; padding: 6mm; color: white; background: linear-gradient(#134e5e, #71b280); print-color-adjust: exact; }
</style>
<div class="bm">Page by page</div>` } },
    { exercise: { task: { en: 'A menu card to fold: A5 landscape, no margin, `.m` is a grid of two equal columns, 209.8mm wide and 147.8mm high.', hi: 'Fold wala menu card: A5 landscape, margin 0, `.m` do barabar columns ka grid, 209.8mm × 147.8mm.' }, starter: `<style>

</style>
<div class="m"><div>Starters</div><div>Sweets</div></div>`, test: `return ck(["tidy",["src:/@page\\\\s*\\\\{[^}]*A5\\\\s+landscape/i","@page needs size: A5 landscape.","@page mein size: A5 landscape."],"rule:.m{display:grid; width:209.8mm; height:147.8mm}",["js:(() => { const c = getComputedStyle($('.m')).gridTemplateColumns.split(' ').map(parseFloat); return c.length === 2 && Math.abs(c[0] - c[1]) \\u003c 1; })()","Two equal columns, please.","Do barabar columns."]]);`, solution: `<style>
  @page { size: A5 landscape; margin: 0; }
  .m { display: grid; grid-template-columns: 1fr 1fr; width: 209.8mm; height: 147.8mm; }
</style>
<div class="m"><div>Starters</div><div>Sweets</div></div>` } },
    { exercise: { task: { en: 'An application letter: A4 with the margins 25mm (top and bottom) and 20mm (sides). `body` 12pt, line height 1.6, `Georgia, serif`. `.date` stands on the right.', hi: 'Application letter: A4, margin 25mm (upar-neeche) aur 20mm (side). `body` 12pt, line height 1.6, `Georgia, serif`. `.date` right mein.' }, starter: `<style>

</style>
<p class="date">4 March 2027</p>
<p>Dear Sir or Madam,</p>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 25mm 20mm; }\\n  body { font: 12pt/1.6 Georgia, serif; }\\n  .date { text-align: right; }\\n\\u003c/style>\\n\\u003cp class=\\"date\\">4 March 2027\\u003c/p>\\n\\u003cp>Dear Sir or Madam,\\u003c/p>");', solution: `<style>
  @page { size: A4; margin: 25mm 20mm; }
  body { font: 12pt/1.6 Georgia, serif; }
  .date { text-align: right; }
</style>
<p class="date">4 March 2027</p>
<p>Dear Sir or Madam,</p>` } },
    { exercise: { task: { en: 'A bus pass: `.pass` 86mm × 54mm, round corners 3mm, border `0.3mm solid #333`, a coloured line on top `border-top: 8mm solid #d84315`.', hi: 'Bus pass: `.pass` 86mm × 54mm, kone 3mm, border `0.3mm solid #333`, upar rangeen `border-top: 8mm solid #d84315`.' }, starter: `<style>
  * { box-sizing: border-box; }

</style>
<div class="pass">Monthly pass, March</div>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  .pass { width: 86mm; height: 54mm; border-radius: 3mm; border: 0.3mm solid #333; border-top: 8mm solid #d84315; }\\n\\u003c/style>\\n\\u003cdiv class=\\"pass\\">Monthly pass, March\\u003c/div>");', solution: `<style>
  * { box-sizing: border-box; }
  .pass { width: 86mm; height: 54mm; border-radius: 3mm; border: 0.3mm solid #333; border-top: 8mm solid #d84315; }
</style>
<div class="pass">Monthly pass, March</div>` } },
    { exercise: { task: { en: 'A sticker sheet for jars: circles of 50mm (`.jar`) in three columns with 8mm gap (`.sheet`), a border `0.5mm solid #6d4c41`, text in the middle by grid.', hi: 'Jar stickers: 50mm ke gole (`.jar`), teen columns, 8mm gap (`.sheet`), border `0.5mm solid #6d4c41`, text grid se beech.' }, starter: `<style>

</style>
<div class="sheet"><div class="jar">Pickle</div><div class="jar">Honey</div><div class="jar">Jam</div></div>`, test: 'return same("\\u003cstyle>\\n  .sheet { display: grid; grid-template-columns: repeat(3, 50mm); gap: 8mm; }\\n  .jar { width: 50mm; height: 50mm; border-radius: 50%; border: 0.5mm solid #6d4c41; display: grid; place-items: center; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\u003cdiv class=\\"jar\\">Pickle\\u003c/div>\\u003cdiv class=\\"jar\\">Honey\\u003c/div>\\u003cdiv class=\\"jar\\">Jam\\u003c/div>\\u003c/div>");', solution: `<style>
  .sheet { display: grid; grid-template-columns: repeat(3, 50mm); gap: 8mm; }
  .jar { width: 50mm; height: 50mm; border-radius: 50%; border: 0.5mm solid #6d4c41; display: grid; place-items: center; }
</style>
<div class="sheet"><div class="jar">Pickle</div><div class="jar">Honey</div><div class="jar">Jam</div></div>` } },
    { exercise: { task: { en: 'A `No parking` sign for the gate: A4 landscape, `.sign` `#c62828` with `white` letters of 90pt, centred by grid, 200mm high, colours kept.', hi: 'Gate ka `No parking` board: A4 landscape, `.sign` `#c62828` par `white` 90pt akshar, grid se beech, 200mm lamba, rang rakhe.' }, starter: `<style>

</style>
<div class="sign">No parking</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4 landscape; }\\n  .sign { background: #c62828; color: white; font-size: 90pt; display: grid; place-items: center; height: 200mm; print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sign\\">No parking\\u003c/div>");', solution: `<style>
  @page { size: A4 landscape; }
  .sign { background: #c62828; color: white; font-size: 90pt; display: grid; place-items: center; height: 200mm; print-color-adjust: exact; }
</style>
<div class="sign">No parking</div>` } },
    { exercise: { task: { en: 'A weekly planner: seven columns with a gap of 2mm (`.week`), each `div` at least 150mm high with a border `1px solid #999`, on A4 landscape.', hi: 'Weekly planner: saat columns, 2mm gap (`.week`), har `div` kam se kam 150mm, border `1px solid #999`, A4 landscape.' }, starter: `<style>

</style>
<div class="week"><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div><div>Sun</div></div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4 landscape; }\\n  .week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2mm; }\\n  .week div { min-height: 150mm; border: 1px solid #999; }\\n\\u003c/style>\\n\\u003cdiv class=\\"week\\">\\u003cdiv>Mon\\u003c/div>\\u003cdiv>Tue\\u003c/div>\\u003cdiv>Wed\\u003c/div>\\u003cdiv>Thu\\u003c/div>\\u003cdiv>Fri\\u003c/div>\\u003cdiv>Sat\\u003c/div>\\u003cdiv>Sun\\u003c/div>\\u003c/div>");', solution: `<style>
  @page { size: A4 landscape; }
  .week { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2mm; }
  .week div { min-height: 150mm; border: 1px solid #999; }
</style>
<div class="week"><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div><div>Sun</div></div>` } },
    { exercise: { task: { en: 'An attendance sheet by script: 30 rows with the numbers 1 to 30 in the first cell and two empty cells for name and sign, in the `tbody` `t`.', hi: 'Script se attendance sheet: `tbody` `t` mein 30 rows, pehle cell mein 1 se 30, naam aur sign ke do khaali cells.' }, starter: '<table><thead><tr><th>No.</th><th>Name</th><th>Sign</th></tr></thead><tbody id="t"></tbody></table>', test: `return ck([["js:$$('#t tr').length === 30 && $$('#t tr').every((r, i) => r.cells.length === 3 && r.cells[0].textContent.trim() === String(i + 1) && !r.cells[1].textContent.trim())","30 rows: number, empty, empty.","30 rows: number, khaali, khaali."],["src:/\\u003cscript/","Use a script.","Script use karo."]]);`, solution: `<table><thead><tr><th>No.</th><th>Name</th><th>Sign</th></tr></thead><tbody id="t"></tbody></table>
<script>
  let html = '';
  for (let i = 1; i <= 30; i++) html += \`<tr><td>\${i}</td><td></td><td></td></tr>\`;
  t.innerHTML = html;
</script>` } },
    { exercise: { task: { en: 'Raffle tickets: 12 `div.t` with the numbers `No. 101` to `No. 112` in `all`, by script.', hi: 'Raffle tickets: script se `all` mein 12 `div.t`, `No. 101` se `No. 112`.' }, starter: '<div id="all"></div>', test: `return ck([["js:$$('#all .t').map((d) => d.textContent.trim()).join() === Array.from({ length: 12 }, (_, i) => 'No. ' + (101 + i)).join()","Twelve tickets: No. 101 to No. 112.","Baarah tickets: No. 101 se No. 112."]]);`, solution: `<div id="all"></div>
<script>
  for (let i = 101; i <= 112; i++) {
    const d = document.createElement('div');
    d.className = 't';
    d.textContent = 'No. ' + i;
    all.append(d);
  }
</script>` } },
    { exercise: { task: { en: 'A thank-you card: `.card` 148mm × 105mm (A6 on its side), a photo as background (`photos/sea.jpg`, centre, cover), the text at the bottom by flex (`align-items: flex-end`), `white`, 10mm of padding, colours kept.', hi: 'Thank-you card: `.card` 148mm × 105mm, background photo (`photos/sea.jpg`, centre, cover), text flex se neeche (`align-items: flex-end`), `white`, padding 10mm, rang rakhe.' }, starter: `<style>
  * { box-sizing: border-box; }

</style>
<div class="card">Thank you!</div>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  .card { width: 148mm; height: 105mm; background: url(photos/sea.jpg) center / cover; display: flex; align-items: flex-end; color: white; padding: 10mm; print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"card\\">Thank you!\\u003c/div>");', solution: `<style>
  * { box-sizing: border-box; }
  .card { width: 148mm; height: 105mm; background: url(photos/sea.jpg) center / cover; display: flex; align-items: flex-end; color: white; padding: 10mm; print-color-adjust: exact; }
</style>
<div class="card">Thank you!</div>` } },
    { exercise: { task: { en: 'A two-sided flash card: every `.side` is one page of 100mm × 70mm (`@page` without margin), centred, 30pt.', hi: 'Do side ka flash card: har `.side` 100mm × 70mm ka page (`@page` margin 0), beech mein, 30pt.' }, starter: `<style>

</style>
<div class="side">H2O</div>
<div class="side">Water</div>`, test: `return ck(["tidy",["src:/@page\\\\s*\\\\{[^}]*100mm\\\\s+70mm/i","@page needs size: 100mm 70mm.","@page mein size: 100mm 70mm."],"rule:.side{break-after:page; font-size:30pt}",["js:(() => { const s = $('.side').getBoundingClientRect(), r = document.createRange(); r.selectNodeContents($('.side')); const t = r.getBoundingClientRect(); return Math.abs((t.left + t.right) / 2 - (s.left + s.right) / 2) \\u003c 3 && Math.abs((t.top + t.bottom) / 2 - (s.top + s.bottom) / 2) \\u003c 6 && s.height > 250; })()","The text should stand in the middle of a side about 70mm high.","Text lagbhag 70mm lambi side ke beech ho."]]);`, solution: `<style>
  @page { size: 100mm 70mm; margin: 0; }
  .side { height: 69.8mm; break-after: page; display: grid; place-items: center; font-size: 30pt; }
</style>
<div class="side">H2O</div>
<div class="side">Water</div>` } },
  ],
};
