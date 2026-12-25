export default {
  id: 'lib-craft-1',
  title: { en: 'Websites: Studios and workshops 1', hi: 'Websites: Studio aur workshop 1' },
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
    { h: { en: 'Studio Neem', hi: 'Studio Neem' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Studio Neem** (a workshop or studio). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Studio Neem\`. A \`nav\` with the name and three links.
- \`h1\`: \`Logos with roots\`, below it \`We draw signs that still work in black, small and upside down.\` and the button \`See our work\`.
- Photo: \`photos/stationery.jpg\`.
- Three points, each with a heading:
  - **Paper first**: The computer comes last.
  - **Three ideas**: Never thirty.
  - **Yours for ever**: With all files.
- The way in three steps under the heading \`How it goes\`:
  - **One long talk**
  - **Three drawings**
  - **One sign for ever**
- A \`footer\` with the mail address \`hello@studioneem.example\`.`, hi: `**Studio Neem** (workshop ya studio). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Studio Neem\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Logos with roots\`, neeche \`We draw signs that still work in black, small and upside down.\` aur button \`See our work\`.
- Photo: \`photos/stationery.jpg\`.
- Teen points, har ek heading ke saath:
  - **Paper first**: The computer comes last.
  - **Three ideas**: Never thirty.
  - **Yours for ever**: With all files.
- Heading \`How it goes\` ke neeche teen kadam:
  - **One long talk**
  - **Three drawings**
  - **One sign for ever**
- \`footer\` mein mail address \`hello@studioneem.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Logos with roots",["js:document.title.includes(\\"Studio Neem\\")","The title of the page should be Studio Neem","Page ka title Studio Neem ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See our work\\")","The button See our work is missing.","Button See our work nahi mila."],["js:has(\\"We draw signs that still work in black, small and upside down.\\")","This sentence is missing: We draw signs that still work in black, small and upside down.","Ye vaakya nahi mila: We draw signs that still work in black, small and upside down."],["js:SRC.includes('photos/stationery.jpg')","Use the photo photos/stationery.jpg","Photo photos/stationery.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Paper first\\") && has(\\"The computer comes last.\\")","Missing: the point \\"Paper first\\" as a heading with its text.","Nahi mila: point \\"Paper first\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Three ideas\\") && has(\\"Never thirty.\\")","Missing: the point \\"Three ideas\\" as a heading with its text.","Nahi mila: point \\"Three ideas\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Yours for ever\\") && has(\\"With all files.\\")","Missing: the point \\"Yours for ever\\" as a heading with its text.","Nahi mila: point \\"Yours for ever\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"One long talk\\")","Missing under How it goes: One long talk","How it goes mein nahi mila: One long talk"],["js:has(\\"Three drawings\\")","Missing under How it goes: Three drawings","How it goes mein nahi mila: Three drawings"],["js:has(\\"One sign for ever\\")","Missing under How it goes: One sign for ever","How it goes mein nahi mila: One sign for ever"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@studioneem.example')","The footer needs a mail link to hello@studioneem.example","Footer mein hello@studioneem.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Studio Neem</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef3ea; color: #1f3527; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #4e8a55; color: #ffffff; text-decoration: none; }
    .hero { padding: 30px clamp(20px, 5vw, 70px); }
    h1 { font-size: clamp(42px, 14vw, 210px); line-height: 0.95; }
    .under { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin: 24px 0; }
    .hero img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 22px; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #4e8a55; }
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
    <strong>Studio Neem</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Logos with roots</h1>
    <div class="under">
      <p>We draw signs that still work in black, small and upside down.</p>
      <a class="btn" href="#more">See our work</a>
    </div>
    <img class="photo" src="photos/stationery.jpg" alt="Scissors and paper on yellow">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Paper first</h2>
      <p>The computer comes last.</p>
    </article>
    <article>
      <h2>Three ideas</h2>
      <p>Never thirty.</p>
    </article>
    <article>
      <h2>Yours for ever</h2>
      <p>With all files.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>One long talk</li>
      <li>Three drawings</li>
      <li>One sign for ever</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Studio Neem</p>
    <a href="mailto:hello@studioneem.example">hello@studioneem.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Bench Seven', hi: 'Bench Seven' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Bench Seven** (a workshop or studio). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Bench Seven\`. A \`nav\` with the name and three links.
- \`h1\`: \`Furniture from one tree\`, below it \`Tables and chairs from wood that has a name.\` and the button \`Look at the wood\`.
- Photo: \`photos/room.jpg\`.
- Three points, each with a heading:
  - **One tree**: Every table tells you which.
  - **No screws**: Wood holds wood.
  - **Oil, not lacquer**: Scratches become stories.
- A price list under the heading \`What it costs\`:
  - **Stool**: ₹4,800
  - **Bench**: ₹16,500
  - **Table for six**: ₹62,000
- A \`footer\` with the mail address \`hello@benchseven.example\`.`, hi: `**Bench Seven** (workshop ya studio). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Bench Seven\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Furniture from one tree\`, neeche \`Tables and chairs from wood that has a name.\` aur button \`Look at the wood\`.
- Photo: \`photos/room.jpg\`.
- Teen points, har ek heading ke saath:
  - **One tree**: Every table tells you which.
  - **No screws**: Wood holds wood.
  - **Oil, not lacquer**: Scratches become stories.
- Heading \`What it costs\` ke neeche price list:
  - **Stool**: ₹4,800
  - **Bench**: ₹16,500
  - **Table for six**: ₹62,000
- \`footer\` mein mail address \`hello@benchseven.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Furniture from one tree",["js:document.title.includes(\\"Bench Seven\\")","The title of the page should be Bench Seven","Page ka title Bench Seven ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Look at the wood\\")","The button Look at the wood is missing.","Button Look at the wood nahi mila."],["js:has(\\"Tables and chairs from wood that has a name.\\")","This sentence is missing: Tables and chairs from wood that has a name.","Ye vaakya nahi mila: Tables and chairs from wood that has a name."],["js:SRC.includes('photos/room.jpg')","Use the photo photos/room.jpg","Photo photos/room.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One tree\\") && has(\\"Every table tells you which.\\")","Missing: the point \\"One tree\\" as a heading with its text.","Nahi mila: point \\"One tree\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No screws\\") && has(\\"Wood holds wood.\\")","Missing: the point \\"No screws\\" as a heading with its text.","Nahi mila: point \\"No screws\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Oil, not lacquer\\") && has(\\"Scratches become stories.\\")","Missing: the point \\"Oil, not lacquer\\" as a heading with its text.","Nahi mila: point \\"Oil, not lacquer\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Stool\\") && has(\\"₹4,800\\")","Missing under What it costs: Stool, ₹4,800","What it costs mein nahi mila: Stool, ₹4,800"],["js:has(\\"Bench\\") && has(\\"₹16,500\\")","Missing under What it costs: Bench, ₹16,500","What it costs mein nahi mila: Bench, ₹16,500"],["js:has(\\"Table for six\\") && has(\\"₹62,000\\")","Missing under What it costs: Table for six, ₹62,000","What it costs mein nahi mila: Table for six, ₹62,000"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@benchseven.example')","The footer needs a mail link to hello@benchseven.example","Footer mein hello@benchseven.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bench Seven</title>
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
    .feat article { padding: 28px; border-radius: 4px; background: #eadfcb; }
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
    <strong>Bench Seven</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Furniture from one tree</h1>
      <p>Tables and chairs from wood that has a name.</p>
      <a class="btn" href="#more">Look at the wood</a>
    </div>
    <img class="photo" src="photos/room.jpg" alt="Bright room with a wide window">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>One tree</h2>
      <p>Every table tells you which.</p>
    </article>
    <article class="box">
      <h2>No screws</h2>
      <p>Wood holds wood.</p>
    </article>
    <article class="box">
      <h2>Oil, not lacquer</h2>
      <p>Scratches become stories.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Stool</td><td>₹4,800</td></tr>
      <tr><td>Bench</td><td>₹16,500</td></tr>
      <tr><td>Table for six</td><td>₹62,000</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Bench Seven</p>
    <a href="mailto:hello@benchseven.example">hello@benchseven.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Frame by Frame', hi: 'Frame by Frame' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Frame by Frame** (a workshop or studio). Look: magazine in black and white. Main colour \`#141414\` on \`#fbfbf9\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Frame by Frame\`. A \`nav\` with the name and three links.
- \`h1\`: \`Weddings, told quietly\`, below it \`Two photographers who do not shout "look here".\` and the button \`Read three stories\`.
- Photo: \`photos/cameras.jpg\` and \`photos/larch.jpg\`.
- Three points, each with a heading:
  - **No posing**: We wait.
  - **Two people**: Two views of the same moment.
  - **Real prints**: A box you can open in forty years.
- A price list under the heading \`What it costs\`:
  - **Half day**: ₹28,000
  - **Full day**: ₹52,000
  - **Album**: ₹9,500
- A \`footer\` with the mail address \`hello@framebyframe.example\`.`, hi: `**Frame by Frame** (workshop ya studio). Look: black and white magazine. Mukhya rang \`#141414\`, zameen \`#fbfbf9\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Frame by Frame\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Weddings, told quietly\`, neeche \`Two photographers who do not shout "look here".\` aur button \`Read three stories\`.
- Photo: \`photos/cameras.jpg\` aur \`photos/larch.jpg\`.
- Teen points, har ek heading ke saath:
  - **No posing**: We wait.
  - **Two people**: Two views of the same moment.
  - **Real prints**: A box you can open in forty years.
- Heading \`What it costs\` ke neeche price list:
  - **Half day**: ₹28,000
  - **Full day**: ₹52,000
  - **Album**: ₹9,500
- \`footer\` mein mail address \`hello@framebyframe.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Weddings, told quietly",["js:document.title.includes(\\"Frame by Frame\\")","The title of the page should be Frame by Frame","Page ka title Frame by Frame ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Read three stories\\")","The button Read three stories is missing.","Button Read three stories nahi mila."],["js:has(\\"Two photographers who do not shout \\\\\\"look here\\\\\\".\\")","This sentence is missing: Two photographers who do not shout \\"look here\\".","Ye vaakya nahi mila: Two photographers who do not shout \\"look here\\"."],["js:SRC.includes('photos/cameras.jpg')","Use the photo photos/cameras.jpg","Photo photos/cameras.jpg lagao"],["js:SRC.includes('photos/larch.jpg')","Use the photo photos/larch.jpg","Photo photos/larch.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No posing\\") && has(\\"We wait.\\")","Missing: the point \\"No posing\\" as a heading with its text.","Nahi mila: point \\"No posing\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two people\\") && has(\\"Two views of the same moment.\\")","Missing: the point \\"Two people\\" as a heading with its text.","Nahi mila: point \\"Two people\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Real prints\\") && has(\\"A box you can open in forty years.\\")","Missing: the point \\"Real prints\\" as a heading with its text.","Nahi mila: point \\"Real prints\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Half day\\") && has(\\"₹28,000\\")","Missing under What it costs: Half day, ₹28,000","What it costs mein nahi mila: Half day, ₹28,000"],["js:has(\\"Full day\\") && has(\\"₹52,000\\")","Missing under What it costs: Full day, ₹52,000","What it costs mein nahi mila: Full day, ₹52,000"],["js:has(\\"Album\\") && has(\\"₹9,500\\")","Missing under What it costs: Album, ₹9,500","What it costs mein nahi mila: Album, ₹9,500"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@framebyframe.example')","The footer needs a mail link to hello@framebyframe.example","Footer mein hello@framebyframe.example ka mail link ho"],["js:SRC.toLowerCase().includes('#141414')","Use the main colour #141414","Mukhya rang #141414 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Frame by Frame</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fbfbf9; color: #141414; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #141414; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 0; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #141414; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #141414; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #ecece8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .photo { filter: grayscale(1) contrast(1.1); }
    h1, h2 { font-style: italic; }
  </style>
</head>
<body>
  <nav>
    <strong>Frame by Frame</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Weddings, told quietly</h1>
      <p>Two photographers who do not shout "look here".</p>
      <a class="btn" href="#more">Read three stories</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/cameras.jpg" alt="Two old cameras">
      <img class="photo" src="photos/larch.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>No posing</h2>
      <p>We wait.</p>
    </article>
    <article>
      <h2>Two people</h2>
      <p>Two views of the same moment.</p>
    </article>
    <article>
      <h2>Real prints</h2>
      <p>A box you can open in forty years.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Half day</td><td>₹28,000</td></tr>
      <tr><td>Full day</td><td>₹52,000</td></tr>
      <tr><td>Album</td><td>₹9,500</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Frame by Frame</p>
    <a href="mailto:hello@framebyframe.example">hello@framebyframe.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Copper and Coil', hi: 'Copper and Coil' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Copper and Coil** (a workshop or studio). Look: deep colour with gold lines. Main colour \`#d1a869\` on \`#1c1016\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Copper and Coil\`. A \`nav\` with the name and three links.
- \`h1\`: \`Pots that outlive kitchens\`, below it \`Beaten by hand, forty thousand strokes for each.\` and the button \`Visit the workshop\`.
- Photo: \`photos/tools.jpg\`.
- Three points, each with a heading:
  - **Forty thousand strokes**: You can hear it from the road.
  - **Tinned again**: Every ten years, for free.
  - **Bent handles**: So nobody burns a finger.
- Three big numbers under the heading \`In numbers\`:
  - **40000**: strokes
  - **5**: hands
  - **1961**: first pot
- A \`footer\` with the mail address \`hello@copperandcoil.example\`.`, hi: `**Copper and Coil** (workshop ya studio). Look: gehra rang, sunehri lines. Mukhya rang \`#d1a869\`, zameen \`#1c1016\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Copper and Coil\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Pots that outlive kitchens\`, neeche \`Beaten by hand, forty thousand strokes for each.\` aur button \`Visit the workshop\`.
- Photo: \`photos/tools.jpg\`.
- Teen points, har ek heading ke saath:
  - **Forty thousand strokes**: You can hear it from the road.
  - **Tinned again**: Every ten years, for free.
  - **Bent handles**: So nobody burns a finger.
- Heading \`In numbers\` ke neeche teen bade number:
  - **40000**: strokes
  - **5**: hands
  - **1961**: first pot
- \`footer\` mein mail address \`hello@copperandcoil.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Pots that outlive kitchens",["js:document.title.includes(\\"Copper and Coil\\")","The title of the page should be Copper and Coil","Page ka title Copper and Coil ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Visit the workshop\\")","The button Visit the workshop is missing.","Button Visit the workshop nahi mila."],["js:has(\\"Beaten by hand, forty thousand strokes for each.\\")","This sentence is missing: Beaten by hand, forty thousand strokes for each.","Ye vaakya nahi mila: Beaten by hand, forty thousand strokes for each."],["js:SRC.includes('photos/tools.jpg')","Use the photo photos/tools.jpg","Photo photos/tools.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Forty thousand strokes\\") && has(\\"You can hear it from the road.\\")","Missing: the point \\"Forty thousand strokes\\" as a heading with its text.","Nahi mila: point \\"Forty thousand strokes\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Tinned again\\") && has(\\"Every ten years, for free.\\")","Missing: the point \\"Tinned again\\" as a heading with its text.","Nahi mila: point \\"Tinned again\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Bent handles\\") && has(\\"So nobody burns a finger.\\")","Missing: the point \\"Bent handles\\" as a heading with its text.","Nahi mila: point \\"Bent handles\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"40000\\") && has(\\"strokes\\")","Missing under In numbers: 40000, strokes","In numbers mein nahi mila: 40000, strokes"],["js:has(\\"5\\") && has(\\"hands\\")","Missing under In numbers: 5, hands","In numbers mein nahi mila: 5, hands"],["js:has(\\"1961\\") && has(\\"first pot\\")","Missing under In numbers: 1961, first pot","In numbers mein nahi mila: 1961, first pot"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@copperandcoil.example')","The footer needs a mail link to hello@copperandcoil.example","Footer mein hello@copperandcoil.example ka mail link ho"],["js:SRC.toLowerCase().includes('#d1a869')","Use the main colour #d1a869","Mukhya rang #d1a869 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Copper and Coil</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1c1016; color: #f5e9dc; font: 18px/1.6 Didot, "Bodoni MT", Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 2px; background: #d1a869; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/tools.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #d1a869; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #d1a869; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #2a1a22; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box { border: 1px solid rgb(209 168 105 / 45%); }
  </style>
</head>
<body>
  <nav>
    <strong>Copper and Coil</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Pots that outlive kitchens</h1>
    <p>Beaten by hand, forty thousand strokes for each.</p>
    <a class="btn" href="#more">Visit the workshop</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Forty thousand strokes</h2>
      <p>You can hear it from the road.</p>
    </article>
    <article>
      <h2>Tinned again</h2>
      <p>Every ten years, for free.</p>
    </article>
    <article>
      <h2>Bent handles</h2>
      <p>So nobody burns a finger.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>40000</dt><dd>strokes</dd></div>
      <div><dt>5</dt><dd>hands</dd></div>
      <div><dt>1961</dt><dd>first pot</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Copper and Coil</p>
    <a href="mailto:hello@copperandcoil.example">hello@copperandcoil.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Thread Count', hi: 'Thread Count' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Thread Count** (a workshop or studio). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Thread Count\`. A \`nav\` with the name and three links.
- \`h1\`: \`One shirt, cut for you\`, below it \`Eleven measurements, two fittings, ten years of wear.\` and the button \`Get measured\`.
- Photo: \`photos/paper.jpg\`.
- Three points, each with a heading:
  - **Eleven measurements**: Also of how you stand.
  - **Cotton from Kochi**: Soft from the first day.
  - **Third sleeve free**: Because of ink stains.
- The way in three steps under the heading \`How it goes\`:
  - **Measure and choose cotton**
  - **Try on the paper-thin first version**
  - **Collect and forget sizes**
- A \`footer\` with the mail address \`hello@threadcount.example\`.`, hi: `**Thread Count** (workshop ya studio). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Thread Count\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`One shirt, cut for you\`, neeche \`Eleven measurements, two fittings, ten years of wear.\` aur button \`Get measured\`.
- Photo: \`photos/paper.jpg\`.
- Teen points, har ek heading ke saath:
  - **Eleven measurements**: Also of how you stand.
  - **Cotton from Kochi**: Soft from the first day.
  - **Third sleeve free**: Because of ink stains.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Measure and choose cotton**
  - **Try on the paper-thin first version**
  - **Collect and forget sizes**
- \`footer\` mein mail address \`hello@threadcount.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=One shirt, cut for you",["js:document.title.includes(\\"Thread Count\\")","The title of the page should be Thread Count","Page ka title Thread Count ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Get measured\\")","The button Get measured is missing.","Button Get measured nahi mila."],["js:has(\\"Eleven measurements, two fittings, ten years of wear.\\")","This sentence is missing: Eleven measurements, two fittings, ten years of wear.","Ye vaakya nahi mila: Eleven measurements, two fittings, ten years of wear."],["js:SRC.includes('photos/paper.jpg')","Use the photo photos/paper.jpg","Photo photos/paper.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Eleven measurements\\") && has(\\"Also of how you stand.\\")","Missing: the point \\"Eleven measurements\\" as a heading with its text.","Nahi mila: point \\"Eleven measurements\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Cotton from Kochi\\") && has(\\"Soft from the first day.\\")","Missing: the point \\"Cotton from Kochi\\" as a heading with its text.","Nahi mila: point \\"Cotton from Kochi\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Third sleeve free\\") && has(\\"Because of ink stains.\\")","Missing: the point \\"Third sleeve free\\" as a heading with its text.","Nahi mila: point \\"Third sleeve free\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Measure and choose cotton\\")","Missing under How it goes: Measure and choose cotton","How it goes mein nahi mila: Measure and choose cotton"],["js:has(\\"Try on the paper-thin first version\\")","Missing under How it goes: Try on the paper-thin first version","How it goes mein nahi mila: Try on the paper-thin first version"],["js:has(\\"Collect and forget sizes\\")","Missing under How it goes: Collect and forget sizes","How it goes mein nahi mila: Collect and forget sizes"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@threadcount.example')","The footer needs a mail link to hello@threadcount.example","Footer mein hello@threadcount.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Thread Count</title>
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
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #e1251b; color: #ffffff; }
    footer { padding: 40px 20px; text-align: center; background: #f1f1f1; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1 { letter-spacing: -0.05em; line-height: 0.92; }
  </style>
</head>
<body>
  <nav>
    <strong>Thread Count</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>One shirt, cut for you</h1>
      <p>Eleven measurements, two fittings, ten years of wear.</p>
      <a class="btn" href="#more">Get measured</a>
    </div>
    <img class="photo" src="photos/paper.jpg" alt="Coloured envelopes on blue">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Eleven measurements</h2>
      <p>Also of how you stand.</p>
    </article>
    <article class="box">
      <h2>Cotton from Kochi</h2>
      <p>Soft from the first day.</p>
    </article>
    <article class="box">
      <h2>Third sleeve free</h2>
      <p>Because of ink stains.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Measure and choose cotton</li>
      <li>Try on the paper-thin first version</li>
      <li>Collect and forget sizes</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Thread Count</p>
    <a href="mailto:hello@threadcount.example">hello@threadcount.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Ink Room', hi: 'Ink Room' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Ink Room** (a workshop or studio). Look: black borders, hard shadows. Main colour \`#ff5b2e\` on \`#fff6d6\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Ink Room\`. A \`nav\` with the name and three links.
- \`h1\`: \`Printed the slow way\`, below it \`Cards and posters from a press that is older than the city.\` and the button \`Touch a print\`.
- Photo: \`photos/stationery.jpg\` and \`photos/paper.jpg\`.
- Three points, each with a heading:
  - **You feel the letters**: They sit in the paper.
  - **Two colours**: That is plenty.
  - **From fifty pieces**: No minimum for love letters.
- A price list under the heading \`What it costs\`:
  - **50 cards**: ₹2,500
  - **100 posters**: ₹7,800
  - **Love letter**: ₹0
- A \`footer\` with the mail address \`hello@inkroom.example\`.`, hi: `**Ink Room** (workshop ya studio). Look: kaale border, sakht shadow. Mukhya rang \`#ff5b2e\`, zameen \`#fff6d6\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Ink Room\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Printed the slow way\`, neeche \`Cards and posters from a press that is older than the city.\` aur button \`Touch a print\`.
- Photo: \`photos/stationery.jpg\` aur \`photos/paper.jpg\`.
- Teen points, har ek heading ke saath:
  - **You feel the letters**: They sit in the paper.
  - **Two colours**: That is plenty.
  - **From fifty pieces**: No minimum for love letters.
- Heading \`What it costs\` ke neeche price list:
  - **50 cards**: ₹2,500
  - **100 posters**: ₹7,800
  - **Love letter**: ₹0
- \`footer\` mein mail address \`hello@inkroom.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Printed the slow way",["js:document.title.includes(\\"Ink Room\\")","The title of the page should be Ink Room","Page ka title Ink Room ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Touch a print\\")","The button Touch a print is missing.","Button Touch a print nahi mila."],["js:has(\\"Cards and posters from a press that is older than the city.\\")","This sentence is missing: Cards and posters from a press that is older than the city.","Ye vaakya nahi mila: Cards and posters from a press that is older than the city."],["js:SRC.includes('photos/stationery.jpg')","Use the photo photos/stationery.jpg","Photo photos/stationery.jpg lagao"],["js:SRC.includes('photos/paper.jpg')","Use the photo photos/paper.jpg","Photo photos/paper.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"You feel the letters\\") && has(\\"They sit in the paper.\\")","Missing: the point \\"You feel the letters\\" as a heading with its text.","Nahi mila: point \\"You feel the letters\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two colours\\") && has(\\"That is plenty.\\")","Missing: the point \\"Two colours\\" as a heading with its text.","Nahi mila: point \\"Two colours\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"From fifty pieces\\") && has(\\"No minimum for love letters.\\")","Missing: the point \\"From fifty pieces\\" as a heading with its text.","Nahi mila: point \\"From fifty pieces\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"50 cards\\") && has(\\"₹2,500\\")","Missing under What it costs: 50 cards, ₹2,500","What it costs mein nahi mila: 50 cards, ₹2,500"],["js:has(\\"100 posters\\") && has(\\"₹7,800\\")","Missing under What it costs: 100 posters, ₹7,800","What it costs mein nahi mila: 100 posters, ₹7,800"],["js:has(\\"Love letter\\") && has(\\"₹0\\")","Missing under What it costs: Love letter, ₹0","What it costs mein nahi mila: Love letter, ₹0"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@inkroom.example')","The footer needs a mail link to hello@inkroom.example","Footer mein hello@inkroom.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5b2e')","Use the main colour #ff5b2e","Mukhya rang #ff5b2e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ink Room</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff6d6; color: #111111; font: 18px/1.6 "Arial Black", Impact, sans-serif; }
    h1, h2, h3 { font-weight: 900; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #ff5b2e; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 0; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #ff5b2e; padding-top: 18px; }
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
    <strong>Ink Room</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Printed the slow way</h1>
      <p>Cards and posters from a press that is older than the city.</p>
      <a class="btn" href="#more">Touch a print</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/stationery.jpg" alt="Scissors and paper on yellow">
      <img class="photo" src="photos/paper.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>You feel the letters</h2>
      <p>They sit in the paper.</p>
    </article>
    <article>
      <h2>Two colours</h2>
      <p>That is plenty.</p>
    </article>
    <article>
      <h2>From fifty pieces</h2>
      <p>No minimum for love letters.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>50 cards</td><td>₹2,500</td></tr>
      <tr><td>100 posters</td><td>₹7,800</td></tr>
      <tr><td>Love letter</td><td>₹0</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Ink Room</p>
    <a href="mailto:hello@inkroom.example">hello@inkroom.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Stone and Shade', hi: 'Stone and Shade' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Stone and Shade** (a workshop or studio). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: a wide photo, and a card with the text that overlaps it.

- Title of the page: \`Stone and Shade\`. A \`nav\` with the name and three links.
- \`h1\`: \`Gardens for hot cities\`, below it \`Courtyards that are nine degrees cooler than the street.\` and the button \`Walk through one\`.
- Photo: \`photos/villa.jpg\`.
- Three points, each with a heading:
  - **Shade first**: Flowers second.
  - **Water twice**: Rain, then the kitchen.
  - **Birds included**: Within a month.
- Three big numbers under the heading \`In numbers\`:
  - **9**: degrees cooler
  - **34**: courtyards
  - **0**: lawns
- A \`footer\` with the mail address \`hello@stoneandshade.example\`.`, hi: `**Stone and Shade** (workshop ya studio). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: chaudi photo, aur text ka card jo uspar chadha hai.

- Page ka title: \`Stone and Shade\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Gardens for hot cities\`, neeche \`Courtyards that are nine degrees cooler than the street.\` aur button \`Walk through one\`.
- Photo: \`photos/villa.jpg\`.
- Teen points, har ek heading ke saath:
  - **Shade first**: Flowers second.
  - **Water twice**: Rain, then the kitchen.
  - **Birds included**: Within a month.
- Heading \`In numbers\` ke neeche teen bade number:
  - **9**: degrees cooler
  - **34**: courtyards
  - **0**: lawns
- \`footer\` mein mail address \`hello@stoneandshade.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Gardens for hot cities",["js:document.title.includes(\\"Stone and Shade\\")","The title of the page should be Stone and Shade","Page ka title Stone and Shade ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Walk through one\\")","The button Walk through one is missing.","Button Walk through one nahi mila."],["js:has(\\"Courtyards that are nine degrees cooler than the street.\\")","This sentence is missing: Courtyards that are nine degrees cooler than the street.","Ye vaakya nahi mila: Courtyards that are nine degrees cooler than the street."],["js:SRC.includes('photos/villa.jpg')","Use the photo photos/villa.jpg","Photo photos/villa.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Shade first\\") && has(\\"Flowers second.\\")","Missing: the point \\"Shade first\\" as a heading with its text.","Nahi mila: point \\"Shade first\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Water twice\\") && has(\\"Rain, then the kitchen.\\")","Missing: the point \\"Water twice\\" as a heading with its text.","Nahi mila: point \\"Water twice\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Birds included\\") && has(\\"Within a month.\\")","Missing: the point \\"Birds included\\" as a heading with its text.","Nahi mila: point \\"Birds included\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"9\\") && has(\\"degrees cooler\\")","Missing under In numbers: 9, degrees cooler","In numbers mein nahi mila: 9, degrees cooler"],["js:has(\\"34\\") && has(\\"courtyards\\")","Missing under In numbers: 34, courtyards","In numbers mein nahi mila: 34, courtyards"],["js:has(\\"0\\") && has(\\"lawns\\")","Missing under In numbers: 0, lawns","In numbers mein nahi mila: 0, lawns"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@stoneandshade.example')","The footer needs a mail link to hello@stoneandshade.example","Footer mein hello@stoneandshade.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Stone and Shade</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef3ea; color: #1f3527; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #4e8a55; color: #ffffff; text-decoration: none; }
    .hero img { display: block; width: 100%; height: 60vh; object-fit: cover; }
    .hero .box { position: relative; max-width: 760px; margin: -110px 20px 0 clamp(20px, 6vw, 90px); padding: clamp(24px, 5vw, 56px); background: #eef3ea; }
    h1 { font-size: clamp(36px, 7vw, 76px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #4e8a55; }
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
    <strong>Stone and Shade</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <img class="photo" src="photos/villa.jpg" alt="Modern house with a pool at dusk">
    <div class="box">
      <h1>Gardens for hot cities</h1>
      <p>Courtyards that are nine degrees cooler than the street.</p>
      <a class="btn" href="#more">Walk through one</a>
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Shade first</h2>
      <p>Flowers second.</p>
    </article>
    <article>
      <h2>Water twice</h2>
      <p>Rain, then the kitchen.</p>
    </article>
    <article>
      <h2>Birds included</h2>
      <p>Within a month.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>9</dt><dd>degrees cooler</dd></div>
      <div><dt>34</dt><dd>courtyards</dd></div>
      <div><dt>0</dt><dd>lawns</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Stone and Shade</p>
    <a href="mailto:hello@stoneandshade.example">hello@stoneandshade.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Red Thread Films', hi: 'Red Thread Films' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Red Thread Films** (a workshop or studio). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Red Thread Films\`. A \`nav\` with the name and three links.
- \`h1\`: \`Films shorter than a lift ride\`, below it \`We make small films for small companies.\` and the button \`Watch one\`.
- Photo: \`photos/car.jpg\`.
- Three points, each with a heading:
  - **Under a minute**: Or we cut again.
  - **One idea**: Written on one card.
  - **Sound first**: Close your eyes, it still works.
- The way in three steps under the heading \`How it goes\`:
  - **One card with one idea**
  - **One day of filming**
  - **One minute of film**
- A \`footer\` with the mail address \`hello@redthreadfilms.example\`.`, hi: `**Red Thread Films** (workshop ya studio). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Red Thread Films\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Films shorter than a lift ride\`, neeche \`We make small films for small companies.\` aur button \`Watch one\`.
- Photo: \`photos/car.jpg\`.
- Teen points, har ek heading ke saath:
  - **Under a minute**: Or we cut again.
  - **One idea**: Written on one card.
  - **Sound first**: Close your eyes, it still works.
- Heading \`How it goes\` ke neeche teen kadam:
  - **One card with one idea**
  - **One day of filming**
  - **One minute of film**
- \`footer\` mein mail address \`hello@redthreadfilms.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Films shorter than a lift ride",["js:document.title.includes(\\"Red Thread Films\\")","The title of the page should be Red Thread Films","Page ka title Red Thread Films ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Watch one\\")","The button Watch one is missing.","Button Watch one nahi mila."],["js:has(\\"We make small films for small companies.\\")","This sentence is missing: We make small films for small companies.","Ye vaakya nahi mila: We make small films for small companies."],["js:SRC.includes('photos/car.jpg')","Use the photo photos/car.jpg","Photo photos/car.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Under a minute\\") && has(\\"Or we cut again.\\")","Missing: the point \\"Under a minute\\" as a heading with its text.","Nahi mila: point \\"Under a minute\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One idea\\") && has(\\"Written on one card.\\")","Missing: the point \\"One idea\\" as a heading with its text.","Nahi mila: point \\"One idea\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Sound first\\") && has(\\"Close your eyes, it still works.\\")","Missing: the point \\"Sound first\\" as a heading with its text.","Nahi mila: point \\"Sound first\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"One card with one idea\\")","Missing under How it goes: One card with one idea","How it goes mein nahi mila: One card with one idea"],["js:has(\\"One day of filming\\")","Missing under How it goes: One day of filming","How it goes mein nahi mila: One day of filming"],["js:has(\\"One minute of film\\")","Missing under How it goes: One minute of film","How it goes mein nahi mila: One minute of film"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@redthreadfilms.example')","The footer needs a mail link to hello@redthreadfilms.example","Footer mein hello@redthreadfilms.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Red Thread Films</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0c0c0e; color: #f2f0ec; font: 18px/1.6 "Helvetica Neue", Arial, sans-serif; }
    h1, h2, h3 { font-weight: 200; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #c9a45c; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 0; background: #1a1a1e; }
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
    <strong>Red Thread Films</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Films shorter than a lift ride</h1>
    <p>We make small films for small companies.</p>
    <a class="btn" href="#more">Watch one</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Under a minute</h2>
      <p>Or we cut again.</p>
    </article>
    <article class="box">
      <h2>One idea</h2>
      <p>Written on one card.</p>
    </article>
    <article class="box">
      <h2>Sound first</h2>
      <p>Close your eyes, it still works.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>One card with one idea</li>
      <li>One day of filming</li>
      <li>One minute of film</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Red Thread Films</p>
    <a href="mailto:hello@redthreadfilms.example">hello@redthreadfilms.example</a>
  </footer>
</body>
</html>` } },
  ],
};
