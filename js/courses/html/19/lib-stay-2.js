export default {
  id: 'lib-stay-2',
  title: { en: 'Websites: Places to stay 2', hi: 'Websites: Rukne ki jagah 2' },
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
    { h: { en: 'Snow Line', hi: 'Snow Line' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Snow Line** (a place to stay). Look: colours behind frosted glass. Main colour \`#ff7ac6\` on \`#1a1440\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Snow Line\`. A \`nav\` with the name and three links.
- \`h1\`: \`Above the last road\`, below it \`You walk the last hour. That is why it is quiet.\` and the button \`How to get here\`.
- Photo: \`photos/peaks.jpg\`.
- Three points, each with a heading:
  - **No road**: Your bag comes by mule.
  - **Stove in each room**: Wood is included.
  - **Stars**: More than you ordered.
- The way in three steps under the heading \`How it goes\`:
  - **Bus to the last village**
  - **Walk one hour, slowly**
  - **Take your boots off and smell the soup**
- A \`footer\` with the mail address \`hello@snowline.example\`.`, hi: `**Snow Line** (rukne ki jagah). Look: dhundhle kaanch ke peeche rang. Mukhya rang \`#ff7ac6\`, zameen \`#1a1440\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Snow Line\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Above the last road\`, neeche \`You walk the last hour. That is why it is quiet.\` aur button \`How to get here\`.
- Photo: \`photos/peaks.jpg\`.
- Teen points, har ek heading ke saath:
  - **No road**: Your bag comes by mule.
  - **Stove in each room**: Wood is included.
  - **Stars**: More than you ordered.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Bus to the last village**
  - **Walk one hour, slowly**
  - **Take your boots off and smell the soup**
- \`footer\` mein mail address \`hello@snowline.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Above the last road",["js:document.title.includes(\\"Snow Line\\")","The title of the page should be Snow Line","Page ka title Snow Line ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"How to get here\\")","The button How to get here is missing.","Button How to get here nahi mila."],["js:has(\\"You walk the last hour. That is why it is quiet.\\")","This sentence is missing: You walk the last hour. That is why it is quiet.","Ye vaakya nahi mila: You walk the last hour. That is why it is quiet."],["js:SRC.includes('photos/peaks.jpg')","Use the photo photos/peaks.jpg","Photo photos/peaks.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No road\\") && has(\\"Your bag comes by mule.\\")","Missing: the point \\"No road\\" as a heading with its text.","Nahi mila: point \\"No road\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Stove in each room\\") && has(\\"Wood is included.\\")","Missing: the point \\"Stove in each room\\" as a heading with its text.","Nahi mila: point \\"Stove in each room\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Stars\\") && has(\\"More than you ordered.\\")","Missing: the point \\"Stars\\" as a heading with its text.","Nahi mila: point \\"Stars\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Bus to the last village\\")","Missing under How it goes: Bus to the last village","How it goes mein nahi mila: Bus to the last village"],["js:has(\\"Walk one hour, slowly\\")","Missing under How it goes: Walk one hour, slowly","How it goes mein nahi mila: Walk one hour, slowly"],["js:has(\\"Take your boots off and smell the soup\\")","Missing under How it goes: Take your boots off and smell the soup","How it goes mein nahi mila: Take your boots off and smell the soup"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@snowline.example')","The footer needs a mail link to hello@snowline.example","Footer mein hello@snowline.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff7ac6')","Use the main colour #ff7ac6","Mukhya rang #ff7ac6 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Snow Line</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1a1440; color: #ffffff; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff7ac6; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/peaks.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #ff7ac6; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #ff7ac6; color: #111111; }
    footer { padding: 40px 20px; text-align: center; background: rgb(255 255 255 / 14%); }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: radial-gradient(circle at 10% 10%, #6b3df5, transparent 45%), radial-gradient(circle at 90% 30%, #ff5fa8, transparent 40%), radial-gradient(circle at 40% 95%, #17b8e0, transparent 45%), #1a1440; }
    .box { backdrop-filter: blur(16px); border: 1px solid rgb(255 255 255 / 30%); }
  </style>
</head>
<body>
  <nav>
    <strong>Snow Line</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Above the last road</h1>
    <p>You walk the last hour. That is why it is quiet.</p>
    <a class="btn" href="#more">How to get here</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>No road</h2>
      <p>Your bag comes by mule.</p>
    </article>
    <article>
      <h2>Stove in each room</h2>
      <p>Wood is included.</p>
    </article>
    <article>
      <h2>Stars</h2>
      <p>More than you ordered.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Bus to the last village</li>
      <li>Walk one hour, slowly</li>
      <li>Take your boots off and smell the soup</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Snow Line</p>
    <a href="mailto:hello@snowline.example">hello@snowline.example</a>
  </footer>
</body>
</html>` } },
  ],
};
