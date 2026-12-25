export default {
  id: 'colour-hsl',
  title: { en: 'Think like a painter: hsl and hwb', hi: 'Painter ki tarah socho: hsl aur hwb' },
  blocks: [
    { en: `\`hsl(hue saturation lightness)\` is easier for people:

1. **Hue** is the place on the colour wheel, in degrees: 0 red, 60 yellow, 120 green, 180 cyan, 240 blue, 300 pink.
2. **Saturation**: 0% grey, 100% full colour.
3. **Lightness**: 0% black, 50% normal, 100% white.

So you get a darker shade by changing only the last number. \`hwb(hue whiteness blackness)\` works like mixing paint: take a hue, add white, add black. In old files you also meet \`hsla(200, 70%, 45%, 0.5)\` with commas: the same, half see-through.`, hi: `\`hsl(hue saturation lightness)\` insaan ke liye aasaan:

1. **Hue** rang ke pahiye par jagah, degree mein: 0 laal, 60 peela, 120 hara, 180 cyan, 240 neela, 300 pink.
2. **Saturation**: 0% grey, 100% poora rang.
3. **Lightness**: 0% kaala, 50% normal, 100% safed.

Yaani gehra shade sirf aakhri number badal kar. \`hwb(hue whiteness blackness)\` paint milane jaisa: hue lo, safed milao, kaala milao. Purani files mein \`hsla(200, 70%, 45%, 0.5)\` comma ke saath bhi milega: wahi, aadha paardarshi.` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { background: hsl(0 80% 60%); }
.two { background: hsl(200 70% 45%); }
.three { background: hsl(140 40% 90%); }
.four { background: hsl(280 60% 25% / 80%); }
.five { background: hwb(30 20% 10%); }
.six { color: hsl(330 90% 40%); }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
}
</style>
<main class="show">
<section>
  <code>background: hsl(0 80% 60%)</code>
  <div class="poster one">Swap your old books</div>
</section>
<section>
  <code>background: hsl(200 70% 45%)</code>
  <div class="poster two">Swap your old books</div>
</section>
<section>
  <code>background: hsl(140 40% 90%)</code>
  <div class="poster three">Swap your old books</div>
</section>
<section>
  <code>background: hsl(280 60% 25% / 80%)</code>
  <div class="poster four">Swap your old books</div>
</section>
<section>
  <code>background: hwb(30 20% 10%)</code>
  <div class="poster five">Swap your old books</div>
</section>
<section>
  <code>color: hsl(330 90% 40%)</code>
  <div class="poster six">Swap your old books</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`background: hsl(0 80% 60%)\` | the ground is a strong red: hue 0, saturation 80%, lightness 60% |
| \`background: hsl(200 70% 45%)\` | the ground is sky blue: hue 200, saturation 70%, lightness 45% |
| \`background: hsl(140 40% 90%)\` | the ground is a very light green: hue 140, saturation 40%, lightness 90% |
| \`background: hsl(280 60% 25% / 80%)\` | the ground is a dark violet (280, 60%, 25%), 80% solid |
| \`background: hwb(30 20% 10%)\` | the ground is orange paint (hue 30) with 20% white and 10% black |
| \`color: hsl(330 90% 40%)\` | the letters are a strong pink: 330, 90%, 40% |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`background: hsl(0 80% 60%)\` | zameen tez laal: hue 0, saturation 80%, lightness 60% |
| \`background: hsl(200 70% 45%)\` | zameen aasmani: hue 200, saturation 70%, lightness 45% |
| \`background: hsl(140 40% 90%)\` | zameen bahut halki hari: hue 140, saturation 40%, lightness 90% |
| \`background: hsl(280 60% 25% / 80%)\` | zameen gehri baingani (280, 60%, 25%), 80% thos |
| \`background: hwb(30 20% 10%)\` | zameen orange paint (hue 30), 20% safed, 10% kaala |
| \`color: hsl(330 90% 40%)\` | akshar tez pink: 330, 90%, 40% |` },
    { quiz: [{ q: { en: 'What does `background: hwb(30 20% 10%)` do?', hi: '`background: hwb(30 20% 10%)` kya karta hai?' }, options: [{ en: 'The letters are a strong pink: 330, 90%, 40%', hi: 'Akshar tez pink: 330, 90%, 40%' }, { en: 'The ground is a strong red: hue 0, saturation 80%, lightness 60%', hi: 'Zameen tez laal: hue 0, saturation 80%, lightness 60%' }, { en: 'The ground is sky blue: hue 200, saturation 70%, lightness 45%', hi: 'Zameen aasmani: hue 200, saturation 70%, lightness 45%' }, { en: 'The ground is orange paint (hue 30) with 20% white and 10% black', hi: 'Zameen orange paint (hue 30), 20% safed, 10% kaala' }], answer: 3, why: { en: '`background: hwb(30 20% 10%)`: the ground is orange paint (hue 30) with 20% white and 10% black.', hi: '`background: hwb(30 20% 10%)`: zameen orange paint (hue 30), 20% safed, 10% kaala.' } }, { q: { en: 'Which line do you need for this: the ground is a dark violet (280, 60%, 25%), 80% solid?', hi: 'Iske liye kaunsi line: zameen gehri baingani (280, 60%, 25%), 80% thos?' }, options: ['background: hwb(30 20% 10%)', 'color: hsl(330 90% 40%)', 'background: hsl(0 80% 60%)', 'background: hsl(280 60% 25% / 80%)'], answer: 3, why: { en: '`background: hsl(280 60% 25% / 80%)` is the one. The ground is a dark violet (280, 60%, 25%), 80% solid.', hi: '`background: hsl(280 60% 25% / 80%)` sahi hai. Zameen gehri baingani (280, 60%, 25%), 80% thos.' } }] },
    { exercise: { task: { en: '**The lunch box** (`.lunchbox`): the ground is a strong red: hue 0, saturation 80%, lightness 60%. You need `background`.', hi: '**Tiffin** (`.lunchbox`): zameen tez laal: hue 0, saturation 80%, lightness 60%. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  background: hsl(0 80% 60%);\\n}");', solution: `.lunchbox {
  background: hsl(0 80% 60%);
}` } },
    { exercise: { task: { en: '**The big title** (`.hero-title`): the ground is sky blue: hue 200, saturation 70%, lightness 45%. You need `background`.', hi: '**Bada title** (`.hero-title`): zameen aasmani: hue 200, saturation 70%, lightness 45%. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<h1 class="hero-title">Slow boats to Kochi</h1>`, starter: '', test: 'return sheet(".hero-title {\\n  background: hsl(200 70% 45%);\\n}");', solution: `.hero-title {
  background: hsl(200 70% 45%);
}` } },
    { exercise: { task: { en: '**The name of the shop** (`.shop-title`): the ground is a very light green: hue 140, saturation 40%, lightness 90%. You need `background`.', hi: '**Dukaan ka naam** (`.shop-title`): zameen bahut halki hari: hue 140, saturation 40%, lightness 90%. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".shop-title {\\n  background: hsl(140 40% 90%);\\n}");', solution: `.shop-title {
  background: hsl(140 40% 90%);
}` } },
    { exercise: { task: { en: '**The title of the evening** (`.event-title`): the ground is a dark violet (280, 60%, 25%), 80% solid.', hi: '**Shaam ka title** (`.event-title`): zameen gehri baingani (280, 60%, 25%), 80% thos.' }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>`, starter: '', test: 'return sheet(".event-title {\\n  background: hsl(280 60% 25% / 80%);\\n}");', solution: `.event-title {
  background: hsl(280 60% 25% / 80%);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The title of the book** (`.book-title`): the ground is orange paint (hue 30) with 20% white and 10% black.', hi: '**Book ka title** (`.book-title`): zameen orange paint (hue 30), 20% safed, 10% kaala.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".book-title {\\n  background: hwb(30 20% 10%);\\n}");', solution: `.book-title {
  background: hwb(30 20% 10%);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The name of the club** (`.club-title`): the letters are a strong pink: 330, 90%, 40%.', hi: '**Club ka naam** (`.club-title`): akshar tez pink: 330, 90%, 40%.' }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".club-title {\\n  color: hsl(330 90% 40%);\\n}");', solution: `.club-title {
  color: hsl(330 90% 40%);
}`, hint: { en: 'You need `color`.', hi: 'Isme `color` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The title of the film** (`.film-title`): the letters are a strong pink: 330, 90%, 40%.', hi: '**Khaali jagah bharo.** **Film ka title** (`.film-title`): akshar tez pink: 330, 90%, 40%.' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: `.film-title {
  color: ___;
}`, test: 'return sheet(".film-title {\\n  color: hsl(330 90% 40%);\\n}");', solution: `.film-title {
  color: hsl(330 90% 40%);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The heading of the menu** (`.menu-title`): the ground is a strong red: hue 0, saturation 80%, lightness 60%.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Menu ki heading** (`.menu-title`): zameen tez laal: hue 0, saturation 80%, lightness 60%.' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: `menu-title {
  background: hsl(0 80% 60%);
}`, test: 'return sheet(".menu-title {\\n  background: hsl(0 80% 60%);\\n}");', solution: `.menu-title {
  background: hsl(0 80% 60%);
}` } },
    { exercise: { task: { en: `**Two at once.**

- The sale sign (\`.sale-title\`): the ground is a very light green: hue 140, saturation 40%, lightness 90%
- The gift box (\`.gift\`): the letters are a strong pink: 330, 90%, 40%`, hi: `**Do ek saath.**

- Sale ka board (\`.sale-title\`): zameen bahut halki hari: hue 140, saturation 40%, lightness 90%
- Gift box (\`.gift\`): akshar tez pink: 330, 90%, 40%` }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".sale-title {\\n  background: hsl(140 40% 90%);\\n}\\n.gift {\\n  color: hsl(330 90% 40%);\\n}");', solution: `.sale-title {
  background: hsl(140 40% 90%);
}
.gift {
  color: hsl(330 90% 40%);
}` } },
    { exercise: { task: { en: 'Five shades of one colour: hue 210, saturation 70%, lightness 90%, 70%, 50%, 30%, 15% as backgrounds of `.a` to `.e`.', hi: 'Ek rang ke paanch shade: hue 210, saturation 70%, lightness 90%, 70%, 50%, 30%, 15%, `.a` se `.e` ke background.' }, html: `<style data-cs>
@layer base {
  .row { display: flex; }
  .row i { flex: 1; padding: 30px 0; text-align: center; font-style: normal; }
}
</style>
<div class="row"><i class="a">90</i><i class="b">70</i><i class="c">50</i><i class="d">30</i><i class="e">15</i></div>`, starter: '', test: 'return sheet(".a { background: hsl(210 70% 90%); }\\n.b { background: hsl(210 70% 70%); }\\n.c { background: hsl(210 70% 50%); }\\n.d { background: hsl(210 70% 30%); }\\n.e { background: hsl(210 70% 15%); }");', solution: `.a { background: hsl(210 70% 90%); }
.b { background: hsl(210 70% 70%); }
.c { background: hsl(210 70% 50%); }
.d { background: hsl(210 70% 30%); }
.e { background: hsl(210 70% 15%); }` } },
    { quiz: [{ q: { en: 'Which one is a dark green?', hi: 'Gehra hara kaunsa?' }, options: ['`hsl(120 80% 90%)`', '`hsl(120 80% 20%)`', '`hsl(0 80% 20%)`'], answer: 1, why: { en: 'Hue 120 is green, a low lightness is dark.', hi: 'Hue 120 hara, kam lightness gehra.' } }] },
  ],
};
