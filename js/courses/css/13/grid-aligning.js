export default {
  id: 'grid-aligning',
  title: { en: 'Move things inside of the fields', hi: 'Khaanon ke andar khiskao' },
  blocks: [
    { en: `Six properties, one system. First the word: **justify** is left to right, **align** is top to bottom, **place** is both.

Then the ending: \`-items\` for all children inside of their fields, \`-self\` for one child, \`-content\` for the whole grid when it is smaller than its box.`, hi: `Chhe property, ek system. Pehle shabd: **justify** left-right, **align** upar-neeche, **place** dono.

Phir ant: \`-items\` saare bachche apne khaane mein, \`-self\` ek bachcha, \`-content\` poora grid jab wo box se chhota ho.` },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 80px;
  place-items: center;
}
.two {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  justify-items: end;
}
.three {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 80px;
  align-items: end;
}
.four {
  display: grid;
  grid-template-columns: repeat(3, 60px);
  justify-content: center;
}
.five {
  display: grid;
  grid-template-columns: repeat(3, 60px);
  justify-content: space-between;
}
.six {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  height: 300px;
  align-content: center;
}
.seven {
  display: grid;
  grid-template-columns: repeat(2, 70px);
  height: 260px;
  place-content: end center;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .shelf { background: #f8e7d2; }
  .shelf i { padding: 14px; background: #a8480f; color: white; font-style: normal; font-weight: 700; }
}
</style>
<main class="show">
<section>
  <code>display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; place-items: center</code>
  <div class="shelf one"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-columns: repeat(3, 1fr); justify-items: end</code>
  <div class="shelf two"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; align-items: end</code>
  <div class="shelf three"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-columns: repeat(3, 60px); justify-content: center</code>
  <div class="shelf four"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-columns: repeat(3, 60px); justify-content: space-between</code>
  <div class="shelf five"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-columns: repeat(3, 1fr); height: 300px; align-content: center</code>
  <div class="shelf six"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-columns: repeat(2, 70px); height: 260px; place-content: end center</code>
  <div class="shelf seven"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; place-items: center\` | three equal columns, rows of 80 pixels, everything in the middle of its field |
| \`display: grid; grid-template-columns: repeat(3, 1fr); justify-items: end\` | three equal columns, everything at the right end of its field |
| \`display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; align-items: end\` | three equal columns, rows of 80 pixels, everything at the bottom of its field |
| \`display: grid; grid-template-columns: repeat(3, 60px); justify-content: center\` | three columns of 60 pixels, the whole grid in the middle |
| \`display: grid; grid-template-columns: repeat(3, 60px); justify-content: space-between\` | three columns of 60 pixels, the outer ones at the edges |
| \`display: grid; grid-template-columns: repeat(3, 1fr); height: 300px; align-content: center\` | three equal columns; in a box of 300 pixels all rows stand in the middle |
| \`display: grid; grid-template-columns: repeat(2, 70px); height: 260px; place-content: end center\` | two columns of 70 pixels in a box of 260: the whole grid at the bottom, in the middle |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; place-items: center\` | teen barabar column, 80 pixel ki row, sab apne khaane ke beech |
| \`display: grid; grid-template-columns: repeat(3, 1fr); justify-items: end\` | teen barabar column, sab khaane ke right mein |
| \`display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; align-items: end\` | teen barabar column, 80 pixel ki row, sab khaane ke neeche |
| \`display: grid; grid-template-columns: repeat(3, 60px); justify-content: center\` | 60 pixel ke teen column, poora grid beech mein |
| \`display: grid; grid-template-columns: repeat(3, 60px); justify-content: space-between\` | 60 pixel ke teen column, bahar wale kinare par |
| \`display: grid; grid-template-columns: repeat(3, 1fr); height: 300px; align-content: center\` | teen barabar column; 300 pixel ke box mein saari row beech |
| \`display: grid; grid-template-columns: repeat(2, 70px); height: 260px; place-content: end center\` | 260 ke box mein 70 pixel ke do column: poora grid neeche, beech mein |` },
    { quiz: [{ q: { en: 'What does `display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; align-items: end` do?', hi: '`display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; align-items: end` kya karta hai?' }, options: [{ en: 'Three equal columns, rows of 80 pixels, everything at the bottom of its field', hi: 'Teen barabar column, 80 pixel ki row, sab khaane ke neeche' }, { en: 'Three columns of 60 pixels, the outer ones at the edges', hi: '60 pixel ke teen column, bahar wale kinare par' }, { en: 'Two columns of 70 pixels in a box of 260: the whole grid at the bottom, in the middle', hi: '260 ke box mein 70 pixel ke do column: poora grid neeche, beech mein' }, { en: 'Three equal columns, everything at the right end of its field', hi: 'Teen barabar column, sab khaane ke right mein' }], answer: 0, why: { en: '`display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; align-items: end`: three equal columns, rows of 80 pixels, everything at the bottom of its field.', hi: '`display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; align-items: end`: teen barabar column, 80 pixel ki row, sab khaane ke neeche.' } }, { q: { en: 'Which line do you need for this: three equal columns, everything at the right end of its field?', hi: 'Iske liye kaunsi line: teen barabar column, sab khaane ke right mein?' }, options: ['display: grid; grid-template-columns: repeat(3, 1fr); justify-items: end', 'display: grid; grid-template-columns: repeat(3, 60px); justify-content: center', 'display: grid; grid-template-columns: repeat(3, 1fr); height: 300px; align-content: center', 'display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; place-items: center'], answer: 0, why: { en: '`display: grid; grid-template-columns: repeat(3, 1fr); justify-items: end` is the one. Three equal columns, everything at the right end of its field.', hi: '`display: grid; grid-template-columns: repeat(3, 1fr); justify-items: end` sahi hai. Teen barabar column, sab khaane ke right mein.' } }] },
    { exercise: { task: { en: '**The board** (`.board`): three equal columns, rows of 80 pixels, everything in the middle of its field. You need `display`, `grid-template-columns`, `grid-auto-rows`, `place-items`.', hi: '**Board** (`.board`): teen barabar column, 80 pixel ki row, sab apne khaane ke beech. Isme `display`, `grid-template-columns`, `grid-auto-rows`, `place-items` lagega.' }, html: `<style data-cs>
@layer base {
  .board { background: #ebe3fc; }
  .board i { padding: 14px; background: #6638d6; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="board"><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div>`, starter: '', test: 'return sheet(".board {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  grid-auto-rows: 80px;\\n  place-items: center;\\n}");', solution: `.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 80px;
  place-items: center;
}` } },
    { exercise: { task: { en: '**The garden beds** (`.garden`): three equal columns, everything at the right end of its field. You need `display`, `grid-template-columns`, `justify-items`.', hi: '**Bageeche ki kyariyan** (`.garden`): teen barabar column, sab khaane ke right mein. Isme `display`, `grid-template-columns`, `justify-items` lagega.' }, html: `<style data-cs>
@layer base {
  .garden { background: #dcf1e6; }
  .garden i { padding: 14px; background: #14764c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="garden"><i>Mint</i><i>Peas</i><i>Beans</i><i>Kale</i><i>Corn</i><i>Chilli</i></div>`, starter: '', test: 'return sheet(".garden {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  justify-items: end;\\n}");', solution: `.garden {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  justify-items: end;
}` } },
    { exercise: { task: { en: '**The week plan** (`.calendar`): three equal columns, rows of 80 pixels, everything at the bottom of its field. You need `display`, `grid-template-columns`, `grid-auto-rows`, `align-items`.', hi: '**Hafte ka plan** (`.calendar`): teen barabar column, 80 pixel ki row, sab khaane ke neeche. Isme `display`, `grid-template-columns`, `grid-auto-rows`, `align-items` lagega.' }, html: `<style data-cs>
@layer base {
  .calendar { background: #fde2ea; }
  .calendar i { padding: 14px; background: #c02358; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="calendar"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>`, starter: '', test: 'return sheet(".calendar {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  grid-auto-rows: 80px;\\n  align-items: end;\\n}");', solution: `.calendar {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 80px;
  align-items: end;
}` } },
    { exercise: { task: { en: '**The lockers** (`.lockers`): three columns of 60 pixels, the whole grid in the middle. You need `display`, `grid-template-columns`, `justify-content`.', hi: '**Lockers** (`.lockers`): 60 pixel ke teen column, poora grid beech mein. Isme `display`, `grid-template-columns`, `justify-content` lagega.' }, html: `<style data-cs>
@layer base {
  .lockers { background: #e6e9ee; }
  .lockers i { padding: 14px; background: #37475c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="lockers"><i>11</i><i>12</i><i>13</i><i>14</i><i>15</i><i>16</i></div>`, starter: '', test: 'return sheet(".lockers {\\n  display: grid;\\n  grid-template-columns: repeat(3, 60px);\\n  justify-content: center;\\n}");', solution: `.lockers {
  display: grid;
  grid-template-columns: repeat(3, 60px);
  justify-content: center;
}` } },
    { exercise: { task: { en: '**The photo wall** (`.wall`): three columns of 60 pixels, the outer ones at the edges.', hi: '**Photo wall** (`.wall`): 60 pixel ke teen column, bahar wale kinare par.' }, html: `<style data-cs>
@layer base {
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="wall"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>`, starter: '', test: 'return sheet(".wall {\\n  display: grid;\\n  grid-template-columns: repeat(3, 60px);\\n  justify-content: space-between;\\n}");', solution: `.wall {
  display: grid;
  grid-template-columns: repeat(3, 60px);
  justify-content: space-between;
}`, hint: { en: 'You need `display`, `grid-template-columns`, `justify-content`.', hi: 'Isme `display`, `grid-template-columns`, `justify-content` lagega.' } } },
    { exercise: { task: { en: '**The shelf** (`.shelf`): three equal columns; in a box of 300 pixels all rows stand in the middle.', hi: '**Shelf** (`.shelf`): teen barabar column; 300 pixel ke box mein saari row beech.' }, html: `<style data-cs>
@layer base {
  .shelf { background: #f8e7d2; }
  .shelf i { padding: 14px; background: #a8480f; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="shelf"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>`, starter: '', test: 'return sheet(".shelf {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  height: 300px;\\n  align-content: center;\\n}");', solution: `.shelf {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  height: 300px;
  align-content: center;
}`, hint: { en: 'You need `display`, `grid-template-columns`, `height`, `align-content`.', hi: 'Isme `display`, `grid-template-columns`, `height`, `align-content` lagega.' } } },
    { exercise: { task: { en: '**The board** (`.board`): two columns of 70 pixels in a box of 260: the whole grid at the bottom, in the middle.', hi: '**Board** (`.board`): 260 ke box mein 70 pixel ke do column: poora grid neeche, beech mein.' }, html: `<style data-cs>
@layer base {
  .board { background: #ebe3fc; }
  .board i { padding: 14px; background: #6638d6; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="board"><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div>`, starter: '', test: 'return sheet(".board {\\n  display: grid;\\n  grid-template-columns: repeat(2, 70px);\\n  height: 260px;\\n  place-content: end center;\\n}");', solution: `.board {
  display: grid;
  grid-template-columns: repeat(2, 70px);
  height: 260px;
  place-content: end center;
}`, hint: { en: 'You need `display`, `grid-template-columns`, `height`, `place-content`.', hi: 'Isme `display`, `grid-template-columns`, `height`, `place-content` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The garden beds** (`.garden`): three equal columns, rows of 80 pixels, everything at the bottom of its field.', hi: '**Khaali jagah bharo.** **Bageeche ki kyariyan** (`.garden`): teen barabar column, 80 pixel ki row, sab khaane ke neeche.' }, html: `<style data-cs>
@layer base {
  .garden { background: #dcf1e6; }
  .garden i { padding: 14px; background: #14764c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="garden"><i>Mint</i><i>Peas</i><i>Beans</i><i>Kale</i><i>Corn</i><i>Chilli</i></div>`, starter: `.garden {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 80px;
  ___: end;
}`, test: 'return sheet(".garden {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  grid-auto-rows: 80px;\\n  align-items: end;\\n}");', solution: `.garden {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 80px;
  align-items: end;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The week plan** (`.calendar`): three columns of 60 pixels, the outer ones at the edges.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Hafte ka plan** (`.calendar`): 60 pixel ke teen column, bahar wale kinare par.' }, html: `<style data-cs>
@layer base {
  .calendar { background: #fde2ea; }
  .calendar i { padding: 14px; background: #c02358; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="calendar"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>`, starter: `.calendar {
  display: grid;
  grid-template-columns: repeat(3, 60px);
  justify-content: space-between;`, test: 'return sheet(".calendar {\\n  display: grid;\\n  grid-template-columns: repeat(3, 60px);\\n  justify-content: space-between;\\n}");', solution: `.calendar {
  display: grid;
  grid-template-columns: repeat(3, 60px);
  justify-content: space-between;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The lockers (\`.lockers\`): three columns of 60 pixels, the outer ones at the edges
- The photo wall (\`.wall\`): three columns of 60 pixels, the whole grid in the middle`, hi: `**Do ek saath.**

- Lockers (\`.lockers\`): 60 pixel ke teen column, bahar wale kinare par
- Photo wall (\`.wall\`): 60 pixel ke teen column, poora grid beech mein` }, html: `<style data-cs>
@layer base {
  .lockers { background: #e6e9ee; }
  .lockers i { padding: 14px; background: #37475c; color: white; font-style: normal; font-weight: 700; }
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="lockers"><i>11</i><i>12</i><i>13</i><i>14</i><i>15</i><i>16</i></div>
<div class="wall"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>`, starter: '', test: 'return sheet(".lockers {\\n  display: grid;\\n  grid-template-columns: repeat(3, 60px);\\n  justify-content: space-between;\\n}\\n.wall {\\n  display: grid;\\n  grid-template-columns: repeat(3, 60px);\\n  justify-content: center;\\n}");', solution: `.lockers {
  display: grid;
  grid-template-columns: repeat(3, 60px);
  justify-content: space-between;
}
.wall {
  display: grid;
  grid-template-columns: repeat(3, 60px);
  justify-content: center;
}` } },
    { exercise: { task: { en: 'Only B stands in the middle of its field (both directions).', hi: 'Sirf B apne khaane ke beech (dono disha).' }, html: `<style data-cs>
@layer base {
  .room { display: grid; grid-template-columns: repeat(3, 1fr); height: 120px; background: #eef4ff; gap: 4px; } .room b { background: #ffcf5c; padding: 8px; }
}
</style>
<div class="room"><b class="a">A</b><b class="b">B</b><b class="c">C</b></div>`, starter: '', test: 'return sheet(".b {\\n  place-self: center;\\n}");', solution: `.b {
  place-self: center;
}` } },
    { exercise: { task: { en: 'A stands at the bottom (`align-self`), C on the right (`justify-self`).', hi: 'A neeche (`align-self`), C right mein (`justify-self`).' }, html: `<style data-cs>
@layer base {
  .room { display: grid; grid-template-columns: repeat(3, 1fr); height: 120px; background: #eef4ff; gap: 4px; } .room b { background: #ffcf5c; padding: 8px; }
}
</style>
<div class="room"><b class="a">A</b><b class="b">B</b><b class="c">C</b></div>`, starter: '', test: 'return sheet(".a {\\n  align-self: end;\\n}\\n.c {\\n  justify-self: end;\\n}");', solution: `.a {
  align-self: end;
}
.c {
  justify-self: end;
}` } },
  ],
};
