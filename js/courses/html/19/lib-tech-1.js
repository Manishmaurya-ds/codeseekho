export default {
  id: 'lib-tech-1',
  title: { en: 'Websites: Apps and technology 1', hi: 'Websites: Apps aur technology 1' },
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
    { h: { en: 'Tarang Books', hi: 'Tarang Books' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Tarang Books** (an app or a technical product). Look: colours behind frosted glass. Main colour \`#ff7ac6\` on \`#1a1440\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Tarang Books\`. A \`nav\` with the name and three links.
- \`h1\`: \`Accounts that write themselves\`, below it \`Take a photo of the bill. We do the rest.\` and the button \`Try it free\`.
- Photo: \`photos/shapes.jpg\`.
- Three points, each with a heading:
  - **Photo in**: Entry done in two seconds.
  - **Tax ready**: Every month, in one file.
  - **Asks when unsure**: It never guesses with your money.
- A price list under the heading \`What it costs\`:
  - **One person**: ₹0
  - **Small shop**: ₹499
  - **Office**: ₹1,499
- A \`footer\` with the mail address \`hello@tarangbooks.example\`.`, hi: `**Tarang Books** (app ya technical product). Look: dhundhle kaanch ke peeche rang. Mukhya rang \`#ff7ac6\`, zameen \`#1a1440\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Tarang Books\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Accounts that write themselves\`, neeche \`Take a photo of the bill. We do the rest.\` aur button \`Try it free\`.
- Photo: \`photos/shapes.jpg\`.
- Teen points, har ek heading ke saath:
  - **Photo in**: Entry done in two seconds.
  - **Tax ready**: Every month, in one file.
  - **Asks when unsure**: It never guesses with your money.
- Heading \`What it costs\` ke neeche price list:
  - **One person**: ₹0
  - **Small shop**: ₹499
  - **Office**: ₹1,499
- \`footer\` mein mail address \`hello@tarangbooks.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Accounts that write themselves",["js:document.title.includes(\\"Tarang Books\\")","The title of the page should be Tarang Books","Page ka title Tarang Books ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Try it free\\")","The button Try it free is missing.","Button Try it free nahi mila."],["js:has(\\"Take a photo of the bill. We do the rest.\\")","This sentence is missing: Take a photo of the bill. We do the rest.","Ye vaakya nahi mila: Take a photo of the bill. We do the rest."],["js:SRC.includes('photos/shapes.jpg')","Use the photo photos/shapes.jpg","Photo photos/shapes.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Photo in\\") && has(\\"Entry done in two seconds.\\")","Missing: the point \\"Photo in\\" as a heading with its text.","Nahi mila: point \\"Photo in\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Tax ready\\") && has(\\"Every month, in one file.\\")","Missing: the point \\"Tax ready\\" as a heading with its text.","Nahi mila: point \\"Tax ready\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Asks when unsure\\") && has(\\"It never guesses with your money.\\")","Missing: the point \\"Asks when unsure\\" as a heading with its text.","Nahi mila: point \\"Asks when unsure\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"One person\\") && has(\\"₹0\\")","Missing under What it costs: One person, ₹0","What it costs mein nahi mila: One person, ₹0"],["js:has(\\"Small shop\\") && has(\\"₹499\\")","Missing under What it costs: Small shop, ₹499","What it costs mein nahi mila: Small shop, ₹499"],["js:has(\\"Office\\") && has(\\"₹1,499\\")","Missing under What it costs: Office, ₹1,499","What it costs mein nahi mila: Office, ₹1,499"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@tarangbooks.example')","The footer needs a mail link to hello@tarangbooks.example","Footer mein hello@tarangbooks.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff7ac6')","Use the main colour #ff7ac6","Mukhya rang #ff7ac6 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang Books</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1a1440; color: #ffffff; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff7ac6; color: #111111; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 26px; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #ff7ac6; padding-top: 18px; }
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
    <strong>Tarang Books</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Accounts that write themselves</h1>
      <p>Take a photo of the bill. We do the rest.</p>
      <a class="btn" href="#more">Try it free</a>
    </div>
    <img class="photo" src="photos/shapes.jpg" alt="Coloured shapes floating in space">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Photo in</h2>
      <p>Entry done in two seconds.</p>
    </article>
    <article>
      <h2>Tax ready</h2>
      <p>Every month, in one file.</p>
    </article>
    <article>
      <h2>Asks when unsure</h2>
      <p>It never guesses with your money.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>One person</td><td>₹0</td></tr>
      <tr><td>Small shop</td><td>₹499</td></tr>
      <tr><td>Office</td><td>₹1,499</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Tarang Books</p>
    <a href="mailto:hello@tarangbooks.example">hello@tarangbooks.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Nightowl Alarm', hi: 'Nightowl Alarm' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Nightowl Alarm** (an app or a technical product). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: everything in the middle, the photo stands in an arch like a window.

- Title of the page: \`Nightowl Alarm\`. A \`nav\` with the name and three links.
- \`h1\`: \`Wakes you when you are ready\`, below it \`An alarm that listens to your sleep and waits for a light moment.\` and the button \`Get the app\`.
- Photo: \`photos/stars.jpg\`.
- Three points, each with a heading:
  - **Half an hour**: It chooses the minute.
  - **Nothing is stored**: It forgets your night.
  - **Real birds**: Recorded at six in the morning.
- Questions that unfold under the heading \`Good to know\`:
  - **Does it hear me talk?** It hears movement, not words.
  - **Does it need internet?** No.
  - **What if I sleep on?** Then the birds get louder.
- A \`footer\` with the mail address \`hello@nightowlalarm.example\`.`, hi: `**Nightowl Alarm** (app ya technical product). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: sab beech mein, photo khidki jaisi mehraab mein.

- Page ka title: \`Nightowl Alarm\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Wakes you when you are ready\`, neeche \`An alarm that listens to your sleep and waits for a light moment.\` aur button \`Get the app\`.
- Photo: \`photos/stars.jpg\`.
- Teen points, har ek heading ke saath:
  - **Half an hour**: It chooses the minute.
  - **Nothing is stored**: It forgets your night.
  - **Real birds**: Recorded at six in the morning.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Does it hear me talk?** It hears movement, not words.
  - **Does it need internet?** No.
  - **What if I sleep on?** Then the birds get louder.
- \`footer\` mein mail address \`hello@nightowlalarm.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Wakes you when you are ready",["js:document.title.includes(\\"Nightowl Alarm\\")","The title of the page should be Nightowl Alarm","Page ka title Nightowl Alarm ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Get the app\\")","The button Get the app is missing.","Button Get the app nahi mila."],["js:has(\\"An alarm that listens to your sleep and waits for a light moment.\\")","This sentence is missing: An alarm that listens to your sleep and waits for a light moment.","Ye vaakya nahi mila: An alarm that listens to your sleep and waits for a light moment."],["js:SRC.includes('photos/stars.jpg')","Use the photo photos/stars.jpg","Photo photos/stars.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Half an hour\\") && has(\\"It chooses the minute.\\")","Missing: the point \\"Half an hour\\" as a heading with its text.","Nahi mila: point \\"Half an hour\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Nothing is stored\\") && has(\\"It forgets your night.\\")","Missing: the point \\"Nothing is stored\\" as a heading with its text.","Nahi mila: point \\"Nothing is stored\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Real birds\\") && has(\\"Recorded at six in the morning.\\")","Missing: the point \\"Real birds\\" as a heading with its text.","Nahi mila: point \\"Real birds\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Does it hear me talk?\\") && has(\\"It hears movement, not words.\\")","Missing under Good to know: Does it hear me talk?, It hears movement, not words.","Good to know mein nahi mila: Does it hear me talk?, It hears movement, not words."],["js:has(\\"Does it need internet?\\") && has(\\"No.\\")","Missing under Good to know: Does it need internet?, No.","Good to know mein nahi mila: Does it need internet?, No."],["js:has(\\"What if I sleep on?\\") && has(\\"Then the birds get louder.\\")","Missing under Good to know: What if I sleep on?, Then the birds get louder.","Good to know mein nahi mila: What if I sleep on?, Then the birds get louder."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@nightowlalarm.example')","The footer needs a mail link to hello@nightowlalarm.example","Footer mein hello@nightowlalarm.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Nightowl Alarm</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #07111f; color: #e3edf9; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #39d0ff; color: #111111; text-decoration: none; }
    .hero { display: grid; justify-items: center; gap: 20px; text-align: center; padding: 50px 20px; }
    .hero img { width: min(80vw, 360px); aspect-ratio: 3 / 4; object-fit: cover; border-radius: 200px 200px 0 0; }
    h1 { font-size: clamp(40px, 9vw, 100px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #39d0ff; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    details { border-bottom: 1px solid #39d0ff; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #0e1c30; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#0e1c30 1px, transparent 1px) 0 0 / 100% 48px, linear-gradient(90deg, #0e1c30 1px, #07111f 1px) 0 0 / 48px 100%; }
    .box { border: 1px solid #1d3354; }
  </style>
</head>
<body>
  <nav>
    <strong>Nightowl Alarm</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Wakes you when you are ready</h1>
    <img class="photo" src="photos/stars.jpg" alt="Thousands of galaxies">
    <p>An alarm that listens to your sleep and waits for a light moment.</p>
    <a class="btn" href="#more">Get the app</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Half an hour</h2>
      <p>It chooses the minute.</p>
    </article>
    <article>
      <h2>Nothing is stored</h2>
      <p>It forgets your night.</p>
    </article>
    <article>
      <h2>Real birds</h2>
      <p>Recorded at six in the morning.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Does it hear me talk?</summary><p>It hears movement, not words.</p></details>
    <details name="faq"><summary>Does it need internet?</summary><p>No.</p></details>
    <details name="faq"><summary>What if I sleep on?</summary><p>Then the birds get louder.</p></details>
  </section>
  <footer id="contact">
    <p>Nightowl Alarm</p>
    <a href="mailto:hello@nightowlalarm.example">hello@nightowlalarm.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Kisan Cast', hi: 'Kisan Cast' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Kisan Cast** (an app or a technical product). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Kisan Cast\`. A \`nav\` with the name and three links.
- \`h1\`: \`Weather for one field\`, below it \`Not for the district. For your field, tomorrow at six.\` and the button \`Enter your field\`.
- Photo: \`photos/larch.jpg\`.
- Three points, each with a heading:
  - **One field**: A square of a hundred metres.
  - **By voice**: In nine languages.
  - **Works offline**: The last forecast stays.
- Three big numbers under the heading \`In numbers\`:
  - **9**: languages
  - **100**: metres
  - **6**: in the morning
- A \`footer\` with the mail address \`hello@kisancast.example\`.`, hi: `**Kisan Cast** (app ya technical product). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Kisan Cast\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Weather for one field\`, neeche \`Not for the district. For your field, tomorrow at six.\` aur button \`Enter your field\`.
- Photo: \`photos/larch.jpg\`.
- Teen points, har ek heading ke saath:
  - **One field**: A square of a hundred metres.
  - **By voice**: In nine languages.
  - **Works offline**: The last forecast stays.
- Heading \`In numbers\` ke neeche teen bade number:
  - **9**: languages
  - **100**: metres
  - **6**: in the morning
- \`footer\` mein mail address \`hello@kisancast.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Weather for one field",["js:document.title.includes(\\"Kisan Cast\\")","The title of the page should be Kisan Cast","Page ka title Kisan Cast ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Enter your field\\")","The button Enter your field is missing.","Button Enter your field nahi mila."],["js:has(\\"Not for the district. For your field, tomorrow at six.\\")","This sentence is missing: Not for the district. For your field, tomorrow at six.","Ye vaakya nahi mila: Not for the district. For your field, tomorrow at six."],["js:SRC.includes('photos/larch.jpg')","Use the photo photos/larch.jpg","Photo photos/larch.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One field\\") && has(\\"A square of a hundred metres.\\")","Missing: the point \\"One field\\" as a heading with its text.","Nahi mila: point \\"One field\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"By voice\\") && has(\\"In nine languages.\\")","Missing: the point \\"By voice\\" as a heading with its text.","Nahi mila: point \\"By voice\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Works offline\\") && has(\\"The last forecast stays.\\")","Missing: the point \\"Works offline\\" as a heading with its text.","Nahi mila: point \\"Works offline\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"9\\") && has(\\"languages\\")","Missing under In numbers: 9, languages","In numbers mein nahi mila: 9, languages"],["js:has(\\"100\\") && has(\\"metres\\")","Missing under In numbers: 100, metres","In numbers mein nahi mila: 100, metres"],["js:has(\\"6\\") && has(\\"in the morning\\")","Missing under In numbers: 6, in the morning","In numbers mein nahi mila: 6, in the morning"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@kisancast.example')","The footer needs a mail link to hello@kisancast.example","Footer mein hello@kisancast.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kisan Cast</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef3ea; color: #1f3527; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #4e8a55; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/larch.jpg) center / cover; }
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
    <strong>Kisan Cast</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Weather for one field</h1>
    <p>Not for the district. For your field, tomorrow at six.</p>
    <a class="btn" href="#more">Enter your field</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>One field</h2>
      <p>A square of a hundred metres.</p>
    </article>
    <article class="box">
      <h2>By voice</h2>
      <p>In nine languages.</p>
    </article>
    <article class="box">
      <h2>Works offline</h2>
      <p>The last forecast stays.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>9</dt><dd>languages</dd></div>
      <div><dt>100</dt><dd>metres</dd></div>
      <div><dt>6</dt><dd>in the morning</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Kisan Cast</p>
    <a href="mailto:hello@kisancast.example">hello@kisancast.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Pocket Studio', hi: 'Pocket Studio' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Pocket Studio** (an app or a technical product). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Pocket Studio\`. A \`nav\` with the name and three links.
- \`h1\`: \`Record anywhere, sound like nowhere\`, below it \`A microphone the size of a matchbox, and an app that removes the bus.\` and the button \`Hear the difference\`.
- Photo: \`photos/headphones.jpg\`.
- Three points, each with a heading:
  - **Takes out noise**: Not your breath.
  - **Cuts the ums**: If you want.
  - **One button**: Red.
- A price list under the heading \`What it costs\`:
  - **App**: ₹0
  - **Microphone**: ₹3,900
  - **Both for bands**: ₹9,900
- A \`footer\` with the mail address \`hello@pocketstudio.example\`.`, hi: `**Pocket Studio** (app ya technical product). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Pocket Studio\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Record anywhere, sound like nowhere\`, neeche \`A microphone the size of a matchbox, and an app that removes the bus.\` aur button \`Hear the difference\`.
- Photo: \`photos/headphones.jpg\`.
- Teen points, har ek heading ke saath:
  - **Takes out noise**: Not your breath.
  - **Cuts the ums**: If you want.
  - **One button**: Red.
- Heading \`What it costs\` ke neeche price list:
  - **App**: ₹0
  - **Microphone**: ₹3,900
  - **Both for bands**: ₹9,900
- \`footer\` mein mail address \`hello@pocketstudio.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Record anywhere, sound like nowhere",["js:document.title.includes(\\"Pocket Studio\\")","The title of the page should be Pocket Studio","Page ka title Pocket Studio ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Hear the difference\\")","The button Hear the difference is missing.","Button Hear the difference nahi mila."],["js:has(\\"A microphone the size of a matchbox, and an app that removes the bus.\\")","This sentence is missing: A microphone the size of a matchbox, and an app that removes the bus.","Ye vaakya nahi mila: A microphone the size of a matchbox, and an app that removes the bus."],["js:SRC.includes('photos/headphones.jpg')","Use the photo photos/headphones.jpg","Photo photos/headphones.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Takes out noise\\") && has(\\"Not your breath.\\")","Missing: the point \\"Takes out noise\\" as a heading with its text.","Nahi mila: point \\"Takes out noise\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Cuts the ums\\") && has(\\"If you want.\\")","Missing: the point \\"Cuts the ums\\" as a heading with its text.","Nahi mila: point \\"Cuts the ums\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One button\\") && has(\\"Red.\\")","Missing: the point \\"One button\\" as a heading with its text.","Nahi mila: point \\"One button\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"App\\") && has(\\"₹0\\")","Missing under What it costs: App, ₹0","What it costs mein nahi mila: App, ₹0"],["js:has(\\"Microphone\\") && has(\\"₹3,900\\")","Missing under What it costs: Microphone, ₹3,900","What it costs mein nahi mila: Microphone, ₹3,900"],["js:has(\\"Both for bands\\") && has(\\"₹9,900\\")","Missing under What it costs: Both for bands, ₹9,900","What it costs mein nahi mila: Both for bands, ₹9,900"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@pocketstudio.example')","The footer needs a mail link to hello@pocketstudio.example","Footer mein hello@pocketstudio.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pocket Studio</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0c0c0e; color: #f2f0ec; font: 18px/1.6 "Helvetica Neue", Arial, sans-serif; }
    h1, h2, h3 { font-weight: 200; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #c9a45c; color: #111111; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 0; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #c9a45c; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #c9a45c; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #1a1a1e; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1, h2 { letter-spacing: -0.03em; }
  </style>
</head>
<body>
  <nav>
    <strong>Pocket Studio</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Record anywhere, sound like nowhere</h1>
      <p>A microphone the size of a matchbox, and an app that removes the bus.</p>
      <a class="btn" href="#more">Hear the difference</a>
    </div>
    <img class="photo" src="photos/headphones.jpg" alt="Black headphones">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Takes out noise</h2>
      <p>Not your breath.</p>
    </article>
    <article>
      <h2>Cuts the ums</h2>
      <p>If you want.</p>
    </article>
    <article>
      <h2>One button</h2>
      <p>Red.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>App</td><td>₹0</td></tr>
      <tr><td>Microphone</td><td>₹3,900</td></tr>
      <tr><td>Both for bands</td><td>₹9,900</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Pocket Studio</p>
    <a href="mailto:hello@pocketstudio.example">hello@pocketstudio.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Volt Share', hi: 'Volt Share' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Volt Share** (an app or a technical product). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Volt Share\`. A \`nav\` with the name and three links.
- \`h1\`: \`Charge at your neighbour's\`, below it \`Find a plug next door, park, plug in, have tea.\` and the button \`Find a plug\`.
- Photo: \`photos/car.jpg\`.
- Three points, each with a heading:
  - **Real neighbours**: With a name and a bell.
  - **Price before**: Shown per unit.
  - **Tea is optional**: But common.
- The way in three steps under the heading \`How it goes\`:
  - **See plugs near you**
  - **Ring the bell**
  - **Pay for the units**
- A \`footer\` with the mail address \`hello@voltshare.example\`.`, hi: `**Volt Share** (app ya technical product). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Volt Share\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Charge at your neighbour's\`, neeche \`Find a plug next door, park, plug in, have tea.\` aur button \`Find a plug\`.
- Photo: \`photos/car.jpg\`.
- Teen points, har ek heading ke saath:
  - **Real neighbours**: With a name and a bell.
  - **Price before**: Shown per unit.
  - **Tea is optional**: But common.
- Heading \`How it goes\` ke neeche teen kadam:
  - **See plugs near you**
  - **Ring the bell**
  - **Pay for the units**
- \`footer\` mein mail address \`hello@voltshare.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Charge at your neighbour's",["js:document.title.includes(\\"Volt Share\\")","The title of the page should be Volt Share","Page ka title Volt Share ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Find a plug\\")","The button Find a plug is missing.","Button Find a plug nahi mila."],["js:has(\\"Find a plug next door, park, plug in, have tea.\\")","This sentence is missing: Find a plug next door, park, plug in, have tea.","Ye vaakya nahi mila: Find a plug next door, park, plug in, have tea."],["js:SRC.includes('photos/car.jpg')","Use the photo photos/car.jpg","Photo photos/car.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Real neighbours\\") && has(\\"With a name and a bell.\\")","Missing: the point \\"Real neighbours\\" as a heading with its text.","Nahi mila: point \\"Real neighbours\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Price before\\") && has(\\"Shown per unit.\\")","Missing: the point \\"Price before\\" as a heading with its text.","Nahi mila: point \\"Price before\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Tea is optional\\") && has(\\"But common.\\")","Missing: the point \\"Tea is optional\\" as a heading with its text.","Nahi mila: point \\"Tea is optional\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"See plugs near you\\")","Missing under How it goes: See plugs near you","How it goes mein nahi mila: See plugs near you"],["js:has(\\"Ring the bell\\")","Missing under How it goes: Ring the bell","How it goes mein nahi mila: Ring the bell"],["js:has(\\"Pay for the units\\")","Missing under How it goes: Pay for the units","How it goes mein nahi mila: Pay for the units"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@voltshare.example')","The footer needs a mail link to hello@voltshare.example","Footer mein hello@voltshare.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Volt Share</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #07111f; color: #e3edf9; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #39d0ff; color: #111111; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 14px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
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
    <strong>Volt Share</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Charge at your neighbour's</h1>
    <p>Find a plug next door, park, plug in, have tea.</p>
    <a class="btn" href="#more">Find a plug</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Real neighbours</h2>
      <p>With a name and a bell.</p>
    </article>
    <article>
      <h2>Price before</h2>
      <p>Shown per unit.</p>
    </article>
    <article>
      <h2>Tea is optional</h2>
      <p>But common.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>See plugs near you</li>
      <li>Ring the bell</li>
      <li>Pay for the units</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Volt Share</p>
    <a href="mailto:hello@voltshare.example">hello@voltshare.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Shelf Scan', hi: 'Shelf Scan' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Shelf Scan** (an app or a technical product). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: everything in the middle, the photo stands in an arch like a window.

- Title of the page: \`Shelf Scan\`. A \`nav\` with the name and three links.
- \`h1\`: \`Know what is in your fridge\`, below it \`Scan once, and never buy a third jar of mustard again.\` and the button \`Scan a shelf\`.
- Photo: \`photos/strawberry.jpg\`.
- Three points, each with a heading:
  - **Knows dates**: And tells you two days before.
  - **Cooks with you**: From what is there.
  - **Shared list**: No more two milks.
- Three big numbers under the heading \`In numbers\`:
  - **31**: percent less waste
  - **2**: seconds a scan
  - **1**: mustard
- A \`footer\` with the mail address \`hello@shelfscan.example\`.`, hi: `**Shelf Scan** (app ya technical product). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: sab beech mein, photo khidki jaisi mehraab mein.

- Page ka title: \`Shelf Scan\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Know what is in your fridge\`, neeche \`Scan once, and never buy a third jar of mustard again.\` aur button \`Scan a shelf\`.
- Photo: \`photos/strawberry.jpg\`.
- Teen points, har ek heading ke saath:
  - **Knows dates**: And tells you two days before.
  - **Cooks with you**: From what is there.
  - **Shared list**: No more two milks.
- Heading \`In numbers\` ke neeche teen bade number:
  - **31**: percent less waste
  - **2**: seconds a scan
  - **1**: mustard
- \`footer\` mein mail address \`hello@shelfscan.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Know what is in your fridge",["js:document.title.includes(\\"Shelf Scan\\")","The title of the page should be Shelf Scan","Page ka title Shelf Scan ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Scan a shelf\\")","The button Scan a shelf is missing.","Button Scan a shelf nahi mila."],["js:has(\\"Scan once, and never buy a third jar of mustard again.\\")","This sentence is missing: Scan once, and never buy a third jar of mustard again.","Ye vaakya nahi mila: Scan once, and never buy a third jar of mustard again."],["js:SRC.includes('photos/strawberry.jpg')","Use the photo photos/strawberry.jpg","Photo photos/strawberry.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Knows dates\\") && has(\\"And tells you two days before.\\")","Missing: the point \\"Knows dates\\" as a heading with its text.","Nahi mila: point \\"Knows dates\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Cooks with you\\") && has(\\"From what is there.\\")","Missing: the point \\"Cooks with you\\" as a heading with its text.","Nahi mila: point \\"Cooks with you\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Shared list\\") && has(\\"No more two milks.\\")","Missing: the point \\"Shared list\\" as a heading with its text.","Nahi mila: point \\"Shared list\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"31\\") && has(\\"percent less waste\\")","Missing under In numbers: 31, percent less waste","In numbers mein nahi mila: 31, percent less waste"],["js:has(\\"2\\") && has(\\"seconds a scan\\")","Missing under In numbers: 2, seconds a scan","In numbers mein nahi mila: 2, seconds a scan"],["js:has(\\"1\\") && has(\\"mustard\\")","Missing under In numbers: 1, mustard","In numbers mein nahi mila: 1, mustard"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@shelfscan.example')","The footer needs a mail link to hello@shelfscan.example","Footer mein hello@shelfscan.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shelf Scan</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff0f6; color: #4a1f44; font: 18px/1.6 "Trebuchet MS", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff5d9e; color: #ffffff; text-decoration: none; }
    .hero { display: grid; justify-items: center; gap: 20px; text-align: center; padding: 50px 20px; }
    .hero img { width: min(80vw, 360px); aspect-ratio: 3 / 4; object-fit: cover; border-radius: 200px 200px 0 0; }
    h1 { font-size: clamp(40px, 9vw, 100px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 34px; background: #ffd9e8; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #ff5d9e; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #ffd9e8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Shelf Scan</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Know what is in your fridge</h1>
    <img class="photo" src="photos/strawberry.jpg" alt="Strawberries on a pink plate">
    <p>Scan once, and never buy a third jar of mustard again.</p>
    <a class="btn" href="#more">Scan a shelf</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Knows dates</h2>
      <p>And tells you two days before.</p>
    </article>
    <article class="box">
      <h2>Cooks with you</h2>
      <p>From what is there.</p>
    </article>
    <article class="box">
      <h2>Shared list</h2>
      <p>No more two milks.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>31</dt><dd>percent less waste</dd></div>
      <div><dt>2</dt><dd>seconds a scan</dd></div>
      <div><dt>1</dt><dd>mustard</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Shelf Scan</p>
    <a href="mailto:hello@shelfscan.example">hello@shelfscan.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Clear Desk', hi: 'Clear Desk' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Clear Desk** (an app or a technical product). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Clear Desk\`. A \`nav\` with the name and three links.
- \`h1\`: \`One list for the whole office\`, below it \`Tasks, talk and files, without twelve open windows.\` and the button \`Start a list\`.
- Photo: \`photos/workspace.jpg\`.
- Three points, each with a heading:
  - **One line each**: A task is a sentence.
  - **Quiet**: It never blinks after six.
  - **Leave any time**: Take everything with you.
- A price list under the heading \`What it costs\`:
  - **Up to five people**: ₹0
  - **Team**: ₹299
  - **Company**: ₹899
- A \`footer\` with the mail address \`hello@cleardesk.example\`.`, hi: `**Clear Desk** (app ya technical product). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Clear Desk\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`One list for the whole office\`, neeche \`Tasks, talk and files, without twelve open windows.\` aur button \`Start a list\`.
- Photo: \`photos/workspace.jpg\`.
- Teen points, har ek heading ke saath:
  - **One line each**: A task is a sentence.
  - **Quiet**: It never blinks after six.
  - **Leave any time**: Take everything with you.
- Heading \`What it costs\` ke neeche price list:
  - **Up to five people**: ₹0
  - **Team**: ₹299
  - **Company**: ₹899
- \`footer\` mein mail address \`hello@cleardesk.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=One list for the whole office",["js:document.title.includes(\\"Clear Desk\\")","The title of the page should be Clear Desk","Page ka title Clear Desk ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Start a list\\")","The button Start a list is missing.","Button Start a list nahi mila."],["js:has(\\"Tasks, talk and files, without twelve open windows.\\")","This sentence is missing: Tasks, talk and files, without twelve open windows.","Ye vaakya nahi mila: Tasks, talk and files, without twelve open windows."],["js:SRC.includes('photos/workspace.jpg')","Use the photo photos/workspace.jpg","Photo photos/workspace.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One line each\\") && has(\\"A task is a sentence.\\")","Missing: the point \\"One line each\\" as a heading with its text.","Nahi mila: point \\"One line each\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Quiet\\") && has(\\"It never blinks after six.\\")","Missing: the point \\"Quiet\\" as a heading with its text.","Nahi mila: point \\"Quiet\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Leave any time\\") && has(\\"Take everything with you.\\")","Missing: the point \\"Leave any time\\" as a heading with its text.","Nahi mila: point \\"Leave any time\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Up to five people\\") && has(\\"₹0\\")","Missing under What it costs: Up to five people, ₹0","What it costs mein nahi mila: Up to five people, ₹0"],["js:has(\\"Team\\") && has(\\"₹299\\")","Missing under What it costs: Team, ₹299","What it costs mein nahi mila: Team, ₹299"],["js:has(\\"Company\\") && has(\\"₹899\\")","Missing under What it costs: Company, ₹899","What it costs mein nahi mila: Company, ₹899"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@cleardesk.example')","The footer needs a mail link to hello@cleardesk.example","Footer mein hello@cleardesk.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Clear Desk</title>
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
    .feat article { border-top: 2px solid #e1251b; padding-top: 18px; }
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
    <strong>Clear Desk</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>One list for the whole office</h1>
    <div class="under">
      <p>Tasks, talk and files, without twelve open windows.</p>
      <a class="btn" href="#more">Start a list</a>
    </div>
    <img class="photo" src="photos/workspace.jpg" alt="Laptop and chair at a wooden desk">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>One line each</h2>
      <p>A task is a sentence.</p>
    </article>
    <article>
      <h2>Quiet</h2>
      <p>It never blinks after six.</p>
    </article>
    <article>
      <h2>Leave any time</h2>
      <p>Take everything with you.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Up to five people</td><td>₹0</td></tr>
      <tr><td>Team</td><td>₹299</td></tr>
      <tr><td>Company</td><td>₹899</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Clear Desk</p>
    <a href="mailto:hello@cleardesk.example">hello@cleardesk.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Orbit One', hi: 'Orbit One' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Orbit One** (an app or a technical product). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Orbit One\`. A \`nav\` with the name and three links.
- \`h1\`: \`A satellite for your school\`, below it \`Your pupils build it. We launch it. It sends a photo home.\` and the button \`How it works\`.
- Photo: \`photos/rocket.jpg\`.
- Three points, each with a heading:
  - **Built in class**: From a kit with 61 parts.
  - **Real launch**: Four schools share a rocket.
  - **First photo**: On the wall within a day.
- The way in three steps under the heading \`How it goes\`:
  - **Build it in twelve weeks**
  - **Watch the launch together**
  - **Receive the first photo**
- A \`footer\` with the mail address \`hello@orbitone.example\`.`, hi: `**Orbit One** (app ya technical product). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Orbit One\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A satellite for your school\`, neeche \`Your pupils build it. We launch it. It sends a photo home.\` aur button \`How it works\`.
- Photo: \`photos/rocket.jpg\`.
- Teen points, har ek heading ke saath:
  - **Built in class**: From a kit with 61 parts.
  - **Real launch**: Four schools share a rocket.
  - **First photo**: On the wall within a day.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Build it in twelve weeks**
  - **Watch the launch together**
  - **Receive the first photo**
- \`footer\` mein mail address \`hello@orbitone.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A satellite for your school",["js:document.title.includes(\\"Orbit One\\")","The title of the page should be Orbit One","Page ka title Orbit One ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"How it works\\")","The button How it works is missing.","Button How it works nahi mila."],["js:has(\\"Your pupils build it. We launch it. It sends a photo home.\\")","This sentence is missing: Your pupils build it. We launch it. It sends a photo home.","Ye vaakya nahi mila: Your pupils build it. We launch it. It sends a photo home."],["js:SRC.includes('photos/rocket.jpg')","Use the photo photos/rocket.jpg","Photo photos/rocket.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Built in class\\") && has(\\"From a kit with 61 parts.\\")","Missing: the point \\"Built in class\\" as a heading with its text.","Nahi mila: point \\"Built in class\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Real launch\\") && has(\\"Four schools share a rocket.\\")","Missing: the point \\"Real launch\\" as a heading with its text.","Nahi mila: point \\"Real launch\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"First photo\\") && has(\\"On the wall within a day.\\")","Missing: the point \\"First photo\\" as a heading with its text.","Nahi mila: point \\"First photo\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Build it in twelve weeks\\")","Missing under How it goes: Build it in twelve weeks","How it goes mein nahi mila: Build it in twelve weeks"],["js:has(\\"Watch the launch together\\")","Missing under How it goes: Watch the launch together","How it goes mein nahi mila: Watch the launch together"],["js:has(\\"Receive the first photo\\")","Missing under How it goes: Receive the first photo","How it goes mein nahi mila: Receive the first photo"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@orbitone.example')","The footer needs a mail link to hello@orbitone.example","Footer mein hello@orbitone.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Orbit One</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0c0c0e; color: #f2f0ec; font: 18px/1.6 "Helvetica Neue", Arial, sans-serif; }
    h1, h2, h3 { font-weight: 200; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #c9a45c; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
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
    <strong>Orbit One</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>A satellite for your school</h1>
    <p>Your pupils build it. We launch it. It sends a photo home.</p>
    <a class="btn" href="#more">How it works</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Built in class</h2>
      <p>From a kit with 61 parts.</p>
    </article>
    <article>
      <h2>Real launch</h2>
      <p>Four schools share a rocket.</p>
    </article>
    <article>
      <h2>First photo</h2>
      <p>On the wall within a day.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Build it in twelve weeks</li>
      <li>Watch the launch together</li>
      <li>Receive the first photo</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Orbit One</p>
    <a href="mailto:hello@orbitone.example">hello@orbitone.example</a>
  </footer>
</body>
</html>` } },
  ],
};
