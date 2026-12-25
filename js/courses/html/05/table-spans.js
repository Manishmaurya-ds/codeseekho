export default {
  id: 'table-spans',
  title: { en: 'Joining cells: colspan and rowspan', hi: 'Cells jodna: colspan aur rowspan' },
  blocks: [
    { en: `- \`colspan="2"\`: the cell is two columns wide.
- \`rowspan="2"\`: the cell is two rows high.

The trick: a joined cell takes the place of others, so you must **leave those out**. Count every row: the widths of all cells, plus the cells reaching in from above, must give the same total.`, hi: `- \`colspan="2"\`: cell do column chauda.
- \`rowspan="2"\`: cell do row lamba.

Trick: juda hua cell doosron ki jagah leta hai, isliye unhe **mat likho**. Har row gino: saare cells ki chaudai aur upar se aane wale cells milkar total barabar hona chahiye.` },
    { title: { en: 'A timetable with a break', hi: 'Break wala timetable' }, code: `<style>
  table { border-collapse: collapse; width: 100%; text-align: center; }
  th, td { border: 1px solid #999; padding: 10px; }
  .break { background: #ffe8b8; }
</style>
<table>
  <tr><th>Day</th><th>9:00</th><th>10:00</th></tr>
  <tr><th>Mon</th><td colspan="2">Science lab</td></tr>
  <tr><th>Tue</th><td>Maths</td><td rowspan="2">Sports</td></tr>
  <tr><th>Wed</th><td>Hindi</td></tr>
  <tr><td class="break" colspan="3">Holiday from Thursday</td></tr>
</table>` },
    { how: { en: `1. The table has 3 columns.
2. Monday: 1 heading + 1 cell of width 2 = 3.
3. Tuesday: 1 + 1 + 1 = 3, and \`Sports\` reaches one row down.
4. Wednesday: only 2 cells, because \`Sports\` already fills the third place.
5. The last row is one cell of width 3.`, hi: `1. Table mein 3 columns hain.
2. Monday: 1 heading + width 2 ka 1 cell = 3.
3. Tuesday: 1 + 1 + 1 = 3, aur \`Sports\` ek row neeche tak jaata hai.
4. Wednesday: sirf 2 cells, kyunki teesri jagah \`Sports\` ne bhar di.
5. Aakhri row width 3 ka ek cell hai.` } },
    { quiz: [{ q: { en: '? A table has 4 columns. A row starts with `<td colspan="3">`. How many more cells of width 1?', hi: 'Table mein 4 columns hain. Row `<td colspan="3">` se shuru. Width 1 ke aur kitne cells?' }, options: ['0', '1', '3', '4'], answer: 1, why: { en: '3 + 1 = 4.', hi: '3 + 1 = 4.' } }, { q: { en: '? A cell has `rowspan="3"`. What changes in the next two rows?', hi: 'Cell mein `rowspan="3"` hai. Agli do rows mein kya badalta hai?' }, options: [{ en: 'Nothing', hi: 'Kuch nahi' }, { en: 'They have one cell less', hi: 'Unmein ek cell kam' }, { en: 'They have one cell more', hi: 'Unmein ek cell zyada' }, { en: 'They are hidden', hi: 'Woh chhup jaati hain' }], answer: 1, why: { en: 'The place is already taken.', hi: 'Jagah pehle se bhari hai.' } }] },
    { exercise: { task: { en: 'Make the heading `Marks` as wide as both columns below it.', hi: 'Heading `Marks` ko neeche ke dono columns jitna chauda karo.' }, starter: `<table>
  <tr><th>Marks</th></tr>
  <tr><td>Maths</td><td>88</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth colspan=\\"2\\">Marks\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Maths\\u003c/td>\\u003ctd>88\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th colspan="2">Marks</th></tr>
  <tr><td>Maths</td><td>88</td></tr>
</table>` } },
    { exercise: { task: { en: '`Monday` belongs to both rows. Join its cell over two rows.', hi: '`Monday` dono rows ka hai. Uska cell do rows par jodo.' }, starter: `<table>
  <tr><th>Monday</th><td>9:00 Yoga</td></tr>
  <tr><td>10:00 Dance</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth rowspan=\\"2\\">Monday\\u003c/th>\\u003ctd>9:00 Yoga\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>10:00 Dance\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th rowspan="2">Monday</th><td>9:00 Yoga</td></tr>
  <tr><td>10:00 Dance</td></tr>
</table>` } },
    { exercise: { task: { en: 'The second row sticks out, because one cell too much was left. Repair it.', hi: 'Doosri row bahar nikal rahi hai, ek cell zyada hai. Theek karo.' }, starter: `<table>
  <tr><th>Item</th><th>Qty</th><th>Price</th></tr>
  <tr><td colspan="2">Total</td><td></td><td>₹320</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>Item\\u003c/th>\\u003cth>Qty\\u003c/th>\\u003cth>Price\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd colspan=\\"2\\">Total\\u003c/td>\\u003ctd>₹320\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>Item</th><th>Qty</th><th>Price</th></tr>
  <tr><td colspan="2">Total</td><td>₹320</td></tr>
</table>` } },
    { exercise: { task: { en: 'Write a table: first row `Name` (one column) and `Phone` (two columns) as headings; second row `Asif`, `98111`, `98222`.', hi: 'Table likho: pehli row mein headings `Name` (ek column) aur `Phone` (do column); doosri row `Asif`, `98111`, `98222`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>Name\\u003c/th>\\u003cth colspan=\\"2\\">Phone\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Asif\\u003c/td>\\u003ctd>98111\\u003c/td>\\u003ctd>98222\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>Name</th><th colspan="2">Phone</th></tr>
  <tr><td>Asif</td><td>98111</td><td>98222</td></tr>
</table>` } },
    { exercise: { task: { en: 'Build a room plan of 2 × 2 where the left side is one tall cell `Hall`, and the right side has `Kitchen` above `Bath`.', hi: '2 × 2 room plan banao: left mein ek lamba cell `Hall`, right mein `Kitchen` ke neeche `Bath`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003ctd rowspan=\\"2\\">Hall\\u003c/td>\\u003ctd>Kitchen\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Bath\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><td rowspan="2">Hall</td><td>Kitchen</td></tr>
  <tr><td>Bath</td></tr>
</table>` } },
    { exercise: { task: { en: 'Both at once: the cell `Logo` is 2 wide and 2 high in a table of 3 columns. Row 1: `Logo`, `A`. Row 2: `B`. Row 3: `C`, `D`, `E`.', hi: 'Dono saath: cell `Logo` 2 chauda aur 2 lamba, 3 columns ki table mein. Row 1: `Logo`, `A`. Row 2: `B`. Row 3: `C`, `D`, `E`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003ctd colspan=\\"2\\" rowspan=\\"2\\">Logo\\u003c/td>\\u003ctd>A\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>B\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>C\\u003c/td>\\u003ctd>D\\u003c/td>\\u003ctd>E\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><td colspan="2" rowspan="2">Logo</td><td>A</td></tr>
  <tr><td>B</td></tr>
  <tr><td>C</td><td>D</td><td>E</td></tr>
</table>` } },
    { exercise: { task: { en: 'A class test: headings `Subject` (two rows high) and `Marks` (two wide); second row headings `Theory`, `Lab`; third row `Physics`, `62`, `28`.', hi: 'Class test: headings `Subject` (do row lambi) aur `Marks` (do chaudi); doosri row headings `Theory`, `Lab`; teesri row `Physics`, `62`, `28`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth rowspan=\\"2\\">Subject\\u003c/th>\\u003cth colspan=\\"2\\">Marks\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003cth>Theory\\u003c/th>\\u003cth>Lab\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Physics\\u003c/td>\\u003ctd>62\\u003c/td>\\u003ctd>28\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th rowspan="2">Subject</th><th colspan="2">Marks</th></tr>
  <tr><th>Theory</th><th>Lab</th></tr>
  <tr><td>Physics</td><td>62</td><td>28</td></tr>
</table>` } },
    { exercise: { task: { en: 'Add a last row with one cell over all four columns: `* without tax`.', hi: 'Aakhri row jodo jisme ek cell chaaron columns par ho: `* without tax`.' }, starter: `<table>
  <tr><td>S</td><td>M</td><td>L</td><td>XL</td></tr>
  <tr><td>399</td><td>449</td><td>499</td><td>549</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003ctd>S\\u003c/td>\\u003ctd>M\\u003c/td>\\u003ctd>L\\u003c/td>\\u003ctd>XL\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>399\\u003c/td>\\u003ctd>449\\u003c/td>\\u003ctd>499\\u003c/td>\\u003ctd>549\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd colspan=\\"4\\">* without tax\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><td>S</td><td>M</td><td>L</td><td>XL</td></tr>
  <tr><td>399</td><td>449</td><td>499</td><td>549</td></tr>
  <tr><td colspan="4">* without tax</td></tr>
</table>` } },
  ],
};
