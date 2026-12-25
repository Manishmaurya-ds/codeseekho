export default {
  id: 'challenge-school',
  title: { en: 'Challenge 2: school, exams and library', hi: 'Challenge 2: school, exam aur library' },
  blocks: [
    { en: 'Tasks around a school website, from the notice board to the admit card.', hi: 'School website ke tasks, notice board se admit card tak.' },
    { exercise: { task: { en: 'A notice: heading (level 2) `Holiday`, paragraph `No school on Friday.` with `No school` important.', hi: 'Notice: heading (level 2) `Holiday`, paragraph `No school on Friday.`, `No school` zaroori.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch2>Holiday\\u003c/h2>\\n\\u003cp>\\u003cstrong>No school\\u003c/strong> on Friday.\\u003c/p>");', solution: `<h2>Holiday</h2>
<p><strong>No school</strong> on Friday.</p>` } },
    { exercise: { task: { en: 'The motto of the school as a block quotation with the paragraph `Learn, share, repeat.`', hi: 'School ka motto block quote: paragraph `Learn, share, repeat.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cblockquote>\\u003cp>Learn, share, repeat.\\u003c/p>\\u003c/blockquote>");', solution: '<blockquote><p>Learn, share, repeat.</p></blockquote>' } },
    { exercise: { task: { en: '`CBSE` with the long form `Central Board of Secondary Education` in the paragraph `Board: CBSE`.', hi: 'Paragraph `Board: CBSE`, poora naam `Central Board of Secondary Education`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Board: \\u003cabbr title=\\"Central Board of Secondary Education\\">CBSE\\u003c/abbr>\\u003c/p>");', solution: '<p>Board: <abbr title="Central Board of Secondary Education">CBSE</abbr></p>' } },
    { exercise: { task: { en: 'Exam rules in order, big letters A, B: `Bring your admit card`, `No phones`.', hi: 'Exam ke niyam order mein, bade akshar A, B: `Bring your admit card`, `No phones`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col type=\\"A\\">\\u003cli>Bring your admit card\\u003c/li>\\u003cli>No phones\\u003c/li>\\u003c/ol>");', solution: '<ol type="A"><li>Bring your admit card</li><li>No phones</li></ol>' } },
    { exercise: { task: { en: 'A question with a formula: paragraph `Solve x2 = 49` with the raised 2 and `x` as a variable.', hi: 'Formula wala sawaal: paragraph `Solve x2 = 49`, 2 upar, `x` variable.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Solve \\u003cvar>x\\u003c/var>\\u003csup>2\\u003c/sup> = 49\\u003c/p>");', solution: '<p>Solve <var>x</var><sup>2</sup> = 49</p>' } },
    { exercise: { task: { en: 'The start of the exam: paragraph `Begins at 9:30` with the time for machines.', hi: 'Exam ka shuru: paragraph `Begins at 9:30`, machine ke liye samay.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Begins at \\u003ctime datetime=\\"09:30\\">9:30\\u003c/time>\\u003c/p>");', solution: '<p>Begins at <time datetime="09:30">9:30</time></p>' } },
    { exercise: { task: { en: 'Subjects and teachers as pairs: `Maths` / `Ms. Iyer`, `Art` / `Mr. Dutta` (no table).', hi: 'Subject aur teacher jodi mein: `Maths` / `Ms. Iyer`, `Art` / `Mr. Dutta` (table nahi).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdl>\\u003cdt>Maths\\u003c/dt>\\u003cdd>Ms. Iyer\\u003c/dd>\\u003cdt>Art\\u003c/dt>\\u003cdd>Mr. Dutta\\u003c/dd>\\u003c/dl>");', solution: '<dl><dt>Maths</dt><dd>Ms. Iyer</dd><dt>Art</dt><dd>Mr. Dutta</dd></dl>' } },
    { exercise: { task: { en: 'Classes in two levels: `Class 9` with `Section A` and `Section B`, then `Class 10`. Bullets.', hi: 'Do level mein: `Class 9` mein `Section A` aur `Section B`, phir `Class 10`. Bullets.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\u003cli>Class 9\\u003cul>\\u003cli>Section A\\u003c/li>\\u003cli>Section B\\u003c/li>\\u003c/ul>\\u003c/li>\\u003cli>Class 10\\u003c/li>\\u003c/ul>");', solution: '<ul><li>Class 9<ul><li>Section A</li><li>Section B</li></ul></li><li>Class 10</li></ul>' } },
    { exercise: { task: { en: 'Marks with a title: caption `Unit test`, headings `Subject`, `Marks`, one row `Hindi`, `18`.', hi: 'Title wale marks: caption `Unit test`, headings `Subject`, `Marks`, ek row `Hindi`, `18`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\u003ccaption>Unit test\\u003c/caption>\\u003ctr>\\u003cth>Subject\\u003c/th>\\u003cth>Marks\\u003c/th>\\u003c/tr>\\u003ctr>\\u003ctd>Hindi\\u003c/td>\\u003ctd>18\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><caption>Unit test</caption><tr><th>Subject</th><th>Marks</th></tr><tr><td>Hindi</td><td>18</td></tr></table>' } },
    { exercise: { task: { en: '`Science` has two papers: a heading over two rows, `Physics` and `Biology`.', hi: '`Science` ke do papers: do rows par heading, `Physics` aur `Biology`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\u003ctr>\\u003cth rowspan=\\"2\\">Science\\u003c/th>\\u003ctd>Physics\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Biology\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><th rowspan="2">Science</th><td>Physics</td></tr><tr><td>Biology</td></tr></table>' } },
    { exercise: { task: { en: 'Table for a voice: mark the heading `Roll` as a column heading and `7` as a row heading.', hi: 'Awaaz ke liye table: `Roll` ko column heading, `7` ko row heading batao.' }, starter: '<table><tr><th>Roll</th><th scope="col">Name</th></tr><tr><th>7</th><td>Esha</td></tr></table>', test: 'return same("\\u003ctable>\\u003ctr>\\u003cth scope=\\"col\\">Roll\\u003c/th>\\u003cth scope=\\"col\\">Name\\u003c/th>\\u003c/tr>\\u003ctr>\\u003cth scope=\\"row\\">7\\u003c/th>\\u003ctd>Esha\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><th scope="col">Roll</th><th scope="col">Name</th></tr><tr><th scope="row">7</th><td>Esha</td></tr></table>' } },
    { exercise: { task: { en: 'Download link for the timetable: `files/tt.pdf`, saved as `Timetable.pdf`, text `Timetable (PDF)`.', hi: 'Timetable download: `files/tt.pdf`, naam `Timetable.pdf`, text `Timetable (PDF)`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"files/tt.pdf\\" download=\\"Timetable.pdf\\">Timetable (PDF)\\u003c/a>");', solution: '<a href="files/tt.pdf" download="Timetable.pdf">Timetable (PDF)</a>' } },
    { exercise: { task: { en: 'Jump link `Fees` to the heading below, which still needs its id `fees`.', hi: 'Neeche ki heading par jump link `Fees`, heading ko abhi id `fees` chahiye.' }, starter: '<h2>Fees</h2>', test: 'return same("\\u003ca href=\\"#fees\\">Fees\\u003c/a>\\n\\u003ch2 id=\\"fees\\">Fees\\u003c/h2>");', solution: `<a href="#fees">Fees</a>
<h2 id="fees">Fees</h2>` } },
    { exercise: { task: { en: 'The roll number: `Roll number `, name `roll`, exactly `4` digits by pattern, needed.', hi: 'Roll number: `Roll number `, name `roll`, pattern se bilkul `4` digit, zaroori.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["label input[name=\\"roll\\"][required]",["js:((r) => r.test('0412') && !r.test('412') && !r.test('04125') && !r.test('04a2'))(new RegExp('^(?:' + doc.querySelector('input').getAttribute('pattern') + ')$'))","Exactly four digits, e.g. 0412.","Bilkul chaar digit, jaise 0412."]]);`, solution: '<label>Roll number <input name="roll" pattern="[0-9]{4}" required></label>' } },
    { exercise: { task: { en: 'Choose a class from 6 to 8 (`Class `, name `class`, the numbers as texts), `7` is chosen.', hi: '6 se 8 mein class chuno (`Class `, name `class`, text mein number), `7` chuna.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Class \\u003cselect name=\\"class\\">\\u003coption>6\\u003c/option>\\u003coption selected>7\\u003c/option>\\u003coption>8\\u003c/option>\\u003c/select>\\u003c/label>");', solution: '<label>Class <select name="class"><option>6</option><option selected>7</option><option>8</option></select></label>' } },
    { exercise: { task: { en: 'Several hobbies possible: ` Music` (`m`), ` Drama` (`d`), name `hobby`.', hi: 'Kai hobby ho sakti hain: ` Music` (`m`), ` Drama` (`d`), name `hobby`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"hobby\\" value=\\"m\\"> Music\\u003c/label>\\n\\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"hobby\\" value=\\"d\\"> Drama\\u003c/label>");', solution: `<label><input type="checkbox" name="hobby" value="m"> Music</label>
<label><input type="checkbox" name="hobby" value="d"> Drama</label>` } },
    { exercise: { task: { en: 'Upload of the homework: `Homework `, name `hw`, PDF and pictures, with a form that really sends files to `/hw` and a button `Hand in`.', hi: 'Homework upload: `Homework `, name `hw`, PDF aur pictures, form jo files sach mein `/hw` par bheje, button `Hand in`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["form[action=\\"/hw\\"][enctype=\\"multipart/form-data\\"] button=Hand in",["js:doc.querySelector('form').getAttribute('method').toLowerCase() === 'post'","Files need method=\\"post\\".","Files ke liye method=\\"post\\"."],"label input[type=\\"file\\"][name=\\"hw\\"][accept*=\\"application/pdf\\"][accept*=\\"image/\\"]"]);`, solution: '<form action="/hw" method="post" enctype="multipart/form-data"><label>Homework <input type="file" name="hw" accept="application/pdf,image/*"></label><button>Hand in</button></form>' } },
    { exercise: { task: { en: 'A library search that can be bookmarked: `/books`, field `q` (`Title `), button `Search`.', hi: 'Library search jo bookmark ho sake: `/books`, field `q` (`Title `), button `Search`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["js:(doc.querySelector('form').getAttribute('method') || 'get').toLowerCase() === 'get'","Use get, then the address holds the search.","get use karo, tab address mein search hota hai."],"form[action=\\"/books\\"] label input[name=\\"q\\"]","form button=Search"]);`, solution: '<form action="/books" method="get"><label>Title <input type="search" name="q"></label><button>Search</button></form>' } },
    { exercise: { task: { en: 'Chalk on a board: `.board` has the background `#1e4d3b`, `white` text, 24 pixels of padding and a border `10px solid #8b5a2b`.', hi: 'Blackboard: `.board` background `#1e4d3b`, text `white`, padding 24 pixel, border `10px solid #8b5a2b`.' }, starter: `<style>

</style>
<div class="board">Homework: page 14</div>`, test: 'return same("\\u003cstyle>\\n  .board { background: #1e4d3b; color: white; padding: 24px; border: 10px solid #8b5a2b; }\\n\\u003c/style>\\n\\u003cdiv class=\\"board\\">Homework: page 14\\u003c/div>");', solution: `<style>
  .board { background: #1e4d3b; color: white; padding: 24px; border: 10px solid #8b5a2b; }
</style>
<div class="board">Homework: page 14</div>` } },
    { exercise: { task: { en: 'Every second row of the results in `#f3f0ff`.', hi: 'Results ki har doosri row `#f3f0ff`.' }, starter: `<style>

</style>
<table><tr><td>Ana</td></tr><tr><td>Ben</td></tr><tr><td>Charu</td></tr><tr><td>Dia</td></tr></table>`, test: 'return same("\\u003cstyle>\\n  tr:nth-child(even) { background: #f3f0ff; }\\n\\u003c/style>\\n\\u003ctable>\\u003ctr>\\u003ctd>Ana\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Ben\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Charu\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Dia\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: `<style>
  tr:nth-child(even) { background: #f3f0ff; }
</style>
<table><tr><td>Ana</td></tr><tr><td>Ben</td></tr><tr><td>Charu</td></tr><tr><td>Dia</td></tr></table>` } },
    { exercise: { task: { en: 'Marks under 33 in red by script: every `td` with a smaller number gets the class `low`.', hi: '33 se kam marks laal, script se: chhote number wale har `td` ko class `low`.' }, starter: `<style> .low { color: red; } </style>
<table><tr><td>45</td><td>21</td><td>78</td><td>32</td><td>33</td></tr></table>`, test: `return ck([["js:$$('td').map((t) => t.classList.contains('low') ? 1 : 0).join('') === '01010'","Only 21 and 32 are below 33.","Sirf 21 aur 32 kam hain."],["src:/\\u003cscript/","Use a script.","Script use karo."]]);`, solution: `<style> .low { color: red; } </style>
<table><tr><td>45</td><td>21</td><td>78</td><td>32</td><td>33</td></tr></table>
<script>
  document.querySelectorAll('td').forEach((t) => { if (Number(t.textContent) < 33) t.classList.add('low'); });
</script>` } },
    { exercise: { task: { en: 'The average of the marks 60, 75 and 90 from the page into `avg`.', hi: 'Page ke marks 60, 75, 90 ka average `avg` mein.' }, starter: `<p><span class="m">60</span> <span class="m">75</span> <span class="m">90</span></p>
<p>Average: <b id="avg"></b></p>`, test: `return ck([["js:$('#avg').textContent.trim() === '75'","(60 + 75 + 90) ÷ 3 = 75","(60 + 75 + 90) ÷ 3 = 75"],["src:/querySelectorAll/","Read the marks from the page.","Marks page se padho."]]);`, solution: `<p><span class="m">60</span> <span class="m">75</span> <span class="m">90</span></p>
<p>Average: <b id="avg"></b></p>
<script>
  const m = [...document.querySelectorAll('.m')].map((e) => Number(e.textContent));
  avg.textContent = m.reduce((a, b) => a + b, 0) / m.length;
</script>` } },
    { exercise: { task: { en: 'A grade: a click on `go` writes `Pass` into `res` if `marks` is 33 or more, otherwise `Try again`.', hi: 'Grade: `go` par click, `marks` 33 ya zyada toh `res` mein `Pass`, warna `Try again`.' }, starter: '<input id="marks" type="number" aria-label="Marks"> <button id="go">Check</button> <b id="res"></b>', test: `return ck([["js:[['33', 'Pass'], ['32', 'Try again'], ['90', 'Pass'], ['5', 'Try again']].every(([v, t]) => { $('#marks').value = v; $('#go').click(); return $('#res').textContent.trim() === t; })","33 and 90 pass, 32 and 5 do not.","33 aur 90 pass, 32 aur 5 nahi."]]);`, solution: `<input id="marks" type="number" aria-label="Marks"> <button id="go">Check</button> <b id="res"></b>
<script>
  go.onclick = () => { res.textContent = Number(marks.value) >= 33 ? 'Pass' : 'Try again'; };
</script>` } },
    { exercise: { task: { en: 'Admit card: A5 landscape, margin 10mm, the photo `pics/ravi.svg` (`Photo of the student`) 30mm wide on the right (`float: right`).', hi: 'Admit card: A5 landscape, margin 10mm, photo `pics/ravi.svg` (`Photo of the student`) 30mm chaudi right mein (`float: right`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  @page { size: A5 landscape; margin: 10mm; }\\n  img { width: 30mm; float: right; }\\n\\u003c/style>\\n\\u003cimg src=\\"pics/ravi.svg\\" alt=\\"Photo of the student\\">");', solution: `<style>
  @page { size: A5 landscape; margin: 10mm; }
  img { width: 30mm; float: right; }
</style>
<img src="pics/ravi.svg" alt="Photo of the student">` } },
    { exercise: { task: { en: 'Question numbers by CSS: every `.q` shows `Question 1`, `Question 2` … before its text (counter `n`, then `: `). `body` resets it.', hi: 'CSS se question number: har `.q` se pehle `Question 1`, `Question 2` … (counter `n`, phir `: `). `body` reset kare.' }, starter: `<style>

</style>
<p class="q">What is a noun?</p>
<p class="q">What is a verb?</p>`, test: 'return same("\\u003cstyle>\\n  body { counter-reset: n; }\\n  .q { counter-increment: n; }\\n  .q::before { content: \\"Question \\" counter(n) \\": \\"; }\\n\\u003c/style>\\n\\u003cp class=\\"q\\">What is a noun?\\u003c/p>\\n\\u003cp class=\\"q\\">What is a verb?\\u003c/p>");', solution: `<style>
  body { counter-reset: n; }
  .q { counter-increment: n; }
  .q::before { content: "Question " counter(n) ": "; }
</style>
<p class="q">What is a noun?</p>
<p class="q">What is a verb?</p>` } },
    { exercise: { task: { en: 'Answers only on the last page: `.answers` starts a new page in the PDF.', hi: 'Jawab sirf aakhri page par: `.answers` PDF mein naye page par.' }, starter: `<style>

</style>
<p>1. Two plus two?</p>
<section class="answers">1. Four</section>`, test: 'return same("\\u003cstyle>\\n  .answers { break-before: page; }\\n\\u003c/style>\\n\\u003cp>1. Two plus two?\\u003c/p>\\n\\u003csection class=\\"answers\\">1. Four\\u003c/section>");', solution: `<style>
  .answers { break-before: page; }
</style>
<p>1. Two plus two?</p>
<section class="answers">1. Four</section>` } },
    { exercise: { task: { en: 'A page in Hindi: a complete frame in the right language with the charset, the title and the main heading `सूचना पट्ट`.', hi: 'Hindi mein page: sahi bhasha ka poora dhaancha, charset, title aur main heading `सूचना पट्ट`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"hi\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>सूचना पट्ट\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>सूचना पट्ट\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="utf-8">
  <title>सूचना पट्ट</title>
</head>
<body><h1>सूचना पट्ट</h1></body>
</html>` } },
    { exercise: { task: { en: 'The school bell: a button `Ring` plays `media/bell.mp3`, which has no visible player (id `gong`).', hi: 'School ki ghanti: button `Ring` `media/bell.mp3` bajaye, player dikhe nahi (id `gong`).' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["audio#gong[src=\\"media/bell.mp3\\"]","!audio[controls]",["js:(() => { let n = 0; $('#gong').play = () => { n++; return Promise.resolve(); }; $('button').click(); return n === 1; })()","A click on Ring should call play().","Ring par click play() chalaye."]]);`, solution: `<audio id="gong" src="media/bell.mp3"></audio>
<button onclick="gong.play()">Ring</button>` } },
    { exercise: { task: { en: 'Three houses with their colours: `section` with three `div` of the classes `red`, `blue`, `green` in a row of equal widths. The parent is `.houses`.', hi: 'Teen houses: `.houses` mein classes `red`, `blue`, `green` ke teen `div`, barabar chaudai ki row.' }, starter: `<style>
  .red { background: tomato; } .blue { background: skyblue; } .green { background: lightgreen; }

</style>
<section class="houses"><div class="red">Red</div><div class="blue">Blue</div><div class="green">Green</div></section>`, test: `return ck([["js:(() => { const r = $$('.houses div').map((d) => d.getBoundingClientRect()); return r.length === 3 && r.every((x) => Math.abs(x.top - r[0].top) \\u003c 1 && Math.abs(x.width - r[0].width) \\u003c 1.5) && r[2].right > $('.houses').getBoundingClientRect().right - 2; })()","Three equal boxes in one row over the full width.","Poori chaudai mein teen barabar dabbe ek row mein."],".houses .red + .blue + .green"]);`, solution: `<style>
  .red { background: tomato; } .blue { background: skyblue; } .green { background: lightgreen; }
  .houses { display: flex; }
  .houses div { flex: 1; }
</style>
<section class="houses"><div class="red">Red</div><div class="blue">Blue</div><div class="green">Green</div></section>` } },
    { exercise: { task: { en: 'The result of a vote as a bar in HTML: 24 of 40 pupils, text `24 of 40`, as a finished measurement.', hi: 'Vote ka natija: 40 mein 24 bachche, text `24 of 40`, maapi hui value.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmeter value=\\"24\\" min=\\"0\\" max=\\"40\\">24 of 40\\u003c/meter>");', solution: '<meter value="24" min="0" max="40">24 of 40</meter>' } },
    { exercise: { task: { en: 'A bus list where `Bus 4` is highlighted like with a pen: bullets `Bus 3`, `Bus 4`.', hi: 'Bus list, `Bus 4` pen jaisa highlight: bullets `Bus 3`, `Bus 4`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\u003cli>Bus 3\\u003c/li>\\u003cli>\\u003cmark>Bus 4\\u003c/mark>\\u003c/li>\\u003c/ul>");', solution: '<ul><li>Bus 3</li><li><mark>Bus 4</mark></li></ul>' } },
    { exercise: { task: { en: 'The word `photosynthesis` is explained: paragraph `Photosynthesis turns light into sugar.`', hi: '`Photosynthesis` shabd samjhaya ja raha: paragraph `Photosynthesis turns light into sugar.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cdfn>Photosynthesis\\u003c/dfn> turns light into sugar.\\u003c/p>");', solution: '<p><dfn>Photosynthesis</dfn> turns light into sugar.</p>' } },
    { exercise: { task: { en: '`CO2` right: paragraph `Plants need CO2.`', hi: '`CO2` sahi: paragraph `Plants need CO2.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Plants need CO\\u003csub>2\\u003c/sub>.\\u003c/p>");', solution: '<p>Plants need CO<sub>2</sub>.</p>' } },
    { exercise: { task: { en: 'A Python lesson shows `print("Hi")` as code in the sentence `Run print("Hi") now.`', hi: 'Python lesson vaakya `Run print("Hi") now.` mein `print("Hi")` code dikhaye.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Run \\u003ccode>print(\\"Hi\\")\\u003c/code> now.\\u003c/p>");', solution: '<p>Run <code>print("Hi")</code> now.</p>' } },
    { exercise: { task: { en: 'A contact block for parents: mail link `office@example.com` and phone link `0484 111` (`tel:+91484111`), in the right element, separated by a new line.', hi: 'Parents ke liye contact: mail link `office@example.com` aur phone link `0484 111` (`tel:+91484111`), sahi element, nayi line se alag.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003caddress>\\u003ca href=\\"mailto:office@example.com\\">office@example.com\\u003c/a>\\u003cbr>\\u003ca href=\\"tel:+91484111\\">0484 111\\u003c/a>\\u003c/address>");', solution: '<address><a href="mailto:office@example.com">office@example.com</a><br><a href="tel:+91484111">0484 111</a></address>' } },
    { exercise: { task: { en: 'A page with five mistakes: repair title, heading, list, picture text (`Our library`) and the closing tag of the link.', hi: 'Paanch galtiyon wala page: title, heading, list, picture text (`Our library`) aur link ka closing tag theek karo.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <titel>Library</titel>
</head>
<body>
  <h1>Library<h1>
  <ul><li>Novels</li><p>Maps</p></ul>
  <img src="pics/books.svg">
  <a href="new.html">New books<a>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Library\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>Library\\u003c/h1>\\n  \\u003cul>\\u003cli>Novels\\u003c/li>\\u003cli>Maps\\u003c/li>\\u003c/ul>\\n  \\u003cimg src=\\"pics/books.svg\\" alt=\\"Our library\\">\\n  \\u003ca href=\\"new.html\\">New books\\u003c/a>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Library</title>
</head>
<body>
  <h1>Library</h1>
  <ul><li>Novels</li><li>Maps</li></ul>
  <img src="pics/books.svg" alt="Our library">
  <a href="new.html">New books</a>
</body>
</html>` } },
  ],
};
