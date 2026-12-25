export default {
  id: 'lib-health-2',
  title: { en: 'Websites: Health and body 2', hi: 'Websites: Sehat 2' },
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
    { h: { en: 'Knee and Back', hi: 'Knee and Back' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Knee and Back** (health and body). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Knee and Back\`. A \`nav\` with the name and three links.
- \`h1\`: \`Move without thinking about it\`, below it \`Exercises that fit between tea and work.\` and the button \`Show me one\`.
- Photo: \`photos/pencils.jpg\`.
- Three points, each with a heading:
  - **Seven minutes**: Every day, that is the secret.
  - **A plan on paper**: With drawings, not words.
  - **We call you**: On day three, when it is boring.
- The way in three steps under the heading \`How it goes\`:
  - **We look how you walk**
  - **You get three exercises**
  - **We meet again after two weeks**
- A \`footer\` with the mail address \`hello@kneeandback.example\`.`, hi: `**Knee and Back** (sehat). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Knee and Back\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Move without thinking about it\`, neeche \`Exercises that fit between tea and work.\` aur button \`Show me one\`.
- Photo: \`photos/pencils.jpg\`.
- Teen points, har ek heading ke saath:
  - **Seven minutes**: Every day, that is the secret.
  - **A plan on paper**: With drawings, not words.
  - **We call you**: On day three, when it is boring.
- Heading \`How it goes\` ke neeche teen kadam:
  - **We look how you walk**
  - **You get three exercises**
  - **We meet again after two weeks**
- \`footer\` mein mail address \`hello@kneeandback.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Move without thinking about it",["js:document.title.includes(\\"Knee and Back\\")","The title of the page should be Knee and Back","Page ka title Knee and Back ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Show me one\\")","The button Show me one is missing.","Button Show me one nahi mila."],["js:has(\\"Exercises that fit between tea and work.\\")","This sentence is missing: Exercises that fit between tea and work.","Ye vaakya nahi mila: Exercises that fit between tea and work."],["js:SRC.includes('photos/pencils.jpg')","Use the photo photos/pencils.jpg","Photo photos/pencils.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Seven minutes\\") && has(\\"Every day, that is the secret.\\")","Missing: the point \\"Seven minutes\\" as a heading with its text.","Nahi mila: point \\"Seven minutes\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"A plan on paper\\") && has(\\"With drawings, not words.\\")","Missing: the point \\"A plan on paper\\" as a heading with its text.","Nahi mila: point \\"A plan on paper\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"We call you\\") && has(\\"On day three, when it is boring.\\")","Missing: the point \\"We call you\\" as a heading with its text.","Nahi mila: point \\"We call you\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"We look how you walk\\")","Missing under How it goes: We look how you walk","How it goes mein nahi mila: We look how you walk"],["js:has(\\"You get three exercises\\")","Missing under How it goes: You get three exercises","How it goes mein nahi mila: You get three exercises"],["js:has(\\"We meet again after two weeks\\")","Missing under How it goes: We meet again after two weeks","How it goes mein nahi mila: We meet again after two weeks"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@kneeandback.example')","The footer needs a mail link to hello@kneeandback.example","Footer mein hello@kneeandback.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Knee and Back</title>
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
    <strong>Knee and Back</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Move without thinking about it</h1>
      <p>Exercises that fit between tea and work.</p>
      <a class="btn" href="#more">Show me one</a>
    </div>
    <img class="photo" src="photos/pencils.jpg" alt="Grey pencils on yellow">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Seven minutes</h2>
      <p>Every day, that is the secret.</p>
    </article>
    <article class="box">
      <h2>A plan on paper</h2>
      <p>With drawings, not words.</p>
    </article>
    <article class="box">
      <h2>We call you</h2>
      <p>On day three, when it is boring.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>We look how you walk</li>
      <li>You get three exercises</li>
      <li>We meet again after two weeks</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Knee and Back</p>
    <a href="mailto:hello@kneeandback.example">hello@kneeandback.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Baby Steps Clinic', hi: 'Baby Steps Clinic' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Baby Steps Clinic** (health and body). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: a wide photo, and a card with the text that overlaps it.

- Title of the page: \`Baby Steps Clinic\`. A \`nav\` with the name and three links.
- \`h1\`: \`For the first thousand days\`, below it \`Midwives, a doctor and a big red sofa.\` and the button \`Meet the team\`.
- Photo: \`photos/serum.jpg\`.
- Three points, each with a heading:
  - **Same face**: One midwife from start to end.
  - **Night line**: Somebody who is really awake.
  - **Fathers too**: There is a class for them.
- Three big numbers under the heading \`In numbers\`:
  - **1000**: days together
  - **24**: hours a day
  - **1**: red sofa
- A \`footer\` with the mail address \`hello@babystepsclinic.example\`.`, hi: `**Baby Steps Clinic** (sehat). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: chaudi photo, aur text ka card jo uspar chadha hai.

- Page ka title: \`Baby Steps Clinic\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`For the first thousand days\`, neeche \`Midwives, a doctor and a big red sofa.\` aur button \`Meet the team\`.
- Photo: \`photos/serum.jpg\`.
- Teen points, har ek heading ke saath:
  - **Same face**: One midwife from start to end.
  - **Night line**: Somebody who is really awake.
  - **Fathers too**: There is a class for them.
- Heading \`In numbers\` ke neeche teen bade number:
  - **1000**: days together
  - **24**: hours a day
  - **1**: red sofa
- \`footer\` mein mail address \`hello@babystepsclinic.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=For the first thousand days",["js:document.title.includes(\\"Baby Steps Clinic\\")","The title of the page should be Baby Steps Clinic","Page ka title Baby Steps Clinic ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Meet the team\\")","The button Meet the team is missing.","Button Meet the team nahi mila."],["js:has(\\"Midwives, a doctor and a big red sofa.\\")","This sentence is missing: Midwives, a doctor and a big red sofa.","Ye vaakya nahi mila: Midwives, a doctor and a big red sofa."],["js:SRC.includes('photos/serum.jpg')","Use the photo photos/serum.jpg","Photo photos/serum.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Same face\\") && has(\\"One midwife from start to end.\\")","Missing: the point \\"Same face\\" as a heading with its text.","Nahi mila: point \\"Same face\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Night line\\") && has(\\"Somebody who is really awake.\\")","Missing: the point \\"Night line\\" as a heading with its text.","Nahi mila: point \\"Night line\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Fathers too\\") && has(\\"There is a class for them.\\")","Missing: the point \\"Fathers too\\" as a heading with its text.","Nahi mila: point \\"Fathers too\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"1000\\") && has(\\"days together\\")","Missing under In numbers: 1000, days together","In numbers mein nahi mila: 1000, days together"],["js:has(\\"24\\") && has(\\"hours a day\\")","Missing under In numbers: 24, hours a day","In numbers mein nahi mila: 24, hours a day"],["js:has(\\"1\\") && has(\\"red sofa\\")","Missing under In numbers: 1, red sofa","In numbers mein nahi mila: 1, red sofa"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@babystepsclinic.example')","The footer needs a mail link to hello@babystepsclinic.example","Footer mein hello@babystepsclinic.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Baby Steps Clinic</title>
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
    <strong>Baby Steps Clinic</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <img class="photo" src="photos/serum.jpg" alt="Glass bottle and white jar">
    <div class="box">
      <h1>For the first thousand days</h1>
      <p>Midwives, a doctor and a big red sofa.</p>
      <a class="btn" href="#more">Meet the team</a>
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Same face</h2>
      <p>One midwife from start to end.</p>
    </article>
    <article>
      <h2>Night line</h2>
      <p>Somebody who is really awake.</p>
    </article>
    <article>
      <h2>Fathers too</h2>
      <p>There is a class for them.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>1000</dt><dd>days together</dd></div>
      <div><dt>24</dt><dd>hours a day</dd></div>
      <div><dt>1</dt><dd>red sofa</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Baby Steps Clinic</p>
    <a href="mailto:hello@babystepsclinic.example">hello@babystepsclinic.example</a>
  </footer>
</body>
</html>` } },
  ],
};
