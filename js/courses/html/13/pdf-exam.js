export default {
  id: 'pdf-exam',
  title: { en: 'Project: a question paper and an answer sheet with bubbles', hi: 'Project: question paper aur bubbles wali answer sheet' },
  blocks: [
    { en: 'Every teacher needs this: a paper with a head, instructions, numbered questions with marks on the right, and an OMR sheet with bubbles to fill in. The numbers come from CSS, so a new question in the middle never destroys the counting.', hi: 'Har teacher ko chahiye: head wala paper, nirdesh, number wale sawaal jinke marks right mein, aur bharne ke bubbles wali OMR sheet. Number CSS se aate hain, isliye beech mein naya sawaal daalne par ginti nahi bigadti.' },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** The head: a `header` with the `h1` `Sunrise Public School`, the paragraph `Class 9, Science, first term 2026` and a `div` with two `span`: `Time: 2 hours` and `Marks: 40`.', hi: '**Step 1.** Head: `header` mein `h1` `Sunrise Public School`, paragraph `Class 9, Science, first term 2026`, aur `div` mein do `span`: `Time: 2 hours` aur `Marks: 40`.' }, starter: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
</style>
<!-- Step 1: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 18mm; }\\n  body { font: 11.5pt/1.5 Georgia, serif; color: black; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003ch1>Sunrise Public School\\u003c/h1>\\n  \\u003cp>Class 9, Science, first term 2026\\u003c/p>\\n  \\u003cdiv>\\u003cspan>Time: 2 hours\\u003c/span> \\u003cspan>Marks: 40\\u003c/span>\\u003c/div>\\n\\u003c/header>");', solution: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>` } },
    { exercise: { task: { en: '**Step 2.** `header`: centred text, a double line below (`3px double black`), 4mm of padding below. `header div` is a flex box with its parts at the edges, bold (`font-weight: bold`). `h1`: 20pt, no margin.', hi: '**Step 2.** `header`: text beech, neeche double line (`3px double black`), neeche 4mm padding. `header div` flex box, hisse kinaaron par, `font-weight: bold`. `h1`: 20pt, margin 0.' }, starter: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  /* Step 2: write here */
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 18mm; }\\n  body { font: 11.5pt/1.5 Georgia, serif; color: black; }\\n  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }\\n  header div { display: flex; justify-content: space-between; font-weight: bold; }\\n  h1 { font-size: 20pt; margin: 0; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003ch1>Sunrise Public School\\u003c/h1>\\n  \\u003cp>Class 9, Science, first term 2026\\u003c/p>\\n  \\u003cdiv>\\u003cspan>Time: 2 hours\\u003c/span> \\u003cspan>Marks: 40\\u003c/span>\\u003c/div>\\n\\u003c/header>");', solution: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }
  header div { display: flex; justify-content: space-between; font-weight: bold; }
  h1 { font-size: 20pt; margin: 0; }
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>` } },
    { exercise: { task: { en: '**Step 3.** The questions: an `ol` with the class `paper` and three items. In each a paragraph and a `b` with the marks: `Name the three states of matter.` `2`, `Why does ice float on water?` `3`, `Draw a plant cell and label five parts.` `5`.', hi: '**Step 3.** Sawaal: class `paper` ki `ol`, teen items. Har ek mein paragraph aur marks ka `b`: `Name the three states of matter.` `2`, `Why does ice float on water?` `3`, `Draw a plant cell and label five parts.` `5`.' }, starter: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }
  header div { display: flex; justify-content: space-between; font-weight: bold; }
  h1 { font-size: 20pt; margin: 0; }
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>
<!-- Step 3: write here -->`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 18mm; }\\n  body { font: 11.5pt/1.5 Georgia, serif; color: black; }\\n  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }\\n  header div { display: flex; justify-content: space-between; font-weight: bold; }\\n  h1 { font-size: 20pt; margin: 0; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003ch1>Sunrise Public School\\u003c/h1>\\n  \\u003cp>Class 9, Science, first term 2026\\u003c/p>\\n  \\u003cdiv>\\u003cspan>Time: 2 hours\\u003c/span> \\u003cspan>Marks: 40\\u003c/span>\\u003c/div>\\n\\u003c/header>\\n\\u003col class=\\"paper\\">\\n  \\u003cli>\\u003cp>Name the three states of matter.\\u003c/p> \\u003cb>2\\u003c/b>\\u003c/li>\\n  \\u003cli>\\u003cp>Why does ice float on water?\\u003c/p> \\u003cb>3\\u003c/b>\\u003c/li>\\n  \\u003cli>\\u003cp>Draw a plant cell and label five parts.\\u003c/p> \\u003cb>5\\u003c/b>\\u003c/li>\\n\\u003c/ol>");', solution: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }
  header div { display: flex; justify-content: space-between; font-weight: bold; }
  h1 { font-size: 20pt; margin: 0; }
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>
<ol class="paper">
  <li><p>Name the three states of matter.</p> <b>2</b></li>
  <li><p>Why does ice float on water?</p> <b>3</b></li>
  <li><p>Draw a plant cell and label five parts.</p> <b>5</b></li>
</ol>` } },
    { exercise: { task: { en: '**Step 4.** The numbers by CSS: `.paper` has no bullets, no padding and `counter-reset: q`. Its `li` is a flex box with a gap of 4mm, never breaks inside (`break-inside: avoid`) and has `counter-increment: q`. `li::before` writes `content: "Q" counter(q) "."` in bold. `li p` takes the rest (`flex: 1`) and has no margin.', hi: '**Step 4.** CSS se number: `.paper` bullets nahi, padding 0, `counter-reset: q`. Uska `li` flex box, gap 4mm, andar se na toote (`break-inside: avoid`), `counter-increment: q`. `li::before` likhe `content: "Q" counter(q) "."`, bold. `li p` baaki jagah le (`flex: 1`), margin 0.' }, starter: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }
  header div { display: flex; justify-content: space-between; font-weight: bold; }
  h1 { font-size: 20pt; margin: 0; }
  /* Step 4: write here */
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>
<ol class="paper">
  <li><p>Name the three states of matter.</p> <b>2</b></li>
  <li><p>Why does ice float on water?</p> <b>3</b></li>
  <li><p>Draw a plant cell and label five parts.</p> <b>5</b></li>
</ol>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 18mm; }\\n  body { font: 11.5pt/1.5 Georgia, serif; color: black; }\\n  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }\\n  header div { display: flex; justify-content: space-between; font-weight: bold; }\\n  h1 { font-size: 20pt; margin: 0; }\\n  .paper { list-style: none; padding: 0; counter-reset: q; }\\n  .paper li { display: flex; gap: 4mm; break-inside: avoid; counter-increment: q; }\\n  .paper li::before { content: \\"Q\\" counter(q) \\".\\"; font-weight: bold; }\\n  .paper li p { flex: 1; margin: 0; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003ch1>Sunrise Public School\\u003c/h1>\\n  \\u003cp>Class 9, Science, first term 2026\\u003c/p>\\n  \\u003cdiv>\\u003cspan>Time: 2 hours\\u003c/span> \\u003cspan>Marks: 40\\u003c/span>\\u003c/div>\\n\\u003c/header>\\n\\u003col class=\\"paper\\">\\n  \\u003cli>\\u003cp>Name the three states of matter.\\u003c/p> \\u003cb>2\\u003c/b>\\u003c/li>\\n  \\u003cli>\\u003cp>Why does ice float on water?\\u003c/p> \\u003cb>3\\u003c/b>\\u003c/li>\\n  \\u003cli>\\u003cp>Draw a plant cell and label five parts.\\u003c/p> \\u003cb>5\\u003c/b>\\u003c/li>\\n\\u003c/ol>");', solution: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }
  header div { display: flex; justify-content: space-between; font-weight: bold; }
  h1 { font-size: 20pt; margin: 0; }
  .paper { list-style: none; padding: 0; counter-reset: q; }
  .paper li { display: flex; gap: 4mm; break-inside: avoid; counter-increment: q; }
  .paper li::before { content: "Q" counter(q) "."; font-weight: bold; }
  .paper li p { flex: 1; margin: 0; }
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>
<ol class="paper">
  <li><p>Name the three states of matter.</p> <b>2</b></li>
  <li><p>Why does ice float on water?</p> <b>3</b></li>
  <li><p>Draw a plant cell and label five parts.</p> <b>5</b></li>
</ol>` } },
    { exercise: { task: { en: '**Step 5.** The marks in brackets: `.paper b::before` writes `[` and `.paper b::after` writes `]`. `.paper li` also gets 6mm of margin below.', hi: '**Step 5.** Marks bracket mein: `.paper b::before` `[` aur `.paper b::after` `]` likhe. `.paper li` ko neeche 6mm margin bhi.' }, starter: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }
  header div { display: flex; justify-content: space-between; font-weight: bold; }
  h1 { font-size: 20pt; margin: 0; }
  .paper { list-style: none; padding: 0; counter-reset: q; }
  .paper li { display: flex; gap: 4mm; break-inside: avoid; counter-increment: q; }
  .paper li::before { content: "Q" counter(q) "."; font-weight: bold; }
  .paper li p { flex: 1; margin: 0; }
  /* Step 5: write here */
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>
<ol class="paper">
  <li><p>Name the three states of matter.</p> <b>2</b></li>
  <li><p>Why does ice float on water?</p> <b>3</b></li>
  <li><p>Draw a plant cell and label five parts.</p> <b>5</b></li>
</ol>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 18mm; }\\n  body { font: 11.5pt/1.5 Georgia, serif; color: black; }\\n  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }\\n  header div { display: flex; justify-content: space-between; font-weight: bold; }\\n  h1 { font-size: 20pt; margin: 0; }\\n  .paper { list-style: none; padding: 0; counter-reset: q; }\\n  .paper li { display: flex; gap: 4mm; break-inside: avoid; counter-increment: q; }\\n  .paper li::before { content: \\"Q\\" counter(q) \\".\\"; font-weight: bold; }\\n  .paper li p { flex: 1; margin: 0; }\\n  .paper b::before { content: \\"[\\"; }\\n  .paper b::after { content: \\"]\\"; }\\n  .paper li { margin-bottom: 6mm; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003ch1>Sunrise Public School\\u003c/h1>\\n  \\u003cp>Class 9, Science, first term 2026\\u003c/p>\\n  \\u003cdiv>\\u003cspan>Time: 2 hours\\u003c/span> \\u003cspan>Marks: 40\\u003c/span>\\u003c/div>\\n\\u003c/header>\\n\\u003col class=\\"paper\\">\\n  \\u003cli>\\u003cp>Name the three states of matter.\\u003c/p> \\u003cb>2\\u003c/b>\\u003c/li>\\n  \\u003cli>\\u003cp>Why does ice float on water?\\u003c/p> \\u003cb>3\\u003c/b>\\u003c/li>\\n  \\u003cli>\\u003cp>Draw a plant cell and label five parts.\\u003c/p> \\u003cb>5\\u003c/b>\\u003c/li>\\n\\u003c/ol>");', solution: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }
  header div { display: flex; justify-content: space-between; font-weight: bold; }
  h1 { font-size: 20pt; margin: 0; }
  .paper { list-style: none; padding: 0; counter-reset: q; }
  .paper li { display: flex; gap: 4mm; break-inside: avoid; counter-increment: q; }
  .paper li::before { content: "Q" counter(q) "."; font-weight: bold; }
  .paper li p { flex: 1; margin: 0; }
  .paper b::before { content: "["; }
  .paper b::after { content: "]"; }
  .paper li { margin-bottom: 6mm; }
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>
<ol class="paper">
  <li><p>Name the three states of matter.</p> <b>2</b></li>
  <li><p>Why does ice float on water?</p> <b>3</b></li>
  <li><p>Draw a plant cell and label five parts.</p> <b>5</b></li>
</ol>` } },
    { exercise: { task: { en: '**Step 6.** The answer sheet: a `section` with the class `omr` and the `h2` `Answer sheet`, then an empty `div` with the id `rows`, and a `script` that fills `#rows` with 20 `p`. In each stands the number (1 to 20) in a `b` and four `i` with `A`, `B`, `C`, `D`.', hi: '**Step 6.** Answer sheet: class `omr` wala `section`, `h2` `Answer sheet`, phir id `rows` ka khaali `div`, aur `script` jo `#rows` mein 20 `p` bhare. Har ek mein number (1 se 20) `b` mein aur chaar `i`: `A`, `B`, `C`, `D`.' }, starter: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }
  header div { display: flex; justify-content: space-between; font-weight: bold; }
  h1 { font-size: 20pt; margin: 0; }
  .paper { list-style: none; padding: 0; counter-reset: q; }
  .paper li { display: flex; gap: 4mm; break-inside: avoid; counter-increment: q; }
  .paper li::before { content: "Q" counter(q) "."; font-weight: bold; }
  .paper li p { flex: 1; margin: 0; }
  .paper b::before { content: "["; }
  .paper b::after { content: "]"; }
  .paper li { margin-bottom: 6mm; }
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>
<ol class="paper">
  <li><p>Name the three states of matter.</p> <b>2</b></li>
  <li><p>Why does ice float on water?</p> <b>3</b></li>
  <li><p>Draw a plant cell and label five parts.</p> <b>5</b></li>
</ol>
<!-- Step 6: write here -->`, test: `return ck([".omr h2=Answer sheet",["js:$$('#rows p').length === 20","There should be 20 rows.","20 rows hone chahiye."],["js:$$('#rows p').every((p, i) => p.querySelector('b')?.textContent.trim() === String(i + 1) && [...p.querySelectorAll('i')].map((x) => x.textContent.trim()).join('') === 'ABCD')","Every row: its number in b, then A B C D in four i.","Har row: number b mein, phir chaar i mein A B C D."]]);`, solution: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }
  header div { display: flex; justify-content: space-between; font-weight: bold; }
  h1 { font-size: 20pt; margin: 0; }
  .paper { list-style: none; padding: 0; counter-reset: q; }
  .paper li { display: flex; gap: 4mm; break-inside: avoid; counter-increment: q; }
  .paper li::before { content: "Q" counter(q) "."; font-weight: bold; }
  .paper li p { flex: 1; margin: 0; }
  .paper b::before { content: "["; }
  .paper b::after { content: "]"; }
  .paper li { margin-bottom: 6mm; }
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>
<ol class="paper">
  <li><p>Name the three states of matter.</p> <b>2</b></li>
  <li><p>Why does ice float on water?</p> <b>3</b></li>
  <li><p>Draw a plant cell and label five parts.</p> <b>5</b></li>
</ol>
<section class="omr">
  <h2>Answer sheet</h2>
  <div id="rows"></div>
</section>
<script>
  rows.innerHTML = Array.from({ length: 20 }, (_, i) => \`<p><b>\${i + 1}</b><i>A</i><i>B</i><i>C</i><i>D</i></p>\`).join('');
</script>` } },
    { exercise: { task: { en: '**Step 7.** `.omr` starts on a new page (`break-before: page`). `#rows` has two columns (`columns: 2`). `.omr p` is a flex box, gap 5mm, `align-items: center`, margin `0 0 4mm`, never breaks inside. `.omr b` is 8mm wide. `.omr i` is a circle: 7 × 7mm, border `0.4mm solid black`, corners 50%, a grid with `place-items: center`, font `normal 9pt sans-serif`.', hi: '**Step 7.** `.omr` naye page par (`break-before: page`). `#rows` do columns (`columns: 2`). `.omr p` flex box, gap 5mm, `align-items: center`, margin `0 0 4mm`, andar se na toote. `.omr b` 8mm chauda. `.omr i` gola: 7 × 7mm, border `0.4mm solid black`, kone 50%, grid, `place-items: center`, font `normal 9pt sans-serif`.' }, starter: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }
  header div { display: flex; justify-content: space-between; font-weight: bold; }
  h1 { font-size: 20pt; margin: 0; }
  .paper { list-style: none; padding: 0; counter-reset: q; }
  .paper li { display: flex; gap: 4mm; break-inside: avoid; counter-increment: q; }
  .paper li::before { content: "Q" counter(q) "."; font-weight: bold; }
  .paper li p { flex: 1; margin: 0; }
  .paper b::before { content: "["; }
  .paper b::after { content: "]"; }
  .paper li { margin-bottom: 6mm; }
  /* Step 7: write here */
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>
<ol class="paper">
  <li><p>Name the three states of matter.</p> <b>2</b></li>
  <li><p>Why does ice float on water?</p> <b>3</b></li>
  <li><p>Draw a plant cell and label five parts.</p> <b>5</b></li>
</ol>
<section class="omr">
  <h2>Answer sheet</h2>
  <div id="rows"></div>
</section>
<script>
  rows.innerHTML = Array.from({ length: 20 }, (_, i) => \`<p><b>\${i + 1}</b><i>A</i><i>B</i><i>C</i><i>D</i></p>\`).join('');
</script>`, test: `return same("\\u003cstyle>\\n  @page { size: A4; margin: 18mm; }\\n  body { font: 11.5pt/1.5 Georgia, serif; color: black; }\\n  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }\\n  header div { display: flex; justify-content: space-between; font-weight: bold; }\\n  h1 { font-size: 20pt; margin: 0; }\\n  .paper { list-style: none; padding: 0; counter-reset: q; }\\n  .paper li { display: flex; gap: 4mm; break-inside: avoid; counter-increment: q; }\\n  .paper li::before { content: \\"Q\\" counter(q) \\".\\"; font-weight: bold; }\\n  .paper li p { flex: 1; margin: 0; }\\n  .paper b::before { content: \\"[\\"; }\\n  .paper b::after { content: \\"]\\"; }\\n  .paper li { margin-bottom: 6mm; }\\n  .omr { break-before: page; }\\n  #rows { columns: 2; }\\n  .omr p { display: flex; gap: 5mm; align-items: center; margin: 0 0 4mm; break-inside: avoid; }\\n  .omr b { width: 8mm; }\\n  .omr i { width: 7mm; height: 7mm; border: 0.4mm solid black; border-radius: 50%; display: grid; place-items: center; font: normal 9pt sans-serif; }\\n\\u003c/style>\\n\\u003cheader>\\n  \\u003ch1>Sunrise Public School\\u003c/h1>\\n  \\u003cp>Class 9, Science, first term 2026\\u003c/p>\\n  \\u003cdiv>\\u003cspan>Time: 2 hours\\u003c/span> \\u003cspan>Marks: 40\\u003c/span>\\u003c/div>\\n\\u003c/header>\\n\\u003col class=\\"paper\\">\\n  \\u003cli>\\u003cp>Name the three states of matter.\\u003c/p> \\u003cb>2\\u003c/b>\\u003c/li>\\n  \\u003cli>\\u003cp>Why does ice float on water?\\u003c/p> \\u003cb>3\\u003c/b>\\u003c/li>\\n  \\u003cli>\\u003cp>Draw a plant cell and label five parts.\\u003c/p> \\u003cb>5\\u003c/b>\\u003c/li>\\n\\u003c/ol>\\n\\u003csection class=\\"omr\\">\\n  \\u003ch2>Answer sheet\\u003c/h2>\\n  \\u003cdiv id=\\"rows\\">\\u003c/div>\\n\\u003c/section>\\n\\u003cscript>\\n  rows.innerHTML = Array.from({ length: 20 }, (_, i) => \`\\u003cp>\\u003cb>\${i + 1}\\u003c/b>\\u003ci>A\\u003c/i>\\u003ci>B\\u003c/i>\\u003ci>C\\u003c/i>\\u003ci>D\\u003c/i>\\u003c/p>\`).join('');\\n\\u003c/script>");`, solution: `<style>
  @page { size: A4; margin: 18mm; }
  body { font: 11.5pt/1.5 Georgia, serif; color: black; }
  header { text-align: center; border-bottom: 3px double black; padding-bottom: 4mm; }
  header div { display: flex; justify-content: space-between; font-weight: bold; }
  h1 { font-size: 20pt; margin: 0; }
  .paper { list-style: none; padding: 0; counter-reset: q; }
  .paper li { display: flex; gap: 4mm; break-inside: avoid; counter-increment: q; }
  .paper li::before { content: "Q" counter(q) "."; font-weight: bold; }
  .paper li p { flex: 1; margin: 0; }
  .paper b::before { content: "["; }
  .paper b::after { content: "]"; }
  .paper li { margin-bottom: 6mm; }
  .omr { break-before: page; }
  #rows { columns: 2; }
  .omr p { display: flex; gap: 5mm; align-items: center; margin: 0 0 4mm; break-inside: avoid; }
  .omr b { width: 8mm; }
  .omr i { width: 7mm; height: 7mm; border: 0.4mm solid black; border-radius: 50%; display: grid; place-items: center; font: normal 9pt sans-serif; }
</style>
<header>
  <h1>Sunrise Public School</h1>
  <p>Class 9, Science, first term 2026</p>
  <div><span>Time: 2 hours</span> <span>Marks: 40</span></div>
</header>
<ol class="paper">
  <li><p>Name the three states of matter.</p> <b>2</b></li>
  <li><p>Why does ice float on water?</p> <b>3</b></li>
  <li><p>Draw a plant cell and label five parts.</p> <b>5</b></li>
</ol>
<section class="omr">
  <h2>Answer sheet</h2>
  <div id="rows"></div>
</section>
<script>
  rows.innerHTML = Array.from({ length: 20 }, (_, i) => \`<p><b>\${i + 1}</b><i>A</i><i>B</i><i>C</i><i>D</i></p>\`).join('');
</script>` } },
    { exercise: { task: { en: 'Choices side by side: an `ol` with the class `mcq` and the letters `a`, `b`, `c`, `d` (`type="a"`): `Copper`, `Wood`, `Glass`, `Rubber`. `.mcq` is a grid with four equal columns.', hi: 'Vikalp saath-saath: class `mcq` ki `ol`, akshar `a`, `b`, `c`, `d` (`type="a"`): `Copper`, `Wood`, `Glass`, `Rubber`. `.mcq` chaar barabar columns ka grid.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .mcq { display: grid; grid-template-columns: repeat(4, 1fr); }\\n\\u003c/style>\\n\\u003col class=\\"mcq\\" type=\\"a\\">\\n  \\u003cli>Copper\\u003c/li>\\n  \\u003cli>Wood\\u003c/li>\\n  \\u003cli>Glass\\u003c/li>\\n  \\u003cli>Rubber\\u003c/li>\\n\\u003c/ol>");', solution: `<style>
  .mcq { display: grid; grid-template-columns: repeat(4, 1fr); }
</style>
<ol class="mcq" type="a">
  <li>Copper</li>
  <li>Wood</li>
  <li>Glass</li>
  <li>Rubber</li>
</ol>` } },
    { exercise: { task: { en: 'Lines to write on: `.lines` is 60mm high and draws a line every 10mm with `repeating-linear-gradient(transparent 0 9.7mm, #888 9.7mm 10mm)`. The colours must be printed (`print-color-adjust: exact`).', hi: 'Likhne ki lines: `.lines` 60mm lamba, har 10mm par line `repeating-linear-gradient(transparent 0 9.7mm, #888 9.7mm 10mm)` se. Rang print hon (`print-color-adjust: exact`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .lines { height: 60mm; background: repeating-linear-gradient(transparent 0 9.7mm, #888 9.7mm 10mm); print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"lines\\">\\u003c/div>");', solution: `<style>
  .lines { height: 60mm; background: repeating-linear-gradient(transparent 0 9.7mm, #888 9.7mm 10mm); print-color-adjust: exact; }
</style>
<div class="lines"></div>` } },
    { exercise: { task: { en: 'Two versions against copying: `shuffle(list)` gives a new list in another order with the same entries and leaves the old one as it is.', hi: 'Nakal rokne ke liye do version: `shuffle(list)` wahi entries doosre kram mein nayi list de, purani waisi hi rahe.' }, starter: `<p>Paper A and paper B</p>
<script>
  function shuffle(list) {

  }
</script>`, test: `return ck([["js:(() => { const l = [1, 2, 3, 4, 5, 6, 7, 8, 9]; const s = shuffle(l); return l.join() === '1,2,3,4,5,6,7,8,9' && Array.isArray(s) && [...s].sort().join() === l.join(); })()","The same nine entries in a new list, and the old list unchanged.","Nayi list mein wahi nau entries, purani list waisi hi."],["js:(() => { const l = [1, 2, 3, 4, 5, 6, 7, 8, 9]; return new Set(Array.from({ length: 30 }, () => shuffle(l).join())).size > 5; })()","The order should be different every time.","Kram har baar alag ho."]]);`, solution: `<p>Paper A and paper B</p>
<script>
  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
</script>` } },
  ],
};
