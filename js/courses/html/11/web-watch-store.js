export default {
  id: 'web-watch-store',
  title: { en: 'Premium site 2: a watch in the dark', hi: 'Premium site 2: andhere mein ghadi' },
  blocks: [
    { en: 'A product page like those of expensive brands: black background, one object, very little text, a sticky buy bar. The product tells its story while you scroll.', hi: 'Mehenge brands jaisa product page: kaala background, ek cheez, bahut kam text, chipki hui buy bar. Scroll karte waqt product apni kahani batata hai.' },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** `body`: margin 0, background `#0a0a0b`, text `#e9e6df`, font `system-ui, sans-serif`. `h1` and `h2`: weight 300, letter spacing `-0.02em`, line height 1.05.', hi: '**Step 1.** `body`: margin 0, background `#0a0a0b`, text `#e9e6df`, font `system-ui, sans-serif`. `h1` aur `h2`: weight 300, letter spacing `-0.02em`, line height 1.05.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    /* Step 1: write here */
  </style>
</head>
<body>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meridian 40 | Noor Watches\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
  </style>
</head>
<body>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** The opening: a `section` with the class `open`: `h1` `Meridian 40`, paragraph `Ninety days. Eleven hands. One watch.`, the image `photos/watch.jpg` (`Gold watch with a blue dial on a leather strap`).', hi: '**Step 2.** Shuruaat: class `open` wala `section`: `h1` `Meridian 40`, paragraph `Ninety days. Eleven hands. One watch.`, image `photos/watch.jpg` (`Gold watch with a blue dial on a leather strap`).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
  </style>
</head>
<body>
  <!-- Step 2: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meridian 40 | Noor Watches\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"open\\">\\n    \\u003ch1>Meridian 40\\u003c/h1>\\n    \\u003cp>Ninety days. Eleven hands. One watch.\\u003c/p>\\n    \\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Gold watch with a blue dial on a leather strap\\">\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** `.open`: centred text, 80 pixels of padding above, 20 at the sides, none below. `.open h1`: size `clamp(48px, 13vw, 120px)`, margin 0. `.open img`: 100% wide, at most 900 pixels, `border-radius` 24 pixels.', hi: '**Step 3.** `.open`: text beech, padding upar 80, side 20, neeche 0. `.open h1`: size `clamp(48px, 13vw, 120px)`, margin 0. `.open img`: 100% chaudi, zyada se zyada 900 pixel, `border-radius` 24 pixel.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    /* Step 3: write here */
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meridian 40 | Noor Watches\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }\\n    .open { text-align: center; padding: 80px 20px 0; }\\n    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }\\n    .open img { width: 100%; max-width: 900px; border-radius: 24px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"open\\">\\n    \\u003ch1>Meridian 40\\u003c/h1>\\n    \\u003cp>Ninety days. Eleven hands. One watch.\\u003c/p>\\n    \\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Gold watch with a blue dial on a leather strap\\">\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** The gallery: a `div` with the class `strip` and three `figure`, each with only a `figcaption`: `Case of 18 carat gold`, `Dial the colour of midnight`, `Strap from Kanpur`.', hi: '**Step 4.** Gallery: class `strip` wala `div`, teen `figure`, har ek mein sirf `figcaption`: `Case of 18 carat gold`, `Dial the colour of midnight`, `Strap from Kanpur`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <!-- Step 4: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meridian 40 | Noor Watches\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }\\n    .open { text-align: center; padding: 80px 20px 0; }\\n    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }\\n    .open img { width: 100%; max-width: 900px; border-radius: 24px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"open\\">\\n    \\u003ch1>Meridian 40\\u003c/h1>\\n    \\u003cp>Ninety days. Eleven hands. One watch.\\u003c/p>\\n    \\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Gold watch with a blue dial on a leather strap\\">\\n  \\u003c/section>\\n  \\u003cdiv class=\\"strip\\">\\n    \\u003cfigure>\\u003cfigcaption>Case of 18 carat gold\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Dial the colour of midnight\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Strap from Kanpur\\u003c/figcaption>\\u003c/figure>\\n  \\u003c/div>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** `.strip` scrolls sideways: `display: flex`, gap 16 pixels, `overflow-x: auto`, `scroll-snap-type: x mandatory`, padding 60 and 20 pixels. Each `figure` in it: `flex: 0 0 78%`, height 300 pixels, no margin, corners 24 pixels, `scroll-snap-align: center`, background `linear-gradient(160deg, #26262a, #121214)`, and with `display: grid` and `place-items: center` its text in the middle.', hi: '**Step 5.** `.strip` side mein scroll: `display: flex`, gap 16, `overflow-x: auto`, `scroll-snap-type: x mandatory`, padding 60 aur 20 pixel. Har `figure`: `flex: 0 0 78%`, height 300 pixel, margin 0, kone 24 pixel, `scroll-snap-align: center`, background `linear-gradient(160deg, #26262a, #121214)`, `display: grid` aur `place-items: center` se text beech mein.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    /* Step 5: write here */
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meridian 40 | Noor Watches\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }\\n    .open { text-align: center; padding: 80px 20px 0; }\\n    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }\\n    .open img { width: 100%; max-width: 900px; border-radius: 24px; }\\n    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }\\n    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"open\\">\\n    \\u003ch1>Meridian 40\\u003c/h1>\\n    \\u003cp>Ninety days. Eleven hands. One watch.\\u003c/p>\\n    \\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Gold watch with a blue dial on a leather strap\\">\\n  \\u003c/section>\\n  \\u003cdiv class=\\"strip\\">\\n    \\u003cfigure>\\u003cfigcaption>Case of 18 carat gold\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Dial the colour of midnight\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Strap from Kanpur\\u003c/figcaption>\\u003c/figure>\\n  \\u003c/div>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }
    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** The facts: a `section` with the class `facts`, an `h2` `Inside` and a description list: `Movement` / `Automatic, 72 hours`, `Case` / `40 mm, 9.8 mm flat`, `Glass` / `Sapphire`.', hi: '**Step 6.** Facts: class `facts` wala `section`, `h2` `Inside` aur description list: `Movement` / `Automatic, 72 hours`, `Case` / `40 mm, 9.8 mm flat`, `Glass` / `Sapphire`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }
    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
  <!-- Step 6: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meridian 40 | Noor Watches\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }\\n    .open { text-align: center; padding: 80px 20px 0; }\\n    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }\\n    .open img { width: 100%; max-width: 900px; border-radius: 24px; }\\n    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }\\n    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"open\\">\\n    \\u003ch1>Meridian 40\\u003c/h1>\\n    \\u003cp>Ninety days. Eleven hands. One watch.\\u003c/p>\\n    \\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Gold watch with a blue dial on a leather strap\\">\\n  \\u003c/section>\\n  \\u003cdiv class=\\"strip\\">\\n    \\u003cfigure>\\u003cfigcaption>Case of 18 carat gold\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Dial the colour of midnight\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Strap from Kanpur\\u003c/figcaption>\\u003c/figure>\\n  \\u003c/div>\\n  \\u003csection class=\\"facts\\">\\n    \\u003ch2>Inside\\u003c/h2>\\n    \\u003cdl>\\n      \\u003cdt>Movement\\u003c/dt>\\u003cdd>Automatic, 72 hours\\u003c/dd>\\n      \\u003cdt>Case\\u003c/dt>\\u003cdd>40 mm, 9.8 mm flat\\u003c/dd>\\n      \\u003cdt>Glass\\u003c/dt>\\u003cdd>Sapphire\\u003c/dd>\\n    \\u003c/dl>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }
    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
  <section class="facts">
    <h2>Inside</h2>
    <dl>
      <dt>Movement</dt><dd>Automatic, 72 hours</dd>
      <dt>Case</dt><dd>40 mm, 9.8 mm flat</dd>
      <dt>Glass</dt><dd>Sapphire</dd>
    </dl>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** `.facts`: at most 720 pixels, centred with `margin: 0 auto`, 20 pixels of padding. `dl` is a grid with the columns `1fr 2fr` and margin 0. `dt` and `dd` have a line above `1px solid #2a2a2e`, 18 pixels of padding above and below (0 at the sides) and margin 0. `dt` has the colour `#b08d57`.', hi: '**Step 7.** `.facts`: zyada se zyada 720 pixel, `margin: 0 auto` se beech, 20 pixel padding. `dl` grid, columns `1fr 2fr`, margin 0. `dt` aur `dd` ke upar line `1px solid #2a2a2e`, padding upar-neeche 18 pixel (side 0), margin 0. `dt` rang `#b08d57`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }
    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }
    /* Step 7: write here */
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
  <section class="facts">
    <h2>Inside</h2>
    <dl>
      <dt>Movement</dt><dd>Automatic, 72 hours</dd>
      <dt>Case</dt><dd>40 mm, 9.8 mm flat</dd>
      <dt>Glass</dt><dd>Sapphire</dd>
    </dl>
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meridian 40 | Noor Watches\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }\\n    .open { text-align: center; padding: 80px 20px 0; }\\n    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }\\n    .open img { width: 100%; max-width: 900px; border-radius: 24px; }\\n    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }\\n    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }\\n    .facts { max-width: 720px; margin: 0 auto; padding: 20px; }\\n    dl { display: grid; grid-template-columns: 1fr 2fr; margin: 0; }\\n    dt, dd { border-top: 1px solid #2a2a2e; padding: 18px 0; margin: 0; }\\n    dt { color: #b08d57; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"open\\">\\n    \\u003ch1>Meridian 40\\u003c/h1>\\n    \\u003cp>Ninety days. Eleven hands. One watch.\\u003c/p>\\n    \\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Gold watch with a blue dial on a leather strap\\">\\n  \\u003c/section>\\n  \\u003cdiv class=\\"strip\\">\\n    \\u003cfigure>\\u003cfigcaption>Case of 18 carat gold\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Dial the colour of midnight\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Strap from Kanpur\\u003c/figcaption>\\u003c/figure>\\n  \\u003c/div>\\n  \\u003csection class=\\"facts\\">\\n    \\u003ch2>Inside\\u003c/h2>\\n    \\u003cdl>\\n      \\u003cdt>Movement\\u003c/dt>\\u003cdd>Automatic, 72 hours\\u003c/dd>\\n      \\u003cdt>Case\\u003c/dt>\\u003cdd>40 mm, 9.8 mm flat\\u003c/dd>\\n      \\u003cdt>Glass\\u003c/dt>\\u003cdd>Sapphire\\u003c/dd>\\n    \\u003c/dl>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }
    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }
    .facts { max-width: 720px; margin: 0 auto; padding: 20px; }
    dl { display: grid; grid-template-columns: 1fr 2fr; margin: 0; }
    dt, dd { border-top: 1px solid #2a2a2e; padding: 18px 0; margin: 0; }
    dt { color: #b08d57; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
  <section class="facts">
    <h2>Inside</h2>
    <dl>
      <dt>Movement</dt><dd>Automatic, 72 hours</dd>
      <dt>Case</dt><dd>40 mm, 9.8 mm flat</dd>
      <dt>Glass</dt><dd>Sapphire</dd>
    </dl>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** The buy bar: a `div` with the class `buy`, in it a `span` `Meridian 40, ₹1,24,000` and a `button` with the id `add` `Add to bag`.', hi: '**Step 8.** Buy bar: class `buy` wala `div`, usme `span` `Meridian 40, ₹1,24,000` aur id `add` wala `button` `Add to bag`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }
    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }
    .facts { max-width: 720px; margin: 0 auto; padding: 20px; }
    dl { display: grid; grid-template-columns: 1fr 2fr; margin: 0; }
    dt, dd { border-top: 1px solid #2a2a2e; padding: 18px 0; margin: 0; }
    dt { color: #b08d57; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
  <section class="facts">
    <h2>Inside</h2>
    <dl>
      <dt>Movement</dt><dd>Automatic, 72 hours</dd>
      <dt>Case</dt><dd>40 mm, 9.8 mm flat</dd>
      <dt>Glass</dt><dd>Sapphire</dd>
    </dl>
  </section>
  <!-- Step 8: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meridian 40 | Noor Watches\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }\\n    .open { text-align: center; padding: 80px 20px 0; }\\n    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }\\n    .open img { width: 100%; max-width: 900px; border-radius: 24px; }\\n    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }\\n    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }\\n    .facts { max-width: 720px; margin: 0 auto; padding: 20px; }\\n    dl { display: grid; grid-template-columns: 1fr 2fr; margin: 0; }\\n    dt, dd { border-top: 1px solid #2a2a2e; padding: 18px 0; margin: 0; }\\n    dt { color: #b08d57; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"open\\">\\n    \\u003ch1>Meridian 40\\u003c/h1>\\n    \\u003cp>Ninety days. Eleven hands. One watch.\\u003c/p>\\n    \\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Gold watch with a blue dial on a leather strap\\">\\n  \\u003c/section>\\n  \\u003cdiv class=\\"strip\\">\\n    \\u003cfigure>\\u003cfigcaption>Case of 18 carat gold\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Dial the colour of midnight\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Strap from Kanpur\\u003c/figcaption>\\u003c/figure>\\n  \\u003c/div>\\n  \\u003csection class=\\"facts\\">\\n    \\u003ch2>Inside\\u003c/h2>\\n    \\u003cdl>\\n      \\u003cdt>Movement\\u003c/dt>\\u003cdd>Automatic, 72 hours\\u003c/dd>\\n      \\u003cdt>Case\\u003c/dt>\\u003cdd>40 mm, 9.8 mm flat\\u003c/dd>\\n      \\u003cdt>Glass\\u003c/dt>\\u003cdd>Sapphire\\u003c/dd>\\n    \\u003c/dl>\\n  \\u003c/section>\\n  \\u003cdiv class=\\"buy\\">\\n    \\u003cspan>Meridian 40, ₹1,24,000\\u003c/span>\\n    \\u003cbutton id=\\"add\\">Add to bag\\u003c/button>\\n  \\u003c/div>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }
    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }
    .facts { max-width: 720px; margin: 0 auto; padding: 20px; }
    dl { display: grid; grid-template-columns: 1fr 2fr; margin: 0; }
    dt, dd { border-top: 1px solid #2a2a2e; padding: 18px 0; margin: 0; }
    dt { color: #b08d57; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
  <section class="facts">
    <h2>Inside</h2>
    <dl>
      <dt>Movement</dt><dd>Automatic, 72 hours</dd>
      <dt>Case</dt><dd>40 mm, 9.8 mm flat</dd>
      <dt>Glass</dt><dd>Sapphire</dd>
    </dl>
  </section>
  <div class="buy">
    <span>Meridian 40, ₹1,24,000</span>
    <button id="add">Add to bag</button>
  </div>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 9.** `.buy` sticks to the bottom: `position: sticky`, `bottom: 0`, flex with its parts at the edges and at the same height, 16 and 20 pixels of padding, background `rgb(20 20 22 / 75%)`, `backdrop-filter: blur(16px)`. Its `button`: 14 and 26 pixels of padding, no border, corners 999 pixels, background `#e9e6df`, text `#0a0a0b`.', hi: '**Step 9.** `.buy` neeche chipke: `position: sticky`, `bottom: 0`, flex, hisse kinaaron par ek height, padding 16 aur 20 pixel, background `rgb(20 20 22 / 75%)`, `backdrop-filter: blur(16px)`. Uska `button`: padding 14 aur 26 pixel, border `0`, kone 999 pixel, background `#e9e6df`, text `#0a0a0b`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }
    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }
    .facts { max-width: 720px; margin: 0 auto; padding: 20px; }
    dl { display: grid; grid-template-columns: 1fr 2fr; margin: 0; }
    dt, dd { border-top: 1px solid #2a2a2e; padding: 18px 0; margin: 0; }
    dt { color: #b08d57; }
    /* Step 9: write here */
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
  <section class="facts">
    <h2>Inside</h2>
    <dl>
      <dt>Movement</dt><dd>Automatic, 72 hours</dd>
      <dt>Case</dt><dd>40 mm, 9.8 mm flat</dd>
      <dt>Glass</dt><dd>Sapphire</dd>
    </dl>
  </section>
  <div class="buy">
    <span>Meridian 40, ₹1,24,000</span>
    <button id="add">Add to bag</button>
  </div>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Meridian 40 | Noor Watches\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }\\n    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }\\n    .open { text-align: center; padding: 80px 20px 0; }\\n    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }\\n    .open img { width: 100%; max-width: 900px; border-radius: 24px; }\\n    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }\\n    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }\\n    .facts { max-width: 720px; margin: 0 auto; padding: 20px; }\\n    dl { display: grid; grid-template-columns: 1fr 2fr; margin: 0; }\\n    dt, dd { border-top: 1px solid #2a2a2e; padding: 18px 0; margin: 0; }\\n    dt { color: #b08d57; }\\n    .buy { position: sticky; bottom: 0; display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; background: rgb(20 20 22 / 75%); backdrop-filter: blur(16px); }\\n    .buy button { padding: 14px 26px; border: 0; border-radius: 999px; background: #e9e6df; color: #0a0a0b; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"open\\">\\n    \\u003ch1>Meridian 40\\u003c/h1>\\n    \\u003cp>Ninety days. Eleven hands. One watch.\\u003c/p>\\n    \\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Gold watch with a blue dial on a leather strap\\">\\n  \\u003c/section>\\n  \\u003cdiv class=\\"strip\\">\\n    \\u003cfigure>\\u003cfigcaption>Case of 18 carat gold\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Dial the colour of midnight\\u003c/figcaption>\\u003c/figure>\\n    \\u003cfigure>\\u003cfigcaption>Strap from Kanpur\\u003c/figcaption>\\u003c/figure>\\n  \\u003c/div>\\n  \\u003csection class=\\"facts\\">\\n    \\u003ch2>Inside\\u003c/h2>\\n    \\u003cdl>\\n      \\u003cdt>Movement\\u003c/dt>\\u003cdd>Automatic, 72 hours\\u003c/dd>\\n      \\u003cdt>Case\\u003c/dt>\\u003cdd>40 mm, 9.8 mm flat\\u003c/dd>\\n      \\u003cdt>Glass\\u003c/dt>\\u003cdd>Sapphire\\u003c/dd>\\n    \\u003c/dl>\\n  \\u003c/section>\\n  \\u003cdiv class=\\"buy\\">\\n    \\u003cspan>Meridian 40, ₹1,24,000\\u003c/span>\\n    \\u003cbutton id=\\"add\\">Add to bag\\u003c/button>\\n  \\u003c/div>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }
    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }
    .facts { max-width: 720px; margin: 0 auto; padding: 20px; }
    dl { display: grid; grid-template-columns: 1fr 2fr; margin: 0; }
    dt, dd { border-top: 1px solid #2a2a2e; padding: 18px 0; margin: 0; }
    dt { color: #b08d57; }
    .buy { position: sticky; bottom: 0; display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; background: rgb(20 20 22 / 75%); backdrop-filter: blur(16px); }
    .buy button { padding: 14px 26px; border: 0; border-radius: 999px; background: #e9e6df; color: #0a0a0b; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
  <section class="facts">
    <h2>Inside</h2>
    <dl>
      <dt>Movement</dt><dd>Automatic, 72 hours</dd>
      <dt>Case</dt><dd>40 mm, 9.8 mm flat</dd>
      <dt>Glass</dt><dd>Sapphire</dd>
    </dl>
  </section>
  <div class="buy">
    <span>Meridian 40, ₹1,24,000</span>
    <button id="add">Add to bag</button>
  </div>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 10.** The last step: a script. A click on `add` changes its text to `In your bag`.', hi: '**Step 10.** Aakhri step: script. `add` par click se uska text `In your bag` ho.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }
    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }
    .facts { max-width: 720px; margin: 0 auto; padding: 20px; }
    dl { display: grid; grid-template-columns: 1fr 2fr; margin: 0; }
    dt, dd { border-top: 1px solid #2a2a2e; padding: 18px 0; margin: 0; }
    dt { color: #b08d57; }
    .buy { position: sticky; bottom: 0; display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; background: rgb(20 20 22 / 75%); backdrop-filter: blur(16px); }
    .buy button { padding: 14px 26px; border: 0; border-radius: 999px; background: #e9e6df; color: #0a0a0b; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
  <section class="facts">
    <h2>Inside</h2>
    <dl>
      <dt>Movement</dt><dd>Automatic, 72 hours</dd>
      <dt>Case</dt><dd>40 mm, 9.8 mm flat</dd>
      <dt>Glass</dt><dd>Sapphire</dd>
    </dl>
  </section>
  <div class="buy">
    <span>Meridian 40, ₹1,24,000</span>
    <button id="add">Add to bag</button>
  </div>
  <!-- Step 10: write here -->
</body>
</html>`, test: `return ck([".buy button#add",["js:$('#add').textContent.trim() === 'Add to bag'","Before the click it says Add to bag.","Click se pehle Add to bag ho."],["js:($('#add').click(), $('#add').textContent.trim() === 'In your bag')","After the click it should say In your bag.","Click ke baad In your bag ho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meridian 40 | Noor Watches</title>
  <style>
    body { margin: 0; background: #0a0a0b; color: #e9e6df; font-family: system-ui, sans-serif; }
    h1, h2 { font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; }
    .open { text-align: center; padding: 80px 20px 0; }
    .open h1 { font-size: clamp(48px, 13vw, 120px); margin: 0; }
    .open img { width: 100%; max-width: 900px; border-radius: 24px; }
    .strip { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 60px 20px; }
    .strip figure { flex: 0 0 78%; height: 300px; margin: 0; border-radius: 24px; scroll-snap-align: center; background: linear-gradient(160deg, #26262a, #121214); display: grid; place-items: center; }
    .facts { max-width: 720px; margin: 0 auto; padding: 20px; }
    dl { display: grid; grid-template-columns: 1fr 2fr; margin: 0; }
    dt, dd { border-top: 1px solid #2a2a2e; padding: 18px 0; margin: 0; }
    dt { color: #b08d57; }
    .buy { position: sticky; bottom: 0; display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; background: rgb(20 20 22 / 75%); backdrop-filter: blur(16px); }
    .buy button { padding: 14px 26px; border: 0; border-radius: 999px; background: #e9e6df; color: #0a0a0b; }
  </style>
</head>
<body>
  <section class="open">
    <h1>Meridian 40</h1>
    <p>Ninety days. Eleven hands. One watch.</p>
    <img src="photos/watch.jpg" alt="Gold watch with a blue dial on a leather strap">
  </section>
  <div class="strip">
    <figure><figcaption>Case of 18 carat gold</figcaption></figure>
    <figure><figcaption>Dial the colour of midnight</figcaption></figure>
    <figure><figcaption>Strap from Kanpur</figcaption></figure>
  </div>
  <section class="facts">
    <h2>Inside</h2>
    <dl>
      <dt>Movement</dt><dd>Automatic, 72 hours</dd>
      <dt>Case</dt><dd>40 mm, 9.8 mm flat</dd>
      <dt>Glass</dt><dd>Sapphire</dd>
    </dl>
  </section>
  <div class="buy">
    <span>Meridian 40, ₹1,24,000</span>
    <button id="add">Add to bag</button>
  </div>
  <script>
    add.onclick = () => { add.textContent = 'In your bag'; };
  </script>
</body>
</html>` } },
    { exercise: { task: { en: 'Your own dark product page, for any product: dark `body`, an `h1` with `clamp(`, a photo from `photos/` (`ring.jpg`, `perfume.jpg`, `cup.jpg` …), a `dl` with at least three facts, and a sticky bar with a price and a button.', hi: 'Kisi bhi product ka apna dark page: dark `body`, `clamp(` wala `h1`, `photos/` se photo (`ring.jpg`, `perfume.jpg`, `cup.jpg` …), kam se kam teen facts ka `dl`, daam aur button wali sticky bar.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["h1*1","img[src^=\\"photos/\\"][alt]","dl dt*3+","dl dd*3+","button",["src:/clamp\\\\(/","Use clamp( for the heading.","Heading ke liye clamp( use karo."],["src:/position\\\\s*:\\\\s*sticky/","The bar needs position: sticky.","Bar ko position: sticky chahiye."],["js:(() => { const m = getComputedStyle(document.body).backgroundColor.match(/[\\\\d.]+/g).map(Number); return (m[0] + m[1] + m[2]) / 3 \\u003c 70 && (m[3] === undefined || m[3] > 0.5); })()","The background of body should be dark.","body ka background dark ho."],["js:/₹|\\\\$|€|\\\\d{3}/.test($('body').textContent)","Show a price.","Daam dikhao."]]);`, solution: `<style>
  body { margin: 0; background: #1a0710; color: #f6e9ee; font-family: Georgia, serif; }
  h1 { font-size: clamp(40px, 12vw, 100px); font-weight: 400; text-align: center; }
  img { width: 100%; }
  dl { padding: 20px; }
  .bar { position: sticky; bottom: 0; display: flex; justify-content: space-between; padding: 16px; background: #300d1c; }
</style>
<h1>Meera ring</h1>
<img src="photos/ring.jpg" alt="Gold ring with a diamond">
<dl>
  <dt>Gold</dt><dd>18 carat</dd>
  <dt>Stone</dt><dd>1.2 carat</dd>
  <dt>Made in</dt><dd>Surat</dd>
</dl>
<div class="bar"><span>₹2,40,000</span><button>Ask for a viewing</button></div>` } },
  ],
};
