export default {
  id: 'fixed-shape',
  title: { en: 'Keep the shape: aspect-ratio', hi: 'Shape banaye rakho: aspect-ratio' },
  blocks: [
    { en: '`aspect-ratio: 16 / 9` fixes the relation of width to height. You give only the width, the browser counts the height. Videos, photo tiles and squares never jump while the page loads.', hi: '`aspect-ratio: 16 / 9` chaudai aur oonchai ka rishta pakka karta hai. Sirf chaudai do, oonchai browser ginta hai. Video, photo tile aur chaukor page load par nahi uchhalte.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { width: 200px; aspect-ratio: 1; }
.two { width: 240px; aspect-ratio: 16 / 9; }
.three { width: 160px; aspect-ratio: 3 / 4; }
.four { height: 90px; aspect-ratio: 2 / 1; width: auto; }
.five {
  width: 150px;
  aspect-ratio: 1;
  border-radius: 50%;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>width: 200px; aspect-ratio: 1</code>
  <div class="badge one">Best cook 2027</div>
</section>
<section>
  <code>width: 240px; aspect-ratio: 16 / 9</code>
  <div class="badge two">Best cook 2027</div>
</section>
<section>
  <code>width: 160px; aspect-ratio: 3 / 4</code>
  <div class="badge three">Best cook 2027</div>
</section>
<section>
  <code>height: 90px; aspect-ratio: 2 / 1; width: auto</code>
  <div class="badge four">Best cook 2027</div>
</section>
<section>
  <code>width: 150px; aspect-ratio: 1; border-radius: 50%</code>
  <div class="badge five">Best cook 2027</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`width: 200px; aspect-ratio: 1\` | the box is a square of 200 pixels |
| \`width: 240px; aspect-ratio: 16 / 9\` | the box is 240 pixels wide and has the shape of a film: 16 to 9 |
| \`width: 160px; aspect-ratio: 3 / 4\` | the box is 160 pixels wide and stands like a portrait: 3 to 4 |
| \`height: 90px; aspect-ratio: 2 / 1; width: auto\` | the box is 90 pixels high and twice as wide (2 to 1) |
| \`width: 150px; aspect-ratio: 1; border-radius: 50%\` | the box is a circle of 150 pixels |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`width: 200px; aspect-ratio: 1\` | box 200 pixel ka chaukor |
| \`width: 240px; aspect-ratio: 16 / 9\` | box 240 pixel chauda, film jaisa: 16 : 9 |
| \`width: 160px; aspect-ratio: 3 / 4\` | box 160 pixel chauda, khadi photo jaisa: 3 : 4 |
| \`height: 90px; aspect-ratio: 2 / 1; width: auto\` | box 90 pixel ooncha, dugna chauda (2 : 1) |
| \`width: 150px; aspect-ratio: 1; border-radius: 50%\` | box 150 pixel ka gola |` },
    { quiz: [{ q: { en: 'What does `width: 240px; aspect-ratio: 16 / 9` do?', hi: '`width: 240px; aspect-ratio: 16 / 9` kya karta hai?' }, options: [{ en: 'The box is 240 pixels wide and has the shape of a film: 16 to 9', hi: 'Box 240 pixel chauda, film jaisa: 16 : 9' }, { en: 'The box is 160 pixels wide and stands like a portrait: 3 to 4', hi: 'Box 160 pixel chauda, khadi photo jaisa: 3 : 4' }, { en: 'The box is 90 pixels high and twice as wide (2 to 1)', hi: 'Box 90 pixel ooncha, dugna chauda (2 : 1)' }, { en: 'The box is a circle of 150 pixels', hi: 'Box 150 pixel ka gola' }], answer: 0, why: { en: '`width: 240px; aspect-ratio: 16 / 9`: the box is 240 pixels wide and has the shape of a film: 16 to 9.', hi: '`width: 240px; aspect-ratio: 16 / 9`: box 240 pixel chauda, film jaisa: 16 : 9.' } }, { q: { en: 'Which line do you need for this: the box is a circle of 150 pixels?', hi: 'Iske liye kaunsi line: box 150 pixel ka gola?' }, options: ['width: 150px; aspect-ratio: 1; border-radius: 50%', 'width: 200px; aspect-ratio: 1', 'width: 240px; aspect-ratio: 16 / 9', 'width: 160px; aspect-ratio: 3 / 4'], answer: 0, why: { en: '`width: 150px; aspect-ratio: 1; border-radius: 50%` is the one. The box is a circle of 150 pixels.', hi: '`width: 150px; aspect-ratio: 1; border-radius: 50%` sahi hai. Box 150 pixel ka gola.' } }] },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the box is a square of 200 pixels. You need `width`, `aspect-ratio`.', hi: '**Daraaz** (`.drawer`): box 200 pixel ka chaukor. Isme `width`, `aspect-ratio` lagega.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  width: 200px;\\n  aspect-ratio: 1;\\n}");', solution: `.drawer {
  width: 200px;
  aspect-ratio: 1;
}` } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): the box is 240 pixels wide and has the shape of a film: 16 to 9. You need `width`, `aspect-ratio`.', hi: '**Postcard** (`.postcard`): box 240 pixel chauda, film jaisa: 16 : 9. Isme `width`, `aspect-ratio` lagega.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  width: 240px;\\n  aspect-ratio: 16 / 9;\\n}");', solution: `.postcard {
  width: 240px;
  aspect-ratio: 16 / 9;
}` } },
    { exercise: { task: { en: '**The tray** (`.tray`): the box is 160 pixels wide and stands like a portrait: 3 to 4. You need `width`, `aspect-ratio`.', hi: '**Tray** (`.tray`): box 160 pixel chauda, khadi photo jaisa: 3 : 4. Isme `width`, `aspect-ratio` lagega.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  width: 160px;\\n  aspect-ratio: 3 / 4;\\n}");', solution: `.tray {
  width: 160px;
  aspect-ratio: 3 / 4;
}` } },
    { exercise: { task: { en: '**The window** (`.window`): the box is 90 pixels high and twice as wide (2 to 1).', hi: '**Khidki** (`.window`): box 90 pixel ooncha, dugna chauda (2 : 1).' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  height: 90px;\\n  aspect-ratio: 2 / 1;\\n  width: auto;\\n}");', solution: `.window {
  height: 90px;
  aspect-ratio: 2 / 1;
  width: auto;
}`, hint: { en: 'You need `height`, `aspect-ratio`, `width`.', hi: 'Isme `height`, `aspect-ratio`, `width` lagega.' } } },
    { exercise: { task: { en: '**The crate** (`.crate`): the box is a circle of 150 pixels.', hi: '**Peti** (`.crate`): box 150 pixel ka gola.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".crate {\\n  width: 150px;\\n  aspect-ratio: 1;\\n  border-radius: 50%;\\n}");', solution: `.crate {
  width: 150px;
  aspect-ratio: 1;
  border-radius: 50%;
}`, hint: { en: 'You need `width`, `aspect-ratio`, `border-radius`.', hi: 'Isme `width`, `aspect-ratio`, `border-radius` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The poster** (`.poster`): the box is 240 pixels wide and has the shape of a film: 16 to 9.', hi: '**Khaali jagah bharo.** **Poster** (`.poster`): box 240 pixel chauda, film jaisa: 16 : 9.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  width: 240px;
  aspect-ratio: ___;
}`, test: 'return sheet(".poster {\\n  width: 240px;\\n  aspect-ratio: 16 / 9;\\n}");', solution: `.poster {
  width: 240px;
  aspect-ratio: 16 / 9;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The lunch box** (`.lunchbox`): the box is a square of 200 pixels.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Tiffin** (`.lunchbox`): box 200 pixel ka chaukor.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: `.lunchbox {
  width: 200px;
  aspct-ratio: 1;
}`, test: 'return sheet(".lunchbox {\\n  width: 200px;\\n  aspect-ratio: 1;\\n}");', solution: `.lunchbox {
  width: 200px;
  aspect-ratio: 1;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The gift box (\`.gift\`): the box is a square of 200 pixels
- The ticket (\`.ticket\`): the box is 90 pixels high and twice as wide (2 to 1)`, hi: `**Do ek saath.**

- Gift box (\`.gift\`): box 200 pixel ka chaukor
- Ticket (\`.ticket\`): box 90 pixel ooncha, dugna chauda (2 : 1)` }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".gift {\\n  width: 200px;\\n  aspect-ratio: 1;\\n}\\n.ticket {\\n  height: 90px;\\n  aspect-ratio: 2 / 1;\\n  width: auto;\\n}");', solution: `.gift {
  width: 200px;
  aspect-ratio: 1;
}
.ticket {
  height: 90px;
  aspect-ratio: 2 / 1;
  width: auto;
}` } },
  ],
};
