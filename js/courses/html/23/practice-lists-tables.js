export default {
  id: 'practice-lists-tables',
  title: { en: 'Practice: lists and tables', hi: 'Practice: lists aur tables' },
  blocks: [
    { en: `A solved task: "A table with 3 columns. The first row is one heading \`Menu\` over all columns. The second row: \`S\`, \`M\`, \`L\`."

1. Count the columns: 3.
2. Row one: one heading cell that takes 3 places: \`<th colspan="3">Menu</th>\`.
3. Row two: three normal cells. 1 + 1 + 1 = 3. Fine.`, hi: `Solve kiya task: "3 columns ki table. Pehli row saare columns par ek heading \`Menu\`. Doosri row: \`S\`, \`M\`, \`L\`."

1. Columns gino: 3.
2. Row ek: ek heading cell jo 3 jagah le: \`<th colspan="3">Menu</th>\`.
3. Row do: teen normal cells. 1 + 1 + 1 = 3. Sahi.` },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: `<table border="1">
  <tr><th colspan="3">Menu</th></tr>
  <tr><td>S</td><td>M</td><td>L</td></tr>
</table>` },
    { h: { en: 'Lists', hi: 'Lists' } },
    { exercise: { task: { en: 'Write a bullet list: `Hockey`, `Kabaddi`, `Badminton`.', hi: 'Bullet list: `Hockey`, `Kabaddi`, `Badminton`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\u003cli>Hockey\\u003c/li>\\u003cli>Kabaddi\\u003c/li>\\u003cli>Badminton\\u003c/li>\\u003c/ul>");', solution: '<ul><li>Hockey</li><li>Kabaddi</li><li>Badminton</li></ul>' } },
    { exercise: { task: { en: 'Write a numbered list: `Wake up`, `Brush`, `Breakfast`.', hi: 'Number wali list: `Wake up`, `Brush`, `Breakfast`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col>\\u003cli>Wake up\\u003c/li>\\u003cli>Brush\\u003c/li>\\u003cli>Breakfast\\u003c/li>\\u003c/ol>");', solution: '<ol><li>Wake up</li><li>Brush</li><li>Breakfast</li></ol>' } },
    { exercise: { task: { en: 'Write a list with small letters (a, b, c): `North`, `East`, `West`.', hi: 'Chhote aksharon (a, b, c) ki list: `North`, `East`, `West`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col type=\\"a\\">\\u003cli>North\\u003c/li>\\u003cli>East\\u003c/li>\\u003cli>West\\u003c/li>\\u003c/ol>");', solution: '<ol type="a"><li>North</li><li>East</li><li>West</li></ol>' } },
    { exercise: { task: { en: 'A list that counts 10, 9, 8: `Mercury`, `Venus`, `Earth`.', hi: '10, 9, 8 ginne wali list: `Mercury`, `Venus`, `Earth`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col reversed start=\\"10\\">\\u003cli>Mercury\\u003c/li>\\u003cli>Venus\\u003c/li>\\u003cli>Earth\\u003c/li>\\u003c/ol>");', solution: '<ol reversed start="10"><li>Mercury</li><li>Venus</li><li>Earth</li></ol>' } },
    { exercise: { task: { en: 'A to-do list with checkboxes: two items, each with a checkbox in a label: ` Milk` (ticked) and ` Eggs`.', hi: 'Checkbox wali to-do list: do items, har ek mein label mein checkbox: ` Milk` (tick) aur ` Eggs`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\n  \\u003cli>\\u003clabel>\\u003cinput type=\\"checkbox\\" checked> Milk\\u003c/label>\\u003c/li>\\n  \\u003cli>\\u003clabel>\\u003cinput type=\\"checkbox\\"> Eggs\\u003c/label>\\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li><label><input type="checkbox" checked> Milk</label></li>
  <li><label><input type="checkbox"> Eggs</label></li>
</ul>` } },
    { exercise: { task: { en: 'A bullet list where `Drinks` has an inner numbered list with `Lassi` and `Sherbet`, and `Snacks` has none.', hi: 'Bullet list: `Drinks` ke andar number wali list `Lassi`, `Sherbet`; `Snacks` mein kuch nahi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\n  \\u003cli>Drinks\\n    \\u003col>\\u003cli>Lassi\\u003c/li>\\u003cli>Sherbet\\u003c/li>\\u003c/ol>\\n  \\u003c/li>\\n  \\u003cli>Snacks\\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li>Drinks
    <ol><li>Lassi</li><li>Sherbet</li></ol>
  </li>
  <li>Snacks</li>
</ul>` } },
    { exercise: { task: { en: 'A description list for two animals: `Gharial` / `A crocodile with a long, thin snout`, `Chinkara` / `A small desert gazelle`.', hi: 'Do jaanwaron ki description list: `Gharial` / `A crocodile with a long, thin snout`, `Chinkara` / `A small desert gazelle`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdl>\\n  \\u003cdt>Gharial\\u003c/dt>\\u003cdd>A crocodile with a long, thin snout\\u003c/dd>\\n  \\u003cdt>Chinkara\\u003c/dt>\\u003cdd>A small desert gazelle\\u003c/dd>\\n\\u003c/dl>");', solution: `<dl>
  <dt>Gharial</dt><dd>A crocodile with a long, thin snout</dd>
  <dt>Chinkara</dt><dd>A small desert gazelle</dd>
</dl>` } },
    { exercise: { task: { en: 'A list where every item is a paragraph and a link: `Taj Mahal` (`taj.html`) and `Red Fort` (`fort.html`), the paragraphs `Agra` and `Delhi` below the links.', hi: 'List jisme har item link aur paragraph: `Taj Mahal` (`taj.html`), `Red Fort` (`fort.html`), links ke neeche paragraph `Agra` aur `Delhi`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\n  \\u003cli>\\u003ca href=\\"taj.html\\">Taj Mahal\\u003c/a>\\u003cp>Agra\\u003c/p>\\u003c/li>\\n  \\u003cli>\\u003ca href=\\"fort.html\\">Red Fort\\u003c/a>\\u003cp>Delhi\\u003c/p>\\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li><a href="taj.html">Taj Mahal</a><p>Agra</p></li>
  <li><a href="fort.html">Red Fort</a><p>Delhi</p></li>
</ul>` } },
    { exercise: { task: { en: 'Emoji bullets: `ul` gets `list-style-type: "🌿 "`.', hi: 'Emoji bullets: `ul` ko `list-style-type: "🌿 "`.' }, starter: `<style>

</style>
<ul><li>Mint</li><li>Basil</li></ul>`, test: 'return same("\\u003cstyle>\\n  ul { list-style-type: \\"🌿 \\"; }\\n\\u003c/style>\\n\\u003cul>\\u003cli>Mint\\u003c/li>\\u003cli>Basil\\u003c/li>\\u003c/ul>");', solution: `<style>
  ul { list-style-type: "🌿 "; }
</style>
<ul><li>Mint</li><li>Basil</li></ul>` } },
    { exercise: { task: { en: 'Turn the comma list into a real bullet list, sorted by the alphabet.', hi: 'Comma wali list ko asli bullet list banao, alphabet ke order mein.' }, starter: '<p>Rose, Lily, Jasmine, Marigold</p>', test: 'return same("\\u003cul>\\n  \\u003cli>Jasmine\\u003c/li>\\n  \\u003cli>Lily\\u003c/li>\\n  \\u003cli>Marigold\\u003c/li>\\n  \\u003cli>Rose\\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li>Jasmine</li>
  <li>Lily</li>
  <li>Marigold</li>
  <li>Rose</li>
</ul>` } },
    { exercise: { task: { en: 'A list in two columns: `ul` with `columns: 2`.', hi: 'Do columns ki list: `ul` par `columns: 2`.' }, starter: `<style>

</style>
<ul><li>Goa</li><li>Assam</li><li>Bihar</li><li>Kerala</li><li>Punjab</li><li>Sikkim</li></ul>`, test: 'return same("\\u003cstyle>\\n  ul { columns: 2; }\\n\\u003c/style>\\n\\u003cul>\\u003cli>Goa\\u003c/li>\\u003cli>Assam\\u003c/li>\\u003cli>Bihar\\u003c/li>\\u003cli>Kerala\\u003c/li>\\u003cli>Punjab\\u003c/li>\\u003cli>Sikkim\\u003c/li>\\u003c/ul>");', solution: `<style>
  ul { columns: 2; }
</style>
<ul><li>Goa</li><li>Assam</li><li>Bihar</li><li>Kerala</li><li>Punjab</li><li>Sikkim</li></ul>` } },
    { exercise: { task: { en: 'Numbers with two levels by CSS: `ol` gets `list-style: none` and `counter-reset: n`, `li` gets `counter-increment: n`, and `li::before` shows `counters(n, ".") " "`.', hi: 'CSS se do level ke numbers: `ol` `list-style: none`, `counter-reset: n`; `li` `counter-increment: n`; `li::before` `counters(n, ".") " "`.' }, starter: `<style>

</style>
<ol><li>Law<ol><li>Sentence one</li><li>Sentence two</li></ol></li><li>Order</li></ol>`, test: 'return same("\\u003cstyle>\\n  ol { list-style: none; counter-reset: n; }\\n  li { counter-increment: n; }\\n  li::before { content: counters(n, \\".\\") \\" \\"; }\\n\\u003c/style>\\n\\u003col>\\u003cli>Law\\u003col>\\u003cli>Sentence one\\u003c/li>\\u003cli>Sentence two\\u003c/li>\\u003c/ol>\\u003c/li>\\u003cli>Order\\u003c/li>\\u003c/ol>");', solution: `<style>
  ol { list-style: none; counter-reset: n; }
  li { counter-increment: n; }
  li::before { content: counters(n, ".") " "; }
</style>
<ol><li>Law<ol><li>Sentence one</li><li>Sentence two</li></ol></li><li>Order</li></ol>` } },
    { h: { en: 'Tables', hi: 'Tables' } },
    { exercise: { task: { en: 'One row, three cells: `Red`, `Green`, `Blue`.', hi: 'Ek row, teen cells: `Red`, `Green`, `Blue`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\u003ctr>\\u003ctd>Red\\u003c/td>\\u003ctd>Green\\u003c/td>\\u003ctd>Blue\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><td>Red</td><td>Green</td><td>Blue</td></tr></table>' } },
    { exercise: { task: { en: 'Three rows, one cell each: `Top`, `Middle`, `Bottom`.', hi: 'Teen rows, har ek mein ek cell: `Top`, `Middle`, `Bottom`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\u003ctr>\\u003ctd>Top\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Middle\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Bottom\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><td>Top</td></tr><tr><td>Middle</td></tr><tr><td>Bottom</td></tr></table>' } },
    { exercise: { task: { en: 'A table with headings `River` and `Length`, rows `Ganga` `2525 km` and `Godavari` `1465 km`.', hi: 'Headings `River` aur `Length`, rows `Ganga` `2525 km` aur `Godavari` `1465 km` ki table.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>River\\u003c/th>\\u003cth>Length\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Ganga\\u003c/td>\\u003ctd>2525 km\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Godavari\\u003c/td>\\u003ctd>1465 km\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>River</th><th>Length</th></tr>
  <tr><td>Ganga</td><td>2525 km</td></tr>
  <tr><td>Godavari</td><td>1465 km</td></tr>
</table>` } },
    { exercise: { task: { en: 'Headings on the left: row 1 `Name` (heading) `Sonu`, row 2 `Age` (heading) `14`, row 3 `Town` (heading) `Alwar`.', hi: 'Headings left mein: row 1 `Name` (heading) `Sonu`, row 2 `Age` (heading) `14`, row 3 `Town` (heading) `Alwar`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>Name\\u003c/th>\\u003ctd>Sonu\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003cth>Age\\u003c/th>\\u003ctd>14\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003cth>Town\\u003c/th>\\u003ctd>Alwar\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>Name</th><td>Sonu</td></tr>
  <tr><th>Age</th><td>14</td></tr>
  <tr><th>Town</th><td>Alwar</td></tr>
</table>` } },
    { exercise: { task: { en: 'The same facts as three columns: turn the table around, so that the headings stand on top.', hi: 'Wahi facts teen columns mein: table ghumao taaki headings upar hon.' }, starter: `<table>
  <tr><th>Item</th><td>Lamp</td></tr>
  <tr><th>Price</th><td>₹300</td></tr>
  <tr><th>Stock</th><td>12</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>Item\\u003c/th>\\u003cth>Price\\u003c/th>\\u003cth>Stock\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Lamp\\u003c/td>\\u003ctd>₹300\\u003c/td>\\u003ctd>12\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>Item</th><th>Price</th><th>Stock</th></tr>
  <tr><td>Lamp</td><td>₹300</td><td>12</td></tr>
</table>` } },
    { exercise: { task: { en: 'Row 1: `Breakfast` over 2 columns. Row 2: `Tea`, `Toast`.', hi: 'Row 1: `Breakfast` 2 columns par. Row 2: `Tea`, `Toast`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003ctd colspan=\\"2\\">Breakfast\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Tea\\u003c/td>\\u003ctd>Toast\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><td colspan="2">Breakfast</td></tr>
  <tr><td>Tea</td><td>Toast</td></tr>
</table>` } },
    { exercise: { task: { en: '`Winter` is a heading over the rows `December` and `January` (one more cell in each row).', hi: '`Winter` heading, rows `December` aur `January` par (har row mein ek aur cell).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth rowspan=\\"2\\">Winter\\u003c/th>\\u003ctd>December\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>January\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th rowspan="2">Winter</th><td>December</td></tr>
  <tr><td>January</td></tr>
</table>` } },
    { exercise: { task: { en: 'A 3 × 3 table where the middle cell of the first row reaches down to the last row. Row 1: `A`, `B`, `C`; row 2: `D`, `E`; row 3: `F`, `G`.', hi: '3 × 3 table jisme pehli row ka beech wala cell aakhri row tak. Row 1: `A`, `B`, `C`; row 2: `D`, `E`; row 3: `F`, `G`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003ctd>A\\u003c/td>\\u003ctd rowspan=\\"3\\">B\\u003c/td>\\u003ctd>C\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>D\\u003c/td>\\u003ctd>E\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>F\\u003c/td>\\u003ctd>G\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><td>A</td><td rowspan="3">B</td><td>C</td></tr>
  <tr><td>D</td><td>E</td></tr>
  <tr><td>F</td><td>G</td></tr>
</table>` } },
    { exercise: { task: { en: 'This table has a hole: one row has a cell too few. `Total` should reach over the first two columns.', hi: 'Table mein chhed hai: ek row mein cell kam hai. `Total` pehle do columns par ho.' }, starter: `<table>
  <tr><th>Item</th><th>Qty</th><th>Sum</th></tr>
  <tr><td>Pen</td><td>4</td><td>40</td></tr>
  <tr><td>Total</td><td>40</td></tr>
</table>`, test: 'return same("\\u003ctable>\\n  \\u003ctr>\\u003cth>Item\\u003c/th>\\u003cth>Qty\\u003c/th>\\u003cth>Sum\\u003c/th>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>Pen\\u003c/td>\\u003ctd>4\\u003c/td>\\u003ctd>40\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd colspan=\\"2\\">Total\\u003c/td>\\u003ctd>40\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table>
  <tr><th>Item</th><th>Qty</th><th>Sum</th></tr>
  <tr><td>Pen</td><td>4</td><td>40</td></tr>
  <tr><td colspan="2">Total</td><td>40</td></tr>
</table>` } },
    { exercise: { task: { en: 'Give each price cell the right alignment: rule for `td + td` (every cell after another one): `text-align: right`.', hi: 'Har daam wale cell ko right karo: `td + td` (doosre ke baad wala har cell) ka rule: `text-align: right`.' }, starter: `<style>
  table { width: 240px; }
</style>
<table><tr><td>Rice</td><td>60</td></tr><tr><td>Oil</td><td>145</td></tr></table>`, test: 'return same("\\u003cstyle>\\n  table { width: 240px; }\\n  td + td { text-align: right; }\\n\\u003c/style>\\n\\u003ctable>\\u003ctr>\\u003ctd>Rice\\u003c/td>\\u003ctd>60\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Oil\\u003c/td>\\u003ctd>145\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: `<style>
  table { width: 240px; }
  td + td { text-align: right; }
</style>
<table><tr><td>Rice</td><td>60</td></tr><tr><td>Oil</td><td>145</td></tr></table>` } },
    { exercise: { task: { en: 'Only lines between the rows: `td` gets `border-bottom: 1px solid #ccc`, and the last row none (`tr:last-child td` with `border-bottom: 0`).', hi: 'Sirf rows ke beech lines: `td` ko `border-bottom: 1px solid #ccc`, aakhri row ko nahi (`tr:last-child td` par `border-bottom: 0`).' }, starter: `<style>
  table { border-collapse: collapse; }
</style>
<table><tr><td>One</td></tr><tr><td>Two</td></tr><tr><td>Three</td></tr></table>`, test: 'return same("\\u003cstyle>\\n  table { border-collapse: collapse; }\\n  td { border-bottom: 1px solid #ccc; }\\n  tr:last-child td { border-bottom: 0; }\\n\\u003c/style>\\n\\u003ctable>\\u003ctr>\\u003ctd>One\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Two\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Three\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: `<style>
  table { border-collapse: collapse; }
  td { border-bottom: 1px solid #ccc; }
  tr:last-child td { border-bottom: 0; }
</style>
<table><tr><td>One</td></tr><tr><td>Two</td></tr><tr><td>Three</td></tr></table>` } },
    { exercise: { task: { en: 'Round corners for a table: `table` gets `border-collapse: separate`, `border-spacing: 0`, `border-radius: 12px`, `overflow: hidden` and `border: 1px solid gray`.', hi: 'Table ke gol kone: `table` ko `border-collapse: separate`, `border-spacing: 0`, `border-radius: 12px`, `overflow: hidden`, `border: 1px solid gray`.' }, starter: `<style>

</style>
<table><tr><th>Mon</th><th>Tue</th></tr><tr><td>Yoga</td><td>Swim</td></tr></table>`, test: 'return same("\\u003cstyle>\\n  table { border-collapse: separate; border-spacing: 0; border-radius: 12px; overflow: hidden; border: 1px solid gray; }\\n\\u003c/style>\\n\\u003ctable>\\u003ctr>\\u003cth>Mon\\u003c/th>\\u003cth>Tue\\u003c/th>\\u003c/tr>\\u003ctr>\\u003ctd>Yoga\\u003c/td>\\u003ctd>Swim\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: `<style>
  table { border-collapse: separate; border-spacing: 0; border-radius: 12px; overflow: hidden; border: 1px solid gray; }
</style>
<table><tr><th>Mon</th><th>Tue</th></tr><tr><td>Yoga</td><td>Swim</td></tr></table>` } },
    { exercise: { task: { en: 'A complete table: caption `Rainfall in mm`; head `City`, `June`, `July` (all with `scope="col"`); body `Mumbai` (row heading with scope) `485` `617` and `Jaipur` (the same) `52` `190`.', hi: 'Poori table: caption `Rainfall in mm`; head `City`, `June`, `July` (sab `scope="col"`); body `Mumbai` (scope wali row heading) `485` `617` aur `Jaipur` (waise hi) `52` `190`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ccaption>Rainfall in mm\\u003c/caption>\\n  \\u003cthead>\\u003ctr>\\u003cth scope=\\"col\\">City\\u003c/th>\\u003cth scope=\\"col\\">June\\u003c/th>\\u003cth scope=\\"col\\">July\\u003c/th>\\u003c/tr>\\u003c/thead>\\n  \\u003ctbody>\\n    \\u003ctr>\\u003cth scope=\\"row\\">Mumbai\\u003c/th>\\u003ctd>485\\u003c/td>\\u003ctd>617\\u003c/td>\\u003c/tr>\\n    \\u003ctr>\\u003cth scope=\\"row\\">Jaipur\\u003c/th>\\u003ctd>52\\u003c/td>\\u003ctd>190\\u003c/td>\\u003c/tr>\\n  \\u003c/tbody>\\n\\u003c/table>");', solution: `<table>
  <caption>Rainfall in mm</caption>
  <thead><tr><th scope="col">City</th><th scope="col">June</th><th scope="col">July</th></tr></thead>
  <tbody>
    <tr><th scope="row">Mumbai</th><td>485</td><td>617</td></tr>
    <tr><th scope="row">Jaipur</th><td>52</td><td>190</td></tr>
  </tbody>
</table>` } },
    { exercise: { task: { en: 'A chessboard corner: a table with 2 rows of 2 empty cells. Rule: `td` is 40 × 40 pixels. The cells `tr:nth-child(odd) td:nth-child(even)` and `tr:nth-child(even) td:nth-child(odd)` are `black`.', hi: 'Shatranj ka kona: 2 rows, 2-2 khaali cells. Rule: `td` 40 × 40 pixel. `tr:nth-child(odd) td:nth-child(even)` aur `tr:nth-child(even) td:nth-child(odd)` `black`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  td { width: 40px; height: 40px; }\\n  tr:nth-child(odd) td:nth-child(even), tr:nth-child(even) td:nth-child(odd) { background: black; }\\n\\u003c/style>\\n\\u003ctable>\\n  \\u003ctr>\\u003ctd>\\u003c/td>\\u003ctd>\\u003c/td>\\u003c/tr>\\n  \\u003ctr>\\u003ctd>\\u003c/td>\\u003ctd>\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<style>
  td { width: 40px; height: 40px; }
  tr:nth-child(odd) td:nth-child(even), tr:nth-child(even) td:nth-child(odd) { background: black; }
</style>
<table>
  <tr><td></td><td></td></tr>
  <tr><td></td><td></td></tr>
</table>` } },
  ],
};
