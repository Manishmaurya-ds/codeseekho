export default {
  id: 'patterns',
  title: { en: 'Patterns without a picture', hi: 'Bina picture ke pattern' },
  blocks: [
    { en: 'With `repeating-…-gradient` or a small `background-size` a gradient becomes a pattern: stripes, dots, squares, paper. No file to load, sharp on every screen.', hi: '`repeating-…-gradient` ya chhote `background-size` se gradient pattern ban jaata hai: dhaariyan, dots, chaukhane, kaagaz. Koi file nahi, har screen par saaf.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one {
  background: repeating-linear-gradient(45deg, gold 0 10px, black 10px 20px);
}
.two {
  background: radial-gradient(crimson 20%, transparent 21%) 0 0 / 20px 20px;
}
.three {
  background: conic-gradient(black 25%, white 0 50%, black 0 75%, white 0) 0 0 / 40px 40px;
}
.four {
  background: repeating-radial-gradient(circle, teal 0 8px, white 8px 16px);
}
.five {
  background: repeating-conic-gradient(orange 0 15deg, gold 0 30deg);
}
.six {
  background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<main class="show">
<section>
  <code>background: repeating-linear-gradient(45deg, gold 0 10px, black 10px 20px)</code>
  <div class="stamp one">₹5, India</div>
</section>
<section>
  <code>background: radial-gradient(crimson 20%, transparent 21%) 0 0 / 20px 20px</code>
  <div class="stamp two">₹5, India</div>
</section>
<section>
  <code>background: conic-gradient(black 25%, white 0 50%, black 0 75%, white 0) 0 0 / 40px 40px</code>
  <div class="stamp three">₹5, India</div>
</section>
<section>
  <code>background: repeating-radial-gradient(circle, teal 0 8px, white 8px 16px)</code>
  <div class="stamp four">₹5, India</div>
</section>
<section>
  <code>background: repeating-conic-gradient(orange 0 15deg, gold 0 30deg)</code>
  <div class="stamp five">₹5, India</div>
</section>
<section>
  <code>background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px</code>
  <div class="stamp six">₹5, India</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`background: repeating-linear-gradient(45deg, gold 0 10px, black 10px 20px)\` | a warning tape: \`gold\` and \`black\` stripes of 10 pixels at 45 degrees |
| \`background: radial-gradient(crimson 20%, transparent 21%) 0 0 / 20px 20px\` | \`crimson\` dots (until 20%, then see-through from 21%) on a field of 20 pixels |
| \`background: conic-gradient(black 25%, white 0 50%, black 0 75%, white 0) 0 0 / 40px 40px\` | a chess board: \`black\` and \`white\` quarters in tiles of 40 pixels |
| \`background: repeating-radial-gradient(circle, teal 0 8px, white 8px 16px)\` | rings like in a pond: \`teal\` and \`white\`, each 8 pixels, as circles |
| \`background: repeating-conic-gradient(orange 0 15deg, gold 0 30deg)\` | sun rays: \`orange\` and \`gold\`, each 15 degrees |
| \`background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px\` | writing lines: a \`lightblue\` line of 1 pixel every 24 pixels |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`background: repeating-linear-gradient(45deg, gold 0 10px, black 10px 20px)\` | chetavni patti: 45 degree par 10 pixel ki \`gold\` aur \`black\` dhaariyan |
| \`background: radial-gradient(crimson 20%, transparent 21%) 0 0 / 20px 20px\` | 20 pixel ke khaane mein \`crimson\` dots (20% tak, 21% se paardarshi) |
| \`background: conic-gradient(black 25%, white 0 50%, black 0 75%, white 0) 0 0 / 40px 40px\` | shatranj: 40 pixel ki tile mein \`black\` aur \`white\` chauthai |
| \`background: repeating-radial-gradient(circle, teal 0 8px, white 8px 16px)\` | talaab jaisi ring: \`teal\` aur \`white\`, har ek 8 pixel, gole mein |
| \`background: repeating-conic-gradient(orange 0 15deg, gold 0 30deg)\` | sooraj ki kirnein: \`orange\` aur \`gold\`, har ek 15 degree |
| \`background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px\` | likhne ki lines: har 24 pixel par 1 pixel ki \`lightblue\` line |` },
    { quiz: [{ q: { en: 'What does `background: repeating-radial-gradient(circle, teal 0 8px, white 8px 16px)` do?', hi: '`background: repeating-radial-gradient(circle, teal 0 8px, white 8px 16px)` kya karta hai?' }, options: [{ en: 'Rings like in a pond: `teal` and `white`, each 8 pixels, as circles', hi: 'Talaab jaisi ring: `teal` aur `white`, har ek 8 pixel, gole mein' }, { en: 'Writing lines: a `lightblue` line of 1 pixel every 24 pixels', hi: 'Likhne ki lines: har 24 pixel par 1 pixel ki `lightblue` line' }, { en: '`crimson` dots (until 20%, then see-through from 21%) on a field of 20 pixels', hi: '20 pixel ke khaane mein `crimson` dots (20% tak, 21% se paardarshi)' }, { en: 'A warning tape: `gold` and `black` stripes of 10 pixels at 45 degrees', hi: 'Chetavni patti: 45 degree par 10 pixel ki `gold` aur `black` dhaariyan' }], answer: 0, why: { en: '`background: repeating-radial-gradient(circle, teal 0 8px, white 8px 16px)`: rings like in a pond: `teal` and `white`, each 8 pixels, as circles.', hi: '`background: repeating-radial-gradient(circle, teal 0 8px, white 8px 16px)`: talaab jaisi ring: `teal` aur `white`, har ek 8 pixel, gole mein.' } }, { q: { en: 'Which line do you need for this: writing lines: a `lightblue` line of 1 pixel every 24 pixels?', hi: 'Iske liye kaunsi line: likhne ki lines: har 24 pixel par 1 pixel ki `lightblue` line?' }, options: ['background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px', 'background: radial-gradient(crimson 20%, transparent 21%) 0 0 / 20px 20px', 'background: repeating-radial-gradient(circle, teal 0 8px, white 8px 16px)', 'background: repeating-linear-gradient(45deg, gold 0 10px, black 10px 20px)'], answer: 0, why: { en: '`background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px` is the one. Writing lines: a `lightblue` line of 1 pixel every 24 pixels.', hi: '`background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px` sahi hai. Likhne ki lines: har 24 pixel par 1 pixel ki `lightblue` line.' } }] },
    { exercise: { task: { en: '**The badge** (`.badge`): a warning tape: `gold` and `black` stripes of 10 pixels at 45 degrees. You need `background`.', hi: '**Badge** (`.badge`): chetavni patti: 45 degree par 10 pixel ki `gold` aur `black` dhaariyan. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  background: repeating-linear-gradient(45deg, gold 0 10px, black 10px 20px);\\n}");', solution: `.badge {
  background: repeating-linear-gradient(45deg, gold 0 10px, black 10px 20px);
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): `crimson` dots (until 20%, then see-through from 21%) on a field of 20 pixels. You need `background`.', hi: '**Daraaz** (`.drawer`): 20 pixel ke khaane mein `crimson` dots (20% tak, 21% se paardarshi). Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  background: radial-gradient(crimson 20%, transparent 21%) 0 0 / 20px 20px;\\n}");', solution: `.drawer {
  background: radial-gradient(crimson 20%, transparent 21%) 0 0 / 20px 20px;
}` } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): a chess board: `black` and `white` quarters in tiles of 40 pixels. You need `background`.', hi: '**Postcard** (`.postcard`): shatranj: 40 pixel ki tile mein `black` aur `white` chauthai. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  background: conic-gradient(black 25%, white 0 50%, black 0 75%, white 0) 0 0 / 40px 40px;\\n}");', solution: `.postcard {
  background: conic-gradient(black 25%, white 0 50%, black 0 75%, white 0) 0 0 / 40px 40px;
}` } },
    { exercise: { task: { en: '**The tray** (`.tray`): rings like in a pond: `teal` and `white`, each 8 pixels, as circles.', hi: '**Tray** (`.tray`): talaab jaisi ring: `teal` aur `white`, har ek 8 pixel, gole mein.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  background: repeating-radial-gradient(circle, teal 0 8px, white 8px 16px);\\n}");', solution: `.tray {
  background: repeating-radial-gradient(circle, teal 0 8px, white 8px 16px);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): sun rays: `orange` and `gold`, each 15 degrees.', hi: '**Khidki** (`.window`): sooraj ki kirnein: `orange` aur `gold`, har ek 15 degree.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  background: repeating-conic-gradient(orange 0 15deg, gold 0 30deg);\\n}");', solution: `.window {
  background: repeating-conic-gradient(orange 0 15deg, gold 0 30deg);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The crate** (`.crate`): writing lines: a `lightblue` line of 1 pixel every 24 pixels.', hi: '**Peti** (`.crate`): likhne ki lines: har 24 pixel par 1 pixel ki `lightblue` line.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".crate {\\n  background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px;\\n}");', solution: `.crate {
  background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px;
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The poster** (`.poster`): writing lines: a `lightblue` line of 1 pixel every 24 pixels.', hi: '**Khaali jagah bharo.** **Poster** (`.poster`): likhne ki lines: har 24 pixel par 1 pixel ki `lightblue` line.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  ___: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px;
}`, test: 'return sheet(".poster {\\n  background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px;\\n}");', solution: `.poster {
  background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The lunch box** (`.lunchbox`): writing lines: a `lightblue` line of 1 pixel every 24 pixels.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Tiffin** (`.lunchbox`): likhne ki lines: har 24 pixel par 1 pixel ki `lightblue` line.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: `.lunchbox {
  background: "linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px";
}`, test: 'return sheet(".lunchbox {\\n  background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px;\\n}");', solution: `.lunchbox {
  background: linear-gradient(lightblue 1px, transparent 1px) 0 0 / 100% 24px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The gift box (\`.gift\`): sun rays: \`orange\` and \`gold\`, each 15 degrees
- The ticket (\`.ticket\`): \`crimson\` dots (until 20%, then see-through from 21%) on a field of 20 pixels`, hi: `**Do ek saath.**

- Gift box (\`.gift\`): sooraj ki kirnein: \`orange\` aur \`gold\`, har ek 15 degree
- Ticket (\`.ticket\`): 20 pixel ke khaane mein \`crimson\` dots (20% tak, 21% se paardarshi)` }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="gift">Open me</div>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".gift {\\n  background: repeating-conic-gradient(orange 0 15deg, gold 0 30deg);\\n}\\n.ticket {\\n  background: radial-gradient(crimson 20%, transparent 21%) 0 0 / 20px 20px;\\n}");', solution: `.gift {
  background: repeating-conic-gradient(orange 0 15deg, gold 0 30deg);
}
.ticket {
  background: radial-gradient(crimson 20%, transparent 21%) 0 0 / 20px 20px;
}` } },
    { title: { en: 'Squared paper from two gradients', hi: 'Do gradient se chaukhana kaagaz' }, code: `<style>
  .paper {
    height: 220px;
    background:
      linear-gradient(#9cc3e6 1px, transparent 1px) 0 0 / 100% 20px,
      linear-gradient(90deg, #9cc3e6 1px, transparent 1px) 0 0 / 20px 100%,
      white;
  }
</style>
<div class="paper"></div>`, lang: 'html' },
    { how: { en: 'The first layer paints the lines from left to right, the second the lines from top to bottom. Each is only one pixel of colour in a tile of 20 pixels.', hi: 'Pehli parat left-right lines, doosri upar-neeche. Har ek 20 pixel ki tile mein sirf ek pixel rang.' } },
  ],
};
