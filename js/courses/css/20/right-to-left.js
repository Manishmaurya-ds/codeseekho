export default {
  id: 'right-to-left',
  title: { en: 'Pages for Arabic, Urdu and Hebrew', hi: 'Arabi, Urdu, Hebrew ke page' },
  blocks: [
    { en: 'With `dir="rtl"` in the HTML the whole page turns round: flex, grid and tables by themselves. What does not turn: `left`, `right`, `margin-left`. So write **start** and **end**, and it is right in every language.', hi: 'HTML mein `dir="rtl"` se poora page ulat-ta hai: flex, grid, table apne aap. Nahi ulat-te: `left`, `right`, `margin-left`. Isliye **start** aur **end** likho, har bhasha mein sahi.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { border-inline-start: 6px solid crimson; }
.two { border-inline-end: 4px dotted navy; }
.three { border-block-start: 5px double teal; }
.four { border-block: 3px dashed orange; }
.five {
  border-inline: 2px solid;
  border-inline-color: teal;
}
.six {
  border-inline-style: dotted;
  border-inline-width: 5px;
}
.seven {
  border-block-style: solid;
  border-block-width: 4px;
  border-block-color: gold;
}
.eight {
  border-block-end-style: solid;
  border-block-end-width: 3px;
  border-block-end-color: tomato;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>border-inline-start: 6px solid crimson</code>
  <div class="lunchbox one">Lemon rice</div>
</section>
<section>
  <code>border-inline-end: 4px dotted navy</code>
  <div class="lunchbox two">Lemon rice</div>
</section>
<section>
  <code>border-block-start: 5px double teal</code>
  <div class="lunchbox three">Lemon rice</div>
</section>
<section>
  <code>border-block: 3px dashed orange</code>
  <div class="lunchbox four">Lemon rice</div>
</section>
<section>
  <code>border-inline: 2px solid; border-inline-color: teal</code>
  <div class="lunchbox five">Lemon rice</div>
</section>
<section>
  <code>border-inline-style: dotted; border-inline-width: 5px</code>
  <div class="lunchbox six">Lemon rice</div>
</section>
<section>
  <code>border-block-style: solid; border-block-width: 4px; border-block-color: gold</code>
  <div class="lunchbox seven">Lemon rice</div>
</section>
<section>
  <code>border-block-end-style: solid; border-block-end-width: 3px; border-block-end-color: tomato</code>
  <div class="lunchbox eight">Lemon rice</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`border-inline-start: 6px solid crimson\` | a thick line where the reading begins |
| \`border-inline-end: 4px dotted navy\` | a dotted line where the reading ends |
| \`border-block-start: 5px double teal\` | a double line above |
| \`border-block: 3px dashed orange\` | dashed lines above and below |
| \`border-inline: 2px solid; border-inline-color: teal\` | lines at both sides, coloured \`teal\` |
| \`border-inline-style: dotted; border-inline-width: 5px\` | dotted sides, 5 pixels wide |
| \`border-block-style: solid; border-block-width: 4px; border-block-color: gold\` | golden lines above and below, 4 pixels |
| \`border-block-end-style: solid; border-block-end-width: 3px; border-block-end-color: tomato\` | one red line below, in three words: style, width 3 pixels, colour tomato |
| \`border-inline-start-style: solid; border-inline-start-width: 8px; border-inline-start-color: seagreen\` | a thick green line at the start: 8 pixels, seagreen |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`border-inline-start: 6px solid crimson\` | jahan padhna shuru wahan moti line |
| \`border-inline-end: 4px dotted navy\` | jahan padhna khatam wahan dotted line |
| \`border-block-start: 5px double teal\` | upar double line |
| \`border-block: 3px dashed orange\` | upar neeche dashed |
| \`border-inline: 2px solid; border-inline-color: teal\` | dono side line, rang \`teal\` |
| \`border-inline-style: dotted; border-inline-width: 5px\` | dotted side, 5 pixel |
| \`border-block-style: solid; border-block-width: 4px; border-block-color: gold\` | upar neeche sunehri lines, 4 pixel |
| \`border-block-end-style: solid; border-block-end-width: 3px; border-block-end-color: tomato\` | neeche laal line, teen shabd: style, 3 pixel, tomato |
| \`border-inline-start-style: solid; border-inline-start-width: 8px; border-inline-start-color: seagreen\` | shuru mein moti hari line: 8 pixel, seagreen |` },
    { quiz: [{ q: { en: 'What does `border-inline-style: dotted; border-inline-width: 5px` do?', hi: '`border-inline-style: dotted; border-inline-width: 5px` kya karta hai?' }, options: [{ en: 'Dotted sides, 5 pixels wide', hi: 'Dotted side, 5 pixel' }, { en: 'Golden lines above and below, 4 pixels', hi: 'Upar neeche sunehri lines, 4 pixel' }, { en: 'One red line below, in three words: style, width 3 pixels, colour tomato', hi: 'Neeche laal line, teen shabd: style, 3 pixel, tomato' }, { en: 'A thick green line at the start: 8 pixels, seagreen', hi: 'Shuru mein moti hari line: 8 pixel, seagreen' }], answer: 0, why: { en: '`border-inline-style: dotted; border-inline-width: 5px`: dotted sides, 5 pixels wide.', hi: '`border-inline-style: dotted; border-inline-width: 5px`: dotted side, 5 pixel.' } }, { q: { en: 'Which line do you need for this: one red line below, in three words: style, width 3 pixels, colour tomato?', hi: 'Iske liye kaunsi line: neeche laal line, teen shabd: style, 3 pixel, tomato?' }, options: ['border-block-end-style: solid; border-block-end-width: 3px; border-block-end-color: tomato', 'border-inline-start-style: solid; border-inline-start-width: 8px; border-inline-start-color: seagreen', 'border-inline-start: 6px solid crimson', 'border-inline-end: 4px dotted navy'], answer: 0, why: { en: '`border-block-end-style: solid; border-block-end-width: 3px; border-block-end-color: tomato` is the one. One red line below, in three words: style, width 3 pixels, colour tomato.', hi: '`border-block-end-style: solid; border-block-end-width: 3px; border-block-end-color: tomato` sahi hai. Neeche laal line, teen shabd: style, 3 pixel, tomato.' } }] },
    { exercise: { task: { en: '**The gift box** (`.gift`): a thick line where the reading begins. You need `border-inline-start`.', hi: '**Gift box** (`.gift`): jahan padhna shuru wahan moti line. Isme `border-inline-start` lagega.' }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".gift {\\n  border-inline-start: 6px solid crimson;\\n}");', solution: `.gift {
  border-inline-start: 6px solid crimson;
}` } },
    { exercise: { task: { en: '**The ticket** (`.ticket`): a dotted line where the reading ends. You need `border-inline-end`.', hi: '**Ticket** (`.ticket`): jahan padhna khatam wahan dotted line. Isme `border-inline-end` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  border-inline-end: 4px dotted navy;\\n}");', solution: `.ticket {
  border-inline-end: 4px dotted navy;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): a double line above. You need `border-block-start`.', hi: '**Neeli tile** (`.tile`): upar double line. Isme `border-block-start` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  border-block-start: 5px double teal;\\n}");', solution: `.tile {
  border-block-start: 5px double teal;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): dashed lines above and below. You need `border-block`.', hi: '**Dak ticket** (`.stamp`): upar neeche dashed. Isme `border-block` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  border-block: 3px dashed orange;\\n}");', solution: `.stamp {
  border-block: 3px dashed orange;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): lines at both sides, coloured `teal`. You need `border-inline`, `border-inline-color`.', hi: '**Badge** (`.badge`): dono side line, rang `teal`. Isme `border-inline`, `border-inline-color` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  border-inline: 2px solid;\\n  border-inline-color: teal;\\n}");', solution: `.badge {
  border-inline: 2px solid;
  border-inline-color: teal;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): dotted sides, 5 pixels wide.', hi: '**Daraaz** (`.drawer`): dotted side, 5 pixel.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  border-inline-style: dotted;\\n  border-inline-width: 5px;\\n}");', solution: `.drawer {
  border-inline-style: dotted;
  border-inline-width: 5px;
}`, hint: { en: 'You need `border-inline-style`, `border-inline-width`.', hi: 'Isme `border-inline-style`, `border-inline-width` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): golden lines above and below, 4 pixels.', hi: '**Postcard** (`.postcard`): upar neeche sunehri lines, 4 pixel.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  border-block-style: solid;\\n  border-block-width: 4px;\\n  border-block-color: gold;\\n}");', solution: `.postcard {
  border-block-style: solid;
  border-block-width: 4px;
  border-block-color: gold;
}`, hint: { en: 'You need `border-block-style`, `border-block-width`, `border-block-color`.', hi: 'Isme `border-block-style`, `border-block-width`, `border-block-color` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): one red line below, in three words: style, width 3 pixels, colour tomato.', hi: '**Tray** (`.tray`): neeche laal line, teen shabd: style, 3 pixel, tomato.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  border-block-end-style: solid;\\n  border-block-end-width: 3px;\\n  border-block-end-color: tomato;\\n}");', solution: `.tray {
  border-block-end-style: solid;
  border-block-end-width: 3px;
  border-block-end-color: tomato;
}`, hint: { en: 'You need `border-block-end-style`, `border-block-end-width`, `border-block-end-color`.', hi: 'Isme `border-block-end-style`, `border-block-end-width`, `border-block-end-color` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): a thick green line at the start: 8 pixels, seagreen.', hi: '**Khidki** (`.window`): shuru mein moti hari line: 8 pixel, seagreen.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  border-inline-start-style: solid;\\n  border-inline-start-width: 8px;\\n  border-inline-start-color: seagreen;\\n}");', solution: `.window {
  border-inline-start-style: solid;
  border-inline-start-width: 8px;
  border-inline-start-color: seagreen;
}`, hint: { en: 'You need `border-inline-start-style`, `border-inline-start-width`, `border-inline-start-color`.', hi: 'Isme `border-inline-start-style`, `border-inline-start-width`, `border-inline-start-color` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The crate** (`.crate`): a thick green line at the start: 8 pixels, seagreen.', hi: '**Khaali jagah bharo.** **Peti** (`.crate`): shuru mein moti hari line: 8 pixel, seagreen.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `.crate {
  border-inline-start-style: solid;
  border-inline-start-width: 8px;
  border-inline-start-color: ___;
}`, test: 'return sheet(".crate {\\n  border-inline-start-style: solid;\\n  border-inline-start-width: 8px;\\n  border-inline-start-color: seagreen;\\n}");', solution: `.crate {
  border-inline-start-style: solid;
  border-inline-start-width: 8px;
  border-inline-start-color: seagreen;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The poster** (`.poster`): dotted sides, 5 pixels wide.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Poster** (`.poster`): dotted side, 5 pixel.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  border-inline-style: dotted;
  borer-inline-width: 5px;
}`, test: 'return sheet(".poster {\\n  border-inline-style: dotted;\\n  border-inline-width: 5px;\\n}");', solution: `.poster {
  border-inline-style: dotted;
  border-inline-width: 5px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The lunch box (\`.lunchbox\`): lines at both sides, coloured \`teal\`
- The gift box (\`.gift\`): a thick line where the reading begins`, hi: `**Do ek saath.**

- Tiffin (\`.lunchbox\`): dono side line, rang \`teal\`
- Gift box (\`.gift\`): jahan padhna shuru wahan moti line` }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  border-inline: 2px solid;\\n  border-inline-color: teal;\\n}\\n.gift {\\n  border-inline-start: 6px solid crimson;\\n}");', solution: `.lunchbox {
  border-inline: 2px solid;
  border-inline-color: teal;
}
.gift {
  border-inline-start: 6px solid crimson;
}` } },
    { exercise: { task: { en: 'The arrow must point the other way in such pages: `.arrow` with `display: inline-block`, and for `:dir(rtl)` `scale: -1 1`: `.arrow:dir(rtl)`.', hi: 'Aise page mein teer ulta ho: `.arrow` `display: inline-block`, `:dir(rtl)` par `scale: -1 1`: `.arrow:dir(rtl)`.' }, html: '<main dir="rtl" lang="ar"><p class="q">مرحبا</p><button class="next">التالي <span class="arrow">→</span></button></main>', starter: '', test: 'return sheet(".arrow {\\n  display: inline-block;\\n}\\n.arrow:dir(rtl) {\\n  scale: -1 1;\\n}");', solution: `.arrow {
  display: inline-block;
}
.arrow:dir(rtl) {
  scale: -1 1;
}` } },
    { exercise: { task: { en: 'Repair the old line: this quote has its bar on the wrong side in Arabic.', hi: 'Purani line theek karo: Arabic mein is quote ki line galat side hai.' }, html: '<main dir="rtl" lang="ar"><p class="q">مرحبا</p><button class="next">التالي <span class="arrow">→</span></button></main>', starter: `.q {
  border-left: 5px solid gold;
  padding-left: 16px;
  text-align: left;
}`, test: 'return sheet(".q {\\n  border-inline-start: 5px solid gold;\\n  padding-inline-start: 16px;\\n  text-align: start;\\n}") && ck(["loose",["!src:/left/","Use the words with start, not left","left nahi, start wale shabd"]]);', solution: `.q {
  border-inline-start: 5px solid gold;
  padding-inline-start: 16px;
  text-align: start;
}` } },
  ],
};
