export default {
  id: 'each-side-alone',
  title: { en: 'One side, one word', hi: 'Ek side, ek shabd' },
  blocks: [
    { en: 'Every edge has three properties of its own: `…-width`, `…-style`, `…-color`. Most of the time you write `border-top: 3px solid red`. But when only one thing should change (on hover only the colour), the single word is better: the rest stays.', hi: 'Har kinare ki teen apni property: `…-width`, `…-style`, `…-color`. Aam taur par `border-top: 3px solid red`. Par sirf ek cheez badalni ho (hover par sirf rang) to akela shabd behtar: baaki wahi rehta hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { border: 2px solid gray; border-top-width: 10px; }
.two {
  border: 4px solid gray;
  border-right-color: crimson;
}
.three {
  border: 4px solid gray;
  border-bottom-style: dashed;
}
.four {
  border: 4px solid gray;
  border-left-style: none;
}
.five {
  border: 3px solid teal;
  border-bottom-width: 9px;
}
.six {
  border: 5px solid;
  border-top-color: gold;
  border-left-color: gold;
}
.seven {
  border: 5px solid navy;
  border-top-style: dotted;
  border-right-style: dotted;
}
.eight {
  border: 1px solid;
  border-left-width: 12px;
  border-right-width: 12px;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<main class="show">
<section>
  <code>border: 2px solid gray; border-top-width: 10px</code>
  <div class="gift one">Open me</div>
</section>
<section>
  <code>border: 4px solid gray; border-right-color: crimson</code>
  <div class="gift two">Open me</div>
</section>
<section>
  <code>border: 4px solid gray; border-bottom-style: dashed</code>
  <div class="gift three">Open me</div>
</section>
<section>
  <code>border: 4px solid gray; border-left-style: none</code>
  <div class="gift four">Open me</div>
</section>
<section>
  <code>border: 3px solid teal; border-bottom-width: 9px</code>
  <div class="gift five">Open me</div>
</section>
<section>
  <code>border: 5px solid; border-top-color: gold; border-left-color: gold</code>
  <div class="gift six">Open me</div>
</section>
<section>
  <code>border: 5px solid navy; border-top-style: dotted; border-right-style: dotted</code>
  <div class="gift seven">Open me</div>
</section>
<section>
  <code>border: 1px solid; border-left-width: 12px; border-right-width: 12px</code>
  <div class="gift eight">Open me</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`border: 2px solid gray; border-top-width: 10px\` | grey border, but the upper edge is 10 pixels thick |
| \`border: 4px solid gray; border-right-color: crimson\` | grey border, the right edge red |
| \`border: 4px solid gray; border-bottom-style: dashed\` | grey border, dashed below |
| \`border: 4px solid gray; border-left-style: none\` | a border that is open on the left |
| \`border: 3px solid teal; border-bottom-width: 9px\` | a teal border with a thick foot of 9 pixels |
| \`border: 5px solid; border-top-color: gold; border-left-color: gold\` | golden light from top left |
| \`border: 5px solid navy; border-top-style: dotted; border-right-style: dotted\` | navy border, dotted above and at the right |
| \`border: 1px solid; border-left-width: 12px; border-right-width: 12px\` | thin above and below, 12 pixels at the sides |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`border: 2px solid gray; border-top-width: 10px\` | grey border, upar ka kinara 10 pixel mota |
| \`border: 4px solid gray; border-right-color: crimson\` | grey border, right kinara laal |
| \`border: 4px solid gray; border-bottom-style: dashed\` | grey border, neeche dashed |
| \`border: 4px solid gray; border-left-style: none\` | left mein khula border |
| \`border: 3px solid teal; border-bottom-width: 9px\` | teal border, neeche 9 pixel mota |
| \`border: 5px solid; border-top-color: gold; border-left-color: gold\` | upar left se sunehri roshni |
| \`border: 5px solid navy; border-top-style: dotted; border-right-style: dotted\` | navy border, upar aur right dotted |
| \`border: 1px solid; border-left-width: 12px; border-right-width: 12px\` | upar neeche patla, side mein 12 pixel |` },
    { quiz: [{ q: { en: 'What does `border: 2px solid gray; border-top-width: 10px` do?', hi: '`border: 2px solid gray; border-top-width: 10px` kya karta hai?' }, options: [{ en: 'Grey border, the right edge red', hi: 'Grey border, right kinara laal' }, { en: 'Grey border, dashed below', hi: 'Grey border, neeche dashed' }, { en: 'A border that is open on the left', hi: 'Left mein khula border' }, { en: 'Grey border, but the upper edge is 10 pixels thick', hi: 'Grey border, upar ka kinara 10 pixel mota' }], answer: 3, why: { en: '`border: 2px solid gray; border-top-width: 10px`: grey border, but the upper edge is 10 pixels thick.', hi: '`border: 2px solid gray; border-top-width: 10px`: grey border, upar ka kinara 10 pixel mota.' } }, { q: { en: 'Which line do you need for this: a border that is open on the left?', hi: 'Iske liye kaunsi line: left mein khula border?' }, options: ['border: 3px solid teal; border-bottom-width: 9px', 'border: 5px solid; border-top-color: gold; border-left-color: gold', 'border: 5px solid navy; border-top-style: dotted; border-right-style: dotted', 'border: 4px solid gray; border-left-style: none'], answer: 3, why: { en: '`border: 4px solid gray; border-left-style: none` is the one. A border that is open on the left.', hi: '`border: 4px solid gray; border-left-style: none` sahi hai. Left mein khula border.' } }] },
    { exercise: { task: { en: '**The ticket** (`.ticket`): grey border, but the upper edge is 10 pixels thick. You need `border`, `border-top-width`.', hi: '**Ticket** (`.ticket`): grey border, upar ka kinara 10 pixel mota. Isme `border`, `border-top-width` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  border: 2px solid gray;\\n  border-top-width: 10px;\\n}");', solution: `.ticket {
  border: 2px solid gray;
  border-top-width: 10px;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): grey border, the right edge red. You need `border`, `border-right-color`.', hi: '**Neeli tile** (`.tile`): grey border, right kinara laal. Isme `border`, `border-right-color` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  border: 4px solid gray;\\n  border-right-color: crimson;\\n}");', solution: `.tile {
  border: 4px solid gray;
  border-right-color: crimson;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): grey border, dashed below. You need `border`, `border-bottom-style`.', hi: '**Dak ticket** (`.stamp`): grey border, neeche dashed. Isme `border`, `border-bottom-style` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  border: 4px solid gray;\\n  border-bottom-style: dashed;\\n}");', solution: `.stamp {
  border: 4px solid gray;
  border-bottom-style: dashed;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): a border that is open on the left. You need `border`, `border-left-style`.', hi: '**Badge** (`.badge`): left mein khula border. Isme `border`, `border-left-style` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  border: 4px solid gray;\\n  border-left-style: none;\\n}");', solution: `.badge {
  border: 4px solid gray;
  border-left-style: none;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): a teal border with a thick foot of 9 pixels.', hi: '**Daraaz** (`.drawer`): teal border, neeche 9 pixel mota.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  border: 3px solid teal;\\n  border-bottom-width: 9px;\\n}");', solution: `.drawer {
  border: 3px solid teal;
  border-bottom-width: 9px;
}`, hint: { en: 'You need `border`, `border-bottom-width`.', hi: 'Isme `border`, `border-bottom-width` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): golden light from top left.', hi: '**Postcard** (`.postcard`): upar left se sunehri roshni.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  border: 5px solid;\\n  border-top-color: gold;\\n  border-left-color: gold;\\n}");', solution: `.postcard {
  border: 5px solid;
  border-top-color: gold;
  border-left-color: gold;
}`, hint: { en: 'You need `border`, `border-top-color`, `border-left-color`.', hi: 'Isme `border`, `border-top-color`, `border-left-color` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): navy border, dotted above and at the right.', hi: '**Tray** (`.tray`): navy border, upar aur right dotted.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  border: 5px solid navy;\\n  border-top-style: dotted;\\n  border-right-style: dotted;\\n}");', solution: `.tray {
  border: 5px solid navy;
  border-top-style: dotted;
  border-right-style: dotted;
}`, hint: { en: 'You need `border`, `border-top-style`, `border-right-style`.', hi: 'Isme `border`, `border-top-style`, `border-right-style` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): thin above and below, 12 pixels at the sides.', hi: '**Khidki** (`.window`): upar neeche patla, side mein 12 pixel.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  border: 1px solid;\\n  border-left-width: 12px;\\n  border-right-width: 12px;\\n}");', solution: `.window {
  border: 1px solid;
  border-left-width: 12px;
  border-right-width: 12px;
}`, hint: { en: 'You need `border`, `border-left-width`, `border-right-width`.', hi: 'Isme `border`, `border-left-width`, `border-right-width` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The crate** (`.crate`): grey border, dashed below.', hi: '**Khaali jagah bharo.** **Peti** (`.crate`): grey border, neeche dashed.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `.crate {
  border: 4px solid gray;
  border-bottom-style: ___;
}`, test: 'return sheet(".crate {\\n  border: 4px solid gray;\\n  border-bottom-style: dashed;\\n}");', solution: `.crate {
  border: 4px solid gray;
  border-bottom-style: dashed;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The poster** (`.poster`): a teal border with a thick foot of 9 pixels.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Poster** (`.poster`): teal border, neeche 9 pixel mota.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  border: 3px solid teal;
  border-bottom-width: "9px";
}`, test: 'return sheet(".poster {\\n  border: 3px solid teal;\\n  border-bottom-width: 9px;\\n}");', solution: `.poster {
  border: 3px solid teal;
  border-bottom-width: 9px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The lunch box (\`.lunchbox\`): grey border, dashed below
- The gift box (\`.gift\`): golden light from top left`, hi: `**Do ek saath.**

- Tiffin (\`.lunchbox\`): grey border, neeche dashed
- Gift box (\`.gift\`): upar left se sunehri roshni` }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<div class="lunchbox">Lemon rice</div>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  border: 4px solid gray;\\n  border-bottom-style: dashed;\\n}\\n.gift {\\n  border: 5px solid;\\n  border-top-color: gold;\\n  border-left-color: gold;\\n}");', solution: `.lunchbox {
  border: 4px solid gray;
  border-bottom-style: dashed;
}
.gift {
  border: 5px solid;
  border-top-color: gold;
  border-left-color: gold;
}` } },
    { exercise: { task: { en: 'Tabs: every link has padding `10px`, no underline and a **see-through** line below: `border-bottom: 4px solid transparent`. Only its colour changes: `crimson` for `.on`. So nothing jumps.', hi: 'Tabs: har link padding `10px`, underline nahi, neeche **paardarshi** line: `border-bottom: 4px solid transparent`. Sirf rang badle: `.on` par `crimson`. Isliye kuch uchhalta nahi.' }, html: '<nav class="tabs"><a href="#a" class="on">Rooms</a><a href="#b">Food</a></nav>', starter: '', test: 'return sheet(".tabs a {\\n  padding: 10px;\\n  text-decoration: none;\\n  border-bottom: 4px solid transparent;\\n}\\n.tabs .on {\\n  border-bottom-color: crimson;\\n}");', solution: `.tabs a {
  padding: 10px;
  text-decoration: none;
  border-bottom: 4px solid transparent;
}
.tabs .on {
  border-bottom-color: crimson;
}` } },
  ],
};
