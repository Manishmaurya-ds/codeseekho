export default {
  id: 'lib-stay-1',
  title: { en: 'Websites: Places to stay 1', hi: 'Websites: Rukne ki jagah 1' },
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
    { h: { en: 'Aruna Stay', hi: 'Aruna Stay' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Aruna Stay** (a place to stay). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Aruna Stay\`. A \`nav\` with the name and three links.
- \`h1\`: \`Wake up above the clouds\`, below it \`Five rooms on a ridge, and a cook who sings.\` and the button \`Look at the rooms\`.
- Photo: \`photos/hills-fog.jpg\`.
- Three points, each with a heading:
  - **Five rooms**: So we know your name.
  - **Fire at six**: Bring a story.
  - **No television**: The valley changes every minute.
- A price list under the heading \`What it costs\`:
  - **Room for two**: ₹4,200
  - **Tent with bed**: ₹2,600
  - **Dinner**: ₹550
- A \`footer\` with the mail address \`hello@arunastay.example\`.`, hi: `**Aruna Stay** (rukne ki jagah). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Aruna Stay\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Wake up above the clouds\`, neeche \`Five rooms on a ridge, and a cook who sings.\` aur button \`Look at the rooms\`.
- Photo: \`photos/hills-fog.jpg\`.
- Teen points, har ek heading ke saath:
  - **Five rooms**: So we know your name.
  - **Fire at six**: Bring a story.
  - **No television**: The valley changes every minute.
- Heading \`What it costs\` ke neeche price list:
  - **Room for two**: ₹4,200
  - **Tent with bed**: ₹2,600
  - **Dinner**: ₹550
- \`footer\` mein mail address \`hello@arunastay.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Wake up above the clouds",["js:document.title.includes(\\"Aruna Stay\\")","The title of the page should be Aruna Stay","Page ka title Aruna Stay ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Look at the rooms\\")","The button Look at the rooms is missing.","Button Look at the rooms nahi mila."],["js:has(\\"Five rooms on a ridge, and a cook who sings.\\")","This sentence is missing: Five rooms on a ridge, and a cook who sings.","Ye vaakya nahi mila: Five rooms on a ridge, and a cook who sings."],["js:SRC.includes('photos/hills-fog.jpg')","Use the photo photos/hills-fog.jpg","Photo photos/hills-fog.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Five rooms\\") && has(\\"So we know your name.\\")","Missing: the point \\"Five rooms\\" as a heading with its text.","Nahi mila: point \\"Five rooms\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Fire at six\\") && has(\\"Bring a story.\\")","Missing: the point \\"Fire at six\\" as a heading with its text.","Nahi mila: point \\"Fire at six\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No television\\") && has(\\"The valley changes every minute.\\")","Missing: the point \\"No television\\" as a heading with its text.","Nahi mila: point \\"No television\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Room for two\\") && has(\\"₹4,200\\")","Missing under What it costs: Room for two, ₹4,200","What it costs mein nahi mila: Room for two, ₹4,200"],["js:has(\\"Tent with bed\\") && has(\\"₹2,600\\")","Missing under What it costs: Tent with bed, ₹2,600","What it costs mein nahi mila: Tent with bed, ₹2,600"],["js:has(\\"Dinner\\") && has(\\"₹550\\")","Missing under What it costs: Dinner, ₹550","What it costs mein nahi mila: Dinner, ₹550"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@arunastay.example')","The footer needs a mail link to hello@arunastay.example","Footer mein hello@arunastay.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna Stay</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef3ea; color: #1f3527; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #4e8a55; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/hills-fog.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #4e8a55; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #4e8a55; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #dbe7d5; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Aruna Stay</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Wake up above the clouds</h1>
    <p>Five rooms on a ridge, and a cook who sings.</p>
    <a class="btn" href="#more">Look at the rooms</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Five rooms</h2>
      <p>So we know your name.</p>
    </article>
    <article>
      <h2>Fire at six</h2>
      <p>Bring a story.</p>
    </article>
    <article>
      <h2>No television</h2>
      <p>The valley changes every minute.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Room for two</td><td>₹4,200</td></tr>
      <tr><td>Tent with bed</td><td>₹2,600</td></tr>
      <tr><td>Dinner</td><td>₹550</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Aruna Stay</p>
    <a href="mailto:hello@arunastay.example">hello@arunastay.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Lighthouse Nine', hi: 'Lighthouse Nine' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Lighthouse Nine** (a place to stay). Look: light, airy, sea blue. Main colour \`#0f8fb5\` on \`#f3f9fb\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Lighthouse Nine\`. A \`nav\` with the name and three links.
- \`h1\`: \`Sleep where the ships look\`, below it \`An old lighthouse with a round bedroom.\` and the button \`Ask for a night\`.
- Photo: \`photos/sea.jpg\`.
- Three points, each with a heading:
  - **Round room**: Bring no square furniture.
  - **112 steps**: Breakfast comes up by rope.
  - **The lamp still turns**: Curtains are thick.
- Questions that unfold under the heading \`Good to know\`:
  - **Is there internet?** Weak, on purpose.
  - **Can children come?** From six years on.
  - **When is the sea calm?** October to March.
- A \`footer\` with the mail address \`hello@lighthousenine.example\`.`, hi: `**Lighthouse Nine** (rukne ki jagah). Look: halka, hawadar, samundari neela. Mukhya rang \`#0f8fb5\`, zameen \`#f3f9fb\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Lighthouse Nine\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Sleep where the ships look\`, neeche \`An old lighthouse with a round bedroom.\` aur button \`Ask for a night\`.
- Photo: \`photos/sea.jpg\`.
- Teen points, har ek heading ke saath:
  - **Round room**: Bring no square furniture.
  - **112 steps**: Breakfast comes up by rope.
  - **The lamp still turns**: Curtains are thick.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Is there internet?** Weak, on purpose.
  - **Can children come?** From six years on.
  - **When is the sea calm?** October to March.
- \`footer\` mein mail address \`hello@lighthousenine.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Sleep where the ships look",["js:document.title.includes(\\"Lighthouse Nine\\")","The title of the page should be Lighthouse Nine","Page ka title Lighthouse Nine ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Ask for a night\\")","The button Ask for a night is missing.","Button Ask for a night nahi mila."],["js:has(\\"An old lighthouse with a round bedroom.\\")","This sentence is missing: An old lighthouse with a round bedroom.","Ye vaakya nahi mila: An old lighthouse with a round bedroom."],["js:SRC.includes('photos/sea.jpg')","Use the photo photos/sea.jpg","Photo photos/sea.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Round room\\") && has(\\"Bring no square furniture.\\")","Missing: the point \\"Round room\\" as a heading with its text.","Nahi mila: point \\"Round room\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"112 steps\\") && has(\\"Breakfast comes up by rope.\\")","Missing: the point \\"112 steps\\" as a heading with its text.","Nahi mila: point \\"112 steps\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"The lamp still turns\\") && has(\\"Curtains are thick.\\")","Missing: the point \\"The lamp still turns\\" as a heading with its text.","Nahi mila: point \\"The lamp still turns\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Is there internet?\\") && has(\\"Weak, on purpose.\\")","Missing under Good to know: Is there internet?, Weak, on purpose.","Good to know mein nahi mila: Is there internet?, Weak, on purpose."],["js:has(\\"Can children come?\\") && has(\\"From six years on.\\")","Missing under Good to know: Can children come?, From six years on.","Good to know mein nahi mila: Can children come?, From six years on."],["js:has(\\"When is the sea calm?\\") && has(\\"October to March.\\")","Missing under Good to know: When is the sea calm?, October to March.","Good to know mein nahi mila: When is the sea calm?, October to March."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@lighthousenine.example')","The footer needs a mail link to hello@lighthousenine.example","Footer mein hello@lighthousenine.example ka mail link ho"],["js:SRC.toLowerCase().includes('#0f8fb5')","Use the main colour #0f8fb5","Mukhya rang #0f8fb5 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lighthouse Nine</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f3f9fb; color: #0c3347; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 300; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #0f8fb5; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 16px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/sea.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #0f8fb5; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    details { border-bottom: 1px solid #0f8fb5; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #dcedf3; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Lighthouse Nine</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Sleep where the ships look</h1>
    <p>An old lighthouse with a round bedroom.</p>
    <a class="btn" href="#more">Ask for a night</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Round room</h2>
      <p>Bring no square furniture.</p>
    </article>
    <article>
      <h2>112 steps</h2>
      <p>Breakfast comes up by rope.</p>
    </article>
    <article>
      <h2>The lamp still turns</h2>
      <p>Curtains are thick.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Is there internet?</summary><p>Weak, on purpose.</p></details>
    <details name="faq"><summary>Can children come?</summary><p>From six years on.</p></details>
    <details name="faq"><summary>When is the sea calm?</summary><p>October to March.</p></details>
  </section>
  <footer id="contact">
    <p>Lighthouse Nine</p>
    <a href="mailto:hello@lighthousenine.example">hello@lighthousenine.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Casa Laterite', hi: 'Casa Laterite' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Casa Laterite** (a place to stay). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: a wide photo, and a card with the text that overlaps it.

- Title of the page: \`Casa Laterite\`. A \`nav\` with the name and three links.
- \`h1\`: \`Red walls, cold floors, blue pool\`, below it \`A house from 1910 with a very new kitchen.\` and the button \`See the house\`.
- Photo: \`photos/villa.jpg\`.
- Three points, each with a heading:
  - **Old walls**: Half a metre thick, always cool.
  - **New kitchen**: Cook, or let Beena cook.
  - **Pool for ten**: And quiet after ten.
- Three big numbers under the heading \`In numbers\`:
  - **1910**: built
  - **4**: rooms
  - **300**: steps to the beach
- A \`footer\` with the mail address \`hello@casalaterite.example\`.`, hi: `**Casa Laterite** (rukne ki jagah). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: chaudi photo, aur text ka card jo uspar chadha hai.

- Page ka title: \`Casa Laterite\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Red walls, cold floors, blue pool\`, neeche \`A house from 1910 with a very new kitchen.\` aur button \`See the house\`.
- Photo: \`photos/villa.jpg\`.
- Teen points, har ek heading ke saath:
  - **Old walls**: Half a metre thick, always cool.
  - **New kitchen**: Cook, or let Beena cook.
  - **Pool for ten**: And quiet after ten.
- Heading \`In numbers\` ke neeche teen bade number:
  - **1910**: built
  - **4**: rooms
  - **300**: steps to the beach
- \`footer\` mein mail address \`hello@casalaterite.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Red walls, cold floors, blue pool",["js:document.title.includes(\\"Casa Laterite\\")","The title of the page should be Casa Laterite","Page ka title Casa Laterite ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See the house\\")","The button See the house is missing.","Button See the house nahi mila."],["js:has(\\"A house from 1910 with a very new kitchen.\\")","This sentence is missing: A house from 1910 with a very new kitchen.","Ye vaakya nahi mila: A house from 1910 with a very new kitchen."],["js:SRC.includes('photos/villa.jpg')","Use the photo photos/villa.jpg","Photo photos/villa.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Old walls\\") && has(\\"Half a metre thick, always cool.\\")","Missing: the point \\"Old walls\\" as a heading with its text.","Nahi mila: point \\"Old walls\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"New kitchen\\") && has(\\"Cook, or let Beena cook.\\")","Missing: the point \\"New kitchen\\" as a heading with its text.","Nahi mila: point \\"New kitchen\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Pool for ten\\") && has(\\"And quiet after ten.\\")","Missing: the point \\"Pool for ten\\" as a heading with its text.","Nahi mila: point \\"Pool for ten\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"1910\\") && has(\\"built\\")","Missing under In numbers: 1910, built","In numbers mein nahi mila: 1910, built"],["js:has(\\"4\\") && has(\\"rooms\\")","Missing under In numbers: 4, rooms","In numbers mein nahi mila: 4, rooms"],["js:has(\\"300\\") && has(\\"steps to the beach\\")","Missing under In numbers: 300, steps to the beach","In numbers mein nahi mila: 300, steps to the beach"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@casalaterite.example')","The footer needs a mail link to hello@casalaterite.example","Footer mein hello@casalaterite.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Casa Laterite</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff4e8; color: #43201a; font: 18px/1.6 "Avenir Next", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #f0562f; color: #ffffff; text-decoration: none; }
    .hero img { display: block; width: 100%; height: 60vh; object-fit: cover; }
    .hero .box { position: relative; max-width: 760px; margin: -110px 20px 0 clamp(20px, 6vw, 90px); padding: clamp(24px, 5vw, 56px); background: #fff4e8; }
    h1 { font-size: clamp(36px, 7vw, 76px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 20px; background: #ffdfc2; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #f0562f; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #ffdfc2; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#ffe3c4, #fff4e8 60%, #ffd0c0); }
  </style>
</head>
<body>
  <nav>
    <strong>Casa Laterite</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <img class="photo" src="photos/villa.jpg" alt="Modern house with a pool at dusk">
    <div class="box">
      <h1>Red walls, cold floors, blue pool</h1>
      <p>A house from 1910 with a very new kitchen.</p>
      <a class="btn" href="#more">See the house</a>
    </div>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Old walls</h2>
      <p>Half a metre thick, always cool.</p>
    </article>
    <article class="box">
      <h2>New kitchen</h2>
      <p>Cook, or let Beena cook.</p>
    </article>
    <article class="box">
      <h2>Pool for ten</h2>
      <p>And quiet after ten.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>1910</dt><dd>built</dd></div>
      <div><dt>4</dt><dd>rooms</dd></div>
      <div><dt>300</dt><dd>steps to the beach</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Casa Laterite</p>
    <a href="mailto:hello@casalaterite.example">hello@casalaterite.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Pine Cabin Co.', hi: 'Pine Cabin Co.' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Pine Cabin Co.** (a place to stay). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Pine Cabin Co.\`. A \`nav\` with the name and three links.
- \`h1\`: \`A cabin, a stove, a very big silence\`, below it \`Twelve wooden cabins, each out of sight of the others.\` and the button \`Pick a cabin\`.
- Photo: \`photos/forest.jpg\`.
- Three points, each with a heading:
  - **Wood is chopped**: You only light it.
  - **Kitchen box**: Eggs, bread, coffee, a pan.
  - **No reception**: You get a code and a map.
- The way in three steps under the heading \`How it goes\`:
  - **Choose your week**
  - **We send code and map**
  - **Leave the key in the pan**
- A \`footer\` with the mail address \`hello@pinecabinco.example\`.`, hi: `**Pine Cabin Co.** (rukne ki jagah). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Pine Cabin Co.\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A cabin, a stove, a very big silence\`, neeche \`Twelve wooden cabins, each out of sight of the others.\` aur button \`Pick a cabin\`.
- Photo: \`photos/forest.jpg\`.
- Teen points, har ek heading ke saath:
  - **Wood is chopped**: You only light it.
  - **Kitchen box**: Eggs, bread, coffee, a pan.
  - **No reception**: You get a code and a map.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Choose your week**
  - **We send code and map**
  - **Leave the key in the pan**
- \`footer\` mein mail address \`hello@pinecabinco.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A cabin, a stove, a very big silence",["js:document.title.includes(\\"Pine Cabin Co.\\")","The title of the page should be Pine Cabin Co.","Page ka title Pine Cabin Co. ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Pick a cabin\\")","The button Pick a cabin is missing.","Button Pick a cabin nahi mila."],["js:has(\\"Twelve wooden cabins, each out of sight of the others.\\")","This sentence is missing: Twelve wooden cabins, each out of sight of the others.","Ye vaakya nahi mila: Twelve wooden cabins, each out of sight of the others."],["js:SRC.includes('photos/forest.jpg')","Use the photo photos/forest.jpg","Photo photos/forest.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Wood is chopped\\") && has(\\"You only light it.\\")","Missing: the point \\"Wood is chopped\\" as a heading with its text.","Nahi mila: point \\"Wood is chopped\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Kitchen box\\") && has(\\"Eggs, bread, coffee, a pan.\\")","Missing: the point \\"Kitchen box\\" as a heading with its text.","Nahi mila: point \\"Kitchen box\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No reception\\") && has(\\"You get a code and a map.\\")","Missing: the point \\"No reception\\" as a heading with its text.","Nahi mila: point \\"No reception\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Choose your week\\")","Missing under How it goes: Choose your week","How it goes mein nahi mila: Choose your week"],["js:has(\\"We send code and map\\")","Missing under How it goes: We send code and map","How it goes mein nahi mila: We send code and map"],["js:has(\\"Leave the key in the pan\\")","Missing under How it goes: Leave the key in the pan","How it goes mein nahi mila: Leave the key in the pan"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@pinecabinco.example')","The footer needs a mail link to hello@pinecabinco.example","Footer mein hello@pinecabinco.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pine Cabin Co.</title>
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
    .feat article { border-top: 2px solid #c9a45c; padding-top: 18px; }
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
    <strong>Pine Cabin Co.</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>A cabin, a stove, a very big silence</h1>
    <div class="under">
      <p>Twelve wooden cabins, each out of sight of the others.</p>
      <a class="btn" href="#more">Pick a cabin</a>
    </div>
    <img class="photo" src="photos/forest.jpg" alt="Dark forest in the fog">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Wood is chopped</h2>
      <p>You only light it.</p>
    </article>
    <article>
      <h2>Kitchen box</h2>
      <p>Eggs, bread, coffee, a pan.</p>
    </article>
    <article>
      <h2>No reception</h2>
      <p>You get a code and a map.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Choose your week</li>
      <li>We send code and map</li>
      <li>Leave the key in the pan</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Pine Cabin Co.</p>
    <a href="mailto:hello@pinecabinco.example">hello@pinecabinco.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Desert Tents', hi: 'Desert Tents' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Desert Tents** (a place to stay). Look: deep colour with gold lines. Main colour \`#d1a869\` on \`#1c1016\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Desert Tents\`. A \`nav\` with the name and three links.
- \`h1\`: \`A thousand stars, counted\`, below it \`Four tents, two camels and an astronomer.\` and the button \`Plan the night\`.
- Photo: \`photos/stars.jpg\`.
- Three points, each with a heading:
  - **Telescope at nine**: Saturn has never missed a date.
  - **Warm beds**: Desert nights are cold.
  - **Camel to breakfast**: Slow is the point.
- A price list under the heading \`What it costs\`:
  - **Night for two**: ₹6,800
  - **Telescope hour**: ₹600
  - **Camel walk**: ₹900
- A \`footer\` with the mail address \`hello@deserttents.example\`.`, hi: `**Desert Tents** (rukne ki jagah). Look: gehra rang, sunehri lines. Mukhya rang \`#d1a869\`, zameen \`#1c1016\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Desert Tents\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A thousand stars, counted\`, neeche \`Four tents, two camels and an astronomer.\` aur button \`Plan the night\`.
- Photo: \`photos/stars.jpg\`.
- Teen points, har ek heading ke saath:
  - **Telescope at nine**: Saturn has never missed a date.
  - **Warm beds**: Desert nights are cold.
  - **Camel to breakfast**: Slow is the point.
- Heading \`What it costs\` ke neeche price list:
  - **Night for two**: ₹6,800
  - **Telescope hour**: ₹600
  - **Camel walk**: ₹900
- \`footer\` mein mail address \`hello@deserttents.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A thousand stars, counted",["js:document.title.includes(\\"Desert Tents\\")","The title of the page should be Desert Tents","Page ka title Desert Tents ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Plan the night\\")","The button Plan the night is missing.","Button Plan the night nahi mila."],["js:has(\\"Four tents, two camels and an astronomer.\\")","This sentence is missing: Four tents, two camels and an astronomer.","Ye vaakya nahi mila: Four tents, two camels and an astronomer."],["js:SRC.includes('photos/stars.jpg')","Use the photo photos/stars.jpg","Photo photos/stars.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Telescope at nine\\") && has(\\"Saturn has never missed a date.\\")","Missing: the point \\"Telescope at nine\\" as a heading with its text.","Nahi mila: point \\"Telescope at nine\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Warm beds\\") && has(\\"Desert nights are cold.\\")","Missing: the point \\"Warm beds\\" as a heading with its text.","Nahi mila: point \\"Warm beds\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Camel to breakfast\\") && has(\\"Slow is the point.\\")","Missing: the point \\"Camel to breakfast\\" as a heading with its text.","Nahi mila: point \\"Camel to breakfast\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Night for two\\") && has(\\"₹6,800\\")","Missing under What it costs: Night for two, ₹6,800","What it costs mein nahi mila: Night for two, ₹6,800"],["js:has(\\"Telescope hour\\") && has(\\"₹600\\")","Missing under What it costs: Telescope hour, ₹600","What it costs mein nahi mila: Telescope hour, ₹600"],["js:has(\\"Camel walk\\") && has(\\"₹900\\")","Missing under What it costs: Camel walk, ₹900","What it costs mein nahi mila: Camel walk, ₹900"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@deserttents.example')","The footer needs a mail link to hello@deserttents.example","Footer mein hello@deserttents.example ka mail link ho"],["js:SRC.toLowerCase().includes('#d1a869')","Use the main colour #d1a869","Mukhya rang #d1a869 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Desert Tents</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1c1016; color: #f5e9dc; font: 18px/1.6 Didot, "Bodoni MT", Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 2px; background: #d1a869; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/stars.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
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
    <strong>Desert Tents</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>A thousand stars, counted</h1>
    <p>Four tents, two camels and an astronomer.</p>
    <a class="btn" href="#more">Plan the night</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Telescope at nine</h2>
      <p>Saturn has never missed a date.</p>
    </article>
    <article>
      <h2>Warm beds</h2>
      <p>Desert nights are cold.</p>
    </article>
    <article>
      <h2>Camel to breakfast</h2>
      <p>Slow is the point.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Night for two</td><td>₹6,800</td></tr>
      <tr><td>Telescope hour</td><td>₹600</td></tr>
      <tr><td>Camel walk</td><td>₹900</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Desert Tents</p>
    <a href="mailto:hello@deserttents.example">hello@deserttents.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Room Forty', hi: 'Room Forty' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Room Forty** (a place to stay). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Room Forty\`. A \`nav\` with the name and three links.
- \`h1\`: \`A hotel for people who work\`, below it \`Real desks, strong internet, good coffee and early breakfast.\` and the button \`Book a desk with bed\`.
- Photo: \`photos/workspace.jpg\`.
- Three points, each with a heading:
  - **Real desk**: 160 centimetres wide.
  - **Breakfast from five**: Trains do not wait.
  - **Ironed in an hour**: One shirt a day is free.
- A price list under the heading \`What it costs\`:
  - **Single**: ₹2,900
  - **Double**: ₹3,600
  - **Day desk**: ₹700
- A \`footer\` with the mail address \`hello@roomforty.example\`.`, hi: `**Room Forty** (rukne ki jagah). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Room Forty\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A hotel for people who work\`, neeche \`Real desks, strong internet, good coffee and early breakfast.\` aur button \`Book a desk with bed\`.
- Photo: \`photos/workspace.jpg\`.
- Teen points, har ek heading ke saath:
  - **Real desk**: 160 centimetres wide.
  - **Breakfast from five**: Trains do not wait.
  - **Ironed in an hour**: One shirt a day is free.
- Heading \`What it costs\` ke neeche price list:
  - **Single**: ₹2,900
  - **Double**: ₹3,600
  - **Day desk**: ₹700
- \`footer\` mein mail address \`hello@roomforty.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A hotel for people who work",["js:document.title.includes(\\"Room Forty\\")","The title of the page should be Room Forty","Page ka title Room Forty ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Book a desk with bed\\")","The button Book a desk with bed is missing.","Button Book a desk with bed nahi mila."],["js:has(\\"Real desks, strong internet, good coffee and early breakfast.\\")","This sentence is missing: Real desks, strong internet, good coffee and early breakfast.","Ye vaakya nahi mila: Real desks, strong internet, good coffee and early breakfast."],["js:SRC.includes('photos/workspace.jpg')","Use the photo photos/workspace.jpg","Photo photos/workspace.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Real desk\\") && has(\\"160 centimetres wide.\\")","Missing: the point \\"Real desk\\" as a heading with its text.","Nahi mila: point \\"Real desk\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Breakfast from five\\") && has(\\"Trains do not wait.\\")","Missing: the point \\"Breakfast from five\\" as a heading with its text.","Nahi mila: point \\"Breakfast from five\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Ironed in an hour\\") && has(\\"One shirt a day is free.\\")","Missing: the point \\"Ironed in an hour\\" as a heading with its text.","Nahi mila: point \\"Ironed in an hour\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Single\\") && has(\\"₹2,900\\")","Missing under What it costs: Single, ₹2,900","What it costs mein nahi mila: Single, ₹2,900"],["js:has(\\"Double\\") && has(\\"₹3,600\\")","Missing under What it costs: Double, ₹3,600","What it costs mein nahi mila: Double, ₹3,600"],["js:has(\\"Day desk\\") && has(\\"₹700\\")","Missing under What it costs: Day desk, ₹700","What it costs mein nahi mila: Day desk, ₹700"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@roomforty.example')","The footer needs a mail link to hello@roomforty.example","Footer mein hello@roomforty.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Room Forty</title>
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
    <strong>Room Forty</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>A hotel for people who work</h1>
      <p>Real desks, strong internet, good coffee and early breakfast.</p>
      <a class="btn" href="#more">Book a desk with bed</a>
    </div>
    <img class="photo" src="photos/workspace.jpg" alt="Laptop and chair at a wooden desk">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Real desk</h2>
      <p>160 centimetres wide.</p>
    </article>
    <article class="box">
      <h2>Breakfast from five</h2>
      <p>Trains do not wait.</p>
    </article>
    <article class="box">
      <h2>Ironed in an hour</h2>
      <p>One shirt a day is free.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Single</td><td>₹2,900</td></tr>
      <tr><td>Double</td><td>₹3,600</td></tr>
      <tr><td>Day desk</td><td>₹700</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Room Forty</p>
    <a href="mailto:hello@roomforty.example">hello@roomforty.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'River Barge', hi: 'River Barge' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**River Barge** (a place to stay). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`River Barge\`. A \`nav\` with the name and three links.
- \`h1\`: \`Wake up in another village\`, below it \`A slow boat with four beds and one captain.\` and the button \`Where it goes\`.
- Photo: \`photos/larch.jpg\` and \`photos/sea.jpg\`.
- Three points, each with a heading:
  - **Six kilometres an hour**: You can wave to everybody.
  - **Fish or lentils**: Cooked on deck.
  - **Bells at locks**: You may ring them.
- The way in three steps under the heading \`How it goes\`:
  - **Come aboard at four**
  - **Sleep at the banyan tree**
  - **Arrive where the train starts**
- A \`footer\` with the mail address \`hello@riverbarge.example\`.`, hi: `**River Barge** (rukne ki jagah). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`River Barge\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Wake up in another village\`, neeche \`A slow boat with four beds and one captain.\` aur button \`Where it goes\`.
- Photo: \`photos/larch.jpg\` aur \`photos/sea.jpg\`.
- Teen points, har ek heading ke saath:
  - **Six kilometres an hour**: You can wave to everybody.
  - **Fish or lentils**: Cooked on deck.
  - **Bells at locks**: You may ring them.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Come aboard at four**
  - **Sleep at the banyan tree**
  - **Arrive where the train starts**
- \`footer\` mein mail address \`hello@riverbarge.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Wake up in another village",["js:document.title.includes(\\"River Barge\\")","The title of the page should be River Barge","Page ka title River Barge ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Where it goes\\")","The button Where it goes is missing.","Button Where it goes nahi mila."],["js:has(\\"A slow boat with four beds and one captain.\\")","This sentence is missing: A slow boat with four beds and one captain.","Ye vaakya nahi mila: A slow boat with four beds and one captain."],["js:SRC.includes('photos/larch.jpg')","Use the photo photos/larch.jpg","Photo photos/larch.jpg lagao"],["js:SRC.includes('photos/sea.jpg')","Use the photo photos/sea.jpg","Photo photos/sea.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Six kilometres an hour\\") && has(\\"You can wave to everybody.\\")","Missing: the point \\"Six kilometres an hour\\" as a heading with its text.","Nahi mila: point \\"Six kilometres an hour\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Fish or lentils\\") && has(\\"Cooked on deck.\\")","Missing: the point \\"Fish or lentils\\" as a heading with its text.","Nahi mila: point \\"Fish or lentils\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Bells at locks\\") && has(\\"You may ring them.\\")","Missing: the point \\"Bells at locks\\" as a heading with its text.","Nahi mila: point \\"Bells at locks\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Come aboard at four\\")","Missing under How it goes: Come aboard at four","How it goes mein nahi mila: Come aboard at four"],["js:has(\\"Sleep at the banyan tree\\")","Missing under How it goes: Sleep at the banyan tree","How it goes mein nahi mila: Sleep at the banyan tree"],["js:has(\\"Arrive where the train starts\\")","Missing under How it goes: Arrive where the train starts","How it goes mein nahi mila: Arrive where the train starts"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@riverbarge.example')","The footer needs a mail link to hello@riverbarge.example","Footer mein hello@riverbarge.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>River Barge</title>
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
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #4e8a55; color: #ffffff; }
    footer { padding: 40px 20px; text-align: center; background: #dbe7d5; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>River Barge</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Wake up in another village</h1>
      <p>A slow boat with four beds and one captain.</p>
      <a class="btn" href="#more">Where it goes</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/larch.jpg" alt="Yellow larch trees">
      <img class="photo" src="photos/sea.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Six kilometres an hour</h2>
      <p>You can wave to everybody.</p>
    </article>
    <article>
      <h2>Fish or lentils</h2>
      <p>Cooked on deck.</p>
    </article>
    <article>
      <h2>Bells at locks</h2>
      <p>You may ring them.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Come aboard at four</li>
      <li>Sleep at the banyan tree</li>
      <li>Arrive where the train starts</li>
    </ol>
  </section>
  <footer id="contact">
    <p>River Barge</p>
    <a href="mailto:hello@riverbarge.example">hello@riverbarge.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'The Slow Lift', hi: 'The Slow Lift' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**The Slow Lift** (a place to stay). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`The Slow Lift\`. A \`nav\` with the name and three links.
- \`h1\`: \`A hotel with one lift and no hurry\`, below it \`Eleven floors, eleven stories, one for each floor.\` and the button \`Pick a floor\`.
- Photo: \`photos/room.jpg\` and \`photos/city.jpg\`.
- Three points, each with a heading:
  - **A story on each floor**: Written for this house.
  - **Breakfast until two**: Sleep is included.
  - **One lift**: Made in 1931, still polite.
- Three big numbers under the heading \`In numbers\`:
  - **11**: floors
  - **1931**: the lift
  - **2**: o'clock, last breakfast
- A \`footer\` with the mail address \`hello@theslowlift.example\`.`, hi: `**The Slow Lift** (rukne ki jagah). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`The Slow Lift\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A hotel with one lift and no hurry\`, neeche \`Eleven floors, eleven stories, one for each floor.\` aur button \`Pick a floor\`.
- Photo: \`photos/room.jpg\` aur \`photos/city.jpg\`.
- Teen points, har ek heading ke saath:
  - **A story on each floor**: Written for this house.
  - **Breakfast until two**: Sleep is included.
  - **One lift**: Made in 1931, still polite.
- Heading \`In numbers\` ke neeche teen bade number:
  - **11**: floors
  - **1931**: the lift
  - **2**: o'clock, last breakfast
- \`footer\` mein mail address \`hello@theslowlift.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A hotel with one lift and no hurry",["js:document.title.includes(\\"The Slow Lift\\")","The title of the page should be The Slow Lift","Page ka title The Slow Lift ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Pick a floor\\")","The button Pick a floor is missing.","Button Pick a floor nahi mila."],["js:has(\\"Eleven floors, eleven stories, one for each floor.\\")","This sentence is missing: Eleven floors, eleven stories, one for each floor.","Ye vaakya nahi mila: Eleven floors, eleven stories, one for each floor."],["js:SRC.includes('photos/room.jpg')","Use the photo photos/room.jpg","Photo photos/room.jpg lagao"],["js:SRC.includes('photos/city.jpg')","Use the photo photos/city.jpg","Photo photos/city.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"A story on each floor\\") && has(\\"Written for this house.\\")","Missing: the point \\"A story on each floor\\" as a heading with its text.","Nahi mila: point \\"A story on each floor\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Breakfast until two\\") && has(\\"Sleep is included.\\")","Missing: the point \\"Breakfast until two\\" as a heading with its text.","Nahi mila: point \\"Breakfast until two\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One lift\\") && has(\\"Made in 1931, still polite.\\")","Missing: the point \\"One lift\\" as a heading with its text.","Nahi mila: point \\"One lift\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"11\\") && has(\\"floors\\")","Missing under In numbers: 11, floors","In numbers mein nahi mila: 11, floors"],["js:has(\\"1931\\") && has(\\"the lift\\")","Missing under In numbers: 1931, the lift","In numbers mein nahi mila: 1931, the lift"],["js:has(\\"2\\") && has(\\"o'clock, last breakfast\\")","Missing under In numbers: 2, o'clock, last breakfast","In numbers mein nahi mila: 2, o'clock, last breakfast"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@theslowlift.example')","The footer needs a mail link to hello@theslowlift.example","Footer mein hello@theslowlift.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The Slow Lift</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0c0c0e; color: #f2f0ec; font: 18px/1.6 "Helvetica Neue", Arial, sans-serif; }
    h1, h2, h3 { font-weight: 200; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #c9a45c; color: #111111; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 0; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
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
    <strong>The Slow Lift</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>A hotel with one lift and no hurry</h1>
      <p>Eleven floors, eleven stories, one for each floor.</p>
      <a class="btn" href="#more">Pick a floor</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/room.jpg" alt="Bright room with a wide window">
      <img class="photo" src="photos/city.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>A story on each floor</h2>
      <p>Written for this house.</p>
    </article>
    <article class="box">
      <h2>Breakfast until two</h2>
      <p>Sleep is included.</p>
    </article>
    <article class="box">
      <h2>One lift</h2>
      <p>Made in 1931, still polite.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>11</dt><dd>floors</dd></div>
      <div><dt>1931</dt><dd>the lift</dd></div>
      <div><dt>2</dt><dd>o'clock, last breakfast</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>The Slow Lift</p>
    <a href="mailto:hello@theslowlift.example">hello@theslowlift.example</a>
  </footer>
</body>
</html>` } },
  ],
};
