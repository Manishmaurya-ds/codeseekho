export default {
  id: 'lib-office-2',
  title: { en: 'Websites: Services 2', hi: 'Websites: Services 2' },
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
    { h: { en: 'Roof and Rain', hi: 'Roof and Rain' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Roof and Rain** (a service for others). Look: white, red, a strict grid. Main colour \`#e1251b\` on \`#ffffff\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Roof and Rain\`. A \`nav\` with the name and three links.
- \`h1\`: \`Roofs that stay quiet when it pours\`, below it \`We come before the monsoon, not after.\` and the button \`Check my roof\`.
- Photo: \`photos/hills-fog.jpg\`.
- Three points, each with a heading:
  - **Free look**: With a ladder and a camera.
  - **Two days**: For most small roofs.
  - **Five rains**: That long we answer for it.
- Questions that unfold under the heading \`Good to know\`:
  - **Can you come today?** When it drips, yes.
  - **Tin roofs too?** Those are fun.
  - **What does a look cost?** Nothing.
- A \`footer\` with the mail address \`hello@roofandrain.example\`.`, hi: `**Roof and Rain** (doosron ke liye service). Look: safed, laal, sakht grid. Mukhya rang \`#e1251b\`, zameen \`#ffffff\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Roof and Rain\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Roofs that stay quiet when it pours\`, neeche \`We come before the monsoon, not after.\` aur button \`Check my roof\`.
- Photo: \`photos/hills-fog.jpg\`.
- Teen points, har ek heading ke saath:
  - **Free look**: With a ladder and a camera.
  - **Two days**: For most small roofs.
  - **Five rains**: That long we answer for it.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Can you come today?** When it drips, yes.
  - **Tin roofs too?** Those are fun.
  - **What does a look cost?** Nothing.
- \`footer\` mein mail address \`hello@roofandrain.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Roofs that stay quiet when it pours",["js:document.title.includes(\\"Roof and Rain\\")","The title of the page should be Roof and Rain","Page ka title Roof and Rain ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Check my roof\\")","The button Check my roof is missing.","Button Check my roof nahi mila."],["js:has(\\"We come before the monsoon, not after.\\")","This sentence is missing: We come before the monsoon, not after.","Ye vaakya nahi mila: We come before the monsoon, not after."],["js:SRC.includes('photos/hills-fog.jpg')","Use the photo photos/hills-fog.jpg","Photo photos/hills-fog.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Free look\\") && has(\\"With a ladder and a camera.\\")","Missing: the point \\"Free look\\" as a heading with its text.","Nahi mila: point \\"Free look\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two days\\") && has(\\"For most small roofs.\\")","Missing: the point \\"Two days\\" as a heading with its text.","Nahi mila: point \\"Two days\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Five rains\\") && has(\\"That long we answer for it.\\")","Missing: the point \\"Five rains\\" as a heading with its text.","Nahi mila: point \\"Five rains\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Can you come today?\\") && has(\\"When it drips, yes.\\")","Missing under Good to know: Can you come today?, When it drips, yes.","Good to know mein nahi mila: Can you come today?, When it drips, yes."],["js:has(\\"Tin roofs too?\\") && has(\\"Those are fun.\\")","Missing under Good to know: Tin roofs too?, Those are fun.","Good to know mein nahi mila: Tin roofs too?, Those are fun."],["js:has(\\"What does a look cost?\\") && has(\\"Nothing.\\")","Missing under Good to know: What does a look cost?, Nothing.","Good to know mein nahi mila: What does a look cost?, Nothing."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@roofandrain.example')","The footer needs a mail link to hello@roofandrain.example","Footer mein hello@roofandrain.example ka mail link ho"],["js:SRC.toLowerCase().includes('#e1251b')","Use the main colour #e1251b","Mukhya rang #e1251b lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Roof and Rain</title>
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
    details { border-bottom: 1px solid #e1251b; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #f1f1f1; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1 { letter-spacing: -0.05em; line-height: 0.92; }
  </style>
</head>
<body>
  <nav>
    <strong>Roof and Rain</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Roofs that stay quiet when it pours</h1>
      <p>We come before the monsoon, not after.</p>
      <a class="btn" href="#more">Check my roof</a>
    </div>
    <img class="photo" src="photos/hills-fog.jpg" alt="Mountains in the fog">
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Free look</h2>
      <p>With a ladder and a camera.</p>
    </article>
    <article class="box">
      <h2>Two days</h2>
      <p>For most small roofs.</p>
    </article>
    <article class="box">
      <h2>Five rains</h2>
      <p>That long we answer for it.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Can you come today?</summary><p>When it drips, yes.</p></details>
    <details name="faq"><summary>Tin roofs too?</summary><p>Those are fun.</p></details>
    <details name="faq"><summary>What does a look cost?</summary><p>Nothing.</p></details>
  </section>
  <footer id="contact">
    <p>Roof and Rain</p>
    <a href="mailto:hello@roofandrain.example">hello@roofandrain.example</a>
  </footer>
</body>
</html>` } },
  ],
};
