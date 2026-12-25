export default {
  id: 'lib-food-2',
  title: { en: 'Websites: Food and drink 2', hi: 'Websites: Khaana-peena 2' },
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
    { h: { en: 'Night Noodles', hi: 'Night Noodles' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Night Noodles** (a place to eat). Look: colours behind frosted glass. Main colour \`#ff7ac6\` on \`#1a1440\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Night Noodles\`. A \`nav\` with the name and three links.
- \`h1\`: \`Hot soup after midnight\`, below it \`For nurses, drivers, students and other owls.\` and the button \`Find the cart\`.
- Photo: \`photos/city.jpg\`.
- Three points, each with a heading:
  - **Open at eleven**: Closed when the pot is empty.
  - **Broth for two days**: Bones, or mushrooms for the others.
  - **Standing only**: Seven stools, long talks.
- A price list under the heading \`What it costs\`:
  - **Clear broth**: ₹160
  - **Spicy sesame**: ₹190
  - **Mushroom broth**: ₹170
- A \`footer\` with the mail address \`hello@nightnoodles.example\`.`, hi: `**Night Noodles** (khaane ki jagah). Look: dhundhle kaanch ke peeche rang. Mukhya rang \`#ff7ac6\`, zameen \`#1a1440\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Night Noodles\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Hot soup after midnight\`, neeche \`For nurses, drivers, students and other owls.\` aur button \`Find the cart\`.
- Photo: \`photos/city.jpg\`.
- Teen points, har ek heading ke saath:
  - **Open at eleven**: Closed when the pot is empty.
  - **Broth for two days**: Bones, or mushrooms for the others.
  - **Standing only**: Seven stools, long talks.
- Heading \`What it costs\` ke neeche price list:
  - **Clear broth**: ₹160
  - **Spicy sesame**: ₹190
  - **Mushroom broth**: ₹170
- \`footer\` mein mail address \`hello@nightnoodles.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Hot soup after midnight",["js:document.title.includes(\\"Night Noodles\\")","The title of the page should be Night Noodles","Page ka title Night Noodles ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Find the cart\\")","The button Find the cart is missing.","Button Find the cart nahi mila."],["js:has(\\"For nurses, drivers, students and other owls.\\")","This sentence is missing: For nurses, drivers, students and other owls.","Ye vaakya nahi mila: For nurses, drivers, students and other owls."],["js:SRC.includes('photos/city.jpg')","Use the photo photos/city.jpg","Photo photos/city.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Open at eleven\\") && has(\\"Closed when the pot is empty.\\")","Missing: the point \\"Open at eleven\\" as a heading with its text.","Nahi mila: point \\"Open at eleven\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Broth for two days\\") && has(\\"Bones, or mushrooms for the others.\\")","Missing: the point \\"Broth for two days\\" as a heading with its text.","Nahi mila: point \\"Broth for two days\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Standing only\\") && has(\\"Seven stools, long talks.\\")","Missing: the point \\"Standing only\\" as a heading with its text.","Nahi mila: point \\"Standing only\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Clear broth\\") && has(\\"₹160\\")","Missing under What it costs: Clear broth, ₹160","What it costs mein nahi mila: Clear broth, ₹160"],["js:has(\\"Spicy sesame\\") && has(\\"₹190\\")","Missing under What it costs: Spicy sesame, ₹190","What it costs mein nahi mila: Spicy sesame, ₹190"],["js:has(\\"Mushroom broth\\") && has(\\"₹170\\")","Missing under What it costs: Mushroom broth, ₹170","What it costs mein nahi mila: Mushroom broth, ₹170"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@nightnoodles.example')","The footer needs a mail link to hello@nightnoodles.example","Footer mein hello@nightnoodles.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff7ac6')","Use the main colour #ff7ac6","Mukhya rang #ff7ac6 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Night Noodles</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1a1440; color: #ffffff; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff7ac6; color: #111111; text-decoration: none; }
    .hero { padding: 30px clamp(20px, 5vw, 70px); }
    h1 { font-size: clamp(42px, 14vw, 210px); line-height: 0.95; }
    .under { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin: 24px 0; }
    .hero img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 26px; }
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
    <strong>Night Noodles</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Hot soup after midnight</h1>
    <div class="under">
      <p>For nurses, drivers, students and other owls.</p>
      <a class="btn" href="#more">Find the cart</a>
    </div>
    <img class="photo" src="photos/city.jpg" alt="City from above">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Open at eleven</h2>
      <p>Closed when the pot is empty.</p>
    </article>
    <article>
      <h2>Broth for two days</h2>
      <p>Bones, or mushrooms for the others.</p>
    </article>
    <article>
      <h2>Standing only</h2>
      <p>Seven stools, long talks.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Clear broth</td><td>₹160</td></tr>
      <tr><td>Spicy sesame</td><td>₹190</td></tr>
      <tr><td>Mushroom broth</td><td>₹170</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Night Noodles</p>
    <a href="mailto:hello@nightnoodles.example">hello@nightnoodles.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Spice Atlas', hi: 'Spice Atlas' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Spice Atlas** (a place to eat). Look: deep colour with gold lines. Main colour \`#d1a869\` on \`#1c1016\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Spice Atlas\`. A \`nav\` with the name and three links.
- \`h1\`: \`Twelve spices, one afternoon\`, below it \`A shop and a school for people who cook without looking.\` and the button \`Smell the list\`.
- Photo: \`photos/cookbook.jpg\` and \`photos/sacks.jpg\`.
- Three points, each with a heading:
  - **Whole, not ground**: Powder forgets its smell.
  - **Ground for you**: While you wait.
  - **Taught here**: A class every Saturday.
- The way in three steps under the heading \`How it goes\`:
  - **Choose three spices with your nose**
  - **We roast them together**
  - **You cook, everybody eats**
- A \`footer\` with the mail address \`hello@spiceatlas.example\`.`, hi: `**Spice Atlas** (khaane ki jagah). Look: gehra rang, sunehri lines. Mukhya rang \`#d1a869\`, zameen \`#1c1016\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Spice Atlas\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Twelve spices, one afternoon\`, neeche \`A shop and a school for people who cook without looking.\` aur button \`Smell the list\`.
- Photo: \`photos/cookbook.jpg\` aur \`photos/sacks.jpg\`.
- Teen points, har ek heading ke saath:
  - **Whole, not ground**: Powder forgets its smell.
  - **Ground for you**: While you wait.
  - **Taught here**: A class every Saturday.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Choose three spices with your nose**
  - **We roast them together**
  - **You cook, everybody eats**
- \`footer\` mein mail address \`hello@spiceatlas.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Twelve spices, one afternoon",["js:document.title.includes(\\"Spice Atlas\\")","The title of the page should be Spice Atlas","Page ka title Spice Atlas ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Smell the list\\")","The button Smell the list is missing.","Button Smell the list nahi mila."],["js:has(\\"A shop and a school for people who cook without looking.\\")","This sentence is missing: A shop and a school for people who cook without looking.","Ye vaakya nahi mila: A shop and a school for people who cook without looking."],["js:SRC.includes('photos/cookbook.jpg')","Use the photo photos/cookbook.jpg","Photo photos/cookbook.jpg lagao"],["js:SRC.includes('photos/sacks.jpg')","Use the photo photos/sacks.jpg","Photo photos/sacks.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Whole, not ground\\") && has(\\"Powder forgets its smell.\\")","Missing: the point \\"Whole, not ground\\" as a heading with its text.","Nahi mila: point \\"Whole, not ground\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Ground for you\\") && has(\\"While you wait.\\")","Missing: the point \\"Ground for you\\" as a heading with its text.","Nahi mila: point \\"Ground for you\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Taught here\\") && has(\\"A class every Saturday.\\")","Missing: the point \\"Taught here\\" as a heading with its text.","Nahi mila: point \\"Taught here\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Choose three spices with your nose\\")","Missing under How it goes: Choose three spices with your nose","How it goes mein nahi mila: Choose three spices with your nose"],["js:has(\\"We roast them together\\")","Missing under How it goes: We roast them together","How it goes mein nahi mila: We roast them together"],["js:has(\\"You cook, everybody eats\\")","Missing under How it goes: You cook, everybody eats","How it goes mein nahi mila: You cook, everybody eats"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@spiceatlas.example')","The footer needs a mail link to hello@spiceatlas.example","Footer mein hello@spiceatlas.example ka mail link ho"],["js:SRC.toLowerCase().includes('#d1a869')","Use the main colour #d1a869","Mukhya rang #d1a869 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Spice Atlas</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1c1016; color: #f5e9dc; font: 18px/1.6 Didot, "Bodoni MT", Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 2px; background: #d1a869; color: #111111; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 2px; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 2px; background: #2a1a22; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #d1a869; color: #111111; }
    footer { padding: 40px 20px; text-align: center; background: #2a1a22; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box { border: 1px solid rgb(209 168 105 / 45%); }
  </style>
</head>
<body>
  <nav>
    <strong>Spice Atlas</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Twelve spices, one afternoon</h1>
      <p>A shop and a school for people who cook without looking.</p>
      <a class="btn" href="#more">Smell the list</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/cookbook.jpg" alt="Old cookbook and spices on a table">
      <img class="photo" src="photos/sacks.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Whole, not ground</h2>
      <p>Powder forgets its smell.</p>
    </article>
    <article class="box">
      <h2>Ground for you</h2>
      <p>While you wait.</p>
    </article>
    <article class="box">
      <h2>Taught here</h2>
      <p>A class every Saturday.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Choose three spices with your nose</li>
      <li>We roast them together</li>
      <li>You cook, everybody eats</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Spice Atlas</p>
    <a href="mailto:hello@spiceatlas.example">hello@spiceatlas.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Third Oven', hi: 'Third Oven' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Third Oven** (a place to eat). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Third Oven\`. A \`nav\` with the name and three links.
- \`h1\`: \`Pizza that waits for nobody\`, below it \`Ninety seconds in the fire, then it is yours.\` and the button \`Choose a pizza\`.
- Photo: \`photos/tools.jpg\`.
- Three points, each with a heading:
  - **Wood fire**: Oak and mango, never gas.
  - **Dough of three days**: Light enough for a second one.
  - **Open kitchen**: You see every hand that touches it.
- A price list under the heading \`What it costs\`:
  - **Tomato and basil**: ₹280
  - **Four mushrooms**: ₹360
  - **Smoked paneer**: ₹380
- A \`footer\` with the mail address \`hello@thirdoven.example\`.`, hi: `**Third Oven** (khaane ki jagah). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Third Oven\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Pizza that waits for nobody\`, neeche \`Ninety seconds in the fire, then it is yours.\` aur button \`Choose a pizza\`.
- Photo: \`photos/tools.jpg\`.
- Teen points, har ek heading ke saath:
  - **Wood fire**: Oak and mango, never gas.
  - **Dough of three days**: Light enough for a second one.
  - **Open kitchen**: You see every hand that touches it.
- Heading \`What it costs\` ke neeche price list:
  - **Tomato and basil**: ₹280
  - **Four mushrooms**: ₹360
  - **Smoked paneer**: ₹380
- \`footer\` mein mail address \`hello@thirdoven.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Pizza that waits for nobody",["js:document.title.includes(\\"Third Oven\\")","The title of the page should be Third Oven","Page ka title Third Oven ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Choose a pizza\\")","The button Choose a pizza is missing.","Button Choose a pizza nahi mila."],["js:has(\\"Ninety seconds in the fire, then it is yours.\\")","This sentence is missing: Ninety seconds in the fire, then it is yours.","Ye vaakya nahi mila: Ninety seconds in the fire, then it is yours."],["js:SRC.includes('photos/tools.jpg')","Use the photo photos/tools.jpg","Photo photos/tools.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Wood fire\\") && has(\\"Oak and mango, never gas.\\")","Missing: the point \\"Wood fire\\" as a heading with its text.","Nahi mila: point \\"Wood fire\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Dough of three days\\") && has(\\"Light enough for a second one.\\")","Missing: the point \\"Dough of three days\\" as a heading with its text.","Nahi mila: point \\"Dough of three days\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Open kitchen\\") && has(\\"You see every hand that touches it.\\")","Missing: the point \\"Open kitchen\\" as a heading with its text.","Nahi mila: point \\"Open kitchen\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Tomato and basil\\") && has(\\"₹280\\")","Missing under What it costs: Tomato and basil, ₹280","What it costs mein nahi mila: Tomato and basil, ₹280"],["js:has(\\"Four mushrooms\\") && has(\\"₹360\\")","Missing under What it costs: Four mushrooms, ₹360","What it costs mein nahi mila: Four mushrooms, ₹360"],["js:has(\\"Smoked paneer\\") && has(\\"₹380\\")","Missing under What it costs: Smoked paneer, ₹380","What it costs mein nahi mila: Smoked paneer, ₹380"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@thirdoven.example')","The footer needs a mail link to hello@thirdoven.example","Footer mein hello@thirdoven.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Third Oven</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff4e8; color: #43201a; font: 18px/1.6 "Avenir Next", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #f0562f; color: #ffffff; text-decoration: none; }
    .hero { padding: 30px clamp(20px, 5vw, 70px); }
    h1 { font-size: clamp(42px, 14vw, 210px); line-height: 0.95; }
    .under { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin: 24px 0; }
    .hero img { width: 100%; aspect-ratio: 21 / 9; object-fit: cover; border-radius: 20px; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #f0562f; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #f0562f; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #ffdfc2; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#ffe3c4, #fff4e8 60%, #ffd0c0); }
  </style>
</head>
<body>
  <nav>
    <strong>Third Oven</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Pizza that waits for nobody</h1>
    <div class="under">
      <p>Ninety seconds in the fire, then it is yours.</p>
      <a class="btn" href="#more">Choose a pizza</a>
    </div>
    <img class="photo" src="photos/tools.jpg" alt="Old tools on a table">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Wood fire</h2>
      <p>Oak and mango, never gas.</p>
    </article>
    <article>
      <h2>Dough of three days</h2>
      <p>Light enough for a second one.</p>
    </article>
    <article>
      <h2>Open kitchen</h2>
      <p>You see every hand that touches it.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Tomato and basil</td><td>₹280</td></tr>
      <tr><td>Four mushrooms</td><td>₹360</td></tr>
      <tr><td>Smoked paneer</td><td>₹380</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Third Oven</p>
    <a href="mailto:hello@thirdoven.example">hello@thirdoven.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Cloud Kitchen Nine', hi: 'Cloud Kitchen Nine' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Cloud Kitchen Nine** (a place to eat). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: a wide photo, and a card with the text that overlaps it.

- Title of the page: \`Cloud Kitchen Nine\`. A \`nav\` with the name and three links.
- \`h1\`: \`Home food for people far from home\`, below it \`Rajma like your mother's, at your desk at one.\` and the button \`See this week\`.
- Photo: \`photos/cookbook.jpg\`.
- Three points, each with a heading:
  - **Nine cooks**: Each one from another state.
  - **One pot**: Everybody eats the same, so it is fresh.
  - **Steel boxes**: We take them back tomorrow.
- The way in three steps under the heading \`How it goes\`:
  - **Tell us how many days**
  - **We cook until noon**
  - **Give the box back**
- A \`footer\` with the mail address \`hello@cloudkitchennine.example\`.`, hi: `**Cloud Kitchen Nine** (khaane ki jagah). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: chaudi photo, aur text ka card jo uspar chadha hai.

- Page ka title: \`Cloud Kitchen Nine\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Home food for people far from home\`, neeche \`Rajma like your mother's, at your desk at one.\` aur button \`See this week\`.
- Photo: \`photos/cookbook.jpg\`.
- Teen points, har ek heading ke saath:
  - **Nine cooks**: Each one from another state.
  - **One pot**: Everybody eats the same, so it is fresh.
  - **Steel boxes**: We take them back tomorrow.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Tell us how many days**
  - **We cook until noon**
  - **Give the box back**
- \`footer\` mein mail address \`hello@cloudkitchennine.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Home food for people far from home",["js:document.title.includes(\\"Cloud Kitchen Nine\\")","The title of the page should be Cloud Kitchen Nine","Page ka title Cloud Kitchen Nine ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See this week\\")","The button See this week is missing.","Button See this week nahi mila."],["js:has(\\"Rajma like your mother's, at your desk at one.\\")","This sentence is missing: Rajma like your mother's, at your desk at one.","Ye vaakya nahi mila: Rajma like your mother's, at your desk at one."],["js:SRC.includes('photos/cookbook.jpg')","Use the photo photos/cookbook.jpg","Photo photos/cookbook.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Nine cooks\\") && has(\\"Each one from another state.\\")","Missing: the point \\"Nine cooks\\" as a heading with its text.","Nahi mila: point \\"Nine cooks\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One pot\\") && has(\\"Everybody eats the same, so it is fresh.\\")","Missing: the point \\"One pot\\" as a heading with its text.","Nahi mila: point \\"One pot\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Steel boxes\\") && has(\\"We take them back tomorrow.\\")","Missing: the point \\"Steel boxes\\" as a heading with its text.","Nahi mila: point \\"Steel boxes\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Tell us how many days\\")","Missing under How it goes: Tell us how many days","How it goes mein nahi mila: Tell us how many days"],["js:has(\\"We cook until noon\\")","Missing under How it goes: We cook until noon","How it goes mein nahi mila: We cook until noon"],["js:has(\\"Give the box back\\")","Missing under How it goes: Give the box back","How it goes mein nahi mila: Give the box back"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@cloudkitchennine.example')","The footer needs a mail link to hello@cloudkitchennine.example","Footer mein hello@cloudkitchennine.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cloud Kitchen Nine</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef3ea; color: #1f3527; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #4e8a55; color: #ffffff; text-decoration: none; }
    .hero img { display: block; width: 100%; height: 60vh; object-fit: cover; }
    .hero .box { position: relative; max-width: 760px; margin: -110px 20px 0 clamp(20px, 6vw, 90px); padding: clamp(24px, 5vw, 56px); background: #eef3ea; }
    h1 { font-size: clamp(36px, 7vw, 76px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 22px; background: #dbe7d5; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #4e8a55; color: #ffffff; }
    footer { padding: 40px 20px; text-align: center; background: #dbe7d5; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Cloud Kitchen Nine</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <img class="photo" src="photos/cookbook.jpg" alt="Old cookbook and spices on a table">
    <div class="box">
      <h1>Home food for people far from home</h1>
      <p>Rajma like your mother's, at your desk at one.</p>
      <a class="btn" href="#more">See this week</a>
    </div>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Nine cooks</h2>
      <p>Each one from another state.</p>
    </article>
    <article class="box">
      <h2>One pot</h2>
      <p>Everybody eats the same, so it is fresh.</p>
    </article>
    <article class="box">
      <h2>Steel boxes</h2>
      <p>We take them back tomorrow.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Tell us how many days</li>
      <li>We cook until noon</li>
      <li>Give the box back</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Cloud Kitchen Nine</p>
    <a href="mailto:hello@cloudkitchennine.example">hello@cloudkitchennine.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Sugar Theory', hi: 'Sugar Theory' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Sugar Theory** (a place to eat). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: everything in the middle, the photo stands in an arch like a window.

- Title of the page: \`Sugar Theory\`. A \`nav\` with the name and three links.
- \`h1\`: \`Cakes with a plan\`, below it \`Every layer is drawn on paper before it meets butter.\` and the button \`Plan a cake\`.
- Photo: \`photos/strawberry.jpg\`.
- Three points, each with a heading:
  - **Drawn first**: You see the cake before we bake it.
  - **No plastic**: Decoration you can eat.
  - **Small sizes too**: A cake for two is still a cake.
- Questions that unfold under the heading \`Good to know\`:
  - **How early must I order?** Four days before.
  - **Do you bake without egg?** Every day.
  - **Can it travel?** Up to two hours, on a lap.
- A \`footer\` with the mail address \`hello@sugartheory.example\`.`, hi: `**Sugar Theory** (khaane ki jagah). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: sab beech mein, photo khidki jaisi mehraab mein.

- Page ka title: \`Sugar Theory\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Cakes with a plan\`, neeche \`Every layer is drawn on paper before it meets butter.\` aur button \`Plan a cake\`.
- Photo: \`photos/strawberry.jpg\`.
- Teen points, har ek heading ke saath:
  - **Drawn first**: You see the cake before we bake it.
  - **No plastic**: Decoration you can eat.
  - **Small sizes too**: A cake for two is still a cake.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **How early must I order?** Four days before.
  - **Do you bake without egg?** Every day.
  - **Can it travel?** Up to two hours, on a lap.
- \`footer\` mein mail address \`hello@sugartheory.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Cakes with a plan",["js:document.title.includes(\\"Sugar Theory\\")","The title of the page should be Sugar Theory","Page ka title Sugar Theory ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Plan a cake\\")","The button Plan a cake is missing.","Button Plan a cake nahi mila."],["js:has(\\"Every layer is drawn on paper before it meets butter.\\")","This sentence is missing: Every layer is drawn on paper before it meets butter.","Ye vaakya nahi mila: Every layer is drawn on paper before it meets butter."],["js:SRC.includes('photos/strawberry.jpg')","Use the photo photos/strawberry.jpg","Photo photos/strawberry.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Drawn first\\") && has(\\"You see the cake before we bake it.\\")","Missing: the point \\"Drawn first\\" as a heading with its text.","Nahi mila: point \\"Drawn first\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No plastic\\") && has(\\"Decoration you can eat.\\")","Missing: the point \\"No plastic\\" as a heading with its text.","Nahi mila: point \\"No plastic\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Small sizes too\\") && has(\\"A cake for two is still a cake.\\")","Missing: the point \\"Small sizes too\\" as a heading with its text.","Nahi mila: point \\"Small sizes too\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"How early must I order?\\") && has(\\"Four days before.\\")","Missing under Good to know: How early must I order?, Four days before.","Good to know mein nahi mila: How early must I order?, Four days before."],["js:has(\\"Do you bake without egg?\\") && has(\\"Every day.\\")","Missing under Good to know: Do you bake without egg?, Every day.","Good to know mein nahi mila: Do you bake without egg?, Every day."],["js:has(\\"Can it travel?\\") && has(\\"Up to two hours, on a lap.\\")","Missing under Good to know: Can it travel?, Up to two hours, on a lap.","Good to know mein nahi mila: Can it travel?, Up to two hours, on a lap."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@sugartheory.example')","The footer needs a mail link to hello@sugartheory.example","Footer mein hello@sugartheory.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sugar Theory</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff0f6; color: #4a1f44; font: 18px/1.6 "Trebuchet MS", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 800; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff5d9e; color: #ffffff; text-decoration: none; }
    .hero { display: grid; justify-items: center; gap: 20px; text-align: center; padding: 50px 20px; }
    .hero img { width: min(80vw, 360px); aspect-ratio: 3 / 4; object-fit: cover; border-radius: 200px 200px 0 0; }
    h1 { font-size: clamp(40px, 9vw, 100px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #ff5d9e; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    details { border-bottom: 1px solid #ff5d9e; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #ffd9e8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Sugar Theory</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Cakes with a plan</h1>
    <img class="photo" src="photos/strawberry.jpg" alt="Strawberries on a pink plate">
    <p>Every layer is drawn on paper before it meets butter.</p>
    <a class="btn" href="#more">Plan a cake</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Drawn first</h2>
      <p>You see the cake before we bake it.</p>
    </article>
    <article>
      <h2>No plastic</h2>
      <p>Decoration you can eat.</p>
    </article>
    <article>
      <h2>Small sizes too</h2>
      <p>A cake for two is still a cake.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>How early must I order?</summary><p>Four days before.</p></details>
    <details name="faq"><summary>Do you bake without egg?</summary><p>Every day.</p></details>
    <details name="faq"><summary>Can it travel?</summary><p>Up to two hours, on a lap.</p></details>
  </section>
  <footer id="contact">
    <p>Sugar Theory</p>
    <a href="mailto:hello@sugartheory.example">hello@sugartheory.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Tandem Tea', hi: 'Tandem Tea' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Tandem Tea** (a place to eat). Look: colours behind frosted glass. Main colour \`#ff7ac6\` on \`#1a1440\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Tandem Tea\`. A \`nav\` with the name and three links.
- \`h1\`: \`Tea from two gardens\`, below it \`One grows in the fog, the other in the sun. We mix them.\` and the button \`Taste both\`.
- Photo: \`photos/cup.jpg\` and \`photos/hills.jpg\`.
- Three points, each with a heading:
  - **Two gardens**: Darjeeling and the Nilgiris.
  - **Picked in spring**: The first leaves only.
  - **Whole leaf**: No dust, no bags.
- A price list under the heading \`What it costs\`:
  - **Fog, 100 g**: ₹420
  - **Sun, 100 g**: ₹380
  - **Both, 100 g**: ₹400
- A \`footer\` with the mail address \`hello@tandemtea.example\`.`, hi: `**Tandem Tea** (khaane ki jagah). Look: dhundhle kaanch ke peeche rang. Mukhya rang \`#ff7ac6\`, zameen \`#1a1440\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Tandem Tea\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Tea from two gardens\`, neeche \`One grows in the fog, the other in the sun. We mix them.\` aur button \`Taste both\`.
- Photo: \`photos/cup.jpg\` aur \`photos/hills.jpg\`.
- Teen points, har ek heading ke saath:
  - **Two gardens**: Darjeeling and the Nilgiris.
  - **Picked in spring**: The first leaves only.
  - **Whole leaf**: No dust, no bags.
- Heading \`What it costs\` ke neeche price list:
  - **Fog, 100 g**: ₹420
  - **Sun, 100 g**: ₹380
  - **Both, 100 g**: ₹400
- \`footer\` mein mail address \`hello@tandemtea.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Tea from two gardens",["js:document.title.includes(\\"Tandem Tea\\")","The title of the page should be Tandem Tea","Page ka title Tandem Tea ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Taste both\\")","The button Taste both is missing.","Button Taste both nahi mila."],["js:has(\\"One grows in the fog, the other in the sun. We mix them.\\")","This sentence is missing: One grows in the fog, the other in the sun. We mix them.","Ye vaakya nahi mila: One grows in the fog, the other in the sun. We mix them."],["js:SRC.includes('photos/cup.jpg')","Use the photo photos/cup.jpg","Photo photos/cup.jpg lagao"],["js:SRC.includes('photos/hills.jpg')","Use the photo photos/hills.jpg","Photo photos/hills.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Two gardens\\") && has(\\"Darjeeling and the Nilgiris.\\")","Missing: the point \\"Two gardens\\" as a heading with its text.","Nahi mila: point \\"Two gardens\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Picked in spring\\") && has(\\"The first leaves only.\\")","Missing: the point \\"Picked in spring\\" as a heading with its text.","Nahi mila: point \\"Picked in spring\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Whole leaf\\") && has(\\"No dust, no bags.\\")","Missing: the point \\"Whole leaf\\" as a heading with its text.","Nahi mila: point \\"Whole leaf\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Fog, 100 g\\") && has(\\"₹420\\")","Missing under What it costs: Fog, 100 g, ₹420","What it costs mein nahi mila: Fog, 100 g, ₹420"],["js:has(\\"Sun, 100 g\\") && has(\\"₹380\\")","Missing under What it costs: Sun, 100 g, ₹380","What it costs mein nahi mila: Sun, 100 g, ₹380"],["js:has(\\"Both, 100 g\\") && has(\\"₹400\\")","Missing under What it costs: Both, 100 g, ₹400","What it costs mein nahi mila: Both, 100 g, ₹400"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@tandemtea.example')","The footer needs a mail link to hello@tandemtea.example","Footer mein hello@tandemtea.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff7ac6')","Use the main colour #ff7ac6","Mukhya rang #ff7ac6 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tandem Tea</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1a1440; color: #ffffff; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #ff7ac6; color: #111111; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 26px; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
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
    <strong>Tandem Tea</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Tea from two gardens</h1>
      <p>One grows in the fog, the other in the sun. We mix them.</p>
      <a class="btn" href="#more">Taste both</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/cup.jpg" alt="Clay cup with tea">
      <img class="photo" src="photos/hills.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Two gardens</h2>
      <p>Darjeeling and the Nilgiris.</p>
    </article>
    <article>
      <h2>Picked in spring</h2>
      <p>The first leaves only.</p>
    </article>
    <article>
      <h2>Whole leaf</h2>
      <p>No dust, no bags.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Fog, 100 g</td><td>₹420</td></tr>
      <tr><td>Sun, 100 g</td><td>₹380</td></tr>
      <tr><td>Both, 100 g</td><td>₹400</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Tandem Tea</p>
    <a href="mailto:hello@tandemtea.example">hello@tandemtea.example</a>
  </footer>
</body>
</html>` } },
  ],
};
