export default {
  id: 'turning-point',
  title: { en: 'The nail in the wall: transform-origin', hi: 'Deewar ki keel: transform-origin' },
  blocks: [
    { en: 'An element turns around its middle. `transform-origin` moves the nail: into a corner, to the edge, even outside of the element.', hi: 'Element apne beech par ghoomta hai. `transform-origin` keel hilata hai: kone mein, kinare par, element ke bahar bhi.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { rotate: 15deg; transform-origin: top left; }
.two { rotate: -10deg; transform-origin: bottom right; }
.three { scale: 0.6; transform-origin: 0 50%; }
.four { rotate: 30deg; transform-origin: 50% 150px; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .tile { background: #d3e8fb; color: #0d345c; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<main class="show">
<section>
  <code>rotate: 15deg; transform-origin: top left</code>
  <div class="tile one">Rain at four</div>
</section>
<section>
  <code>rotate: -10deg; transform-origin: bottom right</code>
  <div class="tile two">Rain at four</div>
</section>
<section>
  <code>scale: 0.6; transform-origin: 0 50%</code>
  <div class="tile three">Rain at four</div>
</section>
<section>
  <code>rotate: 30deg; transform-origin: 50% 150px</code>
  <div class="tile four">Rain at four</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`rotate: 15deg; transform-origin: top left\` | turned by 15 degrees, hanging at its corner top left |
| \`rotate: -10deg; transform-origin: bottom right\` | turned to the left by 10 degrees around its corner bottom right |
| \`scale: 0.6; transform-origin: 0 50%\` | smaller (0.6), but its left edge stays where it is |
| \`rotate: 30deg; transform-origin: 50% 150px\` | turned by 30 degrees around a point far below: 50%, 150 pixels |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`rotate: 15deg; transform-origin: top left\` | 15 degree ghooma, top left kone par latka |
| \`rotate: -10deg; transform-origin: bottom right\` | left mein 10 degree, bottom right kone par |
| \`scale: 0.6; transform-origin: 0 50%\` | chhota (0.6), par left kinara wahin |
| \`rotate: 30deg; transform-origin: 50% 150px\` | 30 degree, door neeche ke point par: 50%, 150 pixel |` },
    { quiz: [{ q: { en: 'What does `rotate: 30deg; transform-origin: 50% 150px` do?', hi: '`rotate: 30deg; transform-origin: 50% 150px` kya karta hai?' }, options: [{ en: 'Turned by 15 degrees, hanging at its corner top left', hi: '15 degree ghooma, top left kone par latka' }, { en: 'Turned to the left by 10 degrees around its corner bottom right', hi: 'Left mein 10 degree, bottom right kone par' }, { en: 'Smaller (0.6), but its left edge stays where it is', hi: 'Chhota (0.6), par left kinara wahin' }, { en: 'Turned by 30 degrees around a point far below: 50%, 150 pixels', hi: '30 degree, door neeche ke point par: 50%, 150 pixel' }], answer: 3, why: { en: '`rotate: 30deg; transform-origin: 50% 150px`: turned by 30 degrees around a point far below: 50%, 150 pixels.', hi: '`rotate: 30deg; transform-origin: 50% 150px`: 30 degree, door neeche ke point par: 50%, 150 pixel.' } }, { q: { en: 'Which line do you need for this: turned by 15 degrees, hanging at its corner top left?', hi: 'Iske liye kaunsi line: 15 degree ghooma, top left kone par latka?' }, options: ['rotate: -10deg; transform-origin: bottom right', 'scale: 0.6; transform-origin: 0 50%', 'rotate: 30deg; transform-origin: 50% 150px', 'rotate: 15deg; transform-origin: top left'], answer: 3, why: { en: '`rotate: 15deg; transform-origin: top left` is the one. Turned by 15 degrees, hanging at its corner top left.', hi: '`rotate: 15deg; transform-origin: top left` sahi hai. 15 degree ghooma, top left kone par latka.' } }] },
    { exercise: { task: { en: '**The stamp** (`.stamp`): turned by 15 degrees, hanging at its corner top left. You need `rotate`, `transform-origin`.', hi: '**Dak ticket** (`.stamp`): 15 degree ghooma, top left kone par latka. Isme `rotate`, `transform-origin` lagega.' }, html: `<style data-cs>
@layer base {
  .stamp { background: #dff3e4; color: #17402a; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="stamp">₹5, India</div>`, starter: '', test: 'return sheet(".stamp {\\n  rotate: 15deg;\\n  transform-origin: top left;\\n}");', solution: `.stamp {
  rotate: 15deg;
  transform-origin: top left;
}` } },
    { exercise: { task: { en: '**The badge** (`.badge`): turned to the left by 10 degrees around its corner bottom right. You need `rotate`, `transform-origin`.', hi: '**Badge** (`.badge`): left mein 10 degree, bottom right kone par. Isme `rotate`, `transform-origin` lagega.' }, html: `<style data-cs>
@layer base {
  .badge { background: #e8e0fb; color: #35206e; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="badge">Best cook 2027</div>`, starter: '', test: 'return sheet(".badge {\\n  rotate: -10deg;\\n  transform-origin: bottom right;\\n}");', solution: `.badge {
  rotate: -10deg;
  transform-origin: bottom right;
}` } },
    { exercise: { task: { en: '**The drawer** (`.drawer`): smaller (0.6), but its left edge stays where it is.', hi: '**Daraaz** (`.drawer`): chhota (0.6), par left kinara wahin.' }, html: `<style data-cs>
@layer base {
  .drawer { background: #ecdcc8; color: #462c10; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="drawer">Buttons and keys</div>`, starter: '', test: 'return sheet(".drawer {\\n  scale: 0.6;\\n  transform-origin: 0 50%;\\n}");', solution: `.drawer {
  scale: 0.6;
  transform-origin: 0 50%;
}`, hint: { en: 'You need `scale`, `transform-origin`.', hi: 'Isme `scale`, `transform-origin` lagega.' } } },
    { exercise: { task: { en: '**The postcard** (`.postcard`): turned by 30 degrees around a point far below: 50%, 150 pixels.', hi: '**Postcard** (`.postcard`): 30 degree, door neeche ke point par: 50%, 150 pixel.' }, html: `<style data-cs>
@layer base {
  .postcard { background: #cdeeea; color: #0b4540; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="postcard">Greetings from the hills</div>`, starter: '', test: 'return sheet(".postcard {\\n  rotate: 30deg;\\n  transform-origin: 50% 150px;\\n}");', solution: `.postcard {
  rotate: 30deg;
  transform-origin: 50% 150px;
}`, hint: { en: 'You need `rotate`, `transform-origin`.', hi: 'Isme `rotate`, `transform-origin` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The tray** (`.tray`): smaller (0.6), but its left edge stays where it is.', hi: '**Khaali jagah bharo.** **Tray** (`.tray`): chhota (0.6), par left kinara wahin.' }, html: `<style data-cs>
@layer base {
  .tray { background: #f9d6bd; color: #5c2405; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="tray">Tea for two</div>`, starter: `.tray {
  scale: 0.6;
  ___: 0 50%;
}`, test: 'return sheet(".tray {\\n  scale: 0.6;\\n  transform-origin: 0 50%;\\n}");', solution: `.tray {
  scale: 0.6;
  transform-origin: 0 50%;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The window** (`.window`): turned by 30 degrees around a point far below: 50%, 150 pixels.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Khidki** (`.window`): 30 degree, door neeche ke point par: 50%, 150 pixel.' }, html: `<style data-cs>
@layer base {
  .window { background: #1d2540; color: #ffe9b0; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="window">Moon, almost full</div>`, starter: `.window {
  rotate: 30deg;
  transform-origin = 50% 150px;
}`, test: 'return sheet(".window {\\n  rotate: 30deg;\\n  transform-origin: 50% 150px;\\n}");', solution: `.window {
  rotate: 30deg;
  transform-origin: 50% 150px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The crate (\`.crate\`): smaller (0.6), but its left edge stays where it is
- The poster (\`.poster\`): turned to the left by 10 degrees around its corner bottom right`, hi: `**Do ek saath.**

- Peti (\`.crate\`): chhota (0.6), par left kinara wahin
- Poster (\`.poster\`): left mein 10 degree, bottom right kone par` }, html: `<style data-cs>
@layer base {
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; width: 120px; padding: 22px 10px; text-align: center; }
}
</style>
<div class="crate">Forty mangoes</div>
<div class="poster">Swap your old books</div>`, starter: '', test: 'return sheet(".crate {\\n  scale: 0.6;\\n  transform-origin: 0 50%;\\n}\\n.poster {\\n  rotate: -10deg;\\n  transform-origin: bottom right;\\n}");', solution: `.crate {
  scale: 0.6;
  transform-origin: 0 50%;
}
.poster {
  rotate: -10deg;
  transform-origin: bottom right;
}` } },
    { exercise: { task: { en: `It is ten o'clock: \`.hour\` is turned by \`300deg\` around its foot (\`transform-origin: bottom\`).`, hi: 'Das baje hain: `.hour` apne pair par `300deg` ghooma (`transform-origin: bottom`).' }, html: `<style data-cs>
@layer base {
  .clock { position: relative; width: 160px; height: 160px; border: 8px solid #1b2440; border-radius: 50%; } .clock i { position: absolute; left: 77px; bottom: 80px; width: 6px; background: #1b2440; border-radius: 3px; } .hour { height: 42px; } .min { height: 64px; }
}
</style>
<div class="clock"><i class="hour"></i><i class="min"></i></div>
<svg viewBox="0 0 120 80" width="180"><rect width="120" height="80" fill="#eef4ff"/><rect class="wing" x="50" y="20" width="20" height="40" fill="crimson"/></svg>`, starter: '', test: 'return sheet(".hour {\\n  rotate: 300deg;\\n  transform-origin: bottom;\\n}");', solution: `.hour {
  rotate: 300deg;
  transform-origin: bottom;
}` } },
    { exercise: { task: { en: 'The minute hand runs: `run 60s linear infinite` to `rotate: 1turn`, around its foot.', hi: 'Minute ki sui chale: `run 60s linear infinite`, `rotate: 1turn` tak, pair par.' }, html: `<style data-cs>
@layer base {
  .clock { position: relative; width: 160px; height: 160px; border: 8px solid #1b2440; border-radius: 50%; } .clock i { position: absolute; left: 77px; bottom: 80px; width: 6px; background: #1b2440; border-radius: 3px; } .hour { height: 42px; } .min { height: 64px; }
}
</style>
<div class="clock"><i class="hour"></i><i class="min"></i></div>
<svg viewBox="0 0 120 80" width="180"><rect width="120" height="80" fill="#eef4ff"/><rect class="wing" x="50" y="20" width="20" height="40" fill="crimson"/></svg>`, starter: '', test: 'return sheet(".min {\\n  transform-origin: bottom;\\n  animation: run 60s linear infinite;\\n}\\n@keyframes run {\\n  to { rotate: 1turn; }\\n}");', solution: `.min {
  transform-origin: bottom;
  animation: run 60s linear infinite;
}
@keyframes run {
  to { rotate: 1turn; }
}` } },
    { exercise: { task: { en: 'In SVG the nail normally sits in the corner of the drawing. The wing should turn around itself: `rotate: 45deg`, `transform-box: fill-box`, `transform-origin: center`.', hi: 'SVG mein keel normally drawing ke kone mein. Pankh apne aap par ghoome: `rotate: 45deg`, `transform-box: fill-box`, `transform-origin: center`.' }, html: `<style data-cs>
@layer base {
  .clock { position: relative; width: 160px; height: 160px; border: 8px solid #1b2440; border-radius: 50%; } .clock i { position: absolute; left: 77px; bottom: 80px; width: 6px; background: #1b2440; border-radius: 3px; } .hour { height: 42px; } .min { height: 64px; }
}
</style>
<div class="clock"><i class="hour"></i><i class="min"></i></div>
<svg viewBox="0 0 120 80" width="180"><rect width="120" height="80" fill="#eef4ff"/><rect class="wing" x="50" y="20" width="20" height="40" fill="crimson"/></svg>`, starter: '', test: 'return sheet(".wing {\\n  rotate: 45deg;\\n  transform-box: fill-box;\\n  transform-origin: center;\\n}");', solution: `.wing {
  rotate: 45deg;
  transform-box: fill-box;
  transform-origin: center;
}` } },
  ],
};
