export default {
  id: 'practice-layout',
  title: { en: 'Practice: layout', hi: 'Practice: layout' },
  blocks: [
    { en: `A solved task: "Header with the name on the left and a button on the right, both at the same height."

1. Two children side by side: the parent gets \`display: flex\`.
2. One left, one right: \`justify-content: space-between\`.
3. Same height: \`align-items: center\`.`, hi: `Solve kiya task: "Header mein naam left, button right, dono ek height par."

1. Do bachche saath-saath: parent ko \`display: flex\`.
2. Ek left, ek right: \`justify-content: space-between\`.
3. Ek height: \`align-items: center\`.` },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: `<style>
  header { display: flex; justify-content: space-between; align-items: center; }
</style>
<header><h2>Tamba Kitchenware</h2><button>Bag</button></header>` },
    { exercise: { task: { en: 'Links in a row with a gap of 30 pixels (`nav`).', hi: 'Links ek row mein, gap 30 pixel (`nav`).' }, starter: `<style>

</style>
<nav><a href="#1">One</a><a href="#2">Two</a><a href="#3">Three</a></nav>`, test: 'return same("\\u003cstyle>\\n  nav { display: flex; gap: 30px; }\\n\\u003c/style>\\n\\u003cnav>\\u003ca href=\\"#1\\">One\\u003c/a>\\u003ca href=\\"#2\\">Two\\u003c/a>\\u003ca href=\\"#3\\">Three\\u003c/a>\\u003c/nav>");', solution: `<style>
  nav { display: flex; gap: 30px; }
</style>
<nav><a href="#1">One</a><a href="#2">Two</a><a href="#3">Three</a></nav>` } },
    { exercise: { task: { en: 'Push the last link to the right edge: `nav` is flex, `a:last-child` gets `margin-left: auto`.', hi: 'Aakhri link right kinaare: `nav` flex, `a:last-child` ko `margin-left: auto`.' }, starter: `<style>

</style>
<nav><a href="#1">Home</a><a href="#2">Shop</a><a href="#3">Log in</a></nav>`, test: 'return same("\\u003cstyle>\\n  nav { display: flex; }\\n  a:last-child { margin-left: auto; }\\n\\u003c/style>\\n\\u003cnav>\\u003ca href=\\"#1\\">Home\\u003c/a>\\u003ca href=\\"#2\\">Shop\\u003c/a>\\u003ca href=\\"#3\\">Log in\\u003c/a>\\u003c/nav>");', solution: `<style>
  nav { display: flex; }
  a:last-child { margin-left: auto; }
</style>
<nav><a href="#1">Home</a><a href="#2">Shop</a><a href="#3">Log in</a></nav>` } },
    { exercise: { task: { en: 'The middle box takes twice as much room as the others: `.a` and `.c` `flex: 1`, `.b` `flex: 2`, in the flex box `.row`.', hi: 'Beech ka dabba doosron se do guna: `.a` aur `.c` `flex: 1`, `.b` `flex: 2`, flex box `.row` mein.' }, starter: `<style>
  .row div { background: khaki; padding: 10px; }
</style>
<div class="row"><div class="a">a</div><div class="b">b</div><div class="c">c</div></div>`, test: 'return same("\\u003cstyle>\\n  .row div { background: khaki; padding: 10px; }\\n  .row { display: flex; }\\n  .a, .c { flex: 1; }\\n  .b { flex: 2; }\\n\\u003c/style>\\n\\u003cdiv class=\\"row\\">\\u003cdiv class=\\"a\\">a\\u003c/div>\\u003cdiv class=\\"b\\">b\\u003c/div>\\u003cdiv class=\\"c\\">c\\u003c/div>\\u003c/div>");', solution: `<style>
  .row div { background: khaki; padding: 10px; }
  .row { display: flex; }
  .a, .c { flex: 1; }
  .b { flex: 2; }
</style>
<div class="row"><div class="a">a</div><div class="b">b</div><div class="c">c</div></div>` } },
    { exercise: { task: { en: 'Turn the order around without touching the HTML: `flex-direction: row-reverse`.', hi: 'HTML chhue bina order ulta karo: `flex-direction: row-reverse`.' }, starter: `<style>
  .row { display: flex; }
</style>
<div class="row"><b>1</b><b>2</b><b>3</b></div>`, test: 'return same("\\u003cstyle>\\n  .row { display: flex; flex-direction: row-reverse; }\\n\\u003c/style>\\n\\u003cdiv class=\\"row\\">\\u003cb>1\\u003c/b>\\u003cb>2\\u003c/b>\\u003cb>3\\u003c/b>\\u003c/div>");', solution: `<style>
  .row { display: flex; flex-direction: row-reverse; }
</style>
<div class="row"><b>1</b><b>2</b><b>3</b></div>` } },
    { exercise: { task: { en: 'A footer that stays at the bottom, even on a short page: `body` is a flex column at least 100vh high with margin 0, `main` gets `flex: 1`.', hi: 'Chhote page par bhi neeche rehne wala footer: `body` flex column, kam se kam 100vh, margin 0, `main` ko `flex: 1`.' }, starter: `<style>

</style>
<header>Top</header><main>Short text</main><footer>Bottom</footer>`, test: 'return same("\\u003cstyle>\\n  body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; }\\n  main { flex: 1; }\\n\\u003c/style>\\n\\u003cheader>Top\\u003c/header>\\u003cmain>Short text\\u003c/main>\\u003cfooter>Bottom\\u003c/footer>");', solution: `<style>
  body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; }
  main { flex: 1; }
</style>
<header>Top</header><main>Short text</main><footer>Bottom</footer>` } },
    { exercise: { task: { en: 'Four boxes in two columns, gap 12 pixels (grid `.four`).', hi: 'Chaar dabbe do columns mein, gap 12 pixel (grid `.four`).' }, starter: `<style>
  .four div { background: lightcyan; padding: 20px; }
</style>
<div class="four"><div>1</div><div>2</div><div>3</div><div>4</div></div>`, test: 'return same("\\u003cstyle>\\n  .four div { background: lightcyan; padding: 20px; }\\n  .four { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"four\\">\\u003cdiv>1\\u003c/div>\\u003cdiv>2\\u003c/div>\\u003cdiv>3\\u003c/div>\\u003cdiv>4\\u003c/div>\\u003c/div>");', solution: `<style>
  .four div { background: lightcyan; padding: 20px; }
  .four { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
</style>
<div class="four"><div>1</div><div>2</div><div>3</div><div>4</div></div>` } },
    { exercise: { task: { en: 'Side bar of 200 pixels and the rest for the content, from 700 pixels on; below that one column. Box: `.app`.', hi: '700 pixel se: 200 pixel side bar aur baaki content; usse chhoti par ek column. Box: `.app`.' }, starter: `<style>
  .app { display: grid; }
</style>
<div class="app"><aside>Menu</aside><main>Mail</main></div>`, test: 'return same("\\u003cstyle>\\n  .app { display: grid; }\\n  @media (min-width: 700px) {\\n    .app { grid-template-columns: 200px 1fr; }\\n  }\\n\\u003c/style>\\n\\u003cdiv class=\\"app\\">\\u003caside>Menu\\u003c/aside>\\u003cmain>Mail\\u003c/main>\\u003c/div>");', solution: `<style>
  .app { display: grid; }
  @media (min-width: 700px) {
    .app { grid-template-columns: 200px 1fr; }
  }
</style>
<div class="app"><aside>Menu</aside><main>Mail</main></div>` } },
    { exercise: { task: { en: 'Put the badge into the top right corner of the card: `.card` `position: relative`, `.badge` `position: absolute`, `top: 10px`, `right: 10px`.', hi: 'Badge card ke upar-right kone mein: `.card` `position: relative`, `.badge` `position: absolute`, `top: 10px`, `right: 10px`.' }, starter: `<style>
  .card { height: 100px; background: beige; }
  .badge { background: red; color: white; }
</style>
<div class="card"><span class="badge">New</span></div>`, test: 'return same("\\u003cstyle>\\n  .card { height: 100px; background: beige; position: relative; }\\n  .badge { background: red; color: white; position: absolute; top: 10px; right: 10px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"card\\">\\u003cspan class=\\"badge\\">New\\u003c/span>\\u003c/div>");', solution: `<style>
  .card { height: 100px; background: beige; position: relative; }
  .badge { background: red; color: white; position: absolute; top: 10px; right: 10px; }
</style>
<div class="card"><span class="badge">New</span></div>` } },
    { exercise: { task: { en: 'A round button that always stays in the bottom right corner: `.chat` `position: fixed`, 20 pixels from right and bottom, 60 × 60, a circle, `seagreen`.', hi: 'Hamesha neeche-right rehne wala gol button: `.chat` `position: fixed`, right aur neeche se 20 pixel, 60 × 60, gola, `seagreen`.' }, starter: `<style>

</style>
<a class="chat" href="https://wa.me/919800000000" aria-label="Chat"></a>`, test: 'return same("\\u003cstyle>\\n  .chat { position: fixed; right: 20px; bottom: 20px; width: 60px; height: 60px; border-radius: 50%; background: seagreen; }\\n\\u003c/style>\\n\\u003ca class=\\"chat\\" href=\\"https://wa.me/919800000000\\" aria-label=\\"Chat\\">\\u003c/a>");', solution: `<style>
  .chat { position: fixed; right: 20px; bottom: 20px; width: 60px; height: 60px; border-radius: 50%; background: seagreen; }
</style>
<a class="chat" href="https://wa.me/919800000000" aria-label="Chat"></a>` } },
    { exercise: { task: { en: 'A sticky menu: `nav` stays at the top while scrolling (`position: sticky`, `top: 0`), background `white`, `z-index: 10`.', hi: 'Chipka menu: scroll par `nav` upar rahe (`position: sticky`, `top: 0`), background `white`, `z-index: 10`.' }, starter: `<style>

</style>
<nav>Menu</nav>
<p style="height: 900px">Long page</p>`, test: 'return same("\\u003cstyle>\\n  nav { position: sticky; top: 0; background: white; z-index: 10; }\\n\\u003c/style>\\n\\u003cnav>Menu\\u003c/nav>\\n\\u003cp style=\\"height: 900px\\">Long page\\u003c/p>");', solution: `<style>
  nav { position: sticky; top: 0; background: white; z-index: 10; }
</style>
<nav>Menu</nav>
<p style="height: 900px">Long page</p>` } },
    { exercise: { task: { en: 'Centre a login box in the middle of the screen with grid: `body` `display: grid`, `place-items: center`, `min-height: 100vh`, margin 0.', hi: 'Grid se login box screen ke beech: `body` `display: grid`, `place-items: center`, `min-height: 100vh`, margin 0.' }, starter: `<style>

</style>
<form><input aria-label="User"> <button>Log in</button></form>`, test: 'return same("\\u003cstyle>\\n  body { display: grid; place-items: center; min-height: 100vh; margin: 0; }\\n\\u003c/style>\\n\\u003cform>\\u003cinput aria-label=\\"User\\"> \\u003cbutton>Log in\\u003c/button>\\u003c/form>");', solution: `<style>
  body { display: grid; place-items: center; min-height: 100vh; margin: 0; }
</style>
<form><input aria-label="User"> <button>Log in</button></form>` } },
    { exercise: { task: { en: 'Text over a picture: `figure` `position: relative` and margin 0, `figcaption` `position: absolute`, `left: 0`, `right: 0`, `bottom: 0`, 14 pixels of padding, `white` on `rgb(0 0 0 / 55%)`; `img` 100% wide and a block.', hi: 'Picture par text: `figure` `position: relative`, margin 0; `figcaption` `position: absolute`, `left: 0`, `right: 0`, `bottom: 0`, padding 14, `rgb(0 0 0 / 55%)` par `white`; `img` 100% chaudi block.' }, starter: `<style>

</style>
<figure><img src="photos/city.jpg" alt="City from above"><figcaption>Rush hour</figcaption></figure>`, test: 'return same("\\u003cstyle>\\n  figure { position: relative; margin: 0; }\\n  figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 14px; color: white; background: rgb(0 0 0 / 55%); }\\n  img { width: 100%; display: block; }\\n\\u003c/style>\\n\\u003cfigure>\\u003cimg src=\\"photos/city.jpg\\" alt=\\"City from above\\">\\u003cfigcaption>Rush hour\\u003c/figcaption>\\u003c/figure>");', solution: `<style>
  figure { position: relative; margin: 0; }
  figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 14px; color: white; background: rgb(0 0 0 / 55%); }
  img { width: 100%; display: block; }
</style>
<figure><img src="photos/city.jpg" alt="City from above"><figcaption>Rush hour</figcaption></figure>` } },
    { exercise: { task: { en: `A row that scrolls sideways: \`.strip\` flex, gap 10 pixels, \`overflow-x: auto\`; its images don't shrink (\`flex-shrink: 0\`) and are 200 pixels wide.`, hi: 'Side mein scroll hone wali row: `.strip` flex, gap 10, `overflow-x: auto`; images chhoti na hon (`flex-shrink: 0`), 200 pixel chaudi.' }, starter: `<style>

</style>
<div class="strip"><img src="photos/sea.jpg" alt="Sea"><img src="photos/larch.jpg" alt="Trees"><img src="photos/city.jpg" alt="City"></div>`, test: 'return same("\\u003cstyle>\\n  .strip { display: flex; gap: 10px; overflow-x: auto; }\\n  .strip img { flex-shrink: 0; width: 200px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"strip\\">\\u003cimg src=\\"photos/sea.jpg\\" alt=\\"Sea\\">\\u003cimg src=\\"photos/larch.jpg\\" alt=\\"Trees\\">\\u003cimg src=\\"photos/city.jpg\\" alt=\\"City\\">\\u003c/div>");', solution: `<style>
  .strip { display: flex; gap: 10px; overflow-x: auto; }
  .strip img { flex-shrink: 0; width: 200px; }
</style>
<div class="strip"><img src="photos/sea.jpg" alt="Sea"><img src="photos/larch.jpg" alt="Trees"><img src="photos/city.jpg" alt="City"></div>` } },
    { exercise: { task: { en: 'A bento with one tall box: `.g` has 3 equal columns and 10 pixels of gap, `.tall` is two rows high, `.wide` two columns wide.', hi: 'Ek lambe dabbe wala bento: `.g` 3 barabar columns, gap 10; `.tall` do rows, `.wide` do columns.' }, starter: `<style>
  .g div { background: #dfe7fd; padding: 16px; border-radius: 12px; }
</style>
<div class="g"><div class="tall">A</div><div class="wide">B</div><div>C</div><div>D</div></div>`, test: 'return same("\\u003cstyle>\\n  .g div { background: #dfe7fd; padding: 16px; border-radius: 12px; }\\n  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\\n  .tall { grid-row: span 2; }\\n  .wide { grid-column: span 2; }\\n\\u003c/style>\\n\\u003cdiv class=\\"g\\">\\u003cdiv class=\\"tall\\">A\\u003c/div>\\u003cdiv class=\\"wide\\">B\\u003c/div>\\u003cdiv>C\\u003c/div>\\u003cdiv>D\\u003c/div>\\u003c/div>");', solution: `<style>
  .g div { background: #dfe7fd; padding: 16px; border-radius: 12px; }
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .tall { grid-row: span 2; }
  .wide { grid-column: span 2; }
</style>
<div class="g"><div class="tall">A</div><div class="wide">B</div><div>C</div><div>D</div></div>` } },
    { exercise: { task: { en: 'Different on paper: on the screen two columns (`.page` grid `1fr 1fr`), in print `display: block`.', hi: 'Kaagaz par alag: screen par do columns (`.page` grid `1fr 1fr`), print mein `display: block`.' }, starter: `<style>

</style>
<div class="page"><div>Left</div><div>Right</div></div>`, test: 'return same("\\u003cstyle>\\n  .page { display: grid; grid-template-columns: 1fr 1fr; }\\n  @media print {\\n    .page { display: block; }\\n  }\\n\\u003c/style>\\n\\u003cdiv class=\\"page\\">\\u003cdiv>Left\\u003c/div>\\u003cdiv>Right\\u003c/div>\\u003c/div>");', solution: `<style>
  .page { display: grid; grid-template-columns: 1fr 1fr; }
  @media print {
    .page { display: block; }
  }
</style>
<div class="page"><div>Left</div><div>Right</div></div>` } },
    { exercise: { task: { en: 'Three sizes: `.n` has one column; from 600 pixels two (`1fr 1fr`), from 1000 pixels four (`repeat(4, 1fr)`).', hi: 'Teen size: `.n` ek column; 600 pixel se do (`1fr 1fr`), 1000 pixel se chaar (`repeat(4, 1fr)`).' }, starter: `<style>
  .n { display: grid; }
</style>
<div class="n"><b>1</b><b>2</b><b>3</b><b>4</b></div>`, test: 'return same("\\u003cstyle>\\n  .n { display: grid; }\\n  @media (min-width: 600px) {\\n    .n { grid-template-columns: 1fr 1fr; }\\n  }\\n  @media (min-width: 1000px) {\\n    .n { grid-template-columns: repeat(4, 1fr); }\\n  }\\n\\u003c/style>\\n\\u003cdiv class=\\"n\\">\\u003cb>1\\u003c/b>\\u003cb>2\\u003c/b>\\u003cb>3\\u003c/b>\\u003cb>4\\u003c/b>\\u003c/div>");', solution: `<style>
  .n { display: grid; }
  @media (min-width: 600px) {
    .n { grid-template-columns: 1fr 1fr; }
  }
  @media (min-width: 1000px) {
    .n { grid-template-columns: repeat(4, 1fr); }
  }
</style>
<div class="n"><b>1</b><b>2</b><b>3</b><b>4</b></div>` } },
    { exercise: { task: { en: 'Long names push the layout apart. Let `.name` stay on one line and end with …: `white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis`, 160 pixels wide.', hi: 'Lambe naam layout bigaadte hain. `.name` ek line mein … par khatam: `white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis`, 160 pixel.' }, starter: `<style>

</style>
<div class="name">Venkatanarasimharajuvaripeta Railway Station</div>`, test: 'return same("\\u003cstyle>\\n  .name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 160px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"name\\">Venkatanarasimharajuvaripeta Railway Station\\u003c/div>");', solution: `<style>
  .name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 160px; }
</style>
<div class="name">Venkatanarasimharajuvaripeta Railway Station</div>` } },
    { exercise: { task: { en: 'Let a long word break instead of leaving the box: `p` gets `overflow-wrap: anywhere`.', hi: 'Lamba shabd dabbe se nikalne ki jagah toote: `p` ko `overflow-wrap: anywhere`.' }, starter: `<style>
  p { width: 120px; border: 1px solid; }
</style>
<p>averyveryverylongwordwithoutspaces</p>`, test: 'return same("\\u003cstyle>\\n  p { width: 120px; border: 1px solid; overflow-wrap: anywhere; }\\n\\u003c/style>\\n\\u003cp>averyveryverylongwordwithoutspaces\\u003c/p>");', solution: `<style>
  p { width: 120px; border: 1px solid; overflow-wrap: anywhere; }
</style>
<p>averyveryverylongwordwithoutspaces</p>` } },
  ],
};
