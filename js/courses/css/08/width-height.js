export default {
  id: 'width-height',
  title: { en: 'Width and height', hi: 'Chaudai aur oonchai' },
  blocks: [
    { en: 'Without a width a normal box is as wide as its parent, and as high as its content. Leave the **height** alone whenever you can: text grows, and a fixed height cuts it off. Better: `min-height`.', hi: 'Width na do to normal box parent jitna chauda aur content jitna ooncha. **Height** ko jitna ho sake chhodo: text badhta hai, fix height use kaat deti hai. Behtar: `min-height`.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { width: 220px; }
.two { max-width: 160px; }
.three { min-width: 260px; }
.four { height: 120px; }
.five { min-height: 140px; }
.six { max-height: 60px; overflow: auto; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; }
}
</style>
<main class="show">
<section>
  <code>width: 220px</code>
  <div class="tile one">Rain at four</div>
</section>
<section>
  <code>max-width: 160px</code>
  <div class="tile two">Rain at four</div>
</section>
<section>
  <code>min-width: 260px</code>
  <div class="tile three">Rain at four</div>
</section>
<section>
  <code>height: 120px</code>
  <div class="tile four">Rain at four</div>
</section>
<section>
  <code>min-height: 140px</code>
  <div class="tile five">Rain at four</div>
</section>
<section>
  <code>max-height: 60px; overflow: auto</code>
  <div class="tile six">Rain at four</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`width: 220px\` | the box is 220 pixels wide |
| \`max-width: 160px\` | the box is never wider than 160 pixels |
| \`min-width: 260px\` | the box is never narrower than 260 pixels |
| \`height: 120px\` | the box is exactly 120 pixels high |
| \`min-height: 140px\` | the box is at least 140 pixels high and grows with its content |
| \`max-height: 60px; overflow: auto\` | the box is at most 60 pixels high; what is more can be scrolled |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`width: 220px\` | box 220 pixel chauda |
| \`max-width: 160px\` | box 160 pixel se chauda kabhi nahi |
| \`min-width: 260px\` | box 260 pixel se patla kabhi nahi |
| \`height: 120px\` | box bilkul 120 pixel ooncha |
| \`min-height: 140px\` | box kam se kam 140 pixel ooncha, content ke saath badhe |
| \`max-height: 60px; overflow: auto\` | box zyada se zyada 60 pixel ooncha; baaki scroll ho |` },
    { quiz: [{ q: { en: 'What does `min-height: 140px` do?', hi: '`min-height: 140px` kya karta hai?' }, options: [{ en: 'The box is at most 60 pixels high; what is more can be scrolled', hi: 'Box zyada se zyada 60 pixel ooncha; baaki scroll ho' }, { en: 'The box is 220 pixels wide', hi: 'Box 220 pixel chauda' }, { en: 'The box is never wider than 160 pixels', hi: 'Box 160 pixel se chauda kabhi nahi' }, { en: 'The box is at least 140 pixels high and grows with its content', hi: 'Box kam se kam 140 pixel ooncha, content ke saath badhe' }], answer: 3, why: { en: '`min-height: 140px`: the box is at least 140 pixels high and grows with its content.', hi: '`min-height: 140px`: box kam se kam 140 pixel ooncha, content ke saath badhe.' } }, { q: { en: 'Which line do you need for this: the box is 220 pixels wide?', hi: 'Iske liye kaunsi line: box 220 pixel chauda?' }, options: ['max-width: 160px', 'min-width: 260px', 'height: 120px', 'width: 220px'], answer: 3, why: { en: '`width: 220px` is the one. The box is 220 pixels wide.', hi: '`width: 220px` sahi hai. Box 220 pixel chauda.' } }] },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the box is 220 pixels wide. You need `width`.', hi: '**Dak ticket** (`.stamp`): box 220 pixel chauda. Isme `width` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  width: 220px;\\n}");', solution: `.stamp {
  width: 220px;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the box is never wider than 160 pixels. You need `max-width`.', hi: '**Badge** (`.badge`): box 160 pixel se chauda kabhi nahi. Isme `max-width` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  max-width: 160px;\\n}");', solution: `.badge {
  max-width: 160px;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the box is never narrower than 260 pixels. You need `min-width`.', hi: '**Daraaz** (`.drawer`): box 260 pixel se patla kabhi nahi. Isme `min-width` lagega.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  min-width: 260px;\\n}");', solution: `.drawer {
  min-width: 260px;
}` } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): the box is exactly 120 pixels high.', hi: '**Postcard** (`.postcard`): box bilkul 120 pixel ooncha.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  height: 120px;\\n}");', solution: `.postcard {
  height: 120px;
}`, hint: { en: 'You need `height`.', hi: 'Isme `height` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): the box is at least 140 pixels high and grows with its content.', hi: '**Tray** (`.tray`): box kam se kam 140 pixel ooncha, content ke saath badhe.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  min-height: 140px;\\n}");', solution: `.tray {
  min-height: 140px;
}`, hint: { en: 'You need `min-height`.', hi: 'Isme `min-height` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): the box is at most 60 pixels high; what is more can be scrolled.', hi: '**Khidki** (`.window`): box zyada se zyada 60 pixel ooncha; baaki scroll ho.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  max-height: 60px;\\n  overflow: auto;\\n}");', solution: `.window {
  max-height: 60px;
  overflow: auto;
}`, hint: { en: 'You need `max-height`, `overflow`.', hi: 'Isme `max-height`, `overflow` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The crate** (`.crate`): the box is never narrower than 260 pixels.', hi: '**Khaali jagah bharo.** **Peti** (`.crate`): box 260 pixel se patla kabhi nahi.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `.crate {
  min-width: ___;
}`, test: 'return sheet(".crate {\\n  min-width: 260px;\\n}");', solution: `.crate {
  min-width: 260px;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The poster** (`.poster`): the box is exactly 120 pixels high.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Poster** (`.poster`): box bilkul 120 pixel ooncha.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `poster {
  height: 120px;
}`, test: 'return sheet(".poster {\\n  height: 120px;\\n}");', solution: `.poster {
  height: 120px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The lunch box (\`.lunchbox\`): the box is 220 pixels wide
- The gift box (\`.gift\`): the box is exactly 120 pixels high`, hi: `**Do ek saath.**

- Tiffin (\`.lunchbox\`): box 220 pixel chauda
- Gift box (\`.gift\`): box bilkul 120 pixel ooncha` }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; }
}
</style>
<div class="lunchbox">Lemon rice</div>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  width: 220px;\\n}\\n.gift {\\n  height: 120px;\\n}");', solution: `.lunchbox {
  width: 220px;
}
.gift {
  height: 120px;
}` } },
    { tip: { en: 'The best line for texts and pages: `max-width: 65ch; margin-inline: auto`. Not too wide, always in the middle, and on a phone it shrinks by itself.', hi: 'Text aur page ke liye sabse achhi line: `max-width: 65ch; margin-inline: auto`. Zyada chauda nahi, hamesha beech, phone par khud chhota.' } },
    { quiz: [{ q: { en: '`width: 500px; max-width: 100%` on a phone with 360 pixels. How wide?', hi: '360 pixel ke phone par `width: 500px; max-width: 100%`. Kitna chauda?' }, options: [{ en: '500 pixels', hi: '500 pixel' }, { en: '360 pixels', hi: '360 pixel' }, '0'], answer: 1, why: { en: '`max-width` always beats `width`.', hi: '`max-width` hamesha `width` se jeet-ta hai.' } }] },
  ],
};
