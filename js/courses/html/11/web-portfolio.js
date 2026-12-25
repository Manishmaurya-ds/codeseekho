export default {
  id: 'web-portfolio',
  title: { en: 'Premium site 3: portfolio of a photographer', hi: 'Premium site 3: photographer ka portfolio' },
  blocks: [
    { en: 'A portfolio shows work, not words. Big photos in an uneven grid, a filter, and a window that shows one photo large. Use the same page for drawings, buildings or code projects.', hi: 'Portfolio kaam dikhata hai, shabd nahi. Unequal grid mein badi photos, filter, aur ek photo ko bada dikhane wali window. Yahi page drawing, building ya code projects ke liye bhi.' },
    { result: 9 },
    { exercise: { task: { en: '**Step 1.** The head of the page: a `header` with the `h1` `Ilaria Fernandes` and the paragraph `Quiet places and the things people leave there.`', hi: '**Step 1.** Page ka upar: `header` mein `h1` `Ilaria Fernandes` aur paragraph `Quiet places and the things people leave there.`' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
  </style>
</head>
<body>
  <!-- Step 1: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ilaria Fernandes, photographer\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; font-family: \\"Helvetica Neue\\", Arial, sans-serif; color: #111; background: #fff; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Ilaria Fernandes\\u003c/h1>\\n    \\u003cp>Quiet places and the things people leave there.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** `header` has 60 pixels of padding above and below and 20 at the sides. `h1` has weight 700, size `clamp(36px, 9vw, 96px)`, letter spacing `-0.04em`, line height 0.95 and margin 0.', hi: '**Step 2.** `header` padding upar-neeche 60, side 20 pixel. `h1` weight 700, size `clamp(36px, 9vw, 96px)`, letter spacing `-0.04em`, line height 0.95, margin 0.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    /* Step 2: write here */
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ilaria Fernandes, photographer\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; font-family: \\"Helvetica Neue\\", Arial, sans-serif; color: #111; background: #fff; }\\n    header { padding: 60px 20px; }\\n    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Ilaria Fernandes\\u003c/h1>\\n    \\u003cp>Quiet places and the things people leave there.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** The filter: a `div` with the class `filter` and three buttons `All`, `Nature`, `Things` with `data-show` `all`, `nature`, `things`.', hi: '**Step 3.** Filter: class `filter` wala `div`, teen buttons `All`, `Nature`, `Things`, `data-show` `all`, `nature`, `things`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <!-- Step 3: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ilaria Fernandes, photographer\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; font-family: \\"Helvetica Neue\\", Arial, sans-serif; color: #111; background: #fff; }\\n    header { padding: 60px 20px; }\\n    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Ilaria Fernandes\\u003c/h1>\\n    \\u003cp>Quiet places and the things people leave there.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"filter\\">\\n    \\u003cbutton data-show=\\"all\\">All\\u003c/button>\\n    \\u003cbutton data-show=\\"nature\\">Nature\\u003c/button>\\n    \\u003cbutton data-show=\\"things\\">Things\\u003c/button>\\n  \\u003c/div>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** `.filter` has the padding `0 20px 20px`. Its buttons inherit the font, have no border, no background (`none`), no padding on the left (`padding: 8px 16px 8px 0`), the colour `#888` and `cursor: pointer`; on hover the colour is `#111`.', hi: '**Step 4.** `.filter` padding `0 20px 20px`. Buttons font inherit, border `0`, background `none`, `padding: 8px 16px 8px 0`, rang `#888`, `cursor: pointer`; hover par `#111`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    /* Step 4: write here */
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ilaria Fernandes, photographer\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; font-family: \\"Helvetica Neue\\", Arial, sans-serif; color: #111; background: #fff; }\\n    header { padding: 60px 20px; }\\n    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }\\n    .filter { padding: 0 20px 20px; }\\n    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }\\n    .filter button:hover { color: #111; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Ilaria Fernandes\\u003c/h1>\\n    \\u003cp>Quiet places and the things people leave there.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"filter\\">\\n    \\u003cbutton data-show=\\"all\\">All\\u003c/button>\\n    \\u003cbutton data-show=\\"nature\\">Nature\\u003c/button>\\n    \\u003cbutton data-show=\\"things\\">Things\\u003c/button>\\n  \\u003c/div>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** The photos: a `main` with the class `wall` and five images, each with a class: `photos/peaks.jpg` (`Mountain tops above the clouds`, `nature`), `photos/cameras.jpg` (`Two old cameras`, `things`), `photos/larch.jpg` (`Autumn larch trees`, `nature`), `photos/telephone.jpg` (`Black telephone`, `things`), `photos/city.jpg` (`Crossing from above`, `things`).', hi: '**Step 5.** Photos: class `wall` wala `main`, paanch images, har ek ki class: `photos/peaks.jpg` (`Mountain tops above the clouds`, `nature`), `photos/cameras.jpg` (`Two old cameras`, `things`), `photos/larch.jpg` (`Autumn larch trees`, `nature`), `photos/telephone.jpg` (`Black telephone`, `things`), `photos/city.jpg` (`Crossing from above`, `things`).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <!-- Step 5: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ilaria Fernandes, photographer\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; font-family: \\"Helvetica Neue\\", Arial, sans-serif; color: #111; background: #fff; }\\n    header { padding: 60px 20px; }\\n    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }\\n    .filter { padding: 0 20px 20px; }\\n    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }\\n    .filter button:hover { color: #111; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Ilaria Fernandes\\u003c/h1>\\n    \\u003cp>Quiet places and the things people leave there.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"filter\\">\\n    \\u003cbutton data-show=\\"all\\">All\\u003c/button>\\n    \\u003cbutton data-show=\\"nature\\">Nature\\u003c/button>\\n    \\u003cbutton data-show=\\"things\\">Things\\u003c/button>\\n  \\u003c/div>\\n  \\u003cmain class=\\"wall\\">\\n    \\u003cimg class=\\"nature\\" src=\\"photos/peaks.jpg\\" alt=\\"Mountain tops above the clouds\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/cameras.jpg\\" alt=\\"Two old cameras\\">\\n    \\u003cimg class=\\"nature\\" src=\\"photos/larch.jpg\\" alt=\\"Autumn larch trees\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/telephone.jpg\\" alt=\\"Black telephone\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/city.jpg\\" alt=\\"Crossing from above\\">\\n  \\u003c/main>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <main class="wall">
    <img class="nature" src="photos/peaks.jpg" alt="Mountain tops above the clouds">
    <img class="things" src="photos/cameras.jpg" alt="Two old cameras">
    <img class="nature" src="photos/larch.jpg" alt="Autumn larch trees">
    <img class="things" src="photos/telephone.jpg" alt="Black telephone">
    <img class="things" src="photos/city.jpg" alt="Crossing from above">
  </main>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** The uneven wall comes from columns: `.wall` has `columns: 2 260px`, a gap of 8 pixels (`column-gap`) and 8 pixels of padding. `.wall img` is 100% wide, a block, with 8 pixels of margin below and `cursor: zoom-in`.', hi: '**Step 6.** Unequal wall columns se: `.wall` `columns: 2 260px`, `column-gap` 8 pixel, padding 8 pixel. `.wall img` 100% chaudi, block, neeche 8 pixel margin, `cursor: zoom-in`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
    /* Step 6: write here */
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <main class="wall">
    <img class="nature" src="photos/peaks.jpg" alt="Mountain tops above the clouds">
    <img class="things" src="photos/cameras.jpg" alt="Two old cameras">
    <img class="nature" src="photos/larch.jpg" alt="Autumn larch trees">
    <img class="things" src="photos/telephone.jpg" alt="Black telephone">
    <img class="things" src="photos/city.jpg" alt="Crossing from above">
  </main>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ilaria Fernandes, photographer\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; font-family: \\"Helvetica Neue\\", Arial, sans-serif; color: #111; background: #fff; }\\n    header { padding: 60px 20px; }\\n    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }\\n    .filter { padding: 0 20px 20px; }\\n    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }\\n    .filter button:hover { color: #111; }\\n    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }\\n    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Ilaria Fernandes\\u003c/h1>\\n    \\u003cp>Quiet places and the things people leave there.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"filter\\">\\n    \\u003cbutton data-show=\\"all\\">All\\u003c/button>\\n    \\u003cbutton data-show=\\"nature\\">Nature\\u003c/button>\\n    \\u003cbutton data-show=\\"things\\">Things\\u003c/button>\\n  \\u003c/div>\\n  \\u003cmain class=\\"wall\\">\\n    \\u003cimg class=\\"nature\\" src=\\"photos/peaks.jpg\\" alt=\\"Mountain tops above the clouds\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/cameras.jpg\\" alt=\\"Two old cameras\\">\\n    \\u003cimg class=\\"nature\\" src=\\"photos/larch.jpg\\" alt=\\"Autumn larch trees\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/telephone.jpg\\" alt=\\"Black telephone\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/city.jpg\\" alt=\\"Crossing from above\\">\\n  \\u003c/main>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }
    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <main class="wall">
    <img class="nature" src="photos/peaks.jpg" alt="Mountain tops above the clouds">
    <img class="things" src="photos/cameras.jpg" alt="Two old cameras">
    <img class="nature" src="photos/larch.jpg" alt="Autumn larch trees">
    <img class="things" src="photos/telephone.jpg" alt="Black telephone">
    <img class="things" src="photos/city.jpg" alt="Crossing from above">
  </main>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** The big view: a `dialog` with the id `big` and in it an empty image with the id `photo` (`alt=""`).', hi: '**Step 7.** Bada view: id `big` wala `dialog`, usme id `photo` wali khaali image (`alt=""`).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }
    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <main class="wall">
    <img class="nature" src="photos/peaks.jpg" alt="Mountain tops above the clouds">
    <img class="things" src="photos/cameras.jpg" alt="Two old cameras">
    <img class="nature" src="photos/larch.jpg" alt="Autumn larch trees">
    <img class="things" src="photos/telephone.jpg" alt="Black telephone">
    <img class="things" src="photos/city.jpg" alt="Crossing from above">
  </main>
  <!-- Step 7: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ilaria Fernandes, photographer\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; font-family: \\"Helvetica Neue\\", Arial, sans-serif; color: #111; background: #fff; }\\n    header { padding: 60px 20px; }\\n    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }\\n    .filter { padding: 0 20px 20px; }\\n    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }\\n    .filter button:hover { color: #111; }\\n    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }\\n    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Ilaria Fernandes\\u003c/h1>\\n    \\u003cp>Quiet places and the things people leave there.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"filter\\">\\n    \\u003cbutton data-show=\\"all\\">All\\u003c/button>\\n    \\u003cbutton data-show=\\"nature\\">Nature\\u003c/button>\\n    \\u003cbutton data-show=\\"things\\">Things\\u003c/button>\\n  \\u003c/div>\\n  \\u003cmain class=\\"wall\\">\\n    \\u003cimg class=\\"nature\\" src=\\"photos/peaks.jpg\\" alt=\\"Mountain tops above the clouds\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/cameras.jpg\\" alt=\\"Two old cameras\\">\\n    \\u003cimg class=\\"nature\\" src=\\"photos/larch.jpg\\" alt=\\"Autumn larch trees\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/telephone.jpg\\" alt=\\"Black telephone\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/city.jpg\\" alt=\\"Crossing from above\\">\\n  \\u003c/main>\\n  \\u003cdialog id=\\"big\\">\\u003cimg id=\\"photo\\" alt=\\"\\">\\u003c/dialog>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }
    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <main class="wall">
    <img class="nature" src="photos/peaks.jpg" alt="Mountain tops above the clouds">
    <img class="things" src="photos/cameras.jpg" alt="Two old cameras">
    <img class="nature" src="photos/larch.jpg" alt="Autumn larch trees">
    <img class="things" src="photos/telephone.jpg" alt="Black telephone">
    <img class="things" src="photos/city.jpg" alt="Crossing from above">
  </main>
  <dialog id="big"><img id="photo" alt=""></dialog>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** `dialog` has no border and no padding (`0`), a `transparent` background and at most 94vw width. `dialog img` is at most 90vh high and 100% wide at most, a block. `dialog::backdrop` has the background `rgb(0 0 0 / 88%)`.', hi: '**Step 8.** `dialog` border aur padding `0`, background `transparent`, max width 94vw. `dialog img` max height 90vh, max width 100%, block. `dialog::backdrop` background `rgb(0 0 0 / 88%)`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }
    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }
    /* Step 8: write here */
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <main class="wall">
    <img class="nature" src="photos/peaks.jpg" alt="Mountain tops above the clouds">
    <img class="things" src="photos/cameras.jpg" alt="Two old cameras">
    <img class="nature" src="photos/larch.jpg" alt="Autumn larch trees">
    <img class="things" src="photos/telephone.jpg" alt="Black telephone">
    <img class="things" src="photos/city.jpg" alt="Crossing from above">
  </main>
  <dialog id="big"><img id="photo" alt=""></dialog>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Ilaria Fernandes, photographer\\u003c/title>\\n  \\u003cstyle>\\n    body { margin: 0; font-family: \\"Helvetica Neue\\", Arial, sans-serif; color: #111; background: #fff; }\\n    header { padding: 60px 20px; }\\n    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }\\n    .filter { padding: 0 20px 20px; }\\n    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }\\n    .filter button:hover { color: #111; }\\n    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }\\n    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }\\n    dialog { border: 0; padding: 0; background: transparent; max-width: 94vw; }\\n    dialog img { max-height: 90vh; max-width: 100%; display: block; }\\n    dialog::backdrop { background: rgb(0 0 0 / 88%); }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003ch1>Ilaria Fernandes\\u003c/h1>\\n    \\u003cp>Quiet places and the things people leave there.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"filter\\">\\n    \\u003cbutton data-show=\\"all\\">All\\u003c/button>\\n    \\u003cbutton data-show=\\"nature\\">Nature\\u003c/button>\\n    \\u003cbutton data-show=\\"things\\">Things\\u003c/button>\\n  \\u003c/div>\\n  \\u003cmain class=\\"wall\\">\\n    \\u003cimg class=\\"nature\\" src=\\"photos/peaks.jpg\\" alt=\\"Mountain tops above the clouds\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/cameras.jpg\\" alt=\\"Two old cameras\\">\\n    \\u003cimg class=\\"nature\\" src=\\"photos/larch.jpg\\" alt=\\"Autumn larch trees\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/telephone.jpg\\" alt=\\"Black telephone\\">\\n    \\u003cimg class=\\"things\\" src=\\"photos/city.jpg\\" alt=\\"Crossing from above\\">\\n  \\u003c/main>\\n  \\u003cdialog id=\\"big\\">\\u003cimg id=\\"photo\\" alt=\\"\\">\\u003c/dialog>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }
    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }
    dialog { border: 0; padding: 0; background: transparent; max-width: 94vw; }
    dialog img { max-height: 90vh; max-width: 100%; display: block; }
    dialog::backdrop { background: rgb(0 0 0 / 88%); }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <main class="wall">
    <img class="nature" src="photos/peaks.jpg" alt="Mountain tops above the clouds">
    <img class="things" src="photos/cameras.jpg" alt="Two old cameras">
    <img class="nature" src="photos/larch.jpg" alt="Autumn larch trees">
    <img class="things" src="photos/telephone.jpg" alt="Black telephone">
    <img class="things" src="photos/city.jpg" alt="Crossing from above">
  </main>
  <dialog id="big"><img id="photo" alt=""></dialog>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 9.** The script: a click on an image of the wall puts its `src` and `alt` into `photo` and opens `big` with `showModal()`. A click on `big` closes it.', hi: '**Step 9.** Script: wall ki image par click uska `src` aur `alt` `photo` mein daale aur `big` ko `showModal()` se khole. `big` par click band kare.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }
    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }
    dialog { border: 0; padding: 0; background: transparent; max-width: 94vw; }
    dialog img { max-height: 90vh; max-width: 100%; display: block; }
    dialog::backdrop { background: rgb(0 0 0 / 88%); }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <main class="wall">
    <img class="nature" src="photos/peaks.jpg" alt="Mountain tops above the clouds">
    <img class="things" src="photos/cameras.jpg" alt="Two old cameras">
    <img class="nature" src="photos/larch.jpg" alt="Autumn larch trees">
    <img class="things" src="photos/telephone.jpg" alt="Black telephone">
    <img class="things" src="photos/city.jpg" alt="Crossing from above">
  </main>
  <dialog id="big"><img id="photo" alt=""></dialog>
  <script>
    // Step 9: write here
  </script>
