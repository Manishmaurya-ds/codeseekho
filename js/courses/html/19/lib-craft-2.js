export default {
  id: 'lib-craft-2',
  title: { en: 'Websites: Studios and workshops 2', hi: 'Websites: Studio aur workshop 2' },
  blocks: [
    { en: `Every project here is an order from a customer: a name, the text, a photo, a colour, a style. The finished page above each task is **one** good answer.

1. Look at the finished page. Which big boxes do you see? Say them aloud: bar, first screen, three points, list, foot.
2. Write the HTML first, with all texts. It may look plain.
3. Then the CSS from top to bottom: colours and font, first screen, the rest.
4. Press **Check** as often as you like. It looks at the content, the photo, the main colour, the phone width. The rest is your taste.
5. Stuck? Open the answer, read it, close it, and write it from memory.`, hi: `Yahan har project customer ka order hai: naam, text, photo, rang, style. Har task ke upar taiyaar page **ek** achha jawab hai.

1. Taiyaar page dekho. Kaunse bade box dikhte hain? Zor se bolo: bar, pehli screen, teen points, list, foot.
2. Pehle HTML likho, saare text ke saath. Saada dikhe to theek.
3. Phir CSS upar se neeche: rang aur font, pehli screen, baaki.
4. **Check** jitni baar chaaho dabao. Woh content, photo, mukhya rang aur phone ki chaudai dekhta hai. Baaki tumhari pasand.
5. Atak gaye? Jawab kholo, padho, band karo, aur yaad se likho.` },
    { h: { en: 'Glass House', hi: 'Glass House' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Glass House** (a workshop or studio). Look: colours behind frosted glass. Main colour \`#ff7ac6\` on \`#1a1440\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Glass House\`. A \`nav\` with the name and three links.
- \`h1\`: \`Windows that throw colours on the floor\`, below it \`New glass for old houses and one for yours.\` and the button \`See a window\`.
- Photo: \`photos/shapes.jpg\`.
- Three points, each with a heading:
  - **Mouth blown**: Each piece is a little different.
  - **Drawn with you**: Your garden, your colours.
  - **Lead and patience**: Eight weeks for one window.
- The way in three steps under the heading \`How it goes\`:
  - **We visit the light in your room**
  - **We draw, you change it**
  - **We build, you wait, the sun does the rest**
- A \`footer\` with the mail address \`hello@glasshouse.example\`.`, hi: `**Glass House** (workshop ya studio). Look: dhundhle kaanch ke peeche rang. Mukhya rang \`#ff7ac6\`, zameen \`#1a1440\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Glass House\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Windows that throw colours on the floor\`, neeche \`New glass for old houses and one for yours.\` aur button \`See a window\`.
- Photo: \`photos/shapes.jpg\`.
- Teen points, har ek heading ke saath:
  - **Mouth blown**: Each piece is a little different.
  - **Drawn with you**: Your garden, your colours.
  - **Lead and patience**: Eight weeks for one window.
- Heading \`How it goes\` ke neeche teen kadam:
  - **We visit the light in your room**
  - **We draw, you change it**
  - **We build, you wait, the sun does the rest**
- \`footer\` mein mail address \`hello@glasshouse.example\`.` }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title></title>
  <style>

  </style>
</head>
<body>

</body>
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Windows that throw colours on the floor",["js:document.title.includes(\\"Glass House\\")","The title of the page should be Glass House","Page ka title Glass House ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See a window\\")","The button See a window is missing.","Button See a window nahi mila."],["js:has(\\"New glass for old houses and one for yours.\\")","This sentence is missing: New glass for old houses and one for yours.","Ye vaakya nahi mila: New glass for old houses and one for yours."],["js:SRC.includes('photos/shapes.jpg')","Use the photo photos/shapes.jpg","Photo photos/shapes.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Mouth blown\\") && has(\\"Each piece is a little different.\\")","Missing: the point \\"Mouth blown\\" as a heading with its text.","Nahi mila: point \\"Mouth blown\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Drawn with you\\") && has(\\"Your garden, your colours.\\")","Missing: the point \\"Drawn with you\\" as a heading with its text.","Nahi mila: point \\"Drawn with you\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Lead and patience\\") && has(\\"Eight weeks for one window.\\")","Missing: the point \\"Lead and patience\\" as a heading with its text.","Nahi mila: point \\"Lead and patience\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"We visit the light in your room\\")","Missing under How it goes: We visit the light in your room","How it goes mein nahi mila: We visit the light in your room"],["js:has(\\"We draw, you change it\\")","Missing under How it goes: We draw, you change it","How it goes mein nahi mila: We draw, you change it"],["js:has(\\"We build, you wait, the sun does the rest\\")","Missing under How it goes: We build, you wait, the sun does the rest","How it goes mein nahi mila: We build, you wait, the sun does the rest"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@glasshouse.example')","The footer needs a mail link to hello@glasshouse.example","Footer mein hello@glasshouse.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff7ac6')","Use the main colour #ff7ac6","Mukhya rang #ff7ac6 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Glass House</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1a1440; color: #ffffff; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff7ac6; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/shapes.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 26px; background: rgb(255 255 255 / 14%); }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #ff7ac6; color: #111111; }
    footer { padding: 40px 20px; text-align: center; background: rgb(255 255 255 / 14%); }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: radial-gradient(circle at 10% 10%, #6b3df5, transparent 45%), radial-gradient(circle at 90% 30%, #ff5fa8, transparent 40%), radial-gradient(circle at 40% 95%, #17b8e0, transparent 45%), #1a1440; }
    .box { backdrop-filter: blur(16px); border: 1px solid rgb(255 255 255 / 30%); }
  </style>
</head>
<body>
  <nav>
    <strong>Glass House</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Windows that throw colours on the floor</h1>
    <p>New glass for old houses and one for yours.</p>
    <a class="btn" href="#more">See a window</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Mouth blown</h2>
      <p>Each piece is a little different.</p>
    </article>
    <article class="box">
      <h2>Drawn with you</h2>
      <p>Your garden, your colours.</p>
    </article>
    <article class="box">
      <h2>Lead and patience</h2>
      <p>Eight weeks for one window.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>We visit the light in your room</li>
      <li>We draw, you change it</li>
      <li>We build, you wait, the sun does the rest</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Glass House</p>
    <a href="mailto:hello@glasshouse.example">hello@glasshouse.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Bamboo Bureau', hi: 'Bamboo Bureau' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Bamboo Bureau** (a workshop or studio). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Bamboo Bureau\`. A \`nav\` with the name and three links.
- \`h1\`: \`Houses that grow in three years\`, below it \`Halls, bridges and bus stops from grass.\` and the button \`What we built\`.
- Photo: \`photos/forest.jpg\` and \`photos/tools.jpg\`.
- Three points, each with a heading:
  - **Strong as steel**: For a tenth of the weight.
  - **Back in three years**: The field, not the house.
  - **Built by neighbours**: We teach while we build.
- Three big numbers under the heading \`In numbers\`:
  - **41**: buildings
  - **3**: years to grow
  - **90**: percent less concrete
- A \`footer\` with the mail address \`hello@bamboobureau.example\`.`, hi: `**Bamboo Bureau** (workshop ya studio). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Bamboo Bureau\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Houses that grow in three years\`, neeche \`Halls, bridges and bus stops from grass.\` aur button \`What we built\`.
- Photo: \`photos/forest.jpg\` aur \`photos/tools.jpg\`.
- Teen points, har ek heading ke saath:
  - **Strong as steel**: For a tenth of the weight.
  - **Back in three years**: The field, not the house.
  - **Built by neighbours**: We teach while we build.
- Heading \`In numbers\` ke neeche teen bade number:
  - **41**: buildings
  - **3**: years to grow
  - **90**: percent less concrete
- \`footer\` mein mail address \`hello@bamboobureau.example\`.` }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title></title>
  <style>

  </style>
