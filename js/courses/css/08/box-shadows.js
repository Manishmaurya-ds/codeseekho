export default {
  id: 'box-shadows',
  title: { en: 'Shadows: box-shadow', hi: 'Shadow: box-shadow' },
  blocks: [
    { en: '`box-shadow: right down blur spread colour`. Real shadows are soft, large and almost invisible; hard and dark ones look cheap, unless you want a comic style. With `inset` the shadow falls **inside**. Several shadows stand one after the other with commas.', hi: '`box-shadow: right neeche dhundhla phailaav rang`. Asli shadow naram, badi aur lagbhag gayab; sakht aur gehri sasti lagti hai, jab tak comic style na chahiye. `inset` se shadow **andar** girti hai. Kai shadow comma se.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { box-shadow: 0 10px 30px rgb(0 0 0 / 20%); }
.two { box-shadow: 6px 6px 0 black; }
.three { box-shadow: 0 0 0 6px gold; }
.four { box-shadow: inset 0 4px 12px rgb(0 0 0 / 35%); }
.five { box-shadow: 0 0 30px deeppink; }
.six {
  box-shadow: 0 1px 2px rgb(0 0 0 / 20%), 0 16px 40px rgb(0 0 0 / 15%);
}
.seven {
  box-shadow: 0 24px 30px -20px rgb(0 0 0 / 50%);
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<main class="show">
<section>
  <code>box-shadow: 0 10px 30px rgb(0 0 0 / 20%)</code>
  <div class="gift one">Open me</div>
</section>
<section>
  <code>box-shadow: 6px 6px 0 black</code>
  <div class="gift two">Open me</div>
</section>
<section>
  <code>box-shadow: 0 0 0 6px gold</code>
  <div class="gift three">Open me</div>
</section>
<section>
  <code>box-shadow: inset 0 4px 12px rgb(0 0 0 / 35%)</code>
  <div class="gift four">Open me</div>
</section>
<section>
  <code>box-shadow: 0 0 30px deeppink</code>
  <div class="gift five">Open me</div>
</section>
<section>
  <code>box-shadow: 0 1px 2px rgb(0 0 0 / 20%), 0 16px 40px rgb(0 0 0 / 15%)</code>
  <div class="gift six">Open me</div>
</section>
<section>
  <code>box-shadow: 0 24px 30px -20px rgb(0 0 0 / 50%)</code>
  <div class="gift seven">Open me</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`box-shadow: 0 10px 30px rgb(0 0 0 / 20%)\` | a soft shadow lies 10 pixels below, blurred by 30, black with 20% |
| \`box-shadow: 6px 6px 0 black\` | a hard \`black\` shadow lies 6 pixels to the right and below |
| \`box-shadow: 0 0 0 6px gold\` | the shadow is a \`gold\` ring of 6 pixels (only spread) |
| \`box-shadow: inset 0 4px 12px rgb(0 0 0 / 35%)\` | the shadow falls inside, as if the box were pressed in: 4 down, 12 soft, black 35% |
| \`box-shadow: 0 0 30px deeppink\` | the box glows in \`deeppink\`, 30 pixels soft |
| \`box-shadow: 0 1px 2px rgb(0 0 0 / 20%), 0 16px 40px rgb(0 0 0 / 15%)\` | two shadows: a small near one (1 down, 2 soft, 20%) and a big far one (16 down, 40 soft, 15%) |
| \`box-shadow: 0 24px 30px -20px rgb(0 0 0 / 50%)\` | the shadow is smaller than the box (spread −20), 24 down, 30 soft, black 50% |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`box-shadow: 0 10px 30px rgb(0 0 0 / 20%)\` | naram shadow 10 pixel neeche, 30 dhundhli, kaala 20% |
| \`box-shadow: 6px 6px 0 black\` | sakht \`black\` shadow 6 pixel right aur neeche |
| \`box-shadow: 0 0 0 6px gold\` | shadow 6 pixel ki \`gold\` ring (sirf phailaav) |
| \`box-shadow: inset 0 4px 12px rgb(0 0 0 / 35%)\` | shadow andar, jaise box daba ho: 4 neeche, 12 naram, kaala 35% |
| \`box-shadow: 0 0 30px deeppink\` | box \`deeppink\` mein chamke, 30 pixel naram |
| \`box-shadow: 0 1px 2px rgb(0 0 0 / 20%), 0 16px 40px rgb(0 0 0 / 15%)\` | do shadow: paas ki chhoti (1 neeche, 2 naram, 20%) aur door ki badi (16 neeche, 40 naram, 15%) |
| \`box-shadow: 0 24px 30px -20px rgb(0 0 0 / 50%)\` | shadow box se chhoti (phailaav −20), 24 neeche, 30 naram, kaala 50% |` },
    { quiz: [{ q: { en: 'What does `box-shadow: 0 10px 30px rgb(0 0 0 / 20%)` do?', hi: '`box-shadow: 0 10px 30px rgb(0 0 0 / 20%)` kya karta hai?' }, options: [{ en: 'A soft shadow lies 10 pixels below, blurred by 30, black with 20%', hi: 'Naram shadow 10 pixel neeche, 30 dhundhli, kaala 20%' }, { en: 'The shadow is a `gold` ring of 6 pixels (only spread)', hi: 'Shadow 6 pixel ki `gold` ring (sirf phailaav)' }, { en: 'The box glows in `deeppink`, 30 pixels soft', hi: 'Box `deeppink` mein chamke, 30 pixel naram' }, { en: 'The shadow is smaller than the box (spread −20), 24 down, 30 soft, black 50%', hi: 'Shadow box se chhoti (phailaav −20), 24 neeche, 30 naram, kaala 50%' }], answer: 0, why: { en: '`box-shadow: 0 10px 30px rgb(0 0 0 / 20%)`: a soft shadow lies 10 pixels below, blurred by 30, black with 20%.', hi: '`box-shadow: 0 10px 30px rgb(0 0 0 / 20%)`: naram shadow 10 pixel neeche, 30 dhundhli, kaala 20%.' } }, { q: { en: 'Which line do you need for this: the shadow falls inside, as if the box were pressed in: 4 down, 12 soft, black 35%?', hi: 'Iske liye kaunsi line: shadow andar, jaise box daba ho: 4 neeche, 12 naram, kaala 35%?' }, options: ['box-shadow: inset 0 4px 12px rgb(0 0 0 / 35%)', 'box-shadow: 0 1px 2px rgb(0 0 0 / 20%), 0 16px 40px rgb(0 0 0 / 15%)', 'box-shadow: 0 10px 30px rgb(0 0 0 / 20%)', 'box-shadow: 0 0 0 6px gold'], answer: 0, why: { en: '`box-shadow: inset 0 4px 12px rgb(0 0 0 / 35%)` is the one. The shadow falls inside, as if the box were pressed in: 4 down, 12 soft, black 35%.', hi: '`box-shadow: inset 0 4px 12px rgb(0 0 0 / 35%)` sahi hai. Shadow andar, jaise box daba ho: 4 neeche, 12 naram, kaala 35%.' } }] },
    { exercise: { task: { en: '**The ticket** (`.ticket`): a soft shadow lies 10 pixels below, blurred by 30, black with 20%. You need `box-shadow`.', hi: '**Ticket** (`.ticket`): naram shadow 10 pixel neeche, 30 dhundhli, kaala 20%. Isme `box-shadow` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  box-shadow: 0 10px 30px rgb(0 0 0 / 20%);\\n}");', solution: `.ticket {
  box-shadow: 0 10px 30px rgb(0 0 0 / 20%);
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): a hard `black` shadow lies 6 pixels to the right and below. You need `box-shadow`.', hi: '**Neeli tile** (`.tile`): sakht `black` shadow 6 pixel right aur neeche. Isme `box-shadow` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  box-shadow: 6px 6px 0 black;\\n}");', solution: `.tile {
  box-shadow: 6px 6px 0 black;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the shadow is a `gold` ring of 6 pixels (only spread). You need `box-shadow`.', hi: '**Dak ticket** (`.stamp`): shadow 6 pixel ki `gold` ring (sirf phailaav). Isme `box-shadow` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  box-shadow: 0 0 0 6px gold;\\n}");', solution: `.stamp {
  box-shadow: 0 0 0 6px gold;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the shadow falls inside, as if the box were pressed in: 4 down, 12 soft, black 35%. You need `box-shadow`.', hi: '**Badge** (`.badge`): shadow andar, jaise box daba ho: 4 neeche, 12 naram, kaala 35%. Isme `box-shadow` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  box-shadow: inset 0 4px 12px rgb(0 0 0 / 35%);\\n}");', solution: `.badge {
  box-shadow: inset 0 4px 12px rgb(0 0 0 / 35%);
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the box glows in `deeppink`, 30 pixels soft.', hi: '**Daraaz** (`.drawer`): box `deeppink` mein chamke, 30 pixel naram.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  box-shadow: 0 0 30px deeppink;\\n}");', solution: `.drawer {
  box-shadow: 0 0 30px deeppink;
}`, hint: { en: 'You need `box-shadow`.', hi: 'Isme `box-shadow` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): two shadows: a small near one (1 down, 2 soft, 20%) and a big far one (16 down, 40 soft, 15%).', hi: '**Postcard** (`.postcard`): do shadow: paas ki chhoti (1 neeche, 2 naram, 20%) aur door ki badi (16 neeche, 40 naram, 15%).' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  box-shadow: 0 1px 2px rgb(0 0 0 / 20%), 0 16px 40px rgb(0 0 0 / 15%);\\n}");', solution: `.postcard {
  box-shadow: 0 1px 2px rgb(0 0 0 / 20%), 0 16px 40px rgb(0 0 0 / 15%);
}`, hint: { en: 'You need `box-shadow`.', hi: 'Isme `box-shadow` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): the shadow is smaller than the box (spread −20), 24 down, 30 soft, black 50%.', hi: '**Tray** (`.tray`): shadow box se chhoti (phailaav −20), 24 neeche, 30 naram, kaala 50%.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  box-shadow: 0 24px 30px -20px rgb(0 0 0 / 50%);\\n}");', solution: `.tray {
  box-shadow: 0 24px 30px -20px rgb(0 0 0 / 50%);
}`, hint: { en: 'You need `box-shadow`.', hi: 'Isme `box-shadow` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The window** (`.window`): a hard `black` shadow lies 6 pixels to the right and below.', hi: '**Khaali jagah bharo.** **Khidki** (`.window`): sakht `black` shadow 6 pixel right aur neeche.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `.window {
  ___: 6px 6px 0 black;
}`, test: 'return sheet(".window {\\n  box-shadow: 6px 6px 0 black;\\n}");', solution: `.window {
  box-shadow: 6px 6px 0 black;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The crate** (`.crate`): the box glows in `deeppink`, 30 pixels soft.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Peti** (`.crate`): box `deeppink` mein chamke, 30 pixel naram.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `.crate {
  box-shadow: 0 0 30px deeppink;`, test: 'return sheet(".crate {\\n  box-shadow: 0 0 30px deeppink;\\n}");', solution: `.crate {
  box-shadow: 0 0 30px deeppink;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The poster (\`.poster\`): the shadow is a \`gold\` ring of 6 pixels (only spread)
- The lunch box (\`.lunchbox\`): the box glows in \`deeppink\`, 30 pixels soft`, hi: `**Do ek saath.**

- Poster (\`.poster\`): shadow 6 pixel ki \`gold\` ring (sirf phailaav)
- Tiffin (\`.lunchbox\`): box \`deeppink\` mein chamke, 30 pixel naram` }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="poster">Swap your old books</div>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".poster {\\n  box-shadow: 0 0 0 6px gold;\\n}\\n.lunchbox {\\n  box-shadow: 0 0 30px deeppink;\\n}");', solution: `.poster {
  box-shadow: 0 0 0 6px gold;
}
.lunchbox {
  box-shadow: 0 0 30px deeppink;
}` } },
    { tip: { en: 'The premium recipe: two shadows. One small and close, one big and faint. The colour should be a dark version of the ground, not pure black.', hi: 'Premium recipe: do shadow. Ek chhoti aur paas, ek badi aur halki. Rang zameen ka gehra roop, bilkul kaala nahi.' } },
    { exercise: { task: { en: 'An inline ground that breaks looks cut off. Put the text style on an inline element: `.cut` becomes `display: inline`, background `gold`, padding `4px 10px`, and with `box-decoration-break: clone` each line gets its own complete box.', hi: 'Toot-ta inline background kata lagta hai. `.cut` ko `display: inline`, background `gold`, padding `4px 10px`, aur `box-decoration-break: clone` se har line ko apna poora box.' }, html: `<style data-cs>
@layer base {
  .cut { width: 260px; }
}
</style>
<p class="cut">This text breaks into several lines, and each of them should look like its own label.</p>`, starter: '', test: 'return sheet(".cut {\\n  display: inline;\\n  background: gold;\\n  padding: 4px 10px;\\n  box-decoration-break: clone;\\n}");', solution: `.cut {
  display: inline;
  background: gold;
  padding: 4px 10px;
  box-decoration-break: clone;
}` } },
  ],
};
