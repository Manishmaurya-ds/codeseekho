export default {
  id: 'project-travel-page',
  title: { en: 'Project: a travel page with real photos', hi: 'Project: asli photos wala travel page' },
  blocks: [
    { en: 'You build the page of a small travel company: a big photo with text on it, a gallery with captions, and buttons. This is how many real travel sites start.', hi: 'Tum chhoti travel company ka page banaoge: text wali badi photo, captions wali gallery, aur buttons. Bahut si asli travel sites aise hi shuru hoti hain.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Add the favicon `pics/mountain.svg` of the type `image/svg+xml`.', hi: '**Step 1.** Favicon `pics/mountain.svg` jodo, type `image/svg+xml`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <!-- Step 1: write here -->
  <style>
  </style>
</head>
<body>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Slow Trails | Walking tours\\u003c/title>\\n  \\u003clink rel=\\"icon\\" href=\\"pics/mountain.svg\\" type=\\"image/svg+xml\\">\\n  \\u003cstyle>\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
  </style>
</head>
<body>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** Write the top part: a `header` with the class `hero`, inside it the `h1` `Walk slowly. See everything.`, the paragraph `Small groups, old paths, quiet mornings.` and a link `See the tours` to `#tours` with the class `btn`.', hi: '**Step 2.** Upar ka hissa: class `hero` wala `header`, andar `h1` `Walk slowly. See everything.`, paragraph `Small groups, old paths, quiet mornings.` aur `#tours` ka link `See the tours`, class `btn`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
  </style>
</head>
<body>
  <!-- Step 2: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Slow Trails | Walking tours\\u003c/title>\\n  \\u003clink rel=\\"icon\\" href=\\"pics/mountain.svg\\" type=\\"image/svg+xml\\">\\n  \\u003cstyle>\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003ch1>Walk slowly. See everything.\\u003c/h1>\\n    \\u003cp>Small groups, old paths, quiet mornings.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#tours\\">See the tours\\u003c/a>\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** `body` gets `margin: 0` and the font `Georgia, serif`. All `img` get `width: 100%` and `display: block`.', hi: '**Step 3.** `body` ko `margin: 0` aur font `Georgia, serif`. Saari `img` ko `width: 100%` aur `display: block`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    /* Step 3: write here */
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Slow Trails | Walking tours\\u003c/title>\\n  \\u003clink rel=\\"icon\\" href=\\"pics/mountain.svg\\" type=\\"image/svg+xml\\">\\n  \\u003cstyle>\\n    body { margin: 0; font-family: Georgia, serif; }\\n    img { width: 100%; display: block; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003ch1>Walk slowly. See everything.\\u003c/h1>\\n    \\u003cp>Small groups, old paths, quiet mornings.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#tours\\">See the tours\\u003c/a>\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    body { margin: 0; font-family: Georgia, serif; }
    img { width: 100%; display: block; }
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** `.hero` gets two backgrounds: a dark veil `linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%))`, so that the text stays readable, and behind it the photo `photos/hills-fog.jpg` (centred, `cover`). Also 120 pixels of padding above and below and 24 at the sides, `white` text in the centre.', hi: '**Step 4.** `.hero` ko do background: kaala parda `linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%))`, taaki text padha jaaye, aur uske peeche photo `photos/hills-fog.jpg` (beech, `cover`). Saath mein upar-neeche 120 aur side 24 pixel padding, `white` text beech mein.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    body { margin: 0; font-family: Georgia, serif; }
    img { width: 100%; display: block; }
    /* Step 4: write here */
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Slow Trails | Walking tours\\u003c/title>\\n  \\u003clink rel=\\"icon\\" href=\\"pics/mountain.svg\\" type=\\"image/svg+xml\\">\\n  \\u003cstyle>\\n    body { margin: 0; font-family: Georgia, serif; }\\n    img { width: 100%; display: block; }\\n    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003ch1>Walk slowly. See everything.\\u003c/h1>\\n    \\u003cp>Small groups, old paths, quiet mornings.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#tours\\">See the tours\\u003c/a>\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    body { margin: 0; font-family: Georgia, serif; }
    img { width: 100%; display: block; }
    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** Write the gallery: a `section` with the id `tours`, an `h2` `Three tours`, and one `figure` with the image `photos/forest.jpg` (`Dark forest in the fog`) and the caption `Fog forest, 3 days`.', hi: '**Step 5.** Gallery likho: id `tours` wala `section`, `h2` `Three tours`, aur ek `figure`: image `photos/forest.jpg` (`Dark forest in the fog`), caption `Fog forest, 3 days`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    body { margin: 0; font-family: Georgia, serif; }
    img { width: 100%; display: block; }
    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
  <!-- Step 5: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Slow Trails | Walking tours\\u003c/title>\\n  \\u003clink rel=\\"icon\\" href=\\"pics/mountain.svg\\" type=\\"image/svg+xml\\">\\n  \\u003cstyle>\\n    body { margin: 0; font-family: Georgia, serif; }\\n    img { width: 100%; display: block; }\\n    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003ch1>Walk slowly. See everything.\\u003c/h1>\\n    \\u003cp>Small groups, old paths, quiet mornings.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#tours\\">See the tours\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection id=\\"tours\\">\\n    \\u003ch2>Three tours\\u003c/h2>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/forest.jpg\\" alt=\\"Dark forest in the fog\\">\\n      \\u003cfigcaption>Fog forest, 3 days\\u003c/figcaption>\\n    \\u003c/figure>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    body { margin: 0; font-family: Georgia, serif; }
    img { width: 100%; display: block; }
    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
  <section id="tours">
    <h2>Three tours</h2>
    <figure>
      <img src="photos/forest.jpg" alt="Dark forest in the fog">
      <figcaption>Fog forest, 3 days</figcaption>
    </figure>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** `.btn` becomes a button: `inline-block`, padding 14 and 30 pixels, background `white`, text `#1b2a2f`, corners 999 pixels, no underline.', hi: '**Step 6.** `.btn` ko button banao: `inline-block`, padding 14 aur 30 pixel, background `white`, text `#1b2a2f`, kone 999 pixel, underline nahi.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    body { margin: 0; font-family: Georgia, serif; }
    img { width: 100%; display: block; }
    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }
    /* Step 6: write here */
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
  <section id="tours">
    <h2>Three tours</h2>
    <figure>
      <img src="photos/forest.jpg" alt="Dark forest in the fog">
      <figcaption>Fog forest, 3 days</figcaption>
    </figure>
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Slow Trails | Walking tours\\u003c/title>\\n  \\u003clink rel=\\"icon\\" href=\\"pics/mountain.svg\\" type=\\"image/svg+xml\\">\\n  \\u003cstyle>\\n    body { margin: 0; font-family: Georgia, serif; }\\n    img { width: 100%; display: block; }\\n    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }\\n    .btn { display: inline-block; padding: 14px 30px; background: white; color: #1b2a2f; border-radius: 999px; text-decoration: none; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003ch1>Walk slowly. See everything.\\u003c/h1>\\n    \\u003cp>Small groups, old paths, quiet mornings.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#tours\\">See the tours\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection id=\\"tours\\">\\n    \\u003ch2>Three tours\\u003c/h2>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/forest.jpg\\" alt=\\"Dark forest in the fog\\">\\n      \\u003cfigcaption>Fog forest, 3 days\\u003c/figcaption>\\n    \\u003c/figure>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    body { margin: 0; font-family: Georgia, serif; }
    img { width: 100%; display: block; }
    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }
    .btn { display: inline-block; padding: 14px 30px; background: white; color: #1b2a2f; border-radius: 999px; text-decoration: none; }
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
  <section id="tours">
    <h2>Three tours</h2>
    <figure>
      <img src="photos/forest.jpg" alt="Dark forest in the fog">
      <figcaption>Fog forest, 3 days</figcaption>
    </figure>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** Write the footer: a `footer` with a paragraph and in it the mail link `Ask a question` to `walk@example.com`.', hi: '**Step 7.** Footer likho: `footer` mein paragraph, usme `walk@example.com` ka mail link `Ask a question`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    body { margin: 0; font-family: Georgia, serif; }
    img { width: 100%; display: block; }
    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }
    .btn { display: inline-block; padding: 14px 30px; background: white; color: #1b2a2f; border-radius: 999px; text-decoration: none; }
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
  <section id="tours">
    <h2>Three tours</h2>
    <figure>
      <img src="photos/forest.jpg" alt="Dark forest in the fog">
      <figcaption>Fog forest, 3 days</figcaption>
    </figure>
  </section>
  <!-- Step 7: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Slow Trails | Walking tours\\u003c/title>\\n  \\u003clink rel=\\"icon\\" href=\\"pics/mountain.svg\\" type=\\"image/svg+xml\\">\\n  \\u003cstyle>\\n    body { margin: 0; font-family: Georgia, serif; }\\n    img { width: 100%; display: block; }\\n    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }\\n    .btn { display: inline-block; padding: 14px 30px; background: white; color: #1b2a2f; border-radius: 999px; text-decoration: none; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003ch1>Walk slowly. See everything.\\u003c/h1>\\n    \\u003cp>Small groups, old paths, quiet mornings.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#tours\\">See the tours\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection id=\\"tours\\">\\n    \\u003ch2>Three tours\\u003c/h2>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/forest.jpg\\" alt=\\"Dark forest in the fog\\">\\n      \\u003cfigcaption>Fog forest, 3 days\\u003c/figcaption>\\n    \\u003c/figure>\\n  \\u003c/section>\\n  \\u003cfooter>\\n    \\u003cp>\\u003ca href=\\"mailto:walk@example.com\\">Ask a question\\u003c/a>\\u003c/p>\\n  \\u003c/footer>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    body { margin: 0; font-family: Georgia, serif; }
    img { width: 100%; display: block; }
    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }
    .btn { display: inline-block; padding: 14px 30px; background: white; color: #1b2a2f; border-radius: 999px; text-decoration: none; }
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
  <section id="tours">
    <h2>Three tours</h2>
    <figure>
      <img src="photos/forest.jpg" alt="Dark forest in the fog">
      <figcaption>Fog forest, 3 days</figcaption>
    </figure>
  </section>
  <footer>
    <p><a href="mailto:walk@example.com">Ask a question</a></p>
  </footer>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** `#tours` gets 32 pixels of padding. `figure` has no margin (`0`). `figcaption` gets 12 pixels of padding above and below and none at the sides, in the colour `#5d6b70`.', hi: '**Step 8.** `#tours` ko 32 pixel padding. `figure` ka margin `0`. `figcaption` ko upar-neeche 12 pixel padding, side `0`, rang `#5d6b70`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    body { margin: 0; font-family: Georgia, serif; }
    img { width: 100%; display: block; }
    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }
    .btn { display: inline-block; padding: 14px 30px; background: white; color: #1b2a2f; border-radius: 999px; text-decoration: none; }
    /* Step 8: write here */
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
  <section id="tours">
    <h2>Three tours</h2>
    <figure>
      <img src="photos/forest.jpg" alt="Dark forest in the fog">
      <figcaption>Fog forest, 3 days</figcaption>
    </figure>
  </section>
  <footer>
    <p><a href="mailto:walk@example.com">Ask a question</a></p>
  </footer>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Slow Trails | Walking tours\\u003c/title>\\n  \\u003clink rel=\\"icon\\" href=\\"pics/mountain.svg\\" type=\\"image/svg+xml\\">\\n  \\u003cstyle>\\n    body { margin: 0; font-family: Georgia, serif; }\\n    img { width: 100%; display: block; }\\n    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }\\n    .btn { display: inline-block; padding: 14px 30px; background: white; color: #1b2a2f; border-radius: 999px; text-decoration: none; }\\n    #tours { padding: 32px; }\\n    figure { margin: 0; }\\n    figcaption { padding: 12px 0; color: #5d6b70; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader class=\\"hero\\">\\n    \\u003ch1>Walk slowly. See everything.\\u003c/h1>\\n    \\u003cp>Small groups, old paths, quiet mornings.\\u003c/p>\\n    \\u003ca class=\\"btn\\" href=\\"#tours\\">See the tours\\u003c/a>\\n  \\u003c/header>\\n  \\u003csection id=\\"tours\\">\\n    \\u003ch2>Three tours\\u003c/h2>\\n    \\u003cfigure>\\n      \\u003cimg src=\\"photos/forest.jpg\\" alt=\\"Dark forest in the fog\\">\\n      \\u003cfigcaption>Fog forest, 3 days\\u003c/figcaption>\\n    \\u003c/figure>\\n  \\u003c/section>\\n  \\u003cfooter>\\n    \\u003cp>\\u003ca href=\\"mailto:walk@example.com\\">Ask a question\\u003c/a>\\u003c/p>\\n  \\u003c/footer>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Slow Trails | Walking tours</title>
  <link rel="icon" href="pics/mountain.svg" type="image/svg+xml">
  <style>
    body { margin: 0; font-family: Georgia, serif; }
    img { width: 100%; display: block; }
    .hero { background: linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url(photos/hills-fog.jpg) center / cover; padding: 120px 24px; color: white; text-align: center; }
    .btn { display: inline-block; padding: 14px 30px; background: white; color: #1b2a2f; border-radius: 999px; text-decoration: none; }
    #tours { padding: 32px; }
    figure { margin: 0; }
    figcaption { padding: 12px 0; color: #5d6b70; }
  </style>
</head>
<body>
  <header class="hero">
    <h1>Walk slowly. See everything.</h1>
    <p>Small groups, old paths, quiet mornings.</p>
    <a class="btn" href="#tours">See the tours</a>
  </header>
  <section id="tours">
    <h2>Three tours</h2>
    <figure>
      <img src="photos/forest.jpg" alt="Dark forest in the fog">
      <figcaption>Fog forest, 3 days</figcaption>
    </figure>
  </section>
  <footer>
    <p><a href="mailto:walk@example.com">Ask a question</a></p>
  </footer>
</body>
</html>` } },
    { exercise: { task: { en: 'Add two more tours of your own to a gallery: write a `section` with an `h2` and three `figure`, each with a photo from `photos/`, a useful `alt` and a caption. Wrap one of the photos in a link.', hi: 'Gallery mein apne tours likho: `section` jisme `h2` aur teen `figure`, har ek mein `photos/` ki photo, kaam ka `alt` aur caption. Ek photo ko link mein lapeto.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["section h2","section figure*3+","figure figcaption*3+","figure img[src^=\\"photos/\\"]*3+",["figure a[href] img","Put one of the photos inside a link.","Ek photo ko link ke andar daalo."],["js:[...doc.querySelectorAll('figure img')].every((i) => i.alt.trim().length >= 4)","Every photo needs a useful alt text.","Har photo ko kaam ka alt text chahiye."]]);`, solution: `<section>
  <h2>More tours</h2>
  <figure>
    <img src="photos/peaks.jpg" alt="Mountain peaks above the clouds" width="300">
    <figcaption>High peaks, 5 days</figcaption>
  </figure>
  <figure>
    <a href="#larch"><img src="photos/larch.jpg" alt="Yellow larch trees" width="300"></a>
    <figcaption>Golden trees, 2 days</figcaption>
  </figure>
  <figure>
    <img src="photos/sea.jpg" alt="Quiet sea in the morning" width="300">
    <figcaption>Sea path, 4 days</figcaption>
  </figure>
</section>` } },
  ],
};
