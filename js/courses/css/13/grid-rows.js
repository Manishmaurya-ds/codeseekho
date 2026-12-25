export default {
  id: 'grid-rows',
  title: { en: 'Rows, and rows that nobody ordered', hi: 'Row, aur wo row jo kisi ne maangi nahi' },
  blocks: [
    { en: '`grid-template-rows` orders rows. If there are more children than fields, Grid adds rows by itself; `grid-auto-rows` says how high these are. `grid-auto-flow: column` fills from top to bottom instead, and `dense` closes holes.', hi: '`grid-template-rows` row maangta hai. Bachche khaanon se zyada hon to Grid khud row jodta hai; `grid-auto-rows` unki oonchai batata hai. `grid-auto-flow: column` upar se neeche bharta hai, `dense` chhed bharta hai.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { display: grid; grid-template-rows: 80px 40px; }
.two { display: grid; grid-auto-rows: 60px; }
.three {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(70px, auto);
}
.four {
  display: grid;
  grid-template-rows: repeat(3, 50px);
  grid-auto-flow: column;
  gap: 6px;
}
.five {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 90px;
  gap: 6px;
}
.six {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  row-gap: 20px;
  column-gap: 4px;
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
  <code>display: grid; grid-template-rows: 80px 40px</code>
  <div class="shelf one"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-auto-rows: 60px</code>
  <div class="shelf two"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-columns: repeat(2, 1fr); grid-auto-rows: minmax(70px, auto)</code>
  <div class="shelf three"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-rows: repeat(3, 50px); grid-auto-flow: column; gap: 6px</code>
  <div class="shelf four"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-auto-flow: column; grid-auto-columns: 90px; gap: 6px</code>
  <div class="shelf five"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-columns: repeat(3, 1fr); row-gap: 20px; column-gap: 4px</code>
  <div class="shelf six"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`display: grid; grid-template-rows: 80px 40px\` | the first row is 80, the second 40 pixels high |
| \`display: grid; grid-auto-rows: 60px\` | every row that is needed is 60 pixels high |
| \`display: grid; grid-template-columns: repeat(2, 1fr); grid-auto-rows: minmax(70px, auto)\` | two equal columns; the rows are at least 70 pixels high and grow if needed |
| \`display: grid; grid-template-rows: repeat(3, 50px); grid-auto-flow: column; gap: 6px\` | three rows of 50 pixels, filled from top to bottom, 6 pixels apart |
| \`display: grid; grid-auto-flow: column; grid-auto-columns: 90px; gap: 6px\` | everything in one row, each column 90 pixels wide, 6 pixels apart |
| \`display: grid; grid-template-columns: repeat(3, 1fr); row-gap: 20px; column-gap: 4px\` | three equal columns, 20 pixels between the rows, 4 between the columns |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`display: grid; grid-template-rows: 80px 40px\` | pehli row 80, doosri 40 pixel oonchi |
| \`display: grid; grid-auto-rows: 60px\` | har zaroori row 60 pixel oonchi |
| \`display: grid; grid-template-columns: repeat(2, 1fr); grid-auto-rows: minmax(70px, auto)\` | do barabar column; row kam se kam 70 pixel, zaroorat par badhen |
| \`display: grid; grid-template-rows: repeat(3, 50px); grid-auto-flow: column; gap: 6px\` | 50 pixel ki teen row, upar se neeche bhari, 6 pixel doori |
| \`display: grid; grid-auto-flow: column; grid-auto-columns: 90px; gap: 6px\` | sab ek row mein, har column 90 pixel, 6 pixel doori |
| \`display: grid; grid-template-columns: repeat(3, 1fr); row-gap: 20px; column-gap: 4px\` | teen barabar column, row ke beech 20, column ke beech 4 pixel |` },
    { quiz: [{ q: { en: 'What does `display: grid; grid-auto-flow: column; grid-auto-columns: 90px; gap: 6px` do?', hi: '`display: grid; grid-auto-flow: column; grid-auto-columns: 90px; gap: 6px` kya karta hai?' }, options: [{ en: 'Three equal columns, 20 pixels between the rows, 4 between the columns', hi: 'Teen barabar column, row ke beech 20, column ke beech 4 pixel' }, { en: 'The first row is 80, the second 40 pixels high', hi: 'Pehli row 80, doosri 40 pixel oonchi' }, { en: 'Every row that is needed is 60 pixels high', hi: 'Har zaroori row 60 pixel oonchi' }, { en: 'Everything in one row, each column 90 pixels wide, 6 pixels apart', hi: 'Sab ek row mein, har column 90 pixel, 6 pixel doori' }], answer: 3, why: { en: '`display: grid; grid-auto-flow: column; grid-auto-columns: 90px; gap: 6px`: everything in one row, each column 90 pixels wide, 6 pixels apart.', hi: '`display: grid; grid-auto-flow: column; grid-auto-columns: 90px; gap: 6px`: sab ek row mein, har column 90 pixel, 6 pixel doori.' } }, { q: { en: 'Which line do you need for this: every row that is needed is 60 pixels high?', hi: 'Iske liye kaunsi line: har zaroori row 60 pixel oonchi?' }, options: ['display: grid; grid-template-columns: repeat(2, 1fr); grid-auto-rows: minmax(70px, auto)', 'display: grid; grid-template-rows: repeat(3, 50px); grid-auto-flow: column; gap: 6px', 'display: grid; grid-auto-flow: column; grid-auto-columns: 90px; gap: 6px', 'display: grid; grid-auto-rows: 60px'], answer: 3, why: { en: '`display: grid; grid-auto-rows: 60px` is the one. Every row that is needed is 60 pixels high.', hi: '`display: grid; grid-auto-rows: 60px` sahi hai. Har zaroori row 60 pixel oonchi.' } }] },
    { exercise: { task: { en: '**The board** (`.board`): the first row is 80, the second 40 pixels high. You need `display`, `grid-template-rows`.', hi: '**Board** (`.board`): pehli row 80, doosri 40 pixel oonchi. Isme `display`, `grid-template-rows` lagega.' }, html: `<style data-cs>
@layer base {
  .board { background: #ebe3fc; }
  .board i { padding: 14px; background: #6638d6; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="board"><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div>`, starter: '', test: 'return sheet(".board {\\n  display: grid;\\n  grid-template-rows: 80px 40px;\\n}");', solution: `.board {
  display: grid;
  grid-template-rows: 80px 40px;
}` } },
    { exercise: { task: { en: '**The garden beds** (`.garden`): every row that is needed is 60 pixels high. You need `display`, `grid-auto-rows`.', hi: '**Bageeche ki kyariyan** (`.garden`): har zaroori row 60 pixel oonchi. Isme `display`, `grid-auto-rows` lagega.' }, html: `<style data-cs>
@layer base {
  .garden { background: #dcf1e6; }
  .garden i { padding: 14px; background: #14764c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="garden"><i>Mint</i><i>Peas</i><i>Beans</i><i>Kale</i><i>Corn</i><i>Chilli</i></div>`, starter: '', test: 'return sheet(".garden {\\n  display: grid;\\n  grid-auto-rows: 60px;\\n}");', solution: `.garden {
  display: grid;
  grid-auto-rows: 60px;
}` } },
    { exercise: { task: { en: '**The week plan** (`.calendar`): two equal columns; the rows are at least 70 pixels high and grow if needed. You need `display`, `grid-template-columns`, `grid-auto-rows`.', hi: '**Hafte ka plan** (`.calendar`): do barabar column; row kam se kam 70 pixel, zaroorat par badhen. Isme `display`, `grid-template-columns`, `grid-auto-rows` lagega.' }, html: `<style data-cs>
@layer base {
  .calendar { background: #fde2ea; }
  .calendar i { padding: 14px; background: #c02358; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="calendar"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>`, starter: '', test: 'return sheet(".calendar {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  grid-auto-rows: minmax(70px, auto);\\n}");', solution: `.calendar {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(70px, auto);
}` } },
    { exercise: { task: { en: '**The lockers** (`.lockers`): three rows of 50 pixels, filled from top to bottom, 6 pixels apart.', hi: '**Lockers** (`.lockers`): 50 pixel ki teen row, upar se neeche bhari, 6 pixel doori.' }, html: `<style data-cs>
@layer base {
  .lockers { background: #e6e9ee; }
  .lockers i { padding: 14px; background: #37475c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="lockers"><i>11</i><i>12</i><i>13</i><i>14</i><i>15</i><i>16</i></div>`, starter: '', test: 'return sheet(".lockers {\\n  display: grid;\\n  grid-template-rows: repeat(3, 50px);\\n  grid-auto-flow: column;\\n  gap: 6px;\\n}");', solution: `.lockers {
  display: grid;
  grid-template-rows: repeat(3, 50px);
  grid-auto-flow: column;
  gap: 6px;
}`, hint: { en: 'You need `display`, `grid-template-rows`, `grid-auto-flow`, `gap`.', hi: 'Isme `display`, `grid-template-rows`, `grid-auto-flow`, `gap` lagega.' } } },
    { exercise: { task: { en: '**The photo wall** (`.wall`): everything in one row, each column 90 pixels wide, 6 pixels apart.', hi: '**Photo wall** (`.wall`): sab ek row mein, har column 90 pixel, 6 pixel doori.' }, html: `<style data-cs>
@layer base {
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="wall"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>`, starter: '', test: 'return sheet(".wall {\\n  display: grid;\\n  grid-auto-flow: column;\\n  grid-auto-columns: 90px;\\n  gap: 6px;\\n}");', solution: `.wall {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 90px;
  gap: 6px;
}`, hint: { en: 'You need `display`, `grid-auto-flow`, `grid-auto-columns`, `gap`.', hi: 'Isme `display`, `grid-auto-flow`, `grid-auto-columns`, `gap` lagega.' } } },
    { exercise: { task: { en: '**The shelf** (`.shelf`): three equal columns, 20 pixels between the rows, 4 between the columns.', hi: '**Shelf** (`.shelf`): teen barabar column, row ke beech 20, column ke beech 4 pixel.' }, html: `<style data-cs>
@layer base {
  .shelf { background: #f8e7d2; }
  .shelf i { padding: 14px; background: #a8480f; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="shelf"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>`, starter: '', test: 'return sheet(".shelf {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  row-gap: 20px;\\n  column-gap: 4px;\\n}");', solution: `.shelf {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  row-gap: 20px;
  column-gap: 4px;
}`, hint: { en: 'You need `display`, `grid-template-columns`, `row-gap`, `column-gap`.', hi: 'Isme `display`, `grid-template-columns`, `row-gap`, `column-gap` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The board** (`.board`): two equal columns; the rows are at least 70 pixels high and grow if needed.', hi: '**Khaali jagah bharo.** **Board** (`.board`): do barabar column; row kam se kam 70 pixel, zaroorat par badhen.' }, html: `<style data-cs>
@layer base {
  .board { background: #ebe3fc; }
  .board i { padding: 14px; background: #6638d6; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="board"><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div>`, starter: `.board {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: ___;
}`, test: 'return sheet(".board {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  grid-auto-rows: minmax(70px, auto);\\n}");', solution: `.board {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: minmax(70px, auto);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The week plan** (`.calendar`): every row that is needed is 60 pixels high.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Hafte ka plan** (`.calendar`): har zaroori row 60 pixel oonchi.' }, html: `<style data-cs>
@layer base {
  .calendar { background: #fde2ea; }
  .calendar i { padding: 14px; background: #c02358; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="calendar"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>`, starter: `.calendar {
  display: grid;
  grid-auto-rows 60px;
}`, test: 'return sheet(".calendar {\\n  display: grid;\\n  grid-auto-rows: 60px;\\n}");', solution: `.calendar {
  display: grid;
  grid-auto-rows: 60px;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The lockers (\`.lockers\`): the first row is 80, the second 40 pixels high
- The photo wall (\`.wall\`): three equal columns, 20 pixels between the rows, 4 between the columns`, hi: `**Do ek saath.**

- Lockers (\`.lockers\`): pehli row 80, doosri 40 pixel oonchi
- Photo wall (\`.wall\`): teen barabar column, row ke beech 20, column ke beech 4 pixel` }, html: `<style data-cs>
@layer base {
  .lockers { background: #e6e9ee; }
  .lockers i { padding: 14px; background: #37475c; color: white; font-style: normal; font-weight: 700; }
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="lockers"><i>11</i><i>12</i><i>13</i><i>14</i><i>15</i><i>16</i></div>
<div class="wall"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>`, starter: '', test: 'return sheet(".lockers {\\n  display: grid;\\n  grid-template-rows: 80px 40px;\\n}\\n.wall {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  row-gap: 20px;\\n  column-gap: 4px;\\n}");', solution: `.lockers {
  display: grid;
  grid-template-rows: 80px 40px;
}
.wall {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  row-gap: 20px;
  column-gap: 4px;
}` } },
  ],
};
