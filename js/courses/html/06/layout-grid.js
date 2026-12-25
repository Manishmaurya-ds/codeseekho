export default {
  id: 'layout-grid',
  title: { en: 'Layout with grid', hi: 'Grid se layout' },
  blocks: [
    { en: `**Grid** arranges boxes in rows **and** columns, like a chessboard.

- \`display: grid\`
- \`grid-template-columns: 200px 1fr 1fr\`: three columns. \`fr\` is a share of the free space.
- \`repeat(3, 1fr)\`: three equal columns.
- \`repeat(auto-fit, minmax(160px, 1fr))\`: as many columns as fit, each at least 160 pixels. The best line for card pages!
- \`grid-column: span 2\`: a box as wide as two columns. \`grid-row: span 2\` the same for rows.`, hi: `**Grid** dabbon ko rows **aur** columns mein sajata hai, shatranj board jaisa.

- \`display: grid\`
- \`grid-template-columns: 200px 1fr 1fr\`: teen columns. \`fr\` khaali jagah ka hissa.
- \`repeat(3, 1fr)\`: teen barabar columns.
- \`repeat(auto-fit, minmax(160px, 1fr))\`: jitne fit hon utne columns, har ek kam se kam 160 pixel. Card pages ki sabse achhi line!
- \`grid-column: span 2\`: do column jitna chauda. Rows ke liye \`grid-row: span 2\`.` },
    { title: { en: 'A bento grid, as on modern product pages', hi: 'Bento grid, modern product pages jaisa' }, code: `<style>
  .bento { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .bento > * { border-radius: 20px; min-height: 120px; padding: 18px; color: white; background: #1d2733; }
  .wide { grid-column: span 2; }
  .tall { grid-row: span 2; }
  .a { background: linear-gradient(rgb(0 0 0 / 10%), rgb(0 0 0 / 60%)), url(photos/villa.jpg) center / cover; }
  .b { background: url(photos/watch.jpg) center / cover; }
  .c { background: #b08d57; }
</style>
<div class="bento">
  <div class="wide a"><h2>Live quietly</h2></div>
  <div class="tall b"></div>
  <div class="c">Made in Jaipur</div>
  <div>Open every day</div>
</div>` },
    { how: { en: `1. Two equal columns.
2. \`.wide\` fills both columns, \`.tall\` two rows.
3. The other boxes find the free places by themselves.
4. Different sizes with the same gap and the same round corners: that is the "bento" look, named after the Japanese lunch box.`, hi: `1. Do barabar columns.
2. \`.wide\` dono columns bharta hai, \`.tall\` do rows.
3. Baaki dabbe khaali jagah khud dhoondh lete hain.
4. Alag size, same gap, same gol kone: yahi "bento" look hai, Japanese lunch box ke naam par.` } },
    { title: { en: 'A classic page with named areas', hi: 'Naam wale areas se classic page' }, code: `<style>
  .page { display: grid; grid-template-columns: 110px 1fr; grid-template-areas: "top top" "side main" "end end"; gap: 8px; min-height: 260px; }
  .page > * { background: #e9e2d6; padding: 12px; border-radius: 8px; }
  header { grid-area: top; } aside { grid-area: side; } main { grid-area: main; } footer { grid-area: end; }
</style>
<div class="page">
  <header>Header</header><aside>Menu</aside><main>Content</main><footer>Footer</footer>
</div>` },
    { how: { en: 'You draw the page with words: each text is one row. `top top` means that the header fills both columns.', hi: 'Page ko shabdon se banate ho: har text ek row hai. `top top` matlab header dono columns bharta hai.' } },
    { quiz: [{ q: { en: '? What does `1fr` mean?', hi: '`1fr` ka matlab?' }, options: ['1 pixel', '1%', { en: 'One share of the free space', hi: 'Khaali jagah ka ek hissa' }, { en: 'One row', hi: 'Ek row' }], answer: 2, why: { en: '`2fr 1fr` gives two thirds and one third.', hi: '`2fr 1fr` do tihai aur ek tihai deta hai.' } }, { q: { en: '? Which line gives cards that fit every screen by themselves?', hi: 'Kaunsi line cards ko har screen par khud fit karti hai?' }, options: ['`repeat(4, 200px)`', '`repeat(auto-fit, minmax(200px, 1fr))`', '`1fr`', '`200px`'], answer: 1, why: { en: 'The number of columns depends on the space.', hi: 'Columns ki ginti jagah par depend karti hai.' } }] },
    { exercise: { task: { en: 'Make three equal columns with a gap of 10 pixels.', hi: 'Teen barabar columns banao, gap 10 pixel.' }, starter: `<style>
  .grid div { background: #cfe8ff; padding: 20px; }
</style>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>`, test: 'return same("\\u003cstyle>\\n  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\\n  .grid div { background: #cfe8ff; padding: 20px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"grid\\">\\u003cdiv>1\\u003c/div>\\u003cdiv>2\\u003c/div>\\u003cdiv>3\\u003c/div>\\u003cdiv>4\\u003c/div>\\u003cdiv>5\\u003c/div>\\u003cdiv>6\\u003c/div>\\u003c/div>");', solution: `<style>
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .grid div { background: #cfe8ff; padding: 20px; }
</style>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>` } },
    { exercise: { task: { en: 'Two columns: the first 80 pixels, the second takes the rest.', hi: 'Do columns: pehla 80 pixel, doosra baaki sab.' }, starter: `<style>
  .mail div { background: #f3e6d3; padding: 10px; }
</style>
<div class="mail"><div>Folders</div><div>Messages</div></div>`, test: 'return same("\\u003cstyle>\\n  .mail { display: grid; grid-template-columns: 80px 1fr; }\\n  .mail div { background: #f3e6d3; padding: 10px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"mail\\">\\u003cdiv>Folders\\u003c/div>\\u003cdiv>Messages\\u003c/div>\\u003c/div>");', solution: `<style>
  .mail { display: grid; grid-template-columns: 80px 1fr; }
  .mail div { background: #f3e6d3; padding: 10px; }
</style>
<div class="mail"><div>Folders</div><div>Messages</div></div>` } },
    { exercise: { task: { en: 'As many columns as fit, each at least 120 pixels wide. The gap is 12 pixels.', hi: 'Jitne fit hon utne columns, har ek kam se kam 120 pixel. Gap 12 pixel.' }, starter: `<style>
  .shop div { background: #e6f4ea; padding: 24px; }
</style>
<div class="shop"><div>Bag</div><div>Cap</div><div>Belt</div><div>Scarf</div><div>Socks</div></div>`, test: 'return same("\\u003cstyle>\\n  .shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px; }\\n  .shop div { background: #e6f4ea; padding: 24px; }\\n\\u003c/style>\\n\\u003cdiv class=\\"shop\\">\\u003cdiv>Bag\\u003c/div>\\u003cdiv>Cap\\u003c/div>\\u003cdiv>Belt\\u003c/div>\\u003cdiv>Scarf\\u003c/div>\\u003cdiv>Socks\\u003c/div>\\u003c/div>");', solution: `<style>
  .shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px; }
  .shop div { background: #e6f4ea; padding: 24px; }
</style>
<div class="shop"><div>Bag</div><div>Cap</div><div>Belt</div><div>Scarf</div><div>Socks</div></div>` } },
    { exercise: { task: { en: 'Let the box `.wide` fill two columns.', hi: 'Dabba `.wide` do columns bhare.' }, starter: `<style>
  .g { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .g div { background: plum; padding: 18px; }
</style>
<div class="g"><div class="wide">Big news</div><div>Sport</div><div>Music</div></div>`, test: 'return same("\\u003cstyle>\\n  .g { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }\\n  .g div { background: plum; padding: 18px; }\\n  .wide { grid-column: span 2; }\\n\\u003c/style>\\n\\u003cdiv class=\\"g\\">\\u003cdiv class=\\"wide\\">Big news\\u003c/div>\\u003cdiv>Sport\\u003c/div>\\u003cdiv>Music\\u003c/div>\\u003c/div>");', solution: `<style>
  .g { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .g div { background: plum; padding: 18px; }
  .wide { grid-column: span 2; }
</style>
<div class="g"><div class="wide">Big news</div><div>Sport</div><div>Music</div></div>` } },
    { exercise: { task: { en: 'Draw a calculator pad: a grid of four equal columns, gap 6 pixels. `.zero` is two columns wide.', hi: 'Calculator pad banao: chaar barabar columns ka grid, gap 6 pixel. `.zero` do column chauda.' }, starter: `<style>
  button { padding: 16px; font-size: 20px; }
</style>
<div class="pad"><button>7</button><button>8</button><button>9</button><button>÷</button><button class="zero">0</button><button>.</button><button>=</button></div>`, test: 'return same("\\u003cstyle>\\n  button { padding: 16px; font-size: 20px; }\\n  .pad { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }\\n  .zero { grid-column: span 2; }\\n\\u003c/style>\\n\\u003cdiv class=\\"pad\\">\\u003cbutton>7\\u003c/button>\\u003cbutton>8\\u003c/button>\\u003cbutton>9\\u003c/button>\\u003cbutton>÷\\u003c/button>\\u003cbutton class=\\"zero\\">0\\u003c/button>\\u003cbutton>.\\u003c/button>\\u003cbutton>=\\u003c/button>\\u003c/div>");', solution: `<style>
  button { padding: 16px; font-size: 20px; }
  .pad { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
  .zero { grid-column: span 2; }
</style>
<div class="pad"><button>7</button><button>8</button><button>9</button><button>÷</button><button class="zero">0</button><button>.</button><button>=</button></div>` } },
    { exercise: { task: { en: 'Use named areas: `.page` has the columns `100px 1fr` and the rows `"head head"` and `"menu body"`. Give `header` the area `head`, `nav` the area `menu`, `main` the area `body`.', hi: 'Naam wale areas: `.page` ke columns `100px 1fr` aur rows `"head head"` aur `"menu body"`. `header` ka area `head`, `nav` ka `menu`, `main` ka `body`.' }, starter: `<style>
  .page > * { background: #e5e0f5; padding: 10px; }
</style>
<div class="page"><header>Title</header><nav>Links</nav><main>Text</main></div>`, test: 'return same("\\u003cstyle>\\n  .page > * { background: #e5e0f5; padding: 10px; }\\n  .page { display: grid; grid-template-columns: 100px 1fr; grid-template-areas: \\"head head\\" \\"menu body\\"; }\\n  header { grid-area: head; }\\n  nav { grid-area: menu; }\\n  main { grid-area: body; }\\n\\u003c/style>\\n\\u003cdiv class=\\"page\\">\\u003cheader>Title\\u003c/header>\\u003cnav>Links\\u003c/nav>\\u003cmain>Text\\u003c/main>\\u003c/div>");', solution: `<style>
  .page > * { background: #e5e0f5; padding: 10px; }
  .page { display: grid; grid-template-columns: 100px 1fr; grid-template-areas: "head head" "menu body"; }
  header { grid-area: head; }
  nav { grid-area: menu; }
  main { grid-area: body; }
</style>
<div class="page"><header>Title</header><nav>Links</nav><main>Text</main></div>` } },
    { exercise: { task: { en: 'A photo wall: `.wall` has two equal columns and an 8 pixel gap; the images are 100% wide and high, `object-fit: cover`; the first image (`img:first-child`) is two rows high (`grid-row: span 2`).', hi: 'Photo wall: `.wall` do barabar columns, 8 pixel gap; images 100% chaudi aur lambi, `object-fit: cover`; pehli image (`img:first-child`) do row lambi (`grid-row: span 2`).' }, starter: `<style>

</style>
<div class="wall">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <img src="photos/sea.jpg" alt="Calm sea">
  <img src="photos/paper.jpg" alt="Colourful envelopes">
</div>`, test: 'return same("\\u003cstyle>\\n  .wall { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }\\n  .wall img { width: 100%; height: 100%; object-fit: cover; }\\n  .wall img:first-child { grid-row: span 2; }\\n\\u003c/style>\\n\\u003cdiv class=\\"wall\\">\\n  \\u003cimg src=\\"photos/guitar.jpg\\" alt=\\"Guitar player in red light\\">\\n  \\u003cimg src=\\"photos/sea.jpg\\" alt=\\"Calm sea\\">\\n  \\u003cimg src=\\"photos/paper.jpg\\" alt=\\"Colourful envelopes\\">\\n\\u003c/div>");', solution: `<style>
  .wall { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .wall img { width: 100%; height: 100%; object-fit: cover; }
  .wall img:first-child { grid-row: span 2; }
</style>
<div class="wall">
  <img src="photos/guitar.jpg" alt="Guitar player in red light">
  <img src="photos/sea.jpg" alt="Calm sea">
  <img src="photos/paper.jpg" alt="Colourful envelopes">
</div>` } },
  ],
};
