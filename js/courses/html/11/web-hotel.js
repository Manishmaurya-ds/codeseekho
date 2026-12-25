export default {
  id: 'web-hotel',
  title: { en: 'Premium site 1: a luxury hotel', hi: 'Premium site 1: luxury hotel' },
  blocks: [
    { en: 'The first page of a small luxury hotel: a photo over the whole screen with a see-through menu, rooms, a quote and a booking bar. Everything is quiet: one serif font, one gold tone, much space.', hi: 'Chhote luxury hotel ka pehla page: poori screen par photo aur aar-paar menu, rooms, quote aur booking bar. Sab shaant: ek serif font, ek sunehra tone, bahut jagah.' },
    { result: 10 },
    { exercise: { task: { en: '**Step 1.** The base: `:root` with `--gold: #b08d57`, `--ink: #1d1a17`, `--paper: #f8f4ee`. `*` gets `box-sizing: border-box`. `body` has the margin 0, background `var(--paper)`, text `var(--ink)` and the font `Georgia, serif`.', hi: '**Step 1.** Base: `:root` mein `--gold: #b08d57`, `--ink: #1d1a17`, `--paper: #f8f4ee`. `*` ko `box-sizing: border-box`. `body` margin 0, background `var(--paper)`, text `var(--ink)`, font `Georgia, serif`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    /* Step 1: write here */
  </style>
</head>
<body>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Aruna House | Varkala\\u003c/title>\\n  \\u003cstyle>\\n    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }\\n    footer a { color: inherit; }\\n    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
  </style>
</head>
<body>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** The hero: a `header` with the class `hero`. In it a `nav` with `strong` `Aruna House` and a `div` with the links `Rooms` (`#rooms`) and `Book` (`#book`), then the `h1` `Nine rooms. One horizon.`', hi: '**Step 2.** Hero: class `hero` wala `header`. Usme `nav`: `strong` `Aruna House` aur `div` mein links `Rooms` (`#rooms`) aur `Book` (`#book`), phir `h1` `Nine rooms. One horizon.`' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
  </style>
</head>
<body>
  <!-- Step 2: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Aruna House | Varkala\\u003c/title>\\n  \\u003cstyle>\\n    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }\\n    footer a { color: inherit; }\\n    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003cnav>\\n      \\u003cstrong>Aruna House\\u003c/strong>\\n      \\u003cdiv>\\u003ca href=\\"#rooms\\">Rooms\\u003c/a> \\u003ca href=\\"#book\\">Book\\u003c/a>\\u003c/div>\\n    \\u003c/nav>\\n    \\u003ch1>Nine rooms. One horizon.\\u003c/h1>\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** `.hero` is at least 100vh high (`min-height`), a flex column with `justify-content: space-between`, 24 pixels of padding, text `white`. Background: the shade `linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%))` over `photos/villa.jpg`, centred, `cover`.', hi: '**Step 3.** `.hero` kam se kam 100vh (`min-height`), flex column, `justify-content: space-between`, 24 pixel padding, text `white`. Background: chhaya `linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%))` `photos/villa.jpg` ke upar, beech, `cover`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    /* Step 3: write here */
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Aruna House | Varkala\\u003c/title>\\n  \\u003cstyle>\\n    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }\\n    footer a { color: inherit; }\\n    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }\\n    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003cnav>\\n      \\u003cstrong>Aruna House\\u003c/strong>\\n      \\u003cdiv>\\u003ca href=\\"#rooms\\">Rooms\\u003c/a> \\u003ca href=\\"#book\\">Book\\u003c/a>\\u003c/div>\\n    \\u003c/nav>\\n    \\u003ch1>Nine rooms. One horizon.\\u003c/h1>\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** `nav` is a flex box with its parts at the edges. `nav a` is `white`, without underline, with 20 pixels of margin on the left. `.hero h1` has weight 400, size `clamp(40px, 10vw, 92px)`, line height 1 and margin 0.', hi: '**Step 4.** `nav` flex box, hisse kinaaron par. `nav a` `white`, underline nahi, left margin 20 pixel. `.hero h1` weight 400, size `clamp(40px, 10vw, 92px)`, line height 1, margin 0.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    /* Step 4: write here */
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Aruna House | Varkala\\u003c/title>\\n  \\u003cstyle>\\n    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }\\n    footer a { color: inherit; }\\n    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }\\n    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }\\n    nav { display: flex; justify-content: space-between; }\\n    nav a { color: white; text-decoration: none; margin-left: 20px; }\\n    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003cnav>\\n      \\u003cstrong>Aruna House\\u003c/strong>\\n      \\u003cdiv>\\u003ca href=\\"#rooms\\">Rooms\\u003c/a> \\u003ca href=\\"#book\\">Book\\u003c/a>\\u003c/div>\\n    \\u003c/nav>\\n    \\u003ch1>Nine rooms. One horizon.\\u003c/h1>\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** The story: a `section` with the class `story`, an `h2` `A house, not a hotel` and the paragraph `My grandmother built it in 1962 for a family of eleven. Today it is open for you.`', hi: '**Step 5.** Kahani: class `story` wala `section`, `h2` `A house, not a hotel`, paragraph `My grandmother built it in 1962 for a family of eleven. Today it is open for you.`' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <!-- Step 5: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Aruna House | Varkala\\u003c/title>\\n  \\u003cstyle>\\n    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }\\n    footer a { color: inherit; }\\n    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }\\n    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }\\n    nav { display: flex; justify-content: space-between; }\\n    nav a { color: white; text-decoration: none; margin-left: 20px; }\\n    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003cnav>\\n      \\u003cstrong>Aruna House\\u003c/strong>\\n      \\u003cdiv>\\u003ca href=\\"#rooms\\">Rooms\\u003c/a> \\u003ca href=\\"#book\\">Book\\u003c/a>\\u003c/div>\\n    \\u003c/nav>\\n    \\u003ch1>Nine rooms. One horizon.\\u003c/h1>\\n  \\u003c/header>\\n  \\u003csection class=\\"story\\">\\n    \\u003ch2>A house, not a hotel\\u003c/h2>\\n    \\u003cp>My grandmother built it in 1962 for a family of eleven. Today it is open for you.\\u003c/p>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** `.story` is at most 680 pixels wide, centred (`margin: 0 auto`), with 110 pixels of padding above and below, 24 at the sides, and centred text. `h2` has weight 400 and the size `clamp(28px, 6vw, 48px)`. `.story p` has 20 pixels and line height 1.8.', hi: '**Step 6.** `.story` zyada se zyada 680 pixel, beech (`margin: 0 auto`), padding upar-neeche 110, side 24 pixel, text beech. `h2` weight 400, size `clamp(28px, 6vw, 48px)`. `.story p` 20 pixel, line height 1.8.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    /* Step 6: write here */
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Aruna House | Varkala\\u003c/title>\\n  \\u003cstyle>\\n    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }\\n    footer a { color: inherit; }\\n    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }\\n    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }\\n    nav { display: flex; justify-content: space-between; }\\n    nav a { color: white; text-decoration: none; margin-left: 20px; }\\n    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }\\n    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }\\n    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }\\n    .story p { font-size: 20px; line-height: 1.8; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003cnav>\\n      \\u003cstrong>Aruna House\\u003c/strong>\\n      \\u003cdiv>\\u003ca href=\\"#rooms\\">Rooms\\u003c/a> \\u003ca href=\\"#book\\">Book\\u003c/a>\\u003c/div>\\n    \\u003c/nav>\\n    \\u003ch1>Nine rooms. One horizon.\\u003c/h1>\\n  \\u003c/header>\\n  \\u003csection class=\\"story\\">\\n    \\u003ch2>A house, not a hotel\\u003c/h2>\\n    \\u003cp>My grandmother built it in 1962 for a family of eleven. Today it is open for you.\\u003c/p>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }
    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }
    .story p { font-size: 20px; line-height: 1.8; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** The rooms: a `section` with the id `rooms` and two `article`. First: the image `photos/room.jpg` (`Room with a wooden bed and a sea view`), `h3` `Sea room`, paragraph `38 m², balcony, from ₹14,000`. Second: `photos/sea.jpg` (`The sea in front of the house`), `h3` `Roof suite`, paragraph `70 m², private pool, from ₹28,000`.', hi: '**Step 7.** Rooms: id `rooms` wala `section`, do `article`. Pehla: image `photos/room.jpg` (`Room with a wooden bed and a sea view`), `h3` `Sea room`, paragraph `38 m², balcony, from ₹14,000`. Doosra: `photos/sea.jpg` (`The sea in front of the house`), `h3` `Roof suite`, paragraph `70 m², private pool, from ₹28,000`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }
    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }
    .story p { font-size: 20px; line-height: 1.8; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
  <!-- Step 7: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Aruna House | Varkala\\u003c/title>\\n  \\u003cstyle>\\n    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }\\n    footer a { color: inherit; }\\n    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }\\n    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }\\n    nav { display: flex; justify-content: space-between; }\\n    nav a { color: white; text-decoration: none; margin-left: 20px; }\\n    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }\\n    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }\\n    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }\\n    .story p { font-size: 20px; line-height: 1.8; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003cnav>\\n      \\u003cstrong>Aruna House\\u003c/strong>\\n      \\u003cdiv>\\u003ca href=\\"#rooms\\">Rooms\\u003c/a> \\u003ca href=\\"#book\\">Book\\u003c/a>\\u003c/div>\\n    \\u003c/nav>\\n    \\u003ch1>Nine rooms. One horizon.\\u003c/h1>\\n  \\u003c/header>\\n  \\u003csection class=\\"story\\">\\n    \\u003ch2>A house, not a hotel\\u003c/h2>\\n    \\u003cp>My grandmother built it in 1962 for a family of eleven. Today it is open for you.\\u003c/p>\\n  \\u003c/section>\\n  \\u003csection id=\\"rooms\\">\\n    \\u003carticle>\\n      \\u003cimg src=\\"photos/room.jpg\\" alt=\\"Room with a wooden bed and a sea view\\">\\n      \\u003ch3>Sea room\\u003c/h3>\\n      \\u003cp>38 m², balcony, from ₹14,000\\u003c/p>\\n    \\u003c/article>\\n    \\u003carticle>\\n      \\u003cimg src=\\"photos/sea.jpg\\" alt=\\"The sea in front of the house\\">\\n      \\u003ch3>Roof suite\\u003c/h3>\\n      \\u003cp>70 m², private pool, from ₹28,000\\u003c/p>\\n    \\u003c/article>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }
    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }
    .story p { font-size: 20px; line-height: 1.8; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
  <section id="rooms">
    <article>
      <img src="photos/room.jpg" alt="Room with a wooden bed and a sea view">
      <h3>Sea room</h3>
      <p>38 m², balcony, from ₹14,000</p>
    </article>
    <article>
      <img src="photos/sea.jpg" alt="The sea in front of the house">
      <h3>Roof suite</h3>
      <p>70 m², private pool, from ₹28,000</p>
    </article>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** `#rooms` is a grid with columns that fit by themselves (at least 280 pixels), gap 32 pixels, padding 24 pixels. `article` hides what sticks out. `article img` is 100% wide, has the shape 4 to 3, `object-fit: cover` and `transition: transform 0.8s`. On `article:hover img` it grows to the scale 1.05. `h3` has weight 400 and 26 pixels.', hi: '**Step 8.** `#rooms` grid, columns khud fit (kam se kam 280 pixel), gap 32, padding 24 pixel. `article` bahar ka hissa chhupaye. `article img` 100% chaudi, aakaar 4 se 3, `object-fit: cover`, `transition: transform 0.8s`. `article:hover img` par scale 1.05. `h3` weight 400, 26 pixel.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }
    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }
    .story p { font-size: 20px; line-height: 1.8; }
    /* Step 8: write here */
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
  <section id="rooms">
    <article>
      <img src="photos/room.jpg" alt="Room with a wooden bed and a sea view">
      <h3>Sea room</h3>
      <p>38 m², balcony, from ₹14,000</p>
    </article>
    <article>
      <img src="photos/sea.jpg" alt="The sea in front of the house">
      <h3>Roof suite</h3>
      <p>70 m², private pool, from ₹28,000</p>
    </article>
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Aruna House | Varkala\\u003c/title>\\n  \\u003cstyle>\\n    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }\\n    footer a { color: inherit; }\\n    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }\\n    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }\\n    nav { display: flex; justify-content: space-between; }\\n    nav a { color: white; text-decoration: none; margin-left: 20px; }\\n    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }\\n    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }\\n    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }\\n    .story p { font-size: 20px; line-height: 1.8; }\\n    #rooms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; padding: 24px; }\\n    article { overflow: hidden; }\\n    article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 0.8s; }\\n    article:hover img { transform: scale(1.05); }\\n    h3 { font-weight: 400; font-size: 26px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003cnav>\\n      \\u003cstrong>Aruna House\\u003c/strong>\\n      \\u003cdiv>\\u003ca href=\\"#rooms\\">Rooms\\u003c/a> \\u003ca href=\\"#book\\">Book\\u003c/a>\\u003c/div>\\n    \\u003c/nav>\\n    \\u003ch1>Nine rooms. One horizon.\\u003c/h1>\\n  \\u003c/header>\\n  \\u003csection class=\\"story\\">\\n    \\u003ch2>A house, not a hotel\\u003c/h2>\\n    \\u003cp>My grandmother built it in 1962 for a family of eleven. Today it is open for you.\\u003c/p>\\n  \\u003c/section>\\n  \\u003csection id=\\"rooms\\">\\n    \\u003carticle>\\n      \\u003cimg src=\\"photos/room.jpg\\" alt=\\"Room with a wooden bed and a sea view\\">\\n      \\u003ch3>Sea room\\u003c/h3>\\n      \\u003cp>38 m², balcony, from ₹14,000\\u003c/p>\\n    \\u003c/article>\\n    \\u003carticle>\\n      \\u003cimg src=\\"photos/sea.jpg\\" alt=\\"The sea in front of the house\\">\\n      \\u003ch3>Roof suite\\u003c/h3>\\n      \\u003cp>70 m², private pool, from ₹28,000\\u003c/p>\\n    \\u003c/article>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }
    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }
    .story p { font-size: 20px; line-height: 1.8; }
    #rooms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; padding: 24px; }
    article { overflow: hidden; }
    article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 0.8s; }
    article:hover img { transform: scale(1.05); }
    h3 { font-weight: 400; font-size: 26px; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
  <section id="rooms">
    <article>
      <img src="photos/room.jpg" alt="Room with a wooden bed and a sea view">
      <h3>Sea room</h3>
      <p>38 m², balcony, from ₹14,000</p>
    </article>
    <article>
      <img src="photos/sea.jpg" alt="The sea in front of the house">
      <h3>Roof suite</h3>
      <p>70 m², private pool, from ₹28,000</p>
    </article>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 9.** The booking bar: a `form` with the id `book`, three labels around fields: `Arrival ` (date, `from`), `Departure ` (date, `to`), `Guests ` (number, `guests`, from 1 to 4, start 2), and the button `Check dates`.', hi: '**Step 9.** Booking bar: id `book` wala `form`, teen labels: `Arrival ` (date, `from`), `Departure ` (date, `to`), `Guests ` (number, `guests`, 1 se 4, shuru 2), aur button `Check dates`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }
    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }
    .story p { font-size: 20px; line-height: 1.8; }
    #rooms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; padding: 24px; }
    article { overflow: hidden; }
    article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 0.8s; }
    article:hover img { transform: scale(1.05); }
    h3 { font-weight: 400; font-size: 26px; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
  <section id="rooms">
    <article>
      <img src="photos/room.jpg" alt="Room with a wooden bed and a sea view">
      <h3>Sea room</h3>
      <p>38 m², balcony, from ₹14,000</p>
    </article>
    <article>
      <img src="photos/sea.jpg" alt="The sea in front of the house">
      <h3>Roof suite</h3>
      <p>70 m², private pool, from ₹28,000</p>
    </article>
  </section>
  <!-- Step 9: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Aruna House | Varkala\\u003c/title>\\n  \\u003cstyle>\\n    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }\\n    footer a { color: inherit; }\\n    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }\\n    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }\\n    nav { display: flex; justify-content: space-between; }\\n    nav a { color: white; text-decoration: none; margin-left: 20px; }\\n    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }\\n    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }\\n    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }\\n    .story p { font-size: 20px; line-height: 1.8; }\\n    #rooms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; padding: 24px; }\\n    article { overflow: hidden; }\\n    article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 0.8s; }\\n    article:hover img { transform: scale(1.05); }\\n    h3 { font-weight: 400; font-size: 26px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003cnav>\\n      \\u003cstrong>Aruna House\\u003c/strong>\\n      \\u003cdiv>\\u003ca href=\\"#rooms\\">Rooms\\u003c/a> \\u003ca href=\\"#book\\">Book\\u003c/a>\\u003c/div>\\n    \\u003c/nav>\\n    \\u003ch1>Nine rooms. One horizon.\\u003c/h1>\\n  \\u003c/header>\\n  \\u003csection class=\\"story\\">\\n    \\u003ch2>A house, not a hotel\\u003c/h2>\\n    \\u003cp>My grandmother built it in 1962 for a family of eleven. Today it is open for you.\\u003c/p>\\n  \\u003c/section>\\n  \\u003csection id=\\"rooms\\">\\n    \\u003carticle>\\n      \\u003cimg src=\\"photos/room.jpg\\" alt=\\"Room with a wooden bed and a sea view\\">\\n      \\u003ch3>Sea room\\u003c/h3>\\n      \\u003cp>38 m², balcony, from ₹14,000\\u003c/p>\\n    \\u003c/article>\\n    \\u003carticle>\\n      \\u003cimg src=\\"photos/sea.jpg\\" alt=\\"The sea in front of the house\\">\\n      \\u003ch3>Roof suite\\u003c/h3>\\n      \\u003cp>70 m², private pool, from ₹28,000\\u003c/p>\\n    \\u003c/article>\\n  \\u003c/section>\\n  \\u003cform id=\\"book\\">\\n    \\u003clabel>Arrival \\u003cinput type=\\"date\\" name=\\"from\\">\\u003c/label>\\n    \\u003clabel>Departure \\u003cinput type=\\"date\\" name=\\"to\\">\\u003c/label>\\n    \\u003clabel>Guests \\u003cinput type=\\"number\\" name=\\"guests\\" min=\\"1\\" max=\\"4\\" value=\\"2\\">\\u003c/label>\\n    \\u003cbutton>Check dates\\u003c/button>\\n  \\u003c/form>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }
    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }
    .story p { font-size: 20px; line-height: 1.8; }
    #rooms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; padding: 24px; }
    article { overflow: hidden; }
    article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 0.8s; }
    article:hover img { transform: scale(1.05); }
    h3 { font-weight: 400; font-size: 26px; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
  <section id="rooms">
    <article>
      <img src="photos/room.jpg" alt="Room with a wooden bed and a sea view">
      <h3>Sea room</h3>
      <p>38 m², balcony, from ₹14,000</p>
    </article>
    <article>
      <img src="photos/sea.jpg" alt="The sea in front of the house">
      <h3>Roof suite</h3>
      <p>70 m², private pool, from ₹28,000</p>
    </article>
  </section>
  <form id="book">
    <label>Arrival <input type="date" name="from"></label>
    <label>Departure <input type="date" name="to"></label>
    <label>Guests <input type="number" name="guests" min="1" max="4" value="2"></label>
    <button>Check dates</button>
  </form>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 10.** `#book` is a flex box that wraps, centred, gap 24 pixels, padding 48 and 24 pixels, background `var(--ink)`, text `white`. Its `input` and `button` inherit the font and have 12 pixels of padding and no border. The `button` has the background `var(--gold)` and the text `white`.', hi: '**Step 10.** `#book` wrap hone wala flex box, beech, gap 24, padding 48 aur 24 pixel, background `var(--ink)`, text `white`. Uske `input` aur `button` font inherit karein, 12 pixel padding, border `0`. `button` background `var(--gold)`, text `white`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }
    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }
    .story p { font-size: 20px; line-height: 1.8; }
    #rooms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; padding: 24px; }
    article { overflow: hidden; }
    article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 0.8s; }
    article:hover img { transform: scale(1.05); }
    h3 { font-weight: 400; font-size: 26px; }
    /* Step 10: write here */
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
  <section id="rooms">
    <article>
      <img src="photos/room.jpg" alt="Room with a wooden bed and a sea view">
      <h3>Sea room</h3>
      <p>38 m², balcony, from ₹14,000</p>
    </article>
    <article>
      <img src="photos/sea.jpg" alt="The sea in front of the house">
      <h3>Roof suite</h3>
      <p>70 m², private pool, from ₹28,000</p>
    </article>
  </section>
  <form id="book">
    <label>Arrival <input type="date" name="from"></label>
    <label>Departure <input type="date" name="to"></label>
    <label>Guests <input type="number" name="guests" min="1" max="4" value="2"></label>
    <button>Check dates</button>
  </form>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Aruna House | Varkala\\u003c/title>\\n  \\u003cstyle>\\n    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }\\n    footer a { color: inherit; }\\n    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }\\n    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }\\n    nav { display: flex; justify-content: space-between; }\\n    nav a { color: white; text-decoration: none; margin-left: 20px; }\\n    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }\\n    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }\\n    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }\\n    .story p { font-size: 20px; line-height: 1.8; }\\n    #rooms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; padding: 24px; }\\n    article { overflow: hidden; }\\n    article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 0.8s; }\\n    article:hover img { transform: scale(1.05); }\\n    h3 { font-weight: 400; font-size: 26px; }\\n    #book { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; padding: 48px 24px; background: var(--ink); color: white; }\\n    #book input, #book button { font: inherit; padding: 12px; border: 0; }\\n    #book button { background: var(--gold); color: white; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003cnav>\\n      \\u003cstrong>Aruna House\\u003c/strong>\\n      \\u003cdiv>\\u003ca href=\\"#rooms\\">Rooms\\u003c/a> \\u003ca href=\\"#book\\">Book\\u003c/a>\\u003c/div>\\n    \\u003c/nav>\\n    \\u003ch1>Nine rooms. One horizon.\\u003c/h1>\\n  \\u003c/header>\\n  \\u003csection class=\\"story\\">\\n    \\u003ch2>A house, not a hotel\\u003c/h2>\\n    \\u003cp>My grandmother built it in 1962 for a family of eleven. Today it is open for you.\\u003c/p>\\n  \\u003c/section>\\n  \\u003csection id=\\"rooms\\">\\n    \\u003carticle>\\n      \\u003cimg src=\\"photos/room.jpg\\" alt=\\"Room with a wooden bed and a sea view\\">\\n      \\u003ch3>Sea room\\u003c/h3>\\n      \\u003cp>38 m², balcony, from ₹14,000\\u003c/p>\\n    \\u003c/article>\\n    \\u003carticle>\\n      \\u003cimg src=\\"photos/sea.jpg\\" alt=\\"The sea in front of the house\\">\\n      \\u003ch3>Roof suite\\u003c/h3>\\n      \\u003cp>70 m², private pool, from ₹28,000\\u003c/p>\\n    \\u003c/article>\\n  \\u003c/section>\\n  \\u003cform id=\\"book\\">\\n    \\u003clabel>Arrival \\u003cinput type=\\"date\\" name=\\"from\\">\\u003c/label>\\n    \\u003clabel>Departure \\u003cinput type=\\"date\\" name=\\"to\\">\\u003c/label>\\n    \\u003clabel>Guests \\u003cinput type=\\"number\\" name=\\"guests\\" min=\\"1\\" max=\\"4\\" value=\\"2\\">\\u003c/label>\\n    \\u003cbutton>Check dates\\u003c/button>\\n  \\u003c/form>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }
    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }
    .story p { font-size: 20px; line-height: 1.8; }
    #rooms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; padding: 24px; }
    article { overflow: hidden; }
    article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 0.8s; }
    article:hover img { transform: scale(1.05); }
    h3 { font-weight: 400; font-size: 26px; }
    #book { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; padding: 48px 24px; background: var(--ink); color: white; }
    #book input, #book button { font: inherit; padding: 12px; border: 0; }
    #book button { background: var(--gold); color: white; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
  <section id="rooms">
    <article>
      <img src="photos/room.jpg" alt="Room with a wooden bed and a sea view">
      <h3>Sea room</h3>
      <p>38 m², balcony, from ₹14,000</p>
    </article>
    <article>
      <img src="photos/sea.jpg" alt="The sea in front of the house">
      <h3>Roof suite</h3>
      <p>70 m², private pool, from ₹28,000</p>
    </article>
  </section>
  <form id="book">
    <label>Arrival <input type="date" name="from"></label>
    <label>Departure <input type="date" name="to"></label>
    <label>Guests <input type="number" name="guests" min="1" max="4" value="2"></label>
    <button>Check dates</button>
  </form>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 11.** The footer: an `address` inside a `footer` with three lines: `Aruna House`, `Cliff Road, Varkala`, and the phone link `+91 470 000 0000` to `tel:+914700000000`.', hi: '**Step 11.** Footer: `footer` ke andar `address`, teen lines: `Aruna House`, `Cliff Road, Varkala`, aur phone link `+91 470 000 0000` jo `tel:+914700000000` par jaaye.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }
    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }
    .story p { font-size: 20px; line-height: 1.8; }
    #rooms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; padding: 24px; }
    article { overflow: hidden; }
    article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 0.8s; }
    article:hover img { transform: scale(1.05); }
    h3 { font-weight: 400; font-size: 26px; }
    #book { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; padding: 48px 24px; background: var(--ink); color: white; }
    #book input, #book button { font: inherit; padding: 12px; border: 0; }
    #book button { background: var(--gold); color: white; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
  <section id="rooms">
    <article>
      <img src="photos/room.jpg" alt="Room with a wooden bed and a sea view">
      <h3>Sea room</h3>
      <p>38 m², balcony, from ₹14,000</p>
    </article>
    <article>
      <img src="photos/sea.jpg" alt="The sea in front of the house">
      <h3>Roof suite</h3>
      <p>70 m², private pool, from ₹28,000</p>
    </article>
  </section>
  <form id="book">
    <label>Arrival <input type="date" name="from"></label>
    <label>Departure <input type="date" name="to"></label>
    <label>Guests <input type="number" name="guests" min="1" max="4" value="2"></label>
    <button>Check dates</button>
  </form>
  <!-- Step 11: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Aruna House | Varkala\\u003c/title>\\n  \\u003cstyle>\\n    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }\\n    footer a { color: inherit; }\\n    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }\\n    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }\\n    nav { display: flex; justify-content: space-between; }\\n    nav a { color: white; text-decoration: none; margin-left: 20px; }\\n    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }\\n    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }\\n    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }\\n    .story p { font-size: 20px; line-height: 1.8; }\\n    #rooms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; padding: 24px; }\\n    article { overflow: hidden; }\\n    article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 0.8s; }\\n    article:hover img { transform: scale(1.05); }\\n    h3 { font-weight: 400; font-size: 26px; }\\n    #book { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; padding: 48px 24px; background: var(--ink); color: white; }\\n    #book input, #book button { font: inherit; padding: 12px; border: 0; }\\n    #book button { background: var(--gold); color: white; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003cnav>\\n      \\u003cstrong>Aruna House\\u003c/strong>\\n      \\u003cdiv>\\u003ca href=\\"#rooms\\">Rooms\\u003c/a> \\u003ca href=\\"#book\\">Book\\u003c/a>\\u003c/div>\\n    \\u003c/nav>\\n    \\u003ch1>Nine rooms. One horizon.\\u003c/h1>\\n  \\u003c/header>\\n  \\u003csection class=\\"story\\">\\n    \\u003ch2>A house, not a hotel\\u003c/h2>\\n    \\u003cp>My grandmother built it in 1962 for a family of eleven. Today it is open for you.\\u003c/p>\\n  \\u003c/section>\\n  \\u003csection id=\\"rooms\\">\\n    \\u003carticle>\\n      \\u003cimg src=\\"photos/room.jpg\\" alt=\\"Room with a wooden bed and a sea view\\">\\n      \\u003ch3>Sea room\\u003c/h3>\\n      \\u003cp>38 m², balcony, from ₹14,000\\u003c/p>\\n    \\u003c/article>\\n    \\u003carticle>\\n      \\u003cimg src=\\"photos/sea.jpg\\" alt=\\"The sea in front of the house\\">\\n      \\u003ch3>Roof suite\\u003c/h3>\\n      \\u003cp>70 m², private pool, from ₹28,000\\u003c/p>\\n    \\u003c/article>\\n  \\u003c/section>\\n  \\u003cform id=\\"book\\">\\n    \\u003clabel>Arrival \\u003cinput type=\\"date\\" name=\\"from\\">\\u003c/label>\\n    \\u003clabel>Departure \\u003cinput type=\\"date\\" name=\\"to\\">\\u003c/label>\\n    \\u003clabel>Guests \\u003cinput type=\\"number\\" name=\\"guests\\" min=\\"1\\" max=\\"4\\" value=\\"2\\">\\u003c/label>\\n    \\u003cbutton>Check dates\\u003c/button>\\n  \\u003c/form>\\n  \\u003cfooter>\\n    \\u003caddress>\\n      Aruna House\\u003cbr>\\n      Cliff Road, Varkala\\u003cbr>\\n      \\u003ca href=\\"tel:+914700000000\\">+91 470 000 0000\\u003c/a>\\n    \\u003c/address>\\n  \\u003c/footer>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aruna House | Varkala</title>
  <style>
    footer { padding: 56px 24px; text-align: center; line-height: 1.9; }
    footer a { color: inherit; }
    :root { --gold: #b08d57; --ink: #1d1a17; --paper: #f8f4ee; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: Georgia, serif; }
    .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; color: white; background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 55%)), url(photos/villa.jpg) center / cover; }
    nav { display: flex; justify-content: space-between; }
    nav a { color: white; text-decoration: none; margin-left: 20px; }
    .hero h1 { font-weight: 400; font-size: clamp(40px, 10vw, 92px); line-height: 1; margin: 0; }
    .story { max-width: 680px; margin: 0 auto; padding: 110px 24px; text-align: center; }
    h2 { font-weight: 400; font-size: clamp(28px, 6vw, 48px); }
    .story p { font-size: 20px; line-height: 1.8; }
    #rooms { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; padding: 24px; }
    article { overflow: hidden; }
    article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 0.8s; }
    article:hover img { transform: scale(1.05); }
    h3 { font-weight: 400; font-size: 26px; }
    #book { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; padding: 48px 24px; background: var(--ink); color: white; }
    #book input, #book button { font: inherit; padding: 12px; border: 0; }
    #book button { background: var(--gold); color: white; }
  </style>
