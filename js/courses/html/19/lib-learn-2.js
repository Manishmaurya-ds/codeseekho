export default {
  id: 'lib-learn-2',
  title: { en: 'Websites: Learning 2', hi: 'Websites: Padhai 2' },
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
    { h: { en: 'Half Hour Hindi', hi: 'Half Hour Hindi' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Half Hour Hindi** (learning). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Half Hour Hindi\`. A \`nav\` with the name and three links.
- \`h1\`: \`Speak on the first day\`, below it \`Thirty minutes, one friend, no book until week three.\` and the button \`Try half an hour\`.
- Photo: \`photos/cafe.jpg\`.
- Three points, each with a heading:
  - **Speak first**: Letters come later.
  - **Real people**: From Lucknow, Bhopal and Patna.
  - **Only what you need**: Market, taxi, mother-in-law.
- The way in three steps under the heading \`How it goes\`:
  - **Say hello for five minutes**
  - **Buy vegetables, only in Hindi**
  - **Laugh about it together**
- A \`footer\` with the mail address \`hello@halfhourhindi.example\`.`, hi: `**Half Hour Hindi** (padhai). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Half Hour Hindi\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Speak on the first day\`, neeche \`Thirty minutes, one friend, no book until week three.\` aur button \`Try half an hour\`.
- Photo: \`photos/cafe.jpg\`.
- Teen points, har ek heading ke saath:
  - **Speak first**: Letters come later.
  - **Real people**: From Lucknow, Bhopal and Patna.
  - **Only what you need**: Market, taxi, mother-in-law.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Say hello for five minutes**
  - **Buy vegetables, only in Hindi**
  - **Laugh about it together**
- \`footer\` mein mail address \`hello@halfhourhindi.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Speak on the first day",["js:document.title.includes(\\"Half Hour Hindi\\")","The title of the page should be Half Hour Hindi","Page ka title Half Hour Hindi ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Try half an hour\\")","The button Try half an hour is missing.","Button Try half an hour nahi mila."],["js:has(\\"Thirty minutes, one friend, no book until week three.\\")","This sentence is missing: Thirty minutes, one friend, no book until week three.","Ye vaakya nahi mila: Thirty minutes, one friend, no book until week three."],["js:SRC.includes('photos/cafe.jpg')","Use the photo photos/cafe.jpg","Photo photos/cafe.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Speak first\\") && has(\\"Letters come later.\\")","Missing: the point \\"Speak first\\" as a heading with its text.","Nahi mila: point \\"Speak first\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Real people\\") && has(\\"From Lucknow, Bhopal and Patna.\\")","Missing: the point \\"Real people\\" as a heading with its text.","Nahi mila: point \\"Real people\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Only what you need\\") && has(\\"Market, taxi, mother-in-law.\\")","Missing: the point \\"Only what you need\\" as a heading with its text.","Nahi mila: point \\"Only what you need\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Say hello for five minutes\\")","Missing under How it goes: Say hello for five minutes","How it goes mein nahi mila: Say hello for five minutes"],["js:has(\\"Buy vegetables, only in Hindi\\")","Missing under How it goes: Buy vegetables, only in Hindi","How it goes mein nahi mila: Buy vegetables, only in Hindi"],["js:has(\\"Laugh about it together\\")","Missing under How it goes: Laugh about it together","How it goes mein nahi mila: Laugh about it together"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@halfhourhindi.example')","The footer needs a mail link to hello@halfhourhindi.example","Footer mein hello@halfhourhindi.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Half Hour Hindi</title>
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
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #f0562f; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #f0562f; color: #ffffff; }
    footer { padding: 40px 20px; text-align: center; background: #ffdfc2; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#ffe3c4, #fff4e8 60%, #ffd0c0); }
  </style>
</head>
<body>
  <nav>
    <strong>Half Hour Hindi</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Speak on the first day</h1>
      <p>Thirty minutes, one friend, no book until week three.</p>
      <a class="btn" href="#more">Try half an hour</a>
    </div>
    <img class="photo" src="photos/cafe.jpg" alt="A cafe seen from above">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Speak first</h2>
      <p>Letters come later.</p>
    </article>
    <article>
      <h2>Real people</h2>
      <p>From Lucknow, Bhopal and Patna.</p>
    </article>
    <article>
      <h2>Only what you need</h2>
      <p>Market, taxi, mother-in-law.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Say hello for five minutes</li>
      <li>Buy vegetables, only in Hindi</li>
      <li>Laugh about it together</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Half Hour Hindi</p>
    <a href="mailto:hello@halfhourhindi.example">hello@halfhourhindi.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Lathe and Learn', hi: 'Lathe and Learn' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Lathe and Learn** (learning). Look: black borders, hard shadows. Main colour \`#ff5b2e\` on \`#fff6d6\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Lathe and Learn\`. A \`nav\` with the name and three links.
- \`h1\`: \`Make the chair you sit on\`, below it \`A workshop for people who sit at a screen all week.\` and the button \`Next free place\`.
- Photo: \`photos/tools.jpg\`.
- Three points, each with a heading:
  - **Real tools**: And somebody who watches your fingers.
  - **You take it home**: It is your chair.
  - **Six people**: One teacher.
- Three big numbers under the heading \`In numbers\`:
  - **6**: people a class
  - **3**: Saturdays
  - **1**: chair, yours
- A \`footer\` with the mail address \`hello@latheandlearn.example\`.`, hi: `**Lathe and Learn** (padhai). Look: kaale border, sakht shadow. Mukhya rang \`#ff5b2e\`, zameen \`#fff6d6\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Lathe and Learn\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Make the chair you sit on\`, neeche \`A workshop for people who sit at a screen all week.\` aur button \`Next free place\`.
- Photo: \`photos/tools.jpg\`.
- Teen points, har ek heading ke saath:
  - **Real tools**: And somebody who watches your fingers.
  - **You take it home**: It is your chair.
  - **Six people**: One teacher.
- Heading \`In numbers\` ke neeche teen bade number:
  - **6**: people a class
  - **3**: Saturdays
  - **1**: chair, yours
- \`footer\` mein mail address \`hello@latheandlearn.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Make the chair you sit on",["js:document.title.includes(\\"Lathe and Learn\\")","The title of the page should be Lathe and Learn","Page ka title Lathe and Learn ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Next free place\\")","The button Next free place is missing.","Button Next free place nahi mila."],["js:has(\\"A workshop for people who sit at a screen all week.\\")","This sentence is missing: A workshop for people who sit at a screen all week.","Ye vaakya nahi mila: A workshop for people who sit at a screen all week."],["js:SRC.includes('photos/tools.jpg')","Use the photo photos/tools.jpg","Photo photos/tools.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Real tools\\") && has(\\"And somebody who watches your fingers.\\")","Missing: the point \\"Real tools\\" as a heading with its text.","Nahi mila: point \\"Real tools\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"You take it home\\") && has(\\"It is your chair.\\")","Missing: the point \\"You take it home\\" as a heading with its text.","Nahi mila: point \\"You take it home\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Six people\\") && has(\\"One teacher.\\")","Missing: the point \\"Six people\\" as a heading with its text.","Nahi mila: point \\"Six people\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"6\\") && has(\\"people a class\\")","Missing under In numbers: 6, people a class","In numbers mein nahi mila: 6, people a class"],["js:has(\\"3\\") && has(\\"Saturdays\\")","Missing under In numbers: 3, Saturdays","In numbers mein nahi mila: 3, Saturdays"],["js:has(\\"1\\") && has(\\"chair, yours\\")","Missing under In numbers: 1, chair, yours","In numbers mein nahi mila: 1, chair, yours"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@latheandlearn.example')","The footer needs a mail link to hello@latheandlearn.example","Footer mein hello@latheandlearn.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5b2e')","Use the main colour #ff5b2e","Mukhya rang #ff5b2e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lathe and Learn</title>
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
    .feat article { padding: 28px; border-radius: 0; background: #ffffff; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #ff5b2e; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #ffffff; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box, .btn, .photo { border: 3px solid #111111; box-shadow: 7px 7px 0 #111111; }
    p, li, td { font-family: Arial, sans-serif; }
  </style>
</head>
<body>
  <nav>
    <strong>Lathe and Learn</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Make the chair you sit on</h1>
    <p>A workshop for people who sit at a screen all week.</p>
    <a class="btn" href="#more">Next free place</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Real tools</h2>
      <p>And somebody who watches your fingers.</p>
    </article>
    <article class="box">
      <h2>You take it home</h2>
      <p>It is your chair.</p>
    </article>
    <article class="box">
      <h2>Six people</h2>
      <p>One teacher.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>6</dt><dd>people a class</dd></div>
      <div><dt>3</dt><dd>Saturdays</dd></div>
      <div><dt>1</dt><dd>chair, yours</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Lathe and Learn</p>
    <a href="mailto:hello@latheandlearn.example">hello@latheandlearn.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Tide School', hi: 'Tide School' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Tide School** (learning). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Tide School\`. A \`nav\` with the name and three links.
- \`h1\`: \`Swim, sail, read the wind\`, below it \`A school that gets wet every morning.\` and the button \`Next course\`.
- Photo: \`photos/sea.jpg\`.
- Three points, each with a heading:
  - **Everybody swims first**: Ten lengths, no excuses.
  - **Small boats**: You hold the rope yourself.
  - **Old captain**: He has seen everything twice.
- Questions that unfold under the heading \`Good to know\`:
  - **I cannot swim?** Then we start there.
  - **Is it cold?** In January, yes.
  - **Do I get a paper?** And a rope.
- A \`footer\` with the mail address \`hello@tideschool.example\`.`, hi: `**Tide School** (padhai). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Tide School\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Swim, sail, read the wind\`, neeche \`A school that gets wet every morning.\` aur button \`Next course\`.
- Photo: \`photos/sea.jpg\`.
- Teen points, har ek heading ke saath:
  - **Everybody swims first**: Ten lengths, no excuses.
  - **Small boats**: You hold the rope yourself.
  - **Old captain**: He has seen everything twice.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **I cannot swim?** Then we start there.
  - **Is it cold?** In January, yes.
  - **Do I get a paper?** And a rope.
- \`footer\` mein mail address \`hello@tideschool.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Swim, sail, read the wind",["js:document.title.includes(\\"Tide School\\")","The title of the page should be Tide School","Page ka title Tide School ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Next course\\")","The button Next course is missing.","Button Next course nahi mila."],["js:has(\\"A school that gets wet every morning.\\")","This sentence is missing: A school that gets wet every morning.","Ye vaakya nahi mila: A school that gets wet every morning."],["js:SRC.includes('photos/sea.jpg')","Use the photo photos/sea.jpg","Photo photos/sea.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Everybody swims first\\") && has(\\"Ten lengths, no excuses.\\")","Missing: the point \\"Everybody swims first\\" as a heading with its text.","Nahi mila: point \\"Everybody swims first\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Small boats\\") && has(\\"You hold the rope yourself.\\")","Missing: the point \\"Small boats\\" as a heading with its text.","Nahi mila: point \\"Small boats\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Old captain\\") && has(\\"He has seen everything twice.\\")","Missing: the point \\"Old captain\\" as a heading with its text.","Nahi mila: point \\"Old captain\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"I cannot swim?\\") && has(\\"Then we start there.\\")","Missing under Good to know: I cannot swim?, Then we start there.","Good to know mein nahi mila: I cannot swim?, Then we start there."],["js:has(\\"Is it cold?\\") && has(\\"In January, yes.\\")","Missing under Good to know: Is it cold?, In January, yes.","Good to know mein nahi mila: Is it cold?, In January, yes."],["js:has(\\"Do I get a paper?\\") && has(\\"And a rope.\\")","Missing under Good to know: Do I get a paper?, And a rope.","Good to know mein nahi mila: Do I get a paper?, And a rope."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@tideschool.example')","The footer needs a mail link to hello@tideschool.example","Footer mein hello@tideschool.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tide School</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #07111f; color: #e3edf9; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #39d0ff; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/sea.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #39d0ff; padding-top: 18px; }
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
    <strong>Tide School</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Swim, sail, read the wind</h1>
    <p>A school that gets wet every morning.</p>
    <a class="btn" href="#more">Next course</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Everybody swims first</h2>
      <p>Ten lengths, no excuses.</p>
    </article>
    <article>
      <h2>Small boats</h2>
      <p>You hold the rope yourself.</p>
    </article>
    <article>
      <h2>Old captain</h2>
      <p>He has seen everything twice.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>I cannot swim?</summary><p>Then we start there.</p></details>
    <details name="faq"><summary>Is it cold?</summary><p>In January, yes.</p></details>
    <details name="faq"><summary>Do I get a paper?</summary><p>And a rope.</p></details>
  </section>
  <footer id="contact">
    <p>Tide School</p>
    <a href="mailto:hello@tideschool.example">hello@tideschool.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Zero to Robot', hi: 'Zero to Robot' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Zero to Robot** (learning). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Zero to Robot\`. A \`nav\` with the name and three links.
- \`h1\`: \`Your first robot by Sunday\`, below it \`Forty parts, one weekend, some smoke perhaps.\` and the button \`What is in the box\`.
- Photo: \`photos/code.jpg\`.
- Three points, each with a heading:
  - **Forty parts**: Counted twice.
  - **No solder**: Everything clicks.
  - **Then code**: Ten lines make it walk.
- The way in three steps under the heading \`How it goes\`:
  - **Build the legs on Friday**
  - **Give it eyes on Saturday**
  - **Race it on Sunday**
- A \`footer\` with the mail address \`hello@zerotorobot.example\`.`, hi: `**Zero to Robot** (padhai). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Zero to Robot\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Your first robot by Sunday\`, neeche \`Forty parts, one weekend, some smoke perhaps.\` aur button \`What is in the box\`.
- Photo: \`photos/code.jpg\`.
- Teen points, har ek heading ke saath:
  - **Forty parts**: Counted twice.
  - **No solder**: Everything clicks.
  - **Then code**: Ten lines make it walk.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Build the legs on Friday**
  - **Give it eyes on Saturday**
  - **Race it on Sunday**
- \`footer\` mein mail address \`hello@zerotorobot.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Your first robot by Sunday",["js:document.title.includes(\\"Zero to Robot\\")","The title of the page should be Zero to Robot","Page ka title Zero to Robot ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"What is in the box\\")","The button What is in the box is missing.","Button What is in the box nahi mila."],["js:has(\\"Forty parts, one weekend, some smoke perhaps.\\")","This sentence is missing: Forty parts, one weekend, some smoke perhaps.","Ye vaakya nahi mila: Forty parts, one weekend, some smoke perhaps."],["js:SRC.includes('photos/code.jpg')","Use the photo photos/code.jpg","Photo photos/code.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Forty parts\\") && has(\\"Counted twice.\\")","Missing: the point \\"Forty parts\\" as a heading with its text.","Nahi mila: point \\"Forty parts\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No solder\\") && has(\\"Everything clicks.\\")","Missing: the point \\"No solder\\" as a heading with its text.","Nahi mila: point \\"No solder\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Then code\\") && has(\\"Ten lines make it walk.\\")","Missing: the point \\"Then code\\" as a heading with its text.","Nahi mila: point \\"Then code\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Build the legs on Friday\\")","Missing under How it goes: Build the legs on Friday","How it goes mein nahi mila: Build the legs on Friday"],["js:has(\\"Give it eyes on Saturday\\")","Missing under How it goes: Give it eyes on Saturday","How it goes mein nahi mila: Give it eyes on Saturday"],["js:has(\\"Race it on Sunday\\")","Missing under How it goes: Race it on Sunday","How it goes mein nahi mila: Race it on Sunday"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@zerotorobot.example')","The footer needs a mail link to hello@zerotorobot.example","Footer mein hello@zerotorobot.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Zero to Robot</title>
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
    <strong>Zero to Robot</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Your first robot by Sunday</h1>
    <div class="under">
      <p>Forty parts, one weekend, some smoke perhaps.</p>
      <a class="btn" href="#more">What is in the box</a>
    </div>
    <img class="photo" src="photos/code.jpg" alt="Code on a screen">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Forty parts</h2>
      <p>Counted twice.</p>
    </article>
    <article>
      <h2>No solder</h2>
      <p>Everything clicks.</p>
    </article>
    <article>
      <h2>Then code</h2>
      <p>Ten lines make it walk.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Build the legs on Friday</li>
      <li>Give it eyes on Saturday</li>
      <li>Race it on Sunday</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Zero to Robot</p>
    <a href="mailto:hello@zerotorobot.example">hello@zerotorobot.example</a>
  </footer>
</body>
</html>` } },
  ],
};
