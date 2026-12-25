export default {
  id: 'min-max-clamp',
  title: { en: 'The smaller one, the larger one, in between', hi: 'Chhota wala, bada wala, beech mein' },
  blocks: [
    { en: `Three functions choose for you:

- \`min(a, b)\` takes the **smaller**. \`width: min(100%, 600px)\` means: full width, but never more than 600.
- \`max(a, b)\` takes the **larger**. \`max(16px, 4vw)\` means: 4vw, but never less than 16.
- \`clamp(a, b, c)\` means: at least \`a\`, at best \`b\`, at most \`c\`. This is how letters grow with the screen without ever being too small or too big.`, hi: `Teen function tumhare liye chunte hain:

- \`min(a, b)\` **chhota** leta hai. \`width: min(100%, 600px)\` yaani poori chaudai, par 600 se zyada nahi.
- \`max(a, b)\` **bada** leta hai. \`max(16px, 4vw)\` yaani 4vw, par 16 se kam nahi.
- \`clamp(a, b, c)\` yaani kam se kam \`a\`, achha ho to \`b\`, zyada se zyada \`c\`. Isi se akshar screen ke saath badhte hain, na bahut chhote na bahut bade.` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { width: min(100%, 300px); }
.two { width: max(50%, 240px); }
.three { font-size: clamp(20px, 6vw, 48px); }
.four { font-size: max(18px, 1.2rem); }
.five { padding: clamp(12px, 5%, 40px); }
.six { width: min(100% - 32px, 280px); }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<main class="show">
<section>
  <code>width: min(100%, 300px)</code>
  <h1 class="hero-title one">Slow boats to Kochi</h1>
</section>
<section>
  <code>width: max(50%, 240px)</code>
  <h1 class="hero-title two">Slow boats to Kochi</h1>
</section>
<section>
  <code>font-size: clamp(20px, 6vw, 48px)</code>
  <h1 class="hero-title three">Slow boats to Kochi</h1>
</section>
<section>
  <code>font-size: max(18px, 1.2rem)</code>
  <h1 class="hero-title four">Slow boats to Kochi</h1>
</section>
<section>
  <code>padding: clamp(12px, 5%, 40px)</code>
  <h1 class="hero-title five">Slow boats to Kochi</h1>
</section>
<section>
  <code>width: min(100% - 32px, 280px)</code>
  <h1 class="hero-title six">Slow boats to Kochi</h1>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`width: min(100%, 300px)\` | full width, but never more than 300 pixels |
| \`width: max(50%, 240px)\` | half the width, but never less than 240 pixels |
| \`font-size: clamp(20px, 6vw, 48px)\` | the letters grow with the window (6vw), but stay between 20 and 48 pixels |
| \`font-size: max(18px, 1.2rem)\` | the letters are 1.2 times those of the page, but never below 18 pixels |
| \`padding: clamp(12px, 5%, 40px)\` | the air is 5 percent, at least 12 and at most 40 pixels |
| \`width: min(100% - 32px, 280px)\` | at most 280 pixels, and always 16 pixels free on both sides (32 together) |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`width: min(100%, 300px)\` | poori chaudai, par 300 pixel se zyada nahi |
| \`width: max(50%, 240px)\` | aadhi chaudai, par 240 pixel se kam nahi |
| \`font-size: clamp(20px, 6vw, 48px)\` | akshar window ke saath badhen (6vw), par 20 aur 48 pixel ke beech |
| \`font-size: max(18px, 1.2rem)\` | akshar page se 1.2 guna, par 18 pixel se kam nahi |
| \`padding: clamp(12px, 5%, 40px)\` | hawa 5 percent, kam se kam 12, zyada se zyada 40 pixel |
| \`width: min(100% - 32px, 280px)\` | zyada se zyada 280 pixel, dono taraf hamesha 16 pixel khaali (kul 32) |` },
    { quiz: [{ q: { en: 'What does `padding: clamp(12px, 5%, 40px)` do?', hi: '`padding: clamp(12px, 5%, 40px)` kya karta hai?' }, options: [{ en: 'The air is 5 percent, at least 12 and at most 40 pixels', hi: 'Hawa 5 percent, kam se kam 12, zyada se zyada 40 pixel' }, { en: 'At most 280 pixels, and always 16 pixels free on both sides (32 together)', hi: 'Zyada se zyada 280 pixel, dono taraf hamesha 16 pixel khaali (kul 32)' }, { en: 'Full width, but never more than 300 pixels', hi: 'Poori chaudai, par 300 pixel se zyada nahi' }, { en: 'Half the width, but never less than 240 pixels', hi: 'Aadhi chaudai, par 240 pixel se kam nahi' }], answer: 0, why: { en: '`padding: clamp(12px, 5%, 40px)`: the air is 5 percent, at least 12 and at most 40 pixels.', hi: '`padding: clamp(12px, 5%, 40px)`: hawa 5 percent, kam se kam 12, zyada se zyada 40 pixel.' } }, { q: { en: 'Which line do you need for this: half the width, but never less than 240 pixels?', hi: 'Iske liye kaunsi line: aadhi chaudai, par 240 pixel se kam nahi?' }, options: ['width: max(50%, 240px)', 'font-size: clamp(20px, 6vw, 48px)', 'font-size: max(18px, 1.2rem)', 'padding: clamp(12px, 5%, 40px)'], answer: 0, why: { en: '`width: max(50%, 240px)` is the one. Half the width, but never less than 240 pixels.', hi: '`width: max(50%, 240px)` sahi hai. Aadhi chaudai, par 240 pixel se kam nahi.' } }] },
    { exercise: { task: { en: '**The name of the shop** (`.shop-title`): full width, but never more than 300 pixels. You need `width`.', hi: '**Dukaan ka naam** (`.shop-title`): poori chaudai, par 300 pixel se zyada nahi. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".shop-title {\\n  width: min(100%, 300px);\\n}");', solution: `.shop-title {
  width: min(100%, 300px);
}` } },
    { exercise: { task: { en: '**The title of the evening** (`.event-title`): half the width, but never less than 240 pixels. You need `width`.', hi: '**Shaam ka title** (`.event-title`): aadhi chaudai, par 240 pixel se kam nahi. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>`, starter: '', test: 'return sheet(".event-title {\\n  width: max(50%, 240px);\\n}");', solution: `.event-title {
  width: max(50%, 240px);
}` } },
    { exercise: { task: { en: '**The title of the book** (`.book-title`): the letters grow with the window (6vw), but stay between 20 and 48 pixels. You need `font-size`.', hi: '**Book ka title** (`.book-title`): akshar window ke saath badhen (6vw), par 20 aur 48 pixel ke beech. Isme `font-size` lagega.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".book-title {\\n  font-size: clamp(20px, 6vw, 48px);\\n}");', solution: `.book-title {
  font-size: clamp(20px, 6vw, 48px);
}` } },
    { exercise: { task: { en: '**The name of the club** (`.club-title`): the letters are 1.2 times those of the page, but never below 18 pixels.', hi: '**Club ka naam** (`.club-title`): akshar page se 1.2 guna, par 18 pixel se kam nahi.' }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".club-title {\\n  font-size: max(18px, 1.2rem);\\n}");', solution: `.club-title {
  font-size: max(18px, 1.2rem);
}`, hint: { en: 'You need `font-size`.', hi: 'Isme `font-size` lagega.' } } },
    { exercise: { task: { en: '**The title of the film** (`.film-title`): the air is 5 percent, at least 12 and at most 40 pixels.', hi: '**Film ka title** (`.film-title`): hawa 5 percent, kam se kam 12, zyada se zyada 40 pixel.' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: '', test: 'return sheet(".film-title {\\n  padding: clamp(12px, 5%, 40px);\\n}");', solution: `.film-title {
  padding: clamp(12px, 5%, 40px);
}`, hint: { en: 'You need `padding`.', hi: 'Isme `padding` lagega.' } } },
    { exercise: { task: { en: '**The heading of the menu** (`.menu-title`): at most 280 pixels, and always 16 pixels free on both sides (32 together).', hi: '**Menu ki heading** (`.menu-title`): zyada se zyada 280 pixel, dono taraf hamesha 16 pixel khaali (kul 32).' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: '', test: 'return sheet(".menu-title {\\n  width: min(100% - 32px, 280px);\\n}");', solution: `.menu-title {
  width: min(100% - 32px, 280px);
}`, hint: { en: 'You need `width`.', hi: 'Isme `width` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The sale sign** (`.sale-title`): at most 280 pixels, and always 16 pixels free on both sides (32 together).', hi: '**Khaali jagah bharo.** **Sale ka board** (`.sale-title`): zyada se zyada 280 pixel, dono taraf hamesha 16 pixel khaali (kul 32).' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: `.sale-title {
  width: ___;
}`, test: 'return sheet(".sale-title {\\n  width: min(100% - 32px, 280px);\\n}");', solution: `.sale-title {
  width: min(100% - 32px, 280px);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The gift box** (`.gift`): at most 280 pixels, and always 16 pixels free on both sides (32 together).', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Gift box** (`.gift`): zyada se zyada 280 pixel, dono taraf hamesha 16 pixel khaali (kul 32).' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>`, starter: `.gift {
  widths: min(100% - 32px, 280px);
}`, test: 'return sheet(".gift {\\n  width: min(100% - 32px, 280px);\\n}");', solution: `.gift {
  width: min(100% - 32px, 280px);
}` } },
    { exercise: { task: { en: `**Two at once.**

- The ticket (\`.ticket\`): the air is 5 percent, at least 12 and at most 40 pixels
- The blue tile (\`.tile\`): at most 280 pixels, and always 16 pixels free on both sides (32 together)`, hi: `**Do ek saath.**

- Ticket (\`.ticket\`): hawa 5 percent, kam se kam 12, zyada se zyada 40 pixel
- Neeli tile (\`.tile\`): zyada se zyada 280 pixel, dono taraf hamesha 16 pixel khaali (kul 32)` }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="ticket">Seat 14, by the window</div>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".ticket {\\n  padding: clamp(12px, 5%, 40px);\\n}\\n.tile {\\n  width: min(100% - 32px, 280px);\\n}");', solution: `.ticket {
  padding: clamp(12px, 5%, 40px);
}
.tile {
  width: min(100% - 32px, 280px);
}` } },
    { quiz: [{ q: { en: '`width: min(80%, 500px)` in a parent of 1000 pixels. How wide?', hi: '1000 pixel ke parent mein `width: min(80%, 500px)`. Kitna chauda?' }, options: [{ en: '800 pixels', hi: '800 pixel' }, { en: '500 pixels', hi: '500 pixel' }, { en: '1000 pixels', hi: '1000 pixel' }], answer: 1, why: { en: '80% would be 800. The smaller one is 500.', hi: '80% 800 hota. Chhota 500 hai.' } }, { q: { en: 'What does the first value of `clamp()` mean?', hi: '`clamp()` ki pehli value ka matlab?' }, options: [{ en: 'The smallest allowed value', hi: 'Sabse chhoti allowed value' }, { en: 'The best value', hi: 'Sabse achhi value' }, { en: 'The largest value', hi: 'Sabse badi value' }], answer: 0, why: { en: 'Least, wish, most.', hi: 'Kam se kam, ichchha, zyada se zyada.' } }] },
  ],
};
