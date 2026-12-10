// HTML, part 1: structure, text, links, lists, tables, attributes, CSS/JS, images, forms, sectioning. Original lessons.
// Code is written with String.raw. Inside it, ‹ stands for a backtick and ¤{ for ${.
const c = (s, ...v) => String.raw(s, ...v).replaceAll('‹', '`').replaceAll('¤{', '${');

export const htmlDeep = {
  title: { en: 'HTML in depth', hi: 'HTML gehraai se' },
  lessons: [
    {
      id: 'doctype-head',
      title: { en: 'Doctype, head, comments and HTML syntax rules', hi: 'Doctype, head, comments aur HTML ke syntax niyam' },
      blocks: [
        { en: `**\`<!DOCTYPE html>\`** must be the very first line. It tells the browser to use **standards mode**. Without it the browser falls back to "quirks mode", copying the bugs of 1990s browsers, and layouts behave strangely. Older pages carry long doctypes (HTML 4.01, XHTML 1.0); HTML5 simplified it to these 15 characters.

**Page skeleton**
- \`<html lang="en">\`: the root. \`lang\` helps screen readers pronounce words and browsers translate and hyphenate.
- \`<head>\`: information **about** the page: \`<meta charset="utf-8">\` (first, so every character such as ₹ or अ shows correctly), \`<meta name="viewport" …>\`, \`<title>\` (tab title and search result title), links to CSS, scripts.
- \`<body>\`: everything people see.

**Comments**: \`<!-- this is ignored -->\`. Use them to explain structure or switch markup off temporarily. They are visible in "View Source", so never put secrets in them.`,
          hi: `**\`<!DOCTYPE html>\`** bilkul pehli line honi chahiye. Ye browser ko **standards mode** chalane ko kehta hai. Iske bina browser "quirks mode" mein chala jaata hai, jo 1990s ke browsers ke bugs ki nakal karta hai, aur layouts ajeeb chalte hain. Purane pages lambe doctypes rakhte hain (HTML 4.01, XHTML 1.0); HTML5 ne ise in 15 characters tak saral kar diya.

**Page ka dhaancha**
- \`<html lang="en">\`: root. \`lang\` screen readers ko shabd sahi bolne aur browsers ko translate va hyphenate karne mein madad karta hai.
- \`<head>\`: page **ke baare mein** jaankari: \`<meta charset="utf-8">\` (sabse pehle, taaki ₹ ya अ jaise har character sahi dikhe), \`<meta name="viewport" …>\`, \`<title>\` (tab ka title aur search result ka title), CSS ke links, scripts.
- \`<body>\`: jo kuch log dekhte hain.

**Comments**: \`<!-- ye ignore hota hai -->\`. Inse structure samjhao ya markup ko kuch der band karo. Ye "View Source" mein dikhte hain, isliye inme kabhi secrets mat rakho.` },
        { code: c`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Doctype demo</title>
  <!-- Comments can explain sections of the page -->
</head>
<body>
  <h1>Standards mode</h1>
  <p id="mode"></p>
  <script>
    document.getElementById("mode").textContent =
      "Mode: " + document.compatMode + " (CSS1Compat means standards mode) · doctype: " + document.doctype.name +
      " · charset: " + document.characterSet + " · lang: " + document.documentElement.lang;
  </script>
</body>
</html>` },
        { en: `**Syntax rules worth knowing**
- Tag names aren't case-sensitive (\`<P>\` works), but write them in lowercase.
- Attributes go in the opening tag: \`<a href="/learn" title="Courses">\`. Quote values; boolean attributes need no value: \`<input disabled>\`.
- Close elements in the reverse order you opened them: \`<p><b>bold</b></p>\`, never \`<p><b>bold</p></b>\`.
- Some elements can't contain others: no \`<div>\` inside \`<p>\`, no \`<a>\` inside \`<a>\`.
- Browsers forgive many mistakes, but forgiving isn't the same as correct. Check your page with the W3C validator (validator.w3.org).

The old doctypes, for recognising legacy pages:`,
          hi: `**Syntax ke kaam ke niyam**
- Tag names case-sensitive nahi hote (\`<P>\` chalta hai), lekin lowercase mein likho.
- Attributes opening tag mein jaate hain: \`<a href="/learn" title="Courses">\`. Values quotes mein; boolean attributes ko value nahi chahiye: \`<input disabled>\`.
- Elements ko kholne ke ulte order mein band karo: \`<p><b>bold</b></p>\`, kabhi \`<p><b>bold</p></b>\` nahi.
- Kuch elements doosron ko andar nahi rakh sakte: \`<p>\` ke andar \`<div>\` nahi, \`<a>\` ke andar \`<a>\` nahi.
- Browsers bahut galtiyan maaf kar dete hain, lekin maaf karna sahi hona nahi hai. Page ko W3C validator (validator.w3.org) se check karo.

Purane pages pehchanne ke liye purane doctypes:` },
        { run: false, lang: 'html', code: c`<!-- HTML 4.01 Strict -->
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">

<!-- HTML 4.01 Transitional -->
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">

<!-- XHTML 1.0 Strict -->
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">

<!-- HTML5 (use this one) -->
<!DOCTYPE html>` },
        {
          exercise: {
            task: { en: 'Write a complete page: the HTML5 doctype, `<html lang="en">`, a head with `<meta charset="utf-8">` and the title `My Page`, and a body with an `<h1>`.', hi: 'Poora page likho: HTML5 doctype, `<html lang="en">`, head mein `<meta charset="utf-8">` aur title `My Page`, aur body mein ek `<h1>`.' },
            starter: '<html>\n  <body>\n    <h1>Hello</h1>\n  </body>\n</html>\n',
            test: "return document.doctype && document.doctype.name === 'html' && document.compatMode === 'CSS1Compat' && document.documentElement.lang === 'en' && !!document.querySelector('head meta[charset]') && document.title === 'My Page' && !!document.querySelector('body h1');",
            solution: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>',
          },
        },
      ],
    },
    {
      id: 'text-deep',
      title: { en: 'Headings, paragraphs and every text element', hi: 'Headings, paragraphs aur har text element' },
      blocks: [
        { en: `**Headings** \`<h1>\` to \`<h6>\` build the outline of a page, like a book's chapters and sections. Use **one \`<h1>\`** for the page topic, then go down in order (h2 → h3) without skipping levels. Choose the level by meaning, not by size; size is CSS's job. Screen-reader users jump between headings to find their way.

**Paragraphs and breaks**
- \`<p>\` for each paragraph. Browsers collapse extra spaces and new lines in your code into one space.
- \`<br>\` forces a line break inside a paragraph (addresses, poems). Don't use it for spacing.
- \`<hr>\` marks a change of topic.
- \`<pre>\` keeps spaces and line breaks exactly as typed.
- \`<wbr>\` suggests a place where a long word may break.`,
          hi: `**Headings** \`<h1>\` se \`<h6>\` page ka outline banate hain, kitaab ke chapters aur sections jaise. Page ke topic ke liye **ek \`<h1>\`**, phir order mein neeche (h2 → h3), levels chhode bina. Level matlab se chuno, size se nahi; size CSS ka kaam hai. Screen-reader users raasta dhundhne ke liye headings ke beech koodte hain.

**Paragraphs aur breaks**
- Har paragraph ke liye \`<p>\`. Browser aapke code ke extra spaces aur nayi lines ko ek space bana deta hai.
- \`<br>\` paragraph ke andar line todta hai (address, kavita). Spacing ke liye mat use karo.
- \`<hr>\` topic badalne ka nishaan hai.
- \`<pre>\` spaces aur line breaks bilkul jaise likhe waise rakhta hai.
- \`<wbr>\` lambe word mein todne ki jagah sujhata hai.` },
        { en: `**Text-level elements** add meaning to words inside a paragraph:

| Element | Meaning | Looks like |
|---|---|---|
| \`<strong>\` | important | bold |
| \`<b>\` | draw attention, no extra importance | bold |
| \`<em>\` | stress, changes the meaning of the sentence | italic |
| \`<i>\` | different voice: terms, foreign words, thoughts | italic |
| \`<mark>\` | highlighted, relevant here | yellow |
| \`<small>\` | side comments, fine print | smaller |
| \`<del>\` / \`<ins>\` | removed / added text (edits) | strike / underline |
| \`<s>\` | no longer accurate (old price) | strike |
| \`<u>\` | unarticulated annotation (spelling errors) | underline |
| \`<sub>\` / \`<sup>\` | subscript / superscript | H₂O, x² |
| \`<abbr title="…">\` | abbreviation with its full form | dotted underline |
| \`<time datetime="2026-01-26">\` | a date or time computers can read | normal |
| \`<dfn>\` | the defining instance of a term | italic |
| \`<bdo dir="rtl">\` / \`<bdi>\` | override / isolate text direction | |`,
          hi: `**Text-level elements** paragraph ke andar shabdon ko matlab dete hain:

| Element | Matlab | Dikhta hai |
|---|---|---|
| \`<strong>\` | zaroori | bold |
| \`<b>\` | dhyaan kheencho, extra importance nahi | bold |
| \`<em>\` | zor, vaakya ka matlab badalta hai | italic |
| \`<i>\` | alag awaaz: terms, videshi shabd, vichaar | italic |
| \`<mark>\` | highlight, yahan relevant | peela |
| \`<small>\` | side comments, chhota print | chhota |
| \`<del>\` / \`<ins>\` | hataya / joda gaya text (edits) | kata / underline |
| \`<s>\` | ab sahi nahi (purani keemat) | kata |
| \`<u>\` | annotation (spelling ki galti) | underline |
| \`<sub>\` / \`<sup>\` | neeche / upar chhota | H₂O, x² |
| \`<abbr title="…">\` | short form aur uska poora roop | dotted underline |
| \`<time datetime="2026-01-26">\` | computer padh sake aisi date ya time | normal |
| \`<dfn>\` | kisi term ki pehli paribhasha | italic |
| \`<bdo dir="rtl">\` / \`<bdi>\` | text ki disha badalna / alag rakhna | |` },
        { code: c`<h1>Water: a short guide</h1>
<h2>What it is made of</h2>
<p>Water is <dfn>H<sub>2</sub>O</dfn>: two hydrogen atoms and one oxygen atom.
   Einstein's famous formula is E = mc<sup>2</sup>.</p>
<p><strong>Warning:</strong> never drink water from an unknown source.
   I <em>really</em> mean it. The Hindi word is <i lang="hi">paani</i>.</p>
<p>Search results for "<mark>boil</mark>": <mark>boil</mark> water for one minute.</p>
<p>Price: <s>₹40</s> ₹30 <small>(offer ends <time datetime="2026-01-31">31 January</time>)</small></p>
<p>The <abbr title="World Health Organization">WHO</abbr> says <del>8</del> <ins>about 8 to 10</ins> glasses a day.</p>
<hr>
<h2>A short poem</h2>
<p>Rain on the roof,<br>tea in my cup,<br>monsoon is here.</p>
<pre>
  spaces     and
     line breaks   stay
</pre>
<p>Supercalifragilistic<wbr>expialidocious can break at the wbr.</p>
<p>Username: <bdi>إيمان</bdi> · reversed: <bdo dir="rtl">CodeSeekho</bdo></p>` },
        {
          exercise: {
            task: { en: 'Write a paragraph containing `CO<sub>2</sub>` (with a real subscript 2), `x<sup>2</sup>` (a superscript 2), and the word **danger** marked as important with `<strong>`.', hi: 'Ek paragraph likho jisme `CO<sub>2</sub>` (asli subscript 2), `x<sup>2</sup>` (superscript 2), aur **danger** shabd `<strong>` se important mark ho.' },
            starter: '<p>Write it here</p>\n',
            test: "const p = document.querySelector('p'); return !!p && p.querySelector('sub')?.textContent === '2' && p.querySelector('sup')?.textContent === '2' && /danger/i.test(p.querySelector('strong')?.textContent || '') && p.textContent.includes('CO2');",
            solution: '<p>Breathing out <strong>danger</strong>? No, just CO<sub>2</sub>. And the area is x<sup>2</sup>.</p>',
          },
        },
      ],
    },
    {
      id: 'links-nav',
      title: { en: 'Links in depth and navigation bars', hi: 'Links gehraai se aur navigation bars' },
      blocks: [
        { en: `An anchor \`<a href="…">\` links to:

| \`href\` | Goes to |
|---|---|
| \`https://example.com/page\` | another website (absolute URL) |
| \`about.html\`, \`../img/logo.png\` | a file relative to this page |
| \`/courses\` | a path from the root of this site |
| \`#contact\` | the element with \`id="contact"\` on this page |
| \`about.html#team\` | a section of another page |
| \`mailto:hi@example.com?subject=Hello\` | opens an email |
| \`tel:+919876543210\`, \`sms:+919876543210\` | calls or texts on phones |

Useful attributes:
- \`target="_blank"\` opens a new tab; add \`rel="noopener noreferrer"\` so the new page can't control yours.
- \`download\` or \`download="report.pdf"\` downloads instead of opening.
- \`title\` adds a tooltip; \`hreflang\` says the language of the target.

Write link text that makes sense on its own: "Download the syllabus (PDF)", not "click here".`,
          hi: `Anchor \`<a href="…">\` in jagahon par le jaata hai:

| \`href\` | Kahan jaata hai |
|---|---|
| \`https://example.com/page\` | doosri website (absolute URL) |
| \`about.html\`, \`../img/logo.png\` | is page ke hisaab se ek file |
| \`/courses\` | is site ke root se ek path |
| \`#contact\` | isi page par \`id="contact"\` wala element |
| \`about.html#team\` | doosre page ka ek section |
| \`mailto:hi@example.com?subject=Hello\` | email kholta hai |
| \`tel:+919876543210\`, \`sms:+919876543210\` | phone par call ya message |

Kaam ke attributes:
- \`target="_blank"\` naya tab kholta hai; \`rel="noopener noreferrer"\` jodo taaki naya page aapke page ko control na kar sake.
- \`download\` ya \`download="report.pdf"\` kholne ki jagah download karta hai.
- \`title\` tooltip jodta hai; \`hreflang\` target ki bhasha batata hai.

Link text aisa likho jo akele bhi samajh aaye: "Syllabus download karo (PDF)", "yahan click karo" nahi.` },
        { code: c`<style>
  .nav { display: flex; gap: 6px; list-style: none; padding: 8px; margin: 0 0 12px; background: #1f2330; border-radius: 12px; }
  .nav a { color: #ddd; text-decoration: none; padding: 6px 12px; border-radius: 8px; display: block; }
  .nav a:hover { background: #3a3f50; color: white; }
  .nav a[aria-current="page"] { background: #E4572E; color: white; }
  .skip { position: absolute; left: -999px; } .skip:focus { left: 10px; top: 10px; background: gold; padding: 6px; }
  section { min-height: 140px; border-top: 1px dashed #ccc; padding-top: 6px; }
</style>
<a class="skip" href="#main">Skip to content</a>
<nav aria-label="Main">
  <ul class="nav">
    <li><a href="#main" aria-current="page">Home</a></li>
    <li><a href="#courses">Courses</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>
<main id="main">
  <p>Jump links: <a href="#courses">see courses</a> · <a href="#contact">contact us</a></p>
  <p><a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">MDN Web Docs (opens a new tab)</a></p>
  <p><a href="data:text/plain,Hello%20from%20CodeSeekho" download="hello.txt">Download hello.txt</a></p>
  <p><a href="mailto:hello@example.com?subject=Course%20question">Email us</a> · <a href="tel:+919876543210">Call +91 98765 43210</a></p>
  <section id="courses"><h2>Courses</h2></section>
  <section id="contact"><h2>Contact</h2></section>
</main>` },
        {
          exercise: {
            task: { en: 'Build a `<nav>` with a list of three links (Home, Learn, Practice). Mark **Learn** as the current page with `aria-current="page"`. Below the nav add an email link to `help@codeseekho.in`.', hi: 'Teen links (Home, Learn, Practice) ki list wala `<nav>` banao. **Learn** ko `aria-current="page"` se current page mark karo. Nav ke neeche `help@codeseekho.in` ka email link jodo.' },
            starter: '<nav>\n\n</nav>\n',
            test: "const links = [...document.querySelectorAll('nav li a')]; const cur = document.querySelector('nav a[aria-current=\"page\"]'); const mail = document.querySelector('a[href^=\"mailto:\"]'); return links.length === 3 && !!cur && /learn/i.test(cur.textContent) && !!mail && mail.getAttribute('href').includes('help@codeseekho.in');",
            solution: '<nav>\n  <ul>\n    <li><a href="#home">Home</a></li>\n    <li><a href="#learn" aria-current="page">Learn</a></li>\n    <li><a href="#practice">Practice</a></li>\n  </ul>\n</nav>\n<p><a href="mailto:help@codeseekho.in">Email help@codeseekho.in</a></p>',
          },
        },
      ],
    },
    {
      id: 'lists-deep',
      title: { en: 'Lists in depth: ordered, nested and description lists', hi: 'Lists gehraai se: ordered, nested aur description lists' },
      blocks: [
        { en: `- \`<ul>\`: **unordered** list, when order doesn't matter (ingredients, features).
- \`<ol>\`: **ordered** list, when it does (steps, rankings). Attributes:
  - \`type="1 | a | A | i | I"\` (numbers, letters, Roman numerals)
  - \`start="5"\` to begin at 5, \`reversed\` to count down
  - \`<li value="10">\` to jump to a number
- **Nesting**: put a whole new \`<ul>\` or \`<ol>\` **inside an \`<li>\`**, never directly inside another list.
- \`<dl>\`: a **description list** of terms \`<dt>\` and their descriptions \`<dd>\`. Use it for glossaries, FAQs, and "label: value" details. One term can have several descriptions.

Menus and navigation bars are lists too; CSS removes the bullets.`,
          hi: `- \`<ul>\`: **unordered** list, jab order matter na kare (saamagri, features).
- \`<ol>\`: **ordered** list, jab kare (steps, ranking). Attributes:
  - \`type="1 | a | A | i | I"\` (numbers, letters, Roman numerals)
  - 5 se shuru karne ke liye \`start="5"\`, ulti ginti ke liye \`reversed\`
  - kisi number par koodne ke liye \`<li value="10">\`
- **Nesting**: poori nayi \`<ul>\` ya \`<ol>\` **\`<li>\` ke andar** rakho, kabhi seedhe doosri list ke andar nahi.
- \`<dl>\`: terms \`<dt>\` aur unke description \`<dd>\` ki **description list**. Glossary, FAQ, aur "label: value" details ke liye. Ek term ke kai descriptions ho sakte hain.

Menus aur navigation bars bhi lists hi hain; CSS bullets hata deta hai.` },
        { code: c`<h3>Masala chai</h3>
<ul>
  <li>Water and milk</li>
  <li>Tea leaves</li>
  <li>Spices
    <ul>
      <li>Ginger</li>
      <li>Cardamom</li>
    </ul>
  </li>
</ul>
<ol>
  <li>Boil water with spices</li>
  <li>Add tea leaves, then milk</li>
  <li>Strain and serve</li>
</ol>

<h3>Top scores (counting down)</h3>
<ol reversed>
  <li>Ananya</li><li>Diya</li><li>Priya</li>
</ol>
<ol type="A"><li>Option A</li><li>Option B</li></ol>
<ol type="i" start="4"><li>Chapter iv</li><li>Chapter v</li><li value="10">Chapter x</li></ol>

<h3>Glossary</h3>
<dl>
  <dt>HTML</dt><dd>The structure of a web page.</dd>
  <dt>CSS</dt><dd>The look of a web page.</dd>
  <dt>JS</dt><dt>JavaScript</dt><dd>The behaviour of a web page.</dd>
</dl>` },
        {
          exercise: {
            task: { en: 'Make an ordered list that **starts at 5** and counts **down** (`reversed`), whose first item contains a nested unordered list. Then a description list with **two** terms.', hi: 'Ek ordered list banao jo **5 se shuru** ho aur **ulti** gine (`reversed`), jiske pehle item ke andar ek nested unordered list ho. Phir **do** terms wali description list.' },
            starter: '<ol>\n  <li>First</li>\n</ol>\n',
            test: "const ol = document.querySelector('ol'); return !!ol && ol.start === 5 && ol.reversed && !!ol.querySelector(':scope > li > ul > li') && document.querySelectorAll('dl > dt').length === 2 && document.querySelectorAll('dl > dd').length >= 2;",
            solution: '<ol start="5" reversed>\n  <li>First\n    <ul><li>detail</li></ul>\n  </li>\n  <li>Second</li>\n</ol>\n<dl>\n  <dt>Term one</dt><dd>Meaning one</dd>\n  <dt>Term two</dt><dd>Meaning two</dd>\n</dl>',
          },
        },
      ],
    },
    {
      id: 'tables-deep',
      title: { en: 'Tables in depth: headers, spanning, groups', hi: 'Tables gehraai se: headers, spanning, groups' },
      blocks: [
        { en: `Tables are for **data with rows and columns**: timetables, price lists, results. Don't use them for page layout.

- \`<table>\` holds everything; \`<caption>\` gives it a title (read first by screen readers).
- Group rows: \`<thead>\` (headings), \`<tbody>\` (data, can have several), \`<tfoot>\` (totals).
- \`<tr>\` is a row. Cells are \`<th>\` (heading) or \`<td>\` (data).
- \`scope="col"\` or \`scope="row"\` on \`<th>\` says which cells it labels. For complex tables, give headers an \`id\` and list them on cells with \`headers="id1 id2"\`.
- **Spanning**: \`colspan="2"\` stretches a cell across two columns, \`rowspan="3"\` down three rows. The cells it covers are simply left out.
- \`<colgroup>\` and \`<col span="2">\` style whole columns (background, width).`,
          hi: `Tables **rows aur columns wale data** ke liye hain: timetable, price list, results. Page layout ke liye mat use karo.

- \`<table>\` sab rakhta hai; \`<caption>\` use title deta hai (screen readers pehle padhte hain).
- Rows ke group: \`<thead>\` (headings), \`<tbody>\` (data, kai bhi ho sakte hain), \`<tfoot>\` (totals).
- \`<tr>\` ek row hai. Cells \`<th>\` (heading) ya \`<td>\` (data) hote hain.
- \`<th>\` par \`scope="col"\` ya \`scope="row"\` batata hai ki wo kaunse cells ka label hai. Mushkil tables mein headers ko \`id\` do aur cells par \`headers="id1 id2"\` likho.
- **Spanning**: \`colspan="2"\` cell ko do columns tak failata hai, \`rowspan="3"\` teen rows neeche tak. Jo cells dhak jaate hain unhe bas chhod do.
- \`<colgroup>\` aur \`<col span="2">\` poore columns ko style karte hain (background, width).` },
        { code: c`<style>
  table { border-collapse: collapse; font: 14px system-ui; }
  th, td { border: 1px solid #ccc; padding: 6px 10px; text-align: center; }
  thead th { background: #E4572E; color: white; }
  tfoot td { font-weight: bold; background: #FFF4D6; }
  caption { font-weight: bold; padding: 6px; }
</style>
<table>
  <caption>Class 10 timetable</caption>
  <colgroup>
    <col style="background:#F4F4F6">
    <col span="3">
  </colgroup>
  <thead>
    <tr><th scope="col">Day</th><th scope="col">9:00</th><th scope="col">10:00</th><th scope="col">11:00</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Mon</th><td>Maths</td><td colspan="2">Science lab (2 hours)</td></tr>
    <tr><th scope="row">Tue</th><td rowspan="2">Sports (2 days)</td><td>Hindi</td><td>English</td></tr>
    <tr><th scope="row">Wed</th><td>Computer</td><td>History</td></tr>
  </tbody>
  <tfoot>
    <tr><td colspan="4">Lunch break: 12:00 to 12:45</td></tr>
  </tfoot>
</table>` },
        {
          exercise: {
            task: { en: 'Make a table with a `<caption>`, a `<thead>` row of column headers (`scope="col"`), and a body row whose first cell is `<th scope="row">` and which contains a cell spanning **two** columns.', hi: 'Ek table banao jisme `<caption>`, column headers (`scope="col"`) ki `<thead>` row, aur ek body row ho jiska pehla cell `<th scope="row">` ho aur jisme **do** columns tak faila ek cell ho.' },
            starter: '<table>\n\n</table>\n',
            test: "const t = document.querySelector('table'); return !!t && !!t.caption && t.tHead?.querySelectorAll('th[scope=\"col\"]').length >= 2 && !!t.querySelector('tbody th[scope=\"row\"]') && [...t.querySelectorAll('tbody td')].some((td) => td.colSpan === 2);",
            solution: '<table>\n  <caption>Results</caption>\n  <thead>\n    <tr><th scope="col">Name</th><th scope="col">Maths</th><th scope="col">Science</th></tr>\n  </thead>\n  <tbody>\n    <tr><th scope="row">Asha</th><td colspan="2">Absent</td></tr>\n  </tbody>\n</table>',
          },
        },
      ],
    },
    {
      id: 'attributes-global',
      title: { en: 'class, id, data-* and global attributes', hi: 'class, id, data-* aur global attributes' },
      blocks: [
        { en: `**class and id**
- \`class="card featured"\`: a label for groups of elements; one element can have many classes, separated by spaces. CSS uses \`.card\`, JavaScript uses \`classList\`.
- \`id="contact"\`: a unique name, **only once per page**. Used for \`#contact\` links, \`<label for="…">\`, ARIA references and \`getElementById\`. Prefer classes for styling.

**data-* attributes** store your own information on elements: \`<button data-product-id="42" data-price="499">\`. Names are lowercase with dashes; JavaScript reads them as \`button.dataset.productId\`, CSS can select \`[data-price]\` and show \`attr(data-price)\`.

**Global attributes** work on every element:

| Attribute | Does |
|---|---|
| \`title\` | tooltip text |
| \`lang\`, \`dir\` | language and direction (\`rtl\`) of the content |
| \`hidden\` | hides the element |
| \`tabindex\` | \`0\` adds it to keyboard tab order, \`-1\` makes it focusable only by script; avoid positive numbers |
| \`contenteditable\` | lets the user edit it |
| \`draggable\` | can be dragged with the drag-and-drop API |
| \`spellcheck\`, \`translate="no"\` | spell checking, keep text untranslated |
| \`accesskey\` | keyboard shortcut (rarely a good idea) |
| \`inert\` | the whole subtree can't be clicked or focused |
| \`style\` | inline CSS |`,
          hi: `**class aur id**
- \`class="card featured"\`: elements ke group ka label; ek element ki kai classes ho sakti hain, space se alag. CSS \`.card\` use karta hai, JavaScript \`classList\`.
- \`id="contact"\`: unique naam, **page par sirf ek baar**. \`#contact\` links, \`<label for="…">\`, ARIA references aur \`getElementById\` ke liye. Styling ke liye classes chuno.

**data-* attributes** elements par apni jaankari rakhte hain: \`<button data-product-id="42" data-price="499">\`. Naam lowercase aur dash wale; JavaScript inhe \`button.dataset.productId\` ki tarah padhti hai, CSS \`[data-price]\` chun sakta hai aur \`attr(data-price)\` dikha sakta hai.

**Global attributes** har element par chalte hain:

| Attribute | Kya karta hai |
|---|---|
| \`title\` | tooltip text |
| \`lang\`, \`dir\` | content ki bhasha aur disha (\`rtl\`) |
| \`hidden\` | element chhupata hai |
| \`tabindex\` | \`0\` keyboard tab order mein jodta hai, \`-1\` sirf script se focus; positive numbers se bacho |
| \`contenteditable\` | user use edit kar sake |
| \`draggable\` | drag-and-drop API se kheencha ja sake |
| \`spellcheck\`, \`translate="no"\` | spelling check, text ko translate na karo |
| \`accesskey\` | keyboard shortcut (kam hi accha idea) |
| \`inert\` | poora hissa click ya focus nahi ho sakta |
| \`style\` | inline CSS |` },
        { code: c`<style>
  .card { border: 1px solid #ddd; border-radius: 12px; padding: 10px; margin: 8px 0; }
  .featured { border-color: gold; box-shadow: 0 0 0 3px #FFE58A; }
  [data-level="advanced"]::after { content: " · " attr(data-level); color: crimson; font-size: 12px; }
  [contenteditable] { outline: 1px dashed #aaa; padding: 4px; }
</style>
<div class="card featured" id="py" data-level="advanced" data-lessons="78" title="Python course">Python</div>
<div class="card" data-level="beginner" data-lessons="36" lang="hi">पायथन बेसिक्स</div>
<p dir="rtl" lang="ar">مرحبا بالعالم (right to left)</p>
<p hidden>You can't see me.</p>
<p contenteditable="true" spellcheck="true">Edit this text, mistaks are underlined.</p>
<p translate="no">CodeSeekho</p>
<div tabindex="0" class="card">This div can be reached with the Tab key.</div>
<p id="out"></p>
<script>
  const py = document.getElementById("py");
  document.getElementById("out").textContent =
    "data-lessons = " + py.dataset.lessons + ", level = " + py.dataset.level + ", classes = " + [...py.classList].join(" + ");
</script>` },
        {
          exercise: {
            task: { en: 'Create a `<div>` with `id="item"`, the two classes `product` and `sale`, `data-price="499"`, and a `title`. Add a paragraph with the `hidden` attribute.', hi: 'Ek `<div>` banao jisme `id="item"`, do classes `product` aur `sale`, `data-price="499"`, aur ek `title` ho. `hidden` attribute wala ek paragraph jodo.' },
            starter: '<div>Notebook</div>\n',
            test: "const d = document.getElementById('item'); return !!d && d.classList.contains('product') && d.classList.contains('sale') && d.dataset.price === '499' && d.title.length > 0 && !!document.querySelector('p[hidden]');",
            solution: '<div id="item" class="product sale" data-price="499" title="Ruled notebook, 200 pages">Notebook</div>\n<p hidden>Secret discount code</p>',
          },
        },
      ],
    },
    {
      id: 'css-js-in-html',
      title: { en: 'Adding CSS and JavaScript to HTML', hi: 'HTML mein CSS aur JavaScript jodna' },
      blocks: [
        { en: `**CSS**
- \`<link rel="stylesheet" href="style.css">\` in the head: the normal way. Add \`media="print"\` for a print-only sheet.
- \`<style> … </style>\` in the head for small pages; \`style="…"\` on one element for quick changes.

**JavaScript**
- \`<script src="app.js"></script>\` loads a file; \`<script> … </script>\` runs inline code.
- A plain script **blocks** the page while it downloads and runs, so either put it just before \`</body>\`, or add:
  - \`defer\`: download in the background, run **after** the HTML is parsed, in order. Best default.
  - \`async\`: download in the background, run **as soon as it arrives**, in any order. For independent scripts like analytics.
  - \`type="module"\`: ES modules, deferred automatically.
- \`<noscript>\` content shows only when JavaScript is turned off.
- \`<script type="application/json" id="data">\` holds data that a script can read with \`JSON.parse\`.

**Hints to load faster**: \`<link rel="preload" href="font.woff2" as="font" crossorigin>\` fetches a critical file early; \`rel="preconnect"\` warms up a connection to another server; \`rel="prefetch"\` loads something the next page will need.`,
          hi: `**CSS**
- Head mein \`<link rel="stylesheet" href="style.css">\`: normal tareeka. Sirf print ke liye \`media="print"\` jodo.
- Chhote pages ke liye head mein \`<style> … </style>\`; jaldi badlaav ke liye ek element par \`style="…"\`.

**JavaScript**
- \`<script src="app.js"></script>\` file load karta hai; \`<script> … </script>\` inline code chalata hai.
- Saadi script download aur chalte waqt page ko **rok** deti hai, isliye ya to use \`</body>\` se theek pehle rakho, ya jodo:
  - \`defer\`: background mein download, HTML parse hone ke **baad** chalao, order mein. Sabse accha default.
  - \`async\`: background mein download, **aate hi** chalao, kisi bhi order mein. Analytics jaisi alag scripts ke liye.
  - \`type="module"\`: ES modules, apne aap deferred.
- \`<noscript>\` ka content sirf tab dikhta hai jab JavaScript band ho.
- \`<script type="application/json" id="data">\` aisa data rakhta hai jise script \`JSON.parse\` se padh sake.

**Jaldi load ke hints**: \`<link rel="preload" href="font.woff2" as="font" crossorigin>\` zaroori file jaldi laata hai; \`rel="preconnect"\` doosre server se connection pehle taiyaar karta hai; \`rel="prefetch"\` agle page ki zaroorat ki cheez pehle load karta hai.` },
        { code: c`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>CSS and JS</title>
  <!-- <link rel="stylesheet" href="style.css"> -->
  <!-- <script src="app.js" defer></script> -->
  <style>
    body { font-family: system-ui; }
    .badge { background: #E4572E; color: white; padding: 2px 8px; border-radius: 99px; }
    @media print { .no-print { display: none; } }
  </style>
  <script type="application/json" id="course-data">
    { "course": "HTML", "lessons": 25, "free": true }
  </script>
</head>
<body>
  <h1>Course <span class="badge" id="count"></span></h1>
  <p style="color: teal">Inline style on one paragraph.</p>
  <p class="no-print">This line won't be printed.</p>
  <noscript>Please turn on JavaScript to see the lesson count.</noscript>
  <script>
    const info = JSON.parse(document.getElementById("course-data").textContent);
    document.getElementById("count").textContent = info.lessons + " lessons";
    console.log("Script at the end of body can see the whole page:", document.querySelectorAll("p").length, "paragraphs");
  </script>
</body>
</html>` },
        {
          exercise: {
            task: { en: 'Add a `<style>` that makes `#out` green (`color: green`) and a `<script>` (after the paragraph) that sets its text to `JS works`.', hi: 'Ek `<style>` jodo jo `#out` ko green (`color: green`) kare aur (paragraph ke baad) ek `<script>` jo uska text `JS works` kar de.' },
            starter: '<p id="out">Waiting…</p>\n',
            test: "const o = document.getElementById('out'); return o.textContent === 'JS works' && getComputedStyle(o).color === 'rgb(0, 128, 0)';",
            solution: '<style>\n  #out { color: green; }\n</style>\n<p id="out">Waiting…</p>\n<script>\n  document.getElementById("out").textContent = "JS works";\n</script>',
          },
        },
      ],
    },
    {
      id: 'images-maps',
      title: { en: 'Images: alt text, responsive images, figures and image maps', hi: 'Images: alt text, responsive images, figures aur image maps' },
      blocks: [
        { en: `\`<img src="photo.jpg" alt="…" width="800" height="600">\`
- **\`alt\`** describes the image for people who can't see it and appears if it fails to load. Describe what matters ("Students coding on phones under a tree"), not "image of". For purely decorative images use an empty \`alt=""\` so screen readers skip them.
- **\`width\` and \`height\`** let the browser reserve space before the image arrives, so the page doesn't jump. CSS can still resize it.
- \`loading="lazy"\` delays off-screen images; \`decoding="async"\` decodes without blocking.

**Formats**: JPEG (photos), PNG (sharp graphics, transparency), WebP and AVIF (smaller modern versions of both), SVG (logos and icons; scale perfectly), GIF (simple animation).

**Responsive images** send small files to phones and big ones to large screens:
- \`srcset="pic-400.jpg 400w, pic-800.jpg 800w"\` with \`sizes="(max-width: 600px) 100vw, 50vw"\` lets the browser pick.
- \`srcset="logo.png 1x, logo@2x.png 2x"\` for sharp images on high-density screens.
- \`<picture>\` with \`<source media="…">\` (different crops) or \`<source type="image/avif">\` (newer formats with a fallback \`<img>\`).

\`<figure>\` + \`<figcaption>\` pair an image (or chart, code, quote) with its caption.`,
          hi: `\`<img src="photo.jpg" alt="…" width="800" height="600">\`
- **\`alt\`** image ko un logon ke liye batata hai jo dekh nahi sakte, aur image load na ho to dikhta hai. Jo zaroori hai wo likho ("Ped ke neeche phone par coding karte students"), "image of" nahi. Sirf sajawati images ke liye khaali \`alt=""\` do taaki screen readers chhod dein.
- **\`width\` aur \`height\`** image aane se pehle browser ko jagah rakhne dete hain, taaki page na uchhle. CSS phir bhi size badal sakta hai.
- \`loading="lazy"\` screen se bahar ki images baad mein laata hai; \`decoding="async"\` bina roke decode karta hai.

**Formats**: JPEG (photos), PNG (saaf graphics, transparency), WebP aur AVIF (dono ke chhote naye roop), SVG (logos aur icons; har size par perfect), GIF (saadi animation).

**Responsive images** phone ko chhoti aur badi screen ko badi file bhejti hain:
- \`srcset="pic-400.jpg 400w, pic-800.jpg 800w"\` aur \`sizes="(max-width: 600px) 100vw, 50vw"\` se browser chunta hai.
- High-density screens par saaf images ke liye \`srcset="logo.png 1x, logo@2x.png 2x"\`.
- \`<picture>\` mein \`<source media="…">\` (alag crops) ya \`<source type="image/avif">\` (naye formats, fallback \`<img>\` ke saath).

\`<figure>\` + \`<figcaption>\` image (ya chart, code, quote) ko uske caption ke saath jodte hain.` },
        { code: c`<figure style="margin:0">
  <img width="240" height="140" alt="An orange sun setting behind two purple hills"
       src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 140'%3E%3Crect width='240' height='140' fill='%23FFB347'/%3E%3Ccircle cx='120' cy='80' r='34' fill='%23FF5E62'/%3E%3Cpath d='M0 140 L70 80 L130 140 Z M90 140 L170 70 L240 140 Z' fill='%238E2DE2'/%3E%3C/svg%3E">
  <figcaption>Figure 1: an SVG image written straight into the src (a data URL).</figcaption>
</figure>

<picture>
  <source media="(min-width: 700px)" srcset="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='60'%3E%3Crect width='300' height='60' fill='%232E86DE'/%3E%3Ctext x='12' y='38' font-size='20' fill='white'%3EWide screen version%3C/text%3E%3C/svg%3E">
  <img alt="Banner" width="200" height="60" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='60'%3E%3Crect width='200' height='60' fill='%2327AE60'/%3E%3Ctext x='12' y='38' font-size='20' fill='white'%3ENarrow version%3C/text%3E%3C/svg%3E">
</picture>
<p><img src="missing-photo.jpg" alt="This text shows because the file is missing" width="300" height="40"></p>
<!-- Typical real-world markup: -->
<!-- <img src="pic-800.jpg" srcset="pic-400.jpg 400w, pic-800.jpg 800w, pic-1600.jpg 1600w"
          sizes="(max-width: 600px) 100vw, 50vw" alt="…" width="800" height="533" loading="lazy"> -->` },
        { en: `**Image maps** make areas of one image clickable: give the image \`usemap="#name"\`, then a \`<map name="name">\` with \`<area>\` elements. Each area has a \`shape\` (\`rect\`, \`circle\`, \`poly\`), \`coords\` in image pixels, an \`href\`, and its own \`alt\`. They're handy for floor plans and diagrams; for anything responsive, SVG with links is often easier.`,
          hi: `**Image maps** ek image ke hisson ko clickable banate hain: image ko \`usemap="#name"\` do, phir \`<area>\` elements wala \`<map name="name">\`. Har area mein \`shape\` (\`rect\`, \`circle\`, \`poly\`), image pixels mein \`coords\`, ek \`href\`, aur apna \`alt\` hota hai. Floor plans aur diagrams ke liye kaam ke; responsive cheezon ke liye links wala SVG aksar aasaan hai.` },
        { code: c`<p>Click a shape: <span id="picked">nothing yet</span></p>
<img usemap="#shapes" width="300" height="120" alt="A red square, a blue circle and a green triangle"
     src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='120'%3E%3Crect x='10' y='20' width='80' height='80' fill='%23E74C3C'/%3E%3Ccircle cx='150' cy='60' r='40' fill='%232E86DE'/%3E%3Cpolygon points='250,20 290,100 210,100' fill='%2327AE60'/%3E%3C/svg%3E">
<map name="shapes">
  <area shape="rect" coords="10,20,90,100" href="#square" alt="Square">
  <area shape="circle" coords="150,60,40" href="#circle" alt="Circle">
  <area shape="poly" coords="250,20,290,100,210,100" href="#triangle" alt="Triangle">
</map>
<script>
  document.querySelectorAll("area").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("picked").textContent = a.alt;
  }));
</script>` },
        {
          exercise: {
            task: { en: 'Make a `<figure>` with an `<img>` that has a meaningful `alt`, `width` and `height` attributes, and `loading="lazy"`, plus a `<figcaption>`. (Any `src` is fine.)', hi: 'Ek `<figure>` banao jisme ek `<img>` ho, jiska matlab wala `alt`, `width` aur `height` attributes, aur `loading="lazy"` ho, saath mein `<figcaption>`. (Koi bhi `src` chalega.)' },
            starter: '<img src="cat.jpg">\n',
            test: "const img = document.querySelector('figure img'); return !!img && img.alt.trim().length > 3 && img.hasAttribute('width') && img.hasAttribute('height') && img.loading === 'lazy' && !!document.querySelector('figure figcaption');",
            solution: '<figure>\n  <img src="cat.jpg" alt="A ginger cat sleeping on a laptop keyboard" width="400" height="300" loading="lazy">\n  <figcaption>Debugging partner</figcaption>\n</figure>',
          },
        },
      ],
    },
    {
      id: 'inputs-deep',
      title: { en: 'Forms in depth: every input, labels, selects, validation, output', hi: 'Forms gehraai se: har input, labels, selects, validation, output' },
      blocks: [
        { en: `\`<form action="/signup" method="post">\` sends its fields to the \`action\` URL. \`method="get"\` puts values in the URL (searches); \`post\` sends them in the request body (logins, data). Every field that should be sent needs a **\`name\`**. For file uploads add \`enctype="multipart/form-data"\`.

**Input types** (\`<input type="…">\`) give the right keyboard on phones and built-in checking:
\`text\`, \`email\`, \`password\`, \`tel\`, \`url\`, \`search\`, \`number\`, \`range\`, \`date\`, \`time\`, \`datetime-local\`, \`month\`, \`week\`, \`color\`, \`checkbox\`, \`radio\` (same \`name\` = one choice), \`file\` (\`accept="image/*"\`, \`multiple\`), \`hidden\`.

**Attributes**: \`placeholder\` (a hint, not a label), \`value\`, \`required\`, \`minlength\`/\`maxlength\`, \`min\`/\`max\`/\`step\`, \`pattern\` (a regex), \`readonly\`, \`disabled\`, \`autocomplete="email"\`, \`inputmode="numeric"\`, \`autofocus\`.

**Labels**: every field needs a \`<label>\`, either \`<label for="email">\` with \`id="email"\` on the input, or wrapping the input inside the label. Clicking a label focuses its field, and screen readers read it. Group related fields with \`<fieldset>\` and a \`<legend>\`.`,
          hi: `\`<form action="/signup" method="post">\` apne fields \`action\` URL par bhejta hai. \`method="get"\` values URL mein daalta hai (search); \`post\` request body mein bhejta hai (login, data). Jo field bhejna ho uska **\`name\`** zaroori hai. File upload ke liye \`enctype="multipart/form-data"\` jodo.

**Input types** (\`<input type="…">\`) phone par sahi keyboard aur built-in checking dete hain:
\`text\`, \`email\`, \`password\`, \`tel\`, \`url\`, \`search\`, \`number\`, \`range\`, \`date\`, \`time\`, \`datetime-local\`, \`month\`, \`week\`, \`color\`, \`checkbox\`, \`radio\` (same \`name\` = ek hi choice), \`file\` (\`accept="image/*"\`, \`multiple\`), \`hidden\`.

**Attributes**: \`placeholder\` (hint, label nahi), \`value\`, \`required\`, \`minlength\`/\`maxlength\`, \`min\`/\`max\`/\`step\`, \`pattern\` (regex), \`readonly\`, \`disabled\`, \`autocomplete="email"\`, \`inputmode="numeric"\`, \`autofocus\`.

**Labels**: har field ko \`<label>\` chahiye, ya to input par \`id="email"\` ke saath \`<label for="email">\`, ya input ko label ke andar lapet kar. Label click karne se field focus hota hai, aur screen readers use padhte hain. Jude hue fields ko \`<fieldset>\` aur \`<legend>\` se group karo.` },
        { code: c`<style>
  form { display: grid; gap: 10px; max-width: 420px; font: 14px system-ui; }
  label { display: grid; gap: 4px; }
  input:invalid:not(:placeholder-shown) { border-color: crimson; }
  fieldset { border-radius: 10px; }
</style>
<form id="f" action="/signup" method="post">
  <label for="name">Full name</label>
  <input id="name" name="name" required minlength="2" autocomplete="name" placeholder="Priya Sharma">

  <label>Email <input type="email" name="email" required autocomplete="email" placeholder="you@mail.com"></label>
  <label>Mobile <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" inputmode="numeric" placeholder="10 digits"></label>
  <label>Password <input type="password" name="pw" minlength="8" required></label>
  <label>Age <input type="number" name="age" min="10" max="100" value="18"></label>
  <label>Birthday <input type="date" name="dob"></label>
  <label>Favourite colour <input type="color" name="color" value="#E4572E"></label>
  <label>Profile photo <input type="file" name="photo" accept="image/*"></label>

  <fieldset>
    <legend>Level</legend>
    <label><input type="radio" name="level" value="beginner" checked> Beginner</label>
    <label><input type="radio" name="level" value="advanced"> Advanced</label>
  </fieldset>
  <label><input type="checkbox" name="news" checked> Send me weekly tips</label>
  <input type="hidden" name="source" value="lesson">
  <div><button type="submit">Sign up</button> <button type="reset">Clear</button></div>
</form>
<script>
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();                       // demo only: show what would be sent
    console.log(JSON.stringify(Object.fromEntries(new FormData(e.target))));
  });
</script>` },
        { en: `**Choosing from options**
- \`<select name="city">\` with \`<option value="del">Delhi</option>\`; \`selected\` picks the default, \`disabled\` greys an option out, \`<optgroup label="South">\` groups options, \`multiple\` and \`size\` allow several choices.
- \`<datalist id="langs">\` + \`<input list="langs">\` gives suggestions while still allowing free typing.
- \`<textarea rows="4" maxlength="500">\` for long text.
- Buttons: \`type="submit"\` (default inside a form!), \`type="reset"\`, \`type="button"\` (does nothing until JavaScript says so).

**\`<output>\`** shows the result of a calculation, linked to its inputs with \`for="a b"\`.

**Built-in validation** runs on submit: \`required\`, \`type="email"\`, \`pattern\`, \`min\`… The browser blocks the form and shows a message. Style with \`:valid\`/\`:invalid\`, customise with \`setCustomValidity()\`, or turn it off with \`novalidate\`. Always validate again on the server.`,
          hi: `**Options mein se chunna**
- \`<select name="city">\` aur \`<option value="del">Delhi</option>\`; \`selected\` default chunta hai, \`disabled\` option ko dhundhla karta hai, \`<optgroup label="South">\` options ka group banata hai, \`multiple\` aur \`size\` kai choices dete hain.
- \`<datalist id="langs">\` + \`<input list="langs">\` sujhaav deta hai aur khud type karne bhi deta hai.
- Lambe text ke liye \`<textarea rows="4" maxlength="500">\`.
- Buttons: \`type="submit"\` (form ke andar default!), \`type="reset"\`, \`type="button"\` (JavaScript ke bina kuch nahi karta).

**\`<output>\`** calculation ka result dikhata hai, \`for="a b"\` se apne inputs se juda.

**Built-in validation** submit par chalta hai: \`required\`, \`type="email"\`, \`pattern\`, \`min\`… Browser form rok kar message dikhata hai. \`:valid\`/\`:invalid\` se style karo, \`setCustomValidity()\` se badlo, ya \`novalidate\` se band karo. Server par hamesha dobara validate karo.` },
        { code: c`<form oninput="total.value = Number(qty.value) * Number(price.value)" style="display:grid;gap:10px;max-width:420px;font:14px system-ui">
  <label>City
    <select name="city">
      <optgroup label="North">
        <option value="del" selected>Delhi</option>
        <option value="lko">Lucknow</option>
      </optgroup>
      <optgroup label="South">
        <option value="che">Chennai</option>
        <option value="koc" disabled>Kochi (coming soon)</option>
      </optgroup>
    </select>
  </label>
  <label>Skills (Ctrl/Cmd for several)
    <select name="skills" multiple size="3"><option>HTML</option><option>CSS</option><option>JavaScript</option><option>Python</option></select>
  </label>
  <label>Language <input list="langs" name="lang" placeholder="type or pick"></label>
  <datalist id="langs"><option value="Hindi"><option value="English"><option value="Tamil"><option value="Bengali"></datalist>
  <label>Message <textarea name="msg" rows="3" maxlength="200" placeholder="Up to 200 characters"></textarea></label>
  <div>
    <input type="number" id="qty" name="qty" value="2" min="1"> ×
    <input type="number" id="price" name="price" value="150"> =
    <output name="total" for="qty price">300</output>
  </div>
  <label>Volume <input type="range" min="0" max="10" value="7" oninput="vol.value = this.value"> <output id="vol">7</output></label>
  <button type="button" onclick="console.log('A plain button: no submit')">Plain button</button>
</form>` },
        {
          exercise: {
            task: { en: 'Build a form with: an email input that is `required` and has a `<label>` linked by `for`/`id`; a `<select>` containing at least one `<optgroup>`; and a submit button (`type="submit"`).', hi: 'Ek form banao jisme: `required` email input ho jiska `<label>` `for`/`id` se juda ho; kam se kam ek `<optgroup>` wala `<select>`; aur submit button (`type="submit"`).' },
            starter: '<form>\n\n</form>\n',
            test: "const e = document.querySelector('form input[type=\"email\"]'); const lab = e && e.id && document.querySelector('label[for=\"' + e.id + '\"]'); return !!e && e.required && !!lab && !!document.querySelector('form select optgroup option') && !!document.querySelector('form button[type=\"submit\"], form input[type=\"submit\"]');",
            solution: '<form>\n  <label for="em">Email</label>\n  <input type="email" id="em" name="email" required>\n  <select name="course">\n    <optgroup label="Web">\n      <option>HTML</option>\n      <option>CSS</option>\n    </optgroup>\n  </select>\n  <button type="submit">Join</button>\n</form>',
          },
        },
      ],
    },
    {
      id: 'sectioning-deep',
      title: { en: 'div, span and sectioning elements', hi: 'div, span aur sectioning elements' },
      blocks: [
        { en: `\`<div>\` (a block) and \`<span>\` (inline) are **generic** containers with no meaning: use them only for styling or scripting hooks when no better element fits.

**Sectioning elements** describe the role of each region, which helps search engines, screen readers ("jump to navigation") and other developers:

| Element | Use for |
|---|---|
| \`<header>\` | intro of the page or of a section: logo, title, nav |
| \`<nav>\` | major navigation links |
| \`<main>\` | the main content, **once** per page |
| \`<article>\` | a self-contained piece that makes sense alone: blog post, news story, product card, comment |
| \`<section>\` | a themed group of content, usually with a heading |
| \`<aside>\` | related but secondary: sidebar, tips, ads |
| \`<footer>\` | end of the page or a section: author, copyright, links |
| \`<address>\` | contact info for the nearest article or page |
| \`<search>\` | wraps a search form |

Articles can contain sections, and sections can contain articles. Each should start with a heading.`,
          hi: `\`<div>\` (block) aur \`<span>\` (inline) **generic** containers hain jinka koi matlab nahi: inhe sirf styling ya scripting ke liye use karo jab koi behtar element fit na ho.

**Sectioning elements** har hisse ka kaam batate hain, jo search engines, screen readers ("navigation par jao") aur doosre developers ki madad karta hai:

| Element | Kiske liye |
|---|---|
| \`<header>\` | page ya section ka intro: logo, title, nav |
| \`<nav>\` | mukhya navigation links |
| \`<main>\` | mukhya content, page par **ek baar** |
| \`<article>\` | akele bhi samajh aane wala tukda: blog post, news, product card, comment |
| \`<section>\` | ek theme ka content group, aam taur par heading ke saath |
| \`<aside>\` | juda hua lekin doosre darje ka: sidebar, tips, ads |
| \`<footer>\` | page ya section ka ant: lekhak, copyright, links |
| \`<address>\` | sabse paas ke article ya page ki contact info |
| \`<search>\` | search form ko lapet-ta hai |

Articles mein sections ho sakte hain, aur sections mein articles. Har ek heading se shuru ho.` },
        { code: c`<style>
  body { font: 14px system-ui; }
  header, nav, main, article, section, aside, footer { border: 1px dashed #bbb; border-radius: 8px; padding: 6px 10px; margin: 6px 0; }
  header::before, nav::before, main::before, article::before, section::before, aside::before, footer::before {
    content: attr(data-tag); display: block; font: 600 11px monospace; color: #E4572E;
  }
  .layout { display: grid; grid-template-columns: 1fr 150px; gap: 8px; }
</style>
<header data-tag="header"><h1>CodeSeekho Blog</h1>
  <nav data-tag="nav"><a href="#">Home</a> · <a href="#">Python</a> · <a href="#">Web</a></nav>
</header>
<div class="layout">
  <main data-tag="main">
    <article data-tag="article">
      <h2>Five tips to learn faster</h2>
      <p>By <span class="author">Diya</span>, <time datetime="2026-12-01">1 Dec 2026</time></p>
      <section data-tag="section"><h3>1. Practise daily</h3><p>Twenty minutes beats one long weekend session.</p></section>
      <section data-tag="section"><h3>2. Build small projects</h3><p>A calculator teaches more than ten videos.</p></section>
      <footer data-tag="footer">Tags: learning, habits</footer>
    </article>
  </main>
  <aside data-tag="aside"><h3>Popular</h3><p>SQL joins explained</p></aside>
</div>
<footer data-tag="footer"><address>Write to <a href="mailto:hello@codeseekho.in">hello@codeseekho.in</a></address> © 2026</footer>` },
        {
          exercise: {
            task: { en: 'Mark up a page with a `<header>`, a `<main>` that contains an `<article>` with an `<h2>` and at least one `<section>`, an `<aside>`, and a `<footer>`.', hi: 'Ek page ka markup banao: `<header>`, ek `<main>` jiske andar `<h2>` aur kam se kam ek `<section>` wala `<article>` ho, ek `<aside>`, aur ek `<footer>`.' },
            starter: '<div class="header">Logo</div>\n<div class="content">Post</div>\n',
            test: "return !!document.querySelector('header') && document.querySelectorAll('main').length === 1 && !!document.querySelector('main article h2') && !!document.querySelector('main article section') && !!document.querySelector('aside') && !!document.querySelector('footer');",
            solution: '<header><h1>My site</h1></header>\n<main>\n  <article>\n    <h2>My first post</h2>\n    <section>\n      <h3>Part one</h3>\n      <p>Hello!</p>\n    </section>\n  </article>\n</main>\n<aside>Related links</aside>\n<footer>© 2026</footer>',
          },
        },
      ],
    },
  ],
};
