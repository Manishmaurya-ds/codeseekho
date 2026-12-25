export default {
  id: 'beautiful-tables',
  title: { en: 'A table people like to read', hi: 'Table jo log padhna chahen' },
  blocks: [
    { en: 'Good tables have few lines: only thin ones between the rows. Numbers stand on the right with equally wide digits, the head stays visible, a row lights up under the mouse.', hi: 'Achhe table mein kam lines: sirf row ke beech patli. Number right mein, barabar chaude digit, head dikhta rahe, mouse par row chamke.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** The table: full width, joined lines, font `16px/1.4 system-ui`. The box around it, `.wrap`, can be scrolled sideways on small phones (`overflow-x: auto`).', hi: '**Step 1.** Table: poori chaudai, judi lines, font `16px/1.4 system-ui`. Bahar ka box `.wrap` chhote phone par side mein scroll ho (`overflow-x: auto`).' }, html: `<div class="wrap"><table>
  <thead><tr><th>Thing</th><th class="n">Pieces</th><th class="n">Price</th></tr></thead>
  <tbody><tr><td>Morning cup</td><td class="n">12</td><td class="n">350</td></tr><tr><td>Soup bowl</td><td class="n">4</td><td class="n">480</td></tr><tr><td>Water jug</td><td class="n">1</td><td class="n">900</td></tr><tr><td>Plate</td><td class="n">24</td><td class="n">260</td></tr></tbody>
</table></div>`, starter: '/* Step 1: write here */', test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n  font: 16px/1.4 system-ui;\\n}\\n.wrap {\\n  overflow-x: auto;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
  font: 16px/1.4 system-ui;
}
.wrap {
  overflow-x: auto;
}` } },
    { exercise: { task: { en: '**Step 2.** All cells: padding `14px 16px`, text on the left, only a line below: `1px solid #e3e7f0`.', hi: '**Step 2.** Saare cell: padding `14px 16px`, text left, sirf neeche line: `1px solid #e3e7f0`.' }, html: `<div class="wrap"><table>
  <thead><tr><th>Thing</th><th class="n">Pieces</th><th class="n">Price</th></tr></thead>
  <tbody><tr><td>Morning cup</td><td class="n">12</td><td class="n">350</td></tr><tr><td>Soup bowl</td><td class="n">4</td><td class="n">480</td></tr><tr><td>Water jug</td><td class="n">1</td><td class="n">900</td></tr><tr><td>Plate</td><td class="n">24</td><td class="n">260</td></tr></tbody>
</table></div>`, starter: `table {
  width: 100%;
  border-collapse: collapse;
  font: 16px/1.4 system-ui;
}
.wrap {
  overflow-x: auto;
}
/* Step 2: write here */`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n  font: 16px/1.4 system-ui;\\n}\\n.wrap {\\n  overflow-x: auto;\\n}\\nth, td {\\n  padding: 14px 16px;\\n  text-align: left;\\n  border-bottom: 1px solid #e3e7f0;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
  font: 16px/1.4 system-ui;
}
.wrap {
  overflow-x: auto;
}
th, td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid #e3e7f0;
}` } },
    { exercise: { task: { en: '**Step 3.** The head: ground `#1b2440`, letters `white`, sticks at the top.', hi: '**Step 3.** Head: zameen `#1b2440`, akshar `white`, upar chipke.' }, html: `<div class="wrap"><table>
  <thead><tr><th>Thing</th><th class="n">Pieces</th><th class="n">Price</th></tr></thead>
  <tbody><tr><td>Morning cup</td><td class="n">12</td><td class="n">350</td></tr><tr><td>Soup bowl</td><td class="n">4</td><td class="n">480</td></tr><tr><td>Water jug</td><td class="n">1</td><td class="n">900</td></tr><tr><td>Plate</td><td class="n">24</td><td class="n">260</td></tr></tbody>
</table></div>`, starter: `table {
  width: 100%;
  border-collapse: collapse;
  font: 16px/1.4 system-ui;
}
.wrap {
  overflow-x: auto;
}
th, td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid #e3e7f0;
}
/* Step 3: write here */`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n  font: 16px/1.4 system-ui;\\n}\\n.wrap {\\n  overflow-x: auto;\\n}\\nth, td {\\n  padding: 14px 16px;\\n  text-align: left;\\n  border-bottom: 1px solid #e3e7f0;\\n}\\nthead th {\\n  background: #1b2440;\\n  color: white;\\n  position: sticky;\\n  top: 0;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
  font: 16px/1.4 system-ui;
}
.wrap {
  overflow-x: auto;
}
th, td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid #e3e7f0;
}
thead th {
  background: #1b2440;
  color: white;
  position: sticky;
  top: 0;
}` } },
    { exercise: { task: { en: '**Step 4.** Numbers (`.n`) on the right, equally wide digits.', hi: '**Step 4.** Number (`.n`) right mein, barabar digit.' }, html: `<div class="wrap"><table>
  <thead><tr><th>Thing</th><th class="n">Pieces</th><th class="n">Price</th></tr></thead>
  <tbody><tr><td>Morning cup</td><td class="n">12</td><td class="n">350</td></tr><tr><td>Soup bowl</td><td class="n">4</td><td class="n">480</td></tr><tr><td>Water jug</td><td class="n">1</td><td class="n">900</td></tr><tr><td>Plate</td><td class="n">24</td><td class="n">260</td></tr></tbody>
