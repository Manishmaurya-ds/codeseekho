export default {
  id: 'challenge-office',
  title: { en: 'Challenge 4: office, business and web work', hi: 'Challenge 4: office, business aur web ka kaam' },
  blocks: [
    { en: 'Tasks that a junior web developer gets in the first weeks of a job.', hi: 'Junior web developer ko naukri ke pehle hafton mein milne wale tasks.' },
    { exercise: { task: { en: 'Change request: the `div` menu becomes a real navigation with a list.', hi: 'Change request: `div` menu ko list wali asli navigation banao.' }, starter: '<div class="menu"><a href="/">Home</a><a href="/jobs">Jobs</a></div>', test: 'return same("\\u003cnav class=\\"menu\\">\\u003cul>\\u003cli>\\u003ca href=\\"/\\">Home\\u003c/a>\\u003c/li>\\u003cli>\\u003ca href=\\"/jobs\\">Jobs\\u003c/a>\\u003c/li>\\u003c/ul>\\u003c/nav>");', solution: '<nav class="menu"><ul><li><a href="/">Home</a></li><li><a href="/jobs">Jobs</a></li></ul></nav>' } },
    { exercise: { task: { en: 'The footer needs the year and small print: `footer` with the paragraph `© 2026 Orbit Ltd.` as small print.', hi: 'Footer mein saal aur small print: `footer`, paragraph `© 2026 Orbit Ltd.` small print.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfooter>\\u003cp>\\u003csmall>© 2026 Orbit Ltd.\\u003c/small>\\u003c/p>\\u003c/footer>");', solution: '<footer><p><small>© 2026 Orbit Ltd.</small></p></footer>' } },
    { exercise: { task: { en: 'Opening hours as a table with days as row headings (scope): `Mon to Fri` `9 to 18`, `Sat` `10 to 14`.', hi: 'Timing table, din row headings (scope): `Mon to Fri` `9 to 18`, `Sat` `10 to 14`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\u003ctr>\\u003cth scope=\\"row\\">Mon to Fri\\u003c/th>\\u003ctd>9 to 18\\u003c/td>\\u003c/tr>\\u003ctr>\\u003cth scope=\\"row\\">Sat\\u003c/th>\\u003ctd>10 to 14\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><th scope="row">Mon to Fri</th><td>9 to 18</td></tr><tr><th scope="row">Sat</th><td>10 to 14</td></tr></table>' } },
    { exercise: { task: { en: 'The boss wants the phone number clickable: `Sales: 080 555 1234` with only the number linked (`tel:+91805551234`), in a paragraph.', hi: 'Boss ko clickable number chahiye: paragraph `Sales: 080 555 1234`, sirf number linked (`tel:+91805551234`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Sales: \\u003ca href=\\"tel:+91805551234\\">080 555 1234\\u003c/a>\\u003c/p>");', solution: '<p>Sales: <a href="tel:+91805551234">080 555 1234</a></p>' } },
    { exercise: { task: { en: 'A price table with one best offer: the row `Pro` gets the class `best`; rule: `.best` has the background `#fff3c4` and weight 700.', hi: 'Best offer wali price table: row `Pro` ko class `best`; rule: `.best` background `#fff3c4`, weight 700.' }, starter: `<style>

</style>
<table><tr><td>Basic</td><td>₹99</td></tr><tr><td>Pro</td><td>₹299</td></tr></table>`, test: 'return same("\\u003cstyle>\\n  .best { background: #fff3c4; font-weight: 700; }\\n\\u003c/style>\\n\\u003ctable>\\u003ctr>\\u003ctd>Basic\\u003c/td>\\u003ctd>₹99\\u003c/td>\\u003c/tr>\\u003ctr class=\\"best\\">\\u003ctd>Pro\\u003c/td>\\u003ctd>₹299\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: `<style>
  .best { background: #fff3c4; font-weight: 700; }
</style>
<table><tr><td>Basic</td><td>₹99</td></tr><tr class="best"><td>Pro</td><td>₹299</td></tr></table>` } },
    { exercise: { task: { en: 'The logo should link to the start page and say so: `pics/logo.svg`, width 48, `alt` `Orbit, start page`, link `/`.', hi: 'Logo start page se link ho aur bataye: `pics/logo.svg`, width 48, `alt` `Orbit, start page`, link `/`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"/\\">\\u003cimg src=\\"pics/logo.svg\\" alt=\\"Orbit, start page\\" width=\\"48\\">\\u003c/a>");', solution: '<a href="/"><img src="pics/logo.svg" alt="Orbit, start page" width="48"></a>' } },
    { exercise: { task: { en: 'GST number field: `GSTIN `, name `gst`, exactly 15 capital letters or digits, needed.', hi: 'GST number field: `GSTIN `, name `gst`, bilkul 15 bade akshar ya digit, zaroori.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["label input[name=\\"gst\\"][required]",["js:((r) => r.test('27ABCDE1234F1Z5') && !r.test('27ABCDE1234F1Z') && !r.test('27abcde1234f1z5') && !r.test('27ABCDE1234F1Z56'))(new RegExp('^(?:' + doc.querySelector('input').getAttribute('pattern') + ')$'))","27ABCDE1234F1Z5 is right; shorter, longer or small letters are not.","27ABCDE1234F1Z5 sahi; chhota, lamba ya small letters nahi."]]);`, solution: '<label>GSTIN <input name="gst" pattern="[A-Z0-9]{15}" required></label>' } },
    { exercise: { task: { en: 'Invoice amount with exactly two decimals, never negative: `Amount `, name `amt`.', hi: 'Invoice amount, do decimal, negative nahi: `Amount `, name `amt`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Amount \\u003cinput type=\\"number\\" name=\\"amt\\" min=\\"0\\" step=\\"0.01\\">\\u003c/label>");', solution: '<label>Amount <input type="number" name="amt" min="0" step="0.01"></label>' } },
    { exercise: { task: { en: '`Save` and `Save and close` must send different values: name `do`, values `save`, `close`, in a form to `/doc` with `post`.', hi: '`Save` aur `Save and close` alag values: name `do`, values `save`, `close`, `/doc` par `post` form.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/doc\\" method=\\"post\\">\\u003cbutton name=\\"do\\" value=\\"save\\">Save\\u003c/button>\\u003cbutton name=\\"do\\" value=\\"close\\">Save and close\\u003c/button>\\u003c/form>");', solution: '<form action="/doc" method="post"><button name="do" value="save">Save</button><button name="do" value="close">Save and close</button></form>' } },
    { exercise: { task: { en: 'Ask before deleting: the button `Delete` opens the dialog `sure` as a modal; inside a form that closes it with the buttons `Cancel` and `Delete`.', hi: 'Delete se pehle poocho: button `Delete` dialog `sure` modal khole; andar band karne wala form, buttons `Cancel` aur `Delete`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["dialog#sure form[method=\\"dialog\\"] button*2",["js:($('button').click(), $('#sure').open && $('#sure').matches(':modal'))","The first button should open the dialog as a modal window.","Pehla button dialog modal khole."],["js:($('#sure button').click(), !$('#sure').open)","Cancel should close it.","Cancel se band ho."]]);`, solution: `<button onclick="sure.showModal()">Delete</button>
<dialog id="sure"><form method="dialog"><button>Cancel</button><button>Delete</button></form></dialog>` } },
    { exercise: { task: { en: 'Help text without script: the button `?` (spoken `Help`) opens a popover `h` with the text `Ask Meena, desk 4.`', hi: 'Bina script help: button `?` (bola jaaye `Help`) popover `h` khole, text `Ask Meena, desk 4.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbutton popovertarget=\\"h\\" aria-label=\\"Help\\">?\\u003c/button>\\n\\u003cdiv id=\\"h\\" popover>Ask Meena, desk 4.\\u003c/div>");', solution: `<button popovertarget="h" aria-label="Help">?</button>
<div id="h" popover>Ask Meena, desk 4.</div>` } },
    { exercise: { task: { en: 'Status lights: `.ok::before` shows `● ` in `green`, `.bad::before` the same in `red`.', hi: 'Status light: `.ok::before` `● ` `green` mein, `.bad::before` wahi `red` mein.' }, starter: `<style>

</style>
<p class="ok">Mail server</p>
<p class="bad">Printer</p>`, test: 'return same("\\u003cstyle>\\n  .ok::before { content: \\"● \\"; color: green; }\\n  .bad::before { content: \\"● \\"; color: red; }\\n\\u003c/style>\\n\\u003cp class=\\"ok\\">Mail server\\u003c/p>\\n\\u003cp class=\\"bad\\">Printer\\u003c/p>");', solution: `<style>
  .ok::before { content: "● "; color: green; }
  .bad::before { content: "● "; color: red; }
</style>
<p class="ok">Mail server</p>
<p class="bad">Printer</p>` } },
    { exercise: { task: { en: 'Two columns for the office page: main twice as wide as the side (`.w` grid, `2fr 1fr`), gap 24 pixels, one column under 640 pixels (`max-width: 639px` → `1fr`).', hi: 'Office page do columns: main side se do guna (`.w` grid, `2fr 1fr`), gap 24, 640 pixel se kam par ek column (`max-width: 639px` → `1fr`).' }, starter: `<style>

</style>
<div class="w"><main>Text</main><aside>Side</aside></div>`, test: 'return same("\\u003cstyle>\\n  .w { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }\\n  @media (max-width: 639px) {\\n    .w { grid-template-columns: 1fr; }\\n  }\\n\\u003c/style>\\n\\u003cdiv class=\\"w\\">\\u003cmain>Text\\u003c/main>\\u003caside>Side\\u003c/aside>\\u003c/div>");', solution: `<style>
  .w { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
  @media (max-width: 639px) {
    .w { grid-template-columns: 1fr; }
  }
</style>
<div class="w"><main>Text</main><aside>Side</aside></div>` } },
    { exercise: { task: { en: 'Clean up inline styles: both boxes look the same. Make one class `box` of it.', hi: 'Inline styles saaf karo: dono dabbe same hain. Ek class `box` banao.' }, starter: `<div style="padding: 20px; background: #eef">A</div>
<div style="padding: 20px; background: #eef">B</div>`, test: 'return same("\\u003cstyle>\\n  .box { padding: 20px; background: #eef; }\\n\\u003c/style>\\n\\u003cdiv class=\\"box\\">A\\u003c/div>\\n\\u003cdiv class=\\"box\\">B\\u003c/div>");', solution: `<style>
  .box { padding: 20px; background: #eef; }
</style>
<div class="box">A</div>
<div class="box">B</div>` } },
    { exercise: { task: { en: 'The page jumps while loading and the lower picture comes too early. Sizes: villa 1200 × 800, room 1200 × 800; the second is lazy.', hi: 'Load par page kood-ta hai, neeche ki picture jaldi aati hai. Size: villa 1200 × 800, room 1200 × 800; doosri lazy.' }, starter: `<img src="photos/villa.jpg" alt="Office from outside">
<img src="photos/room.jpg" alt="Guest room">`, test: 'return same("\\u003cimg src=\\"photos/villa.jpg\\" alt=\\"Office from outside\\" width=\\"1200\\" height=\\"800\\">\\n\\u003cimg src=\\"photos/room.jpg\\" alt=\\"Guest room\\" width=\\"1200\\" height=\\"800\\" loading=\\"lazy\\">");', solution: `<img src="photos/villa.jpg" alt="Office from outside" width="1200" height="800">
<img src="photos/room.jpg" alt="Guest room" width="1200" height="800" loading="lazy">` } },
    { exercise: { task: { en: 'Move the script out of the way: `<script src="crm.js">` in the head must not block.', hi: 'Script raaste se hatao: head ki `crm.js` page na roke.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>CRM</title>
  <script src="crm.js"></script>
</head>
<body><h1>Customers</h1></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>CRM\\u003c/title>\\n  \\u003cscript src=\\"crm.js\\" defer>\\u003c/script>\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Customers\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>CRM</title>
  <script src="crm.js" defer></script>
</head>
<body><h1>Customers</h1></body>
</html>` } },
    { exercise: { task: { en: 'Write the description for Google: `Desks and chairs for small offices, delivered in Pune.`', hi: 'Google ke liye description: `Desks and chairs for small offices, delivered in Pune.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["meta[name=\\"description\\"][content=\\"Desks and chairs for small offices, delivered in Pune.\\"]"]);', solution: '<meta name="description" content="Desks and chairs for small offices, delivered in Pune.">' } },
    { exercise: { task: { en: 'A letterhead line for print only: `.addr` is hidden on the screen and a block in print.', hi: 'Sirf print ki letterhead line: `.addr` screen par chhupi, print mein block.' }, starter: `<style>

</style>
<p class="addr">Orbit Ltd., MG Road, Pune</p>`, test: 'return same("\\u003cstyle>\\n  .addr { display: none; }\\n  @media print {\\n    .addr { display: block; }\\n  }\\n\\u003c/style>\\n\\u003cp class=\\"addr\\">Orbit Ltd., MG Road, Pune\\u003c/p>");', solution: `<style>
  .addr { display: none; }
  @media print {
    .addr { display: block; }
  }
</style>
<p class="addr">Orbit Ltd., MG Road, Pune</p>` } },
    { exercise: { task: { en: 'Page numbers for the report, bottom left: `Orbit report, page 1` …', hi: 'Report ke page number, neeche left: `Orbit report, page 1` …' }, starter: `<style>
  @page { margin: 20mm; }
</style>
<h1>Report</h1>`, test: `return ck(["tidy",["src:/@bottom-left\\\\s*\\\\{\\\\s*content\\\\s*:\\\\s*[\\"']Orbit report, page [\\"']\\\\s*counter\\\\(\\\\s*page\\\\s*\\\\)/","@bottom-left { content: \\"Orbit report, page \\" counter(page); }","@bottom-left { content: \\"Orbit report, page \\" counter(page); }"],["src:/margin\\\\s*:\\\\s*20mm/","Keep the margin of 20mm.","20mm margin rakho."]]);`, solution: `<style>
  @page { margin: 20mm; @bottom-left { content: "Orbit report, page " counter(page); } }
</style>
<h1>Report</h1>` } },
    { exercise: { task: { en: 'Confidential watermark in the PDF: `.wm` fixed, `inset: 0`, text centred by grid, 100 pixels big, `rgb(200 0 0 / 12%)`, behind the text (`z-index: -1`).', hi: 'PDF watermark: `.wm` fixed, `inset: 0`, grid se beech, 100 pixel, `rgb(200 0 0 / 12%)`, text ke peeche (`z-index: -1`).' }, starter: `<style>

</style>
<div class="wm">CONFIDENTIAL</div>
<p>Salaries 2026</p>`, test: 'return same("\\u003cstyle>\\n  .wm { position: fixed; inset: 0; display: grid; place-items: center; font-size: 100px; color: rgb(200 0 0 / 12%); z-index: -1; }\\n\\u003c/style>\\n\\u003cdiv class=\\"wm\\">CONFIDENTIAL\\u003c/div>\\n\\u003cp>Salaries 2026\\u003c/p>");', solution: `<style>
  .wm { position: fixed; inset: 0; display: grid; place-items: center; font-size: 100px; color: rgb(200 0 0 / 12%); z-index: -1; }
</style>
<div class="wm">CONFIDENTIAL</div>
<p>Salaries 2026</p>` } },
    { exercise: { task: { en: 'Staff list from data: table rows with `name` and `desk` into `rows`.', hi: 'Data se staff list: `rows` mein `name` aur `desk` ki rows.' }, starter: `<table><tbody id="rows"></tbody></table>
<script>
  const staff = [{ name: 'Omkar', desk: 3 }, { name: 'Pia', desk: 8 }];

</script>`, test: `return ck([["js:$$('#rows tr').map((r) => r.cells[0].textContent.trim() + r.cells[1].textContent.trim()).join() === 'Omkar3,Pia8'","Two rows: Omkar 3 and Pia 8.","Do rows: Omkar 3 aur Pia 8."]]);`, solution: `<table><tbody id="rows"></tbody></table>
<script>
  const staff = [{ name: 'Omkar', desk: 3 }, { name: 'Pia', desk: 8 }];
  rows.innerHTML = staff.map((s) => \`<tr><td>\${s.name}</td><td>\${s.desk}</td></tr>\`).join('');
</script>` } },
    { exercise: { task: { en: `Count the open tasks: \`n\` shows how many \`li\` don't have the class \`done\`.`, hi: 'Khule tasks gino: `n` dikhaye kitne `li` par class `done` nahi.' }, starter: `<ul><li class="done">Call bank</li><li>Send offer</li><li>Book hall</li></ul>
<p>Open: <b id="n"></b></p>`, test: `return ck([["js:$('#n').textContent.trim() === '2'","Two tasks are open.","Do tasks khule hain."],["src:/querySelectorAll/","Let the script count.","Script ko ginne do."]]);`, solution: `<ul><li class="done">Call bank</li><li>Send offer</li><li>Book hall</li></ul>
<p>Open: <b id="n"></b></p>
<script>
  n.textContent = document.querySelectorAll('li:not(.done)').length;
</script>` } },
    { exercise: { task: { en: `Money in the Indian form: every \`.r\` shows its number with \`toLocaleString('en-IN')\`.`, hi: `Indian tareeke ka paisa: har \`.r\` apna number \`toLocaleString('en-IN')\` se dikhaye.` }, starter: `<p class="r">250000</p>
<p class="r">12345678</p>`, test: `return ck([["js:$$('.r').map((p) => p.textContent.trim()).join('|') === '2,50,000|1,23,45,678'","2,50,000 and 1,23,45,678","2,50,000 aur 1,23,45,678"],["src:/\\u003cscript/","Use a script.","Script use karo."]]);`, solution: `<p class="r">250000</p>
<p class="r">12345678</p>
<script>
  document.querySelectorAll('.r').forEach((p) => { p.textContent = Number(p.textContent).toLocaleString('en-IN'); });
</script>` } },
    { exercise: { task: { en: 'Unsaved text: warn before leaving. `window.onbeforeunload` is a function that calls `preventDefault()` on its event.', hi: 'Bina save text: jaane se pehle warn. `window.onbeforeunload` function apne event par `preventDefault()` chalaye.' }, starter: '<textarea aria-label="Report"></textarea>', test: `return ck([["js:(() => { const f = window.onbeforeunload; window.onbeforeunload = null; if (typeof f !== 'function') return false; let n = 0; f({ preventDefault: () => { n++; } }); return n === 1; })()","onbeforeunload should call e.preventDefault().","onbeforeunload e.preventDefault() chalaye."]]);`, solution: `<textarea aria-label="Report"></textarea>
<script>
  window.onbeforeunload = (e) => { e.preventDefault(); };
</script>` } },
    { exercise: { task: { en: 'A mail for customers: the paragraph `Thank you for your order.` styled inline: Arial, 16 pixels, `#333333`.', hi: 'Customer mail: paragraph `Thank you for your order.` inline style: Arial, 16 pixel, `#333333`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp style=\\"font-family: Arial; font-size: 16px; color: #333333\\">Thank you for your order.\\u003c/p>");', solution: '<p style="font-family: Arial; font-size: 16px; color: #333333">Thank you for your order.</p>' } },
    { exercise: { task: { en: 'The mail needs a frame: layout table (`role="presentation"`, `width="600"`), centred cell (`align="center"`) with the text `Orbit`.', hi: 'Mail ka frame: layout table (`role="presentation"`, `width="600"`), beech ka cell (`align="center"`), text `Orbit`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable role=\\"presentation\\" width=\\"600\\">\\u003ctr>\\u003ctd align=\\"center\\">Orbit\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table role="presentation" width="600"><tr><td align="center">Orbit</td></tr></table>' } },
    { exercise: { task: { en: 'A video call link that opens outside and gives no access: `Join the meeting`, `https://meet.example.com/orbit`.', hi: 'Video call link bahar khule, access na de: `Join the meeting`, `https://meet.example.com/orbit`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["a[href=\\"https://meet.example.com/orbit\\"][target=\\"_blank\\"][rel~=\\"noopener\\"]=Join the meeting"]);', solution: '<a href="https://meet.example.com/orbit" target="_blank" rel="noopener">Join the meeting</a>' } },
    { exercise: { task: { en: 'A progress line of a project: 5 of 8 steps, text `5 of 8`, with a visible label `Website ` around it.', hi: 'Project ki progress: 8 mein 5 steps, text `5 of 8`, bahar label `Website `.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Website \\u003cprogress value=\\"5\\" max=\\"8\\">5 of 8\\u003c/progress>\\u003c/label>");', solution: '<label>Website <progress value="5" max="8">5 of 8</progress></label>' } },
    { exercise: { task: { en: 'Keyboard users: the box `Export` was a `span` with `onclick`. Make it a button with the same action.', hi: 'Keyboard walon ke liye: `Export` `onclick` wala `span` tha. Same kaam ka button banao.' }, starter: `<span onclick="alert('Exported')">Export</span>`, test: `return same("\\u003cbutton onclick=\\"alert('Exported')\\">Export\\u003c/button>");`, solution: `<button onclick="alert('Exported')">Export</button>` } },
    { exercise: { task: { en: 'Pie chart by CSS: `.pie` 120 × 120, circle, `seagreen` up to 25%, then `gold` up to 60%, the rest `lightgray`.', hi: 'CSS pie chart: `.pie` 120 × 120, gola, 25% tak `seagreen`, 60% tak `gold`, baaki `lightgray`.' }, starter: `<style>

</style>
<div class="pie"></div>`, test: 'return same("\\u003cstyle>\\n  .pie { width: 120px; height: 120px; border-radius: 50%; background: conic-gradient(seagreen 25%, gold 25% 60%, lightgray 60%); }\\n\\u003c/style>\\n\\u003cdiv class=\\"pie\\">\\u003c/div>");', solution: `<style>
  .pie { width: 120px; height: 120px; border-radius: 50%; background: conic-gradient(seagreen 25%, gold 25% 60%, lightgray 60%); }
</style>
<div class="pie"></div>` } },
    { exercise: { task: { en: 'Two versions of one text: on phones `.short` is visible, from 600 pixels `.long`. Below: `.long` hidden, above: `.short` hidden.', hi: 'Ek text ke do roop: phone par `.short`, 600 pixel se `.long`. Neeche `.long` chhupa, upar `.short` chhupa.' }, starter: `<style>

</style>
<p><span class="short">Mon</span><span class="long">Monday</span></p>`, test: 'return same("\\u003cstyle>\\n  .long { display: none; }\\n  @media (min-width: 600px) {\\n    .long { display: inline; }\\n    .short { display: none; }\\n  }\\n\\u003c/style>\\n\\u003cp>\\u003cspan class=\\"short\\">Mon\\u003c/span>\\u003cspan class=\\"long\\">Monday\\u003c/span>\\u003c/p>");', solution: `<style>
  .long { display: none; }
  @media (min-width: 600px) {
    .long { display: inline; }
    .short { display: none; }
  }
</style>
<p><span class="short">Mon</span><span class="long">Monday</span></p>` } },
    { exercise: { task: { en: 'Copy the invoice number: `c` copies the text of `no` with `navigator.clipboard.writeText`.', hi: 'Invoice number copy: `c` `navigator.clipboard.writeText` se `no` ka text copy kare.' }, starter: '<b id="no">INV-2041</b> <button id="c">Copy</button>', test: `return ck([["js:(() => { let got = ''; try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { got = t; return Promise.resolve(); } }, configurable: true }); } catch (e) { return false; } $('#c').click(); return got === 'INV-2041'; })()","INV-2041 should be copied.","INV-2041 copy ho."]]);`, solution: `<b id="no">INV-2041</b> <button id="c">Copy</button>
<script>
  c.onclick = () => navigator.clipboard.writeText(no.textContent);
</script>` } },
    { exercise: { task: { en: 'Remember the chosen language: `l` stores its value under `lang` in `localStorage` on every change.', hi: 'Chuni bhasha yaad rakho: `l` har badlaav par value `localStorage` mein `lang` ke neeche rakhe.' }, starter: '<select id="l" aria-label="Language"><option value="en">English</option><option value="mr">Marathi</option></select>', test: `return ck([["js:($('#l').value = 'mr', $('#l').dispatchEvent(new Event('input', { bubbles: true })), $('#l').dispatchEvent(new Event('change', { bubbles: true })), localStorage.getItem('lang') === 'mr')","After choosing Marathi, mr should be stored.","Marathi chunne par mr store ho."]]);`, solution: `<select id="l" aria-label="Language"><option value="en">English</option><option value="mr">Marathi</option></select>
<script>
  l.onchange = () => localStorage.setItem('lang', l.value);
</script>` } },
  ],
};