</head>
<body>

</body>
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Houses that grow in three years",["js:document.title.includes(\\"Bamboo Bureau\\")","The title of the page should be Bamboo Bureau","Page ka title Bamboo Bureau ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"What we built\\")","The button What we built is missing.","Button What we built nahi mila."],["js:has(\\"Halls, bridges and bus stops from grass.\\")","This sentence is missing: Halls, bridges and bus stops from grass.","Ye vaakya nahi mila: Halls, bridges and bus stops from grass."],["js:SRC.includes('photos/forest.jpg')","Use the photo photos/forest.jpg","Photo photos/forest.jpg lagao"],["js:SRC.includes('photos/tools.jpg')","Use the photo photos/tools.jpg","Photo photos/tools.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Strong as steel\\") && has(\\"For a tenth of the weight.\\")","Missing: the point \\"Strong as steel\\" as a heading with its text.","Nahi mila: point \\"Strong as steel\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Back in three years\\") && has(\\"The field, not the house.\\")","Missing: the point \\"Back in three years\\" as a heading with its text.","Nahi mila: point \\"Back in three years\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Built by neighbours\\") && has(\\"We teach while we build.\\")","Missing: the point \\"Built by neighbours\\" as a heading with its text.","Nahi mila: point \\"Built by neighbours\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"41\\") && has(\\"buildings\\")","Missing under In numbers: 41, buildings","In numbers mein nahi mila: 41, buildings"],["js:has(\\"3\\") && has(\\"years to grow\\")","Missing under In numbers: 3, years to grow","In numbers mein nahi mila: 3, years to grow"],["js:has(\\"90\\") && has(\\"percent less concrete\\")","Missing under In numbers: 90, percent less concrete","In numbers mein nahi mila: 90, percent less concrete"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@bamboobureau.example')","The footer needs a mail link to hello@bamboobureau.example","Footer mein hello@bamboobureau.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bamboo Bureau</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef3ea; color: #1f3527; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #4e8a55; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 22px; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #4e8a55; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #4e8a55; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #dbe7d5; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Bamboo Bureau</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Houses that grow in three years</h1>
      <p>Halls, bridges and bus stops from grass.</p>
      <a class="btn" href="#more">What we built</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/forest.jpg" alt="Dark forest in the fog">
      <img class="photo" src="photos/tools.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Strong as steel</h2>
      <p>For a tenth of the weight.</p>
    </article>
    <article>
      <h2>Back in three years</h2>
      <p>The field, not the house.</p>
    </article>
    <article>
      <h2>Built by neighbours</h2>
      <p>We teach while we build.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>41</dt><dd>buildings</dd></div>
      <div><dt>3</dt><dd>years to grow</dd></div>
      <div><dt>90</dt><dd>percent less concrete</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Bamboo Bureau</p>
    <a href="mailto:hello@bamboobureau.example">hello@bamboobureau.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Marrow Leather', hi: 'Marrow Leather' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Marrow Leather** (a workshop or studio). Look: deep colour with gold lines. Main colour \`#d1a869\` on \`#1c1016\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Marrow Leather\`. A \`nav\` with the name and three links.
