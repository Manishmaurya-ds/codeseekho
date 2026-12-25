export default {
  id: 'font-shorthand',
  title: { en: 'Everything in one line: font', hi: 'Sab ek line mein: font' },
  blocks: [
    { en: 'The short form has a fixed order: **style, variant, weight, width, size / line-height, family**. Size and family are always needed, everything else may be missing.', hi: 'Chhote roop ka order pakka hai: **style, variant, weight, width, size / line-height, family**. Size aur family hamesha chahiye, baaki chhod sakte ho.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { font: 20px Georgia, serif; }
.two { font: bold 24px/1.3 system-ui; }
.three { font: italic 18px/1.6 Georgia, serif; }
.four { font: 900 40px/1 Arial, sans-serif; }
.five {
  font: italic small-caps 300 22px/1.4 Georgia, serif;
}
.six { font: menu; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<main class="show">
<section>
  <code>font: 20px Georgia, serif</code>
  <h1 class="hero-title one">Slow boats to Kochi</h1>
</section>
<section>
  <code>font: bold 24px/1.3 system-ui</code>
  <h1 class="hero-title two">Slow boats to Kochi</h1>
</section>
<section>
  <code>font: italic 18px/1.6 Georgia, serif</code>
  <h1 class="hero-title three">Slow boats to Kochi</h1>
</section>
<section>
  <code>font: 900 40px/1 Arial, sans-serif</code>
  <h1 class="hero-title four">Slow boats to Kochi</h1>
</section>
<section>
  <code>font: italic small-caps 300 22px/1.4 Georgia, serif</code>
  <h1 class="hero-title five">Slow boats to Kochi</h1>
</section>
<section>
  <code>font: menu</code>
  <h1 class="hero-title six">Slow boats to Kochi</h1>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`font: 20px Georgia, serif\` | size 20 pixels, Georgia or any \`serif\` font |
| \`font: bold 24px/1.3 system-ui\` | bold, 24 pixels, line height 1.3, the font of the device (\`system-ui\`) |
| \`font: italic 18px/1.6 Georgia, serif\` | slanted, 18 pixels, line height 1.6, Georgia or any \`serif\` |
| \`font: 900 40px/1 Arial, sans-serif\` | weight 900, 40 pixels, line height 1, Arial or any \`sans-serif\` |
| \`font: italic small-caps 300 22px/1.4 Georgia, serif\` | slanted, small capitals, weight 300, 22 pixels, line height 1.4, Georgia or \`serif\` |
| \`font: menu\` | the letters that this device uses in its menus |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`font: 20px Georgia, serif\` | size 20 pixel, Georgia ya koi \`serif\` |
| \`font: bold 24px/1.3 system-ui\` | bold, 24 pixel, line height 1.3, device ka font (\`system-ui\`) |
| \`font: italic 18px/1.6 Georgia, serif\` | tirchha, 18 pixel, line height 1.6, Georgia ya koi \`serif\` |
| \`font: 900 40px/1 Arial, sans-serif\` | motai 900, 40 pixel, line height 1, Arial ya koi \`sans-serif\` |
| \`font: italic small-caps 300 22px/1.4 Georgia, serif\` | tirchha, chhote bade-akshar, motai 300, 22 pixel, line height 1.4, Georgia ya \`serif\` |
| \`font: menu\` | wo akshar jo ye device apne menu mein use karta hai |` },
    { quiz: [{ q: { en: 'What does `font: italic small-caps 300 22px/1.4 Georgia, serif` do?', hi: '`font: italic small-caps 300 22px/1.4 Georgia, serif` kya karta hai?' }, options: [{ en: 'Bold, 24 pixels, line height 1.3, the font of the device (`system-ui`)', hi: 'Bold, 24 pixel, line height 1.3, device ka font (`system-ui`)' }, { en: 'Slanted, small capitals, weight 300, 22 pixels, line height 1.4, Georgia or `serif`', hi: 'Tirchha, chhote bade-akshar, motai 300, 22 pixel, line height 1.4, Georgia ya `serif`' }, { en: 'The letters that this device uses in its menus', hi: 'Wo akshar jo ye device apne menu mein use karta hai' }, { en: 'Size 20 pixels, Georgia or any `serif` font', hi: 'Size 20 pixel, Georgia ya koi `serif`' }], answer: 1, why: { en: '`font: italic small-caps 300 22px/1.4 Georgia, serif`: slanted, small capitals, weight 300, 22 pixels, line height 1.4, Georgia or `serif`.', hi: '`font: italic small-caps 300 22px/1.4 Georgia, serif`: tirchha, chhote bade-akshar, motai 300, 22 pixel, line height 1.4, Georgia ya `serif`.' } }, { q: { en: 'Which line do you need for this: weight 900, 40 pixels, line height 1, Arial or any `sans-serif`?', hi: 'Iske liye kaunsi line: motai 900, 40 pixel, line height 1, Arial ya koi `sans-serif`?' }, options: ['font: 20px Georgia, serif', 'font: 900 40px/1 Arial, sans-serif', 'font: italic small-caps 300 22px/1.4 Georgia, serif', 'font: menu'], answer: 1, why: { en: '`font: 900 40px/1 Arial, sans-serif` is the one. Weight 900, 40 pixels, line height 1, Arial or any `sans-serif`.', hi: '`font: 900 40px/1 Arial, sans-serif` sahi hai. Motai 900, 40 pixel, line height 1, Arial ya koi `sans-serif`.' } }] },
    { exercise: { task: { en: '**The name of the shop** (`.shop-title`): size 20 pixels, Georgia or any `serif` font. You need `font`.', hi: '**Dukaan ka naam** (`.shop-title`): size 20 pixel, Georgia ya koi `serif`. Isme `font` lagega.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".shop-title {\\n  font: 20px Georgia, serif;\\n}");', solution: `.shop-title {
  font: 20px Georgia, serif;
}` } },
    { exercise: { task: { en: '**The title of the evening** (`.event-title`): bold, 24 pixels, line height 1.3, the font of the device (`system-ui`). You need `font`.', hi: '**Shaam ka title** (`.event-title`): bold, 24 pixel, line height 1.3, device ka font (`system-ui`). Isme `font` lagega.' }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>`, starter: '', test: 'return sheet(".event-title {\\n  font: bold 24px/1.3 system-ui;\\n}");', solution: `.event-title {
  font: bold 24px/1.3 system-ui;
}` } },
    { exercise: { task: { en: '**The title of the book** (`.book-title`): slanted, 18 pixels, line height 1.6, Georgia or any `serif`. You need `font`.', hi: '**Book ka title** (`.book-title`): tirchha, 18 pixel, line height 1.6, Georgia ya koi `serif`. Isme `font` lagega.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".book-title {\\n  font: italic 18px/1.6 Georgia, serif;\\n}");', solution: `.book-title {
  font: italic 18px/1.6 Georgia, serif;
}` } },
    { exercise: { task: { en: '**The name of the club** (`.club-title`): weight 900, 40 pixels, line height 1, Arial or any `sans-serif`.', hi: '**Club ka naam** (`.club-title`): motai 900, 40 pixel, line height 1, Arial ya koi `sans-serif`.' }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".club-title {\\n  font: 900 40px/1 Arial, sans-serif;\\n}");', solution: `.club-title {
  font: 900 40px/1 Arial, sans-serif;
}`, hint: { en: 'You need `font`.', hi: 'Isme `font` lagega.' } } },
    { exercise: { task: { en: '**The title of the film** (`.film-title`): slanted, small capitals, weight 300, 22 pixels, line height 1.4, Georgia or `serif`.', hi: '**Film ka title** (`.film-title`): tirchha, chhote bade-akshar, motai 300, 22 pixel, line height 1.4, Georgia ya `serif`.' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: '', test: 'return sheet(".film-title {\\n  font: italic small-caps 300 22px/1.4 Georgia, serif;\\n}");', solution: `.film-title {
  font: italic small-caps 300 22px/1.4 Georgia, serif;
}`, hint: { en: 'You need `font`.', hi: 'Isme `font` lagega.' } } },
    { exercise: { task: { en: '**The heading of the menu** (`.menu-title`): the letters that this device uses in its menus.', hi: '**Menu ki heading** (`.menu-title`): wo akshar jo ye device apne menu mein use karta hai.' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: '', test: 'return sheet(".menu-title {\\n  font: menu;\\n}");', solution: `.menu-title {
  font: menu;
}`, hint: { en: 'You need `font`.', hi: 'Isme `font` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The sale sign** (`.sale-title`): slanted, 18 pixels, line height 1.6, Georgia or any `serif`.', hi: '**Khaali jagah bharo.** **Sale ka board** (`.sale-title`): tirchha, 18 pixel, line height 1.6, Georgia ya koi `serif`.' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: `.sale-title {
  font: ___;
}`, test: 'return sheet(".sale-title {\\n  font: italic 18px/1.6 Georgia, serif;\\n}");', solution: `.sale-title {
  font: italic 18px/1.6 Georgia, serif;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The poem** (`.poem`): slanted, 18 pixels, line height 1.6, Georgia or any `serif`.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Kavita** (`.poem`): tirchha, 18 pixel, line height 1.6, Georgia ya koi `serif`.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: `poem {
  font: italic 18px/1.6 Georgia, serif;
}`, test: 'return sheet(".poem {\\n  font: italic 18px/1.6 Georgia, serif;\\n}");', solution: `.poem {
  font: italic 18px/1.6 Georgia, serif;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The notice at the lift (\`.notice\`): weight 900, 40 pixels, line height 1, Arial or any \`sans-serif\`
- The review (\`.review\`): slanted, 18 pixels, line height 1.6, Georgia or any \`serif\``, hi: `**Do ek saath.**

- Lift ka notice (\`.notice\`): motai 900, 40 pixel, line height 1, Arial ya koi \`sans-serif\`
- Review (\`.review\`): tirchha, 18 pixel, line height 1.6, Georgia ya koi \`serif\`` }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>`, starter: '', test: 'return sheet(".notice {\\n  font: 900 40px/1 Arial, sans-serif;\\n}\\n.review {\\n  font: italic 18px/1.6 Georgia, serif;\\n}");', solution: `.notice {
  font: 900 40px/1 Arial, sans-serif;
}
.review {
  font: italic 18px/1.6 Georgia, serif;
}` } },
    { warn: { en: '`font` sets **all** parts: what you leave out goes back to normal. `font-weight: bold; font: 20px Arial` is not bold any more.', hi: '`font` **saare** hisse lagata hai: jo chhoda wo normal ho jaata hai. `font-weight: bold; font: 20px Arial` bold nahi rahta.' } },
    { quiz: [{ q: { en: 'What is wrong with `font: Arial 20px`?', hi: '`font: Arial 20px` mein kya galat?' }, options: [{ en: 'Arial needs quotes', hi: 'Arial ko quotes chahiye' }, { en: 'The size must stand before the family', hi: 'Size family se pehle aana chahiye' }, { en: 'The line height is missing', hi: 'Line height nahi hai' }], answer: 1, why: { en: 'The family is always last. The browser skips the wrong line completely.', hi: 'Family hamesha aakhir mein. Galat line browser poori chhod deta hai.' } }] },
  ],
};
