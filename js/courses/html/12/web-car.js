export default {
  id: 'web-car',
  title: { en: 'Premium site: an electric car', hi: 'Premium site: electric car' },
  blocks: [
    { en: 'Car makers show one big picture per screen, and the page snaps from scene to scene. This one has a hero, a panel with counting numbers and a small configurator that adds up the price.', hi: 'Car companies har screen par ek badi picture dikhati hain, aur page scene se scene par chipakta hai. Isme hero hai, ginte hue numbers, aur chhota configurator jo daam jodta hai.' },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** The scenes: `html` has `scroll-snap-type: y proximity`. `body` has no margin, the background `#08080a`, the text `white`, the font `system-ui, sans-serif`. Every `section` is at least `100vh` high, has `scroll-snap-align: start`, 32 pixels of padding, and is a grid with `align-content: center` and a gap of 20 pixels.', hi: '**Step 1.** Scenes: `html` par `scroll-snap-type: y proximity`. `body` margin 0, background `#08080a`, text `white`, font `system-ui, sans-serif`. Har `section` kam se kam `100vh`, `scroll-snap-align: start`, padding 32 pixel, grid, `align-content: center`, gap 20 pixel.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    /* Step 1: write here */
  </style>
</head>
<body>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Vayu GT | Electric\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    html { scroll-snap-type: y proximity; }\\n    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }\\n    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cscript>\\n    const money = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
  </style>
</head>
<body>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** Scene 1: a `section` with the class `hero`, the `h1` `Vayu GT` and the paragraph `The wind has a new shape.`', hi: '**Step 2.** Scene 1: class `hero` wala `section`, `h1` `Vayu GT`, paragraph `The wind has a new shape.`' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
  </style>
</head>
<body>
  <!-- Step 2: write here -->
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Vayu GT | Electric\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    html { scroll-snap-type: y proximity; }\\n    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }\\n    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"hero\\">\\n    \\u003ch1>Vayu GT\\u003c/h1>\\n    \\u003cp>The wind has a new shape.\\u003c/p>\\n  \\u003c/section>\\n  \\u003cscript>\\n    const money = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** `.hero` has `align-content: start`, centred text and the photo `photos/car.jpg` (centred, `cover`). `h1`: size `clamp(56px, 16vw, 180px)`, weight 800, letter spacing `-0.05em`, line height 0.9, margin `8vh 0 0`, padding at the bottom `0.15em` (room for the leg of the y). The letters are filled with a gradient: background `linear-gradient(#ffffff, #6a6a75)`, `background-clip: text`, colour `transparent`.', hi: '**Step 3.** `.hero` `align-content: start`, text beech, photo `photos/car.jpg` (beech, `cover`). `h1`: size `clamp(56px, 16vw, 180px)`, weight 800, letter spacing `-0.05em`, line height 0.9, margin `8vh 0 0`, neeche padding `0.15em` (y ki poonchh ke liye jagah). Akshar gradient se bhare: background `linear-gradient(#ffffff, #6a6a75)`, `background-clip: text`, rang `transparent`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    /* Step 3: write here */
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Vayu GT | Electric\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    html { scroll-snap-type: y proximity; }\\n    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }\\n    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }\\n    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }\\n    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"hero\\">\\n    \\u003ch1>Vayu GT\\u003c/h1>\\n    \\u003cp>The wind has a new shape.\\u003c/p>\\n  \\u003c/section>\\n  \\u003cscript>\\n    const money = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** Scene 2: a `section` with the class `data` and three `div`. In each a `b` with the attribute `data-to` and the text `0`, and a `span`: `612` with `km on one charge`, `3` with `seconds to 100 km/h`, `18` with `minutes to charge`.', hi: '**Step 4.** Scene 2: class `data` wala `section`, teen `div`. Har ek mein `b` (attribute `data-to`, text `0`) aur `span`: `612` aur `km on one charge`, `3` aur `seconds to 100 km/h`, `18` aur `minutes to charge`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <!-- Step 4: write here -->
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Vayu GT | Electric\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    html { scroll-snap-type: y proximity; }\\n    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }\\n    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }\\n    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }\\n    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"hero\\">\\n    \\u003ch1>Vayu GT\\u003c/h1>\\n    \\u003cp>The wind has a new shape.\\u003c/p>\\n  \\u003c/section>\\n  \\u003csection class=\\"data\\">\\n    \\u003cdiv>\\u003cb data-to=\\"612\\">0\\u003c/b> \\u003cspan>km on one charge\\u003c/span>\\u003c/div>\\n    \\u003cdiv>\\u003cb data-to=\\"3\\">0\\u003c/b> \\u003cspan>seconds to 100 km/h\\u003c/span>\\u003c/div>\\n    \\u003cdiv>\\u003cb data-to=\\"18\\">0\\u003c/b> \\u003cspan>minutes to charge\\u003c/span>\\u003c/div>\\n  \\u003c/section>\\n  \\u003cscript>\\n    const money = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <section class="data">
    <div><b data-to="612">0</b> <span>km on one charge</span></div>
    <div><b data-to="3">0</b> <span>seconds to 100 km/h</span></div>
    <div><b data-to="18">0</b> <span>minutes to charge</span></div>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** `.data b` is a block with the size `clamp(64px, 18vw, 160px)`, weight 200, line height 1. `.data span` has the colour `#e0444f`. `.data div` has a line below: 1 pixel, `#2a2a30`, and 16 pixels of padding below.', hi: '**Step 5.** `.data b` block, size `clamp(64px, 18vw, 160px)`, weight 200, line height 1. `.data span` rang `#e0444f`. `.data div` neeche line: 1 pixel, `#2a2a30`, neeche 16 pixel padding.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
    /* Step 5: write here */
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <section class="data">
    <div><b data-to="612">0</b> <span>km on one charge</span></div>
    <div><b data-to="3">0</b> <span>seconds to 100 km/h</span></div>
    <div><b data-to="18">0</b> <span>minutes to charge</span></div>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Vayu GT | Electric\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    html { scroll-snap-type: y proximity; }\\n    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }\\n    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }\\n    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }\\n    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }\\n    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }\\n    .data span { color: #e0444f; }\\n    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"hero\\">\\n    \\u003ch1>Vayu GT\\u003c/h1>\\n    \\u003cp>The wind has a new shape.\\u003c/p>\\n  \\u003c/section>\\n  \\u003csection class=\\"data\\">\\n    \\u003cdiv>\\u003cb data-to=\\"612\\">0\\u003c/b> \\u003cspan>km on one charge\\u003c/span>\\u003c/div>\\n    \\u003cdiv>\\u003cb data-to=\\"3\\">0\\u003c/b> \\u003cspan>seconds to 100 km/h\\u003c/span>\\u003c/div>\\n    \\u003cdiv>\\u003cb data-to=\\"18\\">0\\u003c/b> \\u003cspan>minutes to charge\\u003c/span>\\u003c/div>\\n  \\u003c/section>\\n  \\u003cscript>\\n    const money = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }
    .data span { color: #e0444f; }
    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <section class="data">
    <div><b data-to="612">0</b> <span>km on one charge</span></div>
    <div><b data-to="3">0</b> <span>seconds to 100 km/h</span></div>
    <div><b data-to="18">0</b> <span>minutes to charge</span></div>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** Scene 3: a `section` with the `h2` `Make it yours`, a `form` with the id `build` and three checkboxes in labels (field first, then the text): `Bigger battery` (value `250000`), `Glass roof` (value `90000`), `Studio sound` (value `60000`), and after the form a paragraph `Total: ` with the `output` `total` and the text `₹42,00,000`.', hi: '**Step 6.** Scene 3: `section` mein `h2` `Make it yours`, id `build` ka `form`, labels mein teen checkbox (pehle field, phir text): `Bigger battery` (value `250000`), `Glass roof` (value `90000`), `Studio sound` (value `60000`), form ke baad paragraph `Total: ` aur `output` `total`, text `₹42,00,000`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }
    .data span { color: #e0444f; }
    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <section class="data">
    <div><b data-to="612">0</b> <span>km on one charge</span></div>
    <div><b data-to="3">0</b> <span>seconds to 100 km/h</span></div>
    <div><b data-to="18">0</b> <span>minutes to charge</span></div>
  </section>
  <!-- Step 6: write here -->
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Vayu GT | Electric\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    html { scroll-snap-type: y proximity; }\\n    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }\\n    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }\\n    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }\\n    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }\\n    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }\\n    .data span { color: #e0444f; }\\n    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"hero\\">\\n    \\u003ch1>Vayu GT\\u003c/h1>\\n    \\u003cp>The wind has a new shape.\\u003c/p>\\n  \\u003c/section>\\n  \\u003csection class=\\"data\\">\\n    \\u003cdiv>\\u003cb data-to=\\"612\\">0\\u003c/b> \\u003cspan>km on one charge\\u003c/span>\\u003c/div>\\n    \\u003cdiv>\\u003cb data-to=\\"3\\">0\\u003c/b> \\u003cspan>seconds to 100 km/h\\u003c/span>\\u003c/div>\\n    \\u003cdiv>\\u003cb data-to=\\"18\\">0\\u003c/b> \\u003cspan>minutes to charge\\u003c/span>\\u003c/div>\\n  \\u003c/section>\\n  \\u003csection>\\n    \\u003ch2>Make it yours\\u003c/h2>\\n    \\u003cform id=\\"build\\">\\n      \\u003clabel>\\u003cinput type=\\"checkbox\\" value=\\"250000\\"> Bigger battery\\u003c/label>\\n      \\u003clabel>\\u003cinput type=\\"checkbox\\" value=\\"90000\\"> Glass roof\\u003c/label>\\n      \\u003clabel>\\u003cinput type=\\"checkbox\\" value=\\"60000\\"> Studio sound\\u003c/label>\\n    \\u003c/form>\\n    \\u003cp>Total: \\u003coutput id=\\"total\\">₹42,00,000\\u003c/output>\\u003c/p>\\n  \\u003c/section>\\n  \\u003cscript>\\n    const money = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }
    .data span { color: #e0444f; }
    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <section class="data">
    <div><b data-to="612">0</b> <span>km on one charge</span></div>
    <div><b data-to="3">0</b> <span>seconds to 100 km/h</span></div>
    <div><b data-to="18">0</b> <span>minutes to charge</span></div>
  </section>
  <section>
    <h2>Make it yours</h2>
    <form id="build">
      <label><input type="checkbox" value="250000"> Bigger battery</label>
      <label><input type="checkbox" value="90000"> Glass roof</label>
      <label><input type="checkbox" value="60000"> Studio sound</label>
    </form>
    <p>Total: <output id="total">₹42,00,000</output></p>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** `#build` is a grid with a gap of 12 pixels, at most 520 pixels wide. `#build label` has 20 pixels of padding, a border of 1 pixel `#33333b` and corners of 16 pixels. A label whose box is ticked (`#build label:has(:checked)`) gets the border colour `#e0444f` and the background `#1d0d10`.', hi: '**Step 7.** `#build` grid, gap 12, zyada se zyada 520 pixel. `#build label` padding 20, border 1 pixel `#33333b`, kone 16 pixel. Jis label ka box tick ho (`#build label:has(:checked)`), uska border rang `#e0444f`, background `#1d0d10`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }
    .data span { color: #e0444f; }
    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }
    /* Step 7: write here */
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <section class="data">
    <div><b data-to="612">0</b> <span>km on one charge</span></div>
    <div><b data-to="3">0</b> <span>seconds to 100 km/h</span></div>
    <div><b data-to="18">0</b> <span>minutes to charge</span></div>
  </section>
  <section>
    <h2>Make it yours</h2>
    <form id="build">
      <label><input type="checkbox" value="250000"> Bigger battery</label>
      <label><input type="checkbox" value="90000"> Glass roof</label>
      <label><input type="checkbox" value="60000"> Studio sound</label>
    </form>
    <p>Total: <output id="total">₹42,00,000</output></p>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>`, test: `return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Vayu GT | Electric\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    html { scroll-snap-type: y proximity; }\\n    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }\\n    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }\\n    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }\\n    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }\\n    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }\\n    .data span { color: #e0444f; }\\n    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }\\n    #build { display: grid; gap: 12px; max-width: 520px; }\\n    #build label { padding: 20px; border: 1px solid #33333b; border-radius: 16px; }\\n    #build label:has(:checked) { border-color: #e0444f; background: #1d0d10; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003csection class=\\"hero\\">\\n    \\u003ch1>Vayu GT\\u003c/h1>\\n    \\u003cp>The wind has a new shape.\\u003c/p>\\n  \\u003c/section>\\n  \\u003csection class=\\"data\\">\\n    \\u003cdiv>\\u003cb data-to=\\"612\\">0\\u003c/b> \\u003cspan>km on one charge\\u003c/span>\\u003c/div>\\n    \\u003cdiv>\\u003cb data-to=\\"3\\">0\\u003c/b> \\u003cspan>seconds to 100 km/h\\u003c/span>\\u003c/div>\\n    \\u003cdiv>\\u003cb data-to=\\"18\\">0\\u003c/b> \\u003cspan>minutes to charge\\u003c/span>\\u003c/div>\\n  \\u003c/section>\\n  \\u003csection>\\n    \\u003ch2>Make it yours\\u003c/h2>\\n    \\u003cform id=\\"build\\">\\n      \\u003clabel>\\u003cinput type=\\"checkbox\\" value=\\"250000\\"> Bigger battery\\u003c/label>\\n      \\u003clabel>\\u003cinput type=\\"checkbox\\" value=\\"90000\\"> Glass roof\\u003c/label>\\n      \\u003clabel>\\u003cinput type=\\"checkbox\\" value=\\"60000\\"> Studio sound\\u003c/label>\\n    \\u003c/form>\\n    \\u003cp>Total: \\u003coutput id=\\"total\\">₹42,00,000\\u003c/output>\\u003c/p>\\n  \\u003c/section>\\n  \\u003cscript>\\n    const money = (n) => '₹' + n.toLocaleString('en-IN');\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }
    .data span { color: #e0444f; }
    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }
    #build { display: grid; gap: 12px; max-width: 520px; }
    #build label { padding: 20px; border: 1px solid #33333b; border-radius: 16px; }
    #build label:has(:checked) { border-color: #e0444f; background: #1d0d10; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <section class="data">
    <div><b data-to="612">0</b> <span>km on one charge</span></div>
    <div><b data-to="3">0</b> <span>seconds to 100 km/h</span></div>
    <div><b data-to="18">0</b> <span>minutes to charge</span></div>
  </section>
  <section>
    <h2>Make it yours</h2>
    <form id="build">
      <label><input type="checkbox" value="250000"> Bigger battery</label>
      <label><input type="checkbox" value="90000"> Glass roof</label>
      <label><input type="checkbox" value="60000"> Studio sound</label>
    </form>
    <p>Total: <output id="total">₹42,00,000</output></p>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** The price: on every change of `#build`, `#total` shows 4200000 plus the values of all ticked boxes, written with `money(…)`.', hi: '**Step 8.** Daam: `#build` ke har badlaav par `#total` mein 4200000 aur saare tick boxes ki value, `money(…)` se likha.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }
    .data span { color: #e0444f; }
    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }
    #build { display: grid; gap: 12px; max-width: 520px; }
    #build label { padding: 20px; border: 1px solid #33333b; border-radius: 16px; }
    #build label:has(:checked) { border-color: #e0444f; background: #1d0d10; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <section class="data">
    <div><b data-to="612">0</b> <span>km on one charge</span></div>
    <div><b data-to="3">0</b> <span>seconds to 100 km/h</span></div>
    <div><b data-to="18">0</b> <span>minutes to charge</span></div>
  </section>
  <section>
    <h2>Make it yours</h2>
    <form id="build">
      <label><input type="checkbox" value="250000"> Bigger battery</label>
      <label><input type="checkbox" value="90000"> Glass roof</label>
      <label><input type="checkbox" value="60000"> Studio sound</label>
    </form>
    <p>Total: <output id="total">₹42,00,000</output></p>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
    // Step 8: write here
  </script>