</table></div>`, starter: `table {
  width: 100%;
  border-collapse: collapse;
  font: 16px/1.4 system-ui;
}
.wrap {
  overflow-x: auto;
}
th, td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid #e3e7f0;
}
thead th {
  background: #1b2440;
  color: white;
  position: sticky;
  top: 0;
}
/* Step 4: write here */`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n  font: 16px/1.4 system-ui;\\n}\\n.wrap {\\n  overflow-x: auto;\\n}\\nth, td {\\n  padding: 14px 16px;\\n  text-align: left;\\n  border-bottom: 1px solid #e3e7f0;\\n}\\nthead th {\\n  background: #1b2440;\\n  color: white;\\n  position: sticky;\\n  top: 0;\\n}\\n.n {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
  font: 16px/1.4 system-ui;
}
.wrap {
  overflow-x: auto;
}
th, td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid #e3e7f0;
}
thead th {
  background: #1b2440;
  color: white;
  position: sticky;
  top: 0;
}
.n {
  text-align: right;
  font-variant-numeric: tabular-nums;
}` } },
    { exercise: { task: { en: '**Step 5.** Every second row of the body `#f6f8fc`, the row under the mouse `#fff3d6`.', hi: '**Step 5.** Body ki har doosri row `#f6f8fc`, mouse wali `#fff3d6`.' }, html: `<div class="wrap"><table>
  <thead><tr><th>Thing</th><th class="n">Pieces</th><th class="n">Price</th></tr></thead>
  <tbody><tr><td>Morning cup</td><td class="n">12</td><td class="n">350</td></tr><tr><td>Soup bowl</td><td class="n">4</td><td class="n">480</td></tr><tr><td>Water jug</td><td class="n">1</td><td class="n">900</td></tr><tr><td>Plate</td><td class="n">24</td><td class="n">260</td></tr></tbody>
</table></div>`, starter: `table {
  width: 100%;
  border-collapse: collapse;
  font: 16px/1.4 system-ui;
}
.wrap {
  overflow-x: auto;
}
th, td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid #e3e7f0;
}
thead th {
  background: #1b2440;
  color: white;
  position: sticky;
  top: 0;
}
.n {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
/* Step 5: write here */`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n  font: 16px/1.4 system-ui;\\n}\\n.wrap {\\n  overflow-x: auto;\\n}\\nth, td {\\n  padding: 14px 16px;\\n  text-align: left;\\n  border-bottom: 1px solid #e3e7f0;\\n}\\nthead th {\\n  background: #1b2440;\\n  color: white;\\n  position: sticky;\\n  top: 0;\\n}\\n.n {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:nth-child(even) {\\n  background: #f6f8fc;\\n}\\ntbody tr:hover {\\n  background: #fff3d6;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
  font: 16px/1.4 system-ui;
}
.wrap {
  overflow-x: auto;
}
th, td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid #e3e7f0;
}
thead th {
  background: #1b2440;
  color: white;
  position: sticky;
  top: 0;
}
.n {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:nth-child(even) {
  background: #f6f8fc;
}
tbody tr:hover {
  background: #fff3d6;
}` } },
    { exercise: { task: { en: 'On phones (up to `500px`) the table becomes cards: the `thead` is gone, `tr` and `td` are blocks, each `tr` has a `1px solid gray` border and `12px` margin below, and before each `td` stands its `attr(data-name) ": "`.', hi: 'Phone par (`500px` tak) table cards bane: `thead` gayab, `tr` aur `td` block, har `tr` `1px solid gray` border, neeche `12px` margin, har `td` se pehle `attr(data-name) ": "`.' }, html: '<table class="card-table"><thead><tr><th>Thing</th><th>Price</th></tr></thead><tbody><tr><td data-name="Thing">Cup</td><td data-name="Price">350</td></tr><tr><td data-name="Thing">Jug</td><td data-name="Price">900</td></tr></tbody></table>', starter: '', test: 'return sheet("@media (max-width: 500px) {\\n  thead {\\n    display: none;\\n  }\\n  tr, td {\\n    display: block;\\n  }\\n  tr {\\n    border: 1px solid gray;\\n    margin-bottom: 12px;\\n  }\\n  td::before {\\n    content: attr(data-name) \\": \\";\\n  }\\n}");', solution: `@media (max-width: 500px) {
  thead {
    display: none;
  }
  tr, td {
    display: block;
  }
  tr {
    border: 1px solid gray;
    margin-bottom: 12px;
  }
  td::before {
    content: attr(data-name) ": ";
  }
}` } },
  ],
};
