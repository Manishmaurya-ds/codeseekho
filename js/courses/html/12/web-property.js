export default {
  id: 'web-property',
  title: { en: 'Premium site: houses and flats', hi: 'Premium site: ghar aur flat' },
  blocks: [
    { en: 'Property sites are asked for in every city. The heart is the search: a slider for the price, buttons for the kind, a list that follows at once, and a calculator for the monthly payment (EMI).', hi: 'Property sites har sheher mein chahiye hoti hain. Dil hai search: daam ka slider, prakaar ke button, list jo turant badle, aur mahine ki kist (EMI) ka calculator.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** The search bar: a `header` with the `h1` `Find your door`, a label `Up to ` around the slider `max` (from 50 to 350, start 350) followed by the `output` `shown` with the text `350 lakh`, and a `select` with the id `kind` and `aria-label` `Kind`: `All` (value empty), `Flats` (`flat`), `Villas` (`villa`). Use ids, no names.', hi: '**Step 1.** Search bar: `header` mein `h1` `Find your door`, label `Up to ` slider `max` ke saath (50 se 350, shuru 350), uske baad `output` `shown`, text `350 lakh`, aur id `kind` ka `select`, `aria-label` `Kind`: `All` (value khaali), `Flats` (`flat`), `Villas` (`villa`). Id lagao, name nahi.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
  </style>
</head>
<body>
  <!-- Step 1: write here -->
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ghar Studio | Homes in Pune\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }\\n    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Find your door\\u003c/h1>\\n    \\u003clabel>Up to \\u003cinput type=\\"range\\" id=\\"max\\" min=\\"50\\" max=\\"350\\" value=\\"350\\"> \\u003coutput id=\\"shown\\">350 lakh\\u003c/output>\\u003c/label>\\n    \\u003cselect id=\\"kind\\" aria-label=\\"Kind\\">\\n      \\u003coption value=\\"\\">All\\u003c/option>\\n      \\u003coption value=\\"flat\\">Flats\\u003c/option>\\n      \\u003coption value=\\"villa\\">Villas\\u003c/option>\\n    \\u003c/select>\\n  \\u003c/header>\\n  \\u003cscript>\\n    const homes = [\\n      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },\\n      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },\\n      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },\\n      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },\\n    ];\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** `header`: padding 90 and 24 pixels, centred text, `white`, background: the shade `linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%))` over `photos/room.jpg`, centred, `cover`. `h1`: size `clamp(40px, 9vw, 84px)`, no margin. `select`: inherits the font, padding 10 and 16 pixels, corners 999 pixels, no border.', hi: '**Step 2.** `header`: padding 90 aur 24 pixel, text beech, `white`, background: chhaya `linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%))`, neeche `photos/room.jpg`, beech, `cover`. `h1`: size `clamp(40px, 9vw, 84px)`, margin 0. `select`: font inherit, padding 10 aur 16 pixel, kone 999 pixel, border 0.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    /* Step 2: write here */
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ghar Studio | Homes in Pune\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }\\n    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }\\n    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }\\n    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }\\n    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Find your door\\u003c/h1>\\n    \\u003clabel>Up to \\u003cinput type=\\"range\\" id=\\"max\\" min=\\"50\\" max=\\"350\\" value=\\"350\\"> \\u003coutput id=\\"shown\\">350 lakh\\u003c/output>\\u003c/label>\\n    \\u003cselect id=\\"kind\\" aria-label=\\"Kind\\">\\n      \\u003coption value=\\"\\">All\\u003c/option>\\n      \\u003coption value=\\"flat\\">Flats\\u003c/option>\\n      \\u003coption value=\\"villa\\">Villas\\u003c/option>\\n    \\u003c/select>\\n  \\u003c/header>\\n  \\u003cscript>\\n    const homes = [\\n      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },\\n      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },\\n      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },\\n      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },\\n    ];\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** The place for the results: a `main` with the paragraph `found` (`aria-live="polite"`, empty) and an empty `div` `list`.', hi: '**Step 3.** Results ki jagah: `main` mein paragraph `found` (`aria-live="polite"`, khaali) aur khaali `div` `list`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <!-- Step 3: write here -->
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ghar Studio | Homes in Pune\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }\\n    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }\\n    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }\\n    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }\\n    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Find your door\\u003c/h1>\\n    \\u003clabel>Up to \\u003cinput type=\\"range\\" id=\\"max\\" min=\\"50\\" max=\\"350\\" value=\\"350\\"> \\u003coutput id=\\"shown\\">350 lakh\\u003c/output>\\u003c/label>\\n    \\u003cselect id=\\"kind\\" aria-label=\\"Kind\\">\\n      \\u003coption value=\\"\\">All\\u003c/option>\\n      \\u003coption value=\\"flat\\">Flats\\u003c/option>\\n      \\u003coption value=\\"villa\\">Villas\\u003c/option>\\n    \\u003c/select>\\n  \\u003c/header>\\n  \\u003cmain>\\n    \\u003cp id=\\"found\\" aria-live=\\"polite\\">\\u003c/p>\\n    \\u003cdiv id=\\"list\\">\\u003c/div>\\n  \\u003c/main>\\n  \\u003cscript>\\n    const homes = [\\n      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },\\n      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },\\n      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },\\n      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },\\n    ];\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <main>
    <p id="found" aria-live="polite"></p>
    <div id="list"></div>
  </main>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** `show(items)` fills the page: `#found` says for example `2 homes`, and `#list` gets one `article` per home with the photo (from `photos/`, `alt=""`), the name in an `h2` and the price in a paragraph like `₹95 lakh`. Then call `show(homes)`.', hi: '**Step 4.** `show(items)` page bharta hai: `#found` mein jaise `2 homes`, `#list` mein har ghar ka `article`: photo (`photos/` se, `alt=""`), naam `h2` mein, daam paragraph mein jaise `₹95 lakh`. Phir `show(homes)` chalao.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <main>
    <p id="found" aria-live="polite"></p>
    <div id="list"></div>
  </main>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
    // Step 4: write here
  </script>
