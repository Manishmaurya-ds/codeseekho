export default {
  id: 'pdf-bulk',
  title: { en: 'A hundred PDFs from one list', hi: 'Ek list se sau PDF' },
  blocks: [
    { en: `Certificates for a whole school, salary slips for a company, address labels for wedding invitations: nobody types that by hand. The data stands in a table (Excel, Google Sheets), you copy it, and the page makes one sheet per line. This is called **mail merge**, and it is one of the most useful things you can offer to an office.

A copied table is text: one line per row, the cells parted by a tab (from a sheet) or a comma (a CSV file).`, hi: `Poore school ke certificate, company ki salary slips, shaadi ke cards ke address label: koi haath se nahi likhta. Data table mein hota hai (Excel, Google Sheets), tum copy karte ho, aur page har line ki ek sheet banata hai. Ise **mail merge** kehte hain, aur office ke liye ye sabse kaam ki cheezon mein hai.

Copy ki hui table sirf text hai: har row ek line, cells ke beech tab (sheet se) ya comma (CSV file).` },
    { title: { en: 'Salary slips from a pasted table', hi: 'Paste ki hui table se salary slips' }, code: `<style>
  @page { size: A5 landscape; margin: 0; }
  body { font: 11pt/1.6 system-ui, sans-serif; margin: 0; }
  .slip { height: 147.8mm; box-sizing: border-box; padding: 14mm; break-after: page; }
  .slip h2 { margin: 0; color: #0b3954; }
  .slip table { width: 100%; border-collapse: collapse; }
  .slip td { border-bottom: 0.3mm solid #c9d6de; padding: 2mm 0; }
  .slip td:last-child { text-align: right; }
  textarea { width: 100%; height: 110px; box-sizing: border-box; }
  @media print { .tool { display: none; } }
  @media screen { #out { zoom: 0.5; } }
</style>
<div class="tool">
  <p>Name, basic, allowance, tax</p>
  <textarea id="data" aria-label="Table">Asha Verma, 32000, 8000, 2100
Omar Khan, 28000, 6500, 1500
Meena Iyer, 41000, 9000, 4300</textarea>
  <button onclick="make()">Make slips</button> <button onclick="print()">Save as PDF</button>
</div>
<div id="out"></div>
<script>
  const money = (n) => '₹' + n.toLocaleString('en-IN');
  function make() {
    const people = data.value.trim().split('\\n').map((line) => line.split(/\\t|,/).map((x) => x.trim()));
    out.innerHTML = people.map(([name, ...numbers]) => {
      const [basic, extra, tax] = numbers.map(Number);
      return \`<section class="slip"><h2>Salary slip, January 2027</h2><p>\${name}</p>
        <table><tr><td>Basic</td><td>\${money(basic)}</td></tr><tr><td>Allowance</td><td>\${money(extra)}</td></tr>
        <tr><td>Tax</td><td>-\${money(tax)}</td></tr><tr><td><b>To the bank</b></td><td><b>\${money(basic + extra - tax)}</b></td></tr></table></section>\`;
    }).join('');
  }
  make();
</script>` },
    { how: { en: `1. \`split('\\n')\` makes lines, \`split(/\\t|,/)\` cuts every line at a tab or a comma. \`trim()\` takes the spaces off.
2. \`([name, ...numbers])\` takes the first cell as the name and all others as a list.
3. \`map(Number)\` turns the texts into numbers, otherwise \`+\` would glue them together.
4. Each person becomes one \`.slip\` with a page break after it. Three lines make three pages, three hundred lines make three hundred.`, hi: `1. \`split('\\n')\` lines banata hai, \`split(/\\t|,/)\` har line ko tab ya comma par kaatta hai. \`trim()\` space hataata hai.
2. \`([name, ...numbers])\` pehla cell naam, baaki sab list.
3. \`map(Number)\` text ko number banata hai, warna \`+\` unhe chipka deta.
4. Har insaan ek \`.slip\`, uske baad page break. Teen line se teen page, teen sau line se teen sau.` } },
    { warn: { en: 'Salaries, addresses and marks are private. A page like this works completely on the own computer. Never send such lists to a server you do not control.', hi: 'Salary, address aur marks private hain. Aisa page poora apne computer par chalta hai. Aisi list kabhi aise server ko mat bhejo jo tumhare control mein nahi.' } },
    { exercise: { task: { en: `\`rows(text)\` turns pasted text into a list of lists: \`rows('a, 1\\nb, 2')\` gives \`[['a', '1'], ['b', '2']]\`. Empty lines are left out.`, hi: `\`rows(text)\` paste kiye text ko lists ki list banaye: \`rows('a, 1\\nb, 2')\` de \`[['a', '1'], ['b', '2']]\`. Khaali lines chhodo.` }, starter: `<p>Text to table</p>
<script>
  function rows(text) {

  }
</script>`, test: `return ck([["js:JSON.stringify(rows('a, 1\\\\nb, 2')) === '[[\\"a\\",\\"1\\"],[\\"b\\",\\"2\\"]]'","rows('a, 1\\\\nb, 2') should be [['a', '1'], ['b', '2']]","rows('a, 1\\\\nb, 2') ye ho: [['a', '1'], ['b', '2']]"],["js:rows('a,1\\\\n\\\\n  \\\\nb,2\\\\n').length === 2","Leave out empty lines.","Khaali lines chhodo."]]);`, solution: `<p>Text to table</p>
<script>
  function rows(text) {
    return text.split('\\n').filter((l) => l.trim()).map((l) => l.split(',').map((x) => x.trim()));
  }
</script>` } },
    { exercise: { task: { en: `\`objects(text)\`: the first line holds the names. \`objects('name,city\\nAsha,Pune')\` gives \`[{ name: 'Asha', city: 'Pune' }]\`.`, hi: `\`objects(text)\`: pehli line mein naam. \`objects('name,city\\nAsha,Pune')\` de \`[{ name: 'Asha', city: 'Pune' }]\`.` }, starter: `<p>CSV to objects</p>
<script>
  function objects(text) {

  }
</script>`, test: `return ck([["js:JSON.stringify(objects('name,city\\\\nAsha,Pune\\\\nOmar,Agra')) === '[{\\"name\\":\\"Asha\\",\\"city\\":\\"Pune\\"},{\\"name\\":\\"Omar\\",\\"city\\":\\"Agra\\"}]'","Two lines after the head should give two objects.","Head ke baad do line se do object."],["js:objects('a,b,c\\\\n1,2,3')[0].c === '3'","It should work with any names.","Kisi bhi naam ke saath chale."]]);`, solution: `<p>CSV to objects</p>
<script>
  function objects(text) {
    const [head, ...body] = text.trim().split('\\n').map((l) => l.split(','));
    return body.map((cells) => Object.fromEntries(head.map((name, i) => [name, cells[i]])));
  }
</script>` } },
    { exercise: { task: { en: `\`fill(template, person)\` replaces every \`{name}\` in a text by the value: \`fill('Dear {name} from {city}', { name: 'Asha', city: 'Pune' })\` gives \`Dear Asha from Pune\`.`, hi: `\`fill(template, person)\` text ke har \`{name}\` ko value se badle: \`fill('Dear {name} from {city}', { name: 'Asha', city: 'Pune' })\` de \`Dear Asha from Pune\`.` }, starter: `<p>Mail merge</p>
<script>
  function fill(template, person) {

  }
</script>`, test: `return ck([["js:fill('Dear {name} from {city}', { name: 'Asha', city: 'Pune' }) === 'Dear Asha from Pune'","The example should give: Dear Asha from Pune","Example se: Dear Asha from Pune"],["js:fill('{a}{a}{b}', { a: 1, b: 2 }) === '112'","The same name may appear several times.","Wahi naam kai baar aa sakta hai."]]);`, solution: `<p>Mail merge</p>
<script>
  function fill(template, person) {
    return template.replace(/\\{(\\w+)\\}/g, (_, key) => person[key]);
  }
</script>`, hint: { en: '`replace` may take a function: `replace(/\\{(\\w+)\\}/g, (all, key) => person[key])`.', hi: '`replace` function bhi leta hai: `replace(/\\{(\\w+)\\}/g, (all, key) => person[key])`.' } } },
    { exercise: { task: { en: '**Address labels.** 24 labels on an A4 page: `@page` A4 without margin. `.labels` is a grid with 3 equal columns and rows of 37mm (`grid-auto-rows: 37mm`). `.labels div` has 6mm of padding, hides what sticks out and never breaks.', hi: '**Address labels.** A4 par 24 label: `@page` A4, margin 0. `.labels` 3 barabar columns ka grid, rows 37mm (`grid-auto-rows: 37mm`). `.labels div` padding 6mm, bahar ka hissa chhupaye, na toote.' }, starter: `<div class="labels">
  <div>Asha Verma<br>14 Lake Road<br>Bhopal</div>
  <div>Omar Khan<br>3 Fort Street<br>Jaipur</div>
</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  .labels { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 37mm; }\\n  .labels div { padding: 6mm; overflow: hidden; break-inside: avoid; }\\n\\u003c/style>\\n\\u003cdiv class=\\"labels\\">\\n  \\u003cdiv>Asha Verma\\u003cbr>14 Lake Road\\u003cbr>Bhopal\\u003c/div>\\n  \\u003cdiv>Omar Khan\\u003cbr>3 Fort Street\\u003cbr>Jaipur\\u003c/div>\\n\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  .labels { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 37mm; }
  .labels div { padding: 6mm; overflow: hidden; break-inside: avoid; }
</style>
<div class="labels">
  <div>Asha Verma<br>14 Lake Road<br>Bhopal</div>
  <div>Omar Khan<br>3 Fort Street<br>Jaipur</div>
</div>` } },
    { exercise: { task: { en: '**Running numbers.** Tokens for a queue: fill `#t` with 100 `div` from `001` to `100`, always three digits.', hi: '**Chalte number.** Line ke tokens: `#t` mein 100 `div`, `001` se `100`, hamesha teen digit.' }, starter: `<div id="t"></div>
<script>

</script>`, test: `return ck([["js:$$('#t div').length === 100 && $$('#t div')[0].textContent.trim() === '001' && $$('#t div')[41].textContent.trim() === '042' && $$('#t div')[99].textContent.trim() === '100'","100 tokens: 001, 002 … 042 … 100.","100 token: 001, 002 … 042 … 100."]]);`, solution: `<div id="t"></div>
<script>
  t.innerHTML = Array.from({ length: 100 }, (_, i) => \`<div>\${String(i + 1).padStart(3, '0')}</div>\`).join('');
</script>` } },
    { exercise: { task: { en: '**Read a file.** When a CSV file is chosen in `#f`, `#count` shows how many lines it has (without empty ones). Read it with `await file.text()`.', hi: '**File padho.** `#f` mein CSV file chunne par `#count` mein lines ki ginti (khaali chhod ke). `await file.text()` se padho.' }, starter: `<input type="file" id="f" accept=".csv" aria-label="CSV file">
<p id="count"></p>
<script>

</script>`, test: `return ck([["src:/\\\\.files\\\\[0\\\\]|\\\\.files\\\\)|\\\\[file\\\\]/","Take the first file: f.files[0]","Pehli file lo: f.files[0]"],["src:/\\\\.text\\\\(\\\\)|FileReader/","Read it with await file.text()","await file.text() se padho"],["src:/onchange|['\\"]change['\\"]/","Listen for change.","change suno."],["src:/split\\\\(/","Cut the text into lines with split.","split se text ko lines mein kaato."]]);`, solution: `<input type="file" id="f" accept=".csv" aria-label="CSV file">
<p id="count"></p>
<script>
  f.onchange = async () => {
    const text = await f.files[0].text();
    count.textContent = text.split('\\n').filter((l) => l.trim()).length;
  };
</script>` } },
  ],
};
