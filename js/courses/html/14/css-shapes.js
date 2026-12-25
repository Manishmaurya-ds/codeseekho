export default {
  id: 'css-shapes',
  title: { en: 'Shapes, masks and text around pictures', hi: 'Aakaar, mask aur picture ke chaaron taraf text' },
  blocks: [
    { en: `Boxes are not a must. Four tools cut and bend them:

| Tool | Does |
|---|---|
| \`clip-path\` | cuts out a shape: \`circle()\`, \`inset()\`, \`polygon()\`, \`path()\` |
| \`mask-image\` | makes parts see-through, softly: a gradient or a picture |
| \`shape-outside\` | lets the text flow around a round picture |
| \`mix-blend-mode\` | mixes an element with what is behind it |
| \`offset-path\` | moves something along a line you draw |

In \`polygon()\` every pair is a point: from left, from top. \`0 0\` is the upper left corner, \`100% 100%\` the lower right one.`, hi: `Box zaroori nahi. Chaar-paanch auzaar unhe kaatte aur modte hain:

| Auzaar | Kaam |
|---|---|
| \`clip-path\` | aakaar kaatta hai: \`circle()\`, \`inset()\`, \`polygon()\`, \`path()\` |
| \`mask-image\` | hisson ko dheere se transparent karta hai: gradient ya picture |
| \`shape-outside\` | text gol picture ke chaaron taraf behta hai |
| \`mix-blend-mode\` | element ko peeche wali cheez se milata hai |
| \`offset-path\` | kisi cheez ko tumhari khinchi line par chalata hai |

\`polygon()\` mein har jodi ek point hai: left se, upar se. \`0 0\` upar-left kona, \`100% 100%\` neeche-right.` },
    { title: { en: 'A wall of shapes', hi: 'Aakaaron ki deewar' }, code: `<style>
  .wall { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 14px; }
  .wall img { width: 100%; aspect-ratio: 1; object-fit: cover; }
  .hex { clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); }
  .star { clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); }
  .round { clip-path: circle(48%); }
  .slant { clip-path: polygon(20% 0, 100% 0, 80% 100%, 0 100%); }
  .fade { mask-image: radial-gradient(circle, black 45%, transparent 70%); }
  .stripes { mask-image: repeating-linear-gradient(90deg, black 0 14px, transparent 14px 20px); }
</style>
<div class="wall">
  <img class="hex" src="photos/sea.jpg" alt=""><img class="star" src="photos/beans.jpg" alt=""><img class="round" src="photos/cat.jpg" alt="">
  <img class="slant" src="photos/forest.jpg" alt=""><img class="fade" src="photos/watch.jpg" alt=""><img class="stripes" src="photos/shapes.jpg" alt="">
</div>` },
    { how: { en: `1. Six points make a hexagon, ten a star. The points run once around the shape.
2. A mask works with visibility: black keeps the picture, transparent takes it away, everything between is half visible.
3. \`clip-path\` has a hard edge, \`mask-image\` can have a soft one.`, hi: `1. Chhah point se hexagon, das se star. Points aakaar ke gird ek chakkar lagate hain.
2. Mask dikhne se chalta hai: black picture rakhta hai, transparent hata deta hai, beech ka aadha dikhta hai.
3. \`clip-path\` ka kinaara sakht hai, \`mask-image\` ka naram ho sakta hai.` } },
    { exercise: { task: { en: 'A triangle: `.t` is 200 × 180 pixels, `#e4572e`, cut to the points top middle, lower right, lower left: `polygon(50% 0, 100% 100%, 0 100%)`.', hi: 'Triangle: `.t` 200 × 180 pixel, `#e4572e`, points upar beech, neeche right, neeche left: `polygon(50% 0, 100% 100%, 0 100%)`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .t { width: 200px; height: 180px; background: #e4572e; clip-path: polygon(50% 0, 100% 100%, 0 100%); }\\n\\u003c/style>\\n\\u003cdiv class=\\"t\\">\\u003c/div>");', solution: `<style>
  .t { width: 200px; height: 180px; background: #e4572e; clip-path: polygon(50% 0, 100% 100%, 0 100%); }
</style>
<div class="t"></div>` } },
    { exercise: { task: { en: 'A section with a slanting lower edge: `.top` has the background `#0b3954`, 80 pixels of padding and is cut with `polygon(0 0, 100% 0, 100% 80%, 0 100%)`.', hi: 'Tirchhe neeche kinaare wala section: `.top` background `#0b3954`, padding 80 pixel, `polygon(0 0, 100% 0, 100% 80%, 0 100%)` se kata.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .top { background: #0b3954; padding: 80px; clip-path: polygon(0 0, 100% 0, 100% 80%, 0 100%); }\\n\\u003c/style>\\n\\u003cdiv class=\\"top\\">\\u003c/div>");', solution: `<style>
  .top { background: #0b3954; padding: 80px; clip-path: polygon(0 0, 100% 0, 100% 80%, 0 100%); }
</style>
<div class="top"></div>` } },
    { exercise: { task: { en: 'Text around a round photo: `img` floats left, is 160 × 160 pixels, a circle, has 20 pixels of margin on the right, and `shape-outside: circle(50%)`.', hi: 'Gol photo ke gird text: `img` left float, 160 × 160 pixel, gol, right margin 20 pixel, `shape-outside: circle(50%)`.' }, starter: `<img src="photos/moon.jpg" alt="The Moon">
<p>The Moon has no wind and no rain. A footprint in its dust stays for millions of years, just as it was made on the first day.</p>`, test: 'return same("\\u003cstyle>\\n  img { float: left; width: 160px; height: 160px; border-radius: 50%; margin-right: 20px; shape-outside: circle(50%); }\\n\\u003c/style>\\n\\u003cimg src=\\"photos/moon.jpg\\" alt=\\"The Moon\\">\\n\\u003cp>The Moon has no wind and no rain. A footprint in its dust stays for millions of years, just as it was made on the first day.\\u003c/p>");', solution: `<style>
  img { float: left; width: 160px; height: 160px; border-radius: 50%; margin-right: 20px; shape-outside: circle(50%); }
</style>
<img src="photos/moon.jpg" alt="The Moon">
<p>The Moon has no wind and no rain. A footprint in its dust stays for millions of years, just as it was made on the first day.</p>` } },
    { exercise: { task: { en: 'A photo that fades out below: `img` is 100% wide with `mask-image: linear-gradient(black 60%, transparent)`.', hi: 'Neeche dheere gayab hoti photo: `img` 100% chaudi, `mask-image: linear-gradient(black 60%, transparent)`.' }, starter: '<img src="photos/city.jpg" alt="City from above">', test: 'return same("\\u003cstyle>\\n  img { width: 100%; mask-image: linear-gradient(black 60%, transparent); }\\n\\u003c/style>\\n\\u003cimg src=\\"photos/city.jpg\\" alt=\\"City from above\\">");', solution: `<style>
  img { width: 100%; mask-image: linear-gradient(black 60%, transparent); }
</style>
<img src="photos/city.jpg" alt="City from above">` } },
    { exercise: { task: { en: 'Letters that turn around: the `h1` `CONTRAST` is `white` with `mix-blend-mode: difference` on a `div` whose background is `linear-gradient(90deg, black 50%, white 50%)`.', hi: 'Ulte rang ke akshar: `h1` `CONTRAST` `white`, `mix-blend-mode: difference`; uske `div` ka background `linear-gradient(90deg, black 50%, white 50%)`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  div { background: linear-gradient(90deg, black 50%, white 50%); }\\n  h1 { color: white; mix-blend-mode: difference; }\\n\\u003c/style>\\n\\u003cdiv>\\u003ch1>CONTRAST\\u003c/h1>\\u003c/div>");', solution: `<style>
  div { background: linear-gradient(90deg, black 50%, white 50%); }
  h1 { color: white; mix-blend-mode: difference; }
</style>
<div><h1>CONTRAST</h1></div>` } },
    { exercise: { task: { en: 'A ball that rolls along a curve: `.ball` is 30 × 30 pixels, a circle in `#ff3d81`, with `offset-path: path("M 20 80 Q 150 -40 280 80")` and the animation `go` (3 seconds, `infinite`, `alternate`) to `offset-distance: 100%`.', hi: 'Mod par ludhakti ball: `.ball` 30 × 30 pixel, gol, `#ff3d81`, `offset-path: path("M 20 80 Q 150 -40 280 80")`, animation `go` (3 second, `infinite`, `alternate`), `offset-distance: 100%` tak.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .ball { width: 30px; height: 30px; border-radius: 50%; background: #ff3d81; offset-path: path(\\"M 20 80 Q 150 -40 280 80\\"); animation: go 3s infinite alternate; }\\n  @keyframes go { to { offset-distance: 100%; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"ball\\">\\u003c/div>");', solution: `<style>
  .ball { width: 30px; height: 30px; border-radius: 50%; background: #ff3d81; offset-path: path("M 20 80 Q 150 -40 280 80"); animation: go 3s infinite alternate; }
  @keyframes go { to { offset-distance: 100%; } }
</style>
<div class="ball"></div>` } },
  ],
};