</body>
</html>`, test: `return ck([["js:($$('.wall img')[2].click(), $('#big').open && /larch\\\\.jpg$/.test($('#photo').src) && $('#photo').alt === 'Autumn larch trees')","A click on the third photo should open it in the dialog.","Teesri photo par click se woh dialog mein khule."],["js:($('#big').click(), !$('#big').open)","A click on the big photo should close it.","Badi photo par click se band ho."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }
    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }
    dialog { border: 0; padding: 0; background: transparent; max-width: 94vw; }
    dialog img { max-height: 90vh; max-width: 100%; display: block; }
    dialog::backdrop { background: rgb(0 0 0 / 88%); }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <main class="wall">
    <img class="nature" src="photos/peaks.jpg" alt="Mountain tops above the clouds">
    <img class="things" src="photos/cameras.jpg" alt="Two old cameras">
    <img class="nature" src="photos/larch.jpg" alt="Autumn larch trees">
    <img class="things" src="photos/telephone.jpg" alt="Black telephone">
    <img class="things" src="photos/city.jpg" alt="Crossing from above">
  </main>
  <dialog id="big"><img id="photo" alt=""></dialog>
  <script>
    document.querySelectorAll('.wall img').forEach((img) => {
      img.onclick = () => {
        photo.src = img.src;
        photo.alt = img.alt;
        big.showModal();
      };
    });
    big.onclick = () => big.close();
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 10.** The filter works: a click on a button shows only the images of its class. `all` shows all (use `hidden` or `style.display`).', hi: '**Step 10.** Filter chale: button par click sirf us class ki images dikhaye. `all` sab dikhaye (`hidden` ya `style.display`).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }
    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }
    dialog { border: 0; padding: 0; background: transparent; max-width: 94vw; }
    dialog img { max-height: 90vh; max-width: 100%; display: block; }
    dialog::backdrop { background: rgb(0 0 0 / 88%); }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <main class="wall">
    <img class="nature" src="photos/peaks.jpg" alt="Mountain tops above the clouds">
    <img class="things" src="photos/cameras.jpg" alt="Two old cameras">
    <img class="nature" src="photos/larch.jpg" alt="Autumn larch trees">
    <img class="things" src="photos/telephone.jpg" alt="Black telephone">
    <img class="things" src="photos/city.jpg" alt="Crossing from above">
  </main>
  <dialog id="big"><img id="photo" alt=""></dialog>
  <script>
    document.querySelectorAll('.wall img').forEach((img) => {
      img.onclick = () => {
        photo.src = img.src;
        photo.alt = img.alt;
        big.showModal();
      };
    });
    big.onclick = () => big.close();
    // Step 10: write here
  </script>
