export default {
  id: 'pdf-planner',
  title: { en: 'Printables: planners, trackers and all kinds of paper', hi: 'Printables: planner, tracker aur har tarah ka kaagaz' },
  blocks: [
    { en: 'Pages to print and fill in by hand are among the most sold small files on the internet: habit trackers, week planners, meal plans, dotted paper, music paper. Each one is only a grid of lines, and lines are the easiest thing in CSS.', hi: 'Print karke haath se bharne wale page internet par sabse zyada bikne wali chhoti files mein hain: habit tracker, week planner, khaane ka plan, dot paper, music paper. Har ek sirf lines ki jaali hai, aur lines CSS mein sabse aasaan hain.' },
    { title: { en: 'A habit tracker for any month', hi: 'Kisi bhi mahine ka habit tracker' }, code: `<style>
  @page { size: A4 landscape; margin: 12mm; }
  body { font: 10pt system-ui, sans-serif; color: #33304a; print-color-adjust: exact; }
  h1 { font: 700 26pt Georgia, serif; margin: 0 0 4mm; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; }
  th, td { border: 0.3mm solid #b9b3d9; height: 9mm; padding: 0; font-weight: 500; font-size: 8pt; }
  tr :first-child { width: 42mm; text-align: left; padding-left: 2mm; font-size: 10pt; }
  .weekend { background: #efecfb; }
  @media screen { body { zoom: 0.45; } }
</style>
<h1 id="title"></h1>
<table id="grid"></table>
<script>
  const year = 2027, month = 0; // 0 is January
  const habits = ['Water, 8 glasses', 'Walk', 'Read 10 pages', 'Code', 'Sleep before 11', '', '', ''];
  const days = new Date(year, month + 1, 0).getDate();
  const weekend = (d) => [0, 6].includes(new Date(year, month, d).getDay()) ? ' class="weekend"' : '';
  const row = (name, cell) => \`<tr><th>\${name}</th>\${Array.from({ length: days }, (_, i) => cell(i + 1)).join('')}</tr>\`;
  title.textContent = new Date(year, month).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  grid.innerHTML = row('Habit', (d) => \`<th\${weekend(d)}>\${d}</th>\`) + habits.map((h) => row(h, (d) => \`<td\${weekend(d)}></td>\`)).join('');
</script>` },
    { how: { en: `1. \`new Date(year, month + 1, 0)\` is day 0 of the next month, that means the last day of this month. So \`days\` is 28, 29, 30 or 31.
2. \`weekend(d)\` gives a class for Sunday (0) and Saturday (6).
3. \`row(name, cell)\` builds one line: the name and one cell per day. \`cell\` is a function, so the same helper makes the head and the empty lines.
4. \`table-layout: fixed\` makes all day columns equally wide.`, hi: `1. \`new Date(year, month + 1, 0)\` agle mahine ka din 0 hai, yaani is mahine ka aakhri din. Isliye \`days\` 28, 29, 30 ya 31.
2. \`weekend(d)\` Sunday (0) aur Saturday (6) ko class deta hai.
3. \`row(name, cell)\` ek line banata hai: naam aur har din ka cell. \`cell\` function hai, isliye wahi helper head aur khaali lines dono banata hai.
4. \`table-layout: fixed\` se saare din ke columns barabar chaude.` } },
    { quiz: [{ q: { en: '? Which line gives the number of days in February 2028?', hi: 'February 2028 ke dino ka number kaunsi line deti hai?' }, options: ['`new Date(2028, 2).getDate()`', '`new Date(2028, 2, 0).getDate()`', '`new Date(2028, 1).getDays()`', '`new Date(2028, 0, 2).getDate()`'], answer: 1, why: { en: 'Month 2 is March. Its day 0 is the last day of February: 29.', hi: 'Month 2 March hai. Uska din 0 February ka aakhri din hai: 29.' } }] },
    { exercise: { task: { en: '**Ruled paper.** An A4 page without margin (`@page`). `body` has no margin. `.sheet` is 296.8mm high with a line every 8mm: `repeating-linear-gradient(white 0 7.8mm, #9db7d5 7.8mm 8mm)`, and its colours are printed.', hi: '**Lines wala kaagaz.** A4 bina margin (`@page`). `body` margin 0. `.sheet` 296.8mm lamba, har 8mm par line: `repeating-linear-gradient(white 0 7.8mm, #9db7d5 7.8mm 8mm)`, rang print hon.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 0; }\\n  body { margin: 0; }\\n  .sheet { height: 296.8mm; background: repeating-linear-gradient(white 0 7.8mm, #9db7d5 7.8mm 8mm); print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\u003c/div>");', solution: `<style>
  @page { size: A4; margin: 0; }
  body { margin: 0; }
  .sheet { height: 296.8mm; background: repeating-linear-gradient(white 0 7.8mm, #9db7d5 7.8mm 8mm); print-color-adjust: exact; }
</style>
<div class="sheet"></div>` } },
    { exercise: { task: { en: '**Dotted paper** for bullet journals: `.sheet` is 200mm high, has the background image `radial-gradient(circle, #8a94a6 0.35mm, transparent 0.4mm)` and the `background-size` `5mm 5mm`, printed exactly.', hi: '**Dot paper** bullet journal ke liye: `.sheet` 200mm lamba, background image `radial-gradient(circle, #8a94a6 0.35mm, transparent 0.4mm)`, `background-size` `5mm 5mm`, rang print hon.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .sheet { height: 200mm; background-image: radial-gradient(circle, #8a94a6 0.35mm, transparent 0.4mm); background-size: 5mm 5mm; print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\u003c/div>");', solution: `<style>
  .sheet { height: 200mm; background-image: radial-gradient(circle, #8a94a6 0.35mm, transparent 0.4mm); background-size: 5mm 5mm; print-color-adjust: exact; }
</style>
<div class="sheet"></div>` } },
    { exercise: { task: { en: '**Squared paper** for maths: 200mm high, two gradients as `background-image`: `linear-gradient(#9cc5e8 0.2mm, transparent 0.2mm), linear-gradient(90deg, #9cc5e8 0.2mm, transparent 0.2mm)`, `background-size` `5mm 5mm`, printed exactly.', hi: '**Square paper** maths ke liye: 200mm lamba, `background-image` mein do gradient: `linear-gradient(#9cc5e8 0.2mm, transparent 0.2mm), linear-gradient(90deg, #9cc5e8 0.2mm, transparent 0.2mm)`, `background-size` `5mm 5mm`, rang print hon.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .sheet { height: 200mm; background-image: linear-gradient(#9cc5e8 0.2mm, transparent 0.2mm), linear-gradient(90deg, #9cc5e8 0.2mm, transparent 0.2mm); background-size: 5mm 5mm; print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\u003c/div>");', solution: `<style>
  .sheet { height: 200mm; background-image: linear-gradient(#9cc5e8 0.2mm, transparent 0.2mm), linear-gradient(90deg, #9cc5e8 0.2mm, transparent 0.2mm); background-size: 5mm 5mm; print-color-adjust: exact; }
</style>
<div class="sheet"></div>` } },
    { exercise: { task: { en: '**Music paper.** `.staff` is 8mm high with five lines, 2mm apart: `repeating-linear-gradient(black 0 0.2mm, transparent 0.2mm 1.95mm)`, and 14mm of margin above and below, none at the sides. Two staffs on the page, printed exactly.', hi: '**Music paper.** `.staff` 8mm lamba, paanch lines, 2mm door: `repeating-linear-gradient(black 0 0.2mm, transparent 0.2mm 1.95mm)`, upar-neeche 14mm margin, side 0. Page par do staff, rang print hon.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .staff { height: 8mm; background: repeating-linear-gradient(black 0 0.2mm, transparent 0.2mm 1.95mm); margin: 14mm 0; print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"staff\\">\\u003c/div>\\n\\u003cdiv class=\\"staff\\">\\u003c/div>");', solution: `<style>
  .staff { height: 8mm; background: repeating-linear-gradient(black 0 0.2mm, transparent 0.2mm 1.95mm); margin: 14mm 0; print-color-adjust: exact; }
</style>
<div class="staff"></div>
<div class="staff"></div>` } },
    { exercise: { task: { en: '**Week planner.** `.week` is a grid with two equal columns, rows of the same height (`grid-auto-rows: 80mm`) and a gap of 5mm. In it eight `section` with an `h2`: `Monday` to `Sunday`, then `Notes`. Each `section` has a border `0.4mm solid #2f4858`, corners 4mm and 4mm of padding.', hi: '**Week planner.** `.week` do barabar columns ka grid, rows ek height ki (`grid-auto-rows: 80mm`), gap 5mm. Andar aath `section`, `h2` ke saath: `Monday` se `Sunday`, phir `Notes`. Har `section` border `0.4mm solid #2f4858`, kone 4mm, padding 4mm.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .week { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 80mm; gap: 5mm; }\\n  section { border: 0.4mm solid #2f4858; border-radius: 4mm; padding: 4mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"week\\">\\n  \\u003csection>\\u003ch2>Monday\\u003c/h2>\\u003c/section>\\n  \\u003csection>\\u003ch2>Tuesday\\u003c/h2>\\u003c/section>\\n  \\u003csection>\\u003ch2>Wednesday\\u003c/h2>\\u003c/section>\\n  \\u003csection>\\u003ch2>Thursday\\u003c/h2>\\u003c/section>\\n  \\u003csection>\\u003ch2>Friday\\u003c/h2>\\u003c/section>\\n  \\u003csection>\\u003ch2>Saturday\\u003c/h2>\\u003c/section>\\n  \\u003csection>\\u003ch2>Sunday\\u003c/h2>\\u003c/section>\\n  \\u003csection>\\u003ch2>Notes\\u003c/h2>\\u003c/section>\\n\\u003c/div>");', solution: `<style>
  .week { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 80mm; gap: 5mm; }
  section { border: 0.4mm solid #2f4858; border-radius: 4mm; padding: 4mm; }
</style>
<div class="week">
  <section><h2>Monday</h2></section>
  <section><h2>Tuesday</h2></section>
  <section><h2>Wednesday</h2></section>
  <section><h2>Thursday</h2></section>
  <section><h2>Friday</h2></section>
  <section><h2>Saturday</h2></section>
  <section><h2>Sunday</h2></section>
  <section><h2>Notes</h2></section>
</div>` } },
    { exercise: { task: { en: '**Water tracker.** `glasses(n)` gives a text with `n` empty circles as `<i></i>`. Fill `#w` with 8 of them for each of 7 days: 7 `p` with 8 `i` each.', hi: '**Paani tracker.** `glasses(n)` `n` khaali gole `<i></i>` ka text de. `#w` ko 7 din ke liye bharo: 7 `p`, har ek mein 8 `i`.' }, starter: `<style>
  i { display: inline-block; width: 8mm; height: 8mm; border: 0.4mm solid #2a7fbf; border-radius: 50%; margin: 1mm; }
</style>
<div id="w"></div>
<script>

</script>`, test: `return ck([["js:glasses(3) === '\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>'","glasses(3) should be \\u003ci>\\u003c/i> three times.","glasses(3) teen baar \\u003ci>\\u003c/i> ho."],["js:$$('#w p').length === 7 && $$('#w p').every((p) => p.querySelectorAll('i').length === 8)","There should be 7 paragraphs with 8 circles each.","7 paragraph, har ek mein 8 gole."]]);`, solution: `<style>
  i { display: inline-block; width: 8mm; height: 8mm; border: 0.4mm solid #2a7fbf; border-radius: 50%; margin: 1mm; }
</style>
<div id="w"></div>
<script>
  function glasses(n) { return '<i></i>'.repeat(n); }
  w.innerHTML = Array.from({ length: 7 }, () => \`<p>\${glasses(8)}</p>\`).join('');
</script>` } },
    { exercise: { task: { en: '**Savings challenge.** 52 weeks: in week 1 you save ₹10, in week 2 ₹20 and so on. Fill `#t` with 52 rows (`tr`) of two cells: the week and the amount like `₹10`. Write the total into `#sum` like `₹13,780`.', hi: '**Savings challenge.** 52 hafte: hafta 1 mein ₹10, hafta 2 mein ₹20, waise hi. `#t` mein 52 rows (`tr`), do cells: hafta aur rakam jaise `₹10`. Total `#sum` mein likho jaise `₹13,780`.' }, starter: `<p>Total: <b id="sum"></b></p>
<table id="t"></table>
<script>

</script>`, test: `return ck([["js:$$('#t tr').length === 52","There should be 52 rows.","52 rows honi chahiye."],["js:$$('#t tr')[51].cells[0].textContent.trim() === '52' && $$('#t tr')[51].cells[1].textContent.trim() === '₹520'","The last row should be 52 and ₹520.","Aakhri row 52 aur ₹520 ho."],["js:$('#sum').textContent.trim() === '₹13,780'","The total should be ₹13,780.","Total ₹13,780 ho."]]);`, solution: `<p>Total: <b id="sum"></b></p>
<table id="t"></table>
<script>
  let total = 0;
  for (let week = 1; week <= 52; week++) {
    total += week * 10;
    t.insertRow().innerHTML = \`<td>\${week}</td><td>₹\${week * 10}</td>\`;
  }
  sum.textContent = '₹' + total.toLocaleString('en-IN');
</script>` } },
  ],
};
