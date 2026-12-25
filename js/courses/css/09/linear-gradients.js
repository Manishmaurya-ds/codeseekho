export default {
  id: 'linear-gradients',
  title: { en: 'Gradients along a line', hi: 'Line ke saath gradient' },
  blocks: [
    { en: 'A gradient is a **picture** that the browser paints by itself. So it goes into `background` or `background-image`, never into `background-color`. `linear-gradient(direction, colour, colour …)`: the direction is an angle (`90deg` to the right, `180deg` downwards) or words (`to right`, `to top left`).', hi: 'Gradient ek **picture** hai jo browser khud banata hai. Isliye `background` ya `background-image` mein, `background-color` mein kabhi nahi. `linear-gradient(disha, rang, rang …)`: disha kon (`90deg` right, `180deg` neeche) ya shabd (`to right`, `to top left`).' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { background: linear-gradient(gold, tomato); }
.two {
  background: linear-gradient(to right, skyblue, navy);
}
.three {
  background: linear-gradient(45deg, #ff9a9e, #fad0c4);
}
.four {
  background: linear-gradient(90deg, crimson, orange, gold);
}
.five {
  background: linear-gradient(90deg, teal 30%, white);
}
.six {
  background: linear-gradient(90deg, navy 50%, gold 50%);
}
.seven {
  background: linear-gradient(in oklch 90deg, blue, yellow);
}
.eight {
  background: linear-gradient(180deg, transparent, black);
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<main class="show">
<section>
  <code>background: linear-gradient(gold, tomato)</code>
  <div class="tile one">Rain at four</div>
</section>
<section>
  <code>background: linear-gradient(to right, skyblue, navy)</code>
  <div class="tile two">Rain at four</div>
</section>
<section>
  <code>background: linear-gradient(45deg, #ff9a9e, #fad0c4)</code>
  <div class="tile three">Rain at four</div>
</section>
<section>
  <code>background: linear-gradient(90deg, crimson, orange, gold)</code>
  <div class="tile four">Rain at four</div>
</section>
<section>
  <code>background: linear-gradient(90deg, teal 30%, white)</code>
  <div class="tile five">Rain at four</div>
</section>
<section>
  <code>background: linear-gradient(90deg, navy 50%, gold 50%)</code>
  <div class="tile six">Rain at four</div>
</section>
<section>
  <code>background: linear-gradient(in oklch 90deg, blue, yellow)</code>
  <div class="tile seven">Rain at four</div>
</section>
<section>
  <code>background: linear-gradient(180deg, transparent, black)</code>
  <div class="tile eight">Rain at four</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`background: linear-gradient(gold, tomato)\` | from \`gold\` above to \`tomato\` below |
| \`background: linear-gradient(to right, skyblue, navy)\` | from \`skyblue\` on the left to \`navy\` on the right (\`to right\`) |
| \`background: linear-gradient(45deg, #ff9a9e, #fad0c4)\` | at 45 degrees from \`#ff9a9e\` to \`#fad0c4\` |
| \`background: linear-gradient(90deg, crimson, orange, gold)\` | three colours to the right (90deg): \`crimson\`, \`orange\`, \`gold\` |
| \`background: linear-gradient(90deg, teal 30%, white)\` | to the right (90deg): \`teal\` stays until 30%, then it runs to \`white\` |
| \`background: linear-gradient(90deg, navy 50%, gold 50%)\` | two hard halves (90deg): \`navy\` and \`gold\`, without a transition |
| \`background: linear-gradient(in oklch 90deg, blue, yellow)\` | from \`blue\` to \`yellow\` to the right (90deg), mixed in oklch, without a grey middle |
| \`background: linear-gradient(180deg, transparent, black)\` | from see-through above to \`black\` below (180deg) |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`background: linear-gradient(gold, tomato)\` | upar \`gold\` se neeche \`tomato\` |
| \`background: linear-gradient(to right, skyblue, navy)\` | left \`skyblue\` se right \`navy\` (\`to right\`) |
| \`background: linear-gradient(45deg, #ff9a9e, #fad0c4)\` | 45 degree par \`#ff9a9e\` se \`#fad0c4\` |
| \`background: linear-gradient(90deg, crimson, orange, gold)\` | right mein (90deg) teen rang: \`crimson\`, \`orange\`, \`gold\` |
| \`background: linear-gradient(90deg, teal 30%, white)\` | right mein (90deg): \`teal\` 30% tak rahe, phir \`white\` tak |
| \`background: linear-gradient(90deg, navy 50%, gold 50%)\` | do sakht hisse (90deg): \`navy\` aur \`gold\`, bina badlaav |
| \`background: linear-gradient(in oklch 90deg, blue, yellow)\` | right mein (90deg) \`blue\` se \`yellow\`, oklch mein, bina grey beech ke |
| \`background: linear-gradient(180deg, transparent, black)\` | upar paardarshi se neeche \`black\` (180deg) |` },
    { quiz: [{ q: { en: 'What does `background: linear-gradient(90deg, crimson, orange, gold)` do?', hi: '`background: linear-gradient(90deg, crimson, orange, gold)` kya karta hai?' }, options: [{ en: 'Three colours to the right (90deg): `crimson`, `orange`, `gold`', hi: 'Right mein (90deg) teen rang: `crimson`, `orange`, `gold`' }, { en: 'Two hard halves (90deg): `navy` and `gold`, without a transition', hi: 'Do sakht hisse (90deg): `navy` aur `gold`, bina badlaav' }, { en: 'From see-through above to `black` below (180deg)', hi: 'Upar paardarshi se neeche `black` (180deg)' }, { en: 'From `skyblue` on the left to `navy` on the right (`to right`)', hi: 'Left `skyblue` se right `navy` (`to right`)' }], answer: 0, why: { en: '`background: linear-gradient(90deg, crimson, orange, gold)`: three colours to the right (90deg): `crimson`, `orange`, `gold`.', hi: '`background: linear-gradient(90deg, crimson, orange, gold)`: right mein (90deg) teen rang: `crimson`, `orange`, `gold`.' } }, { q: { en: 'Which line do you need for this: at 45 degrees from `#ff9a9e` to `#fad0c4`?', hi: 'Iske liye kaunsi line: 45 degree par `#ff9a9e` se `#fad0c4`?' }, options: ['background: linear-gradient(45deg, #ff9a9e, #fad0c4)', 'background: linear-gradient(90deg, teal 30%, white)', 'background: linear-gradient(in oklch 90deg, blue, yellow)', 'background: linear-gradient(gold, tomato)'], answer: 0, why: { en: '`background: linear-gradient(45deg, #ff9a9e, #fad0c4)` is the one. At 45 degrees from `#ff9a9e` to `#fad0c4`.', hi: '`background: linear-gradient(45deg, #ff9a9e, #fad0c4)` sahi hai. 45 degree par `#ff9a9e` se `#fad0c4`.' } }] },
    { exercise: { task: { en: '**The stamp** (`.stamp`): from `gold` above to `tomato` below. You need `background`.', hi: '**Dak ticket** (`.stamp`): upar `gold` se neeche `tomato`. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  background: linear-gradient(gold, tomato);\\n}");', solution: `.stamp {
  background: linear-gradient(gold, tomato);
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): from `skyblue` on the left to `navy` on the right (`to right`). You need `background`.', hi: '**Badge** (`.badge`): left `skyblue` se right `navy` (`to right`). Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  background: linear-gradient(to right, skyblue, navy);\\n}");', solution: `.badge {
  background: linear-gradient(to right, skyblue, navy);
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): at 45 degrees from `#ff9a9e` to `#fad0c4`. You need `background`.', hi: '**Daraaz** (`.drawer`): 45 degree par `#ff9a9e` se `#fad0c4`. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  background: linear-gradient(45deg, #ff9a9e, #fad0c4);\\n}");', solution: `.drawer {
  background: linear-gradient(45deg, #ff9a9e, #fad0c4);
}` } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): three colours to the right (90deg): `crimson`, `orange`, `gold`. You need `background`.', hi: '**Postcard** (`.postcard`): right mein (90deg) teen rang: `crimson`, `orange`, `gold`. Isme `background` lagega.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  background: linear-gradient(90deg, crimson, orange, gold);\\n}");', solution: `.postcard {
  background: linear-gradient(90deg, crimson, orange, gold);
}` } },
    { exercise: { task: { en: '**The tray** (`.tray`): to the right (90deg): `teal` stays until 30%, then it runs to `white`.', hi: '**Tray** (`.tray`): right mein (90deg): `teal` 30% tak rahe, phir `white` tak.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  background: linear-gradient(90deg, teal 30%, white);\\n}");', solution: `.tray {
  background: linear-gradient(90deg, teal 30%, white);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): two hard halves (90deg): `navy` and `gold`, without a transition.', hi: '**Khidki** (`.window`): do sakht hisse (90deg): `navy` aur `gold`, bina badlaav.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  background: linear-gradient(90deg, navy 50%, gold 50%);\\n}");', solution: `.window {
  background: linear-gradient(90deg, navy 50%, gold 50%);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The crate** (`.crate`): from `blue` to `yellow` to the right (90deg), mixed in oklch, without a grey middle.', hi: '**Peti** (`.crate`): right mein (90deg) `blue` se `yellow`, oklch mein, bina grey beech ke.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: '', test: 'return sheet(".crate {\\n  background: linear-gradient(in oklch 90deg, blue, yellow);\\n}");', solution: `.crate {
  background: linear-gradient(in oklch 90deg, blue, yellow);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**The poster** (`.poster`): from see-through above to `black` below (180deg).', hi: '**Poster** (`.poster`): upar paardarshi se neeche `black` (180deg).' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: '', test: 'return sheet(".poster {\\n  background: linear-gradient(180deg, transparent, black);\\n}");', solution: `.poster {
  background: linear-gradient(180deg, transparent, black);
}`, hint: { en: 'You need `background`.', hi: 'Isme `background` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The lunch box** (`.lunchbox`): from `gold` above to `tomato` below.', hi: '**Khaali jagah bharo.** **Tiffin** (`.lunchbox`): upar `gold` se neeche `tomato`.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: `.lunchbox {
  ___: linear-gradient(gold, tomato);
}`, test: 'return sheet(".lunchbox {\\n  background: linear-gradient(gold, tomato);\\n}");', solution: `.lunchbox {
  background: linear-gradient(gold, tomato);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The gift box** (`.gift`): three colours to the right (90deg): `crimson`, `orange`, `gold`.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Gift box** (`.gift`): right mein (90deg) teen rang: `crimson`, `orange`, `gold`.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="gift">Open me</div>`, starter: `.gift {
  bacground: linear-gradient(90deg, crimson, orange, gold);
}`, test: 'return sheet(".gift {\\n  background: linear-gradient(90deg, crimson, orange, gold);\\n}");', solution: `.gift {
  background: linear-gradient(90deg, crimson, orange, gold);
}` } },
    { exercise: { task: { en: `**Two at once.**

- The ticket (\`.ticket\`): to the right (90deg): \`teal\` stays until 30%, then it runs to \`white\`
- The blue tile (\`.tile\`): three colours to the right (90deg): \`crimson\`, \`orange\`, \`gold\``, hi: `**Do ek saath.**

- Ticket (\`.ticket\`): right mein (90deg): \`teal\` 30% tak rahe, phir \`white\` tak
- Neeli tile (\`.tile\`): right mein (90deg) teen rang: \`crimson\`, \`orange\`, \`gold\`` }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".ticket {\\n  background: linear-gradient(90deg, teal 30%, white);\\n}\\n.tile {\\n  background: linear-gradient(90deg, crimson, orange, gold);\\n}");', solution: `.ticket {
  background: linear-gradient(90deg, teal 30%, white);
}
.tile {
  background: linear-gradient(90deg, crimson, orange, gold);
}` } },
    { quiz: [{ q: { en: '`background-color: linear-gradient(red, blue)` shows nothing. Why?', hi: '`background-color: linear-gradient(red, blue)` kuch nahi dikhata. Kyun?' }, options: [{ en: 'Red and blue do not mix', hi: 'Laal aur neela nahi milte' }, { en: 'A gradient is a picture, not a colour', hi: 'Gradient picture hai, rang nahi' }, { en: 'The angle is missing', hi: 'Kon nahi hai' }], answer: 1, why: { en: 'It belongs into `background` or `background-image`.', hi: 'Ye `background` ya `background-image` mein jaata hai.' } }] },
  ],
};