</body>
</html>`, test: `return ck([["js:($$('#build input')[0].click(), $('#total').textContent.trim() === '₹44,50,000')","With the bigger battery: ₹44,50,000","Badi battery ke saath: ₹44,50,000"],["js:($$('#build input')[2].click(), $('#total').textContent.trim() === '₹45,10,000')","With battery and sound: ₹45,10,000","Battery aur sound ke saath: ₹45,10,000"],["js:($$('#build input')[0].click(), $$('#build input')[2].click(), $('#total').textContent.trim() === '₹42,00,000')","Without extras it is ₹42,00,000 again.","Extras ke bina phir ₹42,00,000."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }
    .data span { color: #e0444f; }
    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }
    #build { display: grid; gap: 12px; max-width: 520px; }
    #build label { padding: 20px; border: 1px solid #33333b; border-radius: 16px; }
    #build label:has(:checked) { border-color: #e0444f; background: #1d0d10; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <section class="data">
    <div><b data-to="612">0</b> <span>km on one charge</span></div>
    <div><b data-to="3">0</b> <span>seconds to 100 km/h</span></div>
    <div><b data-to="18">0</b> <span>minutes to charge</span></div>
  </section>
  <section>
    <h2>Make it yours</h2>
    <form id="build">
      <label><input type="checkbox" value="250000"> Bigger battery</label>
      <label><input type="checkbox" value="90000"> Glass roof</label>
      <label><input type="checkbox" value="60000"> Studio sound</label>
    </form>
    <p>Total: <output id="total">₹42,00,000</output></p>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
    build.onchange = () => {
      let sum = 4200000;
      for (const box of build.querySelectorAll(':checked')) sum += Number(box.value);
      total.textContent = money(sum);
    };
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 9.** The numbers count up: for every `b` with `data-to`, watch it with an `IntersectionObserver`. When it comes into view, write `data-to` into it step by step (40 steps, one every 25 milliseconds).', hi: '**Step 9.** Number upar ginte hain: `data-to` wale har `b` ko `IntersectionObserver` se dekho. Dikhte hi `data-to` tak step by step likho (40 step, har 25 millisecond mein ek).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }
    .data span { color: #e0444f; }
    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }
    #build { display: grid; gap: 12px; max-width: 520px; }
    #build label { padding: 20px; border: 1px solid #33333b; border-radius: 16px; }
    #build label:has(:checked) { border-color: #e0444f; background: #1d0d10; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <section class="data">
    <div><b data-to="612">0</b> <span>km on one charge</span></div>
    <div><b data-to="3">0</b> <span>seconds to 100 km/h</span></div>
    <div><b data-to="18">0</b> <span>minutes to charge</span></div>
  </section>
  <section>
    <h2>Make it yours</h2>
    <form id="build">
      <label><input type="checkbox" value="250000"> Bigger battery</label>
      <label><input type="checkbox" value="90000"> Glass roof</label>
      <label><input type="checkbox" value="60000"> Studio sound</label>
    </form>
    <p>Total: <output id="total">₹42,00,000</output></p>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
    build.onchange = () => {
      let sum = 4200000;
      for (const box of build.querySelectorAll(':checked')) sum += Number(box.value);
      total.textContent = money(sum);
    };
    // Step 9: write here
  </script>
</body>
</html>`, test: `return ck([["src:/IntersectionObserver/","Use an IntersectionObserver.","IntersectionObserver lo."],["src:/isIntersecting/","Start only when isIntersecting is true.","Sirf isIntersecting true hone par shuru karo."],["src:/setInterval|requestAnimationFrame|setTimeout/","Count step by step with setInterval.","setInterval se step by step gino."],["src:/dataset\\\\.to|getAttribute\\\\(['\\"]data-to/","Read the goal from dataset.to.","Lakshya dataset.to se lo."],["src:/clearInterval|if\\\\s*\\\\(/","Stop at the end.","Ant mein rok do."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vayu GT | Electric</title>
  <style>
    * { box-sizing: border-box; }
    html { scroll-snap-type: y proximity; }
    body { margin: 0; background: #08080a; color: white; font-family: system-ui, sans-serif; }
    section { min-height: 100vh; scroll-snap-align: start; padding: 32px; display: grid; align-content: center; gap: 20px; }
    .hero { align-content: start; text-align: center; background: url(photos/car.jpg) center / cover; }
    h1 { font-size: clamp(56px, 16vw, 180px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; margin: 8vh 0 0; padding-bottom: 0.15em; background: linear-gradient(#ffffff, #6a6a75); background-clip: text; color: transparent; }
    .data b { display: block; font-size: clamp(64px, 18vw, 160px); font-weight: 200; line-height: 1; }
    .data span { color: #e0444f; }
    .data div { border-bottom: 1px solid #2a2a30; padding-bottom: 16px; }
    #build { display: grid; gap: 12px; max-width: 520px; }
    #build label { padding: 20px; border: 1px solid #33333b; border-radius: 16px; }
    #build label:has(:checked) { border-color: #e0444f; background: #1d0d10; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Vayu GT</h1>
    <p>The wind has a new shape.</p>
  </section>
  <section class="data">
    <div><b data-to="612">0</b> <span>km on one charge</span></div>
    <div><b data-to="3">0</b> <span>seconds to 100 km/h</span></div>
    <div><b data-to="18">0</b> <span>minutes to charge</span></div>
  </section>
  <section>
    <h2>Make it yours</h2>
    <form id="build">
      <label><input type="checkbox" value="250000"> Bigger battery</label>
      <label><input type="checkbox" value="90000"> Glass roof</label>
      <label><input type="checkbox" value="60000"> Studio sound</label>
    </form>
    <p>Total: <output id="total">₹42,00,000</output></p>
  </section>
  <script>
    const money = (n) => '₹' + n.toLocaleString('en-IN');
    build.onchange = () => {
      let sum = 4200000;
      for (const box of build.querySelectorAll(':checked')) sum += Number(box.value);
      total.textContent = money(sum);
    };
    const watch = new IntersectionObserver((list) => {
      for (const e of list) if (e.isIntersecting) {
        watch.unobserve(e.target);
        let step = 0;
        const timer = setInterval(() => {
          step++;
          e.target.textContent = Math.round(e.target.dataset.to * step / 40);
          if (step === 40) clearInterval(timer);
        }, 25);
      }
    });
    document.querySelectorAll('[data-to]').forEach((b) => watch.observe(b));
  </script>
</body>
</html>` } },
  ],
};
