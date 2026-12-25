export default {
  id: 'round-corners',
  title: { en: 'Round corners: border-radius', hi: 'Gol kone: border-radius' },
  blocks: [
    { en: 'One value rounds all four corners. Four values go clockwise from the top left. `50%` makes a circle out of a square and an ellipse out of a rectangle. A slash separates wide and high: `50px / 20px`.', hi: 'Ek value chaaron kone gol karti hai. Chaar value top left se ghadi ki disha mein. `50%` chaukor ko gola, rectangle ko ellipse banata hai. Slash chaudai aur oonchai alag karta hai: `50px / 20px`.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { border-radius: 16px; }
.two { border-radius: 50%; }
.three { border-radius: 999px; }
.four { border-radius: 30px 0; }
.five { border-radius: 40px 40px 0 0; }
.six { border-top-left-radius: 60px; }
.seven {
  border-bottom-right-radius: 50px;
  border-bottom-left-radius: 50px;
}
.eight { border-top-right-radius: 70px 20px; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .crate { background: #ffe08a; color: #4d3500; font-weight: 600; padding: 56px 22px; }
}
</style>
<main class="show">
<section>
  <code>border-radius: 16px</code>
  <div class="crate one">Forty mangoes</div>
</section>
<section>
  <code>border-radius: 50%</code>
  <div class="crate two">Forty mangoes</div>
</section>
<section>
  <code>border-radius: 999px</code>
  <div class="crate three">Forty mangoes</div>
</section>
<section>
  <code>border-radius: 30px 0</code>
  <div class="crate four">Forty mangoes</div>
</section>
<section>
  <code>border-radius: 40px 40px 0 0</code>
  <div class="crate five">Forty mangoes</div>
</section>
<section>
  <code>border-top-left-radius: 60px</code>
  <div class="crate six">Forty mangoes</div>
</section>
<section>
  <code>border-bottom-right-radius: 50px; border-bottom-left-radius: 50px</code>
  <div class="crate seven">Forty mangoes</div>
</section>
<section>
  <code>border-top-right-radius: 70px 20px</code>
  <div class="crate eight">Forty mangoes</div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`border-radius: 16px\` | all corners are round by 16 pixels |
| \`border-radius: 50%\` | the shape becomes a circle or an ellipse |
| \`border-radius: 999px\` | the short sides become half circles, like a pill |
| \`border-radius: 30px 0\` | top left and bottom right are round by 30 pixels, the others are sharp |
| \`border-radius: 40px 40px 0 0\` | only the two upper corners are round by 40 pixels |
| \`border-top-left-radius: 60px\` | only the corner top left is round by 60 pixels |
| \`border-bottom-right-radius: 50px; border-bottom-left-radius: 50px\` | only the two lower corners are round by 50 pixels |
| \`border-top-right-radius: 70px 20px\` | the corner top right is 70 pixels wide and 20 pixels high in its curve |
| \`border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%\` | the shape looks like a drop of water: 60% 40% 30% 70% wide, 60% 30% 70% 40% high |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`border-radius: 16px\` | saare kone 16 pixel gol |
| \`border-radius: 50%\` | shape gola ya ellipse ban jaata hai |
| \`border-radius: 999px\` | chhoti sides aadhe gole, goli jaisa |
| \`border-radius: 30px 0\` | top left aur bottom right 30 pixel gol, baaki nukeele |
| \`border-radius: 40px 40px 0 0\` | sirf upar ke do kone 40 pixel gol |
| \`border-top-left-radius: 60px\` | sirf top left kona 60 pixel gol |
| \`border-bottom-right-radius: 50px; border-bottom-left-radius: 50px\` | sirf neeche ke do kone 50 pixel gol |
| \`border-top-right-radius: 70px 20px\` | top right kone ka mod 70 pixel chauda, 20 pixel ooncha |
| \`border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%\` | shape paani ki boond jaisa: chaudai 60% 40% 30% 70%, oonchai 60% 30% 70% 40% |` },
    { quiz: [{ q: { en: 'What does `border-radius: 30px 0` do?', hi: '`border-radius: 30px 0` kya karta hai?' }, options: [{ en: 'Only the two upper corners are round by 40 pixels', hi: 'Sirf upar ke do kone 40 pixel gol' }, { en: 'Only the corner top left is round by 60 pixels', hi: 'Sirf top left kona 60 pixel gol' }, { en: 'Only the two lower corners are round by 50 pixels', hi: 'Sirf neeche ke do kone 50 pixel gol' }, { en: 'Top left and bottom right are round by 30 pixels, the others are sharp', hi: 'Top left aur bottom right 30 pixel gol, baaki nukeele' }], answer: 3, why: { en: '`border-radius: 30px 0`: top left and bottom right are round by 30 pixels, the others are sharp.', hi: '`border-radius: 30px 0`: top left aur bottom right 30 pixel gol, baaki nukeele.' } }, { q: { en: 'Which line do you need for this: only the two upper corners are round by 40 pixels?', hi: 'Iske liye kaunsi line: sirf upar ke do kone 40 pixel gol?' }, options: ['border-top-left-radius: 60px', 'border-bottom-right-radius: 50px; border-bottom-left-radius: 50px', 'border-top-right-radius: 70px 20px', 'border-radius: 40px 40px 0 0'], answer: 3, why: { en: '`border-radius: 40px 40px 0 0` is the one. Only the two upper corners are round by 40 pixels.', hi: '`border-radius: 40px 40px 0 0` sahi hai. Sirf upar ke do kone 40 pixel gol.' } }] },
    { exercise: { task: { en: '**The poster** (`.poster`): all corners are round by 16 pixels. You need `border-radius`.', hi: '**Poster** (`.poster`): saare kone 16 pixel gol. Isme `border-radius` lagega.' }, html: `<style data-cs>
@layer base {
  .poster { background: #ffcfc2; color: #651f0c; font-weight: 600; padding: 40px 22px; }
}
</style>
<div class="poster">Swap your old books</div>`, starter: '', test: 'return sheet(".poster {\\n  border-radius: 16px;\\n}");', solution: `.poster {
  border-radius: 16px;
}` } },
    { exercise: { task: { en: '**The lunch box** (`.lunchbox`): the shape becomes a circle or an ellipse. You need `border-radius`.', hi: '**Tiffin** (`.lunchbox`): shape gola ya ellipse ban jaata hai. Isme `border-radius` lagega.' }, html: `<style data-cs>
@layer base {
  .lunchbox { background: #e2f0b8; color: #36460a; font-weight: 600; padding: 56px 22px; }
}
</style>
<div class="lunchbox">Lemon rice</div>`, starter: '', test: 'return sheet(".lunchbox {\\n  border-radius: 50%;\\n}");', solution: `.lunchbox {
  border-radius: 50%;
}` } },
    { exercise: { task: { en: '**The photo of the sea** (`.sea-photo`): the short sides become half circles, like a pill. You need `border-radius`.', hi: '**Samundar ki photo** (`.sea-photo`): chhoti sides aadhe gole, goli jaisa. Isme `border-radius` lagega.' }, html: '<img class="sea-photo" src="photos/sea.jpg" alt="Calm grey sea" width="260">', starter: '', test: 'return sheet(".sea-photo {\\n  border-radius: 999px;\\n}");', solution: `.sea-photo {
  border-radius: 999px;
}` } },
    { exercise: { task: { en: '**The photo of the cat** (`.cat-photo`): top left and bottom right are round by 30 pixels, the others are sharp. You need `border-radius`.', hi: '**Cat ki photo** (`.cat-photo`): top left aur bottom right 30 pixel gol, baaki nukeele. Isme `border-radius` lagega.' }, html: '<img class="cat-photo" src="photos/cat.jpg" alt="Cat with green eyes" width="240">', starter: '', test: 'return sheet(".cat-photo {\\n  border-radius: 30px 0;\\n}");', solution: `.cat-photo {
  border-radius: 30px 0;
}` } },
    { exercise: { task: { en: '**The photo of the hills** (`.hill-photo`): only the two upper corners are round by 40 pixels. You need `border-radius`.', hi: '**Pahadon ki photo** (`.hill-photo`): sirf upar ke do kone 40 pixel gol. Isme `border-radius` lagega.' }, html: '<img class="hill-photo" src="photos/hills.jpg" alt="Hills in the fog" width="260">', starter: '', test: 'return sheet(".hill-photo {\\n  border-radius: 40px 40px 0 0;\\n}");', solution: `.hill-photo {
  border-radius: 40px 40px 0 0;
}` } },
    { exercise: { task: { en: '**The photo of the cup** (`.cup-photo`): only the corner top left is round by 60 pixels.', hi: '**Cup ki photo** (`.cup-photo`): sirf top left kona 60 pixel gol.' }, html: '<img class="cup-photo" src="photos/cup.jpg" alt="Cup of tea" width="240">', starter: '', test: 'return sheet(".cup-photo {\\n  border-top-left-radius: 60px;\\n}");', solution: `.cup-photo {
  border-top-left-radius: 60px;
}`, hint: { en: 'You need `border-top-left-radius`.', hi: 'Isme `border-top-left-radius` lagega.' } } },
    { exercise: { task: { en: '**The photo of the city** (`.city-photo`): only the two lower corners are round by 50 pixels.', hi: '**City ki photo** (`.city-photo`): sirf neeche ke do kone 50 pixel gol.' }, html: '<img class="city-photo" src="photos/city.jpg" alt="Crossing from above" width="260">', starter: '', test: 'return sheet(".city-photo {\\n  border-bottom-right-radius: 50px;\\n  border-bottom-left-radius: 50px;\\n}");', solution: `.city-photo {
  border-bottom-right-radius: 50px;
  border-bottom-left-radius: 50px;
}`, hint: { en: 'You need `border-bottom-right-radius`, `border-bottom-left-radius`.', hi: 'Isme `border-bottom-right-radius`, `border-bottom-left-radius` lagega.' } } },
    { exercise: { task: { en: '**The photo of the strawberries** (`.fruit-photo`): the corner top right is 70 pixels wide and 20 pixels high in its curve.', hi: '**Strawberry ki photo** (`.fruit-photo`): top right kone ka mod 70 pixel chauda, 20 pixel ooncha.' }, html: '<img class="fruit-photo" src="photos/strawberry.jpg" alt="Bowl of strawberries" width="260">', starter: '', test: 'return sheet(".fruit-photo {\\n  border-top-right-radius: 70px 20px;\\n}");', solution: `.fruit-photo {
  border-top-right-radius: 70px 20px;
}`, hint: { en: 'You need `border-top-right-radius`.', hi: 'Isme `border-top-right-radius` lagega.' } } },
    { exercise: { task: { en: '**The photo of the watch** (`.watch-photo`): the shape looks like a drop of water: 60% 40% 30% 70% wide, 60% 30% 70% 40% high.', hi: '**Ghadi ki photo** (`.watch-photo`): shape paani ki boond jaisa: chaudai 60% 40% 30% 70%, oonchai 60% 30% 70% 40%.' }, html: '<img class="watch-photo" src="photos/watch.jpg" alt="Watch" width="240">', starter: '', test: 'return sheet(".watch-photo {\\n  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;\\n}");', solution: `.watch-photo {
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
}`, hint: { en: 'You need `border-radius`.', hi: 'Isme `border-radius` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The photo of the guitar** (`.guitar-photo`): top left and bottom right are round by 30 pixels, the others are sharp.', hi: '**Khaali jagah bharo.** **Guitar ki photo** (`.guitar-photo`): top left aur bottom right 30 pixel gol, baaki nukeele.' }, html: '<img class="guitar-photo" src="photos/guitar.jpg" alt="Guitar player" width="260">', starter: `.guitar-photo {
  border-radius: ___;
}`, test: 'return sheet(".guitar-photo {\\n  border-radius: 30px 0;\\n}");', solution: `.guitar-photo {
  border-radius: 30px 0;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The photo of the trees** (`.tree-photo`): only the two upper corners are round by 40 pixels.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Pedon ki photo** (`.tree-photo`): sirf upar ke do kone 40 pixel gol.' }, html: '<img class="tree-photo" src="photos/larch.jpg" alt="Yellow trees" width="260">', starter: `.tree-photo {
  border-radius: 40px 40px 0 0;`, test: 'return sheet(".tree-photo {\\n  border-radius: 40px 40px 0 0;\\n}");', solution: `.tree-photo {
  border-radius: 40px 40px 0 0;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The photo of the desk (\`.desk-photo\`): the corner top right is 70 pixels wide and 20 pixels high in its curve
- The gift box (\`.gift\`): the shape looks like a drop of water: 60% 40% 30% 70% wide, 60% 30% 70% 40% high`, hi: `**Do ek saath.**

- Desk ki photo (\`.desk-photo\`): top right kone ka mod 70 pixel chauda, 20 pixel ooncha
- Gift box (\`.gift\`): shape paani ki boond jaisa: chaudai 60% 40% 30% 70%, oonchai 60% 30% 70% 40%` }, html: `<style data-cs>
@layer base {
  .gift { background: #ffd9e3; color: #6d1031; font-weight: 600; padding: 48px 22px; }
}
</style>
<img class="desk-photo" src="photos/desk.jpg" alt="Desk" width="260">
<div class="gift">Open me</div>`, starter: '', test: 'return sheet(".desk-photo {\\n  border-top-right-radius: 70px 20px;\\n}\\n.gift {\\n  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;\\n}");', solution: `.desk-photo {
  border-top-right-radius: 70px 20px;
}
.gift {
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
}` } },
  ],
};