- \`h1\`: \`One bag for your whole life\`, below it \`Cut from one piece, sewn with two needles.\` and the button \`Look inside\`.
- Photo: \`photos/desk.jpg\`.
- Three points, each with a heading:
  - **One piece**: No glue, nothing hidden.
  - **Two needles**: If one thread breaks, one still holds.
  - **Old is good**: We buy it back when you are tired of it.
- A price list under the heading \`What it costs\`:
  - **Card case**: ₹900
  - **Belt**: ₹1,600
  - **Work bag**: ₹7,800
- A \`footer\` with the mail address \`hello@marrowleather.example\`.`, hi: `**Marrow Leather** (workshop ya studio). Look: gehra rang, sunehri lines. Mukhya rang \`#d1a869\`, zameen \`#1c1016\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Marrow Leather\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`One bag for your whole life\`, neeche \`Cut from one piece, sewn with two needles.\` aur button \`Look inside\`.
- Photo: \`photos/desk.jpg\`.
- Teen points, har ek heading ke saath:
  - **One piece**: No glue, nothing hidden.
  - **Two needles**: If one thread breaks, one still holds.
  - **Old is good**: We buy it back when you are tired of it.
- Heading \`What it costs\` ke neeche price list:
  - **Card case**: ₹900
  - **Belt**: ₹1,600
  - **Work bag**: ₹7,800
- \`footer\` mein mail address \`hello@marrowleather.example\`.` }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title></title>
  <style>

  </style>