</body>
</html>`, test: `return ck([["js:($('[data-show=nature]').click(), $$('.wall img').filter((i) => i.offsetParent !== null).map((i) => i.className).join() === 'nature,nature')","Nature should show only the two nature photos.","Nature sirf do nature photos dikhaye."],["js:($('[data-show=things]').click(), $$('.wall img').filter((i) => i.offsetParent !== null).length === 3)","Things should show three photos.","Things teen photos dikhaye."],["js:($('[data-show=all]').click(), $$('.wall img').filter((i) => i.offsetParent !== null).length === 5)","All should show all five.","All paancho dikhaye."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ilaria Fernandes, photographer</title>
  <style>
    body { margin: 0; font-family: "Helvetica Neue", Arial, sans-serif; color: #111; background: #fff; }
    header { padding: 60px 20px; }
    h1 { font-weight: 700; font-size: clamp(36px, 9vw, 96px); letter-spacing: -0.04em; line-height: 0.95; margin: 0; }
    .filter { padding: 0 20px 20px; }
    .filter button { font: inherit; border: 0; background: none; padding: 8px 16px 8px 0; color: #888; cursor: pointer; }
    .filter button:hover { color: #111; }
    .wall { columns: 2 260px; column-gap: 8px; padding: 8px; }
    .wall img { width: 100%; display: block; margin-bottom: 8px; cursor: zoom-in; }
    dialog { border: 0; padding: 0; background: transparent; max-width: 94vw; }
    dialog img { max-height: 90vh; max-width: 100%; display: block; }
    dialog::backdrop { background: rgb(0 0 0 / 88%); }
  </style>
</head>
<body>
  <header>
    <h1>Ilaria Fernandes</h1>
    <p>Quiet places and the things people leave there.</p>
  </header>
  <div class="filter">
    <button data-show="all">All</button>
    <button data-show="nature">Nature</button>
    <button data-show="things">Things</button>
  </div>
  <main class="wall">
    <img class="nature" src="photos/peaks.jpg" alt="Mountain tops above the clouds">
    <img class="things" src="photos/cameras.jpg" alt="Two old cameras">
    <img class="nature" src="photos/larch.jpg" alt="Autumn larch trees">
    <img class="things" src="photos/telephone.jpg" alt="Black telephone">
    <img class="things" src="photos/city.jpg" alt="Crossing from above">
  </main>
  <dialog id="big"><img id="photo" alt=""></dialog>
  <script>
    document.querySelectorAll('.wall img').forEach((img) => {
      img.onclick = () => {
        photo.src = img.src;
        photo.alt = img.alt;
        big.showModal();
      };
    });
    big.onclick = () => big.close();
    document.querySelectorAll('.filter button').forEach((b) => {
      b.onclick = () => {
        document.querySelectorAll('.wall img').forEach((img) => {
          const show = b.dataset.show === 'all' || img.classList.contains(b.dataset.show);
          img.style.display = show ? '' : 'none';
        });
      };
    });
  </script>
</body>
</html>` } },
    { exercise: { task: { en: 'A portfolio for a developer: `h1` with a name, a sentence about you, a section with at least three `article` (each with `h3`, a paragraph, and a link), a list of skills and a mail link. With a `<style>` that uses `grid`.', hi: 'Developer ka portfolio: `h1` mein naam, apne baare mein ek vaakya, kam se kam teen `article` wala section (har ek mein `h3`, paragraph, link), skills ki list aur mail link. `grid` wala `<style>`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["h1*1","article*3+","article h3*3+","article p*3+","article a[href]*3+","ul li*3+","a[href^=\\"mailto:\\"]",["src:/display\\\\s*:\\\\s*grid/","Use display: grid.","display: grid use karo."]]);', solution: `<style>
  body { font-family: system-ui; max-width: 900px; margin: auto; padding: 20px; }
  .work { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
  article { border: 1px solid #ddd; border-radius: 14px; padding: 18px; }
</style>
<h1>Arif Hussain</h1>
<p>I build small tools that save people time.</p>
<section class="work">
  <article><h3>Bus finder</h3><p>Next bus in two taps.</p><a href="#bus">Open the bus finder</a></article>
  <article><h3>Ration list</h3><p>Shopping for a big family.</p><a href="#ration">Open the list</a></article>
  <article><h3>Exam timer</h3><p>Forty minutes, no excuses.</p><a href="#timer">Open the timer</a></article>
</section>
<ul><li>HTML</li><li>CSS</li><li>Python</li></ul>
<p><a href="mailto:arif@example.com">arif@example.com</a></p>` } },
  ],
};
