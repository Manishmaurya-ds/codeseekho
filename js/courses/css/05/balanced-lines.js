export default {
  id: 'balanced-lines',
  title: { en: 'Headlines without lonely words', hi: 'Headline jisme akela shabd na bache' },
  blocks: [
    { en: 'You know this: a headline breaks, and in the second line stands one lonely word. `text-wrap: balance` makes all lines about the same length. For long texts there is `pretty`: it only takes care of the last lines.', hi: 'Ye dekha hoga: headline toot-ti hai aur doosri line mein ek akela shabd. `text-wrap: balance` saari lines lagbhag barabar karta hai. Lambe text ke liye `pretty`: wo sirf aakhri lines ka dhyan rakhta hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { text-wrap: balance; }
.two { text-wrap: pretty; }
.three { text-wrap: nowrap; }
.four { text-wrap: stable; }
.five { text-wrap-style: balance; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<main class="show">
<section>
  <code>text-wrap: balance</code>
  <h1 class="hero-title one">Slow boats to Kochi</h1>
</section>
<section>
  <code>text-wrap: pretty</code>
  <h1 class="hero-title two">Slow boats to Kochi</h1>
</section>
<section>
  <code>text-wrap: nowrap</code>
  <h1 class="hero-title three">Slow boats to Kochi</h1>
</section>
<section>
  <code>text-wrap: stable</code>
  <h1 class="hero-title four">Slow boats to Kochi</h1>
</section>
<section>
  <code>text-wrap-style: balance</code>
  <h1 class="hero-title five">Slow boats to Kochi</h1>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`text-wrap: balance\` | all lines of the title are about the same length |
| \`text-wrap: pretty\` | the last line gets no lonely word |
| \`text-wrap: nowrap\` | the title never breaks into two lines |
| \`text-wrap: stable\` | while somebody types, the lines above the cursor do not jump |
| \`text-wrap-style: balance\` | only the style of wrapping is set to balanced lines, whether it wraps stays as it was |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`text-wrap: balance\` | title ki saari lines lagbhag barabar lambi |
| \`text-wrap: pretty\` | aakhri line mein akela shabd nahi |
| \`text-wrap: nowrap\` | title kabhi do line mein na toote |
| \`text-wrap: stable\` | type karte waqt cursor ke upar ki lines na uchhlen |
| \`text-wrap-style: balance\` | sirf line baantne ka tareeka barabar, tootna ya nahi wahi rahe |` },
    { tip: { en: `**New.** These browsers know it:

- \`text-wrap\`: Chrome 114+, Firefox 121+, Safari 17.4+
- \`text-wrap-style\`: Chrome 130+, Firefox 124+, Safari 17.5+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`text-wrap\`: Chrome 114+, Firefox 121+, Safari 17.4+
- \`text-wrap-style\`: Chrome 130+, Firefox 124+, Safari 17.5+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `text-wrap: nowrap` do?', hi: '`text-wrap: nowrap` kya karta hai?' }, options: [{ en: 'Only the style of wrapping is set to balanced lines, whether it wraps stays as it was', hi: 'Sirf line baantne ka tareeka barabar, tootna ya nahi wahi rahe' }, { en: 'All lines of the title are about the same length', hi: 'Title ki saari lines lagbhag barabar lambi' }, { en: 'The title never breaks into two lines', hi: 'Title kabhi do line mein na toote' }, { en: 'While somebody types, the lines above the cursor do not jump', hi: 'Type karte waqt cursor ke upar ki lines na uchhlen' }], answer: 2, why: { en: '`text-wrap: nowrap`: the title never breaks into two lines.', hi: '`text-wrap: nowrap`: title kabhi do line mein na toote.' } }, { q: { en: 'Which line do you need for this: all lines of the title are about the same length?', hi: 'Iske liye kaunsi line: title ki saari lines lagbhag barabar lambi?' }, options: ['text-wrap: nowrap', 'text-wrap: stable', 'text-wrap: balance', 'text-wrap: pretty'], answer: 2, why: { en: '`text-wrap: balance` is the one. All lines of the title are about the same length.', hi: '`text-wrap: balance` sahi hai. Title ki saari lines lagbhag barabar lambi.' } }] },
    { exercise: { task: { en: '**The name of the shop** (`.shop-title`): all lines of the title are about the same length. You need `text-wrap`.', hi: '**Dukaan ka naam** (`.shop-title`): title ki saari lines lagbhag barabar lambi. Isme `text-wrap` lagega.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".shop-title {\\n  text-wrap: balance;\\n}");', solution: `.shop-title {
  text-wrap: balance;
}` } },
    { exercise: { task: { en: '**The title of the evening** (`.event-title`): the last line gets no lonely word. You need `text-wrap`.', hi: '**Shaam ka title** (`.event-title`): aakhri line mein akela shabd nahi. Isme `text-wrap` lagega.' }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>`, starter: '', test: 'return sheet(".event-title {\\n  text-wrap: pretty;\\n}");', solution: `.event-title {
  text-wrap: pretty;
}` } },
    { exercise: { task: { en: '**The title of the book** (`.book-title`): the title never breaks into two lines. You need `text-wrap`.', hi: '**Book ka title** (`.book-title`): title kabhi do line mein na toote. Isme `text-wrap` lagega.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".book-title {\\n  text-wrap: nowrap;\\n}");', solution: `.book-title {
  text-wrap: nowrap;
}` } },
    { exercise: { task: { en: '**The name of the club** (`.club-title`): while somebody types, the lines above the cursor do not jump.', hi: '**Club ka naam** (`.club-title`): type karte waqt cursor ke upar ki lines na uchhlen.' }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".club-title {\\n  text-wrap: stable;\\n}");', solution: `.club-title {
  text-wrap: stable;
}`, hint: { en: 'You need `text-wrap`.', hi: 'Isme `text-wrap` lagega.' } } },
    { exercise: { task: { en: '**The title of the film** (`.film-title`): only the style of wrapping is set to balanced lines, whether it wraps stays as it was.', hi: '**Film ka title** (`.film-title`): sirf line baantne ka tareeka barabar, tootna ya nahi wahi rahe.' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: '', test: 'return sheet(".film-title {\\n  text-wrap-style: balance;\\n}");', solution: `.film-title {
  text-wrap-style: balance;
}`, hint: { en: 'You need `text-wrap-style`.', hi: 'Isme `text-wrap-style` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The heading of the menu** (`.menu-title`): while somebody types, the lines above the cursor do not jump.', hi: '**Khaali jagah bharo.** **Menu ki heading** (`.menu-title`): type karte waqt cursor ke upar ki lines na uchhlen.' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: `.menu-title {
  text-wrap: ___;
}`, test: 'return sheet(".menu-title {\\n  text-wrap: stable;\\n}");', solution: `.menu-title {
  text-wrap: stable;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The sale sign** (`.sale-title`): only the style of wrapping is set to balanced lines, whether it wraps stays as it was.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Sale ka board** (`.sale-title`): sirf line baantne ka tareeka barabar, tootna ya nahi wahi rahe.' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: `.sale-title {
  text-wrap-style = balance;
}`, test: 'return sheet(".sale-title {\\n  text-wrap-style: balance;\\n}");', solution: `.sale-title {
  text-wrap-style: balance;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The big title (\`.hero-title\`): the title never breaks into two lines
- The name of the shop (\`.shop-title\`): while somebody types, the lines above the cursor do not jump`, hi: `**Do ek saath.**

- Bada title (\`.hero-title\`): title kabhi do line mein na toote
- Dukaan ka naam (\`.shop-title\`): type karte waqt cursor ke upar ki lines na uchhlen` }, html: `<style data-cs>
@layer base {
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="hero-title">Slow boats to Kochi</h1>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".hero-title {\\n  text-wrap: nowrap;\\n}\\n.shop-title {\\n  text-wrap: stable;\\n}");', solution: `.hero-title {
  text-wrap: nowrap;
}
.shop-title {
  text-wrap: stable;
}` } },
    { exercise: { task: { en: 'The `h1` with balanced lines, the paragraph with a good ending (`pretty`).', hi: '`h1` barabar lines ke saath, paragraph achhe ant ke saath (`pretty`).' }, html: `<h1>We bake at night so that you can have breakfast</h1>
<p>The first bread leaves the oven at four, the last one at seven, and there is always one too few of them.</p>`, starter: '', test: 'return sheet("h1 {\\n  text-wrap: balance;\\n}\\np {\\n  text-wrap: pretty;\\n}");', solution: `h1 {
  text-wrap: balance;
}
p {
  text-wrap: pretty;
}` } },
  ],
};
