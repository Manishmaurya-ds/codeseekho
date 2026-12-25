export default {
  id: 'cut-shapes',
  title: { en: 'Cut shapes with clip-path', hi: 'clip-path se shape kaato' },
  blocks: [
    { en: `\`clip-path\` is a pair of scissors. Everything outside of the shape is gone, also for the mouse.

- \`circle(40% at center)\`, \`ellipse(50% 30%)\`
- \`inset(10px 20px round 12px)\`: a rectangle, a bit smaller
- \`polygon(50% 0, 100% 100%, 0 100%)\`: any corners, from left and top in percent
- \`path("M…")\` and \`shape(…)\`: curves`, hi: `\`clip-path\` kainchi hai. Shape ke bahar sab gayab, mouse ke liye bhi.

- \`circle(40% at center)\`, \`ellipse(50% 30%)\`
- \`inset(10px 20px round 12px)\`: thoda chhota rectangle
- \`polygon(50% 0, 100% 100%, 0 100%)\`: koi bhi kone, left aur upar se percent mein
- \`path("M…")\` aur \`shape(…)\`: curves` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { clip-path: circle(40%); }
.two { clip-path: ellipse(50% 30%); }
.three { clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.four { clip-path: inset(20px round 30px); }
.five {
  clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
}
.six {
  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
}
.seven {
  clip-path: polygon(0 50%, 40% 0, 40% 30%, 100% 30%, 100% 70%, 40% 70%, 40% 100%);
}
.eight {
  clip-path: xywh(10px 10px 200px 120px round 20px);
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
}
</style>
<main class="show">
<section>
  <code>clip-path: circle(40%)</code>
  <img class="tree-photo one" src="photos/larch.jpg" alt="Yellow trees" width="260">
</section>
<section>
  <code>clip-path: ellipse(50% 30%)</code>
  <img class="tree-photo two" src="photos/larch.jpg" alt="Yellow trees" width="260">
</section>
<section>
  <code>clip-path: polygon(50% 0, 100% 100%, 0 100%)</code>
  <img class="tree-photo three" src="photos/larch.jpg" alt="Yellow trees" width="260">
</section>
<section>
  <code>clip-path: inset(20px round 30px)</code>
  <img class="tree-photo four" src="photos/larch.jpg" alt="Yellow trees" width="260">
</section>
<section>
  <code>clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%)</code>
  <img class="tree-photo five" src="photos/larch.jpg" alt="Yellow trees" width="260">
</section>
<section>
  <code>clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)</code>
  <img class="tree-photo six" src="photos/larch.jpg" alt="Yellow trees" width="260">
</section>
<section>
  <code>clip-path: polygon(0 50%, 40% 0, 40% 30%, 100% 30%, 100% 70%, 40% 70%, 40% 100%)</code>
  <img class="tree-photo seven" src="photos/larch.jpg" alt="Yellow trees" width="260">
</section>
<section>
  <code>clip-path: xywh(10px 10px 200px 120px round 20px)</code>
  <img class="tree-photo eight" src="photos/larch.jpg" alt="Yellow trees" width="260">
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`clip-path: circle(40%)\` | only a circle with a radius of 40% is left |
| \`clip-path: ellipse(50% 30%)\` | only an ellipse is left: 50% wide, 30% high (from the middle) |
| \`clip-path: polygon(50% 0, 100% 100%, 0 100%)\` | only a triangle is left: top middle, bottom right, bottom left |
| \`clip-path: inset(20px round 30px)\` | 20 pixels are cut off all around, with corners of 30 pixels |
| \`clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%)\` | the lower edge is slanted: right at 75%, left at 100% |
| \`clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)\` | a honeycomb with six corners: 25%, 75%, 100% 50%, 75%, 25%, 0 50% |
| \`clip-path: polygon(0 50%, 40% 0, 40% 30%, 100% 30%, 100% 70%, 40% 70%, 40% 100%)\` | an arrow to the left with seven corners: 0 50%, 40% 0, 40% 30%, 100% 30%, 100% 70%, 40% 70%, 40% 100% |
| \`clip-path: xywh(10px 10px 200px 120px round 20px)\` | a window 10 pixels from left and top, 200 by 120, corners 20 (\`xywh\`) |
| \`clip-path: rect(10px 220px 140px 20px)\` | a window between the edges 10 (top), 220 (right), 140 (bottom), 20 (left), measured from top left (\`rect\`) |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`clip-path: circle(40%)\` | sirf 40% radius ka gola bacha |
| \`clip-path: ellipse(50% 30%)\` | sirf ellipse bacha: beech se 50% chauda, 30% ooncha |
| \`clip-path: polygon(50% 0, 100% 100%, 0 100%)\` | sirf trikon: upar beech, neeche right, neeche left |
| \`clip-path: inset(20px round 30px)\` | charon taraf 20 pixel kata, kone 30 pixel gol |
| \`clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%)\` | neeche ka kinara tirchha: right 75%, left 100% |
| \`clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)\` | chhe kone ka chhatta: 25%, 75%, 100% 50%, 75%, 25%, 0 50% |
| \`clip-path: polygon(0 50%, 40% 0, 40% 30%, 100% 30%, 100% 70%, 40% 70%, 40% 100%)\` | left ki taraf teer, saat kone: 0 50%, 40% 0, 40% 30%, 100% 30%, 100% 70%, 40% 70%, 40% 100% |
| \`clip-path: xywh(10px 10px 200px 120px round 20px)\` | left aur upar se 10 pixel, 200 × 120 ki khidki, kone 20 (\`xywh\`) |
| \`clip-path: rect(10px 220px 140px 20px)\` | top left se naape kinare 10 (upar), 220 (right), 140 (neeche), 20 (left) ke beech khidki (\`rect\`) |` },
    { quiz: [{ q: { en: 'What does `clip-path: ellipse(50% 30%)` do?', hi: '`clip-path: ellipse(50% 30%)` kya karta hai?' }, options: [{ en: 'A honeycomb with six corners: 25%, 75%, 100% 50%, 75%, 25%, 0 50%', hi: 'Chhe kone ka chhatta: 25%, 75%, 100% 50%, 75%, 25%, 0 50%' }, { en: 'A window 10 pixels from left and top, 200 by 120, corners 20 (`xywh`)', hi: 'Left aur upar se 10 pixel, 200 × 120 ki khidki, kone 20 (`xywh`)' }, { en: 'Only an ellipse is left: 50% wide, 30% high (from the middle)', hi: 'Sirf ellipse bacha: beech se 50% chauda, 30% ooncha' }, { en: '20 pixels are cut off all around, with corners of 30 pixels', hi: 'Charon taraf 20 pixel kata, kone 30 pixel gol' }], answer: 2, why: { en: '`clip-path: ellipse(50% 30%)`: only an ellipse is left: 50% wide, 30% high (from the middle).', hi: '`clip-path: ellipse(50% 30%)`: sirf ellipse bacha: beech se 50% chauda, 30% ooncha.' } }, { q: { en: 'Which line do you need for this: the lower edge is slanted: right at 75%, left at 100%?', hi: 'Iske liye kaunsi line: neeche ka kinara tirchha: right 75%, left 100%?' }, options: ['clip-path: rect(10px 220px 140px 20px)', 'clip-path: ellipse(50% 30%)', 'clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%)', 'clip-path: polygon(0 50%, 40% 0, 40% 30%, 100% 30%, 100% 70%, 40% 70%, 40% 100%)'], answer: 2, why: { en: '`clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%)` is the one. The lower edge is slanted: right at 75%, left at 100%.', hi: '`clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%)` sahi hai. Neeche ka kinara tirchha: right 75%, left 100%.' } }] },
    { exercise: { task: { en: '**The photo of the desk** (`.desk-photo`): only a circle with a radius of 40% is left. You need `clip-path`.', hi: '**Desk ki photo** (`.desk-photo`): sirf 40% radius ka gola bacha. Isme `clip-path` lagega.' }, html: '<img class="desk-photo" src="photos/desk.jpg" alt="Desk" width="260">', starter: '', test: 'return sheet(".desk-photo {\\n  clip-path: circle(40%);\\n}");', solution: `.desk-photo {
  clip-path: circle(40%);
}` } },
    { exercise: { task: { en: '**The photo of the sea** (`.sea-photo`): only an ellipse is left: 50% wide, 30% high (from the middle). You need `clip-path`.', hi: '**Samundar ki photo** (`.sea-photo`): sirf ellipse bacha: beech se 50% chauda, 30% ooncha. Isme `clip-path` lagega.' }, html: '<img class="sea-photo" src="photos/sea.jpg" alt="Calm grey sea" width="260">', starter: '', test: 'return sheet(".sea-photo {\\n  clip-path: ellipse(50% 30%);\\n}");', solution: `.sea-photo {
  clip-path: ellipse(50% 30%);
}` } },
    { exercise: { task: { en: '**The photo of the cat** (`.cat-photo`): only a triangle is left: top middle, bottom right, bottom left. You need `clip-path`.', hi: '**Cat ki photo** (`.cat-photo`): sirf trikon: upar beech, neeche right, neeche left. Isme `clip-path` lagega.' }, html: '<img class="cat-photo" src="photos/cat.jpg" alt="Cat with green eyes" width="240">', starter: '', test: 'return sheet(".cat-photo {\\n  clip-path: polygon(50% 0, 100% 100%, 0 100%);\\n}");', solution: `.cat-photo {
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}` } },
    { exercise: { task: { en: '**The photo of the hills** (`.hill-photo`): 20 pixels are cut off all around, with corners of 30 pixels. You need `clip-path`.', hi: '**Pahadon ki photo** (`.hill-photo`): charon taraf 20 pixel kata, kone 30 pixel gol. Isme `clip-path` lagega.' }, html: '<img class="hill-photo" src="photos/hills.jpg" alt="Hills in the fog" width="260">', starter: '', test: 'return sheet(".hill-photo {\\n  clip-path: inset(20px round 30px);\\n}");', solution: `.hill-photo {
  clip-path: inset(20px round 30px);
}` } },
    { exercise: { task: { en: '**The photo of the cup** (`.cup-photo`): the lower edge is slanted: right at 75%, left at 100%. You need `clip-path`.', hi: '**Cup ki photo** (`.cup-photo`): neeche ka kinara tirchha: right 75%, left 100%. Isme `clip-path` lagega.' }, html: '<img class="cup-photo" src="photos/cup.jpg" alt="Cup of tea" width="240">', starter: '', test: 'return sheet(".cup-photo {\\n  clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);\\n}");', solution: `.cup-photo {
  clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
}` } },
    { exercise: { task: { en: '**The photo of the city** (`.city-photo`): a honeycomb with six corners: 25%, 75%, 100% 50%, 75%, 25%, 0 50%.', hi: '**City ki photo** (`.city-photo`): chhe kone ka chhatta: 25%, 75%, 100% 50%, 75%, 25%, 0 50%.' }, html: '<img class="city-photo" src="photos/city.jpg" alt="Crossing from above" width="260">', starter: '', test: 'return sheet(".city-photo {\\n  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);\\n}");', solution: `.city-photo {
  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
}`, hint: { en: 'You need `clip-path`.', hi: 'Isme `clip-path` lagega.' } } },
    { exercise: { task: { en: '**The photo of the strawberries** (`.fruit-photo`): an arrow to the left with seven corners: 0 50%, 40% 0, 40% 30%, 100% 30%, 100% 70%, 40% 70%, 40% 100%.', hi: '**Strawberry ki photo** (`.fruit-photo`): left ki taraf teer, saat kone: 0 50%, 40% 0, 40% 30%, 100% 30%, 100% 70%, 40% 70%, 40% 100%.' }, html: '<img class="fruit-photo" src="photos/strawberry.jpg" alt="Bowl of strawberries" width="260">', starter: '', test: 'return sheet(".fruit-photo {\\n  clip-path: polygon(0 50%, 40% 0, 40% 30%, 100% 30%, 100% 70%, 40% 70%, 40% 100%);\\n}");', solution: `.fruit-photo {
  clip-path: polygon(0 50%, 40% 0, 40% 30%, 100% 30%, 100% 70%, 40% 70%, 40% 100%);
}`, hint: { en: 'You need `clip-path`.', hi: 'Isme `clip-path` lagega.' } } },
    { exercise: { task: { en: '**The photo of the watch** (`.watch-photo`): a window 10 pixels from left and top, 200 by 120, corners 20 (`xywh`).', hi: '**Ghadi ki photo** (`.watch-photo`): left aur upar se 10 pixel, 200 × 120 ki khidki, kone 20 (`xywh`).' }, html: '<img class="watch-photo" src="photos/watch.jpg" alt="Watch" width="240">', starter: '', test: 'return sheet(".watch-photo {\\n  clip-path: xywh(10px 10px 200px 120px round 20px);\\n}");', solution: `.watch-photo {
  clip-path: xywh(10px 10px 200px 120px round 20px);
}`, hint: { en: 'You need `clip-path`.', hi: 'Isme `clip-path` lagega.' } } },
    { exercise: { task: { en: '**The photo of the guitar** (`.guitar-photo`): a window between the edges 10 (top), 220 (right), 140 (bottom), 20 (left), measured from top left (`rect`).', hi: '**Guitar ki photo** (`.guitar-photo`): top left se naape kinare 10 (upar), 220 (right), 140 (neeche), 20 (left) ke beech khidki (`rect`).' }, html: '<img class="guitar-photo" src="photos/guitar.jpg" alt="Guitar player" width="260">', starter: '', test: 'return sheet(".guitar-photo {\\n  clip-path: rect(10px 220px 140px 20px);\\n}");', solution: `.guitar-photo {
  clip-path: rect(10px 220px 140px 20px);
}`, hint: { en: 'You need `clip-path`.', hi: 'Isme `clip-path` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The photo of the trees** (`.tree-photo`): the lower edge is slanted: right at 75%, left at 100%.', hi: '**Khaali jagah bharo.** **Pedon ki photo** (`.tree-photo`): neeche ka kinara tirchha: right 75%, left 100%.' }, html: '<img class="tree-photo" src="photos/larch.jpg" alt="Yellow trees" width="260">', starter: `.tree-photo {
  ___: polygon(0 0, 100% 0, 100% 75%, 0 100%);
}`, test: 'return sheet(".tree-photo {\\n  clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);\\n}");', solution: `.tree-photo {
  clip-path: polygon(0 0, 100% 0, 100% 75%, 0 100%);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The photo of the sea** (`.sea-photo`): only a circle with a radius of 40% is left.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Samundar ki photo** (`.sea-photo`): sirf 40% radius ka gola bacha.' }, html: '<img class="sea-photo" src="photos/sea.jpg" alt="Calm grey sea" width="260">', starter: `.sea-photo {
  cli-path: circle(40%);
}`, test: 'return sheet(".sea-photo {\\n  clip-path: circle(40%);\\n}");', solution: `.sea-photo {
  clip-path: circle(40%);
}` } },
    { exercise: { task: { en: `**Two at once.**

- The photo of the cat (\`.cat-photo\`): only an ellipse is left: 50% wide, 30% high (from the middle)
- The photo of the hills (\`.hill-photo\`): a honeycomb with six corners: 25%, 75%, 100% 50%, 75%, 25%, 0 50%`, hi: `**Do ek saath.**

- Cat ki photo (\`.cat-photo\`): sirf ellipse bacha: beech se 50% chauda, 30% ooncha
- Pahadon ki photo (\`.hill-photo\`): chhe kone ka chhatta: 25%, 75%, 100% 50%, 75%, 25%, 0 50%` }, html: `<img class="cat-photo" src="photos/cat.jpg" alt="Cat with green eyes" width="240">
<img class="hill-photo" src="photos/hills.jpg" alt="Hills in the fog" width="260">`, starter: '', test: 'return sheet(".cat-photo {\\n  clip-path: ellipse(50% 30%);\\n}\\n.hill-photo {\\n  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);\\n}");', solution: `.cat-photo {
  clip-path: ellipse(50% 30%);
}
.hill-photo {
  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
}` } },
    { exercise: { task: { en: 'A curve: `clip-path: path("M0 0H300V120Q225 160 150 120T0 120Z")` for `.wave`.', hi: 'Curve: `.wave` par `clip-path: path("M0 0H300V120Q225 160 150 120T0 120Z")`.' }, html: `<style data-cs>
@layer base {
  .wave { height: 160px; padding: 20px; background: #0e7fa8; color: white; width: 300px; box-sizing: border-box; }
}
</style>
<div class="wave">Water</div>`, starter: '', test: 'return sheet(".wave {\\n  clip-path: path(\\"M0 0H300V120Q225 160 150 120T0 120Z\\");\\n}");', solution: `.wave {
  clip-path: path("M0 0H300V120Q225 160 150 120T0 120Z");
}` } },
    { exercise: { task: { en: 'The same idea with `shape()`, which knows percent: `shape(from 0 0, hline to 100%, vline to 75%, curve to 0 75% with 50% 110%, close)`.', hi: 'Wahi baat `shape()` se, jo percent jaanta hai: `shape(from 0 0, hline to 100%, vline to 75%, curve to 0 75% with 50% 110%, close)`.' }, html: `<style data-cs>
@layer base {
  .wave { height: 160px; padding: 20px; background: #0e7fa8; color: white; width: 300px; box-sizing: border-box; }
}
</style>
<div class="wave">Water</div>`, starter: '', test: 'return sheet(".wave {\\n  clip-path: shape(from 0 0, hline to 100%, vline to 75%, curve to 0 75% with 50% 110%, close);\\n}");', solution: `.wave {
  clip-path: shape(from 0 0, hline to 100%, vline to 75%, curve to 0 75% with 50% 110%, close);
}` } },
  ],
};
