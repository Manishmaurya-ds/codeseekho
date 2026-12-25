export default {
  id: 'lib-travel-1',
  title: { en: 'Websites: Travel 1', hi: 'Websites: Safar 1' },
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
    { h: { en: 'Slow Trails', hi: 'Slow Trails' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Slow Trails** (travel). Look: quiet greens, round arches. Main colour \`#4e8a55\` on \`#eef3ea\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Slow Trails\`. A \`nav\` with the name and three links.
- \`h1\`: \`Walk slowly, see everything\`, below it \`Small groups, old paths, quiet mornings.\` and the button \`See the walks\`.
- Photo: \`photos/hills-fog.jpg\` and \`photos/forest.jpg\`.
- Three points, each with a heading:
  - **Eight people**: And one who knows the birds.
  - **Twelve kilometres**: Never more a day.
  - **Beds, not tents**: And dry socks.
- A price list under the heading \`What it costs\`:
  - **Two days**: ₹5,200
  - **Five days**: ₹13,500
  - **Birds only**: ₹1,800
- A \`footer\` with the mail address \`hello@slowtrails.example\`.`, hi: `**Slow Trails** (safar). Look: shaant hara, gol mehraab. Mukhya rang \`#4e8a55\`, zameen \`#eef3ea\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Slow Trails\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Walk slowly, see everything\`, neeche \`Small groups, old paths, quiet mornings.\` aur button \`See the walks\`.
- Photo: \`photos/hills-fog.jpg\` aur \`photos/forest.jpg\`.
- Teen points, har ek heading ke saath:
  - **Eight people**: And one who knows the birds.
  - **Twelve kilometres**: Never more a day.
  - **Beds, not tents**: And dry socks.
- Heading \`What it costs\` ke neeche price list:
  - **Two days**: ₹5,200
  - **Five days**: ₹13,500
  - **Birds only**: ₹1,800
- \`footer\` mein mail address \`hello@slowtrails.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Walk slowly, see everything",["js:document.title.includes(\\"Slow Trails\\")","The title of the page should be Slow Trails","Page ka title Slow Trails ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See the walks\\")","The button See the walks is missing.","Button See the walks nahi mila."],["js:has(\\"Small groups, old paths, quiet mornings.\\")","This sentence is missing: Small groups, old paths, quiet mornings.","Ye vaakya nahi mila: Small groups, old paths, quiet mornings."],["js:SRC.includes('photos/hills-fog.jpg')","Use the photo photos/hills-fog.jpg","Photo photos/hills-fog.jpg lagao"],["js:SRC.includes('photos/forest.jpg')","Use the photo photos/forest.jpg","Photo photos/forest.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Eight people\\") && has(\\"And one who knows the birds.\\")","Missing: the point \\"Eight people\\" as a heading with its text.","Nahi mila: point \\"Eight people\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Twelve kilometres\\") && has(\\"Never more a day.\\")","Missing: the point \\"Twelve kilometres\\" as a heading with its text.","Nahi mila: point \\"Twelve kilometres\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Beds, not tents\\") && has(\\"And dry socks.\\")","Missing: the point \\"Beds, not tents\\" as a heading with its text.","Nahi mila: point \\"Beds, not tents\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Two days\\") && has(\\"₹5,200\\")","Missing under What it costs: Two days, ₹5,200","What it costs mein nahi mila: Two days, ₹5,200"],["js:has(\\"Five days\\") && has(\\"₹13,500\\")","Missing under What it costs: Five days, ₹13,500","What it costs mein nahi mila: Five days, ₹13,500"],["js:has(\\"Birds only\\") && has(\\"₹1,800\\")","Missing under What it costs: Birds only, ₹1,800","What it costs mein nahi mila: Birds only, ₹1,800"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@slowtrails.example')","The footer needs a mail link to hello@slowtrails.example","Footer mein hello@slowtrails.example ka mail link ho"],["js:SRC.toLowerCase().includes('#4e8a55')","Use the main colour #4e8a55","Mukhya rang #4e8a55 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #eef3ea; color: #1f3527; font: 18px/1.6 Georgia, serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #4e8a55; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 22px; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 22px; background: #dbe7d5; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 20px; }
    td { padding: 16px 0; border-bottom: 1px solid #4e8a55; }
    td:last-child { text-align: right; font-variant-numeric: tabular-nums; }
    footer { padding: 40px 20px; text-align: center; background: #dbe7d5; }
    footer a { color: inherit; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <nav>
    <strong>Slow Trails</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Walk slowly, see everything</h1>
      <p>Small groups, old paths, quiet mornings.</p>
      <a class="btn" href="#more">See the walks</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/hills-fog.jpg" alt="Mountains in the fog">
      <img class="photo" src="photos/forest.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Eight people</h2>
      <p>And one who knows the birds.</p>
    </article>
    <article class="box">
      <h2>Twelve kilometres</h2>
      <p>Never more a day.</p>
    </article>
    <article class="box">
      <h2>Beds, not tents</h2>
      <p>And dry socks.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Two days</td><td>₹5,200</td></tr>
      <tr><td>Five days</td><td>₹13,500</td></tr>
      <tr><td>Birds only</td><td>₹1,800</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Slow Trails</p>
    <a href="mailto:hello@slowtrails.example">hello@slowtrails.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Night Train Club', hi: 'Night Train Club' } },
    { result: 1, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Night Train Club** (travel). Look: black, thin letters, much space. Main colour \`#c9a45c\` on \`#0c0c0e\`. First screen: a very big headline over the whole width, below it a wide photo.

- Title of the page: \`Night Train Club\`. A \`nav\` with the name and three links.
- \`h1\`: \`The hotel that arrives\`, below it \`We plan journeys where the bed does the travelling.\` and the button \`Choose a line\`.
- Photo: \`photos/city.jpg\`.
- Three points, each with a heading:
  - **Lower berths**: We know how to get them.
  - **Breakfast stops**: Marked on the map.
  - **No airport**: Not even once.
- The way in three steps under the heading \`How it goes\`:
  - **Tell us how many nights**
  - **We send three routes**
  - **You sleep, we count the stations**
- A \`footer\` with the mail address \`hello@nighttrainclub.example\`.`, hi: `**Night Train Club** (safar). Look: kaala, patle akshar, bahut jagah. Mukhya rang \`#c9a45c\`, zameen \`#0c0c0e\`. Pehli screen: poori chaudai mein bahut badi headline, neeche chaudi photo.

- Page ka title: \`Night Train Club\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`The hotel that arrives\`, neeche \`We plan journeys where the bed does the travelling.\` aur button \`Choose a line\`.
- Photo: \`photos/city.jpg\`.
- Teen points, har ek heading ke saath:
  - **Lower berths**: We know how to get them.
  - **Breakfast stops**: Marked on the map.
  - **No airport**: Not even once.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Tell us how many nights**
  - **We send three routes**
  - **You sleep, we count the stations**
- \`footer\` mein mail address \`hello@nighttrainclub.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=The hotel that arrives",["js:document.title.includes(\\"Night Train Club\\")","The title of the page should be Night Train Club","Page ka title Night Train Club ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Choose a line\\")","The button Choose a line is missing.","Button Choose a line nahi mila."],["js:has(\\"We plan journeys where the bed does the travelling.\\")","This sentence is missing: We plan journeys where the bed does the travelling.","Ye vaakya nahi mila: We plan journeys where the bed does the travelling."],["js:SRC.includes('photos/city.jpg')","Use the photo photos/city.jpg","Photo photos/city.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Lower berths\\") && has(\\"We know how to get them.\\")","Missing: the point \\"Lower berths\\" as a heading with its text.","Nahi mila: point \\"Lower berths\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Breakfast stops\\") && has(\\"Marked on the map.\\")","Missing: the point \\"Breakfast stops\\" as a heading with its text.","Nahi mila: point \\"Breakfast stops\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"No airport\\") && has(\\"Not even once.\\")","Missing: the point \\"No airport\\" as a heading with its text.","Nahi mila: point \\"No airport\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Tell us how many nights\\")","Missing under How it goes: Tell us how many nights","How it goes mein nahi mila: Tell us how many nights"],["js:has(\\"We send three routes\\")","Missing under How it goes: We send three routes","How it goes mein nahi mila: We send three routes"],["js:has(\\"You sleep, we count the stations\\")","Missing under How it goes: You sleep, we count the stations","How it goes mein nahi mila: You sleep, we count the stations"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@nighttrainclub.example')","The footer needs a mail link to hello@nighttrainclub.example","Footer mein hello@nighttrainclub.example ka mail link ho"],["js:SRC.toLowerCase().includes('#c9a45c')","Use the main colour #c9a45c","Mukhya rang #c9a45c lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Night Train Club</title>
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
    .feat article { border-top: 2px solid #c9a45c; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #c9a45c; color: #111111; }
    footer { padding: 40px 20px; text-align: center; background: #1a1a1e; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    h1, h2 { letter-spacing: -0.03em; }
  </style>
</head>
<body>
  <nav>
    <strong>Night Train Club</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>The hotel that arrives</h1>
    <div class="under">
      <p>We plan journeys where the bed does the travelling.</p>
      <a class="btn" href="#more">Choose a line</a>
    </div>
    <img class="photo" src="photos/city.jpg" alt="City from above">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Lower berths</h2>
      <p>We know how to get them.</p>
    </article>
    <article>
      <h2>Breakfast stops</h2>
      <p>Marked on the map.</p>
    </article>
    <article>
      <h2>No airport</h2>
      <p>Not even once.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Tell us how many nights</li>
      <li>We send three routes</li>
      <li>You sleep, we count the stations</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Night Train Club</p>
    <a href="mailto:hello@nighttrainclub.example">hello@nighttrainclub.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Island Hop', hi: 'Island Hop' } },
    { result: 2, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Island Hop** (travel). Look: light, airy, sea blue. Main colour \`#0f8fb5\` on \`#f3f9fb\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Island Hop\`. A \`nav\` with the name and three links.
- \`h1\`: \`Seven islands, one small boat\`, below it \`You swim to breakfast. The bags go by boat.\` and the button \`See the map\`.
- Photo: \`photos/sea.jpg\`.
- Three points, each with a heading:
  - **Seven islands**: Four have no name.
  - **Ten swimmers**: And one guide with a whistle.
  - **Slow lunch**: Under a net full of shade.
- Three big numbers under the heading \`In numbers\`:
  - **7**: islands
  - **10**: swimmers
  - **19**: kilometres
- A \`footer\` with the mail address \`hello@islandhop.example\`.`, hi: `**Island Hop** (safar). Look: halka, hawadar, samundari neela. Mukhya rang \`#0f8fb5\`, zameen \`#f3f9fb\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Island Hop\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Seven islands, one small boat\`, neeche \`You swim to breakfast. The bags go by boat.\` aur button \`See the map\`.
- Photo: \`photos/sea.jpg\`.
- Teen points, har ek heading ke saath:
  - **Seven islands**: Four have no name.
  - **Ten swimmers**: And one guide with a whistle.
  - **Slow lunch**: Under a net full of shade.
- Heading \`In numbers\` ke neeche teen bade number:
  - **7**: islands
  - **10**: swimmers
  - **19**: kilometres
- \`footer\` mein mail address \`hello@islandhop.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Seven islands, one small boat",["js:document.title.includes(\\"Island Hop\\")","The title of the page should be Island Hop","Page ka title Island Hop ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See the map\\")","The button See the map is missing.","Button See the map nahi mila."],["js:has(\\"You swim to breakfast. The bags go by boat.\\")","This sentence is missing: You swim to breakfast. The bags go by boat.","Ye vaakya nahi mila: You swim to breakfast. The bags go by boat."],["js:SRC.includes('photos/sea.jpg')","Use the photo photos/sea.jpg","Photo photos/sea.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Seven islands\\") && has(\\"Four have no name.\\")","Missing: the point \\"Seven islands\\" as a heading with its text.","Nahi mila: point \\"Seven islands\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Ten swimmers\\") && has(\\"And one guide with a whistle.\\")","Missing: the point \\"Ten swimmers\\" as a heading with its text.","Nahi mila: point \\"Ten swimmers\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Slow lunch\\") && has(\\"Under a net full of shade.\\")","Missing: the point \\"Slow lunch\\" as a heading with its text.","Nahi mila: point \\"Slow lunch\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"7\\") && has(\\"islands\\")","Missing under In numbers: 7, islands","In numbers mein nahi mila: 7, islands"],["js:has(\\"10\\") && has(\\"swimmers\\")","Missing under In numbers: 10, swimmers","In numbers mein nahi mila: 10, swimmers"],["js:has(\\"19\\") && has(\\"kilometres\\")","Missing under In numbers: 19, kilometres","In numbers mein nahi mila: 19, kilometres"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@islandhop.example')","The footer needs a mail link to hello@islandhop.example","Footer mein hello@islandhop.example ka mail link ho"],["js:SRC.toLowerCase().includes('#0f8fb5')","Use the main colour #0f8fb5","Mukhya rang #0f8fb5 lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Island Hop</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f3f9fb; color: #0c3347; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 300; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #0f8fb5; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/sea.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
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
    <strong>Island Hop</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Seven islands, one small boat</h1>
    <p>You swim to breakfast. The bags go by boat.</p>
    <a class="btn" href="#more">See the map</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Seven islands</h2>
      <p>Four have no name.</p>
    </article>
    <article>
      <h2>Ten swimmers</h2>
      <p>And one guide with a whistle.</p>
    </article>
    <article>
      <h2>Slow lunch</h2>
      <p>Under a net full of shade.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>7</dt><dd>islands</dd></div>
      <div><dt>10</dt><dd>swimmers</dd></div>
      <div><dt>19</dt><dd>kilometres</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Island Hop</p>
    <a href="mailto:hello@islandhop.example">hello@islandhop.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Chandra Lines', hi: 'Chandra Lines' } },
    { result: 3, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Chandra Lines** (travel). Look: dark blue with fine lines. Main colour \`#39d0ff\` on \`#07111f\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Chandra Lines\`. A \`nav\` with the name and three links.
- \`h1\`: \`Three days to the Moon\`, below it \`Leave on Friday, land on Monday, tell everybody.\` and the button \`Join the list\`.
- Photo: \`photos/moon.jpg\`.
- Three points, each with a heading:
  - **Six seats**: All of them at the window.
  - **One sixth**: That is what you weigh.
  - **Return ticket**: Included, we promise.
- Three big numbers under the heading \`In numbers\`:
  - **384400**: kilometres
  - **6**: seats
  - **3**: days
- A \`footer\` with the mail address \`hello@chandralines.example\`.`, hi: `**Chandra Lines** (safar). Look: gehra neela, patli lines. Mukhya rang \`#39d0ff\`, zameen \`#07111f\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Chandra Lines\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Three days to the Moon\`, neeche \`Leave on Friday, land on Monday, tell everybody.\` aur button \`Join the list\`.
- Photo: \`photos/moon.jpg\`.
- Teen points, har ek heading ke saath:
  - **Six seats**: All of them at the window.
  - **One sixth**: That is what you weigh.
  - **Return ticket**: Included, we promise.
- Heading \`In numbers\` ke neeche teen bade number:
  - **384400**: kilometres
  - **6**: seats
  - **3**: days
- \`footer\` mein mail address \`hello@chandralines.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Three days to the Moon",["js:document.title.includes(\\"Chandra Lines\\")","The title of the page should be Chandra Lines","Page ka title Chandra Lines ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Join the list\\")","The button Join the list is missing.","Button Join the list nahi mila."],["js:has(\\"Leave on Friday, land on Monday, tell everybody.\\")","This sentence is missing: Leave on Friday, land on Monday, tell everybody.","Ye vaakya nahi mila: Leave on Friday, land on Monday, tell everybody."],["js:SRC.includes('photos/moon.jpg')","Use the photo photos/moon.jpg","Photo photos/moon.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Six seats\\") && has(\\"All of them at the window.\\")","Missing: the point \\"Six seats\\" as a heading with its text.","Nahi mila: point \\"Six seats\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"One sixth\\") && has(\\"That is what you weigh.\\")","Missing: the point \\"One sixth\\" as a heading with its text.","Nahi mila: point \\"One sixth\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Return ticket\\") && has(\\"Included, we promise.\\")","Missing: the point \\"Return ticket\\" as a heading with its text.","Nahi mila: point \\"Return ticket\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"In numbers\\")","The heading In numbers is missing.","Heading In numbers nahi mili."],["js:has(\\"384400\\") && has(\\"kilometres\\")","Missing under In numbers: 384400, kilometres","In numbers mein nahi mila: 384400, kilometres"],["js:has(\\"6\\") && has(\\"seats\\")","Missing under In numbers: 6, seats","In numbers mein nahi mila: 6, seats"],["js:has(\\"3\\") && has(\\"days\\")","Missing under In numbers: 3, days","In numbers mein nahi mila: 3, days"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@chandralines.example')","The footer needs a mail link to hello@chandralines.example","Footer mein hello@chandralines.example ka mail link ho"],["js:SRC.toLowerCase().includes('#39d0ff')","Use the main colour #39d0ff","Mukhya rang #39d0ff lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #07111f; color: #e3edf9; font: 18px/1.6 system-ui, sans-serif; }
    h1, h2, h3 { font-weight: 600; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #39d0ff; color: #111111; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/moon.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { padding: 28px; border-radius: 14px; background: #0e1c30; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0; }
    dt { font-size: clamp(40px, 8vw, 76px); line-height: 1; color: #39d0ff; }
    dd { margin: 6px 0 0; }
    footer { padding: 40px 20px; text-align: center; background: #0e1c30; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#0e1c30 1px, transparent 1px) 0 0 / 100% 48px, linear-gradient(90deg, #0e1c30 1px, #07111f 1px) 0 0 / 48px 100%; }
    .box { border: 1px solid #1d3354; }
  </style>
</head>
<body>
  <nav>
    <strong>Chandra Lines</strong>
    <a href="#more">About</a>
    <a href="#info">In numbers</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Three days to the Moon</h1>
    <p>Leave on Friday, land on Monday, tell everybody.</p>
    <a class="btn" href="#more">Join the list</a>
  </section>
  <section class="feat" id="more">
    <article class="box">
      <h2>Six seats</h2>
      <p>All of them at the window.</p>
    </article>
    <article class="box">
      <h2>One sixth</h2>
      <p>That is what you weigh.</p>
    </article>
    <article class="box">
      <h2>Return ticket</h2>
      <p>Included, we promise.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>In numbers</h2>
    <dl class="stats">
      <div><dt>384400</dt><dd>kilometres</dd></div>
      <div><dt>6</dt><dd>seats</dd></div>
      <div><dt>3</dt><dd>days</dd></div>
    </dl>
  </section>
  <footer id="contact">
    <p>Chandra Lines</p>
    <a href="mailto:hello@chandralines.example">hello@chandralines.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Food by Foot', hi: 'Food by Foot' } },
    { result: 4, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Food by Foot** (travel). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: text on the left, the photo on the right, side by side on a computer.

- Title of the page: \`Food by Foot\`. A \`nav\` with the name and three links.
- \`h1\`: \`Eat your way through old Delhi\`, below it \`Nine stops, four hours, wear loose trousers.\` and the button \`Come hungry\`.
- Photo: \`photos/cookbook.jpg\`.
- Three points, each with a heading:
  - **Nine stops**: The first one is breakfast.
  - **Small plates**: So you reach number nine.
  - **Told by cooks**: Not by guides.
- A price list under the heading \`What it costs\`:
  - **Morning walk**: ₹1,200
  - **Evening walk**: ₹1,400
  - **Only sweets**: ₹900
- A \`footer\` with the mail address \`hello@foodbyfoot.example\`.`, hi: `**Food by Foot** (safar). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: left mein text, right mein photo, computer par saath-saath.

- Page ka title: \`Food by Foot\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Eat your way through old Delhi\`, neeche \`Nine stops, four hours, wear loose trousers.\` aur button \`Come hungry\`.
- Photo: \`photos/cookbook.jpg\`.
- Teen points, har ek heading ke saath:
  - **Nine stops**: The first one is breakfast.
  - **Small plates**: So you reach number nine.
  - **Told by cooks**: Not by guides.
- Heading \`What it costs\` ke neeche price list:
  - **Morning walk**: ₹1,200
  - **Evening walk**: ₹1,400
  - **Only sweets**: ₹900
- \`footer\` mein mail address \`hello@foodbyfoot.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Eat your way through old Delhi",["js:document.title.includes(\\"Food by Foot\\")","The title of the page should be Food by Foot","Page ka title Food by Foot ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Come hungry\\")","The button Come hungry is missing.","Button Come hungry nahi mila."],["js:has(\\"Nine stops, four hours, wear loose trousers.\\")","This sentence is missing: Nine stops, four hours, wear loose trousers.","Ye vaakya nahi mila: Nine stops, four hours, wear loose trousers."],["js:SRC.includes('photos/cookbook.jpg')","Use the photo photos/cookbook.jpg","Photo photos/cookbook.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Nine stops\\") && has(\\"The first one is breakfast.\\")","Missing: the point \\"Nine stops\\" as a heading with its text.","Nahi mila: point \\"Nine stops\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Small plates\\") && has(\\"So you reach number nine.\\")","Missing: the point \\"Small plates\\" as a heading with its text.","Nahi mila: point \\"Small plates\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Told by cooks\\") && has(\\"Not by guides.\\")","Missing: the point \\"Told by cooks\\" as a heading with its text.","Nahi mila: point \\"Told by cooks\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"What it costs\\")","The heading What it costs is missing.","Heading What it costs nahi mili."],["js:has(\\"Morning walk\\") && has(\\"₹1,200\\")","Missing under What it costs: Morning walk, ₹1,200","What it costs mein nahi mila: Morning walk, ₹1,200"],["js:has(\\"Evening walk\\") && has(\\"₹1,400\\")","Missing under What it costs: Evening walk, ₹1,400","What it costs mein nahi mila: Evening walk, ₹1,400"],["js:has(\\"Only sweets\\") && has(\\"₹900\\")","Missing under What it costs: Only sweets, ₹900","What it costs mein nahi mila: Only sweets, ₹900"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@foodbyfoot.example')","The footer needs a mail link to hello@foodbyfoot.example","Footer mein hello@foodbyfoot.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Food by Foot</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff4e8; color: #43201a; font: 18px/1.6 "Avenir Next", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #f0562f; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 40px; align-items: center; padding: 40px clamp(20px, 6vw, 90px); }
    .hero img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 20px; }
    h1 { font-size: clamp(40px, 7vw, 88px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #f0562f; padding-top: 18px; }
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
    <strong>Food by Foot</strong>
    <a href="#more">About</a>
    <a href="#info">What it costs</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Eat your way through old Delhi</h1>
      <p>Nine stops, four hours, wear loose trousers.</p>
      <a class="btn" href="#more">Come hungry</a>
    </div>
    <img class="photo" src="photos/cookbook.jpg" alt="Old cookbook and spices on a table">
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Nine stops</h2>
      <p>The first one is breakfast.</p>
    </article>
    <article>
      <h2>Small plates</h2>
      <p>So you reach number nine.</p>
    </article>
    <article>
      <h2>Told by cooks</h2>
      <p>Not by guides.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>What it costs</h2>
    <table>
      <tr><td>Morning walk</td><td>₹1,200</td></tr>
      <tr><td>Evening walk</td><td>₹1,400</td></tr>
      <tr><td>Only sweets</td><td>₹900</td></tr>
    </table>
  </section>
  <footer id="contact">
    <p>Food by Foot</p>
    <a href="mailto:hello@foodbyfoot.example">hello@foodbyfoot.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Map and Mule', hi: 'Map and Mule' } },
    { result: 5, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Map and Mule** (travel). Look: warm paper, serif letters. Main colour \`#b4532a\` on \`#f7f0e4\`. First screen: the photo lies in a frame with a margin all around, the text in its middle.

- Title of the page: \`Map and Mule\`. A \`nav\` with the name and three links.
- \`h1\`: \`Mountains for beginners\`, below it \`Your first high pass, with somebody who has crossed it ninety times.\` and the button \`Which pass first\`.
- Photo: \`photos/peaks.jpg\`.
- Three points, each with a heading:
  - **Four rest days**: The body needs them.
  - **Mules carry**: You carry water.
  - **Turn back early**: Our best guides do.
- The way in three steps under the heading \`How it goes\`:
  - **Talk about your knees**
  - **Three weeks of stairs**
  - **Seven days of mountain**
- A \`footer\` with the mail address \`hello@mapandmule.example\`.`, hi: `**Map and Mule** (safar). Look: garam kaagaz, serif akshar. Mukhya rang \`#b4532a\`, zameen \`#f7f0e4\`. Pehli screen: photo chaaron taraf margin wale frame mein, text beech mein.

- Page ka title: \`Map and Mule\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Mountains for beginners\`, neeche \`Your first high pass, with somebody who has crossed it ninety times.\` aur button \`Which pass first\`.
- Photo: \`photos/peaks.jpg\`.
- Teen points, har ek heading ke saath:
  - **Four rest days**: The body needs them.
  - **Mules carry**: You carry water.
  - **Turn back early**: Our best guides do.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Talk about your knees**
  - **Three weeks of stairs**
  - **Seven days of mountain**
- \`footer\` mein mail address \`hello@mapandmule.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Mountains for beginners",["js:document.title.includes(\\"Map and Mule\\")","The title of the page should be Map and Mule","Page ka title Map and Mule ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Which pass first\\")","The button Which pass first is missing.","Button Which pass first nahi mila."],["js:has(\\"Your first high pass, with somebody who has crossed it ninety times.\\")","This sentence is missing: Your first high pass, with somebody who has crossed it ninety times.","Ye vaakya nahi mila: Your first high pass, with somebody who has crossed it ninety times."],["js:SRC.includes('photos/peaks.jpg')","Use the photo photos/peaks.jpg","Photo photos/peaks.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Four rest days\\") && has(\\"The body needs them.\\")","Missing: the point \\"Four rest days\\" as a heading with its text.","Nahi mila: point \\"Four rest days\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Mules carry\\") && has(\\"You carry water.\\")","Missing: the point \\"Mules carry\\" as a heading with its text.","Nahi mila: point \\"Mules carry\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Turn back early\\") && has(\\"Our best guides do.\\")","Missing: the point \\"Turn back early\\" as a heading with its text.","Nahi mila: point \\"Turn back early\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Talk about your knees\\")","Missing under How it goes: Talk about your knees","How it goes mein nahi mila: Talk about your knees"],["js:has(\\"Three weeks of stairs\\")","Missing under How it goes: Three weeks of stairs","How it goes mein nahi mila: Three weeks of stairs"],["js:has(\\"Seven days of mountain\\")","Missing under How it goes: Seven days of mountain","How it goes mein nahi mila: Seven days of mountain"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@mapandmule.example')","The footer needs a mail link to hello@mapandmule.example","Footer mein hello@mapandmule.example ka mail link ho"],["js:SRC.toLowerCase().includes('#b4532a')","Use the main colour #b4532a","Mukhya rang #b4532a lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Map and Mule</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #f7f0e4; color: #2b211a; font: 18px/1.6 Georgia, "Times New Roman", serif; }
    h1, h2, h3 { font-weight: 400; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 4px; background: #b4532a; color: #ffffff; text-decoration: none; }
    .hero { min-height: 80vh; margin: 0 16px; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 30px; text-align: center; color: white; border-radius: 4px; background: linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 45%)), url(photos/peaks.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 110px); max-width: 10em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #b4532a; }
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
    <strong>Map and Mule</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Mountains for beginners</h1>
    <p>Your first high pass, with somebody who has crossed it ninety times.</p>
    <a class="btn" href="#more">Which pass first</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Four rest days</h2>
      <p>The body needs them.</p>
    </article>
    <article>
      <h2>Mules carry</h2>
      <p>You carry water.</p>
    </article>
    <article>
      <h2>Turn back early</h2>
      <p>Our best guides do.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Talk about your knees</li>
      <li>Three weeks of stairs</li>
      <li>Seven days of mountain</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Map and Mule</p>
    <a href="mailto:hello@mapandmule.example">hello@mapandmule.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Ghat to Ghat', hi: 'Ghat to Ghat' } },
    { result: 6, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Ghat to Ghat** (travel). Look: warm gradient like an evening. Main colour \`#f0562f\` on \`#fff4e8\`. First screen: two photos, one lower than the other, next to the text.

- Title of the page: \`Ghat to Ghat\`. A \`nav\` with the name and three links.
- \`h1\`: \`Four mornings on the river\`, below it \`A wooden boat, a stove and somebody who knows the birds.\` and the button \`See the route\`.
- Photo: \`photos/sea.jpg\` and \`photos/forest.jpg\`.
- Three points, each with a heading:
  - **Four mornings**: Each one another ghat.
  - **Cook on board**: Fish if you like, dal if not.
  - **Ten people**: And a very old cat.
- The way in three steps under the heading \`How it goes\`:
  - **Varanasi, we start before the sun**
  - **Chunar, a fort and lunch**
  - **Mirzapur, carpets**
  - **Home, by train**
- A \`footer\` with the mail address \`hello@ghattoghat.example\`.`, hi: `**Ghat to Ghat** (safar). Look: shaam jaisa garam gradient. Mukhya rang \`#f0562f\`, zameen \`#fff4e8\`. Pehli screen: text ke paas do photos, ek doosre se neeche.

- Page ka title: \`Ghat to Ghat\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Four mornings on the river\`, neeche \`A wooden boat, a stove and somebody who knows the birds.\` aur button \`See the route\`.
- Photo: \`photos/sea.jpg\` aur \`photos/forest.jpg\`.
- Teen points, har ek heading ke saath:
  - **Four mornings**: Each one another ghat.
  - **Cook on board**: Fish if you like, dal if not.
  - **Ten people**: And a very old cat.
- Heading \`How it goes\` ke neeche teen kadam:
  - **Varanasi, we start before the sun**
  - **Chunar, a fort and lunch**
  - **Mirzapur, carpets**
  - **Home, by train**
- \`footer\` mein mail address \`hello@ghattoghat.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Four mornings on the river",["js:document.title.includes(\\"Ghat to Ghat\\")","The title of the page should be Ghat to Ghat","Page ka title Ghat to Ghat ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"See the route\\")","The button See the route is missing.","Button See the route nahi mila."],["js:has(\\"A wooden boat, a stove and somebody who knows the birds.\\")","This sentence is missing: A wooden boat, a stove and somebody who knows the birds.","Ye vaakya nahi mila: A wooden boat, a stove and somebody who knows the birds."],["js:SRC.includes('photos/sea.jpg')","Use the photo photos/sea.jpg","Photo photos/sea.jpg lagao"],["js:SRC.includes('photos/forest.jpg')","Use the photo photos/forest.jpg","Photo photos/forest.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Four mornings\\") && has(\\"Each one another ghat.\\")","Missing: the point \\"Four mornings\\" as a heading with its text.","Nahi mila: point \\"Four mornings\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Cook on board\\") && has(\\"Fish if you like, dal if not.\\")","Missing: the point \\"Cook on board\\" as a heading with its text.","Nahi mila: point \\"Cook on board\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Ten people\\") && has(\\"And a very old cat.\\")","Missing: the point \\"Ten people\\" as a heading with its text.","Nahi mila: point \\"Ten people\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"How it goes\\")","The heading How it goes is missing.","Heading How it goes nahi mili."],["js:has(\\"Varanasi, we start before the sun\\")","Missing under How it goes: Varanasi, we start before the sun","How it goes mein nahi mila: Varanasi, we start before the sun"],["js:has(\\"Chunar, a fort and lunch\\")","Missing under How it goes: Chunar, a fort and lunch","How it goes mein nahi mila: Chunar, a fort and lunch"],["js:has(\\"Mirzapur, carpets\\")","Missing under How it goes: Mirzapur, carpets","How it goes mein nahi mila: Mirzapur, carpets"],["js:has(\\"Home, by train\\")","Missing under How it goes: Home, by train","How it goes mein nahi mila: Home, by train"],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@ghattoghat.example')","The footer needs a mail link to hello@ghattoghat.example","Footer mein hello@ghattoghat.example ka mail link ho"],["js:SRC.toLowerCase().includes('#f0562f')","Use the main colour #f0562f","Mukhya rang #f0562f lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghat to Ghat</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff4e8; color: #43201a; font: 18px/1.6 "Avenir Next", "Segoe UI", sans-serif; }
    h1, h2, h3 { font-weight: 700; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 99px; background: #f0562f; color: #ffffff; text-decoration: none; }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 36px; align-items: center; padding: 40px clamp(20px, 6vw, 90px) 80px; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .pair img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 20px; }
    .pair img:last-child { transform: translateY(40px); }
    h1 { font-size: clamp(38px, 6vw, 80px); }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat article { border-top: 2px solid #f0562f; padding-top: 18px; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    .steps { list-style: none; counter-reset: s; padding: 0; display: grid; gap: 14px; }
    .steps li { counter-increment: s; display: flex; gap: 18px; align-items: center; font-size: 19px; }
    .steps li::before { content: counter(s); flex: none; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; background: #f0562f; color: #ffffff; }
    footer { padding: 40px 20px; text-align: center; background: #ffdfc2; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    body { background: linear-gradient(#ffe3c4, #fff4e8 60%, #ffd0c0); }
  </style>
</head>
<body>
  <nav>
    <strong>Ghat to Ghat</strong>
    <a href="#more">About</a>
    <a href="#info">How it goes</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <div>
      <h1>Four mornings on the river</h1>
      <p>A wooden boat, a stove and somebody who knows the birds.</p>
      <a class="btn" href="#more">See the route</a>
    </div>
    <div class="pair">
      <img class="photo" src="photos/sea.jpg" alt="Calm sea">
      <img class="photo" src="photos/forest.jpg" alt="">
    </div>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Four mornings</h2>
      <p>Each one another ghat.</p>
    </article>
    <article>
      <h2>Cook on board</h2>
      <p>Fish if you like, dal if not.</p>
    </article>
    <article>
      <h2>Ten people</h2>
      <p>And a very old cat.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>How it goes</h2>
    <ol class="steps">
      <li>Varanasi, we start before the sun</li>
      <li>Chunar, a fort and lunch</li>
      <li>Mirzapur, carpets</li>
      <li>Home, by train</li>
    </ol>
  </section>
  <footer id="contact">
    <p>Ghat to Ghat</p>
    <a href="mailto:hello@ghattoghat.example">hello@ghattoghat.example</a>
  </footer>
</body>
</html>` } },
    { h: { en: 'Two Wheel Ladakh', hi: 'Two Wheel Ladakh' } },
    { result: 7, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Two Wheel Ladakh** (travel). Look: black borders, hard shadows. Main colour \`#ff5b2e\` on \`#fff6d6\`. First screen: the photo fills the first screen, the text stands on it at the lower left.

- Title of the page: \`Two Wheel Ladakh\`. A \`nav\` with the name and three links.
- \`h1\`: \`Slow roads for fast bikes\`, below it \`Eleven days, two passes, one mechanic with good jokes.\` and the button \`Is this for me\`.
- Photo: \`photos/peaks.jpg\`.
- Three points, each with a heading:
  - **Mechanic behind you**: With tea.
  - **Days for breathing**: Two of them, before the first pass.
  - **Small group**: Eight bikes.
- Questions that unfold under the heading \`Good to know\`:
  - **Do I need to be good?** You need to be patient.
  - **Which bike?** Ours, all the same.
  - **Is it cold?** At night, very.
- A \`footer\` with the mail address \`hello@twowheelladakh.example\`.`, hi: `**Two Wheel Ladakh** (safar). Look: kaale border, sakht shadow. Mukhya rang \`#ff5b2e\`, zameen \`#fff6d6\`. Pehli screen: photo pehli screen bharti hai, text uske upar neeche left mein.

- Page ka title: \`Two Wheel Ladakh\`. \`nav\` mein naam aur teen links.
- \`h1\`: \`Slow roads for fast bikes\`, neeche \`Eleven days, two passes, one mechanic with good jokes.\` aur button \`Is this for me\`.
- Photo: \`photos/peaks.jpg\`.
- Teen points, har ek heading ke saath:
  - **Mechanic behind you**: With tea.
  - **Days for breathing**: Two of them, before the first pass.
  - **Small group**: Eight bikes.
- Heading \`Good to know\` ke neeche khulne wale sawaal:
  - **Do I need to be good?** You need to be patient.
  - **Which bike?** Ours, all the same.
  - **Is it cold?** At night, very.
- \`footer\` mein mail address \`hello@twowheelladakh.example\`.` }, starter: `<!DOCTYPE html>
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
</html>`, test: `const has = (t) => document.body.textContent.replace(/<\\/?[a-z][^>]*>/gi, ' ').replace(/\\s+/g, ' ').toLowerCase().includes(t.toLowerCase()); window.has = has; return ck(["h1=Slow roads for fast bikes",["js:document.title.includes(\\"Two Wheel Ladakh\\")","The title of the page should be Two Wheel Ladakh","Page ka title Two Wheel Ladakh ho"],"nav a*3+",["js:$$('a,button').some((x) => x.textContent.trim() === \\"Is this for me\\")","The button Is this for me is missing.","Button Is this for me nahi mila."],["js:has(\\"Eleven days, two passes, one mechanic with good jokes.\\")","This sentence is missing: Eleven days, two passes, one mechanic with good jokes.","Ye vaakya nahi mila: Eleven days, two passes, one mechanic with good jokes."],["js:SRC.includes('photos/peaks.jpg')","Use the photo photos/peaks.jpg","Photo photos/peaks.jpg lagao"],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Mechanic behind you\\") && has(\\"With tea.\\")","Missing: the point \\"Mechanic behind you\\" as a heading with its text.","Nahi mila: point \\"Mechanic behind you\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Days for breathing\\") && has(\\"Two of them, before the first pass.\\")","Missing: the point \\"Days for breathing\\" as a heading with its text.","Nahi mila: point \\"Days for breathing\\" heading mein, apne text ke saath."],["js:$$('h2,h3,h4').some((x) => x.textContent.trim() === \\"Small group\\") && has(\\"Eight bikes.\\")","Missing: the point \\"Small group\\" as a heading with its text.","Nahi mila: point \\"Small group\\" heading mein, apne text ke saath."],["js:$$('h2,h3').some((x) => x.textContent.trim() === \\"Good to know\\")","The heading Good to know is missing.","Heading Good to know nahi mili."],["js:has(\\"Do I need to be good?\\") && has(\\"You need to be patient.\\")","Missing under Good to know: Do I need to be good?, You need to be patient.","Good to know mein nahi mila: Do I need to be good?, You need to be patient."],["js:has(\\"Which bike?\\") && has(\\"Ours, all the same.\\")","Missing under Good to know: Which bike?, Ours, all the same.","Good to know mein nahi mila: Which bike?, Ours, all the same."],["js:has(\\"Is it cold?\\") && has(\\"At night, very.\\")","Missing under Good to know: Is it cold?, At night, very.","Good to know mein nahi mila: Is it cold?, At night, very."],["js:$$('footer a').some((x) => x.getAttribute('href') === 'mailto:hello@twowheelladakh.example')","The footer needs a mail link to hello@twowheelladakh.example","Footer mein hello@twowheelladakh.example ka mail link ho"],["js:SRC.toLowerCase().includes('#ff5b2e')","Use the main colour #ff5b2e","Mukhya rang #ff5b2e lagao"],"meta[name=\\"viewport\\"]",["js:$$(\\"img\\").every((i) => i.hasAttribute(\\"alt\\"))","Every img needs an alt.","Har img ko alt chahiye."],["js:document.documentElement.scrollWidth \\u003c= innerWidth + 2","Something is wider than the screen. Look for fixed widths.","Kuch screen se chauda hai. Fixed width dhoondho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Two Wheel Ladakh</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #fff6d6; color: #111111; font: 18px/1.6 "Arial Black", Impact, sans-serif; }
    h1, h2, h3 { font-weight: 900; line-height: 1.05; margin: 0; text-wrap: balance; overflow-wrap: break-word; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 20px clamp(20px, 6vw, 90px); }
    nav strong { margin-right: auto; font-size: 20px; }
    nav a { color: inherit; text-decoration: none; }
    .btn { display: inline-block; padding: 14px 28px; border-radius: 0; background: #ff5b2e; color: #ffffff; text-decoration: none; }
    .hero { min-height: 92vh; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 14px; padding: 32px clamp(20px, 6vw, 90px); color: white; background: linear-gradient(rgb(0 0 0 / 15%), rgb(0 0 0 / 70%)), url(photos/peaks.jpg) center / cover; }
    h1 { font-size: clamp(42px, 10vw, 120px); max-width: 11em; }
    .feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 24px; padding: 80px clamp(20px, 6vw, 90px); }
    .feat h2 { font-size: 26px; }
    .feat { counter-reset: n; }
    .feat article { counter-increment: n; }
    .feat article::before { content: "0" counter(n); font-size: 15px; color: #ff5b2e; }
    .info { max-width: 900px; margin: auto; padding: 20px 20px 90px; }
    .info h2 { font-size: clamp(30px, 6vw, 56px); margin-bottom: 24px; }
    details { border-bottom: 1px solid #ff5b2e; }
    summary { padding: 18px 0; font-size: 19px; cursor: pointer; }
    footer { padding: 40px 20px; text-align: center; background: #ffffff; }
    footer a { color: inherit; overflow-wrap: anywhere; }
    .box, .btn, .photo { border: 3px solid #111111; box-shadow: 7px 7px 0 #111111; }
    p, li, td { font-family: Arial, sans-serif; }
  </style>
</head>
<body>
  <nav>
    <strong>Two Wheel Ladakh</strong>
    <a href="#more">About</a>
    <a href="#info">Good to know</a>
    <a href="#contact">Contact</a>
  </nav>
  <section class="hero">
    <h1>Slow roads for fast bikes</h1>
    <p>Eleven days, two passes, one mechanic with good jokes.</p>
    <a class="btn" href="#more">Is this for me</a>
  </section>
  <section class="feat" id="more">
    <article>
      <h2>Mechanic behind you</h2>
      <p>With tea.</p>
    </article>
    <article>
      <h2>Days for breathing</h2>
      <p>Two of them, before the first pass.</p>
    </article>
    <article>
      <h2>Small group</h2>
      <p>Eight bikes.</p>
    </article>
  </section>
  <section class="info" id="info">
    <h2>Good to know</h2>
    <details name="faq"><summary>Do I need to be good?</summary><p>You need to be patient.</p></details>
    <details name="faq"><summary>Which bike?</summary><p>Ours, all the same.</p></details>
    <details name="faq"><summary>Is it cold?</summary><p>At night, very.</p></details>
  </section>
  <footer id="contact">
    <p>Two Wheel Ladakh</p>
    <a href="mailto:hello@twowheelladakh.example">hello@twowheelladakh.example</a>
  </footer>
</body>
</html>` } },
  ],
};
