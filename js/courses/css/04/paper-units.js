export default {
  id: 'paper-units',
  title: { en: 'Centimetres, points, degrees, seconds', hi: 'Centimetre, point, degree, second' },
  blocks: [
    { en: 'For paper there are real measures: `mm`, `cm`, `in` (inch), `pt` (point, for letters), `pc` (pica, 12 points), `Q` (a quarter of a millimetre). On the screen they are only a rough calculation: 1in is always 96px.', hi: 'Kaagaz ke liye asli naap: `mm`, `cm`, `in` (inch), `pt` (point, akshar ke liye), `pc` (pica, 12 point), `Q` (millimetre ka chauthai). Screen par sirf mota hisaab: 1in hamesha 96px.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { width: 60mm; }
.two { width: 5cm; }
.three { width: 2in; }
.four { font-size: 14pt; }
.five { padding: 1pc; }
.six { padding: 20Q; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>width: 60mm</code>
  <div class="tile one">Rain at four</div>
</section>
<section>
  <code>width: 5cm</code>
  <div class="tile two">Rain at four</div>
</section>
<section>
  <code>width: 2in</code>
  <div class="tile three">Rain at four</div>
</section>
<section>
  <code>font-size: 14pt</code>
  <div class="tile four">Rain at four</div>
</section>
<section>
  <code>padding: 1pc</code>
  <div class="tile five">Rain at four</div>
</section>
<section>
  <code>padding: 20Q</code>
  <div class="tile six">Rain at four</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`width: 60mm\` | the box is 60 millimetres wide on paper |
| \`width: 5cm\` | the box is 5 centimetres wide on paper |
| \`width: 2in\` | the box is 2 inches wide |
| \`font-size: 14pt\` | the letters are 14 points big, as in a text program |
| \`padding: 1pc\` | the air inside is 1 pica, that is 12 points |
| \`padding: 20Q\` | the air inside is 20 quarters of a millimetre |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`width: 60mm\` | kaagaz par box 60 millimetre chauda |
| \`width: 5cm\` | kaagaz par box 5 centimetre chauda |
| \`width: 2in\` | box 2 inch chauda |
| \`font-size: 14pt\` | akshar 14 point, jaise text program mein |
| \`padding: 1pc\` | andar ki hawa 1 pica, yaani 12 point |
| \`padding: 20Q\` | andar ki hawa 20 chauthai millimetre |` },
    { quiz: [{ q: { en: 'What does `padding: 20Q` do?', hi: '`padding: 20Q` kya karta hai?' }, options: [{ en: 'The box is 5 centimetres wide on paper', hi: 'Kaagaz par box 5 centimetre chauda' }, { en: 'The letters are 14 points big, as in a text program', hi: 'Akshar 14 point, jaise text program mein' }, { en: 'The box is 60 millimetres wide on paper', hi: 'Kaagaz par box 60 millimetre chauda' }, { en: 'The air inside is 20 quarters of a millimetre', hi: 'Andar ki hawa 20 chauthai millimetre' }], answer: 3, why: { en: '`padding: 20Q`: the air inside is 20 quarters of a millimetre.', hi: '`padding: 20Q`: andar ki hawa 20 chauthai millimetre.' } }, { q: { en: 'Which line do you need for this: the air inside is 1 pica, that is 12 points?', hi: 'Iske liye kaunsi line: andar ki hawa 1 pica, yaani 12 point?' }, options: ['width: 60mm', 'width: 2in', 'width: 5cm', 'padding: 1pc'], answer: 3, why: { en: '`padding: 1pc` is the one. The air inside is 1 pica, that is 12 points.', hi: '`padding: 1pc` sahi hai. Andar ki hawa 1 pica, yaani 12 point.' } }] },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the box is 60 millimetres wide on paper. You need `width`.', hi: '**Dak ticket** (`.stamp`): kaagaz par box 60 millimetre chauda. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  width: 60mm;\\n}");', solution: `.stamp {
  width: 60mm;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the box is 5 centimetres wide on paper. You need `width`.', hi: '**Badge** (`.badge`): kaagaz par box 5 centimetre chauda. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  width: 5cm;\\n}");', solution: `.badge {
  width: 5cm;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the box is 2 inches wide. You need `width`.', hi: '**Daraaz** (`.drawer`): box 2 inch chauda. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  width: 2in;\\n}");', solution: `.drawer {
  width: 2in;
}` } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): the letters are 14 points big, as in a text program.', hi: '**Postcard** (`.postcard`): akshar 14 point, jaise text program mein.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  font-size: 14pt;\\n}");', solution: `.postcard {
  font-size: 14pt;
}`, hint: { en: 'You need `font-size`.', hi: 'Isme `font-size` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): the air inside is 1 pica, that is 12 points.', hi: '**Tray** (`.tray`): andar ki hawa 1 pica, yaani 12 point.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  padding: 1pc;\\n}");', solution: `.tray {
  padding: 1pc;
}`, hint: { en: 'You need `padding`.', hi: 'Isme `padding` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): the air inside is 20 quarters of a millimetre.', hi: '**Khidki** (`.window`): andar ki hawa 20 chauthai millimetre.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  padding: 20Q;\\n}");', solution: `.window {
  padding: 20Q;
}`, hint: { en: 'You need `padding`.', hi: 'Isme `padding` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The crate** (`.crate`): the air inside is 1 pica, that is 12 points.', hi: '**Khaali jagah bharo.** **Peti** (`.crate`): andar ki hawa 1 pica, yaani 12 point.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `.crate {
  ___: 1pc;
}`, test: 'return sheet(".crate {\\n  padding: 1pc;\\n}");', solution: `.crate {
  padding: 1pc;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The poster** (`.poster`): the letters are 14 points big, as in a text program.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Poster** (`.poster`): akshar 14 point, jaise text program mein.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `poster {
  font-size: 14pt;
}`, test: 'return sheet(".poster {\\n  font-size: 14pt;\\n}");', solution: `.poster {
  font-size: 14pt;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The lunch box (\`.lunchbox\`): the box is 2 inches wide
- The gift box (\`.gift\`): the air inside is 20 quarters of a millimetre`, hi: `**Do ek saath.**

- Tiffin (\`.lunchbox\`): box 2 inch chauda
- Gift box (\`.gift\`): andar ki hawa 20 chauthai millimetre` }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  width: 2in;\\n}\\n.gift {\\n  padding: 20Q;\\n}");', solution: `.lunchbox {
  width: 2in;
}
.gift {
  padding: 20Q;
}` } },
    { en: 'Some values are not lengths: **angles** (`deg` 0 to 360, `turn` whole rounds, `rad`, `grad`), **times** (`s`, `ms`), **parts** of a grid (`fr`), **resolutions** (`dppx`, `dpi`, `dpcm`, `x`) and **sounds** (`Hz`, `kHz`).', hi: 'Kuch value lambai nahi: **kon** (`deg` 0 se 360, `turn` poore chakkar, `rad`, `grad`), **samay** (`s`, `ms`), grid ke **hisse** (`fr`), **resolution** (`dppx`, `dpi`, `dpcm`, `x`), **awaaz** (`Hz`, `kHz`).' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { rotate: 10deg; }
.two { rotate: 0.25turn; }
.three { rotate: 0.2rad; }
.four { rotate: -20grad; }
.five { transition: all 0.5s; }
.six { transition: all 200ms; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>rotate: 10deg</code>
  <div class="ticket one">Seat 14, by the window</div>
</section>
<section>
  <code>rotate: 0.25turn</code>
  <div class="ticket two">Seat 14, by the window</div>
</section>
<section>
  <code>rotate: 0.2rad</code>
  <div class="ticket three">Seat 14, by the window</div>
</section>
<section>
  <code>rotate: -20grad</code>
  <div class="ticket four">Seat 14, by the window</div>
</section>
<section>
  <code>transition: all 0.5s</code>
  <div class="ticket five">Seat 14, by the window</div>
</section>
<section>
  <code>transition: all 200ms</code>
  <div class="ticket six">Seat 14, by the window</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`rotate: 10deg\` | the box is turned by 10 degrees |
| \`rotate: 0.25turn\` | the box is turned by a quarter of a round |
| \`rotate: 0.2rad\` | the box is turned by 0.2 radians |
| \`rotate: -20grad\` | the box is turned to the left by 20 gradians |
| \`transition: all 0.5s\` | every change takes half a second |
| \`transition: all 200ms\` | every change takes 200 milliseconds |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`rotate: 10deg\` | box 10 degree ghooma |
| \`rotate: 0.25turn\` | box chauthai chakkar ghooma |
| \`rotate: 0.2rad\` | box 0.2 radian ghooma |
| \`rotate: -20grad\` | box left mein 20 gradian ghooma |
| \`transition: all 0.5s\` | har badlaav aadha second le |
| \`transition: all 200ms\` | har badlaav 200 millisecond le |` },
    { quiz: [{ q: { en: 'What does `transition: all 200ms` do?', hi: '`transition: all 200ms` kya karta hai?' }, options: [{ en: 'Every change takes 200 milliseconds', hi: 'Har badlaav 200 millisecond le' }, { en: 'The box is turned by a quarter of a round', hi: 'Box chauthai chakkar ghooma' }, { en: 'The box is turned to the left by 20 gradians', hi: 'Box left mein 20 gradian ghooma' }, { en: 'The box is turned by 10 degrees', hi: 'Box 10 degree ghooma' }], answer: 0, why: { en: '`transition: all 200ms`: every change takes 200 milliseconds.', hi: '`transition: all 200ms`: har badlaav 200 millisecond le.' } }, { q: { en: 'Which line do you need for this: the box is turned by 10 degrees?', hi: 'Iske liye kaunsi line: box 10 degree ghooma?' }, options: ['rotate: 10deg', 'rotate: 0.2rad', 'transition: all 0.5s', 'rotate: 0.25turn'], answer: 0, why: { en: '`rotate: 10deg` is the one. The box is turned by 10 degrees.', hi: '`rotate: 10deg` sahi hai. Box 10 degree ghooma.' } }] },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the box is turned by 10 degrees. You need `rotate`.', hi: '**Neeli tile** (`.tile`): box 10 degree ghooma. Isme `rotate` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  rotate: 10deg;\\n}");', solution: `.tile {
  rotate: 10deg;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the box is turned by a quarter of a round. You need `rotate`.', hi: '**Dak ticket** (`.stamp`): box chauthai chakkar ghooma. Isme `rotate` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  rotate: 0.25turn;\\n}");', solution: `.stamp {
  rotate: 0.25turn;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the box is turned by 0.2 radians. You need `rotate`.', hi: '**Badge** (`.badge`): box 0.2 radian ghooma. Isme `rotate` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  rotate: 0.2rad;\\n}");', solution: `.badge {
  rotate: 0.2rad;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the box is turned to the left by 20 gradians.', hi: '**Daraaz** (`.drawer`): box left mein 20 gradian ghooma.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  rotate: -20grad;\\n}");', solution: `.drawer {
  rotate: -20grad;
}`, hint: { en: 'You need `rotate`.', hi: 'Isme `rotate` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): every change takes half a second.', hi: '**Postcard** (`.postcard`): har badlaav aadha second le.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  transition: all 0.5s;\\n}");', solution: `.postcard {
  transition: all 0.5s;
}`, hint: { en: 'You need `transition`.', hi: 'Isme `transition` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): every change takes 200 milliseconds.', hi: '**Tray** (`.tray`): har badlaav 200 millisecond le.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  transition: all 200ms;\\n}");', solution: `.tray {
  transition: all 200ms;
}`, hint: { en: 'You need `transition`.', hi: 'Isme `transition` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The window** (`.window`): every change takes 200 milliseconds.', hi: '**Khaali jagah bharo.** **Khidki** (`.window`): har badlaav 200 millisecond le.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `.window {
  ___: all 200ms;
}`, test: 'return sheet(".window {\\n  transition: all 200ms;\\n}");', solution: `.window {
  transition: all 200ms;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The crate** (`.crate`): every change takes half a second.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Peti** (`.crate`): har badlaav aadha second le.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `.crate {
  transition: all 0.5s;`, test: 'return sheet(".crate {\\n  transition: all 0.5s;\\n}");', solution: `.crate {
  transition: all 0.5s;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The poster (\`.poster\`): every change takes half a second
- The lunch box (\`.lunchbox\`): the box is turned by a quarter of a round`, hi: `**Do ek saath.**

- Poster (\`.poster\`): har badlaav aadha second le
- Tiffin (\`.lunchbox\`): box chauthai chakkar ghooma` }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".poster {\\n  transition: all 0.5s;\\n}\\n.lunchbox {\\n  rotate: 0.25turn;\\n}");', solution: `.poster {
  transition: all 0.5s;
}
.lunchbox {
  rotate: 0.25turn;
}` } },
    { quiz: [{ q: { en: 'How much is 1in on the screen?', hi: 'Screen par 1in kitna?' }, options: [{ en: 'Exactly one inch on your ruler', hi: 'Tumhare scale par bilkul ek inch' }, '96px', '72px'], answer: 1, why: { en: 'On screens, all these units are calculated from the pixel: 96 for an inch.', hi: 'Screen par ye saare unit pixel se: ek inch 96.' } }] },
  ],
};
