export default {
  id: 'container-queries',
  title: { en: 'Parts that know their own size: container queries and subgrid', hi: 'Hisse jo apna size jaante hain: container query aur subgrid' },
  blocks: [
    { en: `\`@media\` asks how wide the **screen** is. But a card does not care about the screen, it cares about the place it stands in: wide in the middle, narrow in a sidebar. That is what **container queries** ask.

1. Tell the parent that it may be measured: \`container-type: inline-size\`.
2. Ask: \`@container (min-width: 400px) { … }\`.

New units come with it: \`1cqw\` is 1 % of the width of the container, so letters grow with their box.

**Subgrid** solves another old problem: cards side by side whose headings, texts and buttons stand on one line, no matter how long each text is.`, hi: `\`@media\` poochhta hai **screen** kitni chaudi hai. Par card ko screen se matlab nahi, us jagah se hai jahan woh khada hai: beech mein chauda, sidebar mein patla. Yahi **container query** poochhti hai.

1. Parent ko batao ki use naapa ja sakta hai: \`container-type: inline-size\`.
2. Poochho: \`@container (min-width: 400px) { … }\`.

Saath mein nayi units: \`1cqw\` container ki chaudai ka 1 % hai, to akshar apne box ke saath badhte hain.

**Subgrid** ek aur purani dikkat hal karta hai: saath-saath cards jinki heading, text aur button ek line par hon, chahe text kitna bhi lamba ho.` },
    { title: { en: 'Pull the box and see the card change', hi: 'Box kheencho aur card badalta dekho' }, code: `<style>
  .place { container-type: inline-size; resize: horizontal; overflow: auto; width: 100%; min-width: 200px; max-width: 100%; border: 2px dashed #b8c4d6; padding: 8px; box-sizing: border-box; }
  .card { display: grid; gap: 12px; background: #fff7ec; border-radius: 16px; overflow: hidden; }
  .card img { width: 100%; height: 140px; object-fit: cover; }
  .card div { padding: 0 16px 16px; }
  .card h2 { font-size: clamp(18px, 7cqw, 34px); margin: 0; }
  @container (min-width: 330px) {
    .card { grid-template-columns: 2fr 3fr; }
    .card img { height: 100%; }
    .card div { padding: 16px; }
  }
</style>
<input type="range" min="40" max="100" value="100" aria-label="Width" oninput="document.querySelector('.place').style.width = this.value + '%'">
<div class="place">
  <article class="card"><img src="photos/strawberry.jpg" alt="Strawberries"><div><h2>Strawberry week</h2><p>Straight from Mahabaleshwar.</p></div></article>
</div>` },
    { how: { en: `1. \`.place\` is the container. Pull the slider: only this box gets narrower, the screen stays the same.
2. From 330 pixels on the card has two columns, below that everything stands under each other.
3. \`7cqw\` makes the heading 7 % of the width of the container, but never smaller than 18 and never bigger than 34 pixels.`, hi: `1. \`.place\` container hai. Slider kheencho: sirf ye box patla hota hai, screen wahi rehti hai.
2. 330 pixel se card ke do columns, usse kam par sab ek ke neeche ek.
3. \`7cqw\` heading ko container ki chaudai ka 7 % banata hai, par 18 se kam aur 34 pixel se zyada kabhi nahi.` } },
    { quiz: [{ q: { en: '? What is measured by `@container (min-width: 400px)`?', hi: '`@container (min-width: 400px)` kya naapta hai?' }, options: [{ en: 'The screen', hi: 'Screen' }, { en: 'The card itself', hi: 'Card khud' }, { en: 'The nearest parent with `container-type`', hi: 'Sabse paas ka parent jispar `container-type` hai' }, { en: 'The body', hi: 'Body' }], answer: 2, why: { en: 'An element cannot ask for its own size, only for that of its container.', hi: 'Element apna size nahi poochh sakta, sirf container ka.' } }] },
    { exercise: { task: { en: 'Make `.side` a container for its width. In it `.card` is a flex box from 300 pixels on.', hi: '`.side` ko chaudai ka container banao. 300 pixel se andar ka `.card` flex box ho.' }, starter: '<div class="side"><div class="card"><b>Mango</b> <span>₹90</span></div></div>', test: 'return css("\\u003cstyle>\\n  .side { container-type: inline-size; }\\n  @container (min-width: 300px) { .card { display: flex; } }\\n\\u003c/style>\\n\\u003cdiv class=\\"side\\">\\u003cdiv class=\\"card\\">\\u003cb>Mango\\u003c/b> \\u003cspan>₹90\\u003c/span>\\u003c/div>\\u003c/div>") && ck([["src:/@container\\\\s*\\\\(\\\\s*(min-width:\\\\s*300px|width\\\\s*>=\\\\s*300px)\\\\s*\\\\)/","Ask with @container (min-width: 300px)","@container (min-width: 300px) se poochho"]]);', solution: `<style>
  .side { container-type: inline-size; }
  @container (min-width: 300px) { .card { display: flex; } }
</style>
<div class="side"><div class="card"><b>Mango</b> <span>₹90</span></div></div>` } },
    { exercise: { task: { en: 'A named container: `main` gets `container: page / inline-size` (name and type in one line). In `@container page (min-width: 500px)` the `h1` has the size 48 pixels.', hi: 'Naam wala container: `main` ko `container: page / inline-size` (naam aur type ek line mein). `@container page (min-width: 500px)` mein `h1` 48 pixel.' }, starter: '<main><h1>News</h1></main>', test: 'return css("\\u003cstyle>\\n  main { container: page / inline-size; }\\n  @container page (min-width: 500px) { h1 { font-size: 48px; } }\\n\\u003c/style>\\n\\u003cmain>\\u003ch1>News\\u003c/h1>\\u003c/main>") && ck([["src:/@container\\\\s+page/","Ask for the container page: @container page (…)","page container poochho: @container page (…)"]]);', solution: `<style>
  main { container: page / inline-size; }
  @container page (min-width: 500px) { h1 { font-size: 48px; } }
</style>
<main><h1>News</h1></main>` } },
    { exercise: { task: { en: 'Letters that fill their box: `.box` is a container (`inline-size`), its `h2` has the size `20cqw`.', hi: 'Akshar jo box bharein: `.box` container (`inline-size`), uska `h2` size `20cqw`.' }, starter: '<div class="box"><h2>SALE</h2></div>', test: 'return same("\\u003cstyle>\\n  .box { container-type: inline-size; }\\n  h2 { font-size: 20cqw; }\\n\\u003c/style>\\n\\u003cdiv class=\\"box\\">\\u003ch2>SALE\\u003c/h2>\\u003c/div>");', solution: `<style>
  .box { container-type: inline-size; }
  h2 { font-size: 20cqw; }
</style>
<div class="box"><h2>SALE</h2></div>` } },
    { exercise: { task: { en: 'Subgrid: `.cards` is a grid with two equal columns. Every `article` covers three rows (`grid-row: span 3`), is itself a grid and takes over the rows of the parent (`grid-template-rows: subgrid`). Now both prices stand on one line.', hi: 'Subgrid: `.cards` do barabar columns ka grid. Har `article` teen rows le (`grid-row: span 3`), khud grid ho aur parent ki rows apnaye (`grid-template-rows: subgrid`). Ab dono daam ek line par.' }, starter: `<div class="cards">
  <article><h3>Tea</h3><p>Short.</p><b>₹20</b></article>
  <article><h3>Coffee</h3><p>A much longer text that needs several lines in a narrow column.</p><b>₹40</b></article>
</div>`, test: 'return same("\\u003cstyle>\\n  .cards { display: grid; grid-template-columns: 1fr 1fr; }\\n  article { grid-row: span 3; display: grid; grid-template-rows: subgrid; }\\n\\u003c/style>\\n\\u003cdiv class=\\"cards\\">\\n  \\u003carticle>\\u003ch3>Tea\\u003c/h3>\\u003cp>Short.\\u003c/p>\\u003cb>₹20\\u003c/b>\\u003c/article>\\n  \\u003carticle>\\u003ch3>Coffee\\u003c/h3>\\u003cp>A much longer text that needs several lines in a narrow column.\\u003c/p>\\u003cb>₹40\\u003c/b>\\u003c/article>\\n\\u003c/div>");', solution: `<style>
  .cards { display: grid; grid-template-columns: 1fr 1fr; }
  article { grid-row: span 3; display: grid; grid-template-rows: subgrid; }
</style>
<div class="cards">
  <article><h3>Tea</h3><p>Short.</p><b>₹20</b></article>
  <article><h3>Coffee</h3><p>A much longer text that needs several lines in a narrow column.</p><b>₹40</b></article>
</div>` } },
  ],
};
