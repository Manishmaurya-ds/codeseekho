export default {
  id: 'lib-cause',
  title: { en: 'Websites: Good causes', hi: 'Websites: Achhe kaam' },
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
    { h: { en: 'One Lakh Trees', hi: 'One Lakh Trees' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**One Lakh Trees** (a good cause). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`One Lakh Trees\`. A \`nav\` with the name and three links.
- \`h1\`: \`A forest, one Saturday at a time\`, below it \`We plant, we water, and we come back to count.\` and the button \`Come on Saturday\`.
- Photo: \`photos/forest.jpg\`.
- Three points, each with a heading:
  - **Local trees**: Nineteen kinds that belong here.
  - **Watered two years**: Planting is the easy part.
  - **Counted**: 91 of 100 are alive.
- Three big numbers under the heading \`In numbers\`:
  - **48200**: trees
  - **1140**: helpers
  - **91**: percent alive
- A \`footer\` with the mail address \`hello@onelakhtrees.example\`.`, hi: `**One Lakh Trees** (achha kaam). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`One Lakh Trees\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A forest, one Saturday at a time\`, neeche \`We plant, we water, and we come back to count.\` aur button \`Come on Saturday\`.
- Photo: \`photos/forest.jpg\`.
- Teen points, har ek heading ke saath:
  - **Local trees**: Nineteen kinds that belong here.
  - **Watered two years**: Planting is the easy part.
  - **Counted**: 91 of 100 are alive.
- Heading \`In numbers\` ke neeche teen bade number:
  - **48200**: trees
  - **1140**: helpers
  - **91**: percent alive
- \`footer\` mein mail address \`hello@onelakhtrees.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A forest, one Saturday at a time",["js:document.title.includes(\\"One Lakh Trees\\")","The title of the page should be One Lakh Trees","Page ka title One Lakh Trees ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Come on Saturday\\")","The button Come on Saturday is missing.","Button Come on Saturday nahi mila."],["js:has(\\"We plant, we water, and we come back to count.\\")","This sentence is missing: We plant, we water, and we come back to count.","Ye vaakya nahi mila: We plant, we water, and we come back to count."],["js:SRC.includes('photos/forest.jpg')","Use the photo photos/forest.jpg","Photo photos/forest.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Local trees\\") && has(\\"Nineteen kinds that belong here.\\")","Missing: the point \\"Local trees\\" as a heading with its text.","Nahi mila: point \\"Local trees\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Watered two years\\") && has(\\"Planting is the easy part.\\")","Missing: the point \\"Watered two years\\" as a heading with its text.","Nahi mila: point \\"Watered two years\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Counted\\") && has(\\"91 of 100 are alive.\\")","Missing: the point \\"Counted\\" as a heading with its text.","Nahi mila: point \\"Counted\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"48200\\") && has(\\"trees\\")","Missing under In numbers: 48200, trees","In numbers mein nahi mila: 48200, trees"],["js:has(\\"1140\\") && has(\\"helpers\\")","Missing under In numbers: 1140, helpers","In numbers mein nahi mila: 1140, helpers"],["js:has(\\"91\\") && has(\\"percent alive\\")","Missing under In numbers: 91, percent alive","In numbers mein nahi mila: 91, percent alive"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@onelakhtrees.example')","The footer needs a mail link to hello@onelakhtrees.example","Footer mein hello@onelakhtrees.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>One Lakh Trees</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef3ea; color: #1f3527; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #4e8a55; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/forest.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 22px; background: #dbe7d5; }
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
    <strong>One Lakh Trees</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>A forest, one Saturday at a time</h1>
    <p>We plant, we water, and we come back to count.</p>
    <a class="btn" href="#more">Come on Saturday</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Local trees</h2>
      <p>Nineteen kinds that belong here.</p>
    </article>
    <article class="box">
      <h2>Watered two years</h2>
      <p>Planting is the easy part.</p>
    </article>
    <article class="box">
      <h2>Counted</h2>
      <p>91 of 100 are alive.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>48200</dt><dd>trees</dd></div>
      <div><dt>1140</dt><dd>helpers</dd></div>
      <div><dt>91</dt><dd>percent alive</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>One Lakh Trees</p>
    <a href="mailto:hello@onelakhtrees.example">hello@onelakhtrees.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'River Watch', hi: 'River Watch' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**River Watch** (a good cause). Look: light, airy, sea blue. Main colour \`#0f8fb5\` on \`#f3f9fb\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`River Watch\`. A \`nav\` with the name and three links.
- \`h1\`: \`Clean water has witnesses\`, below it \`Two hundred people measure one river, every month.\` and the button \`Take a sample\`.
- Photo: \`photos/sea.jpg\` and \`photos/larch.jpg\`.
- Three points, each with a heading:
  - **A kit for you**: A bottle, a strip, a map.
  - **Open numbers**: Everybody sees every value.
  - **Schools too**: Eleven classes so far.
- The way in three steps under the heading \`How it goes\`:
  - **Fetch a kit**
  - **Measure on the first Sunday**
  - **Type in five numbers**
- A \`footer\` with the mail address \`hello@riverwatch.example\`.`, hi: `**River Watch** (achha kaam). Look: halka, hawadar, samundari neela. Mukhya rang \`#0f8fb5\`, zameen \`#f3f9fb\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`River Watch\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Clean water has witnesses\`, neeche \`Two hundred people measure one river, every month.\` aur button \`Take a sample\`.
- Photo: \`photos/sea.jpg\` aur \`photos/larch.jpg\`.
- Teen points, har ek heading ke saath:
  - **A kit for you**: A bottle, a strip, a map.
  - **Open numbers**: Everybody sees every value.
  - **Schools too**: Eleven classes so far.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Fetch a kit**
  - **Measure on the first Sunday**
  - **Type in five numbers**
- \`footer\` mein mail address \`hello@riverwatch.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Clean water has witnesses",["js:document.title.includes(\\"River Watch\\")","The title of the page should be River Watch","Page ka title River Watch ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Take a sample\\")","The button Take a sample is missing.","Button Take a sample nahi mila."],["js:has(\\"Two hundred people measure one river, every month.\\")","This sentence is missing: Two hundred people measure one river, every month.","Ye vaakya nahi mila: Two hundred people measure one river, every month."],["js:SRC.includes('photos/sea.jpg')","Use the photo photos/sea.jpg","Photo photos/sea.jpg lagao"],["js:SRC.includes('photos/larch.jpg')","Use the photo photos/larch.jpg","Photo photos/larch.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"A kit for you\\") && has(\\"A bottle, a strip, a map.\\")","Missing: the point \\"A kit for you\\" as a heading with its text.","Nahi mila: point \\"A kit for you\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Open numbers\\") && has(\\"Everybody sees every value.\\")","Missing: the point \\"Open numbers\\" as a heading with its text.","Nahi mila: point \\"Open numbers\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Schools too\\") && has(\\"Eleven classes so far.\\")","Missing: the point \\"Schools too\\" as a heading with its text.","Nahi mila: point \\"Schools too\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Fetch a kit\\")","Missing under How it goes: Fetch a kit","How it goes mein nahi mila: Fetch a kit"],["js:has(\\"Measure on the first Sunday\\")","Missing under How it goes: Measure on the first Sunday","How it goes mein nahi mila: Measure on the first Sunday"],["js:has(\\"Type in five numbers\\")","Missing under How it goes: Type in five numbers","How it goes mein nahi mila: Type in five numbers"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@riverwatch.example')","The footer needs a mail link to hello@riverwatch.example","Footer mein hello@riverwatch.example ka mail link ho"],["js:SRC.toLowerCase().includes('#0f8fb5')","Use the main colour #0f8fb5","Mukhya rang #0f8fb5 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>River Watch</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f3f9fb; color: #0c3347; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 300; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #0f8fb5; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 16px; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #0f8fb5; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #0f8fb5; color: #ffffff; }
    footer { padding: 40px 20px; text-align: center; background: #dcedf3; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>River Watch</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Clean water has witnesses</h1>
      <p>Two hundred people measure one river, every month.</p>
      <a class="btn" href="#more">Take a sample</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/sea.jpg" alt="Calm sea">
      <img class="photo" src="photos/larch.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>A kit for you</h2>
      <p>A bottle, a strip, a map.</p>
    </article>
    <article>
      <h2>Open numbers</h2>
      <p>Everybody sees every value.</p>
    </article>
    <article>
      <h2>Schools too</h2>
      <p>Eleven classes so far.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Fetch a kit</li>
      <li>Measure on the first Sunday</li>
      <li>Type in five numbers</li>
    </ol>
  </section>
  <footer id="contact">
    <p>River Watch</p>
    <a href="mailto:hello@riverwatch.example">hello@riverwatch.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Warm Hands', hi: 'Warm Hands' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Warm Hands** (a good cause). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Warm Hands\`. A \`nav\` with the name and three links.
- \`h1\`: \`Two thousand blankets before January\`, below it \`Winter is a date. We can be earlier.\` and the button \`Give a blanket\`.
- Photo: \`photos/sacks.jpg\`.
- Three points, each with a heading:
  - **Bought here**: From four weavers.
  - **Given at night**: Where people really sleep.
  - **Every rupee listed**: On one page.
- A price list under the heading \`What it costs\`:
  - **One blanket**: ₹350
  - **Family of four**: ₹1,400
  - **Weaver for a day**: ₹900
- A \`footer\` with the mail address \`hello@warmhands.example\`.`, hi: `**Warm Hands** (achha kaam). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Warm Hands\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Two thousand blankets before January\`, neeche \`Winter is a date. We can be earlier.\` aur button \`Give a blanket\`.
- Photo: \`photos/sacks.jpg\`.
- Teen points, har ek heading ke saath:
  - **Bought here**: From four weavers.
  - **Given at night**: Where people really sleep.
  - **Every rupee listed**: On one page.
- Heading \`What it costs\` ke neeche price list:
  - **One blanket**: ₹350
  - **Family of four**: ₹1,400
  - **Weaver for a day**: ₹900
- \`footer\` mein mail address \`hello@warmhands.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Two thousand blankets before January",["js:document.title.includes(\\"Warm Hands\\")","The title of the page should be Warm Hands","Page ka title Warm Hands ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Give a blanket\\")","The button Give a blanket is missing.","Button Give a blanket nahi mila."],["js:has(\\"Winter is a date. We can be earlier.\\")","This sentence is missing: Winter is a date. We can be earlier.","Ye vaakya nahi mila: Winter is a date. We can be earlier."],["js:SRC.includes('photos/sacks.jpg')","Use the photo photos/sacks.jpg","Photo photos/sacks.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Bought here\\") && has(\\"From four weavers.\\")","Missing: the point \\"Bought here\\" as a heading with its text.","Nahi mila: point \\"Bought here\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Given at night\\") && has(\\"Where people really sleep.\\")","Missing: the point \\"Given at night\\" as a heading with its text.","Nahi mila: point \\"Given at night\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Every rupee listed\\") && has(\\"On one page.\\")","Missing: the point \\"Every rupee listed\\" as a heading with its text.","Nahi mila: point \\"Every rupee listed\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"One blanket\\") && has(\\"₹350\\")","Missing under What it costs: One blanket, ₹350","What it costs mein nahi mila: One blanket, ₹350"],["js:has(\\"Family of four\\") && has(\\"₹1,400\\")","Missing under What it costs: Family of four, ₹1,400","What it costs mein nahi mila: Family of four, ₹1,400"],["js:has(\\"Weaver for a day\\") && has(\\"₹900\\")","Missing under What it costs: Weaver for a day, ₹900","What it costs mein nahi mila: Weaver for a day, ₹900"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@warmhands.example')","The footer needs a mail link to hello@warmhands.example","Footer mein hello@warmhands.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Warm Hands</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff4e8; color: #43201a; font: 18px/1.6 "Avenir Next", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #f0562f; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 20px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/sacks.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #f0562f; }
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
    <strong>Warm Hands</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Two thousand blankets before January</h1>
    <p>Winter is a date. We can be earlier.</p>
    <a class="btn" href="#more">Give a blanket</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Bought here</h2>
      <p>From four weavers.</p>
    </article>
    <article>
      <h2>Given at night</h2>
      <p>Where people really sleep.</p>
    </article>
    <article>
      <h2>Every rupee listed</h2>
      <p>On one page.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>One blanket</td><td>₹350</td></tr>
      <tr><td>Family of four</td><td>₹1,400</td></tr>
      <tr><td>Weaver for a day</td><td>₹900</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Warm Hands</p>
    <a href="mailto:hello@warmhands.example">hello@warmhands.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Second Life Paws', hi: 'Second Life Paws' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Second Life Paws** (a good cause). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Second Life Paws\`. A \`nav\` with the name and three links.
- \`h1\`: \`Old dogs need sofas\`, below it \`We find homes for animals that nobody asks for.\` and the button \`Meet them\`.
- Photo: \`photos/cat.jpg\`.
- Three points, each with a heading:
  - **Older than eight**: That is our speciality.
  - **Doctor paid**: For the first year.
  - **Try a weekend**: Love takes two days.
- Questions that unfold under the heading \`Good to know\`:
  - **I live in a small flat?** Old dogs sleep a lot.
  - **I work all day?** Some prefer that.
  - **Does it cost?** Only patience.
- A \`footer\` with the mail address \`hello@secondlifepaws.example\`.`, hi: `**Second Life Paws** (achha kaam). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Second Life Paws\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Old dogs need sofas\`, neeche \`We find homes for animals that nobody asks for.\` aur button \`Meet them\`.
- Photo: \`photos/cat.jpg\`.
- Teen points, har ek heading ke saath:
  - **Older than eight**: That is our speciality.
  - **Doctor paid**: For the first year.
  - **Try a weekend**: Love takes two days.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **I live in a small flat?** Old dogs sleep a lot.
  - **I work all day?** Some prefer that.
  - **Does it cost?** Only patience.
- \`footer\` mein mail address \`hello@secondlifepaws.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Old dogs need sofas",["js:document.title.includes(\\"Second Life Paws\\")","The title of the page should be Second Life Paws","Page ka title Second Life Paws ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Meet them\\")","The button Meet them is missing.","Button Meet them nahi mila."],["js:has(\\"We find homes for animals that nobody asks for.\\")","This sentence is missing: We find homes for animals that nobody asks for.","Ye vaakya nahi mila: We find homes for animals that nobody asks for."],["js:SRC.includes('photos/cat.jpg')","Use the photo photos/cat.jpg","Photo photos/cat.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Older than eight\\") && has(\\"That is our speciality.\\")","Missing: the point \\"Older than eight\\" as a heading with its text.","Nahi mila: point \\"Older than eight\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Doctor paid\\") && has(\\"For the first year.\\")","Missing: the point \\"Doctor paid\\" as a heading with its text.","Nahi mila: point \\"Doctor paid\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Try a weekend\\") && has(\\"Love takes two days.\\")","Missing: the point \\"Try a weekend\\" as a heading with its text.","Nahi mila: point \\"Try a weekend\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"I live in a small flat?\\") && has(\\"Old dogs sleep a lot.\\")","Missing under Good to know: I live in a small flat?, Old dogs sleep a lot.","Good to know mein nahi mila: I live in a small flat?, Old dogs sleep a lot."],["js:has(\\"I work all day?\\") && has(\\"Some prefer that.\\")","Missing under Good to know: I work all day?, Some prefer that.","Good to know mein nahi mila: I work all day?, Some prefer that."],["js:has(\\"Does it cost?\\") && has(\\"Only patience.\\")","Missing under Good to know: Does it cost?, Only patience.","Good to know mein nahi mila: Does it cost?, Only patience."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@secondlifepaws.example')","The footer needs a mail link to hello@secondlifepaws.example","Footer mein hello@secondlifepaws.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Second Life Paws</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff0f6; color: #4a1f44; font: 18px/1.6 "Trebuchet MS", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff5d9e; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/cat.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 34px; background: #ffd9e8; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    details { border-bottom: 1px solid #ff5d9e; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #ffd9e8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Second Life Paws</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Old dogs need sofas</h1>
    <p>We find homes for animals that nobody asks for.</p>
    <a class="btn" href="#more">Meet them</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Older than eight</h2>
      <p>That is our speciality.</p>
    </article>
    <article class="box">
      <h2>Doctor paid</h2>
      <p>For the first year.</p>
    </article>
    <article class="box">
      <h2>Try a weekend</h2>
      <p>Love takes two days.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>I live in a small flat?</summary><p>Old dogs sleep a lot.</p></details>
    <details name="faq"><summary>I work all day?</summary><p>Some prefer that.</p></details>
    <details name="faq"><summary>Does it cost?</summary><p>Only patience.</p></details>
  </section>
  <footer id="contact">
    <p>Second Life Paws</p>
    <a href="mailto:hello@secondlifepaws.example">hello@secondlifepaws.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Night School Tara', hi: 'Night School Tara' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Night School Tara** (a good cause). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Night School Tara\`. A \`nav\` with the name and three links.
- \`h1\`: \`It is never too late to read\`, below it \`Free evening classes for adults who missed school.\` and the button \`Learn or teach\`.
- Photo: \`photos/pencils.jpg\` and \`photos/desk.jpg\`.
- Three points, each with a heading:
  - **Nobody asks why**: We begin with your name.
  - **Two hours**: After work, with tea.
  - **Teachers wanted**: Patience is enough.
- The opening hours under the heading \`When we are open\`:
  - **Monday**: 19 to 21
  - **Wednesday**: 19 to 21
  - **Friday**: 19 to 21
- A \`footer\` with the mail address \`hello@nightschooltara.example\`.`, hi: `**Night School Tara** (achha kaam). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Night School Tara\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`It is never too late to read\`, neeche \`Free evening classes for adults who missed school.\` aur button \`Learn or teach\`.
- Photo: \`photos/pencils.jpg\` aur \`photos/desk.jpg\`.
- Teen points, har ek heading ke saath:
  - **Nobody asks why**: We begin with your name.
  - **Two hours**: After work, with tea.
  - **Teachers wanted**: Patience is enough.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Monday**: 19 to 21
  - **Wednesday**: 19 to 21
  - **Friday**: 19 to 21
- \`footer\` mein mail address \`hello@nightschooltara.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=It is never too late to read",["js:document.title.includes(\\"Night School Tara\\")","The title of the page should be Night School Tara","Page ka title Night School Tara ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Learn or teach\\")","The button Learn or teach is missing.","Button Learn or teach nahi mila."],["js:has(\\"Free evening classes for adults who missed school.\\")","This sentence is missing: Free evening classes for adults who missed school.","Ye vaakya nahi mila: Free evening classes for adults who missed school."],["js:SRC.includes('photos/pencils.jpg')","Use the photo photos/pencils.jpg","Photo photos/pencils.jpg lagao"],["js:SRC.includes('photos/desk.jpg')","Use the photo photos/desk.jpg","Photo photos/desk.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Nobody asks why\\") && has(\\"We begin with your name.\\")","Missing: the point \\"Nobody asks why\\" as a heading with its text.","Nahi mila: point \\"Nobody asks why\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two hours\\") && has(\\"After work, with tea.\\")","Missing: the point \\"Two hours\\" as a heading with its text.","Nahi mila: point \\"Two hours\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Teachers wanted\\") && has(\\"Patience is enough.\\")","Missing: the point \\"Teachers wanted\\" as a heading with its text.","Nahi mila: point \\"Teachers wanted\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Monday\\") && has(\\"19 to 21\\")","Missing under When we are open: Monday, 19 to 21","When we are open mein nahi mila: Monday, 19 to 21"],["js:has(\\"Wednesday\\") && has(\\"19 to 21\\")","Missing under When we are open: Wednesday, 19 to 21","When we are open mein nahi mila: Wednesday, 19 to 21"],["js:has(\\"Friday\\") && has(\\"19 to 21\\")","Missing under When we are open: Friday, 19 to 21","When we are open mein nahi mila: Friday, 19 to 21"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@nightschooltara.example')","The footer needs a mail link to hello@nightschooltara.example","Footer mein hello@nightschooltara.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Night School Tara</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f7f0e4; color: #2b211a; font: 18px/1.6 Georgia, "Times New Roman", serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 4px; background: #b4532a; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 4px; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #b4532a; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .hours div { display: flex; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid #b4532a; }
    .hours dd { margin: 0; }
    footer { padding: 40px 20px; text-align: center; background: #eadfcb; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Night School Tara</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>It is never too late to read</h1>
      <p>Free evening classes for adults who missed school.</p>
      <a class="btn" href="#more">Learn or teach</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/pencils.jpg" alt="Grey pencils on yellow">
      <img class="photo" src="photos/desk.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Nobody asks why</h2>
      <p>We begin with your name.</p>
    </article>
    <article>
      <h2>Two hours</h2>
      <p>After work, with tea.</p>
    </article>
    <article>
      <h2>Teachers wanted</h2>
      <p>Patience is enough.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Monday</dt><dd>19 to 21</dd></div>
      <div><dt>Wednesday</dt><dd>19 to 21</dd></div>
      <div><dt>Friday</dt><dd>19 to 21</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Night School Tara</p>
    <a href="mailto:hello@nightschooltara.example">hello@nightschooltara.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Books on Wheels', hi: 'Books on Wheels' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Books on Wheels** (a good cause). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Books on Wheels\`. A \`nav\` with the name and three links.
- \`h1\`: \`A library that comes to your village\`, below it \`Every second Tuesday the red bus brings nine hundred stories.\` and the button \`When do you come\`.
- Photo: \`photos/cookbook.jpg\`.
- Three points, each with a heading:
  - **Free**: Bring it back when you are done.
  - **In six languages**: And some without words.
  - **Driver reads**: Every stop starts with one story.
- Three big numbers under the heading \`In numbers\`:
  - **900**: books on board
  - **34**: villages
  - **1**: red bus
- A \`footer\` with the mail address \`hello@booksonwheels.example\`.`, hi: `**Books on Wheels** (achha kaam). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Books on Wheels\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A library that comes to your village\`, neeche \`Every second Tuesday the red bus brings nine hundred stories.\` aur button \`When do you come\`.
- Photo: \`photos/cookbook.jpg\`.
- Teen points, har ek heading ke saath:
  - **Free**: Bring it back when you are done.
  - **In six languages**: And some without words.
  - **Driver reads**: Every stop starts with one story.
- Heading \`In numbers\` ke neeche teen bade number:
  - **900**: books on board
  - **34**: villages
  - **1**: red bus
- \`footer\` mein mail address \`hello@booksonwheels.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A library that comes to your village",["js:document.title.includes(\\"Books on Wheels\\")","The title of the page should be Books on Wheels","Page ka title Books on Wheels ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"When do you come\\")","The button When do you come is missing.","Button When do you come nahi mila."],["js:has(\\"Every second Tuesday the red bus brings nine hundred stories.\\")","This sentence is missing: Every second Tuesday the red bus brings nine hundred stories.","Ye vaakya nahi mila: Every second Tuesday the red bus brings nine hundred stories."],["js:SRC.includes('photos/cookbook.jpg')","Use the photo photos/cookbook.jpg","Photo photos/cookbook.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Free\\") && has(\\"Bring it back when you are done.\\")","Missing: the point \\"Free\\" as a heading with its text.","Nahi mila: point \\"Free\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"In six languages\\") && has(\\"And some without words.\\")","Missing: the point \\"In six languages\\" as a heading with its text.","Nahi mila: point \\"In six languages\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Driver reads\\") && has(\\"Every stop starts with one story.\\")","Missing: the point \\"Driver reads\\" as a heading with its text.","Nahi mila: point \\"Driver reads\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"900\\") && has(\\"books on board\\")","Missing under In numbers: 900, books on board","In numbers mein nahi mila: 900, books on board"],["js:has(\\"34\\") && has(\\"villages\\")","Missing under In numbers: 34, villages","In numbers mein nahi mila: 34, villages"],["js:has(\\"1\\") && has(\\"red bus\\")","Missing under In numbers: 1, red bus","In numbers mein nahi mila: 1, red bus"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@booksonwheels.example')","The footer needs a mail link to hello@booksonwheels.example","Footer mein hello@booksonwheels.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Books on Wheels</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff4e8; color: #43201a; font: 18px/1.6 "Avenir Next", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #f0562f; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/cookbook.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #f0562f; padding-top: 18px; }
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
    <strong>Books on Wheels</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>A library that comes to your village</h1>
    <p>Every second Tuesday the red bus brings nine hundred stories.</p>
    <a class="btn" href="#more">When do you come</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Free</h2>
      <p>Bring it back when you are done.</p>
    </article>
    <article>
      <h2>In six languages</h2>
      <p>And some without words.</p>
    </article>
    <article>
      <h2>Driver reads</h2>
      <p>Every stop starts with one story.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>900</dt><dd>books on board</dd></div>
      <div><dt>34</dt><dd>villages</dd></div>
      <div><dt>1</dt><dd>red bus</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Books on Wheels</p>
    <a href="mailto:hello@booksonwheels.example">hello@booksonwheels.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Dark Sky Trust', hi: 'Dark Sky Trust' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Dark Sky Trust** (a good cause). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Dark Sky Trust\`. A \`nav\` with the name and three links.
- \`h1\`: \`Give the night back\`, below it \`We turn lamps down, so that the stars come out.\` and the button \`Look up tonight\`.
- Photo: \`photos/stars.jpg\`.
- Three points, each with a heading:
  - **Softer lamps**: They look at the road, not at the sky.
  - **Less money**: Towns save a third.
  - **Owls**: They came back first.
- The way in three steps under the heading \`How it goes\`:
  - **Look up and count the stars**
  - **Send us the number**
  - **Ask your town for softer lamps**
- A \`footer\` with the mail address \`hello@darkskytrust.example\`.`, hi: `**Dark Sky Trust** (achha kaam). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Dark Sky Trust\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Give the night back\`, neeche \`We turn lamps down, so that the stars come out.\` aur button \`Look up tonight\`.
- Photo: \`photos/stars.jpg\`.
- Teen points, har ek heading ke saath:
  - **Softer lamps**: They look at the road, not at the sky.
  - **Less money**: Towns save a third.
  - **Owls**: They came back first.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Look up and count the stars**
  - **Send us the number**
  - **Ask your town for softer lamps**
- \`footer\` mein mail address \`hello@darkskytrust.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Give the night back",["js:document.title.includes(\\"Dark Sky Trust\\")","The title of the page should be Dark Sky Trust","Page ka title Dark Sky Trust ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Look up tonight\\")","The button Look up tonight is missing.","Button Look up tonight nahi mila."],["js:has(\\"We turn lamps down, so that the stars come out.\\")","This sentence is missing: We turn lamps down, so that the stars come out.","Ye vaakya nahi mila: We turn lamps down, so that the stars come out."],["js:SRC.includes('photos/stars.jpg')","Use the photo photos/stars.jpg","Photo photos/stars.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Softer lamps\\") && has(\\"They look at the road, not at the sky.\\")","Missing: the point \\"Softer lamps\\" as a heading with its text.","Nahi mila: point \\"Softer lamps\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Less money\\") && has(\\"Towns save a third.\\")","Missing: the point \\"Less money\\" as a heading with its text.","Nahi mila: point \\"Less money\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Owls\\") && has(\\"They came back first.\\")","Missing: the point \\"Owls\\" as a heading with its text.","Nahi mila: point \\"Owls\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Look up and count the stars\\")","Missing under How it goes: Look up and count the stars","How it goes mein nahi mila: Look up and count the stars"],["js:has(\\"Send us the number\\")","Missing under How it goes: Send us the number","How it goes mein nahi mila: Send us the number"],["js:has(\\"Ask your town for softer lamps\\")","Missing under How it goes: Ask your town for softer lamps","How it goes mein nahi mila: Ask your town for softer lamps"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@darkskytrust.example')","The footer needs a mail link to hello@darkskytrust.example","Footer mein hello@darkskytrust.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dark Sky Trust</title>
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
    <strong>Dark Sky Trust</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Give the night back</h1>
    <div class="under">
      <p>We turn lamps down, so that the stars come out.</p>
      <a class="btn" href="#more">Look up tonight</a>
    </div>
    <img class="photo" src="photos/stars.jpg" alt="Thousands of galaxies">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Softer lamps</h2>
      <p>They look at the road, not at the sky.</p>
    </article>
    <article>
      <h2>Less money</h2>
      <p>Towns save a third.</p>
    </article>
    <article>
      <h2>Owls</h2>
      <p>They came back first.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Look up and count the stars</li>
      <li>Send us the number</li>
      <li>Ask your town for softer lamps</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Dark Sky Trust</p>
    <a href="mailto:hello@darkskytrust.example">hello@darkskytrust.example</a>
  </footer>
</body>
</html>` } },
  ],
};