</head>
<body>

</body>
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=One bag for your whole life",["js:document.title.includes(\\"Marrow Leather\\")","The title of the page should be Marrow Leather","Page ka title Marrow Leather ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Look inside\\")","The button Look inside is missing.","Button Look inside nahi mila."],["js:has(\\"Cut from one piece, sewn with two needles.\\")","This sentence is missing: Cut from one piece, sewn with two needles.","Ye vaakya nahi mila: Cut from one piece, sewn with two needles."],["js:SRC.includes('photos/desk.jpg')","Use the photo photos/desk.jpg","Photo photos/desk.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One piece\\") && has(\\"No glue, nothing hidden.\\")","Missing: the point \\"One piece\\" as a heading with its text.","Nahi mila: point \\"One piece\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two needles\\") && has(\\"If one thread breaks, one still holds.\\")","Missing: the point \\"Two needles\\" as a heading with its text.","Nahi mila: point \\"Two needles\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Old is good\\") && has(\\"We buy it back when you are tired of it.\\")","Missing: the point \\"Old is good\\" as a heading with its text.","Nahi mila: point \\"Old is good\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Card case\\") && has(\\"₹900\\")","Missing under What it costs: Card case, ₹900","What it costs mein nahi mila: Card case, ₹900"],["js:has(\\"Belt\\") && has(\\"₹1,600\\")","Missing under What it costs: Belt, ₹1,600","What it costs mein nahi mila: Belt, ₹1,600"],["js:has(\\"Work bag\\") && has(\\"₹7,800\\")","Missing under What it costs: Work bag, ₹7,800","What it costs mein nahi mila: Work bag, ₹7,800"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@marrowleather.example')","The footer needs a mail link to hello@marrowleather.example","Footer mein hello@marrowleather.example ka mail link ho"],["js:SRC.toLowerCase().includes('#d1a869')","Use the main colour #d1a869","Mukhya rang #d1a869 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Marrow Leather</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1c1016; color: #f5e9dc; font: 18px/1.6 Didot, "Bodoni MT", Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 2px; background: #d1a869; color: #111111; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 2px; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #d1a869; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #d1a869; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #2a1a22; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box { border: 1px solid rgb(209 168 105 / 45%); }
  </style>
</head>
<body>
  <nav>
    <strong>Marrow Leather</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>One bag for your whole life</h1>
      <p>Cut from one piece, sewn with two needles.</p>
      <a class="btn" href="#more">Look inside</a>
    </div>
    <img class="photo" src="photos/desk.jpg" alt="White desk with a notebook">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>One piece</h2>
      <p>No glue, nothing hidden.</p>
    </article>
    <article>
      <h2>Two needles</h2>
      <p>If one thread breaks, one still holds.</p>
    </article>
    <article>
      <h2>Old is good</h2>
      <p>We buy it back when you are tired of it.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Card case</td><td>₹900</td></tr>
      <tr><td>Belt</td><td>₹1,600</td></tr>
      <tr><td>Work bag</td><td>₹7,800</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Marrow Leather</p>
    <a href="mailto:hello@marrowleather.example">hello@marrowleather.example</a>
  </footer>
</body>
</html>` } },
  ],
};
