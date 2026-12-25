export default {
  id: 'outlined-letters',
  title: { en: 'Letters with an outline', hi: 'Outline wale akshar' },
  blocks: [
    { en: '`-webkit-text-stroke` draws a line around every letter. In spite of its name it works in all browsers. With `color: transparent` only the outline stays. The line is drawn half inside and half outside, so thick lines eat thin letters: `paint-order: stroke fill` puts the filling on top.', hi: '`-webkit-text-stroke` har akshar ke charon taraf line banata hai. Naam ke bawajood sab browser mein chalta hai. `color: transparent` ke saath sirf outline bachti hai. Line aadhi andar aadhi bahar banti hai, isliye moti line patle akshar kha jaati hai: `paint-order: stroke fill` bharaai ko upar laata hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { -webkit-text-stroke: 2px crimson; }
.two {
  color: transparent;
  -webkit-text-stroke: 1px black;
}
.three {
  -webkit-text-stroke: 8px white;
  paint-order: stroke fill;
}
.four { -webkit-text-fill-color: orange; }
.five {
  -webkit-text-stroke-width: 3px;
  -webkit-text-stroke-color: teal;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<main class="show">
<section>
  <code>-webkit-text-stroke: 2px crimson</code>
  <h2 class="club-title one">Early Swimmers</h2>
</section>
<section>
  <code>color: transparent; -webkit-text-stroke: 1px black</code>
  <h2 class="club-title two">Early Swimmers</h2>
</section>
<section>
  <code>-webkit-text-stroke: 8px white; paint-order: stroke fill</code>
  <h2 class="club-title three">Early Swimmers</h2>
</section>
<section>
  <code>-webkit-text-fill-color: orange</code>
  <h2 class="club-title four">Early Swimmers</h2>
</section>
<section>
  <code>-webkit-text-stroke-width: 3px; -webkit-text-stroke-color: teal</code>
  <h2 class="club-title five">Early Swimmers</h2>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`-webkit-text-stroke: 2px crimson\` | a red line (\`crimson\`), 2 pixels thick, runs around each letter |
| \`color: transparent; -webkit-text-stroke: 1px black\` | only a thin black outline (1 pixel) is left of the letters |
| \`-webkit-text-stroke: 8px white; paint-order: stroke fill\` | a white outline of 8 pixels lies behind the letters, not over them |
| \`-webkit-text-fill-color: orange\` | the letters are filled with orange, whatever \`color\` says |
| \`-webkit-text-stroke-width: 3px; -webkit-text-stroke-color: teal\` | the outline is 3 pixels wide and \`teal\`, written as two properties |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`-webkit-text-stroke: 2px crimson\` | har akshar ke charon taraf 2 pixel moti laal line (\`crimson\`) |
| \`color: transparent; -webkit-text-stroke: 1px black\` | aksharon ki sirf 1 pixel kaali outline bachi |
| \`-webkit-text-stroke: 8px white; paint-order: stroke fill\` | 8 pixel safed outline aksharon ke peeche, unke upar nahi |
| \`-webkit-text-fill-color: orange\` | akshar orange bhare, \`color\` kuch bhi kahe |
| \`-webkit-text-stroke-width: 3px; -webkit-text-stroke-color: teal\` | outline 3 pixel, \`teal\`, do property mein likhi |` },
    { tip: { en: `**New.** These browsers know it:

- \`paint-order\`: Chrome 123+, Firefox 60+, Safari 11+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`paint-order\`: Chrome 123+, Firefox 60+, Safari 11+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `color: transparent; -webkit-text-stroke: 1px black` do?', hi: '`color: transparent; -webkit-text-stroke: 1px black` kya karta hai?' }, options: [{ en: 'Only a thin black outline (1 pixel) is left of the letters', hi: 'Aksharon ki sirf 1 pixel kaali outline bachi' }, { en: 'The letters are filled with orange, whatever `color` says', hi: 'Akshar orange bhare, `color` kuch bhi kahe' }, { en: 'A red line (`crimson`), 2 pixels thick, runs around each letter', hi: 'Har akshar ke charon taraf 2 pixel moti laal line (`crimson`)' }, { en: 'A white outline of 8 pixels lies behind the letters, not over them', hi: '8 pixel safed outline aksharon ke peeche, unke upar nahi' }], answer: 0, why: { en: '`color: transparent; -webkit-text-stroke: 1px black`: only a thin black outline (1 pixel) is left of the letters.', hi: '`color: transparent; -webkit-text-stroke: 1px black`: aksharon ki sirf 1 pixel kaali outline bachi.' } }, { q: { en: 'Which line do you need for this: a red line (`crimson`), 2 pixels thick, runs around each letter?', hi: 'Iske liye kaunsi line: har akshar ke charon taraf 2 pixel moti laal line (`crimson`)?' }, options: ['-webkit-text-stroke: 2px crimson', '-webkit-text-stroke: 8px white; paint-order: stroke fill', '-webkit-text-stroke-width: 3px; -webkit-text-stroke-color: teal', 'color: transparent; -webkit-text-stroke: 1px black'], answer: 0, why: { en: '`-webkit-text-stroke: 2px crimson` is the one. A red line (`crimson`), 2 pixels thick, runs around each letter.', hi: '`-webkit-text-stroke: 2px crimson` sahi hai. Har akshar ke charon taraf 2 pixel moti laal line (`crimson`).' } }] },
    { exercise: { task: { en: '**The title of the film** (`.film-title`): a red line (`crimson`), 2 pixels thick, runs around each letter. You need `-webkit-text-stroke`.', hi: '**Film ka title** (`.film-title`): har akshar ke charon taraf 2 pixel moti laal line (`crimson`). Isme `-webkit-text-stroke` lagega.' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: '', test: 'return sheet(".film-title {\\n  -webkit-text-stroke: 2px crimson;\\n}");', solution: `.film-title {
  -webkit-text-stroke: 2px crimson;
}` } },
    { exercise: { task: { en: '**The heading of the menu** (`.menu-title`): only a thin black outline (1 pixel) is left of the letters. You need `color`, `-webkit-text-stroke`.', hi: '**Menu ki heading** (`.menu-title`): aksharon ki sirf 1 pixel kaali outline bachi. Isme `color`, `-webkit-text-stroke` lagega.' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: '', test: 'return sheet(".menu-title {\\n  color: transparent;\\n  -webkit-text-stroke: 1px black;\\n}");', solution: `.menu-title {
  color: transparent;
  -webkit-text-stroke: 1px black;
}` } },
    { exercise: { task: { en: '**The sale sign** (`.sale-title`): a white outline of 8 pixels lies behind the letters, not over them. You need `-webkit-text-stroke`, `paint-order`.', hi: '**Sale ka board** (`.sale-title`): 8 pixel safed outline aksharon ke peeche, unke upar nahi. Isme `-webkit-text-stroke`, `paint-order` lagega.' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: '', test: 'return sheet(".sale-title {\\n  -webkit-text-stroke: 8px white;\\n  paint-order: stroke fill;\\n}");', solution: `.sale-title {
  -webkit-text-stroke: 8px white;
  paint-order: stroke fill;
}` } },
    { exercise: { task: { en: '**The big title** (`.hero-title`): the letters are filled with orange, whatever `color` says.', hi: '**Bada title** (`.hero-title`): akshar orange bhare, `color` kuch bhi kahe.' }, html: `<style data-cs>
@layer base {
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<h1 class="hero-title">Slow boats to Kochi</h1>`, starter: '', test: 'return sheet(".hero-title {\\n  -webkit-text-fill-color: orange;\\n}");', solution: `.hero-title {
  -webkit-text-fill-color: orange;
}`, hint: { en: 'You need `-webkit-text-fill-color`.', hi: 'Isme `-webkit-text-fill-color` lagega.' } } },
    { exercise: { task: { en: '**The name of the shop** (`.shop-title`): the outline is 3 pixels wide and `teal`, written as two properties.', hi: '**Dukaan ka naam** (`.shop-title`): outline 3 pixel, `teal`, do property mein likhi.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".shop-title {\\n  -webkit-text-stroke-width: 3px;\\n  -webkit-text-stroke-color: teal;\\n}");', solution: `.shop-title {
  -webkit-text-stroke-width: 3px;
  -webkit-text-stroke-color: teal;
}`, hint: { en: 'You need `-webkit-text-stroke-width`, `-webkit-text-stroke-color`.', hi: 'Isme `-webkit-text-stroke-width`, `-webkit-text-stroke-color` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The title of the evening** (`.event-title`): a white outline of 8 pixels lies behind the letters, not over them.', hi: '**Khaali jagah bharo.** **Shaam ka title** (`.event-title`): 8 pixel safed outline aksharon ke peeche, unke upar nahi.' }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>`, starter: `.event-title {
  -webkit-text-stroke: 8px white;
  ___: stroke fill;
}`, test: 'return sheet(".event-title {\\n  -webkit-text-stroke: 8px white;\\n  paint-order: stroke fill;\\n}");', solution: `.event-title {
  -webkit-text-stroke: 8px white;
  paint-order: stroke fill;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The title of the book** (`.book-title`): the letters are filled with orange, whatever `color` says.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Book ka title** (`.book-title`): akshar orange bhare, `color` kuch bhi kahe.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: `.book-title {
  -wekit-text-fill-color: orange;
}`, test: 'return sheet(".book-title {\\n  -webkit-text-fill-color: orange;\\n}");', solution: `.book-title {
  -webkit-text-fill-color: orange;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The name of the club (\`.club-title\`): the outline is 3 pixels wide and \`teal\`, written as two properties
- The title of the film (\`.film-title\`): the letters are filled with orange, whatever \`color\` says`, hi: `**Do ek saath.**

- Club ka naam (\`.club-title\`): outline 3 pixel, \`teal\`, do property mein likhi
- Film ka title (\`.film-title\`): akshar orange bhare, \`color\` kuch bhi kahe` }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>
<h1 class="film-title">Red Thread</h1>`, starter: '', test: 'return sheet(".club-title {\\n  -webkit-text-stroke-width: 3px;\\n  -webkit-text-stroke-color: teal;\\n}\\n.film-title {\\n  -webkit-text-fill-color: orange;\\n}");', solution: `.club-title {
  -webkit-text-stroke-width: 3px;
  -webkit-text-stroke-color: teal;
}
.film-title {
  -webkit-text-fill-color: orange;
}` } },
  ],
};
