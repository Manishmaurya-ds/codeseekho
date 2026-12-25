export default {
  id: 'pdf-cards',
  title: { en: 'Project: ID cards, business cards and mark sheets', hi: 'Project: ID card, business card aur marksheet' },
  blocks: [
    { en: 'Many small cards on one A4 sheet: ID cards, visiting cards, price tags. You print the sheet and cut it. The trick is a grid with exact sizes.', hi: 'Ek A4 par kai chhote cards: ID card, visiting card, price tag. Sheet print karo aur kaato. Trick: exact size ka grid.' },
    { title: { en: 'An ID card and its back', hi: 'ID card aur uska peeche' }, code: `<style>
  @page { size: A4; margin: 15mm; }
  * { box-sizing: border-box; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  .id { width: 54mm; height: 86mm; border-radius: 4mm; overflow: hidden; background: white; border: 0.2mm solid #ccc; text-align: center; font: 9pt system-ui, sans-serif; position: relative; }
  .id .top { height: 26mm; background: linear-gradient(135deg, #312e81, #7c3aed); color: white; padding-top: 5mm; font-weight: 700; }
  .id img { width: 26mm; height: 26mm; border-radius: 50%; border: 1mm solid white; margin-top: -12mm; }
  .id h2 { margin: 2mm 0 0; font-size: 13pt; }
  .id p { margin: 1mm 0; }
  .code { font: 700 16pt/1 monospace; letter-spacing: 0.5mm; position: absolute; bottom: 5mm; left: 0; right: 0; }
</style>
<div class="id">
  <div class="top">Sunrise School</div>
  <img src="pics/asha.svg" alt="Portrait of Asha">
  <h2>Asha Verma</h2>
  <p>Class 9 B, Roll 14</p>
  <p>Blood group O+</p>
  <div class="code">SS-0914</div>
</div>` },
    { how: { en: `1. 54 × 86 mm is the size of a bank card.
2. \`margin-top: -12mm\` pulls the photo up over the coloured part.
3. \`position: absolute\` with \`bottom\` keeps the number at the bottom, however long the text is.`, hi: `1. 54 × 86 mm bank card ka size hai.
2. \`margin-top: -12mm\` photo ko upar rangeen hisse par kheenchta hai.
3. \`bottom\` wala \`position: absolute\` number ko neeche rakhta hai, text kitna bhi lamba ho.` } },
    { title: { en: 'Ten business cards on one sheet, made from one', hi: 'Ek sheet par das business card, ek se bane' }, code: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; padding: 10mm 15mm; display: grid; grid-template-columns: repeat(2, 90mm); grid-auto-rows: 55mm; background: white; }
  .card { border: 0.2mm dashed #bbb; padding: 8mm; background: #101418; color: #eee; font: 9pt/1.5 Georgia, serif; }
  .card h2 { margin: 0; font-size: 16pt; font-weight: 400; color: #d8b26a; }
  @media screen { .sheet { zoom: 0.43; } }
</style>
<div class="sheet" id="all">
  <div class="card"><h2>Nisha Rao</h2><p>Architect</p><p>98450 00000<br>nisha@example.com</p></div>
</div>
<script>
  const one = all.innerHTML;
  all.innerHTML = one.repeat(10);
</script>` },
    { how: { en: `1. Two columns of 90mm and rows of 55mm: ten cards fit on A4.
2. You write only one card. \`repeat(10)\` makes ten of it.
3. The dashed line shows where to cut.`, hi: `1. 90mm ke do columns aur 55mm ki rows: A4 par das cards.
2. Sirf ek card likho. \`repeat(10)\` das banata hai.
3. Dashed line batati hai kahan kaatna hai.` } },
    { quiz: [{ q: { en: '? Why write the card sizes in `mm`?', hi: 'Card size `mm` mein kyun?' }, options: [{ en: 'It looks better on phones', hi: 'Phone par achha lagta hai' }, { en: 'The card has this size on real paper', hi: 'Asli kaagaz par card itna hi hota hai' }, { en: 'Pixels are not allowed', hi: 'Pixel mana hai' }, { en: 'It is shorter', hi: 'Chhota hai' }], answer: 1, why: { en: 'Print with the scale 100%, otherwise the browser makes it smaller.', hi: '100% scale par print karo, warna browser chhota kar deta hai.' } }] },
    { exercise: { task: { en: 'Give `.card` the size of a visiting card: 90mm × 55mm, 6mm of padding with `border-box`, a dashed cutting line `0.2mm dashed gray`.', hi: '`.card` ko visiting card size do: 90mm × 55mm, `border-box` ke saath 6mm padding, kaatne ki line `0.2mm dashed gray`.' }, starter: `<style>

</style>
<div class="card">Omar Tailors</div>`, test: 'return same("\\u003cstyle>\\n  .card { width: 90mm; height: 55mm; padding: 6mm; box-sizing: border-box; border: 0.2mm dashed gray; }\\n\\u003c/style>\\n\\u003cdiv class=\\"card\\">Omar Tailors\\u003c/div>");', solution: `<style>
  .card { width: 90mm; height: 55mm; padding: 6mm; box-sizing: border-box; border: 0.2mm dashed gray; }
</style>
<div class="card">Omar Tailors</div>` } },
    { exercise: { task: { en: 'Place price tags in three columns of 60mm with rows of 30mm and a gap of 3mm.', hi: 'Price tags ko 60mm ke teen columns, 30mm ki rows, 3mm gap mein rakho.' }, starter: `<style>
  .tags div { border: 1px solid #aaa; }
</style>
<div class="tags"><div>₹99</div><div>₹149</div><div>₹199</div><div>₹249</div></div>`, test: 'return same("\\u003cstyle>\\n  .tags div { border: 1px solid #aaa; }\\n  .tags { display: grid; grid-template-columns: repeat(3, 60mm); grid-auto-rows: 30mm; gap: 3mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"tags\\">\\u003cdiv>₹99\\u003c/div>\\u003cdiv>₹149\\u003c/div>\\u003cdiv>₹199\\u003c/div>\\u003cdiv>₹249\\u003c/div>\\u003c/div>");', solution: `<style>
  .tags div { border: 1px solid #aaa; }
  .tags { display: grid; grid-template-columns: repeat(3, 60mm); grid-auto-rows: 30mm; gap: 3mm; }
</style>
<div class="tags"><div>₹99</div><div>₹149</div><div>₹199</div><div>₹249</div></div>` } },
    { exercise: { task: { en: 'Fill the sheet with 8 copies of the card, by script.', hi: 'Script se sheet ko card ki 8 copies se bharo.' }, starter: `<div id="sheet"><div class="card">Free tea</div></div>
<script>

</script>`, test: `return ck([["js:$$('#sheet .card').length === 8 && $$('.card').every((c) => c.textContent === 'Free tea')","There should be 8 cards with the text Free tea.","Free tea text wale 8 cards hone chahiye."]]);`, solution: `<div id="sheet"><div class="card">Free tea</div></div>
<script>
  sheet.innerHTML = sheet.innerHTML.repeat(8);
</script>` } },
    { exercise: { task: { en: 'The photo should overlap the coloured top: `.id img` gets `margin-top: -40px`, a circle of 80 pixels, and a white border of 4 pixels.', hi: 'Photo rangeen upar wale hisse par chadhe: `.id img` ko `margin-top: -40px`, 80 pixel ka gola, 4 pixel safed border.' }, starter: `<style>
  .id { width: 220px; text-align: center; border: 1px solid #ccc; }
  .top { height: 80px; background: teal; }
</style>
<div class="id"><div class="top"></div><img src="pics/ravi.svg" alt="Ravi"><p>Ravi, Class 7</p></div>`, test: 'return same("\\u003cstyle>\\n  .id { width: 220px; text-align: center; border: 1px solid #ccc; }\\n  .top { height: 80px; background: teal; }\\n  .id img { margin-top: -40px; width: 80px; height: 80px; border-radius: 50%; border: 4px solid white; }\\n\\u003c/style>\\n\\u003cdiv class=\\"id\\">\\u003cdiv class=\\"top\\">\\u003c/div>\\u003cimg src=\\"pics/ravi.svg\\" alt=\\"Ravi\\">\\u003cp>Ravi, Class 7\\u003c/p>\\u003c/div>");', solution: `<style>
  .id { width: 220px; text-align: center; border: 1px solid #ccc; }
  .top { height: 80px; background: teal; }
  .id img { margin-top: -40px; width: 80px; height: 80px; border-radius: 50%; border: 4px solid white; }
</style>
<div class="id"><div class="top"></div><img src="pics/ravi.svg" alt="Ravi"><p>Ravi, Class 7</p></div>` } },
    { exercise: { task: { en: 'Write a mark sheet as PDF: `@page` A4, colours kept, `h1` with the school, a table with `caption`, `thead`, at least five rows in `tbody`, `tfoot` with a `colspan`, zebra rows in the CSS (`:nth-child(even)`), and a place `.sign` for the signature.', hi: 'Marksheet PDF: `@page` A4, rang rakhe, `h1` mein school, table mein `caption`, `thead`, `tbody` mein kam se kam paanch rows, `colspan` wala `tfoot`, CSS mein zebra rows (`:nth-child(even)`), signature ki jagah `.sign`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck([["src:/@page\\\\s*\\\\{[^}]*A4/i","@page needs size: A4.","@page mein size: A4 chahiye."],["src:/print-color-adjust\\\\s*:\\\\s*exact/","Keep the colours: print-color-adjust: exact","Rang rakho: print-color-adjust: exact"],"h1","table caption","thead th*3+","tbody tr*5+","tfoot [colspan]",["src:/nth-child\\\\(\\\\s*(even|2n)\\\\s*\\\\)/","Colour every second row.","Har doosri row rango."],".sign"]);', solution: `<style>
  @page { size: A4; margin: 18mm; }
  * { print-color-adjust: exact; }
  body { font-family: Georgia, serif; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #1d5fa8; padding: 3mm; }
  tbody tr:nth-child(even) { background: #eaf2fb; }
  .sign { margin-top: 25mm; text-align: right; }
</style>
<h1>Hill View School</h1>
<table>
  <caption>Half-yearly exam, Tara Bose, Class 8</caption>
  <thead><tr><th>Subject</th><th>Max</th><th>Marks</th></tr></thead>
  <tbody>
    <tr><td>Bengali</td><td>50</td><td>41</td></tr>
    <tr><td>English</td><td>50</td><td>38</td></tr>
    <tr><td>Maths</td><td>50</td><td>45</td></tr>
    <tr><td>Science</td><td>50</td><td>43</td></tr>
    <tr><td>History</td><td>50</td><td>36</td></tr>
  </tbody>
  <tfoot><tr><th colspan="2">Total</th><td>203</td></tr></tfoot>
</table>
<p class="sign">Class teacher</p>` } },
  ],
};
