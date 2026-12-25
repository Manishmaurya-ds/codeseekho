export default {
  id: 'web-coffee',
  title: { en: 'Premium site: a coffee roaster, moved by scrolling', hi: 'Premium site: coffee roaster, scroll se chalta hua' },
  blocks: [
    { en: 'This page uses the newest trick of the web: **animations driven by scrolling**, without one line of JavaScript. `animation-timeline: view()` means: do not run by the clock, run by the place of the element on the screen. Browsers that do not know it simply show the finished page, so nothing breaks.', hi: 'Is page mein web ka sabse naya trick hai: **scroll se chalne wale animations**, bina ek line JavaScript ke. `animation-timeline: view()` matlab: ghadi se nahi, screen par element ki jagah se chalo. Jo browser nahi jaante woh bas taiyaar page dikhate hain, kuch tootta nahi.' },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** The hero: a `header` with the class `beans` and the `h1` `Slow fire, loud flavour`.', hi: '**Step 1.** Hero: class `beans` wala `header` aur `h1` `Slow fire, loud flavour`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
  </style>
</head>
<body>
  <!-- Step 1: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Kaapi Lab | Roasted in Chikmagalur\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"beans\\">\\n    \\u003ch1>Slow fire, loud flavour\\u003c/h1>\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** `.beans`: `100vh` high, a grid whose content stands in the middle (`place-items: center`), centred text, background: the shade `linear-gradient(rgb(27 18 12 / 30%), #1b120c)` over `photos/beans.jpg`, centred, `cover`, and `background-attachment: fixed`. `h1`: size `clamp(48px, 13vw, 160px)`, line height 0.95, margin 20 pixels, weight 400.', hi: '**Step 2.** `.beans`: `100vh` lamba, grid, content beech mein (`place-items: center`), text beech, background: chhaya `linear-gradient(rgb(27 18 12 / 30%), #1b120c)`, neeche `photos/beans.jpg`, beech, `cover`, aur `background-attachment: fixed`. `h1`: size `clamp(48px, 13vw, 160px)`, line height 0.95, margin 20 pixel, weight 400.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    /* Step 2: write here */
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Kaapi Lab | Roasted in Chikmagalur\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }\\n    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }\\n    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"beans\\">\\n    \\u003ch1>Slow fire, loud flavour\\u003c/h1>\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** An endless ribbon: a `div` with the class `ribbon`, `aria-hidden="true"`, with two equal `span`: `Washed. Sun dried. Drum roasted. Rested nine days. `', hi: '**Step 3.** Kabhi na rukne wala ribbon: class `ribbon` wala `div`, `aria-hidden="true"`, do ek jaise `span`: `Washed. Sun dried. Drum roasted. Rested nine days. `' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <!-- Step 3: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Kaapi Lab | Roasted in Chikmagalur\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }\\n    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }\\n    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"beans\\">\\n    \\u003ch1>Slow fire, loud flavour\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"ribbon\\" aria-hidden=\\"true\\">\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003c/div>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** `.ribbon` hides what sticks out, does not break lines (`white-space: nowrap`), has 18 pixels of padding above and below and none at the sides, background `#c8742c`, text `#1b120c`, size 28 pixels. Its `span` is `inline-block`, has 40 pixels of padding on the right and the animation `run` (18 seconds, `linear`, `infinite`) to `transform: translateX(-100%)`.', hi: '**Step 4.** `.ribbon` bahar ka hissa chhupaye, line na toote (`white-space: nowrap`), upar-neeche 18 pixel padding, side 0, background `#c8742c`, text `#1b120c`, size 28 pixel. Uska `span` `inline-block`, right padding 40 pixel, animation `run` (18 second, `linear`, `infinite`), `transform: translateX(-100%)` tak.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    /* Step 4: write here */
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Kaapi Lab | Roasted in Chikmagalur\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }\\n    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }\\n    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }\\n    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }\\n    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }\\n    @keyframes run { to { transform: translateX(-100%); } }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"beans\\">\\n    \\u003ch1>Slow fire, loud flavour\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"ribbon\\" aria-hidden=\\"true\\">\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003c/div>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }
    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }
    @keyframes run { to { transform: translateX(-100%); } }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** The way of the bean: a `main` with three `figure`: `photos/sacks.jpg` (`Sacks of green coffee`) with the caption `From nine farms above 1,200 metres`, `photos/coffee.jpg` (`Eight cups with different roasts`) with `Tasted blind, eight cups a day`, `photos/croissant.jpg` (`A croissant in a hand`) with `Served with something warm`.', hi: '**Step 5.** Bean ka safar: `main` mein teen `figure`: `photos/sacks.jpg` (`Sacks of green coffee`), caption `From nine farms above 1,200 metres`; `photos/coffee.jpg` (`Eight cups with different roasts`), `Tasted blind, eight cups a day`; `photos/croissant.jpg` (`A croissant in a hand`), `Served with something warm`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }
    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }
    @keyframes run { to { transform: translateX(-100%); } }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
  <!-- Step 5: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Kaapi Lab | Roasted in Chikmagalur\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }\\n    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }\\n    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }\\n    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }\\n    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }\\n    @keyframes run { to { transform: translateX(-100%); } }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"beans\\">\\n    \\u003ch1>Slow fire, loud flavour\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"ribbon\\" aria-hidden=\\"true\\">\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003c/div>\\n  \\u003cmain>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/sacks.jpg\\" alt=\\"Sacks of green coffee\\">\\n      \\u003cfigcaption>From nine farms above 1,200 metres\\u003c/figcaption>\\n    \\u003c/figure>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/coffee.jpg\\" alt=\\"Eight cups with different roasts\\">\\n      \\u003cfigcaption>Tasted blind, eight cups a day\\u003c/figcaption>\\n    \\u003c/figure>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/croissant.jpg\\" alt=\\"A croissant in a hand\\">\\n      \\u003cfigcaption>Served with something warm\\u003c/figcaption>\\n    \\u003c/figure>\\n  \\u003c/main>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }
    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }
    @keyframes run { to { transform: translateX(-100%); } }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
  <main>
    <figure>
      <img src="photos/sacks.jpg" alt="Sacks of green coffee">
      <figcaption>From nine farms above 1,200 metres</figcaption>
    </figure>
    <figure>
      <img src="photos/coffee.jpg" alt="Eight cups with different roasts">
      <figcaption>Tasted blind, eight cups a day</figcaption>
    </figure>
    <figure>
      <img src="photos/croissant.jpg" alt="A croissant in a hand">
      <figcaption>Served with something warm</figcaption>
    </figure>
  </main>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** `main`: at most 900 pixels wide, `margin: auto`, padding 100 and 24 pixels, a grid with a gap of 120 pixels. `figure`: no margin. `figure img`: a block, 100% wide, corners 20 pixels. `figcaption`: size `clamp(24px, 5vw, 44px)`, line height 1.2, 20 pixels of margin above.', hi: '**Step 6.** `main`: zyada se zyada 900 pixel, `margin: auto`, padding 100 aur 24 pixel, grid, gap 120 pixel. `figure`: margin 0. `figure img`: block, 100% chaudi, kone 20 pixel. `figcaption`: size `clamp(24px, 5vw, 44px)`, line height 1.2, upar 20 pixel margin.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }
    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }
    @keyframes run { to { transform: translateX(-100%); } }
    /* Step 6: write here */
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
  <main>
    <figure>
      <img src="photos/sacks.jpg" alt="Sacks of green coffee">
      <figcaption>From nine farms above 1,200 metres</figcaption>
    </figure>
    <figure>
      <img src="photos/coffee.jpg" alt="Eight cups with different roasts">
      <figcaption>Tasted blind, eight cups a day</figcaption>
    </figure>
    <figure>
      <img src="photos/croissant.jpg" alt="A croissant in a hand">
      <figcaption>Served with something warm</figcaption>
    </figure>
  </main>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Kaapi Lab | Roasted in Chikmagalur\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }\\n    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }\\n    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }\\n    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }\\n    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }\\n    @keyframes run { to { transform: translateX(-100%); } }\\n    main { max-width: 900px; margin: auto; padding: 100px 24px; display: grid; gap: 120px; }\\n    figure { margin: 0; }\\n    figure img { display: block; width: 100%; border-radius: 20px; }\\n    figcaption { font-size: clamp(24px, 5vw, 44px); line-height: 1.2; margin-top: 20px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"beans\\">\\n    \\u003ch1>Slow fire, loud flavour\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"ribbon\\" aria-hidden=\\"true\\">\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003c/div>\\n  \\u003cmain>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/sacks.jpg\\" alt=\\"Sacks of green coffee\\">\\n      \\u003cfigcaption>From nine farms above 1,200 metres\\u003c/figcaption>\\n    \\u003c/figure>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/coffee.jpg\\" alt=\\"Eight cups with different roasts\\">\\n      \\u003cfigcaption>Tasted blind, eight cups a day\\u003c/figcaption>\\n    \\u003c/figure>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/croissant.jpg\\" alt=\\"A croissant in a hand\\">\\n      \\u003cfigcaption>Served with something warm\\u003c/figcaption>\\n    \\u003c/figure>\\n  \\u003c/main>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }
    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }
    @keyframes run { to { transform: translateX(-100%); } }
    main { max-width: 900px; margin: auto; padding: 100px 24px; display: grid; gap: 120px; }
    figure { margin: 0; }
    figure img { display: block; width: 100%; border-radius: 20px; }
    figcaption { font-size: clamp(24px, 5vw, 44px); line-height: 1.2; margin-top: 20px; }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
  <main>
    <figure>
      <img src="photos/sacks.jpg" alt="Sacks of green coffee">
      <figcaption>From nine farms above 1,200 metres</figcaption>
    </figure>
    <figure>
      <img src="photos/coffee.jpg" alt="Eight cups with different roasts">
      <figcaption>Tasted blind, eight cups a day</figcaption>
    </figure>
    <figure>
      <img src="photos/croissant.jpg" alt="A croissant in a hand">
      <figcaption>Served with something warm</figcaption>
    </figure>
  </main>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** The new trick: `@keyframes rise` from `opacity: 0; transform: translateY(80px) scale(0.92)` to `opacity: 1; transform: none`. Inside `@supports (animation-timeline: view())` every `figure` gets `animation: rise linear both`, `animation-timeline: view()` and `animation-range: entry 0% cover 35%`.', hi: '**Step 7.** Naya trick: `@keyframes rise`, `opacity: 0; transform: translateY(80px) scale(0.92)` se `opacity: 1; transform: none`. `@supports (animation-timeline: view())` ke andar har `figure` ko `animation: rise linear both`, `animation-timeline: view()` aur `animation-range: entry 0% cover 35%`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }
    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }
    @keyframes run { to { transform: translateX(-100%); } }
    main { max-width: 900px; margin: auto; padding: 100px 24px; display: grid; gap: 120px; }
    figure { margin: 0; }
    figure img { display: block; width: 100%; border-radius: 20px; }
    figcaption { font-size: clamp(24px, 5vw, 44px); line-height: 1.2; margin-top: 20px; }
    /* Step 7: write here */
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
  <main>
    <figure>
      <img src="photos/sacks.jpg" alt="Sacks of green coffee">
      <figcaption>From nine farms above 1,200 metres</figcaption>
    </figure>
    <figure>
      <img src="photos/coffee.jpg" alt="Eight cups with different roasts">
      <figcaption>Tasted blind, eight cups a day</figcaption>
    </figure>
    <figure>
      <img src="photos/croissant.jpg" alt="A croissant in a hand">
      <figcaption>Served with something warm</figcaption>
    </figure>
  </main>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Kaapi Lab | Roasted in Chikmagalur\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }\\n    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }\\n    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }\\n    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }\\n    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }\\n    @keyframes run { to { transform: translateX(-100%); } }\\n    main { max-width: 900px; margin: auto; padding: 100px 24px; display: grid; gap: 120px; }\\n    figure { margin: 0; }\\n    figure img { display: block; width: 100%; border-radius: 20px; }\\n    figcaption { font-size: clamp(24px, 5vw, 44px); line-height: 1.2; margin-top: 20px; }\\n    @keyframes rise { from { opacity: 0; transform: translateY(80px) scale(0.92); } to { opacity: 1; transform: none; } }\\n    @supports (animation-timeline: view()) { figure { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% cover 35%; } }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"beans\\">\\n    \\u003ch1>Slow fire, loud flavour\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"ribbon\\" aria-hidden=\\"true\\">\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003c/div>\\n  \\u003cmain>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/sacks.jpg\\" alt=\\"Sacks of green coffee\\">\\n      \\u003cfigcaption>From nine farms above 1,200 metres\\u003c/figcaption>\\n    \\u003c/figure>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/coffee.jpg\\" alt=\\"Eight cups with different roasts\\">\\n      \\u003cfigcaption>Tasted blind, eight cups a day\\u003c/figcaption>\\n    \\u003c/figure>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/croissant.jpg\\" alt=\\"A croissant in a hand\\">\\n      \\u003cfigcaption>Served with something warm\\u003c/figcaption>\\n    \\u003c/figure>\\n  \\u003c/main>\\n\\u003c/body>\\n\\u003c/html>") && ck([["src:/@keyframes\\\\s+rise/","Write the @keyframes rise.","@keyframes rise likho."],["src:/animation-timeline:\\\\s*view\\\\(\\\\)\\\\s*[;}]/","Take animation-timeline: view()","animation-timeline: view() lagao"],["src:/@supports\\\\s*\\\\(\\\\s*animation-timeline:\\\\s*view\\\\(\\\\)\\\\s*\\\\)/","Put it into @supports (animation-timeline: view())","Ise @supports (animation-timeline: view()) mein rakho"]]);', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }
    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }
    @keyframes run { to { transform: translateX(-100%); } }
    main { max-width: 900px; margin: auto; padding: 100px 24px; display: grid; gap: 120px; }
    figure { margin: 0; }
    figure img { display: block; width: 100%; border-radius: 20px; }
    figcaption { font-size: clamp(24px, 5vw, 44px); line-height: 1.2; margin-top: 20px; }
    @keyframes rise { from { opacity: 0; transform: translateY(80px) scale(0.92); } to { opacity: 1; transform: none; } }
    @supports (animation-timeline: view()) { figure { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% cover 35%; } }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
  <main>
    <figure>
      <img src="photos/sacks.jpg" alt="Sacks of green coffee">
      <figcaption>From nine farms above 1,200 metres</figcaption>
    </figure>
    <figure>
      <img src="photos/coffee.jpg" alt="Eight cups with different roasts">
      <figcaption>Tasted blind, eight cups a day</figcaption>
    </figure>
    <figure>
      <img src="photos/croissant.jpg" alt="A croissant in a hand">
      <figcaption>Served with something warm</figcaption>
    </figure>
  </main>
