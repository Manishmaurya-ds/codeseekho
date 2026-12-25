export default {
  id: 'lib-shop-2',
  title: { en: 'Websites: Shops 2', hi: 'Websites: Dukaanein 2' },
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
    { h: { en: 'Black Pocket', hi: 'Black Pocket' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Black Pocket** (a shop). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Black Pocket\`. A \`nav\` with the name and three links.
- \`h1\`: \`Eight things, nothing else\`, below it \`A wallet, a pen, a knife, a watch: the case for people who pack light.\` and the button \`Open the case\`.
- Photo: \`photos/flatlay.jpg\`.
- Three points, each with a heading:
  - **One colour**: So everything matches.
  - **Ten years**: Or we sew it again.
  - **One size**: Yours.
- Three big numbers under the heading \`In numbers\`:
  - **8**: things
  - **640**: grams
  - **10**: years
- A \`footer\` with the mail address \`hello@blackpocket.example\`.`, hi: `**Black Pocket** (dukaan). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Black Pocket\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Eight things, nothing else\`, neeche \`A wallet, a pen, a knife, a watch: the case for people who pack light.\` aur button \`Open the case\`.
- Photo: \`photos/flatlay.jpg\`.
- Teen points, har ek heading ke saath:
  - **One colour**: So everything matches.
  - **Ten years**: Or we sew it again.
  - **One size**: Yours.
- Heading \`In numbers\` ke neeche teen bade number:
  - **8**: things
  - **640**: grams
  - **10**: years
- \`footer\` mein mail address \`hello@blackpocket.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Eight things, nothing else",["js:document.title.includes(\\"Black Pocket\\")","The title of the page should be Black Pocket","Page ka title Black Pocket ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Open the case\\")","The button Open the case is missing.","Button Open the case nahi mila."],["js:has(\\"A wallet, a pen, a knife, a watch: the case for people who pack light.\\")","This sentence is missing: A wallet, a pen, a knife, a watch: the case for people who pack light.","Ye vaakya nahi mila: A wallet, a pen, a knife, a watch: the case for people who pack light."],["js:SRC.includes('photos/flatlay.jpg')","Use the photo photos/flatlay.jpg","Photo photos/flatlay.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One colour\\") && has(\\"So everything matches.\\")","Missing: the point \\"One colour\\" as a heading with its text.","Nahi mila: point \\"One colour\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Ten years\\") && has(\\"Or we sew it again.\\")","Missing: the point \\"Ten years\\" as a heading with its text.","Nahi mila: point \\"Ten years\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One size\\") && has(\\"Yours.\\")","Missing: the point \\"One size\\" as a heading with its text.","Nahi mila: point \\"One size\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"8\\") && has(\\"things\\")","Missing under In numbers: 8, things","In numbers mein nahi mila: 8, things"],["js:has(\\"640\\") && has(\\"grams\\")","Missing under In numbers: 640, grams","In numbers mein nahi mila: 640, grams"],["js:has(\\"10\\") && has(\\"years\\")","Missing under In numbers: 10, years","In numbers mein nahi mila: 10, years"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@blackpocket.example')","The footer needs a mail link to hello@blackpocket.example","Footer mein hello@blackpocket.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Black Pocket</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0c0c0e; color: #f2f0ec; font: 18px/1.6 "Helvetica Neue", Arial, sans-serif; }
    h1, h2, h3 { font-weight: 200; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #c9a45c; color: #111111; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 0; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/flatlay.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 0; background: #1a1a1e; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #c9a45c; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #1a1a1e; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1, h2 { letter-spacing: -0.03em; }
  </style>
</head>
<body>
  <nav>
    <strong>Black Pocket</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Eight things, nothing else</h1>
    <p>A wallet, a pen, a knife, a watch: the case for people who pack light.</p>
    <a class="btn" href="#more">Open the case</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>One colour</h2>
      <p>So everything matches.</p>
    </article>
    <article class="box">
      <h2>Ten years</h2>
      <p>Or we sew it again.</p>
    </article>
    <article class="box">
      <h2>One size</h2>
      <p>Yours.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>8</dt><dd>things</dd></div>
      <div><dt>640</dt><dd>grams</dd></div>
      <div><dt>10</dt><dd>years</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Black Pocket</p>
    <a href="mailto:hello@blackpocket.example">hello@blackpocket.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Glow Counter', hi: 'Glow Counter' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Glow Counter** (a shop). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Glow Counter\`. A \`nav\` with the name and three links.
- \`h1\`: \`Skin care, spoken softly\`, below it \`Two bottles. Morning and night. That is all.\` and the button \`What is inside\`.
- Photo: \`photos/serum.jpg\`.
- Three points, each with a heading:
  - **Short list**: Nine ingredients, all with a reason.
  - **Glass, not plastic**: Bring it back full of air.
  - **Tested on us**: For two years.
- The way in three steps under the heading \`How it goes\`:
  - **Wash with water**
  - **Three drops in the morning**
  - **Balm at night**
- A \`footer\` with the mail address \`hello@glowcounter.example\`.`, hi: `**Glow Counter** (dukaan). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Glow Counter\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Skin care, spoken softly\`, neeche \`Two bottles. Morning and night. That is all.\` aur button \`What is inside\`.
- Photo: \`photos/serum.jpg\`.
- Teen points, har ek heading ke saath:
  - **Short list**: Nine ingredients, all with a reason.
  - **Glass, not plastic**: Bring it back full of air.
  - **Tested on us**: For two years.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Wash with water**
  - **Three drops in the morning**
  - **Balm at night**
- \`footer\` mein mail address \`hello@glowcounter.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Skin care, spoken softly",["js:document.title.includes(\\"Glow Counter\\")","The title of the page should be Glow Counter","Page ka title Glow Counter ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"What is inside\\")","The button What is inside is missing.","Button What is inside nahi mila."],["js:has(\\"Two bottles. Morning and night. That is all.\\")","This sentence is missing: Two bottles. Morning and night. That is all.","Ye vaakya nahi mila: Two bottles. Morning and night. That is all."],["js:SRC.includes('photos/serum.jpg')","Use the photo photos/serum.jpg","Photo photos/serum.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Short list\\") && has(\\"Nine ingredients, all with a reason.\\")","Missing: the point \\"Short list\\" as a heading with its text.","Nahi mila: point \\"Short list\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Glass, not plastic\\") && has(\\"Bring it back full of air.\\")","Missing: the point \\"Glass, not plastic\\" as a heading with its text.","Nahi mila: point \\"Glass, not plastic\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Tested on us\\") && has(\\"For two years.\\")","Missing: the point \\"Tested on us\\" as a heading with its text.","Nahi mila: point \\"Tested on us\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Wash with water\\")","Missing under How it goes: Wash with water","How it goes mein nahi mila: Wash with water"],["js:has(\\"Three drops in the morning\\")","Missing under How it goes: Three drops in the morning","How it goes mein nahi mila: Three drops in the morning"],["js:has(\\"Balm at night\\")","Missing under How it goes: Balm at night","How it goes mein nahi mila: Balm at night"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@glowcounter.example')","The footer needs a mail link to hello@glowcounter.example","Footer mein hello@glowcounter.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Glow Counter</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff0f6; color: #4a1f44; font: 18px/1.6 "Trebuchet MS", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff5d9e; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 34px; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #ff5d9e; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #ff5d9e; color: #ffffff; }
    footer { padding: 40px 20px; text-align: center; background: #ffd9e8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Glow Counter</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Skin care, spoken softly</h1>
      <p>Two bottles. Morning and night. That is all.</p>
      <a class="btn" href="#more">What is inside</a>
    </div>
    <img class="photo" src="photos/serum.jpg" alt="Glass bottle and white jar">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Short list</h2>
      <p>Nine ingredients, all with a reason.</p>
    </article>
    <article>
      <h2>Glass, not plastic</h2>
      <p>Bring it back full of air.</p>
    </article>
    <article>
      <h2>Tested on us</h2>
      <p>For two years.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Wash with water</li>
      <li>Three drops in the morning</li>
      <li>Balm at night</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Glow Counter</p>
    <a href="mailto:hello@glowcounter.example">hello@glowcounter.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Pedal Yard', hi: 'Pedal Yard' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Pedal Yard** (a shop). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Pedal Yard\`. A \`nav\` with the name and three links.
- \`h1\`: \`Bicycles for people who are late\`, below it \`Built to be ridden, dropped and ridden again.\` and the button \`Choose a frame\`.
- Photo: \`photos/tools.jpg\` and \`photos/city.jpg\`.
- Three points, each with a heading:
  - **Three sizes**: And a saddle that moves.
  - **Two years free service**: Come as often as you like.
  - **Old bikes wanted**: We give them children.
- A price list under the heading \`What it costs\`:
  - **City bike**: ₹18,500
  - **Cargo bike**: ₹42,000
  - **Full service**: ₹900
- A \`footer\` with the mail address \`hello@pedalyard.example\`.`, hi: `**Pedal Yard** (dukaan). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Pedal Yard\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Bicycles for people who are late\`, neeche \`Built to be ridden, dropped and ridden again.\` aur button \`Choose a frame\`.
- Photo: \`photos/tools.jpg\` aur \`photos/city.jpg\`.
- Teen points, har ek heading ke saath:
  - **Three sizes**: And a saddle that moves.
  - **Two years free service**: Come as often as you like.
  - **Old bikes wanted**: We give them children.
- Heading \`What it costs\` ke neeche price list:
  - **City bike**: ₹18,500
  - **Cargo bike**: ₹42,000
  - **Full service**: ₹900
- \`footer\` mein mail address \`hello@pedalyard.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Bicycles for people who are late",["js:document.title.includes(\\"Pedal Yard\\")","The title of the page should be Pedal Yard","Page ka title Pedal Yard ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Choose a frame\\")","The button Choose a frame is missing.","Button Choose a frame nahi mila."],["js:has(\\"Built to be ridden, dropped and ridden again.\\")","This sentence is missing: Built to be ridden, dropped and ridden again.","Ye vaakya nahi mila: Built to be ridden, dropped and ridden again."],["js:SRC.includes('photos/tools.jpg')","Use the photo photos/tools.jpg","Photo photos/tools.jpg lagao"],["js:SRC.includes('photos/city.jpg')","Use the photo photos/city.jpg","Photo photos/city.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Three sizes\\") && has(\\"And a saddle that moves.\\")","Missing: the point \\"Three sizes\\" as a heading with its text.","Nahi mila: point \\"Three sizes\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two years free service\\") && has(\\"Come as often as you like.\\")","Missing: the point \\"Two years free service\\" as a heading with its text.","Nahi mila: point \\"Two years free service\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Old bikes wanted\\") && has(\\"We give them children.\\")","Missing: the point \\"Old bikes wanted\\" as a heading with its text.","Nahi mila: point \\"Old bikes wanted\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"City bike\\") && has(\\"₹18,500\\")","Missing under What it costs: City bike, ₹18,500","What it costs mein nahi mila: City bike, ₹18,500"],["js:has(\\"Cargo bike\\") && has(\\"₹42,000\\")","Missing under What it costs: Cargo bike, ₹42,000","What it costs mein nahi mila: Cargo bike, ₹42,000"],["js:has(\\"Full service\\") && has(\\"₹900\\")","Missing under What it costs: Full service, ₹900","What it costs mein nahi mila: Full service, ₹900"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@pedalyard.example')","The footer needs a mail link to hello@pedalyard.example","Footer mein hello@pedalyard.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pedal Yard</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #ffffff; color: #111111; font: 18px/1.6 Helvetica, Arial, sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #e1251b; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 0; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #e1251b; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #e1251b; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #f1f1f1; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1 { letter-spacing: -0.05em; line-height: 0.92; }
  </style>
</head>
<body>
  <nav>
    <strong>Pedal Yard</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Bicycles for people who are late</h1>
      <p>Built to be ridden, dropped and ridden again.</p>
      <a class="btn" href="#more">Choose a frame</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/tools.jpg" alt="Old tools on a table">
      <img class="photo" src="photos/city.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Three sizes</h2>
      <p>And a saddle that moves.</p>
    </article>
    <article>
      <h2>Two years free service</h2>
      <p>Come as often as you like.</p>
    </article>
    <article>
      <h2>Old bikes wanted</h2>
      <p>We give them children.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>City bike</td><td>₹18,500</td></tr>
      <tr><td>Cargo bike</td><td>₹42,000</td></tr>
      <tr><td>Full service</td><td>₹900</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Pedal Yard</p>
    <a href="mailto:hello@pedalyard.example">hello@pedalyard.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Lamp and Moth', hi: 'Lamp and Moth' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Lamp and Moth** (a shop). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Lamp and Moth\`. A \`nav\` with the name and three links.
- \`h1\`: \`Light that knows when to stop\`, below it \`Lamps for reading, for talking and for doing nothing.\` and the button \`See them lit\`.
- Photo: \`photos/room.jpg\`.
- Three points, each with a heading:
  - **Warm at night**: They turn orange by themselves.
  - **Linen shades**: Washable, all of them.
  - **One switch**: On the cable, where your hand is.
- A price list under the heading \`What it costs\`:
  - **Table lamp**: ₹3,200
  - **Floor lamp**: ₹7,800
  - **Reading clip**: ₹1,400
- A \`footer\` with the mail address \`hello@lampandmoth.example\`.`, hi: `**Lamp and Moth** (dukaan). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Lamp and Moth\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Light that knows when to stop\`, neeche \`Lamps for reading, for talking and for doing nothing.\` aur button \`See them lit\`.
- Photo: \`photos/room.jpg\`.
- Teen points, har ek heading ke saath:
  - **Warm at night**: They turn orange by themselves.
  - **Linen shades**: Washable, all of them.
  - **One switch**: On the cable, where your hand is.
- Heading \`What it costs\` ke neeche price list:
  - **Table lamp**: ₹3,200
  - **Floor lamp**: ₹7,800
  - **Reading clip**: ₹1,400
- \`footer\` mein mail address \`hello@lampandmoth.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Light that knows when to stop",["js:document.title.includes(\\"Lamp and Moth\\")","The title of the page should be Lamp and Moth","Page ka title Lamp and Moth ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See them lit\\")","The button See them lit is missing.","Button See them lit nahi mila."],["js:has(\\"Lamps for reading, for talking and for doing nothing.\\")","This sentence is missing: Lamps for reading, for talking and for doing nothing.","Ye vaakya nahi mila: Lamps for reading, for talking and for doing nothing."],["js:SRC.includes('photos/room.jpg')","Use the photo photos/room.jpg","Photo photos/room.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Warm at night\\") && has(\\"They turn orange by themselves.\\")","Missing: the point \\"Warm at night\\" as a heading with its text.","Nahi mila: point \\"Warm at night\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Linen shades\\") && has(\\"Washable, all of them.\\")","Missing: the point \\"Linen shades\\" as a heading with its text.","Nahi mila: point \\"Linen shades\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One switch\\") && has(\\"On the cable, where your hand is.\\")","Missing: the point \\"One switch\\" as a heading with its text.","Nahi mila: point \\"One switch\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Table lamp\\") && has(\\"₹3,200\\")","Missing under What it costs: Table lamp, ₹3,200","What it costs mein nahi mila: Table lamp, ₹3,200"],["js:has(\\"Floor lamp\\") && has(\\"₹7,800\\")","Missing under What it costs: Floor lamp, ₹7,800","What it costs mein nahi mila: Floor lamp, ₹7,800"],["js:has(\\"Reading clip\\") && has(\\"₹1,400\\")","Missing under What it costs: Reading clip, ₹1,400","What it costs mein nahi mila: Reading clip, ₹1,400"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@lampandmoth.example')","The footer needs a mail link to hello@lampandmoth.example","Footer mein hello@lampandmoth.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lamp and Moth</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff4e8; color: #43201a; font: 18px/1.6 "Avenir Next", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #f0562f; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 20px; background: #ffdfc2; }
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
    <strong>Lamp and Moth</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Light that knows when to stop</h1>
    <p>Lamps for reading, for talking and for doing nothing.</p>
    <a class="btn" href="#more">See them lit</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Warm at night</h2>
      <p>They turn orange by themselves.</p>
    </article>
    <article class="box">
      <h2>Linen shades</h2>
      <p>Washable, all of them.</p>
    </article>
    <article class="box">
      <h2>One switch</h2>
      <p>On the cable, where your hand is.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Table lamp</td><td>₹3,200</td></tr>
      <tr><td>Floor lamp</td><td>₹7,800</td></tr>
      <tr><td>Reading clip</td><td>₹1,400</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Lamp and Moth</p>
    <a href="mailto:hello@lampandmoth.example">hello@lampandmoth.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Paper Mountain', hi: 'Paper Mountain' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Paper Mountain** (a shop). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Paper Mountain\`. A \`nav\` with the name and three links.
- \`h1\`: \`Notebooks that open flat\`, below it \`Sewn by hand, with paper that likes ink.\` and the button \`Find your paper\`.
- Photo: \`photos/paper.jpg\`.
- Three points, each with a heading:
  - **Opens flat**: Even on page one.
  - **Kind to ink**: No shadow on the other side.
  - **Numbered pages**: Find that idea again.
- A price list under the heading \`What it costs\`:
  - **Pocket**: ₹180
  - **Desk**: ₹320
  - **Sketch**: ₹460
- A \`footer\` with the mail address \`hello@papermountain.example\`.`, hi: `**Paper Mountain** (dukaan). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Paper Mountain\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Notebooks that open flat\`, neeche \`Sewn by hand, with paper that likes ink.\` aur button \`Find your paper\`.
- Photo: \`photos/paper.jpg\`.
- Teen points, har ek heading ke saath:
  - **Opens flat**: Even on page one.
  - **Kind to ink**: No shadow on the other side.
  - **Numbered pages**: Find that idea again.
- Heading \`What it costs\` ke neeche price list:
  - **Pocket**: ₹180
  - **Desk**: ₹320
  - **Sketch**: ₹460
- \`footer\` mein mail address \`hello@papermountain.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Notebooks that open flat",["js:document.title.includes(\\"Paper Mountain\\")","The title of the page should be Paper Mountain","Page ka title Paper Mountain ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Find your paper\\")","The button Find your paper is missing.","Button Find your paper nahi mila."],["js:has(\\"Sewn by hand, with paper that likes ink.\\")","This sentence is missing: Sewn by hand, with paper that likes ink.","Ye vaakya nahi mila: Sewn by hand, with paper that likes ink."],["js:SRC.includes('photos/paper.jpg')","Use the photo photos/paper.jpg","Photo photos/paper.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Opens flat\\") && has(\\"Even on page one.\\")","Missing: the point \\"Opens flat\\" as a heading with its text.","Nahi mila: point \\"Opens flat\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Kind to ink\\") && has(\\"No shadow on the other side.\\")","Missing: the point \\"Kind to ink\\" as a heading with its text.","Nahi mila: point \\"Kind to ink\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Numbered pages\\") && has(\\"Find that idea again.\\")","Missing: the point \\"Numbered pages\\" as a heading with its text.","Nahi mila: point \\"Numbered pages\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Pocket\\") && has(\\"₹180\\")","Missing under What it costs: Pocket, ₹180","What it costs mein nahi mila: Pocket, ₹180"],["js:has(\\"Desk\\") && has(\\"₹320\\")","Missing under What it costs: Desk, ₹320","What it costs mein nahi mila: Desk, ₹320"],["js:has(\\"Sketch\\") && has(\\"₹460\\")","Missing under What it costs: Sketch, ₹460","What it costs mein nahi mila: Sketch, ₹460"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@papermountain.example')","The footer needs a mail link to hello@papermountain.example","Footer mein hello@papermountain.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Paper Mountain</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #ffffff; color: #111111; font: 18px/1.6 Helvetica, Arial, sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #e1251b; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 0; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 0; background: #f1f1f1; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #e1251b; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #f1f1f1; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1 { letter-spacing: -0.05em; line-height: 0.92; }
  </style>
</head>
<body>
  <nav>
    <strong>Paper Mountain</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Notebooks that open flat</h1>
      <p>Sewn by hand, with paper that likes ink.</p>
      <a class="btn" href="#more">Find your paper</a>
    </div>
    <img class="photo" src="photos/paper.jpg" alt="Coloured envelopes on blue">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Opens flat</h2>
      <p>Even on page one.</p>
    </article>
    <article class="box">
      <h2>Kind to ink</h2>
      <p>No shadow on the other side.</p>
    </article>
    <article class="box">
      <h2>Numbered pages</h2>
      <p>Find that idea again.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Pocket</td><td>₹180</td></tr>
      <tr><td>Desk</td><td>₹320</td></tr>
      <tr><td>Sketch</td><td>₹460</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Paper Mountain</p>
    <a href="mailto:hello@papermountain.example">hello@papermountain.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'North Window', hi: 'North Window' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**North Window** (a shop). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`North Window\`. A \`nav\` with the name and three links.
- \`h1\`: \`Light for rooms that face north\`, below it \`Lamps with the colour of a morning in October.\` and the button \`Choose a light\`.
- Photo: \`photos/room.jpg\`.
- Three points, each with a heading:
  - **Warm at night**: The colour changes with the clock.
  - **No blue**: Your sleep will say thank you.
  - **Ten years**: That long we repair them.
- Three big numbers under the heading \`In numbers\`:
  - **10**: years of repair
  - **2700**: kelvin at night
  - **0**: screws you can see
- A \`footer\` with the mail address \`hello@northwindow.example\`.`, hi: `**North Window** (dukaan). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`North Window\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Light for rooms that face north\`, neeche \`Lamps with the colour of a morning in October.\` aur button \`Choose a light\`.
- Photo: \`photos/room.jpg\`.
- Teen points, har ek heading ke saath:
  - **Warm at night**: The colour changes with the clock.
  - **No blue**: Your sleep will say thank you.
  - **Ten years**: That long we repair them.
- Heading \`In numbers\` ke neeche teen bade number:
  - **10**: years of repair
  - **2700**: kelvin at night
  - **0**: screws you can see
- \`footer\` mein mail address \`hello@northwindow.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Light for rooms that face north",["js:document.title.includes(\\"North Window\\")","The title of the page should be North Window","Page ka title North Window ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Choose a light\\")","The button Choose a light is missing.","Button Choose a light nahi mila."],["js:has(\\"Lamps with the colour of a morning in October.\\")","This sentence is missing: Lamps with the colour of a morning in October.","Ye vaakya nahi mila: Lamps with the colour of a morning in October."],["js:SRC.includes('photos/room.jpg')","Use the photo photos/room.jpg","Photo photos/room.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Warm at night\\") && has(\\"The colour changes with the clock.\\")","Missing: the point \\"Warm at night\\" as a heading with its text.","Nahi mila: point \\"Warm at night\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No blue\\") && has(\\"Your sleep will say thank you.\\")","Missing: the point \\"No blue\\" as a heading with its text.","Nahi mila: point \\"No blue\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Ten years\\") && has(\\"That long we repair them.\\")","Missing: the point \\"Ten years\\" as a heading with its text.","Nahi mila: point \\"Ten years\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"10\\") && has(\\"years of repair\\")","Missing under In numbers: 10, years of repair","In numbers mein nahi mila: 10, years of repair"],["js:has(\\"2700\\") && has(\\"kelvin at night\\")","Missing under In numbers: 2700, kelvin at night","In numbers mein nahi mila: 2700, kelvin at night"],["js:has(\\"0\\") && has(\\"screws you can see\\")","Missing under In numbers: 0, screws you can see","In numbers mein nahi mila: 0, screws you can see"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@northwindow.example')","The footer needs a mail link to hello@northwindow.example","Footer mein hello@northwindow.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>North Window</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f7f0e4; color: #2b211a; font: 18px/1.6 Georgia, "Times New Roman", serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 4px; background: #b4532a; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #b4532a; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #b4532a; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #eadfcb; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>North Window</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Light for rooms that face north</h1>
    <p>Lamps with the colour of a morning in October.</p>
    <a class="btn" href="#more">Choose a light</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Warm at night</h2>
      <p>The colour changes with the clock.</p>
    </article>
    <article>
      <h2>No blue</h2>
      <p>Your sleep will say thank you.</p>
    </article>
    <article>
      <h2>Ten years</h2>
      <p>That long we repair them.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>10</dt><dd>years of repair</dd></div>
      <div><dt>2700</dt><dd>kelvin at night</dd></div>
      <div><dt>0</dt><dd>screws you can see</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>North Window</p>
    <a href="mailto:hello@northwindow.example">hello@northwindow.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Second Life Audio', hi: 'Second Life Audio' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Second Life Audio** (a shop). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Second Life Audio\`. A \`nav\` with the name and three links.
- \`h1\`: \`Old speakers, new voice\`, below it \`We open them, clean them and make them sing again.\` and the button \`Hear the difference\`.
- Photo: \`photos/guitar.jpg\`.
- Three points, each with a heading:
  - **Tested by ear**: And then by machine.
  - **New hearts**: Fresh parts inside the old wood.
  - **Two years**: If it hums, we fix it.
- The way in three steps under the heading \`How it goes\`:
  - **Bring it or send a photo**
  - **We tell you the price**
  - **You hear it before you pay**
- A \`footer\` with the mail address \`hello@secondlifeaudio.example\`.`, hi: `**Second Life Audio** (dukaan). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Second Life Audio\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Old speakers, new voice\`, neeche \`We open them, clean them and make them sing again.\` aur button \`Hear the difference\`.
- Photo: \`photos/guitar.jpg\`.
- Teen points, har ek heading ke saath:
  - **Tested by ear**: And then by machine.
  - **New hearts**: Fresh parts inside the old wood.
  - **Two years**: If it hums, we fix it.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Bring it or send a photo**
  - **We tell you the price**
  - **You hear it before you pay**
- \`footer\` mein mail address \`hello@secondlifeaudio.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Old speakers, new voice",["js:document.title.includes(\\"Second Life Audio\\")","The title of the page should be Second Life Audio","Page ka title Second Life Audio ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Hear the difference\\")","The button Hear the difference is missing.","Button Hear the difference nahi mila."],["js:has(\\"We open them, clean them and make them sing again.\\")","This sentence is missing: We open them, clean them and make them sing again.","Ye vaakya nahi mila: We open them, clean them and make them sing again."],["js:SRC.includes('photos/guitar.jpg')","Use the photo photos/guitar.jpg","Photo photos/guitar.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Tested by ear\\") && has(\\"And then by machine.\\")","Missing: the point \\"Tested by ear\\" as a heading with its text.","Nahi mila: point \\"Tested by ear\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"New hearts\\") && has(\\"Fresh parts inside the old wood.\\")","Missing: the point \\"New hearts\\" as a heading with its text.","Nahi mila: point \\"New hearts\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two years\\") && has(\\"If it hums, we fix it.\\")","Missing: the point \\"Two years\\" as a heading with its text.","Nahi mila: point \\"Two years\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Bring it or send a photo\\")","Missing under How it goes: Bring it or send a photo","How it goes mein nahi mila: Bring it or send a photo"],["js:has(\\"We tell you the price\\")","Missing under How it goes: We tell you the price","How it goes mein nahi mila: We tell you the price"],["js:has(\\"You hear it before you pay\\")","Missing under How it goes: You hear it before you pay","How it goes mein nahi mila: You hear it before you pay"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@secondlifeaudio.example')","The footer needs a mail link to hello@secondlifeaudio.example","Footer mein hello@secondlifeaudio.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Second Life Audio</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0c0c0e; color: #f2f0ec; font: 18px/1.6 "Helvetica Neue", Arial, sans-serif; }
    h1, h2, h3 { font-weight: 200; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #c9a45c; color: #111111; text-decoration: none; }
    .hero { padding: 30px clamp(20px, 5vw, 70px); }
    h1 { font-size: clamp(42px, 14vw, 210px); line-height: 0.95; }
    .under { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin: 24px 0; }
    .hero img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 0; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #c9a45c; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #c9a45c; color: #111111; }
    footer { padding: 40px 20px; text-align: center; background: #1a1a1e; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1, h2 { letter-spacing: -0.03em; }
  </style>
</head>
<body>
  <nav>
    <strong>Second Life Audio</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Old speakers, new voice</h1>
    <div class="under">
      <p>We open them, clean them and make them sing again.</p>
      <a class="btn" href="#more">Hear the difference</a>
    </div>
    <img class="photo" src="photos/guitar.jpg" alt="Guitar player in red light">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Tested by ear</h2>
      <p>And then by machine.</p>
    </article>
    <article>
      <h2>New hearts</h2>
      <p>Fresh parts inside the old wood.</p>
    </article>
    <article>
      <h2>Two years</h2>
      <p>If it hums, we fix it.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Bring it or send a photo</li>
      <li>We tell you the price</li>
      <li>You hear it before you pay</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Second Life Audio</p>
    <a href="mailto:hello@secondlifeaudio.example">hello@secondlifeaudio.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Fig and Fern', hi: 'Fig and Fern' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Fig and Fern** (a shop). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: everything in the middle, the photo stands in an arch like a window.

- Title of the page: \`Fig and Fern\`. A \`nav\` with the name and three links.
- \`h1\`: \`Plants that forgive you\`, below it \`For dark flats, busy people and a cat.\` and the button \`Which plant fits me\`.
- Photo: \`photos/larch.jpg\`.
- Three points, each with a heading:
  - **Easy ones first**: Water on Sunday, that is all.
  - **Safe for cats**: Marked with a paw.
  - **Plant doctor**: Send a photo, get an answer.
- Questions that unfold under the heading \`Good to know\`:
  - **Mine is yellow?** Too much water, almost always.
  - **No sun at all?** Take a fern.
  - **Can you deliver?** With a bicycle, in the city.
- A \`footer\` with the mail address \`hello@figandfern.example\`.`, hi: `**Fig and Fern** (dukaan). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: sab beech mein, photo khidki jaisi mehraab mein.

- Page ka title: \`Fig and Fern\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Plants that forgive you\`, neeche \`For dark flats, busy people and a cat.\` aur button \`Which plant fits me\`.
- Photo: \`photos/larch.jpg\`.
- Teen points, har ek heading ke saath:
  - **Easy ones first**: Water on Sunday, that is all.
  - **Safe for cats**: Marked with a paw.
  - **Plant doctor**: Send a photo, get an answer.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Mine is yellow?** Too much water, almost always.
  - **No sun at all?** Take a fern.
  - **Can you deliver?** With a bicycle, in the city.
- \`footer\` mein mail address \`hello@figandfern.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Plants that forgive you",["js:document.title.includes(\\"Fig and Fern\\")","The title of the page should be Fig and Fern","Page ka title Fig and Fern ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Which plant fits me\\")","The button Which plant fits me is missing.","Button Which plant fits me nahi mila."],["js:has(\\"For dark flats, busy people and a cat.\\")","This sentence is missing: For dark flats, busy people and a cat.","Ye vaakya nahi mila: For dark flats, busy people and a cat."],["js:SRC.includes('photos/larch.jpg')","Use the photo photos/larch.jpg","Photo photos/larch.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Easy ones first\\") && has(\\"Water on Sunday, that is all.\\")","Missing: the point \\"Easy ones first\\" as a heading with its text.","Nahi mila: point \\"Easy ones first\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Safe for cats\\") && has(\\"Marked with a paw.\\")","Missing: the point \\"Safe for cats\\" as a heading with its text.","Nahi mila: point \\"Safe for cats\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Plant doctor\\") && has(\\"Send a photo, get an answer.\\")","Missing: the point \\"Plant doctor\\" as a heading with its text.","Nahi mila: point \\"Plant doctor\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Mine is yellow?\\") && has(\\"Too much water, almost always.\\")","Missing under Good to know: Mine is yellow?, Too much water, almost always.","Good to know mein nahi mila: Mine is yellow?, Too much water, almost always."],["js:has(\\"No sun at all?\\") && has(\\"Take a fern.\\")","Missing under Good to know: No sun at all?, Take a fern.","Good to know mein nahi mila: No sun at all?, Take a fern."],["js:has(\\"Can you deliver?\\") && has(\\"With a bicycle, in the city.\\")","Missing under Good to know: Can you deliver?, With a bicycle, in the city.","Good to know mein nahi mila: Can you deliver?, With a bicycle, in the city."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@figandfern.example')","The footer needs a mail link to hello@figandfern.example","Footer mein hello@figandfern.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Fig and Fern</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef3ea; color: #1f3527; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #4e8a55; color: #ffffff; text-decoration: none; }
    .hero { display: grid; justify-items: center; gap: 20px; text-align: center; padding: 50px 20px; }
    .hero img { width: min(80vw, 360px); aspect-ratio: 3 / 4; object-fit: cover; border-radius: 200px 200px 0 0; }
    h1 { font-size: clamp(40px, 9vw, 100px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 22px; background: #dbe7d5; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    details { border-bottom: 1px solid #4e8a55; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #dbe7d5; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Fig and Fern</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Plants that forgive you</h1>
    <img class="photo" src="photos/larch.jpg" alt="Yellow larch trees">
    <p>For dark flats, busy people and a cat.</p>
    <a class="btn" href="#more">Which plant fits me</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Easy ones first</h2>
      <p>Water on Sunday, that is all.</p>
    </article>
    <article class="box">
      <h2>Safe for cats</h2>
      <p>Marked with a paw.</p>
    </article>
    <article class="box">
      <h2>Plant doctor</h2>
      <p>Send a photo, get an answer.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Mine is yellow?</summary><p>Too much water, almost always.</p></details>
    <details name="faq"><summary>No sun at all?</summary><p>Take a fern.</p></details>
    <details name="faq"><summary>Can you deliver?</summary><p>With a bicycle, in the city.</p></details>
  </section>
  <footer id="contact">
    <p>Fig and Fern</p>
    <a href="mailto:hello@figandfern.example">hello@figandfern.example</a>
  </footer>
</body>
</html>` } },
  ],
};
