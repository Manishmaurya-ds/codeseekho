export default {
  id: 'tables',
  title: { en: 'Tables', hi: 'Tables' },
  blocks: [
    { en: `A table shows data in rows and columns: a timetable, prices, marks.

- \`<table>\` the whole table
- \`<tr>\` one row (table row)
- \`<th>\` a heading cell (bold)
- \`<td>\` a data cell (table data)

You always write row by row, and inside a row from left to right. Every row needs the same number of cells.`, hi: `Table rows aur columns mein data dikhata hai: timetable, daam, marks.

- \`<table>\` poori table
- \`<tr>\` ek row (table row)
- \`<th>\` heading cell (bold)
- \`<td>\` data cell (table data)

Hamesha row by row likhte hain, aur row mein left se right. Har row mein barabar cells chahiye.` },
    { title: { en: 'A price table', hi: 'Daam ki table' }, code: `<table>
  <tr>
    <th>Dish</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Poha</td>
    <td>₹40</td>
  </tr>
  <tr>
    <td>Upma</td>
    <td>₹45</td>
  </tr>
</table>` },
    { how: { en: `1. The first \`<tr>\` holds two \`<th>\`: the column names.
2. Each further \`<tr>\` is one dish with two \`<td>\`.
3. Without CSS a table has no lines. They come next.`, hi: `1. Pehle \`<tr>\` mein do \`<th>\`: columns ke naam.
2. Har agla \`<tr>\` do \`<td>\` wali ek dish hai.
3. CSS ke bina table mein lines nahi hoti. Woh ab aayengi.` } },
    { title: { en: 'Borders, space and stripes', hi: 'Border, jagah aur pattiyan' }, code: `<style>
  table { border-collapse: collapse; width: 100%; }
  th, td { border: 1px solid #c9c3b8; padding: 10px 14px; text-align: left; }
  th { background: #1c1917; color: white; }
  tr:nth-child(even) { background: #f4f0e8; }
  td:last-child { text-align: right; }
</style>
<table>
  <tr><th>Train</th><th>Time</th></tr>
  <tr><td>Delhi</td><td>06:15</td></tr>
  <tr><td>Agra</td><td>08:40</td></tr>
  <tr><td>Jaipur</td><td>11:05</td></tr>
</table>` },
    { how: { en: `1. \`border-collapse: collapse\` melts the double lines between cells into one.
2. \`padding\` in the cells is what makes a table easy to read.
3. \`tr:nth-child(even)\` colours every second row.
4. \`td:last-child\` puts the last column on the right, good for numbers.`, hi: `1. \`border-collapse: collapse\` cells ke beech ki double lines ko ek karta hai.
2. Cells ki \`padding\` se table padhna aasaan hota hai.
3. \`tr:nth-child(even)\` har doosri row rangta hai.
4. \`td:last-child\` aakhri column ko right karta hai, numbers ke liye achha.` } },
    { warn: { en: 'Tables are for data. In the 1990s people built whole page layouts with tables. Today that is wrong: use flexbox and grid. (One exception is HTML mails, see the lesson about them.)', hi: 'Tables data ke liye hain. 1990s mein log poora layout table se banate the. Aaj ye galat hai: flexbox aur grid use karo. (Ek exception HTML mail hai, uska lesson dekho.)' } },
    { quiz: [{ q: { en: '? What does `<tr>` hold?', hi: '`<tr>` mein kya hota hai?' }, options: [{ en: 'A column', hi: 'Ek column' }, { en: 'A row', hi: 'Ek row' }, { en: 'A heading', hi: 'Ek heading' }, { en: 'A cell', hi: 'Ek cell' }], answer: 1, why: { en: 'table row. HTML has no element for a column of data.', hi: 'table row. Data column ka HTML mein element nahi hai.' } }, { q: { en: '? Which element is a heading cell?', hi: 'Heading cell kaunsa hai?' }, options: ['`<td>`', '`<h1>`', '`<th>`', '`<tr>`'], answer: 2, why: { en: 'table heading.', hi: 'table heading.' } }, { q: { en: '? What does `border-collapse: collapse` do?', hi: '`border-collapse: collapse` kya karta hai?' }, options: [{ en: 'Hides the table', hi: 'Table chhupata hai' }, { en: 'Turns double lines into single ones', hi: 'Double lines ko ek banata hai' }, { en: 'Joins cells', hi: 'Cells jodta hai' }, { en: 'Removes all lines', hi: 'Saari lines hatata hai' }], answer: 1, why: { en: 'Without it every cell has its own border with a gap.', hi: 'Iske bina har cell ka apna border aur beech mein jagah hoti hai.' } }] },
    { exercise: { task: { en: 'Write a table with one row of headings `Name`, `Age` and one row `Tina`, `12`.', hi: 'Table likho: heading row `Name`, `Age` aur ek row `Tina`, `12`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>Name\\u003c/th>\\u003cth>Age\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Tina\\u003c/td>\\u003ctd>12\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>Name</th><th>Age</th></tr>
  <tr><td>Tina</td><td>12</td></tr>
</table>` } },
    { exercise: { task: { en: 'Add a third row to the table: `Banana`, `₹60`.', hi: 'Table mein teesri row jodo: `Banana`, `₹60`.' }, starter: `<table>
  <tr><th>Fruit</th><th>Per dozen</th></tr>
  <tr><td>Orange</td><td>₹90</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>Fruit\\u003c/th>\\u003cth>Per dozen\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Orange\\u003c/td>\\u003ctd>₹90\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Banana\\u003c/td>\\u003ctd>₹60\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>Fruit</th><th>Per dozen</th></tr>
  <tr><td>Orange</td><td>₹90</td></tr>
  <tr><td>Banana</td><td>₹60</td></tr>
</table>` } },
    { exercise: { task: { en: 'Add a third column `City` with the values `Surat` and `Kota`.', hi: 'Teesra column `City` jodo, values `Surat` aur `Kota`.' }, starter: `<table>
  <tr><th>Name</th><th>Class</th></tr>
  <tr><td>Rohan</td><td>9</td></tr>
  <tr><td>Simran</td><td>10</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>Name\\u003c/th>\\u003cth>Class\\u003c/th>\\u003cth>City\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Rohan\\u003c/td>\\u003ctd>9\\u003c/td>\\u003ctd>Surat\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Simran\\u003c/td>\\u003ctd>10\\u003c/td>\\u003ctd>Kota\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>Name</th><th>Class</th><th>City</th></tr>
  <tr><td>Rohan</td><td>9</td><td>Surat</td></tr>
  <tr><td>Simran</td><td>10</td><td>Kota</td></tr>
</table>` } },
    { exercise: { task: { en: 'The first row uses the wrong cells. Make headings of them.', hi: 'Pehli row mein galat cells hain. Unhe headings banao.' }, starter: `<table>
  <tr><td>Planet</td><td>Moons</td></tr>
  <tr><td>Earth</td><td>1</td></tr>
  <tr><td>Mars</td><td>2</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>Planet\\u003c/th>\\u003cth>Moons\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Earth\\u003c/td>\\u003ctd>1\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Mars\\u003c/td>\\u003ctd>2\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>Planet</th><th>Moons</th></tr>
  <tr><td>Earth</td><td>1</td></tr>
  <tr><td>Mars</td><td>2</td></tr>
</table>` } },
    { exercise: { task: { en: 'The cells of each fruit stand below each other instead of in one row. Repair the rows.', hi: 'Har fruit ke cells ek row ki jagah neeche-neeche hain. Rows theek karo.' }, starter: `<table>
  <tr><td>Apple</td></tr>
  <tr><td>Red</td></tr>
  <tr><td>Kiwi</td></tr>
  <tr><td>Green</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003ctd>Apple\\u003c/td>\\u003ctd>Red\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Kiwi\\u003c/td>\\u003ctd>Green\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><td>Apple</td><td>Red</td></tr>
  <tr><td>Kiwi</td><td>Green</td></tr>
</table>` } },
    { exercise: { task: { en: 'Give `th` and `td` a border `1px solid gray` and 8 pixels of padding, and melt the lines of the table together.', hi: '`th` aur `td` ko border `1px solid gray` aur 8 pixel padding do, aur table ki lines ek karo.' }, starter: `<style>

</style>
<table>
  <tr><th>Day</th><th>Rain</th></tr>
  <tr><td>Mon</td><td>12 mm</td></tr>
</table>`, test: 'return same("\\u003cstyle>\\n  table { border-collapse: collapse; }\\n  th, td { border: 1px solid gray; padding: 8px; }\\n\\u003c/style>\\n\\u003ctable>\\n  \\u003ctr>\\u003cth>Day\\u003c/th>\\u003cth>Rain\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Mon\\u003c/td>\\u003ctd>12 mm\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid gray; padding: 8px; }
</style>
<table>
  <tr><th>Day</th><th>Rain</th></tr>
  <tr><td>Mon</td><td>12 mm</td></tr>
</table>` } },
    { exercise: { task: { en: 'Colour every second row (`tr:nth-child(even)`) in `#eef4ff`.', hi: 'Har doosri row (`tr:nth-child(even)`) ko `#eef4ff` rang do.' }, starter: `<style>
  table { width: 100%; }
</style>
<table>
  <tr><th>Player</th><th>Runs</th></tr>
  <tr><td>Kohli</td><td>82</td></tr>
  <tr><td>Gill</td><td>45</td></tr>
  <tr><td>Pant</td><td>61</td></tr>
</table>`, test: 'return same("\\u003cstyle>\\n  table { width: 100%; }\\n  tr:nth-child(even) { background: #eef4ff; }\\n\\u003c/style>\\n\\u003ctable>\\n  \\u003ctr>\\u003cth>Player\\u003c/th>\\u003cth>Runs\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Kohli\\u003c/td>\\u003ctd>82\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Gill\\u003c/td>\\u003ctd>45\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Pant\\u003c/td>\\u003ctd>61\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<style>
  table { width: 100%; }
  tr:nth-child(even) { background: #eef4ff; }
</style>
<table>
  <tr><th>Player</th><th>Runs</th></tr>
  <tr><td>Kohli</td><td>82</td></tr>
  <tr><td>Gill</td><td>45</td></tr>
  <tr><td>Pant</td><td>61</td></tr>
</table>` } },
    { exercise: { task: { en: 'Put the numbers of the last column on the right (`td:last-child`), and highlight a row on hover in `gold` (`tr:hover`).', hi: 'Aakhri column ke numbers right karo (`td:last-child`), aur hover par row `gold` ho (`tr:hover`).' }, starter: `<style>
  table { width: 100%; }
</style>
<table>
  <tr><td>Rent</td><td>9000</td></tr>
  <tr><td>Food</td><td>4500</td></tr>
</table>`, test: 'return same("\\u003cstyle>\\n  table { width: 100%; }\\n  td:last-child { text-align: right; }\\n  tr:hover { background: gold; }\\n\\u003c/style>\\n\\u003ctable>\\n  \\u003ctr>\\u003ctd>Rent\\u003c/td>\\u003ctd>9000\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Food\\u003c/td>\\u003ctd>4500\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<style>
  table { width: 100%; }
  td:last-child { text-align: right; }
  tr:hover { background: gold; }
</style>
<table>
  <tr><td>Rent</td><td>9000</td></tr>
  <tr><td>Food</td><td>4500</td></tr>
</table>` } },
    { exercise: { task: { en: 'Write the 3 times table up to 3: headings `Sum` and `Result`, rows `3 × 1` `3`, `3 × 2` `6`, `3 × 3` `9`.', hi: '3 ka pahada 3 tak likho: headings `Sum` aur `Result`, rows `3 × 1` `3`, `3 × 2` `6`, `3 × 3` `9`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>Sum\\u003c/th>\\u003cth>Result\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>3 × 1\\u003c/td>\\u003ctd>3\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>3 × 2\\u003c/td>\\u003ctd>6\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>3 × 3\\u003c/td>\\u003ctd>9\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>Sum</th><th>Result</th></tr>
  <tr><td>3 × 1</td><td>3</td></tr>
  <tr><td>3 × 2</td><td>6</td></tr>
  <tr><td>3 × 3</td><td>9</td></tr>
</table>` } },
    { exercise: { task: { en: 'A wide table on a small phone needs a box that scrolls: put the table into a `div` with `style="overflow-x: auto"`.', hi: 'Chhote phone par chaudi table ko scroll box chahiye: table ko `style="overflow-x: auto"` wale `div` mein daalo.' }, starter: `<table>
  <tr><td>January</td><td>February</td><td>March</td><td>April</td><td>May</td><td>June</td></tr>
</table>`, test: 'return same("\\u003cdiv style=\\"overflow-x: auto\\">\\n  \\u003ctable>\\n    \\u003ctr>\\u003ctd>January\\u003c/td>\\u003ctd>February\\u003c/td>\\u003ctd>March\\u003c/td>\\u003ctd>April\\u003c/td>\\u003ctd>May\\u003c/td>\\u003ctd>June\\u003c/td>\\u003c/tr>\\n  \\u003c/table>\\n\\u003c/div>");', solution: `<div style="overflow-x: auto">
  <table>
    <tr><td>January</td><td>February</td><td>March</td><td>April</td><td>May</td><td>June</td></tr>
  </table>
</div>` } },
  ],
};
