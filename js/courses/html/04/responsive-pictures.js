export default {
  id: 'responsive-pictures',
  title: { en: 'Pictures for every screen: srcset and picture', hi: 'Har screen ke liye picture: srcset aur picture' },
  blocks: [
    { en: `A phone does not need a photo of 1200 pixels. With \`srcset\` you offer several sizes, and the browser takes the best one:

- \`srcset\` lists the files with their real width: \`hill-400.jpg 400w\`
- \`sizes\` says how wide the picture will be on the page

\`<picture>\` goes further: you decide yourself which picture is used, for example another crop for phones or a newer format.`, hi: `Phone ko 1200 pixel ki photo nahi chahiye. \`srcset\` se kai size do, browser sabse achha leta hai:

- \`srcset\` files aur unki asli chaudai batata hai: \`hill-400.jpg 400w\`
- \`sizes\` batata hai page par picture kitni chaudi hogi

\`<picture>\` aage jaata hai: tum khud tay karte ho kaunsi picture, jaise phone ke liye alag crop ya naya format.` },
    { title: { en: 'The browser chooses the size', hi: 'Browser size chunta hai' }, code: `<style> img { max-width: 100%; height: auto; } </style>
<img
  src="pics/hill-800.jpg"
  srcset="pics/hill-400.jpg 400w, pics/hill-800.jpg 800w, pics/hill-1200.jpg 1200w"
  sizes="(max-width: 600px) 100vw, 600px"
  alt="Two mountains with snow">` },
    { how: { en: `1. The number written on the picture shows which file you got. Try it on a phone and on a computer.
2. \`sizes\`: on screens up to 600 pixels the picture is as wide as the screen (\`100vw\`), otherwise 600 pixels.
3. A phone with a sharp display has 2 or 3 real pixels per CSS pixel, so it takes a bigger file than you might think.
4. \`src\` is for very old browsers.`, hi: `1. Picture par likha number batata hai kaunsi file mili. Phone aur computer par try karo.
2. \`sizes\`: 600 pixel tak ki screen par picture screen jitni chaudi (\`100vw\`), warna 600 pixel.
3. Saaf display wale phone mein har CSS pixel ke 2-3 asli pixel hote hain, isliye woh socha se badi file leta hai.
4. \`src\` bahut purane browsers ke liye.` } },
    { title: { en: 'You choose: another crop, another format', hi: 'Tum chuno: alag crop, alag format' }, code: `<style> img { max-width: 100%; height: auto; } </style>
<picture>
  <source media="(max-width: 500px)" srcset="pics/city-tall.jpg">
  <img src="pics/city.svg" alt="City at night" width="400" height="300">
</picture>
<picture>
  <source type="image/webp" srcset="pics/beach.webp">
  <img src="pics/beach.jpg" alt="Beach with a palm" width="400" height="300">
</picture>` },
    { how: { en: `1. The browser goes through the \`source\` lines from top to bottom and takes the first that fits.
2. First picture: narrow screens get a tall version.
3. Second picture: browsers that know WebP get the smaller file, all others the JPEG.
4. \`<img>\` stands last and is always needed: it holds \`alt\` and the size, and it is the element you style.`, hi: `1. Browser \`source\` lines upar se neeche dekhta hai aur pehli jo fit ho woh leta hai.
2. Pehli picture: patli screen ko lambi version.
3. Doosri picture: WebP jaanne wale browser chhoti file lete hain, baaki JPEG.
4. \`<img>\` aakhri aur hamesha zaroori: usme \`alt\` aur size hai, aur style bhi usi par lagta hai.` } },
    { en: '**Background or `<img>`?** If the picture belongs to the content (a product, a news photo), use `<img>`. If it is only mood, use CSS: `background: url(photo.jpg) center / cover no-repeat;`. `repeat` tiles a small picture, `cover` fills the box, `contain` shows all of it.', hi: '**Background ya `<img>`?** Picture content ka hissa ho (product, news photo) toh `<img>`. Sirf mahaul ho toh CSS: `background: url(photo.jpg) center / cover no-repeat;`. `repeat` chhoti picture dohrata hai, `cover` box bharta hai, `contain` poori dikhata hai.' },
    { quiz: [{ q: { en: '? What does `800w` in `srcset` mean?', hi: '`srcset` mein `800w` ka matlab?' }, options: [{ en: 'Show it 800 pixels wide', hi: '800 pixel chauda dikhao' }, { en: 'The file is 800 pixels wide', hi: 'File 800 pixel chaudi hai' }, { en: 'For screens of 800 pixels', hi: '800 pixel screen ke liye' }, '800 kilobytes'], answer: 1, why: { en: 'The browser does the sums itself.', hi: 'Hisaab browser khud karta hai.' } }, { q: { en: '? Which element must always stand inside `<picture>`?', hi: '`<picture>` ke andar kaunsa element hamesha chahiye?' }, options: ['`<source>`', '`<figure>`', '`<img>`', '`<a>`'], answer: 2, why: { en: 'Without `<img>` nothing is shown.', hi: '`<img>` ke bina kuch nahi dikhta.' } }, { q: { en: '? When is a CSS background right?', hi: 'CSS background kab sahi hai?' }, options: [{ en: 'For a product photo', hi: 'Product photo ke liye' }, { en: 'For a pattern behind the text', hi: 'Text ke peeche pattern ke liye' }, { en: 'For a chart', hi: 'Chart ke liye' }, { en: 'For a logo with a link', hi: 'Link wale logo ke liye' }], answer: 1, why: { en: 'Backgrounds have no `alt`, so nothing important may be in them.', hi: 'Background ka `alt` nahi hota, isliye usme zaroori cheez na ho.' } }] },
    { exercise: { task: { en: 'Offer three files for this image with `srcset`: `pics/hill-400.jpg` (400), `pics/hill-800.jpg` (800), `pics/hill-1200.jpg` (1200), in this order.', hi: 'Is image ke liye `srcset` mein teen files do: `pics/hill-400.jpg` (400), `pics/hill-800.jpg` (800), `pics/hill-1200.jpg` (1200), isi order mein.' }, starter: '<img src="pics/hill-800.jpg" alt="Hills">', test: 'return same("\\u003cimg src=\\"pics/hill-800.jpg\\" srcset=\\"pics/hill-400.jpg 400w, pics/hill-800.jpg 800w, pics/hill-1200.jpg 1200w\\" alt=\\"Hills\\">");', solution: '<img src="pics/hill-800.jpg" srcset="pics/hill-400.jpg 400w, pics/hill-800.jpg 800w, pics/hill-1200.jpg 1200w" alt="Hills">' } },
    { exercise: { task: { en: 'Add `sizes`: on screens up to 700 pixels `100vw`, otherwise `50vw`.', hi: '`sizes` jodo: 700 pixel tak ki screen par `100vw`, warna `50vw`.' }, starter: '<img src="pics/hill-800.jpg" srcset="pics/hill-400.jpg 400w, pics/hill-800.jpg 800w" alt="Hills">', test: 'return same("\\u003cimg src=\\"pics/hill-800.jpg\\" srcset=\\"pics/hill-400.jpg 400w, pics/hill-800.jpg 800w\\" sizes=\\"(max-width: 700px) 100vw, 50vw\\" alt=\\"Hills\\">");', solution: '<img src="pics/hill-800.jpg" srcset="pics/hill-400.jpg 400w, pics/hill-800.jpg 800w" sizes="(max-width: 700px) 100vw, 50vw" alt="Hills">' } },
    { exercise: { task: { en: 'For icons of fixed size there is a simpler form: `1x` and `2x`. Give `pics/hill-400.jpg` for normal and `pics/hill-800.jpg` for sharp screens.', hi: 'Fixed size ke liye aasaan roop: `1x` aur `2x`. Normal screen ke liye `pics/hill-400.jpg`, saaf screen ke liye `pics/hill-800.jpg` do.' }, starter: '<img src="pics/hill-400.jpg" alt="Hills" width="400">', test: 'return same("\\u003cimg src=\\"pics/hill-400.jpg\\" srcset=\\"pics/hill-400.jpg 1x, pics/hill-800.jpg 2x\\" alt=\\"Hills\\" width=\\"400\\">");', solution: '<img src="pics/hill-400.jpg" srcset="pics/hill-400.jpg 1x, pics/hill-800.jpg 2x" alt="Hills" width="400">' } },
    { exercise: { task: { en: 'Write a `picture`: browsers that know WebP get `pics/beach.webp`, all others `pics/beach.jpg` with the alternative text `Palm beach`.', hi: '`picture` likho: WebP jaanne wale browser ko `pics/beach.webp`, baaki ko `pics/beach.jpg`, alternative text `Palm beach`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpicture>\\n  \\u003csource type=\\"image/webp\\" srcset=\\"pics/beach.webp\\">\\n  \\u003cimg src=\\"pics/beach.jpg\\" alt=\\"Palm beach\\">\\n\\u003c/picture>");', solution: `<picture>
  <source type="image/webp" srcset="pics/beach.webp">
  <img src="pics/beach.jpg" alt="Palm beach">
</picture>` } },
    { exercise: { task: { en: 'Phones up to 480 pixels should get `pics/city-tall.jpg`. Everybody else gets `pics/city.svg` (alternative text `Night city`).', hi: '480 pixel tak ke phone ko `pics/city-tall.jpg` mile. Baaki sab ko `pics/city.svg` (alternative text `Night city`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpicture>\\n  \\u003csource media=\\"(max-width: 480px)\\" srcset=\\"pics/city-tall.jpg\\">\\n  \\u003cimg src=\\"pics/city.svg\\" alt=\\"Night city\\">\\n\\u003c/picture>");', solution: `<picture>
  <source media="(max-width: 480px)" srcset="pics/city-tall.jpg">
  <img src="pics/city.svg" alt="Night city">
</picture>` } },
    { exercise: { task: { en: 'The picture never appears. Something is missing in this `picture`: add `pics/mango.png` with the alternative text `Mango`.', hi: 'Picture kabhi nahi dikhti. Is `picture` mein kuch nahi hai: `pics/mango.png` alternative text `Mango` ke saath jodo.' }, starter: `<picture>
  <source type="image/svg+xml" srcset="pics/mango.svg">
</picture>`, test: 'return same("\\u003cpicture>\\n  \\u003csource type=\\"image/svg+xml\\" srcset=\\"pics/mango.svg\\">\\n  \\u003cimg src=\\"pics/mango.png\\" alt=\\"Mango\\">\\n\\u003c/picture>");', solution: `<picture>
  <source type="image/svg+xml" srcset="pics/mango.svg">
  <img src="pics/mango.png" alt="Mango">
</picture>` } },
    { exercise: { task: { en: 'Give the page a tiled background with `pics/pattern.svg` (rule for `body`, `background-image`).', hi: 'Page ko `pics/pattern.svg` ka dohraya background do (`body` rule, `background-image`).' }, starter: `<style>

</style>
<h1>Craft fair</h1>`, test: 'return same("\\u003cstyle>\\n  body { background-image: url(pics/pattern.svg); }\\n\\u003c/style>\\n\\u003ch1>Craft fair\\u003c/h1>");', solution: `<style>
  body { background-image: url(pics/pattern.svg); }
</style>
<h1>Craft fair</h1>` } },
    { exercise: { task: { en: 'Fill `.hero` with the photo `photos/hills-fog.jpg`: centred and `cover`, not repeated. The height is 260 pixels.', hi: '`.hero` ko photo `photos/hills-fog.jpg` se bharo: beech mein, `cover`, dohraye nahi. Height 260 pixel.' }, starter: `<style>

</style>
<div class="hero"></div>`, test: 'return same("\\u003cstyle>\\n  .hero { height: 260px; background: url(photos/hills-fog.jpg) center / cover no-repeat; }\\n\\u003c/style>\\n\\u003cdiv class=\\"hero\\">\\u003c/div>");', solution: `<style>
  .hero { height: 260px; background: url(photos/hills-fog.jpg) center / cover no-repeat; }
</style>
<div class="hero"></div>` } },
  ],
};
