export default {
  id: 'mini-projects',
  title: { en: 'Mini projects: you decide', hi: 'Mini projects: tum tay karo' },
  blocks: [
    { en: `Here you are the designer. The task says only what must be on the page; texts, colours and pictures are up to you. The checker looks whether everything needed is there. After that improve it until you like it, and copy your best ones into files for your portfolio.

**Plan first (two minutes):** What is the goal? Which parts? Which elements? Then HTML, then CSS.`, hi: `Yahan designer tum ho. Task sirf batata hai page par kya hona chahiye; text, rang, pictures tumhari marzi. Checker dekhta hai sab zaroori cheezein hain ya nahi. Uske baad pasand aane tak behtar banao, aur best wale portfolio ke liye files mein copy karo.

**Pehle plan (do minute):** Maqsad kya? Kaunse hisse? Kaunse elements? Phir HTML, phir CSS.` },
    { title: { en: 'A finished example: a tiny page of a tailor', hi: 'Taiyaar example: tailor ka chhota page' }, code: `<style>
  body { margin: 0; background: #f5efe6; color: #2a211b; font-family: Georgia, serif; }
  main { max-width: 520px; margin: auto; padding: 48px 20px; }
  h1 { font-weight: 400; font-size: clamp(36px, 9vw, 60px); margin: 0; }
  li { padding: 12px 0; border-bottom: 1px solid #d9ccb8; display: flex; justify-content: space-between; }
  ul { list-style: none; padding: 0; }
  a { color: #8a3b1e; }
</style>
<main>
  <h1>Latif Tailors</h1>
  <p>Three generations, one table, no hurry.</p>
  <ul>
    <li><span>Kurta</span><b>₹650</b></li>
    <li><span>Blouse</span><b>₹450</b></li>
  </ul>
  <p>Come by or <a href="tel:+919800000001">call us</a>.</p>
</main>` },
    { exercise: { task: { en: 'A page for a pet: `h1`, a picture with `alt`, a list with at least 4 facts, a table or `dl` with at least 3 data, a colour background.', hi: 'Paaltu jaanwar ka page: `h1`, `alt` wali picture, kam se kam 4 facts ki list, kam se kam 3 data ki table ya `dl`, rangeen background.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["h1*1","img[src][alt]","li*4+",["js:doc.querySelectorAll('dt').length >= 3 || doc.querySelectorAll('tr').length >= 3","Show at least three data in a dl or a table.","dl ya table mein kam se kam teen data."],["src:/background/","Give it a background colour.","Background rang do."]]);`, solution: `<body style="background-color: #fff2dc">
  <h1>Mishti the cat</h1>
  <img src="pics/cat.svg" alt="Orange cat with long whiskers" width="260">
  <ul><li>Sleeps 16 hours</li><li>Hates rain</li><li>Loves paneer</li><li>Fears the mixer</li></ul>
  <dl><dt>Age</dt><dd>3</dd><dt>Weight</dt><dd>4 kg</dd><dt>Colour</dt><dd>Orange</dd></dl>
</body>` } },
    { exercise: { task: { en: 'A "coming soon" page: full height (`100vh`), centred, a big heading, a sentence, a mail field with a button, a gradient.', hi: '"Coming soon" page: poori height (`100vh`), beech, badi heading, vaakya, mail field aur button, gradient.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["h1","form input[type=\\"email\\"]","form button",["src:/100vh/","Use the full height: 100vh.","Poori height: 100vh."],["src:/gradient\\\\(/","Use a gradient.","Gradient use karo."],["src:/center/","Centre it.","Beech mein laao."]]);', solution: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; text-align: center; color: white; background: linear-gradient(135deg, #0f2027, #2c5364); font-family: system-ui; }
  h1 { font-size: clamp(40px, 10vw, 90px); margin: 0; }
</style>
<main>
  <h1>Almost there</h1>
  <p>Our new shop opens in March.</p>
  <form><input type="email" name="mail" aria-label="Your mail" required> <button>Tell me</button></form>
</main>` } },
    { exercise: { task: { en: 'A product comparison: a table with a caption, at least 3 products as columns, at least 4 rows, row headings with `scope`, one highlighted column or cell (a class with a rule).', hi: 'Product comparison: caption wali table, kam se kam 3 products columns, 4 rows, `scope` wali row headings, ek highlighted column ya cell (class aur rule).' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["table caption","tr*4+","th[scope=\\"row\\"]*3+","th[scope=\\"col\\"]*3+",["js:[...doc.querySelectorAll('[class]')].some((e) => [...e.classList].some((c) => new RegExp('\\\\\\\\.' + c + '\\\\\\\\b').test(SRC.replace(/\\u003c[^s][^>]*>/g, ''))))","Highlight something with a class and a rule.","Class aur rule se kuch highlight karo."]]);`, solution: `<style>
  table { border-collapse: collapse; width: 100%; }
  th, td { padding: 10px; border-bottom: 1px solid #ccc; }
  .best { background: #fff3c4; }
</style>
<table>
  <caption>Three bicycles</caption>
  <tr><td></td><th scope="col">City</th><th scope="col" class="best">Hill</th><th scope="col">Kid</th></tr>
  <tr><th scope="row">Weight</th><td>14 kg</td><td class="best">11 kg</td><td>8 kg</td></tr>
  <tr><th scope="row">Gears</th><td>7</td><td class="best">21</td><td>1</td></tr>
  <tr><th scope="row">Price</th><td>₹9,000</td><td class="best">₹18,000</td><td>₹4,500</td></tr>
</table>` } },
    { exercise: { task: { en: 'A menu bar that works on every screen: `header` with a name and a `nav` of at least 4 links, flexbox, `flex-wrap`, and a hover style.', hi: 'Har screen ka menu bar: naam aur kam se kam 4 links ke `nav` wala `header`, flexbox, `flex-wrap`, hover style.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["header nav a[href]*4+",["src:/display\\\\s*:\\\\s*flex/","Use flexbox.","Flexbox use karo."],["src:/flex-wrap\\\\s*:\\\\s*wrap/","Let it wrap: flex-wrap: wrap","flex-wrap: wrap use karo"],["src:/:hover\\\\s*\\\\{/","Add a :hover style.",":hover style jodo."]]);', solution: `<style>
  header { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; padding: 14px 20px; background: #14213d; }
  header, header a { color: white; }
  nav { display: flex; flex-wrap: wrap; gap: 16px; }
  a:hover { color: #fca311; }
</style>
<header><strong>Fleet Street</strong><nav><a href="#1">Home</a><a href="#2">News</a><a href="#3">Photos</a><a href="#4">Contact</a></nav></header>` } },
    { exercise: { task: { en: 'A recipe page for the PDF: `h1`, photo, ingredients (`ul`), at least 4 steps (`ol`), `@page`, a print rule that hides something with `.no-print`, and a print button with this class.', hi: 'PDF wala recipe page: `h1`, photo, ingredients (`ul`), kam se kam 4 steps (`ol`), `@page`, `.no-print` chhupane wala print rule, isi class ka print button.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["h1","img[alt]","ul li*3+","ol li*4+",["src:/@page\\\\s*\\\\{/","Add an @page rule.","@page rule jodo."],"@print|.no-print{display:none}","button.no-print[onclick*=\\"print()\\"]"]);', solution: `<style>
  @page { size: A5; margin: 14mm; }
  img { width: 100%; }
  @media print { .no-print { display: none; } }
</style>
<button class="no-print" onclick="window.print()">Save as PDF</button>
<h1>Strawberry lassi</h1>
<img src="photos/strawberry.jpg" alt="Strawberries on a plate">
<ul><li>Curd</li><li>Strawberries</li><li>Honey</li></ul>
<ol><li>Wash the fruit</li><li>Mix everything</li><li>Add ice</li><li>Drink at once</li></ol>` } },
    { exercise: { task: { en: 'A card game table: 6 cards made of `div` in a grid, each with round corners, a shadow and a sign (♠ ♥ ♦ ♣), red signs in red by a class.', hi: 'Taash ki table: grid mein `div` ke 6 cards, gol kone, shadow, nishaan (♠ ♥ ♦ ♣), laal nishaan class se laal.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["js:[...doc.querySelectorAll('div')].filter((d) => !d.children.length && /[♠♥♦♣]/.test(d.textContent)).length >= 6","Six cards with a sign, please.","Nishaan wale chhah cards chahiye."],["src:/display\\\\s*:\\\\s*grid/","Use a grid.","Grid use karo."],["src:/border-radius\\\\s*:/","Round corners are missing.","Gol kone nahi."],["src:/box-shadow\\\\s*:/","The shadow is missing.","Shadow nahi."],["js:$$('div').filter((d) => !d.children.length && /[♥♦]/.test(d.textContent)).every((d) => { const c = getComputedStyle(d).color.match(/\\\\d+/g).map(Number); return c[0] > 150 && c[1] \\u003c 90 && c[2] \\u003c 110; })","♥ and ♦ should be red.","♥ aur ♦ laal hon."]]);`, solution: `<style>
  body { background: #0b6e4f; }
  .t { display: grid; grid-template-columns: repeat(3, 90px); gap: 14px; }
  .t div { height: 130px; background: white; border-radius: 12px; box-shadow: 0 6px 14px rgb(0 0 0 / 40%); font-size: 40px; padding: 8px; }
  .red { color: crimson; }
</style>
<div class="t"><div>A♠</div><div class="red">7♥</div><div class="red">Q♦</div><div>2♣</div><div>K♠</div><div class="red">9♥</div></div>` } },
    { exercise: { task: { en: 'A music player card: a cover photo, title, artist, an `audio` with controls, dark design, round corners.', hi: 'Music player card: cover photo, title, artist, controls wala `audio`, dark design, gol kone.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["img[alt]","h1, h2, h3","audio[controls]","p",["src:/border-radius\\\\s*:/","Round corners are missing.","Gol kone nahi."],["js:$$('body *').some((e) => { const m = getComputedStyle(e).backgroundColor.match(/[\\\\d.]+/g).map(Number); return (m[3] === undefined || m[3] > 0.5) && m[0] + m[1] + m[2] \\u003c 210; }) || (() => { const m = getComputedStyle(document.body).backgroundColor.match(/[\\\\d.]+/g).map(Number); return (m[3] === undefined || m[3] > 0.5) && m[0] + m[1] + m[2] \\u003c 210; })()","Use a dark background.","Dark background use karo."]]);`, solution: `<style>
  .player { width: 280px; background: #16121f; color: white; border-radius: 24px; overflow: hidden; font-family: system-ui; }
  .player img { width: 100%; display: block; } .player div { padding: 18px; } audio { width: 100%; }
</style>
<section class="player"><img src="photos/guitar.jpg" alt="Guitar in red light"><div><h2>Night Drive</h2><p>Neon Raga</p><audio controls src="media/tune.mp3"></audio></div></section>` } },
    { exercise: { task: { en: 'A price calculator for a printing shop: number of pages, a choice black-and-white (₹2) or colour (₹8), the total in an `output`. It must follow every change. Ids: `pages`, `kind` (a `select` with the values 2 and 8), `total`.', hi: 'Printing shop ka calculator: pages, choice black-white (₹2) ya colour (₹8), total `output` mein. Har badlaav par. Ids: `pages`, `kind` (values 2 aur 8 ka `select`), `total`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["input#pages[type=\\"number\\"]","select#kind option*2+","output#total",["js:(() => { const set = (id, v) => { $(id).value = v; $(id).dispatchEvent(new Event('input', { bubbles: true })); $(id).dispatchEvent(new Event('change', { bubbles: true })); }; set('#kind', '8'); set('#pages', '15'); const a = $('#total').textContent.replace(/\\\\D/g, ''); set('#kind', '2'); const b = $('#total').textContent.replace(/\\\\D/g, ''); return a === '120' && b === '30'; })()","15 colour pages cost 120, 15 black-and-white 30.","15 colour pages 120, 15 black-white 30."]]);`, solution: `<label>Pages <input id="pages" type="number" value="10" min="1"></label>
<label>Kind <select id="kind"><option value="2">Black and white</option><option value="8">Colour</option></select></label>
<p>Total: ₹<output id="total">20</output></p>
<script>
  const show = () => { total.value = pages.value * kind.value; };
  pages.oninput = kind.oninput = show;
  show();
</script>` } },
    { exercise: { task: { en: 'A museum page in two languages: the same text in English and in Hindi, each in its own `section` with the right `lang`, and two links that jump to them.', hi: 'Do bhashaon ka museum page: wahi text English aur Hindi mein, har ek apne `section` mein sahi `lang` ke saath, aur do jump links.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["section[lang=\\"en\\"][id]","section[lang=\\"hi\\"][id]","a[href^=\\"#\\"]*2+",["js:/[\\\\u0900-\\\\u097F]/.test(doc.querySelector('section[lang=\\"hi\\"]').textContent)","The Hindi part should be written in Hindi letters.","Hindi hissa Hindi aksharon mein ho."],["js:[...doc.querySelectorAll('a[href^=\\"#\\"]')].every((a) => doc.getElementById(a.getAttribute('href').slice(1)))","Every link must lead to an existing id.","Har link maujooda id par jaaye."]]);`, solution: `<nav><a href="#en">English</a> <a href="#hi">हिन्दी</a></nav>
<section id="en" lang="en"><h1>City Museum</h1><p>Open every day.</p></section>
<section id="hi" lang="hi"><h2>नगर संग्रहालय</h2><p>रोज़ खुला है।</p></section>` } },
    { exercise: { task: { en: 'A holiday greeting that moves: an emoji or SVG, an `@keyframes` animation, a gradient background, and a button that changes the text by script.', hi: 'Hilti hui greeting: emoji ya SVG, `@keyframes` animation, gradient background, aur script se text badalne wala button.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["src:/@keyframes/","Write an animation.","Animation likho."],["src:/gradient\\\\(/","Use a gradient.","Gradient use karo."],"button",["js:(() => { const before = document.body.textContent; $('button').click(); return document.body.textContent !== before; })()","A click on the button should change a text.","Button par click se text badle."],["js:/\\\\p{Extended_Pictographic}/u.test(doc.body.textContent) || !!doc.querySelector('svg')","Use an emoji or an SVG.","Emoji ya SVG use karo."]]);`, solution: `<style>
  body { margin: 0; min-height: 300px; display: grid; place-items: center; background: linear-gradient(#ffecd2, #fcb69f); }
  .k { font-size: 60px; animation: up 1s infinite alternate; }
  @keyframes up { to { transform: translateY(-20px); } }
</style>
<div><p class="k">🎈</p><h1 id="t">For you</h1><button id="b">Open</button></div>
<script>b.onclick = () => { t.textContent = 'Happy birthday!'; };</script>` } },
    { exercise: { task: { en: 'An online form for a blood donation camp: name, age (18 to 65), blood group (a `select` with 8 groups), last donation (date), a needed consent box, a submit button, everything labelled, in a `form` with `post`.', hi: 'Blood donation camp ka form: naam, umar (18 se 65), blood group (8 groups ka `select`), aakhri donation (date), zaroori consent box, submit button, sab par label, `post` wala `form`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["js:(doc.querySelector('form')?.getAttribute('method') || '').toLowerCase() === 'post'","The form needs method=\\"post\\".","Form ko method=\\"post\\" chahiye."],"input[type=\\"number\\"][min=\\"18\\"][max=\\"65\\"]","select option*8+","input[type=\\"date\\"]","input[type=\\"checkbox\\"][required]",["js:[...doc.querySelectorAll('input, select')].filter((e) => e.type !== 'submit').every((e) => e.name && (e.closest('label') || doc.querySelector('label[for=\\"' + e.id + '\\"]')))","Every field needs a name and a label.","Har field ko name aur label chahiye."],"form button, form input[type=\\"submit\\"]"]);`, solution: `<form action="/camp" method="post">
  <label>Name <input name="name" required></label>
  <label>Age <input type="number" name="age" min="18" max="65" required></label>
  <label>Blood group <select name="group"><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option><option>O+</option><option>O-</option></select></label>
  <label>Last donation <input type="date" name="last"></label>
  <label><input type="checkbox" name="ok" value="yes" required> I agree to be called</label>
  <button>Register</button>
</form>` } },
  ],
};
