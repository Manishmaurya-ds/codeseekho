export default {
  id: 'lib-person-2',
  title: { en: 'Websites: Pages for one person 2', hi: 'Websites: Ek insaan ke pages 2' },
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
    { h: { en: 'Rehana builds apps', hi: 'Rehana builds apps' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Rehana builds apps** (the page of one person). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Rehana builds apps\`. A \`nav\` with the name and three links.
- \`h1\`: \`Small tools for people with real work\`, below it \`I make things that open fast and do one job.\` and the button \`See three of them\`.
- Photo: \`photos/laptop.jpg\`.
- Three points, each with a heading:
  - **One job each**: That is why they work.
  - **Phone first**: Your fields are not on a desk.
  - **You get the code**: It is yours.
- Three big numbers under the heading \`In numbers\`:
  - **14**: tools in use
  - **2**: seconds to open
  - **1**: person, me
- A \`footer\` with the mail address \`hello@rehanabuildsapps.example\`.`, hi: `**Rehana builds apps** (ek insaan ka page). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Rehana builds apps\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Small tools for people with real work\`, neeche \`I make things that open fast and do one job.\` aur button \`See three of them\`.
- Photo: \`photos/laptop.jpg\`.
- Teen points, har ek heading ke saath:
  - **One job each**: That is why they work.
  - **Phone first**: Your fields are not on a desk.
  - **You get the code**: It is yours.
- Heading \`In numbers\` ke neeche teen bade number:
  - **14**: tools in use
  - **2**: seconds to open
  - **1**: person, me
- \`footer\` mein mail address \`hello@rehanabuildsapps.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Small tools for people with real work",["js:document.title.includes(\\"Rehana builds apps\\")","The title of the page should be Rehana builds apps","Page ka title Rehana builds apps ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See three of them\\")","The button See three of them is missing.","Button See three of them nahi mila."],["js:has(\\"I make things that open fast and do one job.\\")","This sentence is missing: I make things that open fast and do one job.","Ye vaakya nahi mila: I make things that open fast and do one job."],["js:SRC.includes('photos/laptop.jpg')","Use the photo photos/laptop.jpg","Photo photos/laptop.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One job each\\") && has(\\"That is why they work.\\")","Missing: the point \\"One job each\\" as a heading with its text.","Nahi mila: point \\"One job each\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Phone first\\") && has(\\"Your fields are not on a desk.\\")","Missing: the point \\"Phone first\\" as a heading with its text.","Nahi mila: point \\"Phone first\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"You get the code\\") && has(\\"It is yours.\\")","Missing: the point \\"You get the code\\" as a heading with its text.","Nahi mila: point \\"You get the code\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"14\\") && has(\\"tools in use\\")","Missing under In numbers: 14, tools in use","In numbers mein nahi mila: 14, tools in use"],["js:has(\\"2\\") && has(\\"seconds to open\\")","Missing under In numbers: 2, seconds to open","In numbers mein nahi mila: 2, seconds to open"],["js:has(\\"1\\") && has(\\"person, me\\")","Missing under In numbers: 1, person, me","In numbers mein nahi mila: 1, person, me"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@rehanabuildsapps.example')","The footer needs a mail link to hello@rehanabuildsapps.example","Footer mein hello@rehanabuildsapps.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Rehana builds apps</title>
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
    <strong>Rehana builds apps</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Small tools for people with real work</h1>
    <div class="under">
      <p>I make things that open fast and do one job.</p>
      <a class="btn" href="#more">See three of them</a>
    </div>
    <img class="photo" src="photos/laptop.jpg" alt="Hands on a laptop">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>One job each</h2>
      <p>That is why they work.</p>
    </article>
    <article class="box">
      <h2>Phone first</h2>
      <p>Your fields are not on a desk.</p>
    </article>
    <article class="box">
      <h2>You get the code</h2>
      <p>It is yours.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>14</dt><dd>tools in use</dd></div>
      <div><dt>2</dt><dd>seconds to open</dd></div>
      <div><dt>1</dt><dd>person, me</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Rehana builds apps</p>
    <a href="mailto:hello@rehanabuildsapps.example">hello@rehanabuildsapps.example</a>
  </footer>
</body>
</html>` } },
  ],
};
