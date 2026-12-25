export default {
  id: 'lib-event-2',
  title: { en: 'Websites: Events 2', hi: 'Websites: Events 2' },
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
    { h: { en: 'Silent Cinema Rooftop', hi: 'Silent Cinema Rooftop' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Silent Cinema Rooftop** (an event). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Silent Cinema Rooftop\`. A \`nav\` with the name and three links.
- \`h1\`: \`Films without a word, music with a band\`, below it \`A white wall, forty blankets and the whole sky.\` and the button \`This Friday\`.
- Photo: \`photos/stars.jpg\`.
- Three points, each with a heading:
  - **Live band**: They see the film for the first time too.
  - **Blankets**: One for two.
  - **When it rains**: We dance.
- The opening hours under the heading \`When we are open\`:
  - **Friday**: 20 to 23
  - **Saturday**: 20 to 23
  - **Rain**: come anyway
- A \`footer\` with the mail address \`hello@silentcinemarooftop.example\`.`, hi: `**Silent Cinema Rooftop** (event). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Silent Cinema Rooftop\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Films without a word, music with a band\`, neeche \`A white wall, forty blankets and the whole sky.\` aur button \`This Friday\`.
- Photo: \`photos/stars.jpg\`.
- Teen points, har ek heading ke saath:
  - **Live band**: They see the film for the first time too.
  - **Blankets**: One for two.
  - **When it rains**: We dance.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Friday**: 20 to 23
  - **Saturday**: 20 to 23
  - **Rain**: come anyway
- \`footer\` mein mail address \`hello@silentcinemarooftop.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Films without a word, music with a band",["js:document.title.includes(\\"Silent Cinema Rooftop\\")","The title of the page should be Silent Cinema Rooftop","Page ka title Silent Cinema Rooftop ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"This Friday\\")","The button This Friday is missing.","Button This Friday nahi mila."],["js:has(\\"A white wall, forty blankets and the whole sky.\\")","This sentence is missing: A white wall, forty blankets and the whole sky.","Ye vaakya nahi mila: A white wall, forty blankets and the whole sky."],["js:SRC.includes('photos/stars.jpg')","Use the photo photos/stars.jpg","Photo photos/stars.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Live band\\") && has(\\"They see the film for the first time too.\\")","Missing: the point \\"Live band\\" as a heading with its text.","Nahi mila: point \\"Live band\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Blankets\\") && has(\\"One for two.\\")","Missing: the point \\"Blankets\\" as a heading with its text.","Nahi mila: point \\"Blankets\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"When it rains\\") && has(\\"We dance.\\")","Missing: the point \\"When it rains\\" as a heading with its text.","Nahi mila: point \\"When it rains\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Friday\\") && has(\\"20 to 23\\")","Missing under When we are open: Friday, 20 to 23","When we are open mein nahi mila: Friday, 20 to 23"],["js:has(\\"Saturday\\") && has(\\"20 to 23\\")","Missing under When we are open: Saturday, 20 to 23","When we are open mein nahi mila: Saturday, 20 to 23"],["js:has(\\"Rain\\") && has(\\"come anyway\\")","Missing under When we are open: Rain, come anyway","When we are open mein nahi mila: Rain, come anyway"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@silentcinemarooftop.example')","The footer needs a mail link to hello@silentcinemarooftop.example","Footer mein hello@silentcinemarooftop.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Silent Cinema Rooftop</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0c0c0e; color: #f2f0ec; font: 18px/1.6 "Helvetica Neue", Arial, sans-serif; }
    h1, h2, h3 { font-weight: 200; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #c9a45c; color: #111111; text-decoration: none; }
    .hero { padding: 30px clamp(20px, 5vw, 70px); }
    h1 { font-size: clamp(42px, 14vw, 210px); line-height: 0.95; }
    .under { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin: 24px 0; }
    .hero img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 0; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 0; background: #1a1a1e; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .hours div { display: flex; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid #c9a45c; }
    .hours dd { margin: 0; }
    footer { padding: 40px 20px; text-align: center; background: #1a1a1e; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1, h2 { letter-spacing: -0.03em; }
  </style>
</head>
<body>
  <nav>
    <strong>Silent Cinema Rooftop</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Films without a word, music with a band</h1>
    <div class="under">
      <p>A white wall, forty blankets and the whole sky.</p>
      <a class="btn" href="#more">This Friday</a>
    </div>
    <img class="photo" src="photos/stars.jpg" alt="Thousands of galaxies">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Live band</h2>
      <p>They see the film for the first time too.</p>
    </article>
    <article class="box">
      <h2>Blankets</h2>
      <p>One for two.</p>
    </article>
    <article class="box">
      <h2>When it rains</h2>
      <p>We dance.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Friday</dt><dd>20 to 23</dd></div>
      <div><dt>Saturday</dt><dd>20 to 23</dd></div>
      <div><dt>Rain</dt><dd>come anyway</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Silent Cinema Rooftop</p>
    <a href="mailto:hello@silentcinemarooftop.example">hello@silentcinemarooftop.example</a>
  </footer>
</body>
</html>` } },
  ],
};
