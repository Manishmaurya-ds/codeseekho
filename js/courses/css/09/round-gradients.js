export default {
  id: 'round-gradients',
  title: { en: 'Gradients in circles', hi: 'Gole wale gradient' },
  blocks: [
    { en: '`radial-gradient` runs from a point outwards, like a lamp. `conic-gradient` runs around a point, like a clock hand. With hard borders between the colours a conic gradient becomes a **pie chart**.', hi: '`radial-gradient` ek point se bahar, lamp jaisa. `conic-gradient` point ke charon taraf, ghadi ki sui jaisa. Rangon ke beech sakht had ho to conic gradient **pie chart** ban jaata hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { background: radial-gradient(gold, tomato); }
.two {
  background: radial-gradient(circle, white, teal);
}
.three {
  background: radial-gradient(circle at top left, yellow, crimson);
}
.four {
  background: radial-gradient(circle closest-side, orange 40%, navy 42%);
}
.five {
  background: conic-gradient(red, yellow, lime, aqua, blue, magenta, red);
}
.six {
  background: conic-gradient(crimson 0 25%, gold 0 60%, teal 0);
}
.seven {
  background: conic-gradient(from 45deg at 30% 50%, navy, skyblue, navy);
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<main class="show">
<section>
  <code>background: radial-gradient(gold, tomato)</code>
  <div class="stamp one">₹5, India</div>
</section>
<section>
  <code>background: radial-gradient(circle, white, teal)</code>
  <div class="stamp two">₹5, India</div>
</section>
<section>
  <code>background: radial-gradient(circle at top left, yellow, crimson)</code>
  <div class="stamp three">₹5, India</div>
</section>
<section>
  <code>background: radial-gradient(circle closest-side, orange 40%, navy 42%)</code>
  <div class="stamp four">₹5, India</div>
</section>
<section>
  <code>background: conic-gradient(red, yellow, lime, aqua, blue, magenta, red)</code>
  <div class="stamp five">₹5, India</div>
</section>
<section>
  <code>background: conic-gradient(crimson 0 25%, gold 0 60%, teal 0)</code>
  <div class="stamp six">₹5, India</div>
</section>
<section>
  <code>background: conic-gradient(from 45deg at 30% 50%, navy, skyblue, navy)</code>
  <div class="stamp seven">₹5, India</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`background: radial-gradient(gold, tomato)\` | from \`gold\` in the middle to \`tomato\` at the edge |
| \`background: radial-gradient(circle, white, teal)\` | a real circle: \`white\` in the middle, \`teal\` outside |
| \`background: radial-gradient(circle at top left, yellow, crimson)\` | a circle of light from the corner top left: \`yellow\` to \`crimson\` |
| \`background: radial-gradient(circle closest-side, orange 40%, navy 42%)\` | a hard sun: \`orange\` until 40%, \`navy\` from 42%, as big as the closest side |
| \`background: conic-gradient(red, yellow, lime, aqua, blue, magenta, red)\` | the whole colour wheel around the middle: \`red\`, \`yellow\`, \`lime\`, \`aqua\`, \`blue\`, \`magenta\`, \`red\` |
| \`background: conic-gradient(crimson 0 25%, gold 0 60%, teal 0)\` | a pie with three parts: \`crimson\` a quarter, \`gold\` until 60%, \`teal\` the rest |
| \`background: conic-gradient(from 45deg at 30% 50%, navy, skyblue, navy)\` | around a point at 30% 50%, starting at 45 degrees: \`navy\`, \`skyblue\`, \`navy\` |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`background: radial-gradient(gold, tomato)\` | beech \`gold\` se kinare \`tomato\` |
| \`background: radial-gradient(circle, white, teal)\` | asli gola: beech \`white\`, bahar \`teal\` |
| \`background: radial-gradient(circle at top left, yellow, crimson)\` | top left kone se roshni ka gola: \`yellow\` se \`crimson\` |
| \`background: radial-gradient(circle closest-side, orange 40%, navy 42%)\` | sakht sooraj: 40% tak \`orange\`, 42% se \`navy\`, sabse paas ki side jitna |
| \`background: conic-gradient(red, yellow, lime, aqua, blue, magenta, red)\` | beech ke charon taraf poora rang-pahiya: \`red\`, \`yellow\`, \`lime\`, \`aqua\`, \`blue\`, \`magenta\`, \`red\` |
| \`background: conic-gradient(crimson 0 25%, gold 0 60%, teal 0)\` | teen hisson ki pie: \`crimson\` chauthai, \`gold\` 60% tak, \`teal\` baaki |
| \`background: conic-gradient(from 45deg at 30% 50%, navy, skyblue, navy)\` | 30% 50% wale point ke charon taraf, 45 degree se shuru: \`navy\`, \`skyblue\`, \`navy\` |` },
    { quiz: [{ q: { en: 'What does `background: radial-gradient(circle closest-side, orange 40%, navy 42%)` do?', hi: '`background: radial-gradient(circle closest-side, orange 40%, navy 42%)` kya karta hai?' }, options: [{ en: 'The whole colour wheel around the middle: `red`, `yellow`, `lime`, `aqua`, `blue`, `magenta`, `red`', hi: 'Beech ke charon taraf poora rang-pahiya: `red`, `yellow`, `lime`, `aqua`, `blue`, `magenta`, `red`' }, { en: 'A pie with three parts: `crimson` a quarter, `gold` until 60%, `teal` the rest', hi: 'Teen hisson ki pie: `crimson` chauthai, `gold` 60% tak, `teal` baaki' }, { en: 'Around a point at 30% 50%, starting at 45 degrees: `navy`, `skyblue`, `navy`', hi: '30% 50% wale point ke charon taraf, 45 degree se shuru: `navy`, `skyblue`, `navy`' }, { en: 'A hard sun: `orange` until 40%, `navy` from 42%, as big as the closest side', hi: 'Sakht sooraj: 40% tak `orange`, 42% se `navy`, sabse paas ki side jitna' }], answer: 3, why: { en: '`background: radial-gradient(circle closest-side, orange 40%, navy 42%)`: a hard sun: `orange` until 40%, `navy` from 42%, as big as the closest side.', hi: '`background: radial-gradient(circle closest-side, orange 40%, navy 42%)`: sakht sooraj: 40% tak `orange`, 42% se `navy`, sabse paas ki side jitna.' } }, { q: { en: 'Which line do you need for this: around a point at 30% 50%, starting at 45 degrees: `navy`, `skyblue`, `navy`?', hi: 'Iske liye kaunsi line: 30% 50% wale point ke charon taraf, 45 degree se shuru: `navy`, `skyblue`, `navy`?' }, options: ['background: radial-gradient(gold, tomato)', 'background: radial-gradient(circle, white, teal)', 'background: radial-gradient(circle at top left, yellow, crimson)', 'background: conic-gradient(from 45deg at 30% 50%, navy, skyblue, navy)'], answer: 3, why: { en: '`background: conic-gradient(from 45deg at 30% 50%, navy, skyblue, navy)` is the one. Around a point at 30% 50%, starting at 45 degrees: `navy`, `skyblue`, `navy`.', hi: '`background: conic-gradient(from 45deg at 30% 50%, navy, skyblue, navy)` sahi hai. 30% 50% wale point ke charon taraf, 45 degree se shuru: `navy`, `skyblue`, `navy`.' } }] },
    { exercise: { task: { en: '**The badge** (`.badge`): from `gold` in the middle to `tomato` at the edge. You need `background`.', hi: '**Badge** (`.badge`): beech `gold` se kinare `tomato`. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  background: radial-gradient(gold, tomato);\\n}");', solution: `.badge {
  background: radial-gradient(gold, tomato);
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): a real circle: `white` in the middle, `teal` outside. You need `background`.', hi: '**Daraaz** (`.drawer`): asli gola: beech `white`, bahar `teal`. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  background: radial-gradient(circle, white, teal);\\n}");', solution: `.drawer {
  background: radial-gradient(circle, white, teal);
}` } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): a circle of light from the corner top left: `yellow` to `crimson`. You need `background`.', hi: '**Postcard** (`.postcard`): top left kone se roshni ka gola: `yellow` se `crimson`. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  background: radial-gradient(circle at top left, yellow, crimson);\\n}");', solution: `.postcard {
  background: radial-gradient(circle at top left, yellow, crimson);
}` } },
    { exercise: { task: { en: '**The tray** (`.tray`): a hard sun: `orange` until 40%, `navy` from 42%, as big as the closest side. You need `background`.', hi: '**Tray** (`.tray`): sakht sooraj: 40% tak `orange`, 42% se `navy`, sabse paas ki side jitna. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  background: radial-gradient(circle closest-side, orange 40%, navy 42%);\\n}");', solution: `.tray {
  background: radial-gradient(circle closest-side, orange 40%, navy 42%);
}` } },
    { exercise: { task: { en: '**The window** (`.window`): the whole colour wheel around the middle: `red`, `yellow`, `lime`, `aqua`, `blue`, `magenta`, `red`.', hi: '**Khidki** (`.window`): beech ke charon taraf poora rang-pahiya: `red`, `yellow`, `lime`, `aqua`, `blue`, `magenta`, `red`.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  background: conic-gradient(red, yellow, lime, aqua, blue, magenta, red);\\n}");', solution: `.window {
  background: conic-gradient(red, yellow, lime, aqua, blue, magenta, red);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The crate** (`.crate`): a pie with three parts: `crimson` a quarter, `gold` until 60%, `teal` the rest.', hi: '**Peti** (`.crate`): teen hisson ki pie: `crimson` chauthai, `gold` 60% tak, `teal` baaki.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".crate {\\n  background: conic-gradient(crimson 0 25%, gold 0 60%, teal 0);\\n}");', solution: `.crate {
  background: conic-gradient(crimson 0 25%, gold 0 60%, teal 0);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The poster** (`.poster`): around a point at 30% 50%, starting at 45 degrees: `navy`, `skyblue`, `navy`.', hi: '**Poster** (`.poster`): 30% 50% wale point ke charon taraf, 45 degree se shuru: `navy`, `skyblue`, `navy`.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: '', test: 'return sheet(".poster {\\n  background: conic-gradient(from 45deg at 30% 50%, navy, skyblue, navy);\\n}");', solution: `.poster {
  background: conic-gradient(from 45deg at 30% 50%, navy, skyblue, navy);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The lunch box** (`.lunchbox`): a circle of light from the corner top left: `yellow` to `crimson`.', hi: '**Khaali jagah bharo.** **Tiffin** (`.lunchbox`): top left kone se roshni ka gola: `yellow` se `crimson`.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: `.lunchbox {
  background: ___;
}`, test: 'return sheet(".lunchbox {\\n  background: radial-gradient(circle at top left, yellow, crimson);\\n}");', solution: `.lunchbox {
  background: radial-gradient(circle at top left, yellow, crimson);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The gift box** (`.gift`): from `gold` in the middle to `tomato` at the edge.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Gift box** (`.gift`): beech `gold` se kinare `tomato`.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="gift">Open me</div>`, starter: `.gift {
  background: "radial-gradient(gold, tomato)";
}`, test: 'return sheet(".gift {\\n  background: radial-gradient(gold, tomato);\\n}");', solution: `.gift {
  background: radial-gradient(gold, tomato);
}` } },
    { exercise: { task: { en: `**Two at once.**

- The ticket (\`.ticket\`): from \`gold\` in the middle to \`tomato\` at the edge
- The blue tile (\`.tile\`): a hard sun: \`orange\` until 40%, \`navy\` from 42%, as big as the closest side`, hi: `**Do ek saath.**

- Ticket (\`.ticket\`): beech \`gold\` se kinare \`tomato\`
- Neeli tile (\`.tile\`): sakht sooraj: 40% tak \`orange\`, 42% se \`navy\`, sabse paas ki side jitna` }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".ticket {\\n  background: radial-gradient(gold, tomato);\\n}\\n.tile {\\n  background: radial-gradient(circle closest-side, orange 40%, navy 42%);\\n}");', solution: `.ticket {
  background: radial-gradient(gold, tomato);
}
.tile {
  background: radial-gradient(circle closest-side, orange 40%, navy 42%);
}` } },
    { exercise: { task: { en: 'A pie: tea 50% `#c4541a`, coffee until 80% `#4a2508`, water the rest `#4aa3c7`. The box is round.', hi: 'Pie: chai 50% `#c4541a`, coffee 80% tak `#4a2508`, paani baaki `#4aa3c7`. Box gol ho.' }, html: `<style data-cs>
@layer base {
  .pie { width: 200px; height: 200px; }
}
</style>
<div class="pie" role="img" aria-label="Tea 50, coffee 30, water 20"></div>`, starter: '', test: 'return sheet(".pie {\\n  background: conic-gradient(#c4541a 0 50%, #4a2508 0 80%, #4aa3c7 0);\\n  border-radius: 50%;\\n}");', solution: `.pie {
  background: conic-gradient(#c4541a 0 50%, #4a2508 0 80%, #4aa3c7 0);
  border-radius: 50%;
}` } },
    { exercise: { task: { en: 'The same pie as a ring: a hole in the middle is a radial gradient on top, `white` until 55%, then `transparent` from 56%.', hi: 'Wahi pie ring mein: beech ka chhed upar ka radial gradient, 55% tak `white`, 56% se `transparent`.' }, html: `<style data-cs>
@layer base {
  .pie { width: 200px; height: 200px; }
}
</style>
<div class="pie" role="img" aria-label="Tea 50, coffee 30, water 20"></div>`, starter: '', test: 'return sheet(".pie {\\n  background: radial-gradient(white 55%, transparent 56%), conic-gradient(#c4541a 0 50%, #4a2508 0 80%, #4aa3c7 0);\\n  border-radius: 50%;\\n}");', solution: `.pie {
  background: radial-gradient(white 55%, transparent 56%), conic-gradient(#c4541a 0 50%, #4a2508 0 80%, #4aa3c7 0);
  border-radius: 50%;
}` } },
  ],
};
