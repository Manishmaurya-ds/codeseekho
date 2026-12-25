export default {
  id: 'lib-travel-2',
  title: { en: 'Websites: Travel 2', hi: 'Websites: Safar 2' },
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
    { h: { en: 'City in Pencil', hi: 'City in Pencil' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**City in Pencil** (travel). Look: magazine in black and white. Main colour \`#141414\` on \`#fbfbf9\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`City in Pencil\`. A \`nav\` with the name and three links.
- \`h1\`: \`See Kolkata with a pencil\`, below it \`Three hours, three corners, no talent needed.\` and the button \`Join a walk\`.
- Photo: \`photos/pencil.jpg\`.
- Three points, each with a heading:
  - **Paper is included**: And a small chair.
  - **No talent needed**: Bad drawings remember better.
  - **Tea in between**: At a stall that has no name.
- The opening hours under the heading \`When we are open\`:
  - **Saturday**: 7 to 10
  - **Sunday**: 7 to 10
  - **Rain**: we draw the rain
- A \`footer\` with the mail address \`hello@cityinpencil.example\`.`, hi: `**City in Pencil** (safar). Look: black and white magazine. Mukhya rang \`#141414\`, zameen \`#fbfbf9\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`City in Pencil\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`See Kolkata with a pencil\`, neeche \`Three hours, three corners, no talent needed.\` aur button \`Join a walk\`.
- Photo: \`photos/pencil.jpg\`.
- Teen points, har ek heading ke saath:
  - **Paper is included**: And a small chair.
  - **No talent needed**: Bad drawings remember better.
  - **Tea in between**: At a stall that has no name.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Saturday**: 7 to 10
  - **Sunday**: 7 to 10
  - **Rain**: we draw the rain
- \`footer\` mein mail address \`hello@cityinpencil.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=See Kolkata with a pencil",["js:document.title.includes(\\"City in Pencil\\")","The title of the page should be City in Pencil","Page ka title City in Pencil ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Join a walk\\")","The button Join a walk is missing.","Button Join a walk nahi mila."],["js:has(\\"Three hours, three corners, no talent needed.\\")","This sentence is missing: Three hours, three corners, no talent needed.","Ye vaakya nahi mila: Three hours, three corners, no talent needed."],["js:SRC.includes('photos/pencil.jpg')","Use the photo photos/pencil.jpg","Photo photos/pencil.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Paper is included\\") && has(\\"And a small chair.\\")","Missing: the point \\"Paper is included\\" as a heading with its text.","Nahi mila: point \\"Paper is included\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No talent needed\\") && has(\\"Bad drawings remember better.\\")","Missing: the point \\"No talent needed\\" as a heading with its text.","Nahi mila: point \\"No talent needed\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Tea in between\\") && has(\\"At a stall that has no name.\\")","Missing: the point \\"Tea in between\\" as a heading with its text.","Nahi mila: point \\"Tea in between\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Saturday\\") && has(\\"7 to 10\\")","Missing under When we are open: Saturday, 7 to 10","When we are open mein nahi mila: Saturday, 7 to 10"],["js:has(\\"Sunday\\") && has(\\"7 to 10\\")","Missing under When we are open: Sunday, 7 to 10","When we are open mein nahi mila: Sunday, 7 to 10"],["js:has(\\"Rain\\") && has(\\"we draw the rain\\")","Missing under When we are open: Rain, we draw the rain","When we are open mein nahi mila: Rain, we draw the rain"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@cityinpencil.example')","The footer needs a mail link to hello@cityinpencil.example","Footer mein hello@cityinpencil.example ka mail link ho"],["js:SRC.toLowerCase().includes('#141414')","Use the main colour #141414","Mukhya rang #141414 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>City in Pencil</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fbfbf9; color: #141414; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #141414; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 0; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 0; background: #ecece8; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .hours div { display: flex; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid #141414; }
    .hours dd { margin: 0; }
    footer { padding: 40px 20px; text-align: center; background: #ecece8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .photo { filter: grayscale(1) contrast(1.1); }
    h1, h2 { font-style: italic; }
  </style>
</head>
<body>
  <nav>
    <strong>City in Pencil</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>See Kolkata with a pencil</h1>
      <p>Three hours, three corners, no talent needed.</p>
      <a class="btn" href="#more">Join a walk</a>
    </div>
    <img class="photo" src="photos/pencil.jpg" alt="White pencil on dark blue">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Paper is included</h2>
      <p>And a small chair.</p>
    </article>
    <article class="box">
      <h2>No talent needed</h2>
      <p>Bad drawings remember better.</p>
    </article>
    <article class="box">
      <h2>Tea in between</h2>
      <p>At a stall that has no name.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Saturday</dt><dd>7 to 10</dd></div>
      <div><dt>Sunday</dt><dd>7 to 10</dd></div>
      <div><dt>Rain</dt><dd>we draw the rain</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>City in Pencil</p>
    <a href="mailto:hello@cityinpencil.example">hello@cityinpencil.example</a>
  </footer>
</body>
</html>` } },
  ],
};
