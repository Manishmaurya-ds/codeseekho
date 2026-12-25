export default {
  id: 'mouse-pointer',
  title: { en: 'The mouse pointer and what it may do', hi: 'Mouse pointer aur wo kya kar sakta hai' },
  blocks: [
    { en: '`cursor` changes the pointer. Use it honestly: the hand (`pointer`) only where something can be clicked.', hi: '`cursor` pointer badalta hai. Imaandari se: haath (`pointer`) sirf wahan jahan click ho sakta hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { cursor: pointer; }
.two { cursor: grab; }
.three { cursor: not-allowed; }
.four { cursor: wait; }
.five { cursor: help; }
.six { cursor: zoom-in; }
.seven { cursor: ew-resize; }
.eight { cursor: text; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
}
</style>
<main class="show">
<section>
  <code>cursor: pointer</code>
  <div class="poster one">Swap your old books</div>
</section>
<section>
  <code>cursor: grab</code>
  <div class="poster two">Swap your old books</div>
</section>
<section>
  <code>cursor: not-allowed</code>
  <div class="poster three">Swap your old books</div>
</section>
<section>
  <code>cursor: wait</code>
  <div class="poster four">Swap your old books</div>
</section>
<section>
  <code>cursor: help</code>
  <div class="poster five">Swap your old books</div>
</section>
<section>
  <code>cursor: zoom-in</code>
  <div class="poster six">Swap your old books</div>
</section>
<section>
  <code>cursor: ew-resize</code>
  <div class="poster seven">Swap your old books</div>
</section>
<section>
  <code>cursor: text</code>
  <div class="poster eight">Swap your old books</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`cursor: pointer\` | the hand appears, as over a link |
| \`cursor: grab\` | an open hand: this can be pulled |
| \`cursor: not-allowed\` | the sign for forbidden |
| \`cursor: wait\` | the sign for waiting |
| \`cursor: help\` | an arrow with a question mark |
| \`cursor: zoom-in\` | a lens with a plus |
| \`cursor: ew-resize\` | a double arrow from left to right |
| \`cursor: text\` | the line for texts |
| \`cursor: url(pics/ball.gif) 8 8, crosshair\` | an own picture (\`pics/ball.gif\`, point at 8 8), otherwise a cross |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`cursor: pointer\` | haath dikhe, link jaisa |
| \`cursor: grab\` | khula haath: ise kheench sakte ho |
| \`cursor: not-allowed\` | mana wala nishaan |
| \`cursor: wait\` | intezaar ka nishaan |
| \`cursor: help\` | sawaal ke nishaan wala teer |
| \`cursor: zoom-in\` | plus wala lens |
| \`cursor: ew-resize\` | left-right double teer |
| \`cursor: text\` | text wali line |
| \`cursor: url(pics/ball.gif) 8 8, crosshair\` | apni picture (\`pics/ball.gif\`, point 8 8), warna cross |` },
    { quiz: [{ q: { en: 'What does `cursor: pointer` do?', hi: '`cursor: pointer` kya karta hai?' }, options: [{ en: 'An arrow with a question mark', hi: 'Sawaal ke nishaan wala teer' }, { en: 'A double arrow from left to right', hi: 'Left-right double teer' }, { en: 'The hand appears, as over a link', hi: 'Haath dikhe, link jaisa' }, { en: 'The sign for forbidden', hi: 'Mana wala nishaan' }], answer: 2, why: { en: '`cursor: pointer`: the hand appears, as over a link.', hi: '`cursor: pointer`: haath dikhe, link jaisa.' } }, { q: { en: 'Which line do you need for this: an arrow with a question mark?', hi: 'Iske liye kaunsi line: sawaal ke nishaan wala teer?' }, options: ['cursor: url(pics/ball.gif) 8 8, crosshair', 'cursor: grab', 'cursor: help', 'cursor: ew-resize'], answer: 2, why: { en: '`cursor: help` is the one. An arrow with a question mark.', hi: '`cursor: help` sahi hai. Sawaal ke nishaan wala teer.' } }] },
    { exercise: { task: { en: '**The lunch box** (`.lunchbox`): the hand appears, as over a link. You need `cursor`.', hi: '**Tiffin** (`.lunchbox`): haath dikhe, link jaisa. Isme `cursor` lagega.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  cursor: pointer;\\n}");', solution: `.lunchbox {
  cursor: pointer;
}` } },
    { exercise: { task: { en: '**The gift box** (`.gift`): an open hand: this can be pulled. You need `cursor`.', hi: '**Gift box** (`.gift`): khula haath: ise kheench sakte ho. Isme `cursor` lagega.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".gift {\\n  cursor: grab;\\n}");', solution: `.gift {
  cursor: grab;
}` } },
    { exercise: { task: { en: '**The ticket** (`.ticket`): the sign for forbidden. You need `cursor`.', hi: '**Ticket** (`.ticket`): mana wala nishaan. Isme `cursor` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  cursor: not-allowed;\\n}");', solution: `.ticket {
  cursor: not-allowed;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the sign for waiting. You need `cursor`.', hi: '**Neeli tile** (`.tile`): intezaar ka nishaan. Isme `cursor` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  cursor: wait;\\n}");', solution: `.tile {
  cursor: wait;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): an arrow with a question mark. You need `cursor`.', hi: '**Dak ticket** (`.stamp`): sawaal ke nishaan wala teer. Isme `cursor` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  cursor: help;\\n}");', solution: `.stamp {
  cursor: help;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): a lens with a plus.', hi: '**Badge** (`.badge`): plus wala lens.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  cursor: zoom-in;\\n}");', solution: `.badge {
  cursor: zoom-in;
}`, hint: { en: 'You need `cursor`.', hi: 'Isme `cursor` lagega.' } } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): a double arrow from left to right.', hi: '**Daraaz** (`.drawer`): left-right double teer.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  cursor: ew-resize;\\n}");', solution: `.drawer {
  cursor: ew-resize;
}`, hint: { en: 'You need `cursor`.', hi: 'Isme `cursor` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): the line for texts.', hi: '**Postcard** (`.postcard`): text wali line.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  cursor: text;\\n}");', solution: `.postcard {
  cursor: text;
}`, hint: { en: 'You need `cursor`.', hi: 'Isme `cursor` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): an own picture (`pics/ball.gif`, point at 8 8), otherwise a cross.', hi: '**Tray** (`.tray`): apni picture (`pics/ball.gif`, point 8 8), warna cross.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  cursor: url(pics/ball.gif) 8 8, crosshair;\\n}");', solution: `.tray {
  cursor: url(pics/ball.gif) 8 8, crosshair;
}`, hint: { en: 'You need `cursor`.', hi: 'Isme `cursor` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The window** (`.window`): the sign for forbidden.', hi: '**Khaali jagah bharo.** **Khidki** (`.window`): mana wala nishaan.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `.window {
  ___: not-allowed;
}`, test: 'return sheet(".window {\\n  cursor: not-allowed;\\n}");', solution: `.window {
  cursor: not-allowed;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The crate** (`.crate`): a lens with a plus.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Peti** (`.crate`): plus wala lens.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `.crate {
  cursor = zoom-in;
}`, test: 'return sheet(".crate {\\n  cursor: zoom-in;\\n}");', solution: `.crate {
  cursor: zoom-in;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The poster (\`.poster\`): a lens with a plus
- The lunch box (\`.lunchbox\`): the line for texts`, hi: `**Do ek saath.**

- Poster (\`.poster\`): plus wala lens
- Tiffin (\`.lunchbox\`): text wali line` }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="poster">Swap your old books</div>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".poster {\\n  cursor: zoom-in;\\n}\\n.lunchbox {\\n  cursor: text;\\n}");', solution: `.poster {
  cursor: zoom-in;
}
.lunchbox {
  cursor: text;
}` } },
    { exercise: { task: { en: '`.cover` lies over the photo, but clicks should go through to the photo: `pointer-events: none`.', hi: '`.cover` photo ke upar hai, par click photo tak jaaye: `pointer-events: none`.' }, html: `<style data-cs>
@layer base {
  .photo { position: relative; width: 240px; } .cover { position: absolute; inset: 0; display: grid; place-items: center; font: 800 40px system-ui; color: #fff8; } .draw { background: #eef4ff; }
}
</style>
<div class="photo"><img src="photos/sea.jpg" alt="Sea" width="240"><div class="cover">Sample</div></div><p class="code">MONSOON15</p><p class="menu">Copy me not</p><canvas class="draw" width="200" height="60"></canvas>`, starter: '', test: 'return sheet(".cover {\\n  pointer-events: none;\\n}");', solution: `.cover {
  pointer-events: none;
}` } },
    { exercise: { task: { en: 'One click marks the whole code (`user-select: all` for `.code`), the words of `.menu` cannot be marked at all (`none`).', hi: 'Ek click poora code select kare (`.code` par `user-select: all`), `.menu` ke shabd select na hon (`none`).' }, html: `<style data-cs>
@layer base {
  .photo { position: relative; width: 240px; } .cover { position: absolute; inset: 0; display: grid; place-items: center; font: 800 40px system-ui; color: #fff8; } .draw { background: #eef4ff; }
}
</style>
<div class="photo"><img src="photos/sea.jpg" alt="Sea" width="240"><div class="cover">Sample</div></div><p class="code">MONSOON15</p><p class="menu">Copy me not</p><canvas class="draw" width="200" height="60"></canvas>`, starter: '', test: 'return sheet(".code {\\n  user-select: all;\\n}\\n.menu {\\n  user-select: none;\\n}");', solution: `.code {
  user-select: all;
}
.menu {
  user-select: none;
}` } },
    { exercise: { task: { en: 'Drawing with the finger on `.draw`: the page must not scroll meanwhile: `touch-action: none`.', hi: '`.draw` par ungli se drawing: page scroll na ho: `touch-action: none`.' }, html: `<style data-cs>
@layer base {
  .photo { position: relative; width: 240px; } .cover { position: absolute; inset: 0; display: grid; place-items: center; font: 800 40px system-ui; color: #fff8; } .draw { background: #eef4ff; }
}
</style>
<div class="photo"><img src="photos/sea.jpg" alt="Sea" width="240"><div class="cover">Sample</div></div><p class="code">MONSOON15</p><p class="menu">Copy me not</p><canvas class="draw" width="200" height="60"></canvas>`, starter: '', test: 'return sheet(".draw {\\n  touch-action: none;\\n}");', solution: `.draw {
  touch-action: none;
}` } },
    { exercise: { task: { en: '`.photo` may be scrolled up and down with the finger, but sideways belongs to your own script: `touch-action: pan-y`.', hi: '`.photo` ungli se upar-neeche scroll ho, side tumhari script ka: `touch-action: pan-y`.' }, html: `<style data-cs>
@layer base {
  .photo { position: relative; width: 240px; } .cover { position: absolute; inset: 0; display: grid; place-items: center; font: 800 40px system-ui; color: #fff8; } .draw { background: #eef4ff; }
}
</style>
<div class="photo"><img src="photos/sea.jpg" alt="Sea" width="240"><div class="cover">Sample</div></div><p class="code">MONSOON15</p><p class="menu">Copy me not</p><canvas class="draw" width="200" height="60"></canvas>`, starter: '', test: 'return sheet(".photo {\\n  touch-action: pan-y;\\n}");', solution: `.photo {
  touch-action: pan-y;
}` } },
    { exercise: { task: { en: 'A whole part of the page sleeps: no click, no Tab, no marking: `interactivity: inert` for `.photo`, and `opacity: 0.5`.', hi: 'Page ka hissa soya: na click, na Tab, na select: `.photo` par `interactivity: inert`, `opacity: 0.5`.' }, html: `<style data-cs>
@layer base {
  .photo { position: relative; width: 240px; } .cover { position: absolute; inset: 0; display: grid; place-items: center; font: 800 40px system-ui; color: #fff8; } .draw { background: #eef4ff; }
}
</style>
<div class="photo"><img src="photos/sea.jpg" alt="Sea" width="240"><div class="cover">Sample</div></div><p class="code">MONSOON15</p><p class="menu">Copy me not</p><canvas class="draw" width="200" height="60"></canvas>`, starter: '', test: 'return sheet(".photo {\\n  interactivity: inert;\\n  opacity: 0.5;\\n}");', solution: `.photo {
  interactivity: inert;
  opacity: 0.5;
}` } },
  ],
};
