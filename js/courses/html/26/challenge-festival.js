export default {
  id: 'challenge-festival',
  title: { en: 'Challenge 5: music, festivals and design', hi: 'Challenge 5: music, tyohar aur design' },
  blocks: [
    { en: 'Creative tasks: posters, cards, lights and sound. Many of them you can send to friends afterwards.', hi: 'Creative tasks: poster, cards, roshni aur awaaz. Kai baad mein doston ko bhej sakte ho.' },
    { exercise: { task: { en: 'A concert poster heading: `h1` `Raga at dawn`, `#ffe9a8` on `#2a0a3d`, centred, 40 pixels of padding.', hi: 'Concert poster heading: `h1` `Raga at dawn`, `#2a0a3d` par `#ffe9a8`, beech, padding 40 pixel.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1 style=\\"color: #ffe9a8; background-color: #2a0a3d; text-align: center; padding: 40px\\">Raga at dawn\\u003c/h1>");', solution: '<h1 style="color: #ffe9a8; background-color: #2a0a3d; text-align: center; padding: 40px">Raga at dawn</h1>' } },
    { exercise: { task: { en: 'The line-up in order: `Sitar`, `Tabla`, `Vocal`; numbers in Hindi (`devanagari`) by style.', hi: 'Programme order mein: `Sitar`, `Tabla`, `Vocal`; numbers Hindi (`devanagari`) mein, style se.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col style=\\"list-style-type: devanagari\\">\\u003cli>Sitar\\u003c/li>\\u003cli>Tabla\\u003c/li>\\u003cli>Vocal\\u003c/li>\\u003c/ol>");', solution: '<ol style="list-style-type: devanagari"><li>Sitar</li><li>Tabla</li><li>Vocal</li></ol>' } },
    { exercise: { task: { en: 'A sky from `#1a2a6c` over `#b21f1f` to `#fdbb2d` from top to bottom on `.sky`, 200 pixels high.', hi: '`.sky` par upar se neeche aasmaan: `#1a2a6c`, `#b21f1f`, `#fdbb2d`, 200 pixel.' }, starter: `<style>

</style>
<div class="sky"></div>`, test: 'return same("\\u003cstyle>\\n  .sky { height: 200px; background: linear-gradient(#1a2a6c, #b21f1f, #fdbb2d); }\\n\\u003c/style>\\n\\u003cdiv class=\\"sky\\">\\u003c/div>");', solution: `<style>
  .sky { height: 200px; background: linear-gradient(#1a2a6c, #b21f1f, #fdbb2d); }
</style>
<div class="sky"></div>` } },
    { exercise: { task: { en: 'Gold letters: `h1` gets the gradient `90deg, #bf953f, #fcf6ba, #b38728`, cut to the text, letters transparent.', hi: 'Sunehre akshar: `h1` ko gradient `90deg, #bf953f, #fcf6ba, #b38728`, text mein kata, akshar transparent.' }, starter: `<style>

</style>
<h1>Shubh Vivah</h1>`, test: 'return same("\\u003cstyle>\\n  h1 { background: linear-gradient(90deg, #bf953f, #fcf6ba, #b38728); background-clip: text; color: transparent; }\\n\\u003c/style>\\n\\u003ch1>Shubh Vivah\\u003c/h1>");', solution: `<style>
  h1 { background: linear-gradient(90deg, #bf953f, #fcf6ba, #b38728); background-clip: text; color: transparent; }
</style>
<h1>Shubh Vivah</h1>` } },
    { exercise: { task: { en: 'A glowing lamp: `.d` has the `text-shadow` `0 0 30px orange` and 70 pixels.', hi: 'Chamakta diya: `.d` `text-shadow` `0 0 30px orange`, 70 pixel.' }, starter: `<style>

</style>
<div class="d">🪔</div>`, test: 'return same("\\u003cstyle>\\n  .d { text-shadow: 0 0 30px orange; font-size: 70px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"d\\">🪔\\u003c/div>");', solution: `<style>
  .d { text-shadow: 0 0 30px orange; font-size: 70px; }
</style>
<div class="d">🪔</div>` } },
    { exercise: { task: { en: 'It flickers: `.f` has the animation `flicker 0.4s infinite alternate`; `@keyframes flicker` goes `to` the opacity 0.6.', hi: 'Tim-timana: `.f` animation `flicker 0.4s infinite alternate`; `@keyframes flicker` `to` opacity 0.6.' }, starter: `<style>

</style>
<span class="f">🕯️</span>`, test: 'return same("\\u003cstyle>\\n  .f { animation: flicker 0.4s infinite alternate; }\\n  @keyframes flicker { to { opacity: 0.6; } }\\n\\u003c/style>\\n\\u003cspan class=\\"f\\">🕯️\\u003c/span>");', solution: `<style>
  .f { animation: flicker 0.4s infinite alternate; }
  @keyframes flicker { to { opacity: 0.6; } }
</style>
<span class="f">🕯️</span>` } },
    { exercise: { task: { en: 'A row of coloured lights: `.l i` is a circle of 16 pixels (`inline-block`), odd ones (`:nth-child(odd)`) `red`, even ones `gold`.', hi: 'Rangeen battiyan: `.l i` 16 pixel gola (`inline-block`), odd (`:nth-child(odd)`) `red`, even `gold`.' }, starter: `<style>

</style>
<p class="l"><i></i><i></i><i></i><i></i></p>`, test: 'return same("\\u003cstyle>\\n  .l i { display: inline-block; width: 16px; height: 16px; border-radius: 50%; }\\n  .l i:nth-child(odd) { background: red; }\\n  .l i:nth-child(even) { background: gold; }\\n\\u003c/style>\\n\\u003cp class=\\"l\\">\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003c/p>");', solution: `<style>
  .l i { display: inline-block; width: 16px; height: 16px; border-radius: 50%; }
  .l i:nth-child(odd) { background: red; }
  .l i:nth-child(even) { background: gold; }
</style>
<p class="l"><i></i><i></i><i></i><i></i></p>` } },
    { exercise: { task: { en: 'A rangoli in SVG: 1 circle (50, 50) radius 12 `gold`, and around it four of radius 10 in `crimson` at (50, 25), (75, 50), (50, 75), (25, 50). `0 0 100 100`, width 160.', hi: 'SVG rangoli: circle (50, 50) radius 12 `gold`, aas-paas radius 10 ke chaar `crimson`: (50, 25), (75, 50), (50, 75), (25, 50). `0 0 100 100`, width 160.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"160\\"]","circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"12\\"][fill=\\"gold\\"]","circle[r=\\"10\\"][fill=\\"crimson\\"]*4",["js:['50,25', '75,50', '50,75', '25,50'].every((p) => doc.querySelector('circle[cx=\\"' + p.split(',')[0] + '\\"][cy=\\"' + p.split(',')[1] + '\\"][r=\\"10\\"]'))","Check the four places around the middle.","Beech ke aas-paas ki chaar jagah check karo."]]);`, solution: `<svg viewBox="0 0 100 100" width="160">
  <circle cx="50" cy="50" r="12" fill="gold" />
  <circle cx="50" cy="25" r="10" fill="crimson" />
  <circle cx="75" cy="50" r="10" fill="crimson" />
  <circle cx="50" cy="75" r="10" fill="crimson" />
  <circle cx="25" cy="50" r="10" fill="crimson" />
</svg>` } },
    { exercise: { task: { en: 'Petals by turning: in the group, eight ellipses would be a lot of typing. Let the script write 8 `<ellipse cx="50" cy="25" rx="8" ry="20">` into `g`, each turned by 45 degrees more (`rotate(0 50 50)`, `rotate(45 50 50)` …).', hi: 'Ghuma kar pankhudiyan: script `g` mein 8 `<ellipse cx="50" cy="25" rx="8" ry="20">` likhe, har ek 45 degree aur ghuma (`rotate(0 50 50)`, `rotate(45 50 50)` …).' }, starter: '<svg viewBox="0 0 100 100" width="200"><g id="g" fill="orchid"></g></svg>', test: `return ck([["js:$$('#g ellipse').length === 8 && $$('#g ellipse').every((e, i) => new RegExp('rotate\\\\\\\\(\\\\\\\\s*' + i * 45 + '[ ,]+50[ ,]+50\\\\\\\\s*\\\\\\\\)').test(e.getAttribute('transform') || ''))","Eight ellipses: rotate(0 50 50) to rotate(315 50 50).","Aath ellipse: rotate(0 50 50) se rotate(315 50 50)."]]);`, solution: `<svg viewBox="0 0 100 100" width="200"><g id="g" fill="orchid"></g></svg>
<script>
  let html = '';
  for (let i = 0; i < 8; i++) html += \`<ellipse cx="50" cy="25" rx="8" ry="20" transform="rotate(\${i * 45} 50 50)" />\`;
  g.innerHTML = html;
</script>` } },
    { exercise: { task: { en: 'An invitation text: `Dear friends,` / `we get married!` in one paragraph with a new line, the second part stressed.', hi: 'Invitation text: `Dear friends,` / `we get married!` ek paragraph, nayi line, doosra hissa zor se.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Dear friends,\\u003cbr>\\u003cem>we get married!\\u003c/em>\\u003c/p>");', solution: '<p>Dear friends,<br><em>we get married!</em></p>' } },
    { exercise: { task: { en: 'Date, time and place as pairs: `When` / `3 May, 7 pm` (machine form of 2027), `Where` / `Taj Hall, Agra`.', hi: 'Kab aur kahan jodi mein: `When` / `3 May, 7 pm` (2027 ka machine roop), `Where` / `Taj Hall, Agra`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdl>\\u003cdt>When\\u003c/dt>\\u003cdd>\\u003ctime datetime=\\"2027-05-03T19:00\\">3 May, 7 pm\\u003c/time>\\u003c/dd>\\u003cdt>Where\\u003c/dt>\\u003cdd>Taj Hall, Agra\\u003c/dd>\\u003c/dl>");', solution: '<dl><dt>When</dt><dd><time datetime="2027-05-03T19:00">3 May, 7 pm</time></dd><dt>Where</dt><dd>Taj Hall, Agra</dd></dl>' } },
    { exercise: { task: { en: 'The answer to an invitation: exactly one of ` I will come` (`yes`) and ` Sorry, no` (`no`), name `rsvp`, needed (on the first).', hi: 'Invitation ka jawab: ` I will come` (`yes`) ya ` Sorry, no` (`no`), name `rsvp`, zaroori (pehle par).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"rsvp\\" value=\\"yes\\" required> I will come\\u003c/label>\\n\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"rsvp\\" value=\\"no\\"> Sorry, no\\u003c/label>");', solution: `<label><input type="radio" name="rsvp" value="yes" required> I will come</label>
<label><input type="radio" name="rsvp" value="no"> Sorry, no</label>` } },
    { exercise: { task: { en: '`Add to WhatsApp`: link `Invite friends` with the encoded text `Party on Sunday!` (`https://wa.me/?text=`).', hi: 'WhatsApp: link `Invite friends`, encoded text `Party on Sunday!` (`https://wa.me/?text=`).' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["a=Invite friends",["js:(() => { const h = doc.querySelector('a').getAttribute('href'); return h.startsWith('https://wa.me/?text=') && !/\\\\s/.test(h) && decodeURIComponent(h.slice(20).replace(/\\\\+/g, ' ')) === 'Party on Sunday!'; })()","Encode the spaces as %20.","Space ko %20 likho."]]);`, solution: '<a href="https://wa.me/?text=Party%20on%20Sunday!">Invite friends</a>' } },
    { exercise: { task: { en: 'The song of the evening: `media/tune.mp3` in a loop with controls, in a `figure` with the caption `Our song`.', hi: 'Shaam ka gaana: `media/tune.mp3` loop aur controls, `figure` mein caption `Our song`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfigure>\\u003caudio src=\\"media/tune.mp3\\" controls loop>\\u003c/audio>\\u003cfigcaption>Our song\\u003c/figcaption>\\u003c/figure>");', solution: '<figure><audio src="media/tune.mp3" controls loop></audio><figcaption>Our song</figcaption></figure>' } },
    { exercise: { task: { en: 'A record cover: `.cover` square by `aspect-ratio: 1`, 240 pixels wide, `photos/guitar.jpg` as background (centre, cover), corners 12 pixels.', hi: 'Album cover: `.cover` `aspect-ratio: 1` se square, 240 pixel, background `photos/guitar.jpg` (centre, cover), kone 12 pixel.' }, starter: `<style>

</style>
<div class="cover"></div>`, test: 'return same("\\u003cstyle>\\n  .cover { width: 240px; aspect-ratio: 1; background: url(photos/guitar.jpg) center / cover; border-radius: 12px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"cover\\">\\u003c/div>");', solution: `<style>
  .cover { width: 240px; aspect-ratio: 1; background: url(photos/guitar.jpg) center / cover; border-radius: 12px; }
</style>
<div class="cover"></div>` } },
    { exercise: { task: { en: 'The record turns when the mouse is on it: `.disc:hover` gets `animation: turn 4s linear infinite`, `@keyframes turn` `to` `rotate(1turn)`.', hi: 'Mouse aane par record ghume: `.disc:hover` `animation: turn 4s linear infinite`, `@keyframes turn` `to` `rotate(1turn)`.' }, starter: `<style>
  .disc { width: 120px; height: 120px; border-radius: 50%; background: repeating-radial-gradient(#111 0 3px, #333 3px 5px); }

</style>
<div class="disc"></div>`, test: 'return same("\\u003cstyle>\\n  .disc { width: 120px; height: 120px; border-radius: 50%; background: repeating-radial-gradient(#111 0 3px, #333 3px 5px); }\\n  .disc:hover { animation: turn 4s linear infinite; }\\n  @keyframes turn { to { transform: rotate(1turn); } }\\n\\u003c/style>\\n\\u003cdiv class=\\"disc\\">\\u003c/div>");', solution: `<style>
  .disc { width: 120px; height: 120px; border-radius: 50%; background: repeating-radial-gradient(#111 0 3px, #333 3px 5px); }
  .disc:hover { animation: turn 4s linear infinite; }
  @keyframes turn { to { transform: rotate(1turn); } }
</style>
<div class="disc"></div>` } },
    { exercise: { task: { en: 'A polaroid: `.p` `inline-block`, `white`, padding `10px 10px 40px`, shadow `0 4px 14px rgb(0 0 0 / 30%)`, turned by -4 degrees.', hi: 'Polaroid: `.p` `inline-block`, `white`, padding `10px 10px 40px`, shadow `0 4px 14px rgb(0 0 0 / 30%)`, -4 degree ghuma.' }, starter: `<style>

</style>
<div class="p"><img src="photos/beans.jpg" alt="Coffee beans" width="200"></div>`, test: 'return same("\\u003cstyle>\\n  .p { display: inline-block; background: white; padding: 10px 10px 40px; box-shadow: 0 4px 14px rgb(0 0 0 / 30%); transform: rotate(-4deg); }\\n\\u003c/style>\\n\\u003cdiv class=\\"p\\">\\u003cimg src=\\"photos/beans.jpg\\" alt=\\"Coffee beans\\" width=\\"200\\">\\u003c/div>");', solution: `<style>
  .p { display: inline-block; background: white; padding: 10px 10px 40px; box-shadow: 0 4px 14px rgb(0 0 0 / 30%); transform: rotate(-4deg); }
</style>
<div class="p"><img src="photos/beans.jpg" alt="Coffee beans" width="200"></div>` } },
    { exercise: { task: { en: 'Two photos in one: hover shows the second. `.top` lies on `.two` (`position: absolute; inset: 0`), fades in 0.5 seconds (`transition: opacity 0.5s`), and `.two:hover .top` has the opacity 0. `.two` is relative.', hi: 'Do photo ek mein: hover par doosri. `.top` `.two` ke upar (`position: absolute; inset: 0`), 0.5 second mein halki (`transition: opacity 0.5s`), `.two:hover .top` opacity 0. `.two` relative.' }, starter: `<style>
  .two, .two img { width: 240px; height: 160px; object-fit: cover; }

</style>
<div class="two"><img src="photos/sea.jpg" alt="Sea"><img class="top" src="photos/city.jpg" alt="City"></div>`, test: 'return same("\\u003cstyle>\\n  .two, .two img { width: 240px; height: 160px; object-fit: cover; }\\n  .two { position: relative; }\\n  .top { position: absolute; inset: 0; transition: opacity 0.5s; }\\n  .two:hover .top { opacity: 0; }\\n\\u003c/style>\\n\\u003cdiv class=\\"two\\">\\u003cimg src=\\"photos/sea.jpg\\" alt=\\"Sea\\">\\u003cimg class=\\"top\\" src=\\"photos/city.jpg\\" alt=\\"City\\">\\u003c/div>");', solution: `<style>
  .two, .two img { width: 240px; height: 160px; object-fit: cover; }
  .two { position: relative; }
  .top { position: absolute; inset: 0; transition: opacity 0.5s; }
  .two:hover .top { opacity: 0; }
</style>
<div class="two"><img src="photos/sea.jpg" alt="Sea"><img class="top" src="photos/city.jpg" alt="City"></div>` } },
    { exercise: { task: { en: 'An outline text: `.o` transparent letters with `-webkit-text-stroke: 2px crimson`, 60 pixels.', hi: 'Outline text: `.o` transparent akshar, `-webkit-text-stroke: 2px crimson`, 60 pixel.' }, starter: `<style>

</style>
<h2 class="o">DHOL</h2>`, test: 'return same("\\u003cstyle>\\n  .o { color: transparent; -webkit-text-stroke: 2px crimson; font-size: 60px; }\\n\\u003c/style>\\n\\u003ch2 class=\\"o\\">DHOL\\u003c/h2>");', solution: `<style>
  .o { color: transparent; -webkit-text-stroke: 2px crimson; font-size: 60px; }
</style>
<h2 class="o">DHOL</h2>` } },
    { exercise: { task: { en: 'Neon: `.n` `#fff` with the shadows `0 0 6px #fff, 0 0 20px #ff00de, 0 0 40px #ff00de` on the page colour `#0a0014`.', hi: 'Neon: `.n` `#fff`, shadow `0 0 6px #fff, 0 0 20px #ff00de, 0 0 40px #ff00de`, page rang `#0a0014`.' }, starter: `<style>

</style>
<h2 class="n">OPEN LATE</h2>`, test: 'return same("\\u003cstyle>\\n  body { background: #0a0014; }\\n  .n { color: #fff; text-shadow: 0 0 6px #fff, 0 0 20px #ff00de, 0 0 40px #ff00de; }\\n\\u003c/style>\\n\\u003ch2 class=\\"n\\">OPEN LATE\\u003c/h2>");', solution: `<style>
  body { background: #0a0014; }
  .n { color: #fff; text-shadow: 0 0 6px #fff, 0 0 20px #ff00de, 0 0 40px #ff00de; }
</style>
<h2 class="n">OPEN LATE</h2>` } },
    { exercise: { task: { en: 'A curtain that opens on hover: `.c` is `darkred`, 200 pixels wide, `transition: width 1s`; on hover 20 pixels.', hi: 'Hover par khulne wala parda: `.c` `darkred`, 200 pixel, `transition: width 1s`; hover par 20 pixel.' }, starter: `<style>
  .c { height: 120px; }
</style>
<div class="c"></div>`, test: 'return same("\\u003cstyle>\\n  .c { height: 120px; background: darkred; width: 200px; transition: width 1s; }\\n  .c:hover { width: 20px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"c\\">\\u003c/div>");', solution: `<style>
  .c { height: 120px; background: darkred; width: 200px; transition: width 1s; }
  .c:hover { width: 20px; }
</style>
<div class="c"></div>` } },
    { exercise: { task: { en: 'Days until Diwali (29 October 2027) from 1 October 2027: `d` shows the number, by script.', hi: '1 October 2027 se Diwali (29 October 2027) tak din: `d` mein number, script se.' }, starter: '<b id="d"></b> days', test: `return ck([["js:$('#d').textContent.trim() === '28'","From 1 to 29 October are 28 days.","1 se 29 October 28 din."],["src:/Date/","Calculate with new Date(…).","new Date(…) se hisaab karo."]]);`, solution: `<b id="d"></b> days
<script>
  d.textContent = Math.round((new Date('2027-10-29') - new Date('2027-10-01')) / 86400000);
</script>` } },
    { exercise: { task: { en: 'A surprise: the click on `gift` changes its text from `🎁` to `🎉`.', hi: 'Surprise: `gift` par click text `🎁` se `🎉` kare.' }, starter: '<button id="gift" style="font-size: 60px" aria-label="Open the gift">🎁</button>', test: `return ck([["js:$('#gift').textContent === '🎁'","Before the click it is a gift.","Click se pehle gift."],["js:($('#gift').click(), $('#gift').textContent.trim() === '🎉')","After the click: 🎉","Click ke baad: 🎉"]]);`, solution: `<button id="gift" style="font-size: 60px" aria-label="Open the gift">🎁</button>
<script>
  gift.onclick = () => { gift.textContent = '🎉'; };
</script>` } },
    { exercise: { task: { en: 'Snow by script: 30 `span` with the text `❄` in `box`, each with a random `left` from 0% to 100% (`position: absolute`).', hi: 'Script se barf: `box` mein text `❄` ke 30 `span`, har ek ka random `left` 0% se 100% (`position: absolute`).' }, starter: '<div id="box" style="position: relative; height: 200px; background: midnightblue; color: white"></div>', test: `return ck([["js:$$('#box span').length === 30 && $$('#box span').every((s) => s.textContent.trim() === '❄' && getComputedStyle(s).position === 'absolute' && /%$/.test(s.style.left))","30 spans with ❄, absolute, left in percent.","❄ ke 30 span, absolute, left percent mein."],["js:new Set($$('#box span').map((s) => s.style.left)).size > 20","The places should be random.","Jagah random ho."]]);`, solution: `<div id="box" style="position: relative; height: 200px; background: midnightblue; color: white"></div>
<script>
  for (let i = 0; i < 30; i++) {
    const s = document.createElement('span');
    s.textContent = '❄';
    s.style.position = 'absolute';
    s.style.left = Math.random() * 100 + '%';
    box.append(s);
  }
</script>` } },
    { exercise: { task: { en: 'A place card for the table: 90mm × 50mm, name centred by grid, 24pt `Georgia, serif`, border `0.5mm solid #b08d57`. Class `pc`.', hi: 'Table ka naam card: 90mm × 50mm, naam grid se beech, 24pt `Georgia, serif`, border `0.5mm solid #b08d57`. Class `pc`.' }, starter: `<style>

</style>
<div class="pc">Aunt Rekha</div>`, test: 'return same("\\u003cstyle>\\n  .pc { width: 90mm; height: 50mm; display: grid; place-items: center; font-family: Georgia, serif; font-size: 24pt; border: 0.5mm solid #b08d57; }\\n\\u003c/style>\\n\\u003cdiv class=\\"pc\\">Aunt Rekha\\u003c/div>");', solution: `<style>
  .pc { width: 90mm; height: 50mm; display: grid; place-items: center; font-family: Georgia, serif; font-size: 24pt; border: 0.5mm solid #b08d57; }
</style>
<div class="pc">Aunt Rekha</div>` } },
    { exercise: { task: { en: 'Place cards for all guests: one `div.pc` for each name of `guests`, in `all`.', hi: 'Saare guests ke cards: `guests` ke har naam ka `div.pc`, `all` mein.' }, starter: `<div id="all"></div>
<script>
  const guests = ['Rekha', 'Imran', 'Lucy', 'Harpreet'];

</script>`, test: `return ck([["js:$$('#all .pc').map((e) => e.textContent.trim()).join() === 'Rekha,Imran,Lucy,Harpreet'","Four cards in this order.","Is order mein chaar cards."]]);`, solution: `<div id="all"></div>
<script>
  const guests = ['Rekha', 'Imran', 'Lucy', 'Harpreet'];
  all.innerHTML = guests.map((g) => \`<div class="pc">\${g}</div>\`).join('');
</script>` } },
    { exercise: { task: { en: 'A palette as a list of colours: three `li` with the backgrounds `#7a1f3a`, `#f7e3b5`, `#d9b46a` and the code as text (style on each).', hi: 'Rangon ki palette: teen `li`, background `#7a1f3a`, `#f7e3b5`, `#d9b46a`, text mein code (har ek par style).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\n  \\u003cli style=\\"background-color: #7a1f3a\\">#7a1f3a\\u003c/li>\\n  \\u003cli style=\\"background-color: #f7e3b5\\">#f7e3b5\\u003c/li>\\n  \\u003cli style=\\"background-color: #d9b46a\\">#d9b46a\\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li style="background-color: #7a1f3a">#7a1f3a</li>
  <li style="background-color: #f7e3b5">#f7e3b5</li>
  <li style="background-color: #d9b46a">#d9b46a</li>
</ul>` } },
    { exercise: { task: { en: 'A page border like an invitation: `.inv` has the border `1px solid gold`, `outline: 1px solid gold` with `outline-offset: 8px`, 30 pixels of padding and 20 of margin.', hi: 'Invitation jaisa kinaara: `.inv` border `1px solid gold`, `outline: 1px solid gold`, `outline-offset: 8px`, padding 30, margin 20 pixel.' }, starter: `<style>

</style>
<div class="inv">Save the date</div>`, test: 'return same("\\u003cstyle>\\n  .inv { border: 1px solid gold; outline: 1px solid gold; outline-offset: 8px; padding: 30px; margin: 20px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"inv\\">Save the date\\u003c/div>");', solution: `<style>
  .inv { border: 1px solid gold; outline: 1px solid gold; outline-offset: 8px; padding: 30px; margin: 20px; }
</style>
<div class="inv">Save the date</div>` } },
    { exercise: { task: { en: 'A calm version for sensitive people: with `prefers-reduced-motion: reduce` nothing is animated: `*` gets `animation: none`.', hi: 'Shaant roop: `prefers-reduced-motion: reduce` par kuch na hile: `*` ko `animation: none`.' }, starter: `<style>
  .s { animation: spin 3s linear infinite; display: inline-block; }
  @keyframes spin { to { transform: rotate(360deg); } }
</style>
<span class="s">🎡</span>`, test: 'return same("\\u003cstyle>\\n  .s { animation: spin 3s linear infinite; display: inline-block; }\\n  @keyframes spin { to { transform: rotate(360deg); } }\\n  @media (prefers-reduced-motion: reduce) {\\n    * { animation: none; }\\n  }\\n\\u003c/style>\\n\\u003cspan class=\\"s\\">🎡\\u003c/span>");', solution: `<style>
  .s { animation: spin 3s linear infinite; display: inline-block; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) {
    * { animation: none; }
  }
</style>
<span class="s">🎡</span>` } },
  ],
};
