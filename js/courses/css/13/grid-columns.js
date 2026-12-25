export default {
  id: 'grid-columns',
  title: { en: 'Columns in every form', hi: 'Har tarah ke column' },
  blocks: [
    { en: 'The sizes of columns can be mixed freely.', hi: 'Column ke size khul kar mila sakte ho.' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one {
  display: grid;
  gap: 8px;
  grid-template-columns: 1fr 1fr 1fr;
}
.two {
  display: grid;
  gap: 8px;
  grid-template-columns: 90px 1fr;
}
.three {
  display: grid;
  gap: 8px;
  grid-template-columns: 1fr 3fr;
}
.four {
  display: grid;
  gap: 8px;
  grid-template-columns: auto 1fr;
}
.five {
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(2, 60px 1fr);
}
.six {
  display: grid;
  gap: 8px;
  grid-template-columns: minmax(80px, 160px) 1fr;
}
.seven {
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
}
.eight {
  display: grid;
  gap: 8px;
  grid-template-columns: fit-content(120px) 1fr;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<main class="show">
<section>
  <code>display: grid; gap: 8px; grid-template-columns: 1fr 1fr 1fr</code>
  <div class="wall one"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>
</section>
<section>
  <code>display: grid; gap: 8px; grid-template-columns: 90px 1fr</code>
  <div class="wall two"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>
</section>
<section>
  <code>display: grid; gap: 8px; grid-template-columns: 1fr 3fr</code>
  <div class="wall three"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>
</section>
<section>
  <code>display: grid; gap: 8px; grid-template-columns: auto 1fr</code>
  <div class="wall four"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>
</section>
<section>
  <code>display: grid; gap: 8px; grid-template-columns: repeat(2, 60px 1fr)</code>
  <div class="wall five"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>
</section>
<section>
  <code>display: grid; gap: 8px; grid-template-columns: minmax(80px, 160px) 1fr</code>
  <div class="wall six"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>
</section>
<section>
  <code>display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr))</code>
  <div class="wall seven"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>
</section>
<section>
  <code>display: grid; gap: 8px; grid-template-columns: fit-content(120px) 1fr</code>
  <div class="wall eight"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`display: grid; gap: 8px; grid-template-columns: 1fr 1fr 1fr\` | three equal columns, 8 pixels apart |
| \`display: grid; gap: 8px; grid-template-columns: 90px 1fr\` | the first column 90 pixels, the second takes the rest, 8 pixels apart |
| \`display: grid; gap: 8px; grid-template-columns: 1fr 3fr\` | the second column is three times as wide as the first, 8 pixels apart |
| \`display: grid; gap: 8px; grid-template-columns: auto 1fr\` | the first column is as wide as its longest text, the second takes the rest, 8 pixels apart |
| \`display: grid; gap: 8px; grid-template-columns: repeat(2, 60px 1fr)\` | the pattern "60 pixels, rest" twice, 8 pixels apart |
| \`display: grid; gap: 8px; grid-template-columns: minmax(80px, 160px) 1fr\` | the first column is between 80 and 160 pixels, the second takes the rest, 8 pixels apart |
| \`display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr))\` | as many columns of at least 90 pixels as fit, stretched to the full width (\`auto-fit\`), 8 pixels apart |
| \`display: grid; gap: 8px; grid-template-columns: fit-content(120px) 1fr\` | the first column as wide as its text, but at most 120 pixels, 8 pixels apart |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`display: grid; gap: 8px; grid-template-columns: 1fr 1fr 1fr\` | teen barabar column, 8 pixel doori |
| \`display: grid; gap: 8px; grid-template-columns: 90px 1fr\` | pehla column 90 pixel, doosra baaki, 8 pixel doori |
| \`display: grid; gap: 8px; grid-template-columns: 1fr 3fr\` | doosra column pehle se teen guna, 8 pixel doori |
| \`display: grid; gap: 8px; grid-template-columns: auto 1fr\` | pehla column apne sabse lambe text jitna, doosra baaki, 8 pixel doori |
| \`display: grid; gap: 8px; grid-template-columns: repeat(2, 60px 1fr)\` | "60 pixel, baaki" pattern do baar, 8 pixel doori |
| \`display: grid; gap: 8px; grid-template-columns: minmax(80px, 160px) 1fr\` | pehla column 80 se 160 pixel, doosra baaki, 8 pixel doori |
| \`display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr))\` | kam se kam 90 pixel ke jitne column aayen, poori chaudai tak khinche (\`auto-fit\`), 8 pixel doori |
| \`display: grid; gap: 8px; grid-template-columns: fit-content(120px) 1fr\` | pehla column text jitna, par zyada se zyada 120 pixel, 8 pixel doori |` },
    { quiz: [{ q: { en: 'What does `display: grid; gap: 8px; grid-template-columns: 1fr 3fr` do?', hi: '`display: grid; gap: 8px; grid-template-columns: 1fr 3fr` kya karta hai?' }, options: [{ en: 'The pattern "60 pixels, rest" twice, 8 pixels apart', hi: '"60 pixel, baaki" pattern do baar, 8 pixel doori' }, { en: 'The first column is between 80 and 160 pixels, the second takes the rest, 8 pixels apart', hi: 'Pehla column 80 se 160 pixel, doosra baaki, 8 pixel doori' }, { en: 'The second column is three times as wide as the first, 8 pixels apart', hi: 'Doosra column pehle se teen guna, 8 pixel doori' }, { en: 'The first column is as wide as its longest text, the second takes the rest, 8 pixels apart', hi: 'Pehla column apne sabse lambe text jitna, doosra baaki, 8 pixel doori' }], answer: 2, why: { en: '`display: grid; gap: 8px; grid-template-columns: 1fr 3fr`: the second column is three times as wide as the first, 8 pixels apart.', hi: '`display: grid; gap: 8px; grid-template-columns: 1fr 3fr`: doosra column pehle se teen guna, 8 pixel doori.' } }, { q: { en: 'Which line do you need for this: as many columns of at least 90 pixels as fit, stretched to the full width (`auto-fit`), 8 pixels apart?', hi: 'Iske liye kaunsi line: kam se kam 90 pixel ke jitne column aayen, poori chaudai tak khinche (`auto-fit`), 8 pixel doori?' }, options: ['display: grid; gap: 8px; grid-template-columns: 1fr 1fr 1fr', 'display: grid; gap: 8px; grid-template-columns: 90px 1fr', 'display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr))', 'display: grid; gap: 8px; grid-template-columns: fit-content(120px) 1fr'], answer: 2, why: { en: '`display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr))` is the one. As many columns of at least 90 pixels as fit, stretched to the full width (`auto-fit`), 8 pixels apart.', hi: '`display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr))` sahi hai. Kam se kam 90 pixel ke jitne column aayen, poori chaudai tak khinche (`auto-fit`), 8 pixel doori.' } }] },
    { exercise: { task: { en: '**The shelf** (`.shelf`): three equal columns, 8 pixels apart. You need `display`, `gap`, `grid-template-columns`.', hi: '**Shelf** (`.shelf`): teen barabar column, 8 pixel doori. Isme `display`, `gap`, `grid-template-columns` lagega.' }, html: `<style data-cs>
@layer base {
  .shelf { background: #f8e7d2; }
  .shelf i { padding: 14px; background: #a8480f; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="shelf"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>`, starter: '', test: 'return sheet(".shelf {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: 1fr 1fr 1fr;\\n}");', solution: `.shelf {
  display: grid;
  gap: 8px;
  grid-template-columns: 1fr 1fr 1fr;
}` } },
    { exercise: { task: { en: '**The board** (`.board`): the first column 90 pixels, the second takes the rest, 8 pixels apart. You need `display`, `gap`, `grid-template-columns`.', hi: '**Board** (`.board`): pehla column 90 pixel, doosra baaki, 8 pixel doori. Isme `display`, `gap`, `grid-template-columns` lagega.' }, html: `<style data-cs>
@layer base {
  .board { background: #ebe3fc; }
  .board i { padding: 14px; background: #6638d6; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="board"><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div>`, starter: '', test: 'return sheet(".board {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: 90px 1fr;\\n}");', solution: `.board {
  display: grid;
  gap: 8px;
  grid-template-columns: 90px 1fr;
}` } },
    { exercise: { task: { en: '**The garden beds** (`.garden`): the second column is three times as wide as the first, 8 pixels apart. You need `display`, `gap`, `grid-template-columns`.', hi: '**Bageeche ki kyariyan** (`.garden`): doosra column pehle se teen guna, 8 pixel doori. Isme `display`, `gap`, `grid-template-columns` lagega.' }, html: `<style data-cs>
@layer base {
  .garden { background: #dcf1e6; }
  .garden i { padding: 14px; background: #14764c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="garden"><i>Mint</i><i>Peas</i><i>Beans</i><i>Kale</i><i>Corn</i><i>Chilli</i></div>`, starter: '', test: 'return sheet(".garden {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: 1fr 3fr;\\n}");', solution: `.garden {
  display: grid;
  gap: 8px;
  grid-template-columns: 1fr 3fr;
}` } },
    { exercise: { task: { en: '**The week plan** (`.calendar`): the first column is as wide as its longest text, the second takes the rest, 8 pixels apart. You need `display`, `gap`, `grid-template-columns`.', hi: '**Hafte ka plan** (`.calendar`): pehla column apne sabse lambe text jitna, doosra baaki, 8 pixel doori. Isme `display`, `gap`, `grid-template-columns` lagega.' }, html: `<style data-cs>
@layer base {
  .calendar { background: #fde2ea; }
  .calendar i { padding: 14px; background: #c02358; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="calendar"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>`, starter: '', test: 'return sheet(".calendar {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: auto 1fr;\\n}");', solution: `.calendar {
  display: grid;
  gap: 8px;
  grid-template-columns: auto 1fr;
}` } },
    { exercise: { task: { en: '**The lockers** (`.lockers`): the pattern "60 pixels, rest" twice, 8 pixels apart.', hi: '**Lockers** (`.lockers`): "60 pixel, baaki" pattern do baar, 8 pixel doori.' }, html: `<style data-cs>
@layer base {
  .lockers { background: #e6e9ee; }
  .lockers i { padding: 14px; background: #37475c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="lockers"><i>11</i><i>12</i><i>13</i><i>14</i><i>15</i><i>16</i></div>`, starter: '', test: 'return sheet(".lockers {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: repeat(2, 60px 1fr);\\n}");', solution: `.lockers {
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(2, 60px 1fr);
}`, hint: { en: 'You need `display`, `gap`, `grid-template-columns`.', hi: 'Isme `display`, `gap`, `grid-template-columns` lagega.' } } },
    { exercise: { task: { en: '**The photo wall** (`.wall`): the first column is between 80 and 160 pixels, the second takes the rest, 8 pixels apart.', hi: '**Photo wall** (`.wall`): pehla column 80 se 160 pixel, doosra baaki, 8 pixel doori.' }, html: `<style data-cs>
@layer base {
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="wall"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>`, starter: '', test: 'return sheet(".wall {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: minmax(80px, 160px) 1fr;\\n}");', solution: `.wall {
  display: grid;
  gap: 8px;
  grid-template-columns: minmax(80px, 160px) 1fr;
}`, hint: { en: 'You need `display`, `gap`, `grid-template-columns`.', hi: 'Isme `display`, `gap`, `grid-template-columns` lagega.' } } },
    { exercise: { task: { en: '**The shelf** (`.shelf`): as many columns of at least 90 pixels as fit, stretched to the full width (`auto-fit`), 8 pixels apart.', hi: '**Shelf** (`.shelf`): kam se kam 90 pixel ke jitne column aayen, poori chaudai tak khinche (`auto-fit`), 8 pixel doori.' }, html: `<style data-cs>
@layer base {
  .shelf { background: #f8e7d2; }
  .shelf i { padding: 14px; background: #a8480f; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="shelf"><i>Tea</i><i>Rice</i><i>Salt</i><i>Oil</i><i>Dal</i><i>Honey</i></div>`, starter: '', test: 'return sheet(".shelf {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));\\n}");', solution: `.shelf {
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
}`, hint: { en: 'You need `display`, `gap`, `grid-template-columns`.', hi: 'Isme `display`, `gap`, `grid-template-columns` lagega.' } } },
    { exercise: { task: { en: '**The board** (`.board`): the first column as wide as its text, but at most 120 pixels, 8 pixels apart.', hi: '**Board** (`.board`): pehla column text jitna, par zyada se zyada 120 pixel, 8 pixel doori.' }, html: `<style data-cs>
@layer base {
  .board { background: #ebe3fc; }
  .board i { padding: 14px; background: #6638d6; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="board"><i>A</i><i>B</i><i>C</i><i>D</i><i>E</i><i>F</i></div>`, starter: '', test: 'return sheet(".board {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: fit-content(120px) 1fr;\\n}");', solution: `.board {
  display: grid;
  gap: 8px;
  grid-template-columns: fit-content(120px) 1fr;
}`, hint: { en: 'You need `display`, `gap`, `grid-template-columns`.', hi: 'Isme `display`, `gap`, `grid-template-columns` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The garden beds** (`.garden`): the pattern "60 pixels, rest" twice, 8 pixels apart.', hi: '**Khaali jagah bharo.** **Bageeche ki kyariyan** (`.garden`): "60 pixel, baaki" pattern do baar, 8 pixel doori.' }, html: `<style data-cs>
@layer base {
  .garden { background: #dcf1e6; }
  .garden i { padding: 14px; background: #14764c; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="garden"><i>Mint</i><i>Peas</i><i>Beans</i><i>Kale</i><i>Corn</i><i>Chilli</i></div>`, starter: `.garden {
  display: grid;
  gap: 8px;
  grid-template-columns: ___;
}`, test: 'return sheet(".garden {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: repeat(2, 60px 1fr);\\n}");', solution: `.garden {
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(2, 60px 1fr);
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The week plan** (`.calendar`): three equal columns, 8 pixels apart.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Hafte ka plan** (`.calendar`): teen barabar column, 8 pixel doori.' }, html: `<style data-cs>
@layer base {
  .calendar { background: #fde2ea; }
  .calendar i { padding: 14px; background: #c02358; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="calendar"><i>Mon</i><i>Tue</i><i>Wed</i><i>Thu</i><i>Fri</i><i>Sat</i></div>`, starter: `.calendar {
  display: grid;
  gap: 8px;
  grid-template-columns 1fr 1fr 1fr;
}`, test: 'return sheet(".calendar {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: 1fr 1fr 1fr;\\n}");', solution: `.calendar {
  display: grid;
  gap: 8px;
  grid-template-columns: 1fr 1fr 1fr;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The lockers (\`.lockers\`): the first column is as wide as its longest text, the second takes the rest, 8 pixels apart
- The photo wall (\`.wall\`): as many columns of at least 90 pixels as fit, stretched to the full width (\`auto-fit\`), 8 pixels apart`, hi: `**Do ek saath.**

- Lockers (\`.lockers\`): pehla column apne sabse lambe text jitna, doosra baaki, 8 pixel doori
- Photo wall (\`.wall\`): kam se kam 90 pixel ke jitne column aayen, poori chaudai tak khinche (\`auto-fit\`), 8 pixel doori` }, html: `<style data-cs>
@layer base {
  .lockers { background: #e6e9ee; }
  .lockers i { padding: 14px; background: #37475c; color: white; font-style: normal; font-weight: 700; }
  .wall { background: #e3ecfa; }
  .wall i { padding: 14px; background: #1d6fd1; color: white; font-style: normal; font-weight: 700; }
}
</style>
<div class="lockers"><i>11</i><i>12</i><i>13</i><i>14</i><i>15</i><i>16</i></div>
<div class="wall"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i></div>`, starter: '', test: 'return sheet(".lockers {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: auto 1fr;\\n}\\n.wall {\\n  display: grid;\\n  gap: 8px;\\n  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));\\n}");', solution: `.lockers {
  display: grid;
  gap: 8px;
  grid-template-columns: auto 1fr;
}
.wall {
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
}` } },
    { tip: { en: '`auto-fill` keeps empty columns, `auto-fit` folds them up and stretches the full ones. With many cards you see no difference, with two cards you do.', hi: '`auto-fill` khaali column rakhta hai, `auto-fit` unhe mod kar bhare column kheenchta hai. Bahut cards par fark nahi, do cards par dikhega.' } },
  ],
};
