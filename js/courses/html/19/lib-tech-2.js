export default {
  id: 'lib-tech-2',
  title: { en: 'Websites: Apps and technology 2', hi: 'Websites: Apps aur technology 2' },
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
    { h: { en: 'Queue Zero', hi: 'Queue Zero' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Queue Zero** (an app or a technical product). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Queue Zero\`. A \`nav\` with the name and three links.
- \`h1\`: \`Nobody waits in line today\`, below it \`A number on the phone instead of a plastic chair.\` and the button \`See how it works\`.
- Photo: \`photos/telephone.jpg\`.
- Three points, each with a heading:
  - **No app**: A link in a message is enough.
  - **Honest minutes**: The clock learns every day.
  - **For small shops**: From two chairs on.
- Three big numbers under the heading \`In numbers\`:
  - **38**: minutes saved a visit
  - **1200**: small shops
  - **0**: apps to install
- A \`footer\` with the mail address \`hello@queuezero.example\`.`, hi: `**Queue Zero** (app ya technical product). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Queue Zero\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Nobody waits in line today\`, neeche \`A number on the phone instead of a plastic chair.\` aur button \`See how it works\`.
- Photo: \`photos/telephone.jpg\`.
- Teen points, har ek heading ke saath:
  - **No app**: A link in a message is enough.
  - **Honest minutes**: The clock learns every day.
  - **For small shops**: From two chairs on.
- Heading \`In numbers\` ke neeche teen bade number:
  - **38**: minutes saved a visit
  - **1200**: small shops
  - **0**: apps to install
- \`footer\` mein mail address \`hello@queuezero.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Nobody waits in line today",["js:document.title.includes(\\"Queue Zero\\")","The title of the page should be Queue Zero","Page ka title Queue Zero ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See how it works\\")","The button See how it works is missing.","Button See how it works nahi mila."],["js:has(\\"A number on the phone instead of a plastic chair.\\")","This sentence is missing: A number on the phone instead of a plastic chair.","Ye vaakya nahi mila: A number on the phone instead of a plastic chair."],["js:SRC.includes('photos/telephone.jpg')","Use the photo photos/telephone.jpg","Photo photos/telephone.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No app\\") && has(\\"A link in a message is enough.\\")","Missing: the point \\"No app\\" as a heading with its text.","Nahi mila: point \\"No app\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Honest minutes\\") && has(\\"The clock learns every day.\\")","Missing: the point \\"Honest minutes\\" as a heading with its text.","Nahi mila: point \\"Honest minutes\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"For small shops\\") && has(\\"From two chairs on.\\")","Missing: the point \\"For small shops\\" as a heading with its text.","Nahi mila: point \\"For small shops\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"38\\") && has(\\"minutes saved a visit\\")","Missing under In numbers: 38, minutes saved a visit","In numbers mein nahi mila: 38, minutes saved a visit"],["js:has(\\"1200\\") && has(\\"small shops\\")","Missing under In numbers: 1200, small shops","In numbers mein nahi mila: 1200, small shops"],["js:has(\\"0\\") && has(\\"apps to install\\")","Missing under In numbers: 0, apps to install","In numbers mein nahi mila: 0, apps to install"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@queuezero.example')","The footer needs a mail link to hello@queuezero.example","Footer mein hello@queuezero.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Queue Zero</title>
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
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #e1251b; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #f1f1f1; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1 { letter-spacing: -0.05em; line-height: 0.92; }
  </style>
</head>
<body>
  <nav>
    <strong>Queue Zero</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Nobody waits in line today</h1>
      <p>A number on the phone instead of a plastic chair.</p>
      <a class="btn" href="#more">See how it works</a>
    </div>
    <img class="photo" src="photos/telephone.jpg" alt="Black telephone">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>No app</h2>
      <p>A link in a message is enough.</p>
    </article>
    <article class="box">
      <h2>Honest minutes</h2>
      <p>The clock learns every day.</p>
    </article>
    <article class="box">
      <h2>For small shops</h2>
      <p>From two chairs on.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>38</dt><dd>minutes saved a visit</dd></div>
      <div><dt>1200</dt><dd>small shops</dd></div>
      <div><dt>0</dt><dd>apps to install</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Queue Zero</p>
    <a href="mailto:hello@queuezero.example">hello@queuezero.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Leaf Doctor', hi: 'Leaf Doctor' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Leaf Doctor** (an app or a technical product). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Leaf Doctor\`. A \`nav\` with the name and three links.
- \`h1\`: \`One photo, one answer\`, below it \`Point the phone at the leaf. We say what it has.\` and the button \`Try with a leaf\`.
- Photo: \`photos/forest.jpg\`.
- Three points, each with a heading:
  - **Works without net**: In the middle of the field.
  - **Forty crops**: From chilli to mango.
  - **Spoken answers**: In eleven languages.
- The way in three steps under the heading \`How it goes\`:
  - **Take a photo of the bad leaf**
  - **Hear what it is**
  - **Do the cheap thing first**
- A \`footer\` with the mail address \`hello@leafdoctor.example\`.`, hi: `**Leaf Doctor** (app ya technical product). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Leaf Doctor\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`One photo, one answer\`, neeche \`Point the phone at the leaf. We say what it has.\` aur button \`Try with a leaf\`.
- Photo: \`photos/forest.jpg\`.
- Teen points, har ek heading ke saath:
  - **Works without net**: In the middle of the field.
  - **Forty crops**: From chilli to mango.
  - **Spoken answers**: In eleven languages.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Take a photo of the bad leaf**
  - **Hear what it is**
  - **Do the cheap thing first**
- \`footer\` mein mail address \`hello@leafdoctor.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=One photo, one answer",["js:document.title.includes(\\"Leaf Doctor\\")","The title of the page should be Leaf Doctor","Page ka title Leaf Doctor ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Try with a leaf\\")","The button Try with a leaf is missing.","Button Try with a leaf nahi mila."],["js:has(\\"Point the phone at the leaf. We say what it has.\\")","This sentence is missing: Point the phone at the leaf. We say what it has.","Ye vaakya nahi mila: Point the phone at the leaf. We say what it has."],["js:SRC.includes('photos/forest.jpg')","Use the photo photos/forest.jpg","Photo photos/forest.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Works without net\\") && has(\\"In the middle of the field.\\")","Missing: the point \\"Works without net\\" as a heading with its text.","Nahi mila: point \\"Works without net\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Forty crops\\") && has(\\"From chilli to mango.\\")","Missing: the point \\"Forty crops\\" as a heading with its text.","Nahi mila: point \\"Forty crops\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Spoken answers\\") && has(\\"In eleven languages.\\")","Missing: the point \\"Spoken answers\\" as a heading with its text.","Nahi mila: point \\"Spoken answers\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Take a photo of the bad leaf\\")","Missing under How it goes: Take a photo of the bad leaf","How it goes mein nahi mila: Take a photo of the bad leaf"],["js:has(\\"Hear what it is\\")","Missing under How it goes: Hear what it is","How it goes mein nahi mila: Hear what it is"],["js:has(\\"Do the cheap thing first\\")","Missing under How it goes: Do the cheap thing first","How it goes mein nahi mila: Do the cheap thing first"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@leafdoctor.example')","The footer needs a mail link to hello@leafdoctor.example","Footer mein hello@leafdoctor.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Leaf Doctor</title>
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
    <strong>Leaf Doctor</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>One photo, one answer</h1>
    <div class="under">
      <p>Point the phone at the leaf. We say what it has.</p>
      <a class="btn" href="#more">Try with a leaf</a>
    </div>
    <img class="photo" src="photos/forest.jpg" alt="Dark forest in the fog">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Works without net</h2>
      <p>In the middle of the field.</p>
    </article>
    <article>
      <h2>Forty crops</h2>
      <p>From chilli to mango.</p>
    </article>
    <article>
      <h2>Spoken answers</h2>
      <p>In eleven languages.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Take a photo of the bad leaf</li>
      <li>Hear what it is</li>
      <li>Do the cheap thing first</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Leaf Doctor</p>
    <a href="mailto:hello@leafdoctor.example">hello@leafdoctor.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Night Desk', hi: 'Night Desk' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Night Desk** (an app or a technical product). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Night Desk\`. A \`nav\` with the name and three links.
- \`h1\`: \`Help that wakes up when you do\`, below it \`Real people who answer between ten and six.\` and the button \`Write to the night\`.
- Photo: \`photos/laptop.jpg\`.
- Three points, each with a heading:
  - **Real people**: Seven of them, all like coffee.
  - **Four minutes**: That long until the first answer.
  - **You stay owner**: We never see your passwords.
- Three big numbers under the heading \`In numbers\`:
  - **4**: minutes
  - **7**: people
  - **365**: nights
- A \`footer\` with the mail address \`hello@nightdesk.example\`.`, hi: `**Night Desk** (app ya technical product). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Night Desk\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Help that wakes up when you do\`, neeche \`Real people who answer between ten and six.\` aur button \`Write to the night\`.
- Photo: \`photos/laptop.jpg\`.
- Teen points, har ek heading ke saath:
  - **Real people**: Seven of them, all like coffee.
  - **Four minutes**: That long until the first answer.
  - **You stay owner**: We never see your passwords.
- Heading \`In numbers\` ke neeche teen bade number:
  - **4**: minutes
  - **7**: people
  - **365**: nights
- \`footer\` mein mail address \`hello@nightdesk.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Help that wakes up when you do",["js:document.title.includes(\\"Night Desk\\")","The title of the page should be Night Desk","Page ka title Night Desk ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Write to the night\\")","The button Write to the night is missing.","Button Write to the night nahi mila."],["js:has(\\"Real people who answer between ten and six.\\")","This sentence is missing: Real people who answer between ten and six.","Ye vaakya nahi mila: Real people who answer between ten and six."],["js:SRC.includes('photos/laptop.jpg')","Use the photo photos/laptop.jpg","Photo photos/laptop.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Real people\\") && has(\\"Seven of them, all like coffee.\\")","Missing: the point \\"Real people\\" as a heading with its text.","Nahi mila: point \\"Real people\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Four minutes\\") && has(\\"That long until the first answer.\\")","Missing: the point \\"Four minutes\\" as a heading with its text.","Nahi mila: point \\"Four minutes\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"You stay owner\\") && has(\\"We never see your passwords.\\")","Missing: the point \\"You stay owner\\" as a heading with its text.","Nahi mila: point \\"You stay owner\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"4\\") && has(\\"minutes\\")","Missing under In numbers: 4, minutes","In numbers mein nahi mila: 4, minutes"],["js:has(\\"7\\") && has(\\"people\\")","Missing under In numbers: 7, people","In numbers mein nahi mila: 7, people"],["js:has(\\"365\\") && has(\\"nights\\")","Missing under In numbers: 365, nights","In numbers mein nahi mila: 365, nights"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@nightdesk.example')","The footer needs a mail link to hello@nightdesk.example","Footer mein hello@nightdesk.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Night Desk</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0c0c0e; color: #f2f0ec; font: 18px/1.6 "Helvetica Neue", Arial, sans-serif; }
    h1, h2, h3 { font-weight: 200; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #c9a45c; color: #111111; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 0; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/laptop.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #c9a45c; }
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
    <strong>Night Desk</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Help that wakes up when you do</h1>
    <p>Real people who answer between ten and six.</p>
    <a class="btn" href="#more">Write to the night</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Real people</h2>
      <p>Seven of them, all like coffee.</p>
    </article>
    <article>
      <h2>Four minutes</h2>
      <p>That long until the first answer.</p>
    </article>
    <article>
      <h2>You stay owner</h2>
      <p>We never see your passwords.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>4</dt><dd>minutes</dd></div>
      <div><dt>7</dt><dd>people</dd></div>
      <div><dt>365</dt><dd>nights</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Night Desk</p>
    <a href="mailto:hello@nightdesk.example">hello@nightdesk.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Patchwork', hi: 'Patchwork' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Patchwork** (an app or a technical product). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: a wide photo, and a card with the text that overlaps it.

- Title of the page: \`Patchwork\`. A \`nav\` with the name and three links.
- \`h1\`: \`All your tools in one quiet page\`, below it \`Mail, dates, notes. One colour each.\` and the button \`Open a sample\`.
- Photo: \`photos/workspace.jpg\`.
- Three points, each with a heading:
  - **One colour each**: You know where you are.
  - **Nothing blinks**: You decide when to look.
  - **Yours**: Take everything out with one click.
- Questions that unfold under the heading \`Good to know\`:
  - **Is it safe?** It stays on your machine.
  - **On the phone too?** Yes, the same page.
  - **What does it cost?** Less than a pizza.
- A \`footer\` with the mail address \`hello@patchwork.example\`.`, hi: `**Patchwork** (app ya technical product). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: chaudi photo, aur text ka card jo uspar chadha hai.

- Page ka title: \`Patchwork\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`All your tools in one quiet page\`, neeche \`Mail, dates, notes. One colour each.\` aur button \`Open a sample\`.
- Photo: \`photos/workspace.jpg\`.
- Teen points, har ek heading ke saath:
  - **One colour each**: You know where you are.
  - **Nothing blinks**: You decide when to look.
  - **Yours**: Take everything out with one click.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Is it safe?** It stays on your machine.
  - **On the phone too?** Yes, the same page.
  - **What does it cost?** Less than a pizza.
- \`footer\` mein mail address \`hello@patchwork.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=All your tools in one quiet page",["js:document.title.includes(\\"Patchwork\\")","The title of the page should be Patchwork","Page ka title Patchwork ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Open a sample\\")","The button Open a sample is missing.","Button Open a sample nahi mila."],["js:has(\\"Mail, dates, notes. One colour each.\\")","This sentence is missing: Mail, dates, notes. One colour each.","Ye vaakya nahi mila: Mail, dates, notes. One colour each."],["js:SRC.includes('photos/workspace.jpg')","Use the photo photos/workspace.jpg","Photo photos/workspace.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One colour each\\") && has(\\"You know where you are.\\")","Missing: the point \\"One colour each\\" as a heading with its text.","Nahi mila: point \\"One colour each\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Nothing blinks\\") && has(\\"You decide when to look.\\")","Missing: the point \\"Nothing blinks\\" as a heading with its text.","Nahi mila: point \\"Nothing blinks\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Yours\\") && has(\\"Take everything out with one click.\\")","Missing: the point \\"Yours\\" as a heading with its text.","Nahi mila: point \\"Yours\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Is it safe?\\") && has(\\"It stays on your machine.\\")","Missing under Good to know: Is it safe?, It stays on your machine.","Good to know mein nahi mila: Is it safe?, It stays on your machine."],["js:has(\\"On the phone too?\\") && has(\\"Yes, the same page.\\")","Missing under Good to know: On the phone too?, Yes, the same page.","Good to know mein nahi mila: On the phone too?, Yes, the same page."],["js:has(\\"What does it cost?\\") && has(\\"Less than a pizza.\\")","Missing under Good to know: What does it cost?, Less than a pizza.","Good to know mein nahi mila: What does it cost?, Less than a pizza."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@patchwork.example')","The footer needs a mail link to hello@patchwork.example","Footer mein hello@patchwork.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Patchwork</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff0f6; color: #4a1f44; font: 18px/1.6 "Trebuchet MS", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff5d9e; color: #ffffff; text-decoration: none; }
    .hero img { display: block; width: 100%; height: 60vh; object-fit: cover; }
    .hero .box { position: relative; max-width: 760px; margin: -110px 20px 0 clamp(20px, 6vw, 90px); padding: clamp(24px, 5vw, 56px); background: #fff0f6; }
    h1 { font-size: clamp(36px, 7vw, 76px); }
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
    <strong>Patchwork</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <img class="photo" src="photos/workspace.jpg" alt="Laptop and chair at a wooden desk">
    <div class="box">
      <h1>All your tools in one quiet page</h1>
      <p>Mail, dates, notes. One colour each.</p>
      <a class="btn" href="#more">Open a sample</a>
    </div>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>One colour each</h2>
      <p>You know where you are.</p>
    </article>
    <article class="box">
      <h2>Nothing blinks</h2>
      <p>You decide when to look.</p>
    </article>
    <article class="box">
      <h2>Yours</h2>
      <p>Take everything out with one click.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Is it safe?</summary><p>It stays on your machine.</p></details>
    <details name="faq"><summary>On the phone too?</summary><p>Yes, the same page.</p></details>
    <details name="faq"><summary>What does it cost?</summary><p>Less than a pizza.</p></details>
  </section>
  <footer id="contact">
    <p>Patchwork</p>
    <a href="mailto:hello@patchwork.example">hello@patchwork.example</a>
  </footer>
</body>
</html>` } },
  ],
};
