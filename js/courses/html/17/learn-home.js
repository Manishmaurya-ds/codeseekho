export default {
  id: 'learn-home',
  title: { en: `The home page: today's card and all days`, hi: 'Home page: aaj ka card aur saare din' },
  blocks: [
    { en: 'The home page answers one question: **what do I do today?** So the biggest thing on it is a dark card with one golden button. Below it stand all days as small cards: done, open, or still locked.', hi: 'Home page ek sawaal ka jawab hai: **aaj kya karna hai?** Isliye sabse badi cheez ek gehra card hai, ek sunehre button ke saath. Neeche saare din chhote cards mein: ho gaya, khula, ya abhi band.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** The bar: a `header` with the link `Shabd` to `#/` (class `brand`) and a `nav` with `Home` (`#/`), `Board` (`#/board`), `Streaks` (`#/streaks`). `Home` is the current page (`aria-current="page"`).', hi: '**Step 1.** Bar: `header` mein link `Shabd` jo `#/` par jaaye (class `brand`) aur `nav` mein `Home` (`#/`), `Board` (`#/board`), `Streaks` (`#/streaks`). `Home` abhi ka page (`aria-current="page"`).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
  </style>
</head>
<body>
  <!-- Step 1: write here -->
  <main>
  </main>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Shabd | A hundred days of words\\u003c/title>\\n  \\u003cstyle>\\n    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }\\n    main { max-width: 860px; margin: auto; padding: 20px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ca class=\\"brand\\" href=\\"#/\\">Shabd\\u003c/a>\\n    \\u003cnav>\\n      \\u003ca href=\\"#/\\" aria-current=\\"page\\">Home\\u003c/a>\\n      \\u003ca href=\\"#/board\\">Board\\u003c/a>\\n      \\u003ca href=\\"#/streaks\\">Streaks\\u003c/a>\\n    \\u003c/nav>\\n  \\u003c/header>\\n  \\u003cmain>\\n  \\u003c/main>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
  </main>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** `header`: sticky on top, a flex box with its parts at the edges, `align-items: center`, padding 12 and 20 pixels, background `rgb(251 247 239 / 85%)`, `backdrop-filter: blur(10px)`, a line below `1px solid #e6dcc8`. Links in it: inherited colour, no underline. `nav a`: padding 8 and 14 pixels, corners 999. The current one (`[aria-current]`): background `var(--ink)`, text `var(--paper)`.', hi: '**Step 2.** `header`: upar sticky, flex box, hisse kinaaron par, `align-items: center`, padding 12 aur 20 pixel, background `rgb(251 247 239 / 85%)`, `backdrop-filter: blur(10px)`, neeche line `1px solid #e6dcc8`. Uske links: rang inherit, underline nahi. `nav a`: padding 8 aur 14 pixel, kone 999. Abhi wala (`[aria-current]`): background `var(--ink)`, text `var(--paper)`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    /* Step 2: write here */
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
  </main>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Shabd | A hundred days of words\\u003c/title>\\n  \\u003cstyle>\\n    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }\\n    main { max-width: 860px; margin: auto; padding: 20px; }\\n    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }\\n    header a { color: inherit; text-decoration: none; }\\n    nav a { padding: 8px 14px; border-radius: 999px; }\\n    nav a[aria-current] { background: var(--ink); color: var(--paper); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ca class=\\"brand\\" href=\\"#/\\">Shabd\\u003c/a>\\n    \\u003cnav>\\n      \\u003ca href=\\"#/\\" aria-current=\\"page\\">Home\\u003c/a>\\n      \\u003ca href=\\"#/board\\">Board\\u003c/a>\\n      \\u003ca href=\\"#/streaks\\">Streaks\\u003c/a>\\n    \\u003c/nav>\\n  \\u003c/header>\\n  \\u003cmain>\\n  \\u003c/main>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
  </main>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** The title: a `section` with the class `hero`, a paragraph with the class `small` and the text `A few words every day`, the `h1` `100 Days <em>of</em> Words`.', hi: '**Step 3.** Title: class `hero` ka `section`, class `small` ka paragraph `A few words every day`, `h1` `100 Days <em>of</em> Words`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <!-- Step 3: write here -->
  </main>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Shabd | A hundred days of words\\u003c/title>\\n  \\u003cstyle>\\n    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }\\n    main { max-width: 860px; margin: auto; padding: 20px; }\\n    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }\\n    header a { color: inherit; text-decoration: none; }\\n    nav a { padding: 8px 14px; border-radius: 999px; }\\n    nav a[aria-current] { background: var(--ink); color: var(--paper); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ca class=\\"brand\\" href=\\"#/\\">Shabd\\u003c/a>\\n    \\u003cnav>\\n      \\u003ca href=\\"#/\\" aria-current=\\"page\\">Home\\u003c/a>\\n      \\u003ca href=\\"#/board\\">Board\\u003c/a>\\n      \\u003ca href=\\"#/streaks\\">Streaks\\u003c/a>\\n    \\u003c/nav>\\n  \\u003c/header>\\n  \\u003cmain>\\n    \\u003csection class=\\"hero\\">\\n      \\u003cp class=\\"small\\">A few words every day\\u003c/p>\\n      \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n    \\u003c/section>\\n  \\u003c/main>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <p class="small">A few words every day</p>
      <h1>100 Days <em>of</em> Words</h1>
    </section>
  </main>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** `.hero`: centred text, 50 pixels of padding above and below, none at the sides. `.small`: size 13 pixels, weight 700, letter spacing `0.14em`, colour `var(--rust)`, font family `Poppins, system-ui, sans-serif`. `h1`: size `clamp(38px, 8vw, 68px)`, line height 1.05, weight 600, no margin. `h1 em` has the colour `var(--rust)`.', hi: '**Step 4.** `.hero`: text beech, upar-neeche 50 pixel padding, side 0. `.small`: 13 pixel, weight 700, letter spacing `0.14em`, rang `var(--rust)`, font family `Poppins, system-ui, sans-serif`. `h1`: size `clamp(38px, 8vw, 68px)`, line height 1.05, weight 600, margin 0. `h1 em` rang `var(--rust)`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
    /* Step 4: write here */
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <p class="small">A few words every day</p>
      <h1>100 Days <em>of</em> Words</h1>
    </section>
  </main>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Shabd | A hundred days of words\\u003c/title>\\n  \\u003cstyle>\\n    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }\\n    main { max-width: 860px; margin: auto; padding: 20px; }\\n    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }\\n    header a { color: inherit; text-decoration: none; }\\n    nav a { padding: 8px 14px; border-radius: 999px; }\\n    nav a[aria-current] { background: var(--ink); color: var(--paper); }\\n    .hero { text-align: center; padding: 50px 0; }\\n    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }\\n    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }\\n    h1 em { color: var(--rust); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ca class=\\"brand\\" href=\\"#/\\">Shabd\\u003c/a>\\n    \\u003cnav>\\n      \\u003ca href=\\"#/\\" aria-current=\\"page\\">Home\\u003c/a>\\n      \\u003ca href=\\"#/board\\">Board\\u003c/a>\\n      \\u003ca href=\\"#/streaks\\">Streaks\\u003c/a>\\n    \\u003c/nav>\\n  \\u003c/header>\\n  \\u003cmain>\\n    \\u003csection class=\\"hero\\">\\n      \\u003cp class=\\"small\\">A few words every day\\u003c/p>\\n      \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n    \\u003c/section>\\n  \\u003c/main>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
    .hero { text-align: center; padding: 50px 0; }
    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }
    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }
    h1 em { color: var(--rust); }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <p class="small">A few words every day</p>
      <h1>100 Days <em>of</em> Words</h1>
    </section>
  </main>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** Today: a `section` with the class `today`: the paragraph (class `small`) `Today, day 4`, the `h2` `Eighteen new words are ready`, and two links with the class `btn`: `Open day 4` (`#/day/4`) and `Take the quiz` (`#/quiz/4`), the second also with the class `line`.', hi: '**Step 5.** Aaj: class `today` ka `section`: paragraph (class `small`) `Today, day 4`, `h2` `Eighteen new words are ready`, aur class `btn` ke do links: `Open day 4` (`#/day/4`) aur `Take the quiz` (`#/quiz/4`), doosre par class `line` bhi.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
    .hero { text-align: center; padding: 50px 0; }
    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }
    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }
    h1 em { color: var(--rust); }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <p class="small">A few words every day</p>
      <h1>100 Days <em>of</em> Words</h1>
    </section>
    <!-- Step 5: write here -->
  </main>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Shabd | A hundred days of words\\u003c/title>\\n  \\u003cstyle>\\n    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }\\n    main { max-width: 860px; margin: auto; padding: 20px; }\\n    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }\\n    header a { color: inherit; text-decoration: none; }\\n    nav a { padding: 8px 14px; border-radius: 999px; }\\n    nav a[aria-current] { background: var(--ink); color: var(--paper); }\\n    .hero { text-align: center; padding: 50px 0; }\\n    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }\\n    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }\\n    h1 em { color: var(--rust); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ca class=\\"brand\\" href=\\"#/\\">Shabd\\u003c/a>\\n    \\u003cnav>\\n      \\u003ca href=\\"#/\\" aria-current=\\"page\\">Home\\u003c/a>\\n      \\u003ca href=\\"#/board\\">Board\\u003c/a>\\n      \\u003ca href=\\"#/streaks\\">Streaks\\u003c/a>\\n    \\u003c/nav>\\n  \\u003c/header>\\n  \\u003cmain>\\n    \\u003csection class=\\"hero\\">\\n      \\u003cp class=\\"small\\">A few words every day\\u003c/p>\\n      \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n    \\u003c/section>\\n    \\u003csection class=\\"today\\">\\n      \\u003cp class=\\"small\\">Today, day 4\\u003c/p>\\n      \\u003ch2>Eighteen new words are ready\\u003c/h2>\\n      \\u003ca class=\\"btn\\" href=\\"#/day/4\\">Open day 4\\u003c/a>\\n      \\u003ca class=\\"btn line\\" href=\\"#/quiz/4\\">Take the quiz\\u003c/a>\\n    \\u003c/section>\\n  \\u003c/main>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
    .hero { text-align: center; padding: 50px 0; }
    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }
    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }
    h1 em { color: var(--rust); }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <p class="small">A few words every day</p>
      <h1>100 Days <em>of</em> Words</h1>
    </section>
    <section class="today">
      <p class="small">Today, day 4</p>
      <h2>Eighteen new words are ready</h2>
      <a class="btn" href="#/day/4">Open day 4</a>
      <a class="btn line" href="#/quiz/4">Take the quiz</a>
    </section>
  </main>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** `.today`: padding 32 pixels, corners 22, text `#f6eedd`, background: a golden light `radial-gradient(circle at 90% 10%, rgb(201 162 75 / 70%), transparent 35%)` over `linear-gradient(120deg, #2b2622, #4a3a2e)`. `.today .small` in `var(--gold)`. `.btn`: `inline-block`, padding 12 and 24, corners 999, background `linear-gradient(#e2c06c, #b98f36)`, text `var(--ink)`, no underline. `.line`: background `none`, border `1px solid #a08d74`, text `inherit`.', hi: '**Step 6.** `.today`: padding 32, kone 22 pixel, text `#f6eedd`, background: sunehri roshni `radial-gradient(circle at 90% 10%, rgb(201 162 75 / 70%), transparent 35%)`, neeche `linear-gradient(120deg, #2b2622, #4a3a2e)`. `.today .small` rang `var(--gold)`. `.btn`: `inline-block`, padding 12 aur 24, kone 999, background `linear-gradient(#e2c06c, #b98f36)`, text `var(--ink)`, underline nahi. `.line`: background `none`, border `1px solid #a08d74`, text `inherit`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
    .hero { text-align: center; padding: 50px 0; }
    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }
    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }
    h1 em { color: var(--rust); }
    /* Step 6: write here */
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <p class="small">A few words every day</p>
      <h1>100 Days <em>of</em> Words</h1>
    </section>
    <section class="today">
      <p class="small">Today, day 4</p>
      <h2>Eighteen new words are ready</h2>
      <a class="btn" href="#/day/4">Open day 4</a>
      <a class="btn line" href="#/quiz/4">Take the quiz</a>
    </section>
  </main>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Shabd | A hundred days of words\\u003c/title>\\n  \\u003cstyle>\\n    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }\\n    main { max-width: 860px; margin: auto; padding: 20px; }\\n    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }\\n    header a { color: inherit; text-decoration: none; }\\n    nav a { padding: 8px 14px; border-radius: 999px; }\\n    nav a[aria-current] { background: var(--ink); color: var(--paper); }\\n    .hero { text-align: center; padding: 50px 0; }\\n    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }\\n    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }\\n    h1 em { color: var(--rust); }\\n    .today { padding: 32px; border-radius: 22px; color: #f6eedd; background: radial-gradient(circle at 90% 10%, rgb(201 162 75 / 70%), transparent 35%), linear-gradient(120deg, #2b2622, #4a3a2e); }\\n    .today .small { color: var(--gold); }\\n    .btn { display: inline-block; padding: 12px 24px; border-radius: 999px; background: linear-gradient(#e2c06c, #b98f36); color: var(--ink); text-decoration: none; }\\n    .line { background: none; border: 1px solid #a08d74; color: inherit; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ca class=\\"brand\\" href=\\"#/\\">Shabd\\u003c/a>\\n    \\u003cnav>\\n      \\u003ca href=\\"#/\\" aria-current=\\"page\\">Home\\u003c/a>\\n      \\u003ca href=\\"#/board\\">Board\\u003c/a>\\n      \\u003ca href=\\"#/streaks\\">Streaks\\u003c/a>\\n    \\u003c/nav>\\n  \\u003c/header>\\n  \\u003cmain>\\n    \\u003csection class=\\"hero\\">\\n      \\u003cp class=\\"small\\">A few words every day\\u003c/p>\\n      \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n    \\u003c/section>\\n    \\u003csection class=\\"today\\">\\n      \\u003cp class=\\"small\\">Today, day 4\\u003c/p>\\n      \\u003ch2>Eighteen new words are ready\\u003c/h2>\\n      \\u003ca class=\\"btn\\" href=\\"#/day/4\\">Open day 4\\u003c/a>\\n      \\u003ca class=\\"btn line\\" href=\\"#/quiz/4\\">Take the quiz\\u003c/a>\\n    \\u003c/section>\\n  \\u003c/main>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
    .hero { text-align: center; padding: 50px 0; }
    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }
    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }
    h1 em { color: var(--rust); }
    .today { padding: 32px; border-radius: 22px; color: #f6eedd; background: radial-gradient(circle at 90% 10%, rgb(201 162 75 / 70%), transparent 35%), linear-gradient(120deg, #2b2622, #4a3a2e); }
    .today .small { color: var(--gold); }
    .btn { display: inline-block; padding: 12px 24px; border-radius: 999px; background: linear-gradient(#e2c06c, #b98f36); color: var(--ink); text-decoration: none; }
    .line { background: none; border: 1px solid #a08d74; color: inherit; }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <p class="small">A few words every day</p>
      <h1>100 Days <em>of</em> Words</h1>
    </section>
    <section class="today">
      <p class="small">Today, day 4</p>
      <h2>Eighteen new words are ready</h2>
      <a class="btn" href="#/day/4">Open day 4</a>
      <a class="btn line" href="#/quiz/4">Take the quiz</a>
    </section>
  </main>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** The days: a `div` with the class `days` and four cards: three links with the class `day` to `#/day/1`, `#/day/2`, `#/day/3`, each with `<small>Day</small>` and the number, the first two also with the class `done`. The fourth is no link but a `div` with the classes `day` and `locked` and `<small>Opens tomorrow</small>5`.', hi: '**Step 7.** Din: class `days` ka `div`, chaar cards: class `day` ke teen links `#/day/1`, `#/day/2`, `#/day/3`, har ek mein `<small>Day</small>` aur number, pehle do par class `done` bhi. Chautha link nahi, `div` hai: classes `day` aur `locked`, `<small>Opens tomorrow</small>5`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
    .hero { text-align: center; padding: 50px 0; }
    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }
    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }
    h1 em { color: var(--rust); }
    .today { padding: 32px; border-radius: 22px; color: #f6eedd; background: radial-gradient(circle at 90% 10%, rgb(201 162 75 / 70%), transparent 35%), linear-gradient(120deg, #2b2622, #4a3a2e); }
    .today .small { color: var(--gold); }
    .btn { display: inline-block; padding: 12px 24px; border-radius: 999px; background: linear-gradient(#e2c06c, #b98f36); color: var(--ink); text-decoration: none; }
    .line { background: none; border: 1px solid #a08d74; color: inherit; }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <p class="small">A few words every day</p>
      <h1>100 Days <em>of</em> Words</h1>
    </section>
    <section class="today">
      <p class="small">Today, day 4</p>
      <h2>Eighteen new words are ready</h2>
      <a class="btn" href="#/day/4">Open day 4</a>
      <a class="btn line" href="#/quiz/4">Take the quiz</a>
    </section>
    <!-- Step 7: write here -->
  </main>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Shabd | A hundred days of words\\u003c/title>\\n  \\u003cstyle>\\n    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }\\n    main { max-width: 860px; margin: auto; padding: 20px; }\\n    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }\\n    header a { color: inherit; text-decoration: none; }\\n    nav a { padding: 8px 14px; border-radius: 999px; }\\n    nav a[aria-current] { background: var(--ink); color: var(--paper); }\\n    .hero { text-align: center; padding: 50px 0; }\\n    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }\\n    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }\\n    h1 em { color: var(--rust); }\\n    .today { padding: 32px; border-radius: 22px; color: #f6eedd; background: radial-gradient(circle at 90% 10%, rgb(201 162 75 / 70%), transparent 35%), linear-gradient(120deg, #2b2622, #4a3a2e); }\\n    .today .small { color: var(--gold); }\\n    .btn { display: inline-block; padding: 12px 24px; border-radius: 999px; background: linear-gradient(#e2c06c, #b98f36); color: var(--ink); text-decoration: none; }\\n    .line { background: none; border: 1px solid #a08d74; color: inherit; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ca class=\\"brand\\" href=\\"#/\\">Shabd\\u003c/a>\\n    \\u003cnav>\\n      \\u003ca href=\\"#/\\" aria-current=\\"page\\">Home\\u003c/a>\\n      \\u003ca href=\\"#/board\\">Board\\u003c/a>\\n      \\u003ca href=\\"#/streaks\\">Streaks\\u003c/a>\\n    \\u003c/nav>\\n  \\u003c/header>\\n  \\u003cmain>\\n    \\u003csection class=\\"hero\\">\\n      \\u003cp class=\\"small\\">A few words every day\\u003c/p>\\n      \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n    \\u003c/section>\\n    \\u003csection class=\\"today\\">\\n      \\u003cp class=\\"small\\">Today, day 4\\u003c/p>\\n      \\u003ch2>Eighteen new words are ready\\u003c/h2>\\n      \\u003ca class=\\"btn\\" href=\\"#/day/4\\">Open day 4\\u003c/a>\\n      \\u003ca class=\\"btn line\\" href=\\"#/quiz/4\\">Take the quiz\\u003c/a>\\n    \\u003c/section>\\n    \\u003cdiv class=\\"days\\">\\n      \\u003ca class=\\"day done\\" href=\\"#/day/1\\">\\u003csmall>Day\\u003c/small>1\\u003c/a>\\n      \\u003ca class=\\"day done\\" href=\\"#/day/2\\">\\u003csmall>Day\\u003c/small>2\\u003c/a>\\n      \\u003ca class=\\"day\\" href=\\"#/day/3\\">\\u003csmall>Day\\u003c/small>3\\u003c/a>\\n      \\u003cdiv class=\\"day locked\\">\\u003csmall>Opens tomorrow\\u003c/small>5\\u003c/div>\\n    \\u003c/div>\\n  \\u003c/main>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
    .hero { text-align: center; padding: 50px 0; }
    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }
    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }
    h1 em { color: var(--rust); }
    .today { padding: 32px; border-radius: 22px; color: #f6eedd; background: radial-gradient(circle at 90% 10%, rgb(201 162 75 / 70%), transparent 35%), linear-gradient(120deg, #2b2622, #4a3a2e); }
    .today .small { color: var(--gold); }
    .btn { display: inline-block; padding: 12px 24px; border-radius: 999px; background: linear-gradient(#e2c06c, #b98f36); color: var(--ink); text-decoration: none; }
    .line { background: none; border: 1px solid #a08d74; color: inherit; }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <p class="small">A few words every day</p>
      <h1>100 Days <em>of</em> Words</h1>
    </section>
    <section class="today">
      <p class="small">Today, day 4</p>
      <h2>Eighteen new words are ready</h2>
      <a class="btn" href="#/day/4">Open day 4</a>
      <a class="btn line" href="#/quiz/4">Take the quiz</a>
    </section>
    <div class="days">
      <a class="day done" href="#/day/1"><small>Day</small>1</a>
      <a class="day done" href="#/day/2"><small>Day</small>2</a>
      <a class="day" href="#/day/3"><small>Day</small>3</a>
      <div class="day locked"><small>Opens tomorrow</small>5</div>
    </div>
  </main>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** `.days`: a grid with columns that fit by themselves (at least 140 pixels, `auto-fill`), gap 12, 24 pixels of margin above. `.day`: padding 16, corners 16, background `#fffdf8`, border `1px solid #e6dcc8`, 30 pixels big, inherited colour, no underline. `.day small`: a block of 12 pixels. `.done` has the background `#eef5f1`, `.locked` the opacity 0.5.', hi: '**Step 8.** `.days`: grid, columns khud fit (kam se kam 140 pixel, `auto-fill`), gap 12, upar 24 pixel margin. `.day`: padding 16, kone 16, background `#fffdf8`, border `1px solid #e6dcc8`, 30 pixel bada, rang inherit, underline nahi. `.day small`: block, 12 pixel. `.done` background `#eef5f1`, `.locked` opacity 0.5.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
    .hero { text-align: center; padding: 50px 0; }
    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }
    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }
    h1 em { color: var(--rust); }
    .today { padding: 32px; border-radius: 22px; color: #f6eedd; background: radial-gradient(circle at 90% 10%, rgb(201 162 75 / 70%), transparent 35%), linear-gradient(120deg, #2b2622, #4a3a2e); }
    .today .small { color: var(--gold); }
    .btn { display: inline-block; padding: 12px 24px; border-radius: 999px; background: linear-gradient(#e2c06c, #b98f36); color: var(--ink); text-decoration: none; }
    .line { background: none; border: 1px solid #a08d74; color: inherit; }
    /* Step 8: write here */
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <p class="small">A few words every day</p>
      <h1>100 Days <em>of</em> Words</h1>
    </section>
    <section class="today">
      <p class="small">Today, day 4</p>
      <h2>Eighteen new words are ready</h2>
      <a class="btn" href="#/day/4">Open day 4</a>
      <a class="btn line" href="#/quiz/4">Take the quiz</a>
    </section>
    <div class="days">
      <a class="day done" href="#/day/1"><small>Day</small>1</a>
      <a class="day done" href="#/day/2"><small>Day</small>2</a>
      <a class="day" href="#/day/3"><small>Day</small>3</a>
      <div class="day locked"><small>Opens tomorrow</small>5</div>
    </div>
  </main>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Shabd | A hundred days of words\\u003c/title>\\n  \\u003cstyle>\\n    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }\\n    main { max-width: 860px; margin: auto; padding: 20px; }\\n    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }\\n    header a { color: inherit; text-decoration: none; }\\n    nav a { padding: 8px 14px; border-radius: 999px; }\\n    nav a[aria-current] { background: var(--ink); color: var(--paper); }\\n    .hero { text-align: center; padding: 50px 0; }\\n    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }\\n    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }\\n    h1 em { color: var(--rust); }\\n    .today { padding: 32px; border-radius: 22px; color: #f6eedd; background: radial-gradient(circle at 90% 10%, rgb(201 162 75 / 70%), transparent 35%), linear-gradient(120deg, #2b2622, #4a3a2e); }\\n    .today .small { color: var(--gold); }\\n    .btn { display: inline-block; padding: 12px 24px; border-radius: 999px; background: linear-gradient(#e2c06c, #b98f36); color: var(--ink); text-decoration: none; }\\n    .line { background: none; border: 1px solid #a08d74; color: inherit; }\\n    .days { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; margin-top: 24px; }\\n    .day { padding: 16px; border-radius: 16px; background: #fffdf8; border: 1px solid #e6dcc8; font-size: 30px; color: inherit; text-decoration: none; }\\n    .day small { display: block; font-size: 12px; }\\n    .done { background: #eef5f1; }\\n    .locked { opacity: 0.5; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ca class=\\"brand\\" href=\\"#/\\">Shabd\\u003c/a>\\n    \\u003cnav>\\n      \\u003ca href=\\"#/\\" aria-current=\\"page\\">Home\\u003c/a>\\n      \\u003ca href=\\"#/board\\">Board\\u003c/a>\\n      \\u003ca href=\\"#/streaks\\">Streaks\\u003c/a>\\n    \\u003c/nav>\\n  \\u003c/header>\\n  \\u003cmain>\\n    \\u003csection class=\\"hero\\">\\n      \\u003cp class=\\"small\\">A few words every day\\u003c/p>\\n      \\u003ch1>100 Days \\u003cem>of\\u003c/em> Words\\u003c/h1>\\n    \\u003c/section>\\n    \\u003csection class=\\"today\\">\\n      \\u003cp class=\\"small\\">Today, day 4\\u003c/p>\\n      \\u003ch2>Eighteen new words are ready\\u003c/h2>\\n      \\u003ca class=\\"btn\\" href=\\"#/day/4\\">Open day 4\\u003c/a>\\n      \\u003ca class=\\"btn line\\" href=\\"#/quiz/4\\">Take the quiz\\u003c/a>\\n    \\u003c/section>\\n    \\u003cdiv class=\\"days\\">\\n      \\u003ca class=\\"day done\\" href=\\"#/day/1\\">\\u003csmall>Day\\u003c/small>1\\u003c/a>\\n      \\u003ca class=\\"day done\\" href=\\"#/day/2\\">\\u003csmall>Day\\u003c/small>2\\u003c/a>\\n      \\u003ca class=\\"day\\" href=\\"#/day/3\\">\\u003csmall>Day\\u003c/small>3\\u003c/a>\\n      \\u003cdiv class=\\"day locked\\">\\u003csmall>Opens tomorrow\\u003c/small>5\\u003c/div>\\n    \\u003c/div>\\n  \\u003c/main>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shabd | A hundred days of words</title>
  <style>
    :root { --paper: #fbf7ef; --ink: #2a2521; --rust: #a3472f; --teal: #1f5e5b; --gold: #c9a24b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.6 Lora, Georgia, serif; }
    main { max-width: 860px; margin: auto; padding: 20px; }
    header { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: rgb(251 247 239 / 85%); backdrop-filter: blur(10px); border-bottom: 1px solid #e6dcc8; }
    header a { color: inherit; text-decoration: none; }
    nav a { padding: 8px 14px; border-radius: 999px; }
    nav a[aria-current] { background: var(--ink); color: var(--paper); }
    .hero { text-align: center; padding: 50px 0; }
    .small { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--rust); font-family: Poppins, system-ui, sans-serif; }
    h1 { font-size: clamp(38px, 8vw, 68px); line-height: 1.05; font-weight: 600; margin: 0; }
    h1 em { color: var(--rust); }
    .today { padding: 32px; border-radius: 22px; color: #f6eedd; background: radial-gradient(circle at 90% 10%, rgb(201 162 75 / 70%), transparent 35%), linear-gradient(120deg, #2b2622, #4a3a2e); }
    .today .small { color: var(--gold); }
    .btn { display: inline-block; padding: 12px 24px; border-radius: 999px; background: linear-gradient(#e2c06c, #b98f36); color: var(--ink); text-decoration: none; }
    .line { background: none; border: 1px solid #a08d74; color: inherit; }
    .days { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; margin-top: 24px; }
    .day { padding: 16px; border-radius: 16px; background: #fffdf8; border: 1px solid #e6dcc8; font-size: 30px; color: inherit; text-decoration: none; }
    .day small { display: block; font-size: 12px; }
    .done { background: #eef5f1; }
    .locked { opacity: 0.5; }
  </style>
</head>
<body>
  <header>
    <a class="brand" href="#/">Shabd</a>
    <nav>
      <a href="#/" aria-current="page">Home</a>
      <a href="#/board">Board</a>
      <a href="#/streaks">Streaks</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <p class="small">A few words every day</p>
      <h1>100 Days <em>of</em> Words</h1>
    </section>
    <section class="today">
      <p class="small">Today, day 4</p>
      <h2>Eighteen new words are ready</h2>
      <a class="btn" href="#/day/4">Open day 4</a>
      <a class="btn line" href="#/quiz/4">Take the quiz</a>
    </section>
    <div class="days">
      <a class="day done" href="#/day/1"><small>Day</small>1</a>
      <a class="day done" href="#/day/2"><small>Day</small>2</a>
      <a class="day" href="#/day/3"><small>Day</small>3</a>
      <div class="day locked"><small>Opens tomorrow</small>5</div>
    </div>
  </main>
</body>
</html>` } },
    { exercise: { task: { en: 'Now the cards come from data. `card(n, today, done)` gives the HTML of one day: a locked `div` when `n` is bigger than `today`, otherwise a link, with the class `done` when `done` holds `n`. Exactly: `<div class="day locked">5</div>`, `<a class="day" href="#/day/3">3</a>`, `<a class="day done" href="#/day/1">1</a>`.', hi: 'Ab cards data se. `card(n, today, done)` ek din ka HTML de: `n` `today` se bada to locked `div`, warna link, `done` list mein `n` ho to class `done`. Bilkul: `<div class="day locked">5</div>`, `<a class="day" href="#/day/3">3</a>`, `<a class="day done" href="#/day/1">1</a>`.' }, starter: `<div id="days"></div>
<script>
  function card(n, today, done) {

  }
  days.innerHTML = [1, 2, 3, 4, 5].map((n) => card(n, 3, [1, 2])).join('');
</script>`, test: `return ck([["js:card(5, 3, []) === '\\u003cdiv class=\\"day locked\\">5\\u003c/div>'","card(5, 3, []) should be the locked div.","card(5, 3, []) locked div ho."],["js:card(3, 3, [1]) === '\\u003ca class=\\"day\\" href=\\"#/day/3\\">3\\u003c/a>' && card(1, 3, [1]) === '\\u003ca class=\\"day done\\" href=\\"#/day/1\\">1\\u003c/a>'","Open days are links, finished ones have the class done.","Khule din link hain, poore hue par class done."]]);`, solution: `<div id="days"></div>
<script>
  function card(n, today, done) {
    if (n > today) return \`<div class="day locked">\${n}</div>\`;
    return \`<a class="day\${done.includes(n) ? ' done' : ''}" href="#/day/\${n}">\${n}</a>\`;
  }
  days.innerHTML = [1, 2, 3, 4, 5].map((n) => card(n, 3, [1, 2])).join('');
</script>` } },
  ],
};
