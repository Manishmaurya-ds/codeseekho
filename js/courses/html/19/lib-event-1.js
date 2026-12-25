export default {
  id: 'lib-event-1',
  title: { en: 'Websites: Events 1', hi: 'Websites: Events 1' },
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
    { h: { en: 'Neon Raga', hi: 'Neon Raga' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Neon Raga** (an event). Look: colours behind frosted glass. Main colour \`#ff7ac6\` on \`#1a1440\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Neon Raga\`. A \`nav\` with the name and three links.
- \`h1\`: \`One night, forty strings\`, below it \`Old ragas, new lights, an open sky.\` and the button \`Get a ticket\`.
- Photo: \`photos/guitar.jpg\`.
- Three points, each with a heading:
  - **Forty strings**: Nine players.
  - **Doors at seven**: Music when it is dark.
  - **Bring a blanket**: The grass is wet.
- A price list under the heading \`What it costs\`:
  - **Grass**: ₹600
  - **Chair**: ₹1,200
  - **Students**: ₹300
- A \`footer\` with the mail address \`hello@neonraga.example\`.`, hi: `**Neon Raga** (event). Look: dhundhle kaanch ke peeche rang. Mukhya rang \`#ff7ac6\`, zameen \`#1a1440\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Neon Raga\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`One night, forty strings\`, neeche \`Old ragas, new lights, an open sky.\` aur button \`Get a ticket\`.
- Photo: \`photos/guitar.jpg\`.
- Teen points, har ek heading ke saath:
  - **Forty strings**: Nine players.
  - **Doors at seven**: Music when it is dark.
  - **Bring a blanket**: The grass is wet.
- Heading \`What it costs\` ke neeche price list:
  - **Grass**: ₹600
  - **Chair**: ₹1,200
  - **Students**: ₹300
- \`footer\` mein mail address \`hello@neonraga.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=One night, forty strings",["js:document.title.includes(\\"Neon Raga\\")","The title of the page should be Neon Raga","Page ka title Neon Raga ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Get a ticket\\")","The button Get a ticket is missing.","Button Get a ticket nahi mila."],["js:has(\\"Old ragas, new lights, an open sky.\\")","This sentence is missing: Old ragas, new lights, an open sky.","Ye vaakya nahi mila: Old ragas, new lights, an open sky."],["js:SRC.includes('photos/guitar.jpg')","Use the photo photos/guitar.jpg","Photo photos/guitar.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Forty strings\\") && has(\\"Nine players.\\")","Missing: the point \\"Forty strings\\" as a heading with its text.","Nahi mila: point \\"Forty strings\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Doors at seven\\") && has(\\"Music when it is dark.\\")","Missing: the point \\"Doors at seven\\" as a heading with its text.","Nahi mila: point \\"Doors at seven\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Bring a blanket\\") && has(\\"The grass is wet.\\")","Missing: the point \\"Bring a blanket\\" as a heading with its text.","Nahi mila: point \\"Bring a blanket\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Grass\\") && has(\\"₹600\\")","Missing under What it costs: Grass, ₹600","What it costs mein nahi mila: Grass, ₹600"],["js:has(\\"Chair\\") && has(\\"₹1,200\\")","Missing under What it costs: Chair, ₹1,200","What it costs mein nahi mila: Chair, ₹1,200"],["js:has(\\"Students\\") && has(\\"₹300\\")","Missing under What it costs: Students, ₹300","What it costs mein nahi mila: Students, ₹300"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@neonraga.example')","The footer needs a mail link to hello@neonraga.example","Footer mein hello@neonraga.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff7ac6')","Use the main colour #ff7ac6","Mukhya rang #ff7ac6 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neon Raga</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1a1440; color: #ffffff; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff7ac6; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/guitar.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 26px; background: rgb(255 255 255 / 14%); }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #ff7ac6; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: rgb(255 255 255 / 14%); }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: radial-gradient(circle at 10% 10%, #6b3df5, transparent 45%), radial-gradient(circle at 90% 30%, #ff5fa8, transparent 40%), radial-gradient(circle at 40% 95%, #17b8e0, transparent 45%), #1a1440; }
    .box { backdrop-filter: blur(16px); border: 1px solid rgb(255 255 255 / 30%); }
  </style>
</head>
<body>
  <nav>
    <strong>Neon Raga</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>One night, forty strings</h1>
    <p>Old ragas, new lights, an open sky.</p>
    <a class="btn" href="#more">Get a ticket</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Forty strings</h2>
      <p>Nine players.</p>
    </article>
    <article class="box">
      <h2>Doors at seven</h2>
      <p>Music when it is dark.</p>
    </article>
    <article class="box">
      <h2>Bring a blanket</h2>
      <p>The grass is wet.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Grass</td><td>₹600</td></tr>
      <tr><td>Chair</td><td>₹1,200</td></tr>
      <tr><td>Students</td><td>₹300</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Neon Raga</p>
    <a href="mailto:hello@neonraga.example">hello@neonraga.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Paper Lantern Night', hi: 'Paper Lantern Night' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Paper Lantern Night** (an event). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: everything in the middle, the photo stands in an arch like a window.

- Title of the page: \`Paper Lantern Night\`. A \`nav\` with the name and three links.
- \`h1\`: \`A thousand lights on one river\`, below it \`Write a wish, fold it, let it go.\` and the button \`Fold with us\`.
- Photo: \`photos/paper.jpg\`.
- Three points, each with a heading:
  - **Paper that dissolves**: Nothing stays in the river.
  - **Free folding table**: From five o'clock.
  - **Quiet minute**: At nine.
- The opening hours under the heading \`When we are open\`:
  - **Folding**: 17 to 20
  - **Lanterns**: 20 to 21
  - **Quiet minute**: 21
- A \`footer\` with the mail address \`hello@paperlanternnight.example\`.`, hi: `**Paper Lantern Night** (event). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: sab beech mein, photo khidki jaisi mehraab mein.

- Page ka title: \`Paper Lantern Night\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A thousand lights on one river\`, neeche \`Write a wish, fold it, let it go.\` aur button \`Fold with us\`.
- Photo: \`photos/paper.jpg\`.
- Teen points, har ek heading ke saath:
  - **Paper that dissolves**: Nothing stays in the river.
  - **Free folding table**: From five o'clock.
  - **Quiet minute**: At nine.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Folding**: 17 to 20
  - **Lanterns**: 20 to 21
  - **Quiet minute**: 21
- \`footer\` mein mail address \`hello@paperlanternnight.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A thousand lights on one river",["js:document.title.includes(\\"Paper Lantern Night\\")","The title of the page should be Paper Lantern Night","Page ka title Paper Lantern Night ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Fold with us\\")","The button Fold with us is missing.","Button Fold with us nahi mila."],["js:has(\\"Write a wish, fold it, let it go.\\")","This sentence is missing: Write a wish, fold it, let it go.","Ye vaakya nahi mila: Write a wish, fold it, let it go."],["js:SRC.includes('photos/paper.jpg')","Use the photo photos/paper.jpg","Photo photos/paper.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Paper that dissolves\\") && has(\\"Nothing stays in the river.\\")","Missing: the point \\"Paper that dissolves\\" as a heading with its text.","Nahi mila: point \\"Paper that dissolves\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Free folding table\\") && has(\\"From five o'clock.\\")","Missing: the point \\"Free folding table\\" as a heading with its text.","Nahi mila: point \\"Free folding table\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Quiet minute\\") && has(\\"At nine.\\")","Missing: the point \\"Quiet minute\\" as a heading with its text.","Nahi mila: point \\"Quiet minute\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Folding\\") && has(\\"17 to 20\\")","Missing under When we are open: Folding, 17 to 20","When we are open mein nahi mila: Folding, 17 to 20"],["js:has(\\"Lanterns\\") && has(\\"20 to 21\\")","Missing under When we are open: Lanterns, 20 to 21","When we are open mein nahi mila: Lanterns, 20 to 21"],["js:has(\\"Quiet minute\\") && has(\\"21\\")","Missing under When we are open: Quiet minute, 21","When we are open mein nahi mila: Quiet minute, 21"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@paperlanternnight.example')","The footer needs a mail link to hello@paperlanternnight.example","Footer mein hello@paperlanternnight.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Paper Lantern Night</title>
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
    .hours div { display: flex; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid #f0562f; }
    .hours dd { margin: 0; }
    footer { padding: 40px 20px; text-align: center; background: #ffdfc2; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#ffe3c4, #fff4e8 60%, #ffd0c0); }
  </style>
</head>
<body>
  <nav>
    <strong>Paper Lantern Night</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>A thousand lights on one river</h1>
    <img class="photo" src="photos/paper.jpg" alt="Coloured envelopes on blue">
    <p>Write a wish, fold it, let it go.</p>
    <a class="btn" href="#more">Fold with us</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Paper that dissolves</h2>
      <p>Nothing stays in the river.</p>
    </article>
    <article>
      <h2>Free folding table</h2>
      <p>From five o'clock.</p>
    </article>
    <article>
      <h2>Quiet minute</h2>
      <p>At nine.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Folding</dt><dd>17 to 20</dd></div>
      <div><dt>Lanterns</dt><dd>20 to 21</dd></div>
      <div><dt>Quiet minute</dt><dd>21</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Paper Lantern Night</p>
    <a href="mailto:hello@paperlanternnight.example">hello@paperlanternnight.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Maker Weekend', hi: 'Maker Weekend' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Maker Weekend** (an event). Look: black borders, hard shadows. Main colour \`#ff5b2e\` on \`#fff6d6\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Maker Weekend\`. A \`nav\` with the name and three links.
- \`h1\`: \`Break it, then build it\`, below it \`Two days, two hundred people, one very loud hall.\` and the button \`Bring something broken\`.
- Photo: \`photos/tools.jpg\`.
- Three points, each with a heading:
  - **Repair corner**: Eighty things saved last year.
  - **Kids solder**: With gloves and patience.
  - **Show on Sunday**: Every machine gets a minute.
- The opening hours under the heading \`When we are open\`:
  - **Saturday**: 10 to 20
  - **Sunday**: 10 to 16
  - **Show**: Sunday at 15
- A \`footer\` with the mail address \`hello@makerweekend.example\`.`, hi: `**Maker Weekend** (event). Look: kaale border, sakht shadow. Mukhya rang \`#ff5b2e\`, zameen \`#fff6d6\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Maker Weekend\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Break it, then build it\`, neeche \`Two days, two hundred people, one very loud hall.\` aur button \`Bring something broken\`.
- Photo: \`photos/tools.jpg\`.
- Teen points, har ek heading ke saath:
  - **Repair corner**: Eighty things saved last year.
  - **Kids solder**: With gloves and patience.
  - **Show on Sunday**: Every machine gets a minute.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Saturday**: 10 to 20
  - **Sunday**: 10 to 16
  - **Show**: Sunday at 15
- \`footer\` mein mail address \`hello@makerweekend.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Break it, then build it",["js:document.title.includes(\\"Maker Weekend\\")","The title of the page should be Maker Weekend","Page ka title Maker Weekend ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Bring something broken\\")","The button Bring something broken is missing.","Button Bring something broken nahi mila."],["js:has(\\"Two days, two hundred people, one very loud hall.\\")","This sentence is missing: Two days, two hundred people, one very loud hall.","Ye vaakya nahi mila: Two days, two hundred people, one very loud hall."],["js:SRC.includes('photos/tools.jpg')","Use the photo photos/tools.jpg","Photo photos/tools.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Repair corner\\") && has(\\"Eighty things saved last year.\\")","Missing: the point \\"Repair corner\\" as a heading with its text.","Nahi mila: point \\"Repair corner\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Kids solder\\") && has(\\"With gloves and patience.\\")","Missing: the point \\"Kids solder\\" as a heading with its text.","Nahi mila: point \\"Kids solder\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Show on Sunday\\") && has(\\"Every machine gets a minute.\\")","Missing: the point \\"Show on Sunday\\" as a heading with its text.","Nahi mila: point \\"Show on Sunday\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Saturday\\") && has(\\"10 to 20\\")","Missing under When we are open: Saturday, 10 to 20","When we are open mein nahi mila: Saturday, 10 to 20"],["js:has(\\"Sunday\\") && has(\\"10 to 16\\")","Missing under When we are open: Sunday, 10 to 16","When we are open mein nahi mila: Sunday, 10 to 16"],["js:has(\\"Show\\") && has(\\"Sunday at 15\\")","Missing under When we are open: Show, Sunday at 15","When we are open mein nahi mila: Show, Sunday at 15"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@makerweekend.example')","The footer needs a mail link to hello@makerweekend.example","Footer mein hello@makerweekend.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5b2e')","Use the main colour #ff5b2e","Mukhya rang #ff5b2e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Maker Weekend</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff6d6; color: #111111; font: 18px/1.6 "Arial Black", Impact, sans-serif; }
    h1, h2, h3 { font-weight: 900; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #ff5b2e; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 0; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/tools.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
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
    <strong>Maker Weekend</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Break it, then build it</h1>
    <p>Two days, two hundred people, one very loud hall.</p>
    <a class="btn" href="#more">Bring something broken</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Repair corner</h2>
      <p>Eighty things saved last year.</p>
    </article>
    <article>
      <h2>Kids solder</h2>
      <p>With gloves and patience.</p>
    </article>
    <article>
      <h2>Show on Sunday</h2>
      <p>Every machine gets a minute.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Saturday</dt><dd>10 to 20</dd></div>
      <div><dt>Sunday</dt><dd>10 to 16</dd></div>
      <div><dt>Show</dt><dd>Sunday at 15</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Maker Weekend</p>
    <a href="mailto:hello@makerweekend.example">hello@makerweekend.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Meera and Kabir', hi: 'Meera and Kabir' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Meera and Kabir** (an event). Look: deep colour with gold lines. Main colour \`#d1a869\` on \`#1c1016\`. First screen: everything in the middle, the photo stands in an arch like a window.

- Title of the page: \`Meera and Kabir\`. A \`nav\` with the name and three links.
- \`h1\`: \`We are getting married\`, below it \`Three days, two families, one very nervous groom.\` and the button \`Will you come\`.
- Photo: \`photos/ring.jpg\`.
- Three points, each with a heading:
  - **Friday**: Henna and songs in the courtyard.
  - **Saturday**: The wedding, under the old tree.
  - **Sunday**: Breakfast for everybody who can stand.
- Questions that unfold under the heading \`Good to know\`:
  - **What do we wear?** Anything but white.
  - **May children come?** They must.
  - **Where do we sleep?** We hold forty rooms.
- A \`footer\` with the mail address \`hello@meeraandkabir.example\`.`, hi: `**Meera and Kabir** (event). Look: gehra rang, sunehri lines. Mukhya rang \`#d1a869\`, zameen \`#1c1016\`. Pehli screen: sab beech mein, photo khidki jaisi mehraab mein.

- Page ka title: \`Meera and Kabir\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`We are getting married\`, neeche \`Three days, two families, one very nervous groom.\` aur button \`Will you come\`.
- Photo: \`photos/ring.jpg\`.
- Teen points, har ek heading ke saath:
  - **Friday**: Henna and songs in the courtyard.
  - **Saturday**: The wedding, under the old tree.
  - **Sunday**: Breakfast for everybody who can stand.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **What do we wear?** Anything but white.
  - **May children come?** They must.
  - **Where do we sleep?** We hold forty rooms.
- \`footer\` mein mail address \`hello@meeraandkabir.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=We are getting married",["js:document.title.includes(\\"Meera and Kabir\\")","The title of the page should be Meera and Kabir","Page ka title Meera and Kabir ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Will you come\\")","The button Will you come is missing.","Button Will you come nahi mila."],["js:has(\\"Three days, two families, one very nervous groom.\\")","This sentence is missing: Three days, two families, one very nervous groom.","Ye vaakya nahi mila: Three days, two families, one very nervous groom."],["js:SRC.includes('photos/ring.jpg')","Use the photo photos/ring.jpg","Photo photos/ring.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Friday\\") && has(\\"Henna and songs in the courtyard.\\")","Missing: the point \\"Friday\\" as a heading with its text.","Nahi mila: point \\"Friday\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Saturday\\") && has(\\"The wedding, under the old tree.\\")","Missing: the point \\"Saturday\\" as a heading with its text.","Nahi mila: point \\"Saturday\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Sunday\\") && has(\\"Breakfast for everybody who can stand.\\")","Missing: the point \\"Sunday\\" as a heading with its text.","Nahi mila: point \\"Sunday\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"What do we wear?\\") && has(\\"Anything but white.\\")","Missing under Good to know: What do we wear?, Anything but white.","Good to know mein nahi mila: What do we wear?, Anything but white."],["js:has(\\"May children come?\\") && has(\\"They must.\\")","Missing under Good to know: May children come?, They must.","Good to know mein nahi mila: May children come?, They must."],["js:has(\\"Where do we sleep?\\") && has(\\"We hold forty rooms.\\")","Missing under Good to know: Where do we sleep?, We hold forty rooms.","Good to know mein nahi mila: Where do we sleep?, We hold forty rooms."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@meeraandkabir.example')","The footer needs a mail link to hello@meeraandkabir.example","Footer mein hello@meeraandkabir.example ka mail link ho"],["js:SRC.toLowerCase().includes('#d1a869')","Use the main colour #d1a869","Mukhya rang #d1a869 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meera and Kabir</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1c1016; color: #f5e9dc; font: 18px/1.6 Didot, "Bodoni MT", Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 2px; background: #d1a869; color: #111111; text-decoration: none; }
    .hero { display: grid; justify-items: center; gap: 20px; text-align: center; padding: 50px 20px; }
    .hero img { width: min(80vw, 360px); aspect-ratio: 3 / 4; object-fit: cover; border-radius: 200px 200px 0 0; }
    h1 { font-size: clamp(40px, 9vw, 100px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 2px; background: #2a1a22; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    details { border-bottom: 1px solid #d1a869; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #2a1a22; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box { border: 1px solid rgb(209 168 105 / 45%); }
  </style>
</head>
<body>
  <nav>
    <strong>Meera and Kabir</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>We are getting married</h1>
    <img class="photo" src="photos/ring.jpg" alt="Gold ring with a clear stone">
    <p>Three days, two families, one very nervous groom.</p>
    <a class="btn" href="#more">Will you come</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Friday</h2>
      <p>Henna and songs in the courtyard.</p>
    </article>
    <article class="box">
      <h2>Saturday</h2>
      <p>The wedding, under the old tree.</p>
    </article>
    <article class="box">
      <h2>Sunday</h2>
      <p>Breakfast for everybody who can stand.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>What do we wear?</summary><p>Anything but white.</p></details>
    <details name="faq"><summary>May children come?</summary><p>They must.</p></details>
    <details name="faq"><summary>Where do we sleep?</summary><p>We hold forty rooms.</p></details>
  </section>
  <footer id="contact">
    <p>Meera and Kabir</p>
    <a href="mailto:hello@meeraandkabir.example">hello@meeraandkabir.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'First Book Fair', hi: 'First Book Fair' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**First Book Fair** (an event). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`First Book Fair\`. A \`nav\` with the name and three links.
- \`h1\`: \`Meet the people who write\`, below it \`Sixty writers, sixty small tables, no stage.\` and the button \`Who will be there\`.
- Photo: \`photos/desk.jpg\`.
- Three points, each with a heading:
  - **Small tables**: Sit down, ask anything.
  - **First books only**: Everybody is nervous.
  - **Signed for free**: Of course.
- Three big numbers under the heading \`In numbers\`:
  - **60**: writers
  - **60**: tables
  - **0**: speeches
- A \`footer\` with the mail address \`hello@firstbookfair.example\`.`, hi: `**First Book Fair** (event). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`First Book Fair\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Meet the people who write\`, neeche \`Sixty writers, sixty small tables, no stage.\` aur button \`Who will be there\`.
- Photo: \`photos/desk.jpg\`.
- Teen points, har ek heading ke saath:
  - **Small tables**: Sit down, ask anything.
  - **First books only**: Everybody is nervous.
  - **Signed for free**: Of course.
- Heading \`In numbers\` ke neeche teen bade number:
  - **60**: writers
  - **60**: tables
  - **0**: speeches
- \`footer\` mein mail address \`hello@firstbookfair.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Meet the people who write",["js:document.title.includes(\\"First Book Fair\\")","The title of the page should be First Book Fair","Page ka title First Book Fair ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Who will be there\\")","The button Who will be there is missing.","Button Who will be there nahi mila."],["js:has(\\"Sixty writers, sixty small tables, no stage.\\")","This sentence is missing: Sixty writers, sixty small tables, no stage.","Ye vaakya nahi mila: Sixty writers, sixty small tables, no stage."],["js:SRC.includes('photos/desk.jpg')","Use the photo photos/desk.jpg","Photo photos/desk.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Small tables\\") && has(\\"Sit down, ask anything.\\")","Missing: the point \\"Small tables\\" as a heading with its text.","Nahi mila: point \\"Small tables\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"First books only\\") && has(\\"Everybody is nervous.\\")","Missing: the point \\"First books only\\" as a heading with its text.","Nahi mila: point \\"First books only\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Signed for free\\") && has(\\"Of course.\\")","Missing: the point \\"Signed for free\\" as a heading with its text.","Nahi mila: point \\"Signed for free\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"60\\") && has(\\"writers\\")","Missing under In numbers: 60, writers","In numbers mein nahi mila: 60, writers"],["js:has(\\"60\\") && has(\\"tables\\")","Missing under In numbers: 60, tables","In numbers mein nahi mila: 60, tables"],["js:has(\\"0\\") && has(\\"speeches\\")","Missing under In numbers: 0, speeches","In numbers mein nahi mila: 0, speeches"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@firstbookfair.example')","The footer needs a mail link to hello@firstbookfair.example","Footer mein hello@firstbookfair.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>First Book Fair</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f7f0e4; color: #2b211a; font: 18px/1.6 Georgia, "Times New Roman", serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 4px; background: #b4532a; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/desk.jpg) center / cover; }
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
    <strong>First Book Fair</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Meet the people who write</h1>
    <p>Sixty writers, sixty small tables, no stage.</p>
    <a class="btn" href="#more">Who will be there</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Small tables</h2>
      <p>Sit down, ask anything.</p>
    </article>
    <article>
      <h2>First books only</h2>
      <p>Everybody is nervous.</p>
    </article>
    <article>
      <h2>Signed for free</h2>
      <p>Of course.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>60</dt><dd>writers</dd></div>
      <div><dt>60</dt><dd>tables</dd></div>
      <div><dt>0</dt><dd>speeches</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>First Book Fair</p>
    <a href="mailto:hello@firstbookfair.example">hello@firstbookfair.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Night of Science', hi: 'Night of Science' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Night of Science** (an event). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Night of Science\`. A \`nav\` with the name and three links.
- \`h1\`: \`The laboratory stays open\`, below it \`One evening when you may touch everything.\` and the button \`Plan your evening\`.
- Photo: \`photos/spacewalk.jpg\`.
- Three points, each with a heading:
  - **Forty rooms**: All doors open.
  - **Bang at ten**: Bring children.
  - **Ask a professor**: They are waiting for it.
- The way in three steps under the heading \`How it goes\`:
  - **Come through the back door**
  - **Pick up a white coat**
  - **Do not touch the red button**
- A \`footer\` with the mail address \`hello@nightofscience.example\`.`, hi: `**Night of Science** (event). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Night of Science\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`The laboratory stays open\`, neeche \`One evening when you may touch everything.\` aur button \`Plan your evening\`.
- Photo: \`photos/spacewalk.jpg\`.
- Teen points, har ek heading ke saath:
  - **Forty rooms**: All doors open.
  - **Bang at ten**: Bring children.
  - **Ask a professor**: They are waiting for it.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Come through the back door**
  - **Pick up a white coat**
  - **Do not touch the red button**
- \`footer\` mein mail address \`hello@nightofscience.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=The laboratory stays open",["js:document.title.includes(\\"Night of Science\\")","The title of the page should be Night of Science","Page ka title Night of Science ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Plan your evening\\")","The button Plan your evening is missing.","Button Plan your evening nahi mila."],["js:has(\\"One evening when you may touch everything.\\")","This sentence is missing: One evening when you may touch everything.","Ye vaakya nahi mila: One evening when you may touch everything."],["js:SRC.includes('photos/spacewalk.jpg')","Use the photo photos/spacewalk.jpg","Photo photos/spacewalk.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Forty rooms\\") && has(\\"All doors open.\\")","Missing: the point \\"Forty rooms\\" as a heading with its text.","Nahi mila: point \\"Forty rooms\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Bang at ten\\") && has(\\"Bring children.\\")","Missing: the point \\"Bang at ten\\" as a heading with its text.","Nahi mila: point \\"Bang at ten\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Ask a professor\\") && has(\\"They are waiting for it.\\")","Missing: the point \\"Ask a professor\\" as a heading with its text.","Nahi mila: point \\"Ask a professor\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Come through the back door\\")","Missing under How it goes: Come through the back door","How it goes mein nahi mila: Come through the back door"],["js:has(\\"Pick up a white coat\\")","Missing under How it goes: Pick up a white coat","How it goes mein nahi mila: Pick up a white coat"],["js:has(\\"Do not touch the red button\\")","Missing under How it goes: Do not touch the red button","How it goes mein nahi mila: Do not touch the red button"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@nightofscience.example')","The footer needs a mail link to hello@nightofscience.example","Footer mein hello@nightofscience.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Night of Science</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #07111f; color: #e3edf9; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #39d0ff; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/spacewalk.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #39d0ff; }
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
    <strong>Night of Science</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>The laboratory stays open</h1>
    <p>One evening when you may touch everything.</p>
    <a class="btn" href="#more">Plan your evening</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Forty rooms</h2>
      <p>All doors open.</p>
    </article>
    <article>
      <h2>Bang at ten</h2>
      <p>Bring children.</p>
    </article>
    <article>
      <h2>Ask a professor</h2>
      <p>They are waiting for it.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Come through the back door</li>
      <li>Pick up a white coat</li>
      <li>Do not touch the red button</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Night of Science</p>
    <a href="mailto:hello@nightofscience.example">hello@nightofscience.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Slow Food Sunday', hi: 'Slow Food Sunday' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Slow Food Sunday** (an event). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Slow Food Sunday\`. A \`nav\` with the name and three links.
- \`h1\`: \`A table two hundred metres long\`, below it \`One street, no cars, everybody brings something.\` and the button \`Take a chair\`.
- Photo: \`photos/cafe.jpg\`.
- Three points, each with a heading:
  - **Everybody brings**: Something small, for four.
  - **No cars**: The street is ours from nine.
  - **Dogs welcome**: Under the table.
- The way in three steps under the heading \`How it goes\`:
  - **Tell us what you bring**
  - **Come at eleven with a chair**
  - **Help us wash up**
- A \`footer\` with the mail address \`hello@slowfoodsunday.example\`.`, hi: `**Slow Food Sunday** (event). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Slow Food Sunday\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A table two hundred metres long\`, neeche \`One street, no cars, everybody brings something.\` aur button \`Take a chair\`.
- Photo: \`photos/cafe.jpg\`.
- Teen points, har ek heading ke saath:
  - **Everybody brings**: Something small, for four.
  - **No cars**: The street is ours from nine.
  - **Dogs welcome**: Under the table.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Tell us what you bring**
  - **Come at eleven with a chair**
  - **Help us wash up**
- \`footer\` mein mail address \`hello@slowfoodsunday.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A table two hundred metres long",["js:document.title.includes(\\"Slow Food Sunday\\")","The title of the page should be Slow Food Sunday","Page ka title Slow Food Sunday ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Take a chair\\")","The button Take a chair is missing.","Button Take a chair nahi mila."],["js:has(\\"One street, no cars, everybody brings something.\\")","This sentence is missing: One street, no cars, everybody brings something.","Ye vaakya nahi mila: One street, no cars, everybody brings something."],["js:SRC.includes('photos/cafe.jpg')","Use the photo photos/cafe.jpg","Photo photos/cafe.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Everybody brings\\") && has(\\"Something small, for four.\\")","Missing: the point \\"Everybody brings\\" as a heading with its text.","Nahi mila: point \\"Everybody brings\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No cars\\") && has(\\"The street is ours from nine.\\")","Missing: the point \\"No cars\\" as a heading with its text.","Nahi mila: point \\"No cars\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Dogs welcome\\") && has(\\"Under the table.\\")","Missing: the point \\"Dogs welcome\\" as a heading with its text.","Nahi mila: point \\"Dogs welcome\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Tell us what you bring\\")","Missing under How it goes: Tell us what you bring","How it goes mein nahi mila: Tell us what you bring"],["js:has(\\"Come at eleven with a chair\\")","Missing under How it goes: Come at eleven with a chair","How it goes mein nahi mila: Come at eleven with a chair"],["js:has(\\"Help us wash up\\")","Missing under How it goes: Help us wash up","How it goes mein nahi mila: Help us wash up"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@slowfoodsunday.example')","The footer needs a mail link to hello@slowfoodsunday.example","Footer mein hello@slowfoodsunday.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Food Sunday</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f7f0e4; color: #2b211a; font: 18px/1.6 Georgia, "Times New Roman", serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 4px; background: #b4532a; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/cafe.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #b4532a; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #b4532a; color: #ffffff; }
    footer { padding: 40px 20px; text-align: center; background: #eadfcb; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Slow Food Sunday</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>A table two hundred metres long</h1>
    <p>One street, no cars, everybody brings something.</p>
    <a class="btn" href="#more">Take a chair</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Everybody brings</h2>
      <p>Something small, for four.</p>
    </article>
    <article>
      <h2>No cars</h2>
      <p>The street is ours from nine.</p>
    </article>
    <article>
      <h2>Dogs welcome</h2>
      <p>Under the table.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Tell us what you bring</li>
      <li>Come at eleven with a chair</li>
      <li>Help us wash up</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Slow Food Sunday</p>
    <a href="mailto:hello@slowfoodsunday.example">hello@slowfoodsunday.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Hack the Monsoon', hi: 'Hack the Monsoon' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Hack the Monsoon** (an event). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Hack the Monsoon\`. A \`nav\` with the name and three links.
- \`h1\`: \`Twenty-four hours for dry streets\`, below it \`Maps, sensors and samosas. Build something that helps.\` and the button \`Join a team\`.
- Photo: \`photos/city.jpg\`.
- Three points, each with a heading:
  - **Real data**: From forty rain meters.
  - **City listens**: The best three get built.
  - **Samosas**: All night.
- Three big numbers under the heading \`In numbers\`:
  - **24**: hours
  - **40**: rain meters
  - **3**: ideas that get built
- A \`footer\` with the mail address \`hello@hackthemonsoon.example\`.`, hi: `**Hack the Monsoon** (event). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Hack the Monsoon\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Twenty-four hours for dry streets\`, neeche \`Maps, sensors and samosas. Build something that helps.\` aur button \`Join a team\`.
- Photo: \`photos/city.jpg\`.
- Teen points, har ek heading ke saath:
  - **Real data**: From forty rain meters.
  - **City listens**: The best three get built.
  - **Samosas**: All night.
- Heading \`In numbers\` ke neeche teen bade number:
  - **24**: hours
  - **40**: rain meters
  - **3**: ideas that get built
- \`footer\` mein mail address \`hello@hackthemonsoon.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Twenty-four hours for dry streets",["js:document.title.includes(\\"Hack the Monsoon\\")","The title of the page should be Hack the Monsoon","Page ka title Hack the Monsoon ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Join a team\\")","The button Join a team is missing.","Button Join a team nahi mila."],["js:has(\\"Maps, sensors and samosas. Build something that helps.\\")","This sentence is missing: Maps, sensors and samosas. Build something that helps.","Ye vaakya nahi mila: Maps, sensors and samosas. Build something that helps."],["js:SRC.includes('photos/city.jpg')","Use the photo photos/city.jpg","Photo photos/city.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Real data\\") && has(\\"From forty rain meters.\\")","Missing: the point \\"Real data\\" as a heading with its text.","Nahi mila: point \\"Real data\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"City listens\\") && has(\\"The best three get built.\\")","Missing: the point \\"City listens\\" as a heading with its text.","Nahi mila: point \\"City listens\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Samosas\\") && has(\\"All night.\\")","Missing: the point \\"Samosas\\" as a heading with its text.","Nahi mila: point \\"Samosas\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"24\\") && has(\\"hours\\")","Missing under In numbers: 24, hours","In numbers mein nahi mila: 24, hours"],["js:has(\\"40\\") && has(\\"rain meters\\")","Missing under In numbers: 40, rain meters","In numbers mein nahi mila: 40, rain meters"],["js:has(\\"3\\") && has(\\"ideas that get built\\")","Missing under In numbers: 3, ideas that get built","In numbers mein nahi mila: 3, ideas that get built"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@hackthemonsoon.example')","The footer needs a mail link to hello@hackthemonsoon.example","Footer mein hello@hackthemonsoon.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hack the Monsoon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #07111f; color: #e3edf9; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #39d0ff; color: #111111; text-decoration: none; }
    .hero { padding: 30px clamp(20px, 5vw, 70px); }
    h1 { font-size: clamp(42px, 14vw, 210px); line-height: 0.95; }
    .under { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin: 24px 0; }
    .hero img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 14px; }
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
    <strong>Hack the Monsoon</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Twenty-four hours for dry streets</h1>
    <div class="under">
      <p>Maps, sensors and samosas. Build something that helps.</p>
      <a class="btn" href="#more">Join a team</a>
    </div>
    <img class="photo" src="photos/city.jpg" alt="City from above">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Real data</h2>
      <p>From forty rain meters.</p>
    </article>
    <article>
      <h2>City listens</h2>
      <p>The best three get built.</p>
    </article>
    <article>
      <h2>Samosas</h2>
      <p>All night.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>24</dt><dd>hours</dd></div>
      <div><dt>40</dt><dd>rain meters</dd></div>
      <div><dt>3</dt><dd>ideas that get built</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Hack the Monsoon</p>
    <a href="mailto:hello@hackthemonsoon.example">hello@hackthemonsoon.example</a>
  </footer>
</body>
</html>` } },
  ],
};
