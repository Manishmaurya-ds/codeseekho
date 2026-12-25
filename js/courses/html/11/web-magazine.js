export default {
  id: 'web-magazine',
  title: { en: 'Site 6: a magazine with a reading mode', hi: 'Site 6: reading mode wali magazine' },
  blocks: [
    { en: 'Text is the product here. So the typography must be excellent: a narrow column, big first letter, quiet colours, a line that shows how far you have read, and a button for the night.', hi: 'Yahan text hi product hai. Isliye typography behtareen ho: patla column, bada pehla akshar, shaant rang, kitna padha dikhane wali line, aur raat ka button.' },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** Colours as variables: `:root` has `--bg: #fffdf8`, `--fg: #22201c`, `--line: #c0392b`. The class `night` on `body` changes them: `body.night` has `--bg: #15161a`, `--fg: #d9d6cf`, `--line: #f0a35e`. `body` uses `var(--bg)` and `var(--fg)`, margin 0.', hi: '**Step 1.** Rang variables mein: `:root` `--bg: #fffdf8`, `--fg: #22201c`, `--line: #c0392b`. `body` ki class `night` inhe badle: `body.night` `--bg: #15161a`, `--fg: #d9d6cf`, `--line: #f0a35e`. `body` `var(--bg)` aur `var(--fg)` use kare, margin 0.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    /* Step 1: write here */
  </style>
</head>
<body>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>The last lighthouse keeper | Slow Magazine\\u003c/title>\\n  \\u003cstyle>\\n    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }\\n    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }\\n    body { margin: 0; background: var(--bg); color: var(--fg); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>") && ck([["src:/body\\\\.night\\\\s*\\\\{[^}]*--bg\\\\s*:\\\\s*#15161a/i","body.night needs --bg: #15161a","body.night ko --bg: #15161a chahiye"],["src:/background(-color)?\\\\s*:\\\\s*var\\\\(--bg\\\\)/","body uses var(--bg).","body var(--bg) use kare."]]);', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
  </style>
</head>
<body>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** The bar and the switch: a `div` with the id `bar`, and a `button` with the id `mode` and the text `Night`.', hi: '**Step 2.** Bar aur switch: id `bar` wala `div`, aur id `mode` wala `button`, text `Night`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
  </style>
</head>
<body>
  <!-- Step 2: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>The last lighthouse keeper | Slow Magazine\\u003c/title>\\n  \\u003cstyle>\\n    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }\\n    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }\\n    body { margin: 0; background: var(--bg); color: var(--fg); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cdiv id=\\"bar\\">\\u003c/div>\\n  \\u003cbutton id=\\"mode\\">Night\\u003c/button>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** `#bar` is `position: fixed`, `top: 0`, `left: 0`, 4 pixels high, 0 wide, background `var(--line)`. `#mode` is `position: fixed`, 16 pixels from the right and 16 from the bottom, 10 and 18 pixels of padding, corners 999 pixels, border `1px solid var(--fg)`, background `var(--bg)`, text `var(--fg)`.', hi: '**Step 3.** `#bar` `position: fixed`, `top: 0`, `left: 0`, 4 pixel lamba, width 0, background `var(--line)`. `#mode` `position: fixed`, right 16, neeche 16 pixel, padding 10 aur 18 pixel, kone 999 pixel, border `1px solid var(--fg)`, background `var(--bg)`, text `var(--fg)`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    /* Step 3: write here */
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>The last lighthouse keeper | Slow Magazine\\u003c/title>\\n  \\u003cstyle>\\n    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }\\n    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }\\n    body { margin: 0; background: var(--bg); color: var(--fg); }\\n    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }\\n    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cdiv id=\\"bar\\">\\u003c/div>\\n  \\u003cbutton id=\\"mode\\">Night\\u003c/button>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** The article: `article` with a `header` (`h1` `The last lighthouse keeper`, paragraph `By Nandini Rao, 6 minutes`) and a paragraph with the class `lead`: `Every evening at six he climbs one hundred and sixty steps.`', hi: '**Step 4.** Article: `article` mein `header` (`h1` `The last lighthouse keeper`, paragraph `By Nandini Rao, 6 minutes`) aur class `lead` wala paragraph: `Every evening at six he climbs one hundred and sixty steps.`' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <!-- Step 4: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>The last lighthouse keeper | Slow Magazine\\u003c/title>\\n  \\u003cstyle>\\n    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }\\n    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }\\n    body { margin: 0; background: var(--bg); color: var(--fg); }\\n    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }\\n    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cdiv id=\\"bar\\">\\u003c/div>\\n  \\u003cbutton id=\\"mode\\">Night\\u003c/button>\\n  \\u003carticle>\\n    \\u003cheader>\\n      \\u003ch1>The last lighthouse keeper\\u003c/h1>\\n      \\u003cp>By Nandini Rao, 6 minutes\\u003c/p>\\n    \\u003c/header>\\n    \\u003cp class=\\"lead\\">Every evening at six he climbs one hundred and sixty steps.\\u003c/p>\\n  \\u003c/article>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <article>
    <header>
      <h1>The last lighthouse keeper</h1>
      <p>By Nandini Rao, 6 minutes</p>
    </header>
    <p class="lead">Every evening at six he climbs one hundred and sixty steps.</p>
  </article>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** `article`: at most `62ch` wide, centred with `margin: 0 auto`, 60 and 20 pixels of padding, font `19px/1.75 Georgia, serif`. `h1`: size `clamp(34px, 8vw, 62px)`, line height 1.05, weight 400. `.lead::first-letter`: `float: left`, 72 pixels, line height 0.8, 10 pixels of padding on the right, colour `var(--line)`.', hi: '**Step 5.** `article`: max `62ch`, `margin: 0 auto` se beech, padding 60 aur 20 pixel, font `19px/1.75 Georgia, serif`. `h1`: size `clamp(34px, 8vw, 62px)`, line height 1.05, weight 400. `.lead::first-letter`: `float: left`, 72 pixel, line height 0.8, right padding 10 pixel, rang `var(--line)`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
    /* Step 5: write here */
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <article>
    <header>
      <h1>The last lighthouse keeper</h1>
      <p>By Nandini Rao, 6 minutes</p>
    </header>
    <p class="lead">Every evening at six he climbs one hundred and sixty steps.</p>
  </article>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>The last lighthouse keeper | Slow Magazine\\u003c/title>\\n  \\u003cstyle>\\n    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }\\n    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }\\n    body { margin: 0; background: var(--bg); color: var(--fg); }\\n    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }\\n    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }\\n    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }\\n    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }\\n    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cdiv id=\\"bar\\">\\u003c/div>\\n  \\u003cbutton id=\\"mode\\">Night\\u003c/button>\\n  \\u003carticle>\\n    \\u003cheader>\\n      \\u003ch1>The last lighthouse keeper\\u003c/h1>\\n      \\u003cp>By Nandini Rao, 6 minutes\\u003c/p>\\n    \\u003c/header>\\n    \\u003cp class=\\"lead\\">Every evening at six he climbs one hundred and sixty steps.\\u003c/p>\\n  \\u003c/article>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }
    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }
    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <article>
    <header>
      <h1>The last lighthouse keeper</h1>
      <p>By Nandini Rao, 6 minutes</p>
    </header>
    <p class="lead">Every evening at six he climbs one hundred and sixty steps.</p>
  </article>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: `**Step 6.** After the article: a \`figure\` with \`photos/sea.jpg\` (\`The sea in the morning fog\`) and the caption \`The bay at six in the morning\`, and below it a \`blockquote\` with the paragraph \`Machines don't wave back.\``, hi: `**Step 6.** Article ke baad: \`figure\` mein \`photos/sea.jpg\` (\`The sea in the morning fog\`), caption \`The bay at six in the morning\`, neeche \`blockquote\` mein paragraph \`Machines don't wave back.\`` }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }
    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }
    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <article>
    <header>
      <h1>The last lighthouse keeper</h1>
      <p>By Nandini Rao, 6 minutes</p>
    </header>
    <p class="lead">Every evening at six he climbs one hundred and sixty steps.</p>
  </article>
  <!-- Step 6: write here -->
  <script>
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>The last lighthouse keeper | Slow Magazine\\u003c/title>\\n  \\u003cstyle>\\n    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }\\n    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }\\n    body { margin: 0; background: var(--bg); color: var(--fg); }\\n    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }\\n    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }\\n    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }\\n    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }\\n    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cdiv id=\\"bar\\">\\u003c/div>\\n  \\u003cbutton id=\\"mode\\">Night\\u003c/button>\\n  \\u003carticle>\\n    \\u003cheader>\\n      \\u003ch1>The last lighthouse keeper\\u003c/h1>\\n      \\u003cp>By Nandini Rao, 6 minutes\\u003c/p>\\n    \\u003c/header>\\n    \\u003cp class=\\"lead\\">Every evening at six he climbs one hundred and sixty steps.\\u003c/p>\\n  \\u003c/article>\\n  \\u003cfigure>\\n    \\u003cimg src=\\"photos/sea.jpg\\" alt=\\"The sea in the morning fog\\">\\n    \\u003cfigcaption>The bay at six in the morning\\u003c/figcaption>\\n  \\u003c/figure>\\n  \\u003cblockquote>\\u003cp>Machines don't wave back.\\u003c/p>\\u003c/blockquote>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }
    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }
    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <article>
    <header>
      <h1>The last lighthouse keeper</h1>
      <p>By Nandini Rao, 6 minutes</p>
    </header>
    <p class="lead">Every evening at six he climbs one hundred and sixty steps.</p>
  </article>
  <figure>
    <img src="photos/sea.jpg" alt="The sea in the morning fog">
    <figcaption>The bay at six in the morning</figcaption>
  </figure>
  <blockquote><p>Machines don't wave back.</p></blockquote>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** `figure` has the margin 0, `figure img` is 100% wide and a block, `figcaption` is centred with 12 pixels of padding and `font: italic 15px Georgia, serif`. `blockquote`: centred, `font: italic 34px/1.2 Georgia, serif`, 60 and 20 pixels of padding, margin 0.', hi: '**Step 7.** `figure` margin 0, `figure img` 100% chaudi block, `figcaption` beech, 12 pixel padding, `font: italic 15px Georgia, serif`. `blockquote`: beech, `font: italic 34px/1.2 Georgia, serif`, padding 60 aur 20 pixel, margin 0.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }
    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }
    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }
    /* Step 7: write here */
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <article>
    <header>
      <h1>The last lighthouse keeper</h1>
      <p>By Nandini Rao, 6 minutes</p>
    </header>
    <p class="lead">Every evening at six he climbs one hundred and sixty steps.</p>
  </article>
  <figure>
    <img src="photos/sea.jpg" alt="The sea in the morning fog">
    <figcaption>The bay at six in the morning</figcaption>
  </figure>
  <blockquote><p>Machines don't wave back.</p></blockquote>
  <script>
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>The last lighthouse keeper | Slow Magazine\\u003c/title>\\n  \\u003cstyle>\\n    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }\\n    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }\\n    body { margin: 0; background: var(--bg); color: var(--fg); }\\n    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }\\n    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }\\n    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }\\n    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }\\n    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }\\n    figure { margin: 0; }\\n    figure img { width: 100%; display: block; }\\n    figcaption { text-align: center; padding: 12px; font: italic 15px Georgia, serif; }\\n    blockquote { text-align: center; font: italic 34px/1.2 Georgia, serif; padding: 60px 20px; margin: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cdiv id=\\"bar\\">\\u003c/div>\\n  \\u003cbutton id=\\"mode\\">Night\\u003c/button>\\n  \\u003carticle>\\n    \\u003cheader>\\n      \\u003ch1>The last lighthouse keeper\\u003c/h1>\\n      \\u003cp>By Nandini Rao, 6 minutes\\u003c/p>\\n    \\u003c/header>\\n    \\u003cp class=\\"lead\\">Every evening at six he climbs one hundred and sixty steps.\\u003c/p>\\n  \\u003c/article>\\n  \\u003cfigure>\\n    \\u003cimg src=\\"photos/sea.jpg\\" alt=\\"The sea in the morning fog\\">\\n    \\u003cfigcaption>The bay at six in the morning\\u003c/figcaption>\\n  \\u003c/figure>\\n  \\u003cblockquote>\\u003cp>Machines don't wave back.\\u003c/p>\\u003c/blockquote>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }
    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }
    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }
    figure { margin: 0; }
    figure img { width: 100%; display: block; }
    figcaption { text-align: center; padding: 12px; font: italic 15px Georgia, serif; }
    blockquote { text-align: center; font: italic 34px/1.2 Georgia, serif; padding: 60px 20px; margin: 0; }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <article>
    <header>
      <h1>The last lighthouse keeper</h1>
      <p>By Nandini Rao, 6 minutes</p>
    </header>
    <p class="lead">Every evening at six he climbs one hundred and sixty steps.</p>
  </article>
  <figure>
    <img src="photos/sea.jpg" alt="The sea in the morning fog">
    <figcaption>The bay at six in the morning</figcaption>
  </figure>
  <blockquote><p>Machines don't wave back.</p></blockquote>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** Script, part one: a click on `mode` switches the class `night` of the body. The text of the button becomes `Day` in night mode and `Night` otherwise.', hi: '**Step 8.** Script, hissa ek: `mode` par click body ki class `night` badle. Button ka text night mode mein `Day`, warna `Night`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }
    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }
    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }
    figure { margin: 0; }
    figure img { width: 100%; display: block; }
    figcaption { text-align: center; padding: 12px; font: italic 15px Georgia, serif; }
    blockquote { text-align: center; font: italic 34px/1.2 Georgia, serif; padding: 60px 20px; margin: 0; }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <article>
    <header>
      <h1>The last lighthouse keeper</h1>
      <p>By Nandini Rao, 6 minutes</p>
    </header>
    <p class="lead">Every evening at six he climbs one hundred and sixty steps.</p>
  </article>
  <figure>
    <img src="photos/sea.jpg" alt="The sea in the morning fog">
    <figcaption>The bay at six in the morning</figcaption>
  </figure>
  <blockquote><p>Machines don't wave back.</p></blockquote>
  <script>
    // Step 8: write here
  </script>
