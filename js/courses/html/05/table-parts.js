export default {
  id: 'table-parts',
  title: { en: 'Caption, head, body, foot and columns', hi: 'Caption, head, body, foot aur columns' },
  blocks: [
    { en: `Big tables get clear parts:

- \`<caption>\` the title of the table, right after \`<table>\`
- \`<thead>\` the heading rows
- \`<tbody>\` the data
- \`<tfoot>\` totals

The parts help screen readers, and when a long table is printed, the head is repeated on every page.

\`scope="col"\` or \`scope="row"\` on \`<th>\` says whether the heading belongs to a column or a row. \`<colgroup>\` with \`<col>\` styles whole columns.`, hi: `Badi tables ke saaf hisse:

- \`<caption>\` table ka title, \`<table>\` ke turant baad
- \`<thead>\` heading rows
- \`<tbody>\` data
- \`<tfoot>\` total

Ye hisse screen reader ki madad karte hain, aur lambi table print karne par head har page par dohraya jaata hai.

\`<th>\` par \`scope="col"\` ya \`scope="row"\` batata hai heading column ki hai ya row ki. \`<col>\` wala \`<colgroup>\` poore columns ko style deta hai.` },
    { title: { en: 'A complete table', hi: 'Poori table' }, code: `<style>
  table { border-collapse: collapse; width: 100%; font-family: system-ui; }
  caption { font-weight: 700; padding: 10px; text-align: left; }
  th, td { padding: 10px 12px; border-bottom: 1px solid #ddd; text-align: left; }
  tfoot { font-weight: 700; background: #f6f2ea; }
  .money { background: #fffaf0; }
</style>
<table>
  <caption>Sales in October</caption>
  <colgroup>
    <col>
    <col class="money" span="2">
  </colgroup>
  <thead>
    <tr><th scope="col">Shop</th><th scope="col">Cash</th><th scope="col">Card</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Nagpur</th><td>12,000</td><td>8,500</td></tr>
    <tr><th scope="row">Indore</th><td>9,400</td><td>11,200</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Total</th><td>21,400</td><td>19,700</td></tr>
  </tfoot>
</table>` },
    { how: { en: `1. \`<col>\` stands for the first column, the second \`<col>\` with \`span="2"\` for the next two.
2. \`scope="row"\` makes the name of the shop the heading of its row.
3. A screen reader now says "Indore, Card, 11,200" instead of only a number.`, hi: `1. Pehla \`<col>\` pehle column ke liye, \`span="2"\` wala agle do ke liye.
2. \`scope="row"\` shop ke naam ko row ki heading banata hai.
3. Ab screen reader sirf number nahi, "Indore, Card, 11,200" bolta hai.` } },
    { quiz: [{ q: { en: '? Where does `<caption>` stand?', hi: '`<caption>` kahan hota hai?' }, options: [{ en: 'Before `<table>`', hi: '`<table>` se pehle' }, { en: 'As the first thing inside `<table>`', hi: '`<table>` ke andar sabse pehle' }, { en: 'In `<thead>`', hi: '`<thead>` mein' }, { en: 'After `</table>`', hi: '`</table>` ke baad' }], answer: 1, why: { en: 'Directly after the opening tag.', hi: 'Opening tag ke turant baad.' } }, { q: { en: '? What belongs into `<tfoot>`?', hi: '`<tfoot>` mein kya aata hai?' }, options: [{ en: 'The column names', hi: 'Columns ke naam' }, { en: 'Totals', hi: 'Total' }, { en: 'The caption', hi: 'Caption' }, { en: 'Pictures', hi: 'Pictures' }], answer: 1, why: { en: 'The last rows that sum up the table.', hi: 'Table ka jod batane wali aakhri rows.' } }] },
    { exercise: { task: { en: 'Give the table the caption `Class 8 results`.', hi: 'Table ko caption `Class 8 results` do.' }, starter: `<table>
  <tr><th>Name</th><th>Marks</th></tr>
  <tr><td>Ila</td><td>91</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ccaption>Class 8 results\\u003c/caption>\\n  \\u003ctr>\\u003cth>Name\\u003c/th>\\u003cth>Marks\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Ila\\u003c/td>\\u003ctd>91\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <caption>Class 8 results</caption>
  <tr><th>Name</th><th>Marks</th></tr>
  <tr><td>Ila</td><td>91</td></tr>
</table>` } },
    { exercise: { task: { en: 'Split the table into `thead`, `tbody` and `tfoot`.', hi: 'Table ko `thead`, `tbody` aur `tfoot` mein baanto.' }, starter: `<table>
  <tr><th>Item</th><th>Price</th></tr>
  <tr><td>Rice</td><td>60</td></tr>
  <tr><td>Dal</td><td>90</td></tr>
  <tr><td>Total</td><td>150</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003cthead>\\n    \\u003ctr>\\u003cth>Item\\u003c/th>\\u003cth>Price\\u003c/th>\\u003c/tr>\\n  \\u003c/thead>\\n  \\u003ctbody>\\n    \\u003ctr>\\u003ctd>Rice\\u003c/td>\\u003ctd>60\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003ctd>Dal\\u003c/td>\\u003ctd>90\\u003c/td>\\u003c/tr>\\n  \\u003c/tbody>\\n  \\u003ctfoot>\\n    \\u003ctr>\\u003ctd>Total\\u003c/td>\\u003ctd>150\\u003c/td>\\u003c/tr>\\n  \\u003c/tfoot>\\n\\u003c/table>");', solution: `<table>
  <thead>
    <tr><th>Item</th><th>Price</th></tr>
  </thead>
  <tbody>
    <tr><td>Rice</td><td>60</td></tr>
    <tr><td>Dal</td><td>90</td></tr>
  </tbody>
  <tfoot>
    <tr><td>Total</td><td>150</td></tr>
  </tfoot>
</table>` } },
    { exercise: { task: { en: 'Say for each heading whether it belongs to a column or a row. The empty cell stays as it is.', hi: 'Har heading ke liye batao column ki hai ya row ki. Khaali cell waise hi rahe.' }, starter: `<table>
  <tr><td></td><th>Mon</th><th>Tue</th></tr>
  <tr><th>Shop A</th><td>12</td><td>15</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003ctd>\\u003c/td>\\u003cth scope=\\"col\\">Mon\\u003c/th>\\u003cth scope=\\"col\\">Tue\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003cth scope=\\"row\\">Shop A\\u003c/th>\\u003ctd>12\\u003c/td>\\u003ctd>15\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><td></td><th scope="col">Mon</th><th scope="col">Tue</th></tr>
  <tr><th scope="row">Shop A</th><td>12</td><td>15</td></tr>
</table>` } },
    { exercise: { task: { en: 'Colour the second column `lightyellow` with a `colgroup`: the first `col` is plain, the second has `style="background-color: lightyellow"`.', hi: '`colgroup` se doosra column `lightyellow` karo: pehla `col` saada, doosre mein `style="background-color: lightyellow"`.' }, starter: `<table>
  <tr><td>Asha</td><td>45</td></tr>
  <tr><td>Balu</td><td>38</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ccolgroup>\\n    \\u003ccol>\\n    \\u003ccol style=\\"background-color: lightyellow\\">\\n  \\u003c/colgroup>\\n  \\u003ctr>\\u003ctd>Asha\\u003c/td>\\u003ctd>45\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Balu\\u003c/td>\\u003ctd>38\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <colgroup>
    <col>
    <col style="background-color: lightyellow">
  </colgroup>
  <tr><td>Asha</td><td>45</td></tr>
  <tr><td>Balu</td><td>38</td></tr>
</table>` } },
    { exercise: { task: { en: 'Keep the heading visible while scrolling: `th` gets `position: sticky`, `top: 0` and the background `white`.', hi: 'Scroll karte waqt heading dikhti rahe: `th` ko `position: sticky`, `top: 0` aur background `white`.' }, starter: `<style>
  .box { height: 120px; overflow: auto; }
</style>
<div class="box"><table>
  <tr><th>Number</th></tr>
  <tr><td>One</td></tr><tr><td>Two</td></tr><tr><td>Three</td></tr><tr><td>Four</td></tr><tr><td>Five</td></tr><tr><td>Six</td></tr>
</table></div>`, test: 'return same("\\u003cstyle>\\n  .box { height: 120px; overflow: auto; }\\n  th { position: sticky; top: 0; background: white; }\\n\\u003c/style>\\n\\u003cdiv class=\\"box\\">\\u003ctable>\\n  \\u003ctr>\\u003cth>Number\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>One\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Two\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Three\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Four\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Five\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Six\\u003c/td>\\u003c/tr>\\n\\u003c/table>\\u003c/div>");', solution: `<style>
  .box { height: 120px; overflow: auto; }
  th { position: sticky; top: 0; background: white; }
</style>
<div class="box"><table>
  <tr><th>Number</th></tr>
  <tr><td>One</td></tr><tr><td>Two</td></tr><tr><td>Three</td></tr><tr><td>Four</td></tr><tr><td>Five</td></tr><tr><td>Six</td></tr>
</table></div>` } },
    { exercise: { task: { en: 'Write a complete small table: caption `Bus fares`; head `From`, `Fare`; body `Pune` `₹120` and `Nashik` `₹210`; no foot. Use `scope="col"` in the head.', hi: 'Poori chhoti table likho: caption `Bus fares`; head `From`, `Fare`; body `Pune` `₹120` aur `Nashik` `₹210`; foot nahi. Head mein `scope="col"`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ccaption>Bus fares\\u003c/caption>\\n  \\u003cthead>\\n    \\u003ctr>\\u003cth scope=\\"col\\">From\\u003c/th>\\u003cth scope=\\"col\\">Fare\\u003c/th>\\u003c/tr>\\n  \\u003c/thead>\\n  \\u003ctbody>\\n    \\u003ctr>\\u003ctd>Pune\\u003c/td>\\u003ctd>₹120\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003ctd>Nashik\\u003c/td>\\u003ctd>₹210\\u003c/td>\\u003c/tr>\\n  \\u003c/tbody>\\n\\u003c/table>");', solution: `<table>
  <caption>Bus fares</caption>
  <thead>
    <tr><th scope="col">From</th><th scope="col">Fare</th></tr>
  </thead>
  <tbody>
    <tr><td>Pune</td><td>₹120</td></tr>
    <tr><td>Nashik</td><td>₹210</td></tr>
  </tbody>
</table>` } },
  ],
};
