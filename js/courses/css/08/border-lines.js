export default {
  id: 'border-lines',
  title: { en: 'The edge: border', hi: 'Kinara: border' },
  blocks: [
    { en: '`border: width style colour`. Without a **style** there is no border at all, that is the most common mistake. The styles: `solid`, `dashed`, `dotted`, `double`, and the old 3D ones `groove`, `ridge`, `inset`, `outset`.', hi: '`border: chaudai style rang`. **Style** ke bina border hota hi nahi, sabse aam galti. Styles: `solid`, `dashed`, `dotted`, `double`, aur purane 3D wale `groove`, `ridge`, `inset`, `outset`.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { border: 3px solid teal; }
.two { border: 4px dashed crimson; }
.three { border: 6px double navy; }
.four { border-bottom: 5px solid orange; }
.five { border-left: 8px solid crimson; }
.six {
  border-style: solid;
  border-width: 1px 4px;
  border-color: seagreen;
}
.seven {
  border: 2px solid;
  border-color: red green blue gold;
}
.eight {
  border-top: 4px dotted purple;
  border-right: 0;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<main class="show">
<section>
  <code>border: 3px solid teal</code>
  <div class="lunchbox one">Lemon rice</div>
</section>
<section>
  <code>border: 4px dashed crimson</code>
  <div class="lunchbox two">Lemon rice</div>
</section>
<section>
  <code>border: 6px double navy</code>
  <div class="lunchbox three">Lemon rice</div>
</section>
<section>
  <code>border-bottom: 5px solid orange</code>
  <div class="lunchbox four">Lemon rice</div>
</section>
<section>
  <code>border-left: 8px solid crimson</code>
  <div class="lunchbox five">Lemon rice</div>
</section>
<section>
  <code>border-style: solid; border-width: 1px 4px; border-color: seagreen</code>
  <div class="lunchbox six">Lemon rice</div>
</section>
<section>
  <code>border: 2px solid; border-color: red green blue gold</code>
  <div class="lunchbox seven">Lemon rice</div>
</section>
<section>
  <code>border-top: 4px dotted purple; border-right: 0</code>
  <div class="lunchbox eight">Lemon rice</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`border: 3px solid teal\` | there is a \`teal\` line of 3 pixels all around |
| \`border: 4px dashed crimson\` | there is a line of \`crimson\` dashes, 4 pixels thick |
| \`border: 6px double navy\` | there are two thin \`navy\` lines, 6 pixels together |
| \`border-bottom: 5px solid orange\` | only below there is an \`orange\` line of 5 pixels |
| \`border-left: 8px solid crimson\` | only on the left there is a \`crimson\` bar of 8 pixels |
| \`border-style: solid; border-width: 1px 4px; border-color: seagreen\` | solid \`seagreen\` lines: 1 pixel above and below, 4 at the sides |
| \`border: 2px solid; border-color: red green blue gold\` | a line of 2 pixels, clockwise \`red\`, \`green\`, \`blue\`, \`gold\` |
| \`border-top: 4px dotted purple; border-right: 0\` | above there are \`purple\` dots of 4 pixels, on the right nothing |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`border: 3px solid teal\` | charon taraf 3 pixel ki \`teal\` line |
| \`border: 4px dashed crimson\` | \`crimson\` dash ki line, 4 pixel moti |
| \`border: 6px double navy\` | do patli \`navy\` lines, kul 6 pixel |
| \`border-bottom: 5px solid orange\` | sirf neeche 5 pixel ki \`orange\` line |
| \`border-left: 8px solid crimson\` | sirf left mein 8 pixel ki \`crimson\` patti |
| \`border-style: solid; border-width: 1px 4px; border-color: seagreen\` | thos \`seagreen\` lines: upar-neeche 1 pixel, side mein 4 |
| \`border: 2px solid; border-color: red green blue gold\` | 2 pixel ki line, ghadi ki disha mein \`red\`, \`green\`, \`blue\`, \`gold\` |
| \`border-top: 4px dotted purple; border-right: 0\` | upar 4 pixel ke \`purple\` dots, right mein kuch nahi |` },
    { quiz: [{ q: { en: 'What does `border: 4px dashed crimson` do?', hi: '`border: 4px dashed crimson` kya karta hai?' }, options: [{ en: 'Only below there is an `orange` line of 5 pixels', hi: 'Sirf neeche 5 pixel ki `orange` line' }, { en: 'Solid `seagreen` lines: 1 pixel above and below, 4 at the sides', hi: 'Thos `seagreen` lines: upar-neeche 1 pixel, side mein 4' }, { en: 'Above there are `purple` dots of 4 pixels, on the right nothing', hi: 'Upar 4 pixel ke `purple` dots, right mein kuch nahi' }, { en: 'There is a line of `crimson` dashes, 4 pixels thick', hi: '`crimson` dash ki line, 4 pixel moti' }], answer: 3, why: { en: '`border: 4px dashed crimson`: there is a line of `crimson` dashes, 4 pixels thick.', hi: '`border: 4px dashed crimson`: `crimson` dash ki line, 4 pixel moti.' } }, { q: { en: 'Which line do you need for this: there is a `teal` line of 3 pixels all around?', hi: 'Iske liye kaunsi line: charon taraf 3 pixel ki `teal` line?' }, options: ['border: 6px double navy', 'border-left: 8px solid crimson', 'border: 2px solid; border-color: red green blue gold', 'border: 3px solid teal'], answer: 3, why: { en: '`border: 3px solid teal` is the one. There is a `teal` line of 3 pixels all around.', hi: '`border: 3px solid teal` sahi hai. Charon taraf 3 pixel ki `teal` line.' } }] },
    { exercise: { task: { en: '**The gift box** (`.gift`): there is a `teal` line of 3 pixels all around. You need `border`.', hi: '**Gift box** (`.gift`): charon taraf 3 pixel ki `teal` line. Isme `border` lagega.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".gift {\\n  border: 3px solid teal;\\n}");', solution: `.gift {
  border: 3px solid teal;
}` } },
    { exercise: { task: { en: '**The ticket** (`.ticket`): there is a line of `crimson` dashes, 4 pixels thick. You need `border`.', hi: '**Ticket** (`.ticket`): `crimson` dash ki line, 4 pixel moti. Isme `border` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  border: 4px dashed crimson;\\n}");', solution: `.ticket {
  border: 4px dashed crimson;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): there are two thin `navy` lines, 6 pixels together. You need `border`.', hi: '**Neeli tile** (`.tile`): do patli `navy` lines, kul 6 pixel. Isme `border` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  border: 6px double navy;\\n}");', solution: `.tile {
  border: 6px double navy;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): only below there is an `orange` line of 5 pixels. You need `border-bottom`.', hi: '**Dak ticket** (`.stamp`): sirf neeche 5 pixel ki `orange` line. Isme `border-bottom` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  border-bottom: 5px solid orange;\\n}");', solution: `.stamp {
  border-bottom: 5px solid orange;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): only on the left there is a `crimson` bar of 8 pixels.', hi: '**Badge** (`.badge`): sirf left mein 8 pixel ki `crimson` patti.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  border-left: 8px solid crimson;\\n}");', solution: `.badge {
  border-left: 8px solid crimson;
}`, hint: { en: 'You need `border-left`.', hi: 'Isme `border-left` lagega.' } } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): solid `seagreen` lines: 1 pixel above and below, 4 at the sides.', hi: '**Daraaz** (`.drawer`): thos `seagreen` lines: upar-neeche 1 pixel, side mein 4.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  border-style: solid;\\n  border-width: 1px 4px;\\n  border-color: seagreen;\\n}");', solution: `.drawer {
  border-style: solid;
  border-width: 1px 4px;
  border-color: seagreen;
}`, hint: { en: 'You need `border-style`, `border-width`, `border-color`.', hi: 'Isme `border-style`, `border-width`, `border-color` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): a line of 2 pixels, clockwise `red`, `green`, `blue`, `gold`.', hi: '**Postcard** (`.postcard`): 2 pixel ki line, ghadi ki disha mein `red`, `green`, `blue`, `gold`.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  border: 2px solid;\\n  border-color: red green blue gold;\\n}");', solution: `.postcard {
  border: 2px solid;
  border-color: red green blue gold;
}`, hint: { en: 'You need `border`, `border-color`.', hi: 'Isme `border`, `border-color` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): above there are `purple` dots of 4 pixels, on the right nothing.', hi: '**Tray** (`.tray`): upar 4 pixel ke `purple` dots, right mein kuch nahi.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  border-top: 4px dotted purple;\\n  border-right: 0;\\n}");', solution: `.tray {
  border-top: 4px dotted purple;
  border-right: 0;
}`, hint: { en: 'You need `border-top`, `border-right`.', hi: 'Isme `border-top`, `border-right` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The window** (`.window`): there are two thin `navy` lines, 6 pixels together.', hi: '**Khaali jagah bharo.** **Khidki** (`.window`): do patli `navy` lines, kul 6 pixel.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `.window {
  ___: 6px double navy;
}`, test: 'return sheet(".window {\\n  border: 6px double navy;\\n}");', solution: `.window {
  border: 6px double navy;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The crate** (`.crate`): only on the left there is a `crimson` bar of 8 pixels.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Peti** (`.crate`): sirf left mein 8 pixel ki `crimson` patti.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `.crate {
  border-left = 8px solid crimson;
}`, test: 'return sheet(".crate {\\n  border-left: 8px solid crimson;\\n}");', solution: `.crate {
  border-left: 8px solid crimson;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The poster (\`.poster\`): there is a \`teal\` line of 3 pixels all around
- The lunch box (\`.lunchbox\`): a line of 2 pixels, clockwise \`red\`, \`green\`, \`blue\`, \`gold\``, hi: `**Do ek saath.**

- Poster (\`.poster\`): charon taraf 3 pixel ki \`teal\` line
- Tiffin (\`.lunchbox\`): 2 pixel ki line, ghadi ki disha mein \`red\`, \`green\`, \`blue\`, \`gold\`` }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="poster">Swap your old books</div>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".poster {\\n  border: 3px solid teal;\\n}\\n.lunchbox {\\n  border: 2px solid;\\n  border-color: red green blue gold;\\n}");', solution: `.poster {
  border: 3px solid teal;
}
.lunchbox {
  border: 2px solid;
  border-color: red green blue gold;
}` } },
    { quiz: [{ q: { en: '`border: 3px red` shows nothing. Why?', hi: '`border: 3px red` kuch nahi dikhata. Kyun?' }, options: [{ en: 'The style is missing', hi: 'Style nahi hai' }, { en: '3 pixels are too thin', hi: '3 pixel bahut patla' }, { en: '`red` must stand first', hi: '`red` pehle aana chahiye' }], answer: 0, why: { en: 'Without `solid` or another style the border has the style `none`.', hi: '`solid` ya kisi style ke bina border ka style `none` hai.' } }] },
    { title: { en: 'A triangle made of borders', hi: 'Border se bana trikon' }, code: `<style>
  .arrow {
    width: 0;
    height: 0;
    border-left: 40px solid transparent;
    border-right: 40px solid transparent;
    border-bottom: 60px solid crimson;
  }
</style>
<div class="arrow"></div>`, lang: 'html' },
    { how: { en: 'Borders meet in slanted lines. If the box itself has no size, only these slanted parts are left. Two of them are see-through, one is red: a triangle.', hi: 'Border tirchhi lines mein milte hain. Box ka apna size zero ho to sirf tirchhe hisse bachte hain. Do paardarshi, ek laal: trikon.' } },
  ],
};