</body>
</html>`, test: `return ck([["js:($('#mode').click(), document.body.classList.contains('night') && $('#mode').textContent.trim() === 'Day')","First click: class night, text Day.","Pehla click: class night, text Day."],["js:($('#mode').click(), !document.body.classList.contains('night') && $('#mode').textContent.trim() === 'Night')","Second click: back to Night.","Doosra click: wapas Night."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }
    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }
    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }
    figure { margin: 0; }
    figure img { width: 100%; display: block; }
    figcaption { text-align: center; padding: 12px; font: italic 15px Georgia, serif; }
    blockquote { text-align: center; font: italic 34px/1.2 Georgia, serif; padding: 60px 20px; margin: 0; }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <article>
    <header>
      <h1>The last lighthouse keeper</h1>
      <p>By Nandini Rao, 6 minutes</p>
    </header>
    <p class="lead">Every evening at six he climbs one hundred and sixty steps.</p>
  </article>
  <figure>
    <img src="photos/sea.jpg" alt="The sea in the morning fog">
    <figcaption>The bay at six in the morning</figcaption>
  </figure>
  <blockquote><p>Machines don't wave back.</p></blockquote>
  <script>
    mode.onclick = () => {
      const on = document.body.classList.toggle('night');
      mode.textContent = on ? 'Day' : 'Night';
    };
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 9.** Script, part two: on scrolling, the width of `bar` shows how much is read: `100 * scrollY / (document.documentElement.scrollHeight - innerHeight)` percent.', hi: '**Step 9.** Script, hissa do: scroll par `bar` ki width dikhaye kitna padha: `100 * scrollY / (document.documentElement.scrollHeight - innerHeight)` percent.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }
    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }
    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }
    figure { margin: 0; }
    figure img { width: 100%; display: block; }
    figcaption { text-align: center; padding: 12px; font: italic 15px Georgia, serif; }
    blockquote { text-align: center; font: italic 34px/1.2 Georgia, serif; padding: 60px 20px; margin: 0; }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <article>
    <header>
      <h1>The last lighthouse keeper</h1>
      <p>By Nandini Rao, 6 minutes</p>
    </header>
    <p class="lead">Every evening at six he climbs one hundred and sixty steps.</p>
  </article>
  <figure>
    <img src="photos/sea.jpg" alt="The sea in the morning fog">
    <figcaption>The bay at six in the morning</figcaption>
  </figure>
  <blockquote><p>Machines don't wave back.</p></blockquote>
  <script>
    mode.onclick = () => {
      const on = document.body.classList.toggle('night');
      mode.textContent = on ? 'Day' : 'Night';
    };
    // Step 9: write here
  </script>
