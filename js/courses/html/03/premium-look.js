export default {
  id: 'premium-look',
  title: { en: 'Six tricks for a premium look', hi: 'Premium look ke chhah tareeke' },
  blocks: [
    { en: `Expensive websites rarely use more things. They use fewer things, more carefully:

1. **A lot of empty space.** Double the padding you first thought of.
2. **One accent colour.** Everything else is dark, light or grey.
3. **Big, quiet headings** with normal weight.
4. **Real photos** with one style.
5. **Soft shadows and thin lines** instead of thick borders.
6. **Small, slow movement** when the mouse touches something.`, hi: `Mehengi websites zyada cheezein nahi, kam cheezein dhyaan se use karti hain:

1. **Bahut khaali jagah.** Pehle jitni padding sochi thi use double karo.
2. **Ek accent rang.** Baaki sab dark, light ya grey.
3. **Badi, shaant headings** normal weight mein.
4. **Asli photos** ek hi style ki.
5. **Naram shadow aur patli lines**, mote border nahi.
6. **Chhoti, dheemi movement** jab mouse chhuye.` },
    { title: { en: 'Glass card on a photo', hi: 'Photo par kaanch ka card' }, code: `<style>
  .scene { background: url(photos/villa.jpg) center / cover; padding: 70px 20px; }
  .glass {
    max-width: 300px;
    margin: auto;
    padding: 28px;
    border-radius: 20px;
    color: white;
    background: rgb(255 255 255 / 14%);
    border: 1px solid rgb(255 255 255 / 35%);
    backdrop-filter: blur(14px);
  }
  .glass h2 { font: 400 30px Georgia, serif; margin: 0 0 8px; }
</style>
<div class="scene">
  <div class="glass">
    <h2>Villa Aruna</h2>
    <p>Three rooms, one pool, no neighbours.</p>
  </div>
</div>` },
    { how: { en: `1. The card is only 14% white, so the photo shines through.
2. \`backdrop-filter: blur(14px)\` blurs what is **behind** the card. That is the glass effect.
3. A thin, half-white border looks like the edge of a glass plate.`, hi: `1. Card sirf 14% safed hai, isliye photo dikhti hai.
2. \`backdrop-filter: blur(14px)\` card ke **peeche** ki cheez dhundhli karta hai. Yahi kaanch wala effect hai.
3. Patla aadha-safed border kaanch ke kinaare jaisa lagta hai.` } },
    { title: { en: 'A product card that reacts', hi: 'Product card jo react karta hai' }, code: `<style>
  body { background: #f4f1ec; }
  .item { max-width: 280px; margin: 20px auto; background: white; border-radius: 18px; overflow: hidden; transition: transform .35s, box-shadow .35s; }
  .item:hover { transform: translateY(-6px); box-shadow: 0 24px 50px rgb(30 20 10 / 18%); }
  .item img { width: 100%; display: block; }
  .item div { padding: 20px; }
  .item h3 { font: 400 24px Georgia, serif; margin: 0 0 4px; }
  .item p { margin: 0; color: #8a8178; }
</style>
<article class="item">
  <img src="photos/watch.jpg" alt="Gold watch with a blue dial">
  <div>
    <h3>Meridian 40</h3>
    <p>₹1,24,000</p>
  </div>
</article>` },
    { how: { en: `1. \`overflow: hidden\` cuts the photo at the round corners.
2. \`:hover\` is the state when the mouse is on the card: it rises 6 pixels and gets a shadow.
3. \`transition\` lets the change take 0.35 seconds instead of jumping.`, hi: `1. \`overflow: hidden\` photo ko gol konon par kaat deta hai.
2. \`:hover\` woh haalat hai jab mouse card par ho: woh 6 pixel uthta hai aur shadow milti hai.
3. \`transition\` badlaav ko achanak ki jagah 0.35 second mein karta hai.` } },
    { h: { en: 'Light and dark mode', hi: 'Light aur dark mode' } },
    { en: 'Many phones switch to dark at night. With **CSS variables** you name your colours once, and `@media (prefers-color-scheme: dark)` swaps them.', hi: 'Bahut phones raat ko dark ho jaate hain. **CSS variables** se rang ko ek baar naam do, aur `@media (prefers-color-scheme: dark)` unhe badal deta hai.' },
    { title: { en: 'Colours with names', hi: 'Naam wale rang' }, code: `<style>
  :root { --back: #fbf8f3; --text: #1c1917; --accent: #9a6b16; }
  @media (prefers-color-scheme: dark) {
    :root { --back: #14110e; --text: #f3ede4; --accent: #e0b35a; }
  }
  body { background: var(--back); color: var(--text); font-family: Georgia, serif; padding: 20px; }
  a { color: var(--accent); }
</style>
<h1>House of Silk</h1>
<p>Open the <a href="#">spring collection</a>.</p>` },
    { how: { en: `1. \`--back\` is a variable: a name for a colour. \`:root\` is the whole page.
2. \`var(--back)\` uses it.
3. If your phone is in dark mode, the second set is used. The rest of the CSS does not change.`, hi: `1. \`--back\` variable hai: rang ka naam. \`:root\` poora page hai.
2. \`var(--back)\` use use karta hai.
3. Phone dark mode mein ho toh doosra set lagta hai. Baaki CSS nahi badalta.` } },
    { quiz: [{ q: { en: '? What blurs the photo behind a glass card?', hi: 'Kaanch wale card ke peeche ki photo ko kya dhundhla karta hai?' }, options: ['`opacity`', { en: '`filter` on the text', hi: 'text par `filter`' }, '`backdrop-filter`', '`box-shadow`'], answer: 2, why: { en: 'It works on what lies behind the element.', hi: 'Ye element ke peeche ki cheez par kaam karta hai.' } }, { q: { en: '? What does `transition: transform .3s` do?', hi: '`transition: transform .3s` kya karta hai?' }, options: [{ en: 'Moves the box by itself', hi: 'Box khud hilata hai' }, { en: 'Lets a change of `transform` take 0.3 seconds', hi: '`transform` ka badlaav 0.3 second mein karta hai' }, { en: 'Waits 0.3 seconds, then jumps', hi: '0.3 second rukkar achanak' }, { en: 'Hides the box', hi: 'Box chhupata hai' }], answer: 1, why: { en: 'The start is the `:hover` rule, `transition` makes it smooth.', hi: 'Shuru `:hover` rule se hota hai, `transition` smooth banata hai.' } }, { q: { en: '? How do you use a CSS variable?', hi: 'CSS variable kaise use karte hain?' }, options: ['`$main`', '`--main`', '`var(--main)`', '`use(main)`'], answer: 2, why: { en: '`--main` defines it, `var(--main)` reads it.', hi: '`--main` banata hai, `var(--main)` padhta hai.' } }] },
    { exercise: { task: { en: 'Turn `.glass` into glass: background 20% white (`rgb(255 255 255 / 20%)`) and a blur of 12 pixels behind it.', hi: '`.glass` ko kaanch banao: background 20% safed (`rgb(255 255 255 / 20%)`) aur peeche 12 pixel blur.' }, starter: `<style>
  body { background: url(photos/room.jpg) center / cover; padding: 60px 20px; }
  .glass { padding: 24px; border-radius: 16px; }
</style>
<div class="glass">Good night</div>`, test: 'return same("\\u003cstyle>\\n  body { background: url(photos/room.jpg) center / cover; padding: 60px 20px; }\\n  .glass { padding: 24px; border-radius: 16px; background: rgb(255 255 255 / 20%); backdrop-filter: blur(12px); }\\n\\u003c/style>\\n\\u003cdiv class=\\"glass\\">Good night\\u003c/div>");', solution: `<style>
  body { background: url(photos/room.jpg) center / cover; padding: 60px 20px; }
  .glass { padding: 24px; border-radius: 16px; background: rgb(255 255 255 / 20%); backdrop-filter: blur(12px); }
</style>
<div class="glass">Good night</div>` } },
    { exercise: { task: { en: 'Let `.card` rise by 8 pixels when the mouse is on it. The movement takes 0.3 seconds (`transition` on `.card`).', hi: 'Mouse aane par `.card` 8 pixel uthe. Movement 0.3 second mein (`.card` par `transition`).' }, starter: `<style>
  .card { background: white; padding: 30px; border: 1px solid #ddd; }
</style>
<div class="card">Leather bag</div>`, test: 'return same("\\u003cstyle>\\n  .card { background: white; padding: 30px; border: 1px solid #ddd; transition: transform 0.3s; }\\n  .card:hover { transform: translateY(-8px); }\\n\\u003c/style>\\n\\u003cdiv class=\\"card\\">Leather bag\\u003c/div>");', solution: `<style>
  .card { background: white; padding: 30px; border: 1px solid #ddd; transition: transform 0.3s; }
  .card:hover { transform: translateY(-8px); }
</style>
<div class="card">Leather bag</div>` } },
    { exercise: { task: { en: 'Name two colours on `:root`: `--ink` is `#1c1917`, `--gold` is `#b08d57`. Use `--ink` for the text of `body` and `--gold` for `h1`.', hi: '`:root` par do rang ke naam do: `--ink` `#1c1917`, `--gold` `#b08d57`. `body` ke text mein `--ink` aur `h1` mein `--gold` use karo.' }, starter: `<style>

</style>
<h1>Atelier</h1>
<p>Made by hand since 1961</p>`, test: 'return same("\\u003cstyle>\\n  :root { --ink: #1c1917; --gold: #b08d57; }\\n  body { color: var(--ink); }\\n  h1 { color: var(--gold); }\\n\\u003c/style>\\n\\u003ch1>Atelier\\u003c/h1>\\n\\u003cp>Made by hand since 1961\\u003c/p>") && ck([["src:/var\\\\(\\\\s*--ink\\\\s*\\\\)/","Use var(--ink)","var(--ink) use karo"],["src:/var\\\\(\\\\s*--gold\\\\s*\\\\)/","Use var(--gold)","var(--gold) use karo"]]);', solution: `<style>
  :root { --ink: #1c1917; --gold: #b08d57; }
  body { color: var(--ink); }
  h1 { color: var(--gold); }
</style>
<h1>Atelier</h1>
<p>Made by hand since 1961</p>` } },
    { exercise: { task: { en: 'Add dark mode: when the device prefers dark, `body` has the background `#111111` and the text `#eeeeee`.', hi: 'Dark mode jodo: device dark chaahe toh `body` ka background `#111111` aur text `#eeeeee`.' }, starter: `<style>
  body { background: #ffffff; color: #111111; }
</style>
<p>Good evening</p>`, test: 'return same("\\u003cstyle>\\n  body { background: #ffffff; color: #111111; }\\n  @media (prefers-color-scheme: dark) {\\n    body { background: #111111; color: #eeeeee; }\\n  }\\n\\u003c/style>\\n\\u003cp>Good evening\\u003c/p>");', solution: `<style>
  body { background: #ffffff; color: #111111; }
  @media (prefers-color-scheme: dark) {
    body { background: #111111; color: #eeeeee; }
  }
</style>
<p>Good evening</p>` } },
    { exercise: { task: { en: 'Give this crowded box air: padding 48 pixels, letters 18 pixels, line height 1.7, `max-width` 40em and centred (`margin: 0 auto`).', hi: 'Is bhare hue box ko hawa do: padding 48 pixel, akshar 18 pixel, line height 1.7, `max-width` 40em aur beech mein (`margin: 0 auto`).' }, starter: `<style>
  .text { padding: 4px; }
</style>
<div class="text">We weave silk the way our grandmothers did: slowly, by daylight, and never more than two metres a day.</div>`, test: 'return same("\\u003cstyle>\\n  .text { padding: 48px; font-size: 18px; line-height: 1.7; max-width: 40em; margin: 0 auto; }\\n\\u003c/style>\\n\\u003cdiv class=\\"text\\">We weave silk the way our grandmothers did: slowly, by daylight, and never more than two metres a day.\\u003c/div>");', solution: `<style>
  .text { padding: 48px; font-size: 18px; line-height: 1.7; max-width: 40em; margin: 0 auto; }
</style>
<div class="text">We weave silk the way our grandmothers did: slowly, by daylight, and never more than two metres a day.</div>` } },
    { exercise: { task: { en: 'Zoom the photo a little on hover: `.pic` hides what sticks out, `.pic:hover img` has the scale 1.06, and `img` needs 0.6 seconds for `transform`.', hi: 'Hover par photo thodi badi karo: `.pic` bahar ka hissa chhupaye, `.pic:hover img` ka scale 1.06, aur `img` `transform` ke liye 0.6 second le.' }, starter: `<style>
  .pic { width: 300px; border-radius: 16px; }
  .pic img { width: 100%; display: block; }
</style>
<div class="pic"><img src="photos/ring.jpg" alt="Diamond ring"></div>`, test: 'return same("\\u003cstyle>\\n  .pic { width: 300px; border-radius: 16px; overflow: hidden; }\\n  .pic img { width: 100%; display: block; transition: transform 0.6s; }\\n  .pic:hover img { transform: scale(1.06); }\\n\\u003c/style>\\n\\u003cdiv class=\\"pic\\">\\u003cimg src=\\"photos/ring.jpg\\" alt=\\"Diamond ring\\">\\u003c/div>");', solution: `<style>
  .pic { width: 300px; border-radius: 16px; overflow: hidden; }
  .pic img { width: 100%; display: block; transition: transform 0.6s; }
  .pic:hover img { transform: scale(1.06); }
</style>
<div class="pic"><img src="photos/ring.jpg" alt="Diamond ring"></div>` } },
    { exercise: { task: { en: 'Write a quiet premium button: a link `Book a table` to `#book` with the class `btn`. `.btn` is `inline-block`, `white` on `#1c1917`, padding 16 and 36 pixels, `letter-spacing` 1 pixel, no underline.', hi: 'Shaant premium button likho: link `Book a table` jo `#book` par jaaye, class `btn`. `.btn` `inline-block`, `#1c1917` par `white`, padding 16 aur 36 pixel, `letter-spacing` 1 pixel, underline nahi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  .btn { display: inline-block; color: white; background: #1c1917; padding: 16px 36px; letter-spacing: 1px; text-decoration: none; }\\n\\u003c/style>\\n\\u003ca class=\\"btn\\" href=\\"#book\\">Book a table\\u003c/a>");', solution: `<style>
  .btn { display: inline-block; color: white; background: #1c1917; padding: 16px 36px; letter-spacing: 1px; text-decoration: none; }
</style>
<a class="btn" href="#book">Book a table</a>` } },
  ],
};
