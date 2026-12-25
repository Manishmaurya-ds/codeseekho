export default {
  id: 'web-space',
  title: { en: 'Premium site: a flight to the Moon', hi: 'Premium site: Chand ki udaan' },
  blocks: [
    { en: 'A travel agency for space. Real photos of a launch, of the Moon and of thousands of galaxies, a countdown that runs, a list of the flight and a boarding form. Dark pages like this one live from three things: a strong photo, very big letters and much empty space.', hi: 'Antariksh ki travel agency. Launch, Chand aur hazaaron galaxies ki asli photos, chalta hua countdown, udaan ki list aur boarding form. Aisi gehri pages teen cheezon se jeeti hain: dumdaar photo, bahut bade akshar aur khaali jagah.' },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** The base: `body` has no margin, the background `#05060a`, the text colour `#eceff6`, the font `system-ui, sans-serif`. `h1` and `h2` have weight 300, letter spacing `-0.02em`, line height 1.05 and no margin.', hi: '**Step 1.** Base: `body` margin 0, background `#05060a`, text `#eceff6`, font `system-ui, sans-serif`. `h1` aur `h2` weight 300, letter spacing `-0.02em`, line height 1.05, margin 0.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    /* Step 1: write here */
  </style>
</head>
<body>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Chandra Lines | Fly to the Moon\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
  </style>
</head>
<body>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** The hero: a `header` with the `h1` `Three days to the Moon`, the paragraph `Next launch from Sriharikota` and a paragraph with the id `count` and the text `0 d 0 h 0 min 0 s`.', hi: '**Step 2.** Hero: `header` mein `h1` `Three days to the Moon`, paragraph `Next launch from Sriharikota` aur id `count` wala paragraph, text `0 d 0 h 0 min 0 s`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
  </style>
</head>
<body>
  <!-- Step 2: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Chandra Lines | Fly to the Moon\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Three days to the Moon\\u003c/h1>\\n    \\u003cp>Next launch from Sriharikota\\u003c/p>\\n    \\u003cp id=\\"count\\">0 d 0 h 0 min 0 s\\u003c/p>\\n  \\u003c/header>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** `header`: at least `100vh` high, a grid with `align-content: end`, gap 12 pixels, 32 pixels of padding. Background: the shade `linear-gradient(transparent 40%, #05060a)` over `photos/rocket.jpg`, centred, `cover`. `h1` has the size `clamp(44px, 11vw, 120px)`. `#count` has 24 pixels, the colour `#ffb347` and `font-variant-numeric: tabular-nums` (all digits equally wide, so nothing shakes).', hi: '**Step 3.** `header`: kam se kam `100vh`, grid, `align-content: end`, gap 12, padding 32 pixel. Background: chhaya `linear-gradient(transparent 40%, #05060a)`, neeche `photos/rocket.jpg`, beech, `cover`. `h1` size `clamp(44px, 11vw, 120px)`. `#count` 24 pixel, rang `#ffb347`, `font-variant-numeric: tabular-nums` (saare digit ek chaude, isliye kuch hilta nahi).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    /* Step 3: write here */
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Chandra Lines | Fly to the Moon\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }\\n    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }\\n    h1 { font-size: clamp(44px, 11vw, 120px); }\\n    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Three days to the Moon\\u003c/h1>\\n    \\u003cp>Next launch from Sriharikota\\u003c/p>\\n    \\u003cp id=\\"count\\">0 d 0 h 0 min 0 s\\u003c/p>\\n  \\u003c/header>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** The numbers: a `dl` with the class `facts` and three `div`: `384,400 km` (`dt`) with `one way` (`dd`), `6` with `seats`, `1/6` with `of your weight up there`.', hi: '**Step 4.** Numbers: class `facts` wali `dl`, teen `div`: `384,400 km` (`dt`) aur `one way` (`dd`), `6` aur `seats`, `1/6` aur `of your weight up there`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <!-- Step 4: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Chandra Lines | Fly to the Moon\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }\\n    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }\\n    h1 { font-size: clamp(44px, 11vw, 120px); }\\n    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Three days to the Moon\\u003c/h1>\\n    \\u003cp>Next launch from Sriharikota\\u003c/p>\\n    \\u003cp id=\\"count\\">0 d 0 h 0 min 0 s\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdl class=\\"facts\\">\\n    \\u003cdiv>\\u003cdt>384,400 km\\u003c/dt>\\u003cdd>one way\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>6\\u003c/dt>\\u003cdd>seats\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>1/6\\u003c/dt>\\u003cdd>of your weight up there\\u003c/dd>\\u003c/div>\\n  \\u003c/dl>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** `.facts` is a grid with columns that fit by themselves (at least 200 pixels), gap 32, margin 0, padding 90 and 32 pixels. `dt` has the size `clamp(36px, 7vw, 64px)` and weight 200. `dd` has no margin and the colour `#8d95a8`.', hi: '**Step 5.** `.facts` grid, columns khud fit (kam se kam 200 pixel), gap 32, margin 0, padding 90 aur 32 pixel. `dt` size `clamp(36px, 7vw, 64px)`, weight 200. `dd` margin 0, rang `#8d95a8`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    /* Step 5: write here */
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Chandra Lines | Fly to the Moon\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }\\n    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }\\n    h1 { font-size: clamp(44px, 11vw, 120px); }\\n    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }\\n    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }\\n    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }\\n    dd { margin: 0; color: #8d95a8; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Three days to the Moon\\u003c/h1>\\n    \\u003cp>Next launch from Sriharikota\\u003c/p>\\n    \\u003cp id=\\"count\\">0 d 0 h 0 min 0 s\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdl class=\\"facts\\">\\n    \\u003cdiv>\\u003cdt>384,400 km\\u003c/dt>\\u003cdd>one way\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>6\\u003c/dt>\\u003cdd>seats\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>1/6\\u003c/dt>\\u003cdd>of your weight up there\\u003c/dd>\\u003c/div>\\n  \\u003c/dl>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }
    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }
    dd { margin: 0; color: #8d95a8; }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** The journey: a `section` with the class `trip`, the `h2` `The journey` and an `ol` with three items: `Day 1: Launch, two orbits, breakfast upside down`, `Day 2: The Earth becomes a marble`, `Day 3: Landing in the Sea of Tranquillity`. The day stands in `strong` with the colon.', hi: '**Step 6.** Safar: class `trip` wala `section`, `h2` `The journey`, `ol` mein teen items: `Day 1: Launch, two orbits, breakfast upside down`, `Day 2: The Earth becomes a marble`, `Day 3: Landing in the Sea of Tranquillity`. Din colon ke saath `strong` mein.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }
    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }
    dd { margin: 0; color: #8d95a8; }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <!-- Step 6: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Chandra Lines | Fly to the Moon\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }\\n    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }\\n    h1 { font-size: clamp(44px, 11vw, 120px); }\\n    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }\\n    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }\\n    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }\\n    dd { margin: 0; color: #8d95a8; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Three days to the Moon\\u003c/h1>\\n    \\u003cp>Next launch from Sriharikota\\u003c/p>\\n    \\u003cp id=\\"count\\">0 d 0 h 0 min 0 s\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdl class=\\"facts\\">\\n    \\u003cdiv>\\u003cdt>384,400 km\\u003c/dt>\\u003cdd>one way\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>6\\u003c/dt>\\u003cdd>seats\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>1/6\\u003c/dt>\\u003cdd>of your weight up there\\u003c/dd>\\u003c/div>\\n  \\u003c/dl>\\n  \\u003csection class=\\"trip\\">\\n    \\u003ch2>The journey\\u003c/h2>\\n    \\u003col>\\n      \\u003cli>\\u003cstrong>Day 1:\\u003c/strong> Launch, two orbits, breakfast upside down\\u003c/li>\\n      \\u003cli>\\u003cstrong>Day 2:\\u003c/strong> The Earth becomes a marble\\u003c/li>\\n      \\u003cli>\\u003cstrong>Day 3:\\u003c/strong> Landing in the Sea of Tranquillity\\u003c/li>\\n    \\u003c/ol>\\n  \\u003c/section>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }
    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }
    dd { margin: 0; color: #8d95a8; }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <section class="trip">
    <h2>The journey</h2>
    <ol>
      <li><strong>Day 1:</strong> Launch, two orbits, breakfast upside down</li>
      <li><strong>Day 2:</strong> The Earth becomes a marble</li>
      <li><strong>Day 3:</strong> Landing in the Sea of Tranquillity</li>
    </ol>
  </section>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** `.trip`: padding 120 and 32 pixels, background `photos/stars.jpg`, centred, `cover`. `h2` has the size `clamp(34px, 7vw, 72px)`. `.trip ol` has no bullets, no padding and at most 560 pixels. `.trip li` has 22 pixels of padding above and below, none at the sides, and a line above: 1 pixel, `rgb(255 255 255 / 25%)`.', hi: '**Step 7.** `.trip`: padding 120 aur 32 pixel, background `photos/stars.jpg`, beech, `cover`. `h2` size `clamp(34px, 7vw, 72px)`. `.trip ol` bullets nahi, padding 0, zyada se zyada 560 pixel. `.trip li` upar-neeche 22 pixel padding, side 0, upar line: 1 pixel, `rgb(255 255 255 / 25%)`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }
    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }
    dd { margin: 0; color: #8d95a8; }
    /* Step 7: write here */
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <section class="trip">
    <h2>The journey</h2>
    <ol>
      <li><strong>Day 1:</strong> Launch, two orbits, breakfast upside down</li>
      <li><strong>Day 2:</strong> The Earth becomes a marble</li>
      <li><strong>Day 3:</strong> Landing in the Sea of Tranquillity</li>
    </ol>
  </section>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Chandra Lines | Fly to the Moon\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }\\n    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }\\n    h1 { font-size: clamp(44px, 11vw, 120px); }\\n    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }\\n    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }\\n    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }\\n    dd { margin: 0; color: #8d95a8; }\\n    .trip { padding: 120px 32px; background: url(photos/stars.jpg) center / cover; }\\n    h2 { font-size: clamp(34px, 7vw, 72px); }\\n    .trip ol { list-style: none; padding: 0; max-width: 560px; }\\n    .trip li { padding: 22px 0; border-top: 1px solid rgb(255 255 255 / 25%); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Three days to the Moon\\u003c/h1>\\n    \\u003cp>Next launch from Sriharikota\\u003c/p>\\n    \\u003cp id=\\"count\\">0 d 0 h 0 min 0 s\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdl class=\\"facts\\">\\n    \\u003cdiv>\\u003cdt>384,400 km\\u003c/dt>\\u003cdd>one way\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>6\\u003c/dt>\\u003cdd>seats\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>1/6\\u003c/dt>\\u003cdd>of your weight up there\\u003c/dd>\\u003c/div>\\n  \\u003c/dl>\\n  \\u003csection class=\\"trip\\">\\n    \\u003ch2>The journey\\u003c/h2>\\n    \\u003col>\\n      \\u003cli>\\u003cstrong>Day 1:\\u003c/strong> Launch, two orbits, breakfast upside down\\u003c/li>\\n      \\u003cli>\\u003cstrong>Day 2:\\u003c/strong> The Earth becomes a marble\\u003c/li>\\n      \\u003cli>\\u003cstrong>Day 3:\\u003c/strong> Landing in the Sea of Tranquillity\\u003c/li>\\n    \\u003c/ol>\\n  \\u003c/section>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }
    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }
    dd { margin: 0; color: #8d95a8; }
    .trip { padding: 120px 32px; background: url(photos/stars.jpg) center / cover; }
    h2 { font-size: clamp(34px, 7vw, 72px); }
    .trip ol { list-style: none; padding: 0; max-width: 560px; }
    .trip li { padding: 22px 0; border-top: 1px solid rgb(255 255 255 / 25%); }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <section class="trip">
    <h2>The journey</h2>
    <ol>
      <li><strong>Day 1:</strong> Launch, two orbits, breakfast upside down</li>
      <li><strong>Day 2:</strong> The Earth becomes a marble</li>
      <li><strong>Day 3:</strong> Landing in the Sea of Tranquillity</li>
    </ol>
  </section>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** The booking: a `form` with the `h2` `Reserve a seat`, the label `Name ` around a needed text field `name`, the label `Class ` around a `select` `class` with `Window` and `Aisle`, and the button `Join the crew`.', hi: '**Step 8.** Booking: `form` mein `h2` `Reserve a seat`, label `Name ` zaroori text field `name` ke saath, label `Class ` `select` `class` ke saath (`Window`, `Aisle`), aur button `Join the crew`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }
    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }
    dd { margin: 0; color: #8d95a8; }
    .trip { padding: 120px 32px; background: url(photos/stars.jpg) center / cover; }
    h2 { font-size: clamp(34px, 7vw, 72px); }
    .trip ol { list-style: none; padding: 0; max-width: 560px; }
    .trip li { padding: 22px 0; border-top: 1px solid rgb(255 255 255 / 25%); }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <section class="trip">
    <h2>The journey</h2>
    <ol>
      <li><strong>Day 1:</strong> Launch, two orbits, breakfast upside down</li>
      <li><strong>Day 2:</strong> The Earth becomes a marble</li>
      <li><strong>Day 3:</strong> Landing in the Sea of Tranquillity</li>
    </ol>
  </section>
  <!-- Step 8: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Chandra Lines | Fly to the Moon\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }\\n    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }\\n    h1 { font-size: clamp(44px, 11vw, 120px); }\\n    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }\\n    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }\\n    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }\\n    dd { margin: 0; color: #8d95a8; }\\n    .trip { padding: 120px 32px; background: url(photos/stars.jpg) center / cover; }\\n    h2 { font-size: clamp(34px, 7vw, 72px); }\\n    .trip ol { list-style: none; padding: 0; max-width: 560px; }\\n    .trip li { padding: 22px 0; border-top: 1px solid rgb(255 255 255 / 25%); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Three days to the Moon\\u003c/h1>\\n    \\u003cp>Next launch from Sriharikota\\u003c/p>\\n    \\u003cp id=\\"count\\">0 d 0 h 0 min 0 s\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdl class=\\"facts\\">\\n    \\u003cdiv>\\u003cdt>384,400 km\\u003c/dt>\\u003cdd>one way\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>6\\u003c/dt>\\u003cdd>seats\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>1/6\\u003c/dt>\\u003cdd>of your weight up there\\u003c/dd>\\u003c/div>\\n  \\u003c/dl>\\n  \\u003csection class=\\"trip\\">\\n    \\u003ch2>The journey\\u003c/h2>\\n    \\u003col>\\n      \\u003cli>\\u003cstrong>Day 1:\\u003c/strong> Launch, two orbits, breakfast upside down\\u003c/li>\\n      \\u003cli>\\u003cstrong>Day 2:\\u003c/strong> The Earth becomes a marble\\u003c/li>\\n      \\u003cli>\\u003cstrong>Day 3:\\u003c/strong> Landing in the Sea of Tranquillity\\u003c/li>\\n    \\u003c/ol>\\n  \\u003c/section>\\n  \\u003cform>\\n    \\u003ch2>Reserve a seat\\u003c/h2>\\n    \\u003clabel>Name \\u003cinput name=\\"name\\" required>\\u003c/label>\\n    \\u003clabel>Class \\u003cselect name=\\"class\\">\\u003coption>Window\\u003c/option>\\u003coption>Aisle\\u003c/option>\\u003c/select>\\u003c/label>\\n    \\u003cbutton>Join the crew\\u003c/button>\\n  \\u003c/form>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }
    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }
    dd { margin: 0; color: #8d95a8; }
    .trip { padding: 120px 32px; background: url(photos/stars.jpg) center / cover; }
    h2 { font-size: clamp(34px, 7vw, 72px); }
    .trip ol { list-style: none; padding: 0; max-width: 560px; }
    .trip li { padding: 22px 0; border-top: 1px solid rgb(255 255 255 / 25%); }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <section class="trip">
    <h2>The journey</h2>
    <ol>
      <li><strong>Day 1:</strong> Launch, two orbits, breakfast upside down</li>
      <li><strong>Day 2:</strong> The Earth becomes a marble</li>
      <li><strong>Day 3:</strong> Landing in the Sea of Tranquillity</li>
    </ol>
  </section>
  <form>
    <h2>Reserve a seat</h2>
    <label>Name <input name="name" required></label>
    <label>Class <select name="class"><option>Window</option><option>Aisle</option></select></label>
    <button>Join the crew</button>
  </form>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 9.** `form`: a grid, gap 18 pixels, at most 460 wide, margin `0 auto`, padding 110 and 32 pixels. `label` is a grid with a gap of 6 pixels. `input`, `select` and `button` inherit the font, have 14 pixels of padding, a border of 1 pixel `#39405a`, corners of 10 pixels, the background `#10131d` and the text `white`. `button` then gets the background `#ffb347` and the text `#05060a`.', hi: '**Step 9.** `form`: grid, gap 18, zyada se zyada 460 chauda, margin `0 auto`, padding 110 aur 32 pixel. `label` grid, gap 6 pixel. `input`, `select`, `button` font inherit, padding 14, border 1 pixel `#39405a`, kone 10 pixel, background `#10131d`, text `white`. Phir `button` background `#ffb347`, text `#05060a`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }
    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }
    dd { margin: 0; color: #8d95a8; }
    .trip { padding: 120px 32px; background: url(photos/stars.jpg) center / cover; }
    h2 { font-size: clamp(34px, 7vw, 72px); }
    .trip ol { list-style: none; padding: 0; max-width: 560px; }
    .trip li { padding: 22px 0; border-top: 1px solid rgb(255 255 255 / 25%); }
    /* Step 9: write here */
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <section class="trip">
    <h2>The journey</h2>
    <ol>
      <li><strong>Day 1:</strong> Launch, two orbits, breakfast upside down</li>
      <li><strong>Day 2:</strong> The Earth becomes a marble</li>
      <li><strong>Day 3:</strong> Landing in the Sea of Tranquillity</li>
    </ol>
  </section>
  <form>
    <h2>Reserve a seat</h2>
    <label>Name <input name="name" required></label>
    <label>Class <select name="class"><option>Window</option><option>Aisle</option></select></label>
    <button>Join the crew</button>
  </form>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Chandra Lines | Fly to the Moon\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }\\n    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }\\n    h1 { font-size: clamp(44px, 11vw, 120px); }\\n    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }\\n    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }\\n    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }\\n    dd { margin: 0; color: #8d95a8; }\\n    .trip { padding: 120px 32px; background: url(photos/stars.jpg) center / cover; }\\n    h2 { font-size: clamp(34px, 7vw, 72px); }\\n    .trip ol { list-style: none; padding: 0; max-width: 560px; }\\n    .trip li { padding: 22px 0; border-top: 1px solid rgb(255 255 255 / 25%); }\\n    form { display: grid; gap: 18px; max-width: 460px; margin: 0 auto; padding: 110px 32px; }\\n    label { display: grid; gap: 6px; }\\n    input, select, button { font: inherit; padding: 14px; border: 1px solid #39405a; border-radius: 10px; background: #10131d; color: white; }\\n    button { background: #ffb347; color: #05060a; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Three days to the Moon\\u003c/h1>\\n    \\u003cp>Next launch from Sriharikota\\u003c/p>\\n    \\u003cp id=\\"count\\">0 d 0 h 0 min 0 s\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdl class=\\"facts\\">\\n    \\u003cdiv>\\u003cdt>384,400 km\\u003c/dt>\\u003cdd>one way\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>6\\u003c/dt>\\u003cdd>seats\\u003c/dd>\\u003c/div>\\n    \\u003cdiv>\\u003cdt>1/6\\u003c/dt>\\u003cdd>of your weight up there\\u003c/dd>\\u003c/div>\\n  \\u003c/dl>\\n  \\u003csection class=\\"trip\\">\\n    \\u003ch2>The journey\\u003c/h2>\\n    \\u003col>\\n      \\u003cli>\\u003cstrong>Day 1:\\u003c/strong> Launch, two orbits, breakfast upside down\\u003c/li>\\n      \\u003cli>\\u003cstrong>Day 2:\\u003c/strong> The Earth becomes a marble\\u003c/li>\\n      \\u003cli>\\u003cstrong>Day 3:\\u003c/strong> Landing in the Sea of Tranquillity\\u003c/li>\\n    \\u003c/ol>\\n  \\u003c/section>\\n  \\u003cform>\\n    \\u003ch2>Reserve a seat\\u003c/h2>\\n    \\u003clabel>Name \\u003cinput name=\\"name\\" required>\\u003c/label>\\n    \\u003clabel>Class \\u003cselect name=\\"class\\">\\u003coption>Window\\u003c/option>\\u003coption>Aisle\\u003c/option>\\u003c/select>\\u003c/label>\\n    \\u003cbutton>Join the crew\\u003c/button>\\n  \\u003c/form>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }
    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }
    dd { margin: 0; color: #8d95a8; }
    .trip { padding: 120px 32px; background: url(photos/stars.jpg) center / cover; }
    h2 { font-size: clamp(34px, 7vw, 72px); }
    .trip ol { list-style: none; padding: 0; max-width: 560px; }
    .trip li { padding: 22px 0; border-top: 1px solid rgb(255 255 255 / 25%); }
    form { display: grid; gap: 18px; max-width: 460px; margin: 0 auto; padding: 110px 32px; }
    label { display: grid; gap: 6px; }
    input, select, button { font: inherit; padding: 14px; border: 1px solid #39405a; border-radius: 10px; background: #10131d; color: white; }
    button { background: #ffb347; color: #05060a; }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <section class="trip">
    <h2>The journey</h2>
    <ol>
      <li><strong>Day 1:</strong> Launch, two orbits, breakfast upside down</li>
      <li><strong>Day 2:</strong> The Earth becomes a marble</li>
      <li><strong>Day 3:</strong> Landing in the Sea of Tranquillity</li>
    </ol>
  </section>
  <form>
    <h2>Reserve a seat</h2>
    <label>Name <input name="name" required></label>
    <label>Class <select name="class"><option>Window</option><option>Aisle</option></select></label>
    <button>Join the crew</button>
  </form>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 10.** The countdown to `2035-07-20T06:00`: every second `#count` shows days, hours, minutes and seconds as `12 d 3 h 4 min 5 s`. The first time at once, not after a second.', hi: '**Step 10.** `2035-07-20T06:00` tak countdown: har second `#count` mein din, ghante, minute, second, jaise `12 d 3 h 4 min 5 s`. Pehli baar turant, ek second baad nahi.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }
    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }
    dd { margin: 0; color: #8d95a8; }
    .trip { padding: 120px 32px; background: url(photos/stars.jpg) center / cover; }
    h2 { font-size: clamp(34px, 7vw, 72px); }
    .trip ol { list-style: none; padding: 0; max-width: 560px; }
    .trip li { padding: 22px 0; border-top: 1px solid rgb(255 255 255 / 25%); }
    form { display: grid; gap: 18px; max-width: 460px; margin: 0 auto; padding: 110px 32px; }
    label { display: grid; gap: 6px; }
    input, select, button { font: inherit; padding: 14px; border: 1px solid #39405a; border-radius: 10px; background: #10131d; color: white; }
    button { background: #ffb347; color: #05060a; }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <section class="trip">
    <h2>The journey</h2>
    <ol>
      <li><strong>Day 1:</strong> Launch, two orbits, breakfast upside down</li>
      <li><strong>Day 2:</strong> The Earth becomes a marble</li>
      <li><strong>Day 3:</strong> Landing in the Sea of Tranquillity</li>
    </ol>
  </section>
  <form>
    <h2>Reserve a seat</h2>
    <label>Name <input name="name" required></label>
    <label>Class <select name="class"><option>Window</option><option>Aisle</option></select></label>
    <button>Join the crew</button>
  </form>
  <script>
    // Step 10: write here
  </script>
</body>
</html>`, test: `return ck([["js:/^\\\\d+ d \\\\d{1,2} h \\\\d{1,2} min \\\\d{1,2} s$/.test($('#count').textContent.trim())","The text should look like: 12 d 3 h 4 min 5 s","Text aisa dikhe: 12 d 3 h 4 min 5 s"],["js:Math.abs(parseInt($('#count').textContent) - (new Date('2035-07-20T06:00') - Date.now()) / 864e5) \\u003c 1.01","The number of days is not right yet.","Dino ka number abhi sahi nahi."],["src:/setInterval|setTimeout/","Repeat it every second with setInterval.","setInterval se har second dohrao."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chandra Lines | Fly to the Moon</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #05060a; color: #eceff6; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; margin: 0; }
    header { min-height: 100vh; display: grid; align-content: end; gap: 12px; padding: 32px; background: linear-gradient(transparent 40%, #05060a), url(photos/rocket.jpg) center / cover; }
    h1 { font-size: clamp(44px, 11vw, 120px); }
    #count { font-size: 24px; color: #ffb347; font-variant-numeric: tabular-nums; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; margin: 0; padding: 90px 32px; }
    dt { font-size: clamp(36px, 7vw, 64px); font-weight: 200; }
    dd { margin: 0; color: #8d95a8; }
    .trip { padding: 120px 32px; background: url(photos/stars.jpg) center / cover; }
    h2 { font-size: clamp(34px, 7vw, 72px); }
    .trip ol { list-style: none; padding: 0; max-width: 560px; }
    .trip li { padding: 22px 0; border-top: 1px solid rgb(255 255 255 / 25%); }
    form { display: grid; gap: 18px; max-width: 460px; margin: 0 auto; padding: 110px 32px; }
    label { display: grid; gap: 6px; }
    input, select, button { font: inherit; padding: 14px; border: 1px solid #39405a; border-radius: 10px; background: #10131d; color: white; }
    button { background: #ffb347; color: #05060a; }
  </style>
</head>
<body>
  <header>
    <h1>Three days to the Moon</h1>
    <p>Next launch from Sriharikota</p>
    <p id="count">0 d 0 h 0 min 0 s</p>
  </header>
  <dl class="facts">
    <div><dt>384,400 km</dt><dd>one way</dd></div>
    <div><dt>6</dt><dd>seats</dd></div>
    <div><dt>1/6</dt><dd>of your weight up there</dd></div>
  </dl>
  <section class="trip">
    <h2>The journey</h2>
    <ol>
      <li><strong>Day 1:</strong> Launch, two orbits, breakfast upside down</li>
      <li><strong>Day 2:</strong> The Earth becomes a marble</li>
      <li><strong>Day 3:</strong> Landing in the Sea of Tranquillity</li>
    </ol>
  </section>
  <form>
    <h2>Reserve a seat</h2>
    <label>Name <input name="name" required></label>
    <label>Class <select name="class"><option>Window</option><option>Aisle</option></select></label>
    <button>Join the crew</button>
  </form>
  <script>
    const start = new Date('2035-07-20T06:00');
    function tick() {
      const s = Math.floor((start - Date.now()) / 1000);
      count.textContent = \`\${Math.floor(s / 86400)} d \${Math.floor(s / 3600) % 24} h \${Math.floor(s / 60) % 60} min \${s % 60} s\`;
    }
    tick();
    setInterval(tick, 1000);
  </script>
</body>
</html>`, hint: { en: 'Seconds until then: `Math.floor((start - Date.now()) / 1000)`. A day has 86400 seconds. The rest of a division is `%`.', hi: 'Tab tak ke second: `Math.floor((start - Date.now()) / 1000)`. Din mein 86400 second. Bhaag ka bacha hua `%` se.' } } },
    { exercise: { task: { en: 'A card for the flight: turn it into a round photo of the Moon. The `img` `photos/moon.jpg` (`Craters on the Moon`) is 220 pixels wide and high, `cover`, a circle, with the shade `box-shadow: inset 0 0 60px black, 0 0 80px rgb(255 255 255 / 25%)`.', hi: 'Udaan ka card: Chand ki gol photo banao. `img` `photos/moon.jpg` (`Craters on the Moon`) 220 pixel chaudi aur lambi, `cover`, gol, chhaya `box-shadow: inset 0 0 60px black, 0 0 80px rgb(255 255 255 / 25%)`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  img { width: 220px; height: 220px; object-fit: cover; border-radius: 50%; box-shadow: inset 0 0 60px black, 0 0 80px rgb(255 255 255 / 25%); }\\n\\u003c/style>\\n\\u003cimg src=\\"photos/moon.jpg\\" alt=\\"Craters on the Moon\\">");', solution: `<style>
  img { width: 220px; height: 220px; object-fit: cover; border-radius: 50%; box-shadow: inset 0 0 60px black, 0 0 80px rgb(255 255 255 / 25%); }
</style>
<img src="photos/moon.jpg" alt="Craters on the Moon">` } },
  ],
};
