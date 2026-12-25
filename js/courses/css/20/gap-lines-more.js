export default {
  id: 'gap-lines-more',
  title: { en: 'Lines between columns and rows, in detail', hi: 'Column aur row ke beech lines, vistaar se' },
  blocks: [
    { en: 'You know `column-rule`. New in Chrome: the same for rows (`row-rule`) and in flex and grid. And details: where a line begins, whether it is cut at crossings.', hi: '`column-rule` jaante ho. Chrome mein naya: row ke liye bhi (`row-rule`), flex aur grid mein. Aur baareekiyan: line kahan shuru, crossing par kate ya nahi.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  column-rule: 2px solid teal;
}
.two {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  row-rule: 3px dotted crimson;
}
.three {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  rule: 1px solid gray;
}
.four {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  rule: 2px solid;
  rule-color: gold;
}
.five {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  rule-style: dashed;
  rule-width: 2px;
}
.six {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
  column-rule: 2px solid navy;
  column-rule-break: none;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .calendar { background: #fde2ea; }
  .calendar i { padding: 14px; background: #c02358; color: white; font-style: normal; font-weight: 700; }
}
</style>
<main class="show">
<section>
  <code>… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 2px solid teal; }</code>
  <div class="calendar one"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>
</section>
<section>
  <code>… { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; row-rule: 3px dotted crimson; }</code>
  <div class="calendar two"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>
</section>
<section>
  <code>… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; rule: 1px solid gray; }</code>
  <div class="calendar three"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>
</section>
<section>
  <code>… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; rule: 2px solid; rule-color: gold; }</code>
  <div class="calendar four"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>
</section>
<section>
  <code>… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; rule-style: dashed; rule-width: 2px; }</code>
  <div class="calendar five"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>
