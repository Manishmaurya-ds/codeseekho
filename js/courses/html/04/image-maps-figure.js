export default {
  id: 'image-maps-figure',
  title: { en: 'Figures, image maps and icons', hi: 'Figure, image map aur icon' },
  blocks: [
    { en: `\`<figure>\` keeps a picture and its caption \`<figcaption>\` together. It also fits charts, code and quotations.

An **image map** makes parts of one picture clickable. \`usemap="#rooms"\` on the image points to \`<map name="rooms">\`. Each \`<area>\` has a shape and coordinates in pixels, counted from the top left corner:

- \`rect\`: left, top, right, bottom
- \`circle\`: centre x, centre y, radius
- \`poly\`: the corners one after the other`, hi: `\`<figure>\` picture aur uske caption \`<figcaption>\` ko saath rakhta hai. Chart, code aur quote ke liye bhi.

**Image map** ek picture ke hisson ko clickable banata hai. Image par \`usemap="#rooms"\` \`<map name="rooms">\` ki taraf ishaara karta hai. Har \`<area>\` ki shape aur pixels mein coordinates hote hain, upar-left kone se:

- \`rect\`: left, upar, right, neeche
- \`circle\`: centre x, centre y, radius
- \`poly\`: kone ek ke baad ek` },
    { title: { en: 'A photo with a caption', hi: 'Caption wali photo' }, code: `<style>
  figure { margin: 0; max-width: 420px; }
  figure img { width: 100%; border-radius: 14px; display: block; }
  figcaption { font: italic 15px Georgia, serif; color: #6b6259; margin-top: 8px; }
</style>
<figure>
  <img src="photos/cameras.jpg" alt="Two old cameras on a wooden table">
  <figcaption>Two cameras from my grandfather's shop</figcaption>
</figure>` },
    { how: { en: `\`alt\` says what is in the picture, \`figcaption\` tells the story that everybody should read. Don't write the same text twice.`, hi: '`alt` batata hai picture mein kya hai, `figcaption` woh kahani hai jo sab padhein. Ek hi text do baar mat likho.' } },
    { title: { en: 'Tap on a room', hi: 'Kamre par tap karo' }, code: `<img src="pics/rooms.svg" alt="Plan of a flat" width="400" height="240" usemap="#flat">
<map name="flat">
  <area shape="rect" coords="10,10,190,140" href="#bedroom" alt="Bedroom">
  <area shape="rect" coords="190,10,390,140" href="#kitchen" alt="Kitchen">
  <area shape="rect" coords="10,140,260,230" href="#hall" alt="Hall">
  <area shape="rect" coords="260,140,390,230" href="#bath" alt="Bath">
</map>
<h3 id="bedroom">Bedroom: 12 m²</h3>
<h3 id="kitchen">Kitchen: 14 m²</h3>
<h3 id="hall">Hall: 18 m²</h3>
<h3 id="bath">Bath: 6 m²</h3>` },
    { how: { en: `1. The name in \`usemap\` has a \`#\`, the name of the map has none.
2. The bedroom goes from the point (10, 10) to (190, 140).
3. Each area is a link, so it needs its own \`alt\`.`, hi: `1. \`usemap\` ke naam mein \`#\` hai, map ke naam mein nahi.
2. Bedroom point (10, 10) se (190, 140) tak hai.
3. Har area ek link hai, isliye uska apna \`alt\` chahiye.` } },
    { warn: { en: 'The coordinates count real pixels. If the picture shrinks on a phone, the areas no longer fit. For flexible pictures use SVG links or absolutely placed links instead.', hi: 'Coordinates asli pixels ginte hain. Phone par picture chhoti ho toh areas fit nahi hote. Badalne wali pictures ke liye SVG links ya absolute links use karo.' } },
    { h: { en: 'The icon in the tab', hi: 'Tab ka icon' } },
    { en: 'The small icon in the browser tab is the **favicon**. Put it in the head: `<link rel="icon" href="favicon.svg" type="image/svg+xml">`. SVG or PNG with 32 × 32 pixels work well. For the home screen of an iPhone add `<link rel="apple-touch-icon" href="icon-180.png">`.', hi: 'Browser tab ka chhota icon **favicon** hai. Head mein daalo: `<link rel="icon" href="favicon.svg" type="image/svg+xml">`. SVG ya 32 × 32 pixel PNG achhe hain. iPhone home screen ke liye `<link rel="apple-touch-icon" href="icon-180.png">` jodo.' },
    { title: { en: 'An emoji as favicon', hi: 'Emoji ka favicon' }, code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Fruit shop</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🥭</text></svg>">
</head>
<body>
  <p>Look at the tab above.</p>
</body>
</html>` },
    { how: { en: 'A small trick without any file: an SVG with an emoji written directly into the address.', hi: 'Bina file ka chhota trick: address mein seedha emoji wala SVG.' } },
    { quiz: [{ q: { en: '? What is `figcaption` for?', hi: '`figcaption` kis liye?' }, options: [{ en: 'For blind people only', hi: 'Sirf andhe logon ke liye' }, { en: 'A visible text that belongs to the figure', hi: 'Figure ka dikhne wala text' }, { en: 'The file name', hi: 'File ka naam' }, { en: 'The border', hi: 'Border' }], answer: 1, why: { en: '`alt` is the invisible description.', hi: '`alt` na dikhne wala varnan hai.' } }, { q: { en: '? `<area shape="circle" coords="100,80,30">`: what is 30?', hi: '`<area shape="circle" coords="100,80,30">`: 30 kya hai?' }, options: ['x', 'y', { en: 'The radius', hi: 'Radius' }, { en: 'The width', hi: 'Chaudai' }], answer: 2, why: { en: 'Centre (100, 80), radius 30.', hi: 'Centre (100, 80), radius 30.' } }] },
    { exercise: { task: { en: 'Put this photo into a `figure` with the caption `Morning at sea`.', hi: 'Is photo ko `figure` mein daalo, caption `Morning at sea`.' }, starter: '<img src="photos/sea.jpg" alt="Calm grey sea" width="300">', test: 'return same("\\u003cfigure>\\n  \\u003cimg src=\\"photos/sea.jpg\\" alt=\\"Calm grey sea\\" width=\\"300\\">\\n  \\u003cfigcaption>Morning at sea\\u003c/figcaption>\\n\\u003c/figure>");', solution: `<figure>
  <img src="photos/sea.jpg" alt="Calm grey sea" width="300">
  <figcaption>Morning at sea</figcaption>
</figure>` } },
    { exercise: { task: { en: 'A figure can hold code too. Write a `figure` with `pre` containing `print("Hi")` and the caption `Our first program`.', hi: 'Figure mein code bhi ho sakta hai. `figure` likho jisme `pre` mein `print("Hi")` aur caption `Our first program` ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfigure>\\n  \\u003cpre>print(\\"Hi\\")\\u003c/pre>\\n  \\u003cfigcaption>Our first program\\u003c/figcaption>\\n\\u003c/figure>");', solution: `<figure>
  <pre>print("Hi")</pre>
  <figcaption>Our first program</figcaption>
</figure>` } },
    { exercise: { task: { en: 'The map has no effect. Connect the image with the map (two small mistakes).', hi: 'Map ka asar nahi. Image ko map se jodo (do chhoti galtiyan).' }, starter: `<img src="pics/rooms.svg" alt="Plan" width="400" height="240" usemap="plan">
<map name="#plan">
  <area shape="rect" coords="10,10,190,140" href="#bed" alt="Bedroom">
</map>`, test: 'return same("\\u003cimg src=\\"pics/rooms.svg\\" alt=\\"Plan\\" width=\\"400\\" height=\\"240\\" usemap=\\"#plan\\">\\n\\u003cmap name=\\"plan\\">\\n  \\u003carea shape=\\"rect\\" coords=\\"10,10,190,140\\" href=\\"#bed\\" alt=\\"Bedroom\\">\\n\\u003c/map>");', solution: `<img src="pics/rooms.svg" alt="Plan" width="400" height="240" usemap="#plan">
<map name="plan">
  <area shape="rect" coords="10,10,190,140" href="#bed" alt="Bedroom">
</map>` } },
    { exercise: { task: { en: 'Add an area for the kitchen to the map: a rectangle from (190, 10) to (390, 140), link `#kitchen`, alternative text `Kitchen`.', hi: 'Map mein kitchen ka area jodo: (190, 10) se (390, 140) tak rectangle, link `#kitchen`, alternative text `Kitchen`.' }, starter: `<img src="pics/rooms.svg" alt="Plan" width="400" height="240" usemap="#m">
<map name="m">
</map>`, test: 'return same("\\u003cimg src=\\"pics/rooms.svg\\" alt=\\"Plan\\" width=\\"400\\" height=\\"240\\" usemap=\\"#m\\">\\n\\u003cmap name=\\"m\\">\\n  \\u003carea shape=\\"rect\\" coords=\\"190,10,390,140\\" href=\\"#kitchen\\" alt=\\"Kitchen\\">\\n\\u003c/map>");', solution: `<img src="pics/rooms.svg" alt="Plan" width="400" height="240" usemap="#m">
<map name="m">
  <area shape="rect" coords="190,10,390,140" href="#kitchen" alt="Kitchen">
</map>` } },
    { exercise: { task: { en: 'Make the sun in `pics/mountain.svg` clickable: a circle with the centre (320, 64) and radius 30, link `#sun`, alternative text `Sun`. The map is called `sky`, the image has the alternative text `Mountains`, width `400` and height `300`.', hi: '`pics/mountain.svg` ka suraj clickable banao: circle, centre (320, 64), radius 30, link `#sun`, alternative text `Sun`. Map ka naam `sky`, image ka alternative text `Mountains`, width `400`, height `300`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"pics/mountain.svg\\" alt=\\"Mountains\\" width=\\"400\\" height=\\"300\\" usemap=\\"#sky\\">\\n\\u003cmap name=\\"sky\\">\\n  \\u003carea shape=\\"circle\\" coords=\\"320,64,30\\" href=\\"#sun\\" alt=\\"Sun\\">\\n\\u003c/map>");', solution: `<img src="pics/mountain.svg" alt="Mountains" width="400" height="300" usemap="#sky">
<map name="sky">
  <area shape="circle" coords="320,64,30" href="#sun" alt="Sun">
</map>` } },
    { exercise: { task: { en: 'Give this page the favicon `pics/logo.svg` of the type `image/svg+xml`. Put the line below the title.', hi: 'Is page ko favicon `pics/logo.svg` do, type `image/svg+xml`. Line title ke neeche.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Code club</title>
</head>
<body>
  <h1>Code club</h1>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Code club\\u003c/title>\\n  \\u003clink rel=\\"icon\\" href=\\"pics/logo.svg\\" type=\\"image/svg+xml\\">\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>Code club\\u003c/h1>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Code club</title>
  <link rel="icon" href="pics/logo.svg" type="image/svg+xml">
</head>
<body>
  <h1>Code club</h1>
</body>
</html>` } },
    { exercise: { task: { en: 'Good titles name the page first, then the site. Set the title to `Contact - Sharma Sweets`.', hi: 'Achhe title mein pehle page, phir site. Title `Contact - Sharma Sweets` karo.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Untitled</title>
</head>
<body>
  <h1>Contact</h1>
</body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Contact - Sharma Sweets\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>Contact\\u003c/h1>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Contact - Sharma Sweets</title>
</head>
<body>
  <h1>Contact</h1>
</body>
</html>` } },
    { exercise: { task: { en: 'Write two figures side by side in meaning: `photos/ring.jpg` (`Diamond ring`) with the caption `Before: a drawing. After: this ring.` and `photos/watch.jpg` (`Gold watch`) with the caption `Finished in ninety days`. Both 240 wide.', hi: 'Do figures likho: `photos/ring.jpg` (`Diamond ring`), caption `Before: a drawing. After: this ring.` aur `photos/watch.jpg` (`Gold watch`), caption `Finished in ninety days`. Dono width 240.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfigure>\\n  \\u003cimg src=\\"photos/ring.jpg\\" alt=\\"Diamond ring\\" width=\\"240\\">\\n  \\u003cfigcaption>Before: a drawing. After: this ring.\\u003c/figcaption>\\n\\u003c/figure>\\n\\u003cfigure>\\n  \\u003cimg src=\\"photos/watch.jpg\\" alt=\\"Gold watch\\" width=\\"240\\">\\n  \\u003cfigcaption>Finished in ninety days\\u003c/figcaption>\\n\\u003c/figure>");', solution: `<figure>
  <img src="photos/ring.jpg" alt="Diamond ring" width="240">
  <figcaption>Before: a drawing. After: this ring.</figcaption>
</figure>
<figure>
  <img src="photos/watch.jpg" alt="Gold watch" width="240">
  <figcaption>Finished in ninety days</figcaption>
</figure>` } },
  ],
};
