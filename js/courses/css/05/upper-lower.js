export default {
  id: 'upper-lower',
  title: { en: 'Big and small letters without typing them', hi: 'Bade-chhote akshar bina type kiye' },
  blocks: [
    { en: '`text-transform` changes only the look. In the HTML the word stays as you typed it: copying, searching and reading aloud work as before. So write normal words and let CSS shout.', hi: '`text-transform` sirf dikhawat badalta hai. HTML mein shabd waisa hi rehta hai: copy, search, padhkar sunana pehle jaisa. Isliye normal likho, CSS ko chillane do.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { text-transform: uppercase; }
.two { text-transform: lowercase; }
.three { text-transform: capitalize; }
.four { text-transform: uppercase; letter-spacing: 3px; }
.five { text-transform: full-width; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<main class="show">
<section>
  <code>text-transform: uppercase</code>
  <h1 class="hero-title one">Slow boats to Kochi</h1>
</section>
<section>
  <code>text-transform: lowercase</code>
  <h1 class="hero-title two">Slow boats to Kochi</h1>
</section>
<section>
  <code>text-transform: capitalize</code>
  <h1 class="hero-title three">Slow boats to Kochi</h1>
</section>
<section>
  <code>text-transform: uppercase; letter-spacing: 3px</code>
  <h1 class="hero-title four">Slow boats to Kochi</h1>
</section>
<section>
  <code>text-transform: full-width</code>
  <h1 class="hero-title five">Slow boats to Kochi</h1>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`text-transform: uppercase\` | all letters are capitals |
| \`text-transform: lowercase\` | all letters are small |
| \`text-transform: capitalize\` | each word starts with a capital |
| \`text-transform: uppercase; letter-spacing: 3px\` | capitals with 3 pixels of air between them |
| \`text-transform: full-width\` | the letters are as wide as Chinese signs |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`text-transform: uppercase\` | saare akshar bade |
| \`text-transform: lowercase\` | saare akshar chhote |
| \`text-transform: capitalize\` | har shabd ka pehla akshar bada |
| \`text-transform: uppercase; letter-spacing: 3px\` | bade akshar, beech mein 3 pixel hawa |
| \`text-transform: full-width\` | akshar Chinese nishaan jitne chaude |` },
    { quiz: [{ q: { en: 'What does `text-transform: capitalize` do?', hi: '`text-transform: capitalize` kya karta hai?' }, options: [{ en: 'Each word starts with a capital', hi: 'Har shabd ka pehla akshar bada' }, { en: 'Capitals with 3 pixels of air between them', hi: 'Bade akshar, beech mein 3 pixel hawa' }, { en: 'The letters are as wide as Chinese signs', hi: 'Akshar Chinese nishaan jitne chaude' }, { en: 'All letters are capitals', hi: 'Saare akshar bade' }], answer: 0, why: { en: '`text-transform: capitalize`: each word starts with a capital.', hi: '`text-transform: capitalize`: har shabd ka pehla akshar bada.' } }, { q: { en: 'Which line do you need for this: capitals with 3 pixels of air between them?', hi: 'Iske liye kaunsi line: bade akshar, beech mein 3 pixel hawa?' }, options: ['text-transform: uppercase; letter-spacing: 3px', 'text-transform: full-width', 'text-transform: uppercase', 'text-transform: lowercase'], answer: 0, why: { en: '`text-transform: uppercase; letter-spacing: 3px` is the one. Capitals with 3 pixels of air between them.', hi: '`text-transform: uppercase; letter-spacing: 3px` sahi hai. Bade akshar, beech mein 3 pixel hawa.' } }] },
    { exercise: { task: { en: '**The name of the shop** (`.shop-title`): all letters are capitals. You need `text-transform`.', hi: '**Dukaan ka naam** (`.shop-title`): saare akshar bade. Isme `text-transform` lagega.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: '', test: 'return sheet(".shop-title {\\n  text-transform: uppercase;\\n}");', solution: `.shop-title {
  text-transform: uppercase;
}` } },
    { exercise: { task: { en: '**The title of the evening** (`.event-title`): all letters are small. You need `text-transform`.', hi: '**Shaam ka title** (`.event-title`): saare akshar chhote. Isme `text-transform` lagega.' }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>`, starter: '', test: 'return sheet(".event-title {\\n  text-transform: lowercase;\\n}");', solution: `.event-title {
  text-transform: lowercase;
}` } },
    { exercise: { task: { en: '**The title of the book** (`.book-title`): each word starts with a capital. You need `text-transform`.', hi: '**Book ka title** (`.book-title`): har shabd ka pehla akshar bada. Isme `text-transform` lagega.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".book-title {\\n  text-transform: capitalize;\\n}");', solution: `.book-title {
  text-transform: capitalize;
}` } },
    { exercise: { task: { en: '**The name of the club** (`.club-title`): capitals with 3 pixels of air between them.', hi: '**Club ka naam** (`.club-title`): bade akshar, beech mein 3 pixel hawa.' }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".club-title {\\n  text-transform: uppercase;\\n  letter-spacing: 3px;\\n}");', solution: `.club-title {
  text-transform: uppercase;
  letter-spacing: 3px;
}`, hint: { en: 'You need `text-transform`, `letter-spacing`.', hi: 'Isme `text-transform`, `letter-spacing` lagega.' } } },
    { exercise: { task: { en: '**The title of the film** (`.film-title`): the letters are as wide as Chinese signs.', hi: '**Film ka title** (`.film-title`): akshar Chinese nishaan jitne chaude.' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: '', test: 'return sheet(".film-title {\\n  text-transform: full-width;\\n}");', solution: `.film-title {
  text-transform: full-width;
}`, hint: { en: 'You need `text-transform`.', hi: 'Isme `text-transform` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The heading of the menu** (`.menu-title`): all letters are capitals.', hi: '**Khaali jagah bharo.** **Menu ki heading** (`.menu-title`): saare akshar bade.' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: `.menu-title {
  text-transform: ___;
}`, test: 'return sheet(".menu-title {\\n  text-transform: uppercase;\\n}");', solution: `.menu-title {
  text-transform: uppercase;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The sale sign** (`.sale-title`): the letters are as wide as Chinese signs.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Sale ka board** (`.sale-title`): akshar Chinese nishaan jitne chaude.' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: `.sale-title {
  text-transform: full-width;`, test: 'return sheet(".sale-title {\\n  text-transform: full-width;\\n}");', solution: `.sale-title {
  text-transform: full-width;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The poem (\`.poem\`): all letters are small
- The notice at the lift (\`.notice\`): the letters are as wide as Chinese signs`, hi: `**Do ek saath.**

- Kavita (\`.poem\`): saare akshar chhote
- Lift ka notice (\`.notice\`): akshar Chinese nishaan jitne chaude` }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>`, starter: '', test: 'return sheet(".poem {\\n  text-transform: lowercase;\\n}\\n.notice {\\n  text-transform: full-width;\\n}");', solution: `.poem {
  text-transform: lowercase;
}
.notice {
  text-transform: full-width;
}` } },
    { warn: { en: 'Long lines in capitals are slow to read, because all words get the same shape. Use them for two or three words, and give them some `letter-spacing`.', hi: 'Poori line bade aksharon mein dheere padhi jaati hai, kyunki saare shabd ek jaise dikhte hain. Do-teen shabdon ke liye, aur thodi `letter-spacing` ke saath.' } },
    { exercise: { task: { en: '`.tag` in capitals with `2px` between the letters, the `h2` with a capital at the start of each word, the last paragraph (not `.tag`) in small letters: use `p:last-child`.', hi: '`.tag` bade aksharon mein, beech mein `2px`; `h2` mein har shabd ka pehla akshar bada; aakhri paragraph (`.tag` nahi) chhote aksharon mein: `p:last-child` lagao.' }, html: `<p class="tag">new this week</p>
<h2>the night kitchen</h2>
<p>IT SMELLS OF RAIN AND GARLIC.</p>`, starter: '', test: 'return sheet(".tag {\\n  text-transform: uppercase;\\n  letter-spacing: 2px;\\n}\\nh2 {\\n  text-transform: capitalize;\\n}\\np:last-child {\\n  text-transform: lowercase;\\n}");', solution: `.tag {
  text-transform: uppercase;
  letter-spacing: 2px;
}
h2 {
  text-transform: capitalize;
}
p:last-child {
  text-transform: lowercase;
}` } },
  ],
};
