export default {
  id: 'gap-lines',
  title: { en: 'Lines in the gaps', hi: 'Gap mein lines' },
  blocks: [
    { en: 'New in CSS: the gaps of Flex and Grid can have lines like a newspaper, without borders and tricks. `column-rule` stands between columns, `row-rule` between rows, `rule` is both.', hi: 'CSS mein naya: Flex aur Grid ke gap mein akhbaar jaisi lines, bina border aur trick. `column-rule` column ke beech, `row-rule` row ke beech, `rule` dono.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  column-rule: 1px solid gray;
}
.two {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  row-rule: 2px dashed crimson;
}
.three {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  rule: 1px solid teal;
}
.four {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  column-rule: 3px dotted orange;
  row-rule: 1px solid orange;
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
  <code>display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 1px solid gray</code>
  <div class="shelf one"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; row-rule: 2px dashed crimson</code>
  <div class="shelf two"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; rule: 1px solid teal</code>
  <div class="shelf three"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
<section>
  <code>display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; column-rule: 3px dotted orange; row-rule: 1px solid orange</code>
  <div class="shelf four"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 1px solid gray\` | three equal columns, 20 pixels apart, with a \`gray\` line of 1 pixel between the columns |
| \`display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; row-rule: 2px dashed crimson\` | three equal columns, 20 pixels apart, with a dashed \`crimson\` line of 2 pixels between the rows |
| \`display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; rule: 1px solid teal\` | two equal columns, 24 pixels apart, with \`teal\` lines of 1 pixel in both directions |
| \`display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; column-rule: 3px dotted orange; row-rule: 1px solid orange\` | three equal columns, 16 pixels apart, dotted 3 pixel lines between columns, solid 1 pixel lines between rows, all \`orange\` |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 1px solid gray\` | teen barabar column, 20 pixel doori, column ke beech 1 pixel ki \`gray\` line |
| \`display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; row-rule: 2px dashed crimson\` | teen barabar column, 20 pixel doori, row ke beech 2 pixel ki dashed \`crimson\` line |
| \`display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; rule: 1px solid teal\` | do barabar column, 24 pixel doori, dono disha mein 1 pixel ki \`teal\` line |
| \`display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; column-rule: 3px dotted orange; row-rule: 1px solid orange\` | teen barabar column, 16 pixel doori, column ke beech 3 pixel dotted, row ke beech 1 pixel thos, sab \`orange\` |` },
    { tip: { en: `**New.** These browsers know it:

- \`row-rule\`, \`rule\`: Chrome 149+, Firefox not yet, Safari not yet

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`row-rule\`, \`rule\`: Chrome 149+, Firefox abhi nahi, Safari abhi nahi

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 1px solid gray` do?', hi: '`display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 1px solid gray` kya karta hai?' }, options: [{ en: 'Three equal columns, 20 pixels apart, with a dashed `crimson` line of 2 pixels between the rows', hi: 'Teen barabar column, 20 pixel doori, row ke beech 2 pixel ki dashed `crimson` line' }, { en: 'Two equal columns, 24 pixels apart, with `teal` lines of 1 pixel in both directions', hi: 'Do barabar column, 24 pixel doori, dono disha mein 1 pixel ki `teal` line' }, { en: 'Three equal columns, 16 pixels apart, dotted 3 pixel lines between columns, solid 1 pixel lines between rows, all `orange`', hi: 'Teen barabar column, 16 pixel doori, column ke beech 3 pixel dotted, row ke beech 1 pixel thos, sab `orange`' }, { en: 'Three equal columns, 20 pixels apart, with a `gray` line of 1 pixel between the columns', hi: 'Teen barabar column, 20 pixel doori, column ke beech 1 pixel ki `gray` line' }], answer: 3, why: { en: '`display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 1px solid gray`: three equal columns, 20 pixels apart, with a `gray` line of 1 pixel between the columns.', hi: '`display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 1px solid gray`: teen barabar column, 20 pixel doori, column ke beech 1 pixel ki `gray` line.' } }, { q: { en: 'Which line do you need for this: three equal columns, 16 pixels apart, dotted 3 pixel lines between columns, solid 1 pixel lines between rows, all `orange`?', hi: 'Iske liye kaunsi line: teen barabar column, 16 pixel doori, column ke beech 3 pixel dotted, row ke beech 1 pixel thos, sab `orange`?' }, options: ['display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 1px solid gray', 'display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; row-rule: 2px dashed crimson', 'display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; rule: 1px solid teal', 'display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; column-rule: 3px dotted orange; row-rule: 1px solid orange'], answer: 3, why: { en: '`display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; column-rule: 3px dotted orange; row-rule: 1px solid orange` is the one. Three equal columns, 16 pixels apart, dotted 3 pixel lines between columns, solid 1 pixel lines between rows, all `orange`.', hi: '`display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; column-rule: 3px dotted orange; row-rule: 1px solid orange` sahi hai. Teen barabar column, 16 pixel doori, column ke beech 3 pixel dotted, row ke beech 1 pixel thos, sab `orange`.' } }] },
    { exercise: { task: { en: '**The board** (`.board`): three equal columns, 20 pixels apart, with a `gray` line of 1 pixel between the columns. You need `display`, `grid-template-columns`, `gap`, `column-rule`.', hi: '**Board** (`.board`): teen barabar column, 20 pixel doori, column ke beech 1 pixel ki `gray` line. Isme `display`, `grid-template-columns`, `gap`, `column-rule` lagega.' }, html: `<style data-cs>
@layer base {
  .board { background: #ebe3fc; }
  .board i { padding: 14px; background: #6638d6; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="board"><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div>`, starter: '', test: 'return sheet(".board {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 20px;\\n  column-rule: 1px solid gray;\\n}");', solution: `.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  column-rule: 1px solid gray;
}` } },
    { exercise: { task: { en: '**The garden beds** (`.garden`): three equal columns, 20 pixels apart, with a dashed `crimson` line of 2 pixels between the rows. You need `display`, `grid-template-columns`, `gap`, `row-rule`.', hi: '**Bageeche ki kyariyan** (`.garden`): teen barabar column, 20 pixel doori, row ke beech 2 pixel ki dashed `crimson` line. Isme `display`, `grid-template-columns`, `gap`, `row-rule` lagega.' }, html: `<style data-cs>
@layer base {
  .garden { background: #dcf1e6; }
  .garden i { padding: 14px; background: #14764c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="garden"><i>Mint</i><i>Peas</i><i>Beans</i><i>Kale</i><i>Corn</i><i>Chilli</i></div>`, starter: '', test: 'return sheet(".garden {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 20px;\\n  row-rule: 2px dashed crimson;\\n}");', solution: `.garden {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  row-rule: 2px dashed crimson;
}` } },
    { exercise: { task: { en: '**The week plan** (`.calendar`): two equal columns, 24 pixels apart, with `teal` lines of 1 pixel in both directions.', hi: '**Hafte ka plan** (`.calendar`): do barabar column, 24 pixel doori, dono disha mein 1 pixel ki `teal` line.' }, html: `<style data-cs>
@layer base {
  .calendar { background: #fde2ea; }
  .calendar i { padding: 14px; background: #c02358; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="calendar"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>`, starter: '', test: 'return sheet(".calendar {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  gap: 24px;\\n  rule: 1px solid teal;\\n}");', solution: `.calendar {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  rule: 1px solid teal;
}`, hint: { en: 'You need `display`, `grid-template-columns`, `gap`, `rule`.', hi: 'Isme `display`, `grid-template-columns`, `gap`, `rule` lagega.' } } },
    { exercise: { task: { en: '**The lockers** (`.lockers`): three equal columns, 16 pixels apart, dotted 3 pixel lines between columns, solid 1 pixel lines between rows, all `orange`.', hi: '**Lockers** (`.lockers`): teen barabar column, 16 pixel doori, column ke beech 3 pixel dotted, row ke beech 1 pixel thos, sab `orange`.' }, html: `<style data-cs>
@layer base {
  .lockers { background: #e6e9ee; }
  .lockers i { padding: 14px; background: #37475c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="lockers"><i>11</i><i>12</i><i>13</i><i>14</i><i>15</i><i>16</i></div>`, starter: '', test: 'return sheet(".lockers {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 16px;\\n  column-rule: 3px dotted orange;\\n  row-rule: 1px solid orange;\\n}");', solution: `.lockers {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  column-rule: 3px dotted orange;
  row-rule: 1px solid orange;
}`, hint: { en: 'You need `display`, `grid-template-columns`, `gap`, `column-rule`, `row-rule`.', hi: 'Isme `display`, `grid-template-columns`, `gap`, `column-rule`, `row-rule` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The photo wall** (`.wall`): two equal columns, 24 pixels apart, with `teal` lines of 1 pixel in both directions.', hi: '**Khaali jagah bharo.** **Photo wall** (`.wall`): do barabar column, 24 pixel doori, dono disha mein 1 pixel ki `teal` line.' }, html: `<style data-cs>
@layer base {
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="wall"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>`, starter: `.wall {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  rule: ___;
}`, test: 'return sheet(".wall {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  gap: 24px;\\n  rule: 1px solid teal;\\n}");', solution: `.wall {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  rule: 1px solid teal;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The shelf** (`.shelf`): three equal columns, 16 pixels apart, dotted 3 pixel lines between columns, solid 1 pixel lines between rows, all `orange`.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Shelf** (`.shelf`): teen barabar column, 16 pixel doori, column ke beech 3 pixel dotted, row ke beech 1 pixel thos, sab `orange`.' }, html: `<style data-cs>
@layer base {
  .shelf { background: #f8e7d2; }
  .shelf i { padding: 14px; background: #a8480f; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="shelf"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>`, starter: `.shelf {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  column-rule: 3px dotted orange;
  row-rule = 1px solid orange;
}`, test: 'return sheet(".shelf {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 16px;\\n  column-rule: 3px dotted orange;\\n  row-rule: 1px solid orange;\\n}");', solution: `.shelf {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  column-rule: 3px dotted orange;
  row-rule: 1px solid orange;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The board (\`.board\`): three equal columns, 20 pixels apart, with a \`gray\` line of 1 pixel between the columns
- The garden beds (\`.garden\`): three equal columns, 20 pixels apart, with a dashed \`crimson\` line of 2 pixels between the rows`, hi: `**Do ek saath.**

- Board (\`.board\`): teen barabar column, 20 pixel doori, column ke beech 1 pixel ki \`gray\` line
- Bageeche ki kyariyan (\`.garden\`): teen barabar column, 20 pixel doori, row ke beech 2 pixel ki dashed \`crimson\` line` }, html: `<style data-cs>
@layer base {
  .board { background: #ebe3fc; }
  .board i { padding: 14px; background: #6638d6; color: white; font-style: normal; font-weight: 700; }
  .garden { background: #dcf1e6; }
  .garden i { padding: 14px; background: #14764c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="board"><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div>
<div class="garden"><i>Mint</i><i>Peas</i><i>Beans</i><i>Kale</i><i>Corn</i><i>Chilli</i></div>`, starter: '', test: 'return sheet(".board {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 20px;\\n  column-rule: 1px solid gray;\\n}\\n.garden {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 20px;\\n  row-rule: 2px dashed crimson;\\n}");', solution: `.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  column-rule: 1px solid gray;
}
.garden {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  row-rule: 2px dashed crimson;
}` } },
    { exercise: { task: { en: 'Single parts: three equal columns, gap `20px`, `row-rule-style: solid`, `row-rule-width: 2px`, `row-rule-color: seagreen`.', hi: 'Alag hisse: teen barabar column, gap `20px`, `row-rule-style: solid`, `row-rule-width: 2px`, `row-rule-color: seagreen`.' }, html: `<style data-cs>
@layer base {
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="wall"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>`, starter: '', test: 'return sheet(".wall {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 20px;\\n  row-rule-style: solid;\\n  row-rule-width: 2px;\\n  row-rule-color: seagreen;\\n}");', solution: `.wall {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  row-rule-style: solid;
  row-rule-width: 2px;
  row-rule-color: seagreen;
}` } },
    { exercise: { task: { en: 'The lines are shorter than the fields: gap `20px`, three equal columns, `rule: 1px solid black`, `rule-inset: 8px`.', hi: 'Lines khaanon se chhoti: gap `20px`, teen barabar column, `rule: 1px solid black`, `rule-inset: 8px`.' }, html: `<style data-cs>
@layer base {
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="wall"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>`, starter: '', test: 'return sheet(".wall {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 20px;\\n  rule: 1px solid black;\\n  rule-inset: 8px;\\n}");', solution: `.wall {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  rule: 1px solid black;
  rule-inset: 8px;
}` } },
  ],
};
