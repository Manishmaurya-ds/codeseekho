export default {
  id: 'lib-health-1',
  title: { en: 'Websites: Health and body 1', hi: 'Websites: Sehat 1' },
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
    { h: { en: 'Breathe Studio', hi: 'Breathe Studio' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Breathe Studio** (health and body). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: everything in the middle, the photo stands in an arch like a window.

- Title of the page: \`Breathe Studio\`. A \`nav\` with the name and three links.
- \`h1\`: \`Yoga before the city wakes\`, below it \`Small classes, warm floor, no mirrors.\` and the button \`Come tomorrow\`.
- Photo: \`photos/hills.jpg\`.
- Three points, each with a heading:
  - **Twelve mats**: So the teacher sees you.
  - **No mirrors**: Feel it, do not look at it.
  - **First class free**: Bring socks.
- A price list under the heading \`What it costs\`:
  - **One class**: ₹300
  - **Ten classes**: ₹2,500
  - **Month**: ₹3,200
- A \`footer\` with the mail address \`hello@breathestudio.example\`.`, hi: `**Breathe Studio** (sehat). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: sab beech mein, photo khidki jaisi mehraab mein.

- Page ka title: \`Breathe Studio\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Yoga before the city wakes\`, neeche \`Small classes, warm floor, no mirrors.\` aur button \`Come tomorrow\`.
- Photo: \`photos/hills.jpg\`.
- Teen points, har ek heading ke saath:
  - **Twelve mats**: So the teacher sees you.
  - **No mirrors**: Feel it, do not look at it.
  - **First class free**: Bring socks.
- Heading \`What it costs\` ke neeche price list:
  - **One class**: ₹300
  - **Ten classes**: ₹2,500
  - **Month**: ₹3,200
- \`footer\` mein mail address \`hello@breathestudio.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Yoga before the city wakes",["js:document.title.includes(\\"Breathe Studio\\")","The title of the page should be Breathe Studio","Page ka title Breathe Studio ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Come tomorrow\\")","The button Come tomorrow is missing.","Button Come tomorrow nahi mila."],["js:has(\\"Small classes, warm floor, no mirrors.\\")","This sentence is missing: Small classes, warm floor, no mirrors.","Ye vaakya nahi mila: Small classes, warm floor, no mirrors."],["js:SRC.includes('photos/hills.jpg')","Use the photo photos/hills.jpg","Photo photos/hills.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Twelve mats\\") && has(\\"So the teacher sees you.\\")","Missing: the point \\"Twelve mats\\" as a heading with its text.","Nahi mila: point \\"Twelve mats\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No mirrors\\") && has(\\"Feel it, do not look at it.\\")","Missing: the point \\"No mirrors\\" as a heading with its text.","Nahi mila: point \\"No mirrors\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"First class free\\") && has(\\"Bring socks.\\")","Missing: the point \\"First class free\\" as a heading with its text.","Nahi mila: point \\"First class free\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"One class\\") && has(\\"₹300\\")","Missing under What it costs: One class, ₹300","What it costs mein nahi mila: One class, ₹300"],["js:has(\\"Ten classes\\") && has(\\"₹2,500\\")","Missing under What it costs: Ten classes, ₹2,500","What it costs mein nahi mila: Ten classes, ₹2,500"],["js:has(\\"Month\\") && has(\\"₹3,200\\")","Missing under What it costs: Month, ₹3,200","What it costs mein nahi mila: Month, ₹3,200"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@breathestudio.example')","The footer needs a mail link to hello@breathestudio.example","Footer mein hello@breathestudio.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Breathe Studio</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef3ea; color: #1f3527; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #4e8a55; color: #ffffff; text-decoration: none; }
    .hero { display: grid; justify-items: center; gap: 20px; text-align: center; padding: 50px 20px; }
    .hero img { width: min(80vw, 360px); aspect-ratio: 3 / 4; object-fit: cover; border-radius: 200px 200px 0 0; }
    h1 { font-size: clamp(40px, 9vw, 100px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #4e8a55; }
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
    <strong>Breathe Studio</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Yoga before the city wakes</h1>
    <img class="photo" src="photos/hills.jpg" alt="Hills in the morning">
    <p>Small classes, warm floor, no mirrors.</p>
    <a class="btn" href="#more">Come tomorrow</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Twelve mats</h2>
      <p>So the teacher sees you.</p>
    </article>
    <article>
      <h2>No mirrors</h2>
      <p>Feel it, do not look at it.</p>
    </article>
    <article>
      <h2>First class free</h2>
      <p>Bring socks.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>One class</td><td>₹300</td></tr>
      <tr><td>Ten classes</td><td>₹2,500</td></tr>
      <tr><td>Month</td><td>₹3,200</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Breathe Studio</p>
    <a href="mailto:hello@breathestudio.example">hello@breathestudio.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Iron Lane', hi: 'Iron Lane' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Iron Lane** (health and body). Look: black borders, hard shadows. Main colour \`#ff5b2e\` on \`#fff6d6\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Iron Lane\`. A \`nav\` with the name and three links.
- \`h1\`: \`Strong is a habit\`, below it \`A gym without music videos, but with coaches.\` and the button \`Try one week\`.
- Photo: \`photos/flatlay.jpg\`.
- Three points, each with a heading:
  - **Coach on the floor**: Always, not only on day one.
  - **Plans on paper**: Your phone stays in the locker.
  - **Open at five**: The first ones are in their sixties.
- A price list under the heading \`What it costs\`:
  - **One week**: ₹400
  - **Month**: ₹1,800
  - **Year**: ₹15,000
- A \`footer\` with the mail address \`hello@ironlane.example\`.`, hi: `**Iron Lane** (sehat). Look: kaale border, sakht shadow. Mukhya rang \`#ff5b2e\`, zameen \`#fff6d6\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Iron Lane\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Strong is a habit\`, neeche \`A gym without music videos, but with coaches.\` aur button \`Try one week\`.
- Photo: \`photos/flatlay.jpg\`.
- Teen points, har ek heading ke saath:
  - **Coach on the floor**: Always, not only on day one.
  - **Plans on paper**: Your phone stays in the locker.
  - **Open at five**: The first ones are in their sixties.
- Heading \`What it costs\` ke neeche price list:
  - **One week**: ₹400
  - **Month**: ₹1,800
  - **Year**: ₹15,000
- \`footer\` mein mail address \`hello@ironlane.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Strong is a habit",["js:document.title.includes(\\"Iron Lane\\")","The title of the page should be Iron Lane","Page ka title Iron Lane ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Try one week\\")","The button Try one week is missing.","Button Try one week nahi mila."],["js:has(\\"A gym without music videos, but with coaches.\\")","This sentence is missing: A gym without music videos, but with coaches.","Ye vaakya nahi mila: A gym without music videos, but with coaches."],["js:SRC.includes('photos/flatlay.jpg')","Use the photo photos/flatlay.jpg","Photo photos/flatlay.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Coach on the floor\\") && has(\\"Always, not only on day one.\\")","Missing: the point \\"Coach on the floor\\" as a heading with its text.","Nahi mila: point \\"Coach on the floor\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Plans on paper\\") && has(\\"Your phone stays in the locker.\\")","Missing: the point \\"Plans on paper\\" as a heading with its text.","Nahi mila: point \\"Plans on paper\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Open at five\\") && has(\\"The first ones are in their sixties.\\")","Missing: the point \\"Open at five\\" as a heading with its text.","Nahi mila: point \\"Open at five\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"One week\\") && has(\\"₹400\\")","Missing under What it costs: One week, ₹400","What it costs mein nahi mila: One week, ₹400"],["js:has(\\"Month\\") && has(\\"₹1,800\\")","Missing under What it costs: Month, ₹1,800","What it costs mein nahi mila: Month, ₹1,800"],["js:has(\\"Year\\") && has(\\"₹15,000\\")","Missing under What it costs: Year, ₹15,000","What it costs mein nahi mila: Year, ₹15,000"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@ironlane.example')","The footer needs a mail link to hello@ironlane.example","Footer mein hello@ironlane.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5b2e')","Use the main colour #ff5b2e","Mukhya rang #ff5b2e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Iron Lane</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff6d6; color: #111111; font: 18px/1.6 "Arial Black", Impact, sans-serif; }
    h1, h2, h3 { font-weight: 900; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #ff5b2e; color: #ffffff; text-decoration: none; }
    .hero { padding: 30px clamp(20px, 5vw, 70px); }
    h1 { font-size: clamp(42px, 14vw, 210px); line-height: 0.95; }
    .under { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin: 24px 0; }
    .hero img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 0; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 0; background: #ffffff; }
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
    <strong>Iron Lane</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Strong is a habit</h1>
    <div class="under">
      <p>A gym without music videos, but with coaches.</p>
      <a class="btn" href="#more">Try one week</a>
    </div>
    <img class="photo" src="photos/flatlay.jpg" alt="Black things laid out in order">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Coach on the floor</h2>
      <p>Always, not only on day one.</p>
    </article>
    <article class="box">
      <h2>Plans on paper</h2>
      <p>Your phone stays in the locker.</p>
    </article>
    <article class="box">
      <h2>Open at five</h2>
      <p>The first ones are in their sixties.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>One week</td><td>₹400</td></tr>
      <tr><td>Month</td><td>₹1,800</td></tr>
      <tr><td>Year</td><td>₹15,000</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Iron Lane</p>
    <a href="mailto:hello@ironlane.example">hello@ironlane.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Doctor Paws', hi: 'Doctor Paws' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Doctor Paws** (health and body). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Doctor Paws\`. A \`nav\` with the name and three links.
- \`h1\`: \`Small patients, big eyes\`, below it \`A clinic for cats, dogs and one very old parrot.\` and the button \`Call the clinic\`.
- Photo: \`photos/cat.jpg\`.
- Three points, each with a heading:
  - **Quiet hour for cats**: Tuesday, no dogs allowed.
  - **Night phone**: A doctor, not a machine.
  - **Told in plain words**: And drawn, if you like.
- The opening hours under the heading \`When we are open\`:
  - **Monday to Friday**: 9 to 19
  - **Saturday**: 10 to 14
  - **Emergencies**: any time by phone
- A \`footer\` with the mail address \`hello@doctorpaws.example\`.`, hi: `**Doctor Paws** (sehat). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Doctor Paws\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Small patients, big eyes\`, neeche \`A clinic for cats, dogs and one very old parrot.\` aur button \`Call the clinic\`.
- Photo: \`photos/cat.jpg\`.
- Teen points, har ek heading ke saath:
  - **Quiet hour for cats**: Tuesday, no dogs allowed.
  - **Night phone**: A doctor, not a machine.
  - **Told in plain words**: And drawn, if you like.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Monday to Friday**: 9 to 19
  - **Saturday**: 10 to 14
  - **Emergencies**: any time by phone
- \`footer\` mein mail address \`hello@doctorpaws.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Small patients, big eyes",["js:document.title.includes(\\"Doctor Paws\\")","The title of the page should be Doctor Paws","Page ka title Doctor Paws ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Call the clinic\\")","The button Call the clinic is missing.","Button Call the clinic nahi mila."],["js:has(\\"A clinic for cats, dogs and one very old parrot.\\")","This sentence is missing: A clinic for cats, dogs and one very old parrot.","Ye vaakya nahi mila: A clinic for cats, dogs and one very old parrot."],["js:SRC.includes('photos/cat.jpg')","Use the photo photos/cat.jpg","Photo photos/cat.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Quiet hour for cats\\") && has(\\"Tuesday, no dogs allowed.\\")","Missing: the point \\"Quiet hour for cats\\" as a heading with its text.","Nahi mila: point \\"Quiet hour for cats\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Night phone\\") && has(\\"A doctor, not a machine.\\")","Missing: the point \\"Night phone\\" as a heading with its text.","Nahi mila: point \\"Night phone\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Told in plain words\\") && has(\\"And drawn, if you like.\\")","Missing: the point \\"Told in plain words\\" as a heading with its text.","Nahi mila: point \\"Told in plain words\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Monday to Friday\\") && has(\\"9 to 19\\")","Missing under When we are open: Monday to Friday, 9 to 19","When we are open mein nahi mila: Monday to Friday, 9 to 19"],["js:has(\\"Saturday\\") && has(\\"10 to 14\\")","Missing under When we are open: Saturday, 10 to 14","When we are open mein nahi mila: Saturday, 10 to 14"],["js:has(\\"Emergencies\\") && has(\\"any time by phone\\")","Missing under When we are open: Emergencies, any time by phone","When we are open mein nahi mila: Emergencies, any time by phone"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@doctorpaws.example')","The footer needs a mail link to hello@doctorpaws.example","Footer mein hello@doctorpaws.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Doctor Paws</title>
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
    <strong>Doctor Paws</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Small patients, big eyes</h1>
      <p>A clinic for cats, dogs and one very old parrot.</p>
      <a class="btn" href="#more">Call the clinic</a>
    </div>
    <img class="photo" src="photos/cat.jpg" alt="Face of a cat with green eyes">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Quiet hour for cats</h2>
      <p>Tuesday, no dogs allowed.</p>
    </article>
    <article>
      <h2>Night phone</h2>
      <p>A doctor, not a machine.</p>
    </article>
    <article>
      <h2>Told in plain words</h2>
      <p>And drawn, if you like.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Monday to Friday</dt><dd>9 to 19</dd></div>
      <div><dt>Saturday</dt><dd>10 to 14</dd></div>
      <div><dt>Emergencies</dt><dd>any time by phone</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Doctor Paws</p>
    <a href="mailto:hello@doctorpaws.example">hello@doctorpaws.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Smile Works', hi: 'Smile Works' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Smile Works** (health and body). Look: light, airy, sea blue. Main colour \`#0f8fb5\` on \`#f3f9fb\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Smile Works\`. A \`nav\` with the name and three links.
- \`h1\`: \`A dentist you can talk to\`, below it \`Before anything starts, you see it, understand it and say yes.\` and the button \`Ask for a time\`.
- Photo: \`photos/room.jpg\`.
- Three points, each with a heading:
  - **You hold the stop sign**: One finger, and we stop.
  - **Prices before**: Never after.
  - **Children first**: A chair like a rocket.
- A price list under the heading \`What it costs\`:
  - **Look and talk**: ₹300
  - **Cleaning**: ₹1,200
  - **Filling**: ₹1,500
- A \`footer\` with the mail address \`hello@smileworks.example\`.`, hi: `**Smile Works** (sehat). Look: halka, hawadar, samundari neela. Mukhya rang \`#0f8fb5\`, zameen \`#f3f9fb\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Smile Works\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`A dentist you can talk to\`, neeche \`Before anything starts, you see it, understand it and say yes.\` aur button \`Ask for a time\`.
- Photo: \`photos/room.jpg\`.
- Teen points, har ek heading ke saath:
  - **You hold the stop sign**: One finger, and we stop.
  - **Prices before**: Never after.
  - **Children first**: A chair like a rocket.
- Heading \`What it costs\` ke neeche price list:
  - **Look and talk**: ₹300
  - **Cleaning**: ₹1,200
  - **Filling**: ₹1,500
- \`footer\` mein mail address \`hello@smileworks.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=A dentist you can talk to",["js:document.title.includes(\\"Smile Works\\")","The title of the page should be Smile Works","Page ka title Smile Works ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Ask for a time\\")","The button Ask for a time is missing.","Button Ask for a time nahi mila."],["js:has(\\"Before anything starts, you see it, understand it and say yes.\\")","This sentence is missing: Before anything starts, you see it, understand it and say yes.","Ye vaakya nahi mila: Before anything starts, you see it, understand it and say yes."],["js:SRC.includes('photos/room.jpg')","Use the photo photos/room.jpg","Photo photos/room.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"You hold the stop sign\\") && has(\\"One finger, and we stop.\\")","Missing: the point \\"You hold the stop sign\\" as a heading with its text.","Nahi mila: point \\"You hold the stop sign\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Prices before\\") && has(\\"Never after.\\")","Missing: the point \\"Prices before\\" as a heading with its text.","Nahi mila: point \\"Prices before\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Children first\\") && has(\\"A chair like a rocket.\\")","Missing: the point \\"Children first\\" as a heading with its text.","Nahi mila: point \\"Children first\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Look and talk\\") && has(\\"₹300\\")","Missing under What it costs: Look and talk, ₹300","What it costs mein nahi mila: Look and talk, ₹300"],["js:has(\\"Cleaning\\") && has(\\"₹1,200\\")","Missing under What it costs: Cleaning, ₹1,200","What it costs mein nahi mila: Cleaning, ₹1,200"],["js:has(\\"Filling\\") && has(\\"₹1,500\\")","Missing under What it costs: Filling, ₹1,500","What it costs mein nahi mila: Filling, ₹1,500"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@smileworks.example')","The footer needs a mail link to hello@smileworks.example","Footer mein hello@smileworks.example ka mail link ho"],["js:SRC.toLowerCase().includes('#0f8fb5')","Use the main colour #0f8fb5","Mukhya rang #0f8fb5 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Smile Works</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f3f9fb; color: #0c3347; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 300; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #0f8fb5; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 16px; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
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
    <strong>Smile Works</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>A dentist you can talk to</h1>
      <p>Before anything starts, you see it, understand it and say yes.</p>
      <a class="btn" href="#more">Ask for a time</a>
    </div>
    <img class="photo" src="photos/room.jpg" alt="Bright room with a wide window">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>You hold the stop sign</h2>
      <p>One finger, and we stop.</p>
    </article>
    <article>
      <h2>Prices before</h2>
      <p>Never after.</p>
    </article>
    <article>
      <h2>Children first</h2>
      <p>A chair like a rocket.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Look and talk</td><td>₹300</td></tr>
      <tr><td>Cleaning</td><td>₹1,200</td></tr>
      <tr><td>Filling</td><td>₹1,500</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Smile Works</p>
    <a href="mailto:hello@smileworks.example">hello@smileworks.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Second Wind', hi: 'Second Wind' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Second Wind** (health and body). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Second Wind\`. A \`nav\` with the name and three links.
- \`h1\`: \`Run your first five kilometres\`, below it \`Nine weeks, three evenings, nobody left behind.\` and the button \`Join the group\`.
- Photo: \`photos/hills-fog.jpg\`.
- Three points, each with a heading:
  - **Walk first**: Week one is mostly walking.
  - **Someone runs last**: Always one of us.
  - **Tea at the end**: That is why most people come.
- The way in three steps under the heading \`How it goes\`:
  - **Walk and run for a minute**
  - **Run ten minutes without stopping**
  - **Five kilometres on a Sunday**
- A \`footer\` with the mail address \`hello@secondwind.example\`.`, hi: `**Second Wind** (sehat). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Second Wind\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Run your first five kilometres\`, neeche \`Nine weeks, three evenings, nobody left behind.\` aur button \`Join the group\`.
- Photo: \`photos/hills-fog.jpg\`.
- Teen points, har ek heading ke saath:
  - **Walk first**: Week one is mostly walking.
  - **Someone runs last**: Always one of us.
  - **Tea at the end**: That is why most people come.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Walk and run for a minute**
  - **Run ten minutes without stopping**
  - **Five kilometres on a Sunday**
- \`footer\` mein mail address \`hello@secondwind.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Run your first five kilometres",["js:document.title.includes(\\"Second Wind\\")","The title of the page should be Second Wind","Page ka title Second Wind ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Join the group\\")","The button Join the group is missing.","Button Join the group nahi mila."],["js:has(\\"Nine weeks, three evenings, nobody left behind.\\")","This sentence is missing: Nine weeks, three evenings, nobody left behind.","Ye vaakya nahi mila: Nine weeks, three evenings, nobody left behind."],["js:SRC.includes('photos/hills-fog.jpg')","Use the photo photos/hills-fog.jpg","Photo photos/hills-fog.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Walk first\\") && has(\\"Week one is mostly walking.\\")","Missing: the point \\"Walk first\\" as a heading with its text.","Nahi mila: point \\"Walk first\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Someone runs last\\") && has(\\"Always one of us.\\")","Missing: the point \\"Someone runs last\\" as a heading with its text.","Nahi mila: point \\"Someone runs last\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Tea at the end\\") && has(\\"That is why most people come.\\")","Missing: the point \\"Tea at the end\\" as a heading with its text.","Nahi mila: point \\"Tea at the end\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Walk and run for a minute\\")","Missing under How it goes: Walk and run for a minute","How it goes mein nahi mila: Walk and run for a minute"],["js:has(\\"Run ten minutes without stopping\\")","Missing under How it goes: Run ten minutes without stopping","How it goes mein nahi mila: Run ten minutes without stopping"],["js:has(\\"Five kilometres on a Sunday\\")","Missing under How it goes: Five kilometres on a Sunday","How it goes mein nahi mila: Five kilometres on a Sunday"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@secondwind.example')","The footer needs a mail link to hello@secondwind.example","Footer mein hello@secondwind.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Second Wind</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #ffffff; color: #111111; font: 18px/1.6 Helvetica, Arial, sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #e1251b; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 0; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/hills-fog.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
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
    <strong>Second Wind</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Run your first five kilometres</h1>
    <p>Nine weeks, three evenings, nobody left behind.</p>
    <a class="btn" href="#more">Join the group</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Walk first</h2>
      <p>Week one is mostly walking.</p>
    </article>
    <article class="box">
      <h2>Someone runs last</h2>
      <p>Always one of us.</p>
    </article>
    <article class="box">
      <h2>Tea at the end</h2>
      <p>That is why most people come.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Walk and run for a minute</li>
      <li>Run ten minutes without stopping</li>
      <li>Five kilometres on a Sunday</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Second Wind</p>
    <a href="mailto:hello@secondwind.example">hello@secondwind.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Still Point', hi: 'Still Point' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Still Point** (health and body). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Still Point\`. A \`nav\` with the name and three links.
- \`h1\`: \`Massage for desks and shoulders\`, below it \`Forty minutes that give you your neck back.\` and the button \`Choose an hour\`.
- Photo: \`photos/serum.jpg\`.
- Three points, each with a heading:
  - **Dressed or not**: As you like it.
  - **Warm hands**: And warm stones.
  - **No talk**: Unless you start.
- A price list under the heading \`What it costs\`:
  - **Neck and shoulders**: ₹900
  - **Whole back**: ₹1,400
  - **Feet**: ₹700
- A \`footer\` with the mail address \`hello@stillpoint.example\`.`, hi: `**Still Point** (sehat). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Still Point\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Massage for desks and shoulders\`, neeche \`Forty minutes that give you your neck back.\` aur button \`Choose an hour\`.
- Photo: \`photos/serum.jpg\`.
- Teen points, har ek heading ke saath:
  - **Dressed or not**: As you like it.
  - **Warm hands**: And warm stones.
  - **No talk**: Unless you start.
- Heading \`What it costs\` ke neeche price list:
  - **Neck and shoulders**: ₹900
  - **Whole back**: ₹1,400
  - **Feet**: ₹700
- \`footer\` mein mail address \`hello@stillpoint.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Massage for desks and shoulders",["js:document.title.includes(\\"Still Point\\")","The title of the page should be Still Point","Page ka title Still Point ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Choose an hour\\")","The button Choose an hour is missing.","Button Choose an hour nahi mila."],["js:has(\\"Forty minutes that give you your neck back.\\")","This sentence is missing: Forty minutes that give you your neck back.","Ye vaakya nahi mila: Forty minutes that give you your neck back."],["js:SRC.includes('photos/serum.jpg')","Use the photo photos/serum.jpg","Photo photos/serum.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Dressed or not\\") && has(\\"As you like it.\\")","Missing: the point \\"Dressed or not\\" as a heading with its text.","Nahi mila: point \\"Dressed or not\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Warm hands\\") && has(\\"And warm stones.\\")","Missing: the point \\"Warm hands\\" as a heading with its text.","Nahi mila: point \\"Warm hands\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No talk\\") && has(\\"Unless you start.\\")","Missing: the point \\"No talk\\" as a heading with its text.","Nahi mila: point \\"No talk\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Neck and shoulders\\") && has(\\"₹900\\")","Missing under What it costs: Neck and shoulders, ₹900","What it costs mein nahi mila: Neck and shoulders, ₹900"],["js:has(\\"Whole back\\") && has(\\"₹1,400\\")","Missing under What it costs: Whole back, ₹1,400","What it costs mein nahi mila: Whole back, ₹1,400"],["js:has(\\"Feet\\") && has(\\"₹700\\")","Missing under What it costs: Feet, ₹700","What it costs mein nahi mila: Feet, ₹700"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@stillpoint.example')","The footer needs a mail link to hello@stillpoint.example","Footer mein hello@stillpoint.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Still Point</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef3ea; color: #1f3527; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #4e8a55; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 22px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/serum.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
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
    <strong>Still Point</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Massage for desks and shoulders</h1>
    <p>Forty minutes that give you your neck back.</p>
    <a class="btn" href="#more">Choose an hour</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Dressed or not</h2>
      <p>As you like it.</p>
    </article>
    <article>
      <h2>Warm hands</h2>
      <p>And warm stones.</p>
    </article>
    <article>
      <h2>No talk</h2>
      <p>Unless you start.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Neck and shoulders</td><td>₹900</td></tr>
      <tr><td>Whole back</td><td>₹1,400</td></tr>
      <tr><td>Feet</td><td>₹700</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Still Point</p>
    <a href="mailto:hello@stillpoint.example">hello@stillpoint.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Night Pharmacy', hi: 'Night Pharmacy' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Night Pharmacy** (health and body). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Night Pharmacy\`. A \`nav\` with the name and three links.
- \`h1\`: \`Open when it hurts\`, below it \`Every night, all night, one bright window.\` and the button \`Find the window\`.
- Photo: \`photos/city.jpg\`.
- Three points, each with a heading:
  - **A person**: Not a machine.
  - **We bring it**: Two kilometres, on foot.
  - **Read it aloud**: We explain every leaflet.
- The opening hours under the heading \`When we are open\`:
  - **Every night**: 20 to 8
  - **Festivals**: 20 to 8
  - **Phone**: any time
- A \`footer\` with the mail address \`hello@nightpharmacy.example\`.`, hi: `**Night Pharmacy** (sehat). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Night Pharmacy\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Open when it hurts\`, neeche \`Every night, all night, one bright window.\` aur button \`Find the window\`.
- Photo: \`photos/city.jpg\`.
- Teen points, har ek heading ke saath:
  - **A person**: Not a machine.
  - **We bring it**: Two kilometres, on foot.
  - **Read it aloud**: We explain every leaflet.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Every night**: 20 to 8
  - **Festivals**: 20 to 8
  - **Phone**: any time
- \`footer\` mein mail address \`hello@nightpharmacy.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Open when it hurts",["js:document.title.includes(\\"Night Pharmacy\\")","The title of the page should be Night Pharmacy","Page ka title Night Pharmacy ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Find the window\\")","The button Find the window is missing.","Button Find the window nahi mila."],["js:has(\\"Every night, all night, one bright window.\\")","This sentence is missing: Every night, all night, one bright window.","Ye vaakya nahi mila: Every night, all night, one bright window."],["js:SRC.includes('photos/city.jpg')","Use the photo photos/city.jpg","Photo photos/city.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"A person\\") && has(\\"Not a machine.\\")","Missing: the point \\"A person\\" as a heading with its text.","Nahi mila: point \\"A person\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"We bring it\\") && has(\\"Two kilometres, on foot.\\")","Missing: the point \\"We bring it\\" as a heading with its text.","Nahi mila: point \\"We bring it\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Read it aloud\\") && has(\\"We explain every leaflet.\\")","Missing: the point \\"Read it aloud\\" as a heading with its text.","Nahi mila: point \\"Read it aloud\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Every night\\") && has(\\"20 to 8\\")","Missing under When we are open: Every night, 20 to 8","When we are open mein nahi mila: Every night, 20 to 8"],["js:has(\\"Festivals\\") && has(\\"20 to 8\\")","Missing under When we are open: Festivals, 20 to 8","When we are open mein nahi mila: Festivals, 20 to 8"],["js:has(\\"Phone\\") && has(\\"any time\\")","Missing under When we are open: Phone, any time","When we are open mein nahi mila: Phone, any time"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@nightpharmacy.example')","The footer needs a mail link to hello@nightpharmacy.example","Footer mein hello@nightpharmacy.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Night Pharmacy</title>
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
    .hours div { display: flex; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid #39d0ff; }
    .hours dd { margin: 0; }
    footer { padding: 40px 20px; text-align: center; background: #0e1c30; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#0e1c30 1px, transparent 1px) 0 0 / 100% 48px, linear-gradient(90deg, #0e1c30 1px, #07111f 1px) 0 0 / 48px 100%; }
    .box { border: 1px solid #1d3354; }
  </style>
</head>
<body>
  <nav>
    <strong>Night Pharmacy</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Open when it hurts</h1>
    <div class="under">
      <p>Every night, all night, one bright window.</p>
      <a class="btn" href="#more">Find the window</a>
    </div>
    <img class="photo" src="photos/city.jpg" alt="City from above">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>A person</h2>
      <p>Not a machine.</p>
    </article>
    <article>
      <h2>We bring it</h2>
      <p>Two kilometres, on foot.</p>
    </article>
    <article>
      <h2>Read it aloud</h2>
      <p>We explain every leaflet.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Every night</dt><dd>20 to 8</dd></div>
      <div><dt>Festivals</dt><dd>20 to 8</dd></div>
      <div><dt>Phone</dt><dd>any time</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Night Pharmacy</p>
    <a href="mailto:hello@nightpharmacy.example">hello@nightpharmacy.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Quiet Mind Room', hi: 'Quiet Mind Room' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Quiet Mind Room** (health and body). Look: light, airy, sea blue. Main colour \`#0f8fb5\` on \`#f3f9fb\`. First screen: everything in the middle, the photo stands in an arch like a window.

- Title of the page: \`Quiet Mind Room\`. A \`nav\` with the name and three links.
- \`h1\`: \`Talk to somebody who listens\`, below it \`Fifty minutes that belong only to you.\` and the button \`Ask for a first talk\`.
- Photo: \`photos/hills-fog.jpg\`.
- Three points, each with a heading:
  - **First talk free**: See if we fit.
  - **In your language**: Hindi, Tamil, Bangla or English.
  - **Nobody knows**: What you say stays in the room.
- Questions that unfold under the heading \`Good to know\`:
  - **Do I need a reason?** No.
  - **How often?** Most people come once a week.
  - **Online too?** Yes, with the same people.
- A \`footer\` with the mail address \`hello@quietmindroom.example\`.`, hi: `**Quiet Mind Room** (sehat). Look: halka, hawadar, samundari neela. Mukhya rang \`#0f8fb5\`, zameen \`#f3f9fb\`. Pehli screen: sab beech mein, photo khidki jaisi mehraab mein.

- Page ka title: \`Quiet Mind Room\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Talk to somebody who listens\`, neeche \`Fifty minutes that belong only to you.\` aur button \`Ask for a first talk\`.
- Photo: \`photos/hills-fog.jpg\`.
- Teen points, har ek heading ke saath:
  - **First talk free**: See if we fit.
  - **In your language**: Hindi, Tamil, Bangla or English.
  - **Nobody knows**: What you say stays in the room.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Do I need a reason?** No.
  - **How often?** Most people come once a week.
  - **Online too?** Yes, with the same people.
- \`footer\` mein mail address \`hello@quietmindroom.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Talk to somebody who listens",["js:document.title.includes(\\"Quiet Mind Room\\")","The title of the page should be Quiet Mind Room","Page ka title Quiet Mind Room ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Ask for a first talk\\")","The button Ask for a first talk is missing.","Button Ask for a first talk nahi mila."],["js:has(\\"Fifty minutes that belong only to you.\\")","This sentence is missing: Fifty minutes that belong only to you.","Ye vaakya nahi mila: Fifty minutes that belong only to you."],["js:SRC.includes('photos/hills-fog.jpg')","Use the photo photos/hills-fog.jpg","Photo photos/hills-fog.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"First talk free\\") && has(\\"See if we fit.\\")","Missing: the point \\"First talk free\\" as a heading with its text.","Nahi mila: point \\"First talk free\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"In your language\\") && has(\\"Hindi, Tamil, Bangla or English.\\")","Missing: the point \\"In your language\\" as a heading with its text.","Nahi mila: point \\"In your language\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Nobody knows\\") && has(\\"What you say stays in the room.\\")","Missing: the point \\"Nobody knows\\" as a heading with its text.","Nahi mila: point \\"Nobody knows\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Do I need a reason?\\") && has(\\"No.\\")","Missing under Good to know: Do I need a reason?, No.","Good to know mein nahi mila: Do I need a reason?, No."],["js:has(\\"How often?\\") && has(\\"Most people come once a week.\\")","Missing under Good to know: How often?, Most people come once a week.","Good to know mein nahi mila: How often?, Most people come once a week."],["js:has(\\"Online too?\\") && has(\\"Yes, with the same people.\\")","Missing under Good to know: Online too?, Yes, with the same people.","Good to know mein nahi mila: Online too?, Yes, with the same people."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@quietmindroom.example')","The footer needs a mail link to hello@quietmindroom.example","Footer mein hello@quietmindroom.example ka mail link ho"],["js:SRC.toLowerCase().includes('#0f8fb5')","Use the main colour #0f8fb5","Mukhya rang #0f8fb5 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Quiet Mind Room</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f3f9fb; color: #0c3347; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 300; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #0f8fb5; color: #ffffff; text-decoration: none; }
    .hero { display: grid; justify-items: center; gap: 20px; text-align: center; padding: 50px 20px; }
    .hero img { width: min(80vw, 360px); aspect-ratio: 3 / 4; object-fit: cover; border-radius: 200px 200px 0 0; }
    h1 { font-size: clamp(40px, 9vw, 100px); max-width: 10em; }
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
    <strong>Quiet Mind Room</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Talk to somebody who listens</h1>
    <img class="photo" src="photos/hills-fog.jpg" alt="Mountains in the fog">
    <p>Fifty minutes that belong only to you.</p>
    <a class="btn" href="#more">Ask for a first talk</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>First talk free</h2>
      <p>See if we fit.</p>
    </article>
    <article>
      <h2>In your language</h2>
      <p>Hindi, Tamil, Bangla or English.</p>
    </article>
    <article>
      <h2>Nobody knows</h2>
      <p>What you say stays in the room.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Do I need a reason?</summary><p>No.</p></details>
    <details name="faq"><summary>How often?</summary><p>Most people come once a week.</p></details>
    <details name="faq"><summary>Online too?</summary><p>Yes, with the same people.</p></details>
  </section>
  <footer id="contact">
    <p>Quiet Mind Room</p>
    <a href="mailto:hello@quietmindroom.example">hello@quietmindroom.example</a>
  </footer>
</body>
</html>` } },
  ],
};
