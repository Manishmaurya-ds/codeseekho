export default {
  id: 'writing-directions',
  title: { en: 'Text from top to bottom, from right to left', hi: 'Upar se neeche, right se left' },
  blocks: [
    { en: 'Not every script runs from left to right. `writing-mode` turns whole lines: useful for Japanese, for labels at the side of a poster, for the first column of a narrow table. `direction` says from which side people read.', hi: 'Har lipi left se right nahi chalti. `writing-mode` poori lines ghumata hai: Japanese ke liye, poster ke side label ke liye, patli table ke pehle column ke liye. `direction` batata hai log kis taraf se padhte hain.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { writing-mode: vertical-rl; }
.two { writing-mode: vertical-lr; }
.three { writing-mode: sideways-lr; }
.four {
  writing-mode: vertical-rl;
  text-orientation: upright;
}
.five {
  writing-mode: vertical-rl;
  text-orientation: sideways;
}
.six { direction: rtl; }
.seven { direction: rtl; unicode-bidi: bidi-override; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<main class="show">
<section>
  <code>writing-mode: vertical-rl</code>
  <h2 class="menu-title one">Hot, cold, sweet</h2>
</section>
<section>
  <code>writing-mode: vertical-lr</code>
  <h2 class="menu-title two">Hot, cold, sweet</h2>
</section>
<section>
  <code>writing-mode: sideways-lr</code>
  <h2 class="menu-title three">Hot, cold, sweet</h2>
</section>
<section>
  <code>writing-mode: vertical-rl; text-orientation: upright</code>
  <h2 class="menu-title four">Hot, cold, sweet</h2>
</section>
<section>
  <code>writing-mode: vertical-rl; text-orientation: sideways</code>
  <h2 class="menu-title five">Hot, cold, sweet</h2>
</section>
<section>
  <code>direction: rtl</code>
  <h2 class="menu-title six">Hot, cold, sweet</h2>
</section>
<section>
  <code>direction: rtl; unicode-bidi: bidi-override</code>
  <h2 class="menu-title seven">Hot, cold, sweet</h2>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`writing-mode: vertical-rl\` | the lines run from top to bottom, the next line is on the left |
| \`writing-mode: vertical-lr\` | the lines run from top to bottom, the next line is on the right |
| \`writing-mode: sideways-lr\` | the whole text is turned to the left, it runs from bottom to top |
| \`writing-mode: vertical-rl; text-orientation: upright\` | the lines run down, and every letter stands upright |
| \`writing-mode: vertical-rl; text-orientation: sideways\` | the lines run down, and all letters lie on their side |
| \`direction: rtl\` | the text starts on the right, like Arabic |
| \`direction: rtl; unicode-bidi: bidi-override\` | the letters themselves are written backwards |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`writing-mode: vertical-rl\` | lines upar se neeche, agli line left mein |
| \`writing-mode: vertical-lr\` | lines upar se neeche, agli line right mein |
| \`writing-mode: sideways-lr\` | poora text left ghooma hua, neeche se upar |
| \`writing-mode: vertical-rl; text-orientation: upright\` | lines neeche chalti hain, har akshar seedha khada |
| \`writing-mode: vertical-rl; text-orientation: sideways\` | lines neeche, saare akshar lete hue |
| \`direction: rtl\` | text right se shuru, Arabic jaisa |
| \`direction: rtl; unicode-bidi: bidi-override\` | akshar khud ulte likhe hue |` },
    { quiz: [{ q: { en: 'What does `writing-mode: sideways-lr` do?', hi: '`writing-mode: sideways-lr` kya karta hai?' }, options: [{ en: 'The whole text is turned to the left, it runs from bottom to top', hi: 'Poora text left ghooma hua, neeche se upar' }, { en: 'The lines run down, and every letter stands upright', hi: 'Lines neeche chalti hain, har akshar seedha khada' }, { en: 'The lines run down, and all letters lie on their side', hi: 'Lines neeche, saare akshar lete hue' }, { en: 'The text starts on the right, like Arabic', hi: 'Text right se shuru, Arabic jaisa' }], answer: 0, why: { en: '`writing-mode: sideways-lr`: the whole text is turned to the left, it runs from bottom to top.', hi: '`writing-mode: sideways-lr`: poora text left ghooma hua, neeche se upar.' } }, { q: { en: 'Which line do you need for this: the lines run from top to bottom, the next line is on the right?', hi: 'Iske liye kaunsi line: lines upar se neeche, agli line right mein?' }, options: ['writing-mode: vertical-lr', 'writing-mode: sideways-lr', 'writing-mode: vertical-rl; text-orientation: upright', 'writing-mode: vertical-rl; text-orientation: sideways'], answer: 0, why: { en: '`writing-mode: vertical-lr` is the one. The lines run from top to bottom, the next line is on the right.', hi: '`writing-mode: vertical-lr` sahi hai. Lines upar se neeche, agli line right mein.' } }] },
    { exercise: { task: { en: '**The sale sign** (`.sale-title`): the lines run from top to bottom, the next line is on the left. You need `writing-mode`.', hi: '**Sale ka board** (`.sale-title`): lines upar se neeche, agli line left mein. Isme `writing-mode` lagega.' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: '', test: 'return sheet(".sale-title {\\n  writing-mode: vertical-rl;\\n}");', solution: `.sale-title {
  writing-mode: vertical-rl;
}` } },
    { exercise: { task: { en: '**The big title** (`.hero-title`): the lines run from top to bottom, the next line is on the right. You need `writing-mode`.', hi: '**Bada title** (`.hero-title`): lines upar se neeche, agli line right mein. Isme `writing-mode` lagega.' }, html: `<style data-cs>
@layer base {
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<h1 class="hero-title">Slow boats to Kochi</h1>`, starter: '', test: 'return sheet(".hero-title {\\n  writing-mode: vertical-lr;\\n}");', solution: `.hero-title {
  writing-mode: vertical-lr;
}` } },
    { exercise: { task: { en: '**The name of the shop** (`.shop-title`): the whole text is turned to the left, it runs from bottom to top. You need `writing-mode`.', hi: '**Dukaan ka naam** (`.shop-title`): poora text left ghooma hua, neeche se upar. Isme `writing-mode` lagega.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".shop-title {\\n  writing-mode: sideways-lr;\\n}");', solution: `.shop-title {
  writing-mode: sideways-lr;
}` } },
    { exercise: { task: { en: '**The title of the evening** (`.event-title`): the lines run down, and every letter stands upright. You need `writing-mode`, `text-orientation`.', hi: '**Shaam ka title** (`.event-title`): lines neeche chalti hain, har akshar seedha khada. Isme `writing-mode`, `text-orientation` lagega.' }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>`, starter: '', test: 'return sheet(".event-title {\\n  writing-mode: vertical-rl;\\n  text-orientation: upright;\\n}");', solution: `.event-title {
  writing-mode: vertical-rl;
  text-orientation: upright;
}` } },
    { exercise: { task: { en: '**The title of the book** (`.book-title`): the lines run down, and all letters lie on their side.', hi: '**Book ka title** (`.book-title`): lines neeche, saare akshar lete hue.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".book-title {\\n  writing-mode: vertical-rl;\\n  text-orientation: sideways;\\n}");', solution: `.book-title {
  writing-mode: vertical-rl;
  text-orientation: sideways;
}`, hint: { en: 'You need `writing-mode`, `text-orientation`.', hi: 'Isme `writing-mode`, `text-orientation` lagega.' } } },
    { exercise: { task: { en: '**The name of the club** (`.club-title`): the text starts on the right, like Arabic.', hi: '**Club ka naam** (`.club-title`): text right se shuru, Arabic jaisa.' }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".club-title {\\n  direction: rtl;\\n}");', solution: `.club-title {
  direction: rtl;
}`, hint: { en: 'You need `direction`.', hi: 'Isme `direction` lagega.' } } },
    { exercise: { task: { en: '**The title of the film** (`.film-title`): the letters themselves are written backwards.', hi: '**Film ka title** (`.film-title`): akshar khud ulte likhe hue.' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: '', test: 'return sheet(".film-title {\\n  direction: rtl;\\n  unicode-bidi: bidi-override;\\n}");', solution: `.film-title {
  direction: rtl;
  unicode-bidi: bidi-override;
}`, hint: { en: 'You need `direction`, `unicode-bidi`.', hi: 'Isme `direction`, `unicode-bidi` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The heading of the menu** (`.menu-title`): the lines run from top to bottom, the next line is on the left.', hi: '**Khaali jagah bharo.** **Menu ki heading** (`.menu-title`): lines upar se neeche, agli line left mein.' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: `.menu-title {
  writing-mode: ___;
}`, test: 'return sheet(".menu-title {\\n  writing-mode: vertical-rl;\\n}");', solution: `.menu-title {
  writing-mode: vertical-rl;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The sale sign** (`.sale-title`): the lines run down, and every letter stands upright.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Sale ka board** (`.sale-title`): lines neeche chalti hain, har akshar seedha khada.' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: `.sale-title {
  writing-mode: vertical-rl;
  text-orientation upright;
}`, test: 'return sheet(".sale-title {\\n  writing-mode: vertical-rl;\\n  text-orientation: upright;\\n}");', solution: `.sale-title {
  writing-mode: vertical-rl;
  text-orientation: upright;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The big title (\`.hero-title\`): the lines run from top to bottom, the next line is on the left
- The name of the shop (\`.shop-title\`): the lines run from top to bottom, the next line is on the right`, hi: `**Do ek saath.**

- Bada title (\`.hero-title\`): lines upar se neeche, agli line left mein
- Dukaan ka naam (\`.shop-title\`): lines upar se neeche, agli line right mein` }, html: `<style data-cs>
@layer base {
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="hero-title">Slow boats to Kochi</h1>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".hero-title {\\n  writing-mode: vertical-rl;\\n}\\n.shop-title {\\n  writing-mode: vertical-lr;\\n}");', solution: `.hero-title {
  writing-mode: vertical-rl;
}
.shop-title {
  writing-mode: vertical-lr;
}` } },
    { warn: { en: 'For real Arabic or Hebrew write `dir="rtl"` in the HTML. It belongs to the content, not to the look.', hi: 'Asli Arabic ya Hebrew ke liye HTML mein `dir="rtl"` likho. Ye content ka hissa hai, dikhawat ka nahi.' } },
    { exercise: { task: { en: 'The number 12 in the vertical date should stand upright in one place: `text-combine-upright: all` for the `b` in `.date`.', hi: 'Khadi tareekh mein 12 ek jagah mein seedha khada ho: `.date` ke `b` par `text-combine-upright: all`.' }, html: `<style data-cs>
@layer base {
  .date { writing-mode: vertical-rl; font-size: 28px; height: 160px; }
  .poster { display: flex; gap: 14px; background: #ffe0ea; padding: 20px; }
}
</style>
<div class="date">2027年<b>12</b>月</div>
<div class="poster"><b class="side">Summer 2027</b><h1>Slow<br>boats</h1></div>`, starter: '', test: 'return sheet(".date b {\\n  text-combine-upright: all;\\n}");', solution: `.date b {
  text-combine-upright: all;
}` } },
    { exercise: { task: { en: 'On the poster, `.side` runs from bottom to top (`sideways-lr`), with 3 pixels between the letters.', hi: 'Poster par `.side` neeche se upar (`sideways-lr`), aksharon ke beech 3 pixel.' }, html: `<style data-cs>
@layer base {
  .date { writing-mode: vertical-rl; font-size: 28px; height: 160px; }
  .poster { display: flex; gap: 14px; background: #ffe0ea; padding: 20px; }
}
</style>
<div class="date">2027年<b>12</b>月</div>
<div class="poster"><b class="side">Summer 2027</b><h1>Slow<br>boats</h1></div>`, starter: '', test: 'return sheet(".side {\\n  writing-mode: sideways-lr;\\n  letter-spacing: 3px;\\n}");', solution: `.side {
  writing-mode: sideways-lr;
  letter-spacing: 3px;
}` } },
  ],
};
