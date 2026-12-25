export default {
  id: 'text-shadows',
  title: { en: 'Shadows behind letters', hi: 'Aksharon ke peeche shadow' },
  blocks: [
    { en: '`text-shadow` takes four values: to the right, down, how soft, which colour. Several shadows stand one after the other with commas, and that is how neon, 3D letters and glowing titles are made.', hi: '`text-shadow` ki chaar value: right, neeche, kitna dhundhla, kaunsa rang. Kai shadow comma se ek ke baad ek, isi se neon, 3D akshar aur chamakte title bante hain.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { text-shadow: 3px 3px 0 crimson; }
.two { text-shadow: 0 4px 12px #0006; }
.three { text-shadow: 0 0 14px #39ff88; }
.four {
  text-shadow: 1px 1px 0 gold, 2px 2px 0 gold, 3px 3px 0 gold;
}
.five { text-shadow: -2px 0 cyan, 2px 0 red; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
}
</style>
<main class="show">
<section>
  <code>text-shadow: 3px 3px 0 crimson</code>
  <h1 class="event-title one">Night of the paper boats</h1>
</section>
<section>
  <code>text-shadow: 0 4px 12px #0006</code>
  <h1 class="event-title two">Night of the paper boats</h1>
</section>
<section>
  <code>text-shadow: 0 0 14px #39ff88</code>
  <h1 class="event-title three">Night of the paper boats</h1>
</section>
<section>
  <code>text-shadow: 1px 1px 0 gold, 2px 2px 0 gold, 3px 3px 0 gold</code>
  <h1 class="event-title four">Night of the paper boats</h1>
</section>
<section>
  <code>text-shadow: -2px 0 cyan, 2px 0 red</code>
  <h1 class="event-title five">Night of the paper boats</h1>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`text-shadow: 3px 3px 0 crimson\` | a hard red shadow (\`crimson\`) lies 3 pixels to the right and below |
| \`text-shadow: 0 4px 12px #0006\` | a soft grey shadow (\`#0006\`) lies 4 pixels below, blurred by 12 pixels |
| \`text-shadow: 0 0 14px #39ff88\` | the letters glow green (\`#39ff88\`), without moving the shadow, 14 pixels soft |
| \`text-shadow: 1px 1px 0 gold, 2px 2px 0 gold, 3px 3px 0 gold\` | the letters look three golden steps thick (1, 2 and 3 pixels, \`gold\`) |
| \`text-shadow: -2px 0 cyan, 2px 0 red\` | the letters look like a 3D film: \`cyan\` 2 pixels on the left, \`red\` 2 pixels on the right |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`text-shadow: 3px 3px 0 crimson\` | sakht laal shadow (\`crimson\`) 3 pixel right aur neeche |
| \`text-shadow: 0 4px 12px #0006\` | naram shadow (\`#0006\`) 4 pixel neeche, 12 pixel dhundhla |
| \`text-shadow: 0 0 14px #39ff88\` | akshar hare chamkte hain (\`#39ff88\`), shadow hila nahi, 14 pixel naram |
| \`text-shadow: 1px 1px 0 gold, 2px 2px 0 gold, 3px 3px 0 gold\` | akshar teen sunehri seedhi mote (1, 2, 3 pixel, \`gold\`) |
| \`text-shadow: -2px 0 cyan, 2px 0 red\` | akshar 3D film jaise: left mein 2 pixel \`cyan\`, right mein 2 pixel \`red\` |` },
    { quiz: [{ q: { en: 'What does `text-shadow: 0 4px 12px #0006` do?', hi: '`text-shadow: 0 4px 12px #0006` kya karta hai?' }, options: [{ en: 'A soft grey shadow (`#0006`) lies 4 pixels below, blurred by 12 pixels', hi: 'Naram shadow (`#0006`) 4 pixel neeche, 12 pixel dhundhla' }, { en: 'The letters look three golden steps thick (1, 2 and 3 pixels, `gold`)', hi: 'Akshar teen sunehri seedhi mote (1, 2, 3 pixel, `gold`)' }, { en: 'A hard red shadow (`crimson`) lies 3 pixels to the right and below', hi: 'Sakht laal shadow (`crimson`) 3 pixel right aur neeche' }, { en: 'The letters glow green (`#39ff88`), without moving the shadow, 14 pixels soft', hi: 'Akshar hare chamkte hain (`#39ff88`), shadow hila nahi, 14 pixel naram' }], answer: 0, why: { en: '`text-shadow: 0 4px 12px #0006`: a soft grey shadow (`#0006`) lies 4 pixels below, blurred by 12 pixels.', hi: '`text-shadow: 0 4px 12px #0006`: naram shadow (`#0006`) 4 pixel neeche, 12 pixel dhundhla.' } }, { q: { en: 'Which line do you need for this: the letters look three golden steps thick (1, 2 and 3 pixels, `gold`)?', hi: 'Iske liye kaunsi line: akshar teen sunehri seedhi mote (1, 2, 3 pixel, `gold`)?' }, options: ['text-shadow: 1px 1px 0 gold, 2px 2px 0 gold, 3px 3px 0 gold', 'text-shadow: 3px 3px 0 crimson', 'text-shadow: 0 0 14px #39ff88', 'text-shadow: -2px 0 cyan, 2px 0 red'], answer: 0, why: { en: '`text-shadow: 1px 1px 0 gold, 2px 2px 0 gold, 3px 3px 0 gold` is the one. The letters look three golden steps thick (1, 2 and 3 pixels, `gold`).', hi: '`text-shadow: 1px 1px 0 gold, 2px 2px 0 gold, 3px 3px 0 gold` sahi hai. Akshar teen sunehri seedhi mote (1, 2, 3 pixel, `gold`).' } }] },
    { exercise: { task: { en: '**The title of the book** (`.book-title`): a hard red shadow (`crimson`) lies 3 pixels to the right and below. You need `text-shadow`.', hi: '**Book ka title** (`.book-title`): sakht laal shadow (`crimson`) 3 pixel right aur neeche. Isme `text-shadow` lagega.' }, html: `<style data-cs>
@layer base {
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".book-title {\\n  text-shadow: 3px 3px 0 crimson;\\n}");', solution: `.book-title {
  text-shadow: 3px 3px 0 crimson;
}` } },
    { exercise: { task: { en: '**The name of the club** (`.club-title`): a soft grey shadow (`#0006`) lies 4 pixels below, blurred by 12 pixels. You need `text-shadow`.', hi: '**Club ka naam** (`.club-title`): naram shadow (`#0006`) 4 pixel neeche, 12 pixel dhundhla. Isme `text-shadow` lagega.' }, html: `<style data-cs>
@layer base {
  .club-title { margin: 0; padding: 22px; font: 800 32px/1.1 system-ui; background: #1d6fd1; color: white; border-radius: 14px; }
}
</style>
<h2 class="club-title">Early Swimmers</h2>`, starter: '', test: 'return sheet(".club-title {\\n  text-shadow: 0 4px 12px #0006;\\n}");', solution: `.club-title {
  text-shadow: 0 4px 12px #0006;
}` } },
    { exercise: { task: { en: '**The title of the film** (`.film-title`): the letters glow green (`#39ff88`), without moving the shadow, 14 pixels soft. You need `text-shadow`.', hi: '**Film ka title** (`.film-title`): akshar hare chamkte hain (`#39ff88`), shadow hila nahi, 14 pixel naram. Isme `text-shadow` lagega.' }, html: `<style data-cs>
@layer base {
  .film-title { margin: 0; padding: 30px; font: 900 46px/1 system-ui; background: #160709; color: #ff5c5c; }
}
</style>
<h1 class="film-title">Red Thread</h1>`, starter: '', test: 'return sheet(".film-title {\\n  text-shadow: 0 0 14px #39ff88;\\n}");', solution: `.film-title {
  text-shadow: 0 0 14px #39ff88;
}` } },
    { exercise: { task: { en: '**The heading of the menu** (`.menu-title`): the letters look three golden steps thick (1, 2 and 3 pixels, `gold`).', hi: '**Menu ki heading** (`.menu-title`): akshar teen sunehri seedhi mote (1, 2, 3 pixel, `gold`).' }, html: `<style data-cs>
@layer base {
  .menu-title { margin: 0; padding: 20px; font: 700 30px/1.2 system-ui; background: #fff1dc; color: #6b3500; border-radius: 12px; }
}
</style>
<h2 class="menu-title">Hot, cold, sweet</h2>`, starter: '', test: 'return sheet(".menu-title {\\n  text-shadow: 1px 1px 0 gold, 2px 2px 0 gold, 3px 3px 0 gold;\\n}");', solution: `.menu-title {
  text-shadow: 1px 1px 0 gold, 2px 2px 0 gold, 3px 3px 0 gold;
}`, hint: { en: 'You need `text-shadow`.', hi: 'Isme `text-shadow` lagega.' } } },
    { exercise: { task: { en: '**The sale sign** (`.sale-title`): the letters look like a 3D film: `cyan` 2 pixels on the left, `red` 2 pixels on the right.', hi: '**Sale ka board** (`.sale-title`): akshar 3D film jaise: left mein 2 pixel `cyan`, right mein 2 pixel `red`.' }, html: `<style data-cs>
@layer base {
  .sale-title { margin: 0; padding: 24px; font: 900 40px/1 system-ui; background: #ffd400; color: #1a1a1a; }
}
</style>
<h1 class="sale-title">Everything must dance</h1>`, starter: '', test: 'return sheet(".sale-title {\\n  text-shadow: -2px 0 cyan, 2px 0 red;\\n}");', solution: `.sale-title {
  text-shadow: -2px 0 cyan, 2px 0 red;
}`, hint: { en: 'You need `text-shadow`.', hi: 'Isme `text-shadow` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The big title** (`.hero-title`): a hard red shadow (`crimson`) lies 3 pixels to the right and below.', hi: '**Khaali jagah bharo.** **Bada title** (`.hero-title`): sakht laal shadow (`crimson`) 3 pixel right aur neeche.' }, html: `<style data-cs>
@layer base {
  .hero-title { margin: 0; padding: 24px; font: 800 38px/1.1 system-ui; background: #dff1f7; color: #0b3c4d; border-radius: 18px; }
}
</style>
<h1 class="hero-title">Slow boats to Kochi</h1>`, starter: `.hero-title {
  ___: 3px 3px 0 crimson;
}`, test: 'return sheet(".hero-title {\\n  text-shadow: 3px 3px 0 crimson;\\n}");', solution: `.hero-title {
  text-shadow: 3px 3px 0 crimson;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The name of the shop** (`.shop-title`): the letters glow green (`#39ff88`), without moving the shadow, 14 pixels soft.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Dukaan ka naam** (`.shop-title`): akshar hare chamkte hain (`#39ff88`), shadow hila nahi, 14 pixel naram.' }, html: `<style data-cs>
@layer base {
  .shop-title { margin: 0; padding: 26px; font: 700 34px/1.1 Georgia, serif; background: #201a2b; color: #ffe2a8; }
}
</style>
<h1 class="shop-title">Lamp and Moth</h1>`, starter: `.shop-title {
  tex-shadow: 0 0 14px #39ff88;
}`, test: 'return sheet(".shop-title {\\n  text-shadow: 0 0 14px #39ff88;\\n}");', solution: `.shop-title {
  text-shadow: 0 0 14px #39ff88;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The title of the evening (\`.event-title\`): a hard red shadow (\`crimson\`) lies 3 pixels to the right and below
- The title of the book (\`.book-title\`): the letters glow green (\`#39ff88\`), without moving the shadow, 14 pixels soft`, hi: `**Do ek saath.**

- Shaam ka title (\`.event-title\`): sakht laal shadow (\`crimson\`) 3 pixel right aur neeche
- Book ka title (\`.book-title\`): akshar hare chamkte hain (\`#39ff88\`), shadow hila nahi, 14 pixel naram` }, html: `<style data-cs>
@layer base {
  .event-title { margin: 0; padding: 24px; font: 900 36px/1.05 system-ui; background: #ffe0ea; color: #7a1039; border-radius: 6px; }
  .book-title { margin: 0; padding: 30px 24px; font: 600 34px/1.15 Georgia, serif; background: #f0ead9; color: #38290b; }
}
</style>
<h1 class="event-title">Night of the paper boats</h1>
<h1 class="book-title">The lift that only went up</h1>`, starter: '', test: 'return sheet(".event-title {\\n  text-shadow: 3px 3px 0 crimson;\\n}\\n.book-title {\\n  text-shadow: 0 0 14px #39ff88;\\n}");', solution: `.event-title {
  text-shadow: 3px 3px 0 crimson;
}
.book-title {
  text-shadow: 0 0 14px #39ff88;
}` } },
    { exercise: { task: { en: '`.neon`: three glows, all without moving: 6px `white`, 18px `#ff2fb3`, 40px `#ff2fb3`.', hi: '`.neon`: teen chamak, sab bina hile: 6px `white`, 18px `#ff2fb3`, 40px `#ff2fb3`.' }, html: `<style data-cs>
@layer base {
  body { background: #14121f; }
  h1 { font: 900 64px system-ui; margin: 20px; }
  .neon { color: #fff; }
  .stamp3d { color: #ffd76a; }
}
</style>
<h1 class="neon">OPEN</h1>
<h1 class="stamp3d">RETRO</h1>`, starter: '', test: 'return sheet(".neon {\\n  text-shadow: 0 0 6px white, 0 0 18px #ff2fb3, 0 0 40px #ff2fb3;\\n}");', solution: `.neon {
  text-shadow: 0 0 6px white, 0 0 18px #ff2fb3, 0 0 40px #ff2fb3;
}` } },
    { exercise: { task: { en: '`.stamp3d` gets four hard steps in `#b3202c`: 1, 2, 3 and 4 pixels to the right and down.', hi: '`.stamp3d` ko `#b3202c` mein chaar sakht seedhi: 1, 2, 3, 4 pixel right aur neeche.' }, html: `<style data-cs>
@layer base {
  body { background: #14121f; }
  h1 { font: 900 64px system-ui; margin: 20px; }
  .neon { color: #fff; }
  .stamp3d { color: #ffd76a; }
}
</style>
<h1 class="neon">OPEN</h1>
<h1 class="stamp3d">RETRO</h1>`, starter: '', test: 'return sheet(".stamp3d {\\n  text-shadow: 1px 1px 0 #b3202c, 2px 2px 0 #b3202c, 3px 3px 0 #b3202c, 4px 4px 0 #b3202c;\\n}");', solution: `.stamp3d {
  text-shadow: 1px 1px 0 #b3202c, 2px 2px 0 #b3202c, 3px 3px 0 #b3202c, 4px 4px 0 #b3202c;
}` } },
  ],
};
