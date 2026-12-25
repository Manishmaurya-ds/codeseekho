export default {
  id: 'lib-shop-1',
  title: { en: 'Websites: Shops 1', hi: 'Websites: Dukaanein 1' },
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
    { h: { en: 'Kiln and Clay', hi: 'Kiln and Clay' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Kiln and Clay** (a shop). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Kiln and Clay\`. A \`nav\` with the name and three links.
- \`h1\`: \`Cups that fit your hand\`, below it \`Each one is thrown, fired twice and a little crooked.\` and the button \`See the shelf\`.
- Photo: \`photos/cup.jpg\`.
- Three points, each with a heading:
  - **Red clay**: Dug eleven kilometres from here.
  - **Two fires**: One makes it hard, one makes it shine.
  - **Repairs**: Broken cups come back with gold lines.
- A price list under the heading \`What it costs\`:
  - **Morning cup**: ₹350
  - **Soup bowl**: ₹480
  - **Water jug**: ₹900
- A \`footer\` with the mail address \`hello@kilnandclay.example\`.`, hi: `**Kiln and Clay** (dukaan). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Kiln and Clay\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Cups that fit your hand\`, neeche \`Each one is thrown, fired twice and a little crooked.\` aur button \`See the shelf\`.
- Photo: \`photos/cup.jpg\`.
- Teen points, har ek heading ke saath:
  - **Red clay**: Dug eleven kilometres from here.
  - **Two fires**: One makes it hard, one makes it shine.
  - **Repairs**: Broken cups come back with gold lines.
- Heading \`What it costs\` ke neeche price list:
  - **Morning cup**: ₹350
  - **Soup bowl**: ₹480
  - **Water jug**: ₹900
- \`footer\` mein mail address \`hello@kilnandclay.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Cups that fit your hand",["js:document.title.includes(\\"Kiln and Clay\\")","The title of the page should be Kiln and Clay","Page ka title Kiln and Clay ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See the shelf\\")","The button See the shelf is missing.","Button See the shelf nahi mila."],["js:has(\\"Each one is thrown, fired twice and a little crooked.\\")","This sentence is missing: Each one is thrown, fired twice and a little crooked.","Ye vaakya nahi mila: Each one is thrown, fired twice and a little crooked."],["js:SRC.includes('photos/cup.jpg')","Use the photo photos/cup.jpg","Photo photos/cup.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Red clay\\") && has(\\"Dug eleven kilometres from here.\\")","Missing: the point \\"Red clay\\" as a heading with its text.","Nahi mila: point \\"Red clay\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two fires\\") && has(\\"One makes it hard, one makes it shine.\\")","Missing: the point \\"Two fires\\" as a heading with its text.","Nahi mila: point \\"Two fires\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Repairs\\") && has(\\"Broken cups come back with gold lines.\\")","Missing: the point \\"Repairs\\" as a heading with its text.","Nahi mila: point \\"Repairs\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Morning cup\\") && has(\\"₹350\\")","Missing under What it costs: Morning cup, ₹350","What it costs mein nahi mila: Morning cup, ₹350"],["js:has(\\"Soup bowl\\") && has(\\"₹480\\")","Missing under What it costs: Soup bowl, ₹480","What it costs mein nahi mila: Soup bowl, ₹480"],["js:has(\\"Water jug\\") && has(\\"₹900\\")","Missing under What it costs: Water jug, ₹900","What it costs mein nahi mila: Water jug, ₹900"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@kilnandclay.example')","The footer needs a mail link to hello@kilnandclay.example","Footer mein hello@kilnandclay.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kiln and Clay</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f7f0e4; color: #2b211a; font: 18px/1.6 Georgia, "Times New Roman", serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 4px; background: #b4532a; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 4px; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #b4532a; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #b4532a; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #eadfcb; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Kiln and Clay</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Cups that fit your hand</h1>
      <p>Each one is thrown, fired twice and a little crooked.</p>
      <a class="btn" href="#more">See the shelf</a>
    </div>
    <img class="photo" src="photos/cup.jpg" alt="Clay cup with tea">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Red clay</h2>
      <p>Dug eleven kilometres from here.</p>
    </article>
    <article>
      <h2>Two fires</h2>
      <p>One makes it hard, one makes it shine.</p>
    </article>
    <article>
      <h2>Repairs</h2>
      <p>Broken cups come back with gold lines.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Morning cup</td><td>₹350</td></tr>
      <tr><td>Soup bowl</td><td>₹480</td></tr>
      <tr><td>Water jug</td><td>₹900</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Kiln and Clay</p>
    <a href="mailto:hello@kilnandclay.example">hello@kilnandclay.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Meridian Time', hi: 'Meridian Time' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Meridian Time** (a shop). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Meridian Time\`. A \`nav\` with the name and three links.
- \`h1\`: \`Watches without a screen\`, below it \`They tell one thing, and they tell it for eighty years.\` and the button \`Meet the watches\`.
- Photo: \`photos/watch.jpg\`.
- Three points, each with a heading:
  - **Wound by hand**: Forty turns on Sunday evening.
  - **Repaired for ever**: As long as there is a watchmaker.
  - **No logo**: You know what it is.
- Questions that unfold under the heading \`Good to know\`:
  - **How exact is it?** About six seconds a day.
  - **May I swim?** With the steel one.
  - **Who engraves it?** Farida, on Thursdays.
- A \`footer\` with the mail address \`hello@meridiantime.example\`.`, hi: `**Meridian Time** (dukaan). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Meridian Time\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Watches without a screen\`, neeche \`They tell one thing, and they tell it for eighty years.\` aur button \`Meet the watches\`.
- Photo: \`photos/watch.jpg\`.
- Teen points, har ek heading ke saath:
  - **Wound by hand**: Forty turns on Sunday evening.
  - **Repaired for ever**: As long as there is a watchmaker.
  - **No logo**: You know what it is.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **How exact is it?** About six seconds a day.
  - **May I swim?** With the steel one.
  - **Who engraves it?** Farida, on Thursdays.
- \`footer\` mein mail address \`hello@meridiantime.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Watches without a screen",["js:document.title.includes(\\"Meridian Time\\")","The title of the page should be Meridian Time","Page ka title Meridian Time ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Meet the watches\\")","The button Meet the watches is missing.","Button Meet the watches nahi mila."],["js:has(\\"They tell one thing, and they tell it for eighty years.\\")","This sentence is missing: They tell one thing, and they tell it for eighty years.","Ye vaakya nahi mila: They tell one thing, and they tell it for eighty years."],["js:SRC.includes('photos/watch.jpg')","Use the photo photos/watch.jpg","Photo photos/watch.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Wound by hand\\") && has(\\"Forty turns on Sunday evening.\\")","Missing: the point \\"Wound by hand\\" as a heading with its text.","Nahi mila: point \\"Wound by hand\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Repaired for ever\\") && has(\\"As long as there is a watchmaker.\\")","Missing: the point \\"Repaired for ever\\" as a heading with its text.","Nahi mila: point \\"Repaired for ever\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No logo\\") && has(\\"You know what it is.\\")","Missing: the point \\"No logo\\" as a heading with its text.","Nahi mila: point \\"No logo\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"How exact is it?\\") && has(\\"About six seconds a day.\\")","Missing under Good to know: How exact is it?, About six seconds a day.","Good to know mein nahi mila: How exact is it?, About six seconds a day."],["js:has(\\"May I swim?\\") && has(\\"With the steel one.\\")","Missing under Good to know: May I swim?, With the steel one.","Good to know mein nahi mila: May I swim?, With the steel one."],["js:has(\\"Who engraves it?\\") && has(\\"Farida, on Thursdays.\\")","Missing under Good to know: Who engraves it?, Farida, on Thursdays.","Good to know mein nahi mila: Who engraves it?, Farida, on Thursdays."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@meridiantime.example')","The footer needs a mail link to hello@meridiantime.example","Footer mein hello@meridiantime.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian Time</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0c0c0e; color: #f2f0ec; font: 18px/1.6 "Helvetica Neue", Arial, sans-serif; }
    h1, h2, h3 { font-weight: 200; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #c9a45c; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/watch.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #c9a45c; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    details { border-bottom: 1px solid #c9a45c; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #1a1a1e; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1, h2 { letter-spacing: -0.03em; }
  </style>
</head>
<body>
  <nav>
    <strong>Meridian Time</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Watches without a screen</h1>
    <p>They tell one thing, and they tell it for eighty years.</p>
    <a class="btn" href="#more">Meet the watches</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Wound by hand</h2>
      <p>Forty turns on Sunday evening.</p>
    </article>
    <article>
      <h2>Repaired for ever</h2>
      <p>As long as there is a watchmaker.</p>
    </article>
    <article>
      <h2>No logo</h2>
      <p>You know what it is.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>How exact is it?</summary><p>About six seconds a day.</p></details>
    <details name="faq"><summary>May I swim?</summary><p>With the steel one.</p></details>
    <details name="faq"><summary>Who engraves it?</summary><p>Farida, on Thursdays.</p></details>
  </section>
  <footer id="contact">
    <p>Meridian Time</p>
    <a href="mailto:hello@meridiantime.example">hello@meridiantime.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Sona and Son', hi: 'Sona and Son' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sona and Son** (a shop). Look: deep colour with gold lines. Main colour \`#d1a869\` on \`#1c1016\`. First screen: a wide photo, and a card with the text that overlaps it.

- Title of the page: \`Sona and Son\`. A \`nav\` with the name and three links.
- \`h1\`: \`One ring, made while you watch\`, below it \`Three days at the bench, a chair for you next to it.\` and the button \`Reserve the chair\`.
- Photo: \`photos/ring.jpg\`.
- Three points, each with a heading:
  - **Old gold**: We melt what you inherited.
  - **Drawn together**: Paper first, metal later.
  - **Weighed in front of you**: To the hundredth of a gram.
- The way in three steps under the heading \`How it goes\`:
  - **Bring gold or an idea**
  - **We draw until you nod**
  - **Three days at the bench**
- A \`footer\` with the mail address \`hello@sonaandson.example\`.`, hi: `**Sona and Son** (dukaan). Look: gehra rang, sunehri lines. Mukhya rang \`#d1a869\`, zameen \`#1c1016\`. Pehli screen: chaudi photo, aur text ka card jo uspar chadha hai.

- Page ka title: \`Sona and Son\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`One ring, made while you watch\`, neeche \`Three days at the bench, a chair for you next to it.\` aur button \`Reserve the chair\`.
- Photo: \`photos/ring.jpg\`.
- Teen points, har ek heading ke saath:
  - **Old gold**: We melt what you inherited.
  - **Drawn together**: Paper first, metal later.
  - **Weighed in front of you**: To the hundredth of a gram.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Bring gold or an idea**
  - **We draw until you nod**
  - **Three days at the bench**
- \`footer\` mein mail address \`hello@sonaandson.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=One ring, made while you watch",["js:document.title.includes(\\"Sona and Son\\")","The title of the page should be Sona and Son","Page ka title Sona and Son ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Reserve the chair\\")","The button Reserve the chair is missing.","Button Reserve the chair nahi mila."],["js:has(\\"Three days at the bench, a chair for you next to it.\\")","This sentence is missing: Three days at the bench, a chair for you next to it.","Ye vaakya nahi mila: Three days at the bench, a chair for you next to it."],["js:SRC.includes('photos/ring.jpg')","Use the photo photos/ring.jpg","Photo photos/ring.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Old gold\\") && has(\\"We melt what you inherited.\\")","Missing: the point \\"Old gold\\" as a heading with its text.","Nahi mila: point \\"Old gold\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Drawn together\\") && has(\\"Paper first, metal later.\\")","Missing: the point \\"Drawn together\\" as a heading with its text.","Nahi mila: point \\"Drawn together\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Weighed in front of you\\") && has(\\"To the hundredth of a gram.\\")","Missing: the point \\"Weighed in front of you\\" as a heading with its text.","Nahi mila: point \\"Weighed in front of you\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Bring gold or an idea\\")","Missing under How it goes: Bring gold or an idea","How it goes mein nahi mila: Bring gold or an idea"],["js:has(\\"We draw until you nod\\")","Missing under How it goes: We draw until you nod","How it goes mein nahi mila: We draw until you nod"],["js:has(\\"Three days at the bench\\")","Missing under How it goes: Three days at the bench","How it goes mein nahi mila: Three days at the bench"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@sonaandson.example')","The footer needs a mail link to hello@sonaandson.example","Footer mein hello@sonaandson.example ka mail link ho"],["js:SRC.toLowerCase().includes('#d1a869')","Use the main colour #d1a869","Mukhya rang #d1a869 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sona and Son</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1c1016; color: #f5e9dc; font: 18px/1.6 Didot, "Bodoni MT", Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 2px; background: #d1a869; color: #111111; text-decoration: none; }
    .hero img { display: block; width: 100%; height: 60vh; object-fit: cover; }
    .hero .box { position: relative; max-width: 760px; margin: -110px 20px 0 clamp(20px, 6vw, 90px); padding: clamp(24px, 5vw, 56px); background: #1c1016; }
    h1 { font-size: clamp(36px, 7vw, 76px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 2px; background: #2a1a22; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #d1a869; color: #111111; }
    footer { padding: 40px 20px; text-align: center; background: #2a1a22; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box { border: 1px solid rgb(209 168 105 / 45%); }
  </style>
</head>
<body>
  <nav>
    <strong>Sona and Son</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <img class="photo" src="photos/ring.jpg" alt="Gold ring with a clear stone">
    <div class="box">
      <h1>One ring, made while you watch</h1>
      <p>Three days at the bench, a chair for you next to it.</p>
      <a class="btn" href="#more">Reserve the chair</a>
    </div>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Old gold</h2>
      <p>We melt what you inherited.</p>
    </article>
    <article class="box">
      <h2>Drawn together</h2>
      <p>Paper first, metal later.</p>
    </article>
    <article class="box">
      <h2>Weighed in front of you</h2>
      <p>To the hundredth of a gram.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Bring gold or an idea</li>
      <li>We draw until you nod</li>
      <li>Three days at the bench</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Sona and Son</p>
    <a href="mailto:hello@sonaandson.example">hello@sonaandson.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Neroli Room', hi: 'Neroli Room' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Neroli Room** (a shop). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: everything in the middle, the photo stands in an arch like a window.

- Title of the page: \`Neroli Room\`. A \`nav\` with the name and three links.
- \`h1\`: \`A smell for every street\`, below it \`Perfume from flowers that bloom one week a year.\` and the button \`Try three\`.
- Photo: \`photos/perfume.jpg\`.
- Three points, each with a heading:
  - **Blossom week**: All bottles come from seven days in March.
  - **Paper strips**: By post, before you buy.
  - **Refill**: Glass lives longer than a smell.
- A price list under the heading \`What it costs\`:
  - **Orange blossom**: ₹2,400
  - **Wet earth**: ₹2,600
  - **Old library**: ₹2,800
- A \`footer\` with the mail address \`hello@neroliroom.example\`.`, hi: `**Neroli Room** (dukaan). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: sab beech mein, photo khidki jaisi mehraab mein.

- Page ka title: \`Neroli Room\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A smell for every street\`, neeche \`Perfume from flowers that bloom one week a year.\` aur button \`Try three\`.
- Photo: \`photos/perfume.jpg\`.
- Teen points, har ek heading ke saath:
  - **Blossom week**: All bottles come from seven days in March.
  - **Paper strips**: By post, before you buy.
  - **Refill**: Glass lives longer than a smell.
- Heading \`What it costs\` ke neeche price list:
  - **Orange blossom**: ₹2,400
  - **Wet earth**: ₹2,600
  - **Old library**: ₹2,800
- \`footer\` mein mail address \`hello@neroliroom.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A smell for every street",["js:document.title.includes(\\"Neroli Room\\")","The title of the page should be Neroli Room","Page ka title Neroli Room ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Try three\\")","The button Try three is missing.","Button Try three nahi mila."],["js:has(\\"Perfume from flowers that bloom one week a year.\\")","This sentence is missing: Perfume from flowers that bloom one week a year.","Ye vaakya nahi mila: Perfume from flowers that bloom one week a year."],["js:SRC.includes('photos/perfume.jpg')","Use the photo photos/perfume.jpg","Photo photos/perfume.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Blossom week\\") && has(\\"All bottles come from seven days in March.\\")","Missing: the point \\"Blossom week\\" as a heading with its text.","Nahi mila: point \\"Blossom week\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Paper strips\\") && has(\\"By post, before you buy.\\")","Missing: the point \\"Paper strips\\" as a heading with its text.","Nahi mila: point \\"Paper strips\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Refill\\") && has(\\"Glass lives longer than a smell.\\")","Missing: the point \\"Refill\\" as a heading with its text.","Nahi mila: point \\"Refill\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Orange blossom\\") && has(\\"₹2,400\\")","Missing under What it costs: Orange blossom, ₹2,400","What it costs mein nahi mila: Orange blossom, ₹2,400"],["js:has(\\"Wet earth\\") && has(\\"₹2,600\\")","Missing under What it costs: Wet earth, ₹2,600","What it costs mein nahi mila: Wet earth, ₹2,600"],["js:has(\\"Old library\\") && has(\\"₹2,800\\")","Missing under What it costs: Old library, ₹2,800","What it costs mein nahi mila: Old library, ₹2,800"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@neroliroom.example')","The footer needs a mail link to hello@neroliroom.example","Footer mein hello@neroliroom.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli Room</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff4e8; color: #43201a; font: 18px/1.6 "Avenir Next", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #f0562f; color: #ffffff; text-decoration: none; }
    .hero { display: grid; justify-items: center; gap: 20px; text-align: center; padding: 50px 20px; }
    .hero img { width: min(80vw, 360px); aspect-ratio: 3 / 4; object-fit: cover; border-radius: 200px 200px 0 0; }
    h1 { font-size: clamp(40px, 9vw, 100px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #f0562f; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #f0562f; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #ffdfc2; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#ffe3c4, #fff4e8 60%, #ffd0c0); }
  </style>
</head>
<body>
  <nav>
    <strong>Neroli Room</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>A smell for every street</h1>
    <img class="photo" src="photos/perfume.jpg" alt="Perfume bottle in warm light">
    <p>Perfume from flowers that bloom one week a year.</p>
    <a class="btn" href="#more">Try three</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Blossom week</h2>
      <p>All bottles come from seven days in March.</p>
    </article>
    <article>
      <h2>Paper strips</h2>
      <p>By post, before you buy.</p>
    </article>
    <article>
      <h2>Refill</h2>
      <p>Glass lives longer than a smell.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Orange blossom</td><td>₹2,400</td></tr>
      <tr><td>Wet earth</td><td>₹2,600</td></tr>
      <tr><td>Old library</td><td>₹2,800</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Neroli Room</p>
    <a href="mailto:hello@neroliroom.example">hello@neroliroom.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Quiet Cans', hi: 'Quiet Cans' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Quiet Cans** (a shop). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Quiet Cans\`. A \`nav\` with the name and three links.
- \`h1\`: \`Silence you can carry\`, below it \`Headphones for people who like the room better than the noise.\` and the button \`Listen now\`.
- Photo: \`photos/headphones.jpg\`.
- Three points, each with a heading:
  - **Forty hours**: One charge, one week.
  - **Soft all day**: Cushions you can wash.
  - **Every screw opens**: Repair guide in the box.
- Three big numbers under the heading \`In numbers\`:
  - **40**: hours
  - **218**: grams
  - **6**: microphones
- A \`footer\` with the mail address \`hello@quietcans.example\`.`, hi: `**Quiet Cans** (dukaan). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Quiet Cans\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Silence you can carry\`, neeche \`Headphones for people who like the room better than the noise.\` aur button \`Listen now\`.
- Photo: \`photos/headphones.jpg\`.
- Teen points, har ek heading ke saath:
  - **Forty hours**: One charge, one week.
  - **Soft all day**: Cushions you can wash.
  - **Every screw opens**: Repair guide in the box.
- Heading \`In numbers\` ke neeche teen bade number:
  - **40**: hours
  - **218**: grams
  - **6**: microphones
- \`footer\` mein mail address \`hello@quietcans.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Silence you can carry",["js:document.title.includes(\\"Quiet Cans\\")","The title of the page should be Quiet Cans","Page ka title Quiet Cans ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Listen now\\")","The button Listen now is missing.","Button Listen now nahi mila."],["js:has(\\"Headphones for people who like the room better than the noise.\\")","This sentence is missing: Headphones for people who like the room better than the noise.","Ye vaakya nahi mila: Headphones for people who like the room better than the noise."],["js:SRC.includes('photos/headphones.jpg')","Use the photo photos/headphones.jpg","Photo photos/headphones.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Forty hours\\") && has(\\"One charge, one week.\\")","Missing: the point \\"Forty hours\\" as a heading with its text.","Nahi mila: point \\"Forty hours\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Soft all day\\") && has(\\"Cushions you can wash.\\")","Missing: the point \\"Soft all day\\" as a heading with its text.","Nahi mila: point \\"Soft all day\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Every screw opens\\") && has(\\"Repair guide in the box.\\")","Missing: the point \\"Every screw opens\\" as a heading with its text.","Nahi mila: point \\"Every screw opens\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"40\\") && has(\\"hours\\")","Missing under In numbers: 40, hours","In numbers mein nahi mila: 40, hours"],["js:has(\\"218\\") && has(\\"grams\\")","Missing under In numbers: 218, grams","In numbers mein nahi mila: 218, grams"],["js:has(\\"6\\") && has(\\"microphones\\")","Missing under In numbers: 6, microphones","In numbers mein nahi mila: 6, microphones"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@quietcans.example')","The footer needs a mail link to hello@quietcans.example","Footer mein hello@quietcans.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Quiet Cans</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #07111f; color: #e3edf9; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #39d0ff; color: #111111; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 14px; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #39d0ff; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #39d0ff; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #0e1c30; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#0e1c30 1px, transparent 1px) 0 0 / 100% 48px, linear-gradient(90deg, #0e1c30 1px, #07111f 1px) 0 0 / 48px 100%; }
    .box { border: 1px solid #1d3354; }
  </style>
</head>
<body>
  <nav>
    <strong>Quiet Cans</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Silence you can carry</h1>
      <p>Headphones for people who like the room better than the noise.</p>
      <a class="btn" href="#more">Listen now</a>
    </div>
    <img class="photo" src="photos/headphones.jpg" alt="Black headphones">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Forty hours</h2>
      <p>One charge, one week.</p>
    </article>
    <article>
      <h2>Soft all day</h2>
      <p>Cushions you can wash.</p>
    </article>
    <article>
      <h2>Every screw opens</h2>
      <p>Repair guide in the box.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>40</dt><dd>hours</dd></div>
      <div><dt>218</dt><dd>grams</dd></div>
      <div><dt>6</dt><dd>microphones</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Quiet Cans</p>
    <a href="mailto:hello@quietcans.example">hello@quietcans.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Paper Boat Post', hi: 'Paper Boat Post' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Paper Boat Post** (a shop). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Paper Boat Post\`. A \`nav\` with the name and three links.
- \`h1\`: \`Letters, but better\`, below it \`Envelopes, stamps and a table where you can write.\` and the button \`Write one here\`.
- Photo: \`photos/paper.jpg\`.
- Three points, each with a heading:
  - **Envelopes in 30 colours**: And one that is see-through.
  - **Pens to try**: No one is watching.
  - **We post it**: The red box is ours.
- The opening hours under the heading \`When we are open\`:
  - **Monday to Friday**: 10 to 19
  - **Saturday**: 10 to 21
  - **Sunday**: 12 to 17
- A \`footer\` with the mail address \`hello@paperboatpost.example\`.`, hi: `**Paper Boat Post** (dukaan). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Paper Boat Post\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Letters, but better\`, neeche \`Envelopes, stamps and a table where you can write.\` aur button \`Write one here\`.
- Photo: \`photos/paper.jpg\`.
- Teen points, har ek heading ke saath:
  - **Envelopes in 30 colours**: And one that is see-through.
  - **Pens to try**: No one is watching.
  - **We post it**: The red box is ours.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Monday to Friday**: 10 to 19
  - **Saturday**: 10 to 21
  - **Sunday**: 12 to 17
- \`footer\` mein mail address \`hello@paperboatpost.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Letters, but better",["js:document.title.includes(\\"Paper Boat Post\\")","The title of the page should be Paper Boat Post","Page ka title Paper Boat Post ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Write one here\\")","The button Write one here is missing.","Button Write one here nahi mila."],["js:has(\\"Envelopes, stamps and a table where you can write.\\")","This sentence is missing: Envelopes, stamps and a table where you can write.","Ye vaakya nahi mila: Envelopes, stamps and a table where you can write."],["js:SRC.includes('photos/paper.jpg')","Use the photo photos/paper.jpg","Photo photos/paper.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Envelopes in 30 colours\\") && has(\\"And one that is see-through.\\")","Missing: the point \\"Envelopes in 30 colours\\" as a heading with its text.","Nahi mila: point \\"Envelopes in 30 colours\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Pens to try\\") && has(\\"No one is watching.\\")","Missing: the point \\"Pens to try\\" as a heading with its text.","Nahi mila: point \\"Pens to try\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"We post it\\") && has(\\"The red box is ours.\\")","Missing: the point \\"We post it\\" as a heading with its text.","Nahi mila: point \\"We post it\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Monday to Friday\\") && has(\\"10 to 19\\")","Missing under When we are open: Monday to Friday, 10 to 19","When we are open mein nahi mila: Monday to Friday, 10 to 19"],["js:has(\\"Saturday\\") && has(\\"10 to 21\\")","Missing under When we are open: Saturday, 10 to 21","When we are open mein nahi mila: Saturday, 10 to 21"],["js:has(\\"Sunday\\") && has(\\"12 to 17\\")","Missing under When we are open: Sunday, 12 to 17","When we are open mein nahi mila: Sunday, 12 to 17"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@paperboatpost.example')","The footer needs a mail link to hello@paperboatpost.example","Footer mein hello@paperboatpost.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Paper Boat Post</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff0f6; color: #4a1f44; font: 18px/1.6 "Trebuchet MS", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff5d9e; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 34px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/paper.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 34px; background: #ffd9e8; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .hours div { display: flex; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid #ff5d9e; }
    .hours dd { margin: 0; }
    footer { padding: 40px 20px; text-align: center; background: #ffd9e8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Paper Boat Post</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Letters, but better</h1>
    <p>Envelopes, stamps and a table where you can write.</p>
    <a class="btn" href="#more">Write one here</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Envelopes in 30 colours</h2>
      <p>And one that is see-through.</p>
    </article>
    <article class="box">
      <h2>Pens to try</h2>
      <p>No one is watching.</p>
    </article>
    <article class="box">
      <h2>We post it</h2>
      <p>The red box is ours.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Monday to Friday</dt><dd>10 to 19</dd></div>
      <div><dt>Saturday</dt><dd>10 to 21</dd></div>
      <div><dt>Sunday</dt><dd>12 to 17</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Paper Boat Post</p>
    <a href="mailto:hello@paperboatpost.example">hello@paperboatpost.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Second Shelf', hi: 'Second Shelf' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Second Shelf** (a shop). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Second Shelf\`. A \`nav\` with the name and three links.
- \`h1\`: \`Books with a past\`, below it \`Every book here was loved by somebody before you.\` and the button \`Look at the shelf\`.
- Photo: \`photos/desk.jpg\`.
- Three points, each with a heading:
  - **Notes inside**: We never rub out a pencil line.
  - **Swap**: Bring two, take one.
  - **Found for you**: Tell us a title, we search.
- Questions that unfold under the heading \`Good to know\`:
  - **Do you buy books?** On the first Saturday.
  - **Do you ship?** Yes, wrapped in old maps.
  - **May I read here?** The chair is for that.
- A \`footer\` with the mail address \`hello@secondshelf.example\`.`, hi: `**Second Shelf** (dukaan). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Second Shelf\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Books with a past\`, neeche \`Every book here was loved by somebody before you.\` aur button \`Look at the shelf\`.
- Photo: \`photos/desk.jpg\`.
- Teen points, har ek heading ke saath:
  - **Notes inside**: We never rub out a pencil line.
  - **Swap**: Bring two, take one.
  - **Found for you**: Tell us a title, we search.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Do you buy books?** On the first Saturday.
  - **Do you ship?** Yes, wrapped in old maps.
  - **May I read here?** The chair is for that.
- \`footer\` mein mail address \`hello@secondshelf.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Books with a past",["js:document.title.includes(\\"Second Shelf\\")","The title of the page should be Second Shelf","Page ka title Second Shelf ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Look at the shelf\\")","The button Look at the shelf is missing.","Button Look at the shelf nahi mila."],["js:has(\\"Every book here was loved by somebody before you.\\")","This sentence is missing: Every book here was loved by somebody before you.","Ye vaakya nahi mila: Every book here was loved by somebody before you."],["js:SRC.includes('photos/desk.jpg')","Use the photo photos/desk.jpg","Photo photos/desk.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Notes inside\\") && has(\\"We never rub out a pencil line.\\")","Missing: the point \\"Notes inside\\" as a heading with its text.","Nahi mila: point \\"Notes inside\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Swap\\") && has(\\"Bring two, take one.\\")","Missing: the point \\"Swap\\" as a heading with its text.","Nahi mila: point \\"Swap\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Found for you\\") && has(\\"Tell us a title, we search.\\")","Missing: the point \\"Found for you\\" as a heading with its text.","Nahi mila: point \\"Found for you\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Do you buy books?\\") && has(\\"On the first Saturday.\\")","Missing under Good to know: Do you buy books?, On the first Saturday.","Good to know mein nahi mila: Do you buy books?, On the first Saturday."],["js:has(\\"Do you ship?\\") && has(\\"Yes, wrapped in old maps.\\")","Missing under Good to know: Do you ship?, Yes, wrapped in old maps.","Good to know mein nahi mila: Do you ship?, Yes, wrapped in old maps."],["js:has(\\"May I read here?\\") && has(\\"The chair is for that.\\")","Missing under Good to know: May I read here?, The chair is for that.","Good to know mein nahi mila: May I read here?, The chair is for that."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@secondshelf.example')","The footer needs a mail link to hello@secondshelf.example","Footer mein hello@secondshelf.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Second Shelf</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f7f0e4; color: #2b211a; font: 18px/1.6 Georgia, "Times New Roman", serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 4px; background: #b4532a; color: #ffffff; text-decoration: none; }
    .hero { padding: 30px clamp(20px, 5vw, 70px); }
    h1 { font-size: clamp(42px, 14vw, 210px); line-height: 0.95; }
    .under { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin: 24px 0; }
    .hero img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 4px; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #b4532a; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    details { border-bottom: 1px solid #b4532a; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #eadfcb; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Second Shelf</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Books with a past</h1>
    <div class="under">
      <p>Every book here was loved by somebody before you.</p>
      <a class="btn" href="#more">Look at the shelf</a>
    </div>
    <img class="photo" src="photos/desk.jpg" alt="White desk with a notebook">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Notes inside</h2>
      <p>We never rub out a pencil line.</p>
    </article>
    <article>
      <h2>Swap</h2>
      <p>Bring two, take one.</p>
    </article>
    <article>
      <h2>Found for you</h2>
      <p>Tell us a title, we search.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Do you buy books?</summary><p>On the first Saturday.</p></details>
    <details name="faq"><summary>Do you ship?</summary><p>Yes, wrapped in old maps.</p></details>
    <details name="faq"><summary>May I read here?</summary><p>The chair is for that.</p></details>
  </section>
  <footer id="contact">
    <p>Second Shelf</p>
    <a href="mailto:hello@secondshelf.example">hello@secondshelf.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Tool Library', hi: 'Tool Library' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Tool Library** (a shop). Look: black borders, hard shadows. Main colour \`#ff5b2e\` on \`#fff6d6\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Tool Library\`. A \`nav\` with the name and three links.
- \`h1\`: \`Borrow the drill, keep the money\`, below it \`You need a drill for eleven minutes in your life.\` and the button \`What we lend\`.
- Photo: \`photos/tools.jpg\`.
- Three points, each with a heading:
  - **Four hundred tools**: From tweezers to ladders.
  - **Repair evening**: Someone always knows.
  - **Bring it back clean**: That is the only rule.
- A price list under the heading \`What it costs\`:
  - **One month**: ₹150
  - **One year**: ₹1,200
  - **Lost drill**: ₹3,000
- A \`footer\` with the mail address \`hello@toollibrary.example\`.`, hi: `**Tool Library** (dukaan). Look: kaale border, sakht shadow. Mukhya rang \`#ff5b2e\`, zameen \`#fff6d6\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Tool Library\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Borrow the drill, keep the money\`, neeche \`You need a drill for eleven minutes in your life.\` aur button \`What we lend\`.
- Photo: \`photos/tools.jpg\`.
- Teen points, har ek heading ke saath:
  - **Four hundred tools**: From tweezers to ladders.
  - **Repair evening**: Someone always knows.
  - **Bring it back clean**: That is the only rule.
- Heading \`What it costs\` ke neeche price list:
  - **One month**: ₹150
  - **One year**: ₹1,200
  - **Lost drill**: ₹3,000
- \`footer\` mein mail address \`hello@toollibrary.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Borrow the drill, keep the money",["js:document.title.includes(\\"Tool Library\\")","The title of the page should be Tool Library","Page ka title Tool Library ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"What we lend\\")","The button What we lend is missing.","Button What we lend nahi mila."],["js:has(\\"You need a drill for eleven minutes in your life.\\")","This sentence is missing: You need a drill for eleven minutes in your life.","Ye vaakya nahi mila: You need a drill for eleven minutes in your life."],["js:SRC.includes('photos/tools.jpg')","Use the photo photos/tools.jpg","Photo photos/tools.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Four hundred tools\\") && has(\\"From tweezers to ladders.\\")","Missing: the point \\"Four hundred tools\\" as a heading with its text.","Nahi mila: point \\"Four hundred tools\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Repair evening\\") && has(\\"Someone always knows.\\")","Missing: the point \\"Repair evening\\" as a heading with its text.","Nahi mila: point \\"Repair evening\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Bring it back clean\\") && has(\\"That is the only rule.\\")","Missing: the point \\"Bring it back clean\\" as a heading with its text.","Nahi mila: point \\"Bring it back clean\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"One month\\") && has(\\"₹150\\")","Missing under What it costs: One month, ₹150","What it costs mein nahi mila: One month, ₹150"],["js:has(\\"One year\\") && has(\\"₹1,200\\")","Missing under What it costs: One year, ₹1,200","What it costs mein nahi mila: One year, ₹1,200"],["js:has(\\"Lost drill\\") && has(\\"₹3,000\\")","Missing under What it costs: Lost drill, ₹3,000","What it costs mein nahi mila: Lost drill, ₹3,000"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@toollibrary.example')","The footer needs a mail link to hello@toollibrary.example","Footer mein hello@toollibrary.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5b2e')","Use the main colour #ff5b2e","Mukhya rang #ff5b2e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tool Library</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff6d6; color: #111111; font: 18px/1.6 "Arial Black", Impact, sans-serif; }
    h1, h2, h3 { font-weight: 900; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #ff5b2e; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 0; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #ff5b2e; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #ff5b2e; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #ffffff; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box, .btn, .photo { border: 3px solid #111111; box-shadow: 7px 7px 0 #111111; }
    p, li, td { font-family: Arial, sans-serif; }
  </style>
</head>
<body>
  <nav>
    <strong>Tool Library</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Borrow the drill, keep the money</h1>
      <p>You need a drill for eleven minutes in your life.</p>
      <a class="btn" href="#more">What we lend</a>
    </div>
    <img class="photo" src="photos/tools.jpg" alt="Old tools on a table">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Four hundred tools</h2>
      <p>From tweezers to ladders.</p>
    </article>
    <article>
      <h2>Repair evening</h2>
      <p>Someone always knows.</p>
    </article>
    <article>
      <h2>Bring it back clean</h2>
      <p>That is the only rule.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>One month</td><td>₹150</td></tr>
      <tr><td>One year</td><td>₹1,200</td></tr>
      <tr><td>Lost drill</td><td>₹3,000</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Tool Library</p>
    <a href="mailto:hello@toollibrary.example">hello@toollibrary.example</a>
  </footer>
</body>
</html>` } },
  ],
};
