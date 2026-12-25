export default {
  id: 'practice-pdf',
  title: { en: 'Practice: print and PDF', hi: 'Practice: print aur PDF' },
  blocks: [
    { en: `A solved task: "A ticket of 150 × 60 mm in \`midnightblue\` that keeps its colour in the PDF."

1. Paper: \`@page { size: 150mm 60mm; margin: 0; }\`.
2. The box has the same size, \`box-sizing: border-box\` so that padding does not make it bigger.
3. Keep the colour: \`print-color-adjust: exact\`.`, hi: `Solve kiya task: "150 × 60 mm ka \`midnightblue\` ticket jo PDF mein rang rakhe."

1. Kaagaz: \`@page { size: 150mm 60mm; margin: 0; }\`.
2. Dabba same size, \`box-sizing: border-box\` taaki padding use bada na kare.
3. Rang rakho: \`print-color-adjust: exact\`.` },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: `<style>
  @page { size: 150mm 60mm; margin: 0; }
  body { margin: 0; }
  .ticket { width: 150mm; height: 59.8mm; box-sizing: border-box; padding: 8mm; background: midnightblue; color: white; print-color-adjust: exact; -webkit-print-color-adjust: exact; font-family: Georgia, serif; }
</style>
<div class="ticket"><h2>Moon Circus</h2><p>Row 4, Seat 11</p></div>` },
    { exercise: { task: { en: 'A5 paper with the margin 12mm.', hi: 'A5 kaagaz, margin 12mm.' }, starter: `<style>

</style>
<h1>Song book</h1>`, test: 'return same("\\u003cstyle>\\n  @page { size: A5; margin: 12mm; }\\n\\u003c/style>\\n\\u003ch1>Song book\\u003c/h1>");', solution: `<style>
  @page { size: A5; margin: 12mm; }
</style>
<h1>Song book</h1>` } },
    { exercise: { task: { en: 'A square sheet of 200mm × 200mm without margin.', hi: '200mm × 200mm ki square sheet, margin 0.' }, starter: `<style>

</style>
<h1>Album cover</h1>`, test: 'return same("\\u003cstyle>\\n  @page { size: 200mm 200mm; margin: 0; }\\n\\u003c/style>\\n\\u003ch1>Album cover\\u003c/h1>");', solution: `<style>
  @page { size: 200mm 200mm; margin: 0; }
</style>
<h1>Album cover</h1>` } },
    { exercise: { task: { en: 'Margins that differ: top 30mm, right 15mm, bottom 20mm, left 25mm on A4.', hi: 'Alag margins: upar 30mm, right 15mm, neeche 20mm, left 25mm, A4.' }, starter: `<style>

</style>
<h1>Letter</h1>`, test: 'return same("\\u003cstyle>\\n  @page { size: A4; margin: 30mm 15mm 20mm 25mm; }\\n\\u003c/style>\\n\\u003ch1>Letter\\u003c/h1>");', solution: `<style>
  @page { size: A4; margin: 30mm 15mm 20mm 25mm; }
</style>
<h1>Letter</h1>` } },
    { exercise: { task: { en: 'Books: on left pages (`:left`) the left margin is 15mm, on right pages (`:right`) 30mm.', hi: 'Kitaab: left pages (`:left`) par left margin 15mm, right pages (`:right`) par 30mm.' }, starter: `<style>

</style>
<p>Chapter one</p>`, test: 'return same("\\u003cstyle>\\n  @page :left { margin-left: 15mm; }\\n  @page :right { margin-left: 30mm; }\\n\\u003c/style>\\n\\u003cp>Chapter one\\u003c/p>");', solution: `<style>
  @page :left { margin-left: 15mm; }
  @page :right { margin-left: 30mm; }
</style>
<p>Chapter one</p>` } },
    { exercise: { task: { en: 'Hide menu, video and all buttons in print, in one rule.', hi: 'Print mein menu, video aur saare buttons ek rule mein chhupao.' }, starter: `<style>

</style>
<nav>Menu</nav><video controls></video><button>Buy</button><p>Text</p>`, test: 'return same("\\u003cstyle>\\n  @media print {\\n    nav, video, button { display: none; }\\n  }\\n\\u003c/style>\\n\\u003cnav>Menu\\u003c/nav>\\u003cvideo controls>\\u003c/video>\\u003cbutton>Buy\\u003c/button>\\u003cp>Text\\u003c/p>");', solution: `<style>
  @media print {
    nav, video, button { display: none; }
  }
</style>
<nav>Menu</nav><video controls></video><button>Buy</button><p>Text</p>` } },
    { exercise: { task: { en: 'Dark mode on the screen, black on white in print: `body` gets `white` as background and `black` as text in print.', hi: 'Screen par dark, print mein safed par kaala: print mein `body` background `white`, text `black`.' }, starter: `<style>
  body { background: #111; color: #eee; }
</style>
<p>Save the ink!</p>`, test: 'return same("\\u003cstyle>\\n  body { background: #111; color: #eee; }\\n  @media print {\\n    body { background: white; color: black; }\\n  }\\n\\u003c/style>\\n\\u003cp>Save the ink!\\u003c/p>");', solution: `<style>
  body { background: #111; color: #eee; }
  @media print {
    body { background: white; color: black; }
  }
</style>
<p>Save the ink!</p>` } },
    { exercise: { task: { en: 'Open all `details` for the PDF by script before printing: `onbeforeprint` sets `open` on each.', hi: 'PDF se pehle script se saare `details` kholo: `onbeforeprint` har ek par `open` lagaye.' }, starter: `<details><summary>One</summary><p>1</p></details>
<details><summary>Two</summary><p>2</p></details>`, test: `return ck([["js:$$('details').every((d) => !d.open)","Before printing they are closed.","Print se pehle band hon."],["js:(window.dispatchEvent(new Event('beforeprint')), $$('details').every((d) => d.open))","beforeprint should open both.","beforeprint dono khole."]]);`, solution: `<details><summary>One</summary><p>1</p></details>
<details><summary>Two</summary><p>2</p></details>
<script>
  window.onbeforeprint = () => {
    document.querySelectorAll('details').forEach((d) => { d.open = true; });
  };
</script>` } },
    { exercise: { task: { en: 'Each `.day` of a planner starts a new page, but not the first one (`.day + .day`).', hi: 'Planner ka har `.day` naye page par, par pehla nahi (`.day + .day`).' }, starter: `<style>

</style>
<section class="day">Monday</section>
<section class="day">Tuesday</section>`, test: 'return same("\\u003cstyle>\\n  .day + .day { break-before: page; }\\n\\u003c/style>\\n\\u003csection class=\\"day\\">Monday\\u003c/section>\\n\\u003csection class=\\"day\\">Tuesday\\u003c/section>");', solution: `<style>
  .day + .day { break-before: page; }
</style>
<section class="day">Monday</section>
<section class="day">Tuesday</section>` } },
    { exercise: { task: { en: 'Keep pictures whole and at most as high as the page: `img` `break-inside: avoid`, `max-height: 240mm`.', hi: 'Pictures poori rahein aur page se lambi na hon: `img` `break-inside: avoid`, `max-height: 240mm`.' }, starter: `<style>

</style>
<img src="photos/peaks.jpg" alt="Peaks">`, test: 'return same("\\u003cstyle>\\n  img { break-inside: avoid; max-height: 240mm; }\\n\\u003c/style>\\n\\u003cimg src=\\"photos/peaks.jpg\\" alt=\\"Peaks\\">");', solution: `<style>
  img { break-inside: avoid; max-height: 240mm; }
</style>
<img src="photos/peaks.jpg" alt="Peaks">` } },
    { exercise: { task: { en: 'A name badge: `.badge` 90mm × 60mm, centred content by grid, a band on top `border-top: 12mm solid #c2185b`, colours kept.', hi: 'Naam ka badge: `.badge` 90mm × 60mm, grid se content beech mein, upar patti `border-top: 12mm solid #c2185b`, rang rakhe.' }, starter: `<style>
  * { box-sizing: border-box; }

</style>
<div class="badge"><h2>Dr. Sen</h2></div>`, test: 'return same("\\u003cstyle>\\n  * { box-sizing: border-box; }\\n  .badge { width: 90mm; height: 60mm; display: grid; place-items: center; border-top: 12mm solid #c2185b; print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"badge\\">\\u003ch2>Dr. Sen\\u003c/h2>\\u003c/div>");', solution: `<style>
  * { box-sizing: border-box; }
  .badge { width: 90mm; height: 60mm; display: grid; place-items: center; border-top: 12mm solid #c2185b; print-color-adjust: exact; }
</style>
<div class="badge"><h2>Dr. Sen</h2></div>` } },
    { exercise: { task: { en: 'A line to sign: `.line` has a border on top (`1px solid black`), is 60mm wide and has 25mm of margin above.', hi: 'Signature line: `.line` upar border (`1px solid black`), 60mm chaudi, upar margin 25mm.' }, starter: `<style>

</style>
<div class="line">Signature</div>`, test: 'return same("\\u003cstyle>\\n  .line { border-top: 1px solid black; width: 60mm; margin-top: 25mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"line\\">Signature\\u003c/div>");', solution: `<style>
  .line { border-top: 1px solid black; width: 60mm; margin-top: 25mm; }
</style>
<div class="line">Signature</div>` } },
    { exercise: { task: { en: 'Dotted lines to fill in by hand: `.fill` is a block, 9mm high, with `border-bottom: 1px dotted black`.', hi: 'Haath se bharne ki dotted lines: `.fill` block, 9mm lamba, `border-bottom: 1px dotted black`.' }, starter: `<style>

</style>
<p>Name</p><span class="fill"></span>
<p>Address</p><span class="fill"></span>`, test: 'return same("\\u003cstyle>\\n  .fill { display: block; height: 9mm; border-bottom: 1px dotted black; }\\n\\u003c/style>\\n\\u003cp>Name\\u003c/p>\\u003cspan class=\\"fill\\">\\u003c/span>\\n\\u003cp>Address\\u003c/p>\\u003cspan class=\\"fill\\">\\u003c/span>");', solution: `<style>
  .fill { display: block; height: 9mm; border-bottom: 1px dotted black; }
</style>
<p>Name</p><span class="fill"></span>
<p>Address</p><span class="fill"></span>` } },
    { exercise: { task: { en: 'Lined paper for writing: `.sheet` is 260mm high with `repeating-linear-gradient(white 0 9mm, #9ec5e8 9mm 9.3mm)` as background, colours kept.', hi: 'Likhne ka lined kaagaz: `.sheet` 260mm lamba, background `repeating-linear-gradient(white 0 9mm, #9ec5e8 9mm 9.3mm)`, rang rakhe.' }, starter: `<style>

</style>
<div class="sheet"></div>`, test: 'return same("\\u003cstyle>\\n  .sheet { height: 260mm; background: repeating-linear-gradient(white 0 9mm, #9ec5e8 9mm 9.3mm); print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\">\\u003c/div>");', solution: `<style>
  .sheet { height: 260mm; background: repeating-linear-gradient(white 0 9mm, #9ec5e8 9mm 9.3mm); print-color-adjust: exact; }
</style>
<div class="sheet"></div>` } },
    { exercise: { task: { en: 'Squared paper for maths: `.sheet` 260mm high, two layers with a comma: `repeating-linear-gradient(#cde 0 0.2mm, transparent 0.2mm 5mm)` and the same with `90deg` first.', hi: 'Maths ka khaane wala kaagaz: `.sheet` 260mm, comma se do parat: `repeating-linear-gradient(#cde 0 0.2mm, transparent 0.2mm 5mm)` aur wahi `90deg` ke saath.' }, starter: `<style>
  .sheet { print-color-adjust: exact; }
</style>
<div class="sheet"></div>`, test: `return ck(["tidy",".sheet{height:260mm}",["js:(getComputedStyle($('.sheet')).backgroundImage.match(/repeating-linear-gradient/g) || []).length === 2 && /90deg/.test(getComputedStyle($('.sheet')).backgroundImage)","Two gradient layers, one of them with 90deg.","Do gradient parat, ek 90deg ke saath."]]);`, solution: `<style>
  .sheet { print-color-adjust: exact; height: 260mm; background: repeating-linear-gradient(#cde 0 0.2mm, transparent 0.2mm 5mm), repeating-linear-gradient(90deg, #cde 0 0.2mm, transparent 0.2mm 5mm); }
</style>
<div class="sheet"></div>` } },
    { exercise: { task: { en: 'A sheet of 24 stickers: `.st` is a grid with 4 columns of 45mm and rows of 40mm.', hi: '24 stickers ki sheet: `.st` 45mm ke 4 columns aur 40mm ki rows ka grid.' }, starter: `<style>

</style>
<div class="st"><div>⭐</div><div>⭐</div><div>⭐</div><div>⭐</div><div>⭐</div></div>`, test: 'return same("\\u003cstyle>\\n  .st { display: grid; grid-template-columns: repeat(4, 45mm); grid-auto-rows: 40mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"st\\">\\u003cdiv>⭐\\u003c/div>\\u003cdiv>⭐\\u003c/div>\\u003cdiv>⭐\\u003c/div>\\u003cdiv>⭐\\u003c/div>\\u003cdiv>⭐\\u003c/div>\\u003c/div>");', solution: `<style>
  .st { display: grid; grid-template-columns: repeat(4, 45mm); grid-auto-rows: 40mm; }
</style>
<div class="st"><div>⭐</div><div>⭐</div><div>⭐</div><div>⭐</div><div>⭐</div></div>` } },
    { exercise: { task: { en: 'Fee receipts for three students from the data: each a `div.r` with an `h3` (name) and a paragraph `₹` + amount, `break-inside: avoid`.', hi: 'Data se teen students ki fee receipts: har ek `div.r` mein `h3` (naam) aur paragraph `₹` + amount, `break-inside: avoid`.' }, starter: `<style>

</style>
<div id="out"></div>
<script>
  const paid = [{ name: 'Ira', fee: 1200 }, { name: 'Jai', fee: 1500 }, { name: 'Kabir', fee: 900 }];

</script>`, test: `return ck([["js:$$('#out .r').map((r) => r.querySelector('h3').textContent.trim() + r.querySelector('p').textContent.trim()).join() === 'Ira₹1200,Jai₹1500,Kabir₹900'","Three receipts: Ira ₹1200, Jai ₹1500, Kabir ₹900.","Teen receipts: Ira ₹1200, Jai ₹1500, Kabir ₹900."],"rule:.r{break-inside:avoid}"]);`, solution: `<style>
  .r { break-inside: avoid; }
</style>
<div id="out"></div>
<script>
  const paid = [{ name: 'Ira', fee: 1200 }, { name: 'Jai', fee: 1500 }, { name: 'Kabir', fee: 900 }];
  out.innerHTML = paid.map((p) => \`<div class="r"><h3>\${p.name}</h3><p>₹\${p.fee}</p></div>\`).join('');
</script>` } },
    { exercise: { task: { en: 'Your own poster as PDF (A3 or A4): full colour background to the edge, a very big heading (at least 60pt), a photo or an emoji, and colours that are kept.', hi: 'Apna poster PDF (A3 ya A4): kinaare tak poora rang, bahut badi heading (kam se kam 60pt), photo ya emoji, rang rakhe.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["src:/@page\\\\s*\\\\{[^}]*A[34]/i","@page needs A3 or A4.","@page mein A3 ya A4."],["src:/@page\\\\s*\\\\{[^}]*margin\\\\s*:\\\\s*0/","The colour reaches the edge only with margin: 0.","margin: 0 se hi rang kinaare tak."],["src:/print-color-adjust\\\\s*:\\\\s*exact/","Keep the colours: print-color-adjust: exact","Rang rakho: print-color-adjust: exact"],"h1",["js:parseFloat(getComputedStyle($('h1')).fontSize) >= 79","The heading should have at least 60pt.","Heading kam se kam 60pt."],["js:/\\\\p{Extended_Pictographic}/u.test(doc.body.textContent) || !!doc.querySelector('img, svg')","Use a photo or an emoji.","Photo ya emoji use karo."]]);`, solution: `<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .poster { width: 210mm; height: 296.8mm; padding: 20mm; background: linear-gradient(#ff9a44, #b5179e); color: white; font-family: Georgia, serif; }
  h1 { font-size: 80pt; line-height: 1; margin: 0; }
  .big { font-size: 120pt; }
  @media screen { .poster { zoom: 0.42; } }
</style>
<div class="poster"><h1>Kite night</h1><p class="big">🪁</p><p>14 January, on every roof</p></div>` } },
  ],
};
