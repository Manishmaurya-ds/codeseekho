export default {
  id: 'transform-functions',
  title: { en: 'The long form: transform', hi: 'Lamba roop: transform' },
  blocks: [
    { en: `The older property \`transform\` takes several functions in one line. They are applied **from right to left**, so the order matters: first turn then push is not the same as first push then turn.

| Function | What it does |
|---|---|
| \`translate(x, y)\`, \`translateX()\`, \`translateY()\` | push |
| \`rotate()\` | turn |
| \`scale()\`, \`scaleX()\`, \`scaleY()\` | size |
| \`skew(x, y)\`, \`skewX()\`, \`skewY()\` | lean like slanted letters |
| \`matrix(a, b, c, d, e, f)\` | everything in six numbers |`, hi: `Purani property \`transform\` ek line mein kai function leti hai. Wo **right se left** lagte hain, isliye order matter karta hai: pehle ghumana phir khiskana alag hai.

| Function | Kya karta hai |
|---|---|
| \`translate(x, y)\`, \`translateX()\`, \`translateY()\` | khiskana |
| \`rotate()\` | ghumana |
| \`scale()\`, \`scaleX()\`, \`scaleY()\` | size |
| \`skew(x, y)\`, \`skewX()\`, \`skewY()\` | tirchhe akshar jaisa jhukana |
| \`matrix(a, b, c, d, e, f)\` | sab chhe number mein |` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { transform: skewX(-12deg); }
.two { transform: skew(10deg, 4deg); }
.three { transform: skewY(6deg); }
.four { transform: rotate(20deg) translateX(60px); }
.five { transform: translateX(60px) rotate(20deg); }
.six { transform: scaleX(-1); }
.seven { transform: translateY(30px) scaleY(0.5); }
.eight { transform: matrix(1, 0.2, 0, 1, 20, 0); }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<main class="show">
<section>
  <code>transform: skewX(-12deg)</code>
  <div class="ticket one">Seat 14, by the window</div>
</section>
<section>
  <code>transform: skew(10deg, 4deg)</code>
  <div class="ticket two">Seat 14, by the window</div>
</section>
<section>
  <code>transform: skewY(6deg)</code>
  <div class="ticket three">Seat 14, by the window</div>
</section>
<section>
  <code>transform: rotate(20deg) translateX(60px)</code>
  <div class="ticket four">Seat 14, by the window</div>
</section>
<section>
  <code>transform: translateX(60px) rotate(20deg)</code>
  <div class="ticket five">Seat 14, by the window</div>
</section>
<section>
  <code>transform: scaleX(-1)</code>
  <div class="ticket six">Seat 14, by the window</div>
</section>
<section>
  <code>transform: translateY(30px) scaleY(0.5)</code>
  <div class="ticket seven">Seat 14, by the window</div>
</section>
<section>
  <code>transform: matrix(1, 0.2, 0, 1, 20, 0)</code>
  <div class="ticket eight">Seat 14, by the window</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`transform: skewX(-12deg)\` | the box leans to the right like slanted letters (skewX, −12 degrees) |
| \`transform: skew(10deg, 4deg)\` | the box leans in both directions: 10 and 4 degrees (skew) |
| \`transform: skewY(6deg)\` | the box rises to one side, like a street on a hill (skewY, 6 degrees) |
| \`transform: rotate(20deg) translateX(60px)\` | first pushed 60 pixels, but along its turned direction of 20 degrees |
| \`transform: translateX(60px) rotate(20deg)\` | 60 pixels straight to the right, and turned by 20 degrees there |
| \`transform: scaleX(-1)\` | the box is a mirror image |
| \`transform: translateY(30px) scaleY(0.5)\` | 30 pixels lower and only half as high |
| \`transform: matrix(1, 0.2, 0, 1, 20, 0)\` | leaning and pushed, written as a matrix: 1, 0.2, 0, 1, 20, 0 |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`transform: skewX(-12deg)\` | box tirchhe akshar jaisa right jhuka (skewX, −12 degree) |
| \`transform: skew(10deg, 4deg)\` | box dono disha mein jhuka: 10 aur 4 degree (skew) |
| \`transform: skewY(6deg)\` | box ek taraf chadhta hai, pahaadi sadak jaisa (skewY, 6 degree) |
| \`transform: rotate(20deg) translateX(60px)\` | 60 pixel khiska, par apni 20 degree ghoomi disha mein |
| \`transform: translateX(60px) rotate(20deg)\` | seedha 60 pixel right, wahan 20 degree ghooma |
| \`transform: scaleX(-1)\` | box aaina jaisa ulta |
| \`transform: translateY(30px) scaleY(0.5)\` | 30 pixel neeche, sirf aadha ooncha |
| \`transform: matrix(1, 0.2, 0, 1, 20, 0)\` | jhuka aur khiska, matrix mein: 1, 0.2, 0, 1, 20, 0 |` },
    { quiz: [{ q: { en: 'What does `transform: skew(10deg, 4deg)` do?', hi: '`transform: skew(10deg, 4deg)` kya karta hai?' }, options: [{ en: 'First pushed 60 pixels, but along its turned direction of 20 degrees', hi: '60 pixel khiska, par apni 20 degree ghoomi disha mein' }, { en: 'The box is a mirror image', hi: 'Box aaina jaisa ulta' }, { en: 'Leaning and pushed, written as a matrix: 1, 0.2, 0, 1, 20, 0', hi: 'Jhuka aur khiska, matrix mein: 1, 0.2, 0, 1, 20, 0' }, { en: 'The box leans in both directions: 10 and 4 degrees (skew)', hi: 'Box dono disha mein jhuka: 10 aur 4 degree (skew)' }], answer: 3, why: { en: '`transform: skew(10deg, 4deg)`: the box leans in both directions: 10 and 4 degrees (skew).', hi: '`transform: skew(10deg, 4deg)`: box dono disha mein jhuka: 10 aur 4 degree (skew).' } }, { q: { en: 'Which line do you need for this: the box leans to the right like slanted letters (skewX, −12 degrees)?', hi: 'Iske liye kaunsi line: box tirchhe akshar jaisa right jhuka (skewX, −12 degree)?' }, options: ['transform: skewY(6deg)', 'transform: translateX(60px) rotate(20deg)', 'transform: translateY(30px) scaleY(0.5)', 'transform: skewX(-12deg)'], answer: 3, why: { en: '`transform: skewX(-12deg)` is the one. The box leans to the right like slanted letters (skewX, −12 degrees).', hi: '`transform: skewX(-12deg)` sahi hai. Box tirchhe akshar jaisa right jhuka (skewX, −12 degree).' } }] },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the box leans to the right like slanted letters (skewX, −12 degrees). You need `transform`.', hi: '**Neeli tile** (`.tile`): box tirchhe akshar jaisa right jhuka (skewX, −12 degree). Isme `transform` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  transform: skewX(-12deg);\\n}");', solution: `.tile {
  transform: skewX(-12deg);
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the box leans in both directions: 10 and 4 degrees (skew). You need `transform`.', hi: '**Dak ticket** (`.stamp`): box dono disha mein jhuka: 10 aur 4 degree (skew). Isme `transform` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  transform: skew(10deg, 4deg);\\n}");', solution: `.stamp {
  transform: skew(10deg, 4deg);
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the box rises to one side, like a street on a hill (skewY, 6 degrees). You need `transform`.', hi: '**Badge** (`.badge`): box ek taraf chadhta hai, pahaadi sadak jaisa (skewY, 6 degree). Isme `transform` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  transform: skewY(6deg);\\n}");', solution: `.badge {
  transform: skewY(6deg);
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): first pushed 60 pixels, but along its turned direction of 20 degrees. You need `transform`.', hi: '**Daraaz** (`.drawer`): 60 pixel khiska, par apni 20 degree ghoomi disha mein. Isme `transform` lagega.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  transform: rotate(20deg) translateX(60px);\\n}");', solution: `.drawer {
  transform: rotate(20deg) translateX(60px);
}` } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): 60 pixels straight to the right, and turned by 20 degrees there.', hi: '**Postcard** (`.postcard`): seedha 60 pixel right, wahan 20 degree ghooma.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  transform: translateX(60px) rotate(20deg);\\n}");', solution: `.postcard {
  transform: translateX(60px) rotate(20deg);
}`, hint: { en: 'You need `transform`.', hi: 'Isme `transform` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): the box is a mirror image.', hi: '**Tray** (`.tray`): box aaina jaisa ulta.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  transform: scaleX(-1);\\n}");', solution: `.tray {
  transform: scaleX(-1);
}`, hint: { en: 'You need `transform`.', hi: 'Isme `transform` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): 30 pixels lower and only half as high.', hi: '**Khidki** (`.window`): 30 pixel neeche, sirf aadha ooncha.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  transform: translateY(30px) scaleY(0.5);\\n}");', solution: `.window {
  transform: translateY(30px) scaleY(0.5);
}`, hint: { en: 'You need `transform`.', hi: 'Isme `transform` lagega.' } } },
    { exercise: { task: { en: '**The crate** (`.crate`): leaning and pushed, written as a matrix: 1, 0.2, 0, 1, 20, 0.', hi: '**Peti** (`.crate`): jhuka aur khiska, matrix mein: 1, 0.2, 0, 1, 20, 0.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".crate {\\n  transform: matrix(1, 0.2, 0, 1, 20, 0);\\n}");', solution: `.crate {
  transform: matrix(1, 0.2, 0, 1, 20, 0);
}`, hint: { en: 'You need `transform`.', hi: 'Isme `transform` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The poster** (`.poster`): the box rises to one side, like a street on a hill (skewY, 6 degrees).', hi: '**Khaali jagah bharo.** **Poster** (`.poster`): box ek taraf chadhta hai, pahaadi sadak jaisa (skewY, 6 degree).' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  ___: skewY(6deg);
}`, test: 'return sheet(".poster {\\n  transform: skewY(6deg);\\n}");', solution: `.poster {
  transform: skewY(6deg);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The lunch box** (`.lunchbox`): leaning and pushed, written as a matrix: 1, 0.2, 0, 1, 20, 0.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Tiffin** (`.lunchbox`): jhuka aur khiska, matrix mein: 1, 0.2, 0, 1, 20, 0.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: `.lunchbox {
  transform = matrix(1, 0.2, 0, 1, 20, 0);
}`, test: 'return sheet(".lunchbox {\\n  transform: matrix(1, 0.2, 0, 1, 20, 0);\\n}");', solution: `.lunchbox {
  transform: matrix(1, 0.2, 0, 1, 20, 0);
}` } },
    { exercise: { task: { en: `**Two at once.**

- The gift box (\`.gift\`): 60 pixels straight to the right, and turned by 20 degrees there
- The ticket (\`.ticket\`): the box rises to one side, like a street on a hill (skewY, 6 degrees)`, hi: `**Do ek saath.**

- Gift box (\`.gift\`): seedha 60 pixel right, wahan 20 degree ghooma
- Ticket (\`.ticket\`): box ek taraf chadhta hai, pahaadi sadak jaisa (skewY, 6 degree)` }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="gift">Open me</div>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".gift {\\n  transform: translateX(60px) rotate(20deg);\\n}\\n.ticket {\\n  transform: skewY(6deg);\\n}");', solution: `.gift {
  transform: translateX(60px) rotate(20deg);
}
.ticket {
  transform: skewY(6deg);
}` } },
  ],
};