</section>
<section>
  <code>… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; column-rule: 2px solid navy; column-rule-break: none; }</code>
  <div class="calendar six"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 2px solid teal; }\` | three columns, 20 pixels apart, a teal line in the gaps |
| \`… { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; row-rule: 3px dotted crimson; }\` | two columns, 24 pixels apart, dotted red lines between the rows |
| \`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; rule: 1px solid gray; }\` | three columns, 16 pixels apart, grey lines in all gaps with one word: \`rule\` |
| \`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; rule: 2px solid; rule-color: gold; }\` | lines of 2 pixels everywhere, 22 pixels apart, coloured with \`rule-color: gold\` |
| \`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; rule-style: dashed; rule-width: 2px; }\` | dashed lines of 2 pixels, 18 pixels apart, with \`rule-style\` and \`rule-width\` |
| \`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; column-rule: 2px solid navy; column-rule-break: none; }\` | navy lines, 26 pixels apart, that run through all crossings (\`column-rule-break: none\`) |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 2px solid teal; }\` | teen column, 20 pixel doori, gap mein teal line |
| \`… { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; row-rule: 3px dotted crimson; }\` | do column, 24 pixel doori, row ke beech laal dotted line |
| \`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; rule: 1px solid gray; }\` | teen column, 16 pixel, saari gap mein grey line, ek shabd: \`rule\` |
| \`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; rule: 2px solid; rule-color: gold; }\` | har jagah 2 pixel line, 22 pixel doori, \`rule-color: gold\` |
| \`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; rule-style: dashed; rule-width: 2px; }\` | dashed 2 pixel line, 18 pixel doori, \`rule-style\` aur \`rule-width\` se |
| \`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; column-rule: 2px solid navy; column-rule-break: none; }\` | navy line, 26 pixel doori, crossing ke paar (\`column-rule-break: none\`) |` },
    { tip: { en: `**New.** These browsers know it:

- \`row-rule\`, \`rule\`, \`rule-color\`, \`rule-style\`, \`rule-width\`, \`column-rule-break\`: Chrome 149+, Firefox not yet, Safari not yet

Older browsers skip the line, the rest of the page still works.`, hi: `**Naya.** Ye browsers ise jaante hain:

- \`row-rule\`, \`rule\`, \`rule-color\`, \`rule-style\`, \`rule-width\`, \`column-rule-break\`: Chrome 149+, Firefox abhi nahi, Safari abhi nahi

Purane browser ye line chhod dete hain, baaki page chalta rehta hai.` } },
    { quiz: [{ q: { en: 'What does `… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 2px solid teal; }` do?', hi: '`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 2px solid teal; }` kya karta hai?' }, options: [{ en: 'Three columns, 16 pixels apart, grey lines in all gaps with one word: `rule`', hi: 'Teen column, 16 pixel, saari gap mein grey line, ek shabd: `rule`' }, { en: 'Lines of 2 pixels everywhere, 22 pixels apart, coloured with `rule-color: gold`', hi: 'Har jagah 2 pixel line, 22 pixel doori, `rule-color: gold`' }, { en: 'Three columns, 20 pixels apart, a teal line in the gaps', hi: 'Teen column, 20 pixel doori, gap mein teal line' }, { en: 'Two columns, 24 pixels apart, dotted red lines between the rows', hi: 'Do column, 24 pixel doori, row ke beech laal dotted line' }], answer: 2, why: { en: '`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 2px solid teal; }`: three columns, 20 pixels apart, a teal line in the gaps.', hi: '`… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; column-rule: 2px solid teal; }`: teen column, 20 pixel doori, gap mein teal line.' } }, { q: { en: 'Which line do you need for this: two columns, 24 pixels apart, dotted red lines between the rows?', hi: 'Iske liye kaunsi line: do column, 24 pixel doori, row ke beech laal dotted line?' }, options: ['… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; rule: 2px solid; rule-color: gold; }', '… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; rule-style: dashed; rule-width: 2px; }', '… { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; row-rule: 3px dotted crimson; }', '… { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; rule: 1px solid gray; }'], answer: 2, why: { en: '`… { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; row-rule: 3px dotted crimson; }` is the one. Two columns, 24 pixels apart, dotted red lines between the rows.', hi: '`… { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; row-rule: 3px dotted crimson; }` sahi hai. Do column, 24 pixel doori, row ke beech laal dotted line.' } }] },
    { exercise: { task: { en: '**The lockers** (`.lockers`): three columns, 20 pixels apart, a teal line in the gaps. You need `display`, `grid-template-columns`, `gap`, `column-rule`.', hi: '**Lockers** (`.lockers`): teen column, 20 pixel doori, gap mein teal line. Isme `display`, `grid-template-columns`, `gap`, `column-rule` lagega.' }, html: `<style data-cs>
@layer base {
  .lockers { background: #e6e9ee; }
  .lockers i { padding: 14px; background: #37475c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="lockers"><i>11</i><i>12</i><i>13</i><i>14</i><i>15</i><i>16</i></div>`, starter: '', test: 'return sheet(".lockers {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 20px;\\n  column-rule: 2px solid teal;\\n}");', solution: `.lockers {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  column-rule: 2px solid teal;
}` } },
    { exercise: { task: { en: '**The photo wall** (`.wall`): two columns, 24 pixels apart, dotted red lines between the rows. You need `display`, `grid-template-columns`, `gap`, `row-rule`.', hi: '**Photo wall** (`.wall`): do column, 24 pixel doori, row ke beech laal dotted line. Isme `display`, `grid-template-columns`, `gap`, `row-rule` lagega.' }, html: `<style data-cs>
@layer base {
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="wall"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>`, starter: '', test: 'return sheet(".wall {\\n  display: grid;\\n  grid-template-columns: repeat(2, 1fr);\\n  gap: 24px;\\n  row-rule: 3px dotted crimson;\\n}");', solution: `.wall {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  row-rule: 3px dotted crimson;
}` } },
    { exercise: { task: { en: '**The shelf** (`.shelf`): three columns, 16 pixels apart, grey lines in all gaps with one word: `rule`. You need `display`, `grid-template-columns`, `gap`, `rule`.', hi: '**Shelf** (`.shelf`): teen column, 16 pixel, saari gap mein grey line, ek shabd: `rule`. Isme `display`, `grid-template-columns`, `gap`, `rule` lagega.' }, html: `<style data-cs>
@layer base {
  .shelf { background: #f8e7d2; }
  .shelf i { padding: 14px; background: #a8480f; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="shelf"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>`, starter: '', test: 'return sheet(".shelf {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 16px;\\n  rule: 1px solid gray;\\n}");', solution: `.shelf {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  rule: 1px solid gray;
}` } },
    { exercise: { task: { en: '**The board** (`.board`): lines of 2 pixels everywhere, 22 pixels apart, coloured with `rule-color: gold`.', hi: '**Board** (`.board`): har jagah 2 pixel line, 22 pixel doori, `rule-color: gold`.' }, html: `<style data-cs>
@layer base {
  .board { background: #ebe3fc; }
  .board i { padding: 14px; background: #6638d6; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="board"><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div>`, starter: '', test: 'return sheet(".board {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 22px;\\n  rule: 2px solid;\\n  rule-color: gold;\\n}");', solution: `.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  rule: 2px solid;
  rule-color: gold;
}`, hint: { en: 'You need `display`, `grid-template-columns`, `gap`, `rule`, `rule-color`.', hi: 'Isme `display`, `grid-template-columns`, `gap`, `rule`, `rule-color` lagega.' } } },
    { exercise: { task: { en: '**The garden beds** (`.garden`): dashed lines of 2 pixels, 18 pixels apart, with `rule-style` and `rule-width`.', hi: '**Bageeche ki kyariyan** (`.garden`): dashed 2 pixel line, 18 pixel doori, `rule-style` aur `rule-width` se.' }, html: `<style data-cs>
@layer base {
  .garden { background: #dcf1e6; }
  .garden i { padding: 14px; background: #14764c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="garden"><i>Mint</i><i>Peas</i><i>Beans</i><i>Kale</i><i>Corn</i><i>Chilli</i></div>`, starter: '', test: 'return sheet(".garden {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 18px;\\n  rule-style: dashed;\\n  rule-width: 2px;\\n}");', solution: `.garden {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  rule-style: dashed;
  rule-width: 2px;
}`, hint: { en: 'You need `display`, `grid-template-columns`, `gap`, `rule-style`, `rule-width`.', hi: 'Isme `display`, `grid-template-columns`, `gap`, `rule-style`, `rule-width` lagega.' } } },
    { exercise: { task: { en: '**The week plan** (`.calendar`): navy lines, 26 pixels apart, that run through all crossings (`column-rule-break: none`).', hi: '**Hafte ka plan** (`.calendar`): navy line, 26 pixel doori, crossing ke paar (`column-rule-break: none`).' }, html: `<style data-cs>
@layer base {
  .calendar { background: #fde2ea; }
  .calendar i { padding: 14px; background: #c02358; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="calendar"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>`, starter: '', test: 'return sheet(".calendar {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 26px;\\n  column-rule: 2px solid navy;\\n  column-rule-break: none;\\n}");', solution: `.calendar {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
  column-rule: 2px solid navy;
  column-rule-break: none;
}`, hint: { en: 'You need `display`, `grid-template-columns`, `gap`, `column-rule`, `column-rule-break`.', hi: 'Isme `display`, `grid-template-columns`, `gap`, `column-rule`, `column-rule-break` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The photo wall** (`.wall`): three columns, 20 pixels apart, a teal line in the gaps.', hi: '**Khaali jagah bharo.** **Photo wall** (`.wall`): teen column, 20 pixel doori, gap mein teal line.' }, html: `<style data-cs>
@layer base {
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="wall"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>`, starter: `.wall {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  column-rule: ___;
}`, test: 'return sheet(".wall {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 20px;\\n  column-rule: 2px solid teal;\\n}");', solution: `.wall {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  column-rule: 2px solid teal;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The board** (`.board`): three columns, 16 pixels apart, grey lines in all gaps with one word: `rule`.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Board** (`.board`): teen column, 16 pixel, saari gap mein grey line, ek shabd: `rule`.' }, html: `<style data-cs>
@layer base {
  .board { background: #ebe3fc; }
  .board i { padding: 14px; background: #6638d6; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="board"><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div>`, starter: `.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  rules: 1px solid gray;
}`, test: 'return sheet(".board {\\n  display: grid;\\n  grid-template-columns: repeat(3, 1fr);\\n  gap: 16px;\\n  rule: 1px solid gray;\\n}");', solution: `.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  rule: 1px solid gray;
}` } },
  ],
};
