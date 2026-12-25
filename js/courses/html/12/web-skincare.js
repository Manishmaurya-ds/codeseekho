export default {
  id: 'web-skincare',
  title: { en: 'Premium site: skin care, with a before and after slider', hi: 'Premium site: skin care, before-after slider ke saath' },
  blocks: [
    { en: `Beauty brands are soft: one warm colour in many shades, round shapes, big serif letters, light shadows. The famous part is the before and after slider, which also works for painters, cleaners and photographers.

The trick of the slider: two pictures lie exactly on top of each other. The upper one is cut off with \`clip-path: inset(0 60% 0 0)\`, that means 60 % are missing on the right. An invisible range field lies over both and moves the cut.`, hi: `Beauty brands naram hote hain: ek garam rang ke kai shade, gol aakaar, bade serif akshar, halki chhaya. Mashhoor hissa before-after slider hai, jo painter, cleaner aur photographer ke liye bhi kaam aata hai.

Slider ka trick: do pictures theek ek doosre ke upar hain. Upar wali \`clip-path: inset(0 60% 0 0)\` se kati hai, yaani right se 60 % gayab. Dono ke upar ek adrishya range field hai jo kaat ko khiskata hai.` },
    { title: { en: 'Before and after', hi: 'Pehle aur baad mein' }, code: `<style>
  .compare { position: relative; aspect-ratio: 3 / 2; border-radius: 18px; overflow: hidden; }
  .compare img, .compare input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; object-fit: cover; }
  .before { filter: grayscale(1) brightness(0.7); clip-path: inset(0 50% 0 0); }
  .compare input { opacity: 0; cursor: ew-resize; }
  .line { position: absolute; top: 0; bottom: 0; left: 50%; width: 3px; background: white; pointer-events: none; }
</style>
<div class="compare">
  <img src="photos/villa.jpg" alt="The house after the work">
  <img class="before" src="photos/villa.jpg" alt="The house before the work">
  <span class="line"></span>
  <input type="range" aria-label="Move the line between before and after">
</div>
<script>
  const box = document.querySelector('.compare');
  box.querySelector('input').oninput = (e) => {
    const x = e.target.value;
    box.querySelector('.before').style.clipPath = \`inset(0 \${100 - x}% 0 0)\`;
    box.querySelector('.line').style.left = x + '%';
  };
</script>` },
    { how: { en: `1. The box is \`position: relative\`, everything inside is \`absolute\` with \`inset: 0\`: both photos and the field cover it completely.
2. \`.before\` is the upper photo. Here a filter makes it grey, in real life it is a second photo.
3. The range field has \`opacity: 0\`: nobody sees it, but fingers, mouse and arrow keys all work.
4. \`.line\` has \`pointer-events: none\`, so it does not catch the finger.
5. The script takes the value 0 to 100. The cut on the right is \`100 - x\` percent, the line stands at \`x\` percent.`, hi: `1. Box \`position: relative\` hai, andar sab \`absolute\` aur \`inset: 0\`: dono photo aur field use poora dhakte hain.
2. \`.before\` upar wali photo hai. Yahan filter use grey karta hai, asal mein ye doosri photo hoti hai.
3. Range field ka \`opacity: 0\` hai: dikhta nahi, par ungli, mouse aur arrow keys sab chalte hain.
4. \`.line\` par \`pointer-events: none\`, isliye woh ungli nahi pakadti.
5. Script 0 se 100 ki value leta hai. Right ka kaat \`100 - x\` percent, line \`x\` percent par.` } },
    { exercise: { task: { en: 'Practise the cut: `img` is 300 pixels wide and shows only its left third: cut `66%` off on the right.', hi: 'Kaat ka abhyaas: `img` 300 pixel chaudi, sirf left ka teesra hissa dikhe: right se `66%` kaato.' }, starter: '<img src="photos/serum.jpg" alt="Serum bottle">', test: 'return same("\\u003cstyle>\\n  img { width: 300px; clip-path: inset(0 66% 0 0); }\\n\\u003c/style>\\n\\u003cimg src=\\"photos/serum.jpg\\" alt=\\"Serum bottle\\">");', solution: `<style>
  img { width: 300px; clip-path: inset(0 66% 0 0); }
</style>
<img src="photos/serum.jpg" alt="Serum bottle">` } },
    { exercise: { task: { en: 'Now without a slider: when the class `open` is set, `.top` is cut by 0 % on the right, otherwise by `100%`. It moves in 1 second (`transition: clip-path 1s`).', hi: 'Ab bina slider: class `open` ho to `.top` right se 0 % kati ho, warna `100%`. 1 second mein chale (`transition: clip-path 1s`).' }, starter: '<img class="top open" src="photos/serum.jpg" alt="Serum bottle" width="300">', test: 'return same("\\u003cstyle>\\n  .top { clip-path: inset(0 100% 0 0); transition: clip-path 1s; }\\n  .top.open { clip-path: inset(0 0 0 0); }\\n\\u003c/style>\\n\\u003cimg class=\\"top open\\" src=\\"photos/serum.jpg\\" alt=\\"Serum bottle\\" width=\\"300\\">");', solution: `<style>
  .top { clip-path: inset(0 100% 0 0); transition: clip-path 1s; }
  .top.open { clip-path: inset(0 0 0 0); }
</style>
<img class="top open" src="photos/serum.jpg" alt="Serum bottle" width="300">` } },
    { h: { en: 'The page of the brand', hi: 'Brand ka page' } },
    { result: 8 },
    { exercise: { task: { en: '**Step 1.** The base: `:root` with `--rose: #e9c3b3`, `--ink: #4a2c22`, `--cream: #fdf6f1`. `body`: no margin, background `var(--cream)`, text `var(--ink)`, font `17px/1.6 system-ui, sans-serif`. `h1`, `h2`: font family `Georgia, serif`, weight 400, line height 1.1.', hi: '**Step 1.** Base: `:root` mein `--rose: #e9c3b3`, `--ink: #4a2c22`, `--cream: #fdf6f1`. `body`: margin 0, background `var(--cream)`, text `var(--ink)`, font `17px/1.6 system-ui, sans-serif`. `h1`, `h2`: font family `Georgia, serif`, weight 400, line height 1.1.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    /* Step 1: write here */
  </style>
</head>
<body>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Neroli | Skin care from Kannauj\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }\\n    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }\\n    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
  </style>
</head>
<body>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 2.** The hero: a `header` with a `div` (the `h1` `Skin remembers kindness`, the paragraph `Pressed from orange blossom, one bottle at a time.`, the link `Find yours` to `#set` with the class `btn`) and after it the image `photos/serum.jpg` (`Amber glass bottle and a white jar on stone`).', hi: '**Step 2.** Hero: `header` mein `div` (`h1` `Skin remembers kindness`, paragraph `Pressed from orange blossom, one bottle at a time.`, link `Find yours` jo `#set` par jaaye, class `btn`), uske baad image `photos/serum.jpg` (`Amber glass bottle and a white jar on stone`).' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
  </style>
</head>
<body>
  <!-- Step 2: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Neroli | Skin care from Kannauj\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }\\n    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }\\n    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Skin remembers kindness\\u003c/h1>\\n      \\u003cp>Pressed from orange blossom, one bottle at a time.\\u003c/p>\\n      \\u003ca class=\\"btn\\" href=\\"#set\\">Find yours\\u003c/a>\\n    \\u003c/div>\\n    \\u003cimg src=\\"photos/serum.jpg\\" alt=\\"Amber glass bottle and a white jar on stone\\">\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Skin remembers kindness</h1>
      <p>Pressed from orange blossom, one bottle at a time.</p>
      <a class="btn" href="#set">Find yours</a>
    </div>
    <img src="photos/serum.jpg" alt="Amber glass bottle and a white jar on stone">
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 3.** `header`: a grid with columns that fit by themselves (at least 280 pixels), gap 40, `align-items: center`, padding 40 and 24 pixels, at most 1160 pixels wide, `margin: auto`. `header img`: 100% wide, shape 4 to 5, `cover`, corners `200px 200px 24px 24px` (an arch). `h1`: size `clamp(40px, 8vw, 80px)`, no margin. `.btn`: `inline-block`, padding 14 and 30 pixels, corners 999 pixels, background `var(--ink)`, text `var(--cream)`, no underline.', hi: '**Step 3.** `header`: grid, columns khud fit (kam se kam 280 pixel), gap 40, `align-items: center`, padding 40 aur 24 pixel, zyada se zyada 1160 pixel, `margin: auto`. `header img`: 100% chaudi, aakaar 4 se 5, `cover`, kone `200px 200px 24px 24px` (mehraab). `h1`: size `clamp(40px, 8vw, 80px)`, margin 0. `.btn`: `inline-block`, padding 14 aur 30 pixel, kone 999 pixel, background `var(--ink)`, text `var(--cream)`, underline nahi.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
    /* Step 3: write here */
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Skin remembers kindness</h1>
      <p>Pressed from orange blossom, one bottle at a time.</p>
      <a class="btn" href="#set">Find yours</a>
    </div>
    <img src="photos/serum.jpg" alt="Amber glass bottle and a white jar on stone">
  </header>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Neroli | Skin care from Kannauj\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }\\n    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }\\n    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }\\n    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }\\n    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }\\n    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }\\n    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Skin remembers kindness\\u003c/h1>\\n      \\u003cp>Pressed from orange blossom, one bottle at a time.\\u003c/p>\\n      \\u003ca class=\\"btn\\" href=\\"#set\\">Find yours\\u003c/a>\\n    \\u003c/div>\\n    \\u003cimg src=\\"photos/serum.jpg\\" alt=\\"Amber glass bottle and a white jar on stone\\">\\n  \\u003c/header>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }
    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }
    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }
    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Skin remembers kindness</h1>
      <p>Pressed from orange blossom, one bottle at a time.</p>
      <a class="btn" href="#set">Find yours</a>
    </div>
    <img src="photos/serum.jpg" alt="Amber glass bottle and a white jar on stone">
  </header>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 4.** The set: a `section` with the id `set`, the `h2` `Three quiet steps` and an `ol` with `Cleanse`, `Drop`, `Seal`, each in a `strong`, followed by ` with rice water`, ` the serum on damp skin`, ` with the balm`.', hi: '**Step 4.** Set: id `set` wala `section`, `h2` `Three quiet steps`, `ol` mein `Cleanse`, `Drop`, `Seal`, har ek `strong` mein, uske baad ` with rice water`, ` the serum on damp skin`, ` with the balm`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }
    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }
    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }
    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Skin remembers kindness</h1>
      <p>Pressed from orange blossom, one bottle at a time.</p>
      <a class="btn" href="#set">Find yours</a>
    </div>
    <img src="photos/serum.jpg" alt="Amber glass bottle and a white jar on stone">
  </header>
  <!-- Step 4: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Neroli | Skin care from Kannauj\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }\\n    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }\\n    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }\\n    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }\\n    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }\\n    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }\\n    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Skin remembers kindness\\u003c/h1>\\n      \\u003cp>Pressed from orange blossom, one bottle at a time.\\u003c/p>\\n      \\u003ca class=\\"btn\\" href=\\"#set\\">Find yours\\u003c/a>\\n    \\u003c/div>\\n    \\u003cimg src=\\"photos/serum.jpg\\" alt=\\"Amber glass bottle and a white jar on stone\\">\\n  \\u003c/header>\\n  \\u003csection id=\\"set\\">\\n    \\u003ch2>Three quiet steps\\u003c/h2>\\n    \\u003col>\\n      \\u003cli>\\u003cstrong>Cleanse\\u003c/strong> with rice water\\u003c/li>\\n      \\u003cli>\\u003cstrong>Drop\\u003c/strong> the serum on damp skin\\u003c/li>\\n      \\u003cli>\\u003cstrong>Seal\\u003c/strong> with the balm\\u003c/li>\\n    \\u003c/ol>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }
    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }
    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }
    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Skin remembers kindness</h1>
      <p>Pressed from orange blossom, one bottle at a time.</p>
      <a class="btn" href="#set">Find yours</a>
    </div>
    <img src="photos/serum.jpg" alt="Amber glass bottle and a white jar on stone">
  </header>
  <section id="set">
    <h2>Three quiet steps</h2>
    <ol>
      <li><strong>Cleanse</strong> with rice water</li>
      <li><strong>Drop</strong> the serum on damp skin</li>
      <li><strong>Seal</strong> with the balm</li>
    </ol>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 5.** `#set`: padding 90 and 24 pixels, background `var(--rose)`, centred text. `h2`: size `clamp(30px, 6vw, 56px)`. `ol` is a grid with columns that fit by themselves (at least 200 pixels), gap 20, no bullets, no padding. `li`: 30 pixels of padding, background `var(--cream)`, corners 28 pixels. `li strong`: a block of 26 pixels in `Georgia, serif`.', hi: '**Step 5.** `#set`: padding 90 aur 24 pixel, background `var(--rose)`, text beech. `h2`: size `clamp(30px, 6vw, 56px)`. `ol` grid, columns khud fit (kam se kam 200 pixel), gap 20, bullets nahi, padding 0. `li`: padding 30, background `var(--cream)`, kone 28 pixel. `li strong`: block, 26 pixel, `Georgia, serif`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }
    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }
    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }
    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }
    /* Step 5: write here */
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Skin remembers kindness</h1>
      <p>Pressed from orange blossom, one bottle at a time.</p>
      <a class="btn" href="#set">Find yours</a>
    </div>
    <img src="photos/serum.jpg" alt="Amber glass bottle and a white jar on stone">
  </header>
  <section id="set">
    <h2>Three quiet steps</h2>
    <ol>
      <li><strong>Cleanse</strong> with rice water</li>
      <li><strong>Drop</strong> the serum on damp skin</li>
      <li><strong>Seal</strong> with the balm</li>
    </ol>
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Neroli | Skin care from Kannauj\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }\\n    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }\\n    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }\\n    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }\\n    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }\\n    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }\\n    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }\\n    #set { padding: 90px 24px; background: var(--rose); text-align: center; }\\n    h2 { font-size: clamp(30px, 6vw, 56px); }\\n    ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; list-style: none; padding: 0; }\\n    li { padding: 30px; background: var(--cream); border-radius: 28px; }\\n    li strong { display: block; font-size: 26px; font-family: Georgia, serif; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Skin remembers kindness\\u003c/h1>\\n      \\u003cp>Pressed from orange blossom, one bottle at a time.\\u003c/p>\\n      \\u003ca class=\\"btn\\" href=\\"#set\\">Find yours\\u003c/a>\\n    \\u003c/div>\\n    \\u003cimg src=\\"photos/serum.jpg\\" alt=\\"Amber glass bottle and a white jar on stone\\">\\n  \\u003c/header>\\n  \\u003csection id=\\"set\\">\\n    \\u003ch2>Three quiet steps\\u003c/h2>\\n    \\u003col>\\n      \\u003cli>\\u003cstrong>Cleanse\\u003c/strong> with rice water\\u003c/li>\\n      \\u003cli>\\u003cstrong>Drop\\u003c/strong> the serum on damp skin\\u003c/li>\\n      \\u003cli>\\u003cstrong>Seal\\u003c/strong> with the balm\\u003c/li>\\n    \\u003c/ol>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }
    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }
    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }
    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }
    #set { padding: 90px 24px; background: var(--rose); text-align: center; }
    h2 { font-size: clamp(30px, 6vw, 56px); }
    ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; list-style: none; padding: 0; }
    li { padding: 30px; background: var(--cream); border-radius: 28px; }
    li strong { display: block; font-size: 26px; font-family: Georgia, serif; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Skin remembers kindness</h1>
      <p>Pressed from orange blossom, one bottle at a time.</p>
      <a class="btn" href="#set">Find yours</a>
    </div>
    <img src="photos/serum.jpg" alt="Amber glass bottle and a white jar on stone">
  </header>
  <section id="set">
    <h2>Three quiet steps</h2>
    <ol>
      <li><strong>Cleanse</strong> with rice water</li>
      <li><strong>Drop</strong> the serum on damp skin</li>
      <li><strong>Seal</strong> with the balm</li>
    </ol>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 6.** What is inside: a `section` with the class `inside`, the `h2` `What is inside` and two `details` with the same `name` `inside` (so only one is open): `Neroli oil` with the paragraph `Calms red skin. From trees that are eighty years old.`, `Squalane` with `Made from sugar cane. Skin knows it already.`', hi: '**Step 6.** Andar kya hai: class `inside` wala `section`, `h2` `What is inside`, do `details` ek hi `name` `inside` ke saath (ek hi khula rahe): `Neroli oil` aur paragraph `Calms red skin. From trees that are eighty years old.`, `Squalane` aur `Made from sugar cane. Skin knows it already.`' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }
    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }
    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }
    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }
    #set { padding: 90px 24px; background: var(--rose); text-align: center; }
    h2 { font-size: clamp(30px, 6vw, 56px); }
    ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; list-style: none; padding: 0; }
    li { padding: 30px; background: var(--cream); border-radius: 28px; }
    li strong { display: block; font-size: 26px; font-family: Georgia, serif; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Skin remembers kindness</h1>
      <p>Pressed from orange blossom, one bottle at a time.</p>
      <a class="btn" href="#set">Find yours</a>
    </div>
    <img src="photos/serum.jpg" alt="Amber glass bottle and a white jar on stone">
  </header>
  <section id="set">
    <h2>Three quiet steps</h2>
    <ol>
      <li><strong>Cleanse</strong> with rice water</li>
      <li><strong>Drop</strong> the serum on damp skin</li>
      <li><strong>Seal</strong> with the balm</li>
    </ol>
  </section>
  <!-- Step 6: write here -->
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Neroli | Skin care from Kannauj\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }\\n    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }\\n    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }\\n    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }\\n    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }\\n    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }\\n    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }\\n    #set { padding: 90px 24px; background: var(--rose); text-align: center; }\\n    h2 { font-size: clamp(30px, 6vw, 56px); }\\n    ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; list-style: none; padding: 0; }\\n    li { padding: 30px; background: var(--cream); border-radius: 28px; }\\n    li strong { display: block; font-size: 26px; font-family: Georgia, serif; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Skin remembers kindness\\u003c/h1>\\n      \\u003cp>Pressed from orange blossom, one bottle at a time.\\u003c/p>\\n      \\u003ca class=\\"btn\\" href=\\"#set\\">Find yours\\u003c/a>\\n    \\u003c/div>\\n    \\u003cimg src=\\"photos/serum.jpg\\" alt=\\"Amber glass bottle and a white jar on stone\\">\\n  \\u003c/header>\\n  \\u003csection id=\\"set\\">\\n    \\u003ch2>Three quiet steps\\u003c/h2>\\n    \\u003col>\\n      \\u003cli>\\u003cstrong>Cleanse\\u003c/strong> with rice water\\u003c/li>\\n      \\u003cli>\\u003cstrong>Drop\\u003c/strong> the serum on damp skin\\u003c/li>\\n      \\u003cli>\\u003cstrong>Seal\\u003c/strong> with the balm\\u003c/li>\\n    \\u003c/ol>\\n  \\u003c/section>\\n  \\u003csection class=\\"inside\\">\\n    \\u003ch2>What is inside\\u003c/h2>\\n    \\u003cdetails name=\\"inside\\">\\u003csummary>Neroli oil\\u003c/summary>\\u003cp>Calms red skin. From trees that are eighty years old.\\u003c/p>\\u003c/details>\\n    \\u003cdetails name=\\"inside\\">\\u003csummary>Squalane\\u003c/summary>\\u003cp>Made from sugar cane. Skin knows it already.\\u003c/p>\\u003c/details>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }
    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }
    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }
    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }
    #set { padding: 90px 24px; background: var(--rose); text-align: center; }
    h2 { font-size: clamp(30px, 6vw, 56px); }
    ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; list-style: none; padding: 0; }
    li { padding: 30px; background: var(--cream); border-radius: 28px; }
    li strong { display: block; font-size: 26px; font-family: Georgia, serif; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Skin remembers kindness</h1>
      <p>Pressed from orange blossom, one bottle at a time.</p>
      <a class="btn" href="#set">Find yours</a>
    </div>
    <img src="photos/serum.jpg" alt="Amber glass bottle and a white jar on stone">
  </header>
  <section id="set">
    <h2>Three quiet steps</h2>
    <ol>
      <li><strong>Cleanse</strong> with rice water</li>
      <li><strong>Drop</strong> the serum on damp skin</li>
      <li><strong>Seal</strong> with the balm</li>
    </ol>
  </section>
  <section class="inside">
    <h2>What is inside</h2>
    <details name="inside"><summary>Neroli oil</summary><p>Calms red skin. From trees that are eighty years old.</p></details>
    <details name="inside"><summary>Squalane</summary><p>Made from sugar cane. Skin knows it already.</p></details>
  </section>
</body>
</html>` } },
    { exercise: { task: { en: '**Step 7.** `.inside`: at most 680 pixels wide, `margin: auto`, padding 90 and 24 pixels. `details` has a line below: 1 pixel, `var(--rose)`. `summary`: padding 20 pixels above and below, none at the sides, 20 pixels big, `cursor: pointer`.', hi: '**Step 7.** `.inside`: zyada se zyada 680 pixel, `margin: auto`, padding 90 aur 24 pixel. `details` neeche line: 1 pixel, `var(--rose)`. `summary`: upar-neeche 20 pixel padding, side 0, 20 pixel bada, `cursor: pointer`.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }
    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }
    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }
    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }
    #set { padding: 90px 24px; background: var(--rose); text-align: center; }
    h2 { font-size: clamp(30px, 6vw, 56px); }
    ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; list-style: none; padding: 0; }
    li { padding: 30px; background: var(--cream); border-radius: 28px; }
    li strong { display: block; font-size: 26px; font-family: Georgia, serif; }
    /* Step 7: write here */
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Skin remembers kindness</h1>
      <p>Pressed from orange blossom, one bottle at a time.</p>
      <a class="btn" href="#set">Find yours</a>
    </div>
    <img src="photos/serum.jpg" alt="Amber glass bottle and a white jar on stone">
  </header>
  <section id="set">
    <h2>Three quiet steps</h2>
    <ol>
      <li><strong>Cleanse</strong> with rice water</li>
      <li><strong>Drop</strong> the serum on damp skin</li>
      <li><strong>Seal</strong> with the balm</li>
    </ol>
  </section>
  <section class="inside">
    <h2>What is inside</h2>
    <details name="inside"><summary>Neroli oil</summary><p>Calms red skin. From trees that are eighty years old.</p></details>
    <details name="inside"><summary>Squalane</summary><p>Made from sugar cane. Skin knows it already.</p></details>
  </section>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\">\\n  \\u003ctitle>Neroli | Skin care from Kannauj\\u003c/title>\\n  \\u003cstyle>\\n    * { box-sizing: border-box; }\\n    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }\\n    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }\\n    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }\\n    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }\\n    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }\\n    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }\\n    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }\\n    #set { padding: 90px 24px; background: var(--rose); text-align: center; }\\n    h2 { font-size: clamp(30px, 6vw, 56px); }\\n    ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; list-style: none; padding: 0; }\\n    li { padding: 30px; background: var(--cream); border-radius: 28px; }\\n    li strong { display: block; font-size: 26px; font-family: Georgia, serif; }\\n    .inside { max-width: 680px; margin: auto; padding: 90px 24px; }\\n    details { border-bottom: 1px solid var(--rose); }\\n    summary { padding: 20px 0; font-size: 20px; cursor: pointer; }\\n  \\u003c/style>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003cheader>\\n    \\u003cdiv>\\n      \\u003ch1>Skin remembers kindness\\u003c/h1>\\n      \\u003cp>Pressed from orange blossom, one bottle at a time.\\u003c/p>\\n      \\u003ca class=\\"btn\\" href=\\"#set\\">Find yours\\u003c/a>\\n    \\u003c/div>\\n    \\u003cimg src=\\"photos/serum.jpg\\" alt=\\"Amber glass bottle and a white jar on stone\\">\\n  \\u003c/header>\\n  \\u003csection id=\\"set\\">\\n    \\u003ch2>Three quiet steps\\u003c/h2>\\n    \\u003col>\\n      \\u003cli>\\u003cstrong>Cleanse\\u003c/strong> with rice water\\u003c/li>\\n      \\u003cli>\\u003cstrong>Drop\\u003c/strong> the serum on damp skin\\u003c/li>\\n      \\u003cli>\\u003cstrong>Seal\\u003c/strong> with the balm\\u003c/li>\\n    \\u003c/ol>\\n  \\u003c/section>\\n  \\u003csection class=\\"inside\\">\\n    \\u003ch2>What is inside\\u003c/h2>\\n    \\u003cdetails name=\\"inside\\">\\u003csummary>Neroli oil\\u003c/summary>\\u003cp>Calms red skin. From trees that are eighty years old.\\u003c/p>\\u003c/details>\\n    \\u003cdetails name=\\"inside\\">\\u003csummary>Squalane\\u003c/summary>\\u003cp>Made from sugar cane. Skin knows it already.\\u003c/p>\\u003c/details>\\n  \\u003c/section>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Neroli | Skin care from Kannauj</title>
  <style>
    * { box-sizing: border-box; }
    :root { --rose: #e9c3b3; --ink: #4a2c22; --cream: #fdf6f1; }
    body { margin: 0; background: var(--cream); color: var(--ink); font: 17px/1.6 system-ui, sans-serif; }
    h1, h2 { font-family: Georgia, serif; font-weight: 400; line-height: 1.1; }
    header { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; align-items: center; padding: 40px 24px; max-width: 1160px; margin: auto; }
    header img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 24px 24px; }
    h1 { font-size: clamp(40px, 8vw, 80px); margin: 0; }
    .btn { display: inline-block; padding: 14px 30px; border-radius: 999px; background: var(--ink); color: var(--cream); text-decoration: none; }
    #set { padding: 90px 24px; background: var(--rose); text-align: center; }
    h2 { font-size: clamp(30px, 6vw, 56px); }
    ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; list-style: none; padding: 0; }
    li { padding: 30px; background: var(--cream); border-radius: 28px; }
    li strong { display: block; font-size: 26px; font-family: Georgia, serif; }
    .inside { max-width: 680px; margin: auto; padding: 90px 24px; }
    details { border-bottom: 1px solid var(--rose); }
    summary { padding: 20px 0; font-size: 20px; cursor: pointer; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Skin remembers kindness</h1>
      <p>Pressed from orange blossom, one bottle at a time.</p>
      <a class="btn" href="#set">Find yours</a>
    </div>
    <img src="photos/serum.jpg" alt="Amber glass bottle and a white jar on stone">
  </header>
  <section id="set">
    <h2>Three quiet steps</h2>
    <ol>
      <li><strong>Cleanse</strong> with rice water</li>
      <li><strong>Drop</strong> the serum on damp skin</li>
      <li><strong>Seal</strong> with the balm</li>
    </ol>
  </section>
  <section class="inside">
    <h2>What is inside</h2>
    <details name="inside"><summary>Neroli oil</summary><p>Calms red skin. From trees that are eighty years old.</p></details>
    <details name="inside"><summary>Squalane</summary><p>Made from sugar cane. Skin knows it already.</p></details>
  </section>
</body>
</html>` } },
  ],
};
