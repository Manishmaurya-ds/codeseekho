export default {
  id: 'font-variants',
  title: { en: 'Small capitals, old numbers, real fractions', hi: 'Chhote bade-akshar, purane number, asli bhinn' },
  blocks: [
    { en: 'Good fonts hide treasures: small capitals, numbers of equal width, real fractions, joined letters. `font-variant` opens them. Whether you see a difference depends on the font.', hi: 'Achhe font mein khazane chhupe hain: chhote bade-akshar, barabar chaudai ke number, asli bhinn, jude akshar. `font-variant` unhe kholta hai. Fark dikhega ya nahi, font par.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { font-variant: small-caps; }
.two { font-variant-caps: all-small-caps; }
.three { font-variant-caps: unicase; }
.four { font-variant-numeric: tabular-nums; }
.five { font-variant-numeric: oldstyle-nums; }
.six { font-variant-numeric: slashed-zero; }
.seven { font-variant-numeric: diagonal-fractions; }
.eight { font-variant-ligatures: none; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<main class="show">
<section>
  <code>font-variant: small-caps</code>
  <p class="letter one">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-variant-caps: all-small-caps</code>
  <p class="letter two">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-variant-caps: unicase</code>
  <p class="letter three">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-variant-numeric: tabular-nums</code>
  <p class="letter four">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-variant-numeric: oldstyle-nums</code>
  <p class="letter five">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-variant-numeric: slashed-zero</code>
  <p class="letter six">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-variant-numeric: diagonal-fractions</code>
  <p class="letter seven">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
<section>
  <code>font-variant-ligatures: none</code>
  <p class="letter eight">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`font-variant: small-caps\` | small letters look like little capitals |
| \`font-variant-caps: all-small-caps\` | big letters become little capitals, too |
| \`font-variant-caps: unicase\` | big and small letters have the same height |
| \`font-variant-numeric: tabular-nums\` | all digits are equally wide, good in tables |
| \`font-variant-numeric: oldstyle-nums\` | digits have legs and arms like small letters |
| \`font-variant-numeric: slashed-zero\` | the zero has a line through it |
| \`font-variant-numeric: diagonal-fractions\` | 1/2 becomes a real fraction |
| \`font-variant-ligatures: none\` | letters like f and i are not joined |
| \`font-variant-position: super\` | letters stand higher, like a small raised number |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`font-variant: small-caps\` | chhote akshar nanhe bade-akshar jaise |
| \`font-variant-caps: all-small-caps\` | bade akshar bhi nanhe bade-akshar |
| \`font-variant-caps: unicase\` | bade aur chhote akshar barabar oonche |
| \`font-variant-numeric: tabular-nums\` | saare digit barabar chaude, table ke liye achha |
| \`font-variant-numeric: oldstyle-nums\` | digit ke haath-pair, chhote akshar jaise |
| \`font-variant-numeric: slashed-zero\` | zero ke beech line |
| \`font-variant-numeric: diagonal-fractions\` | 1/2 asli bhinn ban jaata hai |
| \`font-variant-ligatures: none\` | f aur i jaise akshar nahi judte |
| \`font-variant-position: super\` | akshar upar, chhote uthe number jaise |` },
    { tip: { en: `**New.** These browsers know it:

- \`font-variant-position\`: Chrome 117+, Firefox 34+, Safari 9.1+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`font-variant-position\`: Chrome 117+, Firefox 34+, Safari 9.1+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `font-variant: small-caps` do?', hi: '`font-variant: small-caps` kya karta hai?' }, options: [{ en: 'Small letters look like little capitals', hi: 'Chhote akshar nanhe bade-akshar jaise' }, { en: 'Big letters become little capitals, too', hi: 'Bade akshar bhi nanhe bade-akshar' }, { en: 'Big and small letters have the same height', hi: 'Bade aur chhote akshar barabar oonche' }, { en: 'All digits are equally wide, good in tables', hi: 'Saare digit barabar chaude, table ke liye achha' }], answer: 0, why: { en: '`font-variant: small-caps`: small letters look like little capitals.', hi: '`font-variant: small-caps`: chhote akshar nanhe bade-akshar jaise.' } }, { q: { en: 'Which line do you need for this: digits have legs and arms like small letters?', hi: 'Iske liye kaunsi line: digit ke haath-pair, chhote akshar jaise?' }, options: ['font-variant-numeric: oldstyle-nums', 'font-variant-numeric: slashed-zero', 'font-variant-numeric: diagonal-fractions', 'font-variant-ligatures: none'], answer: 0, why: { en: '`font-variant-numeric: oldstyle-nums` is the one. Digits have legs and arms like small letters.', hi: '`font-variant-numeric: oldstyle-nums` sahi hai. Digit ke haath-pair, chhote akshar jaise.' } }] },
    { exercise: { task: { en: '**The recipe** (`.recipe`): small letters look like little capitals. You need `font-variant`.', hi: '**Recipe** (`.recipe`): chhote akshar nanhe bade-akshar jaise. Isme `font-variant` lagega.' }, html: `<style data-cs>
@layer base {
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<p class="recipe">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>`, starter: '', test: 'return sheet(".recipe {\\n  font-variant: small-caps;\\n}");', solution: `.recipe {
  font-variant: small-caps;
}` } },
    { exercise: { task: { en: '**The diary page** (`.diary`): big letters become little capitals, too. You need `font-variant-caps`.', hi: '**Diary ka page** (`.diary`): bade akshar bhi nanhe bade-akshar. Isme `font-variant-caps` lagega.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  font-variant-caps: all-small-caps;\\n}");', solution: `.diary {
  font-variant-caps: all-small-caps;
}` } },
    { exercise: { task: { en: '**The news** (`.news`): big and small letters have the same height. You need `font-variant-caps`.', hi: '**Khabar** (`.news`): bade aur chhote akshar barabar oonche. Isme `font-variant-caps` lagega.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: '', test: 'return sheet(".news {\\n  font-variant-caps: unicase;\\n}");', solution: `.news {
  font-variant-caps: unicase;
}` } },
    { exercise: { task: { en: '**The story** (`.story`): all digits are equally wide, good in tables. You need `font-variant-numeric`.', hi: '**Kahani** (`.story`): saare digit barabar chaude, table ke liye achha. Isme `font-variant-numeric` lagega.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: '', test: 'return sheet(".story {\\n  font-variant-numeric: tabular-nums;\\n}");', solution: `.story {
  font-variant-numeric: tabular-nums;
}` } },
    { exercise: { task: { en: '**The sign at the pool** (`.sign`): digits have legs and arms like small letters. You need `font-variant-numeric`.', hi: '**Pool ka board** (`.sign`): digit ke haath-pair, chhote akshar jaise. Isme `font-variant-numeric` lagega.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: '', test: 'return sheet(".sign {\\n  font-variant-numeric: oldstyle-nums;\\n}");', solution: `.sign {
  font-variant-numeric: oldstyle-nums;
}` } },
    { exercise: { task: { en: '**The label on the jar** (`.label`): the zero has a line through it.', hi: '**Jar ka label** (`.label`): zero ke beech line.' }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>`, starter: '', test: 'return sheet(".label {\\n  font-variant-numeric: slashed-zero;\\n}");', solution: `.label {
  font-variant-numeric: slashed-zero;
}`, hint: { en: 'You need `font-variant-numeric`.', hi: 'Isme `font-variant-numeric` lagega.' } } },
    { exercise: { task: { en: '**The plate on the bench** (`.plaque`): 1/2 becomes a real fraction.', hi: '**Bench ki plate** (`.plaque`): 1/2 asli bhinn ban jaata hai.' }, html: `<style data-cs>
@layer base {
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
}
</style>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>`, starter: '', test: 'return sheet(".plaque {\\n  font-variant-numeric: diagonal-fractions;\\n}");', solution: `.plaque {
  font-variant-numeric: diagonal-fractions;
}`, hint: { en: 'You need `font-variant-numeric`.', hi: 'Isme `font-variant-numeric` lagega.' } } },
    { exercise: { task: { en: '**The line on the menu** (`.menu-note`): letters like f and i are not joined.', hi: '**Menu ki line** (`.menu-note`): f aur i jaise akshar nahi judte.' }, html: `<style data-cs>
@layer base {
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<p class="menu-note">Everything here is made today. What is left at nine goes to the dogs of the street.</p>`, starter: '', test: 'return sheet(".menu-note {\\n  font-variant-ligatures: none;\\n}");', solution: `.menu-note {
  font-variant-ligatures: none;
}`, hint: { en: 'You need `font-variant-ligatures`.', hi: 'Isme `font-variant-ligatures` lagega.' } } },
    { exercise: { task: { en: '**The big title** (`.hero-title`): letters stand higher, like a small raised number.', hi: '**Bada title** (`.hero-title`): akshar upar, chhote uthe number jaise.' }, html: `<style data-cs>
@layer base {
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<h1 class="hero-title">Slow boats to Kochi</h1>`, starter: '', test: 'return sheet(".hero-title {\\n  font-variant-position: super;\\n}");', solution: `.hero-title {
  font-variant-position: super;
}`, hint: { en: 'You need `font-variant-position`.', hi: 'Isme `font-variant-position` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The name of the shop** (`.shop-title`): small letters look like little capitals.', hi: '**Khaali jagah bharo.** **Dukaan ka naam** (`.shop-title`): chhote akshar nanhe bade-akshar jaise.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: `.shop-title {
  font-variant: ___;
}`, test: 'return sheet(".shop-title {\\n  font-variant: small-caps;\\n}");', solution: `.shop-title {
  font-variant: small-caps;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The title of the evening** (`.event-title`): digits have legs and arms like small letters.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Shaam ka title** (`.event-title`): digit ke haath-pair, chhote akshar jaise.' }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>`, starter: `.event-title {
  font-variant-numeric oldstyle-nums;
}`, test: 'return sheet(".event-title {\\n  font-variant-numeric: oldstyle-nums;\\n}");', solution: `.event-title {
  font-variant-numeric: oldstyle-nums;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The title of the book (\`.book-title\`): small letters look like little capitals
- The name of the club (\`.club-title\`): big letters become little capitals, too`, hi: `**Do ek saath.**

- Book ka title (\`.book-title\`): chhote akshar nanhe bade-akshar jaise
- Club ka naam (\`.club-title\`): bade akshar bhi nanhe bade-akshar` }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".book-title {\\n  font-variant: small-caps;\\n}\\n.club-title {\\n  font-variant-caps: all-small-caps;\\n}");', solution: `.book-title {
  font-variant: small-caps;
}
.club-title {
  font-variant-caps: all-small-caps;
}` } },
    { exercise: { task: { en: 'In the bill the digits stand exactly below each other: equally wide digits for `.bill`, numbers on the right (`td:last-child`).', hi: 'Bill mein digit bilkul ek ke neeche ek: `.bill` par barabar chaude digit, number right mein (`td:last-child`).' }, html: `<table class="bill"><tr><td>Tea</td><td>111.10</td></tr><tr><td>Bread</td><td>88.80</td></tr></table>
<p class="jp">漢字 と かな</p>
<p class="heart">I ❤ rain ☔</p>
<p class="swash">Quite Beautiful</p>`, starter: '', test: 'return sheet(".bill {\\n  font-variant-numeric: tabular-nums;\\n}\\n.bill td:last-child {\\n  text-align: right;\\n}");', solution: `.bill {
  font-variant-numeric: tabular-nums;
}
.bill td:last-child {
  text-align: right;
}` } },
    { exercise: { task: { en: 'The Japanese text takes the traditional shapes and equally wide signs: `font-variant-east-asian: traditional full-width` for `.jp`.', hi: 'Japanese text purane roop aur barabar chaude nishaan le: `.jp` par `font-variant-east-asian: traditional full-width`.' }, html: `<table class="bill"><tr><td>Tea</td><td>111.10</td></tr><tr><td>Bread</td><td>88.80</td></tr></table>
<p class="jp">漢字 と かな</p>
<p class="heart">I ❤ rain ☔</p>
<p class="swash">Quite Beautiful</p>`, starter: '', test: 'return sheet(".jp {\\n  font-variant-east-asian: traditional full-width;\\n}");', solution: `.jp {
  font-variant-east-asian: traditional full-width;
}` } },
    { exercise: { task: { en: 'Signs like ❤ as plain text, not as coloured pictures: `font-variant-emoji: text` for `.heart`.', hi: '❤ jaise nishaan saade text mein, rangeen picture nahi: `.heart` par `font-variant-emoji: text`.' }, html: `<table class="bill"><tr><td>Tea</td><td>111.10</td></tr><tr><td>Bread</td><td>88.80</td></tr></table>
<p class="jp">漢字 と かな</p>
<p class="heart">I ❤ rain ☔</p>
<p class="swash">Quite Beautiful</p>`, starter: '', test: 'return sheet(".heart {\\n  font-variant-emoji: text;\\n}");', solution: `.heart {
  font-variant-emoji: text;
}` } },
    { exercise: { task: { en: 'Now as coloured pictures: `emoji`.', hi: 'Ab rangeen picture: `emoji`.' }, html: `<table class="bill"><tr><td>Tea</td><td>111.10</td></tr><tr><td>Bread</td><td>88.80</td></tr></table>
<p class="jp">漢字 と かな</p>
<p class="heart">I ❤ rain ☔</p>
<p class="swash">Quite Beautiful</p>`, starter: '', test: 'return sheet(".heart {\\n  font-variant-emoji: emoji;\\n}");', solution: `.heart {
  font-variant-emoji: emoji;
}` } },
    { exercise: { task: { en: 'Give a font its beautiful extra letters: with `@font-feature-values "Site Font"` the swash number 1 gets the name `fancy`, and `.swash` uses it: `font-variant-alternates: swash(fancy)`.', hi: 'Font ke sundar extra akshar: `@font-feature-values "Site Font"` mein swash number 1 ka naam `fancy`, aur `.swash` use kare: `font-variant-alternates: swash(fancy)`.' }, html: `<table class="bill"><tr><td>Tea</td><td>111.10</td></tr><tr><td>Bread</td><td>88.80</td></tr></table>
<p class="jp">漢字 と かな</p>
<p class="heart">I ❤ rain ☔</p>
<p class="swash">Quite Beautiful</p>`, starter: '', test: `return sheet("@font-feature-values \\"Site Font\\" {\\n  @swash {\\n    fancy: 1;\\n  }\\n}\\n.swash {\\n  font-variant-alternates: swash(fancy);\\n}") && ck(["loose",["src:/@font-feature-values\\\\s+[\\"']Site Font[\\"']\\\\s*\\\\{\\\\s*@swash\\\\s*\\\\{\\\\s*fancy:\\\\s*1/","The block @font-feature-values \\"Site Font\\" { @swash { fancy: 1; } } is missing","@font-feature-values \\"Site Font\\" { @swash { fancy: 1; } } nahi hai"]]);`, solution: `@font-feature-values "Site Font" {
  @swash {
    fancy: 1;
  }
}
.swash {
  font-variant-alternates: swash(fancy);
}` } },
  ],
};
