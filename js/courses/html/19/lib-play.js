export default {
  id: 'lib-play',
  title: { en: 'Websites: Music, sport, play', hi: 'Websites: Music, khel, masti' },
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
    { h: { en: 'Sunday League', hi: 'Sunday League' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sunday League** (music, sport and play). Look: black borders, hard shadows. Main colour \`#ff5b2e\` on \`#fff6d6\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Sunday League\`. A \`nav\` with the name and three links.
- \`h1\`: \`Football for bad knees\`, below it \`A league for people over forty who still believe.\` and the button \`Find a team\`.
- Photo: \`photos/hills.jpg\`.
- Three points, each with a heading:
  - **Short halves**: Twenty minutes.
  - **Rolling changes**: As often as you must breathe.
  - **No sliding**: The knees said so.
- The opening hours under the heading \`When we are open\`:
  - **Sunday**: 7 to 10
  - **Tea**: 10 to 12
  - **Injuries**: Monday by phone
- A \`footer\` with the mail address \`hello@sundayleague.example\`.`, hi: `**Sunday League** (music, khel aur masti). Look: kaale border, sakht shadow. Mukhya rang \`#ff5b2e\`, zameen \`#fff6d6\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Sunday League\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Football for bad knees\`, neeche \`A league for people over forty who still believe.\` aur button \`Find a team\`.
- Photo: \`photos/hills.jpg\`.
- Teen points, har ek heading ke saath:
  - **Short halves**: Twenty minutes.
  - **Rolling changes**: As often as you must breathe.
  - **No sliding**: The knees said so.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Sunday**: 7 to 10
  - **Tea**: 10 to 12
  - **Injuries**: Monday by phone
- \`footer\` mein mail address \`hello@sundayleague.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Football for bad knees",["js:document.title.includes(\\"Sunday League\\")","The title of the page should be Sunday League","Page ka title Sunday League ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Find a team\\")","The button Find a team is missing.","Button Find a team nahi mila."],["js:has(\\"A league for people over forty who still believe.\\")","This sentence is missing: A league for people over forty who still believe.","Ye vaakya nahi mila: A league for people over forty who still believe."],["js:SRC.includes('photos/hills.jpg')","Use the photo photos/hills.jpg","Photo photos/hills.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Short halves\\") && has(\\"Twenty minutes.\\")","Missing: the point \\"Short halves\\" as a heading with its text.","Nahi mila: point \\"Short halves\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Rolling changes\\") && has(\\"As often as you must breathe.\\")","Missing: the point \\"Rolling changes\\" as a heading with its text.","Nahi mila: point \\"Rolling changes\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No sliding\\") && has(\\"The knees said so.\\")","Missing: the point \\"No sliding\\" as a heading with its text.","Nahi mila: point \\"No sliding\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Sunday\\") && has(\\"7 to 10\\")","Missing under When we are open: Sunday, 7 to 10","When we are open mein nahi mila: Sunday, 7 to 10"],["js:has(\\"Tea\\") && has(\\"10 to 12\\")","Missing under When we are open: Tea, 10 to 12","When we are open mein nahi mila: Tea, 10 to 12"],["js:has(\\"Injuries\\") && has(\\"Monday by phone\\")","Missing under When we are open: Injuries, Monday by phone","When we are open mein nahi mila: Injuries, Monday by phone"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@sundayleague.example')","The footer needs a mail link to hello@sundayleague.example","Footer mein hello@sundayleague.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5b2e')","Use the main colour #ff5b2e","Mukhya rang #ff5b2e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sunday League</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff6d6; color: #111111; font: 18px/1.6 "Arial Black", Impact, sans-serif; }
    h1, h2, h3 { font-weight: 900; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #ff5b2e; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/hills.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #ff5b2e; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .hours div { display: flex; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid #ff5b2e; }
    .hours dd { margin: 0; }
    footer { padding: 40px 20px; text-align: center; background: #ffffff; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box, .btn, .photo { border: 3px solid #111111; box-shadow: 7px 7px 0 #111111; }
    p, li, td { font-family: Arial, sans-serif; }
  </style>
</head>
<body>
  <nav>
    <strong>Sunday League</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Football for bad knees</h1>
    <p>A league for people over forty who still believe.</p>
    <a class="btn" href="#more">Find a team</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Short halves</h2>
      <p>Twenty minutes.</p>
    </article>
    <article>
      <h2>Rolling changes</h2>
      <p>As often as you must breathe.</p>
    </article>
    <article>
      <h2>No sliding</h2>
      <p>The knees said so.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Sunday</dt><dd>7 to 10</dd></div>
      <div><dt>Tea</dt><dd>10 to 12</dd></div>
      <div><dt>Injuries</dt><dd>Monday by phone</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Sunday League</p>
    <a href="mailto:hello@sundayleague.example">hello@sundayleague.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Board and Biscuit', hi: 'Board and Biscuit' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Board and Biscuit** (music, sport and play). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Board and Biscuit\`. A \`nav\` with the name and three links.
- \`h1\`: \`Three hundred games, one long evening\`, below it \`A cafe where nobody looks at a phone.\` and the button \`Reserve a table\`.
- Photo: \`photos/cafe.jpg\`.
- Three points, each with a heading:
  - **Three hundred games**: We explain each in two minutes.
  - **Missing piece box**: It has saved marriages.
  - **Biscuits**: Free for the loser.
- A price list under the heading \`What it costs\`:
  - **Whole evening**: ₹150
  - **Tea pot**: ₹90
  - **Game to take home**: ₹200
- A \`footer\` with the mail address \`hello@boardandbiscuit.example\`.`, hi: `**Board and Biscuit** (music, khel aur masti). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Board and Biscuit\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Three hundred games, one long evening\`, neeche \`A cafe where nobody looks at a phone.\` aur button \`Reserve a table\`.
- Photo: \`photos/cafe.jpg\`.
- Teen points, har ek heading ke saath:
  - **Three hundred games**: We explain each in two minutes.
  - **Missing piece box**: It has saved marriages.
  - **Biscuits**: Free for the loser.
- Heading \`What it costs\` ke neeche price list:
  - **Whole evening**: ₹150
  - **Tea pot**: ₹90
  - **Game to take home**: ₹200
- \`footer\` mein mail address \`hello@boardandbiscuit.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Three hundred games, one long evening",["js:document.title.includes(\\"Board and Biscuit\\")","The title of the page should be Board and Biscuit","Page ka title Board and Biscuit ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Reserve a table\\")","The button Reserve a table is missing.","Button Reserve a table nahi mila."],["js:has(\\"A cafe where nobody looks at a phone.\\")","This sentence is missing: A cafe where nobody looks at a phone.","Ye vaakya nahi mila: A cafe where nobody looks at a phone."],["js:SRC.includes('photos/cafe.jpg')","Use the photo photos/cafe.jpg","Photo photos/cafe.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Three hundred games\\") && has(\\"We explain each in two minutes.\\")","Missing: the point \\"Three hundred games\\" as a heading with its text.","Nahi mila: point \\"Three hundred games\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Missing piece box\\") && has(\\"It has saved marriages.\\")","Missing: the point \\"Missing piece box\\" as a heading with its text.","Nahi mila: point \\"Missing piece box\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Biscuits\\") && has(\\"Free for the loser.\\")","Missing: the point \\"Biscuits\\" as a heading with its text.","Nahi mila: point \\"Biscuits\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Whole evening\\") && has(\\"₹150\\")","Missing under What it costs: Whole evening, ₹150","What it costs mein nahi mila: Whole evening, ₹150"],["js:has(\\"Tea pot\\") && has(\\"₹90\\")","Missing under What it costs: Tea pot, ₹90","What it costs mein nahi mila: Tea pot, ₹90"],["js:has(\\"Game to take home\\") && has(\\"₹200\\")","Missing under What it costs: Game to take home, ₹200","What it costs mein nahi mila: Game to take home, ₹200"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@boardandbiscuit.example')","The footer needs a mail link to hello@boardandbiscuit.example","Footer mein hello@boardandbiscuit.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Board and Biscuit</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff0f6; color: #4a1f44; font: 18px/1.6 "Trebuchet MS", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff5d9e; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 34px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/cafe.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 34px; background: #ffd9e8; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #ff5d9e; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #ffd9e8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Board and Biscuit</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Three hundred games, one long evening</h1>
    <p>A cafe where nobody looks at a phone.</p>
    <a class="btn" href="#more">Reserve a table</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Three hundred games</h2>
      <p>We explain each in two minutes.</p>
    </article>
    <article class="box">
      <h2>Missing piece box</h2>
      <p>It has saved marriages.</p>
    </article>
    <article class="box">
      <h2>Biscuits</h2>
      <p>Free for the loser.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Whole evening</td><td>₹150</td></tr>
      <tr><td>Tea pot</td><td>₹90</td></tr>
      <tr><td>Game to take home</td><td>₹200</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Board and Biscuit</p>
    <a href="mailto:hello@boardandbiscuit.example">hello@boardandbiscuit.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Vinyl Verandah', hi: 'Vinyl Verandah' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Vinyl Verandah** (music, sport and play). Look: deep colour with gold lines. Main colour \`#d1a869\` on \`#1c1016\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Vinyl Verandah\`. A \`nav\` with the name and three links.
- \`h1\`: \`Records, fan, evening air\`, below it \`We play one album a night, from the first groove to the last.\` and the button \`Tonight's album\`.
- Photo: \`photos/guitar.jpg\` and \`photos/headphones.jpg\`.
- Three points, each with a heading:
  - **One album**: Both sides.
  - **No talking**: Between the songs only.
  - **Bring yours**: Thursday is open.
- The opening hours under the heading \`When we are open\`:
  - **Album**: 20
  - **Doors**: 19
  - **Closed**: Tuesday
- A \`footer\` with the mail address \`hello@vinylverandah.example\`.`, hi: `**Vinyl Verandah** (music, khel aur masti). Look: gehra rang, sunehri lines. Mukhya rang \`#d1a869\`, zameen \`#1c1016\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Vinyl Verandah\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Records, fan, evening air\`, neeche \`We play one album a night, from the first groove to the last.\` aur button \`Tonight's album\`.
- Photo: \`photos/guitar.jpg\` aur \`photos/headphones.jpg\`.
- Teen points, har ek heading ke saath:
  - **One album**: Both sides.
  - **No talking**: Between the songs only.
  - **Bring yours**: Thursday is open.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Album**: 20
  - **Doors**: 19
  - **Closed**: Tuesday
- \`footer\` mein mail address \`hello@vinylverandah.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Records, fan, evening air",["js:document.title.includes(\\"Vinyl Verandah\\")","The title of the page should be Vinyl Verandah","Page ka title Vinyl Verandah ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Tonight's album\\")","The button Tonight's album is missing.","Button Tonight's album nahi mila."],["js:has(\\"We play one album a night, from the first groove to the last.\\")","This sentence is missing: We play one album a night, from the first groove to the last.","Ye vaakya nahi mila: We play one album a night, from the first groove to the last."],["js:SRC.includes('photos/guitar.jpg')","Use the photo photos/guitar.jpg","Photo photos/guitar.jpg lagao"],["js:SRC.includes('photos/headphones.jpg')","Use the photo photos/headphones.jpg","Photo photos/headphones.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One album\\") && has(\\"Both sides.\\")","Missing: the point \\"One album\\" as a heading with its text.","Nahi mila: point \\"One album\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No talking\\") && has(\\"Between the songs only.\\")","Missing: the point \\"No talking\\" as a heading with its text.","Nahi mila: point \\"No talking\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Bring yours\\") && has(\\"Thursday is open.\\")","Missing: the point \\"Bring yours\\" as a heading with its text.","Nahi mila: point \\"Bring yours\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Album\\") && has(\\"20\\")","Missing under When we are open: Album, 20","When we are open mein nahi mila: Album, 20"],["js:has(\\"Doors\\") && has(\\"19\\")","Missing under When we are open: Doors, 19","When we are open mein nahi mila: Doors, 19"],["js:has(\\"Closed\\") && has(\\"Tuesday\\")","Missing under When we are open: Closed, Tuesday","When we are open mein nahi mila: Closed, Tuesday"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@vinylverandah.example')","The footer needs a mail link to hello@vinylverandah.example","Footer mein hello@vinylverandah.example ka mail link ho"],["js:SRC.toLowerCase().includes('#d1a869')","Use the main colour #d1a869","Mukhya rang #d1a869 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vinyl Verandah</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1c1016; color: #f5e9dc; font: 18px/1.6 Didot, "Bodoni MT", Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 2px; background: #d1a869; color: #111111; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 2px; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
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
    <strong>Vinyl Verandah</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Records, fan, evening air</h1>
      <p>We play one album a night, from the first groove to the last.</p>
      <a class="btn" href="#more">Tonight's album</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/guitar.jpg" alt="Guitar player in red light">
      <img class="photo" src="photos/headphones.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>One album</h2>
      <p>Both sides.</p>
    </article>
    <article>
      <h2>No talking</h2>
      <p>Between the songs only.</p>
    </article>
    <article>
      <h2>Bring yours</h2>
      <p>Thursday is open.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Album</dt><dd>20</dd></div>
      <div><dt>Doors</dt><dd>19</dd></div>
      <div><dt>Closed</dt><dd>Tuesday</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Vinyl Verandah</p>
    <a href="mailto:hello@vinylverandah.example">hello@vinylverandah.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Kite Season', hi: 'Kite Season' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Kite Season** (music, sport and play). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Kite Season\`. A \`nav\` with the name and three links.
- \`h1\`: \`The sky is a playground\`, below it \`Kites, thread and lessons for beginners of any age.\` and the button \`Learn to fly\`.
- Photo: \`photos/paper.jpg\`.
- Three points, each with a heading:
  - **Cotton thread**: Birds come first.
  - **Two hour lesson**: You will run a lot.
  - **Repairs**: Tape, paste and hope.
- A price list under the heading \`What it costs\`:
  - **Kite**: ₹80
  - **Thread**: ₹150
  - **Lesson**: ₹400
- A \`footer\` with the mail address \`hello@kiteseason.example\`.`, hi: `**Kite Season** (music, khel aur masti). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Kite Season\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`The sky is a playground\`, neeche \`Kites, thread and lessons for beginners of any age.\` aur button \`Learn to fly\`.
- Photo: \`photos/paper.jpg\`.
- Teen points, har ek heading ke saath:
  - **Cotton thread**: Birds come first.
  - **Two hour lesson**: You will run a lot.
  - **Repairs**: Tape, paste and hope.
- Heading \`What it costs\` ke neeche price list:
  - **Kite**: ₹80
  - **Thread**: ₹150
  - **Lesson**: ₹400
- \`footer\` mein mail address \`hello@kiteseason.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=The sky is a playground",["js:document.title.includes(\\"Kite Season\\")","The title of the page should be Kite Season","Page ka title Kite Season ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Learn to fly\\")","The button Learn to fly is missing.","Button Learn to fly nahi mila."],["js:has(\\"Kites, thread and lessons for beginners of any age.\\")","This sentence is missing: Kites, thread and lessons for beginners of any age.","Ye vaakya nahi mila: Kites, thread and lessons for beginners of any age."],["js:SRC.includes('photos/paper.jpg')","Use the photo photos/paper.jpg","Photo photos/paper.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Cotton thread\\") && has(\\"Birds come first.\\")","Missing: the point \\"Cotton thread\\" as a heading with its text.","Nahi mila: point \\"Cotton thread\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two hour lesson\\") && has(\\"You will run a lot.\\")","Missing: the point \\"Two hour lesson\\" as a heading with its text.","Nahi mila: point \\"Two hour lesson\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Repairs\\") && has(\\"Tape, paste and hope.\\")","Missing: the point \\"Repairs\\" as a heading with its text.","Nahi mila: point \\"Repairs\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Kite\\") && has(\\"₹80\\")","Missing under What it costs: Kite, ₹80","What it costs mein nahi mila: Kite, ₹80"],["js:has(\\"Thread\\") && has(\\"₹150\\")","Missing under What it costs: Thread, ₹150","What it costs mein nahi mila: Thread, ₹150"],["js:has(\\"Lesson\\") && has(\\"₹400\\")","Missing under What it costs: Lesson, ₹400","What it costs mein nahi mila: Lesson, ₹400"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@kiteseason.example')","The footer needs a mail link to hello@kiteseason.example","Footer mein hello@kiteseason.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kite Season</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #ffffff; color: #111111; font: 18px/1.6 Helvetica, Arial, sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #e1251b; color: #ffffff; text-decoration: none; }
    .hero { padding: 30px clamp(20px, 5vw, 70px); }
    h1 { font-size: clamp(42px, 14vw, 210px); line-height: 0.95; }
    .under { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin: 24px 0; }
    .hero img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 0; }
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
    <strong>Kite Season</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>The sky is a playground</h1>
    <div class="under">
      <p>Kites, thread and lessons for beginners of any age.</p>
      <a class="btn" href="#more">Learn to fly</a>
    </div>
    <img class="photo" src="photos/paper.jpg" alt="Coloured envelopes on blue">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Cotton thread</h2>
      <p>Birds come first.</p>
    </article>
    <article>
      <h2>Two hour lesson</h2>
      <p>You will run a lot.</p>
    </article>
    <article>
      <h2>Repairs</h2>
      <p>Tape, paste and hope.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Kite</td><td>₹80</td></tr>
      <tr><td>Thread</td><td>₹150</td></tr>
      <tr><td>Lesson</td><td>₹400</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Kite Season</p>
    <a href="mailto:hello@kiteseason.example">hello@kiteseason.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Climb Hall Nine', hi: 'Climb Hall Nine' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Climb Hall Nine** (music, sport and play). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Climb Hall Nine\`. A \`nav\` with the name and three links.
- \`h1\`: \`Go up, come down, smile\`, below it \`Nine metres of coloured holds for children and nervous adults.\` and the button \`First climb\`.
- Photo: \`photos/peaks.jpg\`.
- Three points, each with a heading:
  - **Soft floor**: Forty centimetres.
  - **Someone holds you**: And knows what they do.
  - **Blue is easy**: Black is not.
- A price list under the heading \`What it costs\`:
  - **Day**: ₹350
  - **Shoes**: ₹80
  - **Course**: ₹1,600
- A \`footer\` with the mail address \`hello@climbhallnine.example\`.`, hi: `**Climb Hall Nine** (music, khel aur masti). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Climb Hall Nine\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Go up, come down, smile\`, neeche \`Nine metres of coloured holds for children and nervous adults.\` aur button \`First climb\`.
- Photo: \`photos/peaks.jpg\`.
- Teen points, har ek heading ke saath:
  - **Soft floor**: Forty centimetres.
  - **Someone holds you**: And knows what they do.
  - **Blue is easy**: Black is not.
- Heading \`What it costs\` ke neeche price list:
  - **Day**: ₹350
  - **Shoes**: ₹80
  - **Course**: ₹1,600
- \`footer\` mein mail address \`hello@climbhallnine.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Go up, come down, smile",["js:document.title.includes(\\"Climb Hall Nine\\")","The title of the page should be Climb Hall Nine","Page ka title Climb Hall Nine ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"First climb\\")","The button First climb is missing.","Button First climb nahi mila."],["js:has(\\"Nine metres of coloured holds for children and nervous adults.\\")","This sentence is missing: Nine metres of coloured holds for children and nervous adults.","Ye vaakya nahi mila: Nine metres of coloured holds for children and nervous adults."],["js:SRC.includes('photos/peaks.jpg')","Use the photo photos/peaks.jpg","Photo photos/peaks.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Soft floor\\") && has(\\"Forty centimetres.\\")","Missing: the point \\"Soft floor\\" as a heading with its text.","Nahi mila: point \\"Soft floor\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Someone holds you\\") && has(\\"And knows what they do.\\")","Missing: the point \\"Someone holds you\\" as a heading with its text.","Nahi mila: point \\"Someone holds you\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Blue is easy\\") && has(\\"Black is not.\\")","Missing: the point \\"Blue is easy\\" as a heading with its text.","Nahi mila: point \\"Blue is easy\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Day\\") && has(\\"₹350\\")","Missing under What it costs: Day, ₹350","What it costs mein nahi mila: Day, ₹350"],["js:has(\\"Shoes\\") && has(\\"₹80\\")","Missing under What it costs: Shoes, ₹80","What it costs mein nahi mila: Shoes, ₹80"],["js:has(\\"Course\\") && has(\\"₹1,600\\")","Missing under What it costs: Course, ₹1,600","What it costs mein nahi mila: Course, ₹1,600"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@climbhallnine.example')","The footer needs a mail link to hello@climbhallnine.example","Footer mein hello@climbhallnine.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Climb Hall Nine</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff4e8; color: #43201a; font: 18px/1.6 "Avenir Next", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #f0562f; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 20px; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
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
    <strong>Climb Hall Nine</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Go up, come down, smile</h1>
      <p>Nine metres of coloured holds for children and nervous adults.</p>
      <a class="btn" href="#more">First climb</a>
    </div>
    <img class="photo" src="photos/peaks.jpg" alt="Rocky peaks above the clouds">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Soft floor</h2>
      <p>Forty centimetres.</p>
    </article>
    <article class="box">
      <h2>Someone holds you</h2>
      <p>And knows what they do.</p>
    </article>
    <article class="box">
      <h2>Blue is easy</h2>
      <p>Black is not.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Day</td><td>₹350</td></tr>
      <tr><td>Shoes</td><td>₹80</td></tr>
      <tr><td>Course</td><td>₹1,600</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Climb Hall Nine</p>
    <a href="mailto:hello@climbhallnine.example">hello@climbhallnine.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Deep Blue Swim', hi: 'Deep Blue Swim' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Deep Blue Swim** (music, sport and play). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Deep Blue Swim\`. A \`nav\` with the name and three links.
- \`h1\`: \`Learn to swim at any age\`, below it \`Our oldest beginner was eighty-one.\` and the button \`Ask Leela\`.
- Photo: \`photos/sea.jpg\`.
- Three points, each with a heading:
  - **Warm water**: Thirty-one degrees.
  - **Four in a group**: And one teacher in the water.
  - **First your face**: Then everything else.
- The way in three steps under the heading \`How it goes\`:
  - **Breathe out under water**
  - **Float like a leaf**
  - **Swim to the other side**
- A \`footer\` with the mail address \`hello@deepblueswim.example\`.`, hi: `**Deep Blue Swim** (music, khel aur masti). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Deep Blue Swim\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Learn to swim at any age\`, neeche \`Our oldest beginner was eighty-one.\` aur button \`Ask Leela\`.
- Photo: \`photos/sea.jpg\`.
- Teen points, har ek heading ke saath:
  - **Warm water**: Thirty-one degrees.
  - **Four in a group**: And one teacher in the water.
  - **First your face**: Then everything else.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Breathe out under water**
  - **Float like a leaf**
  - **Swim to the other side**
- \`footer\` mein mail address \`hello@deepblueswim.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Learn to swim at any age",["js:document.title.includes(\\"Deep Blue Swim\\")","The title of the page should be Deep Blue Swim","Page ka title Deep Blue Swim ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Ask Leela\\")","The button Ask Leela is missing.","Button Ask Leela nahi mila."],["js:has(\\"Our oldest beginner was eighty-one.\\")","This sentence is missing: Our oldest beginner was eighty-one.","Ye vaakya nahi mila: Our oldest beginner was eighty-one."],["js:SRC.includes('photos/sea.jpg')","Use the photo photos/sea.jpg","Photo photos/sea.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Warm water\\") && has(\\"Thirty-one degrees.\\")","Missing: the point \\"Warm water\\" as a heading with its text.","Nahi mila: point \\"Warm water\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Four in a group\\") && has(\\"And one teacher in the water.\\")","Missing: the point \\"Four in a group\\" as a heading with its text.","Nahi mila: point \\"Four in a group\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"First your face\\") && has(\\"Then everything else.\\")","Missing: the point \\"First your face\\" as a heading with its text.","Nahi mila: point \\"First your face\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Breathe out under water\\")","Missing under How it goes: Breathe out under water","How it goes mein nahi mila: Breathe out under water"],["js:has(\\"Float like a leaf\\")","Missing under How it goes: Float like a leaf","How it goes mein nahi mila: Float like a leaf"],["js:has(\\"Swim to the other side\\")","Missing under How it goes: Swim to the other side","How it goes mein nahi mila: Swim to the other side"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@deepblueswim.example')","The footer needs a mail link to hello@deepblueswim.example","Footer mein hello@deepblueswim.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Deep Blue Swim</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #07111f; color: #e3edf9; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #39d0ff; color: #111111; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 14px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/sea.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #39d0ff; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #39d0ff; color: #111111; }
    footer { padding: 40px 20px; text-align: center; background: #0e1c30; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#0e1c30 1px, transparent 1px) 0 0 / 100% 48px, linear-gradient(90deg, #0e1c30 1px, #07111f 1px) 0 0 / 48px 100%; }
    .box { border: 1px solid #1d3354; }
  </style>
</head>
<body>
  <nav>
    <strong>Deep Blue Swim</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Learn to swim at any age</h1>
    <p>Our oldest beginner was eighty-one.</p>
    <a class="btn" href="#more">Ask Leela</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Warm water</h2>
      <p>Thirty-one degrees.</p>
    </article>
    <article>
      <h2>Four in a group</h2>
      <p>And one teacher in the water.</p>
    </article>
    <article>
      <h2>First your face</h2>
      <p>Then everything else.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Breathe out under water</li>
      <li>Float like a leaf</li>
      <li>Swim to the other side</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Deep Blue Swim</p>
    <a href="mailto:hello@deepblueswim.example">hello@deepblueswim.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Corner Chess', hi: 'Corner Chess' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Corner Chess** (music, sport and play). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Corner Chess\`. A \`nav\` with the name and three links.
- \`h1\`: \`A board on every corner\`, below it \`Forty tables under trees. Bring nothing but time.\` and the button \`Nearest table\`.
- Photo: \`photos/pencils.jpg\`.
- Three points, each with a heading:
  - **Always open**: The pieces are chained, sorry.
  - **Old masters**: Uncle Bose has lost twice since 2009.
  - **Children first**: From four to six.
- The opening hours under the heading \`When we are open\`:
  - **Children**: 16 to 18
  - **Everybody**: 18 to 22
  - **Uncle Bose**: always
- A \`footer\` with the mail address \`hello@cornerchess.example\`.`, hi: `**Corner Chess** (music, khel aur masti). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Corner Chess\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A board on every corner\`, neeche \`Forty tables under trees. Bring nothing but time.\` aur button \`Nearest table\`.
- Photo: \`photos/pencils.jpg\`.
- Teen points, har ek heading ke saath:
  - **Always open**: The pieces are chained, sorry.
  - **Old masters**: Uncle Bose has lost twice since 2009.
  - **Children first**: From four to six.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Children**: 16 to 18
  - **Everybody**: 18 to 22
  - **Uncle Bose**: always
- \`footer\` mein mail address \`hello@cornerchess.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A board on every corner",["js:document.title.includes(\\"Corner Chess\\")","The title of the page should be Corner Chess","Page ka title Corner Chess ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Nearest table\\")","The button Nearest table is missing.","Button Nearest table nahi mila."],["js:has(\\"Forty tables under trees. Bring nothing but time.\\")","This sentence is missing: Forty tables under trees. Bring nothing but time.","Ye vaakya nahi mila: Forty tables under trees. Bring nothing but time."],["js:SRC.includes('photos/pencils.jpg')","Use the photo photos/pencils.jpg","Photo photos/pencils.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Always open\\") && has(\\"The pieces are chained, sorry.\\")","Missing: the point \\"Always open\\" as a heading with its text.","Nahi mila: point \\"Always open\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Old masters\\") && has(\\"Uncle Bose has lost twice since 2009.\\")","Missing: the point \\"Old masters\\" as a heading with its text.","Nahi mila: point \\"Old masters\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Children first\\") && has(\\"From four to six.\\")","Missing: the point \\"Children first\\" as a heading with its text.","Nahi mila: point \\"Children first\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Children\\") && has(\\"16 to 18\\")","Missing under When we are open: Children, 16 to 18","When we are open mein nahi mila: Children, 16 to 18"],["js:has(\\"Everybody\\") && has(\\"18 to 22\\")","Missing under When we are open: Everybody, 18 to 22","When we are open mein nahi mila: Everybody, 18 to 22"],["js:has(\\"Uncle Bose\\") && has(\\"always\\")","Missing under When we are open: Uncle Bose, always","When we are open mein nahi mila: Uncle Bose, always"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@cornerchess.example')","The footer needs a mail link to hello@cornerchess.example","Footer mein hello@cornerchess.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Corner Chess</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #ffffff; color: #111111; font: 18px/1.6 Helvetica, Arial, sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #e1251b; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 0; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/pencils.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 0; background: #f1f1f1; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .hours div { display: flex; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid #e1251b; }
    .hours dd { margin: 0; }
    footer { padding: 40px 20px; text-align: center; background: #f1f1f1; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1 { letter-spacing: -0.05em; line-height: 0.92; }
  </style>
</head>
<body>
  <nav>
    <strong>Corner Chess</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>A board on every corner</h1>
    <p>Forty tables under trees. Bring nothing but time.</p>
    <a class="btn" href="#more">Nearest table</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Always open</h2>
      <p>The pieces are chained, sorry.</p>
    </article>
    <article class="box">
      <h2>Old masters</h2>
      <p>Uncle Bose has lost twice since 2009.</p>
    </article>
    <article class="box">
      <h2>Children first</h2>
      <p>From four to six.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Children</dt><dd>16 to 18</dd></div>
      <div><dt>Everybody</dt><dd>18 to 22</dd></div>
      <div><dt>Uncle Bose</dt><dd>always</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Corner Chess</p>
    <a href="mailto:hello@cornerchess.example">hello@cornerchess.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Sky Lab Trampoline', hi: 'Sky Lab Trampoline' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sky Lab Trampoline** (music, sport and play). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Sky Lab Trampoline\`. A \`nav\` with the name and three links.
- \`h1\`: \`Jump until you forget your name\`, below it \`Thirty beds, one foam pit and very good socks.\` and the button \`Take an hour\`.
- Photo: \`photos/rocket.jpg\` and \`photos/moon.jpg\`.
- Three points, each with a heading:
  - **Socks included**: They grip.
  - **Quiet hour**: Low music on Tuesday morning.
  - **Grandparents jump free**: Really.
- A price list under the heading \`What it costs\`:
  - **One hour**: ₹350
  - **Family of four**: ₹1,200
  - **Birthday for ten**: ₹3,900
- A \`footer\` with the mail address \`hello@skylabtrampoline.example\`.`, hi: `**Sky Lab Trampoline** (music, khel aur masti). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Sky Lab Trampoline\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Jump until you forget your name\`, neeche \`Thirty beds, one foam pit and very good socks.\` aur button \`Take an hour\`.
- Photo: \`photos/rocket.jpg\` aur \`photos/moon.jpg\`.
- Teen points, har ek heading ke saath:
  - **Socks included**: They grip.
  - **Quiet hour**: Low music on Tuesday morning.
  - **Grandparents jump free**: Really.
- Heading \`What it costs\` ke neeche price list:
  - **One hour**: ₹350
  - **Family of four**: ₹1,200
  - **Birthday for ten**: ₹3,900
- \`footer\` mein mail address \`hello@skylabtrampoline.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Jump until you forget your name",["js:document.title.includes(\\"Sky Lab Trampoline\\")","The title of the page should be Sky Lab Trampoline","Page ka title Sky Lab Trampoline ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Take an hour\\")","The button Take an hour is missing.","Button Take an hour nahi mila."],["js:has(\\"Thirty beds, one foam pit and very good socks.\\")","This sentence is missing: Thirty beds, one foam pit and very good socks.","Ye vaakya nahi mila: Thirty beds, one foam pit and very good socks."],["js:SRC.includes('photos/rocket.jpg')","Use the photo photos/rocket.jpg","Photo photos/rocket.jpg lagao"],["js:SRC.includes('photos/moon.jpg')","Use the photo photos/moon.jpg","Photo photos/moon.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Socks included\\") && has(\\"They grip.\\")","Missing: the point \\"Socks included\\" as a heading with its text.","Nahi mila: point \\"Socks included\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Quiet hour\\") && has(\\"Low music on Tuesday morning.\\")","Missing: the point \\"Quiet hour\\" as a heading with its text.","Nahi mila: point \\"Quiet hour\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Grandparents jump free\\") && has(\\"Really.\\")","Missing: the point \\"Grandparents jump free\\" as a heading with its text.","Nahi mila: point \\"Grandparents jump free\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"One hour\\") && has(\\"₹350\\")","Missing under What it costs: One hour, ₹350","What it costs mein nahi mila: One hour, ₹350"],["js:has(\\"Family of four\\") && has(\\"₹1,200\\")","Missing under What it costs: Family of four, ₹1,200","What it costs mein nahi mila: Family of four, ₹1,200"],["js:has(\\"Birthday for ten\\") && has(\\"₹3,900\\")","Missing under What it costs: Birthday for ten, ₹3,900","What it costs mein nahi mila: Birthday for ten, ₹3,900"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@skylabtrampoline.example')","The footer needs a mail link to hello@skylabtrampoline.example","Footer mein hello@skylabtrampoline.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sky Lab Trampoline</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff0f6; color: #4a1f44; font: 18px/1.6 "Trebuchet MS", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff5d9e; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 34px; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #ff5d9e; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #ff5d9e; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #ffd9e8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Sky Lab Trampoline</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Jump until you forget your name</h1>
      <p>Thirty beds, one foam pit and very good socks.</p>
      <a class="btn" href="#more">Take an hour</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/rocket.jpg" alt="Rocket on the launch pad at dusk">
      <img class="photo" src="photos/moon.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Socks included</h2>
      <p>They grip.</p>
    </article>
    <article>
      <h2>Quiet hour</h2>
      <p>Low music on Tuesday morning.</p>
    </article>
    <article>
      <h2>Grandparents jump free</h2>
      <p>Really.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>One hour</td><td>₹350</td></tr>
      <tr><td>Family of four</td><td>₹1,200</td></tr>
      <tr><td>Birthday for ten</td><td>₹3,900</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Sky Lab Trampoline</p>
    <a href="mailto:hello@skylabtrampoline.example">hello@skylabtrampoline.example</a>
  </footer>
</body>
</html>` } },
  ],
};
