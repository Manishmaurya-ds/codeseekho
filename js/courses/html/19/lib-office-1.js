export default {
  id: 'lib-office-1',
  title: { en: 'Websites: Services 1', hi: 'Websites: Services 1' },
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
    { h: { en: 'Straight Line Law', hi: 'Straight Line Law' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Straight Line Law** (a service for others). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Straight Line Law\`. A \`nav\` with the name and three links.
- \`h1\`: \`Law in plain words\`, below it \`You will understand every letter we send, or you do not pay for it.\` and the button \`Ask a question\`.
- Photo: \`photos/desk.jpg\`.
- Three points, each with a heading:
  - **Plain words**: We translate from legal.
  - **Price before**: Written, not said.
  - **We say no**: When a case is hopeless.
- A price list under the heading \`What it costs\`:
  - **First talk**: ₹500
  - **Contract check**: ₹3,500
  - **Letter**: ₹1,800
- A \`footer\` with the mail address \`hello@straightlinelaw.example\`.`, hi: `**Straight Line Law** (doosron ke liye service). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Straight Line Law\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Law in plain words\`, neeche \`You will understand every letter we send, or you do not pay for it.\` aur button \`Ask a question\`.
- Photo: \`photos/desk.jpg\`.
- Teen points, har ek heading ke saath:
  - **Plain words**: We translate from legal.
  - **Price before**: Written, not said.
  - **We say no**: When a case is hopeless.
- Heading \`What it costs\` ke neeche price list:
  - **First talk**: ₹500
  - **Contract check**: ₹3,500
  - **Letter**: ₹1,800
- \`footer\` mein mail address \`hello@straightlinelaw.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Law in plain words",["js:document.title.includes(\\"Straight Line Law\\")","The title of the page should be Straight Line Law","Page ka title Straight Line Law ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Ask a question\\")","The button Ask a question is missing.","Button Ask a question nahi mila."],["js:has(\\"You will understand every letter we send, or you do not pay for it.\\")","This sentence is missing: You will understand every letter we send, or you do not pay for it.","Ye vaakya nahi mila: You will understand every letter we send, or you do not pay for it."],["js:SRC.includes('photos/desk.jpg')","Use the photo photos/desk.jpg","Photo photos/desk.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Plain words\\") && has(\\"We translate from legal.\\")","Missing: the point \\"Plain words\\" as a heading with its text.","Nahi mila: point \\"Plain words\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Price before\\") && has(\\"Written, not said.\\")","Missing: the point \\"Price before\\" as a heading with its text.","Nahi mila: point \\"Price before\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"We say no\\") && has(\\"When a case is hopeless.\\")","Missing: the point \\"We say no\\" as a heading with its text.","Nahi mila: point \\"We say no\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"First talk\\") && has(\\"₹500\\")","Missing under What it costs: First talk, ₹500","What it costs mein nahi mila: First talk, ₹500"],["js:has(\\"Contract check\\") && has(\\"₹3,500\\")","Missing under What it costs: Contract check, ₹3,500","What it costs mein nahi mila: Contract check, ₹3,500"],["js:has(\\"Letter\\") && has(\\"₹1,800\\")","Missing under What it costs: Letter, ₹1,800","What it costs mein nahi mila: Letter, ₹1,800"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@straightlinelaw.example')","The footer needs a mail link to hello@straightlinelaw.example","Footer mein hello@straightlinelaw.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Straight Line Law</title>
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
    <strong>Straight Line Law</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Law in plain words</h1>
      <p>You will understand every letter we send, or you do not pay for it.</p>
      <a class="btn" href="#more">Ask a question</a>
    </div>
    <img class="photo" src="photos/desk.jpg" alt="White desk with a notebook">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Plain words</h2>
      <p>We translate from legal.</p>
    </article>
    <article class="box">
      <h2>Price before</h2>
      <p>Written, not said.</p>
    </article>
    <article class="box">
      <h2>We say no</h2>
      <p>When a case is hopeless.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>First talk</td><td>₹500</td></tr>
      <tr><td>Contract check</td><td>₹3,500</td></tr>
      <tr><td>Letter</td><td>₹1,800</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Straight Line Law</p>
    <a href="mailto:hello@straightlinelaw.example">hello@straightlinelaw.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Dust to Shine', hi: 'Dust to Shine' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Dust to Shine** (a service for others). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: a wide photo, and a card with the text that overlaps it.

- Title of the page: \`Dust to Shine\`. A \`nav\` with the name and three links.
- \`h1\`: \`We clean while you sleep\`, below it \`Offices, schools and one theatre with 900 seats.\` and the button \`Ask for a price\`.
- Photo: \`photos/workspace.jpg\`.
- Three points, each with a heading:
  - **Same team**: You will know their names.
  - **Fair pay**: Printed on our invoice.
  - **No smell**: You notice it by the light.
- Three big numbers under the heading \`In numbers\`:
  - **900**: seats in one night
  - **46**: people
  - **0**: perfume
- A \`footer\` with the mail address \`hello@dusttoshine.example\`.`, hi: `**Dust to Shine** (doosron ke liye service). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: chaudi photo, aur text ka card jo uspar chadha hai.

- Page ka title: \`Dust to Shine\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`We clean while you sleep\`, neeche \`Offices, schools and one theatre with 900 seats.\` aur button \`Ask for a price\`.
- Photo: \`photos/workspace.jpg\`.
- Teen points, har ek heading ke saath:
  - **Same team**: You will know their names.
  - **Fair pay**: Printed on our invoice.
  - **No smell**: You notice it by the light.
- Heading \`In numbers\` ke neeche teen bade number:
  - **900**: seats in one night
  - **46**: people
  - **0**: perfume
- \`footer\` mein mail address \`hello@dusttoshine.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=We clean while you sleep",["js:document.title.includes(\\"Dust to Shine\\")","The title of the page should be Dust to Shine","Page ka title Dust to Shine ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Ask for a price\\")","The button Ask for a price is missing.","Button Ask for a price nahi mila."],["js:has(\\"Offices, schools and one theatre with 900 seats.\\")","This sentence is missing: Offices, schools and one theatre with 900 seats.","Ye vaakya nahi mila: Offices, schools and one theatre with 900 seats."],["js:SRC.includes('photos/workspace.jpg')","Use the photo photos/workspace.jpg","Photo photos/workspace.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Same team\\") && has(\\"You will know their names.\\")","Missing: the point \\"Same team\\" as a heading with its text.","Nahi mila: point \\"Same team\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Fair pay\\") && has(\\"Printed on our invoice.\\")","Missing: the point \\"Fair pay\\" as a heading with its text.","Nahi mila: point \\"Fair pay\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No smell\\") && has(\\"You notice it by the light.\\")","Missing: the point \\"No smell\\" as a heading with its text.","Nahi mila: point \\"No smell\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"900\\") && has(\\"seats in one night\\")","Missing under In numbers: 900, seats in one night","In numbers mein nahi mila: 900, seats in one night"],["js:has(\\"46\\") && has(\\"people\\")","Missing under In numbers: 46, people","In numbers mein nahi mila: 46, people"],["js:has(\\"0\\") && has(\\"perfume\\")","Missing under In numbers: 0, perfume","In numbers mein nahi mila: 0, perfume"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@dusttoshine.example')","The footer needs a mail link to hello@dusttoshine.example","Footer mein hello@dusttoshine.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dust to Shine</title>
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
    .feat article { border-top: 2px solid #ff5d9e; padding-top: 18px; }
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
    <strong>Dust to Shine</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <img class="photo" src="photos/workspace.jpg" alt="Laptop and chair at a wooden desk">
    <div class="box">
      <h1>We clean while you sleep</h1>
      <p>Offices, schools and one theatre with 900 seats.</p>
      <a class="btn" href="#more">Ask for a price</a>
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Same team</h2>
      <p>You will know their names.</p>
    </article>
    <article>
      <h2>Fair pay</h2>
      <p>Printed on our invoice.</p>
    </article>
    <article>
      <h2>No smell</h2>
      <p>You notice it by the light.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>900</dt><dd>seats in one night</dd></div>
      <div><dt>46</dt><dd>people</dd></div>
      <div><dt>0</dt><dd>perfume</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Dust to Shine</p>
    <a href="mailto:hello@dusttoshine.example">hello@dusttoshine.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Move It Gently', hi: 'Move It Gently' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Move It Gently** (a service for others). Look: black borders, hard shadows. Main colour \`#ff5b2e\` on \`#fff6d6\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Move It Gently\`. A \`nav\` with the name and three links.
- \`h1\`: \`Moving house without tears\`, below it \`We pack like we would for our own grandmother.\` and the button \`Count your boxes\`.
- Photo: \`photos/sacks.jpg\`.
- Three points, each with a heading:
  - **Books first**: They are the heavy truth.
  - **Plants ride in front**: With a belt.
  - **Beds stand by eight**: You sleep in them tonight.
- The way in three steps under the heading \`How it goes\`:
  - **We count your things by video**
  - **Boxes come a week before**
  - **One long day, then tea**
- A \`footer\` with the mail address \`hello@moveitgently.example\`.`, hi: `**Move It Gently** (doosron ke liye service). Look: kaale border, sakht shadow. Mukhya rang \`#ff5b2e\`, zameen \`#fff6d6\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Move It Gently\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Moving house without tears\`, neeche \`We pack like we would for our own grandmother.\` aur button \`Count your boxes\`.
- Photo: \`photos/sacks.jpg\`.
- Teen points, har ek heading ke saath:
  - **Books first**: They are the heavy truth.
  - **Plants ride in front**: With a belt.
  - **Beds stand by eight**: You sleep in them tonight.
- Heading \`How it goes\` ke neeche teen kadam:
  - **We count your things by video**
  - **Boxes come a week before**
  - **One long day, then tea**
- \`footer\` mein mail address \`hello@moveitgently.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Moving house without tears",["js:document.title.includes(\\"Move It Gently\\")","The title of the page should be Move It Gently","Page ka title Move It Gently ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Count your boxes\\")","The button Count your boxes is missing.","Button Count your boxes nahi mila."],["js:has(\\"We pack like we would for our own grandmother.\\")","This sentence is missing: We pack like we would for our own grandmother.","Ye vaakya nahi mila: We pack like we would for our own grandmother."],["js:SRC.includes('photos/sacks.jpg')","Use the photo photos/sacks.jpg","Photo photos/sacks.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Books first\\") && has(\\"They are the heavy truth.\\")","Missing: the point \\"Books first\\" as a heading with its text.","Nahi mila: point \\"Books first\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Plants ride in front\\") && has(\\"With a belt.\\")","Missing: the point \\"Plants ride in front\\" as a heading with its text.","Nahi mila: point \\"Plants ride in front\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Beds stand by eight\\") && has(\\"You sleep in them tonight.\\")","Missing: the point \\"Beds stand by eight\\" as a heading with its text.","Nahi mila: point \\"Beds stand by eight\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"We count your things by video\\")","Missing under How it goes: We count your things by video","How it goes mein nahi mila: We count your things by video"],["js:has(\\"Boxes come a week before\\")","Missing under How it goes: Boxes come a week before","How it goes mein nahi mila: Boxes come a week before"],["js:has(\\"One long day, then tea\\")","Missing under How it goes: One long day, then tea","How it goes mein nahi mila: One long day, then tea"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@moveitgently.example')","The footer needs a mail link to hello@moveitgently.example","Footer mein hello@moveitgently.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5b2e')","Use the main colour #ff5b2e","Mukhya rang #ff5b2e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Move It Gently</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff6d6; color: #111111; font: 18px/1.6 "Arial Black", Impact, sans-serif; }
    h1, h2, h3 { font-weight: 900; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #ff5b2e; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 0; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #ff5b2e; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #ff5b2e; color: #ffffff; }
    footer { padding: 40px 20px; text-align: center; background: #ffffff; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box, .btn, .photo { border: 3px solid #111111; box-shadow: 7px 7px 0 #111111; }
    p, li, td { font-family: Arial, sans-serif; }
  </style>
</head>
<body>
  <nav>
    <strong>Move It Gently</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Moving house without tears</h1>
      <p>We pack like we would for our own grandmother.</p>
      <a class="btn" href="#more">Count your boxes</a>
    </div>
    <img class="photo" src="photos/sacks.jpg" alt="Sacks of green coffee">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Books first</h2>
      <p>They are the heavy truth.</p>
    </article>
    <article>
      <h2>Plants ride in front</h2>
      <p>With a belt.</p>
    </article>
    <article>
      <h2>Beds stand by eight</h2>
      <p>You sleep in them tonight.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>We count your things by video</li>
      <li>Boxes come a week before</li>
      <li>One long day, then tea</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Move It Gently</p>
    <a href="mailto:hello@moveitgently.example">hello@moveitgently.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Mango Insurance Desk', hi: 'Mango Insurance Desk' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Mango Insurance Desk** (a service for others). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: a wide photo, and a card with the text that overlaps it.

- Title of the page: \`Mango Insurance Desk\`. A \`nav\` with the name and three links.
- \`h1\`: \`Someone reads the small print for you\`, below it \`We sit on your side of the table.\` and the button \`Bring your papers\`.
- Photo: \`photos/paper.jpg\`.
- Three points, each with a heading:
  - **We read all pages**: Also the grey ones.
  - **We ask rude questions**: So you do not have to.
  - **We tell you no**: When you do not need it.
- Questions that unfold under the heading \`Good to know\`:
  - **Who pays you?** You do, by the hour.
  - **Do you sell policies?** No.
  - **What do I bring?** Everything in the drawer.
- A \`footer\` with the mail address \`hello@mangoinsurancedesk.example\`.`, hi: `**Mango Insurance Desk** (doosron ke liye service). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: chaudi photo, aur text ka card jo uspar chadha hai.

- Page ka title: \`Mango Insurance Desk\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Someone reads the small print for you\`, neeche \`We sit on your side of the table.\` aur button \`Bring your papers\`.
- Photo: \`photos/paper.jpg\`.
- Teen points, har ek heading ke saath:
  - **We read all pages**: Also the grey ones.
  - **We ask rude questions**: So you do not have to.
  - **We tell you no**: When you do not need it.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Who pays you?** You do, by the hour.
  - **Do you sell policies?** No.
  - **What do I bring?** Everything in the drawer.
- \`footer\` mein mail address \`hello@mangoinsurancedesk.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Someone reads the small print for you",["js:document.title.includes(\\"Mango Insurance Desk\\")","The title of the page should be Mango Insurance Desk","Page ka title Mango Insurance Desk ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Bring your papers\\")","The button Bring your papers is missing.","Button Bring your papers nahi mila."],["js:has(\\"We sit on your side of the table.\\")","This sentence is missing: We sit on your side of the table.","Ye vaakya nahi mila: We sit on your side of the table."],["js:SRC.includes('photos/paper.jpg')","Use the photo photos/paper.jpg","Photo photos/paper.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"We read all pages\\") && has(\\"Also the grey ones.\\")","Missing: the point \\"We read all pages\\" as a heading with its text.","Nahi mila: point \\"We read all pages\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"We ask rude questions\\") && has(\\"So you do not have to.\\")","Missing: the point \\"We ask rude questions\\" as a heading with its text.","Nahi mila: point \\"We ask rude questions\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"We tell you no\\") && has(\\"When you do not need it.\\")","Missing: the point \\"We tell you no\\" as a heading with its text.","Nahi mila: point \\"We tell you no\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Who pays you?\\") && has(\\"You do, by the hour.\\")","Missing under Good to know: Who pays you?, You do, by the hour.","Good to know mein nahi mila: Who pays you?, You do, by the hour."],["js:has(\\"Do you sell policies?\\") && has(\\"No.\\")","Missing under Good to know: Do you sell policies?, No.","Good to know mein nahi mila: Do you sell policies?, No."],["js:has(\\"What do I bring?\\") && has(\\"Everything in the drawer.\\")","Missing under Good to know: What do I bring?, Everything in the drawer.","Good to know mein nahi mila: What do I bring?, Everything in the drawer."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@mangoinsurancedesk.example')","The footer needs a mail link to hello@mangoinsurancedesk.example","Footer mein hello@mangoinsurancedesk.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mango Insurance Desk</title>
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
    details { border-bottom: 1px solid #f0562f; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #ffdfc2; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#ffe3c4, #fff4e8 60%, #ffd0c0); }
  </style>
</head>
<body>
  <nav>
    <strong>Mango Insurance Desk</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <img class="photo" src="photos/paper.jpg" alt="Coloured envelopes on blue">
    <div class="box">
      <h1>Someone reads the small print for you</h1>
      <p>We sit on your side of the table.</p>
      <a class="btn" href="#more">Bring your papers</a>
    </div>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>We read all pages</h2>
      <p>Also the grey ones.</p>
    </article>
    <article class="box">
      <h2>We ask rude questions</h2>
      <p>So you do not have to.</p>
    </article>
    <article class="box">
      <h2>We tell you no</h2>
      <p>When you do not need it.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Who pays you?</summary><p>You do, by the hour.</p></details>
    <details name="faq"><summary>Do you sell policies?</summary><p>No.</p></details>
    <details name="faq"><summary>What do I bring?</summary><p>Everything in the drawer.</p></details>
  </section>
  <footer id="contact">
    <p>Mango Insurance Desk</p>
    <a href="mailto:hello@mangoinsurancedesk.example">hello@mangoinsurancedesk.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Late Letter Tax', hi: 'Late Letter Tax' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Late Letter Tax** (a service for others). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Late Letter Tax\`. A \`nav\` with the name and three links.
- \`h1\`: \`Tax, done before you worry\`, below it \`A calm office for people with a box full of receipts.\` and the button \`Bring the box\`.
- Photo: \`photos/telephone.jpg\`.
- Three points, each with a heading:
  - **Bring the box**: We sort it.
  - **One date**: You sign, that is all.
  - **Phone calls returned**: The same day.
- The opening hours under the heading \`When we are open\`:
  - **Monday to Friday**: 10 to 18
  - **March**: 9 to 21
  - **Box drop**: any time
- A \`footer\` with the mail address \`hello@latelettertax.example\`.`, hi: `**Late Letter Tax** (doosron ke liye service). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Late Letter Tax\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Tax, done before you worry\`, neeche \`A calm office for people with a box full of receipts.\` aur button \`Bring the box\`.
- Photo: \`photos/telephone.jpg\`.
- Teen points, har ek heading ke saath:
  - **Bring the box**: We sort it.
  - **One date**: You sign, that is all.
  - **Phone calls returned**: The same day.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Monday to Friday**: 10 to 18
  - **March**: 9 to 21
  - **Box drop**: any time
- \`footer\` mein mail address \`hello@latelettertax.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Tax, done before you worry",["js:document.title.includes(\\"Late Letter Tax\\")","The title of the page should be Late Letter Tax","Page ka title Late Letter Tax ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Bring the box\\")","The button Bring the box is missing.","Button Bring the box nahi mila."],["js:has(\\"A calm office for people with a box full of receipts.\\")","This sentence is missing: A calm office for people with a box full of receipts.","Ye vaakya nahi mila: A calm office for people with a box full of receipts."],["js:SRC.includes('photos/telephone.jpg')","Use the photo photos/telephone.jpg","Photo photos/telephone.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Bring the box\\") && has(\\"We sort it.\\")","Missing: the point \\"Bring the box\\" as a heading with its text.","Nahi mila: point \\"Bring the box\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One date\\") && has(\\"You sign, that is all.\\")","Missing: the point \\"One date\\" as a heading with its text.","Nahi mila: point \\"One date\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Phone calls returned\\") && has(\\"The same day.\\")","Missing: the point \\"Phone calls returned\\" as a heading with its text.","Nahi mila: point \\"Phone calls returned\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Monday to Friday\\") && has(\\"10 to 18\\")","Missing under When we are open: Monday to Friday, 10 to 18","When we are open mein nahi mila: Monday to Friday, 10 to 18"],["js:has(\\"March\\") && has(\\"9 to 21\\")","Missing under When we are open: March, 9 to 21","When we are open mein nahi mila: March, 9 to 21"],["js:has(\\"Box drop\\") && has(\\"any time\\")","Missing under When we are open: Box drop, any time","When we are open mein nahi mila: Box drop, any time"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@latelettertax.example')","The footer needs a mail link to hello@latelettertax.example","Footer mein hello@latelettertax.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Late Letter Tax</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f7f0e4; color: #2b211a; font: 18px/1.6 Georgia, "Times New Roman", serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 4px; background: #b4532a; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/telephone.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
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
    <strong>Late Letter Tax</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Tax, done before you worry</h1>
    <p>A calm office for people with a box full of receipts.</p>
    <a class="btn" href="#more">Bring the box</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Bring the box</h2>
      <p>We sort it.</p>
    </article>
    <article>
      <h2>One date</h2>
      <p>You sign, that is all.</p>
    </article>
    <article>
      <h2>Phone calls returned</h2>
      <p>The same day.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Monday to Friday</dt><dd>10 to 18</dd></div>
      <div><dt>March</dt><dd>9 to 21</dd></div>
      <div><dt>Box drop</dt><dd>any time</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Late Letter Tax</p>
    <a href="mailto:hello@latelettertax.example">hello@latelettertax.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Bridge Interpreters', hi: 'Bridge Interpreters' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Bridge Interpreters** (a service for others). Look: light, airy, sea blue. Main colour \`#0f8fb5\` on \`#f3f9fb\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Bridge Interpreters\`. A \`nav\` with the name and three links.
- \`h1\`: \`Said here, understood there\`, below it \`Twenty-two languages, in the room or on the phone.\` and the button \`Which language\`.
- Photo: \`photos/telephone.jpg\` and \`photos/city.jpg\`.
- Three points, each with a heading:
  - **In the room**: Next to you, half a step behind.
  - **In ten minutes**: By phone, day and night.
  - **Nothing leaves the room**: Signed.
- Three big numbers under the heading \`In numbers\`:
  - **22**: languages
  - **10**: minutes
  - **1998**: since
- A \`footer\` with the mail address \`hello@bridgeinterpreters.example\`.`, hi: `**Bridge Interpreters** (doosron ke liye service). Look: halka, hawadar, samundari neela. Mukhya rang \`#0f8fb5\`, zameen \`#f3f9fb\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Bridge Interpreters\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Said here, understood there\`, neeche \`Twenty-two languages, in the room or on the phone.\` aur button \`Which language\`.
- Photo: \`photos/telephone.jpg\` aur \`photos/city.jpg\`.
- Teen points, har ek heading ke saath:
  - **In the room**: Next to you, half a step behind.
  - **In ten minutes**: By phone, day and night.
  - **Nothing leaves the room**: Signed.
- Heading \`In numbers\` ke neeche teen bade number:
  - **22**: languages
  - **10**: minutes
  - **1998**: since
- \`footer\` mein mail address \`hello@bridgeinterpreters.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Said here, understood there",["js:document.title.includes(\\"Bridge Interpreters\\")","The title of the page should be Bridge Interpreters","Page ka title Bridge Interpreters ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Which language\\")","The button Which language is missing.","Button Which language nahi mila."],["js:has(\\"Twenty-two languages, in the room or on the phone.\\")","This sentence is missing: Twenty-two languages, in the room or on the phone.","Ye vaakya nahi mila: Twenty-two languages, in the room or on the phone."],["js:SRC.includes('photos/telephone.jpg')","Use the photo photos/telephone.jpg","Photo photos/telephone.jpg lagao"],["js:SRC.includes('photos/city.jpg')","Use the photo photos/city.jpg","Photo photos/city.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"In the room\\") && has(\\"Next to you, half a step behind.\\")","Missing: the point \\"In the room\\" as a heading with its text.","Nahi mila: point \\"In the room\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"In ten minutes\\") && has(\\"By phone, day and night.\\")","Missing: the point \\"In ten minutes\\" as a heading with its text.","Nahi mila: point \\"In ten minutes\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Nothing leaves the room\\") && has(\\"Signed.\\")","Missing: the point \\"Nothing leaves the room\\" as a heading with its text.","Nahi mila: point \\"Nothing leaves the room\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"22\\") && has(\\"languages\\")","Missing under In numbers: 22, languages","In numbers mein nahi mila: 22, languages"],["js:has(\\"10\\") && has(\\"minutes\\")","Missing under In numbers: 10, minutes","In numbers mein nahi mila: 10, minutes"],["js:has(\\"1998\\") && has(\\"since\\")","Missing under In numbers: 1998, since","In numbers mein nahi mila: 1998, since"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@bridgeinterpreters.example')","The footer needs a mail link to hello@bridgeinterpreters.example","Footer mein hello@bridgeinterpreters.example ka mail link ho"],["js:SRC.toLowerCase().includes('#0f8fb5')","Use the main colour #0f8fb5","Mukhya rang #0f8fb5 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bridge Interpreters</title>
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
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #0f8fb5; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #0f8fb5; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #dcedf3; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Bridge Interpreters</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Said here, understood there</h1>
      <p>Twenty-two languages, in the room or on the phone.</p>
      <a class="btn" href="#more">Which language</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/telephone.jpg" alt="Black telephone">
      <img class="photo" src="photos/city.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>In the room</h2>
      <p>Next to you, half a step behind.</p>
    </article>
    <article>
      <h2>In ten minutes</h2>
      <p>By phone, day and night.</p>
    </article>
    <article>
      <h2>Nothing leaves the room</h2>
      <p>Signed.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>22</dt><dd>languages</dd></div>
      <div><dt>10</dt><dd>minutes</dd></div>
      <div><dt>1998</dt><dd>since</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Bridge Interpreters</p>
    <a href="mailto:hello@bridgeinterpreters.example">hello@bridgeinterpreters.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Red Bike Couriers', hi: 'Red Bike Couriers' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Red Bike Couriers** (a service for others). Look: black borders, hard shadows. Main colour \`#ff5b2e\` on \`#fff6d6\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Red Bike Couriers\`. A \`nav\` with the name and three links.
- \`h1\`: \`Across town before your tea is cold\`, below it \`Letters, keys and cakes, on two wheels.\` and the button \`Send something\`.
- Photo: \`photos/city.jpg\` and \`photos/paper.jpg\`.
- Three points, each with a heading:
  - **Fourteen minutes**: The middle of all our trips.
  - **No fuel**: Only parathas.
  - **Cakes too**: With a special box and a slow rider.
- A price list under the heading \`What it costs\`:
  - **Letter**: ₹40
  - **Small box**: ₹70
  - **Cake**: ₹120
- A \`footer\` with the mail address \`hello@redbikecouriers.example\`.`, hi: `**Red Bike Couriers** (doosron ke liye service). Look: kaale border, sakht shadow. Mukhya rang \`#ff5b2e\`, zameen \`#fff6d6\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Red Bike Couriers\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Across town before your tea is cold\`, neeche \`Letters, keys and cakes, on two wheels.\` aur button \`Send something\`.
- Photo: \`photos/city.jpg\` aur \`photos/paper.jpg\`.
- Teen points, har ek heading ke saath:
  - **Fourteen minutes**: The middle of all our trips.
  - **No fuel**: Only parathas.
  - **Cakes too**: With a special box and a slow rider.
- Heading \`What it costs\` ke neeche price list:
  - **Letter**: ₹40
  - **Small box**: ₹70
  - **Cake**: ₹120
- \`footer\` mein mail address \`hello@redbikecouriers.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Across town before your tea is cold",["js:document.title.includes(\\"Red Bike Couriers\\")","The title of the page should be Red Bike Couriers","Page ka title Red Bike Couriers ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Send something\\")","The button Send something is missing.","Button Send something nahi mila."],["js:has(\\"Letters, keys and cakes, on two wheels.\\")","This sentence is missing: Letters, keys and cakes, on two wheels.","Ye vaakya nahi mila: Letters, keys and cakes, on two wheels."],["js:SRC.includes('photos/city.jpg')","Use the photo photos/city.jpg","Photo photos/city.jpg lagao"],["js:SRC.includes('photos/paper.jpg')","Use the photo photos/paper.jpg","Photo photos/paper.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Fourteen minutes\\") && has(\\"The middle of all our trips.\\")","Missing: the point \\"Fourteen minutes\\" as a heading with its text.","Nahi mila: point \\"Fourteen minutes\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No fuel\\") && has(\\"Only parathas.\\")","Missing: the point \\"No fuel\\" as a heading with its text.","Nahi mila: point \\"No fuel\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Cakes too\\") && has(\\"With a special box and a slow rider.\\")","Missing: the point \\"Cakes too\\" as a heading with its text.","Nahi mila: point \\"Cakes too\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Letter\\") && has(\\"₹40\\")","Missing under What it costs: Letter, ₹40","What it costs mein nahi mila: Letter, ₹40"],["js:has(\\"Small box\\") && has(\\"₹70\\")","Missing under What it costs: Small box, ₹70","What it costs mein nahi mila: Small box, ₹70"],["js:has(\\"Cake\\") && has(\\"₹120\\")","Missing under What it costs: Cake, ₹120","What it costs mein nahi mila: Cake, ₹120"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@redbikecouriers.example')","The footer needs a mail link to hello@redbikecouriers.example","Footer mein hello@redbikecouriers.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5b2e')","Use the main colour #ff5b2e","Mukhya rang #ff5b2e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Red Bike Couriers</title>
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
    <strong>Red Bike Couriers</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Across town before your tea is cold</h1>
      <p>Letters, keys and cakes, on two wheels.</p>
      <a class="btn" href="#more">Send something</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/city.jpg" alt="City from above">
      <img class="photo" src="photos/paper.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Fourteen minutes</h2>
      <p>The middle of all our trips.</p>
    </article>
    <article>
      <h2>No fuel</h2>
      <p>Only parathas.</p>
    </article>
    <article>
      <h2>Cakes too</h2>
      <p>With a special box and a slow rider.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Letter</td><td>₹40</td></tr>
      <tr><td>Small box</td><td>₹70</td></tr>
      <tr><td>Cake</td><td>₹120</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Red Bike Couriers</p>
    <a href="mailto:hello@redbikecouriers.example">hello@redbikecouriers.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Clear Water Service', hi: 'Clear Water Service' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Clear Water Service** (a service for others). Look: light, airy, sea blue. Main colour \`#0f8fb5\` on \`#f3f9fb\`. First screen: a wide photo, and a card with the text that overlaps it.

- Title of the page: \`Clear Water Service\`. A \`nav\` with the name and three links.
- \`h1\`: \`Tanks clean enough to swim in\`, below it \`We wash what nobody looks at.\` and the button \`Book a wash\`.
- Photo: \`photos/sea.jpg\`.
- Three points, each with a heading:
  - **Two hours**: And water is back.
  - **Photos**: Before and after, always.
  - **No harsh stuff**: Steam and brushes.
- The way in three steps under the heading \`How it goes\`:
  - **Tell us the size**
  - **We come before breakfast**
  - **You get two photos**
- A \`footer\` with the mail address \`hello@clearwaterservice.example\`.`, hi: `**Clear Water Service** (doosron ke liye service). Look: halka, hawadar, samundari neela. Mukhya rang \`#0f8fb5\`, zameen \`#f3f9fb\`. Pehli screen: chaudi photo, aur text ka card jo uspar chadha hai.

- Page ka title: \`Clear Water Service\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Tanks clean enough to swim in\`, neeche \`We wash what nobody looks at.\` aur button \`Book a wash\`.
- Photo: \`photos/sea.jpg\`.
- Teen points, har ek heading ke saath:
  - **Two hours**: And water is back.
  - **Photos**: Before and after, always.
  - **No harsh stuff**: Steam and brushes.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Tell us the size**
  - **We come before breakfast**
  - **You get two photos**
- \`footer\` mein mail address \`hello@clearwaterservice.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Tanks clean enough to swim in",["js:document.title.includes(\\"Clear Water Service\\")","The title of the page should be Clear Water Service","Page ka title Clear Water Service ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Book a wash\\")","The button Book a wash is missing.","Button Book a wash nahi mila."],["js:has(\\"We wash what nobody looks at.\\")","This sentence is missing: We wash what nobody looks at.","Ye vaakya nahi mila: We wash what nobody looks at."],["js:SRC.includes('photos/sea.jpg')","Use the photo photos/sea.jpg","Photo photos/sea.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two hours\\") && has(\\"And water is back.\\")","Missing: the point \\"Two hours\\" as a heading with its text.","Nahi mila: point \\"Two hours\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Photos\\") && has(\\"Before and after, always.\\")","Missing: the point \\"Photos\\" as a heading with its text.","Nahi mila: point \\"Photos\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No harsh stuff\\") && has(\\"Steam and brushes.\\")","Missing: the point \\"No harsh stuff\\" as a heading with its text.","Nahi mila: point \\"No harsh stuff\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Tell us the size\\")","Missing under How it goes: Tell us the size","How it goes mein nahi mila: Tell us the size"],["js:has(\\"We come before breakfast\\")","Missing under How it goes: We come before breakfast","How it goes mein nahi mila: We come before breakfast"],["js:has(\\"You get two photos\\")","Missing under How it goes: You get two photos","How it goes mein nahi mila: You get two photos"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@clearwaterservice.example')","The footer needs a mail link to hello@clearwaterservice.example","Footer mein hello@clearwaterservice.example ka mail link ho"],["js:SRC.toLowerCase().includes('#0f8fb5')","Use the main colour #0f8fb5","Mukhya rang #0f8fb5 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Clear Water Service</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f3f9fb; color: #0c3347; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 300; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #0f8fb5; color: #ffffff; text-decoration: none; }
    .hero img { display: block; width: 100%; height: 60vh; object-fit: cover; }
    .hero .box { position: relative; max-width: 760px; margin: -110px 20px 0 clamp(20px, 6vw, 90px); padding: clamp(24px, 5vw, 56px); background: #f3f9fb; }
    h1 { font-size: clamp(36px, 7vw, 76px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #0f8fb5; }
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
    <strong>Clear Water Service</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <img class="photo" src="photos/sea.jpg" alt="Calm sea">
    <div class="box">
      <h1>Tanks clean enough to swim in</h1>
      <p>We wash what nobody looks at.</p>
      <a class="btn" href="#more">Book a wash</a>
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Two hours</h2>
      <p>And water is back.</p>
    </article>
    <article>
      <h2>Photos</h2>
      <p>Before and after, always.</p>
    </article>
    <article>
      <h2>No harsh stuff</h2>
      <p>Steam and brushes.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Tell us the size</li>
      <li>We come before breakfast</li>
      <li>You get two photos</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Clear Water Service</p>
    <a href="mailto:hello@clearwaterservice.example">hello@clearwaterservice.example</a>
  </footer>
</body>
</html>` } },
  ],
};
