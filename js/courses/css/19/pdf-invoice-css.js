export default {
  id: 'pdf-invoice-css',
  title: { en: 'PDF project: an invoice', hi: 'PDF project: bill' },
  blocks: [
    { en: 'The HTML is only text and a table. The CSS makes a letter for a customer out of it. Press **Print / PDF** at the end.', hi: 'HTML sirf text aur table. CSS usse customer ke liye bill banata hai. Ant mein **Print / PDF** dabao.' },
    { result: 4 },
    { exercise: { task: { en: '**Step 1.** The paper: A4, no margin; on the screen `body` has `zoom: 0.45`. `.sheet`: `210mm` wide, `296.8mm` high, `border-box`, padding `22mm 20mm`, a flex column, font `11pt/1.5 system-ui`, letters `#23303f`.', hi: '**Step 1.** Kaagaz: A4, bina margin; screen par `body` `zoom: 0.45`. `.sheet`: `210mm` chauda, `296.8mm` ooncha, `border-box`, padding `22mm 20mm`, flex column, font `11pt/1.5 system-ui`, akshar `#23303f`.' }, html: '<section class="sheet"><header><b class="logo">Kiln Street</b><p>Invoice 2027-04<br>9 May 2027</p></header><p class="to">Fort Hotel<br>Kochi</p><table><thead><tr><th>Thing</th><th>Pieces</th><th>Price</th><th>Sum</th></tr></thead><tbody><tr><td>Morning cup</td><td>40</td><td>350</td><td>14,000</td></tr><tr><td>Water jug</td><td>6</td><td>900</td><td>5,400</td></tr></tbody><tfoot><tr><td colspan="3">Together</td><td>₹19,400</td></tr></tfoot></table><footer>Thank you. Please pay within 14 days.</footer></section>', starter: '/* Step 1: write here */', test: 'return sheet("@page {\\n  size: A4;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.45;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  padding: 22mm 20mm;\\n  display: flex;\\n  flex-direction: column;\\n  font: 11pt/1.5 system-ui;\\n  color: #23303f;\\n}");', solution: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.45;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 22mm 20mm;
  display: flex;
  flex-direction: column;
  font: 11pt/1.5 system-ui;
  color: #23303f;
}` } },
    { exercise: { task: { en: '**Step 2.** The head: flex, `space-between`; `.logo` `26pt`, `#b5542a`; the text next to it on the right (`text-align`), without margin.', hi: '**Step 2.** Head: flex, `space-between`; `.logo` `26pt`, `#b5542a`; paas ka text right mein (`text-align`), bina margin.' }, html: '<section class="sheet"><header><b class="logo">Kiln Street</b><p>Invoice 2027-04<br>9 May 2027</p></header><p class="to">Fort Hotel<br>Kochi</p><table><thead><tr><th>Thing</th><th>Pieces</th><th>Price</th><th>Sum</th></tr></thead><tbody><tr><td>Morning cup</td><td>40</td><td>350</td><td>14,000</td></tr><tr><td>Water jug</td><td>6</td><td>900</td><td>5,400</td></tr></tbody><tfoot><tr><td colspan="3">Together</td><td>₹19,400</td></tr></tfoot></table><footer>Thank you. Please pay within 14 days.</footer></section>', starter: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.45;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 22mm 20mm;
  display: flex;
  flex-direction: column;
  font: 11pt/1.5 system-ui;
  color: #23303f;
}
/* Step 2: write here */`, test: 'return sheet("@page {\\n  size: A4;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.45;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  padding: 22mm 20mm;\\n  display: flex;\\n  flex-direction: column;\\n  font: 11pt/1.5 system-ui;\\n  color: #23303f;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n}\\n.logo {\\n  font-size: 26pt;\\n  color: #b5542a;\\n}\\nheader p {\\n  text-align: right;\\n  margin: 0;\\n}");', solution: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.45;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 22mm 20mm;
  display: flex;
  flex-direction: column;
  font: 11pt/1.5 system-ui;
  color: #23303f;
}
header {
  display: flex;
  justify-content: space-between;
}
.logo {
  font-size: 26pt;
  color: #b5542a;
}
header p {
  text-align: right;
  margin: 0;
}` } },
    { exercise: { task: { en: '**Step 3.** `.to` has the margin `24mm 0 16mm`. The table: full width, lines joined.', hi: '**Step 3.** `.to` par margin `24mm 0 16mm`. Table: poori chaudai, judi lines.' }, html: '<section class="sheet"><header><b class="logo">Kiln Street</b><p>Invoice 2027-04<br>9 May 2027</p></header><p class="to">Fort Hotel<br>Kochi</p><table><thead><tr><th>Thing</th><th>Pieces</th><th>Price</th><th>Sum</th></tr></thead><tbody><tr><td>Morning cup</td><td>40</td><td>350</td><td>14,000</td></tr><tr><td>Water jug</td><td>6</td><td>900</td><td>5,400</td></tr></tbody><tfoot><tr><td colspan="3">Together</td><td>₹19,400</td></tr></tfoot></table><footer>Thank you. Please pay within 14 days.</footer></section>', starter: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.45;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 22mm 20mm;
  display: flex;
  flex-direction: column;
  font: 11pt/1.5 system-ui;
  color: #23303f;
}
header {
  display: flex;
  justify-content: space-between;
}
.logo {
  font-size: 26pt;
  color: #b5542a;
}
header p {
  text-align: right;
  margin: 0;
}
/* Step 3: write here */`, test: 'return sheet("@page {\\n  size: A4;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.45;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  padding: 22mm 20mm;\\n  display: flex;\\n  flex-direction: column;\\n  font: 11pt/1.5 system-ui;\\n  color: #23303f;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n}\\n.logo {\\n  font-size: 26pt;\\n  color: #b5542a;\\n}\\nheader p {\\n  text-align: right;\\n  margin: 0;\\n}\\n.to {\\n  margin: 24mm 0 16mm;\\n}\\ntable {\\n  width: 100%;\\n  border-collapse: collapse;\\n}");', solution: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.45;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 22mm 20mm;
  display: flex;
  flex-direction: column;
  font: 11pt/1.5 system-ui;
  color: #23303f;
}
header {
  display: flex;
  justify-content: space-between;
}
.logo {
  font-size: 26pt;
  color: #b5542a;
}
header p {
  text-align: right;
  margin: 0;
}
.to {
  margin: 24mm 0 16mm;
}
table {
  width: 100%;
  border-collapse: collapse;
}` } },
    { exercise: { task: { en: '**Step 4.** Cells: padding `3.5mm 2mm`, left, line below `0.3mm solid #d9cfc4`. Head cells: ground `#b5542a`, `white`, printed exactly. From the second cell on (`:nth-child(n + 2)`) everything on the right.', hi: '**Step 4.** Cells: padding `3.5mm 2mm`, left, neeche line `0.3mm solid #d9cfc4`. Head cells: zameen `#b5542a`, `white`, bilkul waisa print. Doosre cell se (`:nth-child(n + 2)`) sab right.' }, html: '<section class="sheet"><header><b class="logo">Kiln Street</b><p>Invoice 2027-04<br>9 May 2027</p></header><p class="to">Fort Hotel<br>Kochi</p><table><thead><tr><th>Thing</th><th>Pieces</th><th>Price</th><th>Sum</th></tr></thead><tbody><tr><td>Morning cup</td><td>40</td><td>350</td><td>14,000</td></tr><tr><td>Water jug</td><td>6</td><td>900</td><td>5,400</td></tr></tbody><tfoot><tr><td colspan="3">Together</td><td>₹19,400</td></tr></tfoot></table><footer>Thank you. Please pay within 14 days.</footer></section>', starter: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.45;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 22mm 20mm;
  display: flex;
  flex-direction: column;
  font: 11pt/1.5 system-ui;
  color: #23303f;
}
header {
  display: flex;
  justify-content: space-between;
}
.logo {
  font-size: 26pt;
  color: #b5542a;
}
header p {
  text-align: right;
  margin: 0;
}
.to {
  margin: 24mm 0 16mm;
}
table {
  width: 100%;
  border-collapse: collapse;
}
/* Step 4: write here */`, test: 'return sheet("@page {\\n  size: A4;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.45;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  padding: 22mm 20mm;\\n  display: flex;\\n  flex-direction: column;\\n  font: 11pt/1.5 system-ui;\\n  color: #23303f;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n}\\n.logo {\\n  font-size: 26pt;\\n  color: #b5542a;\\n}\\nheader p {\\n  text-align: right;\\n  margin: 0;\\n}\\n.to {\\n  margin: 24mm 0 16mm;\\n}\\ntable {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 3.5mm 2mm;\\n  text-align: left;\\n  border-bottom: 0.3mm solid #d9cfc4;\\n}\\nth {\\n  background: #b5542a;\\n  color: white;\\n  print-color-adjust: exact;\\n}\\nth:nth-child(n + 2), td:nth-child(n + 2) {\\n  text-align: right;\\n}");', solution: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.45;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 22mm 20mm;
  display: flex;
  flex-direction: column;
  font: 11pt/1.5 system-ui;
  color: #23303f;
}
header {
  display: flex;
  justify-content: space-between;
}
.logo {
  font-size: 26pt;
  color: #b5542a;
}
header p {
  text-align: right;
  margin: 0;
}
.to {
  margin: 24mm 0 16mm;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 3.5mm 2mm;
  text-align: left;
  border-bottom: 0.3mm solid #d9cfc4;
}
th {
  background: #b5542a;
  color: white;
  print-color-adjust: exact;
}
th:nth-child(n + 2), td:nth-child(n + 2) {
  text-align: right;
}` } },
    { exercise: { task: { en: '**Step 5.** The sum: `tfoot td` `14pt`, bold (700), on the right, without a line. The `footer` is pushed to the bottom (`margin-top: auto`), `#8a7c6e`.', hi: '**Step 5.** Jod: `tfoot td` `14pt`, bold (700), right mein, bina line. `footer` neeche dhakela (`margin-top: auto`), `#8a7c6e`.' }, html: '<section class="sheet"><header><b class="logo">Kiln Street</b><p>Invoice 2027-04<br>9 May 2027</p></header><p class="to">Fort Hotel<br>Kochi</p><table><thead><tr><th>Thing</th><th>Pieces</th><th>Price</th><th>Sum</th></tr></thead><tbody><tr><td>Morning cup</td><td>40</td><td>350</td><td>14,000</td></tr><tr><td>Water jug</td><td>6</td><td>900</td><td>5,400</td></tr></tbody><tfoot><tr><td colspan="3">Together</td><td>₹19,400</td></tr></tfoot></table><footer>Thank you. Please pay within 14 days.</footer></section>', starter: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.45;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 22mm 20mm;
  display: flex;
  flex-direction: column;
  font: 11pt/1.5 system-ui;
  color: #23303f;
}
header {
  display: flex;
  justify-content: space-between;
}
.logo {
  font-size: 26pt;
  color: #b5542a;
}
header p {
  text-align: right;
  margin: 0;
}
.to {
  margin: 24mm 0 16mm;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 3.5mm 2mm;
  text-align: left;
  border-bottom: 0.3mm solid #d9cfc4;
}
th {
  background: #b5542a;
  color: white;
  print-color-adjust: exact;
}
th:nth-child(n + 2), td:nth-child(n + 2) {
  text-align: right;
}
/* Step 5: write here */`, test: 'return sheet("@page {\\n  size: A4;\\n  margin: 0;\\n}\\n@media screen {\\n  body {\\n    zoom: 0.45;\\n  }\\n}\\n.sheet {\\n  width: 210mm;\\n  height: 296.8mm;\\n  box-sizing: border-box;\\n  padding: 22mm 20mm;\\n  display: flex;\\n  flex-direction: column;\\n  font: 11pt/1.5 system-ui;\\n  color: #23303f;\\n}\\nheader {\\n  display: flex;\\n  justify-content: space-between;\\n}\\n.logo {\\n  font-size: 26pt;\\n  color: #b5542a;\\n}\\nheader p {\\n  text-align: right;\\n  margin: 0;\\n}\\n.to {\\n  margin: 24mm 0 16mm;\\n}\\ntable {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 3.5mm 2mm;\\n  text-align: left;\\n  border-bottom: 0.3mm solid #d9cfc4;\\n}\\nth {\\n  background: #b5542a;\\n  color: white;\\n  print-color-adjust: exact;\\n}\\nth:nth-child(n + 2), td:nth-child(n + 2) {\\n  text-align: right;\\n}\\ntfoot td {\\n  font-size: 14pt;\\n  font-weight: 700;\\n  text-align: right;\\n  border-bottom: 0;\\n}\\nfooter {\\n  margin-top: auto;\\n  color: #8a7c6e;\\n}");', solution: `@page {
  size: A4;
  margin: 0;
}
@media screen {
  body {
    zoom: 0.45;
  }
}
.sheet {
  width: 210mm;
  height: 296.8mm;
  box-sizing: border-box;
  padding: 22mm 20mm;
  display: flex;
  flex-direction: column;
  font: 11pt/1.5 system-ui;
  color: #23303f;
}
header {
  display: flex;
  justify-content: space-between;
}
.logo {
  font-size: 26pt;
  color: #b5542a;
}
header p {
  text-align: right;
  margin: 0;
}
.to {
  margin: 24mm 0 16mm;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 3.5mm 2mm;
  text-align: left;
  border-bottom: 0.3mm solid #d9cfc4;
}
th {
  background: #b5542a;
  color: white;
  print-color-adjust: exact;
}
th:nth-child(n + 2), td:nth-child(n + 2) {
  text-align: right;
}
tfoot td {
  font-size: 14pt;
  font-weight: 700;
  text-align: right;
  border-bottom: 0;
}
footer {
  margin-top: auto;
  color: #8a7c6e;
}` } },
  ],
};
