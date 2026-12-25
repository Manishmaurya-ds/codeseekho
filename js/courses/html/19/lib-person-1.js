export default {
  id: 'lib-person-1',
  title: { en: 'Websites: Pages for one person 1', hi: 'Websites: Ek insaan ke pages 1' },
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
    { h: { en: 'Ilaria Fernandes', hi: 'Ilaria Fernandes' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Ilaria Fernandes** (the page of one person). Look: magazine in black and white. Main colour \`#141414\` on \`#fbfbf9\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Ilaria Fernandes\`. A \`nav\` with the name and three links.
- \`h1\`: \`Quiet places, honest light\`, below it \`I photograph houses after everybody has left.\` and the button \`See the houses\`.
- Photo: \`photos/room.jpg\` and \`photos/villa.jpg\`.
- Three points, each with a heading:
  - **Early morning**: The only hour I trust.
  - **No people**: But their cups.
  - **Film**: Because it makes me slow.
- Three big numbers under the heading \`In numbers\`:
  - **11**: years
  - **340**: houses
  - **1**: camera
- A \`footer\` with the mail address \`hello@ilariafernandes.example\`.`, hi: `**Ilaria Fernandes** (ek insaan ka page). Look: black and white magazine. Mukhya rang \`#141414\`, zameen \`#fbfbf9\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Ilaria Fernandes\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Quiet places, honest light\`, neeche \`I photograph houses after everybody has left.\` aur button \`See the houses\`.
- Photo: \`photos/room.jpg\` aur \`photos/villa.jpg\`.
- Teen points, har ek heading ke saath:
  - **Early morning**: The only hour I trust.
  - **No people**: But their cups.
  - **Film**: Because it makes me slow.
- Heading \`In numbers\` ke neeche teen bade number:
  - **11**: years
  - **340**: houses
  - **1**: camera
- \`footer\` mein mail address \`hello@ilariafernandes.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Quiet places, honest light",["js:document.title.includes(\\"Ilaria Fernandes\\")","The title of the page should be Ilaria Fernandes","Page ka title Ilaria Fernandes ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See the houses\\")","The button See the houses is missing.","Button See the houses nahi mila."],["js:has(\\"I photograph houses after everybody has left.\\")","This sentence is missing: I photograph houses after everybody has left.","Ye vaakya nahi mila: I photograph houses after everybody has left."],["js:SRC.includes('photos/room.jpg')","Use the photo photos/room.jpg","Photo photos/room.jpg lagao"],["js:SRC.includes('photos/villa.jpg')","Use the photo photos/villa.jpg","Photo photos/villa.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Early morning\\") && has(\\"The only hour I trust.\\")","Missing: the point \\"Early morning\\" as a heading with its text.","Nahi mila: point \\"Early morning\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No people\\") && has(\\"But their cups.\\")","Missing: the point \\"No people\\" as a heading with its text.","Nahi mila: point \\"No people\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Film\\") && has(\\"Because it makes me slow.\\")","Missing: the point \\"Film\\" as a heading with its text.","Nahi mila: point \\"Film\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"11\\") && has(\\"years\\")","Missing under In numbers: 11, years","In numbers mein nahi mila: 11, years"],["js:has(\\"340\\") && has(\\"houses\\")","Missing under In numbers: 340, houses","In numbers mein nahi mila: 340, houses"],["js:has(\\"1\\") && has(\\"camera\\")","Missing under In numbers: 1, camera","In numbers mein nahi mila: 1, camera"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@ilariafernandes.example')","The footer needs a mail link to hello@ilariafernandes.example","Footer mein hello@ilariafernandes.example ka mail link ho"],["js:SRC.toLowerCase().includes('#141414')","Use the main colour #141414","Mukhya rang #141414 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes</title>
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
    .feat article { padding: 28px; border-radius: 0; background: #ecece8; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #141414; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #ecece8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .photo { filter: grayscale(1) contrast(1.1); }
    h1, h2 { font-style: italic; }
  </style>
</head>
<body>
  <nav>
    <strong>Ilaria Fernandes</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Quiet places, honest light</h1>
      <p>I photograph houses after everybody has left.</p>
      <a class="btn" href="#more">See the houses</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/room.jpg" alt="Bright room with a wide window">
      <img class="photo" src="photos/villa.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Early morning</h2>
      <p>The only hour I trust.</p>
    </article>
    <article class="box">
      <h2>No people</h2>
      <p>But their cups.</p>
    </article>
    <article class="box">
      <h2>Film</h2>
      <p>Because it makes me slow.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>11</dt><dd>years</dd></div>
      <div><dt>340</dt><dd>houses</dd></div>
      <div><dt>1</dt><dd>camera</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Ilaria Fernandes</p>
    <a href="mailto:hello@ilariafernandes.example">hello@ilariafernandes.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Arjun Rao, developer', hi: 'Arjun Rao, developer' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Arjun Rao, developer** (the page of one person). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Arjun Rao, developer\`. A \`nav\` with the name and three links.
- \`h1\`: \`I make slow sites fast\`, below it \`Send me a page that takes nine seconds. I send it back in one.\` and the button \`Send me one\`.
- Photo: \`photos/code.jpg\`.
- Three points, each with a heading:
  - **Measure first**: Numbers before opinions.
  - **Small changes**: You see every one.
  - **I explain**: So you will not need me again.
- A price list under the heading \`What it costs\`:
  - **Look and list**: ₹4,000
  - **One page**: ₹9,000
  - **Whole site**: ₹35,000
- A \`footer\` with the mail address \`hello@arjunraodeveloper.example\`.`, hi: `**Arjun Rao, developer** (ek insaan ka page). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Arjun Rao, developer\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`I make slow sites fast\`, neeche \`Send me a page that takes nine seconds. I send it back in one.\` aur button \`Send me one\`.
- Photo: \`photos/code.jpg\`.
- Teen points, har ek heading ke saath:
  - **Measure first**: Numbers before opinions.
  - **Small changes**: You see every one.
  - **I explain**: So you will not need me again.
- Heading \`What it costs\` ke neeche price list:
  - **Look and list**: ₹4,000
  - **One page**: ₹9,000
  - **Whole site**: ₹35,000
- \`footer\` mein mail address \`hello@arjunraodeveloper.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=I make slow sites fast",["js:document.title.includes(\\"Arjun Rao, developer\\")","The title of the page should be Arjun Rao, developer","Page ka title Arjun Rao, developer ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Send me one\\")","The button Send me one is missing.","Button Send me one nahi mila."],["js:has(\\"Send me a page that takes nine seconds. I send it back in one.\\")","This sentence is missing: Send me a page that takes nine seconds. I send it back in one.","Ye vaakya nahi mila: Send me a page that takes nine seconds. I send it back in one."],["js:SRC.includes('photos/code.jpg')","Use the photo photos/code.jpg","Photo photos/code.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Measure first\\") && has(\\"Numbers before opinions.\\")","Missing: the point \\"Measure first\\" as a heading with its text.","Nahi mila: point \\"Measure first\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Small changes\\") && has(\\"You see every one.\\")","Missing: the point \\"Small changes\\" as a heading with its text.","Nahi mila: point \\"Small changes\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"I explain\\") && has(\\"So you will not need me again.\\")","Missing: the point \\"I explain\\" as a heading with its text.","Nahi mila: point \\"I explain\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Look and list\\") && has(\\"₹4,000\\")","Missing under What it costs: Look and list, ₹4,000","What it costs mein nahi mila: Look and list, ₹4,000"],["js:has(\\"One page\\") && has(\\"₹9,000\\")","Missing under What it costs: One page, ₹9,000","What it costs mein nahi mila: One page, ₹9,000"],["js:has(\\"Whole site\\") && has(\\"₹35,000\\")","Missing under What it costs: Whole site, ₹35,000","What it costs mein nahi mila: Whole site, ₹35,000"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@arjunraodeveloper.example')","The footer needs a mail link to hello@arjunraodeveloper.example","Footer mein hello@arjunraodeveloper.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Arjun Rao, developer</title>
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
    .feat article { border-top: 2px solid #39d0ff; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #39d0ff; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #0e1c30; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#0e1c30 1px, transparent 1px) 0 0 / 100% 48px, linear-gradient(90deg, #0e1c30 1px, #07111f 1px) 0 0 / 48px 100%; }
    .box { border: 1px solid #1d3354; }
  </style>
</head>
<body>
  <nav>
    <strong>Arjun Rao, developer</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>I make slow sites fast</h1>
    <div class="under">
      <p>Send me a page that takes nine seconds. I send it back in one.</p>
      <a class="btn" href="#more">Send me one</a>
    </div>
    <img class="photo" src="photos/code.jpg" alt="Code on a screen">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Measure first</h2>
      <p>Numbers before opinions.</p>
    </article>
    <article>
      <h2>Small changes</h2>
      <p>You see every one.</p>
    </article>
    <article>
      <h2>I explain</h2>
      <p>So you will not need me again.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Look and list</td><td>₹4,000</td></tr>
      <tr><td>One page</td><td>₹9,000</td></tr>
      <tr><td>Whole site</td><td>₹35,000</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Arjun Rao, developer</p>
    <a href="mailto:hello@arjunraodeveloper.example">hello@arjunraodeveloper.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Chef Zubin', hi: 'Chef Zubin' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Chef Zubin** (the page of one person). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Chef Zubin\`. A \`nav\` with the name and three links.
- \`h1\`: \`I cook in your kitchen\`, below it \`You open the door. I bring everything else, and leave it clean.\` and the button \`Ask for a date\`.
- Photo: \`photos/cookbook.jpg\`.
- Three points, each with a heading:
  - **Your pans**: They are better than you think.
  - **Six to twelve guests**: More is a canteen.
  - **Clean**: Including the oven.
- A price list under the heading \`What it costs\`:
  - **Three plates**: ₹1,800
  - **Five plates**: ₹2,600
  - **Cooking lesson**: ₹3,500
- A \`footer\` with the mail address \`hello@chefzubin.example\`.`, hi: `**Chef Zubin** (ek insaan ka page). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Chef Zubin\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`I cook in your kitchen\`, neeche \`You open the door. I bring everything else, and leave it clean.\` aur button \`Ask for a date\`.
- Photo: \`photos/cookbook.jpg\`.
- Teen points, har ek heading ke saath:
  - **Your pans**: They are better than you think.
  - **Six to twelve guests**: More is a canteen.
  - **Clean**: Including the oven.
- Heading \`What it costs\` ke neeche price list:
  - **Three plates**: ₹1,800
  - **Five plates**: ₹2,600
  - **Cooking lesson**: ₹3,500
- \`footer\` mein mail address \`hello@chefzubin.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=I cook in your kitchen",["js:document.title.includes(\\"Chef Zubin\\")","The title of the page should be Chef Zubin","Page ka title Chef Zubin ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Ask for a date\\")","The button Ask for a date is missing.","Button Ask for a date nahi mila."],["js:has(\\"You open the door. I bring everything else, and leave it clean.\\")","This sentence is missing: You open the door. I bring everything else, and leave it clean.","Ye vaakya nahi mila: You open the door. I bring everything else, and leave it clean."],["js:SRC.includes('photos/cookbook.jpg')","Use the photo photos/cookbook.jpg","Photo photos/cookbook.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Your pans\\") && has(\\"They are better than you think.\\")","Missing: the point \\"Your pans\\" as a heading with its text.","Nahi mila: point \\"Your pans\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Six to twelve guests\\") && has(\\"More is a canteen.\\")","Missing: the point \\"Six to twelve guests\\" as a heading with its text.","Nahi mila: point \\"Six to twelve guests\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Clean\\") && has(\\"Including the oven.\\")","Missing: the point \\"Clean\\" as a heading with its text.","Nahi mila: point \\"Clean\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Three plates\\") && has(\\"₹1,800\\")","Missing under What it costs: Three plates, ₹1,800","What it costs mein nahi mila: Three plates, ₹1,800"],["js:has(\\"Five plates\\") && has(\\"₹2,600\\")","Missing under What it costs: Five plates, ₹2,600","What it costs mein nahi mila: Five plates, ₹2,600"],["js:has(\\"Cooking lesson\\") && has(\\"₹3,500\\")","Missing under What it costs: Cooking lesson, ₹3,500","What it costs mein nahi mila: Cooking lesson, ₹3,500"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@chefzubin.example')","The footer needs a mail link to hello@chefzubin.example","Footer mein hello@chefzubin.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chef Zubin</title>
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
    <strong>Chef Zubin</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>I cook in your kitchen</h1>
      <p>You open the door. I bring everything else, and leave it clean.</p>
      <a class="btn" href="#more">Ask for a date</a>
    </div>
    <img class="photo" src="photos/cookbook.jpg" alt="Old cookbook and spices on a table">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Your pans</h2>
      <p>They are better than you think.</p>
    </article>
    <article>
      <h2>Six to twelve guests</h2>
      <p>More is a canteen.</p>
    </article>
    <article>
      <h2>Clean</h2>
      <p>Including the oven.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Three plates</td><td>₹1,800</td></tr>
      <tr><td>Five plates</td><td>₹2,600</td></tr>
      <tr><td>Cooking lesson</td><td>₹3,500</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Chef Zubin</p>
    <a href="mailto:hello@chefzubin.example">hello@chefzubin.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Nandini writes', hi: 'Nandini writes' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Nandini writes** (the page of one person). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Nandini writes\`. A \`nav\` with the name and three links.
- \`h1\`: \`Speeches for people who hate speaking\`, below it \`Weddings, funerals, first days and last days.\` and the button \`Tell me about it\`.
- Photo: \`photos/pencil.jpg\`.
- Three points, each with a heading:
  - **One hour of talk**: I only listen.
  - **Four minutes long**: Nobody ever asked for more.
  - **In your words**: Yours, only sorted.
- The way in three steps under the heading \`How it goes\`:
  - **One hour on the phone**
  - **First version in three days**
  - **Read it aloud to me**
- A \`footer\` with the mail address \`hello@nandiniwrites.example\`.`, hi: `**Nandini writes** (ek insaan ka page). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Nandini writes\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Speeches for people who hate speaking\`, neeche \`Weddings, funerals, first days and last days.\` aur button \`Tell me about it\`.
- Photo: \`photos/pencil.jpg\`.
- Teen points, har ek heading ke saath:
  - **One hour of talk**: I only listen.
  - **Four minutes long**: Nobody ever asked for more.
  - **In your words**: Yours, only sorted.
- Heading \`How it goes\` ke neeche teen kadam:
  - **One hour on the phone**
  - **First version in three days**
  - **Read it aloud to me**
- \`footer\` mein mail address \`hello@nandiniwrites.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Speeches for people who hate speaking",["js:document.title.includes(\\"Nandini writes\\")","The title of the page should be Nandini writes","Page ka title Nandini writes ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Tell me about it\\")","The button Tell me about it is missing.","Button Tell me about it nahi mila."],["js:has(\\"Weddings, funerals, first days and last days.\\")","This sentence is missing: Weddings, funerals, first days and last days.","Ye vaakya nahi mila: Weddings, funerals, first days and last days."],["js:SRC.includes('photos/pencil.jpg')","Use the photo photos/pencil.jpg","Photo photos/pencil.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One hour of talk\\") && has(\\"I only listen.\\")","Missing: the point \\"One hour of talk\\" as a heading with its text.","Nahi mila: point \\"One hour of talk\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Four minutes long\\") && has(\\"Nobody ever asked for more.\\")","Missing: the point \\"Four minutes long\\" as a heading with its text.","Nahi mila: point \\"Four minutes long\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"In your words\\") && has(\\"Yours, only sorted.\\")","Missing: the point \\"In your words\\" as a heading with its text.","Nahi mila: point \\"In your words\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"One hour on the phone\\")","Missing under How it goes: One hour on the phone","How it goes mein nahi mila: One hour on the phone"],["js:has(\\"First version in three days\\")","Missing under How it goes: First version in three days","How it goes mein nahi mila: First version in three days"],["js:has(\\"Read it aloud to me\\")","Missing under How it goes: Read it aloud to me","How it goes mein nahi mila: Read it aloud to me"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@nandiniwrites.example')","The footer needs a mail link to hello@nandiniwrites.example","Footer mein hello@nandiniwrites.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Nandini writes</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f7f0e4; color: #2b211a; font: 18px/1.6 Georgia, "Times New Roman", serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 4px; background: #b4532a; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 4px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/pencil.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 4px; background: #eadfcb; }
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
    <strong>Nandini writes</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Speeches for people who hate speaking</h1>
    <p>Weddings, funerals, first days and last days.</p>
    <a class="btn" href="#more">Tell me about it</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>One hour of talk</h2>
      <p>I only listen.</p>
    </article>
    <article class="box">
      <h2>Four minutes long</h2>
      <p>Nobody ever asked for more.</p>
    </article>
    <article class="box">
      <h2>In your words</h2>
      <p>Yours, only sorted.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>One hour on the phone</li>
      <li>First version in three days</li>
      <li>Read it aloud to me</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Nandini writes</p>
    <a href="mailto:hello@nandiniwrites.example">hello@nandiniwrites.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Coach Farida', hi: 'Coach Farida' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Coach Farida** (the page of one person). Look: light, airy, sea blue. Main colour \`#0f8fb5\` on \`#f3f9fb\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Coach Farida\`. A \`nav\` with the name and three links.
- \`h1\`: \`The first job is the hardest\`, below it \`I help students find work, one honest page at a time.\` and the button \`Send your resume\`.
- Photo: \`photos/laptop.jpg\`.
- Three points, each with a heading:
  - **One page**: Everything else is fear.
  - **Real questions**: We practise the bad ones.
  - **Until it works**: I do not count the hours.
- Questions that unfold under the heading \`Good to know\`:
  - **Do you promise a job?** No, nobody can.
  - **How long does it take?** Mostly six weeks.
  - **What does it cost?** The first talk is free.
- A \`footer\` with the mail address \`hello@coachfarida.example\`.`, hi: `**Coach Farida** (ek insaan ka page). Look: halka, hawadar, samundari neela. Mukhya rang \`#0f8fb5\`, zameen \`#f3f9fb\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Coach Farida\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`The first job is the hardest\`, neeche \`I help students find work, one honest page at a time.\` aur button \`Send your resume\`.
- Photo: \`photos/laptop.jpg\`.
- Teen points, har ek heading ke saath:
  - **One page**: Everything else is fear.
  - **Real questions**: We practise the bad ones.
  - **Until it works**: I do not count the hours.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Do you promise a job?** No, nobody can.
  - **How long does it take?** Mostly six weeks.
  - **What does it cost?** The first talk is free.
- \`footer\` mein mail address \`hello@coachfarida.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=The first job is the hardest",["js:document.title.includes(\\"Coach Farida\\")","The title of the page should be Coach Farida","Page ka title Coach Farida ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Send your resume\\")","The button Send your resume is missing.","Button Send your resume nahi mila."],["js:has(\\"I help students find work, one honest page at a time.\\")","This sentence is missing: I help students find work, one honest page at a time.","Ye vaakya nahi mila: I help students find work, one honest page at a time."],["js:SRC.includes('photos/laptop.jpg')","Use the photo photos/laptop.jpg","Photo photos/laptop.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One page\\") && has(\\"Everything else is fear.\\")","Missing: the point \\"One page\\" as a heading with its text.","Nahi mila: point \\"One page\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Real questions\\") && has(\\"We practise the bad ones.\\")","Missing: the point \\"Real questions\\" as a heading with its text.","Nahi mila: point \\"Real questions\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Until it works\\") && has(\\"I do not count the hours.\\")","Missing: the point \\"Until it works\\" as a heading with its text.","Nahi mila: point \\"Until it works\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Do you promise a job?\\") && has(\\"No, nobody can.\\")","Missing under Good to know: Do you promise a job?, No, nobody can.","Good to know mein nahi mila: Do you promise a job?, No, nobody can."],["js:has(\\"How long does it take?\\") && has(\\"Mostly six weeks.\\")","Missing under Good to know: How long does it take?, Mostly six weeks.","Good to know mein nahi mila: How long does it take?, Mostly six weeks."],["js:has(\\"What does it cost?\\") && has(\\"The first talk is free.\\")","Missing under Good to know: What does it cost?, The first talk is free.","Good to know mein nahi mila: What does it cost?, The first talk is free."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@coachfarida.example')","The footer needs a mail link to hello@coachfarida.example","Footer mein hello@coachfarida.example ka mail link ho"],["js:SRC.toLowerCase().includes('#0f8fb5')","Use the main colour #0f8fb5","Mukhya rang #0f8fb5 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Coach Farida</title>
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
    .feat article { border-top: 2px solid #0f8fb5; padding-top: 18px; }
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
    <strong>Coach Farida</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>The first job is the hardest</h1>
      <p>I help students find work, one honest page at a time.</p>
      <a class="btn" href="#more">Send your resume</a>
    </div>
    <img class="photo" src="photos/laptop.jpg" alt="Hands on a laptop">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>One page</h2>
      <p>Everything else is fear.</p>
    </article>
    <article>
      <h2>Real questions</h2>
      <p>We practise the bad ones.</p>
    </article>
    <article>
      <h2>Until it works</h2>
      <p>I do not count the hours.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Do you promise a job?</summary><p>No, nobody can.</p></details>
    <details name="faq"><summary>How long does it take?</summary><p>Mostly six weeks.</p></details>
    <details name="faq"><summary>What does it cost?</summary><p>The first talk is free.</p></details>
  </section>
  <footer id="contact">
    <p>Coach Farida</p>
    <a href="mailto:hello@coachfarida.example">hello@coachfarida.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'DJ Midnight Mango', hi: 'DJ Midnight Mango' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**DJ Midnight Mango** (the page of one person). Look: colours behind frosted glass. Main colour \`#ff7ac6\` on \`#1a1440\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`DJ Midnight Mango\`. A \`nav\` with the name and three links.
- \`h1\`: \`I read the room, not the list\`, below it \`Weddings, roofs and one lighthouse so far.\` and the button \`Is your date free\`.
- Photo: \`photos/headphones.jpg\`.
- Three points, each with a heading:
  - **Two records**: And everything else.
  - **Grandparents first**: The floor opens with their song.
  - **Ends on time**: Neighbours like me.
- A price list under the heading \`What it costs\`:
  - **Three hours**: ₹9,000
  - **Whole night**: ₹16,000
  - **Lights**: ₹4,000
- A \`footer\` with the mail address \`hello@djmidnightmango.example\`.`, hi: `**DJ Midnight Mango** (ek insaan ka page). Look: dhundhle kaanch ke peeche rang. Mukhya rang \`#ff7ac6\`, zameen \`#1a1440\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`DJ Midnight Mango\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`I read the room, not the list\`, neeche \`Weddings, roofs and one lighthouse so far.\` aur button \`Is your date free\`.
- Photo: \`photos/headphones.jpg\`.
- Teen points, har ek heading ke saath:
  - **Two records**: And everything else.
  - **Grandparents first**: The floor opens with their song.
  - **Ends on time**: Neighbours like me.
- Heading \`What it costs\` ke neeche price list:
  - **Three hours**: ₹9,000
  - **Whole night**: ₹16,000
  - **Lights**: ₹4,000
- \`footer\` mein mail address \`hello@djmidnightmango.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=I read the room, not the list",["js:document.title.includes(\\"DJ Midnight Mango\\")","The title of the page should be DJ Midnight Mango","Page ka title DJ Midnight Mango ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Is your date free\\")","The button Is your date free is missing.","Button Is your date free nahi mila."],["js:has(\\"Weddings, roofs and one lighthouse so far.\\")","This sentence is missing: Weddings, roofs and one lighthouse so far.","Ye vaakya nahi mila: Weddings, roofs and one lighthouse so far."],["js:SRC.includes('photos/headphones.jpg')","Use the photo photos/headphones.jpg","Photo photos/headphones.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two records\\") && has(\\"And everything else.\\")","Missing: the point \\"Two records\\" as a heading with its text.","Nahi mila: point \\"Two records\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Grandparents first\\") && has(\\"The floor opens with their song.\\")","Missing: the point \\"Grandparents first\\" as a heading with its text.","Nahi mila: point \\"Grandparents first\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Ends on time\\") && has(\\"Neighbours like me.\\")","Missing: the point \\"Ends on time\\" as a heading with its text.","Nahi mila: point \\"Ends on time\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Three hours\\") && has(\\"₹9,000\\")","Missing under What it costs: Three hours, ₹9,000","What it costs mein nahi mila: Three hours, ₹9,000"],["js:has(\\"Whole night\\") && has(\\"₹16,000\\")","Missing under What it costs: Whole night, ₹16,000","What it costs mein nahi mila: Whole night, ₹16,000"],["js:has(\\"Lights\\") && has(\\"₹4,000\\")","Missing under What it costs: Lights, ₹4,000","What it costs mein nahi mila: Lights, ₹4,000"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@djmidnightmango.example')","The footer needs a mail link to hello@djmidnightmango.example","Footer mein hello@djmidnightmango.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff7ac6')","Use the main colour #ff7ac6","Mukhya rang #ff7ac6 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>DJ Midnight Mango</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1a1440; color: #ffffff; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff7ac6; color: #111111; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 26px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/headphones.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #ff7ac6; }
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
    <strong>DJ Midnight Mango</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>I read the room, not the list</h1>
    <p>Weddings, roofs and one lighthouse so far.</p>
    <a class="btn" href="#more">Is your date free</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Two records</h2>
      <p>And everything else.</p>
    </article>
    <article>
      <h2>Grandparents first</h2>
      <p>The floor opens with their song.</p>
    </article>
    <article>
      <h2>Ends on time</h2>
      <p>Neighbours like me.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Three hours</td><td>₹9,000</td></tr>
      <tr><td>Whole night</td><td>₹16,000</td></tr>
      <tr><td>Lights</td><td>₹4,000</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>DJ Midnight Mango</p>
    <a href="mailto:hello@djmidnightmango.example">hello@djmidnightmango.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Priya draws maps', hi: 'Priya draws maps' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Priya draws maps** (the page of one person). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Priya draws maps\`. A \`nav\` with the name and three links.
- \`h1\`: \`Maps that tell the truth, and a joke\`, below it \`Illustrator for books, towns and lost people.\` and the button \`See the maps\`.
- Photo: \`photos/stationery.jpg\`.
- Three points, each with a heading:
  - **For books**: Worlds that do not exist.
  - **For towns**: With the good bakery on it.
  - **For weddings**: So that uncles arrive.
- The way in three steps under the heading \`How it goes\`:
  - **You tell me the story**
  - **I draw three small ones**
  - **You choose, I paint**
- A \`footer\` with the mail address \`hello@priyadrawsmaps.example\`.`, hi: `**Priya draws maps** (ek insaan ka page). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Priya draws maps\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Maps that tell the truth, and a joke\`, neeche \`Illustrator for books, towns and lost people.\` aur button \`See the maps\`.
- Photo: \`photos/stationery.jpg\`.
- Teen points, har ek heading ke saath:
  - **For books**: Worlds that do not exist.
  - **For towns**: With the good bakery on it.
  - **For weddings**: So that uncles arrive.
- Heading \`How it goes\` ke neeche teen kadam:
  - **You tell me the story**
  - **I draw three small ones**
  - **You choose, I paint**
- \`footer\` mein mail address \`hello@priyadrawsmaps.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Maps that tell the truth, and a joke",["js:document.title.includes(\\"Priya draws maps\\")","The title of the page should be Priya draws maps","Page ka title Priya draws maps ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See the maps\\")","The button See the maps is missing.","Button See the maps nahi mila."],["js:has(\\"Illustrator for books, towns and lost people.\\")","This sentence is missing: Illustrator for books, towns and lost people.","Ye vaakya nahi mila: Illustrator for books, towns and lost people."],["js:SRC.includes('photos/stationery.jpg')","Use the photo photos/stationery.jpg","Photo photos/stationery.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"For books\\") && has(\\"Worlds that do not exist.\\")","Missing: the point \\"For books\\" as a heading with its text.","Nahi mila: point \\"For books\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"For towns\\") && has(\\"With the good bakery on it.\\")","Missing: the point \\"For towns\\" as a heading with its text.","Nahi mila: point \\"For towns\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"For weddings\\") && has(\\"So that uncles arrive.\\")","Missing: the point \\"For weddings\\" as a heading with its text.","Nahi mila: point \\"For weddings\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"You tell me the story\\")","Missing under How it goes: You tell me the story","How it goes mein nahi mila: You tell me the story"],["js:has(\\"I draw three small ones\\")","Missing under How it goes: I draw three small ones","How it goes mein nahi mila: I draw three small ones"],["js:has(\\"You choose, I paint\\")","Missing under How it goes: You choose, I paint","How it goes mein nahi mila: You choose, I paint"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@priyadrawsmaps.example')","The footer needs a mail link to hello@priyadrawsmaps.example","Footer mein hello@priyadrawsmaps.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Priya draws maps</title>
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
    <strong>Priya draws maps</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Maps that tell the truth, and a joke</h1>
      <p>Illustrator for books, towns and lost people.</p>
      <a class="btn" href="#more">See the maps</a>
    </div>
    <img class="photo" src="photos/stationery.jpg" alt="Scissors and paper on yellow">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>For books</h2>
      <p>Worlds that do not exist.</p>
    </article>
    <article>
      <h2>For towns</h2>
      <p>With the good bakery on it.</p>
    </article>
    <article>
      <h2>For weddings</h2>
      <p>So that uncles arrive.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>You tell me the story</li>
      <li>I draw three small ones</li>
      <li>You choose, I paint</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Priya draws maps</p>
    <a href="mailto:hello@priyadrawsmaps.example">hello@priyadrawsmaps.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Samuel, piano tuner', hi: 'Samuel, piano tuner' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Samuel, piano tuner** (the page of one person). Look: magazine in black and white. Main colour \`#141414\` on \`#fbfbf9\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Samuel, piano tuner\`. A \`nav\` with the name and three links.
- \`h1\`: \`Your piano remembers how it should sound\`, below it \`I listen first. Then I turn two hundred and thirty pins.\` and the button \`Ask for a day\`.
- Photo: \`photos/room.jpg\`.
- Three points, each with a heading:
  - **Two hours**: And a coffee, if you like.
  - **Old ones too**: The oldest was from 1887.
  - **Honest**: I tell you when it is not worth it.
- Questions that unfold under the heading \`Good to know\`:
  - **How often?** Once a year.
  - **Can children watch?** They may even help.
  - **Is mine too old?** Let me hear it.
- A \`footer\` with the mail address \`hello@samuelpianotuner.example\`.`, hi: `**Samuel, piano tuner** (ek insaan ka page). Look: black and white magazine. Mukhya rang \`#141414\`, zameen \`#fbfbf9\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Samuel, piano tuner\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Your piano remembers how it should sound\`, neeche \`I listen first. Then I turn two hundred and thirty pins.\` aur button \`Ask for a day\`.
- Photo: \`photos/room.jpg\`.
- Teen points, har ek heading ke saath:
  - **Two hours**: And a coffee, if you like.
  - **Old ones too**: The oldest was from 1887.
  - **Honest**: I tell you when it is not worth it.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **How often?** Once a year.
  - **Can children watch?** They may even help.
  - **Is mine too old?** Let me hear it.
- \`footer\` mein mail address \`hello@samuelpianotuner.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Your piano remembers how it should sound",["js:document.title.includes(\\"Samuel, piano tuner\\")","The title of the page should be Samuel, piano tuner","Page ka title Samuel, piano tuner ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Ask for a day\\")","The button Ask for a day is missing.","Button Ask for a day nahi mila."],["js:has(\\"I listen first. Then I turn two hundred and thirty pins.\\")","This sentence is missing: I listen first. Then I turn two hundred and thirty pins.","Ye vaakya nahi mila: I listen first. Then I turn two hundred and thirty pins."],["js:SRC.includes('photos/room.jpg')","Use the photo photos/room.jpg","Photo photos/room.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two hours\\") && has(\\"And a coffee, if you like.\\")","Missing: the point \\"Two hours\\" as a heading with its text.","Nahi mila: point \\"Two hours\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Old ones too\\") && has(\\"The oldest was from 1887.\\")","Missing: the point \\"Old ones too\\" as a heading with its text.","Nahi mila: point \\"Old ones too\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Honest\\") && has(\\"I tell you when it is not worth it.\\")","Missing: the point \\"Honest\\" as a heading with its text.","Nahi mila: point \\"Honest\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"How often?\\") && has(\\"Once a year.\\")","Missing under Good to know: How often?, Once a year.","Good to know mein nahi mila: How often?, Once a year."],["js:has(\\"Can children watch?\\") && has(\\"They may even help.\\")","Missing under Good to know: Can children watch?, They may even help.","Good to know mein nahi mila: Can children watch?, They may even help."],["js:has(\\"Is mine too old?\\") && has(\\"Let me hear it.\\")","Missing under Good to know: Is mine too old?, Let me hear it.","Good to know mein nahi mila: Is mine too old?, Let me hear it."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@samuelpianotuner.example')","The footer needs a mail link to hello@samuelpianotuner.example","Footer mein hello@samuelpianotuner.example ka mail link ho"],["js:SRC.toLowerCase().includes('#141414')","Use the main colour #141414","Mukhya rang #141414 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Samuel, piano tuner</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fbfbf9; color: #141414; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #141414; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 0; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #141414; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    details { border-bottom: 1px solid #141414; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #ecece8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .photo { filter: grayscale(1) contrast(1.1); }
    h1, h2 { font-style: italic; }
  </style>
</head>
<body>
  <nav>
    <strong>Samuel, piano tuner</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Your piano remembers how it should sound</h1>
    <p>I listen first. Then I turn two hundred and thirty pins.</p>
    <a class="btn" href="#more">Ask for a day</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Two hours</h2>
      <p>And a coffee, if you like.</p>
    </article>
    <article>
      <h2>Old ones too</h2>
      <p>The oldest was from 1887.</p>
    </article>
    <article>
      <h2>Honest</h2>
      <p>I tell you when it is not worth it.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>How often?</summary><p>Once a year.</p></details>
    <details name="faq"><summary>Can children watch?</summary><p>They may even help.</p></details>
    <details name="faq"><summary>Is mine too old?</summary><p>Let me hear it.</p></details>
  </section>
  <footer id="contact">
    <p>Samuel, piano tuner</p>
    <a href="mailto:hello@samuelpianotuner.example">hello@samuelpianotuner.example</a>
  </footer>
</body>
</html>` } },
  ],
};
