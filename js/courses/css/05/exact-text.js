export default {
  id: 'exact-text',
  title: { en: 'The last pixel: trimmed text boxes', hi: 'Aakhri pixel: kati hui text box' },
  blocks: [
    { en: 'Every line has invisible air above and below the letters. That is why text in a button never seems to be exactly in the middle. `text-box` cuts this air off: `trim-both` means above and below, `cap alphabetic` means from the top of the capitals to the foot of the letters.', hi: 'Har line mein aksharon ke upar-neeche andekhi hawa hoti hai. Isliye button ka text kabhi bilkul beech mein nahi lagta. `text-box` ye hawa kaat-ta hai: `trim-both` yaani upar aur neeche, `cap alphabetic` yaani bade akshar ke upar se akshar ke pair tak.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { text-box: trim-both cap alphabetic; }
.two {
  text-box-trim: trim-start;
  text-box-edge: cap alphabetic;
}
.three {
  text-box-trim: trim-end;
  text-box-edge: cap alphabetic;
}
.four { text-box: trim-both ex alphabetic; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<main class="show">
<section>
  <code>text-box: trim-both cap alphabetic</code>
  <h1 class="hero-title one">Slow boats to Kochi</h1>
</section>
<section>
  <code>text-box-trim: trim-start; text-box-edge: cap alphabetic</code>
  <h1 class="hero-title two">Slow boats to Kochi</h1>
</section>
<section>
  <code>text-box-trim: trim-end; text-box-edge: cap alphabetic</code>
  <h1 class="hero-title three">Slow boats to Kochi</h1>
</section>
<section>
  <code>text-box: trim-both ex alphabetic</code>
  <h1 class="hero-title four">Slow boats to Kochi</h1>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`text-box: trim-both cap alphabetic\` | the air above the capitals and below the letters is gone |
| \`text-box-trim: trim-start; text-box-edge: cap alphabetic\` | only the air above the capitals is gone |
| \`text-box-trim: trim-end; text-box-edge: cap alphabetic\` | only the air below the letters is gone |
| \`text-box: trim-both ex alphabetic\` | the box is as high as a small x |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`text-box: trim-both cap alphabetic\` | bade aksharon ke upar aur aksharon ke neeche ki hawa gayab |
| \`text-box-trim: trim-start; text-box-edge: cap alphabetic\` | sirf upar ki hawa gayab |
| \`text-box-trim: trim-end; text-box-edge: cap alphabetic\` | sirf neeche ki hawa gayab |
| \`text-box: trim-both ex alphabetic\` | box chhote x jitna ooncha |` },
    { tip: { en: `**New.** These browsers know it:

- \`text-box\`, \`text-box-trim\`, \`text-box-edge\`: Chrome 133+, Firefox 154+, Safari 18.2+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`text-box\`, \`text-box-trim\`, \`text-box-edge\`: Chrome 133+, Firefox 154+, Safari 18.2+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `text-box-trim: trim-start; text-box-edge: cap alphabetic` do?', hi: '`text-box-trim: trim-start; text-box-edge: cap alphabetic` kya karta hai?' }, options: [{ en: 'Only the air below the letters is gone', hi: 'Sirf neeche ki hawa gayab' }, { en: 'The box is as high as a small x', hi: 'Box chhote x jitna ooncha' }, { en: 'The air above the capitals and below the letters is gone', hi: 'Bade aksharon ke upar aur aksharon ke neeche ki hawa gayab' }, { en: 'Only the air above the capitals is gone', hi: 'Sirf upar ki hawa gayab' }], answer: 3, why: { en: '`text-box-trim: trim-start; text-box-edge: cap alphabetic`: only the air above the capitals is gone.', hi: '`text-box-trim: trim-start; text-box-edge: cap alphabetic`: sirf upar ki hawa gayab.' } }, { q: { en: 'Which line do you need for this: the air above the capitals and below the letters is gone?', hi: 'Iske liye kaunsi line: bade aksharon ke upar aur aksharon ke neeche ki hawa gayab?' }, options: ['text-box-trim: trim-start; text-box-edge: cap alphabetic', 'text-box-trim: trim-end; text-box-edge: cap alphabetic', 'text-box: trim-both ex alphabetic', 'text-box: trim-both cap alphabetic'], answer: 3, why: { en: '`text-box: trim-both cap alphabetic` is the one. The air above the capitals and below the letters is gone.', hi: '`text-box: trim-both cap alphabetic` sahi hai. Bade aksharon ke upar aur aksharon ke neeche ki hawa gayab.' } }] },
    { exercise: { task: { en: '**The name of the shop** (`.shop-title`): the air above the capitals and below the letters is gone. You need `text-box`.', hi: '**Dukaan ka naam** (`.shop-title`): bade aksharon ke upar aur aksharon ke neeche ki hawa gayab. Isme `text-box` lagega.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".shop-title {\\n  text-box: trim-both cap alphabetic;\\n}");', solution: `.shop-title {
  text-box: trim-both cap alphabetic;
}` } },
    { exercise: { task: { en: '**The title of the evening** (`.event-title`): only the air above the capitals is gone. You need `text-box-trim`, `text-box-edge`.', hi: '**Shaam ka title** (`.event-title`): sirf upar ki hawa gayab. Isme `text-box-trim`, `text-box-edge` lagega.' }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>`, starter: '', test: 'return sheet(".event-title {\\n  text-box-trim: trim-start;\\n  text-box-edge: cap alphabetic;\\n}");', solution: `.event-title {
  text-box-trim: trim-start;
  text-box-edge: cap alphabetic;
}` } },
    { exercise: { task: { en: '**The title of the book** (`.book-title`): only the air below the letters is gone.', hi: '**Book ka title** (`.book-title`): sirf neeche ki hawa gayab.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".book-title {\\n  text-box-trim: trim-end;\\n  text-box-edge: cap alphabetic;\\n}");', solution: `.book-title {
  text-box-trim: trim-end;
  text-box-edge: cap alphabetic;
}`, hint: { en: 'You need `text-box-trim`, `text-box-edge`.', hi: 'Isme `text-box-trim`, `text-box-edge` lagega.' } } },
    { exercise: { task: { en: '**The name of the club** (`.club-title`): the box is as high as a small x.', hi: '**Club ka naam** (`.club-title`): box chhote x jitna ooncha.' }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".club-title {\\n  text-box: trim-both ex alphabetic;\\n}");', solution: `.club-title {
  text-box: trim-both ex alphabetic;
}`, hint: { en: 'You need `text-box`.', hi: 'Isme `text-box` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The title of the film** (`.film-title`): only the air below the letters is gone.', hi: '**Khaali jagah bharo.** **Film ka title** (`.film-title`): sirf neeche ki hawa gayab.' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: `.film-title {
  text-box-trim: trim-end;
  ___: cap alphabetic;
}`, test: 'return sheet(".film-title {\\n  text-box-trim: trim-end;\\n  text-box-edge: cap alphabetic;\\n}");', solution: `.film-title {
  text-box-trim: trim-end;
  text-box-edge: cap alphabetic;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The heading of the menu** (`.menu-title`): the air above the capitals and below the letters is gone.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Menu ki heading** (`.menu-title`): bade aksharon ke upar aur aksharon ke neeche ki hawa gayab.' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: `.menu-title {
  text-box: trim-both cap alphabetic;`, test: 'return sheet(".menu-title {\\n  text-box: trim-both cap alphabetic;\\n}");', solution: `.menu-title {
  text-box: trim-both cap alphabetic;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The sale sign (\`.sale-title\`): the air above the capitals and below the letters is gone
- The buy button (\`.buy\`): only the air below the letters is gone`, hi: `**Do ek saath.**

- Sale ka board (\`.sale-title\`): bade aksharon ke upar aur aksharon ke neeche ki hawa gayab
- Buy button (\`.buy\`): sirf neeche ki hawa gayab` }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
  .buy { font: 700 17px system-ui; padding: 14px 26px; border: 0; border-radius: 12px; background: #1d6fd1; color: white; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>
<button class="buy">Buy now</button>`, starter: '', test: 'return sheet(".sale-title {\\n  text-box: trim-both cap alphabetic;\\n}\\n.buy {\\n  text-box-trim: trim-end;\\n  text-box-edge: cap alphabetic;\\n}");', solution: `.sale-title {
  text-box: trim-both cap alphabetic;
}
.buy {
  text-box-trim: trim-end;
  text-box-edge: cap alphabetic;
}` } },
    { exercise: { task: { en: 'Between Chinese signs and Latin letters or digits the browser should put a little air: `text-autospace: normal` for `.mixed`.', hi: 'Chinese nishaan aur Latin akshar ya digit ke beech browser thodi hawa de: `.mixed` par `text-autospace: normal`.' }, html: `<style data-cs>
@layer base {
  .fit { width: 300px; background: #ffe0ea; margin: 0; }
}
</style>
<p class="mixed">明天10点见 at the café。</p>
<h1 class="fit">Fits</h1>`, starter: '', test: 'return sheet(".mixed {\\n  text-autospace: normal;\\n}");', solution: `.mixed {
  text-autospace: normal;
}` } },
    { exercise: { task: { en: 'The full stop of Chinese takes only half a place at the end: `text-spacing-trim: trim-both` for `.mixed`.', hi: 'Chinese ka full stop ant mein aadhi jagah le: `.mixed` par `text-spacing-trim: trim-both`.' }, html: `<style data-cs>
@layer base {
  .fit { width: 300px; background: #ffe0ea; margin: 0; }
}
</style>
<p class="mixed">明天10点见 at the café。</p>
<h1 class="fit">Fits</h1>`, starter: '', test: 'return sheet(".mixed {\\n  text-spacing-trim: trim-both;\\n}");', solution: `.mixed {
  text-spacing-trim: trim-both;
}` } },
  ],
};
