export default {
  id: 'project-product-card',
  title: { en: 'Project: a luxury product card', hi: 'Project: luxury product card' },
  blocks: [
    { en: 'You build a product card like in an expensive online shop: a real photo, a quiet heading, a price and a button that reacts. Six small steps for the CSS, two for the HTML.', hi: 'Tum mehengi online shop jaisa product card banaoge: asli photo, shaant heading, daam aur react karne wala button. HTML ke do, CSS ke chhah chhote steps.' },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** Put the photo `photos/perfume.jpg` with the alternative text `Amber perfume bottle` into the card.', hi: '**Step 1.** Card mein photo `photos/perfume.jpg` daalo, alternative text `Amber perfume bottle`.' }, starter: `<style>
</style>
<article class="card">
  <!-- Step 1: write here -->
</article>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003carticle class=\\"card\\">\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Amber perfume bottle\\">\\n\\u003c/article>");', solution: `<style>
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
</article>` } },
    { exercise: { task: { en: '**Step 2.** Below it a `div` with the class `info`: an `h2` `Amber No. 7`, a paragraph `Warm wood, vanilla, a little smoke`, a paragraph with the class `price` `₹8,900`, and a `button` `Add to bag`.', hi: '**Step 2.** Uske neeche class `info` wala `div`: `h2` `Amber No. 7`, paragraph `Warm wood, vanilla, a little smoke`, class `price` wala paragraph `₹8,900`, aur `button` `Add to bag`.' }, starter: `<style>
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <!-- Step 2: write here -->
</article>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003carticle class=\\"card\\">\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Amber perfume bottle\\">\\n  \\u003cdiv class=\\"info\\">\\n    \\u003ch2>Amber No. 7\\u003c/h2>\\n    \\u003cp>Warm wood, vanilla, a little smoke\\u003c/p>\\n    \\u003cp class=\\"price\\">₹8,900\\u003c/p>\\n    \\u003cbutton>Add to bag\\u003c/button>\\n  \\u003c/div>\\n\\u003c/article>");', solution: `<style>
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>` } },
    { exercise: { task: { en: '**Step 3.** Style the page: `body` has the background `#efe9e1` and the font `Georgia, serif`.', hi: '**Step 3.** Page ko style do: `body` background `#efe9e1` aur font `Georgia, serif`.' }, starter: `<style>
  /* Step 3: write here */
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>`, test: 'return same("\\u003cstyle>\\n  body { background: #efe9e1; font-family: Georgia, serif; }\\n\\u003c/style>\\n\\u003carticle class=\\"card\\">\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Amber perfume bottle\\">\\n  \\u003cdiv class=\\"info\\">\\n    \\u003ch2>Amber No. 7\\u003c/h2>\\n    \\u003cp>Warm wood, vanilla, a little smoke\\u003c/p>\\n    \\u003cp class=\\"price\\">₹8,900\\u003c/p>\\n    \\u003cbutton>Add to bag\\u003c/button>\\n  \\u003c/div>\\n\\u003c/article>");', solution: `<style>
  body { background: #efe9e1; font-family: Georgia, serif; }
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>` } },
    { exercise: { task: { en: '**Step 4.** Style `.card`: background `white`, `max-width` 320 pixels, `margin` 24 pixels above and below and `auto` at the sides, corners 20 pixels, `overflow: hidden`, shadow `0 20px 50px rgb(60 40 20 / 18%)`.', hi: '**Step 4.** `.card` ko style do: background `white`, `max-width` 320 pixel, `margin` upar-neeche 24 pixel aur side `auto`, kone 20 pixel, `overflow: hidden`, shadow `0 20px 50px rgb(60 40 20 / 18%)`.' }, starter: `<style>
  body { background: #efe9e1; font-family: Georgia, serif; }
  /* Step 4: write here */
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>`, test: 'return same("\\u003cstyle>\\n  body { background: #efe9e1; font-family: Georgia, serif; }\\n  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }\\n\\u003c/style>\\n\\u003carticle class=\\"card\\">\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Amber perfume bottle\\">\\n  \\u003cdiv class=\\"info\\">\\n    \\u003ch2>Amber No. 7\\u003c/h2>\\n    \\u003cp>Warm wood, vanilla, a little smoke\\u003c/p>\\n    \\u003cp class=\\"price\\">₹8,900\\u003c/p>\\n    \\u003cbutton>Add to bag\\u003c/button>\\n  \\u003c/div>\\n\\u003c/article>");', solution: `<style>
  body { background: #efe9e1; font-family: Georgia, serif; }
  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>` } },
    { exercise: { task: { en: '**Step 5.** The photo fills the card: `.card img` is 100% wide and a `block`.', hi: '**Step 5.** Photo card ko bhare: `.card img` 100% chaudi aur `block`.' }, starter: `<style>
  body { background: #efe9e1; font-family: Georgia, serif; }
  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }
  /* Step 5: write here */
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>`, test: 'return same("\\u003cstyle>\\n  body { background: #efe9e1; font-family: Georgia, serif; }\\n  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }\\n  .card img { width: 100%; display: block; }\\n\\u003c/style>\\n\\u003carticle class=\\"card\\">\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Amber perfume bottle\\">\\n  \\u003cdiv class=\\"info\\">\\n    \\u003ch2>Amber No. 7\\u003c/h2>\\n    \\u003cp>Warm wood, vanilla, a little smoke\\u003c/p>\\n    \\u003cp class=\\"price\\">₹8,900\\u003c/p>\\n    \\u003cbutton>Add to bag\\u003c/button>\\n  \\u003c/div>\\n\\u003c/article>");', solution: `<style>
  body { background: #efe9e1; font-family: Georgia, serif; }
  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }
  .card img { width: 100%; display: block; }
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>` } },
    { exercise: { task: { en: '**Step 6.** `.info` has 28 pixels of padding and centred text. `.info h2` has weight 400, 28 pixels and no margin (`0`).', hi: '**Step 6.** `.info` mein 28 pixel padding aur beech mein text. `.info h2` weight 400, 28 pixel aur margin `0`.' }, starter: `<style>
  body { background: #efe9e1; font-family: Georgia, serif; }
  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }
  .card img { width: 100%; display: block; }
  /* Step 6: write here */
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>`, test: 'return same("\\u003cstyle>\\n  body { background: #efe9e1; font-family: Georgia, serif; }\\n  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }\\n  .card img { width: 100%; display: block; }\\n  .info { padding: 28px; text-align: center; }\\n  .info h2 { font-weight: 400; font-size: 28px; margin: 0; }\\n\\u003c/style>\\n\\u003carticle class=\\"card\\">\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Amber perfume bottle\\">\\n  \\u003cdiv class=\\"info\\">\\n    \\u003ch2>Amber No. 7\\u003c/h2>\\n    \\u003cp>Warm wood, vanilla, a little smoke\\u003c/p>\\n    \\u003cp class=\\"price\\">₹8,900\\u003c/p>\\n    \\u003cbutton>Add to bag\\u003c/button>\\n  \\u003c/div>\\n\\u003c/article>");', solution: `<style>
  body { background: #efe9e1; font-family: Georgia, serif; }
  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }
  .card img { width: 100%; display: block; }
  .info { padding: 28px; text-align: center; }
  .info h2 { font-weight: 400; font-size: 28px; margin: 0; }
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>` } },
    { exercise: { task: { en: '**Step 7.** `.price` has the colour `#9a6b16` and 22 pixels.', hi: '**Step 7.** `.price` ka rang `#9a6b16` aur size 22 pixel.' }, starter: `<style>
  body { background: #efe9e1; font-family: Georgia, serif; }
  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }
  .card img { width: 100%; display: block; }
  .info { padding: 28px; text-align: center; }
  .info h2 { font-weight: 400; font-size: 28px; margin: 0; }
  /* Step 7: write here */
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>`, test: 'return same("\\u003cstyle>\\n  body { background: #efe9e1; font-family: Georgia, serif; }\\n  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }\\n  .card img { width: 100%; display: block; }\\n  .info { padding: 28px; text-align: center; }\\n  .info h2 { font-weight: 400; font-size: 28px; margin: 0; }\\n  .price { color: #9a6b16; font-size: 22px; }\\n\\u003c/style>\\n\\u003carticle class=\\"card\\">\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Amber perfume bottle\\">\\n  \\u003cdiv class=\\"info\\">\\n    \\u003ch2>Amber No. 7\\u003c/h2>\\n    \\u003cp>Warm wood, vanilla, a little smoke\\u003c/p>\\n    \\u003cp class=\\"price\\">₹8,900\\u003c/p>\\n    \\u003cbutton>Add to bag\\u003c/button>\\n  \\u003c/div>\\n\\u003c/article>");', solution: `<style>
  body { background: #efe9e1; font-family: Georgia, serif; }
  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }
  .card img { width: 100%; display: block; }
  .info { padding: 28px; text-align: center; }
  .info h2 { font-weight: 400; font-size: 28px; margin: 0; }
  .price { color: #9a6b16; font-size: 22px; }
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>` } },
    { exercise: { task: { en: '**Step 8.** The button: background `#1c1917`, text `white`, no border (`0`), padding 14 and 32 pixels, corners 999 pixels, `transition: background 0.3s`. On hover the background is `#9a6b16`.', hi: '**Step 8.** Button: background `#1c1917`, text `white`, border `0`, padding 14 aur 32 pixel, kone 999 pixel, `transition: background 0.3s`. Hover par background `#9a6b16`.' }, starter: `<style>
  body { background: #efe9e1; font-family: Georgia, serif; }
  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }
  .card img { width: 100%; display: block; }
  .info { padding: 28px; text-align: center; }
  .info h2 { font-weight: 400; font-size: 28px; margin: 0; }
  .price { color: #9a6b16; font-size: 22px; }
  /* Step 8: write here */
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>`, test: 'return same("\\u003cstyle>\\n  body { background: #efe9e1; font-family: Georgia, serif; }\\n  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }\\n  .card img { width: 100%; display: block; }\\n  .info { padding: 28px; text-align: center; }\\n  .info h2 { font-weight: 400; font-size: 28px; margin: 0; }\\n  .price { color: #9a6b16; font-size: 22px; }\\n  button { background: #1c1917; color: white; border: 0; padding: 14px 32px; border-radius: 999px; transition: background 0.3s; }\\n  button:hover { background: #9a6b16; }\\n\\u003c/style>\\n\\u003carticle class=\\"card\\">\\n  \\u003cimg src=\\"photos/perfume.jpg\\" alt=\\"Amber perfume bottle\\">\\n  \\u003cdiv class=\\"info\\">\\n    \\u003ch2>Amber No. 7\\u003c/h2>\\n    \\u003cp>Warm wood, vanilla, a little smoke\\u003c/p>\\n    \\u003cp class=\\"price\\">₹8,900\\u003c/p>\\n    \\u003cbutton>Add to bag\\u003c/button>\\n  \\u003c/div>\\n\\u003c/article>");', solution: `<style>
  body { background: #efe9e1; font-family: Georgia, serif; }
  .card { background: white; max-width: 320px; margin: 24px auto; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 50px rgb(60 40 20 / 18%); }
  .card img { width: 100%; display: block; }
  .info { padding: 28px; text-align: center; }
  .info h2 { font-weight: 400; font-size: 28px; margin: 0; }
  .price { color: #9a6b16; font-size: 22px; }
  button { background: #1c1917; color: white; border: 0; padding: 14px 32px; border-radius: 999px; transition: background 0.3s; }
  button:hover { background: #9a6b16; }
</style>
<article class="card">
  <img src="photos/perfume.jpg" alt="Amber perfume bottle">
  <div class="info">
    <h2>Amber No. 7</h2>
    <p>Warm wood, vanilla, a little smoke</p>
    <p class="price">₹8,900</p>
    <button>Add to bag</button>
  </div>
</article>` } },
    { exercise: { task: { en: 'Now a card of your own, for any product: a photo from `photos/` (`ring.jpg`, `watch.jpg`, `coffee.jpg`, `croissant.jpg` …) with `alt`, a heading, a price, a button, and a `<style>` with at least a `border-radius`, a `box-shadow`, a `padding` and a `:hover` rule.', hi: 'Ab apna card, kisi bhi product ka: `photos/` se photo (`ring.jpg`, `watch.jpg`, `coffee.jpg`, `croissant.jpg` …) `alt` ke saath, heading, daam, button, aur `<style>` jisme kam se kam `border-radius`, `box-shadow`, `padding` aur ek `:hover` rule ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["img[src^=\\"photos/\\"][alt]","h1, h2, h3","button",["src:/border-radius\\\\s*:/","border-radius is missing in the CSS.","CSS mein border-radius nahi hai."],["src:/box-shadow\\\\s*:/","box-shadow is missing in the CSS.","CSS mein box-shadow nahi hai."],["src:/padding\\\\s*:/","padding is missing in the CSS.","CSS mein padding nahi hai."],["src:/:hover\\\\s*\\\\{/","A :hover rule is missing.",":hover rule nahi hai."],["js:/[₹$€]|\\\\d/.test(doc.body.textContent)","Write a price.","Daam likho."]]);', solution: `<style>
  body { background: #2b1b12; font-family: Georgia, serif; }
  .card { background: #fffaf3; max-width: 300px; margin: 20px auto; border-radius: 18px; overflow: hidden; box-shadow: 0 16px 40px rgb(0 0 0 / 40%); }
  .card img { width: 100%; display: block; }
  .card div { padding: 24px; }
  button { padding: 12px 24px; background: #6f3f1d; color: white; border: 0; }
  button:hover { background: #3a1f0d; }
</style>
<article class="card">
  <img src="photos/coffee.jpg" alt="Eight cups of coffee in a circle">
  <div>
    <h2>Coffee box</h2>
    <p>₹650</p>
    <button>Order</button>
  </div>
</article>` } },
  ],
};