</body>
</html>`, hint: { en: '`animation-timeline` must stand after `animation`, because `animation` sets it back.', hi: '`animation-timeline` `animation` ke baad aana chahiye, kyunki `animation` use wapas reset karta hai.' } } },
    { exercise: { task: { en: '**Step 8.** The end: a `footer` with the paragraph `Open daily, 7 to 7` and the link `Order beans` to `mailto:beans@example.com`.', hi: '**Step 8.** Ant: `footer` mein paragraph `Open daily, 7 to 7` aur `mailto:beans@example.com` ka link `Order beans`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }
    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }
    @keyframes run { to { transform: translateX(-100%); } }
    main { max-width: 900px; margin: auto; padding: 100px 24px; display: grid; gap: 120px; }
    figure { margin: 0; }
    figure img { display: block; width: 100%; border-radius: 20px; }
    figcaption { font-size: clamp(24px, 5vw, 44px); line-height: 1.2; margin-top: 20px; }
    @keyframes rise { from { opacity: 0; transform: translateY(80px) scale(0.92); } to { opacity: 1; transform: none; } }
    @supports (animation-timeline: view()) { figure { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% cover 35%; } }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
  <main>
    <figure>
      <img src="photos/sacks.jpg" alt="Sacks of green coffee">
      <figcaption>From nine farms above 1,200 metres</figcaption>
    </figure>
    <figure>
      <img src="photos/coffee.jpg" alt="Eight cups with different roasts">
      <figcaption>Tasted blind, eight cups a day</figcaption>
    </figure>
    <figure>
      <img src="photos/croissant.jpg" alt="A croissant in a hand">
      <figcaption>Served with something warm</figcaption>
    </figure>
  </main>
  <!-- Step 8: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Kaapi Lab | Roasted in Chikmagalur\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }\\n    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }\\n    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }\\n    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }\\n    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }\\n    @keyframes run { to { transform: translateX(-100%); } }\\n    main { max-width: 900px; margin: auto; padding: 100px 24px; display: grid; gap: 120px; }\\n    figure { margin: 0; }\\n    figure img { display: block; width: 100%; border-radius: 20px; }\\n    figcaption { font-size: clamp(24px, 5vw, 44px); line-height: 1.2; margin-top: 20px; }\\n    @keyframes rise { from { opacity: 0; transform: translateY(80px) scale(0.92); } to { opacity: 1; transform: none; } }\\n    @supports (animation-timeline: view()) { figure { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% cover 35%; } }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"beans\\">\\n    \\u003ch1>Slow fire, loud flavour\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"ribbon\\" aria-hidden=\\"true\\">\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003c/div>\\n  \\u003cmain>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/sacks.jpg\\" alt=\\"Sacks of green coffee\\">\\n      \\u003cfigcaption>From nine farms above 1,200 metres\\u003c/figcaption>\\n    \\u003c/figure>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/coffee.jpg\\" alt=\\"Eight cups with different roasts\\">\\n      \\u003cfigcaption>Tasted blind, eight cups a day\\u003c/figcaption>\\n    \\u003c/figure>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/croissant.jpg\\" alt=\\"A croissant in a hand\\">\\n      \\u003cfigcaption>Served with something warm\\u003c/figcaption>\\n    \\u003c/figure>\\n  \\u003c/main>\\n  \\u003cfooter>\\n    \\u003cp>Open daily, 7 to 7\\u003c/p>\\n    \\u003ca href=\\"mailto:beans@example.com\\">Order beans\\u003c/a>\\n  \\u003c/footer>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }
    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }
    @keyframes run { to { transform: translateX(-100%); } }
    main { max-width: 900px; margin: auto; padding: 100px 24px; display: grid; gap: 120px; }
    figure { margin: 0; }
    figure img { display: block; width: 100%; border-radius: 20px; }
    figcaption { font-size: clamp(24px, 5vw, 44px); line-height: 1.2; margin-top: 20px; }
    @keyframes rise { from { opacity: 0; transform: translateY(80px) scale(0.92); } to { opacity: 1; transform: none; } }
    @supports (animation-timeline: view()) { figure { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% cover 35%; } }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
  <main>
    <figure>
      <img src="photos/sacks.jpg" alt="Sacks of green coffee">
      <figcaption>From nine farms above 1,200 metres</figcaption>
    </figure>
    <figure>
      <img src="photos/coffee.jpg" alt="Eight cups with different roasts">
      <figcaption>Tasted blind, eight cups a day</figcaption>
    </figure>
    <figure>
      <img src="photos/croissant.jpg" alt="A croissant in a hand">
      <figcaption>Served with something warm</figcaption>
    </figure>
  </main>
  <footer>
    <p>Open daily, 7 to 7</p>
    <a href="mailto:beans@example.com">Order beans</a>
  </footer>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 9.** `footer`: centred text, 80 pixels of padding, background `#c8742c`, text `#1b120c`. `footer a` inherits the colour and has 24 pixels.', hi: '**Step 9.** `footer`: text beech, padding 80 pixel, background `#c8742c`, text `#1b120c`. `footer a` rang inherit kare, 24 pixel.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }
    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }
    @keyframes run { to { transform: translateX(-100%); } }
    main { max-width: 900px; margin: auto; padding: 100px 24px; display: grid; gap: 120px; }
    figure { margin: 0; }
    figure img { display: block; width: 100%; border-radius: 20px; }
    figcaption { font-size: clamp(24px, 5vw, 44px); line-height: 1.2; margin-top: 20px; }
    @keyframes rise { from { opacity: 0; transform: translateY(80px) scale(0.92); } to { opacity: 1; transform: none; } }
    @supports (animation-timeline: view()) { figure { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% cover 35%; } }
    /* Step 9: write here */
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
  <main>
    <figure>
      <img src="photos/sacks.jpg" alt="Sacks of green coffee">
      <figcaption>From nine farms above 1,200 metres</figcaption>
    </figure>
    <figure>
      <img src="photos/coffee.jpg" alt="Eight cups with different roasts">
      <figcaption>Tasted blind, eight cups a day</figcaption>
    </figure>
    <figure>
      <img src="photos/croissant.jpg" alt="A croissant in a hand">
      <figcaption>Served with something warm</figcaption>
    </figure>
  </main>
  <footer>
    <p>Open daily, 7 to 7</p>
    <a href="mailto:beans@example.com">Order beans</a>
  </footer>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Kaapi Lab | Roasted in Chikmagalur\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }\\n    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }\\n    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }\\n    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }\\n    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }\\n    @keyframes run { to { transform: translateX(-100%); } }\\n    main { max-width: 900px; margin: auto; padding: 100px 24px; display: grid; gap: 120px; }\\n    figure { margin: 0; }\\n    figure img { display: block; width: 100%; border-radius: 20px; }\\n    figcaption { font-size: clamp(24px, 5vw, 44px); line-height: 1.2; margin-top: 20px; }\\n    @keyframes rise { from { opacity: 0; transform: translateY(80px) scale(0.92); } to { opacity: 1; transform: none; } }\\n    @supports (animation-timeline: view()) { figure { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% cover 35%; } }\\n    footer { text-align: center; padding: 80px; background: #c8742c; color: #1b120c; }\\n    footer a { color: inherit; font-size: 24px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"beans\\">\\n    \\u003ch1>Slow fire, loud flavour\\u003c/h1>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"ribbon\\" aria-hidden=\\"true\\">\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003cspan>Washed. Sun dried. Drum roasted. Rested nine days. \\u003c/span>\\u003c/div>\\n  \\u003cmain>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/sacks.jpg\\" alt=\\"Sacks of green coffee\\">\\n      \\u003cfigcaption>From nine farms above 1,200 metres\\u003c/figcaption>\\n    \\u003c/figure>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/coffee.jpg\\" alt=\\"Eight cups with different roasts\\">\\n      \\u003cfigcaption>Tasted blind, eight cups a day\\u003c/figcaption>\\n    \\u003c/figure>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/croissant.jpg\\" alt=\\"A croissant in a hand\\">\\n      \\u003cfigcaption>Served with something warm\\u003c/figcaption>\\n    \\u003c/figure>\\n  \\u003c/main>\\n  \\u003cfooter>\\n    \\u003cp>Open daily, 7 to 7\\u003c/p>\\n    \\u003ca href=\\"mailto:beans@example.com\\">Order beans\\u003c/a>\\n  \\u003c/footer>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Kaapi Lab | Roasted in Chikmagalur</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #1b120c; color: #f3e6d3; font: 18px/1.6 Georgia, serif; }
    .beans { height: 100vh; display: grid; place-items: center; text-align: center; background: linear-gradient(rgb(27 18 12 / 30%), #1b120c), url(photos/beans.jpg) center / cover; background-attachment: fixed; }
    h1 { font-size: clamp(48px, 13vw, 160px); line-height: 0.95; margin: 20px; font-weight: 400; }
    .ribbon { overflow: hidden; white-space: nowrap; padding: 18px 0; background: #c8742c; color: #1b120c; font-size: 28px; }
    .ribbon span { display: inline-block; padding-right: 40px; animation: run 18s linear infinite; }
    @keyframes run { to { transform: translateX(-100%); } }
    main { max-width: 900px; margin: auto; padding: 100px 24px; display: grid; gap: 120px; }
    figure { margin: 0; }
    figure img { display: block; width: 100%; border-radius: 20px; }
    figcaption { font-size: clamp(24px, 5vw, 44px); line-height: 1.2; margin-top: 20px; }
    @keyframes rise { from { opacity: 0; transform: translateY(80px) scale(0.92); } to { opacity: 1; transform: none; } }
    @supports (animation-timeline: view()) { figure { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% cover 35%; } }
    footer { text-align: center; padding: 80px; background: #c8742c; color: #1b120c; }
    footer a { color: inherit; font-size: 24px; }
  </style>
</head>
<body>
  <header class="beans">
    <h1>Slow fire, loud flavour</h1>
  </header>
  <div class="ribbon" aria-hidden="true"><span>Washed. Sun dried. Drum roasted. Rested nine days. </span><span>Washed. Sun dried. Drum roasted. Rested nine days. </span></div>
  <main>
    <figure>
      <img src="photos/sacks.jpg" alt="Sacks of green coffee">
      <figcaption>From nine farms above 1,200 metres</figcaption>
    </figure>
    <figure>
      <img src="photos/coffee.jpg" alt="Eight cups with different roasts">
      <figcaption>Tasted blind, eight cups a day</figcaption>
    </figure>
    <figure>
      <img src="photos/croissant.jpg" alt="A croissant in a hand">
      <figcaption>Served with something warm</figcaption>
    </figure>
  </main>
  <footer>
    <p>Open daily, 7 to 7</p>
    <a href="mailto:beans@example.com">Order beans</a>
  </footer>
</body>
</html>` } },
  ],
};
