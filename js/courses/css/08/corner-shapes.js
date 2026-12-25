export default {
  id: 'corner-shapes',
  title: { en: 'Corners of every shape', hi: 'Har shape ke kone' },
  blocks: [
    { en: 'New: a corner can do more than be round. `corner-shape` says **how** the corner runs between its two ends: `round`, `squircle` (like the icons on a phone), `bevel` (cut straight), `scoop` (hollow), `notch` (a square bite), `square`. How big it is still comes from `border-radius`.', hi: 'Naya: kona sirf gol nahi. `corner-shape` batata hai kona apne do siron ke beech **kaise** chale: `round`, `squircle` (phone ke icon jaisa), `bevel` (seedha kata), `scoop` (andar gola), `notch` (chaukor kaat), `square`. Kitna bada, wo ab bhi `border-radius` se.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { border-radius: 30px; corner-shape: squircle; }
.two { border-radius: 24px; corner-shape: bevel; }
.three { border-radius: 24px; corner-shape: scoop; }
.four { border-radius: 20px; corner-shape: notch; }
.five { border-radius: 28px; corner-shape: scoop round; }
.six {
  border-radius: 30px;
  corner-shape: superellipse(3);
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<main class="show">
<section>
  <code>border-radius: 30px; corner-shape: squircle</code>
  <div class="gift one">Open me</div>
</section>
<section>
  <code>border-radius: 24px; corner-shape: bevel</code>
  <div class="gift two">Open me</div>
</section>
<section>
  <code>border-radius: 24px; corner-shape: scoop</code>
  <div class="gift three">Open me</div>
</section>
<section>
  <code>border-radius: 20px; corner-shape: notch</code>
  <div class="gift four">Open me</div>
</section>
<section>
  <code>border-radius: 28px; corner-shape: scoop round</code>
  <div class="gift five">Open me</div>
</section>
<section>
  <code>border-radius: 30px; corner-shape: superellipse(3)</code>
  <div class="gift six">Open me</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`border-radius: 30px; corner-shape: squircle\` | the corners (30 pixels) are soft like the icons of a phone |
| \`border-radius: 24px; corner-shape: bevel\` | the corners (24 pixels) are cut off straight |
| \`border-radius: 24px; corner-shape: scoop\` | the corners (24 pixels) are hollow, like a ticket |
| \`border-radius: 20px; corner-shape: notch\` | square bites of 20 pixels are taken out of the corners |
| \`border-radius: 28px; corner-shape: scoop round\` | hollow and round corners change (28 pixels): top left hollow, top right round |
| \`border-radius: 30px; corner-shape: superellipse(3)\` | the corners (30 pixels) lie between round and square: \`superellipse(3)\` |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`border-radius: 30px; corner-shape: squircle\` | kone (30 pixel) phone ke icon jaise naram |
| \`border-radius: 24px; corner-shape: bevel\` | kone (24 pixel) seedhe kate |
| \`border-radius: 24px; corner-shape: scoop\` | kone (24 pixel) andar ki taraf gol, ticket jaise |
| \`border-radius: 20px; corner-shape: notch\` | konon se 20 pixel ke chaukor tukde kate |
| \`border-radius: 28px; corner-shape: scoop round\` | andar-gol aur gol kone baari-baari (28 pixel): top left andar, top right gol |
| \`border-radius: 30px; corner-shape: superellipse(3)\` | kone (30 pixel) gol aur chaukor ke beech: \`superellipse(3)\` |` },
    { tip: { en: `**New.** These browsers know it:

- \`corner-shape\`: Chrome 139+, Firefox not yet, Safari 27.3+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`corner-shape\`: Chrome 139+, Firefox abhi nahi, Safari 27.3+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `border-radius: 30px; corner-shape: superellipse(3)` do?', hi: '`border-radius: 30px; corner-shape: superellipse(3)` kya karta hai?' }, options: [{ en: 'The corners (24 pixels) are cut off straight', hi: 'Kone (24 pixel) seedhe kate' }, { en: 'Square bites of 20 pixels are taken out of the corners', hi: 'Konon se 20 pixel ke chaukor tukde kate' }, { en: 'The corners (30 pixels) are soft like the icons of a phone', hi: 'Kone (30 pixel) phone ke icon jaise naram' }, { en: 'The corners (30 pixels) lie between round and square: `superellipse(3)`', hi: 'Kone (30 pixel) gol aur chaukor ke beech: `superellipse(3)`' }], answer: 3, why: { en: '`border-radius: 30px; corner-shape: superellipse(3)`: the corners (30 pixels) lie between round and square: `superellipse(3)`.', hi: '`border-radius: 30px; corner-shape: superellipse(3)`: kone (30 pixel) gol aur chaukor ke beech: `superellipse(3)`.' } }, { q: { en: 'Which line do you need for this: the corners (24 pixels) are hollow, like a ticket?', hi: 'Iske liye kaunsi line: kone (24 pixel) andar ki taraf gol, ticket jaise?' }, options: ['border-radius: 28px; corner-shape: scoop round', 'border-radius: 30px; corner-shape: squircle', 'border-radius: 24px; corner-shape: bevel', 'border-radius: 24px; corner-shape: scoop'], answer: 3, why: { en: '`border-radius: 24px; corner-shape: scoop` is the one. The corners (24 pixels) are hollow, like a ticket.', hi: '`border-radius: 24px; corner-shape: scoop` sahi hai. Kone (24 pixel) andar ki taraf gol, ticket jaise.' } }] },
    { exercise: { task: { en: '**The ticket** (`.ticket`): the corners (30 pixels) are soft like the icons of a phone. You need `border-radius`, `corner-shape`.', hi: '**Ticket** (`.ticket`): kone (30 pixel) phone ke icon jaise naram. Isme `border-radius`, `corner-shape` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  border-radius: 30px;\\n  corner-shape: squircle;\\n}");', solution: `.ticket {
  border-radius: 30px;
  corner-shape: squircle;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the corners (24 pixels) are cut off straight. You need `border-radius`, `corner-shape`.', hi: '**Neeli tile** (`.tile`): kone (24 pixel) seedhe kate. Isme `border-radius`, `corner-shape` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  border-radius: 24px;\\n  corner-shape: bevel;\\n}");', solution: `.tile {
  border-radius: 24px;
  corner-shape: bevel;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the corners (24 pixels) are hollow, like a ticket. You need `border-radius`, `corner-shape`.', hi: '**Dak ticket** (`.stamp`): kone (24 pixel) andar ki taraf gol, ticket jaise. Isme `border-radius`, `corner-shape` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  border-radius: 24px;\\n  corner-shape: scoop;\\n}");', solution: `.stamp {
  border-radius: 24px;
  corner-shape: scoop;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): square bites of 20 pixels are taken out of the corners.', hi: '**Badge** (`.badge`): konon se 20 pixel ke chaukor tukde kate.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  border-radius: 20px;\\n  corner-shape: notch;\\n}");', solution: `.badge {
  border-radius: 20px;
  corner-shape: notch;
}`, hint: { en: 'You need `border-radius`, `corner-shape`.', hi: 'Isme `border-radius`, `corner-shape` lagega.' } } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): hollow and round corners change (28 pixels): top left hollow, top right round.', hi: '**Daraaz** (`.drawer`): andar-gol aur gol kone baari-baari (28 pixel): top left andar, top right gol.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  border-radius: 28px;\\n  corner-shape: scoop round;\\n}");', solution: `.drawer {
  border-radius: 28px;
  corner-shape: scoop round;
}`, hint: { en: 'You need `border-radius`, `corner-shape`.', hi: 'Isme `border-radius`, `corner-shape` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): the corners (30 pixels) lie between round and square: `superellipse(3)`.', hi: '**Postcard** (`.postcard`): kone (30 pixel) gol aur chaukor ke beech: `superellipse(3)`.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  border-radius: 30px;\\n  corner-shape: superellipse(3);\\n}");', solution: `.postcard {
  border-radius: 30px;
  corner-shape: superellipse(3);
}`, hint: { en: 'You need `border-radius`, `corner-shape`.', hi: 'Isme `border-radius`, `corner-shape` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The tray** (`.tray`): the corners (24 pixels) are hollow, like a ticket.', hi: '**Khaali jagah bharo.** **Tray** (`.tray`): kone (24 pixel) andar ki taraf gol, ticket jaise.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: `.tray {
  border-radius: 24px;
  ___: scoop;
}`, test: 'return sheet(".tray {\\n  border-radius: 24px;\\n  corner-shape: scoop;\\n}");', solution: `.tray {
  border-radius: 24px;
  corner-shape: scoop;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The window** (`.window`): hollow and round corners change (28 pixels): top left hollow, top right round.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Khidki** (`.window`): andar-gol aur gol kone baari-baari (28 pixel): top left andar, top right gol.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `.window {
  border-radius: 28px;
  corner-shape: scoop round;`, test: 'return sheet(".window {\\n  border-radius: 28px;\\n  corner-shape: scoop round;\\n}");', solution: `.window {
  border-radius: 28px;
  corner-shape: scoop round;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The crate (\`.crate\`): the corners (30 pixels) are soft like the icons of a phone
- The poster (\`.poster\`): the corners (24 pixels) are cut off straight`, hi: `**Do ek saath.**

- Peti (\`.crate\`): kone (30 pixel) phone ke icon jaise naram
- Poster (\`.poster\`): kone (24 pixel) seedhe kate` }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="crate">Forty mangoes</div>
<div class="poster">Swap your old books</div>`, starter: '', test: 'return sheet(".crate {\\n  border-radius: 30px;\\n  corner-shape: squircle;\\n}\\n.poster {\\n  border-radius: 24px;\\n  corner-shape: bevel;\\n}");', solution: `.crate {
  border-radius: 30px;
  corner-shape: squircle;
}
.poster {
  border-radius: 24px;
  corner-shape: bevel;
}` } },
    { en: 'Each corner and each side has its own property: `corner-top-left-shape`, `corner-top-right-shape`, `corner-bottom-left-shape`, `corner-bottom-right-shape`; for two at once `corner-top-shape`, `corner-right-shape`, `corner-bottom-shape`, `corner-left-shape`; and the versions that follow the reading direction.', hi: 'Har kone aur side ki apni property: `corner-top-left-shape`, `corner-top-right-shape`, `corner-bottom-left-shape`, `corner-bottom-right-shape`; do ek saath `corner-top-shape`, `corner-right-shape`, `corner-bottom-shape`, `corner-left-shape`; aur padhne ki disha wale version.' },
    { en: `| You write | What happens |
|---|---|
| \`border-radius: 24px; corner-top-left-shape: bevel\` | round corners of 24 pixels, only top left is cut straight |
| \`border-radius: 24px; corner-top-right-shape: notch\` | round corners of 24 pixels, only top right has a square bite |
| \`border-radius: 24px; corner-bottom-left-shape: scoop\` | round corners of 24 pixels, only bottom left is hollow |
| \`border-radius: 24px; corner-bottom-right-shape: squircle\` | round corners of 24 pixels, bottom right as a squircle |
| \`border-radius: 22px; corner-top-shape: scoop\` | the two upper corners are hollow (22 pixels) |
| \`border-radius: 22px; corner-bottom-shape: bevel\` | the two lower corners are cut straight (22 pixels) |
| \`border-radius: 22px; corner-left-shape: notch\` | the two left corners have square bites (22 pixels) |
| \`border-radius: 22px; corner-right-shape: scoop\` | the two right corners are hollow (22 pixels) |
| \`border-radius: 20px; corner-inline-end-shape: bevel\` | the two corners at the end of the line are cut (20 pixels) |
| \`border-radius: 20px; corner-block-start-shape: notch\` | the two corners at the start of the page direction have bites (20 pixels) |
| \`border-radius: 20px; corner-start-start-shape: scoop\` | the very first corner in reading direction is hollow (20 pixels) |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`border-radius: 24px; corner-top-left-shape: bevel\` | 24 pixel gol kone, sirf top left seedha kata |
| \`border-radius: 24px; corner-top-right-shape: notch\` | 24 pixel gol kone, sirf top right chaukor kata |
| \`border-radius: 24px; corner-bottom-left-shape: scoop\` | 24 pixel gol kone, sirf bottom left andar gol |
| \`border-radius: 24px; corner-bottom-right-shape: squircle\` | 24 pixel gol kone, bottom right squircle |
| \`border-radius: 22px; corner-top-shape: scoop\` | upar ke do kone andar gol (22 pixel) |
| \`border-radius: 22px; corner-bottom-shape: bevel\` | neeche ke do kone seedhe kate (22 pixel) |
| \`border-radius: 22px; corner-left-shape: notch\` | left ke do kone chaukor kate (22 pixel) |
| \`border-radius: 22px; corner-right-shape: scoop\` | right ke do kone andar gol (22 pixel) |
| \`border-radius: 20px; corner-inline-end-shape: bevel\` | line ke ant ke do kone kate (20 pixel) |
| \`border-radius: 20px; corner-block-start-shape: notch\` | page ki disha ke shuru ke do kone kaate (20 pixel) |
| \`border-radius: 20px; corner-start-start-shape: scoop\` | padhne ki disha ka sabse pehla kona andar gol (20 pixel) |` },
    { tip: { en: `**New.** These browsers know it:

- \`corner-top-left-shape\`, \`corner-top-right-shape\`, \`corner-bottom-left-shape\`, \`corner-bottom-right-shape\`, \`corner-top-shape\`, \`corner-bottom-shape\` …: Chrome 139+, Firefox not yet, Safari 27.3+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`corner-top-left-shape\`, \`corner-top-right-shape\`, \`corner-bottom-left-shape\`, \`corner-bottom-right-shape\`, \`corner-top-shape\`, \`corner-bottom-shape\` …: Chrome 139+, Firefox abhi nahi, Safari 27.3+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { exercise: { task: { en: '**The lunch box** (`.lunchbox`): round corners of 24 pixels, only top left is cut straight. You need `border-radius`, `corner-top-left-shape`.', hi: '**Tiffin** (`.lunchbox`): 24 pixel gol kone, sirf top left seedha kata. Isme `border-radius`, `corner-top-left-shape` lagega.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  border-radius: 24px;\\n  corner-top-left-shape: bevel;\\n}");', solution: `.lunchbox {
  border-radius: 24px;
  corner-top-left-shape: bevel;
}` } },
    { exercise: { task: { en: '**The gift box** (`.gift`): round corners of 24 pixels, only top right has a square bite. You need `border-radius`, `corner-top-right-shape`.', hi: '**Gift box** (`.gift`): 24 pixel gol kone, sirf top right chaukor kata. Isme `border-radius`, `corner-top-right-shape` lagega.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".gift {\\n  border-radius: 24px;\\n  corner-top-right-shape: notch;\\n}");', solution: `.gift {
  border-radius: 24px;
  corner-top-right-shape: notch;
}` } },
    { exercise: { task: { en: '**The ticket** (`.ticket`): round corners of 24 pixels, only bottom left is hollow. You need `border-radius`, `corner-bottom-left-shape`.', hi: '**Ticket** (`.ticket`): 24 pixel gol kone, sirf bottom left andar gol. Isme `border-radius`, `corner-bottom-left-shape` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  border-radius: 24px;\\n  corner-bottom-left-shape: scoop;\\n}");', solution: `.ticket {
  border-radius: 24px;
  corner-bottom-left-shape: scoop;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): round corners of 24 pixels, bottom right as a squircle. You need `border-radius`, `corner-bottom-right-shape`.', hi: '**Neeli tile** (`.tile`): 24 pixel gol kone, bottom right squircle. Isme `border-radius`, `corner-bottom-right-shape` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  border-radius: 24px;\\n  corner-bottom-right-shape: squircle;\\n}");', solution: `.tile {
  border-radius: 24px;
  corner-bottom-right-shape: squircle;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the two upper corners are hollow (22 pixels). You need `border-radius`, `corner-top-shape`.', hi: '**Dak ticket** (`.stamp`): upar ke do kone andar gol (22 pixel). Isme `border-radius`, `corner-top-shape` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  border-radius: 22px;\\n  corner-top-shape: scoop;\\n}");', solution: `.stamp {
  border-radius: 22px;
  corner-top-shape: scoop;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the two lower corners are cut straight (22 pixels). You need `border-radius`, `corner-bottom-shape`.', hi: '**Badge** (`.badge`): neeche ke do kone seedhe kate (22 pixel). Isme `border-radius`, `corner-bottom-shape` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  border-radius: 22px;\\n  corner-bottom-shape: bevel;\\n}");', solution: `.badge {
  border-radius: 22px;
  corner-bottom-shape: bevel;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the two left corners have square bites (22 pixels).', hi: '**Daraaz** (`.drawer`): left ke do kone chaukor kate (22 pixel).' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  border-radius: 22px;\\n  corner-left-shape: notch;\\n}");', solution: `.drawer {
  border-radius: 22px;
  corner-left-shape: notch;
}`, hint: { en: 'You need `border-radius`, `corner-left-shape`.', hi: 'Isme `border-radius`, `corner-left-shape` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): the two right corners are hollow (22 pixels).', hi: '**Postcard** (`.postcard`): right ke do kone andar gol (22 pixel).' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  border-radius: 22px;\\n  corner-right-shape: scoop;\\n}");', solution: `.postcard {
  border-radius: 22px;
  corner-right-shape: scoop;
}`, hint: { en: 'You need `border-radius`, `corner-right-shape`.', hi: 'Isme `border-radius`, `corner-right-shape` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): the two corners at the end of the line are cut (20 pixels).', hi: '**Tray** (`.tray`): line ke ant ke do kone kate (20 pixel).' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  border-radius: 20px;\\n  corner-inline-end-shape: bevel;\\n}");', solution: `.tray {
  border-radius: 20px;
  corner-inline-end-shape: bevel;
}`, hint: { en: 'You need `border-radius`, `corner-inline-end-shape`.', hi: 'Isme `border-radius`, `corner-inline-end-shape` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): the two corners at the start of the page direction have bites (20 pixels).', hi: '**Khidki** (`.window`): page ki disha ke shuru ke do kone kaate (20 pixel).' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  border-radius: 20px;\\n  corner-block-start-shape: notch;\\n}");', solution: `.window {
  border-radius: 20px;
  corner-block-start-shape: notch;
}`, hint: { en: 'You need `border-radius`, `corner-block-start-shape`.', hi: 'Isme `border-radius`, `corner-block-start-shape` lagega.' } } },
    { exercise: { task: { en: '**The crate** (`.crate`): the very first corner in reading direction is hollow (20 pixels).', hi: '**Peti** (`.crate`): padhne ki disha ka sabse pehla kona andar gol (20 pixel).' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".crate {\\n  border-radius: 20px;\\n  corner-start-start-shape: scoop;\\n}");', solution: `.crate {
  border-radius: 20px;
  corner-start-start-shape: scoop;
}`, hint: { en: 'You need `border-radius`, `corner-start-start-shape`.', hi: 'Isme `border-radius`, `corner-start-start-shape` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The poster** (`.poster`): the two right corners are hollow (22 pixels).', hi: '**Khaali jagah bharo.** **Poster** (`.poster`): right ke do kone andar gol (22 pixel).' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  border-radius: 22px;
  ___: scoop;
}`, test: 'return sheet(".poster {\\n  border-radius: 22px;\\n  corner-right-shape: scoop;\\n}");', solution: `.poster {
  border-radius: 22px;
  corner-right-shape: scoop;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The lunch box** (`.lunchbox`): round corners of 24 pixels, only top right has a square bite.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Tiffin** (`.lunchbox`): 24 pixel gol kone, sirf top right chaukor kata.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: `.lunchbox {
  border-radius: 24px;
  corner-top-right-shape: notch;`, test: 'return sheet(".lunchbox {\\n  border-radius: 24px;\\n  corner-top-right-shape: notch;\\n}");', solution: `.lunchbox {
  border-radius: 24px;
  corner-top-right-shape: notch;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The gift box (\`.gift\`): the two upper corners are hollow (22 pixels)
- The ticket (\`.ticket\`): the very first corner in reading direction is hollow (20 pixels)`, hi: `**Do ek saath.**

- Gift box (\`.gift\`): upar ke do kone andar gol (22 pixel)
- Ticket (\`.ticket\`): padhne ki disha ka sabse pehla kona andar gol (20 pixel)` }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="gift">Open me</div>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".gift {\\n  border-radius: 22px;\\n  corner-top-shape: scoop;\\n}\\n.ticket {\\n  border-radius: 20px;\\n  corner-start-start-shape: scoop;\\n}");', solution: `.gift {
  border-radius: 22px;
  corner-top-shape: scoop;
}
.ticket {
  border-radius: 20px;
  corner-start-start-shape: scoop;
}` } },
    { en: 'And the newest one: `border-shape` lets the edge follow any shape at all, for example `border-shape: circle(50%)`.', hi: 'Aur sabse nayi: `border-shape` se kinara kisi bhi shape par chale, jaise `border-shape: circle(50%)`.' },
    { exercise: { task: { en: '`.badge` gets `border: 4px solid crimson` and `border-shape: inset(0 round 40px)`.', hi: '`.badge` ko `border: 4px solid crimson` aur `border-shape: inset(0 round 40px)`.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  border: 4px solid crimson;\\n  border-shape: inset(0 round 40px);\\n}");', solution: `.badge {
  border: 4px solid crimson;
  border-shape: inset(0 round 40px);
}` } },
  ],
};