</head>
<body>
  <header class="hero">
    <nav>
      <strong>Aruna House</strong>
      <div><a href="#rooms">Rooms</a> <a href="#book">Book</a></div>
    </nav>
    <h1>Nine rooms. One horizon.</h1>
  </header>
  <section class="story">
    <h2>A house, not a hotel</h2>
    <p>My grandmother built it in 1962 for a family of eleven. Today it is open for you.</p>
  </section>
  <section id="rooms">
    <article>
      <img src="photos/room.jpg" alt="Room with a wooden bed and a sea view">
      <h3>Sea room</h3>
      <p>38 m², balcony, from ₹14,000</p>
    </article>
    <article>
      <img src="photos/sea.jpg" alt="The sea in front of the house">
      <h3>Roof suite</h3>
      <p>70 m², private pool, from ₹28,000</p>
    </article>
  </section>
  <form id="book">
    <label>Arrival <input type="date" name="from"></label>
    <label>Departure <input type="date" name="to"></label>
    <label>Guests <input type="number" name="guests" min="1" max="4" value="2"></label>
    <button>Check dates</button>
  </form>
  <footer>
    <address>
      Aruna House<br>
      Cliff Road, Varkala<br>
      <a href="tel:+914700000000">+91 470 000 0000</a>
    </address>
  </footer>
