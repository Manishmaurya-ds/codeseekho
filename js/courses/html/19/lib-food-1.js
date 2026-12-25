export default {
  id: 'lib-food-1',
  title: { en: 'Websites: Food and drink 1', hi: 'Websites: Khaana-peena 1' },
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
    { h: { en: 'Monsoon Mug', hi: 'Monsoon Mug' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Monsoon Mug** (a place to eat). Look: deep colour with gold lines. Main colour \`#d1a869\` on \`#1c1016\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Monsoon Mug\`. A \`nav\` with the name and three links.
- \`h1\`: \`Coffee for slow rain\`, below it \`Twelve seats, one roaster and no hurry at all.\` and the button \`See the menu\`.
- Photo: \`photos/coffee.jpg\` and \`photos/beans.jpg\`.
- Three points, each with a heading:
  - **Small roasts**: Never more than six kilos at a time.
  - **Window seats**: Every chair looks at the street.
  - **No music on Mondays**: Only rain, cups and talk.
- A price list under the heading \`What it costs\`:
  - **Filter coffee**: ₹60
  - **Cold brew**: ₹140
  - **Banana bread**: ₹120
- A \`footer\` with the mail address \`hello@monsoonmug.example\`.`, hi: `**Monsoon Mug** (khaane ki jagah). Look: gehra rang, sunehri lines. Mukhya rang \`#d1a869\`, zameen \`#1c1016\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Monsoon Mug\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Coffee for slow rain\`, neeche \`Twelve seats, one roaster and no hurry at all.\` aur button \`See the menu\`.
- Photo: \`photos/coffee.jpg\` aur \`photos/beans.jpg\`.
- Teen points, har ek heading ke saath:
  - **Small roasts**: Never more than six kilos at a time.
  - **Window seats**: Every chair looks at the street.
  - **No music on Mondays**: Only rain, cups and talk.
- Heading \`What it costs\` ke neeche price list:
  - **Filter coffee**: ₹60
  - **Cold brew**: ₹140
  - **Banana bread**: ₹120
- \`footer\` mein mail address \`hello@monsoonmug.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Coffee for slow rain",["js:document.title.includes(\\"Monsoon Mug\\")","The title of the page should be Monsoon Mug","Page ka title Monsoon Mug ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See the menu\\")","The button See the menu is missing.","Button See the menu nahi mila."],["js:has(\\"Twelve seats, one roaster and no hurry at all.\\")","This sentence is missing: Twelve seats, one roaster and no hurry at all.","Ye vaakya nahi mila: Twelve seats, one roaster and no hurry at all."],["js:SRC.includes('photos/coffee.jpg')","Use the photo photos/coffee.jpg","Photo photos/coffee.jpg lagao"],["js:SRC.includes('photos/beans.jpg')","Use the photo photos/beans.jpg","Photo photos/beans.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Small roasts\\") && has(\\"Never more than six kilos at a time.\\")","Missing: the point \\"Small roasts\\" as a heading with its text.","Nahi mila: point \\"Small roasts\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Window seats\\") && has(\\"Every chair looks at the street.\\")","Missing: the point \\"Window seats\\" as a heading with its text.","Nahi mila: point \\"Window seats\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No music on Mondays\\") && has(\\"Only rain, cups and talk.\\")","Missing: the point \\"No music on Mondays\\" as a heading with its text.","Nahi mila: point \\"No music on Mondays\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Filter coffee\\") && has(\\"₹60\\")","Missing under What it costs: Filter coffee, ₹60","What it costs mein nahi mila: Filter coffee, ₹60"],["js:has(\\"Cold brew\\") && has(\\"₹140\\")","Missing under What it costs: Cold brew, ₹140","What it costs mein nahi mila: Cold brew, ₹140"],["js:has(\\"Banana bread\\") && has(\\"₹120\\")","Missing under What it costs: Banana bread, ₹120","What it costs mein nahi mila: Banana bread, ₹120"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@monsoonmug.example')","The footer needs a mail link to hello@monsoonmug.example","Footer mein hello@monsoonmug.example ka mail link ho"],["js:SRC.toLowerCase().includes('#d1a869')","Use the main colour #d1a869","Mukhya rang #d1a869 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Monsoon Mug</title>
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
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #d1a869; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #2a1a22; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box { border: 1px solid rgb(209 168 105 / 45%); }
  </style>
</head>
<body>
  <nav>
    <strong>Monsoon Mug</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Coffee for slow rain</h1>
      <p>Twelve seats, one roaster and no hurry at all.</p>
      <a class="btn" href="#more">See the menu</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/coffee.jpg" alt="Cups with different coffees">
      <img class="photo" src="photos/beans.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Small roasts</h2>
      <p>Never more than six kilos at a time.</p>
    </article>
    <article class="box">
      <h2>Window seats</h2>
      <p>Every chair looks at the street.</p>
    </article>
    <article class="box">
      <h2>No music on Mondays</h2>
      <p>Only rain, cups and talk.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Filter coffee</td><td>₹60</td></tr>
      <tr><td>Cold brew</td><td>₹140</td></tr>
      <tr><td>Banana bread</td><td>₹120</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Monsoon Mug</p>
    <a href="mailto:hello@monsoonmug.example">hello@monsoonmug.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Dosa Lane', hi: 'Dosa Lane' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Dosa Lane** (a place to eat). Look: black borders, hard shadows. Main colour \`#ff5b2e\` on \`#fff6d6\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Dosa Lane\`. A \`nav\` with the name and three links.
- \`h1\`: \`Crisp at seven in the morning\`, below it \`Batter ground every night, griddles hot before the sun.\` and the button \`Order a dosa\`.
- Photo: \`photos/cookbook.jpg\`.
- Three points, each with a heading:
  - **Stone ground**: Rice and lentils rest for twelve hours.
  - **Forty kinds**: From plain to pineapple.
  - **Family of cooks**: Third generation at the same griddle.
- A price list under the heading \`What it costs\`:
  - **Plain dosa**: ₹50
  - **Masala dosa**: ₹80
  - **Pineapple dosa**: ₹110
- A \`footer\` with the mail address \`hello@dosalane.example\`.`, hi: `**Dosa Lane** (khaane ki jagah). Look: kaale border, sakht shadow. Mukhya rang \`#ff5b2e\`, zameen \`#fff6d6\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Dosa Lane\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Crisp at seven in the morning\`, neeche \`Batter ground every night, griddles hot before the sun.\` aur button \`Order a dosa\`.
- Photo: \`photos/cookbook.jpg\`.
- Teen points, har ek heading ke saath:
  - **Stone ground**: Rice and lentils rest for twelve hours.
  - **Forty kinds**: From plain to pineapple.
  - **Family of cooks**: Third generation at the same griddle.
- Heading \`What it costs\` ke neeche price list:
  - **Plain dosa**: ₹50
  - **Masala dosa**: ₹80
  - **Pineapple dosa**: ₹110
- \`footer\` mein mail address \`hello@dosalane.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Crisp at seven in the morning",["js:document.title.includes(\\"Dosa Lane\\")","The title of the page should be Dosa Lane","Page ka title Dosa Lane ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Order a dosa\\")","The button Order a dosa is missing.","Button Order a dosa nahi mila."],["js:has(\\"Batter ground every night, griddles hot before the sun.\\")","This sentence is missing: Batter ground every night, griddles hot before the sun.","Ye vaakya nahi mila: Batter ground every night, griddles hot before the sun."],["js:SRC.includes('photos/cookbook.jpg')","Use the photo photos/cookbook.jpg","Photo photos/cookbook.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Stone ground\\") && has(\\"Rice and lentils rest for twelve hours.\\")","Missing: the point \\"Stone ground\\" as a heading with its text.","Nahi mila: point \\"Stone ground\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Forty kinds\\") && has(\\"From plain to pineapple.\\")","Missing: the point \\"Forty kinds\\" as a heading with its text.","Nahi mila: point \\"Forty kinds\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Family of cooks\\") && has(\\"Third generation at the same griddle.\\")","Missing: the point \\"Family of cooks\\" as a heading with its text.","Nahi mila: point \\"Family of cooks\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Plain dosa\\") && has(\\"₹50\\")","Missing under What it costs: Plain dosa, ₹50","What it costs mein nahi mila: Plain dosa, ₹50"],["js:has(\\"Masala dosa\\") && has(\\"₹80\\")","Missing under What it costs: Masala dosa, ₹80","What it costs mein nahi mila: Masala dosa, ₹80"],["js:has(\\"Pineapple dosa\\") && has(\\"₹110\\")","Missing under What it costs: Pineapple dosa, ₹110","What it costs mein nahi mila: Pineapple dosa, ₹110"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@dosalane.example')","The footer needs a mail link to hello@dosalane.example","Footer mein hello@dosalane.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5b2e')","Use the main colour #ff5b2e","Mukhya rang #ff5b2e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dosa Lane</title>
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
    <strong>Dosa Lane</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Crisp at seven in the morning</h1>
      <p>Batter ground every night, griddles hot before the sun.</p>
      <a class="btn" href="#more">Order a dosa</a>
    </div>
    <img class="photo" src="photos/cookbook.jpg" alt="Old cookbook and spices on a table">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Stone ground</h2>
      <p>Rice and lentils rest for twelve hours.</p>
    </article>
    <article>
      <h2>Forty kinds</h2>
      <p>From plain to pineapple.</p>
    </article>
    <article>
      <h2>Family of cooks</h2>
      <p>Third generation at the same griddle.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Plain dosa</td><td>₹50</td></tr>
      <tr><td>Masala dosa</td><td>₹80</td></tr>
      <tr><td>Pineapple dosa</td><td>₹110</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Dosa Lane</p>
    <a href="mailto:hello@dosalane.example">hello@dosalane.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Berry and Batch', hi: 'Berry and Batch' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Berry and Batch** (a place to eat). Look: pastel colours, very round. Main colour \`#ff5d9e\` on \`#fff0f6\`. First screen: everything in the middle, the photo stands in an arch like a window.

- Title of the page: \`Berry and Batch\`. A \`nav\` with the name and three links.
- \`h1\`: \`Jam that remembers summer\`, below it \`Fruit from the hills, cooked in copper pots the same day.\` and the button \`Taste the jars\`.
- Photo: \`photos/strawberry.jpg\`.
- Three points, each with a heading:
  - **Picked by hand**: Only fruit that falls off when you touch it.
  - **Less sugar**: You taste the berry first.
  - **Small jars**: Finished before you get bored.
- A price list under the heading \`What it costs\`:
  - **Strawberry**: ₹260
  - **Litchi and rose**: ₹290
  - **Orange with pepper**: ₹250
- A \`footer\` with the mail address \`hello@berryandbatch.example\`.`, hi: `**Berry and Batch** (khaane ki jagah). Look: pastel rang, bahut gol. Mukhya rang \`#ff5d9e\`, zameen \`#fff0f6\`. Pehli screen: sab beech mein, photo khidki jaisi mehraab mein.

- Page ka title: \`Berry and Batch\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Jam that remembers summer\`, neeche \`Fruit from the hills, cooked in copper pots the same day.\` aur button \`Taste the jars\`.
- Photo: \`photos/strawberry.jpg\`.
- Teen points, har ek heading ke saath:
  - **Picked by hand**: Only fruit that falls off when you touch it.
  - **Less sugar**: You taste the berry first.
  - **Small jars**: Finished before you get bored.
- Heading \`What it costs\` ke neeche price list:
  - **Strawberry**: ₹260
  - **Litchi and rose**: ₹290
  - **Orange with pepper**: ₹250
- \`footer\` mein mail address \`hello@berryandbatch.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Jam that remembers summer",["js:document.title.includes(\\"Berry and Batch\\")","The title of the page should be Berry and Batch","Page ka title Berry and Batch ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Taste the jars\\")","The button Taste the jars is missing.","Button Taste the jars nahi mila."],["js:has(\\"Fruit from the hills, cooked in copper pots the same day.\\")","This sentence is missing: Fruit from the hills, cooked in copper pots the same day.","Ye vaakya nahi mila: Fruit from the hills, cooked in copper pots the same day."],["js:SRC.includes('photos/strawberry.jpg')","Use the photo photos/strawberry.jpg","Photo photos/strawberry.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Picked by hand\\") && has(\\"Only fruit that falls off when you touch it.\\")","Missing: the point \\"Picked by hand\\" as a heading with its text.","Nahi mila: point \\"Picked by hand\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Less sugar\\") && has(\\"You taste the berry first.\\")","Missing: the point \\"Less sugar\\" as a heading with its text.","Nahi mila: point \\"Less sugar\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Small jars\\") && has(\\"Finished before you get bored.\\")","Missing: the point \\"Small jars\\" as a heading with its text.","Nahi mila: point \\"Small jars\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Strawberry\\") && has(\\"₹260\\")","Missing under What it costs: Strawberry, ₹260","What it costs mein nahi mila: Strawberry, ₹260"],["js:has(\\"Litchi and rose\\") && has(\\"₹290\\")","Missing under What it costs: Litchi and rose, ₹290","What it costs mein nahi mila: Litchi and rose, ₹290"],["js:has(\\"Orange with pepper\\") && has(\\"₹250\\")","Missing under What it costs: Orange with pepper, ₹250","What it costs mein nahi mila: Orange with pepper, ₹250"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@berryandbatch.example')","The footer needs a mail link to hello@berryandbatch.example","Footer mein hello@berryandbatch.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5d9e')","Use the main colour #ff5d9e","Mukhya rang #ff5d9e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Berry and Batch</title>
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
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #ff5d9e; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #ff5d9e; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #ffd9e8; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Berry and Batch</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Jam that remembers summer</h1>
    <img class="photo" src="photos/strawberry.jpg" alt="Strawberries on a pink plate">
    <p>Fruit from the hills, cooked in copper pots the same day.</p>
    <a class="btn" href="#more">Taste the jars</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Picked by hand</h2>
      <p>Only fruit that falls off when you touch it.</p>
    </article>
    <article>
      <h2>Less sugar</h2>
      <p>You taste the berry first.</p>
    </article>
    <article>
      <h2>Small jars</h2>
      <p>Finished before you get bored.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Strawberry</td><td>₹260</td></tr>
      <tr><td>Litchi and rose</td><td>₹290</td></tr>
      <tr><td>Orange with pepper</td><td>₹250</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Berry and Batch</p>
    <a href="mailto:hello@berryandbatch.example">hello@berryandbatch.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Casa Croissant', hi: 'Casa Croissant' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Casa Croissant** (a place to eat). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Casa Croissant\`. A \`nav\` with the name and three links.
- \`h1\`: \`Butter, folded eighty-one times\`, below it \`A bakery that sleeps when you wake up.\` and the button \`What is warm now\`.
- Photo: \`photos/croissant.jpg\`.
- Three points, each with a heading:
  - **Three days**: That long the dough takes.
  - **French butter**: Flour from Punjab.
  - **Sold out by ten**: Come early, or tomorrow.
- The opening hours under the heading \`When we are open\`:
  - **Tuesday to Friday**: 6 to 13
  - **Saturday**: 6 to 15
  - **Sunday and Monday**: closed
- A \`footer\` with the mail address \`hello@casacroissant.example\`.`, hi: `**Casa Croissant** (khaane ki jagah). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Casa Croissant\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Butter, folded eighty-one times\`, neeche \`A bakery that sleeps when you wake up.\` aur button \`What is warm now\`.
- Photo: \`photos/croissant.jpg\`.
- Teen points, har ek heading ke saath:
  - **Three days**: That long the dough takes.
  - **French butter**: Flour from Punjab.
  - **Sold out by ten**: Come early, or tomorrow.
- Heading \`When we are open\` ke neeche khulne ka samay:
  - **Tuesday to Friday**: 6 to 13
  - **Saturday**: 6 to 15
  - **Sunday and Monday**: closed
- \`footer\` mein mail address \`hello@casacroissant.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Butter, folded eighty-one times",["js:document.title.includes(\\"Casa Croissant\\")","The title of the page should be Casa Croissant","Page ka title Casa Croissant ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"What is warm now\\")","The button What is warm now is missing.","Button What is warm now nahi mila."],["js:has(\\"A bakery that sleeps when you wake up.\\")","This sentence is missing: A bakery that sleeps when you wake up.","Ye vaakya nahi mila: A bakery that sleeps when you wake up."],["js:SRC.includes('photos/croissant.jpg')","Use the photo photos/croissant.jpg","Photo photos/croissant.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Three days\\") && has(\\"That long the dough takes.\\")","Missing: the point \\"Three days\\" as a heading with its text.","Nahi mila: point \\"Three days\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"French butter\\") && has(\\"Flour from Punjab.\\")","Missing: the point \\"French butter\\" as a heading with its text.","Nahi mila: point \\"French butter\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Sold out by ten\\") && has(\\"Come early, or tomorrow.\\")","Missing: the point \\"Sold out by ten\\" as a heading with its text.","Nahi mila: point \\"Sold out by ten\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"When we are open\\")","The heading When we are open is missing.","Heading When we are open nahi mili."],["js:has(\\"Tuesday to Friday\\") && has(\\"6 to 13\\")","Missing under When we are open: Tuesday to Friday, 6 to 13","When we are open mein nahi mila: Tuesday to Friday, 6 to 13"],["js:has(\\"Saturday\\") && has(\\"6 to 15\\")","Missing under When we are open: Saturday, 6 to 15","When we are open mein nahi mila: Saturday, 6 to 15"],["js:has(\\"Sunday and Monday\\") && has(\\"closed\\")","Missing under When we are open: Sunday and Monday, closed","When we are open mein nahi mila: Sunday and Monday, closed"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@casacroissant.example')","The footer needs a mail link to hello@casacroissant.example","Footer mein hello@casacroissant.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Casa Croissant</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f7f0e4; color: #2b211a; font: 18px/1.6 Georgia, "Times New Roman", serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 4px; background: #b4532a; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/croissant.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 4px; background: #eadfcb; }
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
    <strong>Casa Croissant</strong>
    <a href="#more">About</a>
    <a href="#info">When we are open</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Butter, folded eighty-one times</h1>
    <p>A bakery that sleeps when you wake up.</p>
    <a class="btn" href="#more">What is warm now</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Three days</h2>
      <p>That long the dough takes.</p>
    </article>
    <article class="box">
      <h2>French butter</h2>
      <p>Flour from Punjab.</p>
    </article>
    <article class="box">
      <h2>Sold out by ten</h2>
      <p>Come early, or tomorrow.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>When we are open</h2>
    <dl class="hours">
      <div><dt>Tuesday to Friday</dt><dd>6 to 13</dd></div>
      <div><dt>Saturday</dt><dd>6 to 15</dd></div>
      <div><dt>Sunday and Monday</dt><dd>closed</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Casa Croissant</p>
    <a href="mailto:hello@casacroissant.example">hello@casacroissant.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Blue Bowl', hi: 'Blue Bowl' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Blue Bowl** (a place to eat). Look: light, airy, sea blue. Main colour \`#0f8fb5\` on \`#f3f9fb\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Blue Bowl\`. A \`nav\` with the name and three links.
- \`h1\`: \`Lunch that lets you work afterwards\`, below it \`Grains, greens and something crunchy, in ten minutes.\` and the button \`Build a bowl\`.
- Photo: \`photos/blueberry.jpg\`.
- Three points, each with a heading:
  - **Weighed for you**: Every bowl shows its numbers.
  - **Local greens**: From twenty kilometres around.
  - **Bowls come back**: Return five, get one free.
- Questions that unfold under the heading \`Good to know\`:
  - **Is it vegan?** Eleven of fourteen bowls are.
  - **Do you deliver?** Up to four kilometres.
  - **Can I change things?** Everything except the kindness.
- A \`footer\` with the mail address \`hello@bluebowl.example\`.`, hi: `**Blue Bowl** (khaane ki jagah). Look: halka, hawadar, samundari neela. Mukhya rang \`#0f8fb5\`, zameen \`#f3f9fb\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Blue Bowl\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Lunch that lets you work afterwards\`, neeche \`Grains, greens and something crunchy, in ten minutes.\` aur button \`Build a bowl\`.
- Photo: \`photos/blueberry.jpg\`.
- Teen points, har ek heading ke saath:
  - **Weighed for you**: Every bowl shows its numbers.
  - **Local greens**: From twenty kilometres around.
  - **Bowls come back**: Return five, get one free.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Is it vegan?** Eleven of fourteen bowls are.
  - **Do you deliver?** Up to four kilometres.
  - **Can I change things?** Everything except the kindness.
- \`footer\` mein mail address \`hello@bluebowl.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Lunch that lets you work afterwards",["js:document.title.includes(\\"Blue Bowl\\")","The title of the page should be Blue Bowl","Page ka title Blue Bowl ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Build a bowl\\")","The button Build a bowl is missing.","Button Build a bowl nahi mila."],["js:has(\\"Grains, greens and something crunchy, in ten minutes.\\")","This sentence is missing: Grains, greens and something crunchy, in ten minutes.","Ye vaakya nahi mila: Grains, greens and something crunchy, in ten minutes."],["js:SRC.includes('photos/blueberry.jpg')","Use the photo photos/blueberry.jpg","Photo photos/blueberry.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Weighed for you\\") && has(\\"Every bowl shows its numbers.\\")","Missing: the point \\"Weighed for you\\" as a heading with its text.","Nahi mila: point \\"Weighed for you\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Local greens\\") && has(\\"From twenty kilometres around.\\")","Missing: the point \\"Local greens\\" as a heading with its text.","Nahi mila: point \\"Local greens\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Bowls come back\\") && has(\\"Return five, get one free.\\")","Missing: the point \\"Bowls come back\\" as a heading with its text.","Nahi mila: point \\"Bowls come back\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Is it vegan?\\") && has(\\"Eleven of fourteen bowls are.\\")","Missing under Good to know: Is it vegan?, Eleven of fourteen bowls are.","Good to know mein nahi mila: Is it vegan?, Eleven of fourteen bowls are."],["js:has(\\"Do you deliver?\\") && has(\\"Up to four kilometres.\\")","Missing under Good to know: Do you deliver?, Up to four kilometres.","Good to know mein nahi mila: Do you deliver?, Up to four kilometres."],["js:has(\\"Can I change things?\\") && has(\\"Everything except the kindness.\\")","Missing under Good to know: Can I change things?, Everything except the kindness.","Good to know mein nahi mila: Can I change things?, Everything except the kindness."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@bluebowl.example')","The footer needs a mail link to hello@bluebowl.example","Footer mein hello@bluebowl.example ka mail link ho"],["js:SRC.toLowerCase().includes('#0f8fb5')","Use the main colour #0f8fb5","Mukhya rang #0f8fb5 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Blue Bowl</title>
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
    <strong>Blue Bowl</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Lunch that lets you work afterwards</h1>
      <p>Grains, greens and something crunchy, in ten minutes.</p>
      <a class="btn" href="#more">Build a bowl</a>
    </div>
    <img class="photo" src="photos/blueberry.jpg" alt="Blueberries">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Weighed for you</h2>
      <p>Every bowl shows its numbers.</p>
    </article>
    <article>
      <h2>Local greens</h2>
      <p>From twenty kilometres around.</p>
    </article>
    <article>
      <h2>Bowls come back</h2>
      <p>Return five, get one free.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Is it vegan?</summary><p>Eleven of fourteen bowls are.</p></details>
    <details name="faq"><summary>Do you deliver?</summary><p>Up to four kilometres.</p></details>
    <details name="faq"><summary>Can I change things?</summary><p>Everything except the kindness.</p></details>
  </section>
  <footer id="contact">
    <p>Blue Bowl</p>
    <a href="mailto:hello@bluebowl.example">hello@bluebowl.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Chai Point Zero', hi: 'Chai Point Zero' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Chai Point Zero** (a place to eat). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Chai Point Zero\`. A \`nav\` with the name and three links.
- \`h1\`: \`The first stop of the night bus\`, below it \`Ginger, cardamom and a bench under a yellow lamp.\` and the button \`How we brew\`.
- Photo: \`photos/cup.jpg\`.
- Three points, each with a heading:
  - **Boiled three times**: Never four.
  - **Open all night**: The lamp has not been off since 1988.
  - **Clay cups**: Back to the earth after the last sip.
- A price list under the heading \`What it costs\`:
  - **Ginger chai**: ₹20
  - **Masala chai**: ₹25
  - **Bun with butter**: ₹30
- A \`footer\` with the mail address \`hello@chaipointzero.example\`.`, hi: `**Chai Point Zero** (khaane ki jagah). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Chai Point Zero\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`The first stop of the night bus\`, neeche \`Ginger, cardamom and a bench under a yellow lamp.\` aur button \`How we brew\`.
- Photo: \`photos/cup.jpg\`.
- Teen points, har ek heading ke saath:
  - **Boiled three times**: Never four.
  - **Open all night**: The lamp has not been off since 1988.
  - **Clay cups**: Back to the earth after the last sip.
- Heading \`What it costs\` ke neeche price list:
  - **Ginger chai**: ₹20
  - **Masala chai**: ₹25
  - **Bun with butter**: ₹30
- \`footer\` mein mail address \`hello@chaipointzero.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=The first stop of the night bus",["js:document.title.includes(\\"Chai Point Zero\\")","The title of the page should be Chai Point Zero","Page ka title Chai Point Zero ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"How we brew\\")","The button How we brew is missing.","Button How we brew nahi mila."],["js:has(\\"Ginger, cardamom and a bench under a yellow lamp.\\")","This sentence is missing: Ginger, cardamom and a bench under a yellow lamp.","Ye vaakya nahi mila: Ginger, cardamom and a bench under a yellow lamp."],["js:SRC.includes('photos/cup.jpg')","Use the photo photos/cup.jpg","Photo photos/cup.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Boiled three times\\") && has(\\"Never four.\\")","Missing: the point \\"Boiled three times\\" as a heading with its text.","Nahi mila: point \\"Boiled three times\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Open all night\\") && has(\\"The lamp has not been off since 1988.\\")","Missing: the point \\"Open all night\\" as a heading with its text.","Nahi mila: point \\"Open all night\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Clay cups\\") && has(\\"Back to the earth after the last sip.\\")","Missing: the point \\"Clay cups\\" as a heading with its text.","Nahi mila: point \\"Clay cups\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Ginger chai\\") && has(\\"₹20\\")","Missing under What it costs: Ginger chai, ₹20","What it costs mein nahi mila: Ginger chai, ₹20"],["js:has(\\"Masala chai\\") && has(\\"₹25\\")","Missing under What it costs: Masala chai, ₹25","What it costs mein nahi mila: Masala chai, ₹25"],["js:has(\\"Bun with butter\\") && has(\\"₹30\\")","Missing under What it costs: Bun with butter, ₹30","What it costs mein nahi mila: Bun with butter, ₹30"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@chaipointzero.example')","The footer needs a mail link to hello@chaipointzero.example","Footer mein hello@chaipointzero.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chai Point Zero</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff4e8; color: #43201a; font: 18px/1.6 "Avenir Next", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #f0562f; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 20px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/cup.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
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
    <strong>Chai Point Zero</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>The first stop of the night bus</h1>
    <p>Ginger, cardamom and a bench under a yellow lamp.</p>
    <a class="btn" href="#more">How we brew</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Boiled three times</h2>
      <p>Never four.</p>
    </article>
    <article>
      <h2>Open all night</h2>
      <p>The lamp has not been off since 1988.</p>
    </article>
    <article>
      <h2>Clay cups</h2>
      <p>Back to the earth after the last sip.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Ginger chai</td><td>₹20</td></tr>
      <tr><td>Masala chai</td><td>₹25</td></tr>
      <tr><td>Bun with butter</td><td>₹30</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Chai Point Zero</p>
    <a href="mailto:hello@chaipointzero.example">hello@chaipointzero.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Table Nineteen', hi: 'Table Nineteen' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Table Nineteen** (a place to eat). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Table Nineteen\`. A \`nav\` with the name and three links.
- \`h1\`: \`Nineteen guests, one long table\`, below it \`Everybody eats the same, everybody talks to strangers.\` and the button \`Book a chair\`.
- Photo: \`photos/cafe.jpg\`.
- Three points, each with a heading:
  - **One menu**: Seven plates, told by the cook.
  - **One evening**: Doors close at eight.
  - **One table**: Cut from a single mango tree.
- Questions that unfold under the heading \`Good to know\`:
  - **Can I come alone?** Best of all.
  - **I do not eat meat?** Tell us two days before.
  - **How long does it take?** Three hours, if you are quick.
- A \`footer\` with the mail address \`hello@tablenineteen.example\`.`, hi: `**Table Nineteen** (khaane ki jagah). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Table Nineteen\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Nineteen guests, one long table\`, neeche \`Everybody eats the same, everybody talks to strangers.\` aur button \`Book a chair\`.
- Photo: \`photos/cafe.jpg\`.
- Teen points, har ek heading ke saath:
  - **One menu**: Seven plates, told by the cook.
  - **One evening**: Doors close at eight.
  - **One table**: Cut from a single mango tree.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Can I come alone?** Best of all.
  - **I do not eat meat?** Tell us two days before.
  - **How long does it take?** Three hours, if you are quick.
- \`footer\` mein mail address \`hello@tablenineteen.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Nineteen guests, one long table",["js:document.title.includes(\\"Table Nineteen\\")","The title of the page should be Table Nineteen","Page ka title Table Nineteen ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Book a chair\\")","The button Book a chair is missing.","Button Book a chair nahi mila."],["js:has(\\"Everybody eats the same, everybody talks to strangers.\\")","This sentence is missing: Everybody eats the same, everybody talks to strangers.","Ye vaakya nahi mila: Everybody eats the same, everybody talks to strangers."],["js:SRC.includes('photos/cafe.jpg')","Use the photo photos/cafe.jpg","Photo photos/cafe.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One menu\\") && has(\\"Seven plates, told by the cook.\\")","Missing: the point \\"One menu\\" as a heading with its text.","Nahi mila: point \\"One menu\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One evening\\") && has(\\"Doors close at eight.\\")","Missing: the point \\"One evening\\" as a heading with its text.","Nahi mila: point \\"One evening\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One table\\") && has(\\"Cut from a single mango tree.\\")","Missing: the point \\"One table\\" as a heading with its text.","Nahi mila: point \\"One table\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Can I come alone?\\") && has(\\"Best of all.\\")","Missing under Good to know: Can I come alone?, Best of all.","Good to know mein nahi mila: Can I come alone?, Best of all."],["js:has(\\"I do not eat meat?\\") && has(\\"Tell us two days before.\\")","Missing under Good to know: I do not eat meat?, Tell us two days before.","Good to know mein nahi mila: I do not eat meat?, Tell us two days before."],["js:has(\\"How long does it take?\\") && has(\\"Three hours, if you are quick.\\")","Missing under Good to know: How long does it take?, Three hours, if you are quick.","Good to know mein nahi mila: How long does it take?, Three hours, if you are quick."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@tablenineteen.example')","The footer needs a mail link to hello@tablenineteen.example","Footer mein hello@tablenineteen.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Table Nineteen</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0c0c0e; color: #f2f0ec; font: 18px/1.6 "Helvetica Neue", Arial, sans-serif; }
    h1, h2, h3 { font-weight: 200; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #c9a45c; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/cafe.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 0; background: #1a1a1e; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    details { border-bottom: 1px solid #c9a45c; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #1a1a1e; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1, h2 { letter-spacing: -0.03em; }
  </style>
</head>
<body>
  <nav>
    <strong>Table Nineteen</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Nineteen guests, one long table</h1>
    <p>Everybody eats the same, everybody talks to strangers.</p>
    <a class="btn" href="#more">Book a chair</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>One menu</h2>
      <p>Seven plates, told by the cook.</p>
    </article>
    <article class="box">
      <h2>One evening</h2>
      <p>Doors close at eight.</p>
    </article>
    <article class="box">
      <h2>One table</h2>
      <p>Cut from a single mango tree.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Can I come alone?</summary><p>Best of all.</p></details>
    <details name="faq"><summary>I do not eat meat?</summary><p>Tell us two days before.</p></details>
    <details name="faq"><summary>How long does it take?</summary><p>Three hours, if you are quick.</p></details>
  </section>
  <footer id="contact">
    <p>Table Nineteen</p>
    <a href="mailto:hello@tablenineteen.example">hello@tablenineteen.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Green Gram', hi: 'Green Gram' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Green Gram** (a place to eat). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: a wide photo, and a card with the text that overlaps it.

- Title of the page: \`Green Gram\`. A \`nav\` with the name and three links.
- \`h1\`: \`Food from the first garden\`, below it \`A kitchen that grows its own lunch on the roof.\` and the button \`Walk the garden\`.
- Photo: \`photos/larch.jpg\`.
- Three points, each with a heading:
  - **Roof garden**: Sixty beds above the kitchen.
  - **Soup of the day**: Whatever was ripe at nine.
  - **Compost club**: Bring peels, take soil.
- Three big numbers under the heading \`In numbers\`:
  - **60**: garden beds
  - **23**: vegetables
  - **0**: freezers
- A \`footer\` with the mail address \`hello@greengram.example\`.`, hi: `**Green Gram** (khaane ki jagah). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: chaudi photo, aur text ka card jo uspar chadha hai.

- Page ka title: \`Green Gram\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Food from the first garden\`, neeche \`A kitchen that grows its own lunch on the roof.\` aur button \`Walk the garden\`.
- Photo: \`photos/larch.jpg\`.
- Teen points, har ek heading ke saath:
  - **Roof garden**: Sixty beds above the kitchen.
  - **Soup of the day**: Whatever was ripe at nine.
  - **Compost club**: Bring peels, take soil.
- Heading \`In numbers\` ke neeche teen bade number:
  - **60**: garden beds
  - **23**: vegetables
  - **0**: freezers
- \`footer\` mein mail address \`hello@greengram.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Food from the first garden",["js:document.title.includes(\\"Green Gram\\")","The title of the page should be Green Gram","Page ka title Green Gram ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Walk the garden\\")","The button Walk the garden is missing.","Button Walk the garden nahi mila."],["js:has(\\"A kitchen that grows its own lunch on the roof.\\")","This sentence is missing: A kitchen that grows its own lunch on the roof.","Ye vaakya nahi mila: A kitchen that grows its own lunch on the roof."],["js:SRC.includes('photos/larch.jpg')","Use the photo photos/larch.jpg","Photo photos/larch.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Roof garden\\") && has(\\"Sixty beds above the kitchen.\\")","Missing: the point \\"Roof garden\\" as a heading with its text.","Nahi mila: point \\"Roof garden\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Soup of the day\\") && has(\\"Whatever was ripe at nine.\\")","Missing: the point \\"Soup of the day\\" as a heading with its text.","Nahi mila: point \\"Soup of the day\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Compost club\\") && has(\\"Bring peels, take soil.\\")","Missing: the point \\"Compost club\\" as a heading with its text.","Nahi mila: point \\"Compost club\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"60\\") && has(\\"garden beds\\")","Missing under In numbers: 60, garden beds","In numbers mein nahi mila: 60, garden beds"],["js:has(\\"23\\") && has(\\"vegetables\\")","Missing under In numbers: 23, vegetables","In numbers mein nahi mila: 23, vegetables"],["js:has(\\"0\\") && has(\\"freezers\\")","Missing under In numbers: 0, freezers","In numbers mein nahi mila: 0, freezers"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@greengram.example')","The footer needs a mail link to hello@greengram.example","Footer mein hello@greengram.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Green Gram</title>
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
    .feat article { border-top: 2px solid #4e8a55; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #4e8a55; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #dbe7d5; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Green Gram</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <img class="photo" src="photos/larch.jpg" alt="Yellow larch trees">
    <div class="box">
      <h1>Food from the first garden</h1>
      <p>A kitchen that grows its own lunch on the roof.</p>
      <a class="btn" href="#more">Walk the garden</a>
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Roof garden</h2>
      <p>Sixty beds above the kitchen.</p>
    </article>
    <article>
      <h2>Soup of the day</h2>
      <p>Whatever was ripe at nine.</p>
    </article>
    <article>
      <h2>Compost club</h2>
      <p>Bring peels, take soil.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>60</dt><dd>garden beds</dd></div>
      <div><dt>23</dt><dd>vegetables</dd></div>
      <div><dt>0</dt><dd>freezers</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Green Gram</p>
    <a href="mailto:hello@greengram.example">hello@greengram.example</a>
  </footer>
</body>
</html>` } },
  ],
};
