export default {
  id: 'final-test-2',
  title: { en: 'Final test, part 2: the professional half', hi: 'Final test, hissa 2: professional aadha' },
  blocks: [
    { en: 'Media, graphics, PDF, accessibility, safety, scripts and whole components. After this test you are ready for the CSS and the JavaScript course, and for your first real customer.', hi: 'Media, graphics, PDF, accessibility, suraksha, scripts aur poore components. Is test ke baad tum CSS aur JavaScript course ke liye, aur pehle asli customer ke liye taiyaar ho.' },
    { exercise: { task: { en: 'An accordion with the common name `faq` and two entries: `Price?` / `Free`, `Where?` / `Town hall`; the second is open.', hi: 'Common name `faq` ka accordion, do entries: `Price?` / `Free`, `Where?` / `Town hall`; doosra khula. Jawab paragraph mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdetails name=\\"faq\\">\\u003csummary>Price?\\u003c/summary>\\u003cp>Free\\u003c/p>\\u003c/details>\\n\\u003cdetails name=\\"faq\\" open>\\u003csummary>Where?\\u003c/summary>\\u003cp>Town hall\\u003c/p>\\u003c/details>");', solution: `<details name="faq"><summary>Price?</summary><p>Free</p></details>
<details name="faq" open><summary>Where?</summary><p>Town hall</p></details>` } },
    { exercise: { task: { en: '`Info` opens the popover `i` with the paragraph `Doors open at 7.`', hi: '`Info` popover `i` khole, paragraph `Doors open at 7.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbutton popovertarget=\\"i\\">Info\\u003c/button>\\n\\u003cdiv id=\\"i\\" popover>\\u003cp>Doors open at 7.\\u003c/p>\\u003c/div>");', solution: `<button popovertarget="i">Info</button>
<div id="i" popover><p>Doors open at 7.</p></div>` } },
    { exercise: { task: { en: 'A film with two formats, `media/walk.webm` (`video/webm`) and `media/walk.mp4` (`video/mp4`), controls, poster `photos/forest.jpg`.', hi: 'Do formats ki film, `media/walk.webm` (`video/webm`) aur `media/walk.mp4` (`video/mp4`), controls, poster `photos/forest.jpg`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cvideo controls poster=\\"photos/forest.jpg\\">\\u003csource src=\\"media/walk.webm\\" type=\\"video/webm\\">\\u003csource src=\\"media/walk.mp4\\" type=\\"video/mp4\\">\\u003c/video>");', solution: '<video controls poster="photos/forest.jpg"><source src="media/walk.webm" type="video/webm"><source src="media/walk.mp4" type="video/mp4"></video>' } },
    { exercise: { task: { en: 'An SVG badge with a name: circle (50, 50, radius 46, `#0f766e`) and the text `OK` at (50, 60), size 32, `white`, centred; `viewBox` `0 0 100 100`, width 90, spoken `Checked`.', hi: 'Naam wala SVG badge: circle (50, 50, radius 46, `#0f766e`), text `OK` (50, 60), size 32, `white`, centred; `viewBox` `0 0 100 100`, width 90, bola jaaye `Checked`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"90\\" role=\\"img\\" aria-label=\\"Checked\\">\\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"46\\" fill=\\"#0f766e\\" />\\u003ctext x=\\"50\\" y=\\"60\\" font-size=\\"32\\" fill=\\"white\\" text-anchor=\\"middle\\">OK\\u003c/text>\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="90" role="img" aria-label="Checked"><circle cx="50" cy="50" r="46" fill="#0f766e" /><text x="50" y="60" font-size="32" fill="white" text-anchor="middle">OK</text></svg>' } },
    { exercise: { task: { en: 'A ring that shows 62 percent: second circle with `pathLength` 100 and the right `stroke-dasharray`.', hi: '62 percent dikhane wala ring: doosre circle par `pathLength` 100 aur sahi `stroke-dasharray`.' }, starter: `<svg viewBox="0 0 100 100" width="120">
  <circle cx="50" cy="50" r="42" fill="none" stroke="#ddd" stroke-width="8" />
  <circle cx="50" cy="50" r="42" fill="none" stroke="#7c3aed" stroke-width="8" />
</svg>`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"120\\">\\n  \\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"42\\" fill=\\"none\\" stroke=\\"#ddd\\" stroke-width=\\"8\\" />\\n  \\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"42\\" fill=\\"none\\" stroke=\\"#7c3aed\\" stroke-width=\\"8\\" pathLength=\\"100\\" stroke-dasharray=\\"62 100\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="120">
  <circle cx="50" cy="50" r="42" fill="none" stroke="#ddd" stroke-width="8" />
  <circle cx="50" cy="50" r="42" fill="none" stroke="#7c3aed" stroke-width="8" pathLength="100" stroke-dasharray="62 100" />
</svg>` } },
    { exercise: { task: { en: 'Canvas (200 × 120): a `teal` rectangle from (10, 10) to (190, 60), below it a `tomato` circle with the centre (100, 90) and radius 20.', hi: 'Canvas (200 × 120): `teal` rectangle (10, 10) se (190, 60), neeche `tomato` circle centre (100, 90), radius 20.' }, starter: '<canvas id="p" width="200" height="120"></canvas>', test: `return ck([["js:((at) => at(12, 12) === '0,128,128,255' && at(188, 58) === '0,128,128,255' && at(194, 30).endsWith(',0') && at(100, 90) === '255,99,71,255' && at(100, 107) === '255,99,71,255' && at(130, 90).endsWith(',0'))((x, y) => [...$('#p').getContext('2d').getImageData(x, y, 1, 1).data].join())","Check the places and sizes: rectangle 180 × 50 at (10, 10), circle at (100, 90).","Jagah aur size check karo: rectangle 180 × 50 (10, 10) par, circle (100, 90) par."]]);`, solution: `<canvas id="p" width="200" height="120"></canvas>
<script>
  const c = p.getContext('2d');
  c.fillStyle = 'teal';
  c.fillRect(10, 10, 180, 50);
  c.fillStyle = 'tomato';
  c.beginPath();
  c.arc(100, 90, 20, 0, 2 * Math.PI);
  c.fill();
</script>` } },
    { exercise: { task: { en: 'PDF: A4, margin 18mm; every `h2` starts a new page; `tr` is never cut; colours are kept on everything.', hi: 'PDF: A4, margin 18mm; har `h2` naye page par; `tr` na kate; sab par rang rakhe.' }, starter: `<style>

</style>
<h2>Income</h2><table><tr><td>Tickets</td></tr></table>
<h2>Costs</h2><table><tr><td>Hall</td></tr></table>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 18mm; }\\n  * { print-color-adjust: exact; }\\n  h2 { break-before: page; }\\n  tr { break-inside: avoid; }\\n\\u003c/style>\\n\\u003ch2>Income\\u003c/h2>\\u003ctable>\\u003ctr>\\u003ctd>Tickets\\u003c/td>\\u003c/tr>\\u003c/table>\\n\\u003ch2>Costs\\u003c/h2>\\u003ctable>\\u003ctr>\\u003ctd>Hall\\u003c/td>\\u003c/tr>\\u003c/table>") && ck([["src:/print-color-adjust\\\\s*:\\\\s*exact/","Keep the colours: print-color-adjust: exact","Rang rakho: print-color-adjust: exact"]]);', solution: `<style>
  @page { size: A4; margin: 18mm; }
  * { print-color-adjust: exact; }
  h2 { break-before: page; }
  tr { break-inside: avoid; }
</style>
<h2>Income</h2><table><tr><td>Tickets</td></tr></table>
<h2>Costs</h2><table><tr><td>Hall</td></tr></table>` } },
    { exercise: { task: { en: 'One certificate page (`div.s`) with an `h2` for each name in `names`, inside `o`; the CSS ends a page after each.', hi: '`names` ke har naam ka certificate page (`div.s`), `h2` mein naam, `o` ke andar; CSS har ek ke baad page khatam kare.' }, starter: `<style>

</style>
<div id="o"></div>
<script>
  const names = ['Lila', 'Noor', 'Sam'];

</script>`, test: `return ck([["js:$$('#o .s h2').map((h) => h.textContent.trim()).join() === 'Lila,Noor,Sam'","Three pages: Lila, Noor, Sam.","Teen pages: Lila, Noor, Sam."],"rule:.s{break-after:page}"]);`, solution: `<style>
  .s { break-after: page; }
</style>
<div id="o"></div>
<script>
  const names = ['Lila', 'Noor', 'Sam'];
  o.innerHTML = names.map((n) => \`<div class="s"><h2>\${n}</h2></div>\`).join('');
</script>` } },
    { exercise: { task: { en: 'A search field with the invisible name `Search the archive` and a help text `Two letters are enough` connected by the id `hp`.', hi: 'Na dikhne wale naam `Search the archive` ka search field, id `hp` se juda help text `Two letters are enough` (paragraph).' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["input[type=\\"search\\"][aria-label=\\"Search the archive\\"][aria-describedby=\\"hp\\"]","p#hp=Two letters are enough"]);', solution: `<input type="search" name="q" aria-label="Search the archive" aria-describedby="hp">
<p id="hp">Two letters are enough</p>` } },
    { exercise: { task: { en: 'A menu button that is correct for the voice: `m` opens and closes `x` (`hidden`) and keeps `aria-expanded` right.', hi: 'Awaaz ke liye sahi menu button: `m` `x` (`hidden`) ko khole-band kare aur `aria-expanded` sahi rakhe.' }, starter: `<button id="m" aria-expanded="false" aria-controls="x">Menu</button>
<nav id="x" hidden><a href="#1">Home</a></nav>`, test: `return ck([["js:[['true', false], ['false', true], ['true', false]].every(([a, h]) => { $('#m').click(); return $('#m').getAttribute('aria-expanded') === a && $('#x').hidden === h; })","Each click changes both: hidden and aria-expanded.","Har click dono badle: hidden aur aria-expanded."]]);`, solution: `<button id="m" aria-expanded="false" aria-controls="x">Menu</button>
<nav id="x" hidden><a href="#1">Home</a></nav>
<script>
  m.onclick = () => {
    x.hidden = !x.hidden;
    m.setAttribute('aria-expanded', String(!x.hidden));
  };
</script>` } },
    { exercise: { task: { en: `Show a visitor's text safely: \`go\` puts the value of \`t\` as a new paragraph into \`wall\`; code in it must not run.`, hi: 'Visitor ka text surakshit: `go` `t` ki value naye paragraph mein `wall` mein daale; uska code na chale.' }, starter: `<input id="t" aria-label="Text" value="&lt;b&gt;hi&lt;/b&gt;"> <button id="go">Post</button>
<div id="wall"></div>`, test: `return ck([["js:($('#go').click(), $('#go').click(), $$('#wall > p').length === 2 && !$('#wall b') && $('#wall p').textContent === '\\u003cb>hi\\u003c/b>')","Two clicks: two paragraphs with the text \\u003cb>hi\\u003c/b>, no bold word.","Do click: \\u003cb>hi\\u003c/b> text ke do paragraph, bold nahi."]]);`, solution: `<input id="t" aria-label="Text" value="&lt;b&gt;hi&lt;/b&gt;"> <button id="go">Post</button>
<div id="wall"></div>
<script>
  go.onclick = () => {
    const p = document.createElement('p');
    p.textContent = t.value;
    wall.append(p);
  };
</script>` } },
    { exercise: { task: { en: 'A slideshow: every click on `nx` shows the next of three pictures in `im`; after the last comes the first.', hi: 'Slideshow: `nx` par har click teen pictures mein agli `im` mein; aakhri ke baad pehli.' }, starter: `<img id="im" src="photos/sea.jpg" alt="Slide" width="300"><button id="nx">Next</button>
<script>
  const files = ['photos/sea.jpg', 'photos/city.jpg', 'photos/larch.jpg'];

</script>`, test: `return ck([["js:[1, 2, 3, 4].map(() => { $('#nx').click(); return $('#im').src.split('/').pop(); }).join() === 'city.jpg,larch.jpg,sea.jpg,city.jpg'","city, larch, sea, city","city, larch, sea, city"]]);`, solution: `<img id="im" src="photos/sea.jpg" alt="Slide" width="300"><button id="nx">Next</button>
<script>
  const files = ['photos/sea.jpg', 'photos/city.jpg', 'photos/larch.jpg'];
  let i = 0;
  nx.onclick = () => { i = (i + 1) % files.length; im.src = files[i]; };
</script>` } },
    { exercise: { task: { en: 'A shopping list that remembers: `ad` adds the text of `ne` to the array `items`, stores it as JSON under `shop` and shows it as `li` in `li1`.', hi: 'Yaad rakhne wali list: `ad` `ne` ka text array `items` mein jode, JSON mein `shop` ke neeche rakhe, `li1` mein `li` dikhaye.' }, starter: `<input id="ne" aria-label="New item"> <button id="ad">Add</button>
<ul id="li1"></ul>
<script>
  const items = JSON.parse(localStorage.getItem('shop') || '[]');

</script>`, test: `return ck([["js:(['milk', 'rice'].forEach((v) => { $('#ne').value = v; $('#ad').click(); }), $$('#li1 li').map((l) => l.textContent.trim()).join() === 'milk,rice')","After adding milk and rice both should be shown.","milk aur rice jodne par dono dikhein."],["js:(localStorage.getItem('shop') || '').replace(/\\\\s/g, '') === '[\\"milk\\",\\"rice\\"]'","Stored should be [\\"milk\\",\\"rice\\"].","Store ho [\\"milk\\",\\"rice\\"]."]]);`, solution: `<input id="ne" aria-label="New item"> <button id="ad">Add</button>
<ul id="li1"></ul>
<script>
  const items = JSON.parse(localStorage.getItem('shop') || '[]');
  function show() {
    li1.replaceChildren(...items.map((t) => {
      const li = document.createElement('li');
      li.textContent = t;
      return li;
    }));
  }
  ad.onclick = () => {
    items.push(ne.value);
    localStorage.setItem('shop', JSON.stringify(items));
    show();
  };
  show();
</script>` } },
    { exercise: { task: { en: 'A premium button: `.b` `inline-block`, padding 16 and 40 pixels, corners 999 pixels, gradient `135deg, #c9a45c, #f3e2ae, #c9a45c`, text `#1c1917`, no underline, `transition: transform 0.2s`; on hover the scale 1.04.', hi: 'Premium button: `.b` `inline-block`, padding 16 aur 40 pixel, kone 999 pixel, gradient `135deg, #c9a45c, #f3e2ae, #c9a45c`, text `#1c1917`, underline nahi, `transition: transform 0.2s`; hover par scale 1.04.' }, starter: `<style>

</style>
<a class="b" href="#join">Become a member</a>`, test: 'return same("\\u003cstyle>\\n  .b { display: inline-block; padding: 16px 40px; border-radius: 999px; background: linear-gradient(135deg, #c9a45c, #f3e2ae, #c9a45c); color: #1c1917; text-decoration: none; transition: transform 0.2s; }\\n  .b:hover { transform: scale(1.04); }\\n\\u003c/style>\\n\\u003ca class=\\"b\\" href=\\"#join\\">Become a member\\u003c/a>");', solution: `<style>
  .b { display: inline-block; padding: 16px 40px; border-radius: 999px; background: linear-gradient(135deg, #c9a45c, #f3e2ae, #c9a45c); color: #1c1917; text-decoration: none; transition: transform 0.2s; }
  .b:hover { transform: scale(1.04); }
</style>
<a class="b" href="#join">Become a member</a>` } },
    { exercise: { task: { en: 'Your masterpiece: a complete page (doctype to `</html>`) for something you love. It needs: title, description, viewport, `header` with `nav`, one `h1`, `main` with at least three `section`, a photo with `alt`, a list or table, a form with a labelled field, a `footer`, a `<style>` with variables (`--…`), `grid` or `flex`, a media query, a `:hover` rule and an `@media print` rule.', hi: 'Tumhara masterpiece: pasand ki kisi cheez ka poora page (doctype se `</html>`). Chahiye: title, description, viewport, `nav` wala `header`, ek `h1`, kam se kam teen `section` wala `main`, `alt` wali photo, list ya table, label wale field ka form, `footer`, `<style>` mein variables (`--…`), `grid` ya `flex`, media query, `:hover` rule aur `@media print` rule.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["src:/^\\\\s*\\u003c!doctype html>/i","The first line should be \\u003c!DOCTYPE html>","Pehli line \\u003c!DOCTYPE html> honi chahiye"],"html[lang]","head meta[charset]","head meta[name=\\"viewport\\"]","head meta[name=\\"description\\"][content]",["js:doc.title.trim().length > 2","Write a title.","Title likho."],"header nav a[href]","h1*1","main section*3+","img[src][alt]",["js:doc.querySelectorAll('ul, ol, dl, table').length > 0","Add a list or a table.","List ya table jodo."],["js:[...doc.querySelectorAll('form input, form select, form textarea')].some((e) => e.closest('label') || doc.querySelector('label[for=\\"' + e.id + '\\"]'))","The form needs a field with a label.","Form mein label wala field chahiye."],"footer",["src:/--[\\\\w-]+\\\\s*:/","Use CSS variables.","CSS variables use karo."],["src:/var\\\\(\\\\s*--/","Use the variables with var(--…).","Variables var(--…) se use karo."],["src:/display\\\\s*:\\\\s*(grid|flex)/","Use grid or flex.","Grid ya flex use karo."],["src:/@media\\\\s*\\\\(/","Add a media query for the screen size.","Screen size ki media query jodo."],["src:/:hover\\\\s*\\\\{/","Add a :hover rule.",":hover rule jodo."],["src:/@media\\\\s+print/","Add an @media print rule.","@media print rule jodo."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Old Cameras</title>
  <meta name="description" content="Three cameras, and how to use them today.">
  <style>
    :root { --ink: #221c18; --paper: #f7f2ea; --gold: #a67c3d; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 18px/1.6 Georgia, serif; }
    header, section, footer { padding: 24px 20px; max-width: 760px; margin: auto; }
    h1 { font-size: clamp(38px, 9vw, 72px); font-weight: 400; line-height: 1.05; }
    img { width: 100%; }
    .list { display: grid; gap: 12px; }
    a { color: var(--gold); }
    a:hover { color: var(--ink); }
    @media (min-width: 700px) { .list { grid-template-columns: 1fr 1fr; } }
    @media print { nav, form { display: none; } }
  </style>
</head>
<body>
  <header><nav><a href="#why">Why film?</a> <a href="#ask">Ask me</a></nav><h1>Old cameras</h1></header>
  <main>
    <section><img src="photos/cameras.jpg" alt="Two old cameras on a table"></section>
    <section id="why"><h2>Why film?</h2><ul class="list"><li>You think before you press</li><li>Every picture costs something</li></ul></section>
    <section id="ask"><h2>Ask me</h2><form><label>Your question <input name="q"></label> <button>Send</button></form></section>
  </main>
  <footer>Made in Kolkata</footer>
</body>
</html>` } },
  ],
};
