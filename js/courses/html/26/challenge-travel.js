export default {
  id: 'challenge-travel',
  title: { en: 'Challenge 3: travel, sport and nature', hi: 'Challenge 3: safar, khel aur prakriti' },
  blocks: [
    { en: 'Tasks for a travel blog, a sports club and a nature park.', hi: 'Travel blog, sports club aur nature park ke tasks.' },
    { exercise: { task: { en: 'A travel diary entry with the date in the header: `article`, in its `header` the `h2` `Day 3: Munnar` and the time `12 March 2026` for machines too.', hi: 'Travel diary: `article`, uske `header` mein `h2` `Day 3: Munnar` aur machine wali tareekh `12 March 2026`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003carticle>\\u003cheader>\\u003ch2>Day 3: Munnar\\u003c/h2>\\u003ctime datetime=\\"2026-03-12\\">12 March 2026\\u003c/time>\\u003c/header>\\u003c/article>");', solution: '<article><header><h2>Day 3: Munnar</h2><time datetime="2026-03-12">12 March 2026</time></header></article>' } },
    { exercise: { task: { en: 'A height with a unit: paragraph `Peak: 2695 m` that never breaks between number and unit.', hi: 'Unit wali height: paragraph `Peak: 2695 m`, number aur unit ke beech line na toote.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Peak: 2695&nbsp;m\\u003c/p>") && ck([["src:/2695&(nbsp|#160|#xa0);m/i","Write 2695&nbsp;m","2695&nbsp;m likho"]]);', solution: '<p>Peak: 2695&nbsp;m</p>' } },
    { exercise: { task: { en: 'Packing list with boxes to tick: ` Torch`, ` Rope` (already packed), as a bullet list.', hi: 'Tick karne wali packing list: ` Torch`, ` Rope` (rakha hua), bullet list.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\u003cli>\\u003clabel>\\u003cinput type=\\"checkbox\\"> Torch\\u003c/label>\\u003c/li>\\u003cli>\\u003clabel>\\u003cinput type=\\"checkbox\\" checked> Rope\\u003c/label>\\u003c/li>\\u003c/ul>");', solution: '<ul><li><label><input type="checkbox"> Torch</label></li><li><label><input type="checkbox" checked> Rope</label></li></ul>' } },
    { exercise: { task: { en: 'Route with arrows: paragraph `Kochi → Munnar → Thekkady`.', hi: 'Arrow wala route: paragraph `Kochi → Munnar → Thekkady`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Kochi → Munnar → Thekkady\\u003c/p>");', solution: '<p>Kochi → Munnar → Thekkady</p>' } },
    { exercise: { task: { en: 'The final ranking counted down: 3 `Mizoram`, 2 `Goa`, 1 `Bengal`.', hi: 'Ulti ranking: 3 `Mizoram`, 2 `Goa`, 1 `Bengal`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col reversed>\\u003cli>Mizoram\\u003c/li>\\u003cli>Goa\\u003c/li>\\u003cli>Bengal\\u003c/li>\\u003c/ol>");', solution: '<ol reversed><li>Mizoram</li><li>Goa</li><li>Bengal</li></ol>' } },
    { exercise: { task: { en: 'Scores: headings `Team`, `Goals` in a `thead`; body `Reds` `3` and `Blues` `1`.', hi: 'Scores: `thead` mein `Team`, `Goals`; body `Reds` `3` aur `Blues` `1`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\u003cthead>\\u003ctr>\\u003cth>Team\\u003c/th>\\u003cth>Goals\\u003c/th>\\u003c/tr>\\u003c/thead>\\u003ctbody>\\u003ctr>\\u003ctd>Reds\\u003c/td>\\u003ctd>3\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>Blues\\u003c/td>\\u003ctd>1\\u003c/td>\\u003c/tr>\\u003c/tbody>\\u003c/table>");', solution: '<table><thead><tr><th>Team</th><th>Goals</th></tr></thead><tbody><tr><td>Reds</td><td>3</td></tr><tr><td>Blues</td><td>1</td></tr></tbody></table>' } },
    { exercise: { task: { en: 'A train table: `Platform 2` belongs to three rows with the trains `6:10`, `7:40`, `9:05`.', hi: 'Train table: `Platform 2` teen rows ka hai: `6:10`, `7:40`, `9:05`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\u003ctr>\\u003cth rowspan=\\"3\\">Platform 2\\u003c/th>\\u003ctd>6:10\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>7:40\\u003c/td>\\u003c/tr>\\u003ctr>\\u003ctd>9:05\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><th rowspan="3">Platform 2</th><td>6:10</td></tr><tr><td>7:40</td></tr><tr><td>9:05</td></tr></table>' } },
    { exercise: { task: { en: 'The park in three pictures: a row with 6 pixels of gap, the images share the width (`flex: 1`) and may shrink (`min-width: 0`). Box `.pics`.', hi: 'Teen pictures: 6 pixel gap ki row, images chaudai baantein (`flex: 1`) aur chhoti ho sakein (`min-width: 0`). Box `.pics`.' }, starter: `<style>

</style>
<div class="pics"><img src="photos/larch.jpg" alt="Trees"><img src="photos/peaks.jpg" alt="Peaks"><img src="photos/forest.jpg" alt="Forest"></div>`, test: 'return same("\\u003cstyle>\\n  .pics { display: flex; gap: 6px; }\\n  .pics img { flex: 1; min-width: 0; }\\n\\u003c/style>\\n\\u003cdiv class=\\"pics\\">\\u003cimg src=\\"photos/larch.jpg\\" alt=\\"Trees\\">\\u003cimg src=\\"photos/peaks.jpg\\" alt=\\"Peaks\\">\\u003cimg src=\\"photos/forest.jpg\\" alt=\\"Forest\\">\\u003c/div>");', solution: `<style>
  .pics { display: flex; gap: 6px; }
  .pics img { flex: 1; min-width: 0; }
</style>
<div class="pics"><img src="photos/larch.jpg" alt="Trees"><img src="photos/peaks.jpg" alt="Peaks"><img src="photos/forest.jpg" alt="Forest"></div>` } },
    { exercise: { task: { en: 'A hero with a photo and readable text: `.hero` has the shade `linear-gradient(rgb(0 0 0 / 50%), rgb(0 0 0 / 50%))` over `photos/peaks.jpg` (centre, cover), 260 pixels high, text `white`.', hi: 'Photo aur padhne layak text ka hero: `.hero` chhaya `linear-gradient(rgb(0 0 0 / 50%), rgb(0 0 0 / 50%))` `photos/peaks.jpg` (centre, cover) par, 260 pixel, text `white`.' }, starter: `<style>

</style>
<div class="hero"><h1>Above the clouds</h1></div>`, test: 'return same("\\u003cstyle>\\n  .hero { height: 260px; color: white; background: linear-gradient(rgb(0 0 0 / 50%), rgb(0 0 0 / 50%)), url(photos/peaks.jpg) center / cover; }\\n\\u003c/style>\\n\\u003cdiv class=\\"hero\\">\\u003ch1>Above the clouds\\u003c/h1>\\u003c/div>");', solution: `<style>
  .hero { height: 260px; color: white; background: linear-gradient(rgb(0 0 0 / 50%), rgb(0 0 0 / 50%)), url(photos/peaks.jpg) center / cover; }
</style>
<div class="hero"><h1>Above the clouds</h1></div>` } },
    { exercise: { task: { en: 'A map of Leh that loads only when needed: `https://www.google.com/maps?q=Leh&output=embed`, title `Map of Leh`.', hi: 'Zaroorat par load hone wala Leh ka map: `https://www.google.com/maps?q=Leh&output=embed`, title `Map of Leh`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ciframe src=\\"https://www.google.com/maps?q=Leh&output=embed\\" title=\\"Map of Leh\\" loading=\\"lazy\\">\\u003c/iframe>");', solution: '<iframe src="https://www.google.com/maps?q=Leh&output=embed" title="Map of Leh" loading="lazy"></iframe>' } },
    { exercise: { task: { en: 'The film of the walk, 360 wide, with Hindi subtitles from the start: `media/walk.mp4`, `media/walk-hi.vtt` (`Hindi`).', hi: 'Walk ki film, width 360, shuru se Hindi subtitles: `media/walk.mp4`, `media/walk-hi.vtt` (`Hindi`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cvideo src=\\"media/walk.mp4\\" controls width=\\"360\\">\\u003ctrack kind=\\"subtitles\\" src=\\"media/walk-hi.vtt\\" srclang=\\"hi\\" label=\\"Hindi\\" default>\\u003c/video>");', solution: '<video src="media/walk.mp4" controls width="360"><track kind="subtitles" src="media/walk-hi.vtt" srclang="hi" label="Hindi" default></video>' } },
    { exercise: { task: { en: 'Booking for 1 to 12 people, slider `people` (`People `), starting at 4.', hi: '1 se 12 logon ki booking, slider `people` (`People `), shuru 4.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>People \\u003cinput type=\\"range\\" name=\\"people\\" min=\\"1\\" max=\\"12\\" value=\\"4\\">\\u003c/label>");', solution: '<label>People <input type="range" name="people" min="1" max="12" value="4"></label>' } },
    { exercise: { task: { en: 'The slider shows its value: `n` follows `s`.', hi: 'Slider apni value dikhaye: `n` `s` ke saath.' }, starter: '<input id="s" type="range" min="1" max="12" value="4" aria-label="People"> <b id="n">4</b>', test: `return ck([["js:($('#s').value = '9', $('#s').dispatchEvent(new Event('input', { bubbles: true })), $('#n').textContent.trim() === '9')","At 9 it should show 9.","9 par 9 dikhe."]]);`, solution: `<input id="s" type="range" min="1" max="12" value="4" aria-label="People"> <b id="n">4</b>
<script>
  s.oninput = () => { n.textContent = s.value; };
</script>` } },
    { exercise: { task: { en: 'From and to: two date fields `From ` (`a`) and `To ` (`b`), both needed, in a group `Your trip`.', hi: 'Kab se kab tak: do date fields `From ` (`a`) aur `To ` (`b`), dono zaroori, group `Your trip` mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfieldset>\\u003clegend>Your trip\\u003c/legend>\\u003clabel>From \\u003cinput type=\\"date\\" name=\\"a\\" required>\\u003c/label>\\u003clabel>To \\u003cinput type=\\"date\\" name=\\"b\\" required>\\u003c/label>\\u003c/fieldset>");', solution: '<fieldset><legend>Your trip</legend><label>From <input type="date" name="a" required></label><label>To <input type="date" name="b" required></label></fieldset>' } },
    { exercise: { task: { en: 'A ticket as PDF: 200mm × 80mm, no margin; `.t` has the background `#0b3d2e`, `white` text, 10mm of padding, colours kept.', hi: 'PDF ticket: 200mm × 80mm, margin 0; `.t` background `#0b3d2e`, text `white`, padding 10mm, rang rakhe.' }, starter: `<style>

</style>
<div class="t">Toy train, Seat 5</div>`, test: 'return same("\\u003cstyle>\\n  @page { size: 200mm 80mm; margin: 0; }\\n  .t { background: #0b3d2e; color: white; padding: 10mm; print-color-adjust: exact; }\\n\\u003c/style>\\n\\u003cdiv class=\\"t\\">Toy train, Seat 5\\u003c/div>");', solution: `<style>
  @page { size: 200mm 80mm; margin: 0; }
  .t { background: #0b3d2e; color: white; padding: 10mm; print-color-adjust: exact; }
</style>
<div class="t">Toy train, Seat 5</div>` } },
    { exercise: { task: { en: 'The sun rises: SVG `0 0 100 60`, width 200: a `gold` circle (50, 45) radius 18, in front of it the sea: `rect` 0, 45, 100 × 15, `steelblue`.', hi: 'Suraj ugta hai: SVG `0 0 100 60`, width 200: `gold` circle (50, 45) radius 18, uske aage samundar: `rect` 0, 45, 100 × 15, `steelblue`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 60\\" width=\\"200\\">\\n  \\u003ccircle cx=\\"50\\" cy=\\"45\\" r=\\"18\\" fill=\\"gold\\" />\\n  \\u003crect x=\\"0\\" y=\\"45\\" width=\\"100\\" height=\\"15\\" fill=\\"steelblue\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 60" width="200">
  <circle cx="50" cy="45" r="18" fill="gold" />
  <rect x="0" y="45" width="100" height="15" fill="steelblue" />
</svg>` } },
    { exercise: { task: { en: 'A tent in SVG: triangle 50,15 90,80 10,80 in `darkorange`, door 50,45 60,80 40,80 in `black`. `0 0 100 100`, width 140.', hi: 'SVG mein tent: triangle 50,15 90,80 10,80 `darkorange`, darwaza 50,45 60,80 40,80 `black`. `0 0 100 100`, width 140.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"140\\">\\u003cpolygon points=\\"50,15 90,80 10,80\\" fill=\\"darkorange\\" />\\u003cpolygon points=\\"50,45 60,80 40,80\\" fill=\\"black\\" />\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="140"><polygon points="50,15 90,80 10,80" fill="darkorange" /><polygon points="50,45 60,80 40,80" fill="black" /></svg>' } },
    { exercise: { task: { en: 'Waves: `.wave` moves 20 pixels to the right and back for ever: animation `drift 2s ease-in-out infinite alternate`, `@keyframes drift` `to` `translateX(20px)`.', hi: 'Lehrein: `.wave` 20 pixel right aur wapas, hamesha: animation `drift 2s ease-in-out infinite alternate`, `@keyframes drift` `to` `translateX(20px)`.' }, starter: `<style>

</style>
<div class="wave">🌊🌊🌊</div>`, test: 'return same("\\u003cstyle>\\n  .wave { animation: drift 2s ease-in-out infinite alternate; }\\n  @keyframes drift { to { transform: translateX(20px); } }\\n\\u003c/style>\\n\\u003cdiv class=\\"wave\\">🌊🌊🌊\\u003c/div>");', solution: `<style>
  .wave { animation: drift 2s ease-in-out infinite alternate; }
  @keyframes drift { to { transform: translateX(20px); } }
</style>
<div class="wave">🌊🌊🌊</div>` } },
    { exercise: { task: { en: 'Kilometres to miles: write `km` × 0.621 with two decimals into `mi` on every input.', hi: 'Kilometre se mile: har input par `km` × 0.621 do decimal ke saath `mi` mein.' }, starter: '<input id="km" type="number" value="1" aria-label="Kilometres"> km = <b id="mi">0.62</b> miles', test: `return ck([["js:($('#km').value = '42', $('#km').dispatchEvent(new Event('input', { bubbles: true })), $('#mi').textContent.trim() === '26.08')","42 km are 26.08 miles.","42 km 26.08 miles."]]);`, solution: `<input id="km" type="number" value="1" aria-label="Kilometres"> km = <b id="mi">0.62</b> miles
<script>
  km.oninput = () => { mi.textContent = (km.value * 0.621).toFixed(2); };
</script>` } },
    { exercise: { task: { en: 'A scoreboard: `red` and `blue` add one point to `r` and `b`.', hi: 'Scoreboard: `red` aur `blue` `r` aur `b` mein ek point jodein.' }, starter: `<b id="r">0</b> : <b id="b">0</b>
<button id="red">Red</button> <button id="blue">Blue</button>`, test: `return ck([["js:($('#red').click(), $('#red').click(), $('#blue').click(), $('#r').textContent + $('#b').textContent === '21')","Red, Red, Blue should show 2 : 1.","Red, Red, Blue par 2 : 1."]]);`, solution: `<b id="r">0</b> : <b id="b">0</b>
<button id="red">Red</button> <button id="blue">Blue</button>
<script>
  red.onclick = () => { r.textContent = Number(r.textContent) + 1; };
  blue.onclick = () => { b.textContent = Number(b.textContent) + 1; };
</script>` } },
    { exercise: { task: { en: 'Weather icons with a name for the voice: paragraph `Leh: ❄️` with the emoji in a `span` named `snow`.', hi: 'Awaaz ke liye naam wala mausam icon: paragraph `Leh: ❄️`, emoji `snow` naam ke `span` mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Leh: \\u003cspan role=\\"img\\" aria-label=\\"snow\\">❄️\\u003c/span>\\u003c/p>");', solution: '<p>Leh: <span role="img" aria-label="snow">❄️</span></p>' } },
    { exercise: { task: { en: 'An animal list in English and Latin: `Tiger` with `Panthera tigris` as another voice, marked as Latin (`la`), in one bullet.', hi: 'English aur Latin: ek bullet mein `Tiger`, `Panthera tigris` alag awaaz mein, Latin (`la`) mark.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\u003cli>Tiger \\u003ci lang=\\"la\\">Panthera tigris\\u003c/i>\\u003c/li>\\u003c/ul>");', solution: '<ul><li>Tiger <i lang="la">Panthera tigris</i></li></ul>' } },
    { exercise: { task: { en: '`Read more` says nothing. The link to `kaza.html` should be `Read how we got to Kaza`.', hi: '`Read more` kuch nahi kehta. `kaza.html` ka link `Read how we got to Kaza` ho.' }, starter: '<p>The road was closed. <a href="kaza.html">Read more</a></p>', test: 'return same("\\u003cp>The road was closed. \\u003ca href=\\"kaza.html\\">Read how we got to Kaza\\u003c/a>\\u003c/p>");', solution: '<p>The road was closed. <a href="kaza.html">Read how we got to Kaza</a></p>' } },
    { exercise: { task: { en: 'The photo of the day for WhatsApp and others: a `meta` for the picture `https://example.com/img/kaza.jpg`.', hi: 'WhatsApp waghera ke liye din ki photo: picture `https://example.com/img/kaza.jpg` ka `meta`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["meta[property=\\"og:image\\"][content=\\"https://example.com/img/kaza.jpg\\"]"]);', solution: '<meta property="og:image" content="https://example.com/img/kaza.jpg">' } },
    { exercise: { task: { en: 'Big photo on wide screens, small one on phones: `picture` with `photos/villa.jpg` from 900 pixels on, else `pics/mountain.svg` (`Our base camp`).', hi: 'Chaudi screen par badi photo, phone par chhoti: `picture`, 900 pixel se `photos/villa.jpg`, warna `pics/mountain.svg` (`Our base camp`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpicture>\\u003csource media=\\"(min-width: 900px)\\" srcset=\\"photos/villa.jpg\\">\\u003cimg src=\\"pics/mountain.svg\\" alt=\\"Our base camp\\">\\u003c/picture>");', solution: '<picture><source media="(min-width: 900px)" srcset="photos/villa.jpg"><img src="pics/mountain.svg" alt="Our base camp"></picture>' } },
    { exercise: { task: { en: 'A menu that sticks to the top: `nav` sticky, `top: 0`, glass: `rgb(255 255 255 / 70%)` with a blur of 10 pixels behind.', hi: 'Upar chipka menu: `nav` sticky, `top: 0`, kaanch: `rgb(255 255 255 / 70%)`, peeche 10 pixel blur.' }, starter: `<style>

</style>
<nav>Tours</nav>
<p style="height: 800px">…</p>`, test: 'return same("\\u003cstyle>\\n  nav { position: sticky; top: 0; background: rgb(255 255 255 / 70%); backdrop-filter: blur(10px); }\\n\\u003c/style>\\n\\u003cnav>Tours\\u003c/nav>\\n\\u003cp style=\\"height: 800px\\">…\\u003c/p>");', solution: `<style>
  nav { position: sticky; top: 0; background: rgb(255 255 255 / 70%); backdrop-filter: blur(10px); }
</style>
<nav>Tours</nav>
<p style="height: 800px">…</p>` } },
    { exercise: { task: { en: 'The table is too wide for phones: put it into a box that scrolls sideways (`div` with `style="overflow-x: auto"`), and let the first column stay (`th` sticky, `left: 0`, background `white`).', hi: 'Phone ke liye chaudi table: side scroll box (`style="overflow-x: auto"` wala `div`), pehla column tika rahe (`th` sticky, `left: 0`, background `white`).' }, starter: `<style>
  td { min-width: 90px; }

</style>
<table><tr><th>Goa</th><td>31°</td><td>32°</td><td>30°</td><td>31°</td><td>33°</td><td>32°</td></tr></table>`, test: 'return same("\\u003cstyle>\\n  td { min-width: 90px; }\\n  th { position: sticky; left: 0; background: white; }\\n\\u003c/style>\\n\\u003cdiv style=\\"overflow-x: auto\\">\\u003ctable>\\u003ctr>\\u003cth>Goa\\u003c/th>\\u003ctd>31°\\u003c/td>\\u003ctd>32°\\u003c/td>\\u003ctd>30°\\u003c/td>\\u003ctd>31°\\u003c/td>\\u003ctd>33°\\u003c/td>\\u003ctd>32°\\u003c/td>\\u003c/tr>\\u003c/table>\\u003c/div>");', solution: `<style>
  td { min-width: 90px; }
  th { position: sticky; left: 0; background: white; }
</style>
<div style="overflow-x: auto"><table><tr><th>Goa</th><td>31°</td><td>32°</td><td>30°</td><td>31°</td><td>33°</td><td>32°</td></tr></table></div>` } },
    { exercise: { task: { en: 'Emergency numbers as a list of phone links: `Police 100`, `Ambulance 108`.', hi: 'Emergency numbers phone links ki list: `Police 100`, `Ambulance 108`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\u003cli>\\u003ca href=\\"tel:100\\">Police 100\\u003c/a>\\u003c/li>\\u003cli>\\u003ca href=\\"tel:108\\">Ambulance 108\\u003c/a>\\u003c/li>\\u003c/ul>");', solution: '<ul><li><a href="tel:100">Police 100</a></li><li><a href="tel:108">Ambulance 108</a></li></ul>' } },
    { exercise: { task: { en: 'A quiz about birds: a click on the right picture shows `Yes!` in `a` (data attribute `data-ok`), else `No`.', hi: 'Pakshi quiz: sahi button par click `a` mein `Yes!` (data attribute `data-ok`), warna `No`.' }, starter: `<p>Which one can't fly?</p>
<button>Eagle</button><button data-ok>Ostrich</button><button>Crow</button>
<p id="a"></p>`, test: `return ck([["js:$$('button').map((b) => (b.click(), $('#a').textContent.trim())).join() === 'No,Yes!,No'","Only the ostrich is right.","Sirf ostrich sahi."]]);`, solution: `<p>Which one can't fly?</p>
<button>Eagle</button><button data-ok>Ostrich</button><button>Crow</button>
<p id="a"></p>
<script>
  document.querySelectorAll('button').forEach((b) => { b.onclick = () => { a.textContent = b.hasAttribute('data-ok') ? 'Yes!' : 'No'; }; });
</script>` } },
    { exercise: { task: { en: 'A stopwatch: `go` starts counting the seconds in `t` with `setInterval`, `stop` ends it with `clearInterval`.', hi: 'Stopwatch: `go` `setInterval` se `t` mein seconds gine, `stop` `clearInterval` se roke.' }, starter: '<b id="t">0</b> <button id="go">Start</button> <button id="halt">Stop</button>', test: `return ck([["js:(() => { const calls = []; const si = window.setInterval, ci = window.clearInterval; let f; window.setInterval = (fn, ms) => { f = fn; calls.push(ms); return 77; }; window.clearInterval = (id) => calls.push('stop' + id); $('#go').click(); if (typeof f !== 'function') return false; f(); f(); $('#halt').click(); window.setInterval = si; window.clearInterval = ci; return calls.includes(1000) && calls[calls.length - 1] === 'stop77' && $('#t').textContent.trim() === '2'; })()","Start: count every 1000 ms. Stop: clearInterval.","Start: har 1000 ms gino. Stop: clearInterval."]]);`, solution: `<b id="t">0</b> <button id="go">Start</button> <button id="halt">Stop</button>
<script>
  let clock, n = 0;
  go.onclick = () => { clearInterval(clock); clock = setInterval(() => { t.textContent = ++n; }, 1000); };
  halt.onclick = () => clearInterval(clock);
</script>` } },
    { exercise: { task: { en: 'A complete page for a park: `lang`, charset, viewport, title `Silent Valley`, one `main` with the `h1` `Silent Valley` and a `nav` before it with the link `Rules` (`#rules`).', hi: 'Park ka poora page: `lang`, charset, viewport, title `Silent Valley`, `main` mein `h1` `Silent Valley`, usse pehle `nav` mein link `Rules` (`#rules`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Silent Valley\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cnav>\\u003ca href=\\"#rules\\">Rules\\u003c/a>\\u003c/nav>\\n  \\u003cmain>\\u003ch1>Silent Valley\\u003c/h1>\\u003c/main>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Silent Valley</title>
</head>
<body>
  <nav><a href="#rules">Rules</a></nav>
  <main><h1>Silent Valley</h1></main>
</body>
</html>` } },
  ],
};
