export default {
  id: 'web-heroes',
  title: { en: 'Ten first screens that impress', hi: 'Das pehli screens jo dil jeet lein' },
  blocks: [
    { en: `The first screen (the **hero**) decides in three seconds whether somebody stays. These ten kinds appear on almost every good site. Learn them once, and you can start any website:

| Kind | Fits |
|---|---|
| Photo over the whole screen | hotels, travel, food |
| Split: text left, picture right | shops, doctors, apps |
| Huge letters, nothing else | studios, artists |
| Letters filled with a photo or film | fashion, music |
| Aurora: slowly moving colours | software, AI |
| Spotlight that follows the mouse | games, technology |
| Bento: a wall of tiles | apps, portfolios |
| Product on a stage | one single product |
| Newspaper | magazines, blogs |
| A question with a field | search, delivery, booking |

One rule for all: one headline, one sentence, one button. Everything else comes below.`, hi: `Pehli screen (**hero**) teen second mein tay karti hai ki koi rukega ya nahi. Ye das prakaar lagbhag har achhi site par milte hain. Ek baar seekh lo, phir koi bhi website shuru kar sakte ho:

| Prakaar | Kahan |
|---|---|
| Poori screen par photo | hotel, travel, khaana |
| Split: left text, right picture | shop, doctor, app |
| Bahut bade akshar, aur kuch nahi | studio, artist |
| Photo ya film se bhare akshar | fashion, music |
| Aurora: dheere chalte rang | software, AI |
| Mouse ke peeche spotlight | games, technology |
| Bento: tiles ki deewar | app, portfolio |
| Stage par product | ek hi product |
| Akhbaar | magazine, blog |
| Field wala sawaal | search, delivery, booking |

Sabke liye ek niyam: ek headline, ek vaakya, ek button. Baaki sab neeche.` },
    { title: { en: 'Aurora: colours that breathe', hi: 'Aurora: saans lete rang' }, code: `<style>
  body { margin: 0; }
  .hero { position: relative; min-height: 460px; display: grid; place-content: center; text-align: center; overflow: hidden; background: #0a0718; color: white; font-family: system-ui, sans-serif; }
  .hero::before { content: ""; position: absolute; inset: -30%; background: radial-gradient(circle at 30% 40%, #7b2ff7, transparent 40%), radial-gradient(circle at 70% 60%, #00c2ff, transparent 40%), radial-gradient(circle at 50% 80%, #ff3d81, transparent 35%); filter: blur(50px); animation: drift 14s ease-in-out infinite alternate; }
  .hero > * { position: relative; }
  h1 { font-size: clamp(36px, 9vw, 84px); line-height: 1; margin: 0 16px; }
  @keyframes drift { to { transform: rotate(40deg) scale(1.2); } }
</style>
<div class="hero">
  <h1>Your notes, finally in order</h1>
  <p>Write it down. We find it again.</p>
</div>` },
    { how: { en: `1. \`::before\` is an extra layer behind the text. \`inset: -30%\` makes it bigger than the box, so no edge is seen when it turns.
2. Three radial gradients are three lamps: violet, blue and pink. Each fades into \`transparent\`.
3. \`blur(50px)\` melts them together, \`drift\` turns the layer slowly there and back (\`alternate\`).
4. \`.hero > *\` gets \`position: relative\`, so that the text stays above the layer.`, hi: `1. \`::before\` text ke peeche ek extra parat hai. \`inset: -30%\` use box se bada banata hai, taaki ghumte waqt kinaara na dikhe.
2. Teen radial gradient teen lamp hain: violet, blue, pink. Har ek \`transparent\` mein ghul jaata hai.
3. \`blur(50px)\` unhe mila deta hai, \`drift\` parat ko dheere aage-peeche ghumata hai (\`alternate\`).
4. \`.hero > *\` ko \`position: relative\`, taaki text parat ke upar rahe.` } },
    { title: { en: 'A spotlight under the mouse', hi: 'Mouse ke neeche spotlight' }, code: `<style>
  body { margin: 0; }
  .dark { --x: 50%; --y: 50%; min-height: 420px; display: grid; place-content: center; text-align: center; color: #e8e6ff; font-family: system-ui, sans-serif; background: radial-gradient(260px circle at var(--x) var(--y), rgb(120 110 255 / 55%), transparent), repeating-linear-gradient(0deg, #1c1b2b 0 1px, transparent 1px 40px), repeating-linear-gradient(90deg, #1c1b2b 0 1px, #0c0b14 1px 40px); }
  h1 { font-size: clamp(34px, 8vw, 72px); margin: 0; }
</style>
<div class="dark"><h1>Build at night</h1><p>Move your finger or the mouse</p></div>
<script>
  const hero = document.querySelector('.dark');
  hero.onpointermove = (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--x', e.clientX - r.left + 'px');
    hero.style.setProperty('--y', e.clientY - r.top + 'px');
  };
</script>` },
    { how: { en: `1. The background has three layers: the light on top, below it horizontal and vertical lines that make a grid.
2. The place of the light stands in two variables, \`--x\` and \`--y\`.
3. The script writes the place of the finger into these variables. CSS does the rest.`, hi: `1. Background ki teen parat hain: upar roshni, neeche aadi aur khadi lines jo jaali banati hain.
2. Roshni ki jagah do variables mein hai, \`--x\` aur \`--y\`.
3. Script ungli ki jagah in variables mein likhta hai. Baaki CSS karta hai.` } },
    { exercise: { task: { en: '**Split.** `.split` is a grid with columns that fit by themselves (at least 260 pixels), `align-items: center`, gap 32 pixels. In it a `div` with the `h1` `Fresh by seven` and the paragraph `Bread at your door before school.`, then the image `photos/croissant.jpg` (`Warm croissant`), 100% wide, corners 24 pixels.', hi: '**Split.** `.split` grid, columns khud fit (kam se kam 260 pixel), `align-items: center`, gap 32 pixel. Andar `div` (`h1` `Fresh by seven`, paragraph `Bread at your door before school.`), phir image `photos/croissant.jpg` (`Warm croissant`), 100% chaudi, kone 24 pixel.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .split { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); align-items: center; gap: 32px; }\\n  .split img { width: 100%; border-radius: 24px; }\\n\\u003c/style>\\n\\u003cheader class=\\"split\\">\\n  \\u003cdiv>\\n    \\u003ch1>Fresh by seven\\u003c/h1>\\n    \\u003cp>Bread at your door before school.\\u003c/p>\\n  \\u003c/div>\\n  \\u003cimg src=\\"photos/croissant.jpg\\" alt=\\"Warm croissant\\">\\n\\u003c/header>");', solution: `<style>
  .split { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); align-items: center; gap: 32px; }
  .split img { width: 100%; border-radius: 24px; }
</style>
<header class="split">
  <div>
    <h1>Fresh by seven</h1>
    <p>Bread at your door before school.</p>
  </div>
  <img src="photos/croissant.jpg" alt="Warm croissant">
</header>`, hint: { en: '`.split` stands on a `header`.', hi: '`.split` ek `header` par hai.' } } },
    { exercise: { task: { en: '**Huge letters.** Only an `h1` `Less.`: size `38vw`, weight 900, line height 0.8, letter spacing `-0.06em`, no margin, on a `body` with the background `#ff4b1f`, the text `#1a0500` and no margin.', hi: '**Bade akshar.** Sirf `h1` `Less.`: size `38vw`, weight 900, line height 0.8, letter spacing `-0.06em`, margin 0; `body` background `#ff4b1f`, text `#1a0500`, margin 0.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  body { margin: 0; background: #ff4b1f; color: #1a0500; }\\n  h1 { font-size: 38vw; font-weight: 900; line-height: 0.8; letter-spacing: -0.06em; margin: 0; }\\n\\u003c/style>\\n\\u003ch1>Less.\\u003c/h1>");', solution: `<style>
  body { margin: 0; background: #ff4b1f; color: #1a0500; }
  h1 { font-size: 38vw; font-weight: 900; line-height: 0.8; letter-spacing: -0.06em; margin: 0; }
</style>
<h1>Less.</h1>` } },
    { exercise: { task: { en: '**Film in letters.** A `div` with the class `film` holds the video `media/walk.mp4` (starts by itself, muted, loops, `playsinline`) and the `h1` `WALK`. The `h1` lies over it (`position: absolute; inset: 0`), is white, black behind it is not needed: give it the background `black` and `mix-blend-mode: multiply`. `.film` is `position: relative`.', hi: '**Film akshar mein.** Class `film` ke `div` mein video `media/walk.mp4` (khud shuru, muted, loop, `playsinline`) aur `h1` `WALK`. `h1` uske upar (`position: absolute; inset: 0`), rang `white`, background `black`, `mix-blend-mode: multiply`. `.film` `position: relative`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .film { position: relative; }\\n  h1 { position: absolute; inset: 0; color: white; background: black; mix-blend-mode: multiply; }\\n\\u003c/style>\\n\\u003cdiv class=\\"film\\">\\n  \\u003cvideo src=\\"media/walk.mp4\\" autoplay muted loop playsinline>\\u003c/video>\\n  \\u003ch1>WALK\\u003c/h1>\\n\\u003c/div>");', solution: `<style>
  .film { position: relative; }
  h1 { position: absolute; inset: 0; color: white; background: black; mix-blend-mode: multiply; }
</style>
<div class="film">
  <video src="media/walk.mp4" autoplay muted loop playsinline></video>
  <h1>WALK</h1>
</div>`, hint: { en: 'With `multiply` white lets the film through and black stays black.', hi: '`multiply` mein white film ko aane deta hai aur black kaala rehta hai.' } } },
    { exercise: { task: { en: '**Bento.** `.bento` is a grid of four equal columns, rows at least 140 pixels (`grid-auto-rows: minmax(140px, auto)`), gap 12. In it four `div`: the first has the class `big` and takes two columns and two rows, the last has the class `wide` and takes two columns. All `div` in it have corners of 24 pixels and the background `#eceaf6`. Texts: `Plan`, `Share`, `Track`, `Celebrate`.', hi: '**Bento.** `.bento` chaar barabar columns ka grid, rows kam se kam 140 pixel (`grid-auto-rows: minmax(140px, auto)`), gap 12. Andar chaar `div`: pehle par class `big`, do columns aur do rows; aakhri par class `wide`, do columns. Andar ke saare `div` ke kone 24 pixel, background `#eceaf6`. Text: `Plan`, `Share`, `Track`, `Celebrate`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .bento { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: minmax(140px, auto); gap: 12px; }\\n  .bento div { border-radius: 24px; background: #eceaf6; }\\n  .big { grid-column: span 2; grid-row: span 2; }\\n  .wide { grid-column: span 2; }\\n\\u003c/style>\\n\\u003csection class=\\"bento\\">\\n  \\u003cdiv class=\\"big\\">Plan\\u003c/div>\\n  \\u003cdiv>Share\\u003c/div>\\n  \\u003cdiv>Track\\u003c/div>\\n  \\u003cdiv class=\\"wide\\">Celebrate\\u003c/div>\\n\\u003c/section>");', solution: `<style>
  .bento { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: minmax(140px, auto); gap: 12px; }
  .bento div { border-radius: 24px; background: #eceaf6; }
  .big { grid-column: span 2; grid-row: span 2; }
  .wide { grid-column: span 2; }
</style>
<section class="bento">
  <div class="big">Plan</div>
  <div>Share</div>
  <div>Track</div>
  <div class="wide">Celebrate</div>
</section>`, hint: { en: 'The box is a `section`.', hi: 'Box ek `section` hai.' } } },
    { exercise: { task: { en: '**Stage.** The product stands in light: `.stage` has the background `radial-gradient(circle at 50% 40%, #ffffff, #cfc6bd 70%)`, is a grid with `place-items: center` and 420 pixels high. The image `photos/cup.jpg` (`Clay cup`) is 260 pixels wide, a circle, with the shadow `0 40px 60px -20px rgb(0 0 0 / 45%)`.', hi: '**Stage.** Product roshni mein: `.stage` background `radial-gradient(circle at 50% 40%, #ffffff, #cfc6bd 70%)`, grid, `place-items: center`, 420 pixel lamba. Image `photos/cup.jpg` (`Clay cup`) 260 pixel chaudi, gol, shadow `0 40px 60px -20px rgb(0 0 0 / 45%)`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .stage { display: grid; place-items: center; height: 420px; background: radial-gradient(circle at 50% 40%, #ffffff, #cfc6bd 70%); }\\n  .stage img { width: 260px; border-radius: 50%; box-shadow: 0 40px 60px -20px rgb(0 0 0 / 45%); }\\n\\u003c/style>\\n\\u003cdiv class=\\"stage\\">\\u003cimg src=\\"photos/cup.jpg\\" alt=\\"Clay cup\\">\\u003c/div>");', solution: `<style>
  .stage { display: grid; place-items: center; height: 420px; background: radial-gradient(circle at 50% 40%, #ffffff, #cfc6bd 70%); }
  .stage img { width: 260px; border-radius: 50%; box-shadow: 0 40px 60px -20px rgb(0 0 0 / 45%); }
</style>
<div class="stage"><img src="photos/cup.jpg" alt="Clay cup"></div>` } },
    { exercise: { task: { en: '**Newspaper.** The text of `article` runs in columns of about 220 pixels (`columns: 220px`), with a gap of 28 and a line between them (`column-rule: 1px solid #999`). The `h1` `Rain at last` runs over all columns, is centred, 60 pixels big in `Georgia, serif`. Then the paragraph `The first drops fell at four, and the whole street came out to look.`', hi: '**Akhbaar.** `article` ka text lagbhag 220 pixel ke columns mein (`columns: 220px`), gap 28, beech line (`column-rule: 1px solid #999`). `h1` `Rain at last` saare columns par, beech, 60 pixel, `Georgia, serif`. Phir paragraph `The first drops fell at four, and the whole street came out to look.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  article { columns: 220px; column-gap: 28px; column-rule: 1px solid #999; }\\n  h1 { column-span: all; text-align: center; font: 60px Georgia, serif; }\\n\\u003c/style>\\n\\u003carticle>\\n  \\u003ch1>Rain at last\\u003c/h1>\\n  \\u003cp>The first drops fell at four, and the whole street came out to look.\\u003c/p>\\n\\u003c/article>");', solution: `<style>
  article { columns: 220px; column-gap: 28px; column-rule: 1px solid #999; }
  h1 { column-span: all; text-align: center; font: 60px Georgia, serif; }
</style>
<article>
  <h1>Rain at last</h1>
  <p>The first drops fell at four, and the whole street came out to look.</p>
</article>` } },
    { exercise: { task: { en: '**Question.** A `form` (to `/search`) with the `h1` `Where are you hungry?`, a search field `area` with the placeholder `Area or pin code` and the same `aria-label`, and the button `Find food`. The `form` is a flex box that wraps; the `h1` takes a whole line (`flex: 1 0 100%`), the field grows (`flex: 1`).', hi: '**Sawaal.** `/search` wala `form`: `h1` `Where are you hungry?`, search field `area`, placeholder `Area or pin code` aur wahi `aria-label`, button `Find food`. `form` wrap hone wala flex box; `h1` poori line le (`flex: 1 0 100%`), field badhe (`flex: 1`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  form { display: flex; flex-wrap: wrap; }\\n  h1 { flex: 1 0 100%; }\\n  input { flex: 1; }\\n\\u003c/style>\\n\\u003cform action=\\"/search\\">\\n  \\u003ch1>Where are you hungry?\\u003c/h1>\\n  \\u003cinput type=\\"search\\" name=\\"area\\" placeholder=\\"Area or pin code\\" aria-label=\\"Area or pin code\\">\\n  \\u003cbutton>Find food\\u003c/button>\\n\\u003c/form>");', solution: `<style>
  form { display: flex; flex-wrap: wrap; }
  h1 { flex: 1 0 100%; }
  input { flex: 1; }
</style>
<form action="/search">
  <h1>Where are you hungry?</h1>
  <input type="search" name="area" placeholder="Area or pin code" aria-label="Area or pin code">
  <button>Find food</button>
</form>` } },
    { exercise: { task: { en: '**Letters one by one.** Split the text of the `h1` into letters: every letter becomes a `span` with `style="--i: 0"`, `--i: 1` and so on. (The CSS already lets them fall in, one after the other.)', hi: '**Akshar ek-ek karke.** `h1` ka text aksharon mein toto: har akshar `span` bane, `style="--i: 0"`, `--i: 1` waise hi aage. (CSS unhe pehle se ek-ek karke girata hai.)' }, starter: `<style>
  h1 span { display: inline-block; animation: fall 0.6s both; animation-delay: calc(var(--i) * 60ms); }
  @keyframes fall { from { opacity: 0; transform: translateY(-40px) rotate(-10deg); } }
</style>
<h1 id="t">Monsoon</h1>
<script>

</script>`, test: `return ck([["js:$$('#t span').length === 7 && $('#t').textContent.trim() === 'Monsoon'","There should be 7 spans that together say Monsoon.","7 span hone chahiye jo milkar Monsoon banayein."],["js:$$('#t span').every((s, i) => Number(s.style.getPropertyValue('--i')) === i)","The first span has --i: 0, the last --i: 6.","Pehle span mein --i: 0, aakhri mein --i: 6."]]);`, solution: `<style>
  h1 span { display: inline-block; animation: fall 0.6s both; animation-delay: calc(var(--i) * 60ms); }
  @keyframes fall { from { opacity: 0; transform: translateY(-40px) rotate(-10deg); } }
</style>
<h1 id="t">Monsoon</h1>
<script>
  t.innerHTML = [...t.textContent].map((c, i) => \`<span style="--i: \${i}">\${c}</span>\`).join('');
</script>` } },
    { exercise: { task: { en: '**The video hero with a safety net.** The `video` starts by itself, muted, loops, `playsinline`, shows the poster `photos/hills.jpg` until it is loaded, and has the source `media/walk.mp4` (`video/mp4`) as its own `source`.', hi: '**Video hero, safety ke saath.** `video` khud shuru, muted, loop, `playsinline`, load hone tak poster `photos/hills.jpg`, aur source `media/walk.mp4` (`video/mp4`) alag `source` mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cvideo autoplay muted loop playsinline poster=\\"photos/hills.jpg\\">\\n  \\u003csource src=\\"media/walk.mp4\\" type=\\"video/mp4\\">\\n\\u003c/video>");', solution: `<video autoplay muted loop playsinline poster="photos/hills.jpg">
  <source src="media/walk.mp4" type="video/mp4">
</video>` } },
  ],
};
