export default {
  id: 'lib-shop-3',
  title: { en: 'Websites: Shops 3', hi: 'Websites: Dukaanein 3' },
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
    { h: { en: 'Lantern Books', hi: 'Lantern Books' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Lantern Books** (a shop). Look: deep colour with gold lines. Main colour \`#d1a869\` on \`#1c1016\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Lantern Books\`. A \`nav\` with the name and three links.
- \`h1\`: \`The bookshop that reads at night\`, below it \`Come after dinner. Leave after chapter three.\` and the button \`Tonight's book\`.
- Photo: \`photos/cookbook.jpg\`.
- Three points, each with a heading:
  - **Open until one**: Bring slippers.
  - **Read before you buy**: The chairs are part of the shop.
  - **Blind date**: A book in brown paper, three words on it.
- The opening hours under the heading \`When we are open\`:
  - **Monday to Thursday**: 17 to 1
  - **Friday and Saturday**: 17 to 3
  - **Sunday**: closed
- A \`footer\` with the mail address \`hello@lanternbooks.example\`.`, hi: `**Lantern Books** (dukaan). Look: gehra rang, sunehri lines. Mukhya rang \`#d1a869\`, zameen \`#1c1016\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Lantern Books\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`The bookshop that reads at night\`, neeche \`Come after dinner. Leave after chapter three.\` aur button \`Tonight's book\`.
- Photo: \`photos/cookbook.jpg\`.
- Teen points, har ek heading ke saath:
  - **Open until one**: Bring slippers.
  - **Read before you buy**: The chairs are part of the shop.
  - **Blind date**: A book in brown paper, three words on it.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Monday to Thursday**: 17 to 1
  - **Friday and Saturday**: 17 to 3
  - **Sunday**: closed
- \`footer\` mein mail address \`hello@lanternbooks.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=The bookshop that reads at night",["js:document.title.includes(\\"Lantern Books\\")","The title of the page should be Lantern Books","Page ka title Lantern Books ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Tonight's book\\")","The button Tonight's book is missing.","Button Tonight's book nahi mila."],["js:has(\\"Come after dinner. Leave after chapter three.\\")","This sentence is missing: Come after dinner. Leave after chapter three.","Ye vaakya nahi mila: Come after dinner. Leave after chapter three."],["js:SRC.includes('photos/cookbook.jpg')","Use the photo photos/cookbook.jpg","Photo photos/cookbook.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Open until one\\") && has(\\"Bring slippers.\\")","Missing: the point \\"Open until one\\" as a heading with its text.","Nahi mila: point \\"Open until one\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Read before you buy\\") && has(\\"The chairs are part of the shop.\\")","Missing: the point \\"Read before you buy\\" as a heading with its text.","Nahi mila: point \\"Read before you buy\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Blind date\\") && has(\\"A book in brown paper, three words on it.\\")","Missing: the point \\"Blind date\\" as a heading with its text.","Nahi mila: point \\"Blind date\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Monday to Thursday\\") && has(\\"17 to 1\\")","Missing under When we are open: Monday to Thursday, 17 to 1","When we are open mein nahi mila: Monday to Thursday, 17 to 1"],["js:has(\\"Friday and Saturday\\") && has(\\"17 to 3\\")","Missing under When we are open: Friday and Saturday, 17 to 3","When we are open mein nahi mila: Friday and Saturday, 17 to 3"],["js:has(\\"Sunday\\") && has(\\"closed\\")","Missing under When we are open: Sunday, closed","When we are open mein nahi mila: Sunday, closed"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@lanternbooks.example')","The footer needs a mail link to hello@lanternbooks.example","Footer mein hello@lanternbooks.example ka mail link ho"],["js:SRC.toLowerCase().includes('#d1a869')","Use the main colour #d1a869","Mukhya rang #d1a869 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lantern Books</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1c1016; color: #f5e9dc; font: 18px/1.6 Didot, "Bodoni MT", Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 2px; background: #d1a869; color: #111111; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 2px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/cookbook.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #d1a869; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .hours div { display: flex; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid #d1a869; }
    .hours dd { margin: 0; }
    footer { padding: 40px 20px; text-align: center; background: #2a1a22; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box { border: 1px solid rgb(209 168 105 / 45%); }
  </style>
</head>
<body>
  <nav>
    <strong>Lantern Books</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>The bookshop that reads at night</h1>
    <p>Come after dinner. Leave after chapter three.</p>
    <a class="btn" href="#more">Tonight's book</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Open until one</h2>
      <p>Bring slippers.</p>
    </article>
    <article>
      <h2>Read before you buy</h2>
      <p>The chairs are part of the shop.</p>
    </article>
    <article>
      <h2>Blind date</h2>
      <p>A book in brown paper, three words on it.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Monday to Thursday</dt><dd>17 to 1</dd></div>
      <div><dt>Friday and Saturday</dt><dd>17 to 3</dd></div>
      <div><dt>Sunday</dt><dd>closed</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Lantern Books</p>
    <a href="mailto:hello@lanternbooks.example">hello@lanternbooks.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Salt and Thread', hi: 'Salt and Thread' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Salt and Thread** (a shop). Look: light, airy, sea blue. Main colour \`#0f8fb5\` on \`#f3f9fb\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Salt and Thread\`. A \`nav\` with the name and three links.
- \`h1\`: \`Clothes that like the sea\`, below it \`Linen, washed forty times before you wear it.\` and the button \`See the summer\`.
- Photo: \`photos/sea.jpg\`.
- Three points, each with a heading:
  - **Forty washes**: It is soft on the first day.
  - **Dries in an hour**: We measured.
  - **Sewn in Kochi**: By eleven people with names.
- A price list under the heading \`What it costs\`:
  - **Shirt**: ₹1,900
  - **Trousers**: ₹2,400
  - **Dress**: ₹3,200
- A \`footer\` with the mail address \`hello@saltandthread.example\`.`, hi: `**Salt and Thread** (dukaan). Look: halka, hawadar, samundari neela. Mukhya rang \`#0f8fb5\`, zameen \`#f3f9fb\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Salt and Thread\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Clothes that like the sea\`, neeche \`Linen, washed forty times before you wear it.\` aur button \`See the summer\`.
- Photo: \`photos/sea.jpg\`.
- Teen points, har ek heading ke saath:
  - **Forty washes**: It is soft on the first day.
  - **Dries in an hour**: We measured.
  - **Sewn in Kochi**: By eleven people with names.
- Heading \`What it costs\` ke neeche price list:
  - **Shirt**: ₹1,900
  - **Trousers**: ₹2,400
  - **Dress**: ₹3,200
- \`footer\` mein mail address \`hello@saltandthread.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Clothes that like the sea",["js:document.title.includes(\\"Salt and Thread\\")","The title of the page should be Salt and Thread","Page ka title Salt and Thread ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See the summer\\")","The button See the summer is missing.","Button See the summer nahi mila."],["js:has(\\"Linen, washed forty times before you wear it.\\")","This sentence is missing: Linen, washed forty times before you wear it.","Ye vaakya nahi mila: Linen, washed forty times before you wear it."],["js:SRC.includes('photos/sea.jpg')","Use the photo photos/sea.jpg","Photo photos/sea.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Forty washes\\") && has(\\"It is soft on the first day.\\")","Missing: the point \\"Forty washes\\" as a heading with its text.","Nahi mila: point \\"Forty washes\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Dries in an hour\\") && has(\\"We measured.\\")","Missing: the point \\"Dries in an hour\\" as a heading with its text.","Nahi mila: point \\"Dries in an hour\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Sewn in Kochi\\") && has(\\"By eleven people with names.\\")","Missing: the point \\"Sewn in Kochi\\" as a heading with its text.","Nahi mila: point \\"Sewn in Kochi\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Shirt\\") && has(\\"₹1,900\\")","Missing under What it costs: Shirt, ₹1,900","What it costs mein nahi mila: Shirt, ₹1,900"],["js:has(\\"Trousers\\") && has(\\"₹2,400\\")","Missing under What it costs: Trousers, ₹2,400","What it costs mein nahi mila: Trousers, ₹2,400"],["js:has(\\"Dress\\") && has(\\"₹3,200\\")","Missing under What it costs: Dress, ₹3,200","What it costs mein nahi mila: Dress, ₹3,200"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@saltandthread.example')","The footer needs a mail link to hello@saltandthread.example","Footer mein hello@saltandthread.example ka mail link ho"],["js:SRC.toLowerCase().includes('#0f8fb5')","Use the main colour #0f8fb5","Mukhya rang #0f8fb5 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Salt and Thread</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f3f9fb; color: #0c3347; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 300; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #0f8fb5; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/sea.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #0f8fb5; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #0f8fb5; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #dcedf3; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Salt and Thread</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Clothes that like the sea</h1>
    <p>Linen, washed forty times before you wear it.</p>
    <a class="btn" href="#more">See the summer</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Forty washes</h2>
      <p>It is soft on the first day.</p>
    </article>
    <article>
      <h2>Dries in an hour</h2>
      <p>We measured.</p>
    </article>
    <article>
      <h2>Sewn in Kochi</h2>
      <p>By eleven people with names.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Shirt</td><td>₹1,900</td></tr>
      <tr><td>Trousers</td><td>₹2,400</td></tr>
      <tr><td>Dress</td><td>₹3,200</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Salt and Thread</p>
    <a href="mailto:hello@saltandthread.example">hello@saltandthread.example</a>
  </footer>
</body>
</html>` } },
  ],
};
