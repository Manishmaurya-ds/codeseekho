export default {
  id: 'lib-learn-1',
  title: { en: 'Websites: Learning 1', hi: 'Websites: Padhai 1' },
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
    { h: { en: 'Loop School', hi: 'Loop School' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Loop School** (learning). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Loop School\`. A \`nav\` with the name and three links.
- \`h1\`: \`Your first program in one evening\`, below it \`For people who think computers are for others.\` and the button \`Take a seat\`.
- Photo: \`photos/code.jpg\`.
- Three points, each with a heading:
  - **Ten seats**: Ten laptops, bring nothing.
  - **You build**: A small game by nine o'clock.
  - **Ask everything**: Twice, if needed.
- The way in three steps under the heading \`How it goes\`:
  - **Say hello to the computer**
  - **Make a square move**
  - **Let your friend lose the game**
- A \`footer\` with the mail address \`hello@loopschool.example\`.`, hi: `**Loop School** (padhai). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Loop School\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Your first program in one evening\`, neeche \`For people who think computers are for others.\` aur button \`Take a seat\`.
- Photo: \`photos/code.jpg\`.
- Teen points, har ek heading ke saath:
  - **Ten seats**: Ten laptops, bring nothing.
  - **You build**: A small game by nine o'clock.
  - **Ask everything**: Twice, if needed.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Say hello to the computer**
  - **Make a square move**
  - **Let your friend lose the game**
- \`footer\` mein mail address \`hello@loopschool.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Your first program in one evening",["js:document.title.includes(\\"Loop School\\")","The title of the page should be Loop School","Page ka title Loop School ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Take a seat\\")","The button Take a seat is missing.","Button Take a seat nahi mila."],["js:has(\\"For people who think computers are for others.\\")","This sentence is missing: For people who think computers are for others.","Ye vaakya nahi mila: For people who think computers are for others."],["js:SRC.includes('photos/code.jpg')","Use the photo photos/code.jpg","Photo photos/code.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Ten seats\\") && has(\\"Ten laptops, bring nothing.\\")","Missing: the point \\"Ten seats\\" as a heading with its text.","Nahi mila: point \\"Ten seats\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"You build\\") && has(\\"A small game by nine o'clock.\\")","Missing: the point \\"You build\\" as a heading with its text.","Nahi mila: point \\"You build\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Ask everything\\") && has(\\"Twice, if needed.\\")","Missing: the point \\"Ask everything\\" as a heading with its text.","Nahi mila: point \\"Ask everything\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Say hello to the computer\\")","Missing under How it goes: Say hello to the computer","How it goes mein nahi mila: Say hello to the computer"],["js:has(\\"Make a square move\\")","Missing under How it goes: Make a square move","How it goes mein nahi mila: Make a square move"],["js:has(\\"Let your friend lose the game\\")","Missing under How it goes: Let your friend lose the game","How it goes mein nahi mila: Let your friend lose the game"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@loopschool.example')","The footer needs a mail link to hello@loopschool.example","Footer mein hello@loopschool.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Loop School</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #07111f; color: #e3edf9; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #39d0ff; color: #111111; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 14px; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 14px; background: #0e1c30; }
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
    <strong>Loop School</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Your first program in one evening</h1>
      <p>For people who think computers are for others.</p>
      <a class="btn" href="#more">Take a seat</a>
    </div>
    <img class="photo" src="photos/code.jpg" alt="Code on a screen">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Ten seats</h2>
      <p>Ten laptops, bring nothing.</p>
    </article>
    <article class="box">
      <h2>You build</h2>
      <p>A small game by nine o'clock.</p>
    </article>
    <article class="box">
      <h2>Ask everything</h2>
      <p>Twice, if needed.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Say hello to the computer</li>
      <li>Make a square move</li>
      <li>Let your friend lose the game</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Loop School</p>
    <a href="mailto:hello@loopschool.example">hello@loopschool.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Number Nights', hi: 'Number Nights' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Number Nights** (learning). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Number Nights\`. A \`nav\` with the name and three links.
- \`h1\`: \`Maths without fear\`, below it \`Evening classes for class nine and ten, and for brave parents.\` and the button \`See the timetable\`.
- Photo: \`photos/pencils.jpg\`.
- Three points, each with a heading:
  - **Eight in a group**: No one hides.
  - **Mistakes are material**: We start with the wrong answer.
  - **Old papers**: Fifty of them, solved aloud.
- A price list under the heading \`What it costs\`:
  - **Month**: ₹1,500
  - **Exam pack**: ₹4,000
  - **First class**: ₹0
- A \`footer\` with the mail address \`hello@numbernights.example\`.`, hi: `**Number Nights** (padhai). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Number Nights\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Maths without fear\`, neeche \`Evening classes for class nine and ten, and for brave parents.\` aur button \`See the timetable\`.
- Photo: \`photos/pencils.jpg\`.
- Teen points, har ek heading ke saath:
  - **Eight in a group**: No one hides.
  - **Mistakes are material**: We start with the wrong answer.
  - **Old papers**: Fifty of them, solved aloud.
- Heading \`What it costs\` ke neeche price list:
  - **Month**: ₹1,500
  - **Exam pack**: ₹4,000
  - **First class**: ₹0
- \`footer\` mein mail address \`hello@numbernights.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Maths without fear",["js:document.title.includes(\\"Number Nights\\")","The title of the page should be Number Nights","Page ka title Number Nights ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See the timetable\\")","The button See the timetable is missing.","Button See the timetable nahi mila."],["js:has(\\"Evening classes for class nine and ten, and for brave parents.\\")","This sentence is missing: Evening classes for class nine and ten, and for brave parents.","Ye vaakya nahi mila: Evening classes for class nine and ten, and for brave parents."],["js:SRC.includes('photos/pencils.jpg')","Use the photo photos/pencils.jpg","Photo photos/pencils.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Eight in a group\\") && has(\\"No one hides.\\")","Missing: the point \\"Eight in a group\\" as a heading with its text.","Nahi mila: point \\"Eight in a group\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Mistakes are material\\") && has(\\"We start with the wrong answer.\\")","Missing: the point \\"Mistakes are material\\" as a heading with its text.","Nahi mila: point \\"Mistakes are material\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Old papers\\") && has(\\"Fifty of them, solved aloud.\\")","Missing: the point \\"Old papers\\" as a heading with its text.","Nahi mila: point \\"Old papers\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Month\\") && has(\\"₹1,500\\")","Missing under What it costs: Month, ₹1,500","What it costs mein nahi mila: Month, ₹1,500"],["js:has(\\"Exam pack\\") && has(\\"₹4,000\\")","Missing under What it costs: Exam pack, ₹4,000","What it costs mein nahi mila: Exam pack, ₹4,000"],["js:has(\\"First class\\") && has(\\"₹0\\")","Missing under What it costs: First class, ₹0","What it costs mein nahi mila: First class, ₹0"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@numbernights.example')","The footer needs a mail link to hello@numbernights.example","Footer mein hello@numbernights.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Number Nights</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #ffffff; color: #111111; font: 18px/1.6 Helvetica, Arial, sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #e1251b; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/pencils.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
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
    <strong>Number Nights</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Maths without fear</h1>
    <p>Evening classes for class nine and ten, and for brave parents.</p>
    <a class="btn" href="#more">See the timetable</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Eight in a group</h2>
      <p>No one hides.</p>
    </article>
    <article>
      <h2>Mistakes are material</h2>
      <p>We start with the wrong answer.</p>
    </article>
    <article>
      <h2>Old papers</h2>
      <p>Fifty of them, solved aloud.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Month</td><td>₹1,500</td></tr>
      <tr><td>Exam pack</td><td>₹4,000</td></tr>
      <tr><td>First class</td><td>₹0</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Number Nights</p>
    <a href="mailto:hello@numbernights.example">hello@numbernights.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Strings Attached', hi: 'Strings Attached' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Strings Attached** (learning). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Strings Attached\`. A \`nav\` with the name and three links.
- \`h1\`: \`Learn guitar, keep the neighbours\`, below it \`Lessons for hands of every age.\` and the button \`First lesson\`.
- Photo: \`photos/guitar.jpg\`.
- Three points, each with a heading:
  - **Songs from day one**: Scales later.
  - **Guitars to borrow**: For the first month.
  - **Concert in May**: In a very small garden.
- A price list under the heading \`What it costs\`:
  - **One lesson**: ₹500
  - **Ten lessons**: ₹4,500
  - **Guitar to borrow**: ₹0
- A \`footer\` with the mail address \`hello@stringsattached.example\`.`, hi: `**Strings Attached** (padhai). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Strings Attached\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Learn guitar, keep the neighbours\`, neeche \`Lessons for hands of every age.\` aur button \`First lesson\`.
- Photo: \`photos/guitar.jpg\`.
- Teen points, har ek heading ke saath:
  - **Songs from day one**: Scales later.
  - **Guitars to borrow**: For the first month.
  - **Concert in May**: In a very small garden.
- Heading \`What it costs\` ke neeche price list:
  - **One lesson**: ₹500
  - **Ten lessons**: ₹4,500
  - **Guitar to borrow**: ₹0
- \`footer\` mein mail address \`hello@stringsattached.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Learn guitar, keep the neighbours",["js:document.title.includes(\\"Strings Attached\\")","The title of the page should be Strings Attached","Page ka title Strings Attached ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"First lesson\\")","The button First lesson is missing.","Button First lesson nahi mila."],["js:has(\\"Lessons for hands of every age.\\")","This sentence is missing: Lessons for hands of every age.","Ye vaakya nahi mila: Lessons for hands of every age."],["js:SRC.includes('photos/guitar.jpg')","Use the photo photos/guitar.jpg","Photo photos/guitar.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Songs from day one\\") && has(\\"Scales later.\\")","Missing: the point \\"Songs from day one\\" as a heading with its text.","Nahi mila: point \\"Songs from day one\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Guitars to borrow\\") && has(\\"For the first month.\\")","Missing: the point \\"Guitars to borrow\\" as a heading with its text.","Nahi mila: point \\"Guitars to borrow\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Concert in May\\") && has(\\"In a very small garden.\\")","Missing: the point \\"Concert in May\\" as a heading with its text.","Nahi mila: point \\"Concert in May\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"One lesson\\") && has(\\"₹500\\")","Missing under What it costs: One lesson, ₹500","What it costs mein nahi mila: One lesson, ₹500"],["js:has(\\"Ten lessons\\") && has(\\"₹4,500\\")","Missing under What it costs: Ten lessons, ₹4,500","What it costs mein nahi mila: Ten lessons, ₹4,500"],["js:has(\\"Guitar to borrow\\") && has(\\"₹0\\")","Missing under What it costs: Guitar to borrow, ₹0","What it costs mein nahi mila: Guitar to borrow, ₹0"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@stringsattached.example')","The footer needs a mail link to hello@stringsattached.example","Footer mein hello@stringsattached.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Strings Attached</title>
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
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #c9a45c; }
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
    <strong>Strings Attached</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Learn guitar, keep the neighbours</h1>
      <p>Lessons for hands of every age.</p>
      <a class="btn" href="#more">First lesson</a>
    </div>
    <img class="photo" src="photos/guitar.jpg" alt="Guitar player in red light">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Songs from day one</h2>
      <p>Scales later.</p>
    </article>
    <article>
      <h2>Guitars to borrow</h2>
      <p>For the first month.</p>
    </article>
    <article>
      <h2>Concert in May</h2>
      <p>In a very small garden.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>One lesson</td><td>₹500</td></tr>
      <tr><td>Ten lessons</td><td>₹4,500</td></tr>
      <tr><td>Guitar to borrow</td><td>₹0</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Strings Attached</p>
    <a href="mailto:hello@stringsattached.example">hello@stringsattached.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Bright Pencil', hi: 'Bright Pencil' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Bright Pencil** (learning). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Bright Pencil\`. A \`nav\` with the name and three links.
- \`h1\`: \`Draw badly, then better\`, below it \`A drawing room for adults who stopped at ten years old.\` and the button \`Pick a table\`.
- Photo: \`photos/pencil.jpg\` and \`photos/pencils.jpg\`.
- Three points, each with a heading:
  - **Cheap paper**: So nobody is afraid.
  - **Same cup, ten times**: You will see.
  - **No grades**: Only another sheet.
- The opening hours under the heading \`When we are open\`:
  - **Tuesday**: 18 to 20
  - **Thursday**: 18 to 20
  - **Saturday**: 10 to 13
- A \`footer\` with the mail address \`hello@brightpencil.example\`.`, hi: `**Bright Pencil** (padhai). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Bright Pencil\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Draw badly, then better\`, neeche \`A drawing room for adults who stopped at ten years old.\` aur button \`Pick a table\`.
- Photo: \`photos/pencil.jpg\` aur \`photos/pencils.jpg\`.
- Teen points, har ek heading ke saath:
  - **Cheap paper**: So nobody is afraid.
  - **Same cup, ten times**: You will see.
  - **No grades**: Only another sheet.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Tuesday**: 18 to 20
  - **Thursday**: 18 to 20
  - **Saturday**: 10 to 13
- \`footer\` mein mail address \`hello@brightpencil.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Draw badly, then better",["js:document.title.includes(\\"Bright Pencil\\")","The title of the page should be Bright Pencil","Page ka title Bright Pencil ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Pick a table\\")","The button Pick a table is missing.","Button Pick a table nahi mila."],["js:has(\\"A drawing room for adults who stopped at ten years old.\\")","This sentence is missing: A drawing room for adults who stopped at ten years old.","Ye vaakya nahi mila: A drawing room for adults who stopped at ten years old."],["js:SRC.includes('photos/pencil.jpg')","Use the photo photos/pencil.jpg","Photo photos/pencil.jpg lagao"],["js:SRC.includes('photos/pencils.jpg')","Use the photo photos/pencils.jpg","Photo photos/pencils.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Cheap paper\\") && has(\\"So nobody is afraid.\\")","Missing: the point \\"Cheap paper\\" as a heading with its text.","Nahi mila: point \\"Cheap paper\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Same cup, ten times\\") && has(\\"You will see.\\")","Missing: the point \\"Same cup, ten times\\" as a heading with its text.","Nahi mila: point \\"Same cup, ten times\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No grades\\") && has(\\"Only another sheet.\\")","Missing: the point \\"No grades\\" as a heading with its text.","Nahi mila: point \\"No grades\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Tuesday\\") && has(\\"18 to 20\\")","Missing under When we are open: Tuesday, 18 to 20","When we are open mein nahi mila: Tuesday, 18 to 20"],["js:has(\\"Thursday\\") && has(\\"18 to 20\\")","Missing under When we are open: Thursday, 18 to 20","When we are open mein nahi mila: Thursday, 18 to 20"],["js:has(\\"Saturday\\") && has(\\"10 to 13\\")","Missing under When we are open: Saturday, 10 to 13","When we are open mein nahi mila: Saturday, 10 to 13"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@brightpencil.example')","The footer needs a mail link to hello@brightpencil.example","Footer mein hello@brightpencil.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bright Pencil</title>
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
    .feat article { padding: 28px; border-radius: 34px; background: #ffd9e8; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .hours div { display: flex; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid #ff5d9e; }
    .hours dd { margin: 0; }
    footer { padding: 40px 20px; text-align: center; background: #ffd9e8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Bright Pencil</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Draw badly, then better</h1>
      <p>A drawing room for adults who stopped at ten years old.</p>
      <a class="btn" href="#more">Pick a table</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/pencil.jpg" alt="White pencil on dark blue">
      <img class="photo" src="photos/pencils.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Cheap paper</h2>
      <p>So nobody is afraid.</p>
    </article>
    <article class="box">
      <h2>Same cup, ten times</h2>
      <p>You will see.</p>
    </article>
    <article class="box">
      <h2>No grades</h2>
      <p>Only another sheet.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Tuesday</dt><dd>18 to 20</dd></div>
      <div><dt>Thursday</dt><dd>18 to 20</dd></div>
      <div><dt>Saturday</dt><dd>10 to 13</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Bright Pencil</p>
    <a href="mailto:hello@brightpencil.example">hello@brightpencil.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Speakeasy Club', hi: 'Speakeasy Club' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Speakeasy Club** (learning). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Speakeasy Club\`. A \`nav\` with the name and three links.
- \`h1\`: \`Say it out loud\`, below it \`English conversation for people who can read it but not speak it.\` and the button \`Come and talk\`.
- Photo: \`photos/cafe.jpg\`.
- Three points, each with a heading:
  - **Pairs of two**: You talk half of the time.
  - **Mistakes on a card**: You get them afterwards.
  - **No grammar talk**: We just use it.
- The way in three steps under the heading \`How it goes\`:
  - **Say who you are**
  - **Tell a lie, let us guess**
  - **Explain your job to a child**
- A \`footer\` with the mail address \`hello@speakeasyclub.example\`.`, hi: `**Speakeasy Club** (padhai). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Speakeasy Club\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Say it out loud\`, neeche \`English conversation for people who can read it but not speak it.\` aur button \`Come and talk\`.
- Photo: \`photos/cafe.jpg\`.
- Teen points, har ek heading ke saath:
  - **Pairs of two**: You talk half of the time.
  - **Mistakes on a card**: You get them afterwards.
  - **No grammar talk**: We just use it.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Say who you are**
  - **Tell a lie, let us guess**
  - **Explain your job to a child**
- \`footer\` mein mail address \`hello@speakeasyclub.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Say it out loud",["js:document.title.includes(\\"Speakeasy Club\\")","The title of the page should be Speakeasy Club","Page ka title Speakeasy Club ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Come and talk\\")","The button Come and talk is missing.","Button Come and talk nahi mila."],["js:has(\\"English conversation for people who can read it but not speak it.\\")","This sentence is missing: English conversation for people who can read it but not speak it.","Ye vaakya nahi mila: English conversation for people who can read it but not speak it."],["js:SRC.includes('photos/cafe.jpg')","Use the photo photos/cafe.jpg","Photo photos/cafe.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Pairs of two\\") && has(\\"You talk half of the time.\\")","Missing: the point \\"Pairs of two\\" as a heading with its text.","Nahi mila: point \\"Pairs of two\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Mistakes on a card\\") && has(\\"You get them afterwards.\\")","Missing: the point \\"Mistakes on a card\\" as a heading with its text.","Nahi mila: point \\"Mistakes on a card\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No grammar talk\\") && has(\\"We just use it.\\")","Missing: the point \\"No grammar talk\\" as a heading with its text.","Nahi mila: point \\"No grammar talk\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Say who you are\\")","Missing under How it goes: Say who you are","How it goes mein nahi mila: Say who you are"],["js:has(\\"Tell a lie, let us guess\\")","Missing under How it goes: Tell a lie, let us guess","How it goes mein nahi mila: Tell a lie, let us guess"],["js:has(\\"Explain your job to a child\\")","Missing under How it goes: Explain your job to a child","How it goes mein nahi mila: Explain your job to a child"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@speakeasyclub.example')","The footer needs a mail link to hello@speakeasyclub.example","Footer mein hello@speakeasyclub.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Speakeasy Club</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff4e8; color: #43201a; font: 18px/1.6 "Avenir Next", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #f0562f; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 20px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/cafe.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #f0562f; padding-top: 18px; }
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
    <strong>Speakeasy Club</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Say it out loud</h1>
    <p>English conversation for people who can read it but not speak it.</p>
    <a class="btn" href="#more">Come and talk</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Pairs of two</h2>
      <p>You talk half of the time.</p>
    </article>
    <article>
      <h2>Mistakes on a card</h2>
      <p>You get them afterwards.</p>
    </article>
    <article>
      <h2>No grammar talk</h2>
      <p>We just use it.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Say who you are</li>
      <li>Tell a lie, let us guess</li>
      <li>Explain your job to a child</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Speakeasy Club</p>
    <a href="mailto:hello@speakeasyclub.example">hello@speakeasyclub.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Moon Physics', hi: 'Moon Physics' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Moon Physics** (learning). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Moon Physics\`. A \`nav\` with the name and three links.
- \`h1\`: \`Why does the Moon not fall?\`, below it \`Science evenings with real experiments and few formulas.\` and the button \`Next question\`.
- Photo: \`photos/moon.jpg\`.
- Three points, each with a heading:
  - **One question**: Every Friday.
  - **One experiment**: You do it, not we.
  - **One telescope**: On the roof, if the sky wants.
- Three big numbers under the heading \`In numbers\`:
  - **52**: questions a year
  - **14**: broken glasses
  - **1**: roof
- A \`footer\` with the mail address \`hello@moonphysics.example\`.`, hi: `**Moon Physics** (padhai). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Moon Physics\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Why does the Moon not fall?\`, neeche \`Science evenings with real experiments and few formulas.\` aur button \`Next question\`.
- Photo: \`photos/moon.jpg\`.
- Teen points, har ek heading ke saath:
  - **One question**: Every Friday.
  - **One experiment**: You do it, not we.
  - **One telescope**: On the roof, if the sky wants.
- Heading \`In numbers\` ke neeche teen bade number:
  - **52**: questions a year
  - **14**: broken glasses
  - **1**: roof
- \`footer\` mein mail address \`hello@moonphysics.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Why does the Moon not fall?",["js:document.title.includes(\\"Moon Physics\\")","The title of the page should be Moon Physics","Page ka title Moon Physics ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Next question\\")","The button Next question is missing.","Button Next question nahi mila."],["js:has(\\"Science evenings with real experiments and few formulas.\\")","This sentence is missing: Science evenings with real experiments and few formulas.","Ye vaakya nahi mila: Science evenings with real experiments and few formulas."],["js:SRC.includes('photos/moon.jpg')","Use the photo photos/moon.jpg","Photo photos/moon.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One question\\") && has(\\"Every Friday.\\")","Missing: the point \\"One question\\" as a heading with its text.","Nahi mila: point \\"One question\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One experiment\\") && has(\\"You do it, not we.\\")","Missing: the point \\"One experiment\\" as a heading with its text.","Nahi mila: point \\"One experiment\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One telescope\\") && has(\\"On the roof, if the sky wants.\\")","Missing: the point \\"One telescope\\" as a heading with its text.","Nahi mila: point \\"One telescope\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"52\\") && has(\\"questions a year\\")","Missing under In numbers: 52, questions a year","In numbers mein nahi mila: 52, questions a year"],["js:has(\\"14\\") && has(\\"broken glasses\\")","Missing under In numbers: 14, broken glasses","In numbers mein nahi mila: 14, broken glasses"],["js:has(\\"1\\") && has(\\"roof\\")","Missing under In numbers: 1, roof","In numbers mein nahi mila: 1, roof"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@moonphysics.example')","The footer needs a mail link to hello@moonphysics.example","Footer mein hello@moonphysics.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Moon Physics</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #07111f; color: #e3edf9; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #39d0ff; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/moon.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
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
    <strong>Moon Physics</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Why does the Moon not fall?</h1>
    <p>Science evenings with real experiments and few formulas.</p>
    <a class="btn" href="#more">Next question</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>One question</h2>
      <p>Every Friday.</p>
    </article>
    <article>
      <h2>One experiment</h2>
      <p>You do it, not we.</p>
    </article>
    <article>
      <h2>One telescope</h2>
      <p>On the roof, if the sky wants.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>52</dt><dd>questions a year</dd></div>
      <div><dt>14</dt><dd>broken glasses</dd></div>
      <div><dt>1</dt><dd>roof</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Moon Physics</p>
    <a href="mailto:hello@moonphysics.example">hello@moonphysics.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Little Library Bus', hi: 'Little Library Bus' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Little Library Bus** (learning). Look: light, airy, sea blue. Main colour \`#0f8fb5\` on \`#f3f9fb\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Little Library Bus\`. A \`nav\` with the name and three links.
- \`h1\`: \`Books that come to you\`, below it \`A blue bus with nine hundred books visits twelve villages.\` and the button \`When does it come\`.
- Photo: \`photos/hills.jpg\`.
- Three points, each with a heading:
  - **Nine hundred books**: For all from two to ninety.
  - **Story at noon**: Under the biggest tree.
  - **Late is fine**: The bus comes again.
- The opening hours under the heading \`When we are open\`:
  - **Monday**: Rampur and Bela
  - **Wednesday**: Sonpur and Tal
  - **Friday**: Kheda and Nadi
- A \`footer\` with the mail address \`hello@littlelibrarybus.example\`.`, hi: `**Little Library Bus** (padhai). Look: halka, hawadar, samundari neela. Mukhya rang \`#0f8fb5\`, zameen \`#f3f9fb\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Little Library Bus\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Books that come to you\`, neeche \`A blue bus with nine hundred books visits twelve villages.\` aur button \`When does it come\`.
- Photo: \`photos/hills.jpg\`.
- Teen points, har ek heading ke saath:
  - **Nine hundred books**: For all from two to ninety.
  - **Story at noon**: Under the biggest tree.
  - **Late is fine**: The bus comes again.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Monday**: Rampur and Bela
  - **Wednesday**: Sonpur and Tal
  - **Friday**: Kheda and Nadi
- \`footer\` mein mail address \`hello@littlelibrarybus.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Books that come to you",["js:document.title.includes(\\"Little Library Bus\\")","The title of the page should be Little Library Bus","Page ka title Little Library Bus ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"When does it come\\")","The button When does it come is missing.","Button When does it come nahi mila."],["js:has(\\"A blue bus with nine hundred books visits twelve villages.\\")","This sentence is missing: A blue bus with nine hundred books visits twelve villages.","Ye vaakya nahi mila: A blue bus with nine hundred books visits twelve villages."],["js:SRC.includes('photos/hills.jpg')","Use the photo photos/hills.jpg","Photo photos/hills.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Nine hundred books\\") && has(\\"For all from two to ninety.\\")","Missing: the point \\"Nine hundred books\\" as a heading with its text.","Nahi mila: point \\"Nine hundred books\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Story at noon\\") && has(\\"Under the biggest tree.\\")","Missing: the point \\"Story at noon\\" as a heading with its text.","Nahi mila: point \\"Story at noon\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Late is fine\\") && has(\\"The bus comes again.\\")","Missing: the point \\"Late is fine\\" as a heading with its text.","Nahi mila: point \\"Late is fine\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Monday\\") && has(\\"Rampur and Bela\\")","Missing under When we are open: Monday, Rampur and Bela","When we are open mein nahi mila: Monday, Rampur and Bela"],["js:has(\\"Wednesday\\") && has(\\"Sonpur and Tal\\")","Missing under When we are open: Wednesday, Sonpur and Tal","When we are open mein nahi mila: Wednesday, Sonpur and Tal"],["js:has(\\"Friday\\") && has(\\"Kheda and Nadi\\")","Missing under When we are open: Friday, Kheda and Nadi","When we are open mein nahi mila: Friday, Kheda and Nadi"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@littlelibrarybus.example')","The footer needs a mail link to hello@littlelibrarybus.example","Footer mein hello@littlelibrarybus.example ka mail link ho"],["js:SRC.toLowerCase().includes('#0f8fb5')","Use the main colour #0f8fb5","Mukhya rang #0f8fb5 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Little Library Bus</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f3f9fb; color: #0c3347; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 300; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #0f8fb5; color: #ffffff; text-decoration: none; }
    .hero { padding: 30px clamp(20px, 5vw, 70px); }
    h1 { font-size: clamp(42px, 14vw, 210px); line-height: 0.95; }
    .under { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin: 24px 0; }
    .hero img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 16px; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 16px; background: #dcedf3; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .hours div { display: flex; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid #0f8fb5; }
    .hours dd { margin: 0; }
    footer { padding: 40px 20px; text-align: center; background: #dcedf3; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Little Library Bus</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Books that come to you</h1>
    <div class="under">
      <p>A blue bus with nine hundred books visits twelve villages.</p>
      <a class="btn" href="#more">When does it come</a>
    </div>
    <img class="photo" src="photos/hills.jpg" alt="Hills in the morning">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Nine hundred books</h2>
      <p>For all from two to ninety.</p>
    </article>
    <article class="box">
      <h2>Story at noon</h2>
      <p>Under the biggest tree.</p>
    </article>
    <article class="box">
      <h2>Late is fine</h2>
      <p>The bus comes again.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Monday</dt><dd>Rampur and Bela</dd></div>
      <div><dt>Wednesday</dt><dd>Sonpur and Tal</dd></div>
      <div><dt>Friday</dt><dd>Kheda and Nadi</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Little Library Bus</p>
    <a href="mailto:hello@littlelibrarybus.example">hello@littlelibrarybus.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Lens School', hi: 'Lens School' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Lens School** (learning). Look: magazine in black and white. Main colour \`#141414\` on \`#fbfbf9\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Lens School\`. A \`nav\` with the name and three links.
- \`h1\`: \`Learn to see before you press\`, below it \`Photography walks with a single lens.\` and the button \`Next walk\`.
- Photo: \`photos/cameras.jpg\`.
- Three points, each with a heading:
  - **One lens**: No zoom, only feet.
  - **Twelve frames**: That is all you get.
  - **Wall on Sunday**: We hang everything.
- A price list under the heading \`What it costs\`:
  - **One walk**: ₹600
  - **Course of six**: ₹3,000
  - **Camera to borrow**: ₹0
- A \`footer\` with the mail address \`hello@lensschool.example\`.`, hi: `**Lens School** (padhai). Look: black and white magazine. Mukhya rang \`#141414\`, zameen \`#fbfbf9\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Lens School\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Learn to see before you press\`, neeche \`Photography walks with a single lens.\` aur button \`Next walk\`.
- Photo: \`photos/cameras.jpg\`.
- Teen points, har ek heading ke saath:
  - **One lens**: No zoom, only feet.
  - **Twelve frames**: That is all you get.
  - **Wall on Sunday**: We hang everything.
- Heading \`What it costs\` ke neeche price list:
  - **One walk**: ₹600
  - **Course of six**: ₹3,000
  - **Camera to borrow**: ₹0
- \`footer\` mein mail address \`hello@lensschool.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Learn to see before you press",["js:document.title.includes(\\"Lens School\\")","The title of the page should be Lens School","Page ka title Lens School ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Next walk\\")","The button Next walk is missing.","Button Next walk nahi mila."],["js:has(\\"Photography walks with a single lens.\\")","This sentence is missing: Photography walks with a single lens.","Ye vaakya nahi mila: Photography walks with a single lens."],["js:SRC.includes('photos/cameras.jpg')","Use the photo photos/cameras.jpg","Photo photos/cameras.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One lens\\") && has(\\"No zoom, only feet.\\")","Missing: the point \\"One lens\\" as a heading with its text.","Nahi mila: point \\"One lens\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Twelve frames\\") && has(\\"That is all you get.\\")","Missing: the point \\"Twelve frames\\" as a heading with its text.","Nahi mila: point \\"Twelve frames\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Wall on Sunday\\") && has(\\"We hang everything.\\")","Missing: the point \\"Wall on Sunday\\" as a heading with its text.","Nahi mila: point \\"Wall on Sunday\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"One walk\\") && has(\\"₹600\\")","Missing under What it costs: One walk, ₹600","What it costs mein nahi mila: One walk, ₹600"],["js:has(\\"Course of six\\") && has(\\"₹3,000\\")","Missing under What it costs: Course of six, ₹3,000","What it costs mein nahi mila: Course of six, ₹3,000"],["js:has(\\"Camera to borrow\\") && has(\\"₹0\\")","Missing under What it costs: Camera to borrow, ₹0","What it costs mein nahi mila: Camera to borrow, ₹0"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@lensschool.example')","The footer needs a mail link to hello@lensschool.example","Footer mein hello@lensschool.example ka mail link ho"],["js:SRC.toLowerCase().includes('#141414')","Use the main colour #141414","Mukhya rang #141414 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lens School</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fbfbf9; color: #141414; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #141414; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/cameras.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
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
    <strong>Lens School</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Learn to see before you press</h1>
    <p>Photography walks with a single lens.</p>
    <a class="btn" href="#more">Next walk</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>One lens</h2>
      <p>No zoom, only feet.</p>
    </article>
    <article>
      <h2>Twelve frames</h2>
      <p>That is all you get.</p>
    </article>
    <article>
      <h2>Wall on Sunday</h2>
      <p>We hang everything.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>One walk</td><td>₹600</td></tr>
      <tr><td>Course of six</td><td>₹3,000</td></tr>
      <tr><td>Camera to borrow</td><td>₹0</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Lens School</p>
    <a href="mailto:hello@lensschool.example">hello@lensschool.example</a>
  </footer>
</body>
</html>` } },
  ],
};