</body>
</html>`, test: `return ck([["js:(() => { document.body.style.minHeight = '3000px'; scrollTo(0, 1e6); window.dispatchEvent(new Event('scroll')); return Math.abs(parseFloat($('#bar').style.width) - 100) \\u003c 3; })()","At the end of the page the bar should be 100% wide.","Page ke ant mein bar 100% chaudi ho."],["js:(() => { scrollTo(0, 0); window.dispatchEvent(new Event('scroll')); return parseFloat($('#bar').style.width) \\u003c 1; })()","At the top it should be 0%.","Upar 0% ho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>The last lighthouse keeper | Slow Magazine</title>
  <style>
    :root { --bg: #fffdf8; --fg: #22201c; --line: #c0392b; }
    body.night { --bg: #15161a; --fg: #d9d6cf; --line: #f0a35e; }
    body { margin: 0; background: var(--bg); color: var(--fg); }
    #bar { position: fixed; top: 0; left: 0; height: 4px; width: 0; background: var(--line); }
    #mode { position: fixed; right: 16px; bottom: 16px; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
    article { max-width: 62ch; margin: 0 auto; padding: 60px 20px; font: 19px/1.75 Georgia, serif; }
    h1 { font-size: clamp(34px, 8vw, 62px); line-height: 1.05; font-weight: 400; }
    .lead::first-letter { float: left; font-size: 72px; line-height: 0.8; padding-right: 10px; color: var(--line); }
    figure { margin: 0; }
    figure img { width: 100%; display: block; }
    figcaption { text-align: center; padding: 12px; font: italic 15px Georgia, serif; }
    blockquote { text-align: center; font: italic 34px/1.2 Georgia, serif; padding: 60px 20px; margin: 0; }
  </style>
</head>
<body>
  <div id="bar"></div>
  <button id="mode">Night</button>
  <article>
    <header>
      <h1>The last lighthouse keeper</h1>
      <p>By Nandini Rao, 6 minutes</p>
    </header>
    <p class="lead">Every evening at six he climbs one hundred and sixty steps.</p>
  </article>
  <figure>
    <img src="photos/sea.jpg" alt="The sea in the morning fog">
    <figcaption>The bay at six in the morning</figcaption>
  </figure>
  <blockquote><p>Machines don't wave back.</p></blockquote>
  <script>
    mode.onclick = () => {
      const on = document.body.classList.toggle('night');
      mode.textContent = on ? 'Day' : 'Night';
    };
    window.onscroll = () => {
      const all = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = 100 * scrollY / all + '%';
    };
  </script>
</body>
</html>` } },
    { exercise: { task: { en: 'How long does the article take? Count the words of `#text` and write `X min` into `#min`: 200 words a minute, rounded up (`Math.ceil`).', hi: 'Article kitni der ka? `#text` ke shabd gino aur `#min` mein `X min` likho: 200 shabd ek minute, upar round (`Math.ceil`).' }, starter: `<p id="min"></p>
<div id="text"></div>
<script>
  text.textContent = 'word '.repeat(450);

</script>`, test: `return ck([["js:$('#min').textContent.trim() === '3 min'","450 words are 3 min.","450 shabd 3 min hain."],["src:/split|match/","Count the words with split.","split se shabd gino."]]);`, solution: `<p id="min"></p>
<div id="text"></div>
<script>
  text.textContent = 'word '.repeat(450);
  const words = text.textContent.trim().split(/\\s+/).length;
  min.textContent = Math.ceil(words / 200) + ' min';
</script>` } },
  ],
};
