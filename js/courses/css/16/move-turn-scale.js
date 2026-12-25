export default {
  id: 'move-turn-scale',
  title: { en: 'Move, turn, grow', hi: 'Khiskao, ghumao, bada karo' },
  blocks: [
    { en: 'Three properties change the picture of an element **without** moving its neighbours: `translate` (push), `rotate` (turn), `scale` (grow). The place in the layout stays as it was.', hi: 'Teen property element ki tasveer badalti hain **bina** padosiyon ko hilaye: `translate` (khiskao), `rotate` (ghumao), `scale` (bada). Layout mein jagah wahi rehti hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { translate: 40px 20px; }
.two { translate: -30px 0; }
.three { translate: 50% 0; }
.four { rotate: 12deg; }
.five { rotate: -90deg; }
.six { scale: 1.3; }
.seven { scale: 1.5 0.7; }
.eight { rotate: 5deg; scale: 0.9; translate: 0 10px; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<main class="show">
<section>
  <code>translate: 40px 20px</code>
  <div class="gift one">Open me</div>
</section>
<section>
  <code>translate: -30px 0</code>
  <div class="gift two">Open me</div>
</section>
<section>
  <code>translate: 50% 0</code>
  <div class="gift three">Open me</div>
</section>
<section>
  <code>rotate: 12deg</code>
  <div class="gift four">Open me</div>
</section>
<section>
  <code>rotate: -90deg</code>
  <div class="gift five">Open me</div>
</section>
<section>
  <code>scale: 1.3</code>
  <div class="gift six">Open me</div>
</section>
<section>
  <code>scale: 1.5 0.7</code>
  <div class="gift seven">Open me</div>
</section>
<section>
  <code>rotate: 5deg; scale: 0.9; translate: 0 10px</code>
  <div class="gift eight">Open me</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`translate: 40px 20px\` | the box is pushed 40 pixels to the right and 20 down |
| \`translate: -30px 0\` | the box is pushed 30 pixels to the left |
| \`translate: 50% 0\` | the box is pushed to the right by half of its own width |
| \`rotate: 12deg\` | the box is turned to the right by 12 degrees |
| \`rotate: -90deg\` | the box is turned to the left by a quarter (90 degrees) |
| \`scale: 1.3\` | the box is 1.3 times as large |
| \`scale: 1.5 0.7\` | the box is 1.5 times as wide and 0.7 times as high |
| \`rotate: 5deg; scale: 0.9; translate: 0 10px\` | turned by 5 degrees, a bit smaller (0.9), pushed 10 pixels down |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`translate: 40px 20px\` | box 40 pixel right, 20 neeche |
| \`translate: -30px 0\` | box 30 pixel left |
| \`translate: 50% 0\` | box apni aadhi chaudai right |
| \`rotate: 12deg\` | box right mein 12 degree ghooma |
| \`rotate: -90deg\` | box left mein chauthai chakkar (90 degree) |
| \`scale: 1.3\` | box 1.3 guna bada |
| \`scale: 1.5 0.7\` | box 1.5 guna chauda, 0.7 guna ooncha |
| \`rotate: 5deg; scale: 0.9; translate: 0 10px\` | 5 degree ghooma, thoda chhota (0.9), 10 pixel neeche |` },
    { quiz: [{ q: { en: 'What does `translate: 40px 20px` do?', hi: '`translate: 40px 20px` kya karta hai?' }, options: [{ en: 'The box is pushed 30 pixels to the left', hi: 'Box 30 pixel left' }, { en: 'The box is pushed to the right by half of its own width', hi: 'Box apni aadhi chaudai right' }, { en: 'The box is turned to the right by 12 degrees', hi: 'Box right mein 12 degree ghooma' }, { en: 'The box is pushed 40 pixels to the right and 20 down', hi: 'Box 40 pixel right, 20 neeche' }], answer: 3, why: { en: '`translate: 40px 20px`: the box is pushed 40 pixels to the right and 20 down.', hi: '`translate: 40px 20px`: box 40 pixel right, 20 neeche.' } }, { q: { en: 'Which line do you need for this: the box is turned to the right by 12 degrees?', hi: 'Iske liye kaunsi line: box right mein 12 degree ghooma?' }, options: ['rotate: -90deg', 'scale: 1.3', 'scale: 1.5 0.7', 'rotate: 12deg'], answer: 3, why: { en: '`rotate: 12deg` is the one. The box is turned to the right by 12 degrees.', hi: '`rotate: 12deg` sahi hai. Box right mein 12 degree ghooma.' } }] },
    { exercise: { task: { en: '**The ticket** (`.ticket`): the box is pushed 40 pixels to the right and 20 down. You need `translate`.', hi: '**Ticket** (`.ticket`): box 40 pixel right, 20 neeche. Isme `translate` lagega.' }, html: `<style data-cs>
@layer base {
  .ticket { background: #fff0c2; color: #4a3300; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="ticket">Seat 14, by the window</div>`, starter: '', test: 'return sheet(".ticket {\\n  translate: 40px 20px;\\n}");', solution: `.ticket {
  translate: 40px 20px;
}` } },
    { exercise: { task: { en: '**The blue tile** (`.tile`): the box is pushed 30 pixels to the left. You need `translate`.', hi: '**Neeli tile** (`.tile`): box 30 pixel left. Isme `translate` lagega.' }, html: `<style data-cs>
@layer base {
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="tile">Rain at four</div>`, starter: '', test: 'return sheet(".tile {\\n  translate: -30px 0;\\n}");', solution: `.tile {
  translate: -30px 0;
}` } },
    { exercise: { task: { en: '**The stamp** (`.stamp`): the box is pushed to the right by half of its own width. You need `translate`.', hi: '**Dak ticket** (`.stamp`): box apni aadhi chaudai right. Isme `translate` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  translate: 50% 0;\\n}");', solution: `.stamp {
  translate: 50% 0;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): the box is turned to the right by 12 degrees. You need `rotate`.', hi: '**Badge** (`.badge`): box right mein 12 degree ghooma. Isme `rotate` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  rotate: 12deg;\\n}");', solution: `.badge {
  rotate: 12deg;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): the box is turned to the left by a quarter (90 degrees).', hi: '**Daraaz** (`.drawer`): box left mein chauthai chakkar (90 degree).' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  rotate: -90deg;\\n}");', solution: `.drawer {
  rotate: -90deg;
}`, hint: { en: 'You need `rotate`.', hi: 'Isme `rotate` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): the box is 1.3 times as large.', hi: '**Postcard** (`.postcard`): box 1.3 guna bada.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  scale: 1.3;\\n}");', solution: `.postcard {
  scale: 1.3;
}`, hint: { en: 'You need `scale`.', hi: 'Isme `scale` lagega.' } } },
    { exercise: { task: { en: '**The tray** (`.tray`): the box is 1.5 times as wide and 0.7 times as high.', hi: '**Tray** (`.tray`): box 1.5 guna chauda, 0.7 guna ooncha.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="tray">Tea for two</div>`, starter: '', test: 'return sheet(".tray {\\n  scale: 1.5 0.7;\\n}");', solution: `.tray {
  scale: 1.5 0.7;
}`, hint: { en: 'You need `scale`.', hi: 'Isme `scale` lagega.' } } },
    { exercise: { task: { en: '**The window** (`.window`): turned by 5 degrees, a bit smaller (0.9), pushed 10 pixels down.', hi: '**Khidki** (`.window`): 5 degree ghooma, thoda chhota (0.9), 10 pixel neeche.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: '', test: 'return sheet(".window {\\n  rotate: 5deg;\\n  scale: 0.9;\\n  translate: 0 10px;\\n}");', solution: `.window {
  rotate: 5deg;
  scale: 0.9;
  translate: 0 10px;
}`, hint: { en: 'You need `rotate`, `scale`, `translate`.', hi: 'Isme `rotate`, `scale`, `translate` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The crate** (`.crate`): the box is pushed to the right by half of its own width.', hi: '**Khaali jagah bharo.** **Peti** (`.crate`): box apni aadhi chaudai right.' }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="crate">Forty mangoes</div>`, starter: `.crate {
  translate: ___;
}`, test: 'return sheet(".crate {\\n  translate: 50% 0;\\n}");', solution: `.crate {
  translate: 50% 0;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The poster** (`.poster`): the box is 1.3 times as large.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Poster** (`.poster`): box 1.3 guna bada.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: `.poster {
  scale: "1.3";
}`, test: 'return sheet(".poster {\\n  scale: 1.3;\\n}");', solution: `.poster {
  scale: 1.3;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The lunch box (\`.lunchbox\`): the box is turned to the left by a quarter (90 degrees)
- The gift box (\`.gift\`): turned by 5 degrees, a bit smaller (0.9), pushed 10 pixels down`, hi: `**Do ek saath.**

- Tiffin (\`.lunchbox\`): box left mein chauthai chakkar (90 degree)
- Gift box (\`.gift\`): 5 degree ghooma, thoda chhota (0.9), 10 pixel neeche` }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="lunchbox">Lemon rice</div>
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  rotate: -90deg;\\n}\\n.gift {\\n  rotate: 5deg;\\n  scale: 0.9;\\n  translate: 0 10px;\\n}");', solution: `.lunchbox {
  rotate: -90deg;
}
.gift {
  rotate: 5deg;
  scale: 0.9;
  translate: 0 10px;
}` } },
    { quiz: [{ q: { en: 'You move a box with `translate: 200px 0`. What happens to the box next to it?', hi: 'Box ko `translate: 200px 0` se hilaya. Paas wale box ka kya?' }, options: [{ en: 'It moves, too', hi: 'Wo bhi hilta hai' }, { en: 'Nothing, the old place stays free', hi: 'Kuch nahi, purani jagah khaali rehti hai' }, { en: 'It becomes smaller', hi: 'Chhota ho jaata hai' }], answer: 1, why: { en: 'Transforms change only the picture, not the layout.', hi: 'Transform sirf tasveer badalta hai, layout nahi.' } }] },
  ],
};
