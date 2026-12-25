export default {
  id: 'colour-names-hex',
  title: { en: 'Names and hex', hi: 'Naam aur hex' },
  blocks: [
    { en: `There are 148 colours with a name: \`tomato\`, \`teal\`, \`rebeccapurple\`. For everything else you mix **red, green and blue** light. The oldest way is hex: \`#rrggbb\`, two signs for each, from \`00\` (nothing) to \`ff\` (full).

- \`#ff0000\` is red, \`#00ff00\` green, \`#0000ff\` blue, \`#ffffff\` white, \`#000000\` black.
- If both signs of each pair are the same, three are enough: \`#ff8800\` is \`#f80\`.
- Two more signs at the end say how solid it is: \`#ff000080\` is half transparent red.

\`transparent\` means "no colour", and \`currentcolor\` means "the colour of the letters here".`, hi: `148 rangon ke naam hain: \`tomato\`, \`teal\`, \`rebeccapurple\`. Baaki ke liye **red, green, blue** roshni milate ho. Sabse purana tareeka hex: \`#rrggbb\`, har ek ke do nishaan, \`00\` (kuch nahi) se \`ff\` (poora).

- \`#ff0000\` laal, \`#00ff00\` hara, \`#0000ff\` neela, \`#ffffff\` safed, \`#000000\` kaala.
- Jodi ke dono nishaan same ho to teen kaafi: \`#ff8800\` yaani \`#f80\`.
- Ant mein do aur nishaan kitna thos: \`#ff000080\` aadha paardarshi laal.

\`transparent\` yaani "koi rang nahi", \`currentcolor\` yaani "yahan ke aksharon ka rang".` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { background: tomato; }
.two { background: #0b7285; }
.three { background: #fc0; }
.four { background: #ff000080; }
.five { background: transparent; }
.six {
  color: darkslateblue;
  border: 3px solid currentcolor;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<main class="show">
<section>
  <code>background: tomato</code>
  <div class="gift one">Open me</div>
</section>
<section>
  <code>background: #0b7285</code>
  <div class="gift two">Open me</div>
</section>
<section>
  <code>background: #fc0</code>
  <div class="gift three">Open me</div>
</section>
<section>
  <code>background: #ff000080</code>
  <div class="gift four">Open me</div>
</section>
<section>
  <code>background: transparent</code>
  <div class="gift five">Open me</div>
</section>
<section>
  <code>color: darkslateblue; border: 3px solid currentcolor</code>
  <div class="gift six">Open me</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`background: tomato\` | the ground has the named colour \`tomato\` |
| \`background: #0b7285\` | the ground is \`#0b7285\`, a deep blue-green |
| \`background: #fc0\` | the ground is a warm yellow in short form (\`#fc0\`) |
| \`background: #ff000080\` | the ground is red, half see-through (\`#ff000080\`) |
| \`background: transparent\` | the box has no ground at all |
| \`color: darkslateblue; border: 3px solid currentcolor\` | letters and border have the same colour, \`darkslateblue\`, and the border asks the letters for it (3 pixels) |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`background: tomato\` | zameen ka rang naam se \`tomato\` |
| \`background: #0b7285\` | zameen \`#0b7285\`, gehra neela-hara |
| \`background: #fc0\` | zameen garam peeli, chhota roop (\`#fc0\`) |
| \`background: #ff000080\` | zameen laal, aadhi paardarshi (\`#ff000080\`) |
| \`background: transparent\` | box ki koi zameen nahi |
| \`color: darkslateblue; border: 3px solid currentcolor\` | akshar aur border same rang, \`darkslateblue\`, border aksharon se rang leta hai (3 pixel) |` },
    { quiz: [{ q: { en: 'What does `background: tomato` do?', hi: '`background: tomato` kya karta hai?' }, options: [{ en: 'The ground is a warm yellow in short form (`#fc0`)', hi: 'Zameen garam peeli, chhota roop (`#fc0`)' }, { en: 'The ground is red, half see-through (`#ff000080`)', hi: 'Zameen laal, aadhi paardarshi (`#ff000080`)' }, { en: 'The ground has the named colour `tomato`', hi: 'Zameen ka rang naam se `tomato`' }, { en: 'The ground is `#0b7285`, a deep blue-green', hi: 'Zameen `#0b7285`, gehra neela-hara' }], answer: 2, why: { en: '`background: tomato`: the ground has the named colour `tomato`.', hi: '`background: tomato`: zameen ka rang naam se `tomato`.' } }, { q: { en: 'Which line do you need for this: letters and border have the same colour, `darkslateblue`, and the border asks the letters for it (3 pixels)?', hi: 'Iske liye kaunsi line: akshar aur border same rang, `darkslateblue`, border aksharon se rang leta hai (3 pixel)?' }, options: ['background: #0b7285', 'background: #fc0', 'color: darkslateblue; border: 3px solid currentcolor', 'background: tomato'], answer: 2, why: { en: '`color: darkslateblue; border: 3px solid currentcolor` is the one. Letters and border have the same colour, `darkslateblue`, and the border asks the letters for it (3 pixels).', hi: '`color: darkslateblue; border: 3px solid currentcolor` sahi hai. Akshar aur border same rang, `darkslateblue`, border aksharon se rang leta hai (3 pixel).' } }] },
    { exercise: { task: { en: '**The ticket** (`.ticket`): the ground has the named colour `tomato`. You need `background`.', hi: '**Ticket** (`.ticket`): zameen ka rang naam se `tomato`. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  background: tomato;\\n}");', solution: `.ticket {
  background: tomato;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the ground is `#0b7285`, a deep blue-green. You need `background`.', hi: '**Neeli tile** (`.tile`): zameen `#0b7285`, gehra neela-hara. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  background: #0b7285;\\n}");', solution: `.tile {
  background: #0b7285;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the ground is a warm yellow in short form (`#fc0`). You need `background`.', hi: '**Dak ticket** (`.stamp`): zameen garam peeli, chhota roop (`#fc0`). Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  background: #fc0;\\n}");', solution: `.stamp {
  background: #fc0;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the ground is red, half see-through (`#ff000080`).', hi: '**Badge** (`.badge`): zameen laal, aadhi paardarshi (`#ff000080`).' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  background: #ff000080;\\n}");', solution: `.badge {
  background: #ff000080;
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the box has no ground at all.', hi: '**Daraaz** (`.drawer`): box ki koi zameen nahi.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  background: transparent;\\n}");', solution: `.drawer {
  background: transparent;
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): letters and border have the same colour, `darkslateblue`, and the border asks the letters for it (3 pixels).', hi: '**Postcard** (`.postcard`): akshar aur border same rang, `darkslateblue`, border aksharon se rang leta hai (3 pixel).' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  color: darkslateblue;\\n  border: 3px solid currentcolor;\\n}");', solution: `.postcard {
  color: darkslateblue;
  border: 3px solid currentcolor;
}`, hint: { en: 'You need `color`, `border`.', hi: 'Isme `color`, `border` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The tray** (`.tray`): the ground is red, half see-through (`#ff000080`).', hi: '**Khaali jagah bharo.** **Tray** (`.tray`): zameen laal, aadhi paardarshi (`#ff000080`).' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: `.tray {
  background: ___;
}`, test: 'return sheet(".tray {\\n  background: #ff000080;\\n}");', solution: `.tray {
  background: #ff000080;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The window** (`.window`): the box has no ground at all.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Khidki** (`.window`): box ki koi zameen nahi.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `.window {
  bacground: transparent;
}`, test: 'return sheet(".window {\\n  background: transparent;\\n}");', solution: `.window {
  background: transparent;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The crate (\`.crate\`): letters and border have the same colour, \`darkslateblue\`, and the border asks the letters for it (3 pixels)
- The poster (\`.poster\`): the ground is red, half see-through (\`#ff000080\`)`, hi: `**Do ek saath.**

- Peti (\`.crate\`): akshar aur border same rang, \`darkslateblue\`, border aksharon se rang leta hai (3 pixel)
- Poster (\`.poster\`): zameen laal, aadhi paardarshi (\`#ff000080\`)` }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="crate">Forty mangoes</div>
<div class="poster">Swap your old books</div>`, starter: '', test: 'return sheet(".crate {\\n  color: darkslateblue;\\n  border: 3px solid currentcolor;\\n}\\n.poster {\\n  background: #ff000080;\\n}");', solution: `.crate {
  color: darkslateblue;
  border: 3px solid currentcolor;
}
.poster {
  background: #ff000080;
}` } },
    { quiz: [{ q: { en: 'What is `#00ff00`?', hi: '`#00ff00` kya hai?' }, options: [{ en: 'red', hi: 'laal' }, { en: 'green', hi: 'hara' }, { en: 'blue', hi: 'neela' }], answer: 1, why: { en: 'Nothing of red, everything of green, nothing of blue.', hi: 'Laal kuch nahi, hara poora, neela kuch nahi.' } }, { q: { en: 'What is the short form of `#3366cc`?', hi: '`#3366cc` ka chhota roop?' }, options: ['`#336`', '`#36c`', { en: 'It has none', hi: 'Koi nahi' }], answer: 1, why: { en: '33, 66, cc: every pair is doubled, so `3`, `6`, `c`.', hi: '33, 66, cc: har jodi double, isliye `3`, `6`, `c`.' } }] },
  ],
};
