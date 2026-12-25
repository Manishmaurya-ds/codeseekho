export default {
  id: 'web-startup',
  title: { en: 'Premium site 5: a software startup', hi: 'Premium site 5: software startup' },
  blocks: [
    { en: 'The look of modern software companies: dark background with soft coloured light, a bento grid, three prices, questions that unfold.', hi: 'Modern software companies ka look: halki rangeen roshni wala dark background, bento grid, teen daam, khulne wale sawaal.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** `body`: margin 0, text `#eef0ff`, font `system-ui, sans-serif`, and a background of two coloured lights over a dark colour: `radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18`.', hi: '**Step 1.** `body`: margin 0, text `#eef0ff`, font `system-ui, sans-serif`, aur dark rang par do rangeen roshni ka background: `radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    /* Step 1: write here */
  </style>
</head>
<body>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Tarang | Accounts that write themselves\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    header .btn { margin: 6px; }\\n    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }\\n    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }\\n    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
  </style>
</head>
<body>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** The hero: a `header` with the `h1` `Accounts that write themselves`, the paragraph `Take a photo of the bill. Tarang does the rest.` and two links with the class `btn`: `Try it free` (`#prices`) and `See how it works` (`#how`), the second also with the class `ghost`.', hi: '**Step 2.** Hero: `header` mein `h1` `Accounts that write themselves`, paragraph `Take a photo of the bill. Tarang does the rest.` aur class `btn` ke do links: `Try it free` (`#prices`) aur `See how it works` (`#how`), doosre par class `ghost` bhi.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
  </style>
</head>
<body>
  <!-- Step 2: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Tarang | Accounts that write themselves\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    header .btn { margin: 6px; }\\n    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }\\n    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }\\n    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Accounts that write themselves\\u003c/h1>\\n    \\u003cp>Take a photo of the bill. Tarang does the rest.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#prices\\">Try it free\\u003c/a>\\n    \\u003ca class=\\"btn ghost\\" href=\\"#how\\">See how it works\\u003c/a>\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** `header`: centred, 100 and 20 pixels of padding. `h1`: size `clamp(38px, 9vw, 80px)`, letter spacing `-0.03em`, line height 1.05, margin 0. `.btn`: `inline-block`, 14 and 26 pixels of padding, corners 12 pixels, background `#eef0ff`, text `#0b0b18`, no underline, weight 600. `.ghost`: background `rgb(255 255 255 / 10%)`, text `#eef0ff`.', hi: '**Step 3.** `header`: beech, padding 100 aur 20 pixel. `h1`: size `clamp(38px, 9vw, 80px)`, letter spacing `-0.03em`, line height 1.05, margin 0. `.btn`: `inline-block`, padding 14 aur 26 pixel, kone 12 pixel, background `#eef0ff`, text `#0b0b18`, underline nahi, weight 600. `.ghost`: background `rgb(255 255 255 / 10%)`, text `#eef0ff`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    /* Step 3: write here */
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Tarang | Accounts that write themselves\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    header .btn { margin: 6px; }\\n    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }\\n    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }\\n    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }\\n    header { text-align: center; padding: 100px 20px; }\\n    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }\\n    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }\\n    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Accounts that write themselves\\u003c/h1>\\n    \\u003cp>Take a photo of the bill. Tarang does the rest.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#prices\\">Try it free\\u003c/a>\\n    \\u003ca class=\\"btn ghost\\" href=\\"#how\\">See how it works\\u003c/a>\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    header { text-align: center; padding: 100px 20px; }
    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }
    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }
    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** The bento grid: a `section` with the id `how` and four `div`: the first with the class `wide`: `h2` `Snap a photo` and the paragraph `Bills in Hindi, Tamil or English.`; then `h2` `GST ready`, `h2` `Works offline`, and one with the class `wide`: `h2` `Your books by Monday`.', hi: '**Step 4.** Bento grid: id `how` wala `section`, chaar `div`: pehla class `wide`: `h2` `Snap a photo`, paragraph `Bills in Hindi, Tamil or English.`; phir `h2` `GST ready`, `h2` `Works offline`, aur class `wide` wala: `h2` `Your books by Monday`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    header { text-align: center; padding: 100px 20px; }
    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }
    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }
    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
  <!-- Step 4: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Tarang | Accounts that write themselves\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    header .btn { margin: 6px; }\\n    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }\\n    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }\\n    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }\\n    header { text-align: center; padding: 100px 20px; }\\n    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }\\n    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }\\n    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Accounts that write themselves\\u003c/h1>\\n    \\u003cp>Take a photo of the bill. Tarang does the rest.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#prices\\">Try it free\\u003c/a>\\n    \\u003ca class=\\"btn ghost\\" href=\\"#how\\">See how it works\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection id=\\"how\\">\\n    \\u003cdiv class=\\"wide\\">\\u003ch2>Snap a photo\\u003c/h2>\\u003cp>Bills in Hindi, Tamil or English.\\u003c/p>\\u003c/div>\\n    \\u003cdiv>\\u003ch2>GST ready\\u003c/h2>\\u003c/div>\\n    \\u003cdiv>\\u003ch2>Works offline\\u003c/h2>\\u003c/div>\\n    \\u003cdiv class=\\"wide\\">\\u003ch2>Your books by Monday\\u003c/h2>\\u003c/div>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    header { text-align: center; padding: 100px 20px; }
    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }
    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }
    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
  <section id="how">
    <div class="wide"><h2>Snap a photo</h2><p>Bills in Hindi, Tamil or English.</p></div>
    <div><h2>GST ready</h2></div>
    <div><h2>Works offline</h2></div>
    <div class="wide"><h2>Your books by Monday</h2></div>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** `#how`: a grid with two equal columns, gap 14 pixels, at most 900 pixels wide, centred (`margin: 0 auto`), 20 pixels of padding. Its `div`: at least 150 pixels high, 24 pixels of padding, corners 22 pixels, background `rgb(255 255 255 / 7%)`, border `1px solid rgb(255 255 255 / 14%)`. `.wide` spans two columns.', hi: '**Step 5.** `#how`: do barabar columns ka grid, gap 14, max 900 pixel, beech (`margin: 0 auto`), padding 20 pixel. Uske `div`: kam se kam 150 pixel lambe, padding 24, kone 22 pixel, background `rgb(255 255 255 / 7%)`, border `1px solid rgb(255 255 255 / 14%)`. `.wide` do columns.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    header { text-align: center; padding: 100px 20px; }
    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }
    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }
    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }
    /* Step 5: write here */
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
  <section id="how">
    <div class="wide"><h2>Snap a photo</h2><p>Bills in Hindi, Tamil or English.</p></div>
    <div><h2>GST ready</h2></div>
    <div><h2>Works offline</h2></div>
    <div class="wide"><h2>Your books by Monday</h2></div>
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Tarang | Accounts that write themselves\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    header .btn { margin: 6px; }\\n    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }\\n    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }\\n    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }\\n    header { text-align: center; padding: 100px 20px; }\\n    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }\\n    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }\\n    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }\\n    #how { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 900px; margin: 0 auto; padding: 20px; }\\n    #how div { min-height: 150px; padding: 24px; border-radius: 22px; background: rgb(255 255 255 / 7%); border: 1px solid rgb(255 255 255 / 14%); }\\n    .wide { grid-column: span 2; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Accounts that write themselves\\u003c/h1>\\n    \\u003cp>Take a photo of the bill. Tarang does the rest.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#prices\\">Try it free\\u003c/a>\\n    \\u003ca class=\\"btn ghost\\" href=\\"#how\\">See how it works\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection id=\\"how\\">\\n    \\u003cdiv class=\\"wide\\">\\u003ch2>Snap a photo\\u003c/h2>\\u003cp>Bills in Hindi, Tamil or English.\\u003c/p>\\u003c/div>\\n    \\u003cdiv>\\u003ch2>GST ready\\u003c/h2>\\u003c/div>\\n    \\u003cdiv>\\u003ch2>Works offline\\u003c/h2>\\u003c/div>\\n    \\u003cdiv class=\\"wide\\">\\u003ch2>Your books by Monday\\u003c/h2>\\u003c/div>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    header { text-align: center; padding: 100px 20px; }
    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }
    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }
    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }
    #how { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 900px; margin: 0 auto; padding: 20px; }
    #how div { min-height: 150px; padding: 24px; border-radius: 22px; background: rgb(255 255 255 / 7%); border: 1px solid rgb(255 255 255 / 14%); }
    .wide { grid-column: span 2; }
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
  <section id="how">
    <div class="wide"><h2>Snap a photo</h2><p>Bills in Hindi, Tamil or English.</p></div>
    <div><h2>GST ready</h2></div>
    <div><h2>Works offline</h2></div>
    <div class="wide"><h2>Your books by Monday</h2></div>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** The prices: a `section` with the id `prices` and three `article`: `h3` `Start`, paragraph `₹0`; `h3` `Shop`, paragraph `₹499 a month` (class `best`); `h3` `Office`, paragraph `₹1,999 a month`.', hi: '**Step 6.** Daam: id `prices` wala `section`, teen `article`: `h3` `Start`, paragraph `₹0`; `h3` `Shop`, paragraph `₹499 a month` (class `best`); `h3` `Office`, paragraph `₹1,999 a month`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    header { text-align: center; padding: 100px 20px; }
    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }
    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }
    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }
    #how { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 900px; margin: 0 auto; padding: 20px; }
    #how div { min-height: 150px; padding: 24px; border-radius: 22px; background: rgb(255 255 255 / 7%); border: 1px solid rgb(255 255 255 / 14%); }
    .wide { grid-column: span 2; }
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
  <section id="how">
    <div class="wide"><h2>Snap a photo</h2><p>Bills in Hindi, Tamil or English.</p></div>
    <div><h2>GST ready</h2></div>
    <div><h2>Works offline</h2></div>
    <div class="wide"><h2>Your books by Monday</h2></div>
  </section>
  <!-- Step 6: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Tarang | Accounts that write themselves\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    header .btn { margin: 6px; }\\n    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }\\n    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }\\n    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }\\n    header { text-align: center; padding: 100px 20px; }\\n    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }\\n    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }\\n    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }\\n    #how { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 900px; margin: 0 auto; padding: 20px; }\\n    #how div { min-height: 150px; padding: 24px; border-radius: 22px; background: rgb(255 255 255 / 7%); border: 1px solid rgb(255 255 255 / 14%); }\\n    .wide { grid-column: span 2; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Accounts that write themselves\\u003c/h1>\\n    \\u003cp>Take a photo of the bill. Tarang does the rest.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#prices\\">Try it free\\u003c/a>\\n    \\u003ca class=\\"btn ghost\\" href=\\"#how\\">See how it works\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection id=\\"how\\">\\n    \\u003cdiv class=\\"wide\\">\\u003ch2>Snap a photo\\u003c/h2>\\u003cp>Bills in Hindi, Tamil or English.\\u003c/p>\\u003c/div>\\n    \\u003cdiv>\\u003ch2>GST ready\\u003c/h2>\\u003c/div>\\n    \\u003cdiv>\\u003ch2>Works offline\\u003c/h2>\\u003c/div>\\n    \\u003cdiv class=\\"wide\\">\\u003ch2>Your books by Monday\\u003c/h2>\\u003c/div>\\n  \\u003c/section>\\n  \\u003csection id=\\"prices\\">\\n    \\u003carticle>\\u003ch3>Start\\u003c/h3>\\u003cp>₹0\\u003c/p>\\u003c/article>\\n    \\u003carticle class=\\"best\\">\\u003ch3>Shop\\u003c/h3>\\u003cp>₹499 a month\\u003c/p>\\u003c/article>\\n    \\u003carticle>\\u003ch3>Office\\u003c/h3>\\u003cp>₹1,999 a month\\u003c/p>\\u003c/article>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    header { text-align: center; padding: 100px 20px; }
    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }
    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }
    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }
    #how { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 900px; margin: 0 auto; padding: 20px; }
    #how div { min-height: 150px; padding: 24px; border-radius: 22px; background: rgb(255 255 255 / 7%); border: 1px solid rgb(255 255 255 / 14%); }
    .wide { grid-column: span 2; }
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
  <section id="how">
    <div class="wide"><h2>Snap a photo</h2><p>Bills in Hindi, Tamil or English.</p></div>
    <div><h2>GST ready</h2></div>
    <div><h2>Works offline</h2></div>
    <div class="wide"><h2>Your books by Monday</h2></div>
  </section>
  <section id="prices">
    <article><h3>Start</h3><p>₹0</p></article>
    <article class="best"><h3>Shop</h3><p>₹499 a month</p></article>
    <article><h3>Office</h3><p>₹1,999 a month</p></article>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** `#prices`: a grid with columns that fit by themselves (at least 200 pixels), gap 14 pixels, at most 900 pixels, `margin: 60px auto`, padding `0 20px`. `article`: 28 pixels of padding, corners 22 pixels, border `1px solid rgb(255 255 255 / 14%)`. `.best`: background `linear-gradient(160deg, #6366f1, #db2777)`. `article p`: 28 pixels.', hi: '**Step 7.** `#prices`: khud fit columns ka grid (kam se kam 200 pixel), gap 14, max 900 pixel, `margin: 60px auto`, padding `0 20px`. `article`: padding 28, kone 22 pixel, border `1px solid rgb(255 255 255 / 14%)`. `.best`: background `linear-gradient(160deg, #6366f1, #db2777)`. `article p`: 28 pixel.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    header { text-align: center; padding: 100px 20px; }
    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }
    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }
    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }
    #how { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 900px; margin: 0 auto; padding: 20px; }
    #how div { min-height: 150px; padding: 24px; border-radius: 22px; background: rgb(255 255 255 / 7%); border: 1px solid rgb(255 255 255 / 14%); }
    .wide { grid-column: span 2; }
    /* Step 7: write here */
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
  <section id="how">
    <div class="wide"><h2>Snap a photo</h2><p>Bills in Hindi, Tamil or English.</p></div>
    <div><h2>GST ready</h2></div>
    <div><h2>Works offline</h2></div>
    <div class="wide"><h2>Your books by Monday</h2></div>
  </section>
  <section id="prices">
    <article><h3>Start</h3><p>₹0</p></article>
    <article class="best"><h3>Shop</h3><p>₹499 a month</p></article>
    <article><h3>Office</h3><p>₹1,999 a month</p></article>
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Tarang | Accounts that write themselves\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    header .btn { margin: 6px; }\\n    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }\\n    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }\\n    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }\\n    header { text-align: center; padding: 100px 20px; }\\n    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }\\n    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }\\n    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }\\n    #how { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 900px; margin: 0 auto; padding: 20px; }\\n    #how div { min-height: 150px; padding: 24px; border-radius: 22px; background: rgb(255 255 255 / 7%); border: 1px solid rgb(255 255 255 / 14%); }\\n    .wide { grid-column: span 2; }\\n    #prices { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; max-width: 900px; margin: 60px auto; padding: 0 20px; }\\n    article { padding: 28px; border-radius: 22px; border: 1px solid rgb(255 255 255 / 14%); }\\n    .best { background: linear-gradient(160deg, #6366f1, #db2777); }\\n    article p { font-size: 28px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Accounts that write themselves\\u003c/h1>\\n    \\u003cp>Take a photo of the bill. Tarang does the rest.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#prices\\">Try it free\\u003c/a>\\n    \\u003ca class=\\"btn ghost\\" href=\\"#how\\">See how it works\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection id=\\"how\\">\\n    \\u003cdiv class=\\"wide\\">\\u003ch2>Snap a photo\\u003c/h2>\\u003cp>Bills in Hindi, Tamil or English.\\u003c/p>\\u003c/div>\\n    \\u003cdiv>\\u003ch2>GST ready\\u003c/h2>\\u003c/div>\\n    \\u003cdiv>\\u003ch2>Works offline\\u003c/h2>\\u003c/div>\\n    \\u003cdiv class=\\"wide\\">\\u003ch2>Your books by Monday\\u003c/h2>\\u003c/div>\\n  \\u003c/section>\\n  \\u003csection id=\\"prices\\">\\n    \\u003carticle>\\u003ch3>Start\\u003c/h3>\\u003cp>₹0\\u003c/p>\\u003c/article>\\n    \\u003carticle class=\\"best\\">\\u003ch3>Shop\\u003c/h3>\\u003cp>₹499 a month\\u003c/p>\\u003c/article>\\n    \\u003carticle>\\u003ch3>Office\\u003c/h3>\\u003cp>₹1,999 a month\\u003c/p>\\u003c/article>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    header { text-align: center; padding: 100px 20px; }
    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }
    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }
    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }
    #how { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 900px; margin: 0 auto; padding: 20px; }
    #how div { min-height: 150px; padding: 24px; border-radius: 22px; background: rgb(255 255 255 / 7%); border: 1px solid rgb(255 255 255 / 14%); }
    .wide { grid-column: span 2; }
    #prices { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; max-width: 900px; margin: 60px auto; padding: 0 20px; }
    article { padding: 28px; border-radius: 22px; border: 1px solid rgb(255 255 255 / 14%); }
    .best { background: linear-gradient(160deg, #6366f1, #db2777); }
    article p { font-size: 28px; }
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
  <section id="how">
    <div class="wide"><h2>Snap a photo</h2><p>Bills in Hindi, Tamil or English.</p></div>
    <div><h2>GST ready</h2></div>
    <div><h2>Works offline</h2></div>
    <div class="wide"><h2>Your books by Monday</h2></div>
  </section>
  <section id="prices">
    <article><h3>Start</h3><p>₹0</p></article>
    <article class="best"><h3>Shop</h3><p>₹499 a month</p></article>
    <article><h3>Office</h3><p>₹1,999 a month</p></article>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** The questions: a `section` with the `h2` `Questions` and two `details` with the common name `q`: `Is my data safe?` / `It stays on servers in Mumbai.` and `Can I stop any time?` / `Yes, with one click.` (answers in paragraphs).', hi: '**Step 8.** Sawaal: `section` mein `h2` `Questions` aur common name `q` ke do `details`: `Is my data safe?` / `It stays on servers in Mumbai.` aur `Can I stop any time?` / `Yes, with one click.` (jawab paragraph mein).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    header { text-align: center; padding: 100px 20px; }
    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }
    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }
    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }
    #how { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 900px; margin: 0 auto; padding: 20px; }
    #how div { min-height: 150px; padding: 24px; border-radius: 22px; background: rgb(255 255 255 / 7%); border: 1px solid rgb(255 255 255 / 14%); }
    .wide { grid-column: span 2; }
    #prices { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; max-width: 900px; margin: 60px auto; padding: 0 20px; }
    article { padding: 28px; border-radius: 22px; border: 1px solid rgb(255 255 255 / 14%); }
    .best { background: linear-gradient(160deg, #6366f1, #db2777); }
    article p { font-size: 28px; }
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
  <section id="how">
    <div class="wide"><h2>Snap a photo</h2><p>Bills in Hindi, Tamil or English.</p></div>
    <div><h2>GST ready</h2></div>
    <div><h2>Works offline</h2></div>
    <div class="wide"><h2>Your books by Monday</h2></div>
  </section>
  <section id="prices">
    <article><h3>Start</h3><p>₹0</p></article>
    <article class="best"><h3>Shop</h3><p>₹499 a month</p></article>
    <article><h3>Office</h3><p>₹1,999 a month</p></article>
  </section>
  <!-- Step 8: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Tarang | Accounts that write themselves\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    header .btn { margin: 6px; }\\n    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }\\n    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }\\n    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }\\n    header { text-align: center; padding: 100px 20px; }\\n    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }\\n    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }\\n    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }\\n    #how { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 900px; margin: 0 auto; padding: 20px; }\\n    #how div { min-height: 150px; padding: 24px; border-radius: 22px; background: rgb(255 255 255 / 7%); border: 1px solid rgb(255 255 255 / 14%); }\\n    .wide { grid-column: span 2; }\\n    #prices { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; max-width: 900px; margin: 60px auto; padding: 0 20px; }\\n    article { padding: 28px; border-radius: 22px; border: 1px solid rgb(255 255 255 / 14%); }\\n    .best { background: linear-gradient(160deg, #6366f1, #db2777); }\\n    article p { font-size: 28px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Accounts that write themselves\\u003c/h1>\\n    \\u003cp>Take a photo of the bill. Tarang does the rest.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#prices\\">Try it free\\u003c/a>\\n    \\u003ca class=\\"btn ghost\\" href=\\"#how\\">See how it works\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection id=\\"how\\">\\n    \\u003cdiv class=\\"wide\\">\\u003ch2>Snap a photo\\u003c/h2>\\u003cp>Bills in Hindi, Tamil or English.\\u003c/p>\\u003c/div>\\n    \\u003cdiv>\\u003ch2>GST ready\\u003c/h2>\\u003c/div>\\n    \\u003cdiv>\\u003ch2>Works offline\\u003c/h2>\\u003c/div>\\n    \\u003cdiv class=\\"wide\\">\\u003ch2>Your books by Monday\\u003c/h2>\\u003c/div>\\n  \\u003c/section>\\n  \\u003csection id=\\"prices\\">\\n    \\u003carticle>\\u003ch3>Start\\u003c/h3>\\u003cp>₹0\\u003c/p>\\u003c/article>\\n    \\u003carticle class=\\"best\\">\\u003ch3>Shop\\u003c/h3>\\u003cp>₹499 a month\\u003c/p>\\u003c/article>\\n    \\u003carticle>\\u003ch3>Office\\u003c/h3>\\u003cp>₹1,999 a month\\u003c/p>\\u003c/article>\\n  \\u003c/section>\\n  \\u003csection>\\n    \\u003ch2>Questions\\u003c/h2>\\n    \\u003cdetails name=\\"q\\">\\u003csummary>Is my data safe?\\u003c/summary>\\u003cp>It stays on servers in Mumbai.\\u003c/p>\\u003c/details>\\n    \\u003cdetails name=\\"q\\">\\u003csummary>Can I stop any time?\\u003c/summary>\\u003cp>Yes, with one click.\\u003c/p>\\u003c/details>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tarang | Accounts that write themselves</title>
  <style>
    * { box-sizing: border-box; }
    header .btn { margin: 6px; }
    section:last-of-type { max-width: 900px; margin: 0 auto; padding: 0 20px 80px; }
    summary { padding: 16px 0; cursor: pointer; border-top: 1px solid rgb(255 255 255 / 14%); }
    body { margin: 0; color: #eef0ff; font-family: system-ui, sans-serif; background: radial-gradient(circle at 20% 0%, #4338ca, transparent 45%), radial-gradient(circle at 90% 20%, #be185d, transparent 40%), #0b0b18; }
    header { text-align: center; padding: 100px 20px; }
    h1 { font-size: clamp(38px, 9vw, 80px); letter-spacing: -0.03em; line-height: 1.05; margin: 0; }
    .btn { display: inline-block; padding: 14px 26px; border-radius: 12px; background: #eef0ff; color: #0b0b18; text-decoration: none; font-weight: 600; }
    .ghost { background: rgb(255 255 255 / 10%); color: #eef0ff; }
    #how { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 900px; margin: 0 auto; padding: 20px; }
    #how div { min-height: 150px; padding: 24px; border-radius: 22px; background: rgb(255 255 255 / 7%); border: 1px solid rgb(255 255 255 / 14%); }
    .wide { grid-column: span 2; }
    #prices { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; max-width: 900px; margin: 60px auto; padding: 0 20px; }
    article { padding: 28px; border-radius: 22px; border: 1px solid rgb(255 255 255 / 14%); }
    .best { background: linear-gradient(160deg, #6366f1, #db2777); }
    article p { font-size: 28px; }
  </style>
</head>
<body>
  <header>
    <h1>Accounts that write themselves</h1>
    <p>Take a photo of the bill. Tarang does the rest.</p>
    <a class="btn" href="#prices">Try it free</a>
    <a class="btn ghost" href="#how">See how it works</a>
  </header>
  <section id="how">
    <div class="wide"><h2>Snap a photo</h2><p>Bills in Hindi, Tamil or English.</p></div>
    <div><h2>GST ready</h2></div>
    <div><h2>Works offline</h2></div>
    <div class="wide"><h2>Your books by Monday</h2></div>
  </section>
  <section id="prices">
    <article><h3>Start</h3><p>₹0</p></article>
    <article class="best"><h3>Shop</h3><p>₹499 a month</p></article>
    <article><h3>Office</h3><p>₹1,999 a month</p></article>
  </section>
  <section>
    <h2>Questions</h2>
    <details name="q"><summary>Is my data safe?</summary><p>It stays on servers in Mumbai.</p></details>
    <details name="q"><summary>Can I stop any time?</summary><p>Yes, with one click.</p></details>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: 'Monthly or yearly? A click on the checkbox `year` changes the price: monthly `₹499 a month`, yearly `₹4,990 a year`. Finish the script.', hi: 'Mahine ya saal? Checkbox `year` daam badle: mahina `₹499 a month`, saal `₹4,990 a year`. Script poora karo.' }, starter: `<label><input type="checkbox" id="year"> Pay yearly</label>
<p id="price">₹499 a month</p>
<script>

</script>`, test: `return ck([["js:($('#year').click(), $('#price').textContent.trim() === '₹4,990 a year')","Yearly should show ₹4,990 a year.","Saal ke liye ₹4,990 a year dikhe."],["js:($('#year').click(), $('#price').textContent.trim() === '₹499 a month')","And back: ₹499 a month.","Aur wapas: ₹499 a month."]]);`, solution: `<label><input type="checkbox" id="year"> Pay yearly</label>
<p id="price">₹499 a month</p>
<script>
  year.onchange = () => { price.textContent = year.checked ? '₹4,990 a year' : '₹499 a month'; };
</script>` } },
  ],
};
