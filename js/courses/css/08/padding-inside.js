export default {
  id: 'padding-inside',
  title: { en: 'Air inside: padding', hi: 'Andar ki hawa: padding' },
  blocks: [
    { en: 'One value: all four sides. Two: above and below, then the sides. Three: above, sides, below. Four: clockwise from the top: above, right, below, left.', hi: 'Ek value: chaaron taraf. Do: upar-neeche, phir side. Teen: upar, side, neeche. Chaar: upar se ghadi ki disha mein: upar, right, neeche, left.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { padding: 20px; }
.two { padding: 10px 40px; }
.three { padding: 30px 20px 10px; }
.four { padding: 5px 10px 20px 40px; }
.five { padding-left: 60px; }
.six { padding-top: 40px; padding-bottom: 4px; }
.seven { padding-right: 50px; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>padding: 20px</code>
  <div class="ticket one">Seat 14, by the window</div>
</section>
<section>
  <code>padding: 10px 40px</code>
  <div class="ticket two">Seat 14, by the window</div>
</section>
<section>
  <code>padding: 30px 20px 10px</code>
  <div class="ticket three">Seat 14, by the window</div>
</section>
<section>
  <code>padding: 5px 10px 20px 40px</code>
  <div class="ticket four">Seat 14, by the window</div>
</section>
<section>
  <code>padding-left: 60px</code>
  <div class="ticket five">Seat 14, by the window</div>
</section>
<section>
  <code>padding-top: 40px; padding-bottom: 4px</code>
  <div class="ticket six">Seat 14, by the window</div>
</section>
<section>
  <code>padding-right: 50px</code>
  <div class="ticket seven">Seat 14, by the window</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`padding: 20px\` | there are 20 pixels of air on all sides |
| \`padding: 10px 40px\` | above and below 10 pixels, at the sides 40 |
| \`padding: 30px 20px 10px\` | above 30, at the sides 20, below 10 pixels |
| \`padding: 5px 10px 20px 40px\` | above 5, right 10, below 20, left 40 pixels |
| \`padding-left: 60px\` | only on the left there are 60 pixels of air |
| \`padding-top: 40px; padding-bottom: 4px\` | above 40, below 4 pixels |
| \`padding-right: 50px\` | only on the right there are 50 pixels of air |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`padding: 20px\` | chaaron taraf 20 pixel hawa |
| \`padding: 10px 40px\` | upar-neeche 10 pixel, side mein 40 |
| \`padding: 30px 20px 10px\` | upar 30, side mein 20, neeche 10 pixel |
| \`padding: 5px 10px 20px 40px\` | upar 5, right 10, neeche 20, left 40 pixel |
| \`padding-left: 60px\` | sirf left mein 60 pixel hawa |
| \`padding-top: 40px; padding-bottom: 4px\` | upar 40, neeche 4 pixel |
| \`padding-right: 50px\` | sirf right mein 50 pixel hawa |` },
    { quiz: [{ q: { en: 'What does `padding-top: 40px; padding-bottom: 4px` do?', hi: '`padding-top: 40px; padding-bottom: 4px` kya karta hai?' }, options: [{ en: 'Only on the right there are 50 pixels of air', hi: 'Sirf right mein 50 pixel hawa' }, { en: 'There are 20 pixels of air on all sides', hi: 'Chaaron taraf 20 pixel hawa' }, { en: 'Above and below 10 pixels, at the sides 40', hi: 'Upar-neeche 10 pixel, side mein 40' }, { en: 'Above 40, below 4 pixels', hi: 'Upar 40, neeche 4 pixel' }], answer: 3, why: { en: '`padding-top: 40px; padding-bottom: 4px`: above 40, below 4 pixels.', hi: '`padding-top: 40px; padding-bottom: 4px`: upar 40, neeche 4 pixel.' } }, { q: { en: 'Which line do you need for this: above 30, at the sides 20, below 10 pixels?', hi: 'Iske liye kaunsi line: upar 30, side mein 20, neeche 10 pixel?' }, options: ['padding: 5px 10px 20px 40px', 'padding-left: 60px', 'padding-top: 40px; padding-bottom: 4px', 'padding: 30px 20px 10px'], answer: 3, why: { en: '`padding: 30px 20px 10px` is the one. Above 30, at the sides 20, below 10 pixels.', hi: '`padding: 30px 20px 10px` sahi hai. Upar 30, side mein 20, neeche 10 pixel.' } }] },
    { exercise: { task: { en: '**The blue tile** (`.tile`): there are 20 pixels of air on all sides. You need `padding`.', hi: '**Neeli tile** (`.tile`): chaaron taraf 20 pixel hawa. Isme `padding` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  padding: 20px;\\n}");', solution: `.tile {
  padding: 20px;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): above and below 10 pixels, at the sides 40. You need `padding`.', hi: '**Dak ticket** (`.stamp`): upar-neeche 10 pixel, side mein 40. Isme `padding` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  padding: 10px 40px;\\n}");', solution: `.stamp {
  padding: 10px 40px;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): above 30, at the sides 20, below 10 pixels. You need `padding`.', hi: '**Badge** (`.badge`): upar 30, side mein 20, neeche 10 pixel. Isme `padding` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  padding: 30px 20px 10px;\\n}");', solution: `.badge {
  padding: 30px 20px 10px;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): above 5, right 10, below 20, left 40 pixels. You need `padding`.', hi: '**Daraaz** (`.drawer`): upar 5, right 10, neeche 20, left 40 pixel. Isme `padding` lagega.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  padding: 5px 10px 20px 40px;\\n}");', solution: `.drawer {
  padding: 5px 10px 20px 40px;
}` } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): only on the left there are 60 pixels of air.', hi: '**Postcard** (`.postcard`): sirf left mein 60 pixel hawa.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  padding-left: 60px;\\n}");', solution: `.postcard {
  padding-left: 60px;
}`, hint: { en: 'You need `padding-left`.', hi: 'Isme `padding-left` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): above 40, below 4 pixels.', hi: '**Tray** (`.tray`): upar 40, neeche 4 pixel.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  padding-top: 40px;\\n  padding-bottom: 4px;\\n}");', solution: `.tray {
  padding-top: 40px;
  padding-bottom: 4px;
}`, hint: { en: 'You need `padding-top`, `padding-bottom`.', hi: 'Isme `padding-top`, `padding-bottom` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): only on the right there are 50 pixels of air.', hi: '**Khidki** (`.window`): sirf right mein 50 pixel hawa.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  padding-right: 50px;\\n}");', solution: `.window {
  padding-right: 50px;
}`, hint: { en: 'You need `padding-right`.', hi: 'Isme `padding-right` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The crate** (`.crate`): above 5, right 10, below 20, left 40 pixels.', hi: '**Khaali jagah bharo.** **Peti** (`.crate`): upar 5, right 10, neeche 20, left 40 pixel.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `.crate {
  padding: ___;
}`, test: 'return sheet(".crate {\\n  padding: 5px 10px 20px 40px;\\n}");', solution: `.crate {
  padding: 5px 10px 20px 40px;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The poster** (`.poster`): there are 20 pixels of air on all sides.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Poster** (`.poster`): chaaron taraf 20 pixel hawa.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  padding 20px;
}`, test: 'return sheet(".poster {\\n  padding: 20px;\\n}");', solution: `.poster {
  padding: 20px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The lunch box (\`.lunchbox\`): above 30, at the sides 20, below 10 pixels
- The gift box (\`.gift\`): above 40, below 4 pixels`, hi: `**Do ek saath.**

- Tiffin (\`.lunchbox\`): upar 30, side mein 20, neeche 10 pixel
- Gift box (\`.gift\`): upar 40, neeche 4 pixel` }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  padding: 30px 20px 10px;\\n}\\n.gift {\\n  padding-top: 40px;\\n  padding-bottom: 4px;\\n}");', solution: `.lunchbox {
  padding: 30px 20px 10px;
}
.gift {
  padding-top: 40px;
  padding-bottom: 4px;
}` } },
    { quiz: [{ q: { en: '`padding: 1px 2px 3px 4px`: how much is on the left?', hi: '`padding: 1px 2px 3px 4px`: left mein kitna?' }, options: ['2px', '3px', '4px'], answer: 2, why: { en: 'Clockwise: top, right, bottom, left. Remember "TRouBLe".', hi: 'Ghadi ki disha: top, right, bottom, left. "TRouBLe" yaad rakho.' } }] },
  ],
};
