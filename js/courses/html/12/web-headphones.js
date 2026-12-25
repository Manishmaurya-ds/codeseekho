export default {
  id: 'web-headphones',
  title: { en: 'Premium site: headphones', hi: 'Premium site: headphones' },
  blocks: [
    { en: 'A product page like the big audio brands make: dark hero, a sound wave that moves, three reasons, colours to choose and a price bar.', hi: 'Bade audio brands jaisa product page: gehra hero, chalti sound wave, teen wajah, chunne ke rang aur price bar.' },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** The hero: a `header` with the image `photos/headphones.jpg` (`Black headphones with copper rings`), the `h1` `Hear the room breathe` and the paragraph `Raag One. Forty hours. No noise.`', hi: '**Step 1.** Hero: `header` mein image `photos/headphones.jpg` (`Black headphones with copper rings`), `h1` `Hear the room breathe`, paragraph `Raag One. Forty hours. No noise.`' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
  </style>
</head>
<body>
  <!-- Step 1: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Raag One | Headphones\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cimg src=\\"photos/headphones.jpg\\" alt=\\"Black headphones with copper rings\\">\\n    \\u003ch1>Hear the room breathe\\u003c/h1>\\n    \\u003cp>Raag One. Forty hours. No noise.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** `header`: centred text, 60 pixels of padding below. Its `img` is a block, 100% wide, `70vh` high, `cover`, and fades out below: `mask-image: linear-gradient(black 70%, transparent)`. `h1`: size `clamp(38px, 9vw, 96px)`, weight 200, line height 1, margin `-40px 16px 16px`.', hi: '**Step 2.** `header`: text beech, neeche 60 pixel padding. Uski `img` block, 100% chaudi, `70vh` lambi, `cover`, neeche dheere gayab: `mask-image: linear-gradient(black 70%, transparent)`. `h1`: size `clamp(38px, 9vw, 96px)`, weight 200, line height 1, margin `-40px 16px 16px`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    /* Step 2: write here */
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Raag One | Headphones\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }\\n    header { text-align: center; padding-bottom: 60px; }\\n    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }\\n    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cimg src=\\"photos/headphones.jpg\\" alt=\\"Black headphones with copper rings\\">\\n    \\u003ch1>Hear the room breathe\\u003c/h1>\\n    \\u003cp>Raag One. Forty hours. No noise.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** A sound wave: a `div` with the class `wave`, `aria-hidden="true"`, and in it seven empty `i`.', hi: '**Step 3.** Sound wave: class `wave` wala `div`, `aria-hidden="true"`, andar saat khaali `i`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <!-- Step 3: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Raag One | Headphones\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }\\n    header { text-align: center; padding-bottom: 60px; }\\n    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }\\n    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cimg src=\\"photos/headphones.jpg\\" alt=\\"Black headphones with copper rings\\">\\n    \\u003ch1>Hear the room breathe\\u003c/h1>\\n    \\u003cp>Raag One. Forty hours. No noise.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"wave\\" aria-hidden=\\"true\\">\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003c/div>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** `.wave` is a flex box, centred, `align-items: center`, gap 8 pixels, 90 pixels high. `.wave i` is 6 pixels wide, 80 high, has the background `#e0a070`, corners of 3 pixels and the animation `beat` (1.2 seconds, `ease-in-out`, `infinite`, `alternate`). `beat` goes from `transform: scaleY(0.15)` to `scaleY(1)`. Every second one (`:nth-child(even)`) has `animation-delay: -0.7s`, every third (`:nth-child(3n)`) `-0.4s`.', hi: '**Step 4.** `.wave` flex box, beech, `align-items: center`, gap 8, 90 pixel lamba. `.wave i` 6 pixel chauda, 80 lamba, background `#e0a070`, kone 3 pixel, animation `beat` (1.2 second, `ease-in-out`, `infinite`, `alternate`). `beat` `transform: scaleY(0.15)` se `scaleY(1)`. Har doosra (`:nth-child(even)`) `animation-delay: -0.7s`, har teesra (`:nth-child(3n)`) `-0.4s`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    /* Step 4: write here */
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Raag One | Headphones\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }\\n    header { text-align: center; padding-bottom: 60px; }\\n    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }\\n    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }\\n    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }\\n    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }\\n    .wave i:nth-child(even) { animation-delay: -0.7s; }\\n    .wave i:nth-child(3n) { animation-delay: -0.4s; }\\n    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cimg src=\\"photos/headphones.jpg\\" alt=\\"Black headphones with copper rings\\">\\n    \\u003ch1>Hear the room breathe\\u003c/h1>\\n    \\u003cp>Raag One. Forty hours. No noise.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"wave\\" aria-hidden=\\"true\\">\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003c/div>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }
    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }
    .wave i:nth-child(even) { animation-delay: -0.7s; }
    .wave i:nth-child(3n) { animation-delay: -0.4s; }
    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** Three reasons: a `section` with three `article`, each with an `h2` and a paragraph: `Silence` (`Six microphones listen to the street and take it away.`), `Forty hours` (`Mumbai to New York and back on one charge.`), `218 grams` (`Lighter than your phone and a banana.`).', hi: '**Step 5.** Teen wajah: `section` mein teen `article`, har ek mein `h2` aur paragraph: `Silence` (`Six microphones listen to the street and take it away.`), `Forty hours` (`Mumbai to New York and back on one charge.`), `218 grams` (`Lighter than your phone and a banana.`).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }
    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }
    .wave i:nth-child(even) { animation-delay: -0.7s; }
    .wave i:nth-child(3n) { animation-delay: -0.4s; }
    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <!-- Step 5: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Raag One | Headphones\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }\\n    header { text-align: center; padding-bottom: 60px; }\\n    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }\\n    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }\\n    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }\\n    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }\\n    .wave i:nth-child(even) { animation-delay: -0.7s; }\\n    .wave i:nth-child(3n) { animation-delay: -0.4s; }\\n    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cimg src=\\"photos/headphones.jpg\\" alt=\\"Black headphones with copper rings\\">\\n    \\u003ch1>Hear the room breathe\\u003c/h1>\\n    \\u003cp>Raag One. Forty hours. No noise.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"wave\\" aria-hidden=\\"true\\">\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003c/div>\\n  \\u003csection>\\n    \\u003carticle>\\u003ch2>Silence\\u003c/h2>\\u003cp>Six microphones listen to the street and take it away.\\u003c/p>\\u003c/article>\\n    \\u003carticle>\\u003ch2>Forty hours\\u003c/h2>\\u003cp>Mumbai to New York and back on one charge.\\u003c/p>\\u003c/article>\\n    \\u003carticle>\\u003ch2>218 grams\\u003c/h2>\\u003cp>Lighter than your phone and a banana.\\u003c/p>\\u003c/article>\\n  \\u003c/section>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }
    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }
    .wave i:nth-child(even) { animation-delay: -0.7s; }
    .wave i:nth-child(3n) { animation-delay: -0.4s; }
    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <section>
    <article><h2>Silence</h2><p>Six microphones listen to the street and take it away.</p></article>
    <article><h2>Forty hours</h2><p>Mumbai to New York and back on one charge.</p></article>
    <article><h2>218 grams</h2><p>Lighter than your phone and a banana.</p></article>
  </section>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** `section`: a grid with columns that fit by themselves (at least 240 pixels), gap 16, padding 60 and 20 pixels. `article`: 28 pixels of padding, corners 24 pixels, background `linear-gradient(160deg, #23212b, #131218)`. `h2`: weight 400, colour `#e0a070`, no margin.', hi: '**Step 6.** `section`: grid, columns khud fit (kam se kam 240 pixel), gap 16, padding 60 aur 20 pixel. `article`: padding 28, kone 24 pixel, background `linear-gradient(160deg, #23212b, #131218)`. `h2`: weight 400, rang `#e0a070`, margin 0.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }
    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }
    .wave i:nth-child(even) { animation-delay: -0.7s; }
    .wave i:nth-child(3n) { animation-delay: -0.4s; }
    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }
    /* Step 6: write here */
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <section>
    <article><h2>Silence</h2><p>Six microphones listen to the street and take it away.</p></article>
    <article><h2>Forty hours</h2><p>Mumbai to New York and back on one charge.</p></article>
    <article><h2>218 grams</h2><p>Lighter than your phone and a banana.</p></article>
  </section>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Raag One | Headphones\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }\\n    header { text-align: center; padding-bottom: 60px; }\\n    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }\\n    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }\\n    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }\\n    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }\\n    .wave i:nth-child(even) { animation-delay: -0.7s; }\\n    .wave i:nth-child(3n) { animation-delay: -0.4s; }\\n    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }\\n    section { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; padding: 60px 20px; }\\n    article { padding: 28px; border-radius: 24px; background: linear-gradient(160deg, #23212b, #131218); }\\n    h2 { font-weight: 400; color: #e0a070; margin: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cimg src=\\"photos/headphones.jpg\\" alt=\\"Black headphones with copper rings\\">\\n    \\u003ch1>Hear the room breathe\\u003c/h1>\\n    \\u003cp>Raag One. Forty hours. No noise.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"wave\\" aria-hidden=\\"true\\">\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003c/div>\\n  \\u003csection>\\n    \\u003carticle>\\u003ch2>Silence\\u003c/h2>\\u003cp>Six microphones listen to the street and take it away.\\u003c/p>\\u003c/article>\\n    \\u003carticle>\\u003ch2>Forty hours\\u003c/h2>\\u003cp>Mumbai to New York and back on one charge.\\u003c/p>\\u003c/article>\\n    \\u003carticle>\\u003ch2>218 grams\\u003c/h2>\\u003cp>Lighter than your phone and a banana.\\u003c/p>\\u003c/article>\\n  \\u003c/section>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }
    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }
    .wave i:nth-child(even) { animation-delay: -0.7s; }
    .wave i:nth-child(3n) { animation-delay: -0.4s; }
    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }
    section { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; padding: 60px 20px; }
    article { padding: 28px; border-radius: 24px; background: linear-gradient(160deg, #23212b, #131218); }
    h2 { font-weight: 400; color: #e0a070; margin: 0; }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <section>
    <article><h2>Silence</h2><p>Six microphones listen to the street and take it away.</p></article>
    <article><h2>Forty hours</h2><p>Mumbai to New York and back on one charge.</p></article>
    <article><h2>218 grams</h2><p>Lighter than your phone and a banana.</p></article>
  </section>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** The price bar: a `footer` with a `fieldset` (`legend` `Colour`) that has three radio buttons with the name `colour` in labels: `Copper` (value `0`, switched on), `Forest` (value `90`), `Ocean` (value `180`). After the `fieldset` a `button` `Buy for ₹18,900`. Field first, then the word.', hi: '**Step 7.** Price bar: `footer` mein `fieldset` (`legend` `Colour`), usme naam `colour` ke teen radio button labels mein: `Copper` (value `0`, chalu), `Forest` (value `90`), `Ocean` (value `180`). `fieldset` ke baad `button` `Buy for ₹18,900`. Pehle field, phir shabd.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }
    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }
    .wave i:nth-child(even) { animation-delay: -0.7s; }
    .wave i:nth-child(3n) { animation-delay: -0.4s; }
    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }
    section { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; padding: 60px 20px; }
    article { padding: 28px; border-radius: 24px; background: linear-gradient(160deg, #23212b, #131218); }
    h2 { font-weight: 400; color: #e0a070; margin: 0; }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <section>
    <article><h2>Silence</h2><p>Six microphones listen to the street and take it away.</p></article>
    <article><h2>Forty hours</h2><p>Mumbai to New York and back on one charge.</p></article>
    <article><h2>218 grams</h2><p>Lighter than your phone and a banana.</p></article>
  </section>
  <!-- Step 7: write here -->
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Raag One | Headphones\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }\\n    header { text-align: center; padding-bottom: 60px; }\\n    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }\\n    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }\\n    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }\\n    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }\\n    .wave i:nth-child(even) { animation-delay: -0.7s; }\\n    .wave i:nth-child(3n) { animation-delay: -0.4s; }\\n    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }\\n    section { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; padding: 60px 20px; }\\n    article { padding: 28px; border-radius: 24px; background: linear-gradient(160deg, #23212b, #131218); }\\n    h2 { font-weight: 400; color: #e0a070; margin: 0; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cimg src=\\"photos/headphones.jpg\\" alt=\\"Black headphones with copper rings\\">\\n    \\u003ch1>Hear the room breathe\\u003c/h1>\\n    \\u003cp>Raag One. Forty hours. No noise.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"wave\\" aria-hidden=\\"true\\">\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003c/div>\\n  \\u003csection>\\n    \\u003carticle>\\u003ch2>Silence\\u003c/h2>\\u003cp>Six microphones listen to the street and take it away.\\u003c/p>\\u003c/article>\\n    \\u003carticle>\\u003ch2>Forty hours\\u003c/h2>\\u003cp>Mumbai to New York and back on one charge.\\u003c/p>\\u003c/article>\\n    \\u003carticle>\\u003ch2>218 grams\\u003c/h2>\\u003cp>Lighter than your phone and a banana.\\u003c/p>\\u003c/article>\\n  \\u003c/section>\\n  \\u003cfooter>\\n    \\u003cfieldset>\\n      \\u003clegend>Colour\\u003c/legend>\\n      \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"colour\\" value=\\"0\\" checked> Copper\\u003c/label>\\n      \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"colour\\" value=\\"90\\"> Forest\\u003c/label>\\n      \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"colour\\" value=\\"180\\"> Ocean\\u003c/label>\\n    \\u003c/fieldset>\\n    \\u003cbutton>Buy for ₹18,900\\u003c/button>\\n  \\u003c/footer>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }
    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }
    .wave i:nth-child(even) { animation-delay: -0.7s; }
    .wave i:nth-child(3n) { animation-delay: -0.4s; }
    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }
    section { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; padding: 60px 20px; }
    article { padding: 28px; border-radius: 24px; background: linear-gradient(160deg, #23212b, #131218); }
    h2 { font-weight: 400; color: #e0a070; margin: 0; }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <section>
    <article><h2>Silence</h2><p>Six microphones listen to the street and take it away.</p></article>
    <article><h2>Forty hours</h2><p>Mumbai to New York and back on one charge.</p></article>
    <article><h2>218 grams</h2><p>Lighter than your phone and a banana.</p></article>
  </section>
  <footer>
    <fieldset>
      <legend>Colour</legend>
      <label><input type="radio" name="colour" value="0" checked> Copper</label>
      <label><input type="radio" name="colour" value="90"> Forest</label>
      <label><input type="radio" name="colour" value="180"> Ocean</label>
    </fieldset>
    <button>Buy for ₹18,900</button>
  </footer>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 8.** `footer` sticks to the bottom (`position: sticky`, `bottom: 0`), is a flex box that wraps, with its parts at the edges, centred in the height, gap 12, padding 14 and 20 pixels, background `rgb(20 19 26 / 85%)` and `backdrop-filter: blur(12px)`. `fieldset` has no border, no padding and no margin. `button`: inherits the font, padding 14 and 26 pixels, no border, corners 999 pixels, background `#e0a070`, text `#0b0b10`.', hi: '**Step 8.** `footer` neeche chipka (`position: sticky`, `bottom: 0`), wrap hone wala flex box, hisse kinaaron par, height mein beech, gap 12, padding 14 aur 20 pixel, background `rgb(20 19 26 / 85%)`, `backdrop-filter: blur(12px)`. `fieldset` border, padding, margin sab 0. `button`: font inherit, padding 14 aur 26 pixel, border 0, kone 999 pixel, background `#e0a070`, text `#0b0b10`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }
    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }
    .wave i:nth-child(even) { animation-delay: -0.7s; }
    .wave i:nth-child(3n) { animation-delay: -0.4s; }
    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }
    section { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; padding: 60px 20px; }
    article { padding: 28px; border-radius: 24px; background: linear-gradient(160deg, #23212b, #131218); }
    h2 { font-weight: 400; color: #e0a070; margin: 0; }
    /* Step 8: write here */
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <section>
    <article><h2>Silence</h2><p>Six microphones listen to the street and take it away.</p></article>
    <article><h2>Forty hours</h2><p>Mumbai to New York and back on one charge.</p></article>
    <article><h2>218 grams</h2><p>Lighter than your phone and a banana.</p></article>
  </section>
  <footer>
    <fieldset>
      <legend>Colour</legend>
      <label><input type="radio" name="colour" value="0" checked> Copper</label>
      <label><input type="radio" name="colour" value="90"> Forest</label>
      <label><input type="radio" name="colour" value="180"> Ocean</label>
    </fieldset>
    <button>Buy for ₹18,900</button>
  </footer>
  <script>
  </script>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Raag One | Headphones\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }\\n    header { text-align: center; padding-bottom: 60px; }\\n    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }\\n    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }\\n    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }\\n    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }\\n    .wave i:nth-child(even) { animation-delay: -0.7s; }\\n    .wave i:nth-child(3n) { animation-delay: -0.4s; }\\n    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }\\n    section { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; padding: 60px 20px; }\\n    article { padding: 28px; border-radius: 24px; background: linear-gradient(160deg, #23212b, #131218); }\\n    h2 { font-weight: 400; color: #e0a070; margin: 0; }\\n    footer { position: sticky; bottom: 0; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 20px; background: rgb(20 19 26 / 85%); backdrop-filter: blur(12px); }\\n    fieldset { border: 0; padding: 0; margin: 0; }\\n    button { font: inherit; padding: 14px 26px; border: 0; border-radius: 999px; background: #e0a070; color: #0b0b10; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cimg src=\\"photos/headphones.jpg\\" alt=\\"Black headphones with copper rings\\">\\n    \\u003ch1>Hear the room breathe\\u003c/h1>\\n    \\u003cp>Raag One. Forty hours. No noise.\\u003c/p>\\n  \\u003c/header>\\n  \\u003cdiv class=\\"wave\\" aria-hidden=\\"true\\">\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003ci>\\u003c/i>\\u003c/div>\\n  \\u003csection>\\n    \\u003carticle>\\u003ch2>Silence\\u003c/h2>\\u003cp>Six microphones listen to the street and take it away.\\u003c/p>\\u003c/article>\\n    \\u003carticle>\\u003ch2>Forty hours\\u003c/h2>\\u003cp>Mumbai to New York and back on one charge.\\u003c/p>\\u003c/article>\\n    \\u003carticle>\\u003ch2>218 grams\\u003c/h2>\\u003cp>Lighter than your phone and a banana.\\u003c/p>\\u003c/article>\\n  \\u003c/section>\\n  \\u003cfooter>\\n    \\u003cfieldset>\\n      \\u003clegend>Colour\\u003c/legend>\\n      \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"colour\\" value=\\"0\\" checked> Copper\\u003c/label>\\n      \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"colour\\" value=\\"90\\"> Forest\\u003c/label>\\n      \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"colour\\" value=\\"180\\"> Ocean\\u003c/label>\\n    \\u003c/fieldset>\\n    \\u003cbutton>Buy for ₹18,900\\u003c/button>\\n  \\u003c/footer>\\n  \\u003cscript>\\n  \\u003c/script>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }
    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }
    .wave i:nth-child(even) { animation-delay: -0.7s; }
    .wave i:nth-child(3n) { animation-delay: -0.4s; }
    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }
    section { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; padding: 60px 20px; }
    article { padding: 28px; border-radius: 24px; background: linear-gradient(160deg, #23212b, #131218); }
    h2 { font-weight: 400; color: #e0a070; margin: 0; }
    footer { position: sticky; bottom: 0; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 20px; background: rgb(20 19 26 / 85%); backdrop-filter: blur(12px); }
    fieldset { border: 0; padding: 0; margin: 0; }
    button { font: inherit; padding: 14px 26px; border: 0; border-radius: 999px; background: #e0a070; color: #0b0b10; }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <section>
    <article><h2>Silence</h2><p>Six microphones listen to the street and take it away.</p></article>
    <article><h2>Forty hours</h2><p>Mumbai to New York and back on one charge.</p></article>
    <article><h2>218 grams</h2><p>Lighter than your phone and a banana.</p></article>
  </section>
  <footer>
    <fieldset>
      <legend>Colour</legend>
      <label><input type="radio" name="colour" value="0" checked> Copper</label>
      <label><input type="radio" name="colour" value="90"> Forest</label>
      <label><input type="radio" name="colour" value="180"> Ocean</label>
    </fieldset>
    <button>Buy for ₹18,900</button>
  </footer>
  <script>
  </script>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 9.** The colours work: when a radio button changes, the photo gets the filter `hue-rotate(…deg)` with the value of that button.', hi: '**Step 9.** Rang kaam karein: radio button badle to photo ko filter `hue-rotate(…deg)` mile, us button ki value ke saath.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }
    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }
    .wave i:nth-child(even) { animation-delay: -0.7s; }
    .wave i:nth-child(3n) { animation-delay: -0.4s; }
    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }
    section { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; padding: 60px 20px; }
    article { padding: 28px; border-radius: 24px; background: linear-gradient(160deg, #23212b, #131218); }
    h2 { font-weight: 400; color: #e0a070; margin: 0; }
    footer { position: sticky; bottom: 0; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 20px; background: rgb(20 19 26 / 85%); backdrop-filter: blur(12px); }
    fieldset { border: 0; padding: 0; margin: 0; }
    button { font: inherit; padding: 14px 26px; border: 0; border-radius: 999px; background: #e0a070; color: #0b0b10; }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <section>
    <article><h2>Silence</h2><p>Six microphones listen to the street and take it away.</p></article>
    <article><h2>Forty hours</h2><p>Mumbai to New York and back on one charge.</p></article>
    <article><h2>218 grams</h2><p>Lighter than your phone and a banana.</p></article>
  </section>
  <footer>
    <fieldset>
      <legend>Colour</legend>
      <label><input type="radio" name="colour" value="0" checked> Copper</label>
      <label><input type="radio" name="colour" value="90"> Forest</label>
      <label><input type="radio" name="colour" value="180"> Ocean</label>
    </fieldset>
    <button>Buy for ₹18,900</button>
  </footer>
  <script>
    // Step 9: write here
  </script>
</body>
</html>`, test: `return ck([["js:($('[value=\\"90\\"]').checked = true, $('[value=\\"90\\"]').dispatchEvent(new Event('change', { bubbles: true })), /hue-rotate\\\\(90deg\\\\)/.test(getComputedStyle($('header img')).filter))","Forest should turn the colour by 90 degrees.","Forest se rang 90 degree ghumna chahiye."],["js:($('[value=\\"180\\"]').checked = true, $('[value=\\"180\\"]').dispatchEvent(new Event('change', { bubbles: true })), /hue-rotate\\\\(180deg\\\\)/.test(getComputedStyle($('header img')).filter))","Ocean should turn the colour by 180 degrees.","Ocean se rang 180 degree ghumna chahiye."]]);`, solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Raag One | Headphones</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #0b0b10; color: #f4efe9; font-family: system-ui, sans-serif; }
    header { text-align: center; padding-bottom: 60px; }
    header img { display: block; width: 100%; height: 70vh; object-fit: cover; mask-image: linear-gradient(black 70%, transparent); }
    h1 { font-size: clamp(38px, 9vw, 96px); font-weight: 200; line-height: 1; margin: -40px 16px 16px; }
    .wave { display: flex; justify-content: center; align-items: center; gap: 8px; height: 90px; }
    .wave i { width: 6px; height: 80px; background: #e0a070; border-radius: 3px; animation: beat 1.2s ease-in-out infinite alternate; }
    .wave i:nth-child(even) { animation-delay: -0.7s; }
    .wave i:nth-child(3n) { animation-delay: -0.4s; }
    @keyframes beat { from { transform: scaleY(0.15); } to { transform: scaleY(1); } }
    section { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; padding: 60px 20px; }
    article { padding: 28px; border-radius: 24px; background: linear-gradient(160deg, #23212b, #131218); }
    h2 { font-weight: 400; color: #e0a070; margin: 0; }
    footer { position: sticky; bottom: 0; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 20px; background: rgb(20 19 26 / 85%); backdrop-filter: blur(12px); }
    fieldset { border: 0; padding: 0; margin: 0; }
    button { font: inherit; padding: 14px 26px; border: 0; border-radius: 999px; background: #e0a070; color: #0b0b10; }
  </style>
</head>
<body>
  <header>
    <img src="photos/headphones.jpg" alt="Black headphones with copper rings">
    <h1>Hear the room breathe</h1>
    <p>Raag One. Forty hours. No noise.</p>
  </header>
  <div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <section>
    <article><h2>Silence</h2><p>Six microphones listen to the street and take it away.</p></article>
    <article><h2>Forty hours</h2><p>Mumbai to New York and back on one charge.</p></article>
    <article><h2>218 grams</h2><p>Lighter than your phone and a banana.</p></article>
  </section>
  <footer>
    <fieldset>
      <legend>Colour</legend>
      <label><input type="radio" name="colour" value="0" checked> Copper</label>
      <label><input type="radio" name="colour" value="90"> Forest</label>
      <label><input type="radio" name="colour" value="180"> Ocean</label>
    </fieldset>
    <button>Buy for ₹18,900</button>
  </footer>
  <script>
    document.querySelector('fieldset').onchange = (e) => {
      document.querySelector('header img').style.filter = \`hue-rotate(\${e.target.value}deg)\`;
    };
  </script>
</body>
</html>` } },
    { exercise: { task: { en: 'People who get dizzy from movement can say so in their phone. Respect it: in `@media (prefers-reduced-motion: reduce)` the `.wave i` have `animation: none`.', hi: 'Jinhe hilne se chakkar aata hai, woh phone mein bata sakte hain. Uska maan rakho: `@media (prefers-reduced-motion: reduce)` mein `.wave i` ka `animation: none`.' }, starter: `<style>
  .wave i { display: inline-block; width: 6px; height: 60px; background: #e0a070; animation: beat 1s infinite alternate; }
  @keyframes beat { from { transform: scaleY(0.2); } to { transform: scaleY(1); } }
</style>
<div class="wave"><i></i> <i></i> <i></i></div>`, test: 'return same("\\u003cstyle>\\n  .wave i { display: inline-block; width: 6px; height: 60px; background: #e0a070; animation: beat 1s infinite alternate; }\\n  @keyframes beat { from { transform: scaleY(0.2); } to { transform: scaleY(1); } }\\n  @media (prefers-reduced-motion: reduce) { .wave i { animation: none; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"wave\\">\\u003ci>\\u003c/i> \\u003ci>\\u003c/i> \\u003ci>\\u003c/i>\\u003c/div>");', solution: `<style>
  .wave i { display: inline-block; width: 6px; height: 60px; background: #e0a070; animation: beat 1s infinite alternate; }
  @keyframes beat { from { transform: scaleY(0.2); } to { transform: scaleY(1); } }
  @media (prefers-reduced-motion: reduce) { .wave i { animation: none; } }
</style>
<div class="wave"><i></i> <i></i> <i></i></div>` } },
  ],
};
