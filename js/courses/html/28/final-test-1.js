export default {
  id: 'final-test-1',
  title: { en: 'Final test, part 1: everything up to forms', hi: 'Final test, hissa 1: forms tak sab' },
  blocks: [
    { en: 'No explanation, no hints. Tasks from the whole first half. If you solve four out of five without looking anything up, you know HTML really well.', hi: 'Na samjhaana, na hint. Pehle aadhe hisse ke sawaal. 80% bina kahin dekhe ho jaayein toh tumhe HTML sach mein aata hai.' },
    { exercise: { task: { en: 'A main heading `Observatory` and a paragraph `Look up!` with both words important.', hi: 'Main heading `Observatory`, paragraph `Look up!`, dono shabd zaroori.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1>Observatory\\u003c/h1>\\n\\u003cp>\\u003cstrong>Look up!\\u003c/strong>\\u003c/p>");', solution: `<h1>Observatory</h1>
<p><strong>Look up!</strong></p>` } },
    { exercise: { task: { en: 'A paragraph with a formula: `F = m a` where all three letters are variables, separated as shown.', hi: 'Formula paragraph: `F = m a`, teeno akshar variables, jaise dikhaya.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cvar>F\\u003c/var> = \\u003cvar>m\\u003c/var> \\u003cvar>a\\u003c/var>\\u003c/p>");', solution: '<p><var>F</var> = <var>m</var> <var>a</var></p>' } },
    { exercise: { task: { en: 'The isotope carbon-14: paragraph with a high `14` followed directly by `C`.', hi: 'Carbon-14: paragraph mein upar `14`, turant baad `C`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003csup>14\\u003c/sup>C\\u003c/p>");', solution: '<p><sup>14</sup>C</p>' } },
    { exercise: { task: { en: 'The visible text `Use &lt; for <` (exactly like this) in a paragraph.', hi: 'Paragraph mein dikhne wala text `Use &lt; for <` (bilkul aisa).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Use &amp;lt; for &lt;\\u003c/p>");', solution: '<p>Use &amp;lt; for &lt;</p>' } },
    { exercise: { task: { en: 'An old name and a new one: `Madras` deleted, `Chennai` inserted, one space, in a paragraph.', hi: 'Purana aur naya naam: `Madras` hataya, `Chennai` joda, ek space, paragraph mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cdel>Madras\\u003c/del> \\u003cins>Chennai\\u003c/ins>\\u003c/p>");', solution: '<p><del>Madras</del> <ins>Chennai</ins></p>' } },
    { exercise: { task: { en: 'The Sanskrit word `योग` (code `sa`) in the paragraph `The word योग means union.`', hi: 'Sanskrit shabd `योग` (code `sa`), paragraph `The word योग means union.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The word \\u003cspan lang=\\"sa\\">योग\\u003c/span> means union.\\u003c/p>");', solution: '<p>The word <span lang="sa">योग</span> means union.</p>' } },
    { exercise: { task: { en: 'A quotation with its source: `blockquote` with the paragraph `Stars are patient.`, source address `https://example.com/stars`, then a paragraph with the work `Night Notes`.', hi: 'Source wala quote: `blockquote`, paragraph `Stars are patient.`, source `https://example.com/stars`, phir paragraph mein kaam `Night Notes`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cblockquote cite=\\"https://example.com/stars\\">\\u003cp>Stars are patient.\\u003c/p>\\u003c/blockquote>\\n\\u003cp>\\u003ccite>Night Notes\\u003c/cite>\\u003c/p>");', solution: `<blockquote cite="https://example.com/stars"><p>Stars are patient.</p></blockquote>
<p><cite>Night Notes</cite></p>` } },
    { exercise: { task: { en: '`Turn it off with Shift + Esc.` with both keys marked, in a paragraph.', hi: 'Paragraph `Turn it off with Shift + Esc.`, dono keys marked.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Turn it off with \\u003ckbd>Shift\\u003c/kbd> + \\u003ckbd>Esc\\u003c/kbd>.\\u003c/p>");', solution: '<p>Turn it off with <kbd>Shift</kbd> + <kbd>Esc</kbd>.</p>' } },
    { exercise: { task: { en: 'A list that begins at 5 with `Jupiter` and `Saturn`.', hi: '5 se shuru list: `Jupiter`, `Saturn`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col start=\\"5\\">\\u003cli>Jupiter\\u003c/li>\\u003cli>Saturn\\u003c/li>\\u003c/ol>");', solution: '<ol start="5"><li>Jupiter</li><li>Saturn</li></ol>' } },
    { exercise: { task: { en: '`Telescopes` with the inner numbered list `Buy`, `Build`, in a bullet list.', hi: 'Bullet list: `Telescopes` ke andar number wali list `Buy`, `Build`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\u003cli>Telescopes\\u003col>\\u003cli>Buy\\u003c/li>\\u003cli>Build\\u003c/li>\\u003c/ol>\\u003c/li>\\u003c/ul>");', solution: '<ul><li>Telescopes<ol><li>Buy</li><li>Build</li></ol></li></ul>' } },
    { exercise: { task: { en: 'One term, two descriptions: `Nova` / `A star that suddenly shines` / `The Latin word for new`.', hi: 'Ek shabd, do matlab: `Nova` / `A star that suddenly shines` / `The Latin word for new`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdl>\\u003cdt>Nova\\u003c/dt>\\u003cdd>A star that suddenly shines\\u003c/dd>\\u003cdd>The Latin word for new\\u003c/dd>\\u003c/dl>");', solution: '<dl><dt>Nova</dt><dd>A star that suddenly shines</dd><dd>The Latin word for new</dd></dl>' } },
    { exercise: { task: { en: 'A table, 2 rows: `Planet` heading over 2 columns; below it `Mars`, `Venus`.', hi: '2 rows ki table: heading `Planet` 2 columns par; neeche `Mars`, `Venus`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\u003ctr>\\u003cth colspan=\\"2\\">Planet\\u003c/th>\\u003c/tr>\\u003ctr>\\u003ctd>Mars\\u003c/td>\\u003ctd>Venus\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><th colspan="2">Planet</th></tr><tr><td>Mars</td><td>Venus</td></tr></table>' } },
    { exercise: { task: { en: 'A table with all parts: caption `Visitors`; head `Day`, `Number`; body `Sat` `120`, `Sun` `180`; foot `Sum` `300`. Headings only in the head.', hi: 'Saare hisson wali table: caption `Visitors`; head `Day`, `Number`; body `Sat` `120`, `Sun` `180`; foot `Sum` `300`. Headings sirf head mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003ccaption>Visitors\\u003c/caption>\\n  \\u003cthead>\\u003ctr>\\u003cth>Day\\u003c/th>\\u003cth>Number\\u003c/th>\\u003c/tr>\\u003c/thead>\\n  \\u003ctbody>\\u003ctr>\\u003ctd>Sat\\u003c/td>\\u003ctd>120\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Sun\\u003c/td>\\u003ctd>180\\u003c/td>\\u003c/tr>\\u003c/tbody>\\n  \\u003ctfoot>\\u003ctr>\\u003ctd>Sum\\u003c/td>\\u003ctd>300\\u003c/td>\\u003c/tr>\\u003c/tfoot>\\n\\u003c/table>");', solution: `<table>
  <caption>Visitors</caption>
  <thead><tr><th>Day</th><th>Number</th></tr></thead>
  <tbody><tr><td>Sat</td><td>120</td></tr><tr><td>Sun</td><td>180</td></tr></tbody>
  <tfoot><tr><td>Sum</td><td>300</td></tr></tfoot>
</table>` } },
    { exercise: { task: { en: 'L-shape: cell `A` is 2 rows high, cell `B` 2 columns wide in row 1; row 2 has `C`, `D`.', hi: 'L-shape: cell `A` 2 row lamba, `B` row 1 mein 2 column chauda; row 2 mein `C`, `D`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\u003ctr>\\u003ctd rowspan=\\"2\\">A\\u003c/td>\\u003ctd colspan=\\"2\\">B\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>C\\u003c/td>\\u003ctd>D\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><td rowspan="2">A</td><td colspan="2">B</td></tr><tr><td>C</td><td>D</td></tr></table>' } },
    { exercise: { task: { en: 'A link `Night plan` to the part `may` of the page `../plans/2027.html`.', hi: '`../plans/2027.html` ke `may` hisse ka link `Night plan`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"../plans/2027.html#may\\">Night plan\\u003c/a>");', solution: '<a href="../plans/2027.html#may">Night plan</a>' } },
    { exercise: { task: { en: 'A mail link `Ask Dr. Bose` to `bose@example.com` with the subject `Black holes`.', hi: '`bose@example.com` ka mail link `Ask Dr. Bose`, subject `Black holes`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"mailto:bose@example.com?subject=Black%20holes\\">Ask Dr. Bose\\u003c/a>");', solution: '<a href="mailto:bose@example.com?subject=Black%20holes">Ask Dr. Bose</a>' } },
    { exercise: { task: { en: 'The picture `pics/city.svg` (`City under the moon`), 400 × 300, loaded lazily, as a link to `city.html`.', hi: 'Picture `pics/city.svg` (`City under the moon`), 400 × 300, lazy, `city.html` ka link.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"city.html\\">\\u003cimg src=\\"pics/city.svg\\" alt=\\"City under the moon\\" width=\\"400\\" height=\\"300\\" loading=\\"lazy\\">\\u003c/a>");', solution: '<a href="city.html"><img src="pics/city.svg" alt="City under the moon" width="400" height="300" loading="lazy"></a>' } },
    { exercise: { task: { en: 'A figure with two pictures (`photos/peaks.jpg` `Day`, `photos/city.jpg` `Night`, width 150 each) and one caption `Day and night`.', hi: 'Do pictures ka figure (`photos/peaks.jpg` `Day`, `photos/city.jpg` `Night`, width 150), ek caption `Day and night`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfigure>\\u003cimg src=\\"photos/peaks.jpg\\" alt=\\"Day\\" width=\\"150\\">\\u003cimg src=\\"photos/city.jpg\\" alt=\\"Night\\" width=\\"150\\">\\u003cfigcaption>Day and night\\u003c/figcaption>\\u003c/figure>");', solution: '<figure><img src="photos/peaks.jpg" alt="Day" width="150"><img src="photos/city.jpg" alt="Night" width="150"><figcaption>Day and night</figcaption></figure>' } },
    { exercise: { task: { en: '`picture`: AVIF `sky.avif`, then WebP `sky.webp`, then `sky.jpg` (`Sky`).', hi: '`picture`: AVIF `sky.avif`, phir WebP `sky.webp`, phir `sky.jpg` (`Sky`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpicture>\\u003csource type=\\"image/avif\\" srcset=\\"sky.avif\\">\\u003csource type=\\"image/webp\\" srcset=\\"sky.webp\\">\\u003cimg src=\\"sky.jpg\\" alt=\\"Sky\\">\\u003c/picture>");', solution: '<picture><source type="image/avif" srcset="sky.avif"><source type="image/webp" srcset="sky.webp"><img src="sky.jpg" alt="Sky"></picture>' } },
    { exercise: { task: { en: '`.moon`: 90 × 90 pixels, a circle, `#f4f1c9`, with the glow `0 0 40px #f4f1c9`.', hi: '`.moon`: 90 × 90 pixel, gola, `#f4f1c9`, glow `0 0 40px #f4f1c9`.' }, starter: `<style>
  body { background: #0b1026; }

</style>
<div class="moon"></div>`, test: 'return same("\\u003cstyle>\\n  body { background: #0b1026; }\\n  .moon { width: 90px; height: 90px; border-radius: 50%; background: #f4f1c9; box-shadow: 0 0 40px #f4f1c9; }\\n\\u003c/style>\\n\\u003cdiv class=\\"moon\\">\\u003c/div>");', solution: `<style>
  body { background: #0b1026; }
  .moon { width: 90px; height: 90px; border-radius: 50%; background: #f4f1c9; box-shadow: 0 0 40px #f4f1c9; }
</style>
<div class="moon"></div>` } },
    { exercise: { task: { en: '`nav`: links in a row, spread over the full width with equal space between them, no underline.', hi: '`nav`: links row mein, poori chaudai par barabar jagah, underline nahi.' }, starter: `<style>

</style>
<nav><a href="#1">Sun</a><a href="#2">Moon</a><a href="#3">Stars</a></nav>`, test: 'return same("\\u003cstyle>\\n  nav { display: flex; justify-content: space-between; }\\n  nav a { text-decoration: none; }\\n\\u003c/style>\\n\\u003cnav>\\u003ca href=\\"#1\\">Sun\\u003c/a>\\u003ca href=\\"#2\\">Moon\\u003c/a>\\u003ca href=\\"#3\\">Stars\\u003c/a>\\u003c/nav>");', solution: `<style>
  nav { display: flex; justify-content: space-between; }
  nav a { text-decoration: none; }
</style>
<nav><a href="#1">Sun</a><a href="#2">Moon</a><a href="#3">Stars</a></nav>` } },
    { exercise: { task: { en: '`.g`: 2 columns, the first twice as wide as the second, gap 20 pixels; the box `.all` fills both.', hi: '`.g`: 2 columns, pehla doosre se do guna, gap 20 pixel; `.all` dono bhare.' }, starter: `<style>

</style>
<div class="g"><div>Main</div><div>Side</div><div class="all">Foot</div></div>`, test: 'return same("\\u003cstyle>\\n  .g { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; }\\n  .all { grid-column: span 2; }\\n\\u003c/style>\\n\\u003cdiv class=\\"g\\">\\u003cdiv>Main\\u003c/div>\\u003cdiv>Side\\u003c/div>\\u003cdiv class=\\"all\\">Foot\\u003c/div>\\u003c/div>");', solution: `<style>
  .g { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; }
  .all { grid-column: span 2; }
</style>
<div class="g"><div>Main</div><div>Side</div><div class="all">Foot</div></div>` } },
    { exercise: { task: { en: 'Dark mode: `body` is `white` with `black` text; if the device prefers dark, `black` with `white` text.', hi: 'Dark mode: `body` `white`, text `black`; device dark chaahe toh `black`, text `white`.' }, starter: `<style>

</style>
<p>Good night</p>`, test: 'return same("\\u003cstyle>\\n  body { background: white; color: black; }\\n  @media (prefers-color-scheme: dark) {\\n    body { background: black; color: white; }\\n  }\\n\\u003c/style>\\n\\u003cp>Good night\\u003c/p>");', solution: `<style>
  body { background: white; color: black; }
  @media (prefers-color-scheme: dark) {
    body { background: black; color: white; }
  }
</style>
<p>Good night</p>` } },
    { exercise: { task: { en: 'A page skeleton: `header` with `h1` `Astro Club`, `main` with a `section` (`h2` `Next evening`), `footer` with `Bring a jacket`.', hi: 'Dhaancha: `header` mein `h1` `Astro Club`, `main` mein `section` (`h2` `Next evening`), `footer` mein `Bring a jacket`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cheader>\\u003ch1>Astro Club\\u003c/h1>\\u003c/header>\\n\\u003cmain>\\u003csection>\\u003ch2>Next evening\\u003c/h2>\\u003c/section>\\u003c/main>\\n\\u003cfooter>Bring a jacket\\u003c/footer>");', solution: `<header><h1>Astro Club</h1></header>
<main><section><h2>Next evening</h2></section></main>
<footer>Bring a jacket</footer>` } },
    { exercise: { task: { en: 'A needed text field `star` (`Favourite star `) with at most 20 characters and the placeholder `Sirius`.', hi: 'Zaroori text field `star` (`Favourite star `), max 20 akshar, placeholder `Sirius`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Favourite star \\u003cinput type=\\"text\\" name=\\"star\\" maxlength=\\"20\\" placeholder=\\"Sirius\\" required>\\u003c/label>");', solution: '<label>Favourite star <input type="text" name="star" maxlength="20" placeholder="Sirius" required></label>' } },
    { exercise: { task: { en: 'A date-and-time field `when` (`When? `) not before 1 May 2027, 20:00.', hi: 'Din aur samay ka field `when` (`When? `), 1 May 2027, 20:00 se pehle nahi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>When? \\u003cinput type=\\"datetime-local\\" name=\\"when\\" min=\\"2027-05-01T20:00\\">\\u003c/label>");', solution: '<label>When? <input type="datetime-local" name="when" min="2027-05-01T20:00"></label>' } },
    { exercise: { task: { en: 'A group `Equipment` with the checkboxes `eq`: ` Telescope` (`t`), ` Chair` (`c`, ticked).', hi: 'Group `Equipment`, checkbox `eq`: ` Telescope` (`t`), ` Chair` (`c`, tick).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfieldset>\\u003clegend>Equipment\\u003c/legend>\\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"eq\\" value=\\"t\\"> Telescope\\u003c/label>\\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"eq\\" value=\\"c\\" checked> Chair\\u003c/label>\\u003c/fieldset>");', solution: '<fieldset><legend>Equipment</legend><label><input type="checkbox" name="eq" value="t"> Telescope</label><label><input type="checkbox" name="eq" value="c" checked> Chair</label></fieldset>' } },
    { exercise: { task: { en: 'A list `place` (`Place `) with the groups `Hills` (`Ooty`, `Shimla`) and `Desert` (`Jaisalmer`).', hi: 'List `place` (`Place `), groups `Hills` (`Ooty`, `Shimla`) aur `Desert` (`Jaisalmer`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Place \\u003cselect name=\\"place\\">\\u003coptgroup label=\\"Hills\\">\\u003coption>Ooty\\u003c/option>\\u003coption>Shimla\\u003c/option>\\u003c/optgroup>\\u003coptgroup label=\\"Desert\\">\\u003coption>Jaisalmer\\u003c/option>\\u003c/optgroup>\\u003c/select>\\u003c/label>");', solution: '<label>Place <select name="place"><optgroup label="Hills"><option>Ooty</option><option>Shimla</option></optgroup><optgroup label="Desert"><option>Jaisalmer</option></optgroup></select></label>' } },
    { exercise: { task: { en: 'Upload form to `/photos`: several pictures `p` (`Your photos `), button `Upload`. The files must really arrive.', hi: '`/photos` ka upload form: kai pictures `p` (`Your photos `), button `Upload`. Files sach mein pahunchein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/photos\\" method=\\"post\\" enctype=\\"multipart/form-data\\">\\u003clabel>Your photos \\u003cinput type=\\"file\\" name=\\"p\\" accept=\\"image/*\\" multiple>\\u003c/label>\\u003cbutton>Upload\\u003c/button>\\u003c/form>");', solution: '<form action="/photos" method="post" enctype="multipart/form-data"><label>Your photos <input type="file" name="p" accept="image/*" multiple></label><button>Upload</button></form>' } },
    { exercise: { task: { en: 'Six mistakes. Repair the page: doctype, charset, heading, link, picture attribute, list.', hi: 'Chhah galtiyan. Page theek karo: doctype, charset, heading, link, picture attribute, list.' }, starter: `<!DOCTYPE>
<html lang="en">
<head>
  <meta char="utf-8">
  <title>Comets</title>
</head>
<body>
  <h1>Comets</h2>
  <a url="list.html">All comets</a>
  <img src="pics/mountain.svg" text="Comet over a hill">
  <ul><li>Halley<li>Encke</ul>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Comets\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>Comets\\u003c/h1>\\n  \\u003ca href=\\"list.html\\">All comets\\u003c/a>\\n  \\u003cimg src=\\"pics/mountain.svg\\" alt=\\"Comet over a hill\\">\\n  \\u003cul>\\u003cli>Halley\\u003c/li>\\u003cli>Encke\\u003c/li>\\u003c/ul>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Comets</title>
</head>
<body>
  <h1>Comets</h1>
  <a href="list.html">All comets</a>
  <img src="pics/mountain.svg" alt="Comet over a hill">
  <ul><li>Halley</li><li>Encke</li></ul>
</body>
</html>` } },
  ],
};
