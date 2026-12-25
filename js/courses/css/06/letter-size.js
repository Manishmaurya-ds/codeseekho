export default {
  id: 'letter-size',
  title: { en: 'How big: font-size', hi: 'Kitna bada: font-size' },
  blocks: [
    { en: 'The most important number of a design. Take few sizes, clearly different: for example 14, 16, 20, 28, 40. Text to read has at least `1rem` (16 pixels).', hi: 'Design ka sabse zaroori number. Kam size lo, saaf alag: jaise 14, 16, 20, 28, 40. Padhne wala text kam se kam `1rem` (16 pixel).' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { font-size: 24px; }
.two { font-size: 1.25rem; }
.three { font-size: larger; }
.four { font-size: smaller; }
.five { font-size: x-large; }
.six { font-size: 150%; }
.seven { font-size: clamp(18px, 5vw, 40px); }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<main class="show">
<section>
  <code>font-size: 24px</code>
  <h1 class="hero-title one">Slow boats to Kochi</h1>
</section>
<section>
  <code>font-size: 1.25rem</code>
  <h1 class="hero-title two">Slow boats to Kochi</h1>
</section>
<section>
  <code>font-size: larger</code>
  <h1 class="hero-title three">Slow boats to Kochi</h1>
</section>
<section>
  <code>font-size: smaller</code>
  <h1 class="hero-title four">Slow boats to Kochi</h1>
</section>
<section>
  <code>font-size: x-large</code>
  <h1 class="hero-title five">Slow boats to Kochi</h1>
</section>
<section>
  <code>font-size: 150%</code>
  <h1 class="hero-title six">Slow boats to Kochi</h1>
</section>
<section>
  <code>font-size: clamp(18px, 5vw, 40px)</code>
  <h1 class="hero-title seven">Slow boats to Kochi</h1>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`font-size: 24px\` | the letters are 24 pixels big |
| \`font-size: 1.25rem\` | the letters are a quarter bigger than those of the page |
| \`font-size: larger\` | the letters are one step bigger than those of the parent |
| \`font-size: smaller\` | the letters are one step smaller than those of the parent |
| \`font-size: x-large\` | the letters have the ready-made size "very large" |
| \`font-size: 150%\` | the letters are one and a half times those of the parent |
| \`font-size: clamp(18px, 5vw, 40px)\` | the letters grow with the window (5vw), between 18 and 40 pixels |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`font-size: 24px\` | akshar 24 pixel |
| \`font-size: 1.25rem\` | akshar page se chauthai bade |
| \`font-size: larger\` | akshar parent se ek kadam bade |
| \`font-size: smaller\` | akshar parent se ek kadam chhote |
| \`font-size: x-large\` | akshar ka taiyaar size "bahut bada" |
| \`font-size: 150%\` | akshar parent se dedh guna |
| \`font-size: clamp(18px, 5vw, 40px)\` | akshar window ke saath (5vw), 18 aur 40 pixel ke beech |` },
    { quiz: [{ q: { en: 'What does `font-size: x-large` do?', hi: '`font-size: x-large` kya karta hai?' }, options: [{ en: 'The letters have the ready-made size "very large"', hi: 'Akshar ka taiyaar size "bahut bada"' }, { en: 'The letters are one and a half times those of the parent', hi: 'Akshar parent se dedh guna' }, { en: 'The letters grow with the window (5vw), between 18 and 40 pixels', hi: 'Akshar window ke saath (5vw), 18 aur 40 pixel ke beech' }, { en: 'The letters are 24 pixels big', hi: 'Akshar 24 pixel' }], answer: 0, why: { en: '`font-size: x-large`: the letters have the ready-made size "very large".', hi: '`font-size: x-large`: akshar ka taiyaar size "bahut bada".' } }, { q: { en: 'Which line do you need for this: the letters are one step bigger than those of the parent?', hi: 'Iske liye kaunsi line: akshar parent se ek kadam bade?' }, options: ['font-size: larger', 'font-size: smaller', 'font-size: x-large', 'font-size: 150%'], answer: 0, why: { en: '`font-size: larger` is the one. The letters are one step bigger than those of the parent.', hi: '`font-size: larger` sahi hai. Akshar parent se ek kadam bade.' } }] },
    { exercise: { task: { en: '**The name of the shop** (`.shop-title`): the letters are 24 pixels big. You need `font-size`.', hi: '**Dukaan ka naam** (`.shop-title`): akshar 24 pixel. Isme `font-size` lagega.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".shop-title {\\n  font-size: 24px;\\n}");', solution: `.shop-title {
  font-size: 24px;
}` } },
    { exercise: { task: { en: '**The title of the evening** (`.event-title`): the letters are a quarter bigger than those of the page. You need `font-size`.', hi: '**Shaam ka title** (`.event-title`): akshar page se chauthai bade. Isme `font-size` lagega.' }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>`, starter: '', test: 'return sheet(".event-title {\\n  font-size: 1.25rem;\\n}");', solution: `.event-title {
  font-size: 1.25rem;
}` } },
    { exercise: { task: { en: '**The title of the book** (`.book-title`): the letters are one step bigger than those of the parent. You need `font-size`.', hi: '**Book ka title** (`.book-title`): akshar parent se ek kadam bade. Isme `font-size` lagega.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".book-title {\\n  font-size: larger;\\n}");', solution: `.book-title {
  font-size: larger;
}` } },
    { exercise: { task: { en: '**The name of the club** (`.club-title`): the letters are one step smaller than those of the parent. You need `font-size`.', hi: '**Club ka naam** (`.club-title`): akshar parent se ek kadam chhote. Isme `font-size` lagega.' }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".club-title {\\n  font-size: smaller;\\n}");', solution: `.club-title {
  font-size: smaller;
}` } },
    { exercise: { task: { en: '**The title of the film** (`.film-title`): the letters have the ready-made size "very large".', hi: '**Film ka title** (`.film-title`): akshar ka taiyaar size "bahut bada".' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: '', test: 'return sheet(".film-title {\\n  font-size: x-large;\\n}");', solution: `.film-title {
  font-size: x-large;
}`, hint: { en: 'You need `font-size`.', hi: 'Isme `font-size` lagega.' } } },
    { exercise: { task: { en: '**The heading of the menu** (`.menu-title`): the letters are one and a half times those of the parent.', hi: '**Menu ki heading** (`.menu-title`): akshar parent se dedh guna.' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: '', test: 'return sheet(".menu-title {\\n  font-size: 150%;\\n}");', solution: `.menu-title {
  font-size: 150%;
}`, hint: { en: 'You need `font-size`.', hi: 'Isme `font-size` lagega.' } } },
    { exercise: { task: { en: '**The sale sign** (`.sale-title`): the letters grow with the window (5vw), between 18 and 40 pixels.', hi: '**Sale ka board** (`.sale-title`): akshar window ke saath (5vw), 18 aur 40 pixel ke beech.' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: '', test: 'return sheet(".sale-title {\\n  font-size: clamp(18px, 5vw, 40px);\\n}");', solution: `.sale-title {
  font-size: clamp(18px, 5vw, 40px);
}`, hint: { en: 'You need `font-size`.', hi: 'Isme `font-size` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The poem** (`.poem`): the letters are a quarter bigger than those of the page.', hi: '**Khaali jagah bharo.** **Kavita** (`.poem`): akshar page se chauthai bade.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: `.poem {
  font-size: ___;
}`, test: 'return sheet(".poem {\\n  font-size: 1.25rem;\\n}");', solution: `.poem {
  font-size: 1.25rem;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The notice at the lift** (`.notice`): the letters are 24 pixels big.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Lift ka notice** (`.notice`): akshar 24 pixel.' }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>`, starter: `.notice {
  fon-size: 24px;
}`, test: 'return sheet(".notice {\\n  font-size: 24px;\\n}");', solution: `.notice {
  font-size: 24px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The review (\`.review\`): the letters are 24 pixels big
- The letter (\`.letter\`): the letters are a quarter bigger than those of the page`, hi: `**Do ek saath.**

- Review (\`.review\`): akshar 24 pixel
- Chitthi (\`.letter\`): akshar page se chauthai bade` }, html: `<style data-cs>
@layer base {
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>
<p class="letter">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>`, starter: '', test: 'return sheet(".review {\\n  font-size: 24px;\\n}\\n.letter {\\n  font-size: 1.25rem;\\n}");', solution: `.review {
  font-size: 24px;
}
.letter {
  font-size: 1.25rem;
}` } },
    { exercise: { task: { en: 'Fonts of the same size can look differently big. `font-size-adjust: 0.5` makes the small letters of all fonts equally high: use it for `.mix`.', hi: 'Same size ke font alag bade lag sakte hain. `font-size-adjust: 0.5` saare font ke chhote akshar barabar ooncha karta hai: `.mix` par lagao.' }, html: `<style data-cs>
@layer base {
  .mix { font: 30px Georgia, serif; }
  .mix span { font-family: Verdana, sans-serif; }
}
</style>
<p class="mix">Georgia and <span>Verdana</span> in one line</p>
<h1 class="hero">Twice as big</h1>`, starter: '', test: 'return sheet(".mix {\\n  font-size-adjust: 0.5;\\n}");', solution: `.mix {
  font-size-adjust: 0.5;
}` } },
    { exercise: { task: { en: '`.hero`: `2em` in a page with 20 pixels: set `font-size: 20px` for the `body` and `2em` for `.hero`.', hi: '`.hero`: 20 pixel wale page mein `2em`: `body` par `font-size: 20px`, `.hero` par `2em`.' }, html: `<style data-cs>
@layer base {
  .mix { font: 30px Georgia, serif; }
  .mix span { font-family: Verdana, sans-serif; }
}
</style>
<p class="mix">Georgia and <span>Verdana</span> in one line</p>
<h1 class="hero">Twice as big</h1>`, starter: '', test: 'return sheet("body {\\n  font-size: 20px;\\n}\\n.hero {\\n  font-size: 2em;\\n}");', solution: `body {
  font-size: 20px;
}
.hero {
  font-size: 2em;
}` } },
  ],
};
