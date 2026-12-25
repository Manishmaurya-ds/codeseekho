export default {
  id: 'pdf-with-javascript',
  title: { en: 'PDFs made by JavaScript', hi: 'JavaScript se bane PDF' },
  blocks: [
    { en: `One template, a list of names, and you get a hundred certificates in one PDF. That is what schools and offices really need.

The recipe:

1. Data: a list of objects.
2. A template: a function that turns one object into HTML.
3. \`map(...).join('')\` for all of them, put into the page with \`innerHTML\`.
4. \`window.print()\`.`, hi: `Ek template, naamon ki list, aur ek PDF mein sau certificates. School aur office ko asal mein yahi chahiye.

Tareeka:

1. Data: objects ki list.
2. Template: function jo ek object ko HTML banata hai.
3. Sab ke liye \`map(...).join('')\`, aur \`innerHTML\` se page mein.
4. \`window.print()\`.` },
    { title: { en: 'Certificates for a whole class', hi: 'Poori class ke certificates' }, code: `<style>
  @page { size: A5 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 147.8mm; break-after: page; padding: 10mm; background: #fffdf6; }
  .sheet:last-child { break-after: auto; }
  .in { height: 100%; border: 1.5mm double #b08d57; text-align: center; font-family: Georgia, serif; padding-top: 14mm; }
  .in h2 { font-size: 30pt; font-weight: 400; margin: 4mm; color: #7a5a1e; }
  @media screen { .sheet { zoom: 0.42; margin-bottom: 20px; } .bar { padding: 10px; } }
  @media print { .bar { display: none; } }
</style>
<div class="bar"><button onclick="window.print()">All as one PDF</button></div>
<div id="out"></div>
<script>
  const winners = [
    { name: 'Aditi Rao', event: 'Long jump', place: 1 },
    { name: 'Farhan Ali', event: 'Chess', place: 2 },
    { name: 'Joseph Kurian', event: 'Quiz', place: 3 },
  ];
  const medal = ['', '🥇', '🥈', '🥉'];
  const sheet = (w) => \`
    <div class="sheet"><div class="in">
      <div style="font-size: 34pt">\${medal[w.place]}</div>
      <p>This certificate goes to</p>
      <h2>\${w.name}</h2>
      <p>Place \${w.place} in \${w.event}</p>
    </div></div>\`;
  out.innerHTML = winners.map(sheet).join('');
</script>` },
    { how: { en: `1. \`winners\` holds the data. Add a line and you get one more page.
2. \`sheet(w)\` is the template. \`\${w.name}\` puts in the value.
3. \`map(sheet)\` makes a list of texts, \`join('')\` glues them together.
4. The bar with the button is hidden in the PDF.`, hi: `1. \`winners\` mein data hai. Ek line jodo, ek page aur.
2. \`sheet(w)\` template hai. \`\${w.name}\` value daalta hai.
3. \`map(sheet)\` text ki list banata hai, \`join('')\` jodta hai.
4. Button wali bar PDF mein chhupi hai.` } },
    { warn: { en: 'If names come from strangers (a form, a file), `innerHTML` can run hidden code. Then set the text with `textContent`, or clean it first. More in the security lesson.', hi: 'Agar naam anjaan logon se aate hain (form, file), toh `innerHTML` chhupa code chala sakta hai. Tab `textContent` se text do, ya pehle saaf karo. Security lesson mein aur.' } },
    { title: { en: 'Type and print: a letter from a form', hi: 'Likho aur print karo: form se chitthi' }, code: `<style>
  @page { size: A5; margin: 18mm; }
  body { font: 16px/1.7 Georgia, serif; }
  @media print { form { display: none; } }
</style>
<form>
  <input id="who" value="Mr. Iyer" aria-label="Name">
  <input id="days" type="number" value="3" aria-label="Days">
  <button type="button" onclick="window.print()">PDF</button>
</form>
<p id="today"></p>
<p>Dear <b id="a"></b>,</p>
<p>please allow me <b id="b"></b> days of leave, starting tomorrow.</p>
<p>Yours faithfully,<br>Kabir</p>
<script>
  const show = () => { a.textContent = who.value; b.textContent = days.value; };
  document.querySelector('form').oninput = show;
  today.textContent = new Date().toLocaleDateString('en-IN', { dateStyle: 'long' });
  show();
</script>` },
    { how: { en: 'Whatever you type appears in the letter at once. The form is not part of the PDF. With this idea you can build generators for letters, bills, admit cards and cards.', hi: 'Jo likhoge turant chitthi mein aata hai. Form PDF ka hissa nahi. Isi idea se letter, bill, admit card aur cards ke generator ban sakte hain.' } },
    { quiz: [{ q: { en: `? What does \`list.map(card).join('')\` do?`, hi: `\`list.map(card).join('')\` kya karta hai?` }, options: [{ en: 'Sorts the list', hi: 'List sort' }, { en: 'Makes one text of HTML from all entries', hi: 'Saari entries se ek HTML text' }, { en: 'Prints the list', hi: 'List print' }, { en: 'Counts it', hi: 'Ginta hai' }], answer: 1, why: { en: '`card` is called once for each entry.', hi: '`card` har entry ke liye ek baar chalta hai.' } }] },
    { exercise: { task: { en: 'Make one paragraph for each name in the list, inside `out`.', hi: 'List ke har naam ka ek paragraph banao, `out` ke andar.' }, starter: `<div id="out"></div>
<script>
  const names = ['Ila', 'Omar', 'Ria'];

</script>`, test: `return ck([["js:$$('#out p').map((p) => p.textContent.trim()).join() === 'Ila,Omar,Ria'","out should hold three paragraphs: Ila, Omar, Ria.","out mein teen paragraph hon: Ila, Omar, Ria."]]);`, solution: `<div id="out"></div>
<script>
  const names = ['Ila', 'Omar', 'Ria'];
  out.innerHTML = names.map((n) => \`<p>\${n}</p>\`).join('');
</script>` } },
    { exercise: { task: { en: 'Make table rows from the data: `name` and `marks` in two cells each, inside the `tbody`.', hi: 'Data se table rows banao: har ek mein do cell, `name` aur `marks`, `tbody` ke andar.' }, starter: `<table><thead><tr><th>Name</th><th>Marks</th></tr></thead><tbody id="rows"></tbody></table>
<script>
  const data = [{ name: 'Tina', marks: 81 }, { name: 'Vik', marks: 67 }];

</script>`, test: `return ck([["js:$$('#rows tr').map((r) => [...r.cells].map((c) => c.textContent.trim()).join(':')).join() === 'Tina:81,Vik:67'","Two rows: Tina 81 and Vik 67.","Do rows: Tina 81 aur Vik 67."]]);`, solution: `<table><thead><tr><th>Name</th><th>Marks</th></tr></thead><tbody id="rows"></tbody></table>
<script>
  const data = [{ name: 'Tina', marks: 81 }, { name: 'Vik', marks: 67 }];
  rows.innerHTML = data.map((d) => \`<tr><td>\${d.name}</td><td>\${d.marks}</td></tr>\`).join('');
</script>` } },
    { exercise: { task: { en: 'Each admit card starts a new page. Make a `div` with the class `sheet` for every student with an `h2` (the name) and a paragraph `Seat ` and the seat. Add the CSS for the page break.', hi: 'Har admit card naya page. Har student ke liye class `sheet` ka `div`: `h2` (naam) aur paragraph `Seat ` aur seat. Page break ka CSS jodo.' }, starter: `<style>

</style>
<div id="out"></div>
<script>
  const students = [{ name: 'Gita', seat: 'A4' }, { name: 'Sam', seat: 'B7' }];

</script>`, test: `return ck([["js:$$('#out .sheet').map((s) => s.querySelector('h2').textContent.trim() + '/' + s.querySelector('p').textContent.trim()).join() === 'Gita/Seat A4,Sam/Seat B7'","Two sheets: Gita with Seat A4, Sam with Seat B7.","Do sheets: Gita, Seat A4 aur Sam, Seat B7."],"rule:.sheet{break-after:page}"]);`, solution: `<style>
  .sheet { break-after: page; }
</style>
<div id="out"></div>
<script>
  const students = [{ name: 'Gita', seat: 'A4' }, { name: 'Sam', seat: 'B7' }];
  out.innerHTML = students.map((s) => \`<div class="sheet"><h2>\${s.name}</h2><p>Seat \${s.seat}</p></div>\`).join('');
</script>` } },
    { exercise: { task: { en: 'The name in the letter follows the field: whatever is typed into `who` appears in `a`.', hi: 'Chitthi ka naam field ke saath badle: `who` mein jo likho woh `a` mein aaye.' }, starter: `<input id="who" value="Maya">
<p>Dear <b id="a">Maya</b>,</p>
<script>

</script>`, test: `return ck([["js:($('#who').value = 'Mr. Bose', $('#who').dispatchEvent(new Event('input', { bubbles: true })), $('#a').textContent === 'Mr. Bose')","The name should change while typing.","Likhte waqt naam badalna chahiye."]]);`, solution: `<input id="who" value="Maya">
<p>Dear <b id="a">Maya</b>,</p>
<script>
  who.oninput = () => { a.textContent = who.value; };
</script>` } },
    { exercise: { task: { en: 'Print only one part: a click on `Print ticket` adds the class `only` to the body and prints. In print, `body.only main` is hidden. Write the CSS rule.', hi: 'Sirf ek hissa print: `Print ticket` par click body ko class `only` deta hai aur print karta hai. Print mein `body.only main` chhupa ho. CSS rule likho.' }, starter: `<style>

</style>
<main><p>Long page</p></main>
<div class="ticket">Seat 9</div>
<button onclick="document.body.classList.add('only'); window.print()">Print ticket</button>`, test: `return same("\\u003cstyle>\\n  @media print {\\n    body.only main { display: none; }\\n  }\\n\\u003c/style>\\n\\u003cmain>\\u003cp>Long page\\u003c/p>\\u003c/main>\\n\\u003cdiv class=\\"ticket\\">Seat 9\\u003c/div>\\n\\u003cbutton onclick=\\"document.body.classList.add('only'); window.print()\\">Print ticket\\u003c/button>");`, solution: `<style>
  @media print {
    body.only main { display: none; }
  }
</style>
<main><p>Long page</p></main>
<div class="ticket">Seat 9</div>
<button onclick="document.body.classList.add('only'); window.print()">Print ticket</button>` } },
    { exercise: { task: { en: `Add the date of today to a letter: write \`new Date().toLocaleDateString('en-IN')\` into \`day\`.`, hi: `Chitthi mein aaj ki date jodo: \`day\` mein \`new Date().toLocaleDateString('en-IN')\` likho.` }, starter: `<p>Date: <span id="day"></span></p>
<script>

</script>`, test: `return ck([["js:$('#day').textContent.trim() === new Date().toLocaleDateString('en-IN')","The date of today should stand there.","Wahan aaj ki date ho."]]);`, solution: `<p>Date: <span id="day"></span></p>
<script>
  day.textContent = new Date().toLocaleDateString('en-IN');
</script>` } },
  ],
};
