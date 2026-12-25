export default {
  id: 'pdf-book-brochure',
  title: { en: 'Project: e-book, brochure and calendar', hi: 'Project: e-book, brochure aur calendar' },
  blocks: [
    { en: 'Now PDFs with several designed pages. First study the finished brochure of a hotel, then build your own things.', hi: 'Ab kai designed pages wale PDF. Pehle hotel ka taiyaar brochure dekho, phir apni cheezein banao.' },
    { title: { en: 'A luxury brochure of three pages', hi: 'Teen page ka luxury brochure' }, code: `<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  body { margin: 0; font: 12pt/1.7 Georgia, serif; color: #2a2522; }
  .page { width: 297mm; height: 209.8mm; break-after: page; position: relative; overflow: hidden; background: #f8f4ee; }
  .page:last-of-type { break-after: auto; }
  .full { background: linear-gradient(90deg, rgb(10 15 25 / 75%), transparent 70%), url(photos/villa.jpg) center / cover; color: white; padding: 0 0 22mm 22mm; display: flex; flex-direction: column; justify-content: flex-end; }
  .full h1 { font-size: 54pt; font-weight: 400; line-height: 1; margin: 0 0 6mm; }
  .split { display: grid; grid-template-columns: 1fr 1fr; }
  .split img { width: 100%; height: 209.8mm; object-fit: cover; }
  .text { padding: 24mm 22mm; }
  .text h2 { font-size: 30pt; font-weight: 400; color: #8a6a3a; margin: 0 0 6mm; line-height: 1.15; }
  .prices { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8mm; padding: 24mm 22mm; }
  .prices > h2 { grid-column: 1 / -1; font-size: 30pt; font-weight: 400; color: #8a6a3a; margin: 0; }
  .prices div { background: white; padding: 9mm; border-top: 1mm solid #8a6a3a; }
  .prices b { font-size: 20pt; font-weight: 400; display: block; }
  @media screen { .page { zoom: 0.31; margin-bottom: 30px; } }
</style>
<section class="page full"><h1>Aruna House</h1><p>Nine rooms above the sea, Varkala</p></section>
<section class="page split">
  <img src="photos/room.jpg" alt="Room with a view of the sea">
  <div class="text"><h2>Wake up to the horizon</h2><p>Every room faces west. The bed is made of old teak, the linen comes from Kannur, and the only clock is the tide.</p></div>
</section>
<section class="page prices">
  <h2>Rooms and prices</h2>
  <div><b>Garden room</b><p>32 m², breakfast</p><p>₹9,500</p></div>
  <div><b>Sea room</b><p>38 m², balcony</p><p>₹14,000</p></div>
  <div><b>Roof suite</b><p>70 m², pool</p><p>₹28,000</p></div>
</section>` },
    { how: { en: `1. Every \`.page\` is one sheet. The last one has no break, so there is no empty page.
2. Page 1: a photo to the edge with a shade only on the left, where the text stands.
3. Page 2: half photo, half text, with a lot of empty space.
4. Page 3: a grid of three cards. \`grid-column: 1 / -1\` lets the heading fill the whole row.
5. One font, one accent colour, big margins: that is what makes it look expensive.`, hi: `1. Har \`.page\` ek sheet hai. Aakhri par break nahi, isliye khaali page nahi.
2. Page 1: kinaare tak photo, chhaya sirf left jahan text hai.
3. Page 2: aadhi photo, aadha text, bahut khaali jagah.
4. Page 3: teen cards ka grid. \`grid-column: 1 / -1\` heading ko poori row deta hai.
5. Ek font, ek accent rang, bade margin: isi se mehenga lagta hai.` } },
    { title: { en: 'A calendar page made by a script', hi: 'Script se bana calendar page' }, code: `<style>
  @page { size: A4 landscape; margin: 10mm; }
  * { box-sizing: border-box; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  body { font-family: system-ui, sans-serif; margin: 0; }
  .days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px; }
  .days div { min-height: 46px; background: #eef4f2; padding: 5px; border-radius: 6px; font-size: 14px; }
  .days .name { min-height: 0; background: #143d33; color: white; text-align: center; font-size: 12px; }
  .days .sun { color: crimson; font-weight: 700; }
</style>
<h1 id="title"></h1>
<div class="days" id="days"></div>
<script>
  const year = 2027, month = 1; // 1 = January
  const first = new Date(year, month - 1, 1).getDay();      // 0 = Sunday
  const count = new Date(year, month, 0).getDate();         // last day = number of days
  title.textContent = new Date(year, month - 1).toLocaleString('en', { month: 'long', year: 'numeric' });
  let html = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => \`<div class="name">\${d}</div>\`).join('');
  for (let i = 0; i < first; i++) html += '<div style="background: none"></div>';
  for (let d = 1; d <= count; d++) html += \`<div class="\${(first + d - 1) % 7 === 0 ? 'sun' : ''}">\${d}</div>\`;
  days.innerHTML = html;
</script>` },
    { how: { en: `1. \`getDay()\` gives the weekday of the first: 0 is Sunday.
2. Day 0 of the next month is the last day of this month. So \`getDate()\` is the number of days.
3. First the empty boxes, then the days. The grid with 7 columns does the rest.
4. Change \`month\` to 2, 3 … and you have the whole year.`, hi: `1. \`getDay()\` pehli tareekh ka din deta hai: 0 Sunday.
2. Agle mahine ka din 0 is mahine ka aakhri din hai. Isliye \`getDate()\` dinon ki ginti.
3. Pehle khaali dabbe, phir din. Baaki 7 column ka grid karta hai.
4. \`month\` ko 2, 3 … karo, poora saal taiyaar.` } },
    { quiz: [{ q: { en: '? Why does the last page get `break-after: auto`?', hi: 'Aakhri page ko `break-after: auto` kyun?' }, options: [{ en: 'It is shorter', hi: 'Woh chhota hai' }, { en: 'Otherwise an empty page follows', hi: 'Warna khaali page aata hai' }, { en: 'For the page number', hi: 'Page number ke liye' }, { en: 'For the colour', hi: 'Rang ke liye' }], answer: 1, why: { en: 'The break would open one more sheet.', hi: 'Break ek aur sheet kholta.' } }] },
    { exercise: { task: { en: 'Two pages side by side in meaning: write the CSS so that each `.page` is a sheet of A5 (148 × 209.8 mm), ends with a break, and the last (`.page:last-of-type`) does not.', hi: 'CSS likho: har `.page` A5 sheet (148 × 209.8 mm), break par khatam, aur aakhri (`.page:last-of-type`) nahi.' }, starter: `<style>
  @page { size: A5; margin: 0; }
</style>
<section class="page">One</section>
<section class="page">Two</section>`, test: 'return same("\\u003cstyle>\\n  @page { size: A5; margin: 0; }\\n  .page { width: 148mm; height: 209.8mm; break-after: page; }\\n  .page:last-of-type { break-after: auto; }\\n\\u003c/style>\\n\\u003csection class=\\"page\\">One\\u003c/section>\\n\\u003csection class=\\"page\\">Two\\u003c/section>");', solution: `<style>
  @page { size: A5; margin: 0; }
  .page { width: 148mm; height: 209.8mm; break-after: page; }
  .page:last-of-type { break-after: auto; }
</style>
<section class="page">One</section>
<section class="page">Two</section>` } },
    { exercise: { task: { en: 'Contents of an e-book: a `nav` with an ordered list of links to `#c1` (`Seeds`), `#c2` (`Soil`), and two `section` with these ids, each with an `h2` of the same name. Links work in the PDF too!', hi: 'E-book ki list: `nav` mein ordered list, links `#c1` (`Seeds`), `#c2` (`Soil`), aur in ids ke do `section`, har ek mein usi naam ka `h2`. Links PDF mein bhi chalte hain!' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cnav>\\n  \\u003col>\\n    \\u003cli>\\u003ca href=\\"#c1\\">Seeds\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#c2\\">Soil\\u003c/a>\\u003c/li>\\n  \\u003c/ol>\\n\\u003c/nav>\\n\\u003csection id=\\"c1\\">\\u003ch2>Seeds\\u003c/h2>\\u003c/section>\\n\\u003csection id=\\"c2\\">\\u003ch2>Soil\\u003c/h2>\\u003c/section>");', solution: `<nav>
  <ol>
    <li><a href="#c1">Seeds</a></li>
    <li><a href="#c2">Soil</a></li>
  </ol>
</nav>
<section id="c1"><h2>Seeds</h2></section>
<section id="c2"><h2>Soil</h2></section>` } },
    { exercise: { task: { en: 'Magazine text in two columns: `.text` gets `column-count: 2`, a gap of 10mm and the line `1px solid #ccc` between them (`column-rule`). The first letter (`.text::first-letter`) is 3em big, `float: left`, colour `#b5452c`.', hi: 'Magazine text do columns mein: `.text` ko `column-count: 2`, 10mm gap, beech mein line `1px solid #ccc` (`column-rule`). Pehla akshar (`.text::first-letter`) 3em, `float: left`, rang `#b5452c`.' }, starter: `<style>

</style>
<p class="text">The market opens before the sun. Boats bring fish, bicycles bring flowers, and somebody always brings news. By eight o'clock everything is sold and the square is silent again.</p>`, test: `return same("\\u003cstyle>\\n  .text { column-count: 2; column-gap: 10mm; column-rule: 1px solid #ccc; }\\n  .text::first-letter { font-size: 3em; float: left; color: #b5452c; }\\n\\u003c/style>\\n\\u003cp class=\\"text\\">The market opens before the sun. Boats bring fish, bicycles bring flowers, and somebody always brings news. By eight o'clock everything is sold and the square is silent again.\\u003c/p>");`, solution: `<style>
  .text { column-count: 2; column-gap: 10mm; column-rule: 1px solid #ccc; }
  .text::first-letter { font-size: 3em; float: left; color: #b5452c; }
</style>
<p class="text">The market opens before the sun. Boats bring fish, bicycles bring flowers, and somebody always brings news. By eight o'clock everything is sold and the square is silent again.</p>` } },
    { exercise: { task: { en: 'A folded flyer: A4 landscape, `.flyer` is a grid with three equal columns, 297mm wide and 209.8mm high.', hi: 'Fold hone wala flyer: A4 landscape, `.flyer` teen barabar columns ka grid, 297mm chauda, 209.8mm lamba.' }, starter: `<style>

</style>
<div class="flyer"><div>Back</div><div>Middle</div><div>Front</div></div>`, test: `return ck(["tidy",["src:/@page\\\\s*\\\\{[^}]*A4\\\\s+landscape/i","@page needs size: A4 landscape.","@page mein size: A4 landscape chahiye."],"rule:.flyer{width:297mm; height:209.8mm; display:grid}",["js:getComputedStyle($('.flyer')).gridTemplateColumns.split(' ').length === 3","Three columns, please.","Teen columns chahiye."]]);`, solution: `<style>
  @page { size: A4 landscape; margin: 0; }
  .flyer { display: grid; grid-template-columns: repeat(3, 1fr); width: 297mm; height: 209.8mm; }
</style>
<div class="flyer"><div>Back</div><div>Middle</div><div>Front</div></div>` } },
    { exercise: { task: { en: 'How many empty boxes does a calendar need? Write into `out` the weekday number of 1 March 2027 (`getDay()`, 0 is Sunday).', hi: 'Calendar ko kitne khaali dabbe chahiye? `out` mein 1 March 2027 ka din number likho (`getDay()`, 0 Sunday).' }, starter: `<p id="out"></p>
<script>

</script>`, test: `return ck([["js:$('#out').textContent.trim() === String(new Date(2027, 2, 1).getDay())","Months count from 0: March is 2.","Mahine 0 se ginte hain: March 2 hai."],["src:/getDay\\\\(\\\\)/","Use getDay().","getDay() use karo."]]);`, solution: `<p id="out"></p>
<script>
  out.textContent = new Date(2027, 2, 1).getDay();
</script>` } },
    { exercise: { task: { en: 'A question paper: `@page` A4 with a page number at the bottom, `h1` school and exam, an ordered list with at least four questions, marks in a `span.marks` on the right (`float: right`), and questions that are never cut.', hi: 'Question paper: neeche page number wala `@page` A4, `h1` mein school aur exam, kam se kam chaar questions ki ordered list, marks `span.marks` mein right (`float: right`), questions kabhi na katein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck([["src:/@page\\\\s*\\\\{[\\\\s\\\\S]*A4/i","@page needs size: A4.","@page mein size: A4 chahiye."],["src:/counter\\\\(\\\\s*page\\\\s*\\\\)/","Show the page number with counter(page).","counter(page) se page number dikhao."],"h1","ol li*4+","ol li .marks*4+",".marks{float:right}","rule:li{break-inside:avoid}"]);', solution: `<style>
  @page { size: A4; margin: 20mm; @bottom-center { content: counter(page); } }
  body { font: 12pt/1.6 Georgia, serif; }
  li { break-inside: avoid; margin-bottom: 6mm; }
  .marks { float: right; }
</style>
<h1>Hill View School: Science, Class 7</h1>
<ol>
  <li>What do plants need to grow? <span class="marks">2</span></li>
  <li>Draw the water cycle. <span class="marks">5</span></li>
  <li>Why does iron rust? <span class="marks">3</span></li>
  <li>Name three animals that sleep in winter. <span class="marks">3</span></li>
</ol>` } },
  ],
};
