export default {
  id: 'project-timetable-bill',
  title: { en: 'Projects: a bill and a mark sheet', hi: 'Projects: bill aur marksheet' },
  blocks: [
    { en: 'Two documents that everybody needs. You build them with tables now, and in the PDF chapter you will turn pages like these into PDF files.', hi: 'Do documents jo sabko chahiye. Abhi table se banao, PDF wale chapter mein aise pages ko PDF banaoge.' },
    { h: { en: 'Project 1: a shop bill', hi: 'Project 1: shop ka bill' } },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Give the table the caption `Bill no. 208`.', hi: '**Step 1.** Table ko caption `Bill no. 208` do.' }, starter: `<style>
</style>
<h1>Gupta General Store</h1>
<table>
  <!-- Step 1: write here -->
</table>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003ch1>Gupta General Store\\u003c/h1>\\n\\u003ctable>\\n  \\u003ccaption>Bill no. 208\\u003c/caption>\\n\\u003c/table>");', solution: `<style>
</style>
<h1>Gupta General Store</h1>
<table>
  <caption>Bill no. 208</caption>
</table>` } },
    { exercise: { task: { en: '**Step 2.** Write the head with one row: `Item`, `Qty`, `Rate`, `Amount`.', hi: '**Step 2.** Ek row wala head likho: `Item`, `Qty`, `Rate`, `Amount`.' }, starter: `<style>
</style>
<h1>Gupta General Store</h1>
<table>
  <caption>Bill no. 208</caption>
  <!-- Step 2: write here -->
</table>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003ch1>Gupta General Store\\u003c/h1>\\n\\u003ctable>\\n  \\u003ccaption>Bill no. 208\\u003c/caption>\\n  \\u003cthead>\\n    \\u003ctr>\\u003cth>Item\\u003c/th>\\u003cth>Qty\\u003c/th>\\u003cth>Rate\\u003c/th>\\u003cth>Amount\\u003c/th>\\u003c/tr>\\n  \\u003c/thead>\\n\\u003c/table>");', solution: `<style>
</style>
<h1>Gupta General Store</h1>
<table>
  <caption>Bill no. 208</caption>
  <thead>
    <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
  </thead>
</table>` } },
    { exercise: { task: { en: '**Step 3.** Write the body: `Soap`, `3`, `30`, `90` and `Tea 250 g`, `2`, `110`, `220`.', hi: '**Step 3.** Body likho: `Soap`, `3`, `30`, `90` aur `Tea 250 g`, `2`, `110`, `220`.' }, starter: `<style>
</style>
<h1>Gupta General Store</h1>
<table>
  <caption>Bill no. 208</caption>
  <thead>
    <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
  </thead>
  <!-- Step 3: write here -->
</table>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003ch1>Gupta General Store\\u003c/h1>\\n\\u003ctable>\\n  \\u003ccaption>Bill no. 208\\u003c/caption>\\n  \\u003cthead>\\n    \\u003ctr>\\u003cth>Item\\u003c/th>\\u003cth>Qty\\u003c/th>\\u003cth>Rate\\u003c/th>\\u003cth>Amount\\u003c/th>\\u003c/tr>\\n  \\u003c/thead>\\n  \\u003ctbody>\\n    \\u003ctr>\\u003ctd>Soap\\u003c/td>\\u003ctd>3\\u003c/td>\\u003ctd>30\\u003c/td>\\u003ctd>90\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003ctd>Tea 250 g\\u003c/td>\\u003ctd>2\\u003c/td>\\u003ctd>110\\u003c/td>\\u003ctd>220\\u003c/td>\\u003c/tr>\\n  \\u003c/tbody>\\n\\u003c/table>");', solution: `<style>
</style>
<h1>Gupta General Store</h1>
<table>
  <caption>Bill no. 208</caption>
  <thead>
    <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
  </thead>
  <tbody>
    <tr><td>Soap</td><td>3</td><td>30</td><td>90</td></tr>
    <tr><td>Tea 250 g</td><td>2</td><td>110</td><td>220</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: '**Step 4.** Write the foot: one row with the heading cell `Total` over three columns, and the cell `₹310`.', hi: '**Step 4.** Foot likho: ek row jisme teen columns par heading cell `Total`, aur cell `₹310`.' }, starter: `<style>
</style>
<h1>Gupta General Store</h1>
<table>
  <caption>Bill no. 208</caption>
  <thead>
    <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
  </thead>
  <tbody>
    <tr><td>Soap</td><td>3</td><td>30</td><td>90</td></tr>
    <tr><td>Tea 250 g</td><td>2</td><td>110</td><td>220</td></tr>
  </tbody>
  <!-- Step 4: write here -->
</table>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003ch1>Gupta General Store\\u003c/h1>\\n\\u003ctable>\\n  \\u003ccaption>Bill no. 208\\u003c/caption>\\n  \\u003cthead>\\n    \\u003ctr>\\u003cth>Item\\u003c/th>\\u003cth>Qty\\u003c/th>\\u003cth>Rate\\u003c/th>\\u003cth>Amount\\u003c/th>\\u003c/tr>\\n  \\u003c/thead>\\n  \\u003ctbody>\\n    \\u003ctr>\\u003ctd>Soap\\u003c/td>\\u003ctd>3\\u003c/td>\\u003ctd>30\\u003c/td>\\u003ctd>90\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003ctd>Tea 250 g\\u003c/td>\\u003ctd>2\\u003c/td>\\u003ctd>110\\u003c/td>\\u003ctd>220\\u003c/td>\\u003c/tr>\\n  \\u003c/tbody>\\n  \\u003ctfoot>\\n    \\u003ctr>\\u003cth colspan=\\"3\\">Total\\u003c/th>\\u003ctd>₹310\\u003c/td>\\u003c/tr>\\n  \\u003c/tfoot>\\n\\u003c/table>");', solution: `<style>
</style>
<h1>Gupta General Store</h1>
<table>
  <caption>Bill no. 208</caption>
  <thead>
    <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
  </thead>
  <tbody>
    <tr><td>Soap</td><td>3</td><td>30</td><td>90</td></tr>
    <tr><td>Tea 250 g</td><td>2</td><td>110</td><td>220</td></tr>
  </tbody>
  <tfoot>
    <tr><th colspan="3">Total</th><td>₹310</td></tr>
  </tfoot>
</table>` } },
    { exercise: { task: { en: '**Step 5.** Style the table: `table` is 100% wide with single lines (`border-collapse`). `th` and `td` get a border `1px solid #bbb` and 10 pixels of padding.', hi: '**Step 5.** Table ko style do: `table` 100% chaudi aur single lines (`border-collapse`). `th` aur `td` ko border `1px solid #bbb` aur 10 pixel padding.' }, starter: `<style>
  /* Step 5: write here */
</style>
<h1>Gupta General Store</h1>
<table>
  <caption>Bill no. 208</caption>
  <thead>
    <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
  </thead>
  <tbody>
    <tr><td>Soap</td><td>3</td><td>30</td><td>90</td></tr>
    <tr><td>Tea 250 g</td><td>2</td><td>110</td><td>220</td></tr>
  </tbody>
  <tfoot>
    <tr><th colspan="3">Total</th><td>₹310</td></tr>
  </tfoot>
</table>`, test: 'return same("\\u003cstyle>\\n  table { width: 100%; border-collapse: collapse; }\\n  th, td { border: 1px solid #bbb; padding: 10px; }\\n\\u003c/style>\\n\\u003ch1>Gupta General Store\\u003c/h1>\\n\\u003ctable>\\n  \\u003ccaption>Bill no. 208\\u003c/caption>\\n  \\u003cthead>\\n    \\u003ctr>\\u003cth>Item\\u003c/th>\\u003cth>Qty\\u003c/th>\\u003cth>Rate\\u003c/th>\\u003cth>Amount\\u003c/th>\\u003c/tr>\\n  \\u003c/thead>\\n  \\u003ctbody>\\n    \\u003ctr>\\u003ctd>Soap\\u003c/td>\\u003ctd>3\\u003c/td>\\u003ctd>30\\u003c/td>\\u003ctd>90\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003ctd>Tea 250 g\\u003c/td>\\u003ctd>2\\u003c/td>\\u003ctd>110\\u003c/td>\\u003ctd>220\\u003c/td>\\u003c/tr>\\n  \\u003c/tbody>\\n  \\u003ctfoot>\\n    \\u003ctr>\\u003cth colspan=\\"3\\">Total\\u003c/th>\\u003ctd>₹310\\u003c/td>\\u003c/tr>\\n  \\u003c/tfoot>\\n\\u003c/table>");', solution: `<style>
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #bbb; padding: 10px; }
</style>
<h1>Gupta General Store</h1>
<table>
  <caption>Bill no. 208</caption>
  <thead>
    <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
  </thead>
  <tbody>
    <tr><td>Soap</td><td>3</td><td>30</td><td>90</td></tr>
    <tr><td>Tea 250 g</td><td>2</td><td>110</td><td>220</td></tr>
  </tbody>
  <tfoot>
    <tr><th colspan="3">Total</th><td>₹310</td></tr>
  </tfoot>
</table>` } },
    { exercise: { task: { en: '**Step 6.** `thead` gets the background `#1c1917` and `white` text. `tfoot` gets the background `#f4e7c5`. The last cell of each row (`td:last-child`) stands on the right.', hi: '**Step 6.** `thead` ko background `#1c1917` aur `white` text. `tfoot` ko background `#f4e7c5`. Har row ka aakhri cell (`td:last-child`) right mein.' }, starter: `<style>
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #bbb; padding: 10px; }
  /* Step 6: write here */
</style>
<h1>Gupta General Store</h1>
<table>
  <caption>Bill no. 208</caption>
  <thead>
    <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
  </thead>
  <tbody>
    <tr><td>Soap</td><td>3</td><td>30</td><td>90</td></tr>
    <tr><td>Tea 250 g</td><td>2</td><td>110</td><td>220</td></tr>
  </tbody>
  <tfoot>
    <tr><th colspan="3">Total</th><td>₹310</td></tr>
  </tfoot>
</table>`, test: 'return same("\\u003cstyle>\\n  table { width: 100%; border-collapse: collapse; }\\n  th, td { border: 1px solid #bbb; padding: 10px; }\\n  thead { background: #1c1917; color: white; }\\n  tfoot { background: #f4e7c5; }\\n  td:last-child { text-align: right; }\\n\\u003c/style>\\n\\u003ch1>Gupta General Store\\u003c/h1>\\n\\u003ctable>\\n  \\u003ccaption>Bill no. 208\\u003c/caption>\\n  \\u003cthead>\\n    \\u003ctr>\\u003cth>Item\\u003c/th>\\u003cth>Qty\\u003c/th>\\u003cth>Rate\\u003c/th>\\u003cth>Amount\\u003c/th>\\u003c/tr>\\n  \\u003c/thead>\\n  \\u003ctbody>\\n    \\u003ctr>\\u003ctd>Soap\\u003c/td>\\u003ctd>3\\u003c/td>\\u003ctd>30\\u003c/td>\\u003ctd>90\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003ctd>Tea 250 g\\u003c/td>\\u003ctd>2\\u003c/td>\\u003ctd>110\\u003c/td>\\u003ctd>220\\u003c/td>\\u003c/tr>\\n  \\u003c/tbody>\\n  \\u003ctfoot>\\n    \\u003ctr>\\u003cth colspan=\\"3\\">Total\\u003c/th>\\u003ctd>₹310\\u003c/td>\\u003c/tr>\\n  \\u003c/tfoot>\\n\\u003c/table>");', solution: `<style>
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #bbb; padding: 10px; }
  thead { background: #1c1917; color: white; }
  tfoot { background: #f4e7c5; }
  td:last-child { text-align: right; }
</style>
<h1>Gupta General Store</h1>
<table>
  <caption>Bill no. 208</caption>
  <thead>
    <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
  </thead>
  <tbody>
    <tr><td>Soap</td><td>3</td><td>30</td><td>90</td></tr>
    <tr><td>Tea 250 g</td><td>2</td><td>110</td><td>220</td></tr>
  </tbody>
  <tfoot>
    <tr><th colspan="3">Total</th><td>₹310</td></tr>
  </tfoot>
</table>` } },
    { h: { en: 'Project 2: a mark sheet', hi: 'Project 2: marksheet' } },
    { exercise: { task: { en: 'Build a mark sheet from nothing: `h1` with the name of a school, a paragraph with the name of a student, a table with a caption, `thead` (at least three columns), a `tbody` with at least four subjects, and a `tfoot` with a joined cell. Add a `<style>` with borders.', hi: 'Marksheet shuru se banao: `h1` mein school ka naam, paragraph mein student ka naam, table jisme caption, `thead` (kam se kam teen columns), `tbody` mein kam se kam chaar subjects, aur `tfoot` mein juda hua cell. Border wala `<style>` jodo.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["h1","table caption","thead th*3+","tbody tr*4+","tfoot [colspan]",["src:/border[\\\\w-]*\\\\s*:/","Add borders in the CSS.","CSS mein border jodo."],["js:[...doc.querySelectorAll('tbody tr')].every((r) => r.cells.length === doc.querySelectorAll('thead th').length)","Every row of the body needs as many cells as the head has.","Body ki har row mein head jitne cells chahiye."]]);`, solution: `<style>
  table { border-collapse: collapse; width: 100%; }
  th, td { border: 1px solid #888; padding: 8px; }
</style>
<h1>Sunrise School</h1>
<p>Name: Kiran Joshi, Class 10</p>
<table>
  <caption>Annual exam 2026</caption>
  <thead>
    <tr><th>Subject</th><th>Max</th><th>Marks</th></tr>
  </thead>
  <tbody>
    <tr><td>Hindi</td><td>100</td><td>81</td></tr>
    <tr><td>English</td><td>100</td><td>74</td></tr>
    <tr><td>Maths</td><td>100</td><td>92</td></tr>
    <tr><td>Science</td><td>100</td><td>88</td></tr>
  </tbody>
  <tfoot>
    <tr><th colspan="2">Total</th><td>335</td></tr>
  </tfoot>
</table>` } },
    { exercise: { task: { en: 'Build your weekly timetable as a table: a heading row with at least four columns, at least five day rows that begin with a `th`, and at least one `colspan` or `rowspan`.', hi: 'Apna weekly timetable table mein banao: kam se kam chaar columns ki heading row, kam se kam paanch din ki rows jo `th` se shuru hon, aur kam se kam ek `colspan` ya `rowspan`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["table tr:first-child th*4+",["js:[...doc.querySelectorAll('tr')].slice(1).filter((r) => r.cells[0] && r.cells[0].localName === 'th').length >= 5","At least five rows must start with a \\u003cth> for the day.","Kam se kam paanch rows din ke \\u003cth> se shuru hon."],["[colspan], [rowspan]","Join two cells with colspan or rowspan.","colspan ya rowspan se do cells jodo."]]);`, solution: `<table>
  <tr><th>Day</th><th>8:00</th><th>9:00</th><th>10:00</th></tr>
  <tr><th>Mon</th><td>Maths</td><td>Hindi</td><td>Art</td></tr>
  <tr><th>Tue</th><td colspan="2">Science lab</td><td>Music</td></tr>
  <tr><th>Wed</th><td>English</td><td>Maths</td><td>Sports</td></tr>
  <tr><th>Thu</th><td>Hindi</td><td>Maths</td><td>Library</td></tr>
  <tr><th>Fri</th><td>English</td><td colspan="2">Games</td></tr>
</table>` } },
  ],
};
