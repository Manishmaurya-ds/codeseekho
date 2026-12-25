export default {
  id: 'margin-outside',
  title: { en: 'Air outside: margin', hi: 'Bahar ki hawa: margin' },
  blocks: [
    { en: `Margin pushes the neighbours away. The order of the values is the same as for \`padding\`. Two things are special:

1. \`margin-inline: auto\` shares the free room left and right equally: the box stands in the middle (it needs a width).
2. Margins may be **negative**: then the box moves over its neighbour.`, hi: `Margin padosiyon ko door karta hai. Value ka order \`padding\` jaisa. Do khaas baatein:

1. \`margin-inline: auto\` khaali jagah left-right barabar baant-ta hai: box beech mein (width chahiye).
2. Margin **negative** ho sakta hai: tab box padosi ke upar aa jaata hai.` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { margin: 24px; }
.two { width: 200px; margin-inline: auto; }
.three { width: 200px; margin-left: auto; }
.four { margin-top: 50px; }
.five { margin: 10px 0 30px; }
.six { margin-left: 40px; margin-right: 80px; }
.seven { margin-top: -10px; margin-bottom: 0; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>margin: 24px</code>
  <div class="ticket one">Seat 14, by the window</div>
</section>
<section>
  <code>width: 200px; margin-inline: auto</code>
  <div class="ticket two">Seat 14, by the window</div>
</section>
<section>
  <code>width: 200px; margin-left: auto</code>
  <div class="ticket three">Seat 14, by the window</div>
</section>
<section>
  <code>margin-top: 50px</code>
  <div class="ticket four">Seat 14, by the window</div>
</section>
<section>
  <code>margin: 10px 0 30px</code>
  <div class="ticket five">Seat 14, by the window</div>
</section>
<section>
  <code>margin-left: 40px; margin-right: 80px</code>
  <div class="ticket six">Seat 14, by the window</div>
</section>
<section>
  <code>margin-top: -10px; margin-bottom: 0</code>
  <div class="ticket seven">Seat 14, by the window</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`margin: 24px\` | there are 24 pixels of air outside, on all sides |
| \`width: 200px; margin-inline: auto\` | the box is 200 pixels wide and stands in the middle |
| \`width: 200px; margin-left: auto\` | the box is 200 pixels wide and is pushed to the right edge |
| \`margin-top: 50px\` | the box starts 50 pixels lower |
| \`margin: 10px 0 30px\` | above 10, at the sides 0, below 30 pixels |
| \`margin-left: 40px; margin-right: 80px\` | on the left 40, on the right 80 pixels of air |
| \`margin-top: -10px; margin-bottom: 0\` | the box slides up by 10 pixels, below there is no air |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`margin: 24px\` | bahar chaaron taraf 24 pixel hawa |
| \`width: 200px; margin-inline: auto\` | box 200 pixel chauda aur beech mein |
| \`width: 200px; margin-left: auto\` | box 200 pixel chauda, right kinare par |
| \`margin-top: 50px\` | box 50 pixel neeche shuru |
| \`margin: 10px 0 30px\` | upar 10, side mein 0, neeche 30 pixel |
| \`margin-left: 40px; margin-right: 80px\` | left mein 40, right mein 80 pixel hawa |
| \`margin-top: -10px; margin-bottom: 0\` | box 10 pixel upar sarka, neeche hawa nahi |` },
    { quiz: [{ q: { en: 'What does `width: 200px; margin-inline: auto` do?', hi: '`width: 200px; margin-inline: auto` kya karta hai?' }, options: [{ en: 'The box is 200 pixels wide and is pushed to the right edge', hi: 'Box 200 pixel chauda, right kinare par' }, { en: 'The box starts 50 pixels lower', hi: 'Box 50 pixel neeche shuru' }, { en: 'Above 10, at the sides 0, below 30 pixels', hi: 'Upar 10, side mein 0, neeche 30 pixel' }, { en: 'The box is 200 pixels wide and stands in the middle', hi: 'Box 200 pixel chauda aur beech mein' }], answer: 3, why: { en: '`width: 200px; margin-inline: auto`: the box is 200 pixels wide and stands in the middle.', hi: '`width: 200px; margin-inline: auto`: box 200 pixel chauda aur beech mein.' } }, { q: { en: 'Which line do you need for this: there are 24 pixels of air outside, on all sides?', hi: 'Iske liye kaunsi line: bahar chaaron taraf 24 pixel hawa?' }, options: ['width: 200px; margin-inline: auto', 'width: 200px; margin-left: auto', 'margin-top: 50px', 'margin: 24px'], answer: 3, why: { en: '`margin: 24px` is the one. There are 24 pixels of air outside, on all sides.', hi: '`margin: 24px` sahi hai. Bahar chaaron taraf 24 pixel hawa.' } }] },
    { exercise: { task: { en: '**The blue tile** (`.tile`): there are 24 pixels of air outside, on all sides. You need `margin`.', hi: '**Neeli tile** (`.tile`): bahar chaaron taraf 24 pixel hawa. Isme `margin` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  margin: 24px;\\n}");', solution: `.tile {
  margin: 24px;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the box is 200 pixels wide and stands in the middle. You need `width`, `margin-inline`.', hi: '**Dak ticket** (`.stamp`): box 200 pixel chauda aur beech mein. Isme `width`, `margin-inline` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  width: 200px;\\n  margin-inline: auto;\\n}");', solution: `.stamp {
  width: 200px;
  margin-inline: auto;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the box is 200 pixels wide and is pushed to the right edge. You need `width`, `margin-left`.', hi: '**Badge** (`.badge`): box 200 pixel chauda, right kinare par. Isme `width`, `margin-left` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  width: 200px;\\n  margin-left: auto;\\n}");', solution: `.badge {
  width: 200px;
  margin-left: auto;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the box starts 50 pixels lower. You need `margin-top`.', hi: '**Daraaz** (`.drawer`): box 50 pixel neeche shuru. Isme `margin-top` lagega.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  margin-top: 50px;\\n}");', solution: `.drawer {
  margin-top: 50px;
}` } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): above 10, at the sides 0, below 30 pixels.', hi: '**Postcard** (`.postcard`): upar 10, side mein 0, neeche 30 pixel.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  margin: 10px 0 30px;\\n}");', solution: `.postcard {
  margin: 10px 0 30px;
}`, hint: { en: 'You need `margin`.', hi: 'Isme `margin` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): on the left 40, on the right 80 pixels of air.', hi: '**Tray** (`.tray`): left mein 40, right mein 80 pixel hawa.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  margin-left: 40px;\\n  margin-right: 80px;\\n}");', solution: `.tray {
  margin-left: 40px;
  margin-right: 80px;
}`, hint: { en: 'You need `margin-left`, `margin-right`.', hi: 'Isme `margin-left`, `margin-right` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): the box slides up by 10 pixels, below there is no air.', hi: '**Khidki** (`.window`): box 10 pixel upar sarka, neeche hawa nahi.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  margin-top: -10px;\\n  margin-bottom: 0;\\n}");', solution: `.window {
  margin-top: -10px;
  margin-bottom: 0;
}`, hint: { en: 'You need `margin-top`, `margin-bottom`.', hi: 'Isme `margin-top`, `margin-bottom` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The crate** (`.crate`): on the left 40, on the right 80 pixels of air.', hi: '**Khaali jagah bharo.** **Peti** (`.crate`): left mein 40, right mein 80 pixel hawa.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `.crate {
  margin-left: 40px;
  margin-right: ___;
}`, test: 'return sheet(".crate {\\n  margin-left: 40px;\\n  margin-right: 80px;\\n}");', solution: `.crate {
  margin-left: 40px;
  margin-right: 80px;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The poster** (`.poster`): the box is 200 pixels wide and stands in the middle.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Poster** (`.poster`): box 200 pixel chauda aur beech mein.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  width: 200px;
  margin-inline auto;
}`, test: 'return sheet(".poster {\\n  width: 200px;\\n  margin-inline: auto;\\n}");', solution: `.poster {
  width: 200px;
  margin-inline: auto;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The lunch box (\`.lunchbox\`): the box slides up by 10 pixels, below there is no air
- The gift box (\`.gift\`): the box is 200 pixels wide and is pushed to the right edge`, hi: `**Do ek saath.**

- Tiffin (\`.lunchbox\`): box 10 pixel upar sarka, neeche hawa nahi
- Gift box (\`.gift\`): box 200 pixel chauda, right kinare par` }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  margin-top: -10px;\\n  margin-bottom: 0;\\n}\\n.gift {\\n  width: 200px;\\n  margin-left: auto;\\n}");', solution: `.lunchbox {
  margin-top: -10px;
  margin-bottom: 0;
}
.gift {
  width: 200px;
  margin-left: auto;
}` } },
    { warn: { en: 'Margins above and below **collapse**: if one box has 30 pixels below and the next one 20 above, there are 30 between them, not 50. The larger one wins. Padding and margins in Flex and Grid do not do that.', hi: 'Upar-neeche ke margin **mil jaate** hain: ek box ke neeche 30 pixel, agle ke upar 20, to beech mein 30, 50 nahi. Bada jeet-ta hai. Padding, aur Flex aur Grid ke margin aisa nahi karte.' } },
    { quiz: [{ q: { en: 'Two paragraphs, each with `margin: 20px 0`. How much air is between them?', hi: 'Do paragraph, dono par `margin: 20px 0`. Beech mein kitni hawa?' }, options: [{ en: '40 pixels', hi: '40 pixel' }, { en: '20 pixels', hi: '20 pixel' }, '0'], answer: 1, why: { en: 'They collapse into one margin of 20.', hi: 'Dono milkar 20 ka ek margin.' } }] },
    { exercise: { task: { en: 'The margin of the `h2` falls out of the yellow box. Stop it: `display: flow-root` for `.wrap`.', hi: '`h2` ka margin peele box se bahar gir raha hai. Roko: `.wrap` par `display: flow-root`.' }, html: `<style data-cs>
@layer base {
  .wrap { background: #fff0c2; }
}
</style>
<section class="wrap"><h2>Tonight</h2><p>Soup and a song.</p></section>`, starter: '', test: 'return sheet(".wrap {\\n  display: flow-root;\\n}");', solution: `.wrap {
  display: flow-root;
}` } },
    { exercise: { task: { en: 'New: the first and the last child lose their outer margins: `margin-trim: block` for `.wrap` (Safari knows it).', hi: 'Naya: pehle aur aakhri bachche ke bahar wale margin gayab: `.wrap` par `margin-trim: block` (Safari jaanta hai).' }, html: `<style data-cs>
@layer base {
  .wrap { background: #fff0c2; }
}
</style>
<section class="wrap"><h2>Tonight</h2><p>Soup and a song.</p></section>`, starter: '', test: 'return sheet(".wrap {\\n  margin-trim: block;\\n}");', solution: `.wrap {
  margin-trim: block;
}` } },
  ],
};