</body>
</html>` } },
    { tip: { en: 'Now make it your own: other photo, other colours in `:root`, other rooms. Copy the finished code into a file `index.html` on your computer. The photos of the lessons are only here, so take your own.', hi: 'Ab ise apna banao: doosri photo, `:root` mein doosre rang, doosre rooms. Taiyaar code apne computer par `index.html` mein copy karo. Lessons ki photos sirf yahan hain, isliye apni lo.' } },
    { exercise: { task: { en: 'Make the arrival useful: the departure may not be before the arrival. Finish the script: when `from` changes, `min` of `to` becomes the value of `from`.', hi: 'Arrival ko kaam ka banao: departure arrival se pehle na ho. Script poora karo: `from` badle toh `to` ka `min` `from` ki value ho.' }, starter: `<label>Arrival <input type="date" id="from"></label>
<label>Departure <input type="date" id="to"></label>
<script>

</script>`, test: `return ck([["js:($('#from').value = '2027-03-05', $('#from').dispatchEvent(new Event('input', { bubbles: true })), $('#from').dispatchEvent(new Event('change', { bubbles: true })), $('#to').min === '2027-03-05')","After choosing 5 March, min of the departure should be 2027-03-05.","5 March chunne par departure ka min 2027-03-05 ho."]]);`, solution: `<label>Arrival <input type="date" id="from"></label>
<label>Departure <input type="date" id="to"></label>
<script>
  const a = document.getElementById('from'), b = document.getElementById('to');
  a.onchange = () => { b.min = a.value; };
</script>` } },
  ],
};