</body>
</html>`, test: `return ck([["js:$$('#list article').length === 4","There should be 4 articles in the list.","List mein 4 article hone chahiye."],["js:$('#found').textContent.trim() === '4 homes'","The line above should say: 4 homes","Upar ki line: 4 homes"],["js:$$('#list article')[1].querySelector('h2').textContent.trim() === 'Flat above the park' && $$('#list article')[1].querySelector('p').textContent.trim() === '₹95 lakh'","The second card should show Flat above the park and ₹95 lakh.","Doosre card mein Flat above the park aur ₹95 lakh ho."],["js:/photos\\\\/room\\\\.jpg$/.test($$('#list article img')[1].src)","The second photo should be photos/room.jpg","Doosri photo photos/room.jpg ho"]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <main>
    <p id="found" aria-live="polite"></p>
    <div id="list"></div>
  </main>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
    function show(items) {
      found.textContent = \`\${items.length} homes\`;
      list.innerHTML = items.map((h) => \`<article><img src="photos/\${h.photo}" alt=""><h2>\${h.name}</h2><p>₹\${h.price} lakh</p></article>\`).join('');
    }
    show(homes);
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** The cards: `main` is at most 1100 pixels wide, `margin: auto`, 24 pixels of padding. `#list` is a grid with columns that fit by themselves (at least 240 pixels) and a gap of 24. `article`: background `white`, corners 18 pixels, `overflow: hidden`, shadow `0 10px 30px rgb(0 0 0 / 8%)`. `article img`: block, 100% wide, shape 4 to 3, `cover`. `article h2` and `article p`: margin `12px 18px`.', hi: '**Step 5.** Cards: `main` zyada se zyada 1100 pixel, `margin: auto`, padding 24. `#list` grid, columns khud fit (kam se kam 240 pixel), gap 24. `article`: background `white`, kone 18, `overflow: hidden`, shadow `0 10px 30px rgb(0 0 0 / 8%)`. `article img`: block, 100% chaudi, aakaar 4 se 3, `cover`. `article h2` aur `article p`: margin `12px 18px`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
    /* Step 5: write here */
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <main>
    <p id="found" aria-live="polite"></p>
    <div id="list"></div>
  </main>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
    function show(items) {
      found.textContent = \`\${items.length} homes\`;
      list.innerHTML = items.map((h) => \`<article><img src="photos/\${h.photo}" alt=""><h2>\${h.name}</h2><p>₹\${h.price} lakh</p></article>\`).join('');
    }
    show(homes);
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ghar Studio | Homes in Pune\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }\\n    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }\\n    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }\\n    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }\\n    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }\\n    main { max-width: 1100px; margin: auto; padding: 24px; }\\n    #list { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }\\n    article { background: white; border-radius: 18px; overflow: hidden; box-shadow: 0 10px 30px rgb(0 0 0 / 8%); }\\n    article img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }\\n    article h2, article p { margin: 12px 18px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Find your door\\u003c/h1>\\n    \\u003clabel>Up to \\u003cinput type=\\"range\\" id=\\"max\\" min=\\"50\\" max=\\"350\\" value=\\"350\\"> \\u003coutput id=\\"shown\\">350 lakh\\u003c/output>\\u003c/label>\\n    \\u003cselect id=\\"kind\\" aria-label=\\"Kind\\">\\n      \\u003coption value=\\"\\">All\\u003c/option>\\n      \\u003coption value=\\"flat\\">Flats\\u003c/option>\\n      \\u003coption value=\\"villa\\">Villas\\u003c/option>\\n    \\u003c/select>\\n  \\u003c/header>\\n  \\u003cmain>\\n    \\u003cp id=\\"found\\" aria-live=\\"polite\\">\\u003c/p>\\n    \\u003cdiv id=\\"list\\">\\u003c/div>\\n  \\u003c/main>\\n  \\u003cscript>\\n    const homes = [\\n      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },\\n      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },\\n      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },\\n      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },\\n    ];\\n    function show(items) {\\n      found.textContent = \`\${items.length} homes\`;\\n      list.innerHTML = items.map((h) => \`\\u003carticle>\\u003cimg src=\\"photos/\${h.photo}\\" alt=\\"\\">\\u003ch2>\${h.name}\\u003c/h2>\\u003cp>₹\${h.price} lakh\\u003c/p>\\u003c/article>\`).join('');\\n    }\\n    show(homes);\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
    main { max-width: 1100px; margin: auto; padding: 24px; }
    #list { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
    article { background: white; border-radius: 18px; overflow: hidden; box-shadow: 0 10px 30px rgb(0 0 0 / 8%); }
    article img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
    article h2, article p { margin: 12px 18px; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <main>
    <p id="found" aria-live="polite"></p>
    <div id="list"></div>
  </main>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
    function show(items) {
      found.textContent = \`\${items.length} homes\`;
      list.innerHTML = items.map((h) => \`<article><img src="photos/\${h.photo}" alt=""><h2>\${h.name}</h2><p>₹\${h.price} lakh</p></article>\`).join('');
    }
    show(homes);
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** The search: on every `input` in `#max` or `#kind`, write the price into `#shown` (`150 lakh`) and show only the homes that cost at most that much and are of the chosen kind (an empty value means all).', hi: '**Step 6.** Search: `#max` ya `#kind` ke har `input` par `#shown` mein daam likho (`150 lakh`) aur sirf woh ghar dikhao jo utne tak ke hain aur chune hue prakaar ke (khaali value matlab sab).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
    main { max-width: 1100px; margin: auto; padding: 24px; }
    #list { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
    article { background: white; border-radius: 18px; overflow: hidden; box-shadow: 0 10px 30px rgb(0 0 0 / 8%); }
    article img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
    article h2, article p { margin: 12px 18px; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <main>
    <p id="found" aria-live="polite"></p>
    <div id="list"></div>
  </main>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
    function show(items) {
      found.textContent = \`\${items.length} homes\`;
      list.innerHTML = items.map((h) => \`<article><img src="photos/\${h.photo}" alt=""><h2>\${h.name}</h2><p>₹\${h.price} lakh</p></article>\`).join('');
    }
    show(homes);
    // Step 6: write here
  </script>
</body>
</html>`, test: `return ck([["js:($('#max').value = '150', $('#max').dispatchEvent(new Event('input', { bubbles: true })), $$('#list article').length === 2 && $('#shown').textContent.trim() === '150 lakh')","Up to 150 lakh there are 2 homes, and the text says 150 lakh.","150 lakh tak 2 ghar hain, aur text 150 lakh ho."],["js:($('#kind').value = 'villa', $('#kind').dispatchEvent(new Event('input', { bubbles: true })), $$('#list article').length === 0)","There is no villa up to 150 lakh.","150 lakh tak koi villa nahi."],["js:($('#max').value = '350', $('#max').dispatchEvent(new Event('input', { bubbles: true })), $$('#list article').length === 2)","Up to 350 lakh there are 2 villas.","350 lakh tak 2 villa hain."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
    main { max-width: 1100px; margin: auto; padding: 24px; }
    #list { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
    article { background: white; border-radius: 18px; overflow: hidden; box-shadow: 0 10px 30px rgb(0 0 0 / 8%); }
    article img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
    article h2, article p { margin: 12px 18px; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <main>
    <p id="found" aria-live="polite"></p>
    <div id="list"></div>
  </main>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
    function show(items) {
      found.textContent = \`\${items.length} homes\`;
      list.innerHTML = items.map((h) => \`<article><img src="photos/\${h.photo}" alt=""><h2>\${h.name}</h2><p>₹\${h.price} lakh</p></article>\`).join('');
    }
    show(homes);
    function search() {
      shown.textContent = \`\${max.value} lakh\`;
      show(homes.filter((h) => h.price <= max.value && (kind.value === '' || h.kind === kind.value)));
    }
    max.oninput = search;
    kind.oninput = search;
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** The loan calculator: a `form` with the id `loan`, the `h2` `Monthly payment`, three labels with number fields: `Loan in ₹ ` (`amount`, start `5000000`), `Interest in % a year ` (`rate`, start `9`, `step` `0.1`), `Years ` (`years`, start `20`), and the `output` `emi`. Ids, no names.', hi: '**Step 7.** Loan calculator: id `loan` ka `form`, `h2` `Monthly payment`, teen labels number fields ke saath: `Loan in ₹ ` (`amount`, shuru `5000000`), `Interest in % a year ` (`rate`, shuru `9`, `step` `0.1`), `Years ` (`years`, shuru `20`), aur `output` `emi`. Id lagao, name nahi.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
    main { max-width: 1100px; margin: auto; padding: 24px; }
    #list { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
    article { background: white; border-radius: 18px; overflow: hidden; box-shadow: 0 10px 30px rgb(0 0 0 / 8%); }
    article img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
    article h2, article p { margin: 12px 18px; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <main>
    <p id="found" aria-live="polite"></p>
    <div id="list"></div>
  </main>
  <!-- Step 7: write here -->
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
    function show(items) {
      found.textContent = \`\${items.length} homes\`;
      list.innerHTML = items.map((h) => \`<article><img src="photos/\${h.photo}" alt=""><h2>\${h.name}</h2><p>₹\${h.price} lakh</p></article>\`).join('');
    }
    show(homes);
    function search() {
      shown.textContent = \`\${max.value} lakh\`;
      show(homes.filter((h) => h.price <= max.value && (kind.value === '' || h.kind === kind.value)));
    }
    max.oninput = search;
    kind.oninput = search;
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ghar Studio | Homes in Pune\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }\\n    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }\\n    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }\\n    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }\\n    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }\\n    main { max-width: 1100px; margin: auto; padding: 24px; }\\n    #list { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }\\n    article { background: white; border-radius: 18px; overflow: hidden; box-shadow: 0 10px 30px rgb(0 0 0 / 8%); }\\n    article img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }\\n    article h2, article p { margin: 12px 18px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Find your door\\u003c/h1>\\n    \\u003clabel>Up to \\u003cinput type=\\"range\\" id=\\"max\\" min=\\"50\\" max=\\"350\\" value=\\"350\\"> \\u003coutput id=\\"shown\\">350 lakh\\u003c/output>\\u003c/label>\\n    \\u003cselect id=\\"kind\\" aria-label=\\"Kind\\">\\n      \\u003coption value=\\"\\">All\\u003c/option>\\n      \\u003coption value=\\"flat\\">Flats\\u003c/option>\\n      \\u003coption value=\\"villa\\">Villas\\u003c/option>\\n    \\u003c/select>\\n  \\u003c/header>\\n  \\u003cmain>\\n    \\u003cp id=\\"found\\" aria-live=\\"polite\\">\\u003c/p>\\n    \\u003cdiv id=\\"list\\">\\u003c/div>\\n  \\u003c/main>\\n  \\u003cform id=\\"loan\\">\\n    \\u003ch2>Monthly payment\\u003c/h2>\\n    \\u003clabel>Loan in ₹ \\u003cinput type=\\"number\\" id=\\"amount\\" value=\\"5000000\\">\\u003c/label>\\n    \\u003clabel>Interest in % a year \\u003cinput type=\\"number\\" id=\\"rate\\" value=\\"9\\" step=\\"0.1\\">\\u003c/label>\\n    \\u003clabel>Years \\u003cinput type=\\"number\\" id=\\"years\\" value=\\"20\\">\\u003c/label>\\n    \\u003coutput id=\\"emi\\">\\u003c/output>\\n  \\u003c/form>\\n  \\u003cscript>\\n    const homes = [\\n      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },\\n      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },\\n      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },\\n      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },\\n    ];\\n    function show(items) {\\n      found.textContent = \`\${items.length} homes\`;\\n      list.innerHTML = items.map((h) => \`\\u003carticle>\\u003cimg src=\\"photos/\${h.photo}\\" alt=\\"\\">\\u003ch2>\${h.name}\\u003c/h2>\\u003cp>₹\${h.price} lakh\\u003c/p>\\u003c/article>\`).join('');\\n    }\\n    show(homes);\\n    function search() {\\n      shown.textContent = \`\${max.value} lakh\`;\\n      show(homes.filter((h) => h.price \\u003c= max.value && (kind.value === '' || h.kind === kind.value)));\\n    }\\n    max.oninput = search;\\n    kind.oninput = search;\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
    main { max-width: 1100px; margin: auto; padding: 24px; }
    #list { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
    article { background: white; border-radius: 18px; overflow: hidden; box-shadow: 0 10px 30px rgb(0 0 0 / 8%); }
    article img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
    article h2, article p { margin: 12px 18px; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <main>
    <p id="found" aria-live="polite"></p>
    <div id="list"></div>
  </main>
  <form id="loan">
    <h2>Monthly payment</h2>
    <label>Loan in ₹ <input type="number" id="amount" value="5000000"></label>
    <label>Interest in % a year <input type="number" id="rate" value="9" step="0.1"></label>
    <label>Years <input type="number" id="years" value="20"></label>
    <output id="emi"></output>
  </form>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
    function show(items) {
      found.textContent = \`\${items.length} homes\`;
      list.innerHTML = items.map((h) => \`<article><img src="photos/\${h.photo}" alt=""><h2>\${h.name}</h2><p>₹\${h.price} lakh</p></article>\`).join('');
    }
    show(homes);
    function search() {
      shown.textContent = \`\${max.value} lakh\`;
      show(homes.filter((h) => h.price <= max.value && (kind.value === '' || h.kind === kind.value)));
    }
    max.oninput = search;
    kind.oninput = search;
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** The formula: with `r` = interest / 12 / 100 and `n` = years × 12 the payment is `P × r × (1 + r)ⁿ / ((1 + r)ⁿ − 1)`. Write it rounded into `#emi` as `₹44,986 a month`, on every `input` of the form and once at the start.', hi: '**Step 8.** Formula: `r` = interest / 12 / 100, `n` = saal × 12, kist = `P × r × (1 + r)ⁿ / ((1 + r)ⁿ − 1)`. Round karke `#emi` mein likho jaise `₹44,986 a month`, form ke har `input` par aur shuru mein ek baar.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
    main { max-width: 1100px; margin: auto; padding: 24px; }
    #list { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
    article { background: white; border-radius: 18px; overflow: hidden; box-shadow: 0 10px 30px rgb(0 0 0 / 8%); }
    article img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
    article h2, article p { margin: 12px 18px; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <main>
    <p id="found" aria-live="polite"></p>
    <div id="list"></div>
  </main>
  <form id="loan">
    <h2>Monthly payment</h2>
    <label>Loan in ₹ <input type="number" id="amount" value="5000000"></label>
    <label>Interest in % a year <input type="number" id="rate" value="9" step="0.1"></label>
    <label>Years <input type="number" id="years" value="20"></label>
    <output id="emi"></output>
  </form>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
    function show(items) {
      found.textContent = \`\${items.length} homes\`;
      list.innerHTML = items.map((h) => \`<article><img src="photos/\${h.photo}" alt=""><h2>\${h.name}</h2><p>₹\${h.price} lakh</p></article>\`).join('');
    }
    show(homes);
    function search() {
      shown.textContent = \`\${max.value} lakh\`;
      show(homes.filter((h) => h.price <= max.value && (kind.value === '' || h.kind === kind.value)));
    }
    max.oninput = search;
    kind.oninput = search;
    // Step 8: write here
  </script>
</body>
</html>`, test: `return ck([["js:$('#emi').textContent.trim() === '₹44,986 a month'","At the start there should be ₹44,986 a month.","Shuru mein ₹44,986 a month ho."],["js:($('#years').value = '10', $('#years').dispatchEvent(new Event('input', { bubbles: true })), $('#emi').textContent.trim() === '₹63,338 a month')","For 10 years: ₹63,338 a month","10 saal ke liye: ₹63,338 a month"]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghar Studio | Homes in Pune</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: #1f2933; background: #f6f7f4; }
    #loan { max-width: 460px; margin: 40px auto; padding: 28px; display: grid; gap: 14px; background: #12372a; color: white; border-radius: 20px; }
    header { padding: 90px 24px; text-align: center; color: white; background: linear-gradient(rgb(18 55 42 / 60%), rgb(18 55 42 / 80%)), url(photos/room.jpg) center / cover; }
    h1 { font-size: clamp(40px, 9vw, 84px); margin: 0; }
    select { font: inherit; padding: 10px 16px; border-radius: 999px; border: 0; }
    main { max-width: 1100px; margin: auto; padding: 24px; }
    #list { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
    article { background: white; border-radius: 18px; overflow: hidden; box-shadow: 0 10px 30px rgb(0 0 0 / 8%); }
    article img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
    article h2, article p { margin: 12px 18px; }
  </style>
</head>
<body>
  <header>
    <h1>Find your door</h1>
    <label>Up to <input type="range" id="max" min="50" max="350" value="350"> <output id="shown">350 lakh</output></label>
    <select id="kind" aria-label="Kind">
      <option value="">All</option>
      <option value="flat">Flats</option>
      <option value="villa">Villas</option>
    </select>
  </header>
  <main>
    <p id="found" aria-live="polite"></p>
    <div id="list"></div>
  </main>
  <form id="loan">
    <h2>Monthly payment</h2>
    <label>Loan in ₹ <input type="number" id="amount" value="5000000"></label>
    <label>Interest in % a year <input type="number" id="rate" value="9" step="0.1"></label>
    <label>Years <input type="number" id="years" value="20"></label>
    <output id="emi"></output>
  </form>
  <script>
    const homes = [
      { name: 'Villa with a pool', kind: 'villa', price: 310, photo: 'villa.jpg' },
      { name: 'Flat above the park', kind: 'flat', price: 95, photo: 'room.jpg' },
      { name: 'Loft in the old market', kind: 'flat', price: 140, photo: 'cafe.jpg' },
      { name: 'House at the forest', kind: 'villa', price: 220, photo: 'forest.jpg' },
    ];
    function show(items) {
      found.textContent = \`\${items.length} homes\`;
      list.innerHTML = items.map((h) => \`<article><img src="photos/\${h.photo}" alt=""><h2>\${h.name}</h2><p>₹\${h.price} lakh</p></article>\`).join('');
    }
    show(homes);
    function search() {
      shown.textContent = \`\${max.value} lakh\`;
      show(homes.filter((h) => h.price <= max.value && (kind.value === '' || h.kind === kind.value)));
    }
    max.oninput = search;
    kind.oninput = search;
    function pay() {
      const r = rate.value / 12 / 100, n = years.value * 12, f = (1 + r) ** n;
      emi.textContent = \`₹\${Math.round(amount.value * r * f / (f - 1)).toLocaleString('en-IN')} a month\`;
    }
    loan.oninput = pay;
    pay();
  </script>
</body>
</html>`, hint: { en: `\`**\` is "to the power of" in JavaScript. \`toLocaleString('en-IN')\` writes the commas the Indian way.`, hi: `JavaScript mein \`**\` yaani power. \`toLocaleString('en-IN')\` Indian tarike se comma lagata hai.` } } },
  ],
};
