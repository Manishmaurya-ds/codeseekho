export default {
  id: 'resize-corner',
  title: { en: 'Let the visitor pull it: resize, zoom, field-sizing', hi: 'Visitor kheenche: resize, zoom, field-sizing' },
  blocks: [
    { en: 'A box with `overflow` other than `visible` can be pulled larger at its corner. Text boxes can always do that; often you want to forbid it or allow only one direction.', hi: 'Jis box ka `overflow` `visible` nahi, use kone se kheench kar bada kar sakte hain. Text box hamesha; aksar mana karna ya sirf ek disha deni hoti hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { overflow: auto; resize: both; }
.two { overflow: auto; resize: horizontal; }
.three { overflow: auto; resize: vertical; }
.four { zoom: 1.5; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>overflow: auto; resize: both</code>
  <div class="tile one">Rain at four</div>
</section>
<section>
  <code>overflow: auto; resize: horizontal</code>
  <div class="tile two">Rain at four</div>
</section>
<section>
  <code>overflow: auto; resize: vertical</code>
  <div class="tile three">Rain at four</div>
</section>
<section>
  <code>zoom: 1.5</code>
  <div class="tile four">Rain at four</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`overflow: auto; resize: both\` | the visitor can pull the box in both directions |
| \`overflow: auto; resize: horizontal\` | the box can only be pulled wider or narrower |
| \`overflow: auto; resize: vertical\` | the box can only be pulled higher or lower |
| \`zoom: 1.5\` | everything in the box is one and a half times as big, and the neighbours make room |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`overflow: auto; resize: both\` | visitor box ko dono taraf kheench sake |
| \`overflow: auto; resize: horizontal\` | box sirf chauda-patla ho sake |
| \`overflow: auto; resize: vertical\` | box sirf ooncha-neecha ho sake |
| \`zoom: 1.5\` | box mein sab dedh guna, padosi jagah dete hain |` },
    { tip: { en: `**New.** These browsers know it:

- \`zoom\`: Chrome 1+, Firefox 126+, Safari 3.1+

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`zoom\`: Chrome 1+, Firefox 126+, Safari 3.1+

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `overflow: auto; resize: horizontal` do?', hi: '`overflow: auto; resize: horizontal` kya karta hai?' }, options: [{ en: 'The box can only be pulled higher or lower', hi: 'Box sirf ooncha-neecha ho sake' }, { en: 'Everything in the box is one and a half times as big, and the neighbours make room', hi: 'Box mein sab dedh guna, padosi jagah dete hain' }, { en: 'The visitor can pull the box in both directions', hi: 'Visitor box ko dono taraf kheench sake' }, { en: 'The box can only be pulled wider or narrower', hi: 'Box sirf chauda-patla ho sake' }], answer: 3, why: { en: '`overflow: auto; resize: horizontal`: the box can only be pulled wider or narrower.', hi: '`overflow: auto; resize: horizontal`: box sirf chauda-patla ho sake.' } }, { q: { en: 'Which line do you need for this: the visitor can pull the box in both directions?', hi: 'Iske liye kaunsi line: visitor box ko dono taraf kheench sake?' }, options: ['overflow: auto; resize: horizontal', 'overflow: auto; resize: vertical', 'zoom: 1.5', 'overflow: auto; resize: both'], answer: 3, why: { en: '`overflow: auto; resize: both` is the one. The visitor can pull the box in both directions.', hi: '`overflow: auto; resize: both` sahi hai. Visitor box ko dono taraf kheench sake.' } }] },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the visitor can pull the box in both directions. You need `overflow`, `resize`.', hi: '**Dak ticket** (`.stamp`): visitor box ko dono taraf kheench sake. Isme `overflow`, `resize` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  overflow: auto;\\n  resize: both;\\n}");', solution: `.stamp {
  overflow: auto;
  resize: both;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the box can only be pulled wider or narrower. You need `overflow`, `resize`.', hi: '**Badge** (`.badge`): box sirf chauda-patla ho sake. Isme `overflow`, `resize` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  overflow: auto;\\n  resize: horizontal;\\n}");', solution: `.badge {
  overflow: auto;
  resize: horizontal;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the box can only be pulled higher or lower.', hi: '**Daraaz** (`.drawer`): box sirf ooncha-neecha ho sake.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  overflow: auto;\\n  resize: vertical;\\n}");', solution: `.drawer {
  overflow: auto;
  resize: vertical;
}`, hint: { en: 'You need `overflow`, `resize`.', hi: 'Isme `overflow`, `resize` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): everything in the box is one and a half times as big, and the neighbours make room.', hi: '**Postcard** (`.postcard`): box mein sab dedh guna, padosi jagah dete hain.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  zoom: 1.5;\\n}");', solution: `.postcard {
  zoom: 1.5;
}`, hint: { en: 'You need `zoom`.', hi: 'Isme `zoom` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The tray** (`.tray`): everything in the box is one and a half times as big, and the neighbours make room.', hi: '**Khaali jagah bharo.** **Tray** (`.tray`): box mein sab dedh guna, padosi jagah dete hain.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: `.tray {
  ___: 1.5;
}`, test: 'return sheet(".tray {\\n  zoom: 1.5;\\n}");', solution: `.tray {
  zoom: 1.5;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The window** (`.window`): the box can only be pulled wider or narrower.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Khidki** (`.window`): box sirf chauda-patla ho sake.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `window {
  overflow: auto;
  resize: horizontal;
}`, test: 'return sheet(".window {\\n  overflow: auto;\\n  resize: horizontal;\\n}");', solution: `.window {
  overflow: auto;
  resize: horizontal;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The crate (\`.crate\`): the visitor can pull the box in both directions
- The poster (\`.poster\`): everything in the box is one and a half times as big, and the neighbours make room`, hi: `**Do ek saath.**

- Peti (\`.crate\`): visitor box ko dono taraf kheench sake
- Poster (\`.poster\`): box mein sab dedh guna, padosi jagah dete hain` }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>
<div class="poster">Swap your old books</div>`, starter: '', test: 'return sheet(".crate {\\n  overflow: auto;\\n  resize: both;\\n}\\n.poster {\\n  zoom: 1.5;\\n}");', solution: `.crate {
  overflow: auto;
  resize: both;
}
.poster {
  zoom: 1.5;
}` } },
    { exercise: { task: { en: 'The text box grows with its text, without JavaScript: `field-sizing: content`. And nobody should pull it: `resize: none`.', hi: 'Text box apne text ke saath badhe, bina JavaScript: `field-sizing: content`. Aur koi kheenche nahi: `resize: none`.' }, html: `<textarea class="msg" rows="2">Grow with me</textarea>
<input class="name" value="Asha">`, starter: '', test: 'return sheet(".msg {\\n  field-sizing: content;\\n  resize: none;\\n}");', solution: `.msg {
  field-sizing: content;
  resize: none;
}` } },
    { exercise: { task: { en: 'The field for the name also follows its text, but it is at least `120px` wide.', hi: 'Naam wali field bhi text ke saath, par kam se kam `120px`.' }, html: `<textarea class="msg" rows="2">Grow with me</textarea>
<input class="name" value="Asha">`, starter: '', test: 'return sheet(".name {\\n  field-sizing: content;\\n  min-width: 120px;\\n}");', solution: `.name {
  field-sizing: content;
  min-width: 120px;
}` } },
  ],
};
